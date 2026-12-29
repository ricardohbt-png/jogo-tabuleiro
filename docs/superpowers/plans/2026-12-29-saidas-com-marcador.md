# Saídas com marcador próprio — Plano de implementação

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** a saída escolhida numa masmorra grava o marcador dela e encerra a missão, liberando um caminho diferente para cada saída.

**Architecture:** dois campos novos nas saídas de rota (`marcador`, `fala`). O servidor valida a escolha e reaproveita o encerramento existente. O cliente só mostra o botão e pede. O Livro trata a saída marcada como mais uma fonte de fato.

**Tech Stack:** Python (`server.py`, `campaign_book.py`), JS puro (`game.js`, `src/gameState.js`, `tools/editor.js`).

**Spec:** `docs/superpowers/specs/2026-12-29-saidas-com-marcador-design.md`

## Global Constraints

- `marcador` até 100 caracteres; `fala` até 300, opcional; ambos só entram no JSON quando preenchidos.
- Masmorra sem marcador nas saídas se comporta exatamente como hoje.
- Vale a primeira escolha: com um marcador desta masmorra já gravado, nenhum outro é gravado.
- Texto novo em PT e EN; sem `t` local sombreando o tradutor.
- `server.py`, `game.js`, `src/gameState.js` em CRLF: editar com Edit.
- Cópia separada (`.claude/worktrees/`), levando spec e plano. **Sem commit, PR ou merge sem o autor pedir.** Servidor de teste na porta 8793.
- A pasta principal tem trabalho de terceiros (`game.js`, ícones) e `campanhas_mapa.json` modificado pelo autor: não tocar. Ao publicar, `game.js` vai precisar de junção, não de sobrescrita.

## Review Focus

1. Dois pedidos de `seguir_saida` seguidos (ou dois jogadores): só o primeiro encerra (tarefa 2).
2. Salvar e continuar com o objetivo cumprido: o botão volta e as saídas mantêm os campos (tarefa 2).
3. Herói que caiu, saiu pela escada ou é o Mestre não pode escolher (tarefa 2).
4. Abrir e salvar no editor uma masmorra antiga não acrescenta campos vazios (tarefa 4).
5. Destino `revisitavel`: a segunda visita por outra saída encerra sem marcador novo (tarefa 2).

---

### Task 1: Dados e validação

**Files:** Modify `server.py` (bloco `route_exits` de `validar_dungeon`; `_objetivo_cumprido`; `avisos_integridade_masmorra`; `_save_world_adventures_upload`), `src/lang/editor.js`; Create `tools/test_saidas_escolha.py`

**Interfaces — Produces:**
- Módulo: `saidas_marcadas(defn_ou_lista) -> list[dict]` — saídas com `marcador` preenchido; aceita a definição ou a lista `route_exits`.

Regras: `validar_dungeon` recusa `marcador`/`fala` que não sejam texto ou passem do limite. `reach_exit` também se cumpre com herói vivo sobre saída marcada. Integridade: `objetivo_sem_saida` não dispara quando há saída marcada. O save do mapa-múndi recusa etapa `route_exits` numa masmorra com saídas marcadas, e a integridade não muda para as demais.

- [ ] **Step 1: testes que falham** (dados reais nunca gravados: redirecionar os arquivos como em `tools/test_world_adventure_routes.py`):

```python
def test_marcadas():
    d = {"route_exits": [{"id": "a", "marcador": "m_a"}, {"id": "b"}]}
    assert [e["id"] for e in S.saidas_marcadas(d)] == ["a"]

def test_validar_campos():
    assert S.validar_dungeon(masmorra(marcador="torre_norte", fala="Adiante."))[0]
    assert not S.validar_dungeon(masmorra(marcador=5))[0]
    assert not S.validar_dungeon(masmorra(marcador="x" * 101))[0]
    assert not S.validar_dungeon(masmorra(fala="x" * 301))[0]

def test_save_do_mundo_recusa_mistura():
    ok, motivo = salvar_etapa(completion_mode="route_exits", defn=com_marcador)
    assert not ok and "marcador" in motivo
```

`masmorra(**saida)` monta uma masmorra mínima válida com duas rotas e duas saídas, aplicando os campos na primeira.

- [ ] **Step 2:** `python -X utf8 tools/test_saidas_escolha.py` → falha. **Step 3:** implementar. **Step 4:** passa.

### Task 2: A escolha no servidor

**Files:** Modify `server.py` (perto de `handle_encerrar_missao`; dispatcher; `_game_state_payload`), `campaign_book.py` (`FUNCOES_QUE_CONCEDEM`), `src/lang/erros.js`, `src/lang/narracao.js`, `tools/test_saidas_escolha.py`

**Interfaces — Produces:**
- Mensagem `seguir_saida {exit_id}` → `GameRoom.handle_seguir_saida(pid, exit_id)`, despachada como `encerrar_missao` (`_rodar_ate_pergunta`).
- `game_state.saidas_escolha: [{"id","name","pos":[x,y]}]` — vazio se não há saída marcada ou a etapa é `route_exits`.

Recusas, sem mudar nada: fase diferente de `playing`; `mission_complete_pending` falso; `pid` sem herói, herói morto, fora da masmorra ou Mestre; `exit_id` sem marcador; herói fora da casa (chave `erro.saida_escolha.<motivo>`). Aceite: narrar `fala` (autoral) se houver; gravar `self.fatos.add(marcador)` só se nenhum marcador desta masmorra estiver em `self.fatos`; chamar `handle_encerrar_missao`. `_handle_encerrar_missao_impl` chamado pelo `encerrar_missao` comum recusa (`erro.saida_escolha.use_a_saida`) quando há saídas marcadas; a chamada vinda da escolha passa.

