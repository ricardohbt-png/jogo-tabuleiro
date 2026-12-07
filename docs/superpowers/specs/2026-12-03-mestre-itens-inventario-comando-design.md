# Modo Mestre: itens, inventário do monstro e Comando sobre herói — design

## Intenção
O mestre joga os monstros com as mesmas regras e mecânicas que o jogador usa nos heróis. Hoje o item do mestre tem fluxo próprio (clique esquerdo, janelinha própria), o inventário do monstro é só leitura e o Comando sobre herói é automático (Harpia).

## Metas
- Itens, poções e venenos do monstro funcionam como os do herói, com os mesmos efeitos e durações.
- Inventário do monstro com slots, status temporários e troca de equipamento, que muda a ficha de verdade (ataque, dano, CA, bônus, redução).
- Monstro pega item do chão e equipa.
- Comando que vence sobre herói dá ao mestre o turno do herói (mover, atacar, magias, habilidades, itens). Sem mestre, a IA joga o herói contra os aliados dele.

## Não-metas
- Mudar a ficha autoral do Bestiário em disco: as trocas valem só na partida.
- Redesenho visual geral (fica para outra rodada de brainstorm).

## Abordagem escolhida (A)
Reaproveitar o motor de equipamento do herói (`_apply_gear_effect`, `_route_acquired_item`, `_executar_equip_from_bag`) para o monstro, em vez de criar um motor paralelo. Prova por testes de equivalência herói × monstro. Rejeitada: motor próprio do monstro (duplica regras e diverge).

## Decisão após recon da fatia 2 (A')

O motor do herói aplica um item por vez em campos de herói; o monstro monta tudo uma vez no nascimento (`_aplicar_equipamentos_monstro`) e a lista de ataques vem da arma. Em vez de adaptar o motor do herói, o monstro ganha `_recalcular_equipamento_monstro(m)`: calcula o total que o equipamento atual concede e aplica só a DIFERENÇA para o total já aplicado (`m["_equip_aplicado"]`), então bônus de poção, corrosão e outros ajustes continuam intactos. Slots seguem `_slot_category_for_item`.

## Fatias (ordem)
1. **Itens do mestre = jogador.** O envenenar usa o painel "Envenenar" e o clique direito. Poções e itens seguem as regras do herói (ação bônus, efeito reversível, duração).
2. **Inventário completo do monstro.** Equipar/desequipar/arrastar, status temporários (poções, venenos nas armas, maldições, recargas) na ficha e na barra; cada troca recalcula a ficha.
3. **Pegar do chão.** Item adjacente, ação livre, vai à bolsa ou ao slot livre.
4. **Comando sobre herói.** Vontade falha: turno do herói vai ao mestre humano; sem mestre, a IA joga o herói naquele turno escolhendo alvo entre aliados. Controle dura uma vez e o turno acaba normalmente.

## A decidir pelo construtor
- Como o servidor guarda o equipamento do monstro (`equipped_items` hoje é só do nascimento).
- Mapear o pipeline de mensagens do mestre para as do jogador sem duplicar handlers.

## Riscos
- Ficha de monstro variando em jogo (loot, foto da masmorra e savegame precisam persistir o equipamento atual).
- Itens com efeito de herói que não fazem sentido em monstro: recusar com mensagem, sem gastar ação.
