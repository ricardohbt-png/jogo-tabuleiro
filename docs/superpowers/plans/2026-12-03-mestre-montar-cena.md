# Montar cena na mesa do Mestre (melhoria 1) — design e plano

> **For agentic workers:** REQUIRED SUB-SKILL: superpowers:executing-plans (inline) ou subagent-driven-development. Passos em checkbox.

**Por quê:** a mesa "Testar como Mestre" não deixa montar a situação a testar (dar item a um monstro, largar item, ajustar PV, criar/mover monstro): para testar a fatia de itens foi preciso subir um servidor adulterado. Referências: Creator do DM client do Neverwinter Nights e criação de itens do Game Master do Divinity: Original Sin 2.

**Escopo (v1):** só na sala descartável (`test_mode`) e só o Mestre dela. Criar/remover monstro, ajustar PV, dar item (bolsa, vestido, chão) e teleportar monstro. Fora: condições (próxima rodada), partida real.

**Arquitetura:** seis mensagens `mestre_cena_*` no servidor, todas guardadas por `_cena_autorizada(pid)`; catálogo `cena_catalogo` (monstros e itens: id, nome) enviado como campo diferível só na mesa; painel "🎬 Cena" no painel do Mestre.

## Global Constraints
- Nada disso existe fora de `test_mode`; nunca grava em save.
- Casa livre para TODA a pegada do monstro (`_tile_livre_para_reforco` por casa).
- Janela Manual aberta do monstro: remover e teleportar recusam (o laço de iniciativa esperaria por ele).
- Chaves `erro.*`, `narracao.*`, `ui.mestre.cena.*` pt+en.

## Review Focus
- Monstro criado durante combate ativo entra na fila só na rodada seguinte, sem quebrar a atual.
- Item dado a monstro sem `equipment_base_attacks`: vestir e tirar volta o ataque original (bug latente da fatia 2 que este trabalho corrige).
- PV ajustado nunca deixa 0 nem passa do máximo.
- Bolsa cheia (`MONSTRO_BOLSA_MAX`) recusa dar item.

### Task 1: Base de equipamento em qualquer monstro (correção)
**Files:** `server.py` (`_recalcular_equipamento_monstro`); Test `tools/test_equipamento_monstro_recalculo.py`
- [ ] Test `test_monstro_sem_base_de_equipamento_volta_ao_ataque_original`: monstro sem `equipment_base_attacks` veste arma e tira; `attacks` volta ao original. RED → `setdefault("equipment_base_attacks", deepcopy(attacks))` antes de trocar o ataque; GREEN. Commit.

### Task 2: Mensagens da cena (servidor)
**Files:** `server.py` (handlers + dispatcher), `src/lang/erros.js`, `narracao.js`; Test `tools/test_mestre_cena.py` (novo)
**Produces:** `handle_mestre_cena_criar_monstro(pid, monster_type, tx, ty)`, `_remover_monstro(pid, monster_id)`, `_set_pv(pid, monster_id, hp)`, `_dar_item(pid, monster_id, item_id, onde)`, `_largar_item(pid, item_id, tx, ty)`, `_mover_monstro(pid, monster_id, tx, ty)`.
- [ ] Tests: recusam fora de `test_mode` e de quem não é o Mestre; criar monstro em casa livre/ocupada/2×2; remover (e recusar com janela Manual aberta); PV clamp; dar item bolsa/vestido (muda CA) / bolsa cheia / não equipável vestido; largar item no chão em casa livre; teleportar.
- [ ] Implement; Run; Commit.

### Task 3: Catálogo e painel "🎬 Cena" (cliente)
**Files:** `server.py` (`cena_catalogo` em `ESTADO_DIFERIVEL`), `src/gameState.js` (senders), `game.js` (painel); Test `tools/test_mestre_cena_cliente.js`
- [ ] Test: senders enviam as seis mensagens; `GS.cenaMonstros`/`cenaItens` filtram por texto; painel só existe com `test_mode`.
- [ ] Implement: abas Monstro / Item / Ajustes no painel do Mestre, com busca; modos de clique no mapa para criar, largar e teleportar (padrão de `_modoImplantarReforco`). Commit.

### Task 4: Documentar e verificar
- [ ] Nota no `CLAUDE.md`; suítes; conferência no navegador (mesa em porta privada): criar monstro, dar escudo, vestir, conferir CA; largar item; parar o servidor.
