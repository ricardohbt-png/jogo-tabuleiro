# Modo Mestre: cartão, barra de ações e aba IA (design)

Data: 2026-12-01. Estado: **aguardando aprovação do autor**. Sem código escrito.

## Intenção e porquê

O jogador ganhou uma tela organizada: cartão do herói da vez, barra de ações com menus, condições com tooltip, coluna de iniciativa. O Mestre ainda trabalha num painel lateral com uma lista única de ataques, habilidades e itens. O autor relatou duas dores ao mestrar:

1. **Escolher habilidades** é difícil: tudo numa coluna, "IA apenas" e "não implementada" misturados ao que se pode usar, sem ordem por disponibilidade, sem custo à vista nem descrição ao passar o mouse.
2. **Controlar vários monstros**: cada monstro em Manual abre a própria janela (relógio de 60 s) na ordem da iniciativa, e o Mestre repete a mesma sequência para cada um.

Objetivo: o Mestre ver e usar o jogo com a **mesma estética e o mesmo ritmo** do jogador, e poder entregar um monstro à IA sem perder o controle. Tudo testável na mesa do editor ("Testar como Mestre").

## Metas

- Cartão do monstro da vez (retrato, PV, CA, movimento, recursos da vez, condições) na mesma posição e visual do cartão do herói.
- Barra de ações do monstro com menus: **⚔️ Ações** (ataques e habilidades), **🎒 Itens**, **🤖 IA**, **⏭ Encerrar**.
- Menu de Ações com o que se pode usar agora primeiro, custo (principal, bônus, livre), cargas de ataque, recarga, descrição ao passar o mouse. O que a IA não deixa o Mestre usar vai para um grupo recolhido "Indisponíveis (n)", com o motivo.
- Aba **🤖 IA** com duas opções: **A IA joga este turno** e **Deixar com a IA daqui para frente**.
- Coluna de iniciativa visível também na mesa de teste do editor.

## Não-metas

- Comando de bando (agrupar monstros e agir junto): fica para uma etapa futura, só se este desenho não bastar.
- Setas de intenção, resumo de turno, Desfazer e Esperar para monstros.
- Mudar regras de combate, IA, prólogos de turno ou o relógio anti-AFK.
- Mexer na aba Monstros e na aba Mestre do painel lateral (modos em lote, alvo do Semi, reforços, falas, histórico).

## Anti-metas (seria falha mesmo funcionando)

- Dar turno duplo a um monstro (IA joga depois de o Mestre já ter agido).
- Mudar o comportamento de quem não usa a aba IA: o Manual de hoje, o Auto, o Semi e a mesa do editor precisam sair idênticos.
- O Mestre e o jogador passarem a dividir código de lógica por cópia: a lógica nova é pura e testada.

## Restrições do projeto que valem aqui

- Estado primeiro, visual depois: lógica pura em `src/gameState.js`, desenho em `game.js`, regra autoritativa em `server.py`.
- Efeito de início de turno mora no prólogo comum (`_upkeep_inicio_turno_monstro`); a janela Manual e a IA passam pelos mesmos prólogos. Nada novo pode aplicar efeito de turno duas vezes.
- Texto novo com chaves `ui.mestre.*` em pt e en. Um só `GS.on` por evento. `game.js`, `server.py` e `CLAUDE.md` estão em CRLF.
- Teste de comportamento, não de texto; prova por mutação.

## Abordagens consideradas

- **A. Painel lateral reorganizado:** ordenar melhor a lista. Barato e seguro, mas a sensação de coluna única continua.
- **B. Cartão e barra espelhando o jogador (escolhida pelo autor):** monstro da vez ganha cartão e barra de ações com menus, aba IA e iniciativa na mesa de teste.
- **C. B mais comando de bando:** mais poderoso, mexe mais nos turnos; adiada.

## O que existe hoje (base do desenho)

