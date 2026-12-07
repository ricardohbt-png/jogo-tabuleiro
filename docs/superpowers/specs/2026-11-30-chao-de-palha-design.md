# Chão de Palha — Design

## Intenção
Adicionar ao editor de masmorras uma decoração baixa de palha seca espalhada pelo piso, visualmente distinta do Monte de feno, que possa servir como material inflamável em encontros.

## Comportamento
- Tipo de decoração `chao_palha`, footprint 1×1, atravessável, sem altura, cobertura ou bloqueio de visão.
- Qualquer fonte de fogo que atinja a peça a incendeia; a chama causa 1d4 de dano e dura 2 rodadas.
- Peças ortogonalmente adjacentes acendem em ondas: cada foco recém-aceso propaga para vizinhas intactas na rodada seguinte.
- Ao apagar, remover a palha consumida e reutilizar o efeito temporário de fuligem que o Monte de feno já anuncia e desenha.
- Arte própria de fibras de palha seca deitadas no chão, com versões 2D e 3D registradas no catálogo/editor.

## Abordagens
1. **Peça de chão 2D/3D própria (escolhida):** representa claramente uma camada de palha e permite footprint passável independente do monte de feno.
2. Achatar/reutilizar o GLB do Monte de feno: menor esforço, mas mantém a silhueta e o excesso de geometria de um monte.
3. Implementar como material de terreno: conflita com a escolha de decoração e exige tratar o editor de materiais.

## Limites e detalhes para implementação
Manter isolados os dados de propagação/duração do Monte de feno e da carroça. A contagem de 2 rodadas inclui a rodada da ignição, seguindo a convenção atual do sistema de fogo do feno. Reutilizar chamas e fuligem existentes, sem mudar a arte nem as regras do Monte de feno. Propagação usa vizinhança ortogonal e teto de 24 peças por evento/onda para limitar crescimento em mapas grandes.
