# Barra de ações contextual — plano de implementação

**Objetivo:** tornar visível quais abas da barra têm ações disponíveis sem alterar as regras.

**Arquitetura:** `game.js` calcula estados a partir dos dados já usados pelos menus e os sincroniza a cada atualização da barra. `game.css` fornece sinais de disponibilidade em desktop e celular; rótulos acessíveis reutilizam as traduções atuais.

**Tecnologia:** JavaScript do navegador, CSS, Three.js não envolvido.

**Design:** `docs/superpowers/specs/2026-12-10-barra-acoes-contextual-design.md`

## Restrições

- Não bloquear nem enviar novos comandos; a alteração é só visual.
- Não modificar servidor, protocolo, economia de ações ou modo Mestre.
- Itens continua neutro; Desfazer e Esperar usam os indicadores já autoritativos.
- Não executar testes automatizados; verificar sintaxe e diff.

## Etapas

1. Em `game.js`, atualizar a barra com o herói da vez, sinalizar Magias somente se há magia implementada com slot e ação principal disponíveis, sinalizar Habilidades pelas condições dos botões existentes, e refletir a disponibilidade de Desfazer/Esperar. Manter os menus consultáveis e sinalizar acessibilidade por `aria-label`.
2. Em `game.js` e `game.css`, aplicar classes explícitas aos ícones internos disponíveis e estilizar indicadores compactos de disponibilidade/indisponibilidade, preservando os estilos ativos e de recarga.
3. Em `src/lang/interface.js`, adicionar o rótulo curto PT/EN de estado indisponível usado por `aria-label`.
4. Atualizar `CLAUDE.md` com a fonte dos estados e a garantia de que o destaque não altera a mecânica. Verificar `node --check` nos JS alterados e `git diff --check`.
