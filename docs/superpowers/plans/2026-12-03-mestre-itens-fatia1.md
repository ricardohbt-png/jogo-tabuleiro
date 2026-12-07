# Mestre: itens iguais aos do jogador (fatia 1) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** O mestre usa os itens do monstro pelos mesmos gestos e regras do jogador: clique direito/duplo clique, painel "Envenenar" e a mesma economia de ação, com todos os efeitos de poção que o monstro puder receber.

**Architecture:** Cliente: o inventário do monstro passa a usar o mesmo roteador de gestos do inventário do herói, e o envenenar reaproveita `abrirPainelEnvenenar`. Servidor: `handle_mestre_usar_item` ganha uma tabela de efeitos de item aplicáveis ao monstro, em vez do `if/elif` fixo, com a economia de ação já existente (`_debitar_acao_mestre`).

**Tech Stack:** Python (`server.py`), JS (`game.js`, `src/gameState.js`), testes `tools/test_*.py` e `tools/test_*.js`.

**Spec:** `docs/superpowers/specs/2026-12-03-mestre-itens-inventario-comando-design.md`

## Global Constraints
- Estado antes do visual: regra pura em `gameState.js`, desenho em `game.js`.
- Fluxo novo de ação do mestre: entrada em `GS.acoesDoMonstro` E em `_habilidade_ativavel_manual`/handler do servidor.
- Textos novos: chaves `ui.mestre.*` (pt+en) em `src/lang/interface.js`; erros em `src/lang/erros.js`.
- `game.js`, `server.py` e `CLAUDE.md` estão em CRLF: editar com a ferramenta Edit.
- Item sem efeito em monstro: recusar com erro, sem gastar ação nem item.

## Review Focus
- Poção com efeito de atributo/visão que o monstro não tem (`strength_potion`, `flight_potion`): recusa limpa, item e ação intactos.
- Duas poções iguais seguidas: renova a duração sem acumular, como no herói.
- Monstro com `_master_bonus_acted` já gasto: segunda poção recusada.
- Veneno em arma já envenenada ou em ataque sem dado: recusa sem consumir o frasco.
- Fim de turno e morte: efeitos temporários expiram e o item não duplica no saque.

---

### Task 1: Tabela de efeitos de item do monstro (servidor)

**Files:**
- Modify: `server.py` (`handle_mestre_usar_item`, ~56958)
- Test: `tools/test_mestre_itens_monstro.py` (novo)

**Interfaces:**
- Produces: `GameRoom._efeito_item_monstro(m, item) -> (ok: bool, motivo_chave: str|None)` aplica o efeito e devolve se funcionou; `MONSTRO_EFEITOS_ITEM: set[str]` com os efeitos suportados.

- [ ] **Step 1: Write the failing tests** em `test_mestre_itens_monstro.py` (monta sala como `test_instrumento_monstros.sala`): `test_pocao_de_cura_cura_e_gasta_acao_bonus`, `test_segunda_pocao_no_mesmo_turno_e_recusada_sem_gastar_item`, `test_pocao_de_ataque_soma_equipment_attack_bonus_e_renova_sem_acumular`, `test_pocao_de_barreira_arcana_aplica_reducao_5`, `test_pocao_de_resistencia_elemental_limita_10_por_rodada`, `test_pocao_de_invisibilidade_usa_executar_invisibilidade`, `test_efeito_sem_sentido_em_monstro_e_recusado` (`flight_potion` num monstro sem voo: erro, item e `_master_bonus_acted` inalterados).
- [ ] **Step 2: Run** `python -X utf8 tools/test_mestre_itens_monstro.py` — Expected: FAIL (efeitos fora do `if/elif` caem em `erro.item_nao_usavel_pelo_mestre`).
- [ ] **Step 3: Implement** `_efeito_item_monstro` com um ramo por efeito de `BONUS_ACTION_EFFECTS`, reaproveitando os executores já existentes (`_executar_invisibilidade`, `_executar_velocidade`, barreira arcana, resistência elemental) quando eles aceitam alvo monstro; efeitos sem executor para monstro ficam fora de `MONSTRO_EFEITOS_ITEM`. `handle_mestre_usar_item` consulta a tabela e mantém `_debitar_acao_mestre`.
- [ ] **Step 4: Run** o teste — Expected: PASS; rodar `tools/test_modo_mestre.py` — Expected: sem regressão.
- [ ] **Step 5: Commit** `git add server.py tools/test_mestre_itens_monstro.py && git commit -m "Modo Mestre: poções e itens do monstro seguem a tabela de efeitos do jogador"`

