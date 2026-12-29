# Saídas com marcador próprio

Data: 2026-12-29. Estado: aguardando aprovação do autor.

## Para quê

O autor quer uma masmorra com duas saídas, em que a saída usada decide para onde a campanha
segue. Hoje há uma saída principal, e a "saída de rota" exige passar por todas e não grava
qual foi usada.

## Caminhos considerados

| Caminho | Troca | Decisão |
|---|---|---|
| Chefes que fogem, um marcador por lado | Funciona hoje; sem saque, e os dois lados podem ser vencidos | Contorno atual |
| Botão com confirmação na saída marcada | Um jogador decide pelo grupo | **Escolhido** |
| Exigir o grupo reunido | Decisão coletiva, mais passos | Fora |
| Encerrar ao pisar | Dá para encerrar sem querer | Fora |

## Comportamento

1. Uma "saída de rota" pode ter **marcador** (até 100 caracteres) e **fala ao sair** (até 300,
   opcional). Masmorra com ao menos uma saída marcada passa a **encerrar por escolha**.
2. Depois do objetivo principal cumprido, um herói vivo, dentro da masmorra e parado numa saída
   marcada vê o botão **🚪 Seguir por <nome da saída>**.
3. O botão abre a confirmação: "O grupo todo segue por aqui. O outro caminho fica para trás."
4. Ao confirmar: a fala é narrada, o marcador **daquela saída** é gravado e a missão segue o
   fluxo do "Encerrar missão" (inclusive emendar a etapa seguinte, se houver).
5. Nessas masmorras o "Encerrar missão" comum não aparece, e o servidor o recusa.
6. Se o objetivo principal for "Chegar à saída", as saídas marcadas também o cumprem.
7. **Vale a primeira escolha:** se o grupo já tem o marcador de alguma saída desta masmorra
   (destino revisitado), sair por outra encerra sem gravar marcador novo.
8. O servidor confere tudo (saída marcada, herói em cima, objetivo cumprido); o cliente só pede.

Saídas sem marcador continuam como hoje. O modo "objetivo + saídas obrigatórias" do destino
não muda, e as duas coisas não se misturam: o editor do mapa-múndi recusa salvar, e a
verificação de integridade avisa.

## Editor

- Aba Masmorra: ao selecionar uma saída de rota, campos "marcador ao sair" e "fala ao sair".
- Ao colocar a primeira saída sem haver rota criada, o editor cria a rota sozinho (hoje é
  preciso criá-la antes).
- Os destinos seguintes usam o campo "Fato/conversa exigida" que já existe.

## Livro da Campanha

- A saída marcada é uma fonte de fato nova (`campaign_book.fontes_de_fatos`); o mapa rotula a
  seta com o nome da saída.
- Aviso novo: marcador de saída que nenhum destino, conversa ou condição exige.

## Fora desta melhoria

- Saídas que escolhem **qual etapa** vem a seguir dentro do mesmo destino.
- Slides de encerramento diferentes por saída (o editor só condiciona slide por item).

## Pronto quando

- Numa masmorra de teste com duas saídas, sair por cada uma libera só o destino dela.
- Sem o objetivo cumprido, ou fora da saída, não há botão e o servidor recusa.
- Salvar e continuar o jogo mantém o marcador gravado.
- Masmorras sem marcador nas saídas se comportam como antes.
- O editor salva e reabre os dois campos sem perdê-los; o Livro mostra as duas setas.
