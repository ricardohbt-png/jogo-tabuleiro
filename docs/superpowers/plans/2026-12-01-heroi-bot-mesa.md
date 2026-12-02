# Herói-bot na mesa do editor — plano de implementação

> **Para quem executa:** use superpowers:executing-plans (ou subagent-driven-development). Os passos usam caixas `- [ ]`.

**Objetivo:** um herói de teste marcado 🤖 joga sozinho na mesa do editor, em duas velocidades (normal e "rodar tudo"), e entrega um relatório do resultado.

**Arquitetura:** mixin novo `heroi_bot.py` (`HeroiBot`, base de `GameRoom`, no estilo de `monster_intent.py`) com a decisão; o bot age só pela ponte existente `handle_teste_acao_heroi`. A fila `test_combat` chama o bot quando o ator da vez é o herói automático. O cliente ganha interruptor, botões e painel de relatório.

**Tecnologia:** Python (`server.py`, `heroi_bot.py`, testes em `tools/*.py` no estilo de `tools/test_mestre_ia.py` e `tools/test_simulador_turno.py`), JS puro (`src/gameState.js`, `game.js`, testes node com `tools/js_teste_util.js`).

**Spec:** `docs/superpowers/specs/2026-12-01-heroi-bot-mesa-design.md`

## Restrições globais

- Estado primeiro: decisão do bot no servidor; `gameState.js` só senders e getters (sem DOM/THREE); `game.js` só desenha.
- Sem bot marcado, a mesa fica byte-idêntica à de hoje (`tools/test_simulador_turno.py` e `tools/test_mestre_ia.py` continuam verdes sem alteração).
- O bot só age por `handle_teste_acao_heroi` (`move`, `attack`, `magia`, `hero_skill`) e `handle_open_door`/`handle_use_item` pelos mesmos caminhos do herói; nunca grava posição, PV ou recurso direto. Só percebe o que um herói perceberia: monstros por `_heroi_enxerga_monstro`, mapa só em casas `explored`.
- Toda decisão e todo passo do bot passam por `_isolar`; exceção encerra a vez do bot e entra no relatório.
- `game.js`, `server.py`, `CLAUDE.md` e `src/lang/interface.js` estão em CRLF: edite com Edit ou script que normaliza a quebra de linha.
- Texto novo: chave `ui.<...>` em `interface.js` com `pt` e `en` e os mesmos `{parâmetros}`; erro de servidor novo: `T("erro.<slug>")` em `erros.js`. `python -X utf8 tools/dividas.py` não pode passar de 52.
- Teste verifica comportamento, não forma (`js_teste_util.js`; servidor: chamadas reais). Prove cada teste novo por mutação.
- Servidor de verificação só em porta própria: `LFH_PORT=<n> python -X utf8 server.py`; nunca a 8765. Pare-o depois.
- Campo novo em `GameRoom` entra em `FOTO_SALA_CATEGORIAS` (categoria `efemero`).
- Constantes ajustáveis no topo de `heroi_bot.py`: `BOT_PAUSA_S = 0.6`, `BOT_SEM_PROGRESSO_RODADAS = 8`, `BOT_TETO_RODADAS = 60`, `BOT_PV_BAIXO = 0.4`.

## Foco de revisão (o que os testes das tarefas não cobrem por si e pode quebrar na mão de quem usa)

1. Masmorra com porta trancada ou mecanismo que o bot não resolve: ele marca "travou" com a casa e para; não repete a mesma ação a cada rodada. Tarefa 4.
2. Herói automático morre no meio da fila ou o Mestre apaga o bot com a fila andando: a fila continua e o relatório fecha. Tarefa 5.
3. Mestre põe um monstro em Manual com "rodar tudo" ligado: o modo "tudo" o devolve a Auto e avisa; nunca espera um humano que não existe. Tarefa 6.
4. Mira ou habilidade inválida (alvo fora de alcance, recarga): erro vira "ação inválida" anotada e o bot passa à próxima prioridade; nunca repete a mesma jogada inválida na vez. Tarefa 3.
5. Dois heróis de teste, um automático e um manual: o manual segue esperando o Mestre; só um automático por sala (marcar outro desmarca). Tarefa 1.

