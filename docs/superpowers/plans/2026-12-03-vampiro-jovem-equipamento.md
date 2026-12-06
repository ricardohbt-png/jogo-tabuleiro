# Equipamento aleatório do Vampiro Jovem — Plano de implementação

> **Para agentes de implementação:** sub-habilidade sugerida: `superpowers:executing-plans`. Execute as tarefas na ordem e marque as caixas ao concluir.

**Objetivo:** Gerar equipamento aleatório coerente para o Vampiro Jovem, usando os itens sorteados em combate, CA, ficha do Mestre e saque, mantendo CR 5.

**Arquitetura:** Conectar os sorteios ao pipeline existente de equipamento de monstros e registrar variantes compostas que combinem material e encantamento. Preservar a Mordida como ataque próprio, materializar os ataques da arma principal e do chicote separadamente, e restringir crítico/ataque extra ao Vampiro Jovem. O pipeline existente de equipamento e loot continuará sendo a fonte dos itens carregados e descartados.

**Tecnologias:** Python, `server.py`, catálogo dinâmico de itens, executor de ataques da IA, janela Mestre Manual, documentação `CLAUDE.md`.

**Especificação:** `docs/superpowers/specs/2026-12-03-vampiro-jovem-equipamento-design.md`

## Restrições globais

- CR permanece **5**.
- Armas principais equiprováveis: Espada Longa, Espada Bastarda, Machado Duplo.
- Armadura: Cota de Malha 50%, Armadura de Bronze 30%, Couro Revestido com Malha 20%.
- Chicote tem 10% de chance independente.
- Cada equipamento tem suas rolagens próprias: 20% material especial não prateado e 1% encantamento mágico +1; os resultados podem coexistir.
- Materiais de armas são equiprováveis entre opções compatíveis: Aço Damasco, Obsidiana de Ferro, Liga de Titânio, e Cristal Actus para lâminas cortantes/perfurantes. Armaduras seguem o sorteio de material existente 40/40/20.
- CA antes do item = 14 (10 + DES +4); bônus da armadura soma ao valor. Armas encantadas recebem +1 acerto e dano; armadura encantada recebe +1 CA.
- Espadas ameaçam crítico natural 19–20; Cristal Actus aumenta a margem de crítico em 1; Machado Duplo concede um ataque extra em 19 ou 20 naturais, sem cadeia de ataques adicionais.
- Mordida mantém Drenar Vida e não recebe bônus de arma.
- Loot garantido inclui o equipamento carregado e 30–50 moedas (inteiro uniforme, extremos inclusivos).
- Não alterar as demais habilidades, ficha, PV, ataque, dano-base, XP ou CR 5 do Vampiro Jovem.

## Foco de revisão

1. O bônus da arma não vaza para a Mordida; checar ataque, dano e Drenar Vida.
2. Sorteios independentes de material e magia podem gerar variante composta saqueável sem perder nenhum bônus.
3. Chicote gera um ataque próprio somente quando sorteado e continua usando DES, alcance e perfil do catálogo.
4. Crítico e ataque extra não alteram outros monstros nem geram ataque extra em cadeia.
5. Arma/armadura corroídas não duplicam itens no saque; o ouro sempre fica entre 30 e 50 e CR/XP continuam como antes.

---

### Tarefa 1: Gerar equipamento e registrar variantes compostas

**Arquivos:**
- Modificar: `server.py` (catálogo dinâmico e auxiliares de equipamento de spawn)
- Modificar: `CLAUDE.md` (regra final e referências)

**Interfaces:**
- Reusar `_DUNGEON_ITEM_CATALOG`, `_registrar_combinacao_material_magico` e helpers de sorteio existentes.
- O spawn `vampiro_jovem` deve preencher `equipment_enabled`, `equipped_items`, `vampiro_jovem_arma_principal_id`, `vampiro_jovem_armadura_id`, opção de chicote e `gold_range` sem mutar definições globais.

