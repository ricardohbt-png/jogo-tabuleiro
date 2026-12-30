# Armadilhas sorteadas Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** O autor diz quantas armadilhas quer no chão e protegendo tesouros, e o jogo as distribui em pontos estratégicos.

**Architecture:** Módulo puro `armadilhas_sorteio.py` (molde do `tesouro.py`) produz um plano sobre a definição da masmorra já preenchida pelo tesouro. O servidor aplica o plano na entrada, ganha armadilha própria em baús e passa a dar XP de armadilha por lugar. O editor ganha um painel.

**Tech Stack:** Python 3 (`server.py`, `unittest`), JavaScript sem framework (`game.js`, `tools/editor*.js`), testes node com `tools/js_teste_util.js`.

**Spec:** `docs/superpowers/specs/2026-12-30-armadilhas-sorteadas-design.md`

## Global Constraints

- Sem o campo `armadilhas_sorteadas`, nada muda em nenhum mapa.
- Quantidades: `chao` e `protecao` de 0 a 30.
- Distância mínima 4 passos da entrada e dos pontos de partida; 3 casas entre sorteadas (relaxa para 2 e 1).
- Pesos: porta 35, antes do tesouro 30, gargalo/caminho 25, solta 10.
- ND máximo por faixa: 0 → 0,35; 1 → 0,5; 2 → 0,75; 3 → 1,0.
- Excesso de proteção vai para o chão. Baús antes de objetos.
- Armadilha escondida em baú nunca é enviada ao cliente.
- XP de armadilha uma vez por casa e masmorra em cada jogo salvo.
- Texto novo em PT e EN (`src/lang/`); nenhum `t` local sombreando o tradutor; `T(...)` no servidor.
- Arquivos em CRLF: editar preservando a quebra de linha.
- `game_state` e saves antigos continuam carregando.

## Review Focus

1. Mapa minúsculo ou sem porta, sem casa livre: entra sem erro e sorteia o que couber.
2. Plano salvo e o autor mudou o mapa: armadilha em casa que virou parede ou objeto que sumiu é ignorada.
3. "Pegar tudo" num baú armadilhado: a armadilha dispara uma vez e nada é entregue nessa tentativa.
4. Herói engolido ou morto pela armadilha do baú: o baú e o conteúdo continuam lá.
5. Salvar pelo editor um mapa com armadilha em baú: o campo não se perde.

---

### Task 1: Motor puro do sorteio

**Files:**
- Create: `armadilhas_sorteio.py`, `tools/test_armadilhas_sorteio.py`

**Interfaces (Produces):**
- `TIPOS_CHAO`, `TIPOS_CONTAINER` (tuplas, listas da tabela "Tipos" do desenho)
- `normalizar(raw) -> dict | None` → `{chao, protecao, modo: "grupo"|"sempre", forca: "fraca"|"normal"|"forte", tipos: list}`; `None` se `chao == protecao == 0`
- `validar(raw) -> (bool, str)`
- `tipos_permitidos(onde, faixa, escolhidos, cr_de) -> list` (`onde`: `"chao"|"container"`; se nenhum escolhido couber no teto, devolve o de menor ND entre os escolhidos)
- `categorias_das_casas(defn) -> {(x, y): "porta"|"bau"|"caminho"|"solta"}`
- `distribuir(defn, receita, *, decor_types, cr_de, faixa, rng) -> {"chao": [{"pos","tipo"}], "baus": [{"ref","tipo"}], "decor": [{"ref","tipo"}], "sobra": int}`
- `aplicar(defn, plano) -> dict` (cópia; acrescenta em `traps`, `chests[ref]["trap"]`, `decorations[..]["trap"]`; pula lugar que não serve mais)

Armadilha de chão aplicada: `{"tipo", "pos", "sorteada": True}`; de container: `{"tipo", "sorteada": True}`.

- [ ] **Step 1: Testes que falham** (mapa fixo em texto, com porta, corredor, baú e objeto):
  - `test_receita_vazia_e_malformada`: `normalizar({})`, `normalizar("x")` → `None`; `validar({"chao": 31})[0] is False`
  - `test_chao_respeita_distancias_e_casas_proibidas`: nenhuma posição a < 4 passos da entrada, em porta, objeto, baú, monstro, armadilha, água ou lava; pares a ≥ 3
  - `test_preferencia_por_pontos_estrategicos`: em 200 sementes, "solta" ≤ 20% das posições e cada categoria estratégica aparece
  - `test_uma_por_porta`
  - `test_protecao_prefere_bau_e_excesso_vai_ao_chao`: 1 baú + 1 objeto, `protecao=4, chao=1` → `len(baus)==1`, `len(decor)==1`, `len(chao)==3`
  - `test_container_vazio_com_armadilha_ou_mecanismo_fica_fora`
  - `test_forca_limita_nd`: faixa 1 → nenhum tipo com ND > 0,5
  - `test_tipos_escolhidos_fora_do_teto_caem_no_mais_fraco`
  - `test_mapa_sem_lugar_devolve_sobra`
  - `test_aplicar_nao_muda_o_original_e_pula_lugar_invalido`
  - `test_mesma_semente_mesmo_plano`
