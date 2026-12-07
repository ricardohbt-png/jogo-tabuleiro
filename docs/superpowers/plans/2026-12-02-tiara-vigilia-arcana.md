# Tiara da Vigília Arcana

> Plano de implementação autorizado pelo pedido “pode fazer e colocar à venda no mercado”.

**Objetivo:** adicionar a Tiara da Vigília Arcana por 750 moedas, concedendo +1 de visão, +1 de Percepção e Sorrateiro ativo enquanto equipada, com venda nos cinco Mercadores.

**Abordagem:** usar o sistema existente de `granted_ability` para conceder `guild_sorrateiro` pelo item e ampliar o getter visual do cliente para reconhecer habilidade concedida por equipamento. Cadastrar os bônus pelo catálogo comum, manter os nomes/descritivos localizados e registrar o ID no estoque dos cinco Mercadores.

**Arquivos previstos:** `server.py`, `src/gameState.js`, `src/lang/catalogo.js`, `city_shops.json`, `CLAUDE.md`, novo PNG em `assets/itens/`, e catálogo exportado em `tools/editor_catalog.js` (via `tools/export_catalog.py`).

## Passos

- [x] Criar ícone PNG transparente da tiara em estilo cartoon medieval do jogo.
- [x] Cadastrar item head por 750: `effect: vision`, `value: 1`, +1 Percepção, `granted_ability: guild_sorrateiro`, uso por Ladino, Patrulheiro, Mago e Clérigo.
- [x] Fazer `sorrateiroAtivo()` considerar Sorrateiro concedido por item equipado, sem remover a ativação pela Guilda.
- [x] Adicionar nome e descrição PT/EN, estoque nos cinco Mercadores e registrar os metadados no catálogo do editor e em `CLAUDE.md`.
- [x] Conferir os arquivos alterados, os dados da loja e a imagem PNG com transparência.