- [x] Registrar as combinações +1 genéricas necessárias para todas as armas/armaduras base e materiais elegíveis; preservar tipo/dado, propriedades materiais, bônus +1, identificação no loot e IDs distintos.
- [x] Sortear arma principal 1/3, armadura com pesos 50/30/20, chicote 10%, e rolagens de material/magia independentes por peça; excluir prata; incluir Cristal Actus nas armas compatíveis.
- [x] Ajustar ficha-base do `vampiro_jovem` para CA 14 e preencher loot garantido de ouro com 30–50; manter `cr:5` inalterado.
- [x] Conferir que cada equipamento sorteado resolve para uma cópia no catálogo, com `equipment_enabled` verdadeiro e nenhum estado compartilhado entre monstros.

### Tarefa 2: Materializar CA e ataques do Vampiro Jovem

**Arquivos:**
- Modificar: `server.py` (`_aplicar_equipamentos_monstro` e preparação de ataque em `make_monster`)

**Interfaces:**
- A função recebe a instância `m` com IDs sorteados e itens resolvidos pelo catálogo.
- Produz CA como 14 + bônus da armadura; `attacks` contém arma principal, opcionalmente chicote e Mordida nesta ordem.

- [x] Criar caminho específico para `vampiro_jovem`: preservar Mordida da ficha, usar ataque/dano/atributo/alcance do item de arma, construir ataque de chicote separado se equipado e aplicar bônus +1 somente aos ataques correspondentes.
- [x] Aplicar material/encantamento de armadura via seu bônus de CA e deixar CR, PV e valores-base dos ataques sem mudança; evitar somar equipamento duas vezes.
- [x] Preservar identificadores da arma nos ataques para que as regras de crítico, material e loot consultem o item correto.
- [x] Verificar em ficha produzida que bônus de acerto/dano da arma não se acumula no campo global e não altera Mordida.

### Tarefa 3: Resolver crítico e Machado Duplo sem regressões

**Arquivos:**
- Modificar: `server.py` (rolagem crítica e executor da IA)

**Interfaces:**
- Consultar `equipment_weapon_id`/metadado do ataque para reconhecer a arma e o monstro.
- Crítico de Espada Longa/Bastarda em natural 19–20; ataque extra do Machado Duplo em natural 19–20.

- [x] Atualizar a decisão de crítico para usar limite natural 19 nos ataques do Vampiro Jovem com essas espadas; demais monstros conservam natural 20 ou suas regras nativas.
- [x] Executar na IA o ataque extra do Machado Duplo contra o mesmo alvo após rolagem natural 19/20, mesmo que o primeiro ataque erre, garantindo que o golpe extra não recursione.
- [x] No Mestre Manual, acrescentar uma carga de Machado Duplo somente após rolagem natural elegível do ataque principal; marcar a carga extra como sem geração recursiva e manter a sequência das outras ações.
- [x] Confirmar que a lógica não interfere em crítico da Mordida ou Chicote e respeita materiais/+1.

### Tarefa 4: Integrar drops e revisar a implementação

**Arquivos:**
- Modificar: `server.py` (saque de monstro)
- Modificar: `CLAUDE.md`

- [x] Fazer o saque do Vampiro Jovem entregar uma cópia de cada arma/armadura equipada, inclusive chicote e IDs compostos; não duplicar a arma principal nem a mão secundária.
- [x] Sortear 30–50 moedas por monstro em toda morte normal, seguindo o fluxo existente de gold e sem afetar outros vampiros.
- [x] Revisar o diff restrito ao Vampiro Jovem e documentação, verificando os cinco riscos listados em Foco de revisão, especialmente CR/XP inalterados e a Mordida sem bônus.
- [x] Atualizar `CLAUDE.md` com as chances, regras de combate, composição de loot e CR 5.

## Auto-revisão do plano

Cobertura: sorteios e variantes (Tarefa 1), CA/ataques/ficha (Tarefa 2), crítico e Machado Duplo na IA e Mestre Manual (Tarefa 3), e loot, ouro, documentação e proteção contra regressões (Tarefa 4). As cinco falhas prováveis aparecem no Foco de revisão e têm etapas de verificação em suas tarefas. Todos os componentes compartilham `server.py` por padrão do projeto; as tarefas delimitam responsabilidades sem refatorar o pipeline global.

