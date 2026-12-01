# Herói-bot na mesa do editor — desenho

Data: 2026-12-01. Estado: aguardando aprovação.

## Intenção e porquê

O Modo Mestre hoje só é testado de duas formas: a mesa do editor ("Testar como Mestre"), onde os heróis de teste não jogam sozinhos, e testes automáticos de servidor. Falta ver o Mestre numa partida em que alguém do outro lado está jogando de verdade. O usuário quer um **herói-bot** que tente vencer a masmorra sozinho enquanto ele joga de Mestre (ou só observa), em duas velocidades: normal (acompanhando) e "de uma vez" (só o relatório).

Dois usos, o mesmo bot: (1) o usuário testa o Mestre contra um oponente que age; (2) o relatório mostra se a masmorra é vencível, onde trava e quanto dura, o que ajuda a calibrar dificuldade.

## Objetivos

- Marcar um herói de teste como **automático**; na vez dele o servidor joga por ele.
- Um bot só (um herói), qualquer das seis classes, com comportamento básico bom o bastante para atravessar uma masmorra comum.
- Duas velocidades: **normal** (uma ação por vez, com pausa visível entre ações) e **de uma vez** (roda até o fim da missão ou de um teto de rodadas, sem pausas, e entrega um relatório).
- Relatório: resultado (venceu, morreu, travou, teto de rodadas), rodadas, objetivos cumpridos, PV final, mortes, o último lugar em que progrediu, ações por tipo.
- O Mestre humano continua controlando os monstros (Manual/Semi/Auto) como hoje; no modo "de uma vez" os monstros ficam em Auto, porque não há humano.

## Não objetivos

- Não é IA de jogo para jogadores reais nem substitui o Mestre.
- Não vence puzzles de mecanismo, passagens secretas ou objetivos que exijam julgamento; nesses casos o relatório diz **onde travou**, em vez de fingir.
- Um bot só: grupo de bots fica para depois.
- Não testa lobby, contas, reconexão nem rede (isso é o teste de ponta a ponta, outra tarefa).
- Não grava nada em jogo salvo: vale só na sala descartável da mesa do editor.

## Anti-objetivos (o que seria fracasso mesmo funcionando)

- O bot usar atalhos que o jogador não tem (ver o mapa inteiro, ignorar névoa, ações sem custo, burlar turno): ele passa pelos mesmos handlers que o herói de teste já usa e só "vê" o que um herói veria.
- Mudar o comportamento da mesa quando o bot está desligado: sem bot marcado, tudo fica idêntico ao de hoje.
- Travar a fila: bot sem jogada válida encerra a vez; nunca gira sem fim.

## Restrições

- Estado primeiro: a decisão do bot é lógica de servidor (`server.py`, módulo novo `heroi_bot.py` como mixin, no estilo de `monster_intent.py`/`terrain_reactions.py`); o cliente só ganha o interruptor, o botão "rodar de uma vez" e o painel do relatório.
- O bot age pela ponte existente `handle_teste_acao_heroi` (lista explícita de ações), sem mensagens arbitrárias. Nada de acesso direto ao estado para mover ou atacar.
- Tudo do bot passa por `_isolar`: uma exceção na decisão encerra a vez dele e é anotada no relatório, nunca derruba a fila.
- Texto novo com chaves pt/en; `dividas.py` não aumenta (hoje 52).
- Servidor de verificação só em porta própria; nunca a 8765.

## Abordagens consideradas

1. **Bot de servidor na mesa do editor (escolhida).** Decide e age dentro da própria sala de teste. Prós: sem contas, sala ou lobby; velocidade trivial de controlar; relatório natural; testa qualquer masmorra com um clique. Contras: não exercita rede, lobby nem reconexão.
2. **Cliente externo por WebSocket como jogador real.** Prós: fidelidade total, inclusive lobby e reconexão. Contras: precisa de conta, sala, classe, tela de seleção; muito mais frágil; o relatório "de uma vez" é difícil. Fica para o teste de ponta a ponta, separado.
3. **Bot no navegador (script injetado).** Prós: usa o cliente real. Contras: depende de DOM, câmera e animações; lento e instável. Descartada.

O usuário aprovou a ideia geral (bot automático nas duas velocidades) e escolheu **um bot só**. A escolha entre as abordagens é decisão minha, pelos prós e contras acima.

## Desenho

### Marcação e controle

- Config do herói de teste ganha `automatico: bool` (junto de `handle_mestre_adicionar_heroi_teste`, `config`) e um interruptor por herói na ficha da mesa (🤖). Só um herói por sala pode ser automático nesta versão (limite do "um bot só"); marcar outro desmarca o anterior.
- `GameRoom.bot = {"ativo": bool, "velocidade": "normal"|"tudo", "relatorio": {...}}`, estado efêmero da sala de teste (categoria `efemero`/teste na foto, que a mesa nem grava).

### Cérebro (`heroi_bot.py`)

