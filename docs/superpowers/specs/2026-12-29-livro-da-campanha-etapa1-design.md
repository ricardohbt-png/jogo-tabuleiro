# Livro da Campanha — etapa 1 (ver e conferir)

Data: 2026-12-29. Estado: aguardando aprovação do autor.

## Para quê

O autor não consegue ver a campanha como um todo: a história está espalhada entre destinos,
masmorras e conversas, e a ordem sai de códigos digitados (`fato`, `sem_fato`, `tambem_fato`,
`aventura_id`). A etapa 1 mostra a campanha inteira numa tela, desenha os caminhos sozinha e
aponta o que está quebrado. **Ela não modifica nenhum conteúdo do jogo.**

## Caminhos considerados

| Caminho | Troca | Decisão |
|---|---|---|
| Livro (capítulos em ordem) com mapa gerado | Mostra tudo sem desenhar nada à mão; o layout do mapa é automático | **Escolhido** |
| Mesa de cartões e setas desenhadas pelo autor | Mais lúdico; dá mais trabalho e duplica as condições | Fora |
| Só melhorar as abas atuais | Mais barato; a história continua espalhada | Entra depois, na etapa 2 |

## A tela

Aba nova **📖 Livro** no editor. As abas atuais continuam iguais, inclusive "Campanha".

No alto: seletor de campanha, "Organizar campanha" e as visões **Livro · Mapa · Alertas (n)**.

### Livro
- À esquerda, os capítulos, agrupados pelas **seções** que o autor definiu (ex.: "Ramo A").
- **Capítulo = destino.** Destinos da mesma campanha com o mesmo nome viram um capítulo com
  versões (as três Praças, as duas Casas de Leilões).
- Ordem dentro da seção: a das dependências (o que libera vem antes).
- À direita, o capítulo, de cima para baixo:
  1. **Como se chega aqui:** condições em frase e os eventos que as cumprem (conversa, objetivo,
     relógio, fuga de chefe), cada um com onde acontece.
  2. **Etapas:** abertura (miniaturas), masmorra, encerramento, na ordem; cena de entrada se houver.
  3. **Fim da rota** (miniaturas).
  4. **O que isso libera.**
- Miniaturas: `?w=192`, numeradas; vídeo e cinemática mostram ícone; slide só de texto mostra o
  começo do texto; slide condicional leva um selo. Clicar amplia a imagem e mostra o texto.
- Cada cartão tem **Abrir**: destino → aba Mapa do Mundo com ele selecionado; masmorra → aba
  Masmorra com o arquivo carregado (pergunta antes se houver trabalho não salvo); conversa →
  aba Cidade na cena dela.

### Mapa
- Uma caixa por capítulo (versões lado a lado), em camadas de cima para baixo.
- **Seta A → B** quando B exige algo que A produz: A concluído, ou um fato vindo das masmorras de
  A, ou de uma conversa que só fica disponível depois de A. Conversas em cadeia são recolhidas
  numa seta só.
- Rótulo curto na seta; clicar mostra a cadeia completa de eventos. Condições "bloqueado se"
  (`sem_fato`) aparecem no clique.
- Divisões de caminho saem naturalmente: duas ou mais setas partindo do mesmo capítulo.
- Capítulo marcado como opcional tem borda tracejada; final tem uma bandeira.
- Clicar numa caixa abre o capítulo no Livro. Rolagem e zoom; sem arrastar caixas.

### Alertas
Cada alerta diz o que está errado, onde, e tem **Abrir**.

| Nível | Alerta |
|---|---|
| Erro | Masmorra, imagem, vídeo, áudio ou cena referenciada que não existe |
| Erro | Condição que exige fato que nenhum evento do jogo concede |
| Erro | Item ou destino exigido que não existe |
| Erro | Capítulo inalcançável (as condições só se cumprem em círculo) |
| Aviso | Capítulo sem continuação que não está marcado como final nem opcional |
| Aviso | Os da verificação de integridade de cada masmorra (já existente) |
| Informação | Slide sem imagem, vídeo nem cinemática |

A conta de "inalcançável" considera só o que se acumula (fatos, destinos e itens). Renome, nível,
herói no grupo e "sem o fato" são tratados como satisfazíveis, para não dar alarme falso.

## Organizar campanha (a única coisa gravada)

Arquivo novo `campanhas_mapa.json`:

```json
{"campanhas": [{"id": "elara", "nome": "O Resgate de Elara",
  "secoes": [{"titulo": "Ramo A · as moças", "destinos": ["elara_riacho_casa"]}],
  "finais": ["elara_leonel_casa"], "opcionais": ["elara_montanha"]}]}
```

A janela lista os destinos; o autor marca os da campanha, escolhe a seção de cada um e quais são
finais ou opcionais. Ao criar, sugere os que começam com o mesmo prefixo (`elara_`, `sombras_`).
Sem esse arquivo, a aba oferece criar a primeira campanha. Id que não existe mais é ignorado.

## Como é feito

- `campaign_book.py` (novo, sem estado): recebe destinos, cenas das cidades, masmorras e catálogo
  e devolve capítulos, setas e alertas. É a única parte que interpreta condições.
- Fontes de fato que ele precisa conhecer: efeito de conversa (`fato`, `fatos`); objetivos
  (principal, secundários, alternativo, `se_falhar`, faixas); `relogio.fato_ao_passar`;
  `fuga_chefe.fato`. Consumidores: destino, etapa, conversa, slide, fala e modificador de preço.
  Um teste compara com o servidor, para uma fonte nova não passar despercebida.
- Mensagens: `load_campaign_book {lang}` (leitura) e `save_campaign_groups` (escrita, desligada
  no modo público como os demais editores).
- `tools/editor_book.js` (novo): só desenha; o layout do mapa é calculado nele.
- Textos em PT e EN (`ui.editor.livro.*`).

## Fora desta etapa

Arrastar para reordenar, editar slides ou condições no Livro, biblioteca de imagens, "voltar
versão", criação guiada de campanha, preparação de sessão, pacotes para compartilhar.

## Pronto quando

- Elara abre com seus capítulos, miniaturas reais e sem erro no console.
- O mapa mostra: Alva e Luz dividindo em Riacho e Adhadal; os dois ramos chegando a Graciero; as
  três Praças; as duas Casas de Leilões; as Montanhas como opcional.
- Apagar de propósito um fato ou uma imagem numa cópia faz o alerta correspondente aparecer.
- Sombras e Charcos também abrem.
- Abrir a aba e navegar não altera nenhum arquivo do jogo.

## Decisões minhas, para conferir

1. Seções, finais e opcionais são marcados por você uma vez (não há como adivinhar com segurança).
2. A escolha no templo aparece como duas setas, sem uma caixa própria de decisão.
3. Aba nova em vez de reaproveitar "Campanha".
