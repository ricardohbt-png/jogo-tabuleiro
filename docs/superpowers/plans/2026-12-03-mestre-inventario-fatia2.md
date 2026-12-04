# Inventário completo do monstro (fatia 2) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** O Mestre equipa e desequipa itens do monstro na janela Manual, a ficha dele muda de verdade (CA, ataque, dano, PV, movimento, visão) e o inventário mostra os status temporários.

**Architecture:** `_recalcular_equipamento_monstro(m)` aplica só a diferença entre o que o equipamento atual concede e o que já foi aplicado (`m["_equip_aplicado"]`). Duas mensagens novas (`mestre_equipar_item`, `mestre_desequipar_item`) são ação livre do Mestre. O cliente lê tudo de `GS.inventarioMonstro` e `GS.statusTemporariosMonstro` (puras).

**Tech Stack:** `server.py`, `src/gameState.js`, `game.js`, testes `tools/test_*.py|js`.

**Spec:** `docs/superpowers/specs/2026-12-03-mestre-itens-inventario-comando-design.md` (seção "Decisão após recon da fatia 2 (A')").

## Global Constraints
- Estado antes do visual; `gameState.js` sem DOM.
- Ação livre: não gasta ação nem ação bônus; só na janela Manual do monstro (`_manual_control_kind`).
- Chaves novas: `ui.mestre.*` em `src/lang/interface.js`, erros em `src/lang/erros.js` (pt+en).
- `game.js`, `server.py`, `CLAUDE.md` em CRLF no checkout principal; neste worktree são LF: use Edit/patch por âncora.
- Bônus de poção (`equipment_attack_bonus` somado por `handle_mestre_usar_item`) e corrosão nunca são apagados por equipar/desequipar.

## Review Focus
- Equipar e desequipar a mesma arma 20 vezes volta exatamente à ficha original (CA, ataque, dano, PV, movimento).
- Arma de duas mãos com escudo equipado; dois itens para o mesmo slot (o antigo volta à bolsa).
- Poção de ataque bebida antes de trocar de arma: o bônus continua.
- Monstro morto com equipamento na bolsa e no corpo: tudo cai no saque, sem duplicar.
- Item equipado corroído/quebrado pelos mutadores existentes (`_corroer_equipamento` do monstro) não é recalculado de volta.

---

### Task 1: Contribuição do equipamento como função pura (refator sem mudar comportamento)

**Files:** Modify `server.py` (`_aplicar_equipamentos_monstro`, ~14307); Test `tools/test_equipamento_monstro_recalculo.py` (novo)

**Interfaces:**
- Produces: `_contribuicao_equipamento_monstro(m, items) -> dict` com chaves `ac, atk, dmg, vision, hp, move, spell_dc, spell_area` (inteiros); `_aplicar_equipamentos_monstro(m)` passa a usá-la e grava `m["_equip_aplicado"]`.

- [ ] **Step 1: Write the failing test** `test_refator_nao_muda_nenhum_spawn`: para cada `MONSTER_DEFS` com `equipment_enabled`, 40 spawns com `random.seed(i)`; compara `ac, max_hp, hp, movement, equipment_*_bonus, attacks` contra um "golden" gerado pelo código antigo (`git stash`-free: o teste guarda o resultado de `_aplicar_equipamentos_monstro` antigo copiado como `_antigo(m)` dentro do próprio teste) e exige `m["_equip_aplicado"]` presente quando há equipamento.
- [ ] **Step 2: Run** `python -X utf8 tools/test_equipamento_monstro_recalculo.py` — Expected: FAIL (`_equip_aplicado` não existe).
- [ ] **Step 3: Implement** extraindo as somas de `ac_bonus`, `atk_bonus`, `damage_bonus`, `vision_bonus`, `hp_bonus`, `move_bonus`, `spell_dc_bonus`, `spell_area_bonus` para `_contribuicao_equipamento_monstro` (o ajuste do Bardo `ac_bonus - 1` entra nela) e gravar o dict em `m["_equip_aplicado"]`; o resto (lista de ataques, veneno, bag) fica onde está.
- [ ] **Step 4: Run** o teste — Expected: PASS; `python -X utf8 tools/test_goblin_combatente_equipamento.py` e `tools/test_xama_voto_guardiao.py` — Expected: PASS.
- [ ] **Step 5: Commit** `git commit -m "Monstro: contribuição do equipamento vira função pura"`

