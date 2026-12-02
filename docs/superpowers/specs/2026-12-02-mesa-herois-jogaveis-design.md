# Mesa do editor: heróis jogáveis como jogador e vários heróis em IA

Data: 2026-12-02. Sucede `2026-12-01-heroi-bot-mesa-design.md` (herói automático, um por sala).

## Intenção

Na mesa "Testar como Mestre" do editor o autor controla tudo, monstros e heróis, para testar uma masmorra sozinho. Hoje, na vez de um herói de teste, ele vê só um cartão de leitura e age pela ficha do painel da direita, que cobre poucas ações. Ele quer jogar o herói **como um jogador joga** (o mesmo cartão no canto inferior esquerdo com retrato, PV, fome/sede, slots e recursos; a mesma barra de ações; o mapa clicável para andar e atacar) e poder deixar **qualquer combinação** de heróis em IA, inclusive o grupo todo.

Na partida real com Mestre jogador e jogadores, nada disso existe: quem controla os heróis são as pessoas, e o Mestre segue só com a leitura do herói da vez.

## Objetivos

1. Na mesa, na vez de um herói de teste que **não** está em IA, o Mestre vê e usa a interface completa do jogador para esse herói: cartão, barra (Ações, Itens, Magias, Habilidades, técnicas da Guilda, Encerrar, Desfazer), clique no mapa e atalhos. Tudo que o jogador faz no jogo real funciona igual, porque é a mesma barra falando com o mesmo servidor.
2. O painel do Mestre (abas Ativo/Monstros/Mestre) continua disponível durante a vez do herói.
3. Cada herói de teste tem o próprio interruptor 🤖. Há um botão **"Grupo todo em IA"** que liga todos (e outro estado para desligar todos).
4. "▶ Rodar tudo" funciona com qualquer combinação; o relatório mostra o resultado do grupo e uma linha por herói.

## Não objetivos

- Dar ao Mestre controle de heróis numa partida real.
- Reescrever a barra do jogador ou o cartão: são reaproveitados como estão.
- Esperar (trocar a ordem da vez) na mesa: fica fora nesta versão (ver Restrições).

## Antiobjetivos (falhar mesmo "funcionando")

- O painel do Mestre sumir ou trocar de dono quando o foco vai para um herói.
- Um botão da barra aparecer na mesa e falhar ao clicar.
- Qualquer caminho em que o Mestre de uma partida real ganhe ações de herói.
- O herói em IA receber cliques do Mestre durante a vez dele.

## Abordagens consideradas

- **A. Herói de teste como herói por procuração do Mestre (escolhida).** Reaproveita o Solo com grupo: o herói de teste ganha `controlador = master_pid`; o cliente já trata como "meus heróis" os que têm o controlador igual à conexão, puxa o foco para o da vez e anexa `heroi` às mensagens; o servidor já roteia por `heroi_da_acao`. Toda ação do jogador passa a valer na mesa sem lista paralela. Custo: separar no cliente "quem é a conexão" de "qual herói está em foco" onde o código hoje usa `myPid` para reconhecer o Mestre.
- B. Ampliar a ponte `teste_acao_heroi` com uma barra própria da mesa: lista paralela que sempre fica atrás do jogo (hoje já faltam itens, Guilda, portas). Descartada.
- C. Melhorar só a ficha da direita: não entrega o pedido. Descartada.

## Desenho

### Servidor

