# Backlog de melhorias (avaliação de 2026-11-29)

Origem: comparação do jogo com Final Fantasy Tactics (Ivalice Chronicles), Baldur's Gate 3, D&D e HeroQuest.
Ordem = impacto ÷ esforço. Nada aqui foi implementado ainda.

## 1. Entendimento: conta do dado e resumo de condições — APROVADO PELO AUTOR

**1a. Conta do dado.** *(Feita em 2026-11-30 para o ataque básico do herói, mão principal: prévia e dado mostram
"d20 +7 contra CA 15" e as parcelas. Por decisão do autor, as parcelas ficam numa linha pequena no próprio dado,
não só ao passar o mouse. Faltam mão secundária, arremessos, magias e ataques de monstro.)* A porcentagem de acerto continua em destaque na prévia, com uma linha menor listando os
bônus ("flanco +1, altura +1, Canção +1"). No resultado, "Acertou/Errou" e o dado ficam como hoje; a conta
completa (d20 + bônus = total contra CA) aparece ao passar o mouse ou clicar. O servidor já calcula os bônus em
`_modificadores_ataque_heroi` (usado na prévia e no ataque): falta enviar a lista separada em `previsao_ataque` e
no `attack_feedback`, e desenhá-la no cliente.

**1b. Resumo de condições.** *(Etapa A feita em 2026-11-29: registro único `GS.condicoesDe` e tooltip padronizado com o que faz, duração e como remover. Janela só na 1ª vez feita (avisos de condição, com opção no ⚙️). Silêncio, Agarrado (com fonte), Derrubado, Cola e Imobilizado já têm ícone e tooltip. O painel de status completo também lê o registro (condição nova = uma entrada). Ícones de condição na coluna de iniciativa feitos (até 3 chips, com "+N"). Lista de condições do monstro (Mestre) também lê o registro. Faltam: fonte vinda do servidor para as demais condições e piche. Os banners do `renderMyPanel` são bônus/vitais, não condições, e ficam como estão.)* Fileira de ícones perto do retrato do herói, com tooltip padronizado (nome, efeito,
duração restante, como remover), em vez de depender das janelas de aviso que fecham.

## 2. Atalhos e fluxo
- Tela "Atalhos" no ⚙️ para ver e remapear todos.
- Barra de ações numerada (1–9) para habilidades, itens e magias.
- Paridade no controle: Desfazer e Esperar ainda não têm atalho.
- "Pular animações" do turno dos inimigos no Solo.
- Andar até a porta com um clique; marcar baús e objetos já saqueados.

## 3. Imersão
- Falas reativas entre os heróis (o motor de conversa por fato já suporta).
- Música por contexto (cidade, exploração, combate, chefe).
- Câmera dramática em crítico e morte de chefe.
- Retratos com expressões nas conversas.
- Diário com o objetivo atual destacado.

## 4. Evolução de personagem (ponto mais fraco)
- Ramos de especialização a cada 2–3 níveis, com identidade (ex.: Guerreiro → Defensor / Berserker / Mestre de Armas).
- Árvore de habilidades visível, com pré-requisitos e prévia.
- Troca de técnica livre na cidade e "respec" barato.
- Tela de escolha a cada marco de nível (hoje só há escolha de magia).
- Técnica de outra classe a partir de certo nível (inspirado em jobs do FFT).

## 5. Combate
- Reações base do herói (ataque de oportunidade, contra-ataque), visíveis e não só compradas na Guilda.
- Concentração em magias sustentadas, quebrada por dano.
- Fila de iniciativa com ícones de efeito.
- Alcance e linha de visão no mouse em todas as habilidades.
- Chefes com fases e golpes telegrafados.
- Dificuldade ajustável (Fácil/Normal/Difícil/Tático), usando as faixas de ND do editor.

## 6. Sessões e ritmo (HeroQuest)
- Missões curtas independentes (15–30 min).
- ~~Resumo no fim da missão (XP, itens, maior dano, destaque).~~ *(feito em 2026-11-30: quadro na vitória e na derrota, um título por herói)*
