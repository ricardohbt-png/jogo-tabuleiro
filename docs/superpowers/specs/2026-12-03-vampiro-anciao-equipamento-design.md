# Equipamento aleatório do Vampiro Ancião

## Objetivo

Gerar equipamento por instância para o Vampiro Ancião, usando os mesmos itens
no combate, na CA, na ficha do Mestre e no saque, sem mudar sua ficha-base ou CR.

## Regras aprovadas

- O CR continua 7.
- A arma principal é Espada Bastarda ou Machado Duplo, com chance de 50% cada.
- A proteção é Cota de Malha (50%), Armadura de Bronze (30%) ou Armadura de
  Couro e Placas (20%). A CA parte de 15 (10 + modificador de Destreza +5) e
  soma o bônus real da armadura e do escudo. Antes de materiais, isso resulta
  em CA 19, 20 ou 18, respectivamente.
- Há 20% de chance de equipamento secundário; se houver, é Chicote, Escudo
  Pequeno ou Escudo Grande, com chances iguais.
- A arma principal rola 50% de material especial e 15% de magia +1. O item
  secundário rola 30% de material especial e 10% de magia +1. A armadura rola
  20% de material especial e 5% de magia +1. Cada rolagem é independente;
  materiais e magia podem coexistir. Nenhum sorteio de material inclui prata.
- Materiais compatíveis com Espada Bastarda e Machado Duplo são equiprováveis
  entre Aço Damasco, Obsidiana de Ferro, Liga de Titânio e Cristal Actus; o
  Chicote usa as variantes compatíveis registradas no catálogo. Armaduras usam
  40/40/20 entre Aço Damasco, Obsidiana de Ferro e Liga de Titânio; escudos
  usam sua lista de materiais compatíveis do catálogo.
- Encantamento genérico +1: armas recebem +1 no acerto e dano; armaduras e
  escudos recebem +1 CA. O bônus de redução de dano próprio do escudo permanece.
- Ataque principal: BBA +5 e Força +4 dão +9 para acertar; o dano é o dado da
  arma +4 de Força + bônus da arma/material/magia. O Machado Duplo mantém seu
  ataque extra em 19–20 natural, sem cadeia de ataques extras. A Espada Bastarda
  mantém sua margem crítica de 19–20; materiais aplicam a regra do item.
- Chicote usa o atributo declarado pelo item (Força no catálogo atual), BBA +5,
  seu dado e alcance; seus bônus de material/magia acumulam normalmente.
  Mordida permanece +8, `1d8+5`, com Drenar Vida e sem bônus da arma.
- Escudo aplica seu bônus normal de CA e redução de dano por instância; variantes
  mágicas dão +1 CA adicional, materiais preservam suas propriedades do catálogo.
- Ao morrer, o Vampiro Ancião deixa o equipamento intacto e 80–150 moedas,
  uniformemente sorteadas entre inteiros, extremos inclusivos.

## Implementação

Usar `_DUNGEON_ITEM_CATALOG` e `_aplicar_equipamentos_monstro`. O spawn escolhe
IDs sem mutar os catálogos; variantes genéricas mágicas e material+mágica são
registradas para saque. A materialização de ataques preserva a Mordida e copia
metadados da arma equipada. A redução do escudo deve entrar no mesmo cálculo de
dano que já atende monstros equipados com escudos.

## Fora de escopo

- Alterar PV, atributos, habilidades, testes de resistência, fraquezas,
  imunidades, regeneração ou CR do Vampiro Ancião.
- Alterar itens disponíveis em lojas ou o equipamento de outras criaturas.
