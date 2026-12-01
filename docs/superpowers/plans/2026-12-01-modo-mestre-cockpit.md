# Modo Mestre: cartão, barra de ações e aba IA — plano de implementação

> **Para quem executa:** use superpowers:executing-plans (ou subagent-driven-development). Os passos usam caixas `- [ ]`.

**Objetivo:** dar ao Mestre o cartão do monstro da vez, uma barra de ações com menus (Ações, Itens, IA, Encerrar) no estilo do jogador, e a aba IA ("a IA joga este turno" / "deixar com a IA daqui para frente"), tudo testável na mesa do editor.

**Arquitetura:** a decisão do que o Mestre pode usar vira uma função pura em `src/gameState.js` (`GS.acoesDoMonstro`), provada equivalente à regra atual de `game.js`. O desenho (cartão, barra, menus) mora em `game.js` e chama os mesmos caminhos de hoje (armar ataque, `_mestreAtivarHabilidade`, `_mestreUsarItemFicha`). No servidor, o trecho "a IA joga a janela" é extraído do relógio anti-AFK para uma função comum, usada também pelo botão.

**Tecnologia:** Python (`server.py`, testes em `tools/*.py` no estilo de `tools/test_modo_mestre.py`), JS puro (`src/gameState.js`, `game.js`, testes node com `tools/js_teste_util.js`).

**Spec:** `docs/superpowers/specs/2026-12-01-modo-mestre-cockpit-design.md`

## Restrições globais

- Estado primeiro, visual depois: lógica em `gameState.js`, desenho em `game.js`, regra em `server.py`. `gameState.js` não referencia DOM, `window` nem THREE.
- `game.js`, `server.py`, `CLAUDE.md` e `src/lang/interface.js` estão em CRLF: edite com Edit ou script que normaliza a quebra de linha.
- Um `GS.on` por evento (um segundo apaga o primeiro).
- Efeito de início de turno só no prólogo comum; nada novo aplica efeito de turno duas vezes.
- Texto novo: chave `ui.<...>` em `src/lang/interface.js` com `pt` e `en` e os mesmos `{parâmetros}` nos dois; erro de servidor novo: `T("erro.<slug>")` em `src/lang/erros.js`. `python -X utf8 tools/dividas.py` não pode aumentar (hoje 52, todos "sem en" já existentes).
- Teste verifica comportamento, não a forma do código (`js_teste_util.js`: `funcao`, `executar`; servidor: chamadas reais). Prove cada teste novo por mutação.
- Servidor de verificação só em porta própria: `LFH_PORT=<n> python -X utf8 server.py`; nunca a 8765. Pare-o depois.
- Não mexer na aba Monstros, na aba Mestre, no controle por Comando (continua na aba Ativo antiga) nem no relógio de 60 s.

## Foco de revisão (o que os testes das tarefas não cobrem por si e pode quebrar na mão de quem usa)

1. Relógio estoura no mesmo instante em que o Mestre clica "IA joga": só uma IA joga. Testado na tarefa 4.
2. `mestre_ia_joga` com id de monstro que não é o da janela, ou com a janela já fechada: nada acontece, sem erro nem estado alterado. Tarefa 4.
3. Monstro cujas ações estão todas indisponíveis: o menu mostra "Nada disponível agora" e a barra ainda deixa usar IA e Encerrar. Tarefa 3.
4. Mesa do editor com todos os monstros em Auto: a fila roda até o próximo herói sem travar nem girar sem fim. Tarefa 5.
5. Trocar o idioma com um menu da barra aberto: os rótulos refrescam (a barra é refeita a cada `game_state`; o menu aberto não pode guardar texto antigo). Tarefa 3.

## Estrutura de arquivos

- Modificar `src/gameState.js` (funções puras e senders; exportar no objeto `GS`), `game.js`, `game.css`, `server.py`, `src/lang/interface.js`, `src/lang/erros.js`, `CLAUDE.md`.
- Criar `tools/test_acoes_monstro_cliente.js`, `tools/dump_monstros_json.py`, `tools/test_mestre_barra_cliente.js`, `tools/test_mestre_ia.py`.

