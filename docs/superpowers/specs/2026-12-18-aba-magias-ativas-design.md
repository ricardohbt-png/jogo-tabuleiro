# Aba "Magias ativas" na barra de ações

## Intenção
Encerrar antes do prazo uma magia com duração (Prisão de Chamas, Chamado do Inverno temporário,
Senhor das Águas, Ira da Rocha Ardente, Tempestade de Ciclones) sem abrir o painel lateral.

## Abordagens
- **A — só encerrar** (*escolhida*): pequena e segura.
- B — todas as ações das magias ativas (posicionar, mover, congelar): têm mira no tabuleiro e
  passos próprios; fica para depois, se fizer falta.

## O que o jogador vê
Na barra de ações do herói (canto inferior esquerdo), uma aba **🔮 Magias ativas**, entre
Habilidades e Itens, **só** enquanto há magia sua encerrável e na vez do herói. Abre para cima,
com um cartão por magia: nome, rodadas restantes e o botão de encerrar (ação livre).
O painel lateral continua como está.

## Regras
Reusa `_zonasMagicasQuePossoEncerrar` e `GS.encerrarMagiaZona`: nenhuma regra de servidor muda.
A aba some sozinha quando a última magia termina (menu aberto fecha).

## Onde mexe
`game.js` (`_renderBarraAcoes`, `_barraSincronizar`, `_barraPopAtivas`), `game.css`,
`src/lang/interface.js`, `tools/test_aba_magias_ativas_cliente.js`, `CLAUDE.md`.