## Estrutura de arquivos

- Criar `heroi_bot.py`, `tools/test_heroi_bot.py`, `tools/test_heroi_bot_cliente.js`.
- Modificar `server.py` (base `HeroiBot` de `GameRoom`, `_teste_combate_preparar_ator`, `_teste_combate_avancar`, despacho, `game_state`), `src/gameState.js`, `game.js`, `game.css`, `src/lang/interface.js`, `src/lang/erros.js`, `CLAUDE.md`.

---

### Tarefa 1: marcação do herói automático e estado do bot

**Arquivos:** `heroi_bot.py` (novo), `server.py`, `src/gameState.js`; teste `tools/test_heroi_bot.py`.

**Interfaces:**
- Produz em `heroi_bot.py` a classe `HeroiBot` com `self.bot = {"hero_id": None, "velocidade": "normal", "rodando": False, "relatorio": None}` criado por `_bot_iniciar_estado()` (chamado no fim de `_criar_sala_teste_masmorra`) e `def _bot_ativo(self, hero) -> bool` (True só se `self.bot["hero_id"] == hero["id"]` e a sala é `test_mode`).
- Produz mensagem `teste_bot_ligar {hero_id, ligado: bool}` → `async def handle_teste_bot_ligar(self, pid, hero_id, ligado)`: só o Mestre da mesa (`pid == master_pid`), herói existente com `test_hero`; ligar desmarca o anterior (um bot por sala); desligar com a fila andando mantém o herói na fila como manual.
- Produz em `game_state` o bloco `bot` (`hero_id`, `velocidade`, `rodando`, `relatorio`) só em `test_mode`.
- Produz em `gameState.js`: `GS.testeBotLigar(heroId, ligado)` e getter `GS.bot()`.

- [ ] **Passo 1: testes falhando em `tools/test_heroi_bot.py`:** `ligar marca o herói e aparece no payload`; `ligar um segundo herói desmarca o primeiro`; `desligar limpa`; `pid que não é o Mestre ou herói inexistente/não-teste: nada acontece, sem erro`; `fora de sala de teste o bloco bot não existe no payload`.
- [ ] **Passo 2:** rodar → falha (`handle_teste_bot_ligar` inexistente).
- [ ] **Passo 3:** criar `heroi_bot.py` e implementar `_bot_iniciar_estado`, `_bot_ativo`, `handle_teste_bot_ligar`; acrescentar `HeroiBot` às bases de `GameRoom`; `bot` em `FOTO_SALA_CATEGORIAS` (efemero); bloco `bot` no `_game_state_payload`; despachar `teste_bot_ligar` junto de `teste_iniciar_combate`; `GS.testeBotLigar`/`GS.bot()`.
- [ ] **Passo 4:** verde: `test_heroi_bot.py`, `test_simulador_turno.py`, `test_mestre_ia.py`, `test_modo_mestre.py`.
- [ ] **Passo 5: mutação.** Não desmarcar o anterior derruba o teste do segundo bot. Desfazer.
- [ ] **Passo 6: commit** `Bot: marcar o herói automático na mesa do editor`.

### Tarefa 2: percepção e caminho do bot

**Arquivos:** `heroi_bot.py`; teste `tools/test_heroi_bot.py`.

**Interfaces:**
- Produz `def _bot_perceber(self, hero) -> dict` com `{"inimigos": [monstro vivo visto por _heroi_enxerga_monstro, ordenados por distância], "pv_frac": float, "acao": bool livre, "bonus": bool livre, "moves": int}`.
- Produz `def _bot_caminho(self, hero, destino_casas: list[tuple]) -> list[tuple] | None`: menor caminho (BFS 8 direções, custo do terreno via os mesmos bloqueios de `handle_move`: `_blocks_tile`, `_entity_blocks`, portas fechadas só como destino) do herói até a casa mais próxima do conjunto; só atravessa casas `explored`; `None` se não há.
- Consome: `_heroi_enxerga_monstro`, `_blocks_tile`, `_entity_blocks`, `self.explored`.