1. **Procuração só na sala de teste.** Ao criar um herói de teste (`handle_mestre_adicionar_heroi_teste`), gravar `controlador = master_pid` **somente** com `test_mode`. Herói em IA **não** tem controlador (ver item 5), então não entra nos "meus heróis" do cliente e não recebe cliques. Em sala normal nada muda.
2. **"Vez" da mesa no payload.** Em `test_mode`, o `game_state` passa `current_turn` = id do herói quando o ator da fila `test_combat` é um herói; senão `None`. Isso alimenta o foco e o "é minha vez" do cliente. Partida real: `current_pid()` intacto.
3. **Encerrar a vez do herói: tudo que o jogo real faz (decisão do autor).** `end_turn` do herói de teste ativo, em `test_mode`, passa pelo mesmo fim de vez do jogo real: direção (`facing`), Dor Constante, eventos de lição, fechamento do Último Esforço (`_fechar_mini_turno_ultimo_esforco`) e **a janela pós-turno dos servos e do refém** (`animados_phase_pid`). Só a passagem da vez muda: em vez de `_advance_initiative`, a fila da mesa anda (`_teste_combate_fechar_vez_atual` + `_teste_combate_avancar`). Com servos, a vez do herói só termina quando a janela deles fecha; então a fila da mesa anda. Servos e refém agem pelos mesmos controles do jogo (encerrar cada servo, comandar todos). Na partida real nada muda. Os testes cobrem: Animar Mortos e Conjurar Elemental na mesa, o servo ganhando vez e a fila seguindo depois; Último Esforço liberando; Dor Constante cobrada.
4. **Esperar fora da mesa:** `pode_esperar` sai falso para herói de teste, e `esperar_vez` dele é recusado com erro claro. Desfazer movimento segue valendo (é por herói).
5. **Vários heróis em IA.** `bot.hero_id` vira `bot.herois` (lista de ids). `teste_bot_ligar {hero_id, ligado}` continua; nova `teste_bot_grupo {ligado}` liga/desliga todos os heróis de teste vivos. Ligar a IA de um herói remove o `controlador` dele; desligar devolve `controlador = master_pid`. Tudo recusado durante o "rodar tudo" (como hoje).
5b. **Trocar a IA no meio da vez (decisão do construtor, revisável).** Ligar a IA do herói que está na vez dele: o bot assume na hora, joga o resto da vez e a fecha (a fila não fica parada sem dono). Desligar a IA do herói cuja vez o bot está jogando é recusado; vale a partir da próxima vez dele. Fora da própria vez, ligar e desligar valem na hora.
5c. **Mesa toda automática fora do "Rodar tudo" (decisão do construtor, revisável).** Quando o ator seguinte é um herói em IA ou um monstro em Auto, a fila anda sozinha no ritmo da velocidade normal (pausa e estado enviado entre ações), numa tarefa com trava contra cliques concorrentes e um botão "⏸ Parar", até chegar a um ator que precisa do Mestre (herói manual ou monstro Manual/Semi), ao fim do combate ou ao Mestre parar. Isso substitui o comportamento atual de andar "em pedaços" e parar num ator que já jogou.
6. **Rodar tudo com vários.** Os heróis manuais passam a IA durante a corrida e voltam ao estado anterior no fim (igual aos monstros Manuais). Fim: `venceu` (monstros eliminados ou objetivo), `morreu` (todos os heróis de teste mortos), `travou` (nenhum herói progride há `BOT_SEM_PROGRESSO_RODADAS`), `teto`, `parado`. O relatório ganha `herois: [{id, nome, pv_final, vivo, acoes:{...}}]`; os totais do grupo continuam.
7. **Mensagens.** `send_to` a um herói de teste já cai na conexão do Mestre; manter. A ponte `teste_acao_heroi` continua para a ficha da direita (compatibilidade) e para o bot.

### Cliente

1. **Mestre pela conexão.** `GS.isMaster()` compara `master_pid` com a **conexão** (`connPid`), não com o herói em foco. Auditar os demais pontos que comparam `master_pid` com `myPid` (há 9) e usar a conexão onde o sentido é "sou o Mestre".
2. **"É minha vez" na mesa.** `_calcIsMyTurn` em `test_mode`: verdadeiro se o foco é o Mestre (monstro na janela, como hoje) **ou** se o foco é o herói de teste da vez (`current_turn`).
3. **Cartão e barra.** Em `renderTurnHeroHud`, a guarda `!state.test_mode` deixa de barrar o herói quando ele é "meu" (procuração). Herói em IA: cartão de leitura, como hoje.
4. **Foco automático.** Já funciona por `_focarVez` com `current_turn`. Na vez de um monstro o foco volta ao Mestre (a barra do Mestre já depende de `master_manual`).
5. **Painel do Mestre.** Continua visível em qualquer foco (depende de `isMaster` pela conexão).
6. **IA por herói e grupo.** Na seção "HERÓI AUTOMÁTICO": um interruptor 🤖 por herói (vários marcados) e o botão "Grupo todo em IA" / "Grupo todo manual". "Rodar tudo" aparece com pelo menos um herói de teste vivo.
7. **Relatório.** Acrescenta uma linha por herói (nome, PV final ou "caiu", ações principais).

## Restrições

- Arquitetura do projeto: `src/gameState.js` puro; `game.js` desenha; um `GS.on` por evento; chaves de idioma pt/en com os mesmos parâmetros; `dividas.py` ≤ 52.
- Nada novo vaza para partida real: toda regra nova fica atrás de `test_mode` (servidor) e do herói ter `test_hero`.
- Esperar fica de fora porque a fila da mesa não é `initiative_order`; reescrever Esperar para a fila de teste é trabalho próprio.

## O que fica com quem constrói

- Ordem dos passos e onde exatamente cortar `end_turn` para a mesa.
- Como mostrar "Grupo todo em IA" (um botão que alterna ou dois).
- Formato visual da linha por herói no relatório.
- Testes: comportamento (servidor real e funções reais do cliente), incluindo uma prova de que numa partida real com Mestre o herói não ganha controlador nem barra.