- Painel do Mestre `renderMasterPanel` com abas `ativo`, `monstros`, `mestre`; a aba Ativo (`_mpAbaAtivo`) lista ataques, habilidades e itens do monstro em foco (`_mpMonstroAtivo`: o da janela Manual, ou o que o Mestre clicou).
- Decisão do que fica clicável: `_mpAtivavel`, `_mpCustoDe`, `_mpRecargaRestante` e as tabelas `_MP_HAB_*` em `game.js`. O servidor é a autoridade (`_habilidade_ativavel_manual`); o cliente só espelha.
- Ações já ligadas e que **não mudam**: armar ataque e mirar (`_iniciarMiraMestre`), `_mestreAtivarHabilidade`, `_mestreUsarItemFicha`, `mestre_encerrar_monstro`.
- O cartão e a barra do jogador: `#turn-hero-hud` (já tem uma variante `is-monster` para quem assiste a vez do monstro, com retrato, PV, CA, movimento e condições) e `#turn-actions-bar` com abas e menus que sobem (`_renderBarraAcoes`).
- Servidor, partida real: `_master_manual_window(m)` abre a janela (`master_manual_mid`, evento, relógio `MASTER_MANUAL_LIMIT_S`=60); `_master_manual_timeout` chama `gm_phase(m)` só se `_master_touched` for falso; `_manual_control_kind` diz se quem controla é o Mestre, o Comando ou o Dominar Mente.
- Servidor, mesa do editor: fila própria `test_combat` (`_teste_combate_*`), todo monstro nasce `control_mode="manual"`; a vez do monstro termina por `teste_encerrar_vez`. A coluna de iniciativa some em `test_mode` (`updateInitiativeTrack`).

## Desenho

### 1. Lista de ações como função pura

`GS.acoesDoMonstro(m, mm, estado)` devolve `{ataques, habilidades, itens, indisponiveis}`. Cada entrada: `id`, `nome`, `tipo`, `custo` (`principal|bonus|livre`), `cargas` (ataques), `recarga` (rodadas), `pode` (bool), `motivo` (chave de idioma quando não pode), `descricao`, `alcance`/`area` quando houver.

- Move para `gameState.js` a regra hoje espalhada em `_mpAtivavel`, `_mpCustoDe` e nas tabelas `_MP_HAB_*`, parametrizada pelo estado (`test_mode`) em vez de ler `GS.gameState`.
- **Prova de equivalência obrigatória:** para todo monstro nativo e personalizado do bestiário e todas as suas habilidades e itens, em partida real e em modo de teste, o `pode`/`motivo` novo bate com o `_mpAtivavel`/`_mpCustoDe` atual. A aba Ativo antiga continua usando a função antiga até a fase 3, então a comparação roda lado a lado.
- Ordem: `pode` primeiro (ataques, depois habilidades por custo), depois em recarga, depois `indisponiveis` (IA apenas, não implementada, ação já gasta fica em "em recarga/gasta", não em indisponíveis).

### 2. Cartão e barra do Mestre

- Cartão: reaproveita o desenho do cartão de monstro de `#turn-hero-hud` e acrescenta, quando há janela Manual, os recursos da vez (movimento restante/máximo, ação, bônus) hoje no `mp-recursos`, e o selo do modo (`auto|semi|manual`) com o relógio. Clicar no retrato abre a ficha completa existente (`ficha-monstro-overlay`).
- Barra: mesmas classes e comportamento de menus do jogador (`tam-tab`, popup que sobe, fecha ao clicar fora/Esc). Abas: ⚔️ Ações, 🎒 Itens, 🤖 IA, ⏭ Encerrar (clica o mesmo botão de encerrar de hoje).
- Mostra-se quando o Mestre tem janela Manual aberta (partida real) ou quando a mesa do editor está com a fila ativa e o ator é um monstro. Fora disso, o painel atual continua como está.
- Clique numa ação chama **exatamente** o mesmo caminho de hoje (armar ataque, `_mestreAtivarHabilidade`, `_mestreUsarItemFicha`). O menu é só uma nova entrada.
- Atalhos numéricos 1–9 selecionam a n-ésima ação do menu aberto. O construtor confere se o menu do jogador já tem a convenção e a segue; se houver conflito com algum atalho global, o atalho do menu só vale com o menu aberto.
- Substituição da aba Ativo: a aba Ativo do painel lateral deixa de ser a entrada principal do monstro da vez. A exceção é o controle por **Comando** (`GS.isCommandController()`), que continua usando a aba antiga até ser migrado e verificado à parte.

### 3. Aba IA

Menu com duas opções:

- **A IA joga este turno.** Mensagem nova `mestre_ia_joga {monster_id}`. Servidor:
  - recusa se `_manual_control_kind(pid, monster_id)` não for `"master"` (Comando e Dominar Mente ficam de fora);
  - recusa se `_master_touched` já está verdadeiro (o Mestre moveu, atacou ou usou algo): o botão fica desligado e o cliente mostra "você já agiu; encerre o turno";
  - recusa enquanto houver reação pendente que segura a fila (`_smoke_hold`), como o relógio já respeita;
  - caso válido: cancela o relógio, fecha a janela e roda `gm_phase(m)` pelo **mesmo caminho do estouro do relógio**. Esse trecho é extraído do `_master_manual_timeout` para uma função comum (`_ia_joga_janela`), chamada pelo relógio e pelo botão, com `_isolar` e o `set()` do evento no `finally`.
  - Na mesa do editor: ator monstro da fila e `_master_touched` falso → `gm_phase(m)` e em seguida o mesmo fim de vez de `teste_encerrar_vez`.