---

### Tarefa 1: `GS.acoesDoMonstro` e prova de equivalência (Fase 1)

**Arquivos:** modificar `src/gameState.js`; criar `tools/dump_monstros_json.py`, `tools/test_acoes_monstro_cliente.js`.

**Interfaces:**
- Produz `GS.acoesDoMonstro(m, mm, estado)` → `{ataques, habilidades, itens, indisponiveis}`; cada entrada `Acao`:
  `{id, nome, tipo: 'ataque'|'habilidade'|'item', custo: 'principal'|'bonus'|'livre', cargas, totalCargas, indice, recarga, ativavel, pode, motivo, motivoParams, descricao, alcance, areaRaio, emoji}`.
  - `m` monstro de `state.monsters`; `mm` = `GS.masterManual()` ou `null`; `estado` = `game_state` (só lê `estado.test_mode` e `estado.round`).
  - `manual = !!(mm && mm.mid === m.id)`.
  - Ataques: `m.attacks`, ou o ataque único legado `[{name, atk_bonus, damage, num_attacks:1}]` quando `attacks` está vazio e `atk_bonus != null`. `cargas = manual ? (mm.attack_charges||{})[String(i)]||0 : (a.num_attacks||1)`; `totalCargas = max(cargas, a.num_attacks||1)`; `pode = manual && cargas>0 && (mm.acao==null || mm.acao==='ataque')`. `alcance = a.range ?? null`.
  - Habilidades: `m.special_abilities` com `id` em `ESMAGAR_PRESO` ou `action_type` não vazio e diferente de `passiva`. Custo, ativável, recarga e bloqueio seguem exatamente `_mpCustoDe`, `_mpAtivavel` e `_mpRecargaRestante` de `game.js` (as tabelas `_MP_HAB_*` migram para o módulo, parametrizadas por `estado.test_mode`). `motivo` na ordem: `ui.mestre.nao_implementada`, `ui.mestre.ia_apenas`, `ui.mestre.recarga_n_rodadas` (`motivoParams {n}`), `ui.mestre.acao_gasta`; `pode = manual && ativavel && !bloqueado && recarga<=0`.
  - Itens: `m.equipment_consumables`; `principal = effect in {throwable, scroll}`; `inutil = effect in {food, ration, wine, ale}`; `venenoLivre` como em `_mpAbaAtivo`; `pode = manual && !inutil && !bloqueado`.
  - Distribuição: `ataques`, `habilidades` e `itens` com `pode` verdadeiro primeiro (ordem estável); `indisponiveis` recebe habilidades com `!ativavel` ou não implementadas e itens `inutil`, cada um com o `motivo`. Habilidade em recarga ou com ação gasta fica em `habilidades` com `pode:false`.
- Consome: nada de tarefas anteriores. Lê, em `game.js`, `_mpAtivavel`, `_mpCustoDe`, `_mpRecargaRestante` (que seguem em uso pela aba Ativo antiga até a tarefa 6).

