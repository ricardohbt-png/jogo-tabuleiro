# Controle temporário de herói (fatia 4) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Mecanismo genérico para um herói ficar sob controle inimigo por uma vez (o gatilho real será o Comando da Harpia, que hoje só existe no trabalho não commitado do autor): com Mestre humano, o Mestre joga o herói (mover, atacar aliados, magias, habilidades, itens); sem Mestre, a IA joga o herói contra os aliados dele.

**Architecture:** `GameRoom._tomar_controle_heroi(hero, por_pid)` marca `hero["controle_inimigo"]`. Em `_start_initiative_player_turn`, se a marca existe: com Mestre (`_mestre_ativo()`), `hero["controlador"]` passa a ser o `master_pid` durante a vez (a procuração do Solo com grupo, `heroi_da_acao`, já traduz as mensagens do Mestre) e o dono fica travado; sem Mestre, `_ia_joga_heroi_comandado(hero)` joga a vez (reusa os auxiliares `_bot_*` de `heroi_bot.py`, com aliados no lugar de monstros). A marca e a procuração caem em `_reset_fim_turno_jogador`. O ataque de herói contra aliado é `_heroi_ataca_aliado(hero, alvo)`, novo, pelo funil de dano `_aplicar_dano_alvo`.

**Tech Stack:** `server.py`, `heroi_bot.py`, `src/gameState.js`, `game.js`, testes `tools/test_*.py|js`.

**Spec:** `docs/superpowers/specs/2026-12-03-mestre-itens-inventario-comando-design.md` (fatia 4).

## Global Constraints
- O gatilho do Comando da Harpia NÃO entra aqui (código ainda fora do master); o teste dispara `_tomar_controle_heroi` direto. Ligar o gatilho depois é uma linha.
- Controle dura UMA vez: a vez em que a marca é consumida; nunca persiste para a vez seguinte.
- Dono do herói não age na vez controlada (erro `erro.heroi_sob_comando`); no Solo com grupo a conexão dona também é travada.
- Mestre controla só com `_mestre_ativo()`; sem ele joga a IA.
- Aliado atacado leva dano pelo funil `_aplicar_dano_alvo` (resistências e Protetor valem); nunca ataca a si mesmo nem herói morto.
- Chaves `erro.*`, `narracao.*`, `ui.mestre.*` em pt+en.

## Review Focus
- Herói que morre ou cai durante a vez controlada: a marca e a procuração são limpas.
- Controle pendente quando o herói passa a vez por Esperar ou Último Esforço.
- Dono envia ação durante a vez controlada: recusada sem efeito, nada gasto.
- Mestre desconecta no meio: a vez cai para a IA, sem travar a iniciativa.
- Solo com grupo: herói extra comandado devolve a procuração ao dono original ao fim.

---

### Task 1: Estado e ciclo de vida do controle (servidor)

**Files:** Modify `server.py` (`_tomar_controle_heroi`, hook em `_start_initiative_player_turn`, limpeza em `_reset_fim_turno_jogador`, trava do dono, `_game_state_payload`); Test `tools/test_controle_heroi.py` (novo)

**Interfaces:**
- Produces: `GameRoom._tomar_controle_heroi(hero, por_id) -> bool`; campo `hero["controle_inimigo"] = {"por": <id>, "modo": "mestre"|"ia"}`; `hero["_controlador_original"]`; `game_state.controle_heroi = {hero_id, modo}`.

- [ ] **Step 1: Write the failing tests**: `test_marca_vira_modo_mestre_com_mestre_ativo`, `test_marca_vira_modo_ia_sem_mestre`, `test_mestre_vira_controlador_na_vez_e_o_original_volta_no_fim`, `test_dono_nao_age_na_vez_controlada_sem_gastar_nada`, `test_controle_dura_uma_vez`, `test_heroi_que_morre_limpa_a_marca`, `test_game_state_publica_controle_heroi`.
- [ ] **Step 2: Run** `python -X utf8 tools/test_controle_heroi.py` — Expected: FAIL.
- [ ] **Step 3: Implement** as funções e os ganchos; dono travado em `_is_turn` apenas para mensagens não traduzidas (`self._traduzido` ausente) quando `controle_inimigo.modo == "mestre"`.
- [ ] **Step 4: Run** — Expected: PASS; `tools/test_solo_grupo.py` e `tools/test_modo_mestre.py` — Expected: sem regressão.
- [ ] **Step 5: Commit** `git commit -m "Controle temporário de herói: estado e ciclo de vida"`

