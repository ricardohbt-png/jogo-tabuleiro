# HUD móvel único

## Objetivo

No celular, manter os controles da partida fora da área de jogo até o jogador precisar deles e reunir o acesso ao HUD em um único ponto no canto inferior esquerdo.

## Comportamento aprovado

- O HUD começa recolhido, deixando visível apenas o botão de abrir/fechar.
- O botão fica no canto inferior esquerdo do tabuleiro e respeita as áreas seguras do aparelho.
- Ao abrir, o painel cresce para cima, pode rolar internamente e mantém as ações atuais.
- O mesmo botão fecha o painel; ajuda, iniciativa e controles do turno pertencem ao painel, sem uma segunda barra fixa.
- Popups de Magias/Habilidades usam rolagem interna e ficam presos à viewport; rolar/fechar a lista não deve deslocar o painel pai.
- Em paisagem baixa, o painel continua ancorado embaixo e limitado à altura disponível.
- A bússola no centro inferior e os botões do lado direito permanecem acessíveis.
- Desktop, regras de combate e tráfego do servidor não mudam.
