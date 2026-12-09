# Painel do Mestre flutuante e translúcido (2026-12-09)

**Por quê:** o painel do Mestre (`#hud-mestre`) é uma coluna fixa de 300 px, com fundo quase preto, e cobre o mapa. O autor quer escolher onde ele atrapalha menos e que o fundo siga o visual translúcido dos cartões de jogador/monstro.

**Aprovado pelo autor:** janela flutuante (opção A), com minimizar/esconder e atalho G.

## Comportamento
- Janela solta: arrasta pela barra de título, redimensiona pelo canto inferior direito (mín. 260×180), sempre dentro da tela.
- Três estados: **aberto**, **minimizado** (só a barra de título) e **oculto** (só uma pílula "🎲 G" clicável). Botões ▁ e ✕ na barra; clicar na pílula ou apertar **G** reabre.
- **G** alterna aberto ↔ oculto (de minimizado vai a aberto). Só para o Mestre, fora de campos de texto, sem Ctrl/Alt/Meta.
- Opacidade do fundo ajustável por controle na barra (25–100%); padrão translúcido com desfoque. O texto ganha sombra escura para continuar legível sobre chão claro (o problema de 2026-12-06).
- Posição, tamanho, estado e opacidade ficam em `localStorage["lfh_mestre_janela"]`.

## Técnica
- `renderMasterPanel` reescrevia `host.innerHTML` a cada estado. A barra e a alça de redimensionar passam a viver num esqueleto criado uma vez; só `#hud-mestre-conteudo` é reescrito.
- Lógica pura de posição/tamanho/estado (clamp, valores salvos, alternância) em `src/mestrePainel.js` (`window.MestrePainel`), testável em node. `game.js` só liga eventos e aplica estilos.
- Fora do escopo: encaixe em bordas (opção C) e reorganização da lista de monstros.
