# Livro da Campanha, etapa 2 — Plano de implementação

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** organizar slides e masmorras direto no Livro, com rascunho, botão Salvar, versões e biblioteca de imagens.

**Architecture:** `campaign_edit.py` (puro) valida e aplica mudanças e cuida das versões. O cliente edita uma cópia das histórias cruas; as operações ficam em `editor_book_logic.js` (testável em node) e `editor_book.js` só desenha e liga eventos.

**Tech Stack:** Python 3, JS puro, arrastar e soltar nativo do HTML.

**Spec:** `docs/superpowers/specs/2026-12-29-livro-da-campanha-etapa2-design.md`

## Global Constraints

- Salvar altera **só** `dungeons[].intro`, `dungeons[].outro`, a ordem de `dungeons` e `outro_rota` dos destinos enviados.
- Limites: 20 slides por bloco, 2000 caracteres por texto; mídia só em `assets/story/`. Excesso é **recusado**, nunca cortado.
- Versões em `versoes_campanha/` (no `.gitignore`), 30 mais recentes.
- Toda gravação nova entra em `HANDLERS_ESCRITA` e na lista de `tools/test_modo_publico.py`.
- Textos em PT e EN (`ui.editor.livro.*`); sem `t` local; arquivos em CRLF editados com Edit.
- Cópia separada; sem commit, PR ou merge sem o autor pedir; teste na porta 8793; testes nunca gravam nos dados reais.
- A pasta principal tem trabalho de terceiros e `campanhas_mapa.json` modificado pelo autor: não tocar.

## Review Focus

1. Salvar com o arquivo mudado por outra aba: recusa, nada gravado, rascunho preservado (tarefas 2 e 4).
2. Bloco em formato antigo (texto puro) ou destino sem `outro_rota`: abre, edita e, sem mudança, fica idêntico (tarefas 1 e 3).
3. Slide novo vazio e 21º slide: recusa com a mensagem do bloco (tarefa 1).
4. Restaurar uma versão anterior à criação ou à exclusão de um destino (tarefa 1).
5. Texto com `<`, aspas e quebras de linha volta igual e nunca vira HTML (tarefas 3 e 4).

---

## Parte A — editar, salvar e voltar

### Task 1: Regras de alteração e versões

**Files:** Create `campaign_edit.py`, `tools/test_campaign_edit.py`; Modify `.gitignore`

**Interfaces — Produces:**
- `aplicar_alteracoes(destinos: dict, alteracoes: dict, limpar: Callable) -> tuple[bool, dict | str]` — `alteracoes = {destino_id: {"etapas": [{"file","intro","outro"}], "outro_rota"}}`; `limpar` = `server._clean_story_field`. Devolve cópia nova de todos os destinos.
- `guardar_versao(pasta: str, origem: str, caminho_atual: str, agora: str | None = None) -> str | None` (id; `None` se o arquivo não existe)
- `listar_versoes(pasta, destinos_atuais) -> [{"id","quando","origem","mudados":[destino_id]}]`, mais nova primeiro
- `ler_versao(pasta, versao_id) -> dict | None` (id validado por regex; sem sair da pasta)
- `restaurar_destinos(atuais: dict, antigos: dict, ids: list[str]) -> dict`

Regras de `aplicar_alteracoes`: destino precisa existir; o conjunto de `file` das etapas é o mesmo (só a ordem muda) e cada etapa conserva os outros campos; bloco cujo conteúdo não mudou mantém o valor original **byte a byte**; recusa slide sem texto, imagem, vídeo e cinemática, mais de 20 slides, texto acima de 2000 e mídia fora de `assets/story/`.

- [ ] **Step 1: testes que falham**, sobre `destinos()` com um destino de duas etapas (`a.json` com `intro` texto puro e `encadear: True`; `b.json` com slides e `audio`):