- [ ] **Passo 1: testes falhando:** `percebe só monstro visível (um atrás de parede fica fora)`; `ordena por distância`; `caminho contorna parede e chega à casa adjacente ao alvo`; `caminho nulo quando fechado por parede`; `não atravessa casa não explorada`; `não passa por cima de monstro`.
- [ ] **Passo 2:** rodar → falha.
- [ ] **Passo 3:** implementar as duas funções (reaproveite os predicados existentes, sem copiar a regra de bloqueio).
- [ ] **Passo 4:** verde. **Passo 5: mutação:** percepção ignorando `_heroi_enxerga_monstro` derruba o teste de parede.
- [ ] **Passo 6: commit** `Bot: percepção e caminho`.

### Tarefa 3: decisão de combate e ações

**Arquivos:** `heroi_bot.py`; teste `tools/test_heroi_bot.py`.

**Interfaces:**
- Produz `BOT_HABILIDADE_PREFERIDA: dict[str, list[dict]]` por `class_id` (ponto de partida: warrior `golpe_devastador`/`mira` via `buffs` do ataque; mage magia de dano conhecida com slot; cleric `cura` em aliado ferido senão ataque; rogue `ataque_furtivo` é passivo (só ataque); paladin `golpe_sagrado`; bard `cancao_heroica`).
- Produz `async def _bot_agir(self, hero) -> str`: faz UMA ação e devolve `"atacou"|"curou"|"moveu"|"recuou"|"invalida"|"nada"`; usa só `handle_teste_acao_heroi`. Prioridade: PV ≤ `BOT_PV_BAIXO` → cura/poção ou recuar; inimigo ao alcance → habilidade pronta + ataque; inimigo visível longe → um passo no `_bot_caminho` até casa de ataque; senão `"nada"` (a exploração é da tarefa 4).
- Regra de jogada inválida: erro enviado ao Mestre durante a ação (capturado por contador em `send_to`) → devolve `"invalida"` e grava `self.bot["invalidas"][chave]` para não repetir a mesma jogada na vez.

- [ ] **Passo 1: testes falhando (sala real da mesa, `tools/test_simulador_turno.py` como fixture):** `ataca o inimigo adjacente (HP do monstro cai)`; `aproxima quando o inimigo está longe (distância diminui)`; `recua com PV ≤ 40% quando ainda há movimento`; `cura aliado ferido com o Clérigo`; `jogada inválida não se repete na mesma vez`; `sem inimigo visível devolve "nada"`; `cada uma das seis classes joga uma vez, sem exceção`.
- [ ] **Passo 2:** rodar → falha.
- [ ] **Passo 3:** implementar tabela e `_bot_agir`.
- [ ] **Passo 4:** verde. **Passo 5: mutação:** remover a gravação de `invalidas` derruba o teste de repetição.
- [ ] **Passo 6: commit** `Bot: decisão de combate e ações`.

### Tarefa 4: exploração, portas e anti-trava

**Arquivos:** `heroi_bot.py`; teste `tools/test_heroi_bot.py`.

**Interfaces:**
- Produz `async def _bot_explorar(self, hero) -> str`: devolve `"moveu"|"abriu"|"nada"`; escolhe a porta fechada ou casa de fronteira (explorada vizinha a não explorada) mais próxima por `_bot_caminho`; adjacente a porta fechada → `handle_open_door` (porta trancada por condição/chave: não conta como progresso e entra em `self.bot["bloqueios"]`).
- Produz `def _bot_progresso(self, hero) -> tuple` (assinatura: casas exploradas, PV total dos inimigos, objetivos cumpridos, rodada) e `def _bot_travado(self) -> dict | None` → `{"onde": [x,y], "causa": "porta_trancada"|"sem_caminho"|"sem_alvo"}` quando a assinatura não mudou por `BOT_SEM_PROGRESSO_RODADAS` rodadas.

