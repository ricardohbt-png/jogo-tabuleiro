# Armadilhas sorteadas — desenho (2026-12-30)

## Para quê

O autor não precisa colocar armadilha por armadilha em cada mapa. Define quantas quer e o jogo
as distribui pelos lugares livres, como já faz com o tesouro. O que foi colocado à mão continua
como está.

## O que o autor define (painel "Armadilhas sorteadas" no editor de masmorra)

```
ARMADILHAS SORTEADAS
  No chão, pelo mapa:       [ 6 ]        (0 a 30)
  Protegendo tesouros:      [ 2 ]        (0 a 30)
  Sortear:   (•) uma vez por grupo   ( ) sempre que entrar
  Força:     [ de acordo com o nível ▾ ]  (mais fraca / de acordo / mais forte)
  Tipos:     ☑ urso ☑ fosso ☑ rede …
  [ Ver um sorteio ]   [ Sortear e fixar no mapa ]
```

Na masmorra: `armadilhas_sorteadas {chao, protecao, modo: "grupo"|"sempre", forca, tipos}`.
Sem as duas quantidades, o campo não é gravado e nada muda.

## Regras

### Ordem
O sorteio das armadilhas roda **depois** do tesouro, sobre a masmorra já preenchida.

### No chão: pontos estratégicos
O chão é o destino principal. Só em casa de piso livre:
- a pelo menos 4 passos da entrada do mapa e dos pontos de partida dos heróis;
- nunca em porta, escada, saída, objeto, baú, monstro, refém, armadilha existente, ponte, água,
  lava ou parede;
- só em casa alcançável a partir da entrada;
- a pelo menos 3 casas de outra armadilha sorteada; se não couber, a distância diminui antes de
  sobrar armadilha.

Cada casa pertence a uma categoria (a primeira que servir), e o sorteio escolhe a categoria por
peso e depois a casa:

| Categoria | O que é | Peso |
|---|---|---|
| Porta ou boca de sala | casa colada a uma porta, ou a passagem por onde se entra numa sala | 35 |
| Antes do tesouro | até 2 passos de um baú ou objeto com conteúdo, do lado de quem vem da entrada | 30 |
| Gargalo ou caminho | corredor de 1 casa de largura, ou o caminho mais curto até o chefe, a saída ou um tesouro | 25 |
| Solta | qualquer outra casa | 10 |

No máximo uma armadilha por porta. Categoria sem casa passa o peso às outras. A parte solta
existe para o grupo não aprender que só precisa procurar nas portas.

Monstros também disparam armadilhas do chão, como já acontece hoje.

### Protegendo baús e objetos
"Protegendo" diz quantos ganham armadilha própria (0 desliga). Os **baús** com conteúdo são
escolhidos primeiro, depois os objetos com conteúdo. Vale para conteúdo autorado ou sorteado, sem
mudá-lo. Fica de fora o que já tem armadilha, é mecanismo, chave, fonte ou
esconderijo (o objeto armadilhado se destaca e denunciaria o achado). Um container recebe no
máximo uma. **O que faltar vai para o chão**, preferindo "antes do tesouro".

### Baús precisam de motor novo
Hoje só **objetos** (decorações) aceitam armadilha; **baús não**. E o baú deixa pegar o
conteúdo a até 2 casas, então uma armadilha no chão ao lado seria contornada.

Decisão: o baú passa a aceitar armadilha própria (`chest.trap`), com o mesmo comportamento da
armadilha de objeto:
- dispara na primeira tentativa de pegar algo (ou "pegar tudo"), e essa tentativa não entrega
  o item;
- é percebida pela Percepção e revelada por Detectar Armadilhas;
- o Ladino a desarma ao lado;
- **enquanto escondida, o jogo não a envia ao cliente.**

No editor, o painel do baú passa a mostrar a armadilha fixada e permite removê-la.

### Tipos
Ficam de fora, e continuam só à mão: teletransporte, maldição, chão ilusório, as de sala
(câmara de gás, teto esmagador) e as que exigem escolher um veneno (dardos, fosso
envenenado).