Uma função `async def _bot_jogar_vez(hero)` chamada por `_teste_combate_preparar_ator` quando o ator é o herói automático (no lugar de esperar o Mestre). Ela repete até gastar movimento e ações, sempre pelo `handle_teste_acao_heroi`:

1. **Perceber:** monstros que o herói enxerga (mesma regra `_heroi_enxerga_monstro`), PV próprio, recursos (ação, bônus, movimento, fome/sede), habilidades prontas.
2. **Prioridades, nesta ordem:**
   - PV baixo (≤ 40%): poção/cura se tiver, senão recuar para longe dos monstros que o alcançam.
   - Há inimigo ao alcance: usar a melhor habilidade pronta da classe (tabela curta por classe: Guerreiro Golpe/Mira, Mago magia de dano, Clérigo cura se aliado ferido e senão ataque, Ladino furtivo, Paladino Golpe Sagrado, Bardo Canção) e atacar.
   - Há inimigo visível longe: aproximar pelo caminho (`_master_path_to`/BFS de alcance já existente) até a casa de ataque.
   - Sem inimigo visível: **explorar** — ir à porta/sala não visitada mais próxima, abrir porta (`open_door`), seguir.
   - Objetivo da masmorra (versão 2 do bot, fora do mínimo): refém, saída, baú-chave, alvo.
3. **Encerrar:** quando não há jogada útil, encerra a vez (`teste_encerrar_vez`).
4. **Anti-trava:** o bot guarda a última posição e o progresso (casas exploradas, PV de inimigos, objetivos). Sem progresso por N rodadas (padrão 8), marca "travou", anota o lugar e para.

### Velocidades

- **Normal:** o bot joga uma ação, o estado é enviado (`push_state`), pausa curta (`BOT_PAUSA_S`, padrão 0,6 s, ajustável), próxima ação. A vez do Mestre segue manual como hoje.
- **De uma vez:** botão "▶ Rodar tudo" na mesa: liga `velocidade="tudo"`, coloca todos os monstros em Auto, e roda a fila sem pausas e sem esperar o cliente até: missão cumprida, bot morto, travou ou teto de rodadas (padrão 60). Cada passo passa pelos mesmos prólogos e virada de rodada da fila existente. Ao fim manda `bot_relatorio` e deixa o estado final visível para inspeção.
- Um botão "⏸ Parar" interrompe qualquer das duas.

### Relatório

Mensagem `bot_relatorio {resultado, rodadas, objetivos, pv_final, mortes, travou_em, acoes}`. O cliente mostra um painel com os números e, em caso de travamento, a casa e a causa provável (porta trancada, sem caminho, sem alvo). Texto pt/en.

### Cliente

- Interruptor 🤖 por herói na ficha da mesa; botões "▶ Rodar tudo" e "⏸ Parar"; painel do relatório. Lógica em `gameState.js` (senders `GS.testeBotLigar`, `GS.testeBotRodar`, `GS.testeBotParar`), desenho em `game.js`.

## Testes (comportamento, não forma)

- Servidor, no estilo de `tools/test_mestre_ia.py`/`test_simulador_turno.py`: o bot ataca o inimigo adjacente; aproxima quando não está ao alcance; recua com PV baixo; abre a porta e explora; encerra a vez sem jogada; marca "travou" sem progresso; sala sem bot fica idêntica (golden); exceção na decisão não derruba a fila; "rodar tudo" termina (vitória, morte, travou ou teto) sem laço infinito; os monstros ficam em Auto no modo "tudo".
- Cobertura por classe: cada uma das seis joga uma vez uma masmorra pequena sem erro.
- Cliente (node): interruptor e botões enviam as mensagens certas; o painel mostra cada resultado.
- Prova por mutação: tirar a guarda anti-trava derruba o teste do laço; permitir ver monstro fora de visão derruba o teste de percepção.
- Verificação no navegador na mesa do editor, nas duas velocidades.

## Riscos a cobrir

1. Bot em masmorra com porta trancada por chave/mecanismo: deve marcar "travou", não repetir ações.
2. Herói automático morre no meio da fila: a fila continua e o relatório fecha.
3. Mestre troca monstro para Manual enquanto roda "tudo": o modo "tudo" volta o monstro para Auto e avisa; se o Mestre assumir no modo normal, o bot espera como espera o herói de teste hoje.
4. Dois heróis de teste, um automático e um não: o não automático continua manual (a mesa já suporta).
5. Habilidade com mira (alvo/área) que o bot escolhe mal: erro de mira vira "ação inválida" anotada, o bot tenta a próxima prioridade; nunca repete a mesma jogada inválida na vez.

## Deixado ao implementador (decisões pequenas)

- Valores padrão: pausa do modo normal, teto de rodadas, limite sem progresso.
- Tabela exata de habilidade preferida por classe (a lista acima é o ponto de partida).
- Formato visual do painel do relatório.
- Como o bot escolhe entre duas salas não visitadas à mesma distância (qualquer critério estável).
