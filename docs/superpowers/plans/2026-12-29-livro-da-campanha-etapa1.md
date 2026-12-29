# Livro da Campanha (etapa 1) — Plano de implementação

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** aba "📖 Livro" no editor que mostra uma campanha por capítulos, desenha o mapa de caminhos e lista alertas, sem modificar conteúdo do jogo.

**Architecture:** `campaign_book.py` é um módulo puro que interpreta condições e devolve um modelo pronto. `server.py` só lê os arquivos, chama o módulo e responde por WebSocket. `tools/editor_book.js` só desenha; layout do mapa e ordenação ficam em `tools/editor_book_logic.js`, testável em node.

**Tech Stack:** Python 3 (sem dependência nova), JS puro, SVG.

**Spec:** `docs/superpowers/specs/2026-12-29-livro-da-campanha-etapa1-design.md`

## Global Constraints

- Somente leitura do conteúdo do jogo. O único arquivo gravado é `campanhas_mapa.json`.
- `save_campaign_groups` entra em `HANDLERS_ESCRITA` (desligado no modo público).
- Textos de interface em PT e EN, chaves `ui.editor.livro.*` em `src/lang/editor.js`; nenhum `t` local que sombreie o global.
- Miniaturas com `?w=192`.
- Arquivos em CRLF (`server.py`, `CLAUDE.md`): editar com Edit.
- Trabalhar em cópia separada (`.claude/worktrees/`); levar junto o spec e este plano, ainda fora do git.
- **Sem commit, push, PR ou merge sem o autor pedir.** Cada tarefa termina nos testes verdes.
- Servidor de teste só na porta 8793; nunca parar o do autor.

## Review Focus

1. Conversas que se exigem em círculo: o módulo termina e marca o capítulo como inalcançável, sem laço infinito (tarefa 2).
2. `campanhas_mapa.json` ausente, corrompido ou citando destino apagado: a aba abre; ids mortos são ignorados; arquivo ilegível bloqueia salvar (tarefa 1).
3. Masmorra referenciada que não existe ou é JSON inválido: vira alerta, o resto da campanha aparece (tarefa 3).
4. Etapa no formato antigo (só o nome do arquivo) e história como texto simples (tarefa 2).
5. Nome autoral com `<` ou aspas: aparece como texto, nunca como HTML (tarefa 5).

---

### Task 1: Agrupamento e fontes de fato

**Files:**
- Create: `campaign_book.py`, `tools/test_livro_campanha.py`

**Interfaces — Produces:**
- `carregar_grupos(path: str) -> tuple[list[dict], bool]` — `(campanhas, ok)`; ausente = `([], True)`; ilegível = `([], False)`.
- `validar_grupos(raw) -> tuple[bool, list[dict] | str]` — formato do spec; id `[a-z0-9_-]{1,48}` sem repetição; até 40 campanhas, 12 seções, 80 destinos por campanha; título até 80; destino repetido em duas seções fica só na primeira.
- `salvar_grupos(path: str, campanhas: list) -> None` — gravação atômica `{"campanhas": [...]}`.
- `fontes_de_fatos(cidades_cenas: dict, masmorras: dict[str, dict], biblioteca: dict) -> dict[str, list[dict]]` — `masmorras` é arquivo → definição; cada fonte é `{"tipo": "conversa"|"objetivo"|"relogio"|"fuga"|"cena", ...}`; conversa traz `cidade, cena, npc, conversa, texto, requisito`; as demais de masmorra trazem `file`.
- `FUNCOES_QUE_CONCEDEM: frozenset[str]` = `{"_aplicar_renome_fato", "_monster_dies_impl", "_relogio_tick", "_scene_apply_effects", "handle_scene_npc"}`.

Fontes: conversa `efeito.fato`/`efeito.fatos`; `objectives.primary|alternativo.fato/fatos`, `objectives.secondary[].fato`, `primary.se_falhar.fato`, `primary.faixas[].fato`; `relogio.fato_ao_passar`; `monsters[].fuga_chefe.fato`; na biblioteca de cenas, efeito `{"type": "give_key", "scope": "global", "key": ...}`.