### Task 2: Envenenar do monstro pelo painel do jogador

**Files:**
- Modify: `game.js` (`_mestreUsarItemFicha`, ~28456; `abrirPainelEnvenenar`, ~21921), `src/gameState.js` (`venenoAlvos`)
- Test: `tools/test_mestre_veneno_painel_cliente.js` (novo)

**Interfaces:**
- Consumes: `GS.venenoAlvos(me, opts)`; `GS.mestreUsarItem(monsterId, itemId, targetId, tx, ty, attackIndex)`.
- Produces: `GS.venenoAlvosMonstro(m, venenoId) -> [{attackIndex, nome, bloqueado, motivo}]` (puro).

- [ ] **Step 1: Write the failing test** `venenoAlvosMonstro` lista um cartão por ataque com dado, bloqueia ataque já envenenado com `motivo`, e `_mestreUsarItemFicha` do veneno chama `abrirPainelEnvenenar` (não cria `#painel-veneno-ataque-mestre`).
- [ ] **Step 2: Run** `node tools/test_mestre_veneno_painel_cliente.js` — Expected: FAIL.
- [ ] **Step 3: Implement** `venenoAlvosMonstro` em `gameState.js`; em `game.js` o ramo `coat_poison` abre o painel único com os cartões do monstro, um clique aplica via `GS.mestreUsarItem(..., attackIndex)`; remover a janelinha `<select>`.
- [ ] **Step 4: Run** o teste e `node tools/test_veneno_alvos.js` — Expected: PASS.
- [ ] **Step 5: Commit** `git commit -m "Modo Mestre: envenenar o monstro usa o painel único do jogador"`

### Task 3: Gestos do inventário (clique direito e duplo clique)

**Files:**
- Modify: `game.js` (`_inventarioMonstroHTML`, `_barraMestrePop`, ~29524/29563)
- Test: `tools/test_inventario_monstro_cliente.js` (estender)

**Interfaces:**
- Consumes: `_barraMestreAcionar(e, m)`.

- [ ] **Step 1: Write the failing test** `[9]`: célula `data-usar` aciona com `contextmenu` e `dblclick`; clique esquerdo simples só seleciona/mostra a descrição (mesmo comportamento do inventário do herói); item `.off` não aciona e mostra o motivo.
- [ ] **Step 2: Run** `node tools/test_inventario_monstro_cliente.js` — Expected: FAIL no `[9]`.
- [ ] **Step 3: Implement** os ouvintes `contextmenu` (com `preventDefault`) e `dblclick` nas células; tooltip de descrição reaproveita `_ligarTooltipItem`.
- [ ] **Step 4: Run** o teste — Expected: PASS (81+ asserts anteriores intactos).
- [ ] **Step 5: Commit** `git commit -m "Modo Mestre: itens do monstro por clique direito e duplo clique"`

### Task 4: Documentar e verificar no navegador

**Files:** Modify `CLAUDE.md` (nota "Itens do mestre = jogador").

- [ ] **Step 1:** Rodar `python -X utf8 tools/test_mestre_itens_monstro.py`, `node tools/test_acoes_monstro_cliente.js`, `node tools/test_mestre_barra_cliente.js`, `python -X utf8 tools/test_modo_mestre.py` — Expected: tudo verde.
- [ ] **Step 2:** Em porta privada (nunca 8765), abrir "Testar como Mestre", dar uma poção e um veneno a um monstro, usar com clique direito; conferir PV/ataque e o painel; parar o servidor.
- [ ] **Step 3:** Adicionar a nota ao `CLAUDE.md` e commitar `git commit -m "docs: itens do mestre iguais aos do jogador"`.
