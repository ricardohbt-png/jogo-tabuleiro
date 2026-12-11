# Barra de ações contextual — design

## Objetivo

Deixar claro, na barra do turno, quais grupos de ações têm opções disponíveis no estado atual do herói, mantendo a leitura rápida em telas pequenas.

## Comportamento

- A barra continua exibindo Magias, Habilidades, Itens, Desfazer, Esperar e Encerrar como hoje.
- Magias e Habilidades recebem um indicador visual de disponibilidade quando ao menos uma opção já estiver habilitada pelos cálculos existentes. Magia conta como pronta somente se estiver implementada, o herói estiver vivo e na vez, houver slot e a ação principal ainda estiver livre. Sem opções prontas, ficam visualmente atenuadas. Os menus continuam abrindo para consulta.
- Desfazer e Esperar preservam o estado habilitado/desabilitado vindo do servidor; recebem o mesmo padrão visual de disponibilidade.
- Encerrar preserva seu comportamento e o realce atual depois que a ação principal é usada.
- Itens permanece neutro: abrir o inventário não consome ação; cada item continua sendo habilitado segundo as regras atuais do inventário.
- Os ícones/entradas internas continuam mostrando recarga, slot ou indisponibilidade com a lógica existente. No celular, o indicador usa borda/sinal visual compacto, sem depender dos rótulos ocultos.
- A mudança é somente visual. Não desabilita novos comandos, não altera custos, regras, servidor, protocolo ou modo Mestre.

## Fonte dos estados

- Habilidades: `#skills-list` e `_habilidadesEspelhadas()`.
- Magias: `_barraMagiaDisponivel()` espelha os requisitos já impostos por `castarMagia()` e pelo contador de slots.
- Desfazer/Esperar: campos autoritativos já recebidos no estado do herói.
- Encerrar: estado do botão atual e classe `is-pronto` existente.

## Arquivos previstos

- `game.js`: calcular e aplicar os estados visuais a cada sincronização da barra.
- `game.css`: indicadores consistentes, visíveis em desktop e celular, com foco acessível.
- `src/lang/interface.js`: rótulo PT/EN curto para o estado indisponível nos leitores de tela.

## Fora do escopo

- Trocar ações por alvo/objeto selecionado.
- Alterar validação ou consumo de ações, reações e recursos.
- Mudar o conteúdo ou a ordem dos menus.