```python
def test_reordenar_etapas_leva_os_campos():
    ok, novo = E.aplicar_alteracoes(destinos(), {"d": mudanca(ordem=["b.json", "a.json"])}, limpar)
    assert ok and [s["file"] for s in novo["d"]["dungeons"]] == ["b.json", "a.json"]
    assert novo["d"]["dungeons"][1]["encadear"] is True

def test_bloco_sem_mudanca_fica_identico():
    ok, novo = E.aplicar_alteracoes(destinos(), {"d": mudanca()}, limpar)
    assert ok and novo == destinos()

def test_recusas():   # destino inexistente, etapa trocada, slide vazio, 21 slides, texto 2001, "assets/itens/x.png"
    for caso in casos_ruins():
        ok, motivo = E.aplicar_alteracoes(destinos(), caso, limpar); assert not ok and motivo

def test_versoes_ida_e_volta_e_teto():      # 31 gravações deixam 30; ler_versao("../x") é None
def test_restaurar_so_os_pedidos():         # outro destino intacto; apagado é recriado; criado depois fica
```

- [ ] **Step 2:** `python -X utf8 tools/test_campaign_edit.py` → falha. **Step 3:** implementar. **Step 4:** passa.

### Task 2: Servidor

**Files:** Modify `server.py`, `tools/story_upload.js`, `tools/editor_world.js`, `tools/test_modo_publico.py`; extend `tools/test_campaign_edit.py`

**Interfaces — Produces:**
- Payload do Livro ganha `versao_mundo` e, por campanha, `historias: {destino_id: {"etapas":[{"file","nome","intro","outro"}], "outro_rota"}}` (valores crus).
- `save_campaign_content {versao, alteracoes, lang}`, `load_campaign_versions {lang}` → `{versoes}`, `restore_campaign_version {versao_id, destinos, versao, lang}`. Os dois de gravação devolvem o payload do Livro refeito.
- `VERSOES_DIR`; `EDITOR_SAVE.saveCampaignContent(alteracoes, versao, lang)`, `.loadCampaignVersions(lang)`, `.restoreCampaignVersion(id, destinos, versao, lang)`.
- `_world_adventures_editor_payload()` ganha `versao`; `save_world_adventures` recusa versão diferente e o editor do mapa-múndi a envia.

Toda gravação: confere a versão → `guardar_versao` → grava com `_save_world_adventures` → atualiza `WORLD_ADVENTURES` → `_refresh_city_states_after_editor_save`. Falha ao gravar não altera a memória.

- [ ] **Step 1: testes que falham** (arquivos redirecionados para pasta temporária): salvar com versão velha não grava e não cria versão; salvar um slide muda só aquele destino no arquivo; restaurar cria versão do estado anterior; as três mensagens de gravação estão em `HANDLERS_ESCRITA`; `load_campaign_versions` não está.
- [ ] **Step 2:** rodar → falha. **Step 3:** implementar. **Step 4:** este, `test_modo_publico.py`, `test_world_adventure_routes.py` e `test_livro_campanha.py` passam.

### Task 3: Operações do rascunho

**Files:** Modify `tools/editor_book_logic.js`; Create `tools/test_editor_livro_edicao.js`

**Interfaces — Produces** (todas puras, devolvem cópia; `end = {destino, bloco: "intro"|"outro"|"rota", etapa, i}`):
`slidesDe(historia)`, `comSlides(historia, slides)`, `moverSlide(h, de, para)`, `inserirSlide(h, end, slide)`, `apagarSlide(h, end)`, `duplicarSlide(h, end)`, `editarSlide(h, end, campos)`, `moverEtapa(h, destino, de, para)`, `alteracoes(originais, rascunho) -> {destino_id: ...}`.

`comSlides` conserva o `audio`; bloco sem slides e sem áudio vira `""`. `alteracoes` compara o conteúdo (texto puro e um slide só de texto são iguais).

- [ ] **Step 1: testes que falham:** mover dentro do bloco, entre blocos e entre destinos; índice além do fim vai ao fim; mover para o mesmo lugar não conta como alteração; `editarSlide` com texto `"<a \"b\">\n"` devolve igual; `alteracoes` sem mudança é `{}`; duplicar copia `requisito`; `moverEtapa` leva `intro`/`outro` junto.
- [ ] **Step 2:** `node tools/test_editor_livro_edicao.js` → falha. **Step 3:** implementar. **Step 4:** passa.

### Task 4: Editar no Livro

**Files:** Modify `tools/editor_book.js`, `tools/editor.css`, `src/lang/editor.js`, `tools/test_editor_livro_cliente.js`

