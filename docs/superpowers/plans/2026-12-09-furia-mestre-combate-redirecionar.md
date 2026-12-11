# Redirecionar Fúria pelo Mestre de Combate

**Goal:** Permitir que o Mestre de Combate redirecione uma única vez os ataques restantes da Fúria para outro inimigo adjacente ao herói e dentro do alcance da arma.

**Architecture:** O servidor continua dono da contagem e validação dos ataques. Após um abate com ataques extras restantes, libera uma troca; a próxima escolha válida fixa o novo alvo para o restante da sequência. A Fúria só consome extras nos ataques manuais seguintes à ativação.

**Tech Stack:** Python server (`server.py`), traduções existentes (`src/lang/narracao.js`) e documentação de regras (`CLAUDE.md`).

## Regras definidas

- Só `guerreiro_mestre_combate` libera a troca de alvo.
- A troca acontece após matar o alvo atual, somente se ainda houver ataques extras.
- O novo alvo deve estar cardinalmente adjacente ao herói e passar pelas validações normais de alcance/linha de visão da arma.
- O jogador escolhe um novo alvo uma vez; todos os ataques restantes focam nele.
- Se não houver alvo válido, os ataques restantes se perdem. Um novo abate após a troca não permite outra troca.
- Ataques extras são consumidos pelos ataques manuais seguintes; o ataque que ativa a Fúria não consome o primeiro extra.

## Plano de implementação

1. Ajustar o controle autoritativo da sequência em `server.py`: diferenciar a ativação do uso de um ataque extra, controlar a oportunidade única de redirecionar e validar adjacência e alcance antes de fixar o novo alvo.
2. Acrescentar narração da oportunidade de redirecionar em `src/lang/narracao.js`.
3. Atualizar a regra da Fúria/Mestre de Combate em `CLAUDE.md`.
4. Adicionar e rodar `tools/test_furia_mestre_combate.py` para contador, erros, redirecionamento, adjacência/linha de visão, recarga e bloqueio de segunda troca; rodar também `tools/test_guerreiro_espec.py` e checagens estáticas.
