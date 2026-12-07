# Mesa do editor: heróis jogáveis e vários heróis em IA — Plano

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Na mesa "Testar como Mestre", o Mestre joga cada herói de teste com a interface completa do jogador (ou o deixa em IA, herói a herói ou o grupo todo), com o fim de vez idêntico ao do jogo real, sem nada disso existir numa partida real.

**Architecture:** O herói de teste vira "herói por procuração" do Mestre (`controlador = master_pid`, só em `test_mode`), reaproveitando o Solo com grupo: o cliente já foca o herói da vez e manda `heroi` nas mensagens; o servidor já roteia por `heroi_da_acao`. O fim de vez passa pelo `handle_end_turn` real e só a passagem da vez troca `_advance_initiative` pela fila da mesa. O bot passa de um herói para uma lista.

**Tech Stack:** Python 3 (`server.py`, mixin `heroi_bot.py`), JS sem framework (`src/gameState.js` puro, `game.js`), testes Python e node (`tools/js_teste_util.js`).

**Spec:** `docs/superpowers/specs/2026-12-02-mesa-herois-jogaveis-design.md`

## Global Constraints

- Toda regra nova fica atrás de `test_mode` no servidor e de `test_hero` no herói; partida real byte-idêntica.
- `src/gameState.js` sem DOM; um `GS.on` por evento; `game.js`, `server.py`, `CLAUDE.md` e `src/lang/*.js` em CRLF (editar com Edit ou script que preserve CRLF).
- Toda chave nova de idioma com `pt` e `en` e os mesmos `{parâmetros}`; `python -X utf8 tools/dividas.py` com TOTAL ≤ 52.
- Testes de comportamento, não de forma (CLAUDE.md, "Testes de comportamento"); cada correção com mutação que derruba o teste.
- Verificação em navegador só em porta própria (`LFH_PORT`), nunca 8765, e o servidor parado no fim.

## Review Focus

1. **Partida real com Mestre e jogadores:** herói não ganha `controlador`, `current_turn` segue a iniciativa, e o Mestre nunca vê a barra de um herói. Teste na Tarefa 1.
2. **Painel do Mestre com o foco num herói:** `isMaster` verdadeiro, abas e cartão do monstro continuam; na vez de um monstro o foco volta ao Mestre. Teste na Tarefa 5.
3. **Herói que morre na própria vez** (Dor Constante, armadilha, dano de terreno) com procuração: a fila da mesa anda e o foco não fica preso num morto. Teste na Tarefa 2.
4. **Cliques do Mestre enquanto a mesa anda sozinha** (Encerrar vez, Iniciar/Encerrar simulação, ligar IA): nada é aplicado duas vezes nem dirige a fila em paralelo. Teste na Tarefa 4.
5. **Herói em IA com servos:** o bot comanda os servos e fecha a janela; a fila não para. Teste na Tarefa 3.

---

### Tarefa 1: procuração e vez da mesa (servidor)

**Arquivos:** `server.py`; teste novo `tools/test_mesa_herois.py` (usa os ajudantes de `tools/test_simulador_turno.py`: `sala`, `heroi`, `iniciar`, `ir_para`, `monstro`, `MASTER`).

**Interfaces:**
- Produz `GameRoom._teste_heroi_da_vez() -> dict|None`: o herói de teste que é o ator atual da fila `test_combat` (vivo), senão `None`.
- Produz: herói criado por `handle_mestre_adicionar_heroi_teste` com `controlador = self.master_pid` (só `test_mode`; herói em IA fica sem o campo, ver Tarefa 3).
- Produz no `game_state`: em `test_mode`, `current_turn` = id do herói da vez da fila (senão `None`); fora dele, `current_pid()` como hoje.
- Produz: `pode_esperar` falso para `test_hero`; `handle_esperar_vez` de herói de teste recusa com `erro.esperar_indisponivel_na_mesa`.

- [ ] **Passo 1: testes falhando** em `tools/test_mesa_herois.py`:
  - `herói de teste nasce com controlador = Mestre`;
  - `na vez do herói, current_turn do payload é o herói; na vez do monstro, None`;
  - `uma mensagem attack com heroi=<herói de teste> vinda do Mestre ataca como o herói` (passa pelo `server.handler` real ou por `heroi_da_acao` + handler);
  - `herói de teste: pode_esperar falso e esperar_vez recusa com o erro`;
  - **partida real** (`playing_room_com_mestre` de `tools/test_modo_mestre.py`): `nenhum herói ganha controlador` e `current_turn = current_pid()`.
