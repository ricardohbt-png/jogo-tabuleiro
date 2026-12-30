# Referência das cenas no Livro da Campanha — plano de implementação

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Cada cena do Livro mostra número, condição e, num clique, o caminho que leva a ela.

**Architecture:** `campaign_book.py` passa a enviar, por campanha, a origem de cada marcador (`fatos`). A numeração, as etiquetas e a cadeia são funções puras em `tools/editor_book_logic.js`; `tools/editor_book.js` só desenha. Os nomes dados pelo autor moram no grupo da campanha.

**Tech Stack:** Python 3, JavaScript sem bundler, testes em `python -X utf8` e `node`.

**Spec:** `docs/superpowers/specs/2026-12-30-livro-cenas-design.md`

## Global Constraints

- `campaign_book.py` é o único lugar que interpreta a origem de um marcador.
- O recurso não altera `world_adventures.json`, cidades nem masmorras.
- Textos novos em `src/lang/editor.js`, PT e EN, chaves `ui.editor.livro.*`; nenhum `t` local.
- Arquivos em CRLF: editar com a ferramenta de edição.
- Commit só quando o usuário pedir (os passos de commit ficam pendentes até lá).

## Review Focus

- Organizar/renomear campanha depois de dar nomes: os nomes continuam lá.
- Renomear um marcador com slides não salvos no rascunho: o rascunho continua intacto.
- Cadeia com ciclo (A exige B, B exige A): a janela abre e termina.
- Slide com `requisito` vazio (`{}` ou campos zerados): conta como "sempre".
- Nome ou texto com `<`, `"` ou `&`: aparece como texto, nunca como HTML.

---

### Task 1: Origem dos marcadores no servidor

**Files:**
- Modify: `campaign_book.py` (`validar_grupos`, `montar_campanha`, novo `origens_dos_fatos`)
- Modify: `server.py` (`_livro_campanha_payload`: chave `herois`)
- Test: `tools/test_livro_campanha.py`

**Interfaces:**
- Produces: `origens_dos_fatos(caps, destinos, cidades_cenas, masmorras, biblioteca, nomes_cidades=None) -> {fato: [fonte]}`, com `fonte = {"tipo","onde","texto","abrir","exige":[str],"proibe":[str]}`; `montada["fatos"]` e `montada["nomes"]`; payload `herois: {class_id: nome}` (nome de `CLASSES[c]["name"]` até a vírgula).
- `validar_grupos` preserva `nomes`: chaves `fato` ou `!fato` (até 100 caracteres), valores não vazios até 60, no máximo 200; `nomes` que não seja objeto é recusado; ausente vira `{}`.

- [ ] **Step 1: testes que falham** em `tools/test_livro_campanha.py`:
  - `test_origem_de_conversa_traz_exige_e_proibe`: conversa com `requisito {fato:"c_poupado", tambem_fato:"c_gentil", sem_fato:"c_maltratado"}` → `exige == ["c_poupado","c_gentil"]`, `proibe == ["c_maltratado"]`.
  - `test_origens_fecham_a_cadeia`: cena exige `c_ajudou`; a origem exige `c_poupado`, concedido por outra conversa → as duas chaves em `fatos`.
  - `test_origem_de_masmorra_herda_requisito_do_destino`: objetivo concede `c_morta`, destino com `requisito {fato:"c_pediu"}` → `exige == ["c_pediu"]`.
  - `test_slide_tambem_puxa_a_origem`: fato citado só no requisito de um slide aparece em `fatos`.
  - `test_ciclo_termina`.
  - `test_nomes_sao_preservados_e_limitados`: `validar_grupos` mantém `{"c_x":"X","!c_x":"não X"}`, recusa lista, descarta valor vazio e corta em 60.
- [ ] **Step 2:** `python -X utf8 tools/test_livro_campanha.py` → falhas pelas funções ausentes.
- [ ] **Step 3: implementar.** `origens_dos_fatos` parte de `fontes_de_fatos`, começa pelos `_exigidos` e `sem_fato` de destinos e slides dos capítulos e segue `exige`/`proibe` com um conjunto de visitados. Fonte de masmorra: uma por destino que usa o arquivo, sem repetir `(onde, texto, exige, proibe)`.
- [ ] **Step 4:** rodar de novo → PASS.
- [ ] **Step 5: commit** (quando pedido).

### Task 2: Etiquetas, numeração e cadeia (lógica pura)

**Files:**
- Modify: `tools/editor_book_logic.js`
- Create: `tools/test_editor_livro_cenas.js`

**Interfaces:**
- Consumes: `fatos` da Task 1.
- Produces:
  - `literais(requisito, negar) -> [{tipo, valor, sim}]` — `tipo` ∈ `fato|heroi|item|destino|renome|nivel|composto`; `[]` = sempre.
  - `roteiro(slides, inicio) -> {linhas:[{rotulo, extra}], proximo}` — `rotulo` é `"3"`, `"2a"` ou `"+"`.
  - `nomeDoFato(fato, sim, nomes, prefixos) -> {nome, proprio}`.
  - `passos(fatos, fato) -> [{fato, fontes}]` — pré-requisitos primeiro, o `fato` por último.
  - `corDoFato(fato, n=5) -> int` estável.
  - `montarGrupo(form)` passa a copiar `form.nomes || {}`.