- [ ] **Step 1: testes que falham** em `tools/test_livro_campanha.py`:

```python
def test_fontes():
    f = cb.fontes_de_fatos(CENAS, {"a.json": {
        "objectives": {"primary": {"fato": "f_obj", "se_falhar": {"fato": "f_falha"},
                                   "faixas": [{"fato": "f_faixa"}]},
                       "secondary": [{"fato": "f_sec"}], "alternativo": {"fatos": ["f_alt"]}},
        "relogio": {"fato_ao_passar": "f_rel"},
        "monsters": [{"fuga_chefe": {"fato": "f_fuga"}}]}},
        {"scenes": {"s": {"events": [{"data": {"effects": [
            {"type": "give_key", "scope": "global", "key": "f_cena"}]}}]}}})
    assert {"f_obj","f_falha","f_faixa","f_sec","f_alt","f_rel","f_fuga","f_cena","f_conv","f_conv2"} <= set(f)

def test_toda_funcao_que_concede_fato_esta_listada():
    # ast sobre server.py: funções com self.fatos.add/update
    assert funcoes_no_servidor() == set(cb.FUNCOES_QUE_CONCEDEM)

def test_grupos_arquivo_ruim():
    assert cb.carregar_grupos(caminho_inexistente) == ([], True)
    assert cb.carregar_grupos(caminho_com_lixo) == ([], False)

def test_grupos_validar():
    ok, g = cb.validar_grupos([{"id": "e", "nome": "E", "secoes": [
        {"titulo": "A", "destinos": ["x", "y"]}, {"titulo": "B", "destinos": ["x"]}]}])
    assert ok and g[0]["secoes"][1]["destinos"] == [] and g[0]["finais"] == []
    assert cb.validar_grupos([{"id": "E X", "nome": "E"}])[0] is False
```
`CENAS` é um dicionário no formato de `city_scenes.json` com uma conversa de `efeito.fato="f_conv"` e `fatos=["f_conv2"]`.

- [ ] **Step 2:** `python -X utf8 tools/test_livro_campanha.py` → falha (`No module named campaign_book`).
- [ ] **Step 3:** implementar as cinco peças.
- [ ] **Step 4:** mesmo comando → passa.

### Task 2: Capítulos e setas

**Files:** Modify `campaign_book.py`, `tools/test_livro_campanha.py`

**Interfaces — Produces:**
- `montar_campanha(grupo: dict, destinos: dict[str, dict], cidades_cenas: dict, masmorras: dict, biblioteca: dict) -> {"id","nome","capitulos":[Cap],"setas":[Seta]}`
- `Cap = {"id","nome","secao","final": bool,"opcional": bool,"versoes":[Versao],"chega":[Evento],"libera":[str]}`
- `Versao = {"destino","requisito","etapas":[{"file","nome","cena_entrada": str|None,"intro":[Slide],"outro":[Slide]}],"fim_rota":[Slide]}`
- `Slide = {"tipo": "imagem"|"video"|"cinematica"|"texto","midia": str|None,"texto": str,"condicional": bool}`
- `Evento = fonte da tarefa 1 + {"fato": str}`; tipo extra `"destino"` para `aventura_id`.
- `Seta = {"de": cap_id,"para": cap_id,"rotulo": str,"eventos":[Evento],"bloqueios":[str]}`

Regras:
- Capítulo = destino; destinos do grupo com `nome` igual viram `versoes` de um capítulo; `id` = primeiro destino do grupo.
- Produtores de um fato exigido: fonte de masmorra → capítulo que a contém; fonte conversa/cena → recursão nos requisitos dela (`fato`, `tambem_fato`, `aventura_id`) com conjunto de visitados, até chegar a capítulos.
- Depois de montar, **redução transitiva** (A→C some se há A→B→C); ciclo entre capítulos não entra na redução.
- `rotulo` = texto do último evento da cadeia, até 40 caracteres.
- `bloqueios` = `sem_fato` das versões de destino.
- Ordem de `capitulos`: seção e, dentro dela, profundidade no grafo.

