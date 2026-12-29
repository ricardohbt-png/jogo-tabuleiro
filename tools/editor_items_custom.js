window.EDITOR_CUSTOM_ITEMS = [
  {
    "id": "ensaio_sobre_a_cegueira",
    "name": "Ensaio sobre a Cegueira",
    "emoji": "☠️",
    "item_type": "poison",
    "item_slot": "bag",
    "effect": "coat_poison",
    "custom": true,
    "operacao": "cegar",
    "save": "fortitude",
    "dificuldade": 14,
    "anula": false,
    "duracao": "1d4+2",
    "allowed_classes": [],
    "price": 60,
    "disponibilidade": {
      "loja": true,
      "baus": true,
      "loot_monstro": true
    },
    "descricao": "Fortitude CD 14. Falha: cego por 1d4+2 rodadas, visão 1 quadrado, -5 percepção, -4 ataques e sem ataques à distância. Sucesso: visão -2 quadrados e -3 percepção por 1d4 rodadas; ao final, novo Fortitude CD 14. Falha: cegueira por 1d2 rodadas.",
    "vision_radius_override": 1,
    "percepcao_penalty": -5,
    "vision_radius_partial_penalty": -2,
    "retest_on_expire": {
      "save": "fortitude",
      "dificuldade": 14,
      "duracao_falha": "1d2"
    },
    "duracao_falha": "1d4",
    "penalidade_falha": [
      [
        "percepcao",
        -3
      ]
    ],
    "penalidade_ataque": -4,
    "bloqueia_distancia": true
  },
  {
    "id": "bota_dos_passos_largos",
    "name": "Bota dos passos largos",
    "emoji": "👢",
    "item_type": "boots",
    "kind": "boots",
    "item_slot": "boots",
    "custom": true,
    "bonuses": [
      {
        "effect": "spd",
        "value": 2
      }
    ],
    "granted_ability": "guild_tecnica_pressa",
    "allowed_classes": [],
    "price": 1,
    "disponibilidade": {
      "loja": true,
      "baus": false,
      "loot_monstro": false
    },
    "corrosion_materials": [
      "metal"
    ],
    "corrosao_resistente": 0,
    "corrosao_niveis_penalidade": 2
  },
  {
    "id": "dente_da_fera",
    "name": "Dente da fera",
    "emoji": "⚔️",
    "item_type": "weapon",
    "custom": true,
    "die": "1d6",
    "stat": "str_",
    "categoria": "cortante",
    "finesse": true,
    "two_handed": false,
    "atk_bonus": 1,
    "damage_bonus": 2,
    "corrosao_resistente": 0,
    "corrosao_niveis_penalidade": 2,
    "material": "madeira",
    "extra_damages": [],
    "granted_ability": "guild_tecnica_sangue_frio",
    "maldicao_id": "licantropia",
    "maldicao_prende": true,
    "allowed_classes": [],
    "price": 0,
    "disponibilidade": {
      "loja": true,
      "baus": false,
      "loot_monstro": false
    },
    "throw_range": 3
  },
  {
    "id": "anel_garra_negra",
    "name": "Anel da Garra Negra",
    "emoji": "💍",
    "item_type": "ring",
    "kind": "ring",
    "item_slot": "ring",
    "custom": true,
    "bonuses": [
      {
        "effect": "atk_bonus",
        "value": 1
      },
      {
        "effect": "vision",
        "value": 1
      }
    ],
    "descricao": "+1 de acerto e +1 de visão. Concede a habilidade Esconder nas Sombras enquanto estiver equipado: ação bônus (🍖-2 💧-1); teste de d20 + Destreza contra a percepção dos monstros que o enxergam. Em sucesso você fica invisível e não pode ser escolhido como alvo, e ainda pode atacar na mesma rodada; manter a invisibilidade custa 🍖-1 💧-1 por turno. Para o Ladino, o primeiro golpe saindo das sombras é um Ataque Furtivo.",
    "granted_ability": "hero_rogue_esconder_sombras",
    "maldicao_id": null,
    "maldicao_prende": false,
    "allowed_classes": [],
    "price": 1000,
    "disponibilidade": {
      "loja": false,
      "baus": true,
      "loot_monstro": false
    }
  },
  {
    "id": "lamina_do_vento",
    "name": "Lamina do Vento",
    "emoji": "🪓",
    "item_type": "weapon",
    "custom": true,
    "die": "1d10",
    "stat": "str_",
    "categoria": "cortante",
    "finesse": false,
    "two_handed": false,
    "atk_bonus": 1,
    "damage_bonus": 1,
    "corrosao_resistente": 2,
    "corrosao_niveis_penalidade": 2,
    "material": "metal",
    "extra_damages": [],
    "granted_ability": "guild_tecnica_ataque_giratorio",
    "maldicao_id": null,
    "maldicao_prende": false,
    "allowed_classes": [
      "paladin",
      "warrior"
    ],
    "price": 880,
    "disponibilidade": {
      "loja": true,
      "baus": true,
      "loot_monstro": true
    },
    "extra_attack_on_crit_min_nat": 19
  },
  {
    "id": "ferrao_do_brejo",
    "name": "Ferrão do Brejo",
    "emoji": "🗡️",
    "item_type": "weapon",
    "custom": true,
    "die": "1d6",
    "stat": "dex",
    "categoria": "perfurante",
    "finesse": true,
    "two_handed": false,
    "atk_bonus": 1,
    "damage_bonus": 0,
    "corrosao_resistente": 0,
    "corrosao_niveis_penalidade": 2,
    "material": "metal",
    "extra_damages": [],
    "granted_ability": null,
    "maldicao_id": null,
    "maldicao_prende": false,
    "allowed_classes": [],
    "price": 400,
    "disponibilidade": {
      "loja": false,
      "baus": true,
      "loot_monstro": false
    }
  },
  {
    "id": "olho_de_arveluz",
    "name": "Olho de Arveluz",
    "emoji": "👁️",
    "item_type": "ring",
    "kind": "ring",
    "item_slot": "ring",
    "custom": true,
    "bonuses": [],
    "granted_ability": null,
    "maldicao_id": null,
    "maldicao_prende": false,
    "allowed_classes": [],
    "price": 0,
    "disponibilidade": {
      "loja": false,
      "baus": true,
      "loot_monstro": false
    },
    "descricao": "Uma relíquia pesada do Templo de Alva e Luz. Está quente ao toque.",
    "icon": "assets/itens/olho_de_arveluz.png"
  }
];
// GERADO pelo servidor ao salvar no Editor de itens.
