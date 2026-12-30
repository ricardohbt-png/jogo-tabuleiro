# Tesouro do mapa — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans (or subagent-driven-development) to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax.

**Goal:** O autor define quanto tesouro uma masmorra ou etapa tem, e o jogo o distribui pelos lugares vazios a cada grupo que entra, com um prêmio opcional ao terminar.

**Architecture:** Módulo puro `tesouro.py` transforma a definição da masmorra (cópia) antes de `load_authored_dungeon`, então baús, decorações, percepção e foto seguem sem mudança. O plano sorteado é guardado no jogo salvo. Um componente `tools/editor_tesouro.js` serve o editor de masmorra e o Livro da Campanha.

**Tech Stack:** Python 3 (server.py), JavaScript sem framework (tools/), testes `python -X utf8 tools/test_*.py` e `node tools/test_*.js`.

**Spec:** `docs/superpowers/specs/2026-12-29-tesouro-do-mapa-design.md`

## Global Constraints

- O que já está no mapa **não muda**: baú ou objeto com item ou moeda, `escondido`, `key_objective`, armadilha (`trap`, `chest_trap_monster_type`), mecanismo (`disable_trap_ids`, chave de passagem secreta ou de porta), `barril_destilado` e item-chave nunca são tocados nem completados.
- Só sorteia onde há `tesouro`/`premio` definido; sem eles o comportamento é byte-idêntico ao atual.
- Nenhum móvel ou baú novo no tabuleiro (o baú do prêmio é o que o objetivo já cria).
- Pelo menos `ceil(n/3)` dos achados sorteados ficam visíveis. Baú é sempre visível. CD 11–15 pelo nível.
- Revisita não dá tesouro nem prêmio. Recarregar não sorteia de novo.
- Item mágico sorteado não repete no mesmo jogo salvo. `ITENS_DE_MISSAO`, `carta`, `grimorio_bau`, pergaminhos e grimórios nunca são sorteados.
- Etapa com `tesouro` **substitui** o do mapa.
- Textos novos em PT e EN (`src/lang/editor.js`); sem `t` local sombreando o global.
- Arquivos em CRLF: editar com Edit ou script que preserve.
- Sem commit, push ou PR sem pedido do usuário. Trabalhar só nesta cópia.

## Review Focus

- Mapa sem nenhum lugar livre, com fixos e moedas: nada se perde, tudo vai para o baú do fim.
- Receita malformada vinda do arquivo (texto no lugar de número, id inexistente, `fixos` não lista): recusada no save, ignorada no jogo, nunca derruba a entrada.
- Grupo de uma classe só: nunca sai item que ela não usa; se o pool esvazia, o achado vira moedas.
- Autor edita o mapa depois do plano salvo (objeto removido ou preenchido): o lugar é pulado, sem exceção e sem sobrescrever.
- Carregar um ponto de salvamento anterior à entrada: o sorteio refeito é o mesmo.

---

## Parte A — Motor e editor de masmorra

### Task 1: Receita e distribuição (`tesouro.py`)

**Files:** Create `tesouro.py`, `tools/test_tesouro.py`.

**Interfaces — Produces:**
```python
CATEGORIAS = ("magicos", "pocoes", "comida", "equipamento")
GENEROSIDADES = ("pouco", "normal", "generoso")
MAX_ACHADOS = 30; MAX_FIXOS = 30; MAX_MOEDAS = 99999
def normalizar_receita(raw) -> dict | None
    # {"fixos":[{"id":str,"escondido":bool}], "achados":int, "moedas":int,
    #  "categorias":[str], "generosidade":str}; None se não sobra nada a dar
def validar_receita(raw, catalogo) -> tuple[bool, str]
def lugares_livres(defn, decor_types) -> list[dict]
    # {"tipo":"chest"|"decor","ref":int|str,"decor":str|None,"pos":[x,y],
    #  "dist":int,"chefe":bool,"esconde":bool}; só lugares alcançáveis
def nivel_da_masmorra(defn) -> int      # expected_party.level: 1-2→1, 3-4→2, 5+→3
def montar_pools(catalogo, proibidos=frozenset()) -> dict[str, dict[int, list[str]]]
def distribuir(defn, receita, *, catalogo, decor_types, classes, ja_sorteados, rng,
               proibidos=frozenset()) -> dict
    # {"lugares":[{"tipo","ref","ouro","itens":[{"id"}],"escondido","cd"}],
    #  "sobra":[id], "sobra_ouro":int, "magicos":[id]}
def aplicar(defn, plano) -> dict        # cópia; pula ref ausente ou já preenchido
def sortear_premio(receita, *, catalogo, classes, nivel, ja_sorteados, rng,
                   proibidos=frozenset()) -> dict   # {"itens":[id],"ouro":int,"magicos":[id]}
```

