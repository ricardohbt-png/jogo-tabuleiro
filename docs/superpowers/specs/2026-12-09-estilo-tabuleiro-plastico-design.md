# Estilo visual "tabuleiro de plástico" — design

## Intenção
O autor quer que o 3D lembre um tabuleiro físico: **chão de papelão impresso** e **paredes e decorações de plástico**. O estilo atual deve continuar existindo; a nova aparência é uma opção para comparar e decidir.

## Objetivos / não-objetivos
- Objetivo: opção ligável pelo jogador, sem mudar regras, servidor nem arte (PNG/GLB).
- Objetivo: não pesar mais que o estilo original (a GPU do autor é o gargalo conhecido).
- Feitos: chanfro nas paredes, reflexos, sombras de contato e borda de papelão nas peças de piso (abordagens B e C).
- Anti-objetivo: perder a legibilidade de água, lava, gelo e demais terrenos especiais.

## Abordagens consideradas
- A. Só materiais e luz (escolhida): barato, sem geometria nova.
- B. A + chanfros nas paredes e borda de papelão nas salas: mais fiel, exige geometria por parede.
- C. B + reflexos e sombras de contato: mais fiel e mais pesado na GPU.
O autor escolheu fazer uma cópia em estilo A e avaliar antes de ir além.

## Decisões
- Escolha por navegador (`localStorage["lfh_estilo_visual"]`, padrão `original`), com `?estilo=plastico|original` na URL tendo prioridade e salvando a escolha; seletor no ⚙️ → Configurações de jogo (recarrega a página).
- Chão: pisos `pedra*` viram papelão kraft (textura de canvas com fibras, manchas e filete de impressão). Grama, terra e areia ganham véu kraft, escurecimento, fibras e o mesmo filete; os demais terrenos ficam intactos.
- Paredes: `MeshStandardMaterial` liso (roughness 0,42), sem textura de tijolo, cor do material escurecida a 60%.
- Decorações GLB: material trocado por `MeshStandardMaterial` (roughness 0,34, metal quase zero); emissivos e transparentes ficam como estão.
- Paredes e entulho: caixa com arestas chanfradas de 0,05 (`_caixaChanfrada`), 44 triângulos por parede, mesma instância e mesmo material.
- Reflexos: mapa de ambiente procedural (PMREM) só nas paredes e decorações plastificadas, `envMapIntensity` 0,55. Sombras de contato: uma `InstancedMesh` de halos suaves sob paredes e decorações visíveis (footprint + 0,64).
- Borda de papelão: as texturas de papelão são um atlas (arte em cima, borda de capas e flautas embaixo) e as peças de piso viram caixas chanfradas de 0,03 que leem a borda nas laterais; terrenos especiais não mudam.
- Luz: exposição a 80%; tocha do herói 4,5 e halo de visão 11 (original 5,5 e 14).
- Material físico com `clearcoat` foi testado e descartado: deixou o render ~38% mais lento numa mansão com 173 decorações.

## Verificação feita
Prévia do editor, mesa do Mestre e partida real (neblina, herói): o estilo carrega sem erro. Render por quadro na mansão: original 10,9 e 11,6 ms; plástico 11,3 e 11,4 ms (dentro da variação). Cena pequena: igual (~0,8 ms).

## Para o implementador
Não há mais nada pendente além da opinião do autor sobre o visual. Próximos passos possíveis: abordagem B e ajuste fino do tom do papelão em salas claras.