| Onde | Tipos |
|---|---|
| Chão | buraco, urso, fosso com estacas, fosso, rede, incendiária, mina, sono, lâmina escondida, lâmina pêndulo, guilhotina, nuvem de gás, jato de ácido, raio congelante |
| Baú e objeto | incendiária, mina, sono, lâmina escondida, nuvem de gás, jato de ácido, raio congelante, baú engolidor |

O autor marca e desmarca dentro dessa lista; "nenhum marcado" vale todos.

### Força
Usa o ND que cada armadilha já tem e o nível do grupo esperado da masmorra (o mesmo do
tesouro, faixas 1 a 3):

| Faixa | ND máximo |
|---|---|
| 1 (nível 1–2) | 0,5 |
| 2 (nível 3–4) | 0,75 |
| 3 (nível 5+) | 1,0 |

"Mais fraca" desce uma faixa e "mais forte" sobe uma. Abaixo da faixa 1 o teto é 0,35.
A dificuldade do teste e o dano são os do catálogo.

### Modos
- **Uma vez por grupo:** o plano é sorteado na primeira entrada e salvo no jogo (e nos pontos
  de salvamento), como o tesouro. Armadilha desarmada ou consumida não volta; as que
  continuam armadas depois de disparar (buraco, fosso com estacas, lâmina pêndulo) continuam no
  lugar.
- **Sempre:** sorteia de novo a cada entrada. Continuar um jogo salvo dentro da masmorra mantém
  as que já estavam (vêm na foto).

Sem jogo salvo (mesa de teste), cada entrada sorteia.

### XP
A experiência é por **lugar**: cada casa de cada masmorra dá XP de armadilha uma vez por jogo
salvo. Armadilha que volta no mesmo lugar não dá XP de novo; em lugar novo, dá. Vale para as
sorteadas, as fixadas no mapa e as colocadas à mão. Substitui qualquer regra por revisita.

### Fixar no mapa
O botão faz um sorteio no editor e grava o resultado como armadilhas comuns da masmorra (no
chão, no objeto ou no baú), que o autor move ou apaga. Depois de fixar, as quantidades do
painel voltam a zero, para o jogo não somar outro sorteio por cima. O editor pede
confirmação antes (ele não tem desfazer). No sorteio do editor, só o conteúdo colocado à mão
conta como tesouro; o sorteado pelo jogo ainda não existe.

## Referências em outros jogos
- **Brogue:** a quantidade de armadilhas cresce com a profundidade, o gerador confere que o mapa
  continua atravessável e mapeia os gargalos.
  ([Level generation](https://brogue.fandom.com/wiki/Level_Generation))
- **Spelunky:** as salas são montadas à mão e as armadilhas são postas por regras, não por puro
  acaso. ([Spelunky generator lessons](https://tinysubversions.com/spelunkyGen/))
- **RPG de mesa:** armadilha no caminho do tesouro faz sentido para o jogador e precisa dar chance
  de ser percebida. Aqui a Percepção e o Detectar Armadilhas fazem esse papel.

Os pesos da tabela são decisão deste projeto, não vêm desses jogos; dá para ajustá-los depois de
jogar.

## Fora deste desenho
- Ajuste por etapa no Livro da Campanha (parte B, como no tesouro).
- Novos tipos de armadilha e mudanças no dano ou na dificuldade do catálogo.

## Abordagens consideradas
- **A. Painel e módulo próprios, no molde do tesouro (escolhida).** Usa-se um sem o outro, e
  mexer em um não quebra o outro. Custo: um módulo e um painel a mais.
- **B. Juntar ao tesouro.** Um lugar só para configurar, mas mistura duas regras e dois estados
  salvos num código recém-terminado.

## Fica a critério de quem implementar
Nome do módulo (sugestão: `armadilhas_sorteio.py`, puro, como `tesouro.py`), a forma do plano
salvo e a disposição exata do painel.
