# Livro da Campanha: assistir a cena com "E se…?"

## Intenção
O autor quer ver como fica a sequência de um desfecho específico, com o visual do jogo,
sem jogar a campanha até lá.

## Objetivos
- Assistir o que o grupo veria num momento da campanha, escolhendo o que aconteceu antes.
- Usar o rascunho do Livro, mesmo sem salvar.
- Mostrar o que fica de fora e por quê.

## Fora de escopo
- Galeria com todos os finais (pode vir depois, sobre esta base).
- Editar slides dentro do reprodutor.
- Simular masmorra, cidade ou conversas.

## Caminhos considerados
1. Botão que toca o bloco inteiro: simples, mas mistura desfechos.
2. **"E se…?" (escolhido pelo autor):** filtra pelas condições e toca no reprodutor do jogo.
3. Galeria de finais: as combinações se multiplicam e o trabalho é bem maior.

## Como funciona
**Onde:** um botão "🎬 Assistir" em cada bloco do Livro (abertura, encerramento, fim da rota).

**O que toca:** o que o jogo mostra naquele momento. Abertura: a da etapa. Transição entre
etapas emendadas: encerramento + abertura seguinte. Última etapa: encerramento + fim da rota.

**Perguntas:** uma caixa para cada coisa citada nas condições daqueles slides (marcador,
item, herói no grupo, rota concluída, renome, nível), com os nomes do autor. Marcadores são
independentes: o Livro não sabe que "ajudou" e "traiu" se excluem, então as duas caixas
podem ser marcadas. Sem condições, o botão toca direto.

**Lista:** "Vai aparecer" e "Fica de fora" com a condição de cada slide; clicar num slide que
vai aparecer começa dele.

**Reprodutor:** o próprio cliente do jogo (`index.html?preview=1`) numa moldura sobre o editor,
com a mesma imagem, vídeo, cinemática, texto e áudio. No último slide, "Continuar" volta às
perguntas, que ficam como estavam.

**Regra de aparecer ou não:** quem decide é o servidor, com o mesmo `_story_beat` e
`_avaliar_requisito` do jogo, sobre um grupo de mentira montado com as respostas. O editor
não repete a regra.

## Restrições
- Nada é gravado: nem o jogo salvo, nem os arquivos da campanha.
- Textos novos em português e inglês.
- Precisa do editor aberto pelo servidor (como a prévia 3D).

## A critério de quem implementa
Disposição na tela, nomes internos das mensagens e testes.
