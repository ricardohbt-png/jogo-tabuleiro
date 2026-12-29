# Livro da Campanha — etapa 2 (modificar)

Data: 2026-12-29. Estado: aguardando aprovação do autor. Continua a
`2026-12-29-livro-da-campanha-etapa1-design.md`.

## Para quê

O autor não consegue organizar as sequências de imagens e a ordem das masmorras, nem atualizar
uma campanha sem pedir à IA. A etapa 2 permite fazer isso direto no Livro, sem medo de errar.

## Caminhos considerados

| Caminho | Troca | Decisão |
|---|---|---|
| Rascunho no Livro com botão Salvar | Um clique a mais; erro não vai para o jogo | **Escolhido** |
| Gravar a cada arrasto | Mais rápido; enche o histórico e o erro já vale | Fora |
| Livro só abre os editores atuais | Mais barato; não resolve a dificuldade | Fora |

## O que dá para mudar

No capítulo aberto (e na versão selecionada):

- **Slides** das aberturas, encerramentos e do fim da rota: arrastar para reordenar ou mover
  entre blocos e entre capítulos; editar o texto; trocar ou tirar a imagem; adicionar, duplicar
  e apagar; "cobrir" ou "inteira". Botões ▲▼ fazem o mesmo para quem não quiser arrastar.
  Um bloco vazio aparece com "+" para receber o primeiro slide.
- **Condição do slide** (só se o grupo tem / não tem um item): conservada; editável como no
  painel atual.
- **Masmorras** de um destino: arrastar para trocar a ordem. O "emendar" acompanha a etapa.

Vídeo, cinemática e áudio são conservados e movem-se junto; trocá-los continua no painel atual.

### Fora desta etapa
- Arrastar capítulos ou setas: a ordem entre capítulos vem das condições (etapa 3).
- Acrescentar ou remover masmorras de um destino (segue no Mapa do Mundo).
- Falas de masmorra e slides de conversas (hoje há um só).
- Apagar arquivos pela biblioteca.

## Biblioteca de imagens

Painel lateral aberto por "🖼 Biblioteca": as imagens e vídeos de `assets/story` em miniaturas,
com busca por nome, filtro "só sem uso" e envio de arquivo novo. Arrastar para um slide troca a
imagem; arrastar para entre slides cria um slide. "Sem uso" considera todo o jogo, não só a
campanha.

## Rascunho e Salvar

- As mudanças ficam no navegador. Uma barra mostra "N alterações · Salvar · Descartar", e há
  Desfazer (Ctrl+Z).
- O rascunho sobrevive à troca de aba do editor e de vista do Livro. Fechar ou recarregar a
  página com alterações pede confirmação.
- Salvar manda **só os destinos alterados**, e neles **só** as etapas e o fim da rota. O resto
  do arquivo não é reescrito.
- O servidor recusa, sem gravar nada, se o arquivo mudou desde que o Livro o leu, se um bloco
  passar de 20 slides ou um texto de 2000 caracteres (hoje o excesso seria cortado em
  silêncio), ou se um arquivo não estiver em `assets/story`.
- O salvar do **Mapa do Mundo** passa a fazer a mesma conferência, para uma aba aberta antes não
  desfazer o que o Livro gravou.
- Reordenar masmorras mostra um aviso: jogos salvos no meio desse destino contam etapas pela
  posição e podem repetir ou pular uma.
- O modo público do servidor continua sem gravar.

## Versões

- Antes de qualquer gravação de `world_adventures.json` pelo editor (Livro ou Mapa do Mundo), a
  versão anterior é copiada para `versoes_campanha/` (fora do git), com data e origem. Ficam as
  30 mais recentes.
- "🕘 Versões" lista data, origem e quais destinos mudaram. **Restaurar devolve só os destinos
  da campanha aberta** ao que eram; os outros não são tocados. Antes de restaurar, o estado
  atual vira versão, então dá para voltar atrás.
- Destino criado depois daquela versão é mantido; destino apagado é recriado.

## Pronto quando

- Reordenar, mover entre blocos, editar texto e trocar imagem, salvar e recarregar mostra o
  resultado; no jogo, a cena passa na ordem nova.
- Trocar a ordem das masmorras de um destino de várias etapas vale no jogo.
- Descartar não grava nada; salvar sem alterações não muda o arquivo.
- Restaurar uma versão traz a campanha de volta, sem mexer nas outras.
- Salvar um só slide altera apenas aquele destino no arquivo (conferido por comparação).
- Vídeos, áudios, condições e cinemáticas continuam onde estavam.

## Decisões minhas, para conferir

1. Restaurar vale para a campanha aberta, não para o arquivo inteiro.
2. Slides podem ser movidos entre capítulos, não só dentro de um.
3. As versões ficam na sua máquina e não vão para o git.
4. Entrego em duas partes testáveis: (a) editar e salvar com versões; (b) biblioteca.