- [ ] **Passo 1: escrever `tools/dump_monstros_json.py`.** Importa `server`, imprime em JSON uma lista com, para cada entrada de `S.MONSTER_DEFS` e dos personalizados carregados, `{type, attacks, special_abilities}`. Roda da raiz: `python -X utf8 tools/dump_monstros_json.py`.
- [ ] **Passo 2: escrever `tools/test_acoes_monstro_cliente.js` (falhando).** Carrega `src/gameState.js` como o `test_servos_fichas_cliente.js`. Usa `execFileSync('python', ['-X','utf8','tools/dump_monstros_json.py'])` para o corpus e acrescenta casos sintéticos (ability `action_type` `magia`, `acao_bonus`, `acao_livre`, `passiva`; `save`+`dc`; `source` `heroi`/`guilda`; ids de cada lista `_MP_HAB_*`; consumíveis `throwable`, `scroll`, `food`, `coat_poison`). Executa as funções antigas de `game.js` com `U.executar(src, ['_mpAtivavel','_mpCustoDe','_mpRecargaRestante'], ctx, extra)` (as constantes `_MP_*` entram pelo `extra`, lidas com `U.constante`; `ctx.GS = {gameState:{test_mode}}`). Testes:
  - `equivalencia: ativavel novo == _mpAtivavel` para todo (monstro, ability) em `test_mode` falso e verdadeiro, com `type` `gigante_guerra`, `ciclope` e os tiranos incluídos;
  - `equivalencia: custo novo == _mpCustoDe`;
  - `equivalencia: recarga novo == _mpRecargaRestante` (usando `ability_cooldowns`, `monster_ability_cooldowns`, `spell_cooldowns` + `estado.round`);
  - `ordem: entradas com pode vêm antes das sem pode, estável`;
  - `legado: monstro sem attacks e com atk_bonus gera 1 ataque`;
  - `fora da janela manual: nenhuma entrada com pode`;
  - `ação principal gasta bloqueia habilidade principal e item principal mas não bônus`;
  - `ataque: cargas e pode seguem mm.attack_charges e mm.acao`.
- [ ] **Passo 3: rodar e ver falhar.** `node tools/test_acoes_monstro_cliente.js` → falha: `GS.acoesDoMonstro is not a function`.
- [ ] **Passo 4: implementar `acoesDoMonstro(m, mm, estado)` em `src/gameState.js`** com as tabelas migradas (constantes no escopo do módulo, mesmos ids e comentários de `game.js`), e exportá-la no objeto `GS` junto de `masterManual`.
- [ ] **Passo 5: rodar e ver passar.** Mesmo comando → todos ✅.
- [ ] **Passo 6: mutação.** Remova um id de `_MP_HAB_EXTRAIDAS` na cópia do módulo, troque `<=` por `<` em `recarga <= 0`, e inverta `pode` de ataques: cada mudança derruba pelo menos um teste. Desfaça.
- [ ] **Passo 7: suítes vizinhas.** `node tools/test_servos_fichas_cliente.js` e `node tools/test_menu_status.js` continuam verdes.
- [ ] **Passo 8: commit** `Mestre: lista de ações do monstro como função pura`.

### Tarefa 2: coluna de iniciativa na mesa do editor (Fase 1)

**Arquivos:** modificar `src/gameState.js`, `game.js` (`updateInitiativeTrack`); criar testes em `tools/test_acoes_monstro_cliente.js` (seção nova) ou `tools/test_mestre_barra_cliente.js`.

**Interfaces:**
- Produz `GS.filaIniciativaMesa(state)` → `null | {order: [{kind:'player'|'monster', id}], current: {kind, id}}`. `null` quando `!state.test_mode` ou `!state.test_combat?.active` ou índice fora da fila. Converte `kind:'hero'` da fila de teste em `kind:'player'` (o formato de `initiative_order`). `order` = a fila inteira; `current` = `queue[index]` convertida.
- Consome: `state.test_combat {active, queue, index}` (servidor: `_teste_combate_fila`).

- [ ] **Passo 1: teste falhando** `filaIniciativaMesa`: (a) fila ativa com 1 herói e 2 monstros e `index:1` → `order` com 3 entradas, `current` = a segunda, `hero`→`player`; (b) `test_mode` falso → `null`; (c) `active:false` → `null`; (d) `index` fora da fila → `null`; (e) não altera `state`.
- [ ] **Passo 2:** rodar → falha.
- [ ] **Passo 3:** implementar e exportar.
- [ ] **Passo 4:** em `updateInitiativeTrack` (`game.js`), onde hoje `state.test_mode` esconde a coluna: usar `GS.filaIniciativaMesa(state)`; se houver, usa `fila.order`/`fila.current` no lugar de `state.initiative_order`/`state.current_actor`. Para herói-teste (`actor.test_hero`) ignorar o teste `connected === false`. Sem fila ativa, esconde como hoje. A chave de renderização inclui a fila.
- [ ] **Passo 5:** rodar o teste → verde; `node tools/test_iniciativa_condicoes.js` e `node tools/test_previa_fila_esperar.js` verdes.
- [ ] **Passo 6: conferência no navegador (porta própria).** Abrir o editor, carregar uma masmorra, 🧪 Testar como Mestre, adicionar 1 herói-teste e 2 monstros, iniciar combate. A coluna aparece com retratos e o "agora" no ator da vez, e anda ao encerrar a vez. Sem combate ativo ela fica oculta.
- [ ] **Passo 7: commit** `Mestre: iniciativa visível na mesa do editor`.

