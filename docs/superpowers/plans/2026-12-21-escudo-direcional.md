# Escudo direcional — plano de implementação

> **Para quem executa:** superpowers:executing-plans (inline). Passos com `- [ ]`.

**Meta:** o escudo (CA e redução de dano por instância) vale 100% de frente, 50% (para cima) de flanco e 0 pelas costas, para heróis e monstros.

**Arquitetura:** uma função central de fator (`_fator_escudo`) sobre o `_setor_ataque` existente; a CA é descontada na hora do ataque como parcela negativa; a redução de dano recebe o atacante só nos caminhos de ataque. Sem atacante, fator 1 (comportamento atual).

**Spec:** `docs/superpowers/specs/2026-12-21-escudo-direcional-design.md`

## Restrições globais

- Fator: frente 1 · flanco 0,5 · costas 0; valor efetivo = `ceil(valor × fator)` (flanco arredonda para cima).
- Alvo incapaz (`_alvo_incapaz`) = costas (já é o que `_setor_ataque` devolve).
- Sem atacante identificável (magia, armadilha, fogo, veneno, queda) = escudo cheio.
- Guarda Máxima: dobra o escudo e o fator vem depois.
- Monstros: CA direcional em todo monstro com escudo; redução direcional só nos 6 tipos que já a têm (`ogro_lanca`, `skeleton`, `esqueleto_humano`, `esqueleto_humano_customizado`, `vampiro_anciao`, `lorde_vampiro`).
- Arquivos `server.py`, `game.js`, `CLAUDE.md` e `src/lang/*.js` usam CRLF: editar por script que normaliza, troca com asserção de contagem 1 e regrava com CRLF.
- Texto novo de interface em PT e EN (`tools/test_idioma.py`, `test_interface.py`).

## Revisão (pontos que o plano cobre)

- Chamada de redução que esquece o atacante → fator 1 (nunca piora); teste lista as chamadas sem atacante.
- Escudo corroído/destruído: a CA do escudo é `valor − penalidade de corrosão do escudo` (piso 0), para não descontar duas vezes.
- Criatura grande 2×2 atacando/atacada: o setor usa o centro do footprint.
- Monstro com escudo carregado mas não empunhado (Esqueleto Besteiro com besta de duas mãos) não tem CA de escudo: não entra.
- Ataque contra servo animado ou alvo sem escudo: sem efeito.

---

### Task 1: núcleo — fator e valores do escudo

**Arquivos:** `server.py` (perto de `_reducao_dano_escudo`, ~linha 38132) · teste `tools/test_escudo_direcional.py`

**Interfaces:**
- Produz `GameRoom._fator_escudo(self, atacante, alvo) -> float` (1.0 / 0.5 / 0.0; 1.0 se faltar atacante, alvo ou `pos`).
- Produz `GameRoom._escudo_efetivo(self, valor: int, fator: float) -> int` = `ceil(valor × fator)`.
- Produz `GameRoom._ca_escudo(self, alvo) -> int`: CA que o escudo soma hoje ao alvo. Herói: `value` do `gear.off_hand` com `effect == "def_"` (×2 com Guarda Máxima do Paladino), menos a penalidade de corrosão do escudo (`corrosao.escudo_com_ca`), piso 0. Monstro: soma de `ac_bonus` dos itens de `equipment_items` com `kind == "shield"`/`item_slot == "shield"` e sem `corrosion_destroyed`.
- `_reducao_dano_escudo(p)` continua devolvendo a redução cheia do herói.

- [ ] **Teste (falha primeiro):** `test_fator_por_setor` — herói com `facing [0,1]` (sul) e um monstro 1×1: atacante ao sul → 1.0; a leste/oeste → 0.5; ao norte → 0.0; alvo `paralisado` atacado de frente → 0.0; sem atacante → 1.0. `test_arredondamento` — `_escudo_efetivo(1,.5)==1`, `(2,.5)==1`, `(3,.5)==2`, `(4,.5)==2`, `(3,0)==0`, `(3,1)==3`. `test_tabela_do_catalogo` — para todo escudo de `SHOP_ARMORS` com `kind == "shield"`: para os 3 fatores, CA e redução efetivas = `ceil(valor × fator)` e nunca zeram em flanco quando o valor é > 0. `test_ca_escudo_heroi` — herói com Escudo Grande: `_ca_escudo == 2`; Paladino com Guarda Máxima: 4; escudo com corrosão nível que penaliza 1: 1; sem escudo: 0. `test_ca_escudo_monstro` — Orc com `escudo_g` equipado: 2; destruído: 0; sem escudo: 0.
- [ ] **Rodar:** `python -X utf8 tools/test_escudo_direcional.py` → falha (função inexistente).
- [ ] **Implementar** os três métodos em `server.py` (usar `_setor_ataque`; o fator é 1.0 quando `atacante` ou `alvo` forem `None` ou sem `pos`).
- [ ] **Rodar** o teste → passa. **Commit.**

### Task 2: CA direcional (heróis e monstros como alvo)

**Arquivos:** `server.py` · `src/lang/interface.js` · teste `tools/test_escudo_direcional.py`

**Interfaces:**
- Consome `_fator_escudo`, `_ca_escudo`, `_escudo_efetivo` (Task 1).
- Produz `GameRoom._ca_perdida_escudo(self, alvo, atacante) -> int` = `_ca_escudo(alvo) − _escudo_efetivo(_ca_escudo(alvo), _fator_escudo(atacante, alvo))` (≥ 0).
- `_player_effective_ac(self, p, atacante=None)` subtrai `_ca_perdida_escudo(p, atacante)`.

