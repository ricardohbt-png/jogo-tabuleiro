# Rumores (etapa 3)

## Intenção
Dar vontade de ir atrás de uma missão: o ❗ diz que há algo, o rumor diz **o quê**, em tom de
boato. Continua as [marcas](2026-12-17-marcas-de-pista-design.md) e o
[caderno](2026-12-18-caderno-de-pistas-design.md).

## Abordagens consideradas
- **A — só a cidade atual:** dá clima, mas repete o ❗.
- **B — só outras cidades:** dá motivo para viajar.
- **C — os dois, priorizando o de fora:** *escolhida*.

Texto automático foi descartado: ficaria repetitivo. Cada rumor é escrito por você.

## O que o jogador vê
Ao chegar a uma cidade, depois dos slides de história, um aviso com **um** rumor:

```
🗣️ Rumores
"Um viajante fala em crianças sumindo na Vila dos Charcos."
                                                    [Fechar]
```

No caderno, uma parte **Rumores** lista os ouvidos que ainda não foram seguidos.

## Regras
- Campo opcional `rumor` (até 200 caracteres) por conversa, editável no editor de cidades.
- "Chegar" é: terminar uma viagem, voltar de uma missão e abrir o jogo pela primeira vez.
  Recarregar a página ou religar não conta.
- Pode virar rumor a conversa com texto, disponível agora, ainda não feita, numa cena ligada a
  um ponto de alguma cidade.
- Primeiro os de outras cidades, depois os da atual. Cada rumor sai uma vez; sem candidato, não
  aparece nada.
- O rumor sai do caderno quando a conversa é feita (ela passa para "Já ouvido").
- Todos os jogadores da sala veem o mesmo rumor. O registro fica salvo no jogo.
- O texto é seu, mostrado como escrito (sem tradução).

## Onde mexe
`server.py` (campo, escolha, registro `rumores_ouvidos`), `game.js`/`game.css` (aviso e parte do
caderno), `tools/editor_city.js`, `city_scenes.json` (rumores revisados, ver
[rascunho](2026-12-18-rumores-textos.md)), `src/lang/interface.js` e testes.

## Fora de escopo
Rumores falsos, custo para ouvir rumores, rumores dentro da masmorra.