### Tarefa 3: cartão e barra do Mestre (Fase 2)

**Arquivos:** modificar `src/gameState.js`, `game.js` (`renderTurnHeroHud`, `_renderBarraAcoes`, funções novas), `game.css`, `src/lang/interface.js`; criar `tools/test_mestre_barra_cliente.js`.

**Interfaces:**
- Produz `GS.monstroDaBarraMestre(state)` → monstro ou `null`: só quando `isMaster()` e `state.master_manual?.mid` aponta um monstro vivo de `state.monsters`. Comando e Dominar Mente (`command_control`, `mind_control`) devolvem `null`.
- Produz em `game.js`: `_renderCartaoMestre(hud, m, mm, estado)` e `_renderBarraMestre(estado, m)`; `renderTurnHeroHud(state)` ganha, no começo, o ramo do Mestre: se `GS.monstroDaBarraMestre(state)` não é nulo, desenha cartão e barra e retorna; senão segue como hoje.
- Chaves novas (pt/en): `ui.mestre.barra.acoes` ("Ações"/"Actions"), `.itens` ("Itens"/"Items"), `.ia` ("IA"/"AI"), `.encerrar` ("Encerrar"/"End"), `.indisponiveis` ("Indisponíveis ({n})"/"Unavailable ({n})"), `.nada` ("Nada disponível agora"/"Nothing available now"), `.relogio` e `.ver_ficha`.
- Consome: `GS.acoesDoMonstro` (tarefa 1), `GS.masterManual()`.

- [ ] **Passo 1: testes falhando** (`executar` das funções reais de `game.js`, com DOM mínimo em `ctx`; liste todo helper chamado):
  - `monstroDaBarraMestre`: mestre + janela → monstro; sem janela → `null`; não mestre → `null`; `command_control` → `null`; monstro morto → `null`;
  - `barra: abas na ordem Ações, Itens, IA, Encerrar`;
  - `menu Ações: pode primeiro, "Indisponíveis (n)" recolhido no fim com o motivo`;
  - `monstro sem nenhuma ação usável: mostra "Nada disponível agora"` e a aba IA e o Encerrar continuam habilitados (foco 3);
  - `clique em ataque arma a mira pelo mesmo caminho` (espião de `_iniciarMiraMestre` recebe `{kind:'attack', caster:m, attackIndex:i}`);
  - `clique em habilidade chama _mestreAtivarHabilidade(m, id)` e `em item _mestreUsarItemFicha(m, id)`;
  - `Encerrar clica o botão de encerrar existente` (espião de `GS.mestreEncerrarMonstro(m.id)`);
  - `atalho 1–9 só com o menu aberto e aponta a n-ésima entrada habilitada` (entradas com nome repetido não se confundem);
  - `refazer a barra com outro idioma troca os rótulos` (foco 5).
