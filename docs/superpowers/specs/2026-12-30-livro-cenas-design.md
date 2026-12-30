# Livro da Campanha: referência das cenas

## Por quê

Hoje o Livro marca uma cena condicional só com um "?". O autor não sabe quando ela
acontece, o que a dispara, em que ordem entra nem qual caminho leva a ela.

## Objetivos

- Ler cada capítulo como um roteiro, de cima para baixo.
- Saber, sem abrir outra aba, em que condição cada cena aparece.
- Voltar da cena até a primeira decisão que a causa.
- Não exigir que o autor escreva nada: as etiquetas saem dos dados que já existem.

**Fora de escopo:** "E se…?" (ligar desfechos e ver a história se remontar), mapa por
final, corrigir condições a partir do Livro, cenas que não são slides de destino
(conversas de cidade com cena própria, biblioteca de cenas).

## Abordagens consideradas

1. **Etiquetas em cada cena.** Simples, mas o caminho continua na cabeça do autor.
2. **Etiquetas, roteiro numerado e "Por que aparece?"**. Explica cada cena sem
   simular nada. **Escolhida** (aprovada em 2026-12-30).
3. **Mapa por final.** Mais visual e mais caro; pode vir depois sobre a mesma base.

## Desenho

### 1. Roteiro numerado

Os slides de um capítulo ficam um por linha, na ordem em que o jogo os mostra, com
numeração contínua entre abertura, masmorras e encerramento.

- Cena sem condição recebe o próximo número: `1`, `3`.
- Cenas que se excluem (uma exige o que a outra proíbe) dividem o número: `2a`, `2b`.
- Cena condicional que não exclui nenhuma outra é um **extra**: recuada, com `+`.
  Um extra não consome número.
- A comparação vale dentro da sequência de cenas condicionais seguidas; uma cena
  sem condição encerra a sequência.

Os blocos (abertura, encerramento, fim de rota), o arrastar, o mover, o adicionar e
a biblioteca continuam como hoje.

### 2. Etiquetas

No lugar do "?", cada linha leva etiquetas:

- sem condição: "sempre";
- marcador exigido: o nome dele ("bardo ajudou");
- marcador proibido: "não: bardo ajudou", ou o nome próprio da forma negativa, se o
  autor tiver dado um ("Elara viva");
- herói no grupo: "só com Pedro"; item: "com o item X"; renome, nível e destino
  concluído, como hoje;
- `negar` com uma condição só vira a condição contrária; com várias, "exceto se: …".

A cor é fixa por marcador (a mesma na forma positiva e na negativa). Nunca só a cor:
o texto diz tudo. O cabeçalho do capítulo mostra as etiquetas do que o abre (é assim
que se vê que um capítulo é só de um ramo).

### 3. "Por que aparece?"

Clicar numa etiqueta de marcador abre uma janela com os passos, do primeiro ao
último: cada marcador necessário, onde ele é concedido (conversa, objetivo, saída,
relógio, fuga do chefe), o que aquele lugar exige e o que ele recusa, com o botão
"Abrir". Várias origens do mesmo marcador aparecem juntas como "por um destes".
Marcador que se repete na cadeia aparece uma vez; ciclo não trava. Marcador sem
origem conhecida diz isso. Etiqueta negativa mostra onde o marcador seria ganho,
com o título "não pode ter acontecido".

Para origem de masmorra, o que se exige é o requisito do destino que usa o mapa.

### 4. Nomes legíveis

O Livro sugere o nome tirando o prefixo da campanha (`elara_bardo_ajudou` →
"bardo ajudou"). Na janela do item 3 o autor pode dar um nome para "aconteceu" e
outro para "não aconteceu". Os nomes ficam em `campanhas_mapa.json`
(`nomes: {"elara_morta": "Elara morta", "!elara_morta": "Elara viva"}`), na
organização da campanha, e não mudam o conteúdo do jogo. Gravam na hora, sem
passar pelo rascunho de slides, e não apagam o que está no rascunho.

## Restrições

- `campaign_book.py` segue sendo o único lugar que interpreta de onde vem um
  marcador. O cliente só monta etiquetas e a cadeia com o que recebe.
- Lógica nova do cliente em `tools/editor_book_logic.js` (pura, testável em node).
- Textos novos em PT e EN. Nenhum `t` local.
- Organizar a campanha não pode apagar os nomes.

## Limites conhecidos

- Duas condições que se excluem só por lógica do jogo (Ramo A × Ramo B), sem uma
  proibir a outra, aparecem como dois extras, não como `a`/`b`.
- A cadeia mostra o que os dados dizem; se uma condição estiver errada, ela aparece
  errada e é corrigida no editor da cena.

## Fica a critério de quem constrói

Cores, espaçamento e o texto exato das frases da janela.