- [ ] **Step 1: testes que falham.** Cenário `_mini()`: destinos `p` (masmorra concede `fim_p`), `a` (exige `ramo_a`), `b` (exige `ramo_b`), `g` (exige `rumo`); conversa1 (exige `fim_p`) concede `ramo_a`; conversa2 (exige `fim_p`) concede `ramo_b`; conversa3 (exige fato de `a`) e conversa4 (exige fato de `b`) concedem `rumo`.

```python
def test_setas_com_cadeia_de_conversas():
    m = montar_mini()
    assert {(s["de"], s["para"]) for s in m["setas"]} == {("p","a"),("p","b"),("a","g"),("b","g")}

def test_reducao_transitiva():
    m = montar_mini(extra_requisito={"g": {"tambem_fato": "fim_p"}})
    assert ("p","g") not in {(s["de"], s["para"]) for s in m["setas"]}

def test_versoes_de_mesmo_nome():
    m = montar_mini(nomes={"a": "Praça", "b": "Praça"})
    assert [len(c["versoes"]) for c in m["capitulos"] if c["nome"] == "Praça"] == [2]

def test_conversas_em_circulo_terminam():
    m = montar_mini(circulo=True)          # c1 exige o fato de c2 e vice-versa
    assert m["capitulos"]

def test_etapa_antiga_e_historia_em_texto():
    v = montar_mini(etapas={"p": ["p.json"]}, outro_rota={"p": "Fim."})["capitulos"][0]["versoes"][0]
    assert v["etapas"][0]["file"] == "p.json"
    assert v["fim_rota"] == [{"tipo":"texto","midia":None,"texto":"Fim.","condicional":False}]
```

- [ ] **Step 2:** rodar → falha. **Step 3:** implementar. **Step 4:** rodar → passa.

### Task 3: Alertas

**Files:** Modify `campaign_book.py`, `tools/test_livro_campanha.py`

**Interfaces — Produces:**
- `montar_alertas(campanha_montada, grupo, destinos, cidades_cenas, masmorras, biblioteca, *, itens: set[str], existe: Callable[[str], bool], extras: list[dict] = (), integridade: Callable[[dict], list] | None = None) -> list[Alerta]`
- `extras` = consumidores de fato fora de destinos e conversas: `{"requisito", "onde", "abrir"}` (pontos de cidade, modificadores de preço).
- `Alerta = {"nivel": "erro"|"aviso"|"info","codigo": str,"params": dict,"capitulo": str|None,"abrir": Abrir|None}`
- `Abrir = {"aba":"mapa_mundi","destino"} | {"aba":"masmorra","file"} | {"aba":"cidade","cidade","cena","npc"} | {"aba":"cenas"}`

Códigos: erro `masmorra_ausente`, `arquivo_ausente`, `cena_ausente`, `fato_sem_origem`, `item_inexistente`, `destino_inexistente`, `inalcancavel`; aviso `sem_continuacao`, `integridade` (`params.texto` recebe o que `integridade` devolve); info `slide_sem_midia`.

`inalcancavel`: ponto fixo sobre fatos concedíveis e destinos concluíveis, considerando só `fato`, `tambem_fato`, `aventura_id`; `renome_min`, `nivel_grupo_min`, `heroi_no_grupo`, `sem_fato` e `item_id` contam como satisfeitos. Consumidores de fato: destino, etapa, conversa, slide, `falas[].requisito`, `extras`. Alertas cobrem só a campanha pedida; as origens são procuradas no jogo inteiro.

- [ ] **Step 1: testes que falham**, um por código, sobre `_mini()` com um defeito cada, no formato:

```python
def test_alerta_fato_sem_origem():
    al = alertas_mini(extra_requisito={"a": {"tambem_fato": "nunca"}})
    assert [(x["nivel"], x["codigo"], x["params"]["fato"]) for x in al if x["codigo"] == "fato_sem_origem"] == [("erro","fato_sem_origem","nunca")]
```
Mais: `test_campanha_sa_nao_tem_erro` (`not [x for x in alertas_mini() if x["nivel"] == "erro"]`), `test_final_marcado_nao_avisa_sem_continuacao`, `test_masmorra_quebrada_nao_esconde_o_resto` (`masmorras={"p.json": None}` → `masmorra_ausente` e os 4 capítulos).

