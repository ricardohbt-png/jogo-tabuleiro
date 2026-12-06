# Cria Vampírica: equipamento aleatório

> **For agentic workers:** Use the `superpowers:executing-plans` workflow. Steps use checkbox syntax.

**Goal:** Dar à Cria Vampírica uma arma e uma proteção sorteadas por instância, preservando a Mordida, os bônus de CA e o saque.

**Architecture:** Usar o pipeline nativo de equipamento dos monstros, com rolagens próprias para a Cria e variantes existentes do catálogo. O pipeline continuará fornecendo os itens reais da instância para ataques, CA e saque; os bônus da arma ficam apenas no ataque da arma para não fortalecer também a Mordida.

**Tech Stack:** Python (`server.py`), testes `unittest` executados com Python.

**Spec:** Regras acordadas nesta conversa.

## Global Constraints

- Armas: espada curta 30%, Machado de Ferro 30%, espada longa 25%, espada curta serrilhada 15%.
- Armaduras: Manto 40%, Armadura de Couro e Placas 35%, Cota de Malha 25%.
- Arma tem 20% de chance de material especial não prateado e 1% de chance mágica; armadura tem 20% de chance de material especial e 0,5% de chance mágica. As rolagens são independentes e seus efeitos se combinam.
- Para Manto, a variante especial é Manto de Linho Engomado.
- No raro caso mágico do Machado de Ferro, usar Machadinha Rúnica Vai-e-Volta.
- Cria conserva a Mordida e pode atacar uma vez com a arma e uma vez com a Mordida.
- CA é 10 + modificador de Destreza (+2) + bônus da proteção equipada.
- Arma e armadura equipadas entram no saque.

## Approaches

- **Equipar itens reais pelo pipeline existente (escolhido):** ataques, CA, resistência a material e loot usam os próprios dados dos itens, com ajustes para manter Mordida e isolar bônus da arma.
- **Alterar apenas números de ataque/CA:** descartado porque deixa aparência, material, inventário e saque divergentes.

## Review Focus

- Ataque mágico não deve transferir bônus da arma para a Mordida.
- Rolagem de material nunca seleciona prata.
- Material e magia simultâneos preservam ambos os bônus e têm item reconhecido no saque.
- Manto de Linho Engomado conta como a variante especial de Manto.
- CA final respeita cada bônus de armadura, inclusive variantes mágicas.

---

### Task 1: Spawn, ataques e CA

**Files:**
- Modify: `server.py`
- Test: `tools/test_cria_vampirica_equipamento.py`

- [x] Escrever regressões para opções ponderadas, rolagens independentes, materiais sem prata, dois ataques e CA.
- [x] Rodar o teste e observar falhas que reproduzem o comportamento ausente.
- [x] Configurar o equipamento no spawn da Cria e aplicar a arma somente ao ataque armado, mantendo Mordida.
- [x] Rodar novamente as regressões e `tools/test_vampiros.py`.

### Task 2: Variantes combinadas e documentação

**Files:**
- Modify: `server.py`, `CLAUDE.md`
- Test: `tools/test_cria_vampirica_equipamento.py`

- [x] Testar as combinações de material+magia e a resolução das variantes pelo catálogo de loot.
- [x] Registrar no catálogo de loot as combinações necessárias e implementar as rolagens independentes.
- [x] Atualizar a regra de criação da Cria em `CLAUDE.md`.
- [x] Rodar os testes focados e checagens de sintaxe/diff.