**Interfaces — Consumes:** tarefas 2 e 3.

- O capítulo passa a ser desenhado do rascunho (`historias`), não do modelo. Todo bloco aparece, vazio com "+".
- Cada slide: arrastar; ▲▼; clicar abre o editor do slide (texto, "cobrir/inteira", condição por item como no painel atual, trocar/tirar imagem por envio de arquivo, duplicar, apagar).
- Masmorras: arrastar pela alça ⠿ e ▲▼; ao mudar a ordem, o aviso sobre jogos salvos.
- Barra "N alterações · Salvar · Descartar · Desfazer" (Ctrl+Z, pilha de 50), fora dos campos de texto.
- O rascunho sobrevive a trocar de aba, de vista e de idioma e a "Atualizar"; `beforeunload` avisa se houver alterações. "Organizar campanha" e recarregar não o descartam.
- Erro ao salvar: mensagem, rascunho intacto, nova leitura da versão.

- [ ] **Step 1: testes que falham:** o desenho do capítulo usa o rascunho (slide editado aparece); texto com `<img onerror` não vira tag; a barra só aparece com alteração; `render()` com rascunho pendente não o apaga.
- [ ] **Step 2:** rodar → falha. **Step 3:** implementar. **Step 4:** `test_editor_livro_cliente.js`, `test_editor_livro_edicao.js`, `test_editor_settab.js` e `test_editor_idioma.py` passam.

### Task 5: Versões

**Files:** Modify `tools/editor_book.js`, `src/lang/editor.js`, `tools/test_editor_livro_cliente.js`

"🕘 Versões": lista data, origem e destinos mudados; restaurar pede confirmação dizendo que só os destinos da campanha voltam. Com rascunho pendente, restaurar exige descartá-lo antes (confirmação).

- [ ] **Step 1: testes que falham:** recusar a confirmação não envia; confirmar envia só os destinos da campanha aberta. **Step 2–4:** falha → implementar → passa.

### Fim da parte A

- [ ] Na cópia, no navegador (`LFH_PORT=8793`), sobre **cópia** de `world_adventures.json`: arrastar, mover entre capítulos, editar texto, trocar ordem de masmorras, salvar, recarregar, restaurar; jogar uma cena alterada; console sem erro; restaurar os arquivos.
- [ ] Bateria completa e revisor independente sobre a parte A; corrigir o que for importante.
- [ ] Parar e informar o autor: a parte A já pode ser testada e publicada.

---

## Parte B — biblioteca

### Task 6: Biblioteca de imagens

**Files:** Modify `campaign_edit.py`, `server.py`, `tools/story_upload.js`, `tools/editor_book.js`, `tools/editor.css`, `src/lang/editor.js`, testes das tarefas 1 e 4

**Interfaces — Produces:** `listar_midia(pasta_story: str, textos_do_jogo: str) -> [{"caminho","tipo":"imagem"|"video","usada": bool}]` (ordenada por nome; áudio fora); mensagem `list_story_media` (leitura); `EDITOR_SAVE.listStoryMedia()`.

Painel lateral "🖼 Biblioteca": miniaturas `?w=192`, busca por nome, "só sem uso"; arrastar sobre um slide troca a imagem (ou o vídeo), entre slides cria um; enviar arquivo — se o nome já existe, confirma antes, porque o envio **substitui** o arquivo em todas as cenas que o usam. "Sem uso" procura o nome em todos os destinos, cenas de cidade, masmorras e campanhas, e conta o rascunho.

- [ ] **Step 1: testes que falham:** usada/sem uso e áudio fora; soltar uma imagem em um slide de texto preserva o texto; vídeo vira `video` e não `image`; nome repetido sem confirmação não envia.
- [ ] **Step 2–4:** falha → implementar → passa.

### Task 7: Conferência e registro

- [ ] Navegador: biblioteca, arrastar para slide, filtro, envio; console sem erro; apagar o arquivo de teste enviado.
- [ ] Parágrafo no `CLAUDE.md`; bateria completa; `dividas.py` sem pendência.
- [ ] Revisor independente sobre todo o diff; corrigir o que for importante.
