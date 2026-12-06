# Equipamento aleatório do Vampiro Jovem

## Objetivo

Dar ao Vampiro Jovem armas, proteção, possíveis melhorias raras e ouro sorteados
na criação, usando os itens reais do jogo. A ficha de combate, o painel do Mestre
e o saque devem representar o mesmo equipamento.

## Regras aprovadas

- Arma principal: Espada Longa, Espada Bastarda ou Machado Duplo, com chances
  iguais de 1/3.
- Proteção: Cota de Malha 50%, Armadura de Bronze 30% ou Armadura de Couro
  Revestido com Malha 20%.
- CA base passa a 14 (10 + modificador de Destreza +4); a peça equipada soma seu
  bônus normal. As CAs base resultantes são 18, 19 e 20, respectivamente.
- Há 10% de chance independente de equipar um Chicote na mão secundária. Com
  ele, o vampiro faz um ataque de chicote além da arma principal e da Mordida.
- Cada arma, chicote e armadura tem rolagem própria: 20% de material especial
  não prateado e 1% de variante mágica. Material e magia podem ocorrer juntos.
  Cristal Actus participa das rolagens das armas cortantes. A prata é excluída.
- A variante mágica é +1 genérica, preservando perfil e regras da peça-base:
  +1 no acerto e dano para armas, +1 CA para armaduras. As rolagens mágicas da
  arma principal, do chicote e da armadura são independentes.
- As propriedades de combate das armas se aplicam ao monstro: Espada Longa e Bastarda ameaçam crítico no 19–20; o Cristal Actus amplia em mais 1 a margem indicada no item. Machado Duplo concede um ataque adicional quando o ataque principal rola 19 ou 20 natural, mesmo se errar. O golpe extra não pode gerar outro ataque extra. O Chicote usa seu perfil, atributo e alcance do catálogo. A Mordida mantém Drenar Vida e não recebe bônus da arma.
- Ao morrer, deixa todo o equipamento intacto que carregava e 30–50 moedas de ouro, escolhidas uniformemente entre inteiros, inclusive os extremos.

## Decisões de implementação propostas

- Cristal Actus, Aço Damasco, Obsidiana de Ferro e Liga de Titânio têm pesos
  iguais entre materiais compatíveis com cada arma; as armaduras mantêm a
  distribuição existente 40/40/20 entre seus três materiais metálicos.
- O valor de ouro é um inteiro sorteado uniformemente entre 30 e 50, ambos
  inclusive, e sempre é concedido.
- O Machado Duplo ganha o ataque extra em resultado natural 19 ou 20, mesmo se
  o ataque principal errar, como a implementação atual da arma para heróis. Na
  IA, ele é executado imediatamente contra o mesmo alvo; no Mestre Manual,
  aparece como uma carga extra para o Mestre acionar. O golpe extra não gera
  ataques em cadeia.

## Implementação

Usar o pipeline nativo de equipamento dos monstros: IDs equipados resolvem para
objetos do catálogo, que alimentam bônus, ataques, CA e loot. O Vampiro Jovem
precisa de uma materialização de ataques própria para manter Mordida e inserir
arma e chicote como ataques separados. A mudança de crítico deve ficar restrita
às armas equipadas deste monstro para não alterar os demais inimigos. Ataque
extra e crítico precisam respeitar a IA e o Mestre Manual sem duplicar cargas.
Variantes compostas de material + magia também precisam ser resolvidas pelo
catálogo para que possam ser saqueadas.

## Alternativas consideradas

- **Itens reais pelo pipeline nativo (escolhida):** combate, ficha e saque usam
  os mesmos IDs e propriedades.
- **Alterar números da ficha e criar saque separado:** descartada porque pode
  deixar o ataque, o equipamento exibido e o loot divergentes.

## Balanceamento

O CR permanece 5, conforme decisão do usuário. A seleção de equipamento aumenta a defesa e pode adicionar ataques, mas não altera o CR, os PV, os valores de ataque/dano ou a recompensa de XP do Vampiro Jovem.

## Fora de escopo

- Alterar as regras da Mordida, cura acelerada, redução vampírica, ressurreição,
  Encantar ou fraquezas.
- Alterar o equipamento de outros vampiros ou de outras criaturas.
- Alterar os itens vendidos nas lojas.