Regras de classificação: `comida` = `effect` em `{"food","ration","meal_survival","ale","ale_ac","wine","rum","hidromel","absinto"}`; `pocoes` = `item_slot=="bag"`, não comida, e (`effect` em `{"heal","regeneration","atk_bonus","cure_poison","cure_disease","cure_petrification"}` ou id começa com `pocao_`/`elixir`); `magicos` = `magical` verdadeiro fora de poções; `equipamento` = `item_slot != "bag"` sem `magical`. Preço = `price` ou `buy_price`; zero fica fora. Faixas para mágicos e equipamento: nível 1 `(0,400]`, 2 `(400,1600]`, 3 `(1600,5000]`. `pouco` usa o nível abaixo (mínimo 1); `generoso` sobe um nível em 25% dos achados. Variantes de material (sufixo de material) ficam fora, como em `tools/esconder_aleatorios.py`.

Afinidade por objeto: `estante_armas`→equipamento, magicos; `estante_livros`, `estante`→magicos, pocoes; `barril`, `barril_cerveja`, `saco_grao`→comida; `mesa_quimica`→pocoes; `cama`, `cama_casal`, `mesa_cadeiras`, `mesa_banquete_luxo`→só moedas ou comida. Sem lugar afim, qualquer livre. Achados de maior preço vão para os lugares de maior `dist` (lugar em sala `role=="boss"` conta como o mais fundo).

- [ ] **Step 1: testes que falham** (`tools/test_tesouro.py`, `unittest`), com uma masmorra mínima 10×5 montada no próprio teste (2 baús, 4 decorações) e catálogo falso de 8 itens. Um teste por linha:
  - `test_normalizar_descarta_vazio_e_limita` — `{"achados":99,"moedas":-5}` → `achados==30`, `moedas==0`; `{}`, `"x"`, `None` → `None`.
  - `test_validar_recusa_id_desconhecido_e_tipo_errado`.
  - `test_lugares_ignoram_ocupado_chave_armadilha_mecanismo_e_inalcancavel`.
  - `test_conteudo_autorado_fica_identico` — `aplicar(...)` mantém cada baú/objeto com conteúdo `==` ao original e não altera `defn`.
  - `test_um_terco_visivel_e_bau_nunca_escondido` — 20 sementes.
  - `test_moedas_somam_o_total` — `sum(ouro)+sobra_ouro == 300`.
  - `test_grupo_so_de_mago_nao_recebe_item_de_guerreiro`; pool vazio vira moedas, nunca lugar vazio.
  - `test_magico_nao_repete_nem_sai_o_ja_sorteado`.
  - `test_proibidos_nunca_saem`.
  - `test_sem_lugar_tudo_vai_para_sobra`.
  - `test_melhor_item_no_lugar_mais_fundo`.
  - `test_mesma_semente_mesmo_plano`.
  - `test_fixo_escondido_sem_decoracao_fica_visivel`.
  - `test_aplicar_pula_ref_sumido_ou_preenchido`.
- [ ] **Step 2:** `python -X utf8 tools/test_tesouro.py` → FAIL (`No module named 'tesouro'`).
- [ ] **Step 3:** implementar `tesouro.py` (sem importar `server`).
- [ ] **Step 4:** rodar → `OK`.

### Task 2: Servidor — entrada, jogo salvo e foto

**Files:** Modify `server.py` (`validar_dungeon` ~11300, `FOTO_SALA_CATEGORIAS` ~4283, `CAMPOS_DO_PONTO` ~3408, `__init__` ~18069, carga do save ~4515, `_checkpoint_savegame` ~39085, novo capítulo ~3635, `enter_dungeon` ~26464, `_criar_sala_teste_masmorra` ~72621). Create `tools/test_tesouro_servidor.py`.