### Task 2: Recalcular por diferença

**Files:** Modify `server.py`; Test `tools/test_equipamento_monstro_recalculo.py`

**Interfaces:**
- Consumes: `_contribuicao_equipamento_monstro`.
- Produces: `_recalcular_equipamento_monstro(m)` — recalcula contribuição, aplica `novo - aplicado` em `m["ac"]`, `equipment_attack_bonus`, `equipment_damage_bonus`, `equipment_vision_bonus`, `max_hp`/`hp` (PV atual sobe com o máximo, nunca passa dele nem fica abaixo de 1), `movement`, `gear_spell_dc_bonus`, `gear_spell_area_bonus`; refaz `m["attacks"]` a partir da arma de `equipment_items` (ou de `equipment_base_attacks` sem arma); atualiza `m["_equip_aplicado"]`.

- [ ] **Step 1: Write the failing tests**: `test_equipar_e_desequipar_20_vezes_volta_a_ficha_original`, `test_equipar_escudo_soma_ca_e_remover_subtrai`, `test_trocar_arma_refaz_ataque_dado_e_bonus`, `test_bonus_de_pocao_sobrevive_a_troca_de_arma` (soma 2 em `equipment_attack_bonus` por fora e confere +2 depois do recálculo), `test_pv_atual_acompanha_pv_maximo_sem_curar_alem`.
- [ ] **Step 2: Run** — Expected: FAIL (função não existe).
- [ ] **Step 3: Implement** `_recalcular_equipamento_monstro` como `GameRoom` não precisa: função de módulo ao lado de `_aplicar_equipamentos_monstro`.
- [ ] **Step 4: Run** — Expected: PASS.
- [ ] **Step 5: Commit** `git commit -m "Monstro: recalcular equipamento por diferença"`

### Task 3: Equipar e desequipar pelo Mestre (servidor)

**Files:** Modify `server.py` (dispatcher + `handle_mestre_equipar_item`, `handle_mestre_desequipar_item`, saque em `_monster_dies`); Test `tools/test_mestre_equipar_monstro.py` (novo)

**Interfaces:**
- Consumes: `_recalcular_equipamento_monstro`, `_slot_category_for_item(item)`.
- Produces: mensagens `mestre_equipar_item {monster_id, item_id}` e `mestre_desequipar_item {monster_id, slot}`; campo novo `m["equipment_bag_gear"]` (equipamento carregado e não vestido); `GS`-visível em `game_state.monsters[]`.

- [ ] **Step 1: Write the failing tests**: `test_equipar_move_da_bolsa_para_o_slot_e_recalcula`, `test_item_no_mesmo_slot_volta_para_a_bolsa`, `test_duas_maos_recusa_com_escudo_sem_gastar_nada`, `test_nao_gasta_acao_nem_bonus`, `test_so_na_janela_manual_do_monstro`, `test_saque_inclui_vestido_e_bolsa_sem_duplicar`.
- [ ] **Step 2: Run** — Expected: FAIL.
- [ ] **Step 3: Implement** os dois handlers (valida `_manual_control_kind`, monstro vivo, slot por `_slot_category_for_item`, conflito arma 2 mãos × escudo, move o item entre `equipment_items`/`equipment_bag_gear`, chama o recálculo, `push_state`) e registra as mensagens no dispatcher; no saque, acrescenta `equipment_bag_gear` ao que já cai de `equipment_items`.
- [ ] **Step 4: Run** — Expected: PASS; `tools/test_modo_mestre.py` — Expected: sem regressão.
- [ ] **Step 5: Commit** `git commit -m "Modo Mestre: equipar e desequipar itens do monstro"`

