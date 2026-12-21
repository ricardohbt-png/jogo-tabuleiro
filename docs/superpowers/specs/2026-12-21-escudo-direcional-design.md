# Escudo direcional (frente 100% · flanco 50% · costas 0%) — design

Data: 2026-12-21 · Estado: aguardando aprovação

## Intenção

O posicionamento (frente/flanco/costas) já dá bônus de acerto a quem ataca pelas
costas. O escudo passa a obedecer à mesma geometria: protege por completo de frente,
pela metade pelo flanco e deixa de proteger pelas costas. Vale para heróis e monstros
que usam escudo. Objetivo: o escudo premiar quem se posiciona e punir quem expõe o
flanco, sem criar casos esquecidos nem divergência entre cliente e servidor.

## Regra

- **Fator por setor** (`_setor_ataque(atacante, alvo)`, o mesmo do bônus posicional):
  frente = 1, flanco = 0,5 **arredondado para cima**, costas = 0.
- **O que o fator multiplica:** a **CA do escudo** e a **redução de dano por instância
  do escudo**. Poderes ativos (Manto de Raios, Vínculo Espinhoso), resistências extras
  e bônus de material continuam inteiros.
- **Dano sem direção** (magia, armadilha, fogo, veneno, queda): o escudo vale 100%,
  como hoje. A direção só entra em ataques com atacante identificável.
- **Alvo incapaz** (dormindo, paralisado, preso etc.) conta como costas
  (`_alvo_incapaz`): escudo 0.
- **Ataque à distância** também usa o setor, como o bônus posicional.
- **Guarda Máxima** (Paladino): dobra o escudo; o fator se aplica **depois**
  (flanco = metade do dobro, arredondada para cima).
- **Monstros:** a CA do escudo é direcional para todo monstro com escudo equipado; a
  redução de dano segue direcional **só para os 6 tipos que já a têm**
  (Ogro de Lança, Esqueleto Humano/Armadurado/Besteiro, Vampiro Ancião, Lorde Vampiro).
  Não se cria redução nova em quem não a tem.

Exemplos (CA / redução): Escudo Pequeno 1/1 → flanco 1/1, costas 0/0 · Grande 2/2 →
flanco 1/1 · Torre 3/2 → flanco 2/1 · Guarda Máxima com Torre 6/4 → flanco 3/2.

## Abordagens consideradas

- **A) Fator calculado no ataque e atacante passado adiante — escolhida.** Função
  central `_fator_escudo(atacante, alvo)`; a CA do escudo continua gravada e o ataque
  soma uma parcela negativa à conta da CA; a redução recebe o atacante nos caminhos
  de ataque. Prós: visível, testável, sem estado escondido.
- **B) Guardar "quem está atacando" num estado da sala.** Menos assinaturas, mas estado
  implícito num servidor assíncrono (reações e ataques aninhados herdam o atacante
  errado). Descartada.

## Desenho

1. `_fator_escudo(atacante, alvo)` → 1 / 0,5 / 0. Sem atacante ou sem posição → 1.
2. **CA do escudo** (parcela do escudo na CA gravada):
   - Herói: `_ca_do_escudo(p)` devolve o que o escudo soma (inclui Guarda Máxima), a
     mesma conta de `_recalculate_ac`. Monstro: guardar `_escudo_ca` quando
     `_aplicar_equipamentos_monstro` soma o escudo.
   - Em `_execute_one_monster_attack_impl` (alvo herói/monstro) e em
     `_modificadores_ataque_heroi` (herói contra monstro) entra a parcela
     `-(escudo × (1 − fator))` na conta da CA, com o id `escudo_flanco` / `escudo_costas`
     (chaves de idioma `ui.conta.*`), para a "conta do dado" mostrar de onde veio.
3. **Redução de dano:** `_reduzir_dano_escudo(alvo, dano, atacante=None)` multiplica a
   redução por `_fator_escudo`. Os funis gerais (`_aplicar_dano_alvo`, `_dano_em_alvo`)
   já têm `is_attack` e `killer_pid`: quando `is_attack` e o `killer_pid` resolve para
   um herói ou monstro, passam esse atacante; senão, fator 1. Para os monstros com
   escudo (`_apply_damage_types`), o mesmo fator na `shield_reduction`.
4. **Cliente:** a conta do dado e o tooltip da CA já leem `partes_ca`; só traduzir as
   duas chaves novas. A ficha de status mostra a CA cheia e uma nota "o escudo vale
   100% de frente, 50% de flanco, 0 nas costas" (texto PT/EN).
5. **Documentação:** seção no `CLAUDE.md`; o `_reduzir_dano_escudo` e a conta da CA
   citam a regra.

## Fora de escopo

Escudo dar vantagem/desvantagem; mudar poderes ativos dos escudos; criar redução de
escudo em monstros que não a têm; orientação de criaturas sem `facing`.

## Riscos e como evitar falhas

- **Chamadas da redução que não passam o atacante:** o padrão é fator 1 (comportamento
  atual), então um caminho esquecido nunca piora o jogo; um teste varre as chamadas e
  lista as que não passam o atacante (para o autor confirmar que são sem direção).
- **Cliente × servidor:** o servidor decide; o cliente só exibe as parcelas que recebe,
  sem recalcular a regra.
- **Arredondamento:** uma função só (`ceil(valor × fator)`), com teste tabelado de todos
  os escudos do catálogo nos três setores.
- **Setor de criaturas grandes:** já usa o centro do footprint; os testes incluem 2×2.

## Testes planejados

- Tabela de todos os escudos do catálogo × frente/flanco/costas (CA e redução).
- Ataque de monstro contra herói com escudo nos três setores (CA efetiva e dano).
- Ataque de herói contra monstro com escudo (Goblin Combatente, Orc, Ogro de Lança).
- Alvo incapaz → costas; Guarda Máxima; ataque à distância; dano sem direção = cheio.
- Cliente: a conta do dado mostra as parcelas novas (pt/en).
