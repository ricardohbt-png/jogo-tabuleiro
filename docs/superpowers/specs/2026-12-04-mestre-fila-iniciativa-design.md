# Modo Mestre: controle da fila de iniciativa — design

## Intenção
O Mestre conduz o combate. Hoje a ordem dos monstros é fixa (iniciativa rolada) e só o herói pode "Esperar". Inspirado no combat tracker do Foundry (arrastar/atrasar combatente) e no DM client do NWN, o Mestre ganha quatro controles sobre a fila, para improvisar ritmo sem trapaça visível.

## Metas
- **Adiar:** manda um ator que ainda não agiu para o fim da rodada.
- **Pular:** tira um monstro da rodada atual (volta normalmente na próxima).
- **Agrupar:** junta os monstros vivos do mesmo tipo que ainda não agiram, em sequência, logo depois do primeiro deles (ex.: 4 goblins agem de seguida). Na coluna eles aparecem com o contador "×N".
- **Esconder:** marca um monstro como oculto da coluna dos jogadores (emboscada); o Mestre o vê esmaecido com 🙈.

## Não-metas
- Reordenar livremente por arrastar (fica para depois); mexer na vez dos heróis; mexer em ator que já agiu ou que está agindo.
- Persistir a ordem alterada além da rodada: a rodada seguinte remonta pela iniciativa.

## Abordagens
1. **Operar sobre a própria fila** (`initiative_order` no jogo real, `test_combat.queue` na mesa) com mensagens `mestre_fila_*` (escolhida): reaproveita o mesmo molde do Esperar do herói, sem estado paralelo.
2. Campo de "prioridade" por ator lido ao remontar a fila: mais simples de salvar, mas não afeta a rodada em andamento. Rejeitada.
3. Só visual no cliente: não muda quem age. Rejeitada.

## Regras
- Só o Mestre ativo (`master_pid`); só atores com índice maior que o atual (ainda não agiram); nunca o ator da vez.
- Adiar/pular/agrupar nunca mexem em herói. Mestre não adia herói (o herói tem o próprio Esperar).
- Adiar e pular recusam com erro se não houver outro ator vivo depois (nada a fazer).
- Esconder é só visual (flag `fila_oculta` no monstro, vai no `game_state`); não muda alvo, visão nem IA. Jogadores não recebem ao menos a entrada na coluna; o Mestre sempre vê tudo.
- Funciona nas duas filas: partida com Mestre e mesa "Testar como Mestre".

## Servidor
`_mestre_fila_ator(msg)` valida e localiza a posição; `mestre_fila_adiar|pular|agrupar|esconder {kind?, id}`; erros `erro.fila_*`; narração curta no log do Mestre. Ajusta `initiative_index` quando remove/move entradas antes dele (nenhuma, pois só mexe à frente).

## Cliente
Coluna de iniciativa: para o Mestre, cada entrada futura de monstro ganha menu (⏭ Adiar, ⤼ Pular, 👥 Agrupar, 🙈 Esconder); `GS.mestreFila*` senders; `GS.filaAgrupada(order, monsters)` pura para o contador ×N; chaves `ui.mestre.fila.*`.

## Testes
`tools/test_mestre_fila.py` (adiar/pular/agrupar/esconder nas duas filas, recusas, ator atual intocado), `tools/test_mestre_fila_cliente.js`.

## A decidir pelo construtor
Posição exata do menu na coluna; texto da narração.