- [ ] **Passo 2:** `python -X utf8 tools/test_mesa_herois.py` → FALHA (sem controlador).
- [ ] **Passo 3:** implementar. Chave `erro.esperar_indisponivel_na_mesa` em `src/lang/erros.js`.
- [ ] **Passo 4:** verde, mais `test_simulador_turno.py`, `test_modo_mestre.py`, `test_solo_grupo.py`, `test_salvar_masmorra.py`.
- [ ] **Passo 5: mutação:** tirar o `test_mode` da condição do controlador derruba o teste da partida real.
- [ ] **Passo 6: commit** `Mesa: herói de teste como herói por procuração do Mestre`.

### Tarefa 2: fim de vez real na mesa (servidor)

**Arquivos:** `server.py`; teste `tools/test_mesa_herois.py`.

**Interfaces:**
- Consome `_teste_heroi_da_vez()` (Tarefa 1).
- Produz: `handle_end_turn(self, pid, _forcado=False, facing=None, _avancar_fila=True)`. No ponto final onde hoje chama `await self._advance_initiative()`: se o `pid` é o herói da vez da mesa (`test_mode`), chama `await self._teste_combate_avancar()` quando `_avancar_fila` (o reset do herói já foi feito ali; NÃO chamar `_teste_combate_fechar_vez_atual`); senão `_advance_initiative()` como hoje.
- Produz: `handle_teste_encerrar_vez` com o ator atual sendo herói de teste → delega a `handle_end_turn(hero_id)`; com monstro, como hoje.

- [ ] **Passo 1: testes falhando:**
  - `encerrar a vez do herói pela mensagem end_turn anda a fila da mesa` (não mexe em `initiative_order`);
  - `Animar Mortos na mesa: ao encerrar, abre a janela dos servos (animados_turn = herói); o servo age; encerrar a janela anda a fila`;
  - `Conjurar Elemental na mesa: idem`;
  - `Dor Constante é cobrada ao encerrar a vez na mesa`;
  - `Último Esforço na mesa: o mini-turno fecha e a fila segue`;
  - `herói que morre ao encerrar (Dor Constante) não trava a fila`;
  - `Encerrar vez do painel do Mestre na vez do herói passa pelo fim de vez real` (Dor Constante cobrada).
- [ ] **Passo 2:** FALHA.
- [ ] **Passo 3:** implementar.
- [ ] **Passo 4:** verde + `test_simulador_turno.py`, `test_heroi_bot.py`, `test_masmorra_sequenciada.py`, `test_tecnicas_espec.py`, `test_janela_servos_bloqueia_mago.py`.
- [ ] **Passo 5: mutação:** trocar a fila da mesa por `_advance_initiative` no ramo de teste derruba o primeiro teste.
- [ ] **Passo 6: commit** `Mesa: o fim de vez do herói é o do jogo real`.

### Tarefa 3: vários heróis em IA (servidor, `heroi_bot.py`)

**Arquivos:** `heroi_bot.py`, `server.py` (despacho), `src/lang/erros.js`; teste `tools/test_heroi_bot.py` (atualizar onde lê `bot["hero_id"]`).

**Interfaces:**
- `self.bot["herois"]: list[str]` substitui `hero_id`; payload `bot = {herois, velocidade, rodando, relatorio}`.
- `_bot_ativo(hero) -> bool` por pertença à lista.
- `handle_teste_bot_ligar(pid, hero_id, ligado)`: liga/desliga um; ligar tira `controlador`, desligar devolve `controlador = master_pid`. Se o herói é o da vez e liga: o bot joga o resto da vez e fecha (`_bot_fechar_vez`). Se o bot está jogando a vez dele e desliga: recusa com `erro.ia_desliga_na_proxima_vez` e a mudança fica pendente para a próxima vez (`bot["desligar_depois"]`). Recusado tudo com `rodando`.
- Nova `handle_teste_bot_grupo(pid, ligado)` (mensagem `teste_bot_grupo {ligado}`): aplica a todos os heróis de teste vivos com as mesmas regras.
- `_bot_fechar_vez(hero)`: fecha a vez pelo fim real: `await self.handle_end_turn(hero["id"], _avancar_fila=False)`; se a janela dos servos abriu (`animados_phase_pid == hero id`), `handle_comandar_animados` e novo `handle_end_turn(..., _avancar_fila=False)` até fechar (teto 5). `_teste_combate_preparar_ator` passa a usar `_bot_fechar_vez` no lugar de `_teste_combate_fechar_vez_atual`.
- Rodar tudo: os heróis de teste vivos fora da lista entram nela durante a corrida e saem no fim (como os monstros Manuais); `morreu` só com todos os heróis de teste mortos; `travou_em.onde` = casa do primeiro herói em IA vivo; relatório ganha `herois: [{id, nome, pv_final, vivo, acoes}]` (ações contadas por herói em `bot["acoes_por_heroi"]`, totais em `acoes`).

