# Caderno de pistas (etapa 2)

## Intenção
O jogador abre um caderno na cidade e vê **o que fazer agora** e **o que o grupo já ouviu**,
mesmo voltando ao jogo dias depois. Continua as [marcas de pista](2026-12-17-marcas-de-pista-design.md).

## Abordagens consideradas
1. **Automático** — sem escrever nada; reler as falas longas cansa.
2. **Missões escritas** — o mais bonito; exige cadastrar todas as que existem.
3. **Automático com anotação opcional** — *escolhida*: funciona já, e o texto melhora aos poucos.

## O que o jogador vê
Botão **📜 Caderno** na tela da cidade, disponível desde o começo, com duas partes:

- **A seguir**
  - conversas marcadas com ❗ em qualquer cidade: cidade · local · personagem (sem o texto);
  - destinos liberados por uma pista e ainda não concluídos.
- **Já ouvido**: por cidade, da mais recente para a mais antiga: personagem e a anotação (sem
  anotação, a fala original). Quando o destino que ela liberou é concluído, ganha ✓.

O caderno é do grupo e fica salvo no jogo.

## Regras
- Cada conversa ganha o campo opcional `anotacao` (até 300 caracteres), editável no editor de
  cidades. É conteúdo seu, mostrado como escrito (sem tradução).
- Entra em "Já ouvido" a conversa feita que era pista (mesma regra do ❗) ou que tem anotação.
- Conversas repetíveis também passam a ser registradas.
- Jogos em andamento: o histórico é reconstruído das conversas de uso único já feitas e das
  repetíveis cujo fato o grupo já tem. A ordem antiga não é recuperável.
- "Nunca marcar" também tira a conversa de "A seguir"; com anotação, ela ainda entra em
  "Já ouvido".
- O servidor monta o caderno e o envia só quando pedido.

## Onde mexe
- `server.py`: campo `anotacao`, registro `caderno_pistas` no jogo salvo, mensagem
  `abrir_caderno` → `caderno_estado`.
- `game.js` / `game.css` / `src/gameState.js`: botão e janela.
- `tools/editor_city.js`: campo "Anotação do caderno".
- `city_scenes.json`: as anotações revisadas (ver
  [rascunho](2026-12-18-caderno-de-pistas-anotacoes.md)).
- `src/lang/interface.js`: textos da janela (PT e EN).
- Testes: registro, reconstrução de jogo antigo, "A seguir", ✓, nada de texto de conversa ainda
  não feita no envio, e a janela.

## Fora de escopo
Rumores (etapa 3), anotações do jogador, caderno dentro da masmorra.