- [ ] **Passo 2:** rodar → falha.
- [ ] **Passo 3:** implementar `monstroDaBarraMestre` e exportar. Implementar `_renderCartaoMestre` reaproveitando o markup do cartão `is-monster` de `renderTurnHeroHud` (retrato por `_retratoDoAtor`, PV, CA, movimento, `_statusCardHTML`) e acrescentando recursos da vez (movimento `moves_left/moves_max`, ação, bônus), selo do modo e relógio; clicar no retrato chama o abridor da ficha existente. Implementar `_renderBarraMestre` no elemento `#turn-actions-bar` com as classes `tam-tab`/`tam-pop` do jogador, menus fechando com Esc e clique fora (mesmos ouvintes de `_barraFechar`), e os atalhos só com menu aberto. A aba IA **não aparece** nesta tarefa; entra na tarefa 6.
- [ ] **Passo 4:** ligar o ramo do Mestre em `renderTurnHeroHud` e garantir que, sem monstro na janela (e sem fila de teste), o painel atual aparece como hoje. A aba Ativo antiga continua para o controle por Comando.
- [ ] **Passo 5:** estilos em `game.css` só para o que o markup do jogador não cobre (recursos, selo, relógio, grupo "Indisponíveis").
- [ ] **Passo 6:** testes verdes; `python -X utf8 tools/test_interface.py`, `python -X utf8 tools/test_idioma.py` e `node tools/test_idioma_cliente.js` também verdes.
- [ ] **Passo 7: conferência no navegador na mesa do editor.** Na vez de um monstro: cartão e barra aparecem; menu Ações mostra os ataques com cargas, habilidades com custo e recarga, descrição ao passar o mouse; armar ataque e mirar funciona; usar uma habilidade e um item funciona; Encerrar passa a vez. Num monstro só com passivas: "Nada disponível agora". Em partida real (sala com Mestre) o mesmo.
- [ ] **Passo 8: commit** `Mestre: cartão e barra de ações no estilo do jogador`.

### Tarefa 4: servidor — "a IA joga este turno" na partida real (Fase 3)

**Arquivos:** modificar `server.py`, `src/lang/erros.js`; criar `tools/test_mestre_ia.py`.

**Interfaces:**
- Produz `async def _ia_joga_janela(self, mid, motivo)` → `bool`: se `self.master_manual_mid != mid` devolve `False` sem efeito; senão zera `master_manual_mid` **antes** de qualquer `await`, roda `gm_phase(m)` via `_isolar` só se o monstro vive, `not _master_touched` e há herói `_ativo`, e libera `master_manual_event` no `finally`; devolve `True`.
- Produz `async def handle_mestre_ia_joga(self, pid, monster_id, auto=False)`.
- Produz no payload `master_manual`: campo `tocou: bool` (`m["_master_touched"]`).
- Produz mensagem `mestre_ia_joga {monster_id, auto?}` no despacho (junto de `mestre_encerrar_monstro`) e `GS.mestreIaJoga(monsterId, {auto})` em `gameState.js`.
- Consome: `_master_manual_window`, `_master_manual_timeout`, `_manual_control_kind`, `_smoke_hold`, `handle_mestre_set_modo` (a lógica de `control_mode`, não a mensagem).

- [ ] **Passo 1: testes falhando em `tools/test_mestre_ia.py`** (fixtures de `test_modo_mestre.py`: `playing_room_com_mestre`, monstro `g1` Manual, herói alvo, `r.gm_phase` trocado por contador):
  - `janela aberta, sem toque: mestre_ia_joga chama a IA uma vez e a janela fecha`;
  - `após o Mestre mover (handle_mestre_mover_monstro_para): mestre_ia_joga NÃO chama a IA e envia erro.ia_so_antes_de_agir; janela segue aberta`;
  - `id de outro monstro / janela fechada / pid que não é o Mestre: nada acontece, sem erro` (foco 2);
  - `Comando: monstro sob command_control_mid não aceita` (`_manual_control_kind != "master"`);
  - `corrida: relógio estourando e botão no mesmo instante → gm_phase chamado exatamente 1 vez` (dois `_ia_joga_janela` concorrentes via `asyncio.gather`) (foco 1);
  - `auto=True sem toque: control_mode vira auto e a IA joga uma vez`;
  - `auto=True com toque: control_mode vira auto, a IA NÃO joga, a janela segue aberta`;
  - `relógio: o teste [41] de test_modo_mestre.py continua verde` (a extração não muda o comportamento);
  - `payload master_manual.tocou` falso antes e verdadeiro depois de agir;
  - `com _smoke_hold ativo o pedido é ignorado`.