- [ ] **Step 1: testes que falham**, sobre uma `GameRoom` com a masmorra de duas saídas carregada por `load_authored_dungeon` e o objetivo cumprido:

```python
async def test_escolha_grava_so_o_marcador_da_saida():
    sala = sala_pronta(); heroi_em(sala, SAIDA_A)
    await sala.handle_seguir_saida(PID, "a")
    assert "m_a" in sala.fatos and "m_b" not in sala.fatos and sala.phase == "city"

async def test_recusas_nao_mudam_nada():          # fora da casa, saída sem marcador,
    ...                                           # objetivo pendente, herói morto, fora_masmorra

async def test_pedido_repetido_nao_grava_segundo()  # segunda chamada: fatos iguais
async def test_primeira_escolha_vale()             # com "m_a" já em fatos, sair por b não grava "m_b"
async def test_encerrar_comum_recusado()           # phase continua "playing"
def test_foto_preserva_saidas()                    # empacotar/aplicar a foto mantém marcador e saidas_escolha
```
`test_livro_campanha.py::test_toda_funcao_que_concede_fato_esta_listada` falha até `handle_seguir_saida` entrar na lista.

- [ ] **Step 2:** rodar → falha. **Step 3:** implementar. **Step 4:** rodar os dois testes → passam.

### Task 3: Botão no jogo

**Files:** Modify `src/gameState.js`, `game.js` (HUD de objetivos; confirmação ao lado de `encerrarMissaoConfirm`), `src/lang/interface.js`; Create `tools/test_saidas_escolha_cliente.js`

**Interfaces — Produces:** `GS.saidaEscolhida()` → a saída de `saidas_escolha` sob o herói em foco, vivo e na masmorra, ou `null`; `GS.seguirSaida(exitId)`.

HUD com `missionCompletePending` e `saidas_escolha` não vazio: sem o botão "Encerrar missão"; com herói na saída, botão "🚪 Seguir por <nome>" (nome escapado) que abre a confirmação do spec; senão, a linha "Leve um herói até uma saída marcada.". Sem saídas marcadas, HUD como hoje.

- [ ] **Step 1: testes que falham** (funções reais via `tools/js_teste_util.js`): herói na casa → a saída; fora, morto ou sem pendência → `null`; `seguirSaida("a")` envia `{type:"seguir_saida", exit_id:"a"}`; HTML com nome `<img onerror=x>` não contém a tag.
- [ ] **Step 2:** `node tools/test_saidas_escolha_cliente.js` → falha. **Step 3:** implementar. **Step 4:** passa; `node tools/test_habilidades_heroi_mesa_cliente.js` e `python -X utf8 tools/test_interface.py` continuam passando.

### Task 4: Editor de masmorras

**Files:** Modify `tools/editor.js` (painel `route_exit`, `placeEntity` caso `route_exit`, `buildJSON`, `loadJSON`), `src/lang/editor.js`; Create `tools/test_saidas_editor.js`

Painel: campos "marcador ao sair" (`maxlength=100`) e "fala ao sair" (`maxlength=300`); campo vazio apaga a propriedade. `buildJSON` e `loadJSON` preservam `marcador` e `fala` quando existem. Sem nenhuma rota, colocar a saída cria `{id:"rota_N", name:"Saída N", monster_policy:"persistir_derrotas"}` (nome traduzido) e a seleciona. Colocar a segunda saída com a rota já usada continua movendo, como hoje.

- [ ] **Step 1: testes que falham:** ida e volta `loadJSON → buildJSON` mantém os dois campos; masmorra antiga sai sem as chaves `marcador`/`fala`; colocar saída sem rota cria uma rota e uma saída.
- [ ] **Step 2:** rodar → falha. **Step 3:** implementar. **Step 4:** passa; `python -X utf8 tools/test_editor_idioma.py` passa.

### Task 5: Livro da Campanha

**Files:** Modify `campaign_book.py`, `tools/editor_book.js` (nada além de texto, se preciso), `src/lang/editor.js`, `tools/test_livro_campanha.py`

**Interfaces — Produces:** fonte `{"tipo":"saida","file","texto": nome da saída,"onde": nome da masmorra,"abrir":{"aba":"masmorra","file"}}`; alerta `aviso/saida_sem_destino` com `params {fato, saida, onde}`; chaves `ui.editor.livro.evento.saida` e `ui.editor.livro.alerta.saida_sem_destino`.

O rótulo da seta usa o nome da saída quando a cadeia passa por uma. O aviso vale para marcador de saída de masmorra da campanha que nenhum destino, etapa, conversa, slide, fala, porta ou consumidor extra exige.

- [ ] **Step 1: testes que falham:** duas saídas de `p` com marcadores exigidos por `a` e `b` → setas `p→a` e `p→b` rotuladas com os nomes; marcador sem consumidor → um aviso `saida_sem_destino`; com consumidor → nenhum.
- [ ] **Step 2:** rodar → falha. **Step 3:** implementar. **Step 4:** passa; `node tools/test_editor_livro_cliente.js` passa.

### Task 6: Conferência e registro

- [ ] Na cópia, criar uma masmorra de teste com duas saídas e dois destinos (arquivos de teste só na cópia; apagar ao fim).
- [ ] Navegador em `LFH_PORT=8793`: editar os campos, salvar e reabrir; jogar, cumprir o objetivo, parar na saída, confirmar; conferir que só o destino dela aparece; repetir pela outra num jogo novo; ver o mapa no Livro; console sem erro.
- [ ] Parágrafo "Saídas com marcador" no `CLAUDE.md`.
- [ ] Bateria completa na cópia; `python -X utf8 tools/dividas.py` sem pendência. Parar o servidor pelo id.
