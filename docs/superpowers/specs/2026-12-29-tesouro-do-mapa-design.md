# Tesouro do mapa — desenho

## O que é e para quê

O autor diz quanto tesouro uma masmorra tem, e o jogo o distribui pelos baús e objetos do
mapa a cada vez que um grupo entra. O mesmo mapa surpreende em cada campanha, e mudar o
tesouro de um capítulo não exige pedir a uma IA. O Livro da Campanha define o tesouro de
cada etapa e um prêmio por terminá-la.

## Os dois prêmios

| | Tesouro no tabuleiro | Prêmio ao terminar |
|---|---|---|
| Onde fica | dentro de baús e objetos do mapa | no baú que aparece ao cumprir o objetivo |
| Quem ganha | quem procura e acha | o grupo, sempre |
| Onde se define | editor de masmorra e Livro | Livro (soma à recompensa de objetivo que já existe) |

## A receita

A mesma forma serve para os dois:

- **Fixos:** itens escolhidos, que sempre aparecem. No tabuleiro, cada um marcado como
  *visível* ou *escondido*.
- **Sorteados:** quantidade de achados, total de moedas, categorias (mágicos, poções,
  comida, equipamento) e generosidade (Pouco, Normal, Generoso). O nível vem do "grupo
  esperado" da masmorra.

```
Livro · capítulo 2 · etapa "Palafitas"

💰 No tabuleiro   (•) usar o do mapa   ( ) definir aqui
   Sempre:    [+ item]   Chave de bronze · visível
   Sortear:   [6] achados  [300] moedas  ( )Pouco (•)Normal ( )Generoso
              ☑ mágicos ☑ poções ☑ comida ☐ equipamento
   [🎲 Ver um sorteio]    6 achados · 300 moedas · valor ≈ 2.400

🏆 Ao terminar
   Sempre:    [+ item]   Anel de Proteção
   Sortear:   [1] item mágico   [100] moedas
```

"Ver um sorteio" mostra um exemplo e não grava nada.

## Regras da distribuição

1. **Onde cai:** baús do mapa e objetos que já aceitam conteúdo. Nenhum objeto novo é
   criado no tabuleiro.
2. **Faz sentido:** estante de armas recebe armas, barril recebe comida e bebida, estante
   de livros recebe pergaminhos, cama e mesa recebem moedas. Sem lugar que combine, vale
   qualquer um livre.
3. **Profundidade:** os melhores achados vão para os lugares mais distantes da entrada e
   para a sala do chefe.
4. **Ninguém fica sem nada:** pelo menos um terço dos achados sorteados fica visível
   (baú ou objeto sem esconderijo).
5. **Grupo:** não sai item que nenhum herói presente possa usar.
6. **Sem repetição:** um item mágico sorteado não sai de novo na mesma campanha.
7. **Item de missão** nunca é escondido nem sorteado.
8. **Conteúdo autorado fica:** o que já está num baú ou objeto não é trocado nem
   completado; só lugares vazios recebem sorteio.
9. **Falta de lugar:** o que não couber vai para o baú do prêmio ao terminar. O editor
   avisa antes: "este mapa comporta N achados".

## O que já está no mapa não muda

Tudo o que o autor (ou um script) já colocou em baús e objetos fica como está: itens,
moedas, esconderijos e itens-chave, inclusive os esconderijos sorteados antes nos mapas de
Elara, Sombras e Charcos. O sorteio só usa lugares **vazios**, e só acontece na masmorra ou
etapa em que o tesouro foi **ligado**. Para trocar um conteúdo antigo, o autor o apaga no
editor.

## Quando o sorteio acontece

- Na primeira entrada do grupo na masmorra. O resultado é salvo com a partida, e
  recarregar não sorteia de novo (a semente fica no jogo salvo).
- Revisitar um destino já concluído não gera tesouro nem prêmio, para não virar fonte
  infinita de ouro.
- O prêmio ao terminar é sorteado quando o objetivo é cumprido e é pago uma vez.
- Na mesa "Testar como Mestre" o sorteio roda a cada teste.

## Precedência

A etapa do Livro, quando marcada "definir aqui", **substitui** o tesouro do mapa (não soma).
Sem marcação, vale o do mapa. Masmorra sem tesouro definido se comporta como hoje.

## Abordagens consideradas

| Abordagem | Ganha | Perde |
|---|---|---|
| A. Só no arquivo da masmorra | simples; vale em qualquer lugar | não dá para variar por campanha |
| B. Só na etapa da campanha | tudo num lugar | masmorra jogada fora do Livro fica sem |
| **C. Mapa tem o padrão, etapa pode substituir** | as duas coisas | duas telas de edição |

Proposta: **C**, porque atende o pedido de definir tantos itens e moedas na masmorra 1 e
escolher ou sortear outros na masmorra 2 sem mexer no mapa.

## Entregas

1. **Motor e editor de masmorra:** a receita, a distribuição, o painel "Tesouro" e o
   "Ver um sorteio".
2. **Livro da Campanha:** tesouro por etapa, prêmio ao terminar e o total da campanha.

## Fora de escopo

XP e renome sorteados; baú falso ou armadilha sorteada; botão do Mestre para sortear de
novo na mesa; contador "tesouros encontrados" no resumo; bilhetes que apontam esconderijos.

## Para quem for construir

- Campo `tesouro` na masmorra e `tesouro`/`premio` na etapa. Os três pontos que copiam
  campo a campo precisam preservá-los: `_etapa_obj`, `_save_world_adventures_upload` e o
  `buildJSON`/`loadJSON` do editor de masmorras.
- Distribuição em módulo puro (como `campaign_edit.py`), chamada ao carregar a masmorra.
  `tools/esconder_aleatorios.py` já tem os sorteios por nível, os pesos por objeto e o
  espaçamento, e serve de base.
- Baús e decorações já vão na foto da masmorra; o registro de itens sorteados e a semente
  entram no jogo salvo e nos pontos de salvamento.
- O prêmio ao terminar entra pelo mesmo baú de `_conceder_objetivo_reward`.
- Aprovado pelo autor, com a regra "o que já está no mapa não muda". Decisões incluídas:
  substituir a receita em vez de somar, um terço visível, revisita sem
  tesouro, sem objetos novos no mapa.