- [ ] **Passo 2:** `python -X utf8 tools/test_mestre_ia.py` → falha (`_ia_joga_janela` inexistente).
- [ ] **Passo 3:** extrair `_ia_joga_janela` do bloco pós-`sleep` de `_master_manual_timeout` (que passa a chamá-la com `motivo="timeout Manual"`); implementar `handle_mestre_ia_joga` (guarda `_manual_control_kind == "master"`; ramo do `_smoke_hold`; `auto` grava `control_mode="auto"` e remove `master_target_id`; recusa com `erro.ia_so_antes_de_agir` quando `_master_touched`); acrescentar `tocou` ao `_master_manual_payload`; despachar `mestre_ia_joga` validando `monster_id` como texto; `GS.mestreIaJoga`.
- [ ] **Passo 4:** `erro.ia_so_antes_de_agir` em `erros.js` (pt: "A IA só pode jogar o turno antes de você agir."; en: "The AI can only play the turn before you act.").
- [ ] **Passo 5:** verde: `test_mestre_ia.py`, `test_modo_mestre.py`, `test_robustez_turno.py`, `test_bomba_fumaca_reacao.py`, `test_erros.py`, `test_idioma.py`.
- [ ] **Passo 6: mutação.** Tirar o `not _master_touched` de `_ia_joga_janela` derruba o teste de turno duplo; mover o zerar de `master_manual_mid` para depois do `await` derruba o da corrida.
- [ ] **Passo 7: commit** `Mestre: a IA joga o turno do monstro na janela Manual`.

### Tarefa 5: servidor — IA e modo Auto na mesa do editor (Fase 3)

**Arquivos:** modificar `server.py` (`handle_mestre_ia_joga`, `_teste_combate_preparar_ator`, `_teste_combate_avancar`); testes em `tools/test_mestre_ia.py` (+ uma comparação em `tools/test_simulador_turno.py`).

**Interfaces:**
- `handle_mestre_ia_joga` ganha o ramo da mesa: se `_teste_combate_autorizado(pid)` e o ator atual da fila é o monstro `monster_id` e `_master_touched` é falso → `gm_phase(m)` por `_isolar` e, em seguida, o fim de vez de `handle_teste_encerrar_vez(pid)`.
- `_teste_combate_preparar_ator`: monstro com `control_mode == "auto"` não abre janela: depois do prólogo comum, joga `gm_phase(m)` pelo mesmo caminho que o laço real usa para monstro Auto (o construtor lê `_activate_initiative_actor` e espelha a sequência de prólogos, sem aplicar `_upkeep_inicio_turno_manual` se o caminho real também não o aplica), fecha a vez com `_teste_combate_fechar_vez_atual()` e devolve `False` (turno consumido; a fila avança). Monstro Manual (todos nascem assim na mesa) fica byte-idêntico.

- [ ] **Passo 1: testes falhando:**
  - `mesa: mestre_ia_joga no monstro da vez joga a IA uma vez e a fila avança`;
  - `mesa: após tocar o monstro, mestre_ia_joga recusa`;
  - `mesa: monstro com control_mode auto joga sozinho e a fila para no próximo herói`;
  - `mesa: todos os monstros em auto e um herói: a fila fecha a rodada e para no herói, sem laço infinito` (foco 4);
  - `mesa: sem nenhuma ação do Mestre o estado de N turnos é idêntico ao de antes` (compara com o golden já existente em `test_simulador_turno.py`);
  - `comparação de prólogo: mesmo monstro, mesma semente (random.seed), 3 rodadas — IA pura na partida real × entrega à IA no meio da janela × mesa em auto — recargas (ability_cooldowns, spell_cooldowns), veneno, chamas e regeneração idênticos entre os três`.