- [ ] **Passo 1: testes falhando** (seção nova em `test_heroi_bot.py`): `dois heróis em IA jogam cada um a sua vez`; `grupo todo liga e desliga todos`; `ligar tira o controlador e desligar devolve`; `ligar na vez do herói: o bot termina essa vez`; `desligar durante a vez do bot vale na próxima`; `herói em IA com servos: o bot comanda e a fila segue`; `rodar tudo com um manual: ele joga pela IA na corrida e volta a manual`; `relatório com uma linha por herói`; `morreu só com todos mortos`.
- [ ] **Passo 2:** FALHA. **Passo 3:** implementar. **Passo 4:** verde + suítes da Tarefa 2.
- [ ] **Passo 5: mutação:** não devolver o controlador ao desligar derruba o teste; tratar `morreu` com um morto derruba o teste.
- [ ] **Passo 6: commit** `Bot: vários heróis em IA, grupo todo e fim de vez real`.

### Tarefa 4: a mesa anda sozinha (servidor)

**Arquivos:** `server.py` (ou `heroi_bot.py`), teste `tools/test_mesa_herois.py`.

**Interfaces:**
- Quando o laço de `_teste_combate_avancar` esgotar os atores automáticos sem achar um que precise do Mestre, em vez de parar num ator já jogado, agenda `self._mesa_tarefa = asyncio.ensure_future(self._mesa_continuar())` (uma só por vez). `_mesa_continuar` pausa `BOT_PAUSA_S` (ou `bot["pausa"]`), envia o estado e avança de novo até: ator que precisa do Mestre (herói manual vivo ou monstro Manual/Semi), fim do combate, `teste_mesa_parar`, ou "Rodar tudo" ligado (o rodar tudo assume).
- Payload: `test_combat.auto = True` enquanto a tarefa corre.
- Nova mensagem `teste_mesa_parar {}` (`handle_teste_mesa_parar`, só o Mestre).
- Trava: com `test_combat.auto`, `handle_teste_encerrar_vez` e `end_turn` de herói são ignorados; `teste_iniciar_combate`/`teste_encerrar_combate` param a tarefa antes de agir.

- [ ] **Passo 1: testes falhando:** `grupo em IA e monstros Auto: a mesa anda várias rodadas sem clique`; `para ao chegar a um monstro Manual`; `parar interrompe`; `encerrar vez durante a corrida é ignorado`; `encerrar a simulação para a tarefa`; `só uma tarefa por vez`; `rodar tudo com a mesa andando: uma só condução`.
- [ ] **Passo 2:** FALHA. **Passo 3:** implementar. **Passo 4:** verde + `test_heroi_bot.py`, `test_simulador_turno.py`.
- [ ] **Passo 5: mutação:** tirar a trava do encerrar vez derruba o teste correspondente.
- [ ] **Passo 6: commit** `Mesa: a fila anda sozinha quando ninguém precisa do Mestre`.

### Tarefa 5: Mestre pela conexão e herói jogável (cliente)

**Arquivos:** `src/gameState.js`, `game.js`; teste novo `tools/test_mesa_herois_cliente.js`.

**Interfaces:**
- `GS.isMaster()` compara `master_pid` com a conexão (`connPid`, ou `myPid` enquanto `connPid` não existe). Auditar os demais sítios que comparam `master_pid` com `myPid` (9 hoje) e trocar onde o sentido é "sou o Mestre".
- `_calcIsMyTurn` em `test_mode`: verdadeiro se o foco é o Mestre ou o herói `current_turn`.
- `_focarVez` em `test_mode`: sem herói da vez (monstro ou nada), o foco volta à conexão (Mestre).
- `renderTurnHeroHud`: em `test_mode`, o herói da vez com `controlador` igual à conexão recebe o cartão e a barra do jogador; herói em IA mantém o cartão de leitura.