**Interfaces — Consumes:** Task 1. **Produces:**
```python
# GameRoom: self.tesouro_semente: str, self.tesouro_planos: dict  (categoria "jogo_salvo")
def _tesouro_chave(self) -> str      # f"{world_adventure_id or ''}:{selected_dungeon or defn['id']}"
def _tesouro_etapa(self) -> dict     # _etapa_obj da etapa atual do destino, ou {}
def _tesouro_receita(self, defn) -> dict | None   # etapa["tesouro"] senão defn["tesouro"]
def _tesouro_preparar(self, defn) -> dict         # defn original ou cópia preenchida
# plano salvo: self.tesouro_planos[chave] = {"plano": dict|None, "pago": bool}
```
Semente: `random.Random(f"{tesouro_semente}:{chave}")`; `tesouro_semente` nasce no 1º uso (`secrets.token_hex(8)`) e é gravada. Revisita ou `pago` → devolve `defn` intocada. Depois de criar o plano, chamar `_checkpoint_savegame()`. `ja_sorteados` = união dos `magicos` de todos os planos.

- [ ] **Step 1: testes que falham:**
  - `test_validar_dungeon_recusa_tesouro_malformado` e aceita o bem formado.
  - `test_masmorra_sem_tesouro_fica_identica` (mesmo objeto devolvido).
  - `test_entrada_preenche_lugares_vazios` — sala com savegame falso; após `load_authored_dungeon(_tesouro_preparar(defn))` há os achados em `room.chests`/`room.decorations`.
  - `test_recarregar_e_voltar_a_ponto_anterior_repete_o_sorteio`.
  - `test_revisita_e_pago_nao_sorteiam`.
  - `test_plano_vai_para_o_save_e_volta`; `test_novo_capitulo_zera`.
  - `test_categorias_da_foto` — os dois campos estão em `FOTO_SALA_CATEGORIAS`.
- [ ] **Step 2:** `python -X utf8 tools/test_tesouro_servidor.py` → FAIL.
- [ ] **Step 3:** implementar. Receita inválida em jogo: ignorada (nunca levanta).
- [ ] **Step 4:** esse teste, `tools/test_salvar_masmorra.py`, `tools/test_pontos_salvamento.py` e `tools/test_esconderijos.py` → sem falhas.

### Task 3: "Ver um sorteio"

**Files:** Modify `server.py` (ao lado de `preview_dungeon`, ~73037), `tools/story_upload.js`, `tools/test_tesouro_servidor.py`.

**Interfaces — Produces:**
```python
def _previa_tesouro(msg) -> tuple[bool, dict | str]
# msg: {"defn": dict} ou {"file": str}, "receita": dict, "tipo": "tabuleiro"|"premio"
# resumo: {"achados","escondidos","moedas","valor","capacidade","sobra","itens":[id]}
```
Mensagem `preview_tesouro`, resposta `upload_result` com `resumo`; somente leitura (fora de `HANDLERS_ESCRITA`). JS: `EDITOR_SAVE.previewTesouro(dados) -> Promise<resumo>`.

- [ ] Testes: `test_previa_nao_grava_arquivo_nem_altera_defn`; `test_previa_informa_capacidade_e_sobra`; `test_previa_arquivo_inexistente_devolve_erro`. Ver falhar, implementar, passar.

### Task 4: Painel "Tesouro" no editor de masmorra

**Files:** Create `tools/editor_tesouro.js`, `tools/test_tesouro_editor.js`. Modify `tools/editor.html` (incluir antes de `editor.js`), `tools/editor.js` (`buildJSON` ~5106, `loadJSON` ~5710, painel do mapa), `src/lang/editor.js`.

**Interfaces — Produces:** `window.EDITOR_TESOURO = { normalizar(r) -> obj|null, html(prefixo, receita, itens) -> string, ligar(raiz, prefixo, receita, itens, aoMudar), resumoHTML(resumo) -> string }` (`module.exports` no node). `normalizar` espelha `normalizar_receita`. O campo da masmorra é `tesouro`, omitido quando `null`. Lista de itens: `CAT.items`, sem os proibidos.

