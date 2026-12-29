# Vórtice das Marés do Elemental de Água — design

Data: 2026-12-23 · Estado: implementado

## Regra

- Exige que o Elemental esteja sobre terreno Água ou Água Profunda existente.
- Alcance de 9 casas, com linha de visão.
- Em Água, área 6×6. Em Água Profunda, área 5×5.
- Marca até duas casas existentes do mesmo material, ocupadas por hostis. A marcação é automática e prioriza o conjunto hostil elegível mais próximo, evitando um modo novo de seleção no tabuleiro.
- Usa as regras existentes de redemoinho e redemoinho profundo, inclusive saves, aprisionamento e afogamento. Dura 1d4+4 rodadas e restaura as camadas temporárias ao expirar.
- Monstro inimigo usa uma vez por combate. Servo controlado tem recarga de 20 rodadas gravada no dono, preservada ao trocar o elemental.
- A IA inimiga tenta o poder antes dos ataques quando há alvos elegíveis.

## Fora de escopo

Criar água, selecionar casas manualmente, colocar redemoinhos fora de água, conceder dano inicial adicional ou mudar a regra-base dos redemoinhos.

## Verificação

`python -X utf8 tools/test_vortice_mareas.py`, `python -X utf8 tools/test_elementais.py`, `python -X utf8 -m py_compile server.py`, `node --check game.js` e `node --check src/gameState.js`.