### Task 2: Herói ataca aliado

**Files:** Modify `server.py` (`_heroi_ataca_aliado`, `handle_attack` aceita alvo-herói só sob controle); Test `tools/test_controle_heroi.py`

**Interfaces:**
- Consumes: `_rolar_ataque`, `_hero_attack_bonus_with_weapon`, `_aplicar_dano_alvo`.
- Produces: `GameRoom._heroi_ataca_aliado(hero, alvo) -> bool` (acerto/erro, gasta a ação principal e o custo de fome/sede do ataque).

- [ ] **Step 1: Write the failing tests**: `test_ataca_aliado_adjacente_rola_d20_contra_ca_e_gasta_acao`, `test_acerto_aplica_dano_pelo_funil_com_resistencia`, `test_fora_do_alcance_recusa_sem_gastar`, `test_nao_ataca_a_si_nem_morto`, `test_so_ataca_aliado_sob_controle_inimigo`.
- [ ] **Step 2: Run** — Expected: FAIL.
- [ ] **Step 3: Implement** e ligar à mensagem `attack` quando `target_id` é um herói e `controle_inimigo` está ativo.
- [ ] **Step 4: Run** — Expected: PASS.
- [ ] **Step 5: Commit** `git commit -m "Controle temporário de herói: herói ataca aliado"`

### Task 3: A IA joga o herói comandado

**Files:** Modify `heroi_bot.py` (`_bot_perceber(hero, alvos="monstros"|"aliados")`), `server.py` (`_ia_joga_heroi_comandado`); Test `tools/test_controle_heroi.py`

**Interfaces:**
- Produces: `GameRoom._ia_joga_heroi_comandado(hero)`: aproxima do aliado mais próximo e ataca com `_heroi_ataca_aliado`; sem aliado vivo ao alcance, só encerra.

- [ ] **Step 1: Write the failing tests**: `test_ia_ataca_o_aliado_mais_proximo`, `test_ia_anda_ate_o_aliado_e_ataca_se_chegar`, `test_sem_aliado_vivo_encerra_a_vez`, `test_excecao_na_ia_nao_trava_a_iniciativa`, `test_mestre_que_cai_passa_a_vez_para_a_ia`.
- [ ] **Step 2: Run** — Expected: FAIL.
- [ ] **Step 3: Implement** reaproveitando `_bot_caminho`/`_bot_aproximar` e `_isolar`.
- [ ] **Step 4: Run** — Expected: PASS; `tools/test_heroi_bot.py` — Expected: sem regressão.
- [ ] **Step 5: Commit** `git commit -m "Controle temporário de herói: a IA joga contra os aliados"`

### Task 4: Mestre joga o herói (cliente)

**Files:** Modify `src/gameState.js` (`heroiSobMeuControle`), `game.js` (foco e HUD do herói comandado para o Mestre; faixa "sob comando" para o dono); Test `tools/test_controle_heroi_cliente.js` (novo)

**Interfaces:**
- Produces: `GS.heroiSobMeuControle(state) -> hero|null` (herói com `controle_inimigo.modo == "mestre"` na vez, para o Mestre); `GS.heroiSobComando(state, myPid) -> bool` (para o dono).

- [ ] **Step 1: Write the failing test**: as duas funções puras, e que o foco do Mestre segue o herói comandado e volta ao monstro depois.
- [ ] **Step 2: Run** `node tools/test_controle_heroi_cliente.js` — Expected: FAIL.
- [ ] **Step 3: Implement** reaproveitando `_heroiDeProcuracaoEmFoco`/`renderTurnHeroHud` da mesa, sem a trava de `test_mode`; mensagens do Mestre levam `heroi`.
- [ ] **Step 4: Run** — Expected: PASS; `node tools/test_mesa_herois_cliente.js` — Expected: sem regressão.
- [ ] **Step 5: Commit** `git commit -m "Controle temporário de herói: Mestre joga o herói comandado"`

### Task 5: Documentar e verificar no navegador

**Files:** Modify `CLAUDE.md`

- [ ] **Step 1:** Rodar as suítes do controle, do Solo com grupo, do Mestre e da mesa — Expected: verde.
- [ ] **Step 2:** Em porta privada, na mesa, comandar um herói (`_tomar_controle_heroi` por script) e conferir Mestre jogando e IA jogando; parar o servidor pela porta.
- [ ] **Step 3:** Nota no `CLAUDE.md`; commit `git commit -m "docs: controle temporário de herói"`.