- [ ] **Step 2:** rodar → falha. **Step 3:** implementar. **Step 4:** rodar → passa.

### Task 4: Servidor

**Files:** Modify `server.py` (ao lado de `load_world_adventures`; `HANDLERS_ESCRITA`), `tools/story_upload.js`, `tools/test_livro_campanha.py`

**Interfaces — Produces:**
- `CAMPANHAS_MAPA_FILE`; `_livro_campanha_payload(lang) -> {"campanhas":[montada + "alertas"], "grupos":[...], "grupos_ok": bool, "destinos":[{"id","nome"}]}`
- Mensagens `load_campaign_book {upload_id, lang}` → `upload_result kind:"campaign_book" config`; `save_campaign_groups {upload_id, campanhas, lang}` → idem, com o payload já refeito. Serializar como o handler `verificar_integridade` (`_t_render` no idioma do editor).
- `window.EDITOR_SAVE.loadCampaignBook(lang)`, `.saveCampaignGroups(campanhas, lang)`.

Falha interna responde `ok: False` com `error`, sem derrubar a conexão. `grupos_ok == False` recusa o save.

- [ ] **Step 1: testes que falham:** `"save_campaign_groups" in server.HANDLERS_ESCRITA`; `load_campaign_book` não está; `_livro_campanha_payload("pt")` é serializável; com um grupo de teste dos destinos `elara_*` (arquivo temporário), as setas incluem `("elara_parte1","elara_riacho_casa")` e `("elara_parte1","elara_adhadal")`, existe capítulo de 3 versões (Praça) e um de 2 (Leilões); nenhum alerta `erro` é inesperado (imprimir a lista).
- [ ] **Step 2:** rodar → falha. **Step 3:** implementar. **Step 4:** rodar → passa. Um erro real nos dados de Elara não se "corrige" no módulo nem no conteúdo: relatar ao autor.

### Task 5: Aba e visão Livro

**Files:**
- Create: `tools/editor_book_logic.js`, `tools/editor_book.js`, `tools/test_editor_livro_cliente.js`
- Modify: `tools/editor.html` (botão `#tab-livro`, div `#livro-editor-view`, scripts), `tools/editor.js` (`setTab`: aba `"livro"`), `src/lang/editor.js`, `tools/test_editor_settab.js`, `tools/test_editor_idioma.py` (`editor_book.js` em `FECHADAS`)

**Interfaces — Produces:**
- `EDITOR_BOOK_LOGIC.camadas(ids: string[], setas) -> {[id]: {camada: number, ordem: number}}` (profundidade máxima; ciclo não trava)
- `EDITOR_BOOK_LOGIC.fraseRequisito(req, t) -> string`
- `window.EDITOR_BOOK = {render()}`; estado próprio `{campanhaId, visao: "livro"|"mapa"|"alertas", capituloId, versao}`

Visão Livro conforme o spec: lista por seção; capítulo com "Como se chega aqui", etapas, fim da rota, "O que isso libera"; miniaturas clicáveis que ampliam; botões de versão. Todo texto vindo dos dados passa pelo escape.

- [ ] **Step 1: testes que falham:**

```js
const L = require("./editor_book_logic.js");
const c = L.camadas(["p","a","b","g"], [{de:"p",para:"a"},{de:"p",para:"b"},{de:"a",para:"g"},{de:"b",para:"g"}]);
check("camadas", c.p.camada===0 && c.a.camada===1 && c.b.camada===1 && c.g.camada===2);
check("ordem na camada", c.a.ordem!==c.b.ordem);
check("ciclo não trava", !!L.camadas(["x","y"], [{de:"x",para:"y"},{de:"y",para:"x"}]).y);
```
Mais, via `js_teste_util.executar`, o desenho de um capítulo com nome `<img onerror=x>` não contém `<img onerror`. Acrescentar `livro-editor-view` e `tab-livro` aos `IDS` do teste de `setTab` e exigir `book.render` ao escolher `"livro"`.