- [ ] **Passo 1: testes falhando:** `sem inimigo: caminha até a porta e a abre`; `entra na sala e segue explorando`; `porta trancada por condição: não repete, "travou" com causa porta_trancada e a casa`; `mapa sem caminho: "travou" sem_caminho`; `progresso reinicia o contador`; `exploração nunca usa casa não explorada como caminho`.
- [ ] **Passo 2:** rodar → falha.
- [ ] **Passo 3:** implementar.
- [ ] **Passo 4:** verde. **Passo 5: mutação:** tirar a checagem de sem-progresso derruba o teste da porta trancada (laço sem parar).
- [ ] **Passo 6: commit** `Bot: exploração, portas e detecção de travamento`.

### Tarefa 5: o bot na fila (velocidade normal)

**Arquivos:** `heroi_bot.py`, `server.py`; teste `tools/test_heroi_bot.py`.

**Interfaces:**
- Produz `async def _bot_jogar_vez(self, hero)`: laço `_bot_agir` → `_bot_explorar` até `"nada"`/`"invalida"` sem alternativa ou recursos zerados (teto de 30 ações por vez), com `await asyncio.sleep(BOT_PAUSA_S)` e `push_state()` entre ações quando `bot["velocidade"] == "normal"`; encerra a vez por `handle_teste_encerrar_vez`; tudo por `_isolar`; exceção → relatório `acoes["erro"] += 1` e encerra a vez.
- Altera `_teste_combate_preparar_ator`: se o ator é herói e `_bot_ativo(hero)`, depois do prólogo normal do herói chama `_bot_jogar_vez` em vez de esperar o Mestre (retorna True como hoje, a vez é encerrada pelo próprio bot). Sem bot ativo: byte-idêntico.

- [ ] **Passo 1: testes falhando:** `a vez do herói automático acaba sozinha e a fila anda até o Mestre`; `com pausa zero o estado é enviado entre ações` (`push_state` contado); `exceção na decisão: a vez termina, a fila continua e o erro entra no relatório` (foco 2); `herói automático morre: a fila segue e fecha`; `sem bot marcado: o estado de 10 vezes é idêntico ao de antes` (compara com `test_simulador_turno.py`); `herói manual ao lado de um automático continua esperando o Mestre` (foco 5).
- [ ] **Passo 2:** rodar → falha.
- [ ] **Passo 3:** implementar `_bot_jogar_vez` e a ligação no preparar do herói.
- [ ] **Passo 4:** verde: `test_heroi_bot.py`, `test_simulador_turno.py`, `test_mestre_ia.py`, `test_modo_mestre.py`, `test_robustez_turno.py`.
- [ ] **Passo 5: mutação:** não encerrar a vez ao fim derruba o primeiro teste. **Passo 6: commit** `Bot: joga a vez do herói automático na fila`.

### Tarefa 6: "rodar tudo", parar e relatório

**Arquivos:** `heroi_bot.py`, `server.py`, `src/lang/erros.js`; teste `tools/test_heroi_bot.py`.

**Interfaces:**
- Produz mensagens `teste_bot_rodar {}` (`handle_teste_bot_rodar`) e `teste_bot_parar {}` (`handle_teste_bot_parar`), só do Mestre da mesa; `rodar` exige herói automático e fila ativa (se a fila não está ativa, inicia o combate como `handle_teste_iniciar_combate`); recusa com `erro.bot_sem_heroi_automatico` quando não há bot.
- `async def _bot_rodar_tudo(self)`: seta `velocidade="tudo"`, `rodando=True`, monstros vivos para `control_mode="auto"` (anota os que estavam Manual), roda `handle_teste_encerrar_vez`-equivalente sem pausas até: objetivo principal cumprido (`mission_complete_pending`), herói morto, `_bot_travado()`, `BOT_TETO_RODADAS`, ou `teste_bot_parar`. Devolve o relatório e restaura `velocidade="normal"`, `rodando=False`.
- Relatório: `{"resultado": "venceu"|"morreu"|"travou"|"teto"|"parado", "rodadas", "objetivos": [{id, feito}], "pv_final", "mortes", "travou_em", "acoes": {atacou, curou, moveu, recuou, abriu, invalida, erro}}`; enviado em `bot_relatorio` e guardado em `self.bot["relatorio"]`.