- [ ] Testes: `normalizar` concorda com o Python nos mesmos 6 casos (o teste chama `python -c`); `html` marca fixos e categorias; `buildJSON`/`loadJSON` preservam `tesouro` (roundtrip) e não o criam num mapa sem ele. Ver falhar, implementar, passar; `node tools/test_editor_guia_logic.js` e `python -X utf8 tools/test_editor_idioma.py` sem falhas.
- [ ] Prova no navegador (servidor na porta 8793): ligar o tesouro num mapa, "Ver um sorteio", salvar, reabrir, "Testar como Mestre" e conferir os achados.

## Parte B — Livro da Campanha

### Task 5: Etapa com `tesouro`/`premio` e prêmio ao terminar

**Files:** Modify `server.py` (`_etapa_obj` ~12864, `_save_world_adventures_upload` ~796, conclusão do objetivo ~70552 e `_concluir_resgate_por_faixas` ~70590), `tools/editor_world.js` (linhas ~50-60 e ~80-90), `tools/test_tesouro_servidor.py`.

**Interfaces — Produces:** etapa aceita `tesouro` e `premio` (receitas normalizadas; chaves ausentes quando `None`). `async GameRoom._tesouro_pagar_premio(self, loot_acc: list) -> None`: sorteia o prêmio (`Random(f"{semente}:{chave}:premio")`), soma `sobra`/`sobra_ouro`, põe itens em `loot_acc`, divide o ouro entre os vivos por `_ganhar_ouro`, marca `pago` e roda uma vez só.

- [ ] Testes: `_etapa_obj` e o upload preservam os campos; etapa substitui o mapa; `test_premio_pago_uma_vez` (inclusive resgate por faixas); revisita sem prêmio; sobra cai no baú; salvar pelo Mapa do Mundo mantém os campos (teste node sobre a serialização de `editor_world.js`).
- [ ] Ver falhar, implementar, passar; `tools/test_masmorra_sequenciada.py`, `tools/test_varios_refens.py` sem falhas.

### Task 6: Editar no Livro e total da campanha

**Files:** Modify `campaign_edit.py`, `campaign_book.py` (`_historias` ~438), `tools/editor_book_logic.js`, `tools/editor_book.js`, `src/lang/editor.js`, `tools/test_campaign_edit.py`, `tools/test_editor_livro_edicao.js`, `tools/test_editor_livro_cliente.js`.

**Interfaces:**
- `campaign_edit` aplicar: em cada etapa, chave `tesouro`/`premio` ausente mantém, `None` remove, objeto passa por `tesouro.validar_receita` e `normalizar_receita`.
- `campaign_book`: cada etapa da história leva `tesouro`, `premio` e `tesouro_do_mapa` (receita da masmorra ou `None`).
- `EDITOR_BOOK_LOGIC.definirTesouro(h, destino, etapa, campo, receita) -> h`; `canon`/`alteracoes` incluem os dois campos; `totalTesouro(h, destinos) -> {achados, moedas, fixos}` (etapa definida, senão o do mapa; uma versão por capítulo).

A tela: botão "💰" por etapa abre a janela com "usar o do mapa / definir aqui" (tabuleiro) e "Ao terminar", usando `EDITOR_TESOURO`; o total aparece no alto do Livro. Vale o rascunho com botão Salvar já existente.

- [ ] Testes: editar, desfazer e salvar mantém/remove os campos; receita inválida recusa o save inteiro; etapa não editada fica byte-idêntica; total soma certo. Ver falhar, implementar, passar; `tools/test_livro_campanha.py` e `tools/test_editor_livro_cliente.js` sem falhas.
- [ ] Prova no navegador: definir tesouro e prêmio numa etapa, salvar, jogar a etapa e ver o baú do fim.

### Task 7: Fechamento

- [ ] Parágrafo "Tesouro do mapa" no `CLAUDE.md` (regras, chaves, testes).
- [ ] Bateria completa `tools/test_*.py` e `tools/test_*.js` e `python -X utf8 tools/dividas.py` → "nada pendente".