- [ ] **Passo 1: testes falhando (node, `gameState.js` real):** `com o foco no herói de teste, isMaster continua verdadeiro`; `na vez do herói, isMyTurn verdadeiro e o foco vai a ele`; `na vez do monstro, o foco volta ao Mestre`; `herói em IA não entra nos meus heróis`; `partida real: Mestre com herói de jogador na vez não ganha isMyTurn`; e, com `executar` sobre `renderTurnHeroHud`, `na mesa o herói manual chama _renderBarraAcoes com o herói` e `o herói em IA não`.
- [ ] **Passo 2:** FALHA. **Passo 3:** implementar. **Passo 4:** verde + `test_mestre_barra_cliente.js`, `test_heroi_bot_cliente.js`, `test_solo_grupo_cliente.js`, `test_acoes_monstro_cliente.js`, `test_idioma_cliente.js`, `test_interface.py`.
- [ ] **Passo 5: mutação:** voltar `isMaster` a `myPid` derruba o primeiro teste.
- [ ] **Passo 6: commit** `Mesa: o Mestre joga o herói com a interface do jogador`.

### Tarefa 6: IA por herói e grupo na interface, relatório, nota e fechamento

**Arquivos:** `src/gameState.js`, `game.js`, `game.css`, `src/lang/interface.js`, `CLAUDE.md`; teste `tools/test_heroi_bot_cliente.js` (atualizar).

**Interfaces:**
- `GS.testeBotGrupo(ligado)`, `GS.testeMesaParar()`; `GS.bot()` passa a ter `herois`.
- `_mpSecaoBot`: um 🤖 por herói (vários marcados), botão "Grupo todo em IA"/"Grupo todo manual", "⏸ Parar" quando `test_combat.auto`.
- `GS.linhasRelatorioBot(rel)`: acrescenta uma linha por herói (`ui.bot.linha.heroi_vivo {nome, pv}` / `ui.bot.linha.heroi_caiu {nome}`).
- Chaves novas pt/en: `ui.bot.grupo_ia`, `ui.bot.grupo_manual`, `ui.bot.linha.heroi_vivo`, `ui.bot.linha.heroi_caiu`, `ui.mesa.andando`, `ui.mesa.parar`, `erro.ia_desliga_na_proxima_vez`.

- [ ] **Passo 1: testes falhando:** `vários heróis marcados`; `grupo envia teste_bot_grupo`; `Parar aparece com a mesa andando e envia teste_mesa_parar`; `relatório com linha por herói`; `toda chave nova tem pt e en`.
- [ ] **Passo 2:** FALHA. **Passo 3:** implementar. **Passo 4:** nota no `CLAUDE.md` (substituir a seção "Herói automático na mesa do editor" pelo estado novo: procuração, fim de vez real, vários bots, mesa automática; testes).
- [ ] **Passo 5: suítes finais:** `test_mesa_herois.py`, `test_mesa_herois_cliente.js`, `test_heroi_bot.py`, `test_heroi_bot_cliente.js`, `test_simulador_turno.py`, `test_mestre_ia.py`, `test_modo_mestre.py`, `test_solo_grupo.py`, `test_salvar_masmorra.py`, `test_robustez_turno.py`, `test_protocolo_robustez.py`, `test_interface.py`, `test_idioma.py`, `test_idioma_cliente.js`, `dividas.py` (≤ 52), `node --check game.js`; e `python -X utf8 tools/rodar_testes.py -j 6` inteiro (a falha conhecida `test_refugio_tour_controle.js` no Windows não conta).
- [ ] **Passo 6: navegador (porta própria, pelo botão do editor):** 2 heróis + 2 monstros; jogar um herói pela barra (andar, atacar, item, magia, encerrar); Animar Mortos e a vez do servo; outro herói em IA; "Grupo todo em IA" com monstros em Auto: a mesa anda e "⏸ Parar" interrompe; "Rodar tudo" com relatório por herói; o painel do Mestre visível o tempo todo. Parar o servidor.
- [ ] **Passo 7: commit** `Mesa: IA por herói e grupo, relatório por herói e nota`.