- [ ] **Teste (falha primeiro):** `test_ataque_de_monstro_contra_heroi` — herói com Escudo Grande (CA do escudo 2): CA efetiva de frente = base; flanco = base − 1; costas = base − 2 (via `_player_effective_ac(heroi, monstro)`); sem atacante = base. `test_heroi_ataca_monstro_com_escudo` — Orc com `escudo_g`: `_modificadores_ataque_heroi(...)["partes_ca"]` contém `{"id": "escudo_flanco", "valor": -1}` quando o herói está ao flanco, `{"id": "escudo_costas", "valor": -2}` pelas costas e nenhuma parcela de escudo de frente; `eff_target_ac == ca_base + soma(partes_ca)`. `test_conta_do_dado_fecha` — `_conta_ataque(mods, ...)` não cria parcela `outros` com a parcela do escudo.
- [ ] **Rodar** → falha.
- [ ] **Implementar:** `_ca_perdida_escudo`; novo parâmetro em `_player_effective_ac`; em `_modificadores_ataque_heroi` somar `_parte(partes_ca, "escudo_flanco"/"escudo_costas", -perda)` antes da cobertura (ids por setor); passar o atacante nos pontos: ataque de monstro (`effective_ac` ~58472 e caminho legado ~65925 para alvo herói, que usa `target["ac"]`), arremesso de monstro (~62675), hostilidade (~59287), Cauda Varredora (~65244), Comando/Encanto (~25396), licantropia (~42838). Para alvo monstro (`target.get("ac", ...)` do ataque de monstro/arremesso), subtrair `_ca_perdida_escudo(target, m)`.
- [ ] **Chaves de idioma** `ui.conta.escudo_flanco` ("escudo (flanco)" / "shield (flank)") e `ui.conta.escudo_costas` ("escudo (costas)" / "shield (back)") em `src/lang/interface.js`.
- [ ] **Rodar** o teste, `node tools/test_conta_do_dado_cliente.js` e `python -X utf8 tools/test_conta_do_dado.py` → passam. **Commit.**

### Task 3: redução de dano direcional

**Arquivos:** `server.py` · teste `tools/test_escudo_direcional.py`

**Interfaces:**
- `_reduzir_dano_escudo(self, alvo, dano, atacante=None)`: redução efetiva = `_escudo_efetivo(reducao, _fator_escudo(atacante, alvo))`.
- `_apply_damage_types(...)` (monstro com escudo, bloco de `shield_reduction`): atacante resolvido de `attacker_id` (herói ou monstro) ou, na falta, `{"pos": attacker_pos}`; sem nenhum dos dois, fator 1.

- [ ] **Teste (falha primeiro):** `test_reducao_heroi_por_setor` — herói com Escudo Grande (redução 2) recebendo 10: de frente 8, flanco 9, costas 10, sem atacante 8. `test_guarda_maxima` — Paladino Torre (redução 2 → 4 com a técnica): flanco 8 → recebe 10−2... (valor: `ceil(4×.5)=2`). `test_dano_sem_direcao_mantem_escudo` — `_aplicar_dano_alvo(..., is_attack=False)` e magia/armadilha: redução cheia. `test_monstro_com_escudo_por_setor` — Ogro de Lança (escudo redução 2) atingido pelo herói: de frente −2, flanco −1, costas 0 em `_apply_damage_types(..., attacker_id=heroi["id"])`; Orc (sem redução de escudo): inalterado. `test_chamadas_sem_atacante` — varre (ast) as chamadas de `_reduzir_dano_escudo` e confere que as de caminho de ataque (monstro atacando ~58802/58824, legado ~65997/66009, funis `_aplicar_dano_alvo`/`_dano_em_alvo`) passam `atacante`; as demais (transferência do Protetor em ~42849) estão numa lista explícita comentada.
- [ ] **Rodar** → falha.
- [ ] **Implementar:** novo parâmetro; passar `m` nos 4 pontos de ataque de monstro; nos funis, resolver `atacante` de `killer_pid` (`self.players` ou `self.monsters`) **somente** quando `is_attack`; em `_apply_damage_types` aplicar o fator à `shield_reduction`.
- [ ] **Rodar** o teste e `python -X utf8 tools/test_escudos_materiais*.py`/testes de escudo existentes (`ls tools | grep -i escudo`) → passam. **Commit.**

### Task 4: cliente, texto e documentação

**Arquivos:** `src/lang/interface.js` · `game.js`/`src/gameState.js` (só se o texto da CA precisar de nota) · `CLAUDE.md` · teste `tools/test_escudo_direcional_cliente.js`

- [ ] **Teste:** `GS.contaAtaque({...partes_ca:[{id:'escudo_flanco',valor:-1}]})` devolve a parcela com nome PT e EN (as duas chaves existem); toda parcela de escudo que o servidor emite tem chave nos dois idiomas.
- [ ] **Implementar:** conferir que `contaAtaque` já traduz qualquer `id` de `partes_ca` por `ui.conta.<id>` (sem código novo); acrescentar a nota de regra na descrição de escudos (`descricao` dos itens `kind == "shield"`)? **Não:** as descrições são conteúdo do catálogo; a regra fica na seção do `CLAUDE.md` e no tooltip da conta do dado.
- [ ] **Documentar** no `CLAUDE.md` (seção "Escudo direcional") e `tools/test_escudo_direcional.py` no cabeçalho.
- [ ] **Rodar** `test_idioma.py`, `test_interface.py`, `test_erros.py`, `test_idioma_cliente.js`. **Commit.**

### Task 5: suíte e entrega

- [ ] `python -X utf8 tools/rodar_testes.py -j 4 --cauda 30` e todos os `tools/test_*.js`: tudo verde.
- [ ] Abrir a PR, esperar os 15 checks, mesclar e trazer a `master` à pasta principal (procedimento de sempre).