- [ ] **Step 2:** `node tools/test_editor_livro_cliente.js` → falha. **Step 3:** implementar. **Step 4:** esse, `node tools/test_editor_settab.js` e `python -X utf8 tools/test_editor_idioma.py` → passam.

### Task 6: Organizar campanha

**Files:** Modify `tools/editor_book.js`, `tools/editor_book_logic.js`, `tools/test_editor_livro_cliente.js`, `src/lang/editor.js`

**Interfaces — Produces:** `EDITOR_BOOK_LOGIC.sugerirDestinos(destinos, prefixo) -> string[]`; `EDITOR_BOOK_LOGIC.montarGrupo(form) -> grupo` no formato do arquivo.

Janela: nome; lista de destinos com marcar, seção, final, opcional; criar, renomear e remover seção; excluir o agrupamento (confirma; não apaga destino). Sem campanha nenhuma, a aba oferece criar. Salvar usa `saveCampaignGroups` e mostra erro sem perder o preenchido.

- [ ] **Step 1:** testes: `sugerirDestinos([{id:"elara_a"},{id:"sombras_x"}], "elara_")` = `["elara_a"]`; `montarGrupo` preserva ordem das seções e separa `finais`/`opcionais`.
- [ ] **Step 2:** rodar → falha. **Step 3:** implementar. **Step 4:** rodar → passa.

### Task 7: Mapa, Alertas e "Abrir"

**Files:** Modify `tools/editor_book.js`, `tools/editor_world.js` (`EDITOR_WORLD.selecionar(id)`), `tools/editor_city.js` (`EDITOR_CITY.abrirCena(cidade, cena)`), `src/lang/editor.js`, teste do cliente

**Interfaces — Consumes:** `camadas`, `Seta`, `Alerta`, `Abrir`, `EDITOR.loadJSON`, `window.EDITOR_DUNGEONS[].defn`, `setTab`.

- Mapa: SVG, uma caixa por capítulo, camadas de cima para baixo, seta com rótulo; clique na seta abre a cadeia e os bloqueios; clique na caixa abre o Livro; opcional tracejado; final com bandeira; rolagem e zoom (− / +).
- Alertas: agrupados por nível, contagem no botão, cada um com Abrir; texto por `ui.editor.livro.alerta.<codigo>`.
- Abrir masmorra: **sempre** confirma antes (o editor não sabe se há trabalho não salvo). Arquivo fora do snapshot: avisa.

- [ ] **Step 1:** testes: cada `codigo` da tarefa 3 tem chave `pt` e `en`; `abrir({aba:"masmorra",file:"a.json"})` com confirmação recusada não chama `loadJSON`; aceita, chama com a `defn`.
- [ ] **Step 2:** rodar → falha. **Step 3:** implementar. **Step 4:** os três comandos da tarefa 5 → passam.

### Task 8: Conferência e registro

- [ ] Guardar os hashes de `world_adventures.json`, `city_scenes.json`, `dungeons/`, `campaigns/`; subir `LFH_PORT=8793`; abrir `http://localhost:8793/tools/editor.html`; criar as campanhas Elara, Sombras e Charcos; navegar Livro, Mapa e Alertas em PT e EN; console sem erro; capturas das três visões.
- [ ] Conferir os critérios de "Pronto quando" do spec; para o de alertas, apagar uma imagem só na cópia e restaurar.
- [ ] Hashes iguais aos do início (só `campanhas_mapa.json` novo). As campanhas de teste ficam na cópia; o autor decide se quer o arquivo.
- [ ] Acrescentar em `CLAUDE.md` um parágrafo curto "Livro da Campanha" (módulo, mensagens, fontes de fato, testes).
- [ ] Rodar a bateria completa na cópia; `python -X utf8 tools/dividas.py` sem pendência. Parar o servidor 8793 pelo id da tarefa.