- [ ] **Step 1: testes que falham** (`node tools/test_editor_livro_cenas.js`):
  - requisito `{}`, `{renome_min:0, fato:""}` e ausente → `[]`;
  - `{sem_fato:"m"}` → `[{tipo:"fato",valor:"m",sim:false}]`; o mesmo com `{fato:"m"}` e `negar` → idêntico;
  - `negar` com `{fato,sem_fato}` → um literal `composto` com `sim:false`;
  - roteiro `[{}, {requisito:{fato:"v"}}, {requisito:{sem_fato:"v"}}, {requisito:{heroi_no_grupo:"mage"}}, {}]`, início 1 → `["1","2a","2b","+","3"]`, `proximo` 4;
  - refinamento: `[sem m, sem m + mage, com m, com m + mage]` → `["1a","+","1b","+"]`;
  - condicional sozinho → `"+"` e não consome número;
  - `nomeDoFato("elara_bardo_ajudou", true, {}, ["elara_"])` → `{nome:"bardo ajudou", proprio:false}`; com `nomes["!elara_morta"]` a forma negativa devolve o nome com `proprio:true`;
  - `passos` com cadeia de 3 níveis → pré-requisitos antes; com ciclo termina; fato sem origem → um passo com `fontes: []`;
  - `montarGrupo` mantém `nomes`.
- [ ] **Step 2:** rodar → falha.
- [ ] **Step 3: implementar.** No `roteiro`, percorrer cada sequência condicional: duas cenas formam alternativas quando um literal de uma é a negação de um da outra **e** nenhuma é refinamento da alternativa atual; a primeira de um par só ganha letra porque existe a segunda (olhar à frente dentro da sequência).
- [ ] **Step 4:** PASS.
- [ ] **Step 5: commit** (quando pedido).

### Task 3: A tela — roteiro, etiquetas e "Por que aparece?"

**Files:**
- Modify: `tools/editor_book.js` (`miniatura`, `faixa`, `htmlCapitulo`, `condicoes`, `linhaEvento`, `ligarArrasto`, `novoForm`, `ligar`; novos `htmlEtiquetas`, `abrirPorque`, `salvarNomes`)
- Modify: `tools/editor.css`, `src/lang/editor.js`
- Test: `tools/test_editor_livro_cliente.js`

**Interfaces:**
- Consumes: Task 2; `campanha.fatos`, `campanha.nomes`, `est.dados.herois`.
- Produces: `EDITOR_BOOK.abrirPorque(fato, sim)`, `EDITOR_BOOK.salvarNomes(fato, positivo, negativo)` (grava por `saveCampaignGroups`; nome vazio apaga a entrada).

- [ ] **Step 1: testes que falham** em `tools/test_editor_livro_cliente.js`:
  - `htmlCapitulo` mostra `2a`, `2b` e as etiquetas; não há mais `>?<`;
  - numeração segue de abertura para encerramento;
  - cabeçalho do capítulo mostra a etiqueta do requisito;
  - nome com `<b>` sai escapado;
  - `salvarNomes` manda o grupo com `nomes` e preserva os demais; um rascunho pendente continua pendente depois de `receber`;
  - "Organizar" seguido de salvar mantém `nomes`.
- [ ] **Step 2:** rodar → falha.
- [ ] **Step 3: implementar.** Cada slide vira uma linha `.liv-slide` (miniatura, número, texto em até 2 linhas, etiquetas, ▲▼), com as mesmas classes e `data-i` de hoje; no arrasto, antes/depois passa a ser pelo eixo Y e a troca de arquivo pela zona central da **miniatura**. Etiqueta de marcador é um `<button data-porque>` fora do botão que abre o slide. A janela usa `janela()` e redesenha depois de salvar o nome.
- [ ] **Step 4:** `node tools/test_editor_livro_cliente.js`, `node tools/test_editor_livro_edicao.js`, `python -X utf8 tools/test_editor_idioma.py` → PASS.
- [ ] **Step 5: commit** (quando pedido).

### Task 4: Prova no navegador, documentação e bateria

**Files:**
- Modify: `CLAUDE.md` (seção do Livro)

- [ ] **Step 1:** servidor da cópia com `LFH_PORT=8793`; abrir `http://localhost:8793/tools/editor.html`, aba Livro, "O Resgate de Elara", capítulo "A Casa de Leilões": conferir numeração, etiquetas, a janela de "bardo ajudou", renomear, arrastar um slide, trocar para inglês. Não clicar em "Salvar" do rascunho; o nome de teste é apagado no fim.
- [ ] **Step 2:** `CLAUDE.md`: acrescentar a referência das cenas (dados, onde mora a lógica, limites, testes).
- [ ] **Step 3:** bateria completa e `python -X utf8 tools/dividas.py` → 0 falhas, nada pendente.
- [ ] **Step 4:** revisor no final sobre o diff inteiro; corrigir Critical/Important com teste que falha antes.