- **Deixar com a IA daqui para frente.** Reaproveita `mestre_set_modo` com `auto` para este monstro (a aba Monstros continua podendo reverter). Se o Mestre ainda não agiu neste turno, também aplica "A IA joga este turno" na mesma ação; se já agiu, só troca o modo e o turno atual segue com ele. O texto do botão diz qual dos dois vai acontecer.
- Na mesa do editor, hoje todo monstro é Manual e a fila ignora `control_mode`. Passa a valer: um monstro cujo modo foi trocado para `auto` joga pela IA quando chega a vez dele e a fila segue sozinha até o próximo herói ou monstro Manual. Todo monstro nasce Manual lá, então nada muda sem uma ação do Mestre.

### 4. Iniciativa na mesa do editor

- `updateInitiativeTrack` passa a montar a ordem a partir de `test_combat.queue` e `test_combat.index` quando `state.test_mode` e a fila está ativa, em vez de esconder a coluna.
- Mesmos filtros e visual da partida real para o Mestre (vê todos os monstros vivos). Condições pelos chips já existentes. A chave de renderização inclui a fila.

## Riscos e como provar

| Risco | Prova |
|---|---|
| IA joga e depois o Manual também (turno duplo) | Teste: após `_master_touched`, `mestre_ia_joga` é recusado sem efeito; IA no turno sem toque e o evento da janela liberado uma vez |
| Efeito de turno aplicado duas vezes quando o monstro vai de Manual para IA | Teste de comparação: mesmo monstro, mesma semente, N rodadas pela IA pura (partida real) × turno entregue à IA no meio da janela × mesa do editor; recargas, veneno, chamas e regeneração idênticos |
| Relógio anti-AFK e botão resolvendo a mesma janela | A função comum é idempotente e só roda se `master_manual_mid == mid`; teste de corrida entre os dois caminhos |
| Mesa do editor mudar para quem não usa a aba IA | Teste: sem trocar modo nem usar o botão, a fila da mesa produz o mesmo estado de antes (golden da suíte `test_simulador_turno.py`) |
| `pode`/`motivo` novo divergir do antigo | Prova de equivalência da seção 1, com mutação |
| Aba Ativo antiga e cartão novo mostrarem estados diferentes | Ficam lado a lado até a fase 3; a barra só aparece com a janela Manual |

## Testes

- Servidor: novo `tools/test_mestre_ia.py` (recusas, turno duplo, relógio × botão, mesa do editor, modo auto persistente) e o `test_modo_mestre.py` e `test_simulador_turno.py` existentes verdes.
- Cliente: `GS.acoesDoMonstro` (equivalência e ordem); cartão e barra por `tools/js_teste_util.js` (`executar`), sem procurar a forma do código.
- Conferência no navegador na mesa do editor ("Testar como Mestre"): coluna de iniciativa, cartão, menus, aba IA com as duas opções, vários monstros em sequência.

## Fases (cada uma termina testável na mesa do editor)

1. **Fundação:** `GS.acoesDoMonstro` + prova de equivalência; coluna de iniciativa na mesa do editor.
2. **Cartão e barra:** cartão, menus Ações e Itens, Encerrar. Aba IA ainda ausente.
3. **Aba IA:** servidor (`mestre_ia_joga`, função comum com o relógio, auto na mesa do editor) e as duas opções no cliente.

## Decisões minhas (marcadas como minhas, não do autor)

- Mover o controle por Comando para a barra fica fora; a aba Ativo antiga segue para ele.
- Atalhos 1–9 só com o menu aberto.
- "Deixar com a IA daqui para frente" também joga o turno atual quando o Mestre ainda não agiu.
- Semi não entra na barra (continua na aba Monstros).
- Indisponíveis ficam recolhidos no fim do menu, com o motivo.

## Deixado ao construtor

- Estilo exato dos selos de custo e recarga (seguir os do menu do jogador).
- Nomes das chaves `ui.mestre.*`.
- Se o menu do jogador já tem convenção de atalho numérico e, se tiver, qual.
- Confirmar no código se heróis de teste (`test_hero`) passam em `_ativo` para o `gm_phase` na mesa do editor; se não, ajustar só a seleção de alvos nesse caminho.
