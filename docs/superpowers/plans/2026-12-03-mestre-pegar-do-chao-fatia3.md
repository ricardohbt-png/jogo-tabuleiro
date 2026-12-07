# Monstro pega item do chão (fatia 3) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Na janela Manual, o Mestre manda o monstro pegar um item do chão adjacente (ação livre); o item vai para a bolsa do monstro e pode ser equipado ou usado pelas fatias 1 e 2.

**Architecture:** Mensagem `mestre_pegar_item {monster_id, ground_id}` espelha `handle_pickup_item` do herói. Equipamento vai para `equipment_bag_gear`, consumível para `equipment_consumables`; o resto é recusado. O clique do Mestre numa casa com item, adjacente ao monstro da janela, dispara a mensagem.

**Tech Stack:** `server.py`, `src/gameState.js`, `game.js`, testes `tools/test_*.py|js`.

**Spec:** `docs/superpowers/specs/2026-12-03-mestre-itens-inventario-comando-design.md` (fatia 3).

## Global Constraints
- Ação livre: não gasta ação nem ação bônus; só na janela Manual (`_manual_control_kind`).
- Adjacência pela pegada inteira do monstro (monstro 2×2 pega de qualquer casa do perímetro), distância de Chebyshev ≤ 1.
- Limite da bolsa do monstro: `MONSTRO_BOLSA_MAX = 12` itens (equipamento + consumíveis).
- Ouro e munição no chão: recusados com erro (monstro não carrega).
- Chaves `erro.*` e `narracao.*` pt+en.

## Review Focus
- Item pego some do chão exatamente uma vez (dois cliques seguidos: o segundo erra sem duplicar).
- Bolsa cheia: recusa sem remover o item do chão.
- Monstro grande (2×2) adjacente por um canto.
- Item pego e equipado em seguida muda a ficha (integra com `_recalcular_equipamento_monstro`).
- Monstro morto com item pego: cai no saque uma vez.

---

### Task 1: `mestre_pegar_item` no servidor

**Files:** Modify `server.py` (handler + dispatcher), `src/lang/erros.js`, `src/lang/narracao.js`; Test `tools/test_mestre_pegar_item_monstro.py` (novo)

**Interfaces:**
- Consumes: `self.ground_items[gid] = {id, item, pos}`, `_manual_control_kind`, `_slot_de_equipamento_monstro(item)`, `_debitar_acao_mestre`.
- Produces: `GameRoom.handle_mestre_pegar_item(pid, monster_id, ground_id)`; `MONSTRO_BOLSA_MAX = 12`.

- [ ] **Step 1: Write the failing tests**: `test_pega_equipamento_para_a_bolsa_de_equipamento`, `test_pega_consumivel_para_a_bolsa_de_itens`, `test_item_some_do_chao_uma_vez`, `test_longe_recusa_sem_mexer_no_chao`, `test_monstro_2x2_pega_pelo_canto`, `test_bolsa_cheia_recusa_e_item_fica_no_chao`, `test_ouro_e_municao_recusados`, `test_nao_gasta_acao_nem_bonus`, `test_so_na_janela_manual_do_monstro`, `test_pegar_e_equipar_muda_a_ficha`.
- [ ] **Step 2: Run** `python -X utf8 tools/test_mestre_pegar_item_monstro.py` — Expected: FAIL (handler inexistente).
- [ ] **Step 3: Implement** o handler (valida janela Manual, monstro vivo, item no chão, adjacência pela pegada, tipo de item e bolsa) e registrar `mestre_pegar_item` no dispatcher; erros `erro.item_nao_carregavel_por_monstro` e `erro.bolsa_do_monstro_cheia`, narração `narracao.mestre_monstro_pega_item`.
- [ ] **Step 4: Run** — Expected: PASS; `tools/test_ground_items.py` e `tools/test_modo_mestre.py` — Expected: sem regressão.
- [ ] **Step 5: Commit** `git commit -m "Modo Mestre: monstro pega item do chão"`

### Task 2: Clique do Mestre e dica no cliente

**Files:** Modify `src/gameState.js` (`mestrePegarItem`, `itemDoChaoAoAlcanceDoMonstro`), `game.js` (ramo de clique do Mestre, ~60730); Test `tools/test_mestre_pegar_item_cliente.js` (novo)

**Interfaces:**
- Produces: `GS.mestrePegarItem(monsterId, groundId)`; `GS.itemDoChaoAoAlcanceDoMonstro(state, m, tx, ty) -> ground item | null` (puro; pegada inteira, Chebyshev ≤ 1, só item, não ouro).

- [ ] **Step 1: Write the failing test**: função pura acerta adjacência para 1×1 e 2×2, ignora ouro, devolve `null` longe; o ramo de clique usa `mestrePegarItem` só com o monstro da janela Manual (`master_manual.mid`); mensagem e dispatcher falam `mestre_pegar_item`.
- [ ] **Step 2: Run** `node tools/test_mestre_pegar_item_cliente.js` — Expected: FAIL.
- [ ] **Step 3: Implement** a função pura, o sender e o ramo de clique (antes da seleção de monstro), com `toast` de erro vindo do servidor.
- [ ] **Step 4: Run** — Expected: PASS; `node tools/test_mestre_barra_cliente.js` — Expected: PASS.
- [ ] **Step 5: Commit** `git commit -m "Modo Mestre: clicar no item do chão manda o monstro pegar"`

### Task 3: Documentar e verificar no navegador

**Files:** Modify `CLAUDE.md`

- [ ] **Step 1:** Rodar as suítes do Mestre e `tools/test_ground_items.py` — Expected: verde.
- [ ] **Step 2:** Em porta privada, na mesa "Testar como Mestre", largar um escudo ao lado de um monstro (`ground_items`), clicar nele, conferir a bolsa e equipar; parar o servidor pela porta.
- [ ] **Step 3:** Nota no `CLAUDE.md` e commit `git commit -m "docs: monstro pega item do chão"`.
