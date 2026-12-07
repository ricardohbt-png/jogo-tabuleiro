# Equipamento aleatório do Vampiro Ancião — Plano de implementação

> **Para agentes de implementação:** siga as tarefas na ordem e marque as caixas concluídas.

**Objetivo:** Sortear equipamento compatível para o Vampiro Ancião e manter a ficha de combate, a CA, o Mestre Manual e o saque sincronizados, com CR 7.

**Arquitetura:** Reusar o catálogo dinâmico de equipamento dos monstros, registrando variantes mágicas +1 para itens base e materiais. Materializar arma, Chicote opcional e Mordida como ataques distintos; aplicar a redução de escudo no cálculo existente de dano dos monstros.

**Tecnologias:** Python, `server.py`, `CLAUDE.md`.

**Spec:** `docs/superpowers/specs/2026-12-03-vampiro-anciao-equipamento-design.md`

## Restrições globais

- Manter CR 7, 42 PV, atributos, habilidades, salvaguardas e fraquezas.
- Armas: Espada Bastarda ou Machado Duplo, 50/50.
- Armaduras: Cota de Malha 50%, Bronze 30%, Couro e Placas 20%; CA inicial 15.
- Equipamento secundário em 20%, dividido igualmente entre Chicote, Escudo Pequeno e Escudo Grande.
- Material/magia independentes: arma 50%/15%, secundário 30%/10%, armadura 20%/5%; sem prata e com acumulação material+mágica.
- Magia +1 genérica: +1 acerto/dano nas armas e +1 CA em armaduras/escudos.
- Ataques usam os modificadores de atributo e bônus do item; a Mordida não recebe bônus de equipamento.
- Machado Duplo aciona ataque extra em natural 19–20 sem cadeia; Mordida preserva Drenar Vida.
- Ao morrer, solta equipamento intacto e 80–150 moedas uniformes, inclusivas.

## Foco de revisão

1. Bônus de arma não passam para a Mordida; ela mantém Drenar Vida.
2. Material+magia cria um único ID saqueável e mantém ambos os efeitos.
3. Escudo soma CA e reduz cada instância de dano, sem aplicar redução duas vezes.
4. Ataque extra do Machado Duplo funciona na IA e no Mestre Manual, sem encadear.
5. CR/XP e ficha-base do Vampiro Ancião permanecem inalterados.

---

### Tarefa 1: Registrar variantes e sortear equipamento

**Arquivos:**
- Modificar: `server.py` (catálogo de loot e spawn)

**Interfaces:**
- Usar `_DUNGEON_ITEM_CATALOG`, as variantes de materiais já geradas e cópias por instância.
- O spawn define `equipped_items`, `equipment_enabled`, IDs específicos do loadout e `gold_range`.

- [x] Criar variantes genéricas mágicas +1 para as armas, armaduras, chicote e escudos elegíveis, inclusive variantes compostas.
- [x] Sortear a arma 50/50, a armadura 50/30/20, secundário 20% equiprovável e rolagens independentes conforme a spec; excluir prata.
- [x] Fixar `ac=15`, `gold_range=(80, 150)` e manter `cr=7`.

### Tarefa 2: Materializar ataques, CA e proteção

**Arquivos:**
- Modificar: `server.py` (`_aplicar_equipamentos_monstro`, `_apply_damage_types`)

- [x] Construir ataque principal pelo dado e propriedades da arma, com BBA 5 + FOR 4 e bônus de material/magia.
- [x] Adicionar ataque de Chicote com BBA 5 + FOR 5 conforme o atributo declarado pelo item; manter a Mordida original por último.
- [x] Somar os bônus de CA da armadura e do escudo; aplicar a redução base do escudo e os bônus físicos materiais uma vez por instância.
- [x] Levar a margem crítica e o ataque extra da arma para o executor; estender ao Vampiro Ancião o fluxo IA/Mestre Manual já usado pelo Vampiro Jovem.

### Tarefa 3: Integrar saque e documentar

**Arquivos:**
- Modificar: `server.py` (saque de monstro)
- Modificar: `CLAUDE.md`

- [x] Confirmar por inspeção que cada item equipado intacto sai uma vez e o ouro fica entre 80 e 150, inclusive.
- [x] Registrar chances, fórmula de ataques/CA, escudo, saque e CR 7 em `CLAUDE.md`.
- [x] Revisar alterações do Vampiro Ancião e as rotinas genéricas estritamente necessárias.

## Auto-revisão

A spec é coberta: seleção e variantes na Tarefa 1; ataques, crítico, CA e escudo na Tarefa 2; ouro, equipamento e documentação na Tarefa 3. Os cinco riscos relevantes aparecem no Foco de revisão e estão cobertos por passos de implementação e inspeção.