- [ ] **Passo 2:** rodar → falha.
- [ ] **Passo 3:** implementar os dois pontos acima. Se `_ativo(p)` não aceitar heróis-teste, o ajuste fica só na seleção de alvos desse caminho (nota do spec), sem mudar `_ativo`.
- [ ] **Passo 4:** verde: `test_mestre_ia.py`, `test_simulador_turno.py`, `test_modo_mestre.py`, `test_robustez_turno.py`.
- [ ] **Passo 5: mutação.** Aplicar `_upkeep_inicio_turno_manual` também no caminho Auto derruba a comparação de prólogo (recarga baixa duas vezes). Desfazer.
- [ ] **Passo 6: commit** `Mestre: IA e modo Auto na mesa do editor`.

### Tarefa 6: aba IA no cliente e fechamento (Fase 3)

**Arquivos:** modificar `src/gameState.js`, `game.js`, `src/lang/interface.js`, `CLAUDE.md`; testes em `tools/test_mestre_barra_cliente.js`.

**Interfaces:**
- Produz `GS.opcoesIa(m, mm)` → `{jogaEste: {habilitado, motivo}, depoisAuto: {habilitado, tambemJogaAgora}}`: `jogaEste.habilitado = !!(mm && mm.mid===m.id && !mm.tocou)`, `motivo = 'ui.mestre.ia.ja_agiu'` quando `mm.tocou`; `depoisAuto.habilitado = !!(mm && mm.mid===m.id)`; `tambemJogaAgora = !mm.tocou`.
- Chaves novas: `ui.mestre.ia.joga_este`, `.joga_este_dica`, `.depois_auto`, `.depois_auto_agora`, `.depois_auto_depois`, `.ja_agiu` (pt/en com as frases do spec).
- Consome: `GS.mestreIaJoga` (tarefa 4), `_renderBarraMestre` (tarefa 3).

- [ ] **Passo 1: testes falhando:** `opcoesIa` nos 4 estados (sem janela; janela sem toque; janela com toque; monstro diferente do da janela); `a aba IA aparece na barra e abre menu com as duas opções`; `"A IA joga este turno" envia mestre_ia_joga sem auto`; `"Deixar com a IA daqui para frente" envia auto:true`; `com toque a primeira opção fica desabilitada com o motivo e a segunda mostra o texto "Você termina este turno; a IA joga a partir do próximo"`; `sem toque a segunda mostra "A IA joga este turno e os próximos"`.
- [ ] **Passo 2:** rodar → falha.
- [ ] **Passo 3:** implementar `opcoesIa` + aba IA em `_renderBarraMestre` + chaves.
- [ ] **Passo 4:** nota no `CLAUDE.md` (seção nova acima de "Resumo da missão"): o que é o cartão/barra, `GS.acoesDoMonstro` (regra nova de ação do Mestre = uma entrada ali **e** no `_habilidade_ativavel_manual` do servidor), `mestre_ia_joga`, `tocou`, a mesa em Auto e os testes.
- [ ] **Passo 5: suítes finais:** `node tools/test_acoes_monstro_cliente.js`, `node tools/test_mestre_barra_cliente.js`, `python -X utf8 tools/test_mestre_ia.py`, `test_modo_mestre.py`, `test_simulador_turno.py`, `test_robustez_turno.py`, `test_interface.py`, `test_idioma.py`, `node tools/test_idioma_cliente.js`, `python -X utf8 tools/dividas.py` (total não maior que 52), `node --check game.js`.
- [ ] **Passo 6: conferência final no navegador, mesa do editor:** 1 herói e 4 monstros; no 1º monstro "A IA joga este turno" (a IA age e a fila anda); no 2º, agir e ver a opção desabilitada; no 3º "Deixar com a IA daqui para frente" e ver que nas rodadas seguintes ele joga sozinho; o 4º jogado à mão. Trocar o idioma com o menu aberto. Em partida real (sala com Mestre) repetir o 1º caso. Parar o servidor de verificação.
- [ ] **Passo 7: commit** `Mestre: aba IA com jogar este turno e deixar com a IA`.