- [ ] **Passo 1: testes falhando:** `rodar tudo contra um goblin fraco: resultado venceu, rodadas > 0, ações contadas`; `herói fraco contra monstro forte: resultado morreu`; `sala sem caminho: travou com causa`; `teto de rodadas curto: resultado teto, sem laço infinito` (com `asyncio.wait_for`); `parar no meio: resultado parado`; `monstro Manual durante tudo volta a Auto` (foco 3); `sem bot: rodar recusa com o erro`; `o relatório é enviado uma vez e fica no payload`.
- [ ] **Passo 2:** rodar → falha.
- [ ] **Passo 3:** implementar.
- [ ] **Passo 4:** verde (mesmas suítes da tarefa 5). **Passo 5: mutação:** tirar o teto derruba o teste do teto; não devolver monstro a Auto derruba o do foco 3.
- [ ] **Passo 6: commit** `Bot: rodar tudo, parar e relatório`.

### Tarefa 7: cliente, nota e fechamento

**Arquivos:** `src/gameState.js`, `game.js`, `game.css`, `src/lang/interface.js`, `CLAUDE.md`; teste `tools/test_heroi_bot_cliente.js`.

**Interfaces:**
- Produz `GS.testeBotRodar()`, `GS.testeBotParar()`; função pura `GS.linhasRelatorioBot(rel)` → lista de `{chave, params}` para o painel (resultado, rodadas, objetivos, PV final, mortes, travou_em, ações) sem texto fixo.
- Produz em `game.js`: interruptor 🤖 por herói de teste na ficha da mesa, botões "▶ Rodar tudo" e "⏸ Parar" no painel do Mestre quando `GS.bot().hero_id` existe, e `_mostrarRelatorioBot(rel)` (`#bot-relatorio`, fecha por botão/Esc).
- Chaves novas (pt/en) em `ui.bot.*`: `automatico`, `rodar_tudo`, `parar`, `relatorio_titulo`, `resultado.venceu|morreu|travou|teto|parado`, `causa.porta_trancada|sem_caminho|sem_alvo`, rótulos das linhas; e `erro.bot_sem_heroi_automatico` em `erros.js`.

- [ ] **Passo 1: testes falhando (node):** `interruptor envia teste_bot_ligar com o herói e o valor`; `Rodar tudo e Parar enviam as mensagens`; `os botões só existem com bot marcado`; `linhasRelatorioBot cobre cada resultado e a causa de travamento`; `todo resultado e causa do servidor tem chave pt e en` (varrendo os resultados do servidor); `o painel abre com o relatório recebido`.
- [ ] **Passo 2:** rodar → falha. **Passo 3:** implementar cliente e chaves.
- [ ] **Passo 4:** nota no `CLAUDE.md` (seção nova acima de "Cartão e barra do Mestre"): o que é, onde roda (só mesa do editor), as duas velocidades, as constantes, o relatório, o que o bot não resolve, os testes.
- [ ] **Passo 5: suítes finais:** `python -X utf8 tools/test_heroi_bot.py`, `node tools/test_heroi_bot_cliente.js`, `test_simulador_turno.py`, `test_mestre_ia.py`, `test_modo_mestre.py`, `test_robustez_turno.py`, `test_protocolo_robustez.py`, `test_interface.py`, `test_idioma.py`, `node tools/test_idioma_cliente.js`, `dividas.py` (≤ 52), `node --check game.js`.
- [ ] **Passo 6: conferência no navegador, mesa do editor (porta própria):** adicionar 1 Guerreiro, marcá-lo 🤖, 2 monstros; velocidade normal: o bot anda, ataca e a vez passa ao Mestre sem clique; "Rodar tudo": relatório aparece com resultado e números; numa masmorra com porta trancada: "travou" com a casa; "Parar" no meio. Parar o servidor.
- [ ] **Passo 7: commit** `Bot: interruptor, botões e relatório na mesa do editor`.