- [ ] **Step 2:** `python -X utf8 tools/test_armadilhas_sorteio.py` → falha com `ModuleNotFoundError`
- [ ] **Step 3:** Implementar. Caminho mais curto por BFS ortogonal a partir da entrada (reusar `tesouro._distancias` e `tesouro._vazio`). "Boca de sala" = casa de sala na borda, vizinha de piso fora de sala.
- [ ] **Step 4:** mesmo comando → `OK`

### Task 2: Armadilha própria no baú

**Files:**
- Modify: `server.py` (validar_dungeon, `_spawn_chest`, `load_authored_dungeon`, `handle_take_from_chest`, `handle_take_all_from_chest`, `_revelar_armadilhas_raio`, `_alvos_de_percepcao`, `handle_desarmar_armadilha`, payload `chests`)
- Modify: `game.js` (marca ⚠ no baú 2D e 3D), `src/lang/`
- Test: `tools/test_bau_com_armadilha.py`, `tools/test_bau_armadilha_cliente.js`

**Interfaces (Produces):**
- baú autorado aceita `trap: {tipo, dificuldade?, dano?, area?, veneno_id?, permanente?, duracao_sono?}`; mesmas regras de validação da armadilha de decoração (extrair `_validar_armadilha_de_container(trap, in_grid, tile_at) -> (bool, str)` e usar nos dois)
- baú na sala: `trap`, `trap_triggered`, `trap_disarmed`, `trap_revealed`
- `GameRoom._armadilha_do_bau(chest) -> dict | None` (formato de `_armadilha_da_decoracao`, id `bau_trap_<id>`)
- `GameRoom._bau_armadilha_pendente(chest) -> bool`
- `GameRoom._serializar_baus() -> list` (sem `trap`; `trap_revealed` só quando verdadeiro)

- [ ] **Step 1: Testes que falham:**
  - `test_validador_aceita_e_recusa_trap_de_bau`
  - `test_payload_nao_revela_armadilha_escondida`: `"trap" not in` baú serializado; depois de revelada, `trap_revealed is True` e ainda sem `trap`
  - `test_pegar_dispara_e_nao_entrega`: `handle_take_from_chest` → armadilha disparada, ouro e itens intactos; segunda tentativa entrega
  - `test_pegar_tudo_dispara_uma_vez_e_nao_entrega`
  - `test_voo_nao_dispara` (como o objeto: não entrega nem gasta)
  - `test_detectar_e_percepcao_revelam`
  - `test_desarmar_bau_adjacente_revelado_e_dar_xp`
  - cliente: a marca ⚠ é desenhada quando `trap_revealed`, e não sem ele
- [ ] **Step 2:** rodar os dois → falham por comportamento ausente
- [ ] **Step 3:** Implementar, espelhando o ramo de decoração em `handle_interagir_decor`, `_revelar_armadilhas_raio`, `_alvos_de_percepcao` e `handle_desarmar_armadilha`.
- [ ] **Step 4:** os dois passam, e também `tools/test_tesouro_servidor.py`, `tools/test_ficha_cidade.py`, `tools/test_percepcao_raio.py`, `tools/test_estado_delta.py`

### Task 3: XP por lugar

**Files:**
- Modify: `server.py` (`_conceder_xp_armadilha`, `GameRoom.__init__`, `FOTO_SALA_CATEGORIAS`, `CAMPOS_DO_PONTO`, carga e checkpoint do jogo salvo, capítulo novo)
- Test: `tools/test_armadilha_xp_por_lugar.py`

**Interfaces (Produces):** `GameRoom.armadilhas_xp: set[str]` com `"<_tesouro_chave>:<x>,<y>"`; categoria `foto`; gravado no jogo salvo (lista ordenada) no mesmo ponto em que `tesouro_planos` é gravado com o grupo na cidade.

- [ ] **Step 1: Testes que falham:** `test_mesmo_lugar_nao_repete`, `test_lugar_novo_da_xp`, `test_outra_masmorra_no_mesmo_ponto_da_xp`, `test_armadilha_de_bau_e_objeto_contam`, `test_sobrevive_ao_jogo_salvo_e_a_foto`, `test_aliada_continua_sem_xp`
- [ ] **Step 2:** `python -X utf8 tools/test_armadilha_xp_por_lugar.py` → falha
- [ ] **Step 3:** Implementar no funil `_conceder_xp_armadilha` (marcar só quando XP é concedido).
- [ ] **Step 4:** passa, e também `tools/test_modo_mestre.py`, `tools/test_salvar_masmorra.py`, `tools/test_pontos_salvamento.py`