### Task 4: Inventário do cliente (equipar por gesto)

**Files:** Modify `src/gameState.js` (`inventarioMonstro`, senders), `game.js` (`_inventarioMonstroHTML`, `_barraMestrePop`); Test `tools/test_inventario_monstro_cliente.js` ([10])

**Interfaces:**
- Produces: `GS.mestreEquiparItem(monsterId, itemId)`, `GS.mestreDesequiparItem(monsterId, slot)`; `GS.inventarioMonstro(m).bolsa` inclui `equipment_bag_gear` com `equipavel: true`.

- [ ] **Step 1: Write the failing test** [10]: equipamento em `equipment_bag_gear` aparece na bolsa com `equipavel`; clique direito/duplo clique em equipamento da bolsa envia `mestre_equipar_item`; no slot ocupado envia `mestre_desequipar_item`; consumível continua indo por `mestreUsarItem`.
- [ ] **Step 2: Run** `node tools/test_inventario_monstro_cliente.js` — Expected: FAIL no [10].
- [ ] **Step 3: Implement** os dois senders e o roteamento no `_ligarGestosItemMonstro` (item equipável → equipar; célula de slot → desequipar), com dica de custo "livre".
- [ ] **Step 4: Run** — Expected: PASS; `node tools/test_mestre_barra_cliente.js` — Expected: PASS.
- [ ] **Step 5: Commit** `git commit -m "Modo Mestre: equipar itens do monstro por gesto no inventário"`

### Task 5: Status temporários na ficha e no cartão

**Files:** Modify `src/gameState.js`, `game.js`; Test `tools/test_status_temporarios_monstro_cliente.js` (novo)

**Interfaces:**
- Produces: `GS.statusTemporariosMonstro(m, rodada) -> [{id, icone, nomeChave, rodadas|null, detalhe}]` lendo `invisivel_magico_rodadas`, `barreira_arcana_rodadas`/`_reducao`, `protecao_pocoes_elementais`, `visao_escuro_rodadas`, `potion_regen_pool`, veneno nas armas (`poison_slots`), `oculto_vela`, bônus de poção (`equipment_attack_bonus` acima do concedido por `_equip_aplicado`).

- [ ] **Step 1: Write the failing test** com um monstro sintético carregando cada campo: uma entrada por status, `rodadas` correto, nada para campo ausente, ordem estável.
- [ ] **Step 2: Run** `node tools/test_status_temporarios_monstro_cliente.js` — Expected: FAIL.
- [ ] **Step 3: Implement** a função pura, as chaves `ui.mestre.status.*` (pt+en) e o desenho dos chips na seção Inventário da ficha e no cartão do Mestre.
- [ ] **Step 4: Run** — Expected: PASS; `python -X utf8 tools/test_interface.py` — Expected: PASS.
- [ ] **Step 5: Commit** `git commit -m "Modo Mestre: status temporários do monstro no inventário"`

### Task 6: Documentar e verificar no navegador

**Files:** Modify `CLAUDE.md`

- [ ] **Step 1:** Rodar `python -X utf8 tools/test_equipamento_monstro_recalculo.py`, `tools/test_mestre_equipar_monstro.py`, `tools/test_modo_mestre.py` e `node` das suítes do Mestre — Expected: verde.
- [ ] **Step 2:** Em porta privada, na mesa "Testar como Mestre", equipar um escudo e uma arma num monstro e conferir CA/ataque na ficha; beber uma poção e conferir o chip; parar o servidor pela porta.
- [ ] **Step 3:** Nota no `CLAUDE.md` e commit `git commit -m "docs: inventário completo do monstro"`.