### Task 4: Sorteio na entrada da masmorra

**Files:**
- Modify: `server.py` (validar_dungeon, os dois pontos que chamam `_tesouro_preparar`, `make_authored_trap`, campos de sala, checkpoint)
- Test: `tools/test_armadilhas_sorteio_servidor.py`

**Interfaces:**
- Consumes: Task 1, `trap` de baú da Task 2
- Produces: `GameRoom._armadilhas_preparar(defn) -> dict`; `GameRoom.armadilhas_planos: dict[str, {"plano", "gastas": list}]` (categoria `jogo_salvo`, em `CAMPOS_DO_PONTO`); `armadilhas_aplicadas: str` (categoria `foto`); `_armadilhas_sincronizar()`

Faixa = `tesouro.nivel_da_masmorra(defn)` −1/0/+1 conforme `forca`, entre 0 e 3. Semente = `_tesouro_semente()` + chave + `":armadilhas"`; no modo `sempre`, semente nova a cada entrada e nada salvo.

- [ ] **Step 1: Testes que falham:** `test_sem_receita_masmorra_identica`, `test_validar_recusa_receita_ruim`, `test_modo_grupo_repete_os_lugares`, `test_modo_sempre_muda_e_nao_salva`, `test_desarmada_ou_consumida_nao_volta_no_modo_grupo`, `test_persistente_disparada_continua`, `test_roda_depois_do_tesouro` (baú preenchido pelo tesouro recebe proteção), `test_mapa_mudado_ignora_lugar_invalido`, `test_retomar_foto_mantem_as_armadilhas`
- [ ] **Step 2:** rodar → falha
- [ ] **Step 3:** Implementar: `self.load_authored_dungeon(self._armadilhas_preparar(self._tesouro_preparar(original)))`; sincronizar no mesmo gancho do tesouro, comparando a chave do mapa carregado.
- [ ] **Step 4:** passa, e também `tools/test_tesouro_servidor.py`, `tools/test_masmorra_sequenciada.py`, `tools/test_salvar_masmorra.py`, `tools/test_encontros_viagem.py`

### Task 5: Editor — painel, prévia e fixar no mapa

**Files:**
- Create: `tools/editor_armadilhas.js`, `tools/test_armadilhas_editor.js`
- Modify: `tools/editor.js`, `tools/editor.html`, `tools/story_upload.js`, `server.py` (mensagem `preview_armadilhas`), `src/lang/editor.js`

**Interfaces:**
- Servidor: `preview_armadilhas {defn|file, receita, tesouro?}` → `{type: "armadilhas_preview", ok, plano, resumo: {chao, baus, objetos, sobra, por_categoria}}`; só leitura
- `window.EDITOR_ARMADILHAS = {normalizar, campo, html, ligar, fixar(estado, plano)}`; `normalizar` espelha o Python; `campo` devolve `{armadilhas_sorteadas}` ou `{}`; `fixar` acrescenta as armadilhas ao estado do editor, zera `chao` e `protecao`, num passo de desfazer

- [ ] **Step 1: Testes que falham:** `normalizar` igual ao Python numa tabela de casos; `campo` vazio sem quantidades; `fixar` grava chão, baú e objeto e zera as quantidades; `buildJSON`/`loadJSON` preservam `armadilhas_sorteadas` e `chest.trap`; servidor: `test_previa_nao_altera_a_definicao`
- [ ] **Step 2:** rodar → falha
- [ ] **Step 3:** Implementar o painel abaixo do "Tesouro"; o painel do baú mostra a armadilha fixada com botão de remover.
- [ ] **Step 4:** passam, e `tools/test_editor_idioma.py`, `tools/test_tesouro_editor.js`, `tools/test_varios_refens_editor.js`
- [ ] **Step 5:** Prova no navegador (porta 8793): abrir o editor, "Ver um sorteio", fixar, salvar, testar como Mestre.

### Task 6: Documentação e verificação

**Files:**
- Modify: `CLAUDE.md` (seção curta "Armadilhas sorteadas", com baú armadilhado e XP por lugar)

- [ ] **Step 1:** Escrever a seção.
- [ ] **Step 2:** Bateria completa → 0 falhas; `python -X utf8 tools/dividas.py` → "nada pendente".
- [ ] **Step 3:** Revisão final por um revisor; corrigir Critical e Important com teste que falha antes.

Sem commits intermediários: commit, PR e merge só quando o autor pedir.
