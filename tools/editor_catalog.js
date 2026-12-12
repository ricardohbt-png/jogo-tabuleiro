window.EDITOR_CATALOG = {
  "monsters": [
    {
      "type": "pombo",
      "name": "Pombo",
      "emoji": "🕊️",
      "boss": false,
      "tier": 0,
      "cr": 0,
      "hp": 1,
      "ac": 17,
      "movement": 9,
      "movement_exception": true,
      "vision_base": 0,
      "size": [
        1,
        1
      ],
      "porte": "minusculo",
      "portrait": "pombo_retrato",
      "str_": 2,
      "dex": 17,
      "con_": 10,
      "int_": 2,
      "fort": 2,
      "ref_": 5,
      "will": 2,
      "attacks": [],
      "special_abilities": [],
      "undead": false,
      "subtipo": "animal",
      "voo": true,
      "altura_inicial": 2,
      "altura_max": 10,
      "percepcao": 14
    },
    {
      "type": "rato",
      "name": "Rato",
      "emoji": "🐀",
      "boss": false,
      "tier": 0,
      "cr": 0,
      "hp": 1,
      "ac": 14,
      "natural_armor": 2,
      "movement": 4,
      "movement_exception": true,
      "vision_base": 0,
      "size": [
        1,
        1
      ],
      "porte": "minusculo",
      "portrait": "rato_retrato",
      "str_": 2,
      "dex": 15,
      "con_": 10,
      "int_": 2,
      "fort": 2,
      "ref_": 4,
      "will": 1,
      "attacks": [
        {
          "name": "Mordida",
          "atk_bonus": 4,
          "damage": "1",
          "damage_types": [
            "physical"
          ],
          "num_attacks": 1
        }
      ],
      "special_abilities": [],
      "undead": false,
      "subtipo": "animal",
      "percepcao": 11
    },
    {
      "type": "gato",
      "name": "Gato",
      "emoji": "🐈",
      "boss": false,
      "tier": 0,
      "cr": 0,
      "hp": 2,
      "ac": 14,
      "natural_armor": 2,
      "movement": 8,
      "movement_exception": true,
      "vision_base": 0,
      "size": [
        1,
        1
      ],
      "porte": "pequeno",
      "portrait": "gato_retrato",
      "str_": 3,
      "dex": 15,
      "con_": 10,
      "int_": 2,
      "fort": 2,
      "ref_": 4,
      "will": 1,
      "attacks": [
        {
          "name": "Garras",
          "atk_bonus": 4,
          "damage": "1",
          "damage_types": [
            "physical"
          ],
          "num_attacks": 2
        }
      ],
      "special_abilities": [],
      "undead": false,
      "subtipo": "animal",
      "darkvision_range": 8,
      "percepcao": 13
    },
    {
      "type": "ovelha",
      "name": "Ovelha",
      "emoji": "🐑",
      "boss": false,
      "tier": 0,
      "cr": 0,
      "hp": 6,
      "ac": 10,
      "movement": 6,
      "movement_exception": true,
      "vision_base": 0,
      "size": [
        1,
        1
      ],
      "porte": "medio",
      "portrait": "ovelha_retrato",
      "str_": 11,
      "dex": 10,
      "con_": 15,
      "int_": 2,
      "fort": 4,
      "ref_": 2,
      "will": 1,
      "attacks": [
        {
          "name": "Cabeçada",
          "atk_bonus": 1,
          "damage": "1d4",
          "damage_types": [
            "physical"
          ],
          "num_attacks": 1
        }
      ],
      "special_abilities": [],
      "undead": false,
      "subtipo": "animal",
      "percepcao": 12
    },
    {
      "type": "vaca",
      "name": "Vaca Arisca",
      "emoji": "🐄",
      "boss": false,
      "tier": 0,
      "cr": 0.25,
      "hp": 16,
      "ac": 11,
      "movement": 6,
      "vision_base": 0,
      "size": [
        1,
        1
      ],
      "porte": "medio",
      "image": "vaca",
      "portrait": "vaca_arisca_retrato",
      "str_": 14,
      "dex": 10,
      "con_": 14,
      "int_": 2,
      "fort": 4,
      "ref_": 2,
      "will": 1,
      "attacks": [
        {
          "name": "Cabeçada",
          "atk_bonus": 3,
          "damage": "1d6+1",
          "damage_types": [
            "physical"
          ],
          "num_attacks": 1
        }
      ],
      "special_abilities": [],
      "loot_drops": [
        {
          "kind": "item",
          "item_id": "carne_bovina",
          "chance": 100,
          "quantity_range": [
            1,
            3
          ]
        },
        {
          "kind": "item",
          "item_id": "leite",
          "chance": 100,
          "quantity_range": [
            1,
            4
          ]
        }
      ],
      "gold": 0,
      "ai_type": "vaca_passiva",
      "undead": false,
      "subtipo": "animal",
      "percepcao": 12
    },
    {
      "type": "cavalo_sela",
      "name": "Cavalo de Sela",
      "emoji": "🐎",
      "boss": false,
      "tier": 0,
      "cr": 0.25,
      "hp": 16,
      "ac": 11,
      "movement": 8,
      "movement_exception": true,
      "vision_base": 0,
      "size": [
        1,
        1
      ],
      "porte": "medio",
      "image": "cavalo_sela",
      "portrait": "cavalo_sela_retrato",
      "str_": 16,
      "dex": 12,
      "con_": 14,
      "int_": 2,
      "fort": 4,
      "ref_": 3,
      "will": 1,
      "attacks": [
        {
          "name": "Coice",
          "atk_bonus": 4,
          "damage": "1d6+2",
          "damage_types": [
            "physical"
          ],
          "num_attacks": 1
        }
      ],
      "special_abilities": [
        {
          "id": "disparada_cavalo_sela",
          "name": "Disparada",
          "icon": "💨",
          "action_type": "passiva",
          "cooldown_turns": 4,
          "descricao": "Dobra o deslocamento neste turno. Recarga: 4 rodadas."
        }
      ],
      "gold": 0,
      "ai_type": "cavalo_passivo",
      "undead": false,
      "subtipo": "animal",
      "percepcao": 13
    },
    {
      "type": "skeleton",
      "name": "Esqueleto Armadurado",
      "emoji": "💀",
      "boss": false,
      "tier": 2,
      "cr": 1,
      "hp": 14,
      "ac": 10,
      "natural_armor": 0,
      "movement": 6,
      "vision_base": 0,
      "size": [
        1,
        1
      ],
      "porte": "medio",
      "image": "esqueletoArmadurado",
      "portrait": "esqueleto_armadurado",
      "model3d": "assets/models3d/monstros/esqueleto_armadurado.glb",
      "armor_only_ac": true,
      "atk_bonus": 5,
      "damage": "1d6",
      "base_attack_bonus": 3,
      "str_": 14,
      "dex": 12,
      "con_": 10,
      "int_": 4,
      "fort": 2,
      "ref_": 3,
      "will": -1,
      "attacks": [
        {
          "name": "Espada Curta",
          "atk_bonus": 5,
          "damage": "1d6",
          "damage_types": [
            "physical"
          ],
          "num_attacks": 1,
          "categoria": "cortante"
        }
      ],
      "special_abilities": [
        {
          "id": "sem_dor",
          "name": "Sem Dor",
          "action_type": "passiva"
        },
        {
          "id": "corpo_inerte",
          "name": "Corpo Inerte",
          "action_type": "passiva"
        },
        {
          "id": "vulnerabilidade",
          "name": "Vulnerabilidade",
          "action_type": "passiva",
          "saves": [
            "vontade"
          ],
          "penalty": 2,
          "descricao": "-2 em testes de Vontade"
        }
      ],
      "immunities": [
        "veneno",
        "controle_mental"
      ],
      "weaknesses": [
        {
          "type": "physical",
          "categoria": "perfurante",
          "bonus_flat": -2,
          "descricao": "Resistência a perfurante (-2 dano)"
        },
        {
          "type": "physical",
          "categoria": "cortante",
          "bonus_flat": -1,
          "descricao": "Resistência a cortante (-1 dano)"
        },
        {
          "type": "physical",
          "categoria": "contundente",
          "bonus_flat": 2,
          "descricao": "Vulnerável a impacto (+2 dano)"
        },
        {
          "type": "sagrado",
          "multiplier": 2,
          "descricao": "Dano sagrado dobrado"
        },
        {
          "type": "save_penalty",
          "saves": [
            "vontade"
          ],
          "bonus_flat": -2,
          "vulnerabilidade": true,
          "descricao": "Vulnerabilidade: -2 em testes de Vontade"
        }
      ],
      "loot_table": {
        "1-100": null
      },
      "equipment_enabled": true,
      "equipped_items": [],
      "gold": 0,
      "xp": 30,
      "ai_type": "esqueleto_humano",
      "undead": true,
      "subtipo": "morto_vivo",
      "darkvision_range": 4,
      "percepcao": 12
    },
    {
      "type": "orc",
      "name": "Orc",
      "emoji": "👹",
      "tier": 2,
      "cr": 0.75,
      "hp": 16,
      "ac": 14,
      "movement": 6,
      "vision_base": 0,
      "portrait": "orc_comum",
      "atk_bonus": 5,
      "damage": "1d8",
      "gold": 12,
      "xp": 25,
      "subtipo": "raca_padrao",
      "percepcao": 13
    },
    {
      "type": "dark_mage",
      "name": "Mago das Trevas",
      "emoji": "🧟",
      "boss": false,
      "tier": 2,
      "cr": 1,
      "hp": 7,
      "ac": 11,
      "natural_armor": 0,
      "movement": 6,
      "vision_base": 0,
      "size": [
        1,
        1
      ],
      "porte": "medio",
      "image": "necromante",
      "portrait": "mago_das_trevas",
      "base_attack_bonus": 0,
      "caster_level": 1,
      "spell_slots_per_combat": 3,
      "str_": 10,
      "dex": 12,
      "con_": 12,
      "int_": 14,
      "fort": 2,
      "ref_": 2,
      "will": 3,
      "random_equipment": {
        "rings": [
          {
            "id": "ring_vita",
            "chance": 10
          }
        ],
        "scrolls": [
          {
            "circle": 1,
            "class": "mage",
            "chance": 10
          }
        ]
      },
      "attacks": [
        {
          "name": "Cajado de Madeira",
          "atk_bonus": 0,
          "damage": "1d6",
          "damage_types": [
            "physical"
          ],
          "num_attacks": 1
        }
      ],
      "special_abilities": [],
      "monster_spells": [
        {
          "id": "relampago",
          "limit_mode": "encounter",
          "uses_per_combat": 3
        },
        {
          "id": "barreira_arcana",
          "limit_mode": "encounter",
          "uses_per_combat": 3
        },
        {
          "id": "sono",
          "limit_mode": "encounter",
          "uses_per_combat": 3
        },
        {
          "id": "maldicao_corpo_pesado",
          "limit_mode": "encounter",
          "uses_per_combat": 3
        }
      ],
      "loot_table": {
        "1-100": null
      },
      "equipment_enabled": true,
      "equipped_items": [
        "cloak",
        "cajado_madeira"
      ],
      "gold_range": [
        4,
        12
      ],
      "undead": false,
      "subtipo": "raca_padrao",
      "percepcao": 13
    },
    {
      "type": "bardo",
      "name": "Bardo",
      "emoji": "🎻",
      "boss": false,
      "tier": 1,
      "cr": 1,
      "hp": 9,
      "ac": 13,
      "natural_armor": 0,
      "movement": 6,
      "movement_exception": true,
      "vision_base": 0,
      "size": [
        1,
        1
      ],
      "porte": "medio",
      "image": "bardo",
      "portrait": "bardo",
      "base_attack_bonus": 0,
      "str_": 10,
      "dex": 16,
      "con_": 12,
      "int_": 12,
      "fort": 0,
      "ref_": 2,
      "will": 2,
      "random_equipment": {
        "armors": [
          "cloak",
          "leather",
          "leather_plate"
        ],
        "weapons": [
          "hand_crossbow",
          "bordao",
          "cajado_madeira",
          "chicote",
          "dagger",
          "besta"
        ],
        "instruments": [
          "harpa",
          "tambor",
          "sino",
          "alaude",
          "trompa",
          "lira",
          "flauta",
          "violino",
          "gaita"
        ],
        "instrument_qualities": [
          {
            "id": "velho",
            "chance": 40
          },
          {
            "id": "rustico",
            "chance": 30
          },
          {
            "id": "padrao",
            "chance": 25
          },
          {
            "id": "refinado",
            "chance": 5
          }
        ],
        "instrument_origins": [
          {
            "id": "humana",
            "chance": 99
          },
          {
            "id": "elfica",
            "chance": 0.5
          },
          {
            "id": "ana",
            "chance": 0.5
          }
        ],
        "ammunition": {
          "count": 20,
          "incendiary_chance": {
            "hand_crossbow": 10,
            "besta": 5
          }
        }
      },
      "attacks": [
        {
          "name": "Arma equipada",
          "atk_bonus": 3,
          "damage": "1d4",
          "damage_types": [
            "physical"
          ],
          "num_attacks": 1,
          "attack_attribute": "dex",
          "damage_attribute": "dex",
          "apply_attribute_damage": true,
          "categoria": "perfurante"
        }
      ],
      "special_abilities": [
        {
          "id": "hero_bard_cancao_heroica",
          "name": "Canção Heroica",
          "source": "heroi",
          "uses_per_combat": 1,
          "duration_rounds": 4,
          "action_type": "acao",
          "descricao": "Uma vez por combate, concede +1 em 1d4+1 atributos aos monstros aliados em até 5 casas por 1d4+2 rodadas."
        },
        {
          "id": "bardo_provocacao",
          "name": "Provocação",
          "cooldown_turns": 4,
          "action_type": "acao_bonus",
          "descricao": "Um herói a até 3 casas testa Vontade CD 11 por até 3 turnos; a falha força aproximação e ataque ao bardo."
        },
        {
          "id": "bardo_habilidade_instrumento",
          "name": "Habilidade do Instrumento",
          "cooldown_turns": 4,
          "action_type": "acao",
          "descricao": "Ativa a habilidade do instrumento equipado. Recarga de 4 rodadas."
        }
      ],
      "loot_table": {
        "1-100": null
      },
      "equipment_enabled": true,
      "gold_range": [
        5,
        15
      ],
      "ai_type": "bardo",
      "undead": false,
      "subtipo": "raca_padrao",
      "percepcao": 14
    },
    {
      "type": "troll",
      "name": "Troll",
      "emoji": "🗿",
      "boss": false,
      "tier": 4,
      "cr": 4,
      "hp": 60,
      "ac": 16,
      "movement": 6,
      "vision_base": 0,
      "percepcao": 12,
      "size": [
        1,
        1
      ],
      "porte": "grande",
      "image": "troll",
      "portrait": "troll",
      "str_": 20,
      "dex": 10,
      "con_": 18,
      "int_": 6,
      "fort": 5,
      "will": 1,
      "save_bonuses": {
        "fortitude": 3
      },
      "attacks": [
        {
          "name": "Clava Pesada",
          "atk_bonus": 6,
          "damage": "1d12+4",
          "damage_types": [
            "physical"
          ],
          "num_attacks": 2,
          "on_hit": null,
          "categoria": "contundente"
        }
      ],
      "special_abilities": [
        {
          "id": "regeneracao_troll",
          "name": "Regeneração Troll",
          "action_type": "passiva",
          "amount": 4,
          "descricao": "Recupera 4 PV no início do turno; ácido bloqueia a regeneração. Se chegar a 0 PV, retorna com 1 PV no próximo turno, exceto se o dano final tiver sido fogo ou se a regeneração estiver bloqueada por ácido."
        },
        {
          "id": "golpe_devastador_troll",
          "name": "Golpe Devastador",
          "action_type": "acao_bonus",
          "cooldown_turns": 4,
          "descricao": "No próximo ataque de clava, dobra os dados de dano. Recarga: 4 rodadas."
        },
        {
          "id": "pressao_constante_troll",
          "name": "Pressão Constante",
          "action_type": "acao_bonus",
          "cooldown_turns": 4,
          "range": 1,
          "ca_penalty": 2,
          "duration_rounds": 2,
          "descricao": "Um herói adjacente sofre -2 CA por 2 rodadas. Recarga: 4 rodadas."
        },
        {
          "id": "investida_brutal_troll",
          "name": "Investida Brutal",
          "action_type": "passiva",
          "cooldown_turns": 5,
          "move_required": 3,
          "damage": "2d6",
          "push": 1,
          "descricao": "Após mover pelo menos 3 casas antes do ataque, acrescenta 2d6 de dano e empurra 1 casa. Recarga: 5 rodadas."
        },
        {
          "id": "vigor_colossal",
          "name": "Vigor Colossal",
          "action_type": "passiva",
          "save_bonus": {
            "fortitude": 3
          },
          "descricao": "+3 em todos os testes de Fortitude."
        }
      ],
      "immunities": [],
      "weaknesses": [
        {
          "type": "acid",
          "multiplier": 2,
          "descricao": "Vulnerabilidade: dano de ácido é dobrado e bloqueia a regeneração."
        }
      ],
      "resistances": [],
      "loot_table": {
        "1-50": null,
        "51-80": {
          "tipo": "gold",
          "valor": 8
        },
        "81-100": {
          "tipo": "item",
          "id": "pocao_cura"
        }
      },
      "ai_type": "troll",
      "undead": false,
      "subtipo": "raca_padrao",
      "darkvision_range": 8
    },
    {
      "type": "dragon",
      "name": "Dragão Ancião",
      "emoji": "🐉",
      "boss": true,
      "tier": 4,
      "cr": 5.0,
      "hp": 60,
      "ac": 20,
      "movement": 6,
      "vision_base": 0,
      "atk_bonus": 12,
      "damage": "2d8",
      "gold": 100,
      "xp": 200,
      "subtipo": "raca_padrao",
      "percepcao": 13
    },
    {
      "type": "aranha_sombria",
      "name": "Aranha Sombria",
      "emoji": "🕷️",
      "boss": false,
      "tier": 1,
      "cr": 0.25,
      "hp": 8,
      "ac": 13,
      "movement": 6,
      "vision_base": 0,
      "size": [
        1,
        1
      ],
      "porte": "medio",
      "image": "aranhasombria",
      "portrait": "aranha_sombria",
      "str_": 8,
      "dex": 16,
      "con_": 10,
      "int_": 2,
      "fort": 2,
      "ref_": 5,
      "will": -4,
      "attacks": [
        {
          "name": "Mordida",
          "atk_bonus": 1,
          "damage": "1d4-1",
          "damage_types": [
            "physical"
          ],
          "num_attacks": 1,
          "on_hit": "veneno_aranha_sombria"
        }
      ],
      "special_abilities": [
        {
          "id": "disparo_teia",
          "name": "Disparo de Teia",
          "action_type": "acao",
          "uses_per_combat": 1,
          "range": 4,
          "target": "single",
          "dc": 11,
          "save": "reflexos",
          "damage": null,
          "damage_types": [],
          "effect": "perde_turno",
          "effect_duration": 1
        }
      ],
      "immunities": [],
      "weaknesses": [
        {
          "type": "physical",
          "categoria": "contundente",
          "bonus_flat": 2
        }
      ],
      "loot_table": {
        "1-50": null,
        "51-100": {
          "tipo": "item",
          "id": "veneno_aranha_sombria"
        }
      },
      "ai_type": "emboscador",
      "undead": false,
      "subtipo": "animal",
      "percepcao": 12
    },
    {
      "type": "escorpiao_pedra",
      "name": "Escorpião de Pedra",
      "emoji": "🦂",
      "boss": false,
      "tier": 1,
      "cr": 0.5,
      "hp": 12,
      "ac": 14,
      "movement": 6,
      "vision_base": 0,
      "size": [
        1,
        1
      ],
      "porte": "medio",
      "image": "escorpiaodepedra",
      "portrait": "escorpiao_pedra",
      "str_": 10,
      "dex": 12,
      "con_": 12,
      "int_": 1,
      "fort": 4,
      "ref_": 3,
      "will": 0,
      "attacks": [
        {
          "name": "Pinça",
          "atk_bonus": 2,
          "damage": "1d4",
          "damage_types": [
            "physical"
          ],
          "num_attacks": 2,
          "on_hit": null
        },
        {
          "name": "Ferrão",
          "atk_bonus": 2,
          "damage": "1d4",
          "damage_types": [
            "physical"
          ],
          "num_attacks": 1,
          "on_hit": "veneno_escorpiao_pedra"
        }
      ],
      "special_abilities": [
        {
          "id": "envenenar",
          "name": "Envenenar",
          "action_type": "passiva",
          "attack_index": 1,
          "veneno_id": "veneno_escorpiao_pedra",
          "poison_dc": 11,
          "descricao": "Vincula um veneno escolhido a um dos ataques da criatura."
        }
      ],
      "immunities": [],
      "weaknesses": [
        {
          "type": "physical",
          "categoria": "contundente",
          "bonus_flat": 2
        }
      ],
      "loot_table": {
        "1-60": {
          "tipo": "item",
          "id": "veneno_escorpiao_pedra"
        },
        "61-100": null
      },
      "ai_type": "agressivo",
      "undead": false,
      "subtipo": "animal",
      "percepcao": 12
    },
    {
      "type": "lacralion_filhote",
      "name": "Lacralion Filhote",
      "emoji": "🦂",
      "boss": false,
      "tier": 2,
      "cr": 2,
      "hp": 28,
      "ac": 16,
      "natural_armor": 4,
      "movement": 6,
      "vision_base": 0,
      "size": [
        1,
        1
      ],
      "porte": "grande",
      "image": "lacralion",
      "portrait": "lacralion_retrato",
      "str_": 14,
      "dex": 14,
      "con_": 14,
      "int_": 2,
      "fort": 4,
      "ref_": 4,
      "will": -4,
      "attacks": [
        {
          "name": "Pinça",
          "atk_bonus": 5,
          "damage": "1d6+2",
          "damage_types": [
            "physical"
          ],
          "num_attacks": 1
        },
        {
          "name": "Mordida",
          "atk_bonus": 5,
          "damage": "1d4+2",
          "damage_types": [
            "physical"
          ],
          "num_attacks": 1
        },
        {
          "name": "Ferrão",
          "atk_bonus": 4,
          "damage": "1d6",
          "damage_types": [
            "physical"
          ],
          "num_attacks": 1
        }
      ],
      "special_abilities": [
        {
          "id": "veneno_lacralion",
          "name": "Veneno do Lacralion",
          "action_type": "passiva",
          "attack_index": 2,
          "poison_dc": 14,
          "extra_damage": "1d4",
          "descricao": "Ao acertar o Ferrão, Fortitude CD 14; falha: 1d4 de dano adicional e Sangramento."
        }
      ],
      "immunities": [],
      "loot_table": {
        "1-100": null
      },
      "ai_type": "agressivo",
      "undead": false,
      "subtipo": "animal",
      "percepcao": 12
    },
    {
      "type": "lacralion_adulto",
      "name": "Lacralion Adulto",
      "emoji": "🦂",
      "boss": false,
      "tier": 4,
      "cr": 4,
      "hp": 58,
      "ac": 19,
      "natural_armor": 7,
      "movement": 5,
      "movement_exception": true,
      "vision_base": 0,
      "size": [
        1,
        1
      ],
      "porte": "grande",
      "image": "lacralion",
      "portrait": "lacralion_retrato",
      "str_": 18,
      "dex": 14,
      "con_": 16,
      "int_": 2,
      "fort": 7,
      "ref_": 4,
      "will": -4,
      "attacks": [
        {
          "name": "Pinça",
          "atk_bonus": 8,
          "damage": "1d8+5",
          "damage_types": [
            "physical"
          ],
          "num_attacks": 1
        },
        {
          "name": "Mordida",
          "atk_bonus": 8,
          "damage": "1d6+3",
          "damage_types": [
            "physical"
          ],
          "num_attacks": 1
        },
        {
          "name": "Ferrão",
          "atk_bonus": 8,
          "damage": "1d8+3",
          "damage_types": [
            "physical"
          ],
          "num_attacks": 1
        }
      ],
      "special_abilities": [
        {
          "id": "agarrar_lacralion",
          "name": "Agarrão",
          "action_type": "passiva",
          "attack_index": 0,
          "dc": 16,
          "save": "fortitude",
          "escape_saves": [
            "fortitude"
          ],
          "max_targets": 1,
          "descricao": "Quando a Pinça acerta, o alvo fica Imobilizado. Escape: Fortitude CD 16."
        },
        {
          "id": "veneno_lacralion",
          "name": "Veneno do Lacralion",
          "action_type": "passiva",
          "attack_index": 2,
          "poison_dc": 16,
          "extra_damage": "1d6",
          "descricao": "Ao acertar o Ferrão, Fortitude CD 16; falha: 1d6 de dano adicional e Sangramento."
        },
        {
          "id": "dano_retaliacao",
          "name": "Dano de Retaliação",
          "action_type": "passiva",
          "damage": "1d4",
          "damage_types": [
            "physical"
          ],
          "descricao": "Quem acertar a criatura com um ataque corpo a corpo sofre 1d4 de dano físico."
        }
      ],
      "immunities": [],
      "loot_table": {
        "1-100": null
      },
      "ai_type": "agressivo",
      "undead": false,
      "subtipo": "animal",
      "percepcao": 12
    },
    {
      "type": "lacralion_anciao",
      "name": "Lacralion Ancião",
      "emoji": "🦂",
      "boss": false,
      "tier": 7,
      "cr": 7,
      "hp": 102,
      "ac": 23,
      "natural_armor": 10,
      "movement": 6,
      "vision_base": 0,
      "size": [
        1,
        1
      ],
      "porte": "grande",
      "image": "lacralion",
      "portrait": "lacralion_retrato",
      "str_": 22,
      "dex": 16,
      "con_": 20,
      "int_": 2,
      "fort": 10,
      "ref_": 6,
      "will": -4,
      "attacks": [
        {
          "name": "Pinça",
          "atk_bonus": 11,
          "damage": "2d6+7",
          "damage_types": [
            "physical"
          ],
          "num_attacks": 1
        },
        {
          "name": "Mordida",
          "atk_bonus": 11,
          "damage": "2d6+4",
          "damage_types": [
            "physical"
          ],
          "num_attacks": 1
        },
        {
          "name": "Ferrão",
          "atk_bonus": 11,
          "damage": "2d6+5",
          "damage_types": [
            "physical"
          ],
          "num_attacks": 1
        }
      ],
      "special_abilities": [
        {
          "id": "agarrar_lacralion",
          "name": "Agarrão",
          "action_type": "passiva",
          "attack_index": 0,
          "dc": 16,
          "save": "fortitude",
          "escape_saves": [
            "fortitude"
          ],
          "max_targets": 2,
          "descricao": "Quando a Pinça acerta, o alvo fica Imobilizado. Escape: Fortitude CD 16."
        },
        {
          "id": "veneno_lacralion",
          "name": "Veneno do Lacralion",
          "action_type": "passiva",
          "attack_index": 2,
          "poison_dc": 16,
          "extra_damage": "1d6",
          "descricao": "Ao acertar o Ferrão, Fortitude CD 16; falha: 1d6 de dano adicional e Sangramento."
        },
        {
          "id": "dano_retaliacao",
          "name": "Dano de Retaliação",
          "action_type": "passiva",
          "damage": "1d6",
          "damage_types": [
            "physical"
          ],
          "descricao": "Quem acertar a criatura com um ataque corpo a corpo sofre 1d6 de dano físico."
        },
        {
          "id": "predador_implacavel",
          "name": "Predador Implacável",
          "action_type": "passiva",
          "descricao": "Pode manter dois inimigos Imobilizados ao mesmo tempo."
        }
      ],
      "immunities": [],
      "loot_table": {
        "1-100": null
      },
      "ai_type": "agressivo",
      "undead": false,
      "subtipo": "animal",
      "percepcao": 12
    },
    {
      "type": "esqueleto_humano",
      "name": "Esqueleto Humano",
      "emoji": "💀",
      "boss": false,
      "tier": 1,
      "cr": 0.5,
      "hp": 10,
      "ac": 12,
      "movement": 6,
      "vision_base": 0,
      "size": [
        1,
        1
      ],
      "porte": "medio",
      "image": "esqueletoHumano",
      "portrait": "esqueleto_humano",
      "str_": 10,
      "dex": 12,
      "con_": 10,
      "int_": 2,
      "fort": 2,
      "ref_": 3,
      "will": 0,
      "attacks": [
        {
          "name": "Espada Curta",
          "atk_bonus": 2,
          "damage": "1d6",
          "damage_types": [
            "physical"
          ],
          "num_attacks": 1,
          "on_hit": null,
          "categoria": "cortante"
        }
      ],
      "special_abilities": [
        {
          "id": "sem_dor",
          "name": "Sem Dor",
          "action_type": "passiva"
        },
        {
          "id": "corpo_inerte",
          "name": "Corpo Inerte",
          "action_type": "passiva"
        },
        {
          "id": "vulnerabilidade",
          "name": "Vulnerabilidade",
          "action_type": "passiva",
          "saves": [
            "vontade"
          ],
          "penalty": 2,
          "descricao": "-2 em testes de Vontade"
        }
      ],
      "immunities": [
        "veneno",
        "controle_mental"
      ],
      "weaknesses": [
        {
          "type": "physical",
          "categoria": "perfurante",
          "bonus_flat": -2,
          "descricao": "Resistência a perfurante (-2 dano)"
        },
        {
          "type": "physical",
          "categoria": "cortante",
          "bonus_flat": -1,
          "descricao": "Resistência a cortante (-1 dano)"
        },
        {
          "type": "physical",
          "categoria": "contundente",
          "bonus_flat": 2,
          "descricao": "Vulnerável a impacto (+2 dano)"
        },
        {
          "type": "sagrado",
          "multiplier": 2,
          "descricao": "Dano sagrado dobrado"
        },
        {
          "type": "save_penalty",
          "saves": [
            "vontade"
          ],
          "bonus_flat": -2,
          "vulnerabilidade": true,
          "descricao": "Vulnerabilidade: -2 em testes de Vontade"
        }
      ],
      "loot_table": {
        "1-70": null,
        "71-90": {
          "tipo": "gold",
          "valor": 2
        },
        "91-100": {
          "tipo": "gold",
          "valor": 4
        }
      },
      "ai_type": "esqueleto_humano",
      "undead": true,
      "subtipo": "morto_vivo",
      "darkvision_range": 4,
      "percepcao": 12
    },
    {
      "type": "esqueleto_animal",
      "name": "Esqueleto Animal",
      "emoji": "🦴",
      "boss": false,
      "tier": 1,
      "cr": 0.5,
      "hp": 8,
      "ac": 13,
      "movement": 6,
      "vision_base": 0,
      "size": [
        1,
        1
      ],
      "porte": "medio",
      "image": "esqueletoAnimal",
      "portrait": "esqueleto_animal",
      "str_": 12,
      "dex": 14,
      "con_": 10,
      "int_": 2,
      "fort": 2,
      "ref_": 4,
      "will": 0,
      "attacks": [
        {
          "name": "Mordida",
          "atk_bonus": 4,
          "damage": "1d6+2",
          "damage_types": [
            "physical"
          ],
          "num_attacks": 1,
          "on_hit": null,
          "categoria": "perfurante"
        }
      ],
      "special_abilities": [
        {
          "id": "movimento_erratico",
          "name": "Movimento Errático",
          "action_type": "passiva",
          "descricao": "Ignora penalidades de movimento de Água e Água Profunda"
        },
        {
          "id": "sem_instinto",
          "name": "Sem Instinto",
          "action_type": "passiva",
          "descricao": "Nunca foge nem recua — avança até ser destruído"
        },
        {
          "id": "vulnerabilidade",
          "name": "Vulnerabilidade",
          "action_type": "passiva",
          "saves": [
            "vontade"
          ],
          "penalty": 2,
          "descricao": "-2 em testes de Vontade"
        }
      ],
      "immunities": [
        "veneno",
        "controle_mental"
      ],
      "weaknesses": [
        {
          "type": "physical",
          "categoria": "perfurante",
          "bonus_flat": -2,
          "descricao": "Resistência a perfurante (-2 dano)"
        },
        {
          "type": "physical",
          "categoria": "cortante",
          "bonus_flat": -1,
          "descricao": "Resistência a cortante (-1 dano)"
        },
        {
          "type": "physical",
          "categoria": "contundente",
          "bonus_flat": 2,
          "descricao": "Vulnerável a impacto (+2 dano)"
        },
        {
          "type": "sagrado",
          "multiplier": 2,
          "descricao": "Dano sagrado dobrado"
        },
        {
          "type": "save_penalty",
          "saves": [
            "vontade"
          ],
          "bonus_flat": -2,
          "vulnerabilidade": true,
          "descricao": "Vulnerabilidade: -2 em testes de Vontade"
        }
      ],
      "loot_table": {
        "1-100": null
      },
      "ai_type": "esqueleto_animal",
      "undead": true,
      "subtipo": "morto_vivo",
      "darkvision_range": 8,
      "percepcao": 12
    },
    {
      "type": "jacare",
      "name": "Jacaré",
      "emoji": "🐊",
      "boss": false,
      "tier": 2,
      "cr": 2,
      "hp": 34,
      "ac": 15,
      "natural_armor": 5,
      "movement": 6,
      "vision_base": 0,
      "size": [
        2,
        2
      ],
      "porte": "medio",
      "image": "jacare",
      "portrait": "jacare",
      "str_": 18,
      "dex": 10,
      "con_": 16,
      "int_": 2,
      "fort": 6,
      "ref_": 3,
      "will": 1,
      "attacks": [
        {
          "name": "Mordida",
          "atk_bonus": 7,
          "damage": "1d10+4",
          "damage_types": [
            "physical"
          ],
          "num_attacks": 1,
          "categoria": "perfurante"
        }
      ],
      "special_abilities": [
        {
          "id": "agarrar",
          "name": "Agarrar",
          "action_type": "passiva",
          "dc": 14,
          "save": "fortitude",
          "descricao": "Ao acertar a mordida, o alvo testa Fortitude CD 14; falha: fica preso."
        },
        {
          "id": "atq_mandibula",
          "name": "Ataque de Mandíbula",
          "action_type": "passiva",
          "damage": "1d10+4",
          "descricao": "Se houver uma presa agarrada e adjacente, causa 1d10+4 de dano automático."
        },
        {
          "id": "arrastar",
          "name": "Arrastar",
          "action_type": "passiva",
          "descricao": "Uma criatura presa acompanha os movimentos do Jacaré, permanecendo adjacente."
        },
        {
          "id": "movimento_agua_sem_penalidade",
          "name": "Deslocamento Aquático",
          "action_type": "passiva",
          "ignora_penalidade_agua": true,
          "descricao": "Move normalmente em água e água profunda; não evita efeitos de redemoinhos."
        }
      ],
      "immunities": [],
      "weaknesses": [
        {
          "type": "lightning",
          "multiplier": 1.5,
          "descricao": "+50% de dano elétrico (dobrado na água)"
        }
      ],
      "loot_table": {
        "1-100": null
      },
      "ai_type": "crocodilo_jovem",
      "undead": false,
      "subtipo": "animal",
      "percepcao": 12
    },
    {
      "type": "cobra_constritora",
      "name": "Cobra Constritora",
      "emoji": "🐍",
      "boss": false,
      "tier": 1,
      "cr": 1,
      "hp": 14,
      "ac": 12,
      "movement": 6,
      "vision_base": 0,
      "size": [
        1,
        1
      ],
      "porte": "grande",
      "image": "cobraConstritora",
      "portrait": "cobra_constritora",
      "str_": 14,
      "dex": 14,
      "con_": 12,
      "int_": 1,
      "fort": 4,
      "ref_": 4,
      "will": 1,
      "attacks": [
        {
          "name": "Mordida",
          "atk_bonus": 4,
          "damage": "1d6+2",
          "damage_types": [
            "physical"
          ],
          "num_attacks": 1,
          "on_hit": null,
          "categoria": "perfurante"
        }
      ],
      "special_abilities": [
        {
          "id": "constricao",
          "name": "Constrição",
          "action_type": "passiva",
          "dc": 11,
          "save": "fortitude",
          "escape_saves": [
            "fortitude"
          ],
          "descricao": "Ao acertar, alvo testa FOR CD 11 — falha: preso"
        },
        {
          "id": "esmagar",
          "name": "Esmagar",
          "action_type": "passiva",
          "descricao": "Enquanto preso e adjacente: 1d6 dano automático por turno"
        }
      ],
      "immunities": [],
      "weaknesses": [
        {
          "type": "physical",
          "categoria": "cortante",
          "bonus_flat": 2,
          "descricao": "Corpo vulnerável a corte (+2 dano cortante)"
        }
      ],
      "loot_table": {
        "1-100": null
      },
      "ai_type": "cobra_constritora",
      "undead": false,
      "subtipo": "animal",
      "percepcao": 12
    },
    {
      "type": "cobra_venenosa",
      "name": "Cobra Venenosa",
      "emoji": "🐍",
      "boss": false,
      "tier": 1,
      "cr": 1,
      "hp": 14,
      "ac": 13,
      "movement": 6,
      "vision_base": 0,
      "size": [
        1,
        1
      ],
      "porte": "medio",
      "image": "cobraVenenosa",
      "portrait": "cobra_venenosa",
      "str_": 10,
      "dex": 14,
      "con_": 12,
      "int_": 1,
      "fort": 3,
      "ref_": 4,
      "will": 1,
      "attacks": [
        {
          "name": "Mordida",
          "atk_bonus": 4,
          "damage": "1d6+2",
          "damage_types": [
            "physical"
          ],
          "num_attacks": 1,
          "on_hit": "veneno_cobra_cuspidora",
          "categoria": "perfurante",
          "disease_severity": "leve",
          "disease_dc": 10,
          "disease_save": "fortitude"
        }
      ],
      "special_abilities": [
        {
          "id": "contagiar",
          "name": "Contagiar",
          "action_type": "passiva",
          "attack_index": 0,
          "dc": 10,
          "save": "fortitude",
          "disease_severity": "leve",
          "descricao": "Ao acertar a mordida, alvo testa Fortitude CD 10 ou contrai doença leve"
        },
        {
          "id": "ataque_rapido",
          "name": "Ataque Rápido",
          "action_type": "passiva",
          "descricao": "Se não se mover no turno: +1 no ataque"
        },
        {
          "id": "camuflagem_natural",
          "name": "Camuflagem Natural",
          "action_type": "passiva",
          "descricao": "+2 CA contra o primeiro ataque em terreno natural"
        }
      ],
      "immunities": [],
      "weaknesses": [
        {
          "type": "physical",
          "categoria": "contundente",
          "bonus_flat": 1,
          "descricao": "Corpo frágil (+1 dano de concussão)"
        }
      ],
      "loot_table": {
        "1-90": null,
        "91-100": {
          "tipo": "item",
          "id": "veneno_cobra_cuspidora"
        }
      },
      "ai_type": "cobra_venenosa",
      "undead": false,
      "subtipo": "animal",
      "percepcao": 12
    },
    {
      "type": "devorador_organico",
      "name": "Devorador Orgânico",
      "emoji": "🟢",
      "boss": false,
      "tier": 1,
      "cr": 1,
      "hp": 22,
      "ac": 12,
      "movement": 6,
      "vision_base": 0,
      "size": [
        1,
        1
      ],
      "porte": "medio",
      "image": "devoradorOrganico",
      "portrait": "devorador_organico",
      "str_": 12,
      "dex": 10,
      "con_": 12,
      "int_": 2,
      "fort": 3,
      "ref_": 2,
      "will": 1,
      "attacks": [
        {
          "name": "Toque Corrosivo",
          "atk_bonus": 3,
          "damage": "1d6+1",
          "damage_types": [
            "physical"
          ],
          "num_attacks": 1,
          "on_hit": null,
          "categoria": "contundente"
        }
      ],
      "special_abilities": [
        {
          "id": "toque_putrefato",
          "name": "Toque Putrefato",
          "action_type": "passiva",
          "descricao": "Ao acertar: +1 nível de dano em equipamento orgânico do alvo (couro/madeira/tecido)"
        },
        {
          "id": "corrosao_viva",
          "name": "Corrosão Viva",
          "action_type": "passiva",
          "descricao": "Alvo sem armadura: 1 dano/turno por 2 turnos (acumula a cada acerto)"
        },
        {
          "id": "absorver_materia",
          "name": "Absorver Matéria",
          "action_type": "passiva",
          "descricao": "Quando destrói um item orgânico: recupera 1d4 HP"
        }
      ],
      "immunities": [
        "cegueira",
        "escuridao"
      ],
      "weaknesses": [
        {
          "type": "fire",
          "multiplier": 2,
          "descricao": "Combustão rápida (dano de fogo dobrado)"
        }
      ],
      "resistances": [
        {
          "type": "physical",
          "reduction": 2
        }
      ],
      "loot_table": {
        "1-40": null,
        "41-80": {
          "tipo": "gold",
          "valor": "1d2"
        },
        "81-100": {
          "tipo": "gold",
          "valor": "1d6"
        }
      },
      "ai_type": "devorador_organico",
      "undead": false,
      "subtipo": "raca_padrao",
      "percepcao": 12
    },
    {
      "type": "urso_negro",
      "name": "Urso Negro",
      "emoji": "🐻",
      "boss": false,
      "tier": 1,
      "cr": 1,
      "hp": 30,
      "ac": 13,
      "movement": 6,
      "vision_base": 0,
      "size": [
        1,
        1
      ],
      "porte": "grande",
      "image": "ursoNegro",
      "portrait": "urso_negro",
      "str_": 20,
      "dex": 12,
      "con_": 14,
      "int_": 2,
      "fort": 5,
      "ref_": 3,
      "will": 1,
      "attacks": [
        {
          "name": "Mordida",
          "atk_bonus": 6,
          "damage": "1d8+4",
          "damage_types": [
            "physical"
          ],
          "num_attacks": 1,
          "on_hit": null,
          "categoria": "perfurante"
        },
        {
          "name": "Garra",
          "atk_bonus": 6,
          "damage": "1d6+4",
          "damage_types": [
            "physical"
          ],
          "num_attacks": 1,
          "on_hit": null,
          "categoria": "cortante"
        }
      ],
      "special_abilities": [
        {
          "id": "furia",
          "name": "Fúria",
          "action_type": "passiva",
          "descricao": "Com HP < 50%: +2 de dano em todos os ataques"
        }
      ],
      "immunities": [],
      "weaknesses": [
        {
          "type": "physical",
          "categoria": "perfurante",
          "bonus_flat": 1,
          "descricao": "Corpo massivo: +1 dano de perfuração/alcance (arcos, bestas, lanças)"
        },
        {
          "type": "physical",
          "categoria": "contundente",
          "bonus_flat": -1,
          "descricao": "Corpo massivo: -1 dano de concussão (martelos, maças, bastões)"
        }
      ],
      "loot_table": {
        "1-100": null
      },
      "ai_type": "agressivo",
      "undead": false,
      "subtipo": "animal",
      "percepcao": 12
    },
    {
      "type": "urso_pardo",
      "name": "Urso Pardo",
      "emoji": "🐻",
      "boss": false,
      "tier": 2,
      "cr": 3,
      "hp": 48,
      "ac": 15,
      "natural_armor": 4,
      "movement": 6,
      "vision_base": 3,
      "size": [
        1,
        1
      ],
      "porte": "grande",
      "image": "ursoNegro",
      "portrait": "urso_pardo",
      "str_": 22,
      "dex": 12,
      "con_": 16,
      "int_": 2,
      "fort": 6,
      "ref_": 3,
      "will": 1,
      "attacks": [
        {
          "name": "Mordida",
          "atk_bonus": 7,
          "damage": "1d10+5",
          "damage_types": [
            "physical"
          ],
          "num_attacks": 1,
          "on_hit": null,
          "categoria": "perfurante"
        },
        {
          "name": "Garra",
          "atk_bonus": 7,
          "damage": "1d8+5",
          "damage_types": [
            "physical"
          ],
          "num_attacks": 2,
          "on_hit": null,
          "categoria": "cortante"
        }
      ],
      "special_abilities": [
        {
          "id": "furia",
          "name": "Fúria",
          "action_type": "passiva",
          "descricao": "Com HP < 50%: +2 de dano em todos os ataques"
        },
        {
          "id": "golpe_devastador_urso_pardo",
          "name": "Golpe Devastador II",
          "icon": "💥",
          "action_type": "acao_bonus",
          "cooldown_turns": 4,
          "descricao": "A cada 4 rodadas, dobra os dados da próxima Mordida; o modificador fixo não é dobrado."
        },
        {
          "id": "investida_heroica_urso_pardo",
          "name": "Investida Heroica",
          "icon": "⚡",
          "action_type": "passiva",
          "cooldown_turns": 0,
          "descricao": "No primeiro avanço do combate, dobra o movimento para se aproximar. Se avançar 2 casas seguidas na mesma direção, a próxima mordida tem vantagem e +2 de dano."
        }
      ],
      "immunities": [],
      "weaknesses": [
        {
          "type": "physical",
          "categoria": "perfurante",
          "bonus_flat": 1,
          "descricao": "Corpo massivo: +1 dano de perfuração/alcance (arcos, bestas, lanças)"
        },
        {
          "type": "physical",
          "categoria": "contundente",
          "bonus_flat": -1,
          "descricao": "Corpo massivo: -1 dano de concussão (martelos, maças, bastões)"
        }
      ],
      "loot_table": {
        "1-100": null
      },
      "ai_type": "agressivo",
      "undead": false,
      "subtipo": "animal",
      "percepcao": 13
    },
    {
      "type": "orc_guerreiro",
      "name": "Orc Guerreiro",
      "emoji": "👹",
      "boss": false,
      "tier": 1,
      "cr": 1,
      "hp": 17,
      "ac": 13,
      "movement": 6,
      "vision_base": 0,
      "size": [
        1,
        1
      ],
      "porte": "medio",
      "image": "orcGuerreiro",
      "portrait": "orc_guerreiro",
      "str_": 16,
      "dex": 12,
      "con_": 14,
      "int_": 8,
      "fort": 5,
      "ref_": 3,
      "will": 1,
      "attacks": [
        {
          "name": "Machado",
          "atk_bonus": 5,
          "damage": "1d12+3",
          "damage_types": [
            "physical"
          ],
          "num_attacks": 1,
          "on_hit": null,
          "categoria": "cortante"
        }
      ],
      "special_abilities": [
        {
          "id": "investida_brutal",
          "name": "Investida Brutal",
          "action_type": "passiva",
          "descricao": "Se mover antes de atacar: +2 de dano"
        },
        {
          "id": "furia_cega",
          "name": "Fúria Cega",
          "action_type": "passiva",
          "descricao": "Se sofreu dano na rodada anterior: +1 de dano, mas -1 CA"
        },
        {
          "id": "vulnerabilidade",
          "name": "Vulnerabilidade",
          "action_type": "passiva",
          "saves": [
            "vontade"
          ],
          "penalty": 1,
          "descricao": "-1 em testes de Vontade"
        }
      ],
      "immunities": [],
      "weaknesses": [
        {
          "type": "save_penalty",
          "saves": [
            "vontade"
          ],
          "bonus_flat": -1,
          "vulnerabilidade": true,
          "descricao": "Vulnerabilidade: -1 em testes de Vontade"
        }
      ],
      "loot_table": {
        "1-40": null,
        "41-70": {
          "tipo": "gold",
          "valor": 2
        },
        "71-90": {
          "tipo": "gold",
          "valor": 4
        },
        "91-100": {
          "tipo": "gold",
          "valor": 6
        }
      },
      "guaranteed_loot": [
        "machado_orc"
      ],
      "ai_type": "orc_guerreiro",
      "undead": false,
      "subtipo": "raca_padrao",
      "percepcao": 13
    },
    {
      "type": "goblin_arqueiro",
      "name": "Goblin Arqueiro",
      "emoji": "👺",
      "boss": false,
      "tier": 1,
      "cr": 0.25,
      "hp": 9,
      "ac": 13,
      "movement": 6,
      "vision_base": 0,
      "size": [
        1,
        1
      ],
      "porte": "pequeno",
      "image": "goblinArqueiro",
      "portrait": "goblin_arqueiro",
      "base_attack_bonus": 2,
      "str_": 10,
      "dex": 14,
      "con_": 10,
      "int_": 10,
      "fort": 2,
      "ref_": 4,
      "will": 1,
      "attacks": [
        {
          "name": "Arco Curto",
          "atk_bonus": 4,
          "damage": "1d6",
          "damage_types": [
            "physical"
          ],
          "num_attacks": 1,
          "on_hit": null,
          "range": 6,
          "categoria": "perfurante"
        }
      ],
      "special_abilities": [
        {
          "id": "vulnerabilidade",
          "name": "Vulnerabilidade",
          "action_type": "passiva",
          "saves": [
            "vontade"
          ],
          "penalty": 2,
          "descricao": "-2 em testes de Vontade"
        }
      ],
      "immunities": [],
      "weaknesses": [
        {
          "type": "save_penalty",
          "saves": [
            "vontade"
          ],
          "bonus_flat": -2,
          "vulnerabilidade": true,
          "descricao": "Vulnerabilidade: -2 em testes de Vontade"
        }
      ],
      "loot_table": {
        "1-100": {
          "tipo": "gold",
          "valor": "1d6+4"
        }
      },
      "guaranteed_loot": [],
      "equipment_enabled": true,
      "ai_type": "goblin_arqueiro",
      "undead": false,
      "subtipo": "raca_padrao",
      "percepcao": 13
    },
    {
      "type": "goblin_combatente",
      "name": "Goblin Combatente",
      "emoji": "👺",
      "boss": false,
      "tier": 1,
      "cr": 0.25,
      "hp": 9,
      "ac": 13,
      "movement": 6,
      "vision_base": 0,
      "size": [
        1,
        1
      ],
      "porte": "pequeno",
      "image": "goblinCombatente",
      "portrait": "goblin_combatente",
      "base_attack_bonus": 2,
      "str_": 10,
      "dex": 14,
      "con_": 10,
      "int_": 10,
      "fort": 2,
      "ref_": 4,
      "will": 1,
      "random_equipment": {
        "weapons": [
          "lanca_curta",
          "bordao",
          "cajado_madeira",
          "shortsword",
          "maca",
          "machado_basico"
        ],
        "shield": {
          "id": "escudo_p",
          "chance": 10,
          "equipped": true
        },
        "consumables": [
          {
            "id": "health_potion_small",
            "chance": 5,
            "use_at_or_below_hp_ratio": 0.5,
            "loot_if_unused": true
          }
        ]
      },
      "attacks": [
        {
          "name": "Espada Curta",
          "atk_bonus": 2,
          "damage": "1d6",
          "damage_types": [
            "physical"
          ],
          "num_attacks": 1,
          "on_hit": null,
          "categoria": "cortante"
        }
      ],
      "special_abilities": [
        {
          "id": "vulnerabilidade",
          "name": "Vulnerabilidade",
          "action_type": "passiva",
          "saves": [
            "vontade"
          ],
          "penalty": 2,
          "descricao": "-2 em testes de Vontade"
        }
      ],
      "immunities": [],
      "weaknesses": [
        {
          "type": "save_penalty",
          "saves": [
            "vontade"
          ],
          "bonus_flat": -2,
          "vulnerabilidade": true,
          "descricao": "Vulnerabilidade: -2 em testes de Vontade"
        }
      ],
      "loot_table": {
        "1-40": null,
        "41-70": {
          "tipo": "gold",
          "valor": 2
        },
        "71-90": {
          "tipo": "gold",
          "valor": 2
        },
        "91-100": {
          "tipo": "gold",
          "valor": 3
        }
      },
      "guaranteed_loot": [],
      "equipment_enabled": true,
      "ai_type": "goblin_melee",
      "undead": false,
      "subtipo": "raca_padrao",
      "percepcao": 13
    },
    {
      "type": "goblin_dual",
      "name": "Goblin Dual",
      "emoji": "👺",
      "boss": false,
      "tier": 1,
      "cr": 1,
      "hp": 9,
      "ac": 13,
      "movement": 6,
      "vision_base": 0,
      "size": [
        1,
        1
      ],
      "porte": "medio",
      "image": "goblinDual",
      "portrait": "goblin_dual",
      "str_": 10,
      "dex": 14,
      "con_": 10,
      "int_": 10,
      "fort": 2,
      "ref_": 4,
      "will": 1,
      "attacks": [
        {
          "name": "Espada Curta",
          "atk_bonus": 2,
          "damage": "1d6",
          "damage_types": [
            "physical"
          ],
          "num_attacks": 1,
          "on_hit": null,
          "categoria": "cortante"
        },
        {
          "name": "Adaga",
          "atk_bonus": 4,
          "damage": "1d4+2",
          "damage_types": [
            "physical"
          ],
          "num_attacks": 1,
          "on_hit": null,
          "categoria": "perfurante"
        }
      ],
      "special_abilities": [
        {
          "id": "arremesso",
          "name": "Arremesso",
          "action_type": "acao_bonus",
          "descricao": "Arremesso 1d4+2 (alcance 3) como ação bônus; 1 natural quebra a arma"
        },
        {
          "id": "vulnerabilidade",
          "name": "Vulnerabilidade",
          "action_type": "passiva",
          "saves": [
            "vontade"
          ],
          "penalty": 2,
          "descricao": "-2 em testes de Vontade"
        }
      ],
      "immunities": [],
      "weaknesses": [
        {
          "type": "save_penalty",
          "saves": [
            "vontade"
          ],
          "bonus_flat": -2,
          "vulnerabilidade": true,
          "descricao": "Vulnerabilidade: -2 em testes de Vontade"
        }
      ],
      "loot_table": {
        "1-40": null,
        "41-70": {
          "tipo": "gold",
          "valor": 2
        },
        "71-90": {
          "tipo": "gold",
          "valor": 2
        },
        "91-100": {
          "tipo": "gold",
          "valor": 3
        }
      },
      "guaranteed_loot": [
        "shortsword",
        "dagger"
      ],
      "ai_type": "goblin_melee",
      "undead": false,
      "subtipo": "raca_padrao",
      "percepcao": 13
    },
    {
      "type": "goblin_assassino",
      "name": "Assassino Goblin",
      "emoji": "👺",
      "boss": false,
      "tier": 1,
      "cr": 1,
      "hp": 9,
      "ac": 13,
      "movement": 6,
      "vision_base": 0,
      "size": [
        1,
        1
      ],
      "porte": "medio",
      "image": "goblinDual",
      "portrait": "goblin_assassino",
      "str_": 10,
      "dex": 14,
      "con_": 10,
      "int_": 10,
      "fort": 2,
      "ref_": 4,
      "will": 1,
      "attacks": [
        {
          "name": "Adaga",
          "atk_bonus": 4,
          "damage": "1d4+2",
          "damage_types": [
            "physical"
          ],
          "num_attacks": 1,
          "on_hit": null,
          "categoria": "perfurante"
        },
        {
          "name": "Adaga",
          "atk_bonus": 4,
          "damage": "1d4+2",
          "damage_types": [
            "physical"
          ],
          "num_attacks": 1,
          "on_hit": null,
          "categoria": "perfurante"
        }
      ],
      "special_abilities": [
        {
          "id": "arremesso",
          "name": "Arremesso",
          "action_type": "acao_bonus",
          "descricao": "Arremesso 1d4+2 (alcance 3) como ação bônus; 1 natural quebra a arma"
        },
        {
          "id": "envenenar_arma",
          "name": "Envenenar Arma",
          "action_type": "passiva",
          "descricao": "A IA aplica uma dose da bolsa à adaga como ação livre."
        },
        {
          "id": "hero_rogue_esconder_sombras",
          "name": "Esconder-se nas Sombras",
          "action_type": "acao_bonus",
          "descricao": "Ação bônus: tenta esconder-se contra a Percepção dos observadores; sucesso o deixa invisível aos jogadores até atacar. A IA prioriza esconder-se."
        },
        {
          "id": "hero_rogue_ataque_furtivo",
          "name": "Ataque Furtivo",
          "action_type": "passiva",
          "hero_level": 1,
          "requires_hidden": true,
          "descricao": "Ao sair das sombras (com vantagem) ou ao atacar pelas costas, causa +2d4 de dano."
        },
        {
          "id": "vulnerabilidade",
          "name": "Vulnerabilidade",
          "action_type": "passiva",
          "saves": [
            "vontade"
          ],
          "penalty": 2,
          "descricao": "-2 em testes de Vontade"
        }
      ],
      "immunities": [],
      "weaknesses": [
        {
          "type": "save_penalty",
          "saves": [
            "vontade"
          ],
          "bonus_flat": -2,
          "vulnerabilidade": true,
          "descricao": "Vulnerabilidade: -2 em testes de Vontade"
        }
      ],
      "loot_table": {
        "1-60": null,
        "61-100": {
          "tipo": "gold",
          "valor": 10
        }
      },
      "guaranteed_loot": [
        "dagger"
      ],
      "ai_type": "goblin_assassin",
      "undead": false,
      "subtipo": "raca_padrao",
      "percepcao": 13
    },
    {
      "type": "bandido",
      "name": "Bandido",
      "emoji": "🗡️",
      "boss": false,
      "tier": 1,
      "cr": 1,
      "hp": 9,
      "ac": 14,
      "natural_armor": 0,
      "movement": 7,
      "movement_exception": true,
      "vision_base": 0,
      "size": [
        1,
        1
      ],
      "porte": "medio",
      "image": "bandido",
      "portrait": "bandido",
      "atk_bonus": 4,
      "base_attack_bonus": 0,
      "str_": 10,
      "dex": 18,
      "con_": 12,
      "int_": 10,
      "fort": 0,
      "ref_": 2,
      "will": 0,
      "random_equipment": {
        "weapons": [
          "dagger",
          "bordao",
          "besta"
        ],
        "crossbow_chance": 30,
        "crossbow_bolts": 10,
        "incendiary_bolts_chance": 10,
        "silver_bolts_chance": 10,
        "secondary_dagger_chance": 50
      },
      "attacks": [
        {
          "name": "Arma principal",
          "atk_bonus": 4,
          "damage": "1d4",
          "damage_types": [
            "physical"
          ],
          "num_attacks": 1,
          "attack_attribute": "dex",
          "damage_attribute": "dex",
          "apply_attribute_damage": true,
          "categoria": "perfurante"
        }
      ],
      "special_abilities": [
        {
          "id": "hero_rogue_ataque_furtivo",
          "name": "Ataque Furtivo 1",
          "action_type": "passiva",
          "hero_level": 1,
          "requires_hidden": true,
          "descricao": "Ao sair das sombras (com vantagem) ou ao atacar pelas costas, causa +2d4 de dano."
        },
        {
          "id": "bandido_esconder_se",
          "name": "Esconder-se 1",
          "action_type": "acao_bonus",
          "cooldown_turns": 4,
          "descricao": "Tenta esconder-se contra a Percepção dos observadores; sucesso oculta o bandido até atacar."
        },
        {
          "id": "bandido_preparar_armadilha",
          "name": "Preparar Armadilha",
          "action_type": "acao",
          "cooldown_turns": 3,
          "descricao": "Cada bandido sorteia lâmina escondida, armadilha incendiária ou rede. Prepara sua fórmula conhecida em uma casa livre adjacente; a preparação substitui o ataque do turno. Recarga de 3 rodadas."
        },
        {
          "id": "envenenar_arma",
          "name": "Envenenar Arma",
          "action_type": "passiva",
          "descricao": "20% de chance de carregar 1–2 frascos de Fungo Acre. Pode consumir um para envenenar a arma; o próximo acerto consome a dose."
        }
      ],
      "loot_table": {
        "1-100": null
      },
      "guaranteed_loot": [],
      "equipment": [
        "cloak",
        "dagger",
        "bordao",
        "besta"
      ],
      "equipment_enabled": true,
      "equipped_items": [
        "cloak"
      ],
      "gold": "2–10",
      "ai_type": "bandido",
      "undead": false,
      "subtipo": "raca_padrao",
      "percepcao": 14
    },
    {
      "type": "capanga",
      "name": "Capanga",
      "emoji": "🗡️",
      "boss": false,
      "tier": 1,
      "cr": 1,
      "hp": 14,
      "ac": 10,
      "natural_armor": 0,
      "movement": 6,
      "vision_base": 0,
      "size": [
        1,
        1
      ],
      "porte": "medio",
      "image": "capanga",
      "portrait": "capanga",
      "atk_bonus": 5,
      "base_attack_bonus": 2,
      "str_": 16,
      "dex": 10,
      "con_": 14,
      "int_": 8,
      "fort": 4,
      "ref_": 1,
      "will": 0,
      "attacks": [
        {
          "name": "Arma",
          "atk_bonus": 5,
          "damage": "1d6",
          "damage_types": [
            "physical"
          ],
          "num_attacks": 1,
          "attack_attribute": "str_",
          "damage_attribute": "str_",
          "apply_attribute_damage": true,
          "categoria": "cortante"
        }
      ],
      "special_abilities": [
        {
          "id": "capanga_mira_certeira",
          "name": "Mira Certeira",
          "action_type": "passiva",
          "cooldown_turns": 2,
          "descricao": "+2 no próximo ataque."
        },
        {
          "id": "capanga_golpe_devastador",
          "name": "Golpe Devastador",
          "action_type": "passiva",
          "cooldown_turns": 4,
          "descricao": "Aumenta em 50% o dado do próximo ataque."
        },
        {
          "id": "capanga_furia_berserker",
          "name": "Fúria Berserker",
          "action_type": "passiva",
          "cooldown_turns": 8,
          "descricao": "Desfere um ataque adicional."
        }
      ],
      "loot_table": {
        "1-100": null
      },
      "equipment": [],
      "equipment_enabled": true,
      "equipped_items": [],
      "gold_range": [
        5,
        20
      ],
      "ai_type": "capanga",
      "undead": false,
      "subtipo": "raca_padrao",
      "percepcao": 12
    },
    {
      "type": "kobold_lanceiro",
      "name": "Kobold Lanceiro",
      "emoji": "🐊",
      "boss": false,
      "tier": 1,
      "cr": 0.25,
      "hp": 7,
      "ac": 12,
      "movement": 6,
      "vision_base": 0,
      "size": [
        1,
        1
      ],
      "porte": "pequeno",
      "image": "koboldlanceiro",
      "portrait": "kobold_lanceiro",
      "str_": 8,
      "dex": 14,
      "con_": 10,
      "int_": 12,
      "fort": 2,
      "ref_": 4,
      "will": 2,
      "attacks": [
        {
          "name": "Lança Curta",
          "atk_bonus": 1,
          "damage": "1d6-1",
          "damage_types": [
            "physical"
          ],
          "num_attacks": 1,
          "on_hit": null
        }
      ],
      "special_abilities": [
        {
          "id": "envenenar_arma",
          "name": "Envenenar Arma",
          "action_type": "passiva",
          "descricao": "Usa um veneno da bolsa para envenenar a arma como ação livre"
        },
        {
          "id": "covardia_kobold",
          "name": "Covardia Instintiva",
          "action_type": "passiva",
          "dc": 10,
          "save": "vontade",
          "effect": "medo_kobold",
          "effect_duration": 2
        }
      ],
      "immunities": [],
      "weaknesses": [],
      "loot_table": {
        "1-40": null,
        "41-70": {
          "tipo": "gold",
          "valor": 1
        },
        "71-90": {
          "tipo": "gold",
          "valor": 2
        },
        "91-100": {
          "tipo": "item",
          "id": "veneno_aranha_sombria"
        }
      },
      "ai_type": "kobold_lanceiro",
      "undead": false,
      "subtipo": "raca_padrao",
      "percepcao": 13
    },
    {
      "type": "kobold_besteiro",
      "name": "Kobold Besteiro",
      "emoji": "🐊",
      "boss": false,
      "tier": 1,
      "cr": 0.25,
      "hp": 7,
      "ac": 12,
      "movement": 6,
      "vision_base": 0,
      "size": [
        1,
        1
      ],
      "porte": "pequeno",
      "image": "koboldbesteiro",
      "portrait": "kobold_besteiro",
      "str_": 8,
      "dex": 14,
      "con_": 10,
      "int_": 12,
      "fort": 2,
      "ref_": 4,
      "will": 2,
      "attacks": [
        {
          "name": "Besta de Mão",
          "atk_bonus": 4,
          "damage": "1d4+2",
          "damage_types": [
            "physical"
          ],
          "num_attacks": 1,
          "on_hit": null,
          "range": 4,
          "projectile": "bolt"
        }
      ],
      "special_abilities": [
        {
          "id": "covardia_kobold",
          "name": "Covardia Instintiva",
          "action_type": "passiva",
          "dc": 10,
          "save": "vontade",
          "effect": "medo_kobold",
          "effect_duration": 2
        }
      ],
      "immunities": [],
      "weaknesses": [],
      "loot_table": {
        "1-40": null,
        "41-70": {
          "tipo": "gold",
          "valor": 1
        },
        "71-90": {
          "tipo": "gold",
          "valor": 2
        },
        "91-95": {
          "tipo": "item",
          "id": "veneno_aranha_sombria"
        },
        "96-100": {
          "tipo": "item",
          "id": "virote_incendiario",
          "qtd": "1d6"
        }
      },
      "ai_type": "kobold_besteiro",
      "undead": false,
      "subtipo": "raca_padrao",
      "percepcao": 13
    },
    {
      "type": "kobold_mago",
      "name": "Kobold Mago",
      "emoji": "🐊",
      "boss": false,
      "tier": 2,
      "cr": 0.75,
      "hp": 9,
      "ac": 13,
      "movement": 6,
      "vision_base": 0,
      "size": [
        1,
        1
      ],
      "porte": "pequeno",
      "image": "kobold_mago",
      "portrait": "kobold_mago",
      "caster_level": 1,
      "spell_slots_per_combat": 3,
      "str_": 8,
      "dex": 15,
      "con_": 10,
      "int_": 14,
      "fort": 2,
      "ref_": 4,
      "will": 4,
      "random_equipment": {
        "headwear": [
          {
            "id": "chapeu_bruxo",
            "chance": 10
          },
          {
            "id": "tiara_expansao_arcana",
            "chance": 5
          },
          {
            "id": "chapeu_arquimago",
            "chance": 1
          }
        ]
      },
      "monster_spell_pool": [
        "bola_fogo",
        "relampago",
        "sono",
        "raio_congelante",
        "barreira_arcana"
      ],
      "attacks": [
        {
          "name": "Adaga",
          "atk_bonus": 3,
          "damage": "1d4+1",
          "damage_types": [
            "physical"
          ],
          "num_attacks": 1,
          "on_hit": null,
          "categoria": "perfurante"
        }
      ],
      "special_abilities": [],
      "monster_spells": [],
      "loot_table": {
        "1-100": null
      },
      "equipment_enabled": true,
      "equipped_items": [],
      "gold_range": [
        5,
        20
      ],
      "ai_type": "agressivo",
      "undead": false,
      "subtipo": "raca_padrao",
      "percepcao": 14
    },
    {
      "type": "necromante",
      "name": "Necromante",
      "emoji": "🧙",
      "boss": false,
      "tier": 2,
      "cr": 2,
      "hp": 16,
      "ac": 12,
      "movement": 6,
      "vision_base": 0,
      "size": [
        1,
        1
      ],
      "porte": "medio",
      "image": "necromante",
      "portrait": "necromante",
      "caster_level": 2,
      "str_": 8,
      "dex": 12,
      "con_": 12,
      "int_": 16,
      "fort": 4,
      "ref_": 4,
      "will": 6,
      "attacks": [
        {
          "name": "Adaga",
          "atk_bonus": 4,
          "damage": "1d4+1",
          "damage_types": [
            "physical"
          ],
          "num_attacks": 1,
          "on_hit": null,
          "categoria": "perfurante"
        }
      ],
      "special_abilities": [
        {
          "id": "bola_fogo",
          "name": "Bola de Fogo",
          "action_type": "magia",
          "uses_per_combat": 1,
          "circulo": 1
        },
        {
          "id": "medo",
          "name": "Medo",
          "action_type": "magia",
          "uses_per_combat": 1,
          "circulo": 1
        },
        {
          "id": "amaldicoar",
          "name": "Amaldiçoar",
          "action_type": "magia",
          "uses_per_combat": 1,
          "circulo": 1
        },
        {
          "id": "dominar_morto_vivo",
          "name": "Dominar Morto-Vivo",
          "action_type": "acao",
          "range": 4,
          "circulo": 3
        },
        {
          "id": "mestre_dos_mortos",
          "name": "Mestre dos Mortos",
          "action_type": "acao",
          "uses_per_combat": 1,
          "descricao": "Na primeira ação, conjura 2 esqueletos humanos ou animais à escolha do Mestre"
        },
        {
          "id": "concentracao_sombria",
          "name": "Concentração Sombria",
          "action_type": "passiva",
          "descricao": "Ao sofrer dano: Vontade CD 10 ou perde a ação de magia no turno"
        },
        {
          "id": "essencia_profana",
          "name": "Essência Profana",
          "action_type": "passiva",
          "descricao": "Sofre dano dobrado de efeitos sagrados/luz"
        }
      ],
      "immunities": [],
      "weaknesses": [
        {
          "type": "holy",
          "multiplier": 2,
          "descricao": "Essência profana: dano sagrado/luz dobrado"
        }
      ],
      "loot_table": {
        "1-100": null
      },
      "ai_type": "necromante",
      "undead": false,
      "subtipo": "raca_padrao",
      "percepcao": 14
    },
    {
      "type": "zumbi_infectado",
      "name": "Zumbi Infectado",
      "emoji": "🧟",
      "boss": false,
      "tier": 1,
      "cr": 1,
      "hp": 22,
      "ac": 10,
      "movement": 6,
      "vision_base": 0,
      "size": [
        1,
        1
      ],
      "porte": "medio",
      "image": "zumbi",
      "portrait": "zumbi_infectado",
      "str_": 14,
      "dex": 6,
      "con_": 16,
      "int_": 3,
      "fort": 5,
      "ref_": 0,
      "will": 1,
      "attacks": [
        {
          "name": "Golpe",
          "atk_bonus": 4,
          "damage": "1d6+2",
          "damage_types": [
            "physical"
          ],
          "num_attacks": 1,
          "on_hit": null,
          "categoria": "contundente"
        }
      ],
      "special_abilities": [
        {
          "id": "resistencia_morta",
          "name": "Resistência Morta",
          "action_type": "passiva",
          "dc": 10,
          "save": "fortitude",
          "descricao": "A 0 HP: Fortitude CD 10 + metade do dano excedente (arredonda para cima) → fica com 1 HP (dano sagrado/luz ignora e destrói de vez)"
        },
        {
          "id": "infeccao",
          "name": "Infecção",
          "action_type": "passiva",
          "attack_index": 0,
          "dc": 10,
          "save": "fortitude",
          "disease_severity": "leve",
          "descricao": "Ao acertar o ataque selecionado: alvo testa Fortitude CD 10 ou contrai 1 sintoma leve"
        },
        {
          "id": "lento_incansavel",
          "name": "Lento e Incansável",
          "action_type": "passiva",
          "descricao": "Não corre nem foge — avança sem parar"
        },
        {
          "id": "corpo_morto",
          "name": "Corpo Morto",
          "action_type": "passiva",
          "descricao": "Não come, bebe nem respira"
        }
      ],
      "immunities": [
        "veneno",
        "controle_mental"
      ],
      "weaknesses": [],
      "loot_table": {
        "1-100": null
      },
      "ai_type": "zumbi",
      "undead": true,
      "subtipo": "morto_vivo",
      "darkvision_range": 8,
      "percepcao": 11
    },
    {
      "type": "devorador_metal",
      "name": "Devorador de Metal",
      "emoji": "🔩",
      "boss": false,
      "tier": 2,
      "cr": 2,
      "hp": 32,
      "ac": 14,
      "movement": 6,
      "vision_base": 0,
      "size": [
        1,
        1
      ],
      "porte": "medio",
      "image": "devoradordemetal",
      "portrait": "devorador_metal",
      "str_": 14,
      "dex": 10,
      "con_": 14,
      "int_": 3,
      "fort": 4,
      "ref_": 2,
      "will": 1,
      "attacks": [
        {
          "name": "Mordida",
          "atk_bonus": 4,
          "damage": "1d8+2",
          "damage_types": [
            "physical"
          ],
          "num_attacks": 1,
          "on_hit": null,
          "categoria": "perfurante"
        }
      ],
      "special_abilities": [
        {
          "id": "mordida_corrosiva",
          "name": "Mordida Corrosiva",
          "action_type": "passiva",
          "descricao": "Ao acertar: +1 nível de dano na arma OU armadura metálica do alvo"
        },
        {
          "id": "devorar_metal",
          "name": "Devorar Metal",
          "action_type": "passiva",
          "descricao": "Item a 3 níveis é destruído e o Devorador recupera 1d6 HP"
        },
        {
          "id": "alimentacao_metalica",
          "name": "Alimentação Metálica",
          "action_type": "passiva",
          "descricao": "Gasta a ação para consumir item metálico no chão e recuperar 1d6 HP"
        }
      ],
      "immunities": [
        "cegueira",
        "escuridao"
      ],
      "weaknesses": [
        {
          "type": "lightning",
          "bonus_flat": 2,
          "descricao": "Corpo condutor: +2 de dano de eletricidade"
        }
      ],
      "resistances": [
        {
          "type": "physical",
          "reduction": 2
        }
      ],
      "loot_table": {
        "1-100": {
          "tipo": "gold",
          "valor": "1d6"
        }
      },
      "ai_type": "devorador_metal",
      "undead": false,
      "subtipo": "raca_padrao",
      "percepcao": 12
    },
    {
      "type": "bugbear_sombras",
      "name": "Bugbear — Bicho-Papão das Sombras",
      "emoji": "😈",
      "boss": false,
      "tier": 2,
      "cr": 2,
      "hp": 30,
      "ac": 14,
      "movement": 6,
      "vision_base": 0,
      "size": [
        1,
        1
      ],
      "porte": "medio",
      "image": "bugbear",
      "portrait": "bugbear_das_sombras",
      "str_": 16,
      "dex": 16,
      "con_": 12,
      "int_": 8,
      "fort": 4,
      "ref_": 5,
      "will": 2,
      "attacks": [
        {
          "name": "Garras",
          "atk_bonus": 6,
          "damage": "1d6+3",
          "damage_types": [
            "physical"
          ],
          "num_attacks": 2,
          "on_hit": null,
          "categoria": "cortante"
        },
        {
          "name": "Mordida",
          "atk_bonus": 6,
          "damage": "1d8+3",
          "damage_types": [
            "physical"
          ],
          "num_attacks": 1,
          "on_hit": null,
          "categoria": "perfurante"
        }
      ],
      "special_abilities": [
        {
          "id": "manto_escuridao",
          "name": "Manto de Escuridão",
          "action_type": "magia",
          "uses_per_combat": 1,
          "circulo": 1,
          "descricao": "Cria uma área de escuridão centrada em si (1x por combate)"
        },
        {
          "id": "ataque_das_sombras",
          "name": "Ataque das Sombras",
          "action_type": "passiva",
          "descricao": "Se o alvo não o enxerga (bugbear oculto OU alvo na escuridão sem visão no escuro): +2 ataque e +1d6 de dano em TODOS os ataques"
        },
        {
          "id": "cacador_das_trevas",
          "name": "Caçador das Trevas",
          "action_type": "passiva",
          "descricao": "Em área escura: +2 CA, +1 ataque e sempre pode usar Ataque das Sombras"
        },
        {
          "id": "desaparecer_nas_sombras",
          "name": "Desaparecer nas Sombras",
          "action_type": "acao_livre",
          "cooldown_turns": 5,
          "descricao": "Só na escuridão (após Manto): fica oculto (imune a ataques à distância; corpo a corpo -4), move até 3, até o início do próximo turno"
        },
        {
          "id": "visao_perfeita_escuro",
          "name": "Visão no Escuro",
          "action_type": "passiva",
          "descricao": "Enxerga perfeitamente no escuro — não sofre penalidades nas trevas"
        }
      ],
      "immunities": [],
      "weaknesses": [
        {
          "type": "fire",
          "multiplier": 2,
          "descricao": "Criatura das sombras: sofre dano dobrado de fogo"
        },
        {
          "type": "holy",
          "multiplier": 2,
          "descricao": "Criatura das sombras: sofre dano dobrado de efeitos sagrados/luz"
        },
        {
          "type": "luz_direta",
          "atk_penalty": -2,
          "descricao": "Sob luz direta: -2 em ataques"
        }
      ],
      "loot_table": {
        "1-57": null,
        "58-60": {
          "tipo": "instrumento_aleatorio"
        },
        "61-85": {
          "tipo": "gold",
          "valor": 2
        },
        "86-95": {
          "tipo": "gold",
          "valor": 4
        },
        "96-98": {
          "tipo": "scroll",
          "magia_id": "manto_escuridao"
        },
        "99-100": {
          "tipo": "item",
          "id": "vela_escuridao"
        }
      },
      "ai_type": "bugbear_sombras",
      "undead": false,
      "subtipo": "raca_padrao",
      "darkvision_range": 99,
      "percepcao": 13
    },
    {
      "type": "ogro_clava",
      "name": "Ogro de Clava",
      "emoji": "🧌",
      "boss": false,
      "tier": 2,
      "cr": 2,
      "hp": 41,
      "ac": 14,
      "movement": 6,
      "vision_base": 0,
      "size": [
        1,
        1
      ],
      "porte": "grande",
      "image": "ogroClava",
      "portrait": "ogro_clava",
      "str_": 20,
      "dex": 8,
      "con_": 17,
      "int_": 6,
      "fort": 5,
      "ref_": 1,
      "will": 0,
      "attacks": [
        {
          "name": "Clava Pesada",
          "atk_bonus": 6,
          "damage": "1d12+4",
          "damage_types": [
            "physical"
          ],
          "num_attacks": 1,
          "on_hit": null,
          "categoria": "contundente"
        }
      ],
      "special_abilities": [
        {
          "id": "golpe_brutal",
          "name": "Golpe Brutal",
          "action_type": "ataque",
          "cooldown_turns": 3,
          "descricao": "+2 de dano ao ataque (recarga 3 rodadas); usado para finalizar"
        },
        {
          "id": "forca_descomunal",
          "name": "Força Descomunal",
          "action_type": "ataque",
          "cooldown_turns": 4,
          "save": "fortitude",
          "dc": 10,
          "descricao": "Ataque normal; se acertar, Fortitude CD 10 ou atordoado (perde a próxima rodada). Recarga 4 rodadas"
        },
        {
          "id": "vulnerabilidade",
          "name": "Vulnerabilidade",
          "action_type": "passiva",
          "saves": [
            "vontade"
          ],
          "penalty": 2,
          "descricao": "-2 em testes de Vontade"
        },
        {
          "id": "lento_previsivel",
          "name": "Lento e Previsível",
          "action_type": "passiva",
          "descricao": "Se errar um ataque: -2 de CA até o próximo turno"
        }
      ],
      "immunities": [],
      "weaknesses": [
        {
          "type": "save_penalty",
          "saves": [
            "vontade"
          ],
          "bonus_flat": -2,
          "vulnerabilidade": true,
          "descricao": "Vulnerabilidade: -2 em testes de Vontade"
        }
      ],
      "loot_table": {
        "1-100": null
      },
      "gold_range": [
        4,
        10
      ],
      "ai_type": "ogro",
      "undead": false,
      "subtipo": "raca_padrao",
      "percepcao": 12
    },
    {
      "type": "ogro_lanca",
      "name": "Ogro de Lança",
      "emoji": "🧌",
      "boss": false,
      "tier": 2,
      "cr": 2,
      "hp": 38,
      "ac": 14,
      "movement": 6,
      "vision_base": 0,
      "size": [
        1,
        1
      ],
      "porte": "grande",
      "image": "ogroLanca",
      "portrait": "ogro_lanca",
      "str_": 19,
      "dex": 8,
      "con_": 17,
      "int_": 6,
      "fort": 5,
      "ref_": 1,
      "will": 0,
      "attacks": [
        {
          "name": "Lança Grande",
          "atk_bonus": 6,
          "damage": "1d10+4",
          "damage_types": [
            "physical"
          ],
          "num_attacks": 1,
          "on_hit": null,
          "categoria": "perfurante"
        }
      ],
      "special_abilities": [
        {
          "id": "golpe_brutal",
          "name": "Golpe Brutal",
          "action_type": "ataque",
          "cooldown_turns": 3,
          "descricao": "+2 de dano ao ataque (recarga 3 rodadas); usado para finalizar"
        },
        {
          "id": "forca_descomunal",
          "name": "Força Descomunal",
          "action_type": "ataque",
          "cooldown_turns": 4,
          "save": "fortitude",
          "dc": 10,
          "descricao": "Ataque normal; se acertar, Fortitude CD 10 ou atordoado (perde a próxima rodada). Recarga 4 rodadas"
        },
        {
          "id": "vulnerabilidade",
          "name": "Vulnerabilidade",
          "action_type": "passiva",
          "saves": [
            "vontade"
          ],
          "penalty": 2,
          "descricao": "-2 em testes de Vontade"
        },
        {
          "id": "lento_previsivel",
          "name": "Lento e Previsível",
          "action_type": "passiva",
          "descricao": "Se errar um ataque: -2 de CA até o próximo turno"
        }
      ],
      "immunities": [],
      "weaknesses": [
        {
          "type": "save_penalty",
          "saves": [
            "vontade"
          ],
          "bonus_flat": -2,
          "vulnerabilidade": true,
          "descricao": "Vulnerabilidade: -2 em testes de Vontade"
        }
      ],
      "loot_table": {
        "1-100": null
      },
      "gold_range": [
        2,
        4
      ],
      "ai_type": "ogro",
      "undead": false,
      "subtipo": "raca_padrao",
      "percepcao": 12
    },
    {
      "type": "elemental_fogo",
      "name": "Elemental de Fogo",
      "emoji": "🔥",
      "boss": false,
      "tier": 3,
      "cr": 3,
      "hp": 32,
      "ac": 13,
      "movement": 6,
      "vision_base": 0,
      "size": [
        1,
        1
      ],
      "porte": "medio",
      "image": "elemental_fogo",
      "portrait": "elemental_fogo_retrato",
      "str_": 14,
      "dex": 14,
      "con_": 14,
      "int_": 2,
      "fort": 4,
      "ref_": 4,
      "will": -4,
      "attacks": [
        {
          "name": "Chama",
          "atk_bonus": 5,
          "damage": "1d10+3",
          "damage_types": [
            "fire"
          ],
          "num_attacks": 1,
          "on_hit": null,
          "categoria": "fogo",
          "ignora_resistencia_leve_fogo": true
        }
      ],
      "special_abilities": [
        {
          "id": "corpo_energetico",
          "name": "Corpo Energético",
          "action_type": "passiva",
          "damage": "1d4",
          "damage_types": [
            "fire"
          ],
          "descricao": "Pode atravessar um quadrado ocupado, causa 1d4 de fogo ao ocupante e termina em uma casa livre."
        },
        {
          "id": "dano_retaliacao",
          "name": "Dano de Retaliação",
          "action_type": "passiva",
          "damage": "1d6",
          "damage_types": [
            "fire"
          ],
          "descricao": "Quem acertar a criatura com um ataque corpo a corpo sofre 1d6 de dano de fogo."
        },
        {
          "id": "morte_explosiva",
          "name": "Morte Explosiva",
          "action_type": "passiva",
          "damage": "4d6",
          "damage_types": [
            "fire"
          ],
          "radius": 1,
          "save": "reflexos",
          "dc": 13,
          "duration": 2,
          "tick_damage": "1d6",
          "descricao": "Ao morrer, explode em raio 1: 4d6 de fogo; Reflexos CD 13 reduz a metade. Chamas persistem por 2 rodadas."
        },
        {
          "id": "intensidade",
          "name": "Intensidade",
          "action_type": "passiva",
          "descricao": "As chamas ignoram reduções leves de dano de fogo (não ignora resistência à metade)."
        }
      ],
      "immunities": [
        "fire"
      ],
      "weaknesses": [
        {
          "type": "cold",
          "multiplier": 1.5,
          "descricao": "Gelo causa 1,5× de dano."
        }
      ],
      "loot_table": {
        "1-55": null,
        "56-85": {
          "tipo": "gold",
          "valor": 3
        },
        "86-100": {
          "tipo": "gold",
          "valor": 6
        }
      },
      "ai_type": "agressivo",
      "undead": false,
      "subtipo": "construto",
      "percepcao": 12
    },
    {
      "type": "elemental_gelo",
      "name": "Elemental de Gelo",
      "emoji": "❄️",
      "boss": false,
      "tier": 3,
      "cr": 3,
      "hp": 36,
      "ac": 16,
      "natural_armor": 6,
      "movement": 5,
      "movement_exception": true,
      "vision_base": 0,
      "size": [
        1,
        1
      ],
      "porte": "medio",
      "image": "elemental_gelo",
      "portrait": "elemental_gelo_retrato",
      "caster_level": 2,
      "str_": 16,
      "dex": 10,
      "con_": 18,
      "int_": 2,
      "fort": 4,
      "ref_": 0,
      "will": -4,
      "attacks": [
        {
          "name": "Garra Congelante",
          "atk_bonus": 5,
          "damage": "1d10",
          "damage_types": [
            "cold"
          ],
          "num_attacks": 1,
          "attack_attribute": "str_",
          "apply_attribute_damage": true,
          "attribute_mod_base": 3,
          "base_attack_bonus": 2,
          "on_hit": null,
          "on_hit_effect": "congelamento_progressivo"
        }
      ],
      "special_abilities": [
        {
          "id": "congelamento_progressivo",
          "name": "Congelamento Progressivo",
          "action_type": "passiva",
          "descricao": "Ao acertar, reduz o movimento em 1 por 2 turnos; acumula até –3 e renova a duração."
        },
        {
          "id": "nucleo_frio",
          "name": "Núcleo Frio",
          "action_type": "passiva",
          "descricao": "Reduz em 2 todo dano recebido, exceto fogo."
        },
        {
          "id": "raio_congelante",
          "name": "Raio Congelante",
          "action_type": "magia",
          "cooldown_turns": 6,
          "circulo": 1,
          "descricao": "Conjurador nível 2. Dano de 3d4 sem teste de resistência; Fortitude apenas para evitar a paralisia. Recarga 6 rodadas."
        }
      ],
      "monster_spells": [
        {
          "id": "raio_congelante",
          "limit_mode": "cooldown",
          "cooldown_turns": 6
        }
      ],
      "immunities": [
        "cold"
      ],
      "weaknesses": [
        {
          "type": "fire",
          "multiplier": 1.5,
          "descricao": "Fogo causa 1,5× de dano."
        }
      ],
      "resistances": [
        {
          "type": "physical",
          "reduction": 3
        },
        {
          "type": "all_except",
          "exclude": [
            "fire"
          ],
          "reduction": 2
        }
      ],
      "loot_table": {
        "1-100": {
          "tipo": "gold",
          "valor": "2d6"
        }
      },
      "ai_type": "agressivo",
      "undead": false,
      "subtipo": "construto",
      "percepcao": 11
    },
    {
      "type": "elemental_pedra",
      "name": "Elemental de Pedra",
      "emoji": "🪨",
      "boss": false,
      "tier": 3,
      "cr": 3,
      "hp": 44,
      "ac": 16,
      "natural_armor": 7,
      "movement": 4,
      "movement_exception": true,
      "vision_base": 0,
      "size": [
        1,
        1
      ],
      "porte": "medio",
      "image": "elemental_pedra",
      "portrait": "elemental_pedra_retrato",
      "str_": 18,
      "dex": 8,
      "con_": 20,
      "int_": 1,
      "fort": 5,
      "ref_": -1,
      "will": -5,
      "attacks": [
        {
          "name": "Golpe de Rocha",
          "atk_bonus": 6,
          "damage": "1d12",
          "damage_types": [
            "physical"
          ],
          "num_attacks": 1,
          "attack_attribute": "str_",
          "apply_attribute_damage": true,
          "attribute_mod_base": 4,
          "base_attack_bonus": 2,
          "on_hit": null
        }
      ],
      "special_abilities": [
        {
          "id": "impacto_devastador",
          "name": "Impacto Devastador",
          "action_type": "passiva",
          "descricao": "Se não se mover no turno, causa +4 de dano."
        },
        {
          "id": "inabalavel",
          "name": "Inabalável",
          "action_type": "passiva",
          "descricao": "Não pode ser imobilizado por redes, cola ou efeitos equivalentes."
        }
      ],
      "immunities": [],
      "weaknesses": [
        {
          "type": "physical",
          "categoria": "contundente",
          "bonus_flat": 2,
          "ignora_reducao": true,
          "descricao": "Dano contundente ignora reduções e causa +2 de dano."
        }
      ],
      "resistances": [
        {
          "type": "physical",
          "reduction": 4
        }
      ],
      "loot_table": {
        "1-100": {
          "tipo": "gold",
          "valor": "2d6"
        }
      },
      "ai_type": "agressivo",
      "undead": false,
      "subtipo": "construto",
      "percepcao": 10
    },
    {
      "type": "elemental_eletrico",
      "name": "Elemental Elétrico",
      "emoji": "⚡",
      "boss": false,
      "tier": 3,
      "cr": 3,
      "hp": 32,
      "ac": 15,
      "natural_armor": 0,
      "movement": 6,
      "vision_base": 0,
      "size": [
        1,
        1
      ],
      "porte": "medio",
      "image": "elemental_eletrico",
      "portrait": "elemental_eletrico_retrato",
      "caster_level": 3,
      "str_": 10,
      "dex": 18,
      "con_": 12,
      "int_": 3,
      "fort": 1,
      "ref_": 4,
      "will": -4,
      "attacks": [
        {
          "name": "Raio",
          "atk_bonus": 6,
          "damage": "1d10",
          "damage_types": [
            "lightning"
          ],
          "num_attacks": 1,
          "range": 4,
          "range_shape": "orthogonal",
          "attack_attribute": "dex",
          "apply_attribute_damage": true,
          "attribute_mod_base": 4,
          "base_attack_bonus": 2,
          "on_hit": null
        }
      ],
      "special_abilities": [
        {
          "id": "corpo_energetico",
          "name": "Corpo Energético",
          "action_type": "passiva",
          "damage": "1d4",
          "damage_types": [
            "lightning"
          ],
          "descricao": "Pode atravessar um quadrado ocupado, causa 1d4 de eletricidade ao ocupante e termina em uma casa livre."
        },
        {
          "id": "dano_retaliacao",
          "name": "Dano de Retaliação",
          "action_type": "passiva",
          "damage": "1d8",
          "damage_types": [
            "lightning"
          ],
          "descricao": "Quem acertar a criatura com um ataque corpo a corpo sofre 1d8 de dano de eletricidade."
        },
        {
          "id": "sobrecarga",
          "name": "Sobrecarga",
          "action_type": "passiva",
          "descricao": "Ao acertar o mesmo alvo na rodada seguinte, causa +1d4 de eletricidade."
        },
        {
          "id": "salto_eletrico",
          "name": "Condução Elétrica",
          "action_type": "passiva",
          "descricao": "Ignora a CA concedida por armaduras de metal."
        },
        {
          "id": "relampago",
          "name": "Relâmpago",
          "action_type": "magia",
          "cooldown_turns": 6,
          "circulo": 1,
          "descricao": "Conjurador nível 3. Linha reta de 6 casas, 3d6 por impacto; Reflexos reduz à metade e a descarga ricocheteia de volta. Recarga 6 rodadas."
        }
      ],
      "monster_spells": [
        {
          "id": "relampago",
          "limit_mode": "cooldown",
          "cooldown_turns": 6
        }
      ],
      "immunities": [
        "lightning"
      ],
      "weaknesses": [
        {
          "type": "physical",
          "categoria": "contundente",
          "bonus_flat": 4,
          "descricao": "Pedra (dano contundente) causa +4 de dano."
        },
        {
          "type": "cold",
          "bonus_flat": 2,
          "descricao": "Água (tratada como frio) causa +2 de dano."
        }
      ],
      "resistances": [
        {
          "type": "physical",
          "reduction": 2
        }
      ],
      "loot_table": {
        "1-100": {
          "tipo": "gold",
          "valor": "2d6"
        }
      },
      "ai_type": "agressivo",
      "undead": false,
      "subtipo": "construto",
      "percepcao": 13
    },
    {
      "type": "elemental_ar",
      "name": "Elemental de Ar",
      "emoji": "🌪️",
      "boss": false,
      "tier": 3,
      "cr": 3,
      "hp": 32,
      "ac": 15,
      "natural_armor": 0,
      "movement": 6,
      "vision_base": 0,
      "size": [
        1,
        1
      ],
      "porte": "medio",
      "image": "elemental_ar",
      "portrait": "elemental_ar_retrato",
      "str_": 10,
      "dex": 20,
      "con_": 12,
      "int_": 3,
      "fort": 1,
      "ref_": 5,
      "will": -4,
      "attacks": [
        {
          "name": "Rajada de Vento",
          "atk_bonus": 6,
          "damage": "1d8",
          "damage_types": [
            "physical"
          ],
          "num_attacks": 1,
          "range": 2,
          "attack_attribute": "dex",
          "apply_attribute_damage": true,
          "attribute_mod_base": 5,
          "base_attack_bonus": 1,
          "on_hit": null,
          "on_hit_effect": "golpe_vento"
        }
      ],
      "special_abilities": [
        {
          "id": "corpo_intangivel",
          "name": "Corpo Intangível",
          "action_type": "passiva",
          "descricao": "Não sofre dano de armas físicas."
        },
        {
          "id": "golpe_vento",
          "name": "Golpe de Vento",
          "action_type": "passiva",
          "descricao": "Ao acertar, empurra o alvo em 1 quadrado."
        },
        {
          "id": "velocidade_vento",
          "name": "Velocidade do Vento",
          "action_type": "passiva",
          "descricao": "Atravessa quadrados ocupados, mas deve terminar o movimento em uma casa livre."
        },
        {
          "id": "voo",
          "name": "Voo",
          "action_type": "passiva",
          "descricao": "Move-se no ar na altura 2; ataques à distância consideram a diferença vertical."
        },
        {
          "id": "turbilhao",
          "name": "Turbilhão",
          "action_type": "acao",
          "cooldown_turns": 2,
          "damage": "1d8",
          "radius": 1,
          "dc": 13,
          "save": "reflexos",
          "descricao": "Área de 1 quadrado: 1d8; Reflexos CD 13. Falha perde a próxima ação; sucesso perde o movimento."
        }
      ],
      "immunities": [
        "physical",
        "paralisia",
        "agarramento",
        "poison"
      ],
      "weaknesses": [
        {
          "type": "fire",
          "multiplier": 2,
          "descricao": "Fogo causa dano dobrado."
        }
      ],
      "loot_table": {
        "1-100": {
          "tipo": "gold",
          "valor": "2d6"
        }
      },
      "ai_type": "agressivo",
      "undead": false,
      "subtipo": "construto",
      "voo": true,
      "altura_inicial": 2,
      "altura_max": 10,
      "pode_alterar_altura": true,
      "custo_mov_altura": 1,
      "ignora_obstaculos_voo": false,
      "percepcao": 13
    },
    {
      "type": "elemental_agua",
      "name": "Elemental de Água",
      "emoji": "🌊",
      "boss": false,
      "tier": 3,
      "cr": 3,
      "hp": 42,
      "ac": 15,
      "natural_armor": 3,
      "movement": 6,
      "vision_base": 0,
      "size": [
        1,
        1
      ],
      "porte": "medio",
      "image": "elemental_agua",
      "portrait": "elemental_agua_retrato",
      "str_": 14,
      "dex": 12,
      "con_": 16,
      "int_": 2,
      "fort": 3,
      "ref_": 1,
      "will": -4,
      "attacks": [
        {
          "name": "Golpe de Água",
          "atk_bonus": 5,
          "damage": "1d10",
          "damage_types": [
            "water"
          ],
          "num_attacks": 1,
          "attack_attribute": "str_",
          "apply_attribute_damage": true,
          "attribute_mod_base": 2,
          "base_attack_bonus": 3,
          "on_hit": null
        }
      ],
      "special_abilities": [
        {
          "id": "corpo_fluido",
          "name": "Corpo Fluido",
          "action_type": "passiva",
          "descricao": "Sofre metade do dano de armas físicas."
        },
        {
          "id": "onda_envolvente",
          "name": "Onda Envolvente / Afogar",
          "action_type": "passiva",
          "damage": "1d6",
          "dc": 12,
          "escape_saves": [
            "fortitude"
          ],
          "descricao": "Ao acertar, prende uma criatura média; presa sofre 1d6 de água por rodada e testa FOR CD 12 para escapar. Sobre Água/Água Profunda, sofre +1d6 por rodada."
        },
        {
          "id": "mare_viva",
          "name": "Maré Viva",
          "action_type": "passiva",
          "descricao": "No início do turno, recupera 1d6 HP se estiver sobre ou adjacente a Água/Água Profunda."
        },
        {
          "id": "solidificar_frio",
          "name": "Solidificar",
          "action_type": "passiva",
          "descricao": "Frio em 2 rodadas consecutivas remove a resistência física por 2 rodadas."
        }
      ],
      "immunities": [],
      "weaknesses": [
        {
          "type": "lightning",
          "multiplier": 2,
          "descricao": "Eletricidade causa dano dobrado."
        }
      ],
      "resistances": [
        {
          "type": "physical",
          "mode": "half"
        },
        {
          "type": "fire",
          "mode": "half"
        }
      ],
      "loot_table": {
        "1-100": {
          "tipo": "gold",
          "valor": "2d6"
        }
      },
      "ai_type": "agressivo",
      "undead": false,
      "subtipo": "construto",
      "percepcao": 12
    },
    {
      "type": "lobisomem",
      "name": "Lobisomem",
      "emoji": "🐺",
      "boss": false,
      "tier": 3,
      "cr": 3,
      "hp": 31,
      "ac": 17,
      "natural_armor": 4,
      "movement": 6,
      "vision_base": 0,
      "size": [
        1,
        1
      ],
      "porte": "medio",
      "image": "lobisomem",
      "portrait": "lobisomem_retrato",
      "str_": 18,
      "dex": 16,
      "con_": 16,
      "int_": 10,
      "fort": 6,
      "ref_": 5,
      "will": 3,
      "attacks": [
        {
          "name": "Garras",
          "atk_bonus": 6,
          "damage": "1d4",
          "damage_types": [
            "physical"
          ],
          "num_attacks": 2,
          "attack_attribute": "str_",
          "apply_attribute_damage": true,
          "attribute_mod_base": 4,
          "base_attack_bonus": 2,
          "on_hit": null
        },
        {
          "name": "Mordida",
          "atk_bonus": 4,
          "damage": "1d6",
          "damage_types": [
            "physical"
          ],
          "num_attacks": 1,
          "attack_attribute": "str_",
          "apply_attribute_damage": true,
          "attribute_mod_base": 4,
          "base_attack_bonus": 0,
          "on_hit": null
        }
      ],
      "special_abilities": [
        {
          "id": "olfato_agucado",
          "name": "Olfato Aguçado",
          "action_type": "passiva",
          "descricao": "Detecta invisíveis e impede ocultação."
        },
        {
          "id": "pele_amaldicoada",
          "name": "Pele Amaldiçoada",
          "action_type": "passiva",
          "descricao": "Armas não mágicas e sem prata causam metade do dano."
        },
        {
          "id": "regeneracao_lobisomem",
          "name": "Regeneração",
          "action_type": "passiva",
          "descricao": "Recupera 2 HP no início do turno, exceto após dano mágico ou de prata."
        },
        {
          "id": "furia_bestial_lobisomem",
          "name": "Fúria Bestial",
          "action_type": "passiva",
          "descricao": "Com 12 HP ou menos: +2 ataque e dano."
        }
      ],
      "immunities": [],
      "weaknesses": [
        {
          "type": "silver",
          "multiplier": 2,
          "descricao": "Prata causa dano dobrado e bloqueia regeneração."
        }
      ],
      "resistances": [],
      "loot_table": {},
      "loot_drops": [
        {
          "kind": "gold",
          "amount": 10,
          "chance": 30
        },
        {
          "kind": "gold",
          "amount": 15,
          "chance": 30
        },
        {
          "kind": "gold",
          "amount": 20,
          "chance": 25
        },
        {
          "kind": "gold",
          "amount": 35,
          "chance": 15
        },
        {
          "kind": "gold",
          "amount": 50,
          "chance": 5
        }
      ],
      "ai_type": "agressivo",
      "undead": false,
      "subtipo": "raca_padrao",
      "percepcao": 13
    },
    {
      "type": "lobisomem_alfa",
      "name": "Lobisomem Alfa",
      "emoji": "🐺",
      "boss": false,
      "tier": 6,
      "cr": 6,
      "hp": 85,
      "ac": 19,
      "natural_armor": 6,
      "movement": 6,
      "vision_base": 0,
      "size": [
        1,
        1
      ],
      "porte": "medio",
      "image": "lobisomem_alfa",
      "portrait": "lobisomem_alfa_retrato",
      "str_": 20,
      "dex": 16,
      "con_": 18,
      "int_": 10,
      "fort": 8,
      "ref_": 6,
      "will": 4,
      "attacks": [
        {
          "name": "Garras",
          "atk_bonus": 8,
          "damage": "2d6+5",
          "damage_types": [
            "physical"
          ],
          "num_attacks": 2,
          "categoria": "cortante"
        },
        {
          "name": "Mordida",
          "atk_bonus": 8,
          "damage": "2d8+5",
          "damage_types": [
            "physical"
          ],
          "num_attacks": 1,
          "categoria": "perfurante"
        }
      ],
      "special_abilities": [
        {
          "id": "olfato_agucado",
          "name": "Olfato Aguçado",
          "action_type": "passiva",
          "descricao": "Detecta heróis invisíveis e ocultos."
        },
        {
          "id": "pele_amaldicoada",
          "name": "Pele Amaldiçoada",
          "action_type": "passiva",
          "descricao": "Armas não mágicas e sem prata causam metade do dano; prata causa dano dobrado."
        },
        {
          "id": "regeneracao_lobisomem_alfa",
          "name": "Regeneração Alfa",
          "action_type": "passiva",
          "amount": 5,
          "descricao": "Recupera 5 PV por turno e pode voltar com 1 PV ao cair, salvo morte definitiva por prata ou fogo."
        }
      ],
      "immunities": [],
      "weaknesses": [
        {
          "type": "silver",
          "multiplier": 2,
          "descricao": "Prata causa dano dobrado; um golpe letal de prata impede o retorno."
        }
      ],
      "resistances": [],
      "loot_table": {},
      "loot_drops": [
        {
          "kind": "gold",
          "amount": 10,
          "chance": 30
        },
        {
          "kind": "gold",
          "amount": 15,
          "chance": 30
        },
        {
          "kind": "gold",
          "amount": 20,
          "chance": 25
        },
        {
          "kind": "gold",
          "amount": 35,
          "chance": 15
        },
        {
          "kind": "gold",
          "amount": 50,
          "chance": 5
        }
      ],
      "ai_type": "agressivo",
      "undead": false,
      "subtipo": "raca_padrao",
      "percepcao": 13
    },
    {
      "type": "escravo_vampirico",
      "name": "Escravo Vampírico",
      "emoji": "🧛",
      "boss": false,
      "tier": 3,
      "cr": 3,
      "hp": 18,
      "ac": 12,
      "movement": 6,
      "vision_base": 0,
      "size": [
        1,
        1
      ],
      "porte": "medio",
      "image": "cria_vampirica",
      "portrait": "cria_vampirica_retrato",
      "str_": 14,
      "dex": 14,
      "con_": 10,
      "int_": 6,
      "fort": 2,
      "ref_": 4,
      "will": 4,
      "attacks": [
        {
          "name": "Espada Curta",
          "atk_bonus": 4,
          "damage": "1d6+2",
          "damage_types": [
            "physical"
          ],
          "num_attacks": 1
        },
        {
          "name": "Mordida",
          "atk_bonus": 3,
          "damage": "1d4+2",
          "damage_types": [
            "physical"
          ],
          "num_attacks": 1
        }
      ],
      "special_abilities": [
        {
          "id": "reducao_vampirica",
          "name": "Redução de Dano 5",
          "action_type": "passiva",
          "descricao": "Reduz em 5 o dano físico de armas comuns. Prata, armas mágicas e dano sem arma ignoram a redução."
        },
        {
          "id": "cura_acelerada_vampirica",
          "name": "Cura Acelerada",
          "action_type": "passiva",
          "descricao": "Recupera 5 PV no início do turno. Sofrer dano de fogo ou sagrado bloqueia a próxima cura."
        },
        {
          "id": "drenar_vida",
          "name": "Drenar Vida",
          "action_type": "passiva",
          "descricao": "A Mordida cura o vampiro pelos PV efetivamente retirados do alvo."
        },
        {
          "id": "ressurreicao_vampirica",
          "name": "Ressurreição Vampírica",
          "action_type": "passiva",
          "descricao": "Volta uma vez com metade dos PV após 1d4 rodadas. Um golpe letal sagrado impede o retorno."
        }
      ],
      "immunities": [
        "poison",
        "sono"
      ],
      "weaknesses": [
        {
          "type": "fire",
          "multiplier": 1.5
        },
        {
          "type": "holy",
          "multiplier": 2
        }
      ],
      "resistances": [
        {
          "type": "physical",
          "reduction": 5
        }
      ],
      "loot_drops": [
        {
          "kind": "item",
          "item_id": "pocao_cura",
          "chance": 25
        }
      ],
      "ai_type": "agressivo",
      "undead": true,
      "subtipo": "morto_vivo",
      "percepcao": 13
    },
    {
      "type": "vampiro_jovem",
      "name": "Vampiro Jovem",
      "emoji": "🧛",
      "boss": false,
      "tier": 5,
      "cr": 5,
      "hp": 28,
      "ac": 14,
      "movement": 6,
      "vision_base": 0,
      "size": [
        1,
        1
      ],
      "porte": "medio",
      "image": "vampiro",
      "portrait": "vampiro_retrato",
      "str_": 16,
      "dex": 18,
      "con_": 10,
      "int_": 12,
      "fort": 4,
      "ref_": 6,
      "will": 5,
      "attacks": [
        {
          "name": "Espada Longa",
          "atk_bonus": 6,
          "damage": "1d8+3",
          "damage_types": [
            "physical"
          ],
          "num_attacks": 1
        },
        {
          "name": "Mordida",
          "atk_bonus": 5,
          "damage": "1d6+3",
          "damage_types": [
            "physical"
          ],
          "num_attacks": 1
        }
      ],
      "special_abilities": [
        {
          "id": "reducao_vampirica",
          "name": "Redução de Dano 5",
          "action_type": "passiva",
          "descricao": "Reduz em 5 o dano físico de armas comuns. Prata, armas mágicas e dano sem arma ignoram a redução."
        },
        {
          "id": "cura_acelerada_vampirica",
          "name": "Cura Acelerada",
          "action_type": "passiva",
          "descricao": "Recupera 5 PV no início do turno. Sofrer dano de fogo ou sagrado bloqueia a próxima cura."
        },
        {
          "id": "drenar_vida",
          "name": "Drenar Vida",
          "action_type": "passiva",
          "descricao": "A Mordida cura o vampiro pelos PV efetivamente retirados do alvo."
        },
        {
          "id": "encantar_vampirico",
          "name": "Encantar",
          "action_type": "acao",
          "dc": 12,
          "cooldown_turns": 3,
          "descricao": "Um herói visível em até 4 casas testa Vontade (CD 12). Se falhar, gasta a próxima ação principal tentando atacar um aliado. Recarga: 3 rodadas."
        },
        {
          "id": "ressurreicao_vampirica",
          "name": "Ressurreição Vampírica",
          "action_type": "passiva",
          "descricao": "Volta uma vez com metade dos PV após 1d4 rodadas. Um golpe letal sagrado impede o retorno."
        }
      ],
      "immunities": [
        "poison",
        "sono"
      ],
      "weaknesses": [
        {
          "type": "fire",
          "multiplier": 1.5
        },
        {
          "type": "holy",
          "multiplier": 2
        }
      ],
      "resistances": [
        {
          "type": "physical",
          "reduction": 5
        }
      ],
      "ai_type": "agressivo",
      "undead": true,
      "subtipo": "morto_vivo",
      "percepcao": 14
    },
    {
      "type": "vampiro_anciao",
      "name": "Vampiro Ancião",
      "emoji": "🧛",
      "boss": false,
      "tier": 7,
      "cr": 7,
      "hp": 42,
      "ac": 15,
      "movement": 6,
      "vision_base": 0,
      "size": [
        1,
        1
      ],
      "porte": "medio",
      "image": "mestre_vampiro",
      "portrait": "vampiro_anciao_retrato",
      "str_": 18,
      "dex": 20,
      "con_": 10,
      "int_": 16,
      "fort": 6,
      "ref_": 8,
      "will": 8,
      "attacks": [
        {
          "name": "Espada Bastarda",
          "atk_bonus": 9,
          "damage": "1d10+5",
          "damage_types": [
            "physical"
          ],
          "num_attacks": 1
        },
        {
          "name": "Mordida",
          "atk_bonus": 8,
          "damage": "1d8+5",
          "damage_types": [
            "physical"
          ],
          "num_attacks": 1
        }
      ],
      "special_abilities": [
        {
          "id": "reducao_vampirica",
          "name": "Redução de Dano 5",
          "action_type": "passiva",
          "descricao": "Reduz em 5 o dano físico de armas comuns. Prata, armas mágicas e dano sem arma ignoram a redução."
        },
        {
          "id": "cura_acelerada_vampirica",
          "name": "Cura Acelerada",
          "action_type": "passiva",
          "descricao": "Recupera 5 PV no início do turno. Sofrer dano de fogo ou sagrado bloqueia a próxima cura."
        },
        {
          "id": "drenar_vida",
          "name": "Drenar Vida",
          "action_type": "passiva",
          "descricao": "A Mordida cura o vampiro pelos PV efetivamente retirados do alvo."
        },
        {
          "id": "encantar_area_vampirico",
          "name": "Encantar em Área",
          "action_type": "acao",
          "dc": 13,
          "range": 4,
          "cooldown_turns": 2,
          "descricao": "Heróis visíveis em até 4 casas do vampiro testam Vontade (CD 13). Quem falhar gasta a próxima ação principal tentando atacar um aliado. Recarga: 2 rodadas."
        },
        {
          "id": "comandar_escravos",
          "name": "Comandar Escravos",
          "action_type": "passiva",
          "descricao": "Escravos Vampíricos aliados na mesma sala recebem +1 no ataque e no dano. O bônus não acumula."
        },
        {
          "id": "ressurreicao_vampirica",
          "name": "Ressurreição Vampírica",
          "action_type": "passiva",
          "descricao": "Volta uma vez com metade dos PV após 1d4 rodadas. Um golpe letal sagrado impede o retorno."
        }
      ],
      "immunities": [
        "poison",
        "sono"
      ],
      "weaknesses": [
        {
          "type": "fire",
          "multiplier": 1.5
        },
        {
          "type": "holy",
          "multiplier": 2
        }
      ],
      "resistances": [
        {
          "type": "physical",
          "reduction": 5
        }
      ],
      "ai_type": "agressivo",
      "undead": true,
      "subtipo": "morto_vivo",
      "percepcao": 15
    },
    {
      "type": "lorde_vampiro",
      "name": "Lorde Vampiro",
      "emoji": "👑🧛",
      "boss": true,
      "tier": 9,
      "cr": 9,
      "hp": 60,
      "ac": 16,
      "movement": 6,
      "vision_base": 0,
      "size": [
        1,
        1
      ],
      "porte": "medio",
      "image": "lorde_vampiro",
      "portrait": "lorde_vampiro_retrato",
      "str_": 20,
      "dex": 22,
      "con_": 10,
      "int_": 18,
      "fort": 8,
      "ref_": 10,
      "will": 10,
      "attacks": [
        {
          "name": "Espada Longa Mágica",
          "atk_bonus": 12,
          "damage": "1d8+7",
          "damage_types": [
            "physical"
          ],
          "num_attacks": 1
        },
        {
          "name": "Mordida",
          "atk_bonus": 11,
          "damage": "1d8+7",
          "damage_types": [
            "physical"
          ],
          "num_attacks": 1
        }
      ],
      "special_abilities": [
        {
          "id": "reducao_vampirica",
          "name": "Redução de Dano 5",
          "action_type": "passiva",
          "descricao": "Reduz em 5 o dano físico de armas comuns. Prata, armas mágicas e dano sem arma ignoram a redução."
        },
        {
          "id": "cura_acelerada_vampirica",
          "name": "Cura Acelerada",
          "action_type": "passiva",
          "descricao": "Recupera 5 PV no início do turno. Sofrer dano de fogo ou sagrado bloqueia a próxima cura."
        },
        {
          "id": "drenar_vida",
          "name": "Drenar Vida",
          "action_type": "passiva",
          "descricao": "A Mordida cura o vampiro pelos PV efetivamente retirados do alvo."
        },
        {
          "id": "encantar_supremo_vampirico",
          "name": "Encantar Supremo em Área",
          "action_type": "acao",
          "dc": 14,
          "range": 6,
          "cooldown_turns": 2,
          "descricao": "Heróis visíveis em até 6 casas do vampiro testam Vontade (CD 14). Quem falhar gasta a próxima ação principal tentando atacar um aliado. Recarga: 2 rodadas."
        },
        {
          "id": "comandar_vampiros",
          "name": "Comandar Vampiros",
          "action_type": "passiva",
          "descricao": "Escravos Vampíricos, Jovens e Anciões aliados na mesma sala recebem +1 no ataque e no dano. O bônus não acumula."
        },
        {
          "id": "ressurreicao_vampirica",
          "name": "Ressurreição Vampírica",
          "action_type": "passiva",
          "descricao": "Volta uma vez com metade dos PV após 1d4 rodadas. Um golpe letal sagrado impede o retorno."
        }
      ],
      "immunities": [
        "poison",
        "sono"
      ],
      "weaknesses": [
        {
          "type": "fire",
          "multiplier": 1.5
        },
        {
          "type": "holy",
          "multiplier": 2
        }
      ],
      "resistances": [
        {
          "type": "physical",
          "reduction": 5
        }
      ],
      "ai_type": "agressivo",
      "undead": true,
      "subtipo": "morto_vivo",
      "percepcao": 15
    },
    {
      "type": "bardo_da_caravana",
      "name": "Bardo da Caravana",
      "emoji": "🎻",
      "boss": false,
      "tier": 2,
      "cr": 2,
      "hp": 26,
      "ac": 14,
      "natural_armor": 0,
      "movement": 6,
      "movement_exception": true,
      "vision_base": 0,
      "size": [
        1,
        1
      ],
      "porte": "medio",
      "image": "bardo",
      "portrait": "bardo_da_caravana",
      "base_attack_bonus": 2,
      "str_": 10,
      "dex": 18,
      "con_": 14,
      "int_": 14,
      "fort": 2,
      "ref_": 4,
      "will": 4,
      "random_equipment": {
        "armors": [
          "leather_plate"
        ],
        "weapons": [
          "besta",
          "hand_crossbow",
          "chicote"
        ],
        "instruments": [
          "harpa",
          "tambor",
          "sino",
          "alaude",
          "trompa",
          "lira",
          "flauta",
          "violino",
          "gaita"
        ],
        "instrument_qualities": [
          {
            "id": "padrao",
            "chance": 55
          },
          {
            "id": "refinado",
            "chance": 45
          }
        ],
        "instrument_origins": [
          {
            "id": "humana",
            "chance": 60
          },
          {
            "id": "elfica",
            "chance": 20
          },
          {
            "id": "ana",
            "chance": 20
          }
        ],
        "ammunition": {
          "count": 20,
          "incendiary_chance": {
            "hand_crossbow": 25,
            "besta": 30
          }
        }
      },
      "attacks": [
        {
          "name": "Arma equipada",
          "atk_bonus": 6,
          "damage": "1d4",
          "damage_types": [
            "physical"
          ],
          "num_attacks": 1,
          "attack_attribute": "dex",
          "damage_attribute": "dex",
          "apply_attribute_damage": true,
          "categoria": "perfurante"
        }
      ],
      "special_abilities": [
        {
          "id": "hero_bard_cancao_heroica",
          "name": "Canção Heroica",
          "source": "heroi",
          "uses_per_combat": 1,
          "duration_rounds": 4,
          "action_type": "acao",
          "descricao": "Uma vez por combate, concede +1 em 1d4+1 atributos aos monstros aliados em até 5 casas por 1d4+2 rodadas."
        },
        {
          "id": "bardo_provocacao",
          "name": "Provocação",
          "cooldown_turns": 3,
          "action_type": "acao_bonus",
          "descricao": "Um herói a até 3 casas testa Vontade CD 13 por até 3 turnos; a falha força aproximação e ataque ao bardo."
        },
        {
          "id": "bardo_habilidade_instrumento",
          "name": "Habilidade do Instrumento",
          "cooldown_turns": 3,
          "action_type": "acao",
          "descricao": "Ativa a habilidade do instrumento equipado. Recarga de 3 rodadas."
        }
      ],
      "loot_table": {
        "1-100": null
      },
      "equipment_enabled": true,
      "gold_range": [
        30,
        60
      ],
      "ai_type": "bardo",
      "undead": false,
      "subtipo": "raca_padrao",
      "percepcao": 14
    },
    {
      "type": "ferrao_charcos_jovem",
      "name": "Ferrão dos Charcos Jovem",
      "emoji": "🦂",
      "boss": false,
      "tier": 3,
      "cr": 3,
      "hp": 84,
      "ac": 18,
      "natural_armor": 5,
      "movement": 6,
      "vision_base": 0,
      "size": [
        1,
        1
      ],
      "porte": "grande",
      "image": "ferrao_do_lamacal",
      "portrait": "ferrao_charcos_retrato",
      "str_": 16,
      "dex": 16,
      "con_": 16,
      "int_": 2,
      "fort": 6,
      "ref_": 5,
      "will": -4,
      "attacks": [
        {
          "name": "Garras",
          "atk_bonus": 7,
          "damage": "1d6+4",
          "damage_types": [
            "physical"
          ],
          "num_attacks": 2
        },
        {
          "name": "Tentáculos",
          "atk_bonus": 7,
          "damage": "1d4+2",
          "damage_types": [
            "physical"
          ],
          "num_attacks": 2
        },
        {
          "name": "Mordida",
          "atk_bonus": 7,
          "damage": "1d8+4",
          "damage_types": [
            "physical"
          ],
          "num_attacks": 1
        },
        {
          "name": "Ferrão",
          "atk_bonus": 6,
          "damage": "1d6",
          "damage_types": [
            "physical"
          ],
          "num_attacks": 1
        }
      ],
      "special_abilities": [
        {
          "id": "movimento_aquatico",
          "name": "Movimento Aquático",
          "action_type": "passiva",
          "ignora_pantano": true,
          "descricao": "Move 6 quadrados normalmente em terra, água, água profunda e pântano; ignora a penalidade de movimento do pântano."
        },
        {
          "id": "veneno_charcos",
          "name": "Veneno",
          "action_type": "passiva",
          "attack_index": 3,
          "poison_dc": 15,
          "effect": "perde_movimento",
          "descricao": "Ao acertar o Ferrão, Fortitude CD 15; falha: perde a ação de movimento no próximo turno."
        }
      ],
      "immunities": [],
      "loot_table": {
        "1-100": null
      },
      "ai_type": "agressivo",
      "undead": false,
      "subtipo": "aberracao",
      "percepcao": 12
    },
    {
      "type": "ferrao_charcos_adulto",
      "name": "Ferrão dos Charcos Adulto",
      "emoji": "🦂",
      "boss": false,
      "tier": 5,
      "cr": 5,
      "hp": 124,
      "ac": 20,
      "natural_armor": 7,
      "movement": 6,
      "vision_base": 0,
      "size": [
        1,
        1
      ],
      "porte": "grande",
      "image": "ferrao_do_lamacal",
      "portrait": "ferrao_charcos_retrato",
      "str_": 18,
      "dex": 16,
      "con_": 18,
      "int_": 2,
      "fort": 8,
      "ref_": 5,
      "will": -4,
      "attacks": [
        {
          "name": "Garras",
          "atk_bonus": 9,
          "damage": "1d8+5",
          "damage_types": [
            "physical"
          ],
          "num_attacks": 2
        },
        {
          "name": "Tentáculos",
          "atk_bonus": 9,
          "damage": "1d6+2",
          "damage_types": [
            "physical"
          ],
          "num_attacks": 4
        },
        {
          "name": "Mordida",
          "atk_bonus": 9,
          "damage": "2d6+5",
          "damage_types": [
            "physical"
          ],
          "num_attacks": 1
        },
        {
          "name": "Ferrão",
          "atk_bonus": 9,
          "damage": "1d6+2",
          "damage_types": [
            "physical"
          ],
          "num_attacks": 1
        }
      ],
      "special_abilities": [
        {
          "id": "movimento_aquatico",
          "name": "Movimento Aquático",
          "action_type": "passiva",
          "ignora_pantano": true,
          "descricao": "Move 6 quadrados normalmente em terra, água, água profunda e pântano; ignora a penalidade de movimento do pântano."
        },
        {
          "id": "tentaculos_imobilizar",
          "name": "Tentáculos",
          "action_type": "passiva",
          "attack_index": 1,
          "hits_needed": 2,
          "dc": 17,
          "save": "fortitude",
          "escape_saves": [
            "fortitude"
          ],
          "max_targets": 1,
          "descricao": "Se dois Tentáculos acertarem o mesmo alvo, ele fica Imobilizado. Escape: Fortitude CD 17."
        },
        {
          "id": "constricao_charcos",
          "name": "Constrição",
          "action_type": "passiva",
          "damage": "1d6+5",
          "damage_types": [
            "physical"
          ],
          "descricao": "No início do turno, criaturas Imobilizadas sofrem 1d6+5. Enquanto presas, não podem se afastar."
        },
        {
          "id": "ferrao_paralitico",
          "name": "Ferrão Paralítico",
          "action_type": "passiva",
          "attack_index": 3,
          "dc": 17,
          "save": "fortitude",
          "effect": "perde_movimento",
          "descricao": "Ao acertar o Ferrão, Fortitude CD 17; falha: perde a ação de movimento no próximo turno."
        },
        {
          "id": "nuvem_acida",
          "name": "Nuvem Ácida",
          "action_type": "acao",
          "cooldown_turns": 4,
          "range": 4,
          "radius": 1,
          "duration": 2,
          "initial_damage": "2d6",
          "tick_damage": "1d6",
          "damage_types": [
            "acid"
          ],
          "descricao": "Recarga 4 rodadas. Centro no alvo; raio 1. Causa 2d6 ao surgir e 1d6 no turno de cada criatura dentro da área."
        }
      ],
      "immunities": [],
      "loot_table": {
        "1-100": null
      },
      "ai_type": "agressivo",
      "undead": false,
      "subtipo": "aberracao",
      "percepcao": 12
    },
    {
      "type": "ferrao_charcos_anciao",
      "name": "Ferrão dos Charcos Ancião",
      "emoji": "🦂",
      "boss": false,
      "tier": 8,
      "cr": 8,
      "hp": 178,
      "ac": 24,
      "natural_armor": 10,
      "movement": 6,
      "vision_base": 0,
      "size": [
        1,
        1
      ],
      "porte": "grande",
      "image": "ferrao_do_lamacal",
      "portrait": "ferrao_charcos_retrato",
      "str_": 22,
      "dex": 18,
      "con_": 22,
      "int_": 2,
      "fort": 11,
      "ref_": 7,
      "will": -4,
      "attacks": [
        {
          "name": "Garras",
          "atk_bonus": 12,
          "damage": "2d6+6",
          "damage_types": [
            "physical"
          ],
          "num_attacks": 2
        },
        {
          "name": "Tentáculos",
          "atk_bonus": 12,
          "damage": "1d8+3",
          "damage_types": [
            "physical"
          ],
          "num_attacks": 6
        },
        {
          "name": "Mordida",
          "atk_bonus": 12,
          "damage": "3d6+6",
          "damage_types": [
            "physical"
          ],
          "num_attacks": 1
        },
        {
          "name": "Ferrões",
          "atk_bonus": 12,
          "damage": "2d6+4",
          "damage_types": [
            "physical"
          ],
          "num_attacks": 2
        }
      ],
      "special_abilities": [
        {
          "id": "movimento_aquatico",
          "name": "Movimento Aquático",
          "action_type": "passiva",
          "ignora_pantano": true,
          "descricao": "Move 6 quadrados normalmente em terra, água, água profunda e pântano; ignora a penalidade de movimento do pântano."
        },
        {
          "id": "tentaculos_imobilizar",
          "name": "Tentáculos",
          "action_type": "passiva",
          "attack_index": 1,
          "hits_needed": 2,
          "dc": 17,
          "save": "fortitude",
          "escape_saves": [
            "fortitude"
          ],
          "max_targets": 2,
          "descricao": "Se dois Tentáculos acertarem o mesmo alvo, ele fica Imobilizado. Pode manter dois alvos. Escape: Fortitude CD 17."
        },
        {
          "id": "constricao_charcos",
          "name": "Constrição",
          "action_type": "passiva",
          "damage": "2d6+8",
          "damage_types": [
            "physical"
          ],
          "descricao": "No início do turno, criaturas Imobilizadas sofrem 2d6+8. Enquanto presas, não podem se afastar."
        },
        {
          "id": "ferrao_paralitico",
          "name": "Ferrão Paralítico",
          "action_type": "passiva",
          "attack_index": 3,
          "dc": 17,
          "save": "fortitude",
          "effect": "perde_movimento",
          "descricao": "Ao acertar o Ferrão, Fortitude CD 17; falha: perde a ação de movimento no próximo turno."
        },
        {
          "id": "nuvem_acida",
          "name": "Nuvem Ácida",
          "action_type": "acao",
          "cooldown_turns": 4,
          "range": 4,
          "radius": 1,
          "duration": 2,
          "initial_damage": "4d6",
          "tick_damage": "1d6",
          "damage_types": [
            "acid"
          ],
          "descricao": "Recarga 4 rodadas. Centro no alvo; raio 1. Causa 4d6 ao surgir e 1d6 no turno de cada criatura dentro da área."
        },
        {
          "id": "predador_implacavel",
          "name": "Predador Implacável",
          "action_type": "passiva",
          "max_targets": 2,
          "descricao": "Pode manter dois inimigos Imobilizados ao mesmo tempo."
        }
      ],
      "immunities": [],
      "loot_table": {
        "1-100": null
      },
      "ai_type": "agressivo",
      "undead": false,
      "subtipo": "aberracao",
      "percepcao": 13
    },
    {
      "type": "tiranossauro_rex",
      "name": "Tiranossauro Rex",
      "emoji": "🦖",
      "boss": false,
      "tier": 8,
      "cr": 8,
      "hp": 189,
      "ac": 23,
      "natural_armor": 13,
      "movement": 8,
      "movement_exception": true,
      "vision_base": 0,
      "percepcao": 14,
      "size": [
        2,
        2
      ],
      "porte": "enorme",
      "image": "tiranossauro_rex",
      "portrait": "tiranossauro_rex_retrato",
      "str_": 25,
      "dex": 10,
      "con_": 19,
      "int_": 2,
      "fort": 10,
      "ref_": 3,
      "will": -1,
      "attacks": [
        {
          "name": "Mordida Esmagadora",
          "atk_bonus": 13,
          "damage": "4d12+7",
          "damage_types": [
            "physical"
          ],
          "categoria": "perfurante",
          "num_attacks": 1,
          "melee": true,
          "reach": 2
        },
        {
          "name": "Caudada",
          "atk_bonus": 13,
          "damage": "3d8+7",
          "damage_types": [
            "physical"
          ],
          "categoria": "contundente",
          "num_attacks": 1,
          "melee": true,
          "reach": 2
        }
      ],
      "special_abilities": [
        {
          "id": "mandibulas_colossais",
          "name": "Mandíbulas Aprisionadoras",
          "action_type": "passiva",
          "attack_index": 0,
          "dc": 17,
          "save": "fortitude",
          "escape_saves": [
            "forca",
            "fortitude"
          ],
          "automatic_damage": "4d12+7",
          "max_targets": 1,
          "descricao": "Ao acertar a Mordida, Fortitude CD 17 ou fica Preso. No início do turno seguinte do Tiranossauro, a presa é sacudida (Sacudida Jurássica)."
        },
        {
          "id": "arrastar",
          "name": "Arrastar",
          "action_type": "passiva",
          "descricao": "A criatura Presa acompanha os movimentos do Tiranossauro, permanecendo adjacente."
        },
        {
          "id": "sacudida_jurassica",
          "name": "Sacudida Jurássica",
          "action_type": "passiva",
          "bite_damage": "4d12+7",
          "extra_damage": "2d6",
          "wall_damage": "2d6",
          "damage_types": [
            "physical"
          ],
          "throw_distance": 4,
          "descricao": "No início do turno do Tiranossauro, a criatura Presa sofre o dano da Mordida (4d12+7) +2d6, é solta e arremessada 4 casas. Se colidir com um obstáculo sólido antes do fim do arremesso, sofre +2d6 de dano físico."
        },
        {
          "id": "cauda_derrubadora",
          "name": "Caudada Derrubadora",
          "action_type": "passiva",
          "attack_index": 1,
          "dc": 16,
          "save": "reflexos",
          "descricao": "Ao acertar a Caudada, Reflexos CD 16 ou fica Derrubado e perde o movimento no próximo turno."
        }
      ],
      "immunities": [],
      "weaknesses": [],
      "resistances": [
        {
          "type": "physical",
          "reduction": 4,
          "common_weapon_only": true
        }
      ],
      "loot_table": {
        "1-100": null
      },
      "ai_type": "tiranossauro_rex",
      "undead": false,
      "subtipo": "animal"
    },
    {
      "type": "tirano_da_mata",
      "name": "Tirano da Mata",
      "emoji": "🦖",
      "boss": false,
      "tier": 7,
      "cr": 7,
      "hp": 120,
      "ac": 22,
      "natural_armor": 9,
      "movement": 6,
      "vision_base": 0,
      "size": [
        2,
        2
      ],
      "porte": "grande",
      "image": "tirano_da_mata",
      "portrait": "tirano_da_mata_retrato",
      "str_": 24,
      "dex": 16,
      "con_": 22,
      "int_": 3,
      "fort": 11,
      "ref_": 5,
      "will": -2,
      "attacks": [
        {
          "name": "Mordida",
          "atk_bonus": 14,
          "damage": "2d10+10",
          "damage_types": [
            "physical"
          ],
          "num_attacks": 1
        },
        {
          "name": "Garras",
          "atk_bonus": 14,
          "damage": "2d6+6",
          "damage_types": [
            "physical"
          ],
          "num_attacks": 2
        },
        {
          "name": "Cauda",
          "atk_bonus": 14,
          "damage": "2d6+6",
          "damage_types": [
            "physical"
          ],
          "num_attacks": 1
        }
      ],
      "special_abilities": [
        {
          "id": "mandibulas_colossais",
          "name": "Mandíbulas Colossais",
          "action_type": "passiva",
          "attack_index": 0,
          "dc": 18,
          "save": "fortitude",
          "escape_saves": [
            "forca",
            "fortitude"
          ],
          "automatic_damage": "2d10+10",
          "max_targets": 1,
          "descricao": "Ao acertar a Mordida, Fortitude CD 18 ou fica Preso. O alvo acompanha o Tirano e sofre a Mordida no início do turno dele."
        },
        {
          "id": "arrastar",
          "name": "Arrastar",
          "action_type": "passiva",
          "descricao": "Uma criatura Presa acompanha todos os movimentos do Tirano, permanecendo adjacente."
        },
        {
          "id": "sacudida_brutal",
          "name": "Sacudida Brutal",
          "action_type": "acao",
          "cooldown_turns": 5,
          "damage": "4d6",
          "damage_types": [
            "physical"
          ],
          "throw_distance": 2,
          "descricao": "Recarga fixa de 5 rodadas. Uma criatura Presa sofre 4d6 e é arremessada 2 quadrados; depois deixa de estar Presa."
        },
        {
          "id": "investida_brutal",
          "name": "Investida Brutal",
          "action_type": "passiva",
          "attack_index": 0,
          "move_required": 3,
          "damage": "2d6",
          "damage_types": [
            "physical"
          ],
          "push": 1,
          "descricao": "Se mover pelo menos 3 quadrados antes da Mordida, causa +2d6 e empurra 1 quadrado."
        },
        {
          "id": "couro_espesso",
          "name": "Couro Espesso",
          "action_type": "passiva",
          "descricao": "RD 4 contra armas comuns."
        },
        {
          "id": "metabolismo_vulneravel",
          "name": "Metabolismo Vulnerável",
          "action_type": "passiva",
          "poison_save_penalty": -2,
          "poison_multiplier": 2,
          "descricao": "-2 em Fortitude contra venenos; dano de veneno dobrado; veneno ignora a RD."
        }
      ],
      "immunities": [],
      "weaknesses": [
        {
          "type": "poison",
          "multiplier": 2,
          "descricao": "Metabolismo Vulnerável: dano de veneno dobrado."
        }
      ],
      "resistances": [
        {
          "type": "physical",
          "reduction": 4,
          "common_weapon_only": true
        }
      ],
      "loot_table": {
        "1-100": null
      },
      "ai_type": "tirano_da_mata",
      "undead": false,
      "subtipo": "besta_magica",
      "percepcao": 12
    },
    {
      "type": "tirano_ancestral",
      "name": "Tirano Ancestral",
      "emoji": "🦖",
      "boss": false,
      "tier": 10,
      "cr": 10,
      "hp": 200,
      "ac": 26,
      "natural_armor": 12,
      "movement": 7,
      "movement_exception": true,
      "vision_base": 0,
      "size": [
        2,
        2
      ],
      "porte": "grande",
      "image": "tirano_da_mata",
      "portrait": "tirano_da_mata_retrato",
      "str_": 28,
      "dex": 18,
      "con_": 26,
      "int_": 3,
      "fort": 15,
      "ref_": 7,
      "will": -2,
      "attacks": [
        {
          "name": "Mordida",
          "atk_bonus": 17,
          "damage": "3d10+12",
          "damage_types": [
            "physical"
          ],
          "num_attacks": 1
        },
        {
          "name": "Garras",
          "atk_bonus": 17,
          "damage": "2d8+8",
          "damage_types": [
            "physical"
          ],
          "num_attacks": 2
        },
        {
          "name": "Cauda",
          "atk_bonus": 17,
          "damage": "3d6+8",
          "damage_types": [
            "physical"
          ],
          "num_attacks": 1
        }
      ],
      "special_abilities": [
        {
          "id": "mandibulas_colossais",
          "name": "Mandíbulas Colossais",
          "action_type": "passiva",
          "attack_index": 0,
          "dc": 22,
          "save": "fortitude",
          "escape_saves": [
            "forca",
            "fortitude"
          ],
          "automatic_damage": "3d10+12",
          "max_targets": 1,
          "descricao": "Ao acertar a Mordida, Fortitude CD 22 ou fica Preso e sofre 3d10+12 no início do turno do Tirano."
        },
        {
          "id": "arrastar",
          "name": "Arrastar",
          "action_type": "passiva",
          "descricao": "Uma criatura Presa acompanha todos os movimentos do Tirano, permanecendo adjacente."
        },
        {
          "id": "sacudida_brutal",
          "name": "Sacudida Brutal",
          "action_type": "acao",
          "cooldown_turns": 4,
          "damage": "6d6",
          "damage_types": [
            "physical"
          ],
          "throw_distance": 3,
          "descricao": "Recarga fixa de 4 rodadas. Uma criatura Presa sofre 6d6 e é arremessada 3 quadrados; depois deixa de estar Presa."
        },
        {
          "id": "investida_brutal",
          "name": "Investida Brutal",
          "action_type": "passiva",
          "attack_index": 0,
          "move_required": 3,
          "damage": "2d6",
          "damage_types": [
            "physical"
          ],
          "push": 1,
          "descricao": "Se mover pelo menos 3 quadrados antes da Mordida, causa +2d6 e empurra 1 quadrado."
        },
        {
          "id": "engolir",
          "name": "Engolir",
          "action_type": "acao",
          "dc": 22,
          "save": "fortitude",
          "acid_damage": "3d6",
          "stomach_hp": 20,
          "escape_dc": 22,
          "descricao": "No início do turno, tenta engolir uma criatura Presa. Fortitude CD 22; falha: Engolida. O alvo sofre 3d6 ácido por turno e fica invisível para o exterior."
        },
        {
          "id": "abrir_caminho",
          "name": "Abrir Caminho",
          "action_type": "passiva",
          "damage_threshold": 20,
          "internal_damage": "2d6",
          "uses_per_combat": 1,
          "descricao": "A criatura Engolida pode atacar o estômago. Ao causar 20 dano interno, é cuspida; o monstro sofre 2d6 e perde o próximo ataque."
        },
        {
          "id": "passo_devastador",
          "name": "Passo Devastador",
          "action_type": "passiva",
          "move_required": 4,
          "damage": "3d6",
          "damage_types": [
            "physical"
          ],
          "push": 1,
          "descricao": "Após mover 4 ou mais quadrados, todas as criaturas adjacentes ao destino sofrem 3d6 e são empurradas 1 quadrado, inclusive aliados."
        },
        {
          "id": "couro_titanico",
          "name": "Couro Titânico",
          "action_type": "passiva",
          "descricao": "RD 7 contra armas comuns."
        },
        {
          "id": "metabolismo_instavel",
          "name": "Metabolismo Instável",
          "action_type": "passiva",
          "poison_save_penalty": -2,
          "poison_multiplier": 2,
          "descricao": "-2 em Fortitude contra venenos; dano de veneno dobrado; falha contra veneno também causa Lento por 1 rodada."
        }
      ],
      "immunities": [],
      "weaknesses": [
        {
          "type": "poison",
          "multiplier": 2,
          "descricao": "Metabolismo Instável: dano de veneno dobrado."
        }
      ],
      "resistances": [
        {
          "type": "physical",
          "reduction": 7,
          "common_weapon_only": true
        }
      ],
      "loot_table": {
        "1-100": null
      },
      "ai_type": "tirano_ancestral",
      "undead": false,
      "subtipo": "besta_magica",
      "percepcao": 13
    },
    {
      "type": "ciclope",
      "name": "Ciclope",
      "emoji": "👁️",
      "boss": false,
      "tier": 5,
      "cr": 5,
      "hp": 86,
      "ac": 15,
      "natural_armor": 5,
      "movement": 6,
      "movement_exception": true,
      "vision_base": 0,
      "percepcao": 12,
      "size": [
        2,
        2
      ],
      "porte": "enorme",
      "image": "ciclope",
      "portrait": "ciclope_retrato",
      "str_": 24,
      "dex": 10,
      "con_": 18,
      "int_": 6,
      "fort": 8,
      "ref_": 0,
      "will": 3,
      "save_bonuses": {
        "fortitude": 3
      },
      "save_penalties": {
        "reflexos": -2
      },
      "crit_vulnerability_min_nat_roll": 19,
      "attacks": [
        {
          "name": "Clava Gigante",
          "atk_bonus": 8,
          "damage": "2d6+7",
          "damage_types": [
            "physical"
          ],
          "num_attacks": 1,
          "melee": true,
          "reach": 2,
          "ciclope_melee": true
        }
      ],
      "special_abilities": [
        {
          "id": "alcance_enorme",
          "name": "Alcance Enorme",
          "action_type": "passiva",
          "reach": 2,
          "descricao": "Ataques corpo a corpo atingem alvos a até 2 quadrados."
        },
        {
          "id": "arremesso_colossal",
          "name": "Arremesso Colossal",
          "action_type": "acao",
          "range": 8,
          "attack_bonus": 1,
          "attack_attribute": "dex",
          "damage": "2d6",
          "damage_attribute": "str_",
          "apply_attribute_damage": true,
          "attribute_mod_base": 0,
          "descricao": "Arremessa um objeto a até 8 quadrados; usa DES no ataque e o bônus de FOR no dano."
        },
        {
          "id": "golpe_esmagador",
          "name": "Golpe Esmagador",
          "action_type": "passiva",
          "attack_index": 0,
          "dc": 17,
          "save": "fortitude",
          "effect": "perde_turno",
          "effect_duration": 1,
          "descricao": "Ao acertar a Clava Gigante, Fortitude CD 17; falha: fica atordoado e perde a próxima rodada."
        },
        {
          "id": "investida_colossal",
          "name": "Investida Colossal",
          "action_type": "passiva",
          "attack_index": 0,
          "move_required": 3,
          "straight": true,
          "attack_bonus": 2,
          "damage_bonus": 4,
          "descricao": "Após mover 3 ou mais quadrados em linha reta antes da Clava: +2 no ataque e +4 no dano."
        },
        {
          "id": "pisoteio_colossal",
          "name": "Pisoteio Colossal",
          "action_type": "passiva",
          "move_required": 4,
          "straight": true,
          "damage": "2d6",
          "damage_attribute": "str_",
          "descricao": "Após mover 4 ou mais quadrados em linha reta, personagens atravessados sofrem 2d6 + FOR."
        },
        {
          "id": "vigor_colossal",
          "name": "Vigor Colossal",
          "action_type": "passiva",
          "save_bonus": {
            "fortitude": 3
          },
          "descricao": "+3 em todos os testes de Fortitude."
        },
        {
          "id": "presenca_aterradora",
          "name": "Presença Aterradora",
          "action_type": "passiva",
          "radius": 4,
          "dc": 13,
          "save": "vontade",
          "attack_penalty": -1,
          "duration_rounds": 1,
          "descricao": "No início do combate, heróis em até 4 quadrados testam Vontade; falha: -1 no ataque na primeira rodada."
        },
        {
          "id": "furia_selvagem_ciclope",
          "name": "Fúria Selvagem",
          "action_type": "passiva",
          "threshold": 0.5,
          "attack_bonus": 2,
          "damage_bonus": 4,
          "ac_penalty": -4,
          "descricao": "Com metade dos PV ou menos: +2 no ataque, +4 no dano e -4 na CA."
        },
        {
          "id": "visao_limitada_ciclope",
          "name": "Visão Limitada",
          "action_type": "passiva",
          "hide_bonus": 2,
          "descricao": "Personagens usando Esconder-se recebem +2 no teste contra o Ciclope."
        },
        {
          "id": "ponto_cego_ciclope",
          "name": "Ponto Cego",
          "action_type": "passiva",
          "crit_min_nat_roll": 19,
          "descricao": "Resultados naturais 19 ou 20 contra o Ciclope são ameaças de crítico."
        },
        {
          "id": "cercado_ciclope",
          "name": "Cercado",
          "action_type": "passiva",
          "attack_bonus": 2,
          "min_attackers": 2,
          "descricao": "Quando dois ou mais heróis o atacam, todos recebem +2 no ataque contra ele."
        },
        {
          "id": "reflexos_lentos_ciclope",
          "name": "Reflexos Lentos",
          "action_type": "passiva",
          "save_penalty": {
            "reflexos": -2
          },
          "descricao": "Sofre -2 em todos os testes de Reflexos."
        }
      ],
      "immunities": [],
      "weaknesses": [
        {
          "type": "ciclope_olho_unico",
          "nd_penalty": 0.28,
          "descricao": "Olho Único: furtividade +2, críticos naturais 19–20, Reflexos -2 e vulnerável quando cercado."
        }
      ],
      "resistances": [],
      "loot_table": {
        "1-50": {
          "tipo": "item",
          "id": "espada2m"
        },
        "51-75": {
          "tipo": "item",
          "id": "joia"
        },
        "76-100": null
      },
      "ai_type": "ciclope",
      "undead": false,
      "subtipo": "besta_magica"
    },
    {
      "type": "gigante_guerra",
      "name": "Gigante da Guerra",
      "emoji": "🗿",
      "boss": false,
      "tier": 7,
      "cr": 7,
      "hp": 60,
      "ac": 17,
      "natural_armor": 5,
      "movement": 6,
      "movement_exception": true,
      "vision_base": 0,
      "percepcao": 13,
      "size": [
        2,
        2
      ],
      "porte": "enorme",
      "image": "gigante_guerreiro",
      "portrait": "gigante_guerreiro_retrato",
      "str_": 22,
      "dex": 14,
      "con_": 20,
      "int_": 12,
      "fort": 10,
      "ref_": 4,
      "will": 5,
      "save_bonuses": {
        "fortitude": 3
      },
      "weapon_options": [
        {
          "id": "espada_longa_colossal",
          "name": "Espada Longa Colossal",
          "damage": "2d8+6",
          "reach": 2,
          "two_handed": false,
          "shield_compatible": true
        },
        {
          "id": "machado_orc_colossal",
          "name": "Machado Orc Colossal",
          "damage": "2d10+6",
          "reach": 2,
          "two_handed": true,
          "shield_compatible": false
        },
        {
          "id": "lanca_longa_colossal",
          "name": "Lança Longa Colossal",
          "damage": "2d8+6",
          "reach_straight": 4,
          "reach_diagonal": 2,
          "adjacent": true,
          "two_handed": false,
          "shield_compatible": true
        },
        {
          "id": "alabarda_colossal",
          "name": "Alabarda Colossal",
          "damage": "2d10+6",
          "reach_straight": 4,
          "reach_diagonal": 2,
          "two_handed": true,
          "shield_compatible": false
        }
      ],
      "shield_option": {
        "id": "escudo_gigante",
        "name": "Escudo Gigante",
        "ac_bonus": 2,
        "equipped_by_default": false
      },
      "attacks": [
        {
          "name": "Espada Longa Colossal",
          "atk_bonus": 9,
          "damage": "2d8+6",
          "damage_types": [
            "physical"
          ],
          "num_attacks": 1,
          "attack_attribute": "str_",
          "apply_attribute_damage": false,
          "melee": true,
          "reach": 2,
          "ciclope_melee": true
        }
      ],
      "special_abilities": [
        {
          "id": "alcance_enorme",
          "name": "Alcance Enorme",
          "action_type": "passiva",
          "reach": 2,
          "descricao": "Ataques corpo a corpo atingem alvos a até 2 quadrados."
        },
        {
          "id": "arremesso_colossal",
          "name": "Arremesso Colossal",
          "action_type": "acao",
          "range": 8,
          "attack_bonus": 7,
          "attack_attribute": "dex",
          "damage": "2d6",
          "damage_attribute": "str_",
          "apply_attribute_damage": true,
          "descricao": "Arremessa um objeto a até 8 quadrados; usa DES no ataque e FOR no dano."
        },
        {
          "id": "investida_colossal",
          "name": "Investida Colossal",
          "action_type": "passiva",
          "move_required": 3,
          "straight": true,
          "attack_bonus": 2,
          "damage_bonus": 4,
          "descricao": "Após mover 3 ou mais quadrados em linha reta antes do ataque: +2 no ataque e +4 no dano."
        },
        {
          "id": "pisoteio_colossal",
          "name": "Pisoteio Colossal",
          "action_type": "passiva",
          "move_required": 4,
          "straight": true,
          "damage": "2d6",
          "damage_attribute": "str_",
          "descricao": "Após mover 4 ou mais quadrados em linha reta, personagens atravessados sofrem 2d6 + FOR."
        },
        {
          "id": "vigor_colossal",
          "name": "Vigor Colossal",
          "action_type": "passiva",
          "save_bonus": {
            "fortitude": 3
          },
          "descricao": "+3 em todos os testes de Fortitude."
        },
        {
          "id": "presenca_aterradora",
          "name": "Presença Aterradora",
          "action_type": "passiva",
          "radius": 4,
          "dc": 13,
          "save": "vontade",
          "attack_penalty": -1,
          "duration_rounds": 1,
          "descricao": "No início do combate, heróis em até 4 quadrados testam Vontade; falha: -1 no ataque na primeira rodada."
        },
        {
          "id": "mira_certeira",
          "name": "Mira Certeira",
          "action_type": "acao_bonus",
          "cooldown_turns": 3,
          "attack_bonus": 2,
          "descricao": "Recarga 3 rodadas. Recebe +2 na próxima jogada de ataque."
        },
        {
          "id": "furia_berserker",
          "name": "Fúria Berserker",
          "action_type": "acao",
          "cooldown_turns": 8,
          "extra_attacks": 1,
          "descricao": "Recarga 8 rodadas. Realiza um ataque adicional nesta rodada."
        },
        {
          "id": "investida_heroica",
          "name": "Investida Heroica",
          "action_type": "acao_bonus",
          "cooldown_turns": 5,
          "movement_multiplier": 2,
          "damage_bonus": 2,
          "descricao": "Recarga 5 rodadas. Dobra o deslocamento nesta rodada e recebe +2 no dano do próximo ataque. Pode combinar com Investida e Pisoteio Colossais."
        },
        {
          "id": "arsenal_colossal",
          "name": "Arsenal Colossal",
          "action_type": "passiva",
          "descricao": "Pode usar Espada Longa Colossal, Machado Orc Colossal, Lança Longa Colossal ou Alabarda Colossal. Armas de duas mãos não podem usar o Escudo Gigante."
        }
      ],
      "immunities": [],
      "weaknesses": [],
      "resistances": [],
      "loot_table": {
        "1-25": {
          "tipo": "item",
          "id": "espada_longa_colossal"
        },
        "26-50": {
          "tipo": "item",
          "id": "machado_orc_colossal"
        },
        "51-75": {
          "tipo": "item",
          "id": "lanca_longa_colossal"
        },
        "76-100": {
          "tipo": "item",
          "id": "alabarda_colossal"
        }
      },
      "loot_drops": [
        {
          "kind": "item",
          "item_id": "armadura_pesada_gigante",
          "chance": 50
        },
        {
          "kind": "item",
          "item_id": "joia",
          "chance": 25
        }
      ],
      "ai_type": "gigante_guerra",
      "undead": false,
      "subtipo": "raca_padrao"
    },
    {
      "type": "gigante_runico",
      "name": "Gigante Rúnico",
      "emoji": "🗿",
      "boss": false,
      "tier": 8,
      "cr": 8,
      "hp": 70,
      "ac": 19,
      "natural_armor": 8,
      "movement": 6,
      "movement_exception": true,
      "vision_base": 0,
      "percepcao": 13,
      "size": [
        2,
        2
      ],
      "porte": "enorme",
      "image": "gigante_runas",
      "portrait": "gigante_runas_retrato",
      "caster_level": 6,
      "str_": 20,
      "dex": 12,
      "con_": 22,
      "int_": 15,
      "fort": 11,
      "ref_": 3,
      "will": 8,
      "attacks": [
        {
          "name": "Martelo Rúnico Colossal",
          "atk_bonus": 10,
          "damage": "2d8+5",
          "damage_types": [
            "physical"
          ],
          "num_attacks": 1,
          "attack_attribute": "str_",
          "apply_attribute_damage": false,
          "melee": true,
          "reach": 2,
          "ciclope_melee": true
        }
      ],
      "special_abilities": [
        {
          "id": "alcance_enorme",
          "name": "Alcance Enorme",
          "action_type": "passiva",
          "reach": 2,
          "descricao": "Ataques corpo a corpo atingem alvos a até 2 quadrados."
        },
        {
          "id": "investida_colossal",
          "name": "Investida Colossal",
          "action_type": "passiva",
          "move_required": 3,
          "straight": true,
          "attack_bonus": 2,
          "damage_bonus": 4,
          "descricao": "Após mover 3 ou mais quadrados em linha reta antes do ataque: +2 no ataque e +4 no dano."
        },
        {
          "id": "vigor_colossal",
          "name": "Vigor Colossal",
          "action_type": "passiva",
          "save_bonus": {
            "fortitude": 3
          },
          "descricao": "+3 em todos os testes de Fortitude."
        },
        {
          "id": "presenca_aterradora",
          "name": "Presença Aterradora",
          "action_type": "passiva",
          "radius": 4,
          "dc": 16,
          "save": "vontade",
          "attack_penalty": -1,
          "duration_rounds": 1,
          "descricao": "No início do combate, heróis em até 4 quadrados testam Vontade; falha: -1 no ataque na primeira rodada."
        },
        {
          "id": "regeneracao_runica",
          "name": "Regeneração Rúnica",
          "action_type": "acao_bonus",
          "cooldown_turns": 6,
          "heal": 2,
          "duration_dice": "1d4+2",
          "descricao": "Recarga 6 rodadas. Recupera 2 HP no início de cada turno durante 1d4+2 rodadas."
        },
        {
          "id": "passo_fantasma_runico",
          "name": "Passo Fantasma",
          "action_type": "acao_bonus",
          "cooldown_turns": 5,
          "bonus_mov": 2,
          "duration_dice": "1d4",
          "descricao": "Recarga 5 rodadas. Como o Passo Fantasma do Guerreiro: +2 movimento nesta rodada e atravessa obstáculos baixos durante a janela."
        },
        {
          "id": "provocacao_runica",
          "name": "Provocação",
          "action_type": "acao_bonus",
          "cooldown_turns": 6,
          "range": 4,
          "duration_rounds": 3,
          "descricao": "Recarga 6 rodadas. Provoca um herói a até 4 quadrados, forçando-o a enfrentar o Gigante Rúnico por 3 rodadas."
        },
        {
          "id": "medo",
          "name": "Medo",
          "action_type": "magia",
          "uses_per_combat": 1,
          "descricao": "Igual à magia Medo; 1 vez por encontro."
        },
        {
          "id": "amaldicoar",
          "name": "Amaldiçoar",
          "action_type": "magia",
          "uses_per_combat": 1,
          "descricao": "Igual à magia Amaldiçoar; 1 vez por encontro."
        },
        {
          "id": "bola_fogo",
          "name": "Bola de Fogo",
          "action_type": "magia",
          "uses_per_combat": 1,
          "descricao": "Igual à magia Bola de Fogo, conjurador de 6º nível; 1 vez por encontro."
        }
      ],
      "monster_spells": [
        {
          "id": "medo",
          "limit_mode": "encounter",
          "uses_per_combat": 1
        },
        {
          "id": "amaldicoar",
          "limit_mode": "encounter",
          "uses_per_combat": 1
        },
        {
          "id": "bola_fogo",
          "limit_mode": "encounter",
          "uses_per_combat": 1
        }
      ],
      "immunities": [],
      "weaknesses": [],
      "resistances": [],
      "loot_table": {
        "1-100": {
          "tipo": "item",
          "id": "martelo_runico_colossal"
        }
      },
      "loot_drops": [
        {
          "kind": "item",
          "item_id": "armadura_runica",
          "chance": 50
        },
        {
          "kind": "item",
          "item_id": "runa_ancestral",
          "chance": 50
        },
        {
          "kind": "item",
          "item_id": "joia",
          "chance": 25
        }
      ],
      "ai_type": "gigante_runico",
      "undead": false,
      "subtipo": "besta_magica"
    },
    {
      "type": "garaloux_jovem",
      "name": "Garaloux Jovem",
      "emoji": "🦁",
      "boss": false,
      "tier": 3,
      "cr": 3,
      "hp": 50,
      "ac": 18,
      "natural_armor": 5,
      "movement": 7,
      "movement_exception": true,
      "vision_base": 0,
      "size": [
        2,
        2
      ],
      "porte": "grande",
      "image": "garaloux",
      "portrait": "garaloux_retrato",
      "str_": 16,
      "dex": 16,
      "con_": 16,
      "int_": 4,
      "fort": 6,
      "ref_": 5,
      "will": -2,
      "attacks": [
        {
          "name": "Mordida",
          "atk_bonus": 6,
          "damage": "1d8+4",
          "damage_types": [
            "physical"
          ],
          "num_attacks": 1
        },
        {
          "name": "Garras",
          "atk_bonus": 6,
          "damage": "1d6+3",
          "damage_types": [
            "physical"
          ],
          "num_attacks": 2
        },
        {
          "name": "Chifres",
          "atk_bonus": 6,
          "damage": "1d6+3",
          "damage_types": [
            "physical"
          ],
          "num_attacks": 1
        }
      ],
      "special_abilities": [
        {
          "id": "salto_selvagem",
          "name": "Salto Selvagem",
          "action_type": "passiva",
          "attack_index": 2,
          "move_required": 3,
          "reflex_dc": 14,
          "escape_dc": 14,
          "save": "reflexos",
          "escape_saves": [
            "forca"
          ],
          "effect": "imobilizado",
          "collision_damage": "1d6",
          "descricao": "Se mover 3 quadrados antes da Chifrada, o alvo testa Reflexos CD 14 ou fica Imobilizado; escapa com Força CD 14. Se estiver contra uma parede, sofre +1d6 de colisão."
        }
      ],
      "immunities": [],
      "loot_table": {
        "1-100": null
      },
      "ai_type": "agressivo",
      "undead": false,
      "subtipo": "besta_magica",
      "percepcao": 13
    },
    {
      "type": "garaloux_adulto",
      "name": "Garaloux Adulto",
      "emoji": "🦁",
      "boss": false,
      "tier": 5,
      "cr": 5,
      "hp": 82,
      "ac": 21,
      "natural_armor": 8,
      "movement": 7,
      "movement_exception": true,
      "vision_base": 0,
      "size": [
        2,
        2
      ],
      "porte": "grande",
      "image": "garaloux",
      "portrait": "garaloux_retrato",
      "str_": 18,
      "dex": 16,
      "con_": 18,
      "int_": 4,
      "fort": 8,
      "ref_": 5,
      "will": -2,
      "attacks": [
        {
          "name": "Mordida",
          "atk_bonus": 9,
          "damage": "2d6+7",
          "damage_types": [
            "physical"
          ],
          "num_attacks": 1
        },
        {
          "name": "Garras",
          "atk_bonus": 9,
          "damage": "1d8+5",
          "damage_types": [
            "physical"
          ],
          "num_attacks": 2
        },
        {
          "name": "Chifres",
          "atk_bonus": 9,
          "damage": "1d8+5",
          "damage_types": [
            "physical"
          ],
          "num_attacks": 1
        }
      ],
      "special_abilities": [
        {
          "id": "salto_selvagem",
          "name": "Salto Selvagem",
          "action_type": "passiva",
          "attack_index": 2,
          "move_required": 3,
          "reflex_dc": 16,
          "escape_dc": 16,
          "save": "reflexos",
          "escape_saves": [
            "forca"
          ],
          "effect": "imobilizado",
          "collision_damage": "1d6",
          "descricao": "Se mover 3 quadrados antes da Chifrada, o alvo testa Reflexos CD 16 ou fica Imobilizado; escapa com Força CD 16. Se estiver contra uma parede, sofre +1d6 de colisão."
        },
        {
          "id": "dilacerar",
          "name": "Dilacerar",
          "action_type": "passiva",
          "attack_index": 1,
          "hits_needed": 2,
          "damage": "2d6",
          "damage_types": [
            "physical"
          ],
          "causa_sangramento": true,
          "descricao": "Se as duas Garras acertarem o mesmo alvo no turno, ele sofre 2d6 de dano extra uma vez e começa a Sangrar."
        },
        {
          "id": "investida_brutal",
          "name": "Investida Brutal",
          "action_type": "passiva",
          "attack_index": 2,
          "move_required": 3,
          "damage": "2d6",
          "push": 1,
          "descricao": "Se mover 3 quadrados antes da Chifrada, causa +2d6 e empurra o alvo 1 quadrado."
        },
        {
          "id": "furia_garaloux",
          "name": "Frenesi",
          "action_type": "passiva",
          "threshold": 0.5,
          "attack_bonus": 2,
          "damage_bonus": 2,
          "descricao": "Ao atingir metade da Vida ou menos, recebe +2 no ataque e +2 no dano."
        }
      ],
      "immunities": [],
      "loot_table": {
        "1-100": null
      },
      "ai_type": "agressivo",
      "undead": false,
      "subtipo": "besta_magica",
      "percepcao": 13
    },
    {
      "type": "garaloux_alfa",
      "name": "Garaloux Alfa",
      "emoji": "🦁",
      "boss": false,
      "tier": 8,
      "cr": 8,
      "hp": 145,
      "ac": 25,
      "natural_armor": 11,
      "movement": 7,
      "movement_exception": true,
      "vision_base": 0,
      "size": [
        2,
        2
      ],
      "porte": "grande",
      "image": "garaloux",
      "portrait": "garaloux_retrato",
      "str_": 22,
      "dex": 18,
      "con_": 22,
      "int_": 4,
      "fort": 11,
      "ref_": 7,
      "will": -2,
      "attacks": [
        {
          "name": "Mordida",
          "atk_bonus": 12,
          "damage": "3d6+9",
          "damage_types": [
            "physical"
          ],
          "num_attacks": 1
        },
        {
          "name": "Garras",
          "atk_bonus": 12,
          "damage": "2d6+6",
          "damage_types": [
            "physical"
          ],
          "num_attacks": 2
        },
        {
          "name": "Chifres",
          "atk_bonus": 12,
          "damage": "2d6+6",
          "damage_types": [
            "physical"
          ],
          "num_attacks": 1
        }
      ],
      "special_abilities": [
        {
          "id": "salto_selvagem",
          "name": "Salto Selvagem",
          "action_type": "passiva",
          "attack_index": 2,
          "move_required": 3,
          "reflex_dc": 18,
          "escape_dc": 18,
          "save": "reflexos",
          "escape_saves": [
            "forca"
          ],
          "effect": "imobilizado",
          "collision_damage": "1d6",
          "descricao": "Se mover 3 quadrados antes da Chifrada, o alvo testa Reflexos CD 18 ou fica Imobilizado; escapa com Força CD 18. Se estiver contra uma parede, sofre +1d6 de colisão."
        },
        {
          "id": "dilacerar",
          "name": "Dilacerar",
          "action_type": "passiva",
          "attack_index": 1,
          "hits_needed": 2,
          "damage": "2d6",
          "damage_types": [
            "physical"
          ],
          "causa_sangramento": true,
          "descricao": "Se as duas Garras acertarem o mesmo alvo no turno, ele sofre 2d6 de dano extra uma vez e começa a Sangrar."
        },
        {
          "id": "investida_brutal",
          "name": "Investida Brutal",
          "action_type": "passiva",
          "attack_index": 2,
          "move_required": 3,
          "damage": "4d6",
          "push": 1,
          "descricao": "Se mover 3 quadrados antes da Chifrada, causa +4d6, aplica Hemorragia e empurra o alvo 1 quadrado."
        },
        {
          "id": "furia_garaloux",
          "name": "Frenesi",
          "action_type": "passiva",
          "threshold": 0.5,
          "attack_bonus": 2,
          "damage_bonus": 2,
          "descricao": "Ao atingir metade da Vida ou menos, recebe +2 no ataque e +2 no dano."
        },
        {
          "id": "causar_hemorragia",
          "name": "Causar Hemorragia",
          "action_type": "passiva",
          "attack_index": 2,
          "cooldown_turns": 4,
          "requires_investida": true,
          "descricao": "A Investida Brutal da Chifrada aplica Hemorragia ao acertar; recarga de 4 rodadas."
        },
        {
          "id": "predador_supremo",
          "name": "Predador Supremo",
          "action_type": "passiva",
          "trigger": "kill",
          "attack_index": 0,
          "chain": false,
          "descricao": "Sempre que eliminar uma criatura, realiza imediatamente uma Mordida adicional. A Mordida adicional não gera outra reação."
        }
      ],
      "immunities": [],
      "loot_table": {
        "1-100": null
      },
      "ai_type": "agressivo",
      "undead": false,
      "subtipo": "besta_magica",
      "percepcao": 13
    },
    {
      "type": "molochus_jovem",
      "name": "Molochus Jovem",
      "emoji": "🔥",
      "boss": false,
      "tier": 4,
      "cr": 4,
      "hp": 64,
      "ac": 20,
      "natural_armor": 7,
      "movement": 6,
      "vision_base": 0,
      "size": [
        2,
        2
      ],
      "oriented": true,
      "porte": "grande",
      "image": "molochos",
      "portrait": "molochos_retrato",
      "str_": 18,
      "dex": 16,
      "con_": 18,
      "int_": 4,
      "fort": 8,
      "ref_": 5,
      "will": -2,
      "attacks": [
        {
          "name": "Mordida",
          "atk_bonus": 8,
          "damage": "2d6+5",
          "damage_types": [
            "physical"
          ],
          "fire_damage": "1d4",
          "num_attacks": 1
        },
        {
          "name": "Garras",
          "atk_bonus": 8,
          "damage": "1d6+3",
          "damage_types": [
            "physical"
          ],
          "fire_damage": "1d4",
          "num_attacks": 2
        },
        {
          "name": "Chifrada",
          "atk_bonus": 8,
          "damage": "1d8+3",
          "damage_types": [
            "physical"
          ],
          "num_attacks": 1
        }
      ],
      "special_abilities": [
        {
          "id": "aura_escaldante",
          "name": "Aura Escaldante",
          "action_type": "passiva",
          "radius": 1,
          "damage": "1d4",
          "damage_types": [
            "fire"
          ],
          "descricao": "Criaturas adjacentes sofrem 1d4 de fogo no início do próprio turno."
        },
        {
          "id": "dano_retaliacao",
          "name": "Dano de Retaliação",
          "action_type": "passiva",
          "damage": "1d4",
          "damage_types": [
            "fire"
          ],
          "descricao": "Quem acertar a criatura com um ataque corpo a corpo sofre 1d4 de dano de fogo."
        }
      ],
      "immunities": [
        "fire"
      ],
      "weaknesses": [
        {
          "type": "cold",
          "multiplier": 2,
          "descricao": "Gelo causa dano dobrado."
        },
        {
          "type": "water",
          "multiplier": 2,
          "descricao": "Água causa dano dobrado."
        }
      ],
      "loot_table": {
        "1-100": null
      },
      "ai_type": "agressivo",
      "undead": false,
      "subtipo": "besta_magica",
      "percepcao": 13
    },
    {
      "type": "molochus_adulto",
      "name": "Molochus Adulto",
      "emoji": "🔥",
      "boss": false,
      "tier": 6,
      "cr": 6,
      "hp": 96,
      "ac": 22,
      "natural_armor": 9,
      "movement": 6,
      "vision_base": 0,
      "size": [
        2,
        2
      ],
      "oriented": true,
      "porte": "grande",
      "image": "molochos",
      "portrait": "molochos_retrato",
      "str_": 20,
      "dex": 16,
      "con_": 20,
      "int_": 4,
      "fort": 10,
      "ref_": 5,
      "will": -2,
      "attacks": [
        {
          "name": "Mordida",
          "atk_bonus": 11,
          "damage": "2d8+8",
          "damage_types": [
            "physical"
          ],
          "fire_damage": "1d6",
          "num_attacks": 1
        },
        {
          "name": "Garras",
          "atk_bonus": 11,
          "damage": "1d8+5",
          "damage_types": [
            "physical"
          ],
          "fire_damage": "1d6",
          "num_attacks": 2
        },
        {
          "name": "Chifrada",
          "atk_bonus": 11,
          "damage": "2d6+5",
          "damage_types": [
            "physical"
          ],
          "num_attacks": 1
        }
      ],
      "special_abilities": [
        {
          "id": "aura_escaldante",
          "name": "Aura Escaldante",
          "action_type": "passiva",
          "radius": 1,
          "damage": "1d6",
          "damage_types": [
            "fire"
          ],
          "descricao": "Criaturas adjacentes sofrem 1d6 de fogo no início do próprio turno."
        },
        {
          "id": "dano_retaliacao",
          "name": "Dano de Retaliação",
          "action_type": "passiva",
          "damage": "1d6",
          "damage_types": [
            "fire"
          ],
          "descricao": "Quem acertar a criatura com um ataque corpo a corpo sofre 1d6 de dano de fogo."
        },
        {
          "id": "investida_flamejante",
          "name": "Investida Flamejante",
          "action_type": "passiva",
          "attack_index": 2,
          "move_required": 3,
          "damage": "2d6",
          "damage_types": [
            "fire"
          ],
          "descricao": "Após mover 3 quadrados, a Chifrada causa +2d6 de fogo."
        },
        {
          "id": "explosao_vapor",
          "name": "Explosão de Vapor",
          "action_type": "acao",
          "cooldown_turns": 6,
          "range": 2,
          "shape": "circle",
          "area_raio": 2,
          "damage": "4d6",
          "damage_types": [
            "fire"
          ],
          "save": "reflexos",
          "dc": 16,
          "success_effect": "metade",
          "descricao": "Recarga fixa de 6 rodadas. Círculo de raio 2 ao redor do Molochus; Reflexos CD 16 reduz 4d6 de fogo à metade."
        },
        {
          "id": "morte_explosiva",
          "name": "Morte Explosiva",
          "action_type": "passiva",
          "radius": 2,
          "damage": "4d6",
          "damage_types": [
            "fire"
          ],
          "save": "reflexos",
          "dc": 16,
          "duration": 2,
          "tick_damage": "1d6",
          "descricao": "Ao morrer, explode em raio 2. Reflexos CD 16 reduz 4d6 à metade; o chão fica em chamas por 2 rodadas."
        }
      ],
      "immunities": [
        "fire"
      ],
      "weaknesses": [
        {
          "type": "cold",
          "multiplier": 2,
          "descricao": "Gelo causa dano dobrado."
        },
        {
          "type": "water",
          "multiplier": 2,
          "descricao": "Água causa dano dobrado."
        }
      ],
      "loot_table": {
        "1-100": null
      },
      "ai_type": "agressivo",
      "undead": false,
      "subtipo": "besta_magica",
      "percepcao": 13
    },
    {
      "type": "molochus_anciao",
      "name": "Molochus Ancião",
      "emoji": "🔥",
      "boss": false,
      "tier": 10,
      "cr": 10,
      "hp": 170,
      "ac": 26,
      "natural_armor": 12,
      "movement": 6,
      "vision_base": 0,
      "size": [
        2,
        2
      ],
      "oriented": true,
      "porte": "grande",
      "image": "molochos",
      "portrait": "molochos_retrato",
      "str_": 24,
      "dex": 18,
      "con_": 24,
      "int_": 4,
      "fort": 13,
      "ref_": 7,
      "will": -2,
      "attacks": [
        {
          "name": "Mordida",
          "atk_bonus": 15,
          "damage": "3d8+10",
          "damage_types": [
            "physical"
          ],
          "fire_damage": "2d6",
          "num_attacks": 1
        },
        {
          "name": "Garras",
          "atk_bonus": 15,
          "damage": "2d6+6",
          "damage_types": [
            "physical"
          ],
          "fire_damage": "2d6",
          "num_attacks": 2
        },
        {
          "name": "Chifrada",
          "atk_bonus": 15,
          "damage": "3d6+6",
          "damage_types": [
            "physical"
          ],
          "num_attacks": 1
        }
      ],
      "special_abilities": [
        {
          "id": "aura_escaldante",
          "name": "Aura Escaldante",
          "action_type": "passiva",
          "radius": 1,
          "damage": "2d6",
          "damage_types": [
            "fire"
          ],
          "descricao": "Criaturas adjacentes sofrem 2d6 de fogo no início do próprio turno."
        },
        {
          "id": "dano_retaliacao",
          "name": "Dano de Retaliação",
          "action_type": "passiva",
          "damage": "2d6",
          "damage_types": [
            "fire"
          ],
          "descricao": "Quem acertar a criatura com um ataque corpo a corpo sofre 2d6 de dano de fogo."
        },
        {
          "id": "investida_flamejante",
          "name": "Investida Flamejante",
          "action_type": "passiva",
          "attack_index": 2,
          "move_required": 3,
          "damage": "2d6",
          "damage_types": [
            "fire"
          ],
          "descricao": "Após mover 3 quadrados, a Chifrada causa +2d6 de fogo."
        },
        {
          "id": "explosao_vapor",
          "name": "Explosão de Vapor",
          "action_type": "acao",
          "cooldown_turns": 6,
          "range": 2,
          "shape": "circle",
          "area_raio": 2,
          "damage": "8d6",
          "damage_types": [
            "fire"
          ],
          "save": "reflexos",
          "dc": 18,
          "success_effect": "metade",
          "descricao": "Recarga fixa de 6 rodadas. Círculo de raio 2 ao redor do Molochus; Reflexos CD 18 reduz 8d6 de fogo à metade."
        },
        {
          "id": "morte_explosiva",
          "name": "Morte Explosiva",
          "action_type": "passiva",
          "radius": 3,
          "damage": "8d6",
          "damage_types": [
            "fire"
          ],
          "save": "reflexos",
          "dc": 18,
          "duration": 3,
          "tick_damage": "1d6",
          "descricao": "Ao morrer, explode em raio 3. Reflexos CD 18 reduz 8d6 à metade; o chão fica em chamas por 3 rodadas."
        }
      ],
      "immunities": [
        "fire"
      ],
      "weaknesses": [
        {
          "type": "cold",
          "multiplier": 2,
          "descricao": "Gelo causa dano dobrado."
        },
        {
          "type": "water",
          "multiplier": 2,
          "descricao": "Água causa dano dobrado."
        }
      ],
      "loot_table": {
        "1-100": null
      },
      "ai_type": "agressivo",
      "undead": false,
      "subtipo": "besta_magica",
      "percepcao": 13
    },
    {
      "type": "medusa",
      "name": "Medusa",
      "emoji": "🐍",
      "boss": false,
      "tier": 5,
      "cr": 5,
      "hp": 43,
      "ac": 15,
      "natural_armor": 3,
      "movement": 6,
      "movement_exception": true,
      "vision_base": 0,
      "size": [
        1,
        1
      ],
      "porte": "medio",
      "image": "medusa",
      "portrait": "medusa_retrato",
      "str_": 10,
      "dex": 15,
      "con_": 16,
      "int_": 12,
      "fort": 5,
      "ref_": 4,
      "will": 4,
      "attacks": [
        {
          "name": "Arco Longo",
          "atk_bonus": 5,
          "damage": "1d8+2",
          "damage_types": [
            "physical"
          ],
          "num_attacks": 1,
          "range": 10,
          "categoria": "perfurante",
          "on_hit": "veneno_medusa",
          "poison_dc": 15
        },
        {
          "name": "Adaga",
          "atk_bonus": 5,
          "damage": "1d4+2",
          "damage_types": [
            "physical"
          ],
          "num_attacks": 1,
          "categoria": "perfurante",
          "on_hit": null
        },
        {
          "name": "Cobras do Cabelo",
          "atk_bonus": 5,
          "damage": "1d4+3",
          "damage_types": [
            "physical"
          ],
          "num_attacks": 1,
          "categoria": "perfurante",
          "on_hit": "veneno_medusa",
          "poison_dc": 15
        }
      ],
      "special_abilities": [
        {
          "id": "olhar_petrificante",
          "name": "Olhar Petrificante",
          "action_type": "passiva",
          "save": "vontade",
          "dc": 15,
          "descricao": "Sempre ativo. Uma criatura que veja a Medusa testa Vontade; falha gera uma marca de Petrificação e sucesso uma marca de Resistência. Três marcas de Petrificação petrificam; três de Resistência encerram o efeito."
        },
        {
          "id": "veneno_medusa",
          "name": "Veneno da Medusa",
          "action_type": "passiva",
          "poison_dc": 15,
          "descricao": "Fortitude CD 15; falha: +2d4 de veneno e -2 FOR/-2 CON por 1d6 rodadas; sucesso: +2 de veneno. O efeito não acumula e reinicia sua duração."
        }
      ],
      "immunities": [],
      "weaknesses": [],
      "loot_table": {
        "1-100": null
      },
      "ai_type": "medusa",
      "undead": false,
      "subtipo": "besta_magica",
      "percepcao": 13
    },
    {
      "type": "grande_medusa",
      "name": "Grande Medusa",
      "emoji": "🐍",
      "boss": false,
      "tier": 7,
      "cr": 7,
      "hp": 72,
      "ac": 15,
      "natural_armor": 3,
      "movement": 6,
      "movement_exception": true,
      "vision_base": 0,
      "size": [
        1,
        1
      ],
      "porte": "medio",
      "image": "medusa",
      "portrait": "medusa_retrato",
      "str_": 10,
      "dex": 15,
      "con_": 16,
      "int_": 12,
      "fort": 5,
      "ref_": 4,
      "will": 4,
      "attacks": [
        {
          "name": "Arco Longo",
          "atk_bonus": 5,
          "damage": "1d8+2",
          "damage_types": [
            "physical"
          ],
          "num_attacks": 1,
          "range": 10,
          "categoria": "perfurante",
          "on_hit": "veneno_medusa",
          "poison_dc": 15
        },
        {
          "name": "Adaga",
          "atk_bonus": 5,
          "damage": "1d4+2",
          "damage_types": [
            "physical"
          ],
          "num_attacks": 1,
          "categoria": "perfurante",
          "on_hit": null
        },
        {
          "name": "Cobras do Cabelo",
          "atk_bonus": 5,
          "damage": "1d4+3",
          "damage_types": [
            "physical"
          ],
          "num_attacks": 1,
          "categoria": "perfurante",
          "on_hit": "veneno_medusa",
          "poison_dc": 15
        }
      ],
      "special_abilities": [
        {
          "id": "olhar_petrificante",
          "name": "Olhar Petrificante",
          "action_type": "passiva",
          "save": "vontade",
          "dc": 15,
          "descricao": "Sempre ativo; acumula marcas de Petrificação ou Resistência enquanto a criatura vê a Medusa."
        },
        {
          "id": "veneno_medusa",
          "name": "Veneno da Medusa",
          "action_type": "passiva",
          "poison_dc": 15,
          "descricao": "Fortitude CD 15; falha: +2d4 de veneno e -2 FOR/-2 CON por 1d6 rodadas; sucesso: +2 de veneno."
        }
      ],
      "immunities": [],
      "weaknesses": [],
      "loot_table": {
        "1-100": null
      },
      "ai_type": "medusa",
      "undead": false,
      "subtipo": "besta_magica",
      "percepcao": 13
    },
    {
      "type": "grande_gorgona",
      "name": "Grande Gorgona",
      "emoji": "🐍",
      "boss": false,
      "tier": 9,
      "cr": 9,
      "hp": 127,
      "ac": 15,
      "natural_armor": 3,
      "movement": 6,
      "movement_exception": true,
      "vision_base": 0,
      "size": [
        1,
        1
      ],
      "porte": "medio",
      "image": "medusa",
      "portrait": "medusa_retrato",
      "str_": 10,
      "dex": 15,
      "con_": 16,
      "int_": 12,
      "fort": 5,
      "ref_": 4,
      "will": 4,
      "attacks": [
        {
          "name": "Arco Longo",
          "atk_bonus": 5,
          "damage": "1d8+2",
          "damage_types": [
            "physical"
          ],
          "num_attacks": 1,
          "range": 10,
          "categoria": "perfurante",
          "on_hit": "veneno_medusa",
          "poison_dc": 15
        },
        {
          "name": "Adaga",
          "atk_bonus": 5,
          "damage": "1d4+2",
          "damage_types": [
            "physical"
          ],
          "num_attacks": 1,
          "categoria": "perfurante",
          "on_hit": null
        },
        {
          "name": "Cobras do Cabelo",
          "atk_bonus": 5,
          "damage": "1d4+3",
          "damage_types": [
            "physical"
          ],
          "num_attacks": 1,
          "categoria": "perfurante",
          "on_hit": "veneno_medusa",
          "poison_dc": 15
        }
      ],
      "special_abilities": [
        {
          "id": "olhar_petrificante",
          "name": "Olhar Petrificante",
          "action_type": "passiva",
          "save": "vontade",
          "dc": 16,
          "descricao": "Sempre ativo; CD 16. Acumula marcas de Petrificação ou Resistência enquanto a criatura vê a Gorgona."
        },
        {
          "id": "veneno_medusa",
          "name": "Veneno da Medusa",
          "action_type": "passiva",
          "poison_dc": 15,
          "descricao": "Fortitude CD 15; falha: +2d4 de veneno e -2 FOR/-2 CON por 1d6 rodadas; sucesso: +2 de veneno."
        }
      ],
      "immunities": [],
      "weaknesses": [],
      "loot_table": {
        "1-100": null
      },
      "ai_type": "medusa",
      "undead": false,
      "subtipo": "besta_magica",
      "percepcao": 13
    }
  ],
  "monster_abilities": [
    {
      "id": "assassino_veneno_rapido",
      "source": "monstro",
      "name": "Veneno Rápido",
      "icon": "☠️",
      "action_type": "acao_livre",
      "cooldown_turns": 4,
      "uses_per_day": null,
      "descricao": "Ação livre antes de atacar. Consome um frasco de Agonia Sufocante e envenena uma arma por 3 acertos; prioriza a adaga e, se ela já estiver envenenada, usa a espada. Recarga: 4 rodadas."
    },
    {
      "id": "agarrar_aereo",
      "source": "monstro",
      "name": "Agarrão Aéreo",
      "icon": "🦅",
      "action_type": "passiva",
      "dc": 14,
      "save": "forca",
      "escape_saves": [
        "forca"
      ],
      "max_targets": 1,
      "automatic_damage": "1d4+2",
      "damage_types": [
        "physical"
      ],
      "damage_threshold": 5,
      "height_loss_per_threshold": 1,
      "descricao": "Ao acertar uma garra, Força CD 14 ou fica preso. A presa acompanha a Harpia horizontal e verticalmente; sofre 1d4+2 automático no início do turno dela. Cada 5 dano recebido pela Harpia reduz sua altura em 1. Escapar ou ser solto provoca queda."
    },
    {
      "id": "soltar_presa",
      "source": "monstro",
      "name": "Soltar Presa",
      "icon": "🪶",
      "action_type": "acao_livre",
      "ai_release_height": 4,
      "descricao": "Ação livre. Solta a criatura agarrada; ela sofre dano de queda conforme a altura atual."
    },
    {
      "id": "investida_poderosa_minotauro",
      "source": "monstro",
      "name": "Investida Poderosa",
      "icon": "🐂",
      "action_type": "passiva",
      "move_required": 3,
      "damage": "4d6+6",
      "attack_bonus": 4,
      "descricao": "Após mover pelo menos 3 casas, faz um único ataque de chifres (4d6+6) e não realiza outros ataques no turno."
    },
    {
      "id": "faro_implacavel_minotauro",
      "source": "monstro",
      "name": "Faro Implacável",
      "icon": "👃",
      "action_type": "passiva",
      "descricao": "Heróis não conseguem se esconder do minotauro com invisibilidade ou habilidades de furtividade do Ladino."
    },
    {
      "id": "amaldicoar_monstro",
      "source": "monstro",
      "name": "Amaldiçoar",
      "icon": "☠️",
      "action_type": "acao",
      "range": 4,
      "save": "vontade",
      "dc": 13,
      "curse_mode": "aleatoria",
      "curse_category": "leve",
      "descricao": "Amaldiçoa um alvo: configure a maldição específica ou uma aleatória por gravidade."
    },
    {
      "id": "causar_sangramento",
      "source": "monstro",
      "name": "Causar Sangramento",
      "icon": "🩸",
      "action_type": "passiva",
      "descricao": "Ataques que acertam aplicam Sangramento; acertos críticos também aplicam Hemorragia."
    },
    {
      "id": "causar_hemorragia",
      "source": "monstro",
      "name": "Causar Hemorragia",
      "icon": "🩸",
      "action_type": "passiva",
      "attack_index": 0,
      "cooldown_turns": 4,
      "descricao": "O ataque selecionado aplica Hemorragia ao acertar e entra em recarga."
    },
    {
      "id": "esqueleto_golpe_devastador",
      "source": "guilda",
      "name": "Golpe Devastador",
      "icon": "💥",
      "action_type": "acao_livre",
      "monster_effect": "golpe_devastador_multiplicador",
      "damage_multiplier": 1.25,
      "uses_per_day": null,
      "cooldown_turns": 4,
      "descricao": "O próximo acerto causa 1,25× o dano bruto. Recarga: 4 rodadas."
    },
    {
      "id": "disparada_cavalo_sela",
      "name": "Disparada",
      "icon": "💨",
      "action_type": "passiva",
      "cooldown_turns": 4,
      "descricao": "Dobra o deslocamento neste turno. Recarga: 4 rodadas.",
      "source": "monstro"
    },
    {
      "id": "sem_dor",
      "name": "Sem Dor",
      "action_type": "passiva",
      "source": "monstro"
    },
    {
      "id": "corpo_inerte",
      "name": "Corpo Inerte",
      "action_type": "passiva",
      "source": "monstro"
    },
    {
      "id": "vulnerabilidade",
      "name": "Vulnerabilidade",
      "action_type": "passiva",
      "saves": [
        "vontade"
      ],
      "penalty": 2,
      "descricao": "-2 em testes de Vontade",
      "source": "monstro"
    },
    {
      "id": "hero_bard_cancao_heroica",
      "source": "heroi",
      "source_id": "cancao_heroica",
      "source_class": "bard",
      "name": "Canção Heroica",
      "icon": "🎵",
      "descricao": "Ativa buffs musicais para aliados em raio de 5 quadrados",
      "action_type": "acao",
      "monster_effect": "vantagem_combate",
      "monster_maintenance": true
    },
    {
      "id": "bardo_provocacao",
      "name": "Provocação",
      "cooldown_turns": 4,
      "action_type": "acao_bonus",
      "descricao": "Um herói a até 3 casas testa Vontade CD 11 por até 3 turnos; a falha força aproximação e ataque ao bardo.",
      "source": "monstro"
    },
    {
      "id": "bardo_habilidade_instrumento",
      "name": "Habilidade do Instrumento",
      "cooldown_turns": 4,
      "action_type": "acao",
      "descricao": "Ativa a habilidade do instrumento equipado. Recarga de 4 rodadas.",
      "source": "monstro"
    },
    {
      "id": "regeneracao_troll",
      "name": "Regeneração Troll",
      "action_type": "passiva",
      "amount": 4,
      "descricao": "Recupera 4 PV no início do turno; ácido bloqueia a regeneração. Se chegar a 0 PV, retorna com 1 PV no próximo turno, exceto se o dano final tiver sido fogo ou se a regeneração estiver bloqueada por ácido.",
      "source": "monstro"
    },
    {
      "id": "golpe_devastador_troll",
      "name": "Golpe Devastador",
      "action_type": "acao_bonus",
      "cooldown_turns": 4,
      "descricao": "No próximo ataque de clava, dobra os dados de dano. Recarga: 4 rodadas.",
      "source": "monstro"
    },
    {
      "id": "pressao_constante_troll",
      "name": "Pressão Constante",
      "action_type": "acao_bonus",
      "cooldown_turns": 4,
      "range": 1,
      "ca_penalty": 2,
      "duration_rounds": 2,
      "descricao": "Um herói adjacente sofre -2 CA por 2 rodadas. Recarga: 4 rodadas.",
      "source": "monstro"
    },
    {
      "id": "investida_brutal_troll",
      "name": "Investida Brutal",
      "action_type": "passiva",
      "cooldown_turns": 5,
      "move_required": 3,
      "damage": "2d6",
      "push": 1,
      "descricao": "Após mover pelo menos 3 casas antes do ataque, acrescenta 2d6 de dano e empurra 1 casa. Recarga: 5 rodadas.",
      "source": "monstro"
    },
    {
      "id": "vigor_colossal",
      "name": "Vigor Colossal",
      "action_type": "passiva",
      "save_bonus": {
        "fortitude": 3
      },
      "descricao": "+3 em todos os testes de Fortitude.",
      "source": "monstro"
    },
    {
      "id": "disparo_teia",
      "name": "Disparo de Teia",
      "action_type": "acao",
      "uses_per_combat": 1,
      "range": 4,
      "target": "single",
      "dc": 11,
      "save": "reflexos",
      "damage": null,
      "damage_types": [],
      "effect": "perde_turno",
      "effect_duration": 1,
      "source": "monstro"
    },
    {
      "id": "envenenar",
      "name": "Envenenar",
      "action_type": "passiva",
      "attack_index": 1,
      "veneno_id": "veneno_escorpiao_pedra",
      "poison_dc": 11,
      "descricao": "Vincula um veneno escolhido a um dos ataques da criatura.",
      "source": "monstro"
    },
    {
      "id": "veneno_lacralion",
      "name": "Veneno do Lacralion",
      "action_type": "passiva",
      "attack_index": 2,
      "poison_dc": 14,
      "extra_damage": "1d4",
      "descricao": "Ao acertar o Ferrão, Fortitude CD 14; falha: 1d4 de dano adicional e Sangramento.",
      "source": "monstro"
    },
    {
      "id": "agarrar_lacralion",
      "name": "Agarrão",
      "action_type": "passiva",
      "attack_index": 0,
      "dc": 16,
      "save": "fortitude",
      "escape_saves": [
        "fortitude"
      ],
      "max_targets": 1,
      "descricao": "Quando a Pinça acerta, o alvo fica Imobilizado. Escape: Fortitude CD 16.",
      "source": "monstro"
    },
    {
      "id": "dano_retaliacao",
      "name": "Dano de Retaliação",
      "action_type": "passiva",
      "damage": "1d4",
      "damage_types": [
        "physical"
      ],
      "descricao": "Quem acertar a criatura com um ataque corpo a corpo sofre 1d4 de dano físico.",
      "source": "monstro"
    },
    {
      "id": "predador_implacavel",
      "name": "Predador Implacável",
      "action_type": "passiva",
      "descricao": "Pode manter dois inimigos Imobilizados ao mesmo tempo.",
      "source": "monstro"
    },
    {
      "id": "movimento_erratico",
      "name": "Movimento Errático",
      "action_type": "passiva",
      "descricao": "Ignora penalidades de movimento de Água e Água Profunda",
      "source": "monstro"
    },
    {
      "id": "sem_instinto",
      "name": "Sem Instinto",
      "action_type": "passiva",
      "descricao": "Nunca foge nem recua — avança até ser destruído",
      "source": "monstro"
    },
    {
      "id": "agarrar",
      "name": "Agarrar",
      "action_type": "passiva",
      "dc": 14,
      "save": "fortitude",
      "descricao": "Ao acertar a mordida, o alvo testa Fortitude CD 14; falha: fica preso.",
      "source": "monstro"
    },
    {
      "id": "atq_mandibula",
      "name": "Ataque de Mandíbula",
      "action_type": "passiva",
      "damage": "1d10+4",
      "descricao": "Se houver uma presa agarrada e adjacente, causa 1d10+4 de dano automático.",
      "source": "monstro"
    },
    {
      "id": "arrastar",
      "name": "Arrastar",
      "action_type": "passiva",
      "descricao": "Uma criatura presa acompanha os movimentos do Jacaré, permanecendo adjacente.",
      "source": "monstro"
    },
    {
      "id": "movimento_agua_sem_penalidade",
      "name": "Deslocamento Aquático",
      "action_type": "passiva",
      "ignora_penalidade_agua": true,
      "descricao": "Move normalmente em água e água profunda; não evita efeitos de redemoinhos.",
      "source": "monstro"
    },
    {
      "id": "constricao",
      "name": "Constrição",
      "action_type": "passiva",
      "dc": 11,
      "save": "fortitude",
      "escape_saves": [
        "fortitude"
      ],
      "descricao": "Ao acertar, alvo testa FOR CD 11 — falha: preso",
      "source": "monstro"
    },
    {
      "id": "esmagar",
      "name": "Esmagar",
      "action_type": "passiva",
      "descricao": "Enquanto preso e adjacente: 1d6 dano automático por turno",
      "source": "monstro"
    },
    {
      "id": "contagiar",
      "name": "Contagiar",
      "action_type": "passiva",
      "attack_index": 0,
      "dc": 10,
      "save": "fortitude",
      "disease_severity": "leve",
      "descricao": "Ao acertar a mordida, alvo testa Fortitude CD 10 ou contrai doença leve",
      "source": "monstro"
    },
    {
      "id": "ataque_rapido",
      "name": "Ataque Rápido",
      "action_type": "passiva",
      "descricao": "Se não se mover no turno: +1 no ataque",
      "source": "monstro"
    },
    {
      "id": "camuflagem_natural",
      "name": "Camuflagem Natural",
      "action_type": "passiva",
      "descricao": "+2 CA contra o primeiro ataque em terreno natural",
      "source": "monstro"
    },
    {
      "id": "toque_putrefato",
      "name": "Toque Putrefato",
      "action_type": "passiva",
      "descricao": "Ao acertar: +1 nível de dano em equipamento orgânico do alvo (couro/madeira/tecido)",
      "source": "monstro"
    },
    {
      "id": "corrosao_viva",
      "name": "Corrosão Viva",
      "action_type": "passiva",
      "descricao": "Alvo sem armadura: 1 dano/turno por 2 turnos (acumula a cada acerto)",
      "source": "monstro"
    },
    {
      "id": "absorver_materia",
      "name": "Absorver Matéria",
      "action_type": "passiva",
      "descricao": "Quando destrói um item orgânico: recupera 1d4 HP",
      "source": "monstro"
    },
    {
      "id": "furia",
      "name": "Fúria",
      "action_type": "passiva",
      "descricao": "Com HP < 50%: +2 de dano em todos os ataques",
      "source": "monstro"
    },
    {
      "id": "golpe_devastador_urso_pardo",
      "name": "Golpe Devastador II",
      "icon": "💥",
      "action_type": "acao_bonus",
      "cooldown_turns": 4,
      "descricao": "A cada 4 rodadas, dobra os dados da próxima Mordida; o modificador fixo não é dobrado.",
      "source": "monstro"
    },
    {
      "id": "investida_heroica_urso_pardo",
      "name": "Investida Heroica",
      "icon": "⚡",
      "action_type": "passiva",
      "cooldown_turns": 0,
      "descricao": "No primeiro avanço do combate, dobra o movimento para se aproximar. Se avançar 2 casas seguidas na mesma direção, a próxima mordida tem vantagem e +2 de dano.",
      "source": "monstro"
    },
    {
      "id": "investida_brutal",
      "name": "Investida Brutal",
      "action_type": "passiva",
      "descricao": "Se mover antes de atacar: +2 de dano",
      "source": "monstro"
    },
    {
      "id": "furia_cega",
      "name": "Fúria Cega",
      "action_type": "passiva",
      "descricao": "Se sofreu dano na rodada anterior: +1 de dano, mas -1 CA",
      "source": "monstro"
    },
    {
      "id": "arremesso",
      "name": "Arremesso",
      "action_type": "acao_bonus",
      "descricao": "Arremesso 1d4+2 (alcance 3) como ação bônus; 1 natural quebra a arma",
      "source": "monstro"
    },
    {
      "id": "envenenar_arma",
      "name": "Envenenar Arma",
      "action_type": "passiva",
      "descricao": "A IA aplica uma dose da bolsa à adaga como ação livre.",
      "source": "monstro"
    },
    {
      "id": "hero_rogue_esconder_sombras",
      "source": "heroi",
      "source_id": "esconder_sombras",
      "source_class": "rogue",
      "name": "Esconder nas Sombras",
      "icon": "🌑",
      "descricao": "Ação bônus. d20+DES vs percepção dos monstros. Pode atacar na mesma rodada usando a ação principal, com vantagem. Invisível (não é alvo) enquanto ativo. Manutenção 🍖-1 💧-1/turno.",
      "action_type": "acao",
      "monster_effect": "vantagem_combate",
      "monster_maintenance": true,
      "guild_progressions": [
        {
          "id": "ladino_esconder_2",
          "level": 2,
          "requires": null,
          "name": "Esconder nas Sombras II",
          "icon": "🌑",
          "description": "+2 na chance de se esconder nas sombras."
        },
        {
          "id": "ladino_esconder_3",
          "level": 3,
          "requires": "ladino_esconder_2",
          "name": "Esconder nas Sombras III",
          "icon": "🌑",
          "description": "Ao ser revelado, +2 de CA por 1 rodada."
        }
      ]
    },
    {
      "id": "hero_rogue_ataque_furtivo",
      "source": "heroi",
      "source_id": "ataque_furtivo",
      "source_class": "rogue",
      "name": "Ataque Furtivo",
      "icon": "🗡️",
      "descricao": "Passiva. +2d4 dano extra ao atacar escondido nas sombras, invisível ou pelas costas do alvo. +1d4 por faixa de nível.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_progressions": [
        {
          "id": "ladino_furtivo_2",
          "level": 2,
          "requires": null,
          "name": "Ataque Furtivo II",
          "icon": "🗡️",
          "description": "Ataque Furtivo também dispara pelo flanco do alvo e se há aliado adjacente a ele."
        },
        {
          "id": "ladino_furtivo_3",
          "level": 3,
          "requires": "ladino_furtivo_2",
          "name": "Ataque Furtivo Supremo",
          "icon": "🗡️",
          "description": "1×/inimigo/rodada: quando um aliado acerta um inimigo, Luccas reage com um Ataque Furtivo nele."
        }
      ]
    },
    {
      "id": "bandido_esconder_se",
      "name": "Esconder-se 1",
      "action_type": "acao_bonus",
      "cooldown_turns": 4,
      "descricao": "Tenta esconder-se contra a Percepção dos observadores; sucesso oculta o bandido até atacar.",
      "source": "monstro"
    },
    {
      "id": "bandido_preparar_armadilha",
      "name": "Preparar Armadilha",
      "action_type": "acao",
      "cooldown_turns": 3,
      "descricao": "Cada bandido sorteia lâmina escondida, armadilha incendiária ou rede. Prepara sua fórmula conhecida em uma casa livre adjacente; a preparação substitui o ataque do turno. Recarga de 3 rodadas.",
      "source": "monstro"
    },
    {
      "id": "capanga_mira_certeira",
      "name": "Mira Certeira",
      "action_type": "passiva",
      "cooldown_turns": 2,
      "descricao": "+2 no próximo ataque.",
      "source": "monstro"
    },
    {
      "id": "capanga_golpe_devastador",
      "name": "Golpe Devastador",
      "action_type": "passiva",
      "cooldown_turns": 4,
      "descricao": "Aumenta em 50% o dado do próximo ataque.",
      "source": "monstro"
    },
    {
      "id": "capanga_furia_berserker",
      "name": "Fúria Berserker",
      "action_type": "passiva",
      "cooldown_turns": 8,
      "descricao": "Desfere um ataque adicional.",
      "source": "monstro"
    },
    {
      "id": "covardia_kobold",
      "name": "Covardia Instintiva",
      "action_type": "passiva",
      "dc": 10,
      "save": "vontade",
      "effect": "medo_kobold",
      "effect_duration": 2,
      "source": "monstro"
    },
    {
      "id": "bola_fogo",
      "name": "Bola de Fogo",
      "action_type": "magia",
      "uses_per_combat": 1,
      "circulo": 1,
      "source": "monstro"
    },
    {
      "id": "medo",
      "name": "Medo",
      "action_type": "magia",
      "uses_per_combat": 1,
      "circulo": 1,
      "source": "monstro"
    },
    {
      "id": "amaldicoar",
      "name": "Amaldiçoar",
      "action_type": "magia",
      "uses_per_combat": 1,
      "circulo": 1,
      "source": "monstro"
    },
    {
      "id": "dominar_morto_vivo",
      "name": "Dominar Morto-Vivo",
      "action_type": "acao",
      "range": 4,
      "circulo": 3,
      "source": "monstro"
    },
    {
      "id": "mestre_dos_mortos",
      "name": "Mestre dos Mortos",
      "action_type": "acao",
      "uses_per_combat": 1,
      "descricao": "Na primeira ação, conjura 2 esqueletos humanos ou animais à escolha do Mestre",
      "source": "monstro"
    },
    {
      "id": "concentracao_sombria",
      "name": "Concentração Sombria",
      "action_type": "passiva",
      "descricao": "Ao sofrer dano: Vontade CD 10 ou perde a ação de magia no turno",
      "source": "monstro"
    },
    {
      "id": "essencia_profana",
      "name": "Essência Profana",
      "action_type": "passiva",
      "descricao": "Sofre dano dobrado de efeitos sagrados/luz",
      "source": "monstro"
    },
    {
      "id": "resistencia_morta",
      "name": "Resistência Morta",
      "action_type": "passiva",
      "dc": 10,
      "save": "fortitude",
      "descricao": "A 0 HP: Fortitude CD 10 + metade do dano excedente (arredonda para cima) → fica com 1 HP (dano sagrado/luz ignora e destrói de vez)",
      "source": "monstro"
    },
    {
      "id": "infeccao",
      "name": "Infecção",
      "action_type": "passiva",
      "attack_index": 0,
      "dc": 10,
      "save": "fortitude",
      "disease_severity": "leve",
      "descricao": "Ao acertar o ataque selecionado: alvo testa Fortitude CD 10 ou contrai 1 sintoma leve",
      "source": "monstro"
    },
    {
      "id": "lento_incansavel",
      "name": "Lento e Incansável",
      "action_type": "passiva",
      "descricao": "Não corre nem foge — avança sem parar",
      "source": "monstro"
    },
    {
      "id": "corpo_morto",
      "name": "Corpo Morto",
      "action_type": "passiva",
      "descricao": "Não come, bebe nem respira",
      "source": "monstro"
    },
    {
      "id": "mordida_corrosiva",
      "name": "Mordida Corrosiva",
      "action_type": "passiva",
      "descricao": "Ao acertar: +1 nível de dano na arma OU armadura metálica do alvo",
      "source": "monstro"
    },
    {
      "id": "devorar_metal",
      "name": "Devorar Metal",
      "action_type": "passiva",
      "descricao": "Item a 3 níveis é destruído e o Devorador recupera 1d6 HP",
      "source": "monstro"
    },
    {
      "id": "alimentacao_metalica",
      "name": "Alimentação Metálica",
      "action_type": "passiva",
      "descricao": "Gasta a ação para consumir item metálico no chão e recuperar 1d6 HP",
      "source": "monstro"
    },
    {
      "id": "manto_escuridao",
      "name": "Manto de Escuridão",
      "action_type": "magia",
      "uses_per_combat": 1,
      "circulo": 1,
      "descricao": "Cria uma área de escuridão centrada em si (1x por combate)",
      "source": "monstro"
    },
    {
      "id": "ataque_das_sombras",
      "name": "Ataque das Sombras",
      "action_type": "passiva",
      "descricao": "Se o alvo não o enxerga (bugbear oculto OU alvo na escuridão sem visão no escuro): +2 ataque e +1d6 de dano em TODOS os ataques",
      "source": "monstro"
    },
    {
      "id": "cacador_das_trevas",
      "name": "Caçador das Trevas",
      "action_type": "passiva",
      "descricao": "Em área escura: +2 CA, +1 ataque e sempre pode usar Ataque das Sombras",
      "source": "monstro"
    },
    {
      "id": "desaparecer_nas_sombras",
      "name": "Desaparecer nas Sombras",
      "action_type": "acao_livre",
      "cooldown_turns": 5,
      "descricao": "Só na escuridão (após Manto): fica oculto (imune a ataques à distância; corpo a corpo -4), move até 3, até o início do próximo turno",
      "source": "monstro"
    },
    {
      "id": "visao_perfeita_escuro",
      "name": "Visão no Escuro",
      "action_type": "passiva",
      "descricao": "Enxerga perfeitamente no escuro — não sofre penalidades nas trevas",
      "source": "monstro"
    },
    {
      "id": "golpe_brutal",
      "name": "Golpe Brutal",
      "action_type": "ataque",
      "cooldown_turns": 3,
      "descricao": "+2 de dano ao ataque (recarga 3 rodadas); usado para finalizar",
      "source": "monstro"
    },
    {
      "id": "forca_descomunal",
      "name": "Força Descomunal",
      "action_type": "ataque",
      "cooldown_turns": 4,
      "save": "fortitude",
      "dc": 10,
      "descricao": "Ataque normal; se acertar, Fortitude CD 10 ou atordoado (perde a próxima rodada). Recarga 4 rodadas",
      "source": "monstro"
    },
    {
      "id": "lento_previsivel",
      "name": "Lento e Previsível",
      "action_type": "passiva",
      "descricao": "Se errar um ataque: -2 de CA até o próximo turno",
      "source": "monstro"
    },
    {
      "id": "corpo_energetico",
      "name": "Corpo Energético",
      "action_type": "passiva",
      "damage": "1d4",
      "damage_types": [
        "fire"
      ],
      "descricao": "Pode atravessar um quadrado ocupado, causa 1d4 de fogo ao ocupante e termina em uma casa livre.",
      "source": "monstro"
    },
    {
      "id": "morte_explosiva",
      "name": "Morte Explosiva",
      "action_type": "passiva",
      "damage": "4d6",
      "damage_types": [
        "fire"
      ],
      "radius": 1,
      "save": "reflexos",
      "dc": 13,
      "duration": 2,
      "tick_damage": "1d6",
      "descricao": "Ao morrer, explode em raio 1: 4d6 de fogo; Reflexos CD 13 reduz a metade. Chamas persistem por 2 rodadas.",
      "source": "monstro"
    },
    {
      "id": "intensidade",
      "name": "Intensidade",
      "action_type": "passiva",
      "descricao": "As chamas ignoram reduções leves de dano de fogo (não ignora resistência à metade).",
      "source": "monstro"
    },
    {
      "id": "congelamento_progressivo",
      "name": "Congelamento Progressivo",
      "action_type": "passiva",
      "descricao": "Ao acertar, reduz o movimento em 1 por 2 turnos; acumula até –3 e renova a duração.",
      "source": "monstro"
    },
    {
      "id": "nucleo_frio",
      "name": "Núcleo Frio",
      "action_type": "passiva",
      "descricao": "Reduz em 2 todo dano recebido, exceto fogo.",
      "source": "monstro"
    },
    {
      "id": "raio_congelante",
      "name": "Raio Congelante",
      "action_type": "magia",
      "cooldown_turns": 6,
      "circulo": 1,
      "descricao": "Conjurador nível 2. Dano de 3d4 sem teste de resistência; Fortitude apenas para evitar a paralisia. Recarga 6 rodadas.",
      "source": "monstro"
    },
    {
      "id": "impacto_devastador",
      "name": "Impacto Devastador",
      "action_type": "passiva",
      "descricao": "Se não se mover no turno, causa +4 de dano.",
      "source": "monstro"
    },
    {
      "id": "inabalavel",
      "name": "Inabalável",
      "action_type": "passiva",
      "descricao": "Não pode ser imobilizado por redes, cola ou efeitos equivalentes.",
      "source": "monstro"
    },
    {
      "id": "sobrecarga",
      "name": "Sobrecarga",
      "action_type": "passiva",
      "descricao": "Ao acertar o mesmo alvo na rodada seguinte, causa +1d4 de eletricidade.",
      "source": "monstro"
    },
    {
      "id": "salto_eletrico",
      "name": "Condução Elétrica",
      "action_type": "passiva",
      "descricao": "Ignora a CA concedida por armaduras de metal.",
      "source": "monstro"
    },
    {
      "id": "relampago",
      "name": "Relâmpago",
      "action_type": "magia",
      "cooldown_turns": 6,
      "circulo": 1,
      "descricao": "Conjurador nível 3. Linha reta de 6 casas, 3d6 por impacto; Reflexos reduz à metade e a descarga ricocheteia de volta. Recarga 6 rodadas.",
      "source": "monstro"
    },
    {
      "id": "corpo_intangivel",
      "name": "Corpo Intangível",
      "action_type": "passiva",
      "descricao": "Não sofre dano de armas físicas.",
      "source": "monstro"
    },
    {
      "id": "golpe_vento",
      "name": "Golpe de Vento",
      "action_type": "passiva",
      "descricao": "Ao acertar, empurra o alvo em 1 quadrado.",
      "source": "monstro"
    },
    {
      "id": "velocidade_vento",
      "name": "Velocidade do Vento",
      "action_type": "passiva",
      "descricao": "Atravessa quadrados ocupados, mas deve terminar o movimento em uma casa livre.",
      "source": "monstro"
    },
    {
      "id": "voo",
      "name": "Voo",
      "action_type": "passiva",
      "descricao": "Move-se no ar na altura 2; ataques à distância consideram a diferença vertical.",
      "source": "monstro"
    },
    {
      "id": "turbilhao",
      "name": "Turbilhão",
      "action_type": "acao",
      "cooldown_turns": 2,
      "damage": "1d8",
      "radius": 1,
      "dc": 13,
      "save": "reflexos",
      "descricao": "Área de 1 quadrado: 1d8; Reflexos CD 13. Falha perde a próxima ação; sucesso perde o movimento.",
      "source": "monstro"
    },
    {
      "id": "corpo_fluido",
      "name": "Corpo Fluido",
      "action_type": "passiva",
      "descricao": "Sofre metade do dano de armas físicas.",
      "source": "monstro"
    },
    {
      "id": "onda_envolvente",
      "name": "Onda Envolvente / Afogar",
      "action_type": "passiva",
      "damage": "1d6",
      "dc": 12,
      "escape_saves": [
        "fortitude"
      ],
      "descricao": "Ao acertar, prende uma criatura média; presa sofre 1d6 de água por rodada e testa FOR CD 12 para escapar. Sobre Água/Água Profunda, sofre +1d6 por rodada.",
      "source": "monstro"
    },
    {
      "id": "mare_viva",
      "name": "Maré Viva",
      "action_type": "passiva",
      "descricao": "No início do turno, recupera 1d6 HP se estiver sobre ou adjacente a Água/Água Profunda.",
      "source": "monstro"
    },
    {
      "id": "solidificar_frio",
      "name": "Solidificar",
      "action_type": "passiva",
      "descricao": "Frio em 2 rodadas consecutivas remove a resistência física por 2 rodadas.",
      "source": "monstro"
    },
    {
      "id": "olfato_agucado",
      "name": "Olfato Aguçado",
      "action_type": "passiva",
      "descricao": "Detecta invisíveis e impede ocultação.",
      "source": "monstro"
    },
    {
      "id": "pele_amaldicoada",
      "name": "Pele Amaldiçoada",
      "action_type": "passiva",
      "descricao": "Armas não mágicas e sem prata causam metade do dano.",
      "source": "monstro"
    },
    {
      "id": "regeneracao_lobisomem",
      "name": "Regeneração",
      "action_type": "passiva",
      "descricao": "Recupera 2 HP no início do turno, exceto após dano mágico ou de prata.",
      "source": "monstro"
    },
    {
      "id": "furia_bestial_lobisomem",
      "name": "Fúria Bestial",
      "action_type": "passiva",
      "descricao": "Com 12 HP ou menos: +2 ataque e dano.",
      "source": "monstro"
    },
    {
      "id": "regeneracao_lobisomem_alfa",
      "name": "Regeneração Alfa",
      "action_type": "passiva",
      "amount": 5,
      "descricao": "Recupera 5 PV por turno e pode voltar com 1 PV ao cair, salvo morte definitiva por prata ou fogo.",
      "source": "monstro"
    },
    {
      "id": "reducao_vampirica",
      "name": "Redução de Dano 5",
      "action_type": "passiva",
      "descricao": "Reduz em 5 o dano físico de armas comuns. Prata, armas mágicas e dano sem arma ignoram a redução.",
      "source": "monstro"
    },
    {
      "id": "cura_acelerada_vampirica",
      "name": "Cura Acelerada",
      "action_type": "passiva",
      "descricao": "Recupera 5 PV no início do turno. Sofrer dano de fogo ou sagrado bloqueia a próxima cura.",
      "source": "monstro"
    },
    {
      "id": "drenar_vida",
      "name": "Drenar Vida",
      "action_type": "passiva",
      "descricao": "A Mordida cura o vampiro pelos PV efetivamente retirados do alvo.",
      "source": "monstro"
    },
    {
      "id": "ressurreicao_vampirica",
      "name": "Ressurreição Vampírica",
      "action_type": "passiva",
      "descricao": "Volta uma vez com metade dos PV após 1d4 rodadas. Um golpe letal sagrado impede o retorno.",
      "source": "monstro"
    },
    {
      "id": "encantar_vampirico",
      "name": "Encantar",
      "action_type": "acao",
      "dc": 12,
      "cooldown_turns": 3,
      "descricao": "Um herói visível em até 4 casas testa Vontade (CD 12). Se falhar, gasta a próxima ação principal tentando atacar um aliado. Recarga: 3 rodadas.",
      "source": "monstro"
    },
    {
      "id": "encantar_area_vampirico",
      "name": "Encantar em Área",
      "action_type": "acao",
      "dc": 13,
      "range": 4,
      "cooldown_turns": 2,
      "descricao": "Heróis visíveis em até 4 casas do vampiro testam Vontade (CD 13). Quem falhar gasta a próxima ação principal tentando atacar um aliado. Recarga: 2 rodadas.",
      "source": "monstro"
    },
    {
      "id": "comandar_escravos",
      "name": "Comandar Escravos",
      "action_type": "passiva",
      "descricao": "Escravos Vampíricos aliados na mesma sala recebem +1 no ataque e no dano. O bônus não acumula.",
      "source": "monstro"
    },
    {
      "id": "encantar_supremo_vampirico",
      "name": "Encantar Supremo em Área",
      "action_type": "acao",
      "dc": 14,
      "range": 6,
      "cooldown_turns": 2,
      "descricao": "Heróis visíveis em até 6 casas do vampiro testam Vontade (CD 14). Quem falhar gasta a próxima ação principal tentando atacar um aliado. Recarga: 2 rodadas.",
      "source": "monstro"
    },
    {
      "id": "comandar_vampiros",
      "name": "Comandar Vampiros",
      "action_type": "passiva",
      "descricao": "Escravos Vampíricos, Jovens e Anciões aliados na mesma sala recebem +1 no ataque e no dano. O bônus não acumula.",
      "source": "monstro"
    },
    {
      "id": "movimento_aquatico",
      "name": "Movimento Aquático",
      "action_type": "passiva",
      "ignora_pantano": true,
      "descricao": "Move 6 quadrados normalmente em terra, água, água profunda e pântano; ignora a penalidade de movimento do pântano.",
      "source": "monstro"
    },
    {
      "id": "veneno_charcos",
      "name": "Veneno",
      "action_type": "passiva",
      "attack_index": 3,
      "poison_dc": 15,
      "effect": "perde_movimento",
      "descricao": "Ao acertar o Ferrão, Fortitude CD 15; falha: perde a ação de movimento no próximo turno.",
      "source": "monstro"
    },
    {
      "id": "tentaculos_imobilizar",
      "name": "Tentáculos",
      "action_type": "passiva",
      "attack_index": 1,
      "hits_needed": 2,
      "dc": 17,
      "save": "fortitude",
      "escape_saves": [
        "fortitude"
      ],
      "max_targets": 1,
      "descricao": "Se dois Tentáculos acertarem o mesmo alvo, ele fica Imobilizado. Escape: Fortitude CD 17.",
      "source": "monstro"
    },
    {
      "id": "constricao_charcos",
      "name": "Constrição",
      "action_type": "passiva",
      "damage": "1d6+5",
      "damage_types": [
        "physical"
      ],
      "descricao": "No início do turno, criaturas Imobilizadas sofrem 1d6+5. Enquanto presas, não podem se afastar.",
      "source": "monstro"
    },
    {
      "id": "ferrao_paralitico",
      "name": "Ferrão Paralítico",
      "action_type": "passiva",
      "attack_index": 3,
      "dc": 17,
      "save": "fortitude",
      "effect": "perde_movimento",
      "descricao": "Ao acertar o Ferrão, Fortitude CD 17; falha: perde a ação de movimento no próximo turno.",
      "source": "monstro"
    },
    {
      "id": "nuvem_acida",
      "name": "Nuvem Ácida",
      "action_type": "acao",
      "cooldown_turns": 4,
      "range": 4,
      "radius": 1,
      "duration": 2,
      "initial_damage": "2d6",
      "tick_damage": "1d6",
      "damage_types": [
        "acid"
      ],
      "descricao": "Recarga 4 rodadas. Centro no alvo; raio 1. Causa 2d6 ao surgir e 1d6 no turno de cada criatura dentro da área.",
      "source": "monstro"
    },
    {
      "id": "mandibulas_colossais",
      "name": "Mandíbulas Aprisionadoras",
      "action_type": "passiva",
      "attack_index": 0,
      "dc": 17,
      "save": "fortitude",
      "escape_saves": [
        "forca",
        "fortitude"
      ],
      "automatic_damage": "4d12+7",
      "max_targets": 1,
      "descricao": "Ao acertar a Mordida, Fortitude CD 17 ou fica Preso. No início do turno seguinte do Tiranossauro, a presa é sacudida (Sacudida Jurássica).",
      "source": "monstro"
    },
    {
      "id": "sacudida_jurassica",
      "name": "Sacudida Jurássica",
      "action_type": "passiva",
      "bite_damage": "4d12+7",
      "extra_damage": "2d6",
      "wall_damage": "2d6",
      "damage_types": [
        "physical"
      ],
      "throw_distance": 4,
      "descricao": "No início do turno do Tiranossauro, a criatura Presa sofre o dano da Mordida (4d12+7) +2d6, é solta e arremessada 4 casas. Se colidir com um obstáculo sólido antes do fim do arremesso, sofre +2d6 de dano físico.",
      "source": "monstro"
    },
    {
      "id": "cauda_derrubadora",
      "name": "Caudada Derrubadora",
      "action_type": "passiva",
      "attack_index": 1,
      "dc": 16,
      "save": "reflexos",
      "descricao": "Ao acertar a Caudada, Reflexos CD 16 ou fica Derrubado e perde o movimento no próximo turno.",
      "source": "monstro"
    },
    {
      "id": "sacudida_brutal",
      "name": "Sacudida Brutal",
      "action_type": "acao",
      "cooldown_turns": 5,
      "damage": "4d6",
      "damage_types": [
        "physical"
      ],
      "throw_distance": 2,
      "descricao": "Recarga fixa de 5 rodadas. Uma criatura Presa sofre 4d6 e é arremessada 2 quadrados; depois deixa de estar Presa.",
      "source": "monstro"
    },
    {
      "id": "couro_espesso",
      "name": "Couro Espesso",
      "action_type": "passiva",
      "descricao": "RD 4 contra armas comuns.",
      "source": "monstro"
    },
    {
      "id": "metabolismo_vulneravel",
      "name": "Metabolismo Vulnerável",
      "action_type": "passiva",
      "poison_save_penalty": -2,
      "poison_multiplier": 2,
      "descricao": "-2 em Fortitude contra venenos; dano de veneno dobrado; veneno ignora a RD.",
      "source": "monstro"
    },
    {
      "id": "engolir",
      "name": "Engolir",
      "action_type": "acao",
      "dc": 22,
      "save": "fortitude",
      "acid_damage": "3d6",
      "stomach_hp": 20,
      "escape_dc": 22,
      "descricao": "No início do turno, tenta engolir uma criatura Presa. Fortitude CD 22; falha: Engolida. O alvo sofre 3d6 ácido por turno e fica invisível para o exterior.",
      "source": "monstro"
    },
    {
      "id": "abrir_caminho",
      "name": "Abrir Caminho",
      "action_type": "passiva",
      "damage_threshold": 20,
      "internal_damage": "2d6",
      "uses_per_combat": 1,
      "descricao": "A criatura Engolida pode atacar o estômago. Ao causar 20 dano interno, é cuspida; o monstro sofre 2d6 e perde o próximo ataque.",
      "source": "monstro"
    },
    {
      "id": "passo_devastador",
      "name": "Passo Devastador",
      "action_type": "passiva",
      "move_required": 4,
      "damage": "3d6",
      "damage_types": [
        "physical"
      ],
      "push": 1,
      "descricao": "Após mover 4 ou mais quadrados, todas as criaturas adjacentes ao destino sofrem 3d6 e são empurradas 1 quadrado, inclusive aliados.",
      "source": "monstro"
    },
    {
      "id": "couro_titanico",
      "name": "Couro Titânico",
      "action_type": "passiva",
      "descricao": "RD 7 contra armas comuns.",
      "source": "monstro"
    },
    {
      "id": "metabolismo_instavel",
      "name": "Metabolismo Instável",
      "action_type": "passiva",
      "poison_save_penalty": -2,
      "poison_multiplier": 2,
      "descricao": "-2 em Fortitude contra venenos; dano de veneno dobrado; falha contra veneno também causa Lento por 1 rodada.",
      "source": "monstro"
    },
    {
      "id": "alcance_enorme",
      "name": "Alcance Enorme",
      "action_type": "passiva",
      "reach": 2,
      "descricao": "Ataques corpo a corpo atingem alvos a até 2 quadrados.",
      "source": "monstro"
    },
    {
      "id": "arremesso_colossal",
      "name": "Arremesso Colossal",
      "action_type": "acao",
      "range": 8,
      "attack_bonus": 1,
      "attack_attribute": "dex",
      "damage": "2d6",
      "damage_attribute": "str_",
      "apply_attribute_damage": true,
      "attribute_mod_base": 0,
      "descricao": "Arremessa um objeto a até 8 quadrados; usa DES no ataque e o bônus de FOR no dano.",
      "source": "monstro"
    },
    {
      "id": "golpe_esmagador",
      "name": "Golpe Esmagador",
      "action_type": "passiva",
      "attack_index": 0,
      "dc": 17,
      "save": "fortitude",
      "effect": "perde_turno",
      "effect_duration": 1,
      "descricao": "Ao acertar a Clava Gigante, Fortitude CD 17; falha: fica atordoado e perde a próxima rodada.",
      "source": "monstro"
    },
    {
      "id": "investida_colossal",
      "name": "Investida Colossal",
      "action_type": "passiva",
      "attack_index": 0,
      "move_required": 3,
      "straight": true,
      "attack_bonus": 2,
      "damage_bonus": 4,
      "descricao": "Após mover 3 ou mais quadrados em linha reta antes da Clava: +2 no ataque e +4 no dano.",
      "source": "monstro"
    },
    {
      "id": "pisoteio_colossal",
      "name": "Pisoteio Colossal",
      "action_type": "passiva",
      "move_required": 4,
      "straight": true,
      "damage": "2d6",
      "damage_attribute": "str_",
      "descricao": "Após mover 4 ou mais quadrados em linha reta, personagens atravessados sofrem 2d6 + FOR.",
      "source": "monstro"
    },
    {
      "id": "presenca_aterradora",
      "name": "Presença Aterradora",
      "action_type": "passiva",
      "radius": 4,
      "dc": 13,
      "save": "vontade",
      "attack_penalty": -1,
      "duration_rounds": 1,
      "descricao": "No início do combate, heróis em até 4 quadrados testam Vontade; falha: -1 no ataque na primeira rodada.",
      "source": "monstro"
    },
    {
      "id": "furia_selvagem_ciclope",
      "name": "Fúria Selvagem",
      "action_type": "passiva",
      "threshold": 0.5,
      "attack_bonus": 2,
      "damage_bonus": 4,
      "ac_penalty": -4,
      "descricao": "Com metade dos PV ou menos: +2 no ataque, +4 no dano e -4 na CA.",
      "source": "monstro"
    },
    {
      "id": "visao_limitada_ciclope",
      "name": "Visão Limitada",
      "action_type": "passiva",
      "hide_bonus": 2,
      "descricao": "Personagens usando Esconder-se recebem +2 no teste contra o Ciclope.",
      "source": "monstro"
    },
    {
      "id": "ponto_cego_ciclope",
      "name": "Ponto Cego",
      "action_type": "passiva",
      "crit_min_nat_roll": 19,
      "descricao": "Resultados naturais 19 ou 20 contra o Ciclope são ameaças de crítico.",
      "source": "monstro"
    },
    {
      "id": "cercado_ciclope",
      "name": "Cercado",
      "action_type": "passiva",
      "attack_bonus": 2,
      "min_attackers": 2,
      "descricao": "Quando dois ou mais heróis o atacam, todos recebem +2 no ataque contra ele.",
      "source": "monstro"
    },
    {
      "id": "reflexos_lentos_ciclope",
      "name": "Reflexos Lentos",
      "action_type": "passiva",
      "save_penalty": {
        "reflexos": -2
      },
      "descricao": "Sofre -2 em todos os testes de Reflexos.",
      "source": "monstro"
    },
    {
      "id": "mira_certeira",
      "name": "Mira Certeira",
      "action_type": "acao_bonus",
      "cooldown_turns": 3,
      "attack_bonus": 2,
      "descricao": "Recarga 3 rodadas. Recebe +2 na próxima jogada de ataque.",
      "source": "monstro"
    },
    {
      "id": "furia_berserker",
      "name": "Fúria Berserker",
      "action_type": "acao",
      "cooldown_turns": 8,
      "extra_attacks": 1,
      "descricao": "Recarga 8 rodadas. Realiza um ataque adicional nesta rodada.",
      "source": "monstro"
    },
    {
      "id": "investida_heroica",
      "name": "Investida Heroica",
      "action_type": "acao_bonus",
      "cooldown_turns": 5,
      "movement_multiplier": 2,
      "damage_bonus": 2,
      "descricao": "Recarga 5 rodadas. Dobra o deslocamento nesta rodada e recebe +2 no dano do próximo ataque. Pode combinar com Investida e Pisoteio Colossais.",
      "source": "monstro"
    },
    {
      "id": "arsenal_colossal",
      "name": "Arsenal Colossal",
      "action_type": "passiva",
      "descricao": "Pode usar Espada Longa Colossal, Machado Orc Colossal, Lança Longa Colossal ou Alabarda Colossal. Armas de duas mãos não podem usar o Escudo Gigante.",
      "source": "monstro"
    },
    {
      "id": "regeneracao_runica",
      "name": "Regeneração Rúnica",
      "action_type": "acao_bonus",
      "cooldown_turns": 6,
      "heal": 2,
      "duration_dice": "1d4+2",
      "descricao": "Recarga 6 rodadas. Recupera 2 HP no início de cada turno durante 1d4+2 rodadas.",
      "source": "monstro"
    },
    {
      "id": "passo_fantasma_runico",
      "name": "Passo Fantasma",
      "action_type": "acao_bonus",
      "cooldown_turns": 5,
      "bonus_mov": 2,
      "duration_dice": "1d4",
      "descricao": "Recarga 5 rodadas. Como o Passo Fantasma do Guerreiro: +2 movimento nesta rodada e atravessa obstáculos baixos durante a janela.",
      "source": "monstro"
    },
    {
      "id": "provocacao_runica",
      "name": "Provocação",
      "action_type": "acao_bonus",
      "cooldown_turns": 6,
      "range": 4,
      "duration_rounds": 3,
      "descricao": "Recarga 6 rodadas. Provoca um herói a até 4 quadrados, forçando-o a enfrentar o Gigante Rúnico por 3 rodadas.",
      "source": "monstro"
    },
    {
      "id": "salto_selvagem",
      "name": "Salto Selvagem",
      "action_type": "passiva",
      "attack_index": 2,
      "move_required": 3,
      "reflex_dc": 14,
      "escape_dc": 14,
      "save": "reflexos",
      "escape_saves": [
        "forca"
      ],
      "effect": "imobilizado",
      "collision_damage": "1d6",
      "descricao": "Se mover 3 quadrados antes da Chifrada, o alvo testa Reflexos CD 14 ou fica Imobilizado; escapa com Força CD 14. Se estiver contra uma parede, sofre +1d6 de colisão.",
      "source": "monstro"
    },
    {
      "id": "dilacerar",
      "name": "Dilacerar",
      "action_type": "passiva",
      "attack_index": 1,
      "hits_needed": 2,
      "damage": "2d6",
      "damage_types": [
        "physical"
      ],
      "causa_sangramento": true,
      "descricao": "Se as duas Garras acertarem o mesmo alvo no turno, ele sofre 2d6 de dano extra uma vez e começa a Sangrar.",
      "source": "monstro"
    },
    {
      "id": "furia_garaloux",
      "name": "Frenesi",
      "action_type": "passiva",
      "threshold": 0.5,
      "attack_bonus": 2,
      "damage_bonus": 2,
      "descricao": "Ao atingir metade da Vida ou menos, recebe +2 no ataque e +2 no dano.",
      "source": "monstro"
    },
    {
      "id": "predador_supremo",
      "name": "Predador Supremo",
      "action_type": "passiva",
      "trigger": "kill",
      "attack_index": 0,
      "chain": false,
      "descricao": "Sempre que eliminar uma criatura, realiza imediatamente uma Mordida adicional. A Mordida adicional não gera outra reação.",
      "source": "monstro"
    },
    {
      "id": "aura_escaldante",
      "name": "Aura Escaldante",
      "action_type": "passiva",
      "radius": 1,
      "damage": "1d4",
      "damage_types": [
        "fire"
      ],
      "descricao": "Criaturas adjacentes sofrem 1d4 de fogo no início do próprio turno.",
      "source": "monstro"
    },
    {
      "id": "investida_flamejante",
      "name": "Investida Flamejante",
      "action_type": "passiva",
      "attack_index": 2,
      "move_required": 3,
      "damage": "2d6",
      "damage_types": [
        "fire"
      ],
      "descricao": "Após mover 3 quadrados, a Chifrada causa +2d6 de fogo.",
      "source": "monstro"
    },
    {
      "id": "explosao_vapor",
      "name": "Explosão de Vapor",
      "action_type": "acao",
      "cooldown_turns": 6,
      "range": 2,
      "shape": "circle",
      "area_raio": 2,
      "damage": "4d6",
      "damage_types": [
        "fire"
      ],
      "save": "reflexos",
      "dc": 16,
      "success_effect": "metade",
      "descricao": "Recarga fixa de 6 rodadas. Círculo de raio 2 ao redor do Molochus; Reflexos CD 16 reduz 4d6 de fogo à metade.",
      "source": "monstro"
    },
    {
      "id": "olhar_petrificante",
      "name": "Olhar Petrificante",
      "action_type": "passiva",
      "save": "vontade",
      "dc": 15,
      "descricao": "Sempre ativo. Uma criatura que veja a Medusa testa Vontade; falha gera uma marca de Petrificação e sucesso uma marca de Resistência. Três marcas de Petrificação petrificam; três de Resistência encerram o efeito.",
      "source": "monstro"
    },
    {
      "id": "veneno_medusa",
      "name": "Veneno da Medusa",
      "action_type": "passiva",
      "poison_dc": 15,
      "descricao": "Fortitude CD 15; falha: +2d4 de veneno e -2 FOR/-2 CON por 1d6 rodadas; sucesso: +2 de veneno. O efeito não acumula e reinicia sua duração.",
      "source": "monstro"
    },
    {
      "id": "hero_warrior_mira_certeira",
      "source": "heroi",
      "source_id": "mira_certeira",
      "source_class": "warrior",
      "name": "Mira Certeira",
      "icon": "⚔️",
      "descricao": "+2 no dado de acerto neste turno",
      "action_type": "acao",
      "monster_effect": "vantagem_combate",
      "guild_progressions": [
        {
          "id": "guerreiro_mira_3",
          "level": 3,
          "requires": "guerreiro_combinar_2",
          "name": "Mira Certeira III",
          "icon": "🎯",
          "description": "Mira Certeira também concede +2 de dano (além do +2 de acerto)."
        }
      ]
    },
    {
      "id": "guild_brutalidade",
      "source": "guilda",
      "source_id": "brutalidade",
      "name": "Brutalidade",
      "icon": "✦",
      "descricao": "Até o fim do turno, ataques físicos com arma causam +2 de dano.",
      "action_type": "acao",
      "monster_effect": "vantagem_combate",
      "guild_category": "tecnica",
      "uses_per_day": 1,
      "cooldown_turns": 0
    },
    {
      "id": "predador_oportunista",
      "name": "Predador Oportunista",
      "action_type": "passiva",
      "descricao": "+1 nas mordidas contra alvos com menos de 50% do HP",
      "source": "monstro",
      "uses_per_day": 1,
      "cooldown_turns": 0
    },
    {
      "id": "carapaca_resistente",
      "name": "Carapaça Resistente",
      "action_type": "passiva",
      "descricao": "Reduz todo dano físico em 3 fora do ponto vulnerável",
      "source": "monstro",
      "uses_per_day": 1,
      "cooldown_turns": 0
    },
    {
      "id": "cauda_varredora",
      "name": "Cauda Varredora",
      "action_type": "acao",
      "cooldown_turns": 2,
      "atk_bonus": 5,
      "damage": "1d8+3",
      "save": "reflexos",
      "dc": 12,
      "descricao": "Atinge todos atrás: +5, 1d8+3; falha derruba",
      "source": "monstro",
      "uses_per_day": 1
    },
    {
      "id": "cuspir_acido",
      "name": "Cuspir Ácido",
      "action_type": "acao_livre",
      "cooldown_turns": 5,
      "range": 6,
      "damage": "3d6",
      "save": "reflexos",
      "dc": 13,
      "descricao": "Ação livre extra. Alvo único em linha reta dentro do alcance configurado: 3d6 de ácido. Reflexos CD 13 reduz o dano à metade; em caso de falha, metade do dano é repetida na rodada seguinte e equipamentos podem ser danificados.",
      "source": "monstro",
      "uses_per_day": 1
    },
    {
      "id": "furia_bestial",
      "name": "Fúria Bestial",
      "action_type": "passiva",
      "descricao": "Mordida e ao menos uma garra acertam: +1d6 dano",
      "source": "monstro",
      "uses_per_day": 1,
      "cooldown_turns": 0
    },
    {
      "id": "hero_warrior_golpe_devastador",
      "source": "heroi",
      "source_id": "golpe_devastador",
      "source_class": "warrior",
      "name": "Golpe Devastador",
      "icon": "💥",
      "descricao": "Dobra cada dado de dano neste turno",
      "action_type": "acao",
      "monster_effect": "vantagem_combate",
      "guild_progressions": [
        {
          "id": "guerreiro_golpe_3",
          "level": 3,
          "requires": "guerreiro_combinar_2",
          "name": "Golpe Devastador III",
          "icon": "💥",
          "description": "Golpe Devastador passa a multiplicar os dados de dano por 2 (era ×1,5)."
        }
      ]
    },
    {
      "id": "sopro_dragao",
      "source": "monstro",
      "name": "Sopro de Dragão",
      "icon": "🐉",
      "action_type": "acao",
      "range": 4,
      "damage": "3d6",
      "damage_types": [
        "fire"
      ],
      "save": "reflexos",
      "dc": 15,
      "shape": "cone",
      "target_mode": "todos",
      "success_effect": "metade",
      "descricao": "3d6 de fogo em cone de 4 casas; todos na área. Reflexos CD 15: sucesso reduz o dano à metade.",
      "uses_per_day": 1,
      "cooldown_turns": 6
    },
    {
      "id": "lider_matilha",
      "name": "Líder da Matilha",
      "action_type": "passiva",
      "source": "monstro",
      "descricao": "Com o Alfa e outros lobos vivos e ativos na mesma sala, cada lobo recebe +1 no ataque e no dano por cada outro lobo. Soma com Caça em Bando.",
      "cooldown_turns": 0
    },
    {
      "id": "derrubar",
      "name": "Derrubar",
      "action_type": "passiva",
      "dc": 15,
      "save": "reflexos",
      "source": "monstro",
      "uses_per_day": 1,
      "cooldown_turns": 0
    },
    {
      "id": "caca_em_bando",
      "name": "Caça em Bando",
      "action_type": "passiva",
      "source": "monstro",
      "descricao": "Com 2 ou mais lobos vivos e ativos na mesma sala, todos recebem +1 no acerto.",
      "cooldown_turns": 0
    },
    {
      "id": "combo_devorador",
      "name": "Combo Devorador",
      "action_type": "passiva",
      "descricao": "Se as 2 Mordidas acertarem no turno: 2 ataques de Garra imediatos, cada um causando 1d6+3 de dano, e Sangramento.",
      "source": "monstro",
      "uses_per_day": 1,
      "cooldown_turns": 0
    },
    {
      "id": "faro_carnica",
      "name": "Faro da Presa Fácil",
      "action_type": "passiva",
      "descricao": "Prioriza sempre o alvo com menor HP",
      "source": "monstro",
      "uses_per_day": 1,
      "cooldown_turns": 0
    },
    {
      "id": "duas_cabecas",
      "name": "Duas Cabeças",
      "action_type": "passiva",
      "descricao": "+2 no raio de visão; ataques furtivos contra a criatura sofrem -2 no acerto.",
      "source": "monstro",
      "uses_per_day": 1,
      "cooldown_turns": 0
    },
    {
      "id": "hero_mage_aprimorar_magia",
      "source": "heroi",
      "source_id": "aprimorar_magia",
      "source_class": "mage",
      "name": "Aprimorar Magia",
      "icon": "🎯",
      "descricao": "Ação livre. +1 na dificuldade (CD) do teste de resistência da magia. 🍖-3 ao lançar.",
      "action_type": "acao",
      "monster_effect": "vantagem_combate",
      "guild_progressions": [
        {
          "id": "mago_aprimorar_2",
          "level": 2,
          "requires": null,
          "name": "Aprimorar II",
          "icon": "🎯",
          "description": "Aprimorar Magia dá +2 na CD do save (era +1)."
        },
        {
          "id": "mago_aprimorar_3",
          "level": 3,
          "requires": "mago_aprimorar_2",
          "name": "Aprimorar III",
          "icon": "🎯",
          "description": "Aprimorar Magia dá +3 na CD do save."
        }
      ]
    },
    {
      "id": "hero_mage_estender_magia",
      "source": "heroi",
      "source_id": "estender_magia",
      "source_class": "mage",
      "name": "Estender Magia",
      "icon": "⏱️",
      "descricao": "Ação livre. +1 turno na duração da magia. 🍖-3 💧-3 ao lançar.",
      "action_type": "acao",
      "monster_effect": "vantagem_combate",
      "guild_progressions": [
        {
          "id": "mago_estender_2",
          "level": 2,
          "requires": null,
          "name": "Estender II",
          "icon": "⏱️",
          "description": "Estender Magia dá +2 rodadas de duração (era +1)."
        },
        {
          "id": "mago_estender_3",
          "level": 3,
          "requires": "mago_estender_2",
          "name": "Estender III",
          "icon": "⏱️",
          "description": "Estender Magia dá +3 rodadas de duração."
        }
      ]
    },
    {
      "id": "guild_tecnica_grito_guerra",
      "source": "guilda",
      "source_id": "tecnica_grito_guerra",
      "name": "Grito de Guerra",
      "icon": "✦",
      "descricao": "Todos os aliados recebem +2 de movimento por 1 rodada.",
      "action_type": "acao",
      "monster_effect": "vantagem_combate",
      "guild_category": "tecnica",
      "uses_per_day": 1,
      "cooldown_turns": 0
    },
    {
      "id": "guild_bardo_cancao_dano",
      "source": "guilda",
      "source_id": "bardo_cancao_dano",
      "name": "Canção: Dano +1",
      "icon": "✦",
      "descricao": "O bônus de Dano da Canção Heroica sobe de +1 para +2.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao",
      "uses_per_day": 1,
      "cooldown_turns": 0
    },
    {
      "id": "guild_bardo_cancao_ca",
      "source": "guilda",
      "source_id": "bardo_cancao_ca",
      "name": "Canção: Armadura +1",
      "icon": "✦",
      "descricao": "O bônus de Armadura da Canção Heroica sobe de +1 para +2.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao",
      "uses_per_day": 1,
      "cooldown_turns": 0
    },
    {
      "id": "guild_bardo_cancao_movimento",
      "source": "guilda",
      "source_id": "bardo_cancao_movimento",
      "name": "Canção: Movimento +1",
      "icon": "✦",
      "descricao": "O bônus de Movimento da Canção Heroica sobe de +1 para +2.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao",
      "uses_per_day": 1,
      "cooldown_turns": 0
    },
    {
      "id": "guild_bardo_cancao_resistencia",
      "source": "guilda",
      "source_id": "bardo_cancao_resistencia",
      "name": "Canção: Resistência +1",
      "icon": "✦",
      "descricao": "O bônus de Resistência da Canção Heroica sobe de +1 para +2.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao",
      "uses_per_day": 1,
      "cooldown_turns": 0
    },
    {
      "id": "guild_tecnica_investida",
      "source": "guilda",
      "source_id": "tecnica_investida",
      "name": "Investida Heroica",
      "icon": "⚡",
      "action_type": "acao",
      "monster_effect": "investida_heroica_minotauro",
      "movement_multiplier": 2,
      "damage_bonus": 2,
      "uses_per_day": null,
      "cooldown_turns": 2,
      "descricao": "Dobra o deslocamento do turno e concede +2 de dano ao próximo ataque."
    },
    {
      "id": "guild_tecnica_pressao_constante",
      "source": "guilda",
      "source_id": "tecnica_pressao_constante",
      "name": "Pressão Constante",
      "icon": "😖",
      "action_type": "acao",
      "monster_effect": "pressao_constante_minotauro",
      "ca_penalty": 2,
      "duration_rounds": 2,
      "uses_per_day": null,
      "cooldown_turns": 4,
      "descricao": "Um herói adjacente sofre -2 de CA por 2 rodadas."
    },
    {
      "id": "guild_tecnica_instinto_sobrevivencia",
      "source": "guilda",
      "source_id": "tecnica_instinto_sobrevivencia",
      "name": "Instinto de Sobrevivência",
      "icon": "🍀",
      "action_type": "passiva",
      "monster_effect": "instinto_sobrevivencia_minotauro",
      "uses_per_day": null,
      "cooldown_turns": 10,
      "descricao": "Quando um dano reduziria o minotauro a 0 PV, ele permanece com 1 PV."
    },
    {
      "id": "guild_tecnica_ultimo_esforco",
      "source": "guilda",
      "source_id": "tecnica_ultimo_esforco",
      "name": "Último Esforço",
      "icon": "🔥",
      "action_type": "passiva",
      "monster_effect": "ultimo_esforco_minotauro",
      "uses_per_day": null,
      "cooldown_turns": 10,
      "descricao": "Quando um dano reduziria o minotauro a 0 PV, ele permanece com 1 PV por 2 turnos; nesse período tem vantagem e todo acerto é crítico, não pode ser curado e depois morre."
    },
    {
      "id": "comando",
      "source": "monstro",
      "name": "Comando",
      "icon": "🗣️",
      "action_type": "magia",
      "uses_per_combat": 3,
      "descricao": "Magia de controle mental; 3 usos por encontro."
    },
    {
      "id": "sono",
      "source": "monstro",
      "name": "Sono",
      "icon": "💤",
      "action_type": "magia",
      "uses_per_combat": 1,
      "descricao": "Magia de área; 1 uso por encontro."
    },
    {
      "id": "hero_warrior_furia_berserker",
      "source": "heroi",
      "source_id": "furia_berserker",
      "source_class": "warrior",
      "name": "Fúria Berserker",
      "icon": "🔥",
      "descricao": "Ataque extra neste turno com habilidades ativas (Fúria Berserker III permite escolher 2 ou 3 ataques)",
      "action_type": "acao",
      "monster_effect": "vantagem_combate",
      "guild_progressions": [
        {
          "id": "guerreiro_furia_3",
          "level": 3,
          "requires": "guerreiro_combinar_2",
          "name": "Fúria Berserker III",
          "icon": "🔥",
          "description": "Fúria Berserker concede 2 ataques extras (3 ataques no total)."
        }
      ]
    },
    {
      "id": "hero_mage_fortalecer_magia",
      "source": "heroi",
      "source_id": "fortalecer_magia",
      "source_class": "mage",
      "name": "Fortalecer Magia",
      "icon": "💥",
      "descricao": "Ação livre. Multiplica o dano da magia por 1,5. 🍖-6 💧-6 ao lançar.",
      "action_type": "acao",
      "monster_effect": "vantagem_combate",
      "guild_progressions": [
        {
          "id": "mago_fortalecer_2",
          "level": 2,
          "requires": null,
          "name": "Fortalecer II",
          "icon": "💥",
          "description": "Fortalecer Magia multiplica o dano por 1,5 (era ×1,25)."
        },
        {
          "id": "mago_fortalecer_3",
          "level": 3,
          "requires": "mago_fortalecer_2",
          "name": "Fortalecer III",
          "icon": "💥",
          "description": "Fortalecer Magia multiplica o dano por 2."
        }
      ]
    },
    {
      "id": "hero_rogue_detectar_armadilhas",
      "source": "heroi",
      "source_id": "detectar_armadilhas",
      "source_class": "rogue",
      "name": "Detectar Armadilhas",
      "icon": "🔍",
      "descricao": "Ação bônus (alternável). Revela armadilhas e esconderijos próximos e não dispara as armadilhas da masmorra. Manutenção 💧-1/turno.",
      "action_type": "acao",
      "monster_effect": "vantagem_combate",
      "monster_maintenance": true
    },
    {
      "id": "hero_rogue_veneno_rapido",
      "source": "heroi",
      "source_id": "veneno_rapido",
      "source_class": "rogue",
      "name": "Veneno Rápido",
      "icon": "☠️",
      "descricao": "Ação livre. Unta um veneno da bolsa na arma — os próximos golpes certeiros envenenam o alvo.",
      "action_type": "acao",
      "monster_effect": "vantagem_combate",
      "guild_progressions": [
        {
          "id": "ladino_veneno_2",
          "level": 2,
          "requires": null,
          "name": "Veneno Rápido II",
          "icon": "☠️",
          "description": "Cada veneno corpo a corpo dura 6 acertos em vez de 3; um frasco envenena até 20 flechas ou virotes."
        },
        {
          "id": "ladino_veneno_3",
          "level": 3,
          "requires": "ladino_veneno_2",
          "name": "Veneno Rápido III",
          "icon": "☠️",
          "description": "Pode combinar 2 venenos diferentes na mesma munição e mantê-los em sequência na arma corpo a corpo."
        }
      ]
    },
    {
      "id": "hero_rogue_criar_armadilha",
      "source": "heroi",
      "source_id": "criar_armadilha",
      "source_class": "rogue",
      "name": "Criar Armadilha",
      "icon": "🪤",
      "descricao": "Ação principal. Coloca uma armadilha na própria casa ou adjacente. Custa fome/sede + ouro.",
      "action_type": "acao",
      "monster_effect": "vantagem_combate"
    },
    {
      "id": "hero_rogue_desarmar_armadilha",
      "source": "heroi",
      "source_id": "desarmar_armadilha",
      "source_class": "rogue",
      "name": "Desarmar Armadilha",
      "icon": "🔧",
      "descricao": "Ação principal. Selecione uma casa adjacente para tentar desarmar a armadilha. Falha crítica a dispara em você.",
      "action_type": "acao",
      "monster_effect": "vantagem_combate",
      "guild_progressions": [
        {
          "id": "ladino_desarme_2",
          "level": 2,
          "requires": null,
          "name": "Desarme II",
          "icon": "🔧",
          "description": "+2 na chance de desarmar armadilhas."
        },
        {
          "id": "ladino_desarme_3",
          "level": 3,
          "requires": "ladino_desarme_2",
          "name": "Desarme III",
          "icon": "🔧",
          "description": "Chance extra de recuperar o ouro da armadilha desarmada."
        }
      ]
    },
    {
      "id": "hero_cleric_cura",
      "source": "heroi",
      "source_id": "cura",
      "source_class": "cleric",
      "name": "Cura",
      "icon": "🙌",
      "descricao": "1d8 a 3d8 + INT em um aliado. 💧-1 por dado. Alcance estendível com 🍖.",
      "action_type": "acao",
      "monster_effect": "vantagem_combate",
      "guild_progressions": [
        {
          "id": "clerigo_cura_2",
          "level": 2,
          "requires": null,
          "name": "Cura II",
          "icon": "🙌",
          "description": "Cura pode usar até 2d8 + INT."
        },
        {
          "id": "clerigo_cura_3",
          "level": 3,
          "requires": "clerigo_cura_2",
          "name": "Cura III",
          "icon": "🙌",
          "description": "Cura pode usar até 3d8 + INT."
        }
      ]
    },
    {
      "id": "hero_cleric_cura_area",
      "source": "heroi",
      "source_id": "cura_area",
      "source_class": "cleric",
      "name": "Cura em Área",
      "icon": "🌟",
      "descricao": "1d8 a 3d8 + INT em todos os aliados no raio 5. 🍖-4 💧-4 por dado.",
      "action_type": "acao",
      "monster_effect": "vantagem_combate",
      "guild_progressions": [
        {
          "id": "clerigo_massa_2",
          "level": 2,
          "requires": null,
          "name": "Cura em Massa II",
          "icon": "🌟",
          "description": "Cura em Massa: até 2d8 + INT, raio 4."
        },
        {
          "id": "clerigo_massa_3",
          "level": 3,
          "requires": "clerigo_massa_2",
          "name": "Cura em Massa III",
          "icon": "🌟",
          "description": "Cura em Massa: até 3d8 + INT, raio 6."
        }
      ]
    },
    {
      "id": "hero_cleric_purificacao",
      "source": "heroi",
      "source_id": "purificacao",
      "source_class": "cleric",
      "name": "Purificação",
      "icon": "✨",
      "descricao": "Remove veneno, doença, maldição ou petrificação de um aliado adjacente.",
      "action_type": "acao",
      "monster_effect": "vantagem_combate",
      "guild_progressions": [
        {
          "id": "clerigo_purif_2",
          "level": 2,
          "requires": null,
          "name": "Purificação II",
          "icon": "✨",
          "description": "Purificação também remove doenças."
        },
        {
          "id": "clerigo_purif_3",
          "level": 3,
          "requires": "clerigo_purif_2",
          "name": "Purificação III",
          "icon": "✨",
          "description": "Purificação também remove maldições e petrificação."
        }
      ]
    },
    {
      "id": "hero_cleric_ressurreicao",
      "source": "heroi",
      "source_id": "ressurreicao",
      "source_class": "cleric",
      "name": "Ressurreição",
      "icon": "💫",
      "descricao": "Traz um aliado morto adjacente de volta com 1 HP. 🍖-10 💧-10.",
      "action_type": "acao",
      "monster_effect": "vantagem_combate",
      "guild_progressions": [
        {
          "id": "clerigo_ressur_2",
          "level": 2,
          "requires": null,
          "name": "Ressurreição II",
          "icon": "💫",
          "description": "Ressurreição traz o aliado com metade dos PV (🍖15 💧15)."
        },
        {
          "id": "clerigo_ressur_3",
          "level": 3,
          "requires": "clerigo_ressur_2",
          "name": "Ressurreição III",
          "icon": "💫",
          "description": "Ressurreição traz o aliado com PV cheio (🍖20 💧20)."
        }
      ]
    },
    {
      "id": "hero_bard_provocacao",
      "source": "heroi",
      "source_id": "provocacao",
      "source_class": "bard",
      "name": "Provocação",
      "icon": "😤",
      "descricao": "Impõe desvantagem ao inimigo e o força a atacar Henrique por 3 turnos",
      "action_type": "acao",
      "monster_effect": "vantagem_combate"
    },
    {
      "id": "hero_paladin_imposicao_maos",
      "source": "heroi",
      "source_id": "imposicao_maos",
      "source_class": "paladin",
      "name": "Imposição das Mãos",
      "icon": "🙏",
      "descricao": "Cura 1d6 + bônus Força em aliado adjacente",
      "action_type": "acao",
      "monster_effect": "vantagem_combate",
      "guild_progressions": [
        {
          "id": "paladino_cura_maos_2",
          "level": 2,
          "requires": null,
          "name": "Cura pelas Mãos II",
          "icon": "🙏",
          "description": "Imposição das Mãos cura 2d6 + FOR."
        },
        {
          "id": "paladino_cura_maos_3",
          "level": 3,
          "requires": "paladino_cura_maos_2",
          "name": "Cura pelas Mãos III",
          "icon": "🙏",
          "description": "Pode gastar +2🍖/+2💧 por +1d6 de cura (até 3×)."
        }
      ]
    },
    {
      "id": "hero_paladin_golpe_sagrado",
      "source": "heroi",
      "source_id": "golpe_sagrado",
      "source_class": "paladin",
      "name": "Golpe Sagrado",
      "icon": "⚔️",
      "descricao": "Escolha nível 1/2/3: +1d8/+2d8 sagrado; no nível 3, +1d8 de fogo, gelo, eletricidade ou sagrado. Ativação 🍖-3/4/5 💧-3/3/4; manutenção 🍖-1/2/2 💧-1/1/2.",
      "action_type": "acao",
      "monster_effect": "vantagem_combate",
      "monster_maintenance": true,
      "guild_progressions": [
        {
          "id": "paladino_ataque_sagrado_2",
          "level": 2,
          "requires": null,
          "name": "Ataque Sagrado II",
          "icon": "⚔️",
          "description": "Golpe Sagrado causa +2d8 de dano sagrado por ataque."
        },
        {
          "id": "paladino_ataque_sagrado_3",
          "level": 3,
          "requires": "paladino_ataque_sagrado_2",
          "name": "Ataque Sagrado III",
          "icon": "⚔️",
          "description": "Golpe Sagrado causa +2d8 sagrado e +1d8 de fogo, gelo, eletricidade ou sagrado escolhido por ataque."
        }
      ]
    },
    {
      "id": "hero_paladin_protetor",
      "source": "heroi",
      "source_id": "protetor",
      "source_class": "paladin",
      "name": "Protetor",
      "icon": "🛡️",
      "descricao": "Ataques: 50/50. Outras fontes: 75% no aliado e 25% em Richard. Richard reduz 3 de todo dano.",
      "action_type": "acao",
      "monster_effect": "vantagem_combate",
      "monster_maintenance": true,
      "guild_progressions": [
        {
          "id": "paladino_defensor_2",
          "level": 2,
          "requires": null,
          "name": "Defensor II",
          "icon": "🛡️",
          "description": "O alcance aumenta para 5; dano não proveniente de ataque fica 65% no alvo e 35% em Richard."
        },
        {
          "id": "paladino_defensor_3",
          "level": 3,
          "requires": "paladino_defensor_2",
          "name": "Defensor III",
          "icon": "🛡️",
          "description": "Todo dano sofrido pelo alvo é dividido 50%/50%; Richard reduz 3 de todo dano enquanto o Protetor estiver ativo."
        }
      ]
    },
    {
      "id": "hero_paladin_regeneracao_divina",
      "source": "heroi",
      "source_id": "regeneracao_divina",
      "source_class": "paladin",
      "name": "Regeneração Divina",
      "icon": "✨",
      "descricao": "Recupera 1 HP por turno até HP máximo",
      "action_type": "acao",
      "monster_effect": "vantagem_combate",
      "monster_maintenance": true,
      "guild_progressions": [
        {
          "id": "paladino_regen_2",
          "level": 2,
          "requires": null,
          "name": "Regeneração II",
          "icon": "✨",
          "description": "Regeneração Divina também cura +1 HP dos aliados adjacentes."
        },
        {
          "id": "paladino_regen_3",
          "level": 3,
          "requires": "paladino_regen_2",
          "name": "Regeneração III",
          "icon": "✨",
          "description": "A Regeneração Divina alcança aliados em raio 2."
        }
      ]
    },
    {
      "id": "hero_paladin_guerreiro_luz",
      "source": "heroi",
      "source_id": "guerreiro_luz",
      "source_class": "paladin",
      "name": "Guerreiro da Luz",
      "icon": "💡",
      "descricao": "+1/+2 em Visão, Ataque, Dano e CA. Apenas Richard",
      "action_type": "acao",
      "monster_effect": "vantagem_combate",
      "monster_maintenance": true,
      "guild_progressions": [
        {
          "id": "paladino_luz_2",
          "level": 2,
          "requires": null,
          "name": "Guerreiro da Luz II",
          "icon": "💡",
          "description": "Mantém 3 atributos ativos; com Visão, detecta armadilhas em raio 2."
        },
        {
          "id": "paladino_luz_3",
          "level": 3,
          "requires": "paladino_luz_2",
          "name": "Guerreiro da Luz III",
          "icon": "💡",
          "description": "Mantém 4 atributos ativos; com Visão, detecta armadilhas em raio 3."
        }
      ]
    },
    {
      "id": "guild_sorrateiro",
      "source": "guilda",
      "source_id": "sorrateiro",
      "name": "Sorrateiro",
      "icon": "✦",
      "descricao": "Enquanto equipada, revela o círculo de alcance da visão de cada monstro visível.",
      "action_type": "acao",
      "monster_effect": "vantagem_combate",
      "guild_category": "tecnica"
    },
    {
      "id": "guild_disparo_duplo",
      "source": "guilda",
      "source_id": "disparo_duplo",
      "name": "Disparo Duplo",
      "icon": "✦",
      "descricao": "Passivo. Com uma Besta de Mão em cada mão, ao atacar um inimigo dispara também a besta secundária contra o mesmo alvo como ação bônus. O alvo precisa continuar vivo, ao alcance e visível; cada disparo consome 1 virote, mesmo se errar. Uma vez por turno.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_arremesso_rapido",
      "source": "guilda",
      "source_id": "arremesso_rapido",
      "name": "Arremesso Rápido",
      "icon": "✦",
      "descricao": "Passivo. Uma vez por turno, depois de arremessar um consumível arremessável com a ação principal, você pode arremessar um segundo com a ação bônus. Cada frasco mantém seu alcance e resolução normal e pode mirar um alvo ou local diferente; cada uso consome o item.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_tecnica_mira_perfeita",
      "source": "guilda",
      "source_id": "tecnica_mira_perfeita",
      "name": "Mira Perfeita",
      "icon": "✦",
      "descricao": "Próximo ataque à distância recebe vantagem; se acertar, +2 de dano.",
      "action_type": "acao",
      "monster_effect": "vantagem_combate",
      "guild_category": "tecnica"
    },
    {
      "id": "guild_tecnica_espirito_indomavel",
      "source": "guilda",
      "source_id": "tecnica_espirito_indomavel",
      "name": "Espírito Indomável",
      "icon": "✦",
      "descricao": "Ação livre. Remove Medo, Atordoamento e Lentidão; 1 rodada imune a Silêncio.",
      "action_type": "acao",
      "monster_effect": "vantagem_combate",
      "guild_category": "tecnica"
    },
    {
      "id": "guild_tecnica_pressa",
      "source": "guilda",
      "source_id": "tecnica_pressa",
      "name": "Pressa",
      "icon": "✦",
      "descricao": "O seu movimento é dobrado nesta rodada.",
      "action_type": "acao",
      "monster_effect": "vantagem_combate",
      "guild_category": "tecnica"
    },
    {
      "id": "guild_tecnica_defesa_impecavel",
      "source": "guilda",
      "source_id": "tecnica_defesa_impecavel",
      "name": "Defesa Impecável",
      "icon": "✦",
      "descricao": "Até o próximo turno, ataques contra você têm desvantagem e você fica imune a Ataque Furtivo.",
      "action_type": "acao",
      "monster_effect": "vantagem_combate",
      "guild_category": "tecnica"
    },
    {
      "id": "guild_tecnica_tatica_defensiva",
      "source": "guilda",
      "source_id": "tecnica_tatica_defensiva",
      "name": "Tática Defensiva",
      "icon": "✦",
      "descricao": "Escolha um aliado em até 4 casas; por 1d4 rodadas, metade do dano dele é transferida a você.",
      "action_type": "acao",
      "monster_effect": "vantagem_combate",
      "guild_category": "tecnica"
    },
    {
      "id": "guild_tecnica_passo_fantasma",
      "source": "guilda",
      "source_id": "tecnica_passo_fantasma",
      "name": "Passo Fantasma",
      "icon": "✦",
      "descricao": "Por 1d4 rodadas: +2 de movimento e você atravessa casas ocupadas por objetos (não paredes nem criaturas).",
      "action_type": "acao",
      "monster_effect": "vantagem_combate",
      "guild_category": "tecnica"
    },
    {
      "id": "guild_tecnica_ataque_coordenado",
      "source": "guilda",
      "source_id": "tecnica_ataque_coordenado",
      "name": "Ataque Coordenado",
      "icon": "✦",
      "descricao": "Escolha um aliado; neste turno, quando você atacar um inimigo, o aliado também o ataca.",
      "action_type": "acao",
      "monster_effect": "vantagem_combate",
      "guild_category": "tecnica"
    },
    {
      "id": "guild_tecnica_sangue_frio",
      "source": "guilda",
      "source_id": "tecnica_sangue_frio",
      "name": "Sangue Frio",
      "icon": "✦",
      "descricao": "A primeira vez que errar um ataque, você pode rolá-lo novamente.",
      "action_type": "acao",
      "monster_effect": "vantagem_combate",
      "guild_category": "tecnica"
    },
    {
      "id": "guild_tecnica_resistencia_absoluta",
      "source": "guilda",
      "source_id": "tecnica_resistencia_absoluta",
      "name": "Resistência Absoluta",
      "icon": "✦",
      "descricao": "Recebe +2 em todos os testes de resistência por 2 rodadas.",
      "action_type": "acao",
      "monster_effect": "vantagem_combate",
      "guild_category": "tecnica"
    },
    {
      "id": "guild_tecnica_ataque_giratorio",
      "source": "guilda",
      "source_id": "tecnica_ataque_giratorio",
      "name": "Ataque Giratório",
      "icon": "✦",
      "descricao": "Ação principal. Faz uma única jogada de ataque contra todos os inimigos nos quatro quadrados ortogonais adjacentes; cada acerto rola o dano separadamente. Não funciona com armas à distância nem arremessa a arma.",
      "action_type": "acao",
      "monster_effect": "vantagem_combate",
      "guild_category": "tecnica"
    },
    {
      "id": "guild_guarda_maxima",
      "source": "guilda",
      "source_id": "guarda_maxima",
      "name": "Guarda Máxima",
      "icon": "✦",
      "descricao": "Passiva. Enquanto equipada, dobra o bônus de armadura e a redução de dano de todos os escudos.",
      "action_type": "acao",
      "monster_effect": "vantagem_combate",
      "guild_category": "tecnica"
    },
    {
      "id": "guild_tecnica_redemoinho_morte",
      "source": "guilda",
      "source_id": "tecnica_redemoinho_morte",
      "name": "Redemoinho da Morte",
      "icon": "✦",
      "descricao": "Escolha 1, 2 ou 3 Ataques Giratórios. Custa 4/8/14 de fome e sede e recarrega em 6/8/10 rodadas. A opção de 3 exige Fúria Berserker III.",
      "action_type": "acao",
      "monster_effect": "vantagem_combate",
      "guild_category": "tecnica"
    },
    {
      "id": "guild_tecnica_contra_ataque",
      "source": "guilda",
      "source_id": "tecnica_contra_ataque",
      "name": "Contra-Ataque",
      "icon": "✦",
      "descricao": "Até o próximo turno, quando um inimigo errar você (arma corpo a corpo/alcance ou besta de mão, e ele no alcance), você o ataca de volta.",
      "action_type": "acao",
      "monster_effect": "vantagem_combate",
      "guild_category": "tecnica"
    },
    {
      "id": "guild_tecnica_oportunidade",
      "source": "guilda",
      "source_id": "tecnica_oportunidade",
      "name": "Oportunidade",
      "icon": "✦",
      "descricao": "Escolha um aliado (não pode ser você); no PRÓPRIO turno dele, ganha uma ação extra — mover mais, atacar de novo, usar a habilidade de classe de novo, ou lançar mais uma magia. Expira no fim desta rodada se não for usada.",
      "action_type": "acao",
      "monster_effect": "vantagem_combate",
      "guild_category": "tecnica"
    },
    {
      "id": "guild_tecnica_golpe_decisivo",
      "source": "guilda",
      "source_id": "tecnica_golpe_decisivo",
      "name": "Golpe Decisivo",
      "icon": "✦",
      "descricao": "Arma o próximo ataque básico (corpo a corpo ou à distância): se acertar, é crítico automático (dano dobrado); num natural 20 enquanto armado, o dano é TRIPLICADO. Consumida no próximo ataque, acerte ou erre.",
      "action_type": "acao",
      "monster_effect": "vantagem_combate",
      "guild_category": "tecnica"
    },
    {
      "id": "guild_tecnica_sorte",
      "source": "guilda",
      "source_id": "tecnica_sorte",
      "name": "Sorte",
      "icon": "✦",
      "descricao": "Depois de errar um ataque, você pode gastar esta técnica para rolá-lo novamente contra o mesmo alvo. Independente do Sangue Frio.",
      "action_type": "acao",
      "monster_effect": "vantagem_combate",
      "guild_category": "tecnica"
    },
    {
      "id": "guild_guerreiro_combinar_2",
      "source": "guilda",
      "source_id": "guerreiro_combinar_2",
      "name": "Combinar Duas",
      "icon": "✦",
      "descricao": "Permite armar DUAS habilidades no mesmo turno.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_guerreiro_mestre_combate",
      "source": "guilda",
      "source_id": "guerreiro_mestre_combate",
      "name": "Mestre de Combate",
      "icon": "✦",
      "descricao": "Permite armar as TRÊS habilidades no mesmo turno. Ao matar com Fúria Berserker, pode redirecionar uma vez os ataques restantes para um inimigo adjacente no alcance da arma.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_guerreiro_mira_3",
      "source": "guilda",
      "source_id": "guerreiro_mira_3",
      "name": "Mira Certeira III",
      "icon": "✦",
      "descricao": "Mira Certeira também concede +2 de dano (além do +2 de acerto).",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_guerreiro_golpe_3",
      "source": "guilda",
      "source_id": "guerreiro_golpe_3",
      "name": "Golpe Devastador III",
      "icon": "✦",
      "descricao": "Golpe Devastador passa a multiplicar os dados de dano por 2 (era ×1,5).",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_guerreiro_furia_3",
      "source": "guilda",
      "source_id": "guerreiro_furia_3",
      "name": "Fúria Berserker III",
      "icon": "✦",
      "descricao": "Fúria Berserker concede 2 ataques extras (3 ataques no total).",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_bardo_cancao_acerto",
      "source": "guilda",
      "source_id": "bardo_cancao_acerto",
      "name": "Canção: Acerto +1",
      "icon": "✦",
      "descricao": "O bônus de Acerto da Canção Heroica sobe de +1 para +2.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_bardo_cancao_suprema",
      "source": "guilda",
      "source_id": "bardo_cancao_suprema",
      "name": "Canção Heroica Suprema",
      "icon": "✦",
      "descricao": "A manutenção da Canção Heroica custa -1🍖 e -1💧 (mínimo 0).",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_bardo_provocacao_2",
      "source": "guilda",
      "source_id": "bardo_provocacao_2",
      "name": "Provocação II",
      "icon": "✦",
      "descricao": "A desvantagem dura toda a provocação; Henrique ganha +2 CA e ataca o alvo com vantagem.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_bardo_provocacao_3",
      "source": "guilda",
      "source_id": "bardo_provocacao_3",
      "name": "Provocação III",
      "icon": "✦",
      "descricao": "Todos os aliados atacam o alvo provocado com vantagem por 1 rodada.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_bardo_lendas_supremas",
      "source": "guilda",
      "source_id": "bardo_lendas_supremas",
      "name": "Lendas Supremas",
      "icon": "✦",
      "descricao": "Todos os bônus de Lenda passam a beneficiar o grupo inteiro (enquanto Henrique vivo).",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_mago_tecelagem_2",
      "source": "guilda",
      "source_id": "mago_tecelagem_2",
      "name": "Tecelagem Arcana II",
      "icon": "✦",
      "descricao": "Permite empilhar 2 metamagias no mesmo lançamento.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_mago_tecelagem_3",
      "source": "guilda",
      "source_id": "mago_tecelagem_3",
      "name": "Tecelagem Arcana III",
      "icon": "✦",
      "descricao": "Permite empilhar as 3 metamagias no mesmo lançamento.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_mago_fortalecer_2",
      "source": "guilda",
      "source_id": "mago_fortalecer_2",
      "name": "Fortalecer II",
      "icon": "✦",
      "descricao": "Fortalecer Magia multiplica o dano por 1,5 (era ×1,25).",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_mago_fortalecer_3",
      "source": "guilda",
      "source_id": "mago_fortalecer_3",
      "name": "Fortalecer III",
      "icon": "✦",
      "descricao": "Fortalecer Magia multiplica o dano por 2.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_mago_aprimorar_2",
      "source": "guilda",
      "source_id": "mago_aprimorar_2",
      "name": "Aprimorar II",
      "icon": "✦",
      "descricao": "Aprimorar Magia dá +2 na CD do save (era +1).",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_mago_aprimorar_3",
      "source": "guilda",
      "source_id": "mago_aprimorar_3",
      "name": "Aprimorar III",
      "icon": "✦",
      "descricao": "Aprimorar Magia dá +3 na CD do save.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_mago_estender_2",
      "source": "guilda",
      "source_id": "mago_estender_2",
      "name": "Estender II",
      "icon": "✦",
      "descricao": "Estender Magia dá +2 rodadas de duração (era +1).",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_mago_estender_3",
      "source": "guilda",
      "source_id": "mago_estender_3",
      "name": "Estender III",
      "icon": "✦",
      "descricao": "Estender Magia dá +3 rodadas de duração.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_mago_reviver_2",
      "source": "guilda",
      "source_id": "mago_reviver_2",
      "name": "Reviver os Mortos II",
      "icon": "✦",
      "descricao": "Criaturas passam a ocupar Slots de Controle iguais ao ND (fracionário incluso). Chance de sucesso: 100% − ND×15%.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_mago_reviver_3",
      "source": "guilda",
      "source_id": "mago_reviver_3",
      "name": "Reviver os Mortos III",
      "icon": "✦",
      "descricao": "+2 Slots de Controle. Chance de sucesso: 100% − ND×10%.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_mago_reviver_4",
      "source": "guilda",
      "source_id": "mago_reviver_4",
      "name": "Senhor da Morte",
      "icon": "✦",
      "descricao": "Versão alternativa de Animar os Mortos: preserva a ficha completa da criatura, custa ND+2 slots, −20 pontos de sucesso e +10 pontos de hostilidade.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_clerigo_cura_2",
      "source": "guilda",
      "source_id": "clerigo_cura_2",
      "name": "Cura II",
      "icon": "✦",
      "descricao": "Cura pode usar até 2d8 + INT.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_clerigo_cura_3",
      "source": "guilda",
      "source_id": "clerigo_cura_3",
      "name": "Cura III",
      "icon": "✦",
      "descricao": "Cura pode usar até 3d8 + INT.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_clerigo_massa_2",
      "source": "guilda",
      "source_id": "clerigo_massa_2",
      "name": "Cura em Massa II",
      "icon": "✦",
      "descricao": "Cura em Massa: até 2d8 + INT, raio 4.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_clerigo_massa_3",
      "source": "guilda",
      "source_id": "clerigo_massa_3",
      "name": "Cura em Massa III",
      "icon": "✦",
      "descricao": "Cura em Massa: até 3d8 + INT, raio 6.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_clerigo_purif_2",
      "source": "guilda",
      "source_id": "clerigo_purif_2",
      "name": "Purificação II",
      "icon": "✦",
      "descricao": "Purificação também remove doenças.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_clerigo_purif_3",
      "source": "guilda",
      "source_id": "clerigo_purif_3",
      "name": "Purificação III",
      "icon": "✦",
      "descricao": "Purificação também remove maldições e petrificação.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_clerigo_ressur_2",
      "source": "guilda",
      "source_id": "clerigo_ressur_2",
      "name": "Ressurreição II",
      "icon": "✦",
      "descricao": "Ressurreição traz o aliado com metade dos PV (🍖15 💧15).",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_clerigo_ressur_3",
      "source": "guilda",
      "source_id": "clerigo_ressur_3",
      "name": "Ressurreição III",
      "icon": "✦",
      "descricao": "Ressurreição traz o aliado com PV cheio (🍖20 💧20).",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_paladino_cura_maos_2",
      "source": "guilda",
      "source_id": "paladino_cura_maos_2",
      "name": "Cura pelas Mãos II",
      "icon": "✦",
      "descricao": "Imposição das Mãos cura 2d6 + FOR.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_paladino_cura_maos_3",
      "source": "guilda",
      "source_id": "paladino_cura_maos_3",
      "name": "Cura pelas Mãos III",
      "icon": "✦",
      "descricao": "Pode gastar +2🍖/+2💧 por +1d6 de cura (até 3×).",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_paladino_ataque_sagrado_2",
      "source": "guilda",
      "source_id": "paladino_ataque_sagrado_2",
      "name": "Ataque Sagrado II",
      "icon": "✦",
      "descricao": "Golpe Sagrado causa +2d8 de dano sagrado por ataque.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_paladino_ataque_sagrado_3",
      "source": "guilda",
      "source_id": "paladino_ataque_sagrado_3",
      "name": "Ataque Sagrado III",
      "icon": "✦",
      "descricao": "Golpe Sagrado causa +2d8 sagrado e +1d8 de fogo, gelo, eletricidade ou sagrado escolhido por ataque.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_paladino_luz_2",
      "source": "guilda",
      "source_id": "paladino_luz_2",
      "name": "Guerreiro da Luz II",
      "icon": "✦",
      "descricao": "Mantém 3 atributos ativos; com Visão, detecta armadilhas em raio 2.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_paladino_luz_3",
      "source": "guilda",
      "source_id": "paladino_luz_3",
      "name": "Guerreiro da Luz III",
      "icon": "✦",
      "descricao": "Mantém 4 atributos ativos; com Visão, detecta armadilhas em raio 3.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_paladino_defensor_2",
      "source": "guilda",
      "source_id": "paladino_defensor_2",
      "name": "Defensor II",
      "icon": "✦",
      "descricao": "O alcance aumenta para 5; dano não proveniente de ataque fica 65% no alvo e 35% em Richard.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_paladino_defensor_3",
      "source": "guilda",
      "source_id": "paladino_defensor_3",
      "name": "Defensor III",
      "icon": "✦",
      "descricao": "Todo dano sofrido pelo alvo é dividido 50%/50%; Richard reduz 3 de todo dano enquanto o Protetor estiver ativo.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_paladino_regen_2",
      "source": "guilda",
      "source_id": "paladino_regen_2",
      "name": "Regeneração II",
      "icon": "✦",
      "descricao": "Regeneração Divina também cura +1 HP dos aliados adjacentes.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_paladino_regen_3",
      "source": "guilda",
      "source_id": "paladino_regen_3",
      "name": "Regeneração III",
      "icon": "✦",
      "descricao": "A Regeneração Divina alcança aliados em raio 2.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_ladino_furtivo_2",
      "source": "guilda",
      "source_id": "ladino_furtivo_2",
      "name": "Ataque Furtivo II",
      "icon": "✦",
      "descricao": "Ataque Furtivo também dispara pelo flanco do alvo e se há aliado adjacente a ele.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_ladino_furtivo_3",
      "source": "guilda",
      "source_id": "ladino_furtivo_3",
      "name": "Ataque Furtivo Supremo",
      "icon": "✦",
      "descricao": "1×/inimigo/rodada: quando um aliado acerta um inimigo, Luccas reage com um Ataque Furtivo nele.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_ladino_desarme_2",
      "source": "guilda",
      "source_id": "ladino_desarme_2",
      "name": "Desarme II",
      "icon": "✦",
      "descricao": "+2 na chance de desarmar armadilhas.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_ladino_desarme_3",
      "source": "guilda",
      "source_id": "ladino_desarme_3",
      "name": "Desarme III",
      "icon": "✦",
      "descricao": "Chance extra de recuperar o ouro da armadilha desarmada.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_ladino_veneno_2",
      "source": "guilda",
      "source_id": "ladino_veneno_2",
      "name": "Veneno Rápido II",
      "icon": "✦",
      "descricao": "Cada veneno corpo a corpo dura 6 acertos em vez de 3; um frasco envenena até 20 flechas ou virotes.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_ladino_veneno_3",
      "source": "guilda",
      "source_id": "ladino_veneno_3",
      "name": "Veneno Rápido III",
      "icon": "✦",
      "descricao": "Pode combinar 2 venenos diferentes na mesma munição e mantê-los em sequência na arma corpo a corpo.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_ladino_esconder_2",
      "source": "guilda",
      "source_id": "ladino_esconder_2",
      "name": "Esconder nas Sombras II",
      "icon": "✦",
      "descricao": "+2 na chance de se esconder nas sombras.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_ladino_esconder_3",
      "source": "guilda",
      "source_id": "ladino_esconder_3",
      "name": "Esconder nas Sombras III",
      "icon": "✦",
      "descricao": "Ao ser revelado, +2 de CA por 1 rodada.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_ladino_armadilha_urso",
      "source": "guilda",
      "source_id": "ladino_armadilha_urso",
      "name": "Fórmula: Armadilha de Urso",
      "icon": "✦",
      "descricao": "Desbloqueia permanentemente a fabricação de Armadilha de Urso.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_ladino_fosso_estacas",
      "source": "guilda",
      "source_id": "ladino_fosso_estacas",
      "name": "Fórmula: Fosso com Estacas",
      "icon": "✦",
      "descricao": "Desbloqueia permanentemente a fabricação de Fosso com Estacas.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_ladino_rede",
      "source": "guilda",
      "source_id": "ladino_rede",
      "name": "Fórmula: Rede",
      "icon": "✦",
      "descricao": "Desbloqueia permanentemente a fabricação de Rede.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_ladino_armadilha_incendiaria",
      "source": "guilda",
      "source_id": "ladino_armadilha_incendiaria",
      "name": "Fórmula: Armadilha Incendiária",
      "icon": "✦",
      "descricao": "Desbloqueia permanentemente a fabricação de Armadilha Incendiária.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_ladino_mina_terrestre",
      "source": "guilda",
      "source_id": "ladino_mina_terrestre",
      "name": "Fórmula: Mina Terrestre",
      "icon": "✦",
      "descricao": "Desbloqueia permanentemente a fabricação de Mina Terrestre.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_ladino_fosso_envenenado",
      "source": "guilda",
      "source_id": "ladino_fosso_envenenado",
      "name": "Fórmula: Fosso com Estacas Envenenadas",
      "icon": "✦",
      "descricao": "Desbloqueia permanentemente a fabricação de Fosso com Estacas Envenenadas.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_ladino_lamina_escondida",
      "source": "guilda",
      "source_id": "ladino_lamina_escondida",
      "name": "Fórmula: Lâmina Escondida",
      "icon": "✦",
      "descricao": "Desbloqueia permanentemente a fabricação de Lâmina Escondida.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_ladino_lamina_pendulo",
      "source": "guilda",
      "source_id": "ladino_lamina_pendulo",
      "name": "Fórmula: Lâmina Pêndulo",
      "icon": "✦",
      "descricao": "Desbloqueia permanentemente a fabricação de Lâmina Pêndulo.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_ladino_nuvem_gas",
      "source": "guilda",
      "source_id": "ladino_nuvem_gas",
      "name": "Fórmula: Nuvem de Gás",
      "icon": "✦",
      "descricao": "Desbloqueia permanentemente a fabricação de Nuvem de Gás.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_ladino_camara_gas",
      "source": "guilda",
      "source_id": "ladino_camara_gas",
      "name": "Fórmula: Câmara de Gás",
      "icon": "✦",
      "descricao": "Desbloqueia permanentemente a fabricação de Câmara de Gás.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_ladino_jato_acido",
      "source": "guilda",
      "source_id": "ladino_jato_acido",
      "name": "Fórmula: Jato de Ácido",
      "icon": "✦",
      "descricao": "Desbloqueia permanentemente a fabricação de Jato de Ácido.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_ladino_armadilha_raio_congelante",
      "source": "guilda",
      "source_id": "ladino_armadilha_raio_congelante",
      "name": "Fórmula: Armadilha de Raio Congelante",
      "icon": "✦",
      "descricao": "Desbloqueia permanentemente a fabricação de Armadilha de Raio Congelante.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_ladino_teto_esmagador",
      "source": "guilda",
      "source_id": "ladino_teto_esmagador",
      "name": "Fórmula: Teto Esmagador",
      "icon": "✦",
      "descricao": "Desbloqueia permanentemente a fabricação de Teto Esmagador.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_ladino_bau_engolidor",
      "source": "guilda",
      "source_id": "ladino_bau_engolidor",
      "name": "Fórmula: Baú Engolidor",
      "icon": "✦",
      "descricao": "Desbloqueia permanentemente a fabricação de Baú Engolidor.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_ladino_guilhotina",
      "source": "guilda",
      "source_id": "ladino_guilhotina",
      "name": "Fórmula: Guilhotina",
      "icon": "✦",
      "descricao": "Desbloqueia permanentemente a fabricação de Guilhotina.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_ladino_fosso",
      "source": "guilda",
      "source_id": "ladino_fosso",
      "name": "Fórmula: Fosso",
      "icon": "✦",
      "descricao": "Desbloqueia permanentemente a fabricação de Fosso.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_lenda_pombo",
      "source": "guilda",
      "source_id": "lenda_pombo",
      "name": "Lenda: Pombo",
      "icon": "✦",
      "descricao": "+1 de ataque e +1 nos saves contra Pombo.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_lenda_rato",
      "source": "guilda",
      "source_id": "lenda_rato",
      "name": "Lenda: Rato",
      "icon": "✦",
      "descricao": "+1 de ataque e +1 nos saves contra Rato.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_lenda_gato",
      "source": "guilda",
      "source_id": "lenda_gato",
      "name": "Lenda: Gato",
      "icon": "✦",
      "descricao": "+1 de ataque e +1 nos saves contra Gato.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_lenda_ovelha",
      "source": "guilda",
      "source_id": "lenda_ovelha",
      "name": "Lenda: Ovelha",
      "icon": "✦",
      "descricao": "+1 de ataque e +1 nos saves contra Ovelha.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_lenda_vaca",
      "source": "guilda",
      "source_id": "lenda_vaca",
      "name": "Lenda: Vaca Arisca",
      "icon": "✦",
      "descricao": "+1 de ataque e +1 nos saves contra Vaca Arisca.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_lenda_cavalo_sela",
      "source": "guilda",
      "source_id": "lenda_cavalo_sela",
      "name": "Lenda: Cavalo de Sela",
      "icon": "✦",
      "descricao": "+1 de ataque e +1 nos saves contra Cavalo de Sela.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_lenda_goblin",
      "source": "guilda",
      "source_id": "lenda_goblin",
      "name": "Lenda: Goblin",
      "icon": "✦",
      "descricao": "+1 de ataque e +1 nos saves contra Goblin.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_lenda_skeleton",
      "source": "guilda",
      "source_id": "lenda_skeleton",
      "name": "Lenda: Esqueleto Armadurado",
      "icon": "✦",
      "descricao": "+1 de ataque e +1 nos saves contra Esqueleto Armadurado.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_lenda_orc",
      "source": "guilda",
      "source_id": "lenda_orc",
      "name": "Lenda: Orc",
      "icon": "✦",
      "descricao": "+1 de ataque e +1 nos saves contra Orc.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_lenda_dark_mage",
      "source": "guilda",
      "source_id": "lenda_dark_mage",
      "name": "Lenda: Mago das Trevas",
      "icon": "✦",
      "descricao": "+1 de ataque e +1 nos saves contra Mago das Trevas.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_lenda_bardo",
      "source": "guilda",
      "source_id": "lenda_bardo",
      "name": "Lenda: Bardo",
      "icon": "✦",
      "descricao": "+1 de ataque e +1 nos saves contra Bardo.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_lenda_troll",
      "source": "guilda",
      "source_id": "lenda_troll",
      "name": "Lenda: Troll",
      "icon": "✦",
      "descricao": "+1 de ataque e +1 nos saves contra Troll.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_lenda_dragon",
      "source": "guilda",
      "source_id": "lenda_dragon",
      "name": "Lenda: Dragão Ancião",
      "icon": "✦",
      "descricao": "+1 de ataque e +1 nos saves contra Dragão Ancião.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_lenda_aranha_sombria",
      "source": "guilda",
      "source_id": "lenda_aranha_sombria",
      "name": "Lenda: Aranha Sombria",
      "icon": "✦",
      "descricao": "+1 de ataque e +1 nos saves contra Aranha Sombria.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_lenda_escorpiao_pedra",
      "source": "guilda",
      "source_id": "lenda_escorpiao_pedra",
      "name": "Lenda: Escorpião de Pedra",
      "icon": "✦",
      "descricao": "+1 de ataque e +1 nos saves contra Escorpião de Pedra.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_lenda_lacralion_filhote",
      "source": "guilda",
      "source_id": "lenda_lacralion_filhote",
      "name": "Lenda: Lacralion Filhote",
      "icon": "✦",
      "descricao": "+1 de ataque e +1 nos saves contra Lacralion Filhote.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_lenda_lacralion_adulto",
      "source": "guilda",
      "source_id": "lenda_lacralion_adulto",
      "name": "Lenda: Lacralion Adulto",
      "icon": "✦",
      "descricao": "+1 de ataque e +1 nos saves contra Lacralion Adulto.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_lenda_lacralion_anciao",
      "source": "guilda",
      "source_id": "lenda_lacralion_anciao",
      "name": "Lenda: Lacralion Ancião",
      "icon": "✦",
      "descricao": "+1 de ataque e +1 nos saves contra Lacralion Ancião.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_lenda_esqueleto_humano",
      "source": "guilda",
      "source_id": "lenda_esqueleto_humano",
      "name": "Lenda: Esqueleto Humano",
      "icon": "✦",
      "descricao": "+1 de ataque e +1 nos saves contra Esqueleto Humano.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_lenda_esqueleto_animal",
      "source": "guilda",
      "source_id": "lenda_esqueleto_animal",
      "name": "Lenda: Esqueleto Animal",
      "icon": "✦",
      "descricao": "+1 de ataque e +1 nos saves contra Esqueleto Animal.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_lenda_lobo_cinzento",
      "source": "guilda",
      "source_id": "lenda_lobo_cinzento",
      "name": "Lenda: Lobo Cinzento",
      "icon": "✦",
      "descricao": "+1 de ataque e +1 nos saves contra Lobo Cinzento.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_lenda_crocodilo_jovem",
      "source": "guilda",
      "source_id": "lenda_crocodilo_jovem",
      "name": "Lenda: Crocodilo Jovem",
      "icon": "✦",
      "descricao": "+1 de ataque e +1 nos saves contra Crocodilo Jovem.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_lenda_jacare",
      "source": "guilda",
      "source_id": "lenda_jacare",
      "name": "Lenda: Jacaré",
      "icon": "✦",
      "descricao": "+1 de ataque e +1 nos saves contra Jacaré.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_lenda_cobra_constritora",
      "source": "guilda",
      "source_id": "lenda_cobra_constritora",
      "name": "Lenda: Cobra Constritora",
      "icon": "✦",
      "descricao": "+1 de ataque e +1 nos saves contra Cobra Constritora.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_lenda_cobra_venenosa",
      "source": "guilda",
      "source_id": "lenda_cobra_venenosa",
      "name": "Lenda: Cobra Venenosa",
      "icon": "✦",
      "descricao": "+1 de ataque e +1 nos saves contra Cobra Venenosa.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_lenda_devorador_organico",
      "source": "guilda",
      "source_id": "lenda_devorador_organico",
      "name": "Lenda: Devorador Orgânico",
      "icon": "✦",
      "descricao": "+1 de ataque e +1 nos saves contra Devorador Orgânico.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_lenda_urso_negro",
      "source": "guilda",
      "source_id": "lenda_urso_negro",
      "name": "Lenda: Urso Negro",
      "icon": "✦",
      "descricao": "+1 de ataque e +1 nos saves contra Urso Negro.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_lenda_urso_pardo",
      "source": "guilda",
      "source_id": "lenda_urso_pardo",
      "name": "Lenda: Urso Pardo",
      "icon": "✦",
      "descricao": "+1 de ataque e +1 nos saves contra Urso Pardo.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_lenda_orc_guerreiro",
      "source": "guilda",
      "source_id": "lenda_orc_guerreiro",
      "name": "Lenda: Orc Guerreiro",
      "icon": "✦",
      "descricao": "+1 de ataque e +1 nos saves contra Orc Guerreiro.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_lenda_goblin_arqueiro",
      "source": "guilda",
      "source_id": "lenda_goblin_arqueiro",
      "name": "Lenda: Goblin Arqueiro",
      "icon": "✦",
      "descricao": "+1 de ataque e +1 nos saves contra Goblin Arqueiro.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_lenda_goblin_combatente",
      "source": "guilda",
      "source_id": "lenda_goblin_combatente",
      "name": "Lenda: Goblin Combatente",
      "icon": "✦",
      "descricao": "+1 de ataque e +1 nos saves contra Goblin Combatente.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_lenda_goblin_dual",
      "source": "guilda",
      "source_id": "lenda_goblin_dual",
      "name": "Lenda: Goblin Dual",
      "icon": "✦",
      "descricao": "+1 de ataque e +1 nos saves contra Goblin Dual.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_lenda_goblin_assassino",
      "source": "guilda",
      "source_id": "lenda_goblin_assassino",
      "name": "Lenda: Assassino Goblin",
      "icon": "✦",
      "descricao": "+1 de ataque e +1 nos saves contra Assassino Goblin.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_lenda_bandido",
      "source": "guilda",
      "source_id": "lenda_bandido",
      "name": "Lenda: Bandido",
      "icon": "✦",
      "descricao": "+1 de ataque e +1 nos saves contra Bandido.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_lenda_capanga",
      "source": "guilda",
      "source_id": "lenda_capanga",
      "name": "Lenda: Capanga",
      "icon": "✦",
      "descricao": "+1 de ataque e +1 nos saves contra Capanga.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_lenda_goblin_xama",
      "source": "guilda",
      "source_id": "lenda_goblin_xama",
      "name": "Lenda: Xamã Goblin",
      "icon": "✦",
      "descricao": "+1 de ataque e +1 nos saves contra Xamã Goblin.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_lenda_kobold_lanceiro",
      "source": "guilda",
      "source_id": "lenda_kobold_lanceiro",
      "name": "Lenda: Kobold Lanceiro",
      "icon": "✦",
      "descricao": "+1 de ataque e +1 nos saves contra Kobold Lanceiro.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_lenda_kobold_besteiro",
      "source": "guilda",
      "source_id": "lenda_kobold_besteiro",
      "name": "Lenda: Kobold Besteiro",
      "icon": "✦",
      "descricao": "+1 de ataque e +1 nos saves contra Kobold Besteiro.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_lenda_kobold_mago",
      "source": "guilda",
      "source_id": "lenda_kobold_mago",
      "name": "Lenda: Kobold Mago",
      "icon": "✦",
      "descricao": "+1 de ataque e +1 nos saves contra Kobold Mago.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_lenda_necromante",
      "source": "guilda",
      "source_id": "lenda_necromante",
      "name": "Lenda: Necromante",
      "icon": "✦",
      "descricao": "+1 de ataque e +1 nos saves contra Necromante.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_lenda_zumbi_infectado",
      "source": "guilda",
      "source_id": "lenda_zumbi_infectado",
      "name": "Lenda: Zumbi Infectado",
      "icon": "✦",
      "descricao": "+1 de ataque e +1 nos saves contra Zumbi Infectado.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_lenda_lagarto_carniceiro",
      "source": "guilda",
      "source_id": "lenda_lagarto_carniceiro",
      "name": "Lenda: Lagarto Carniceiro",
      "icon": "✦",
      "descricao": "+1 de ataque e +1 nos saves contra Lagarto Carniceiro.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_lenda_devorador_metal",
      "source": "guilda",
      "source_id": "lenda_devorador_metal",
      "name": "Lenda: Devorador de Metal",
      "icon": "✦",
      "descricao": "+1 de ataque e +1 nos saves contra Devorador de Metal.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_lenda_bugbear_sombras",
      "source": "guilda",
      "source_id": "lenda_bugbear_sombras",
      "name": "Lenda: Bugbear — Bicho-Papão das Sombras",
      "icon": "✦",
      "descricao": "+1 de ataque e +1 nos saves contra Bugbear — Bicho-Papão das Sombras.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_lenda_ogro_clava",
      "source": "guilda",
      "source_id": "lenda_ogro_clava",
      "name": "Lenda: Ogro de Clava",
      "icon": "✦",
      "descricao": "+1 de ataque e +1 nos saves contra Ogro de Clava.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_lenda_ogro_lanca",
      "source": "guilda",
      "source_id": "lenda_ogro_lanca",
      "name": "Lenda: Ogro de Lança",
      "icon": "✦",
      "descricao": "+1 de ataque e +1 nos saves contra Ogro de Lança.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_lenda_grotao",
      "source": "guilda",
      "source_id": "lenda_grotao",
      "name": "Lenda: Grotão",
      "icon": "✦",
      "descricao": "+1 de ataque e +1 nos saves contra Grotão.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_lenda_elemental_fogo",
      "source": "guilda",
      "source_id": "lenda_elemental_fogo",
      "name": "Lenda: Elemental de Fogo",
      "icon": "✦",
      "descricao": "+1 de ataque e +1 nos saves contra Elemental de Fogo.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_lenda_elemental_gelo",
      "source": "guilda",
      "source_id": "lenda_elemental_gelo",
      "name": "Lenda: Elemental de Gelo",
      "icon": "✦",
      "descricao": "+1 de ataque e +1 nos saves contra Elemental de Gelo.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_lenda_elemental_pedra",
      "source": "guilda",
      "source_id": "lenda_elemental_pedra",
      "name": "Lenda: Elemental de Pedra",
      "icon": "✦",
      "descricao": "+1 de ataque e +1 nos saves contra Elemental de Pedra.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_lenda_elemental_eletrico",
      "source": "guilda",
      "source_id": "lenda_elemental_eletrico",
      "name": "Lenda: Elemental Elétrico",
      "icon": "✦",
      "descricao": "+1 de ataque e +1 nos saves contra Elemental Elétrico.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_lenda_elemental_ar",
      "source": "guilda",
      "source_id": "lenda_elemental_ar",
      "name": "Lenda: Elemental de Ar",
      "icon": "✦",
      "descricao": "+1 de ataque e +1 nos saves contra Elemental de Ar.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_lenda_elemental_agua",
      "source": "guilda",
      "source_id": "lenda_elemental_agua",
      "name": "Lenda: Elemental de Água",
      "icon": "✦",
      "descricao": "+1 de ataque e +1 nos saves contra Elemental de Água.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_lenda_lobisomem",
      "source": "guilda",
      "source_id": "lenda_lobisomem",
      "name": "Lenda: Lobisomem",
      "icon": "✦",
      "descricao": "+1 de ataque e +1 nos saves contra Lobisomem.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_lenda_lobisomem_alfa",
      "source": "guilda",
      "source_id": "lenda_lobisomem_alfa",
      "name": "Lenda: Lobisomem Alfa",
      "icon": "✦",
      "descricao": "+1 de ataque e +1 nos saves contra Lobisomem Alfa.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_lenda_escravo_vampirico",
      "source": "guilda",
      "source_id": "lenda_escravo_vampirico",
      "name": "Lenda: Escravo Vampírico",
      "icon": "✦",
      "descricao": "+1 de ataque e +1 nos saves contra Escravo Vampírico.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_lenda_vampiro_jovem",
      "source": "guilda",
      "source_id": "lenda_vampiro_jovem",
      "name": "Lenda: Vampiro Jovem",
      "icon": "✦",
      "descricao": "+1 de ataque e +1 nos saves contra Vampiro Jovem.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_lenda_vampiro_anciao",
      "source": "guilda",
      "source_id": "lenda_vampiro_anciao",
      "name": "Lenda: Vampiro Ancião",
      "icon": "✦",
      "descricao": "+1 de ataque e +1 nos saves contra Vampiro Ancião.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_lenda_lorde_vampiro",
      "source": "guilda",
      "source_id": "lenda_lorde_vampiro",
      "name": "Lenda: Lorde Vampiro",
      "icon": "✦",
      "descricao": "+1 de ataque e +1 nos saves contra Lorde Vampiro.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_lenda_bardo_da_caravana",
      "source": "guilda",
      "source_id": "lenda_bardo_da_caravana",
      "name": "Lenda: Bardo da Caravana",
      "icon": "✦",
      "descricao": "+1 de ataque e +1 nos saves contra Bardo da Caravana.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_lenda_ferrao_charcos_jovem",
      "source": "guilda",
      "source_id": "lenda_ferrao_charcos_jovem",
      "name": "Lenda: Ferrão dos Charcos Jovem",
      "icon": "✦",
      "descricao": "+1 de ataque e +1 nos saves contra Ferrão dos Charcos Jovem.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_lenda_ferrao_charcos_adulto",
      "source": "guilda",
      "source_id": "lenda_ferrao_charcos_adulto",
      "name": "Lenda: Ferrão dos Charcos Adulto",
      "icon": "✦",
      "descricao": "+1 de ataque e +1 nos saves contra Ferrão dos Charcos Adulto.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_lenda_ferrao_charcos_anciao",
      "source": "guilda",
      "source_id": "lenda_ferrao_charcos_anciao",
      "name": "Lenda: Ferrão dos Charcos Ancião",
      "icon": "✦",
      "descricao": "+1 de ataque e +1 nos saves contra Ferrão dos Charcos Ancião.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_lenda_tiranossauro_rex",
      "source": "guilda",
      "source_id": "lenda_tiranossauro_rex",
      "name": "Lenda: Tiranossauro Rex",
      "icon": "✦",
      "descricao": "+1 de ataque e +1 nos saves contra Tiranossauro Rex.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_lenda_tirano_da_mata",
      "source": "guilda",
      "source_id": "lenda_tirano_da_mata",
      "name": "Lenda: Tirano da Mata",
      "icon": "✦",
      "descricao": "+1 de ataque e +1 nos saves contra Tirano da Mata.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_lenda_tirano_ancestral",
      "source": "guilda",
      "source_id": "lenda_tirano_ancestral",
      "name": "Lenda: Tirano Ancestral",
      "icon": "✦",
      "descricao": "+1 de ataque e +1 nos saves contra Tirano Ancestral.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_lenda_ciclope",
      "source": "guilda",
      "source_id": "lenda_ciclope",
      "name": "Lenda: Ciclope",
      "icon": "✦",
      "descricao": "+1 de ataque e +1 nos saves contra Ciclope.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_lenda_gigante_guerra",
      "source": "guilda",
      "source_id": "lenda_gigante_guerra",
      "name": "Lenda: Gigante da Guerra",
      "icon": "✦",
      "descricao": "+1 de ataque e +1 nos saves contra Gigante da Guerra.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_lenda_gigante_runico",
      "source": "guilda",
      "source_id": "lenda_gigante_runico",
      "name": "Lenda: Gigante Rúnico",
      "icon": "✦",
      "descricao": "+1 de ataque e +1 nos saves contra Gigante Rúnico.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_lenda_garaloux_jovem",
      "source": "guilda",
      "source_id": "lenda_garaloux_jovem",
      "name": "Lenda: Garaloux Jovem",
      "icon": "✦",
      "descricao": "+1 de ataque e +1 nos saves contra Garaloux Jovem.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_lenda_garaloux_adulto",
      "source": "guilda",
      "source_id": "lenda_garaloux_adulto",
      "name": "Lenda: Garaloux Adulto",
      "icon": "✦",
      "descricao": "+1 de ataque e +1 nos saves contra Garaloux Adulto.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_lenda_garaloux_alfa",
      "source": "guilda",
      "source_id": "lenda_garaloux_alfa",
      "name": "Lenda: Garaloux Alfa",
      "icon": "✦",
      "descricao": "+1 de ataque e +1 nos saves contra Garaloux Alfa.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_lenda_molochus_jovem",
      "source": "guilda",
      "source_id": "lenda_molochus_jovem",
      "name": "Lenda: Molochus Jovem",
      "icon": "✦",
      "descricao": "+1 de ataque e +1 nos saves contra Molochus Jovem.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_lenda_molochus_adulto",
      "source": "guilda",
      "source_id": "lenda_molochus_adulto",
      "name": "Lenda: Molochus Adulto",
      "icon": "✦",
      "descricao": "+1 de ataque e +1 nos saves contra Molochus Adulto.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_lenda_molochus_anciao",
      "source": "guilda",
      "source_id": "lenda_molochus_anciao",
      "name": "Lenda: Molochus Ancião",
      "icon": "✦",
      "descricao": "+1 de ataque e +1 nos saves contra Molochus Ancião.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_lenda_medusa",
      "source": "guilda",
      "source_id": "lenda_medusa",
      "name": "Lenda: Medusa",
      "icon": "✦",
      "descricao": "+1 de ataque e +1 nos saves contra Medusa.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_lenda_grande_medusa",
      "source": "guilda",
      "source_id": "lenda_grande_medusa",
      "name": "Lenda: Grande Medusa",
      "icon": "✦",
      "descricao": "+1 de ataque e +1 nos saves contra Grande Medusa.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "guild_lenda_grande_gorgona",
      "source": "guilda",
      "source_id": "lenda_grande_gorgona",
      "name": "Lenda: Grande Gorgona",
      "icon": "✦",
      "descricao": "+1 de ataque e +1 nos saves contra Grande Gorgona.",
      "action_type": "passiva",
      "monster_effect": "passiva_combate",
      "guild_category": "especializacao"
    },
    {
      "id": "arremesso_bruto",
      "source": "arma",
      "name": "Arremesso Bruto",
      "icon": "🪓",
      "action_type": "passiva",
      "descricao": "O arremesso desta arma usa o modificador de Força no acerto e no dano."
    }
  ],
  "spells": [
    {
      "id": "bola_fogo",
      "nome": "Bola de Fogo",
      "circulo": "primeiro",
      "classe": [
        "mage"
      ],
      "icone": "🔥",
      "tipo": "area_persistente",
      "descricao": "Alcance 5. Área 3x3; 1d6/nível e fogo residual decrescente por 3 rodadas.",
      "save": "reflexos",
      "dano_por_nivel": "1d6",
      "area_raio": 1,
      "alcance_base": 5
    },
    {
      "id": "relampago",
      "nome": "Relâmpago",
      "circulo": "primeiro",
      "classe": [
        "mage"
      ],
      "icone": "⚡",
      "tipo": "linha_reflexiva",
      "descricao": "1d6/nível por impacto. Linha reta de 4 casas (+1/nível) + ricochete de volta (casas atingidas 2x). Pedro só é ferido na volta.",
      "save": "reflexos",
      "dano_por_nivel": "1d6",
      "alcance_base": 4
    },
    {
      "id": "raio_congelante",
      "nome": "Raio Congelante",
      "circulo": "primeiro",
      "classe": [
        "mage"
      ],
      "icone": "❄️",
      "tipo": "alvo",
      "descricao": "3d4+2d4/2níveis sem save. Fortitude ou paralisado 1-2 rodadas.",
      "save": "fortitude",
      "dano_base": "3d4",
      "alcance_base": 3
    },
    {
      "id": "voo",
      "nome": "Voo",
      "circulo": "primeiro",
      "classe": [
        "mage",
        "cleric"
      ],
      "icone": "🪽",
      "tipo": "alvo_aliado",
      "descricao": "Ativa Voo em um aliado: alcance 3 quadrados +1 a cada 3 níveis de conjurador; altura inicial 2, máxima 10.",
      "alcance_base": 3
    },
    {
      "id": "sono",
      "nome": "Sono",
      "circulo": "primeiro",
      "classe": [
        "mage"
      ],
      "icone": "🌙",
      "tipo": "area",
      "descricao": "Área. Vontade ou dorme 1d4+1. Primeiro ataque = crítico. Acorda com dano.",
      "save": "vontade",
      "area_raio": 2,
      "alcance": 5,
      "duracao": "1d4+1"
    },
    {
      "id": "comando",
      "nome": "Comando",
      "circulo": "primeiro",
      "classe": [
        "mage",
        "cleric"
      ],
      "icone": "🗣️",
      "tipo": "alvo",
      "descricao": "Só em monstros. Vontade ou o conjurador dirige o próximo turno do alvo — movimento, ação principal, habilidades e itens.",
      "save": "vontade",
      "alcance": 4,
      "duracao": 1
    },
    {
      "id": "medo",
      "nome": "Medo",
      "circulo": "primeiro",
      "classe": [
        "mage",
        "cleric"
      ],
      "icone": "😱",
      "tipo": "area",
      "descricao": "Área. Vontade ou foge 1d4+1 rodadas. -1 ataque. Não se aproxima.",
      "save": "vontade",
      "area_raio": 2,
      "alcance": 5,
      "duracao": "1d4+1"
    },
    {
      "id": "clarividencia",
      "nome": "Clarividência",
      "circulo": "primeiro",
      "classe": [
        "mage",
        "cleric"
      ],
      "icone": "🔮",
      "tipo": "area_fixa",
      "descricao": "Remove névoa em área 4x4 (+escala por nível). Dura 2 rodadas.",
      "duracao": 2
    },
    {
      "id": "barreira_arcana",
      "nome": "Barreira Arcana",
      "circulo": "primeiro",
      "classe": [
        "mage"
      ],
      "icone": "🛡️",
      "tipo": "buff_self",
      "descricao": "Reduz 5 de todo dano recebido por 1d6 + 1 rodada por nível. Estender aumenta a duração; Fortalecer reduz 7.",
      "duracao": "1d6",
      "duracao_por_nivel": 1
    },
    {
      "id": "contramagica",
      "nome": "Contramágica",
      "circulo": "primeiro",
      "classe": [
        "mage"
      ],
      "icone": "🛑",
      "tipo": "reacao",
      "descricao": "Reação. Teste oposto vs magia inimiga. Sucesso: cancela + inimigo perde ação.",
      "save": "teste_oposto"
    },
    {
      "id": "abencoar",
      "nome": "Abençoar",
      "circulo": "primeiro",
      "classe": [
        "cleric"
      ],
      "icone": "✨",
      "tipo": "area",
      "descricao": "Área 6x6. +1 ataque/dano/CA/resistência. Dura 1d4+1 rodadas.",
      "area_raio": 3,
      "alcance": 0,
      "duracao": "1d4+1",
      "buff": {
        "ataque": 1,
        "dano": 1,
        "ca": 1,
        "resistencia": 1
      }
    },
    {
      "id": "amaldicoar",
      "nome": "Amaldiçoar",
      "circulo": "primeiro",
      "classe": [
        "cleric"
      ],
      "icone": "☠️",
      "tipo": "area",
      "descricao": "Área 3x3. -1 ataque/dano/CA/resistência. Dura 1d4+1 rodadas.",
      "area_raio": 1,
      "alcance": 5,
      "duracao": "1d4+1",
      "debuff": {
        "ataque": -1,
        "dano": -1,
        "ca": -1,
        "resistencia": -1
      }
    },
    {
      "id": "abencoar_arma",
      "nome": "Abençoar Arma",
      "circulo": "primeiro",
      "classe": [
        "cleric"
      ],
      "icone": "⚔️",
      "tipo": "alvo_aliado",
      "descricao": "+1 ataque e dano na arma de aliado. Dura 1d6+2 rodadas.",
      "alcance": 6,
      "duracao": "1d6+2",
      "buff": {
        "ataque": 1,
        "dano": 1,
        "arma_ignora_resistencia": true
      }
    },
    {
      "id": "saciar",
      "nome": "Saciar",
      "circulo": "primeiro",
      "classe": [
        "cleric"
      ],
      "icone": "💧",
      "tipo": "toque",
      "descricao": "Toque. +25 fome +25 sede em 1 aliado.",
      "alcance": 1
    },
    {
      "id": "maldicao_corpo_pesado",
      "nome": "Maldição do Corpo Pesado",
      "circulo": "primeiro",
      "classe": [
        "cleric"
      ],
      "icone": "⛓️",
      "tipo": "alvo_jogador",
      "descricao": "Alvo único. Vontade nega. Durante 1d6 + nível de conjurador rodadas, os custos de Fome e Sede do alvo são duplicados.",
      "save": "vontade",
      "alcance": 6,
      "duracao": "1d6",
      "duracao_por_nivel": 1
    },
    {
      "id": "silencio",
      "nome": "Silêncio",
      "circulo": "segundo",
      "classe": [
        "mage",
        "cleric"
      ],
      "icone": "🔇",
      "tipo": "area_fixa",
      "descricao": "Área 4x4. Sem magias nem bônus de Canção Heroica dentro. Dura 1d4 rodadas.",
      "area_lado": 4,
      "alcance_base": 5,
      "duracao": "1d4"
    },
    {
      "id": "vinculo_maldito_da_dor",
      "nome": "Vínculo Maldito da Dor",
      "circulo": "segundo",
      "classe": [
        "mage",
        "cleric"
      ],
      "icone": "⛓️",
      "tipo": "alvo_inimigo",
      "descricao": "Liga o conjurador a um inimigo por 1d4 + nível de conjurador rodadas. Vontade nega. Cada vínculo transfere 25% do dano sofrido pelo conjurador ao inimigo, até 4 inimigos; os vínculos podem coexistir. O inimigo atingido sofre -1 no próximo ataque, sem acumular.",
      "save": "vontade",
      "duracao": "1d4",
      "alcance_los": true,
      "duracao_por_nivel": 1,
      "max_alvos": 4,
      "fracao_transferida": 25
    },
    {
      "id": "chamado_inverno",
      "nome": "Chamado do Inverno",
      "circulo": "segundo",
      "classe": [
        "cleric"
      ],
      "icone": "❄️",
      "tipo": "area_fixa",
      "descricao": "Área 4x4 (+1 casa a cada 2 níveis). Transforma o chão em Piso congelado ou Planície nevada por 1d4 + nível rodadas. Permanente: +20 Fome e +20 Sede.",
      "save": "reflexos",
      "area_lado": 4,
      "alcance_base": 7,
      "duracao": "1d4",
      "duracao_por_nivel": 1
    },
    {
      "id": "desnutricao",
      "nome": "Desnutrição",
      "circulo": "segundo",
      "classe": [
        "cleric"
      ],
      "icone": "🍖",
      "tipo": "alvo_inimigo",
      "descricao": "Alvo único. Fortitude: falha → jogador perde 20 Fome e -1 Movimento por 2 rodadas; sucesso → perde 10 Fome. Monstro vivo: falha → por 2 rodadas pode apenas atacar ou movimentar, com -1 Ataque e -2 Dano. Mortos-vivos e construtos são imunes.",
      "save": "fortitude",
      "alcance": 6,
      "duracao": 2
    },
    {
      "id": "definhar",
      "nome": "Definhar",
      "circulo": "terceiro",
      "classe": [
        "cleric"
      ],
      "icone": "🥀",
      "tipo": "area_fixa",
      "descricao": "Área 3x3 (+1 casa a cada 3 níveis), afetando todas as criaturas vivas na área. Fortitude: falha → jogadores perdem 20 Fome e 20 Sede; sucesso → perdem 10 de cada. Monstros vivos que falharem podem apenas atacar ou movimentar por 2 rodadas, com -2 Ataque e -4 Dano. Mortos-vivos e construtos são imunes.",
      "save": "fortitude",
      "area_lado": 3,
      "alcance": 6,
      "duracao": 2
    },
    {
      "id": "senhor_das_aguas",
      "nome": "Senhor das Águas",
      "circulo": "terceiro",
      "classe": [
        "cleric"
      ],
      "icone": "🌊",
      "tipo": "area_fixa",
      "descricao": "Transforma uma área em Água ou Água profunda por 1d4 + nível rodadas. A partir da segunda rodada, e em qualquer rodada seguinte enquanto a magia durar, pode marcar casas da área como redemoinho por ação livre, até somar metade do nível do clérigo no total. A cota é acumulada (dá para marcar poucas casas por vez) e os redemoinhos permanecem até o fim da magia.",
      "area_lado": 4,
      "alcance_base": 5,
      "duracao": "1d4",
      "duracao_por_nivel": 1
    },
    {
      "id": "ira_rocha_ardente",
      "nome": "Ira da Rocha Ardente",
      "circulo": "quarto",
      "classe": [
        "cleric"
      ],
      "icone": "🌋",
      "tipo": "area_fixa",
      "descricao": "Área de lava 3x3 (+1 casa a cada 3 níveis), alcance 4 (+1 a cada 2 níveis). Todos na área sofrem 2d6 de fogo e os efeitos da lava. Dura 1d4 +1 rodada a cada 3 níveis (mínimo 2). A partir da segunda rodada, cria 2d4 Chamas Vivas escolhidas pelo clérigo em uma área 1x1 maior que a lava.",
      "area_lado": 3,
      "alcance_base": 4,
      "duracao": "1d4"
    },
    {
      "id": "tempestade_ciclones",
      "nome": "Tempestade de Ciclones",
      "circulo": "quinto",
      "classe": [
        "cleric"
      ],
      "icone": "🌪️",
      "tipo": "area_fixa",
      "descricao": "Área 3x3 (+1 a cada 3 níveis). Cria 2d4 ciclones de 1 casa, com posição inicial escolhida pelo clérigo. Cada ciclone pode andar 2 casas por rodada. Vento dobra o custo de movimento, raios a cada 2 rodadas e Fortitude derruba criaturas voadoras.",
      "area_lado": 3,
      "alcance_base": 6,
      "duracao": "1d4+1",
      "duracao_por_nivel": 2
    },
    {
      "id": "teleporte",
      "nome": "Teleporte",
      "circulo": "quarto",
      "classe": [
        "mage"
      ],
      "icone": "🌀",
      "tipo": "teleporte",
      "descricao": "Teletransporta você, um monstro ou outro jogador visível para uma casa livre do mapa a até 15 quadrados +1 por nível. Alvos involuntários fazem Vontade contra CD 8 + INT + 4; o jogador pode falhar voluntariamente.",
      "save": "vontade",
      "alcance_base": 15
    },
    {
      "id": "prisao_chamas",
      "nome": "Prisão de Chamas",
      "circulo": "quarto",
      "classe": [
        "mage"
      ],
      "icone": "🔥",
      "tipo": "area_fixa",
      "descricao": "Cria uma prisão quadrada de chamas de 2x2, 3x3 ou 4x4. Apenas as bordas têm chamas e casas de parede são ignoradas. Criaturas adjacentes sofrem 2d4 ao surgir e no início de seus turnos; quem ocupa ou atravessa as chamas sofre 2d8. Dura 10 rodadas e pode ser encerrada pelo mago como ação livre.",
      "alcance_base": 4,
      "duracao": 10
    },
    {
      "id": "manto_escuridao",
      "nome": "Manto de Escuridão",
      "circulo": "segundo",
      "classe": [
        "mage",
        "cleric"
      ],
      "icone": "🌑",
      "tipo": "area_centrada",
      "descricao": "Raio 3. Escuridão — sem visão noturna: desvantagem. Com visão noturna: vantagem.",
      "area_raio": 3,
      "duracao": "1d4"
    },
    {
      "id": "criar_alimentos",
      "nome": "Criar Alimentos",
      "circulo": "segundo",
      "classe": [
        "cleric"
      ],
      "icone": "🍞",
      "tipo": "posicionar_bau",
      "descricao": "Cria em uma casa adjacente um baú com 1d4+2 alimentos aleatórios da taverna.",
      "alcance": 1
    },
    {
      "id": "regeneracao_magica",
      "nome": "Regeneração",
      "circulo": "segundo",
      "classe": [
        "cleric"
      ],
      "icone": "🌿",
      "tipo": "buff_aliado",
      "descricao": "Pool 2d6+2. +1 HP/rodada. Se morrer: volta com 1 HP -3 fome/sede.",
      "alcance": 6
    },
    {
      "id": "protecao_energia",
      "nome": "Proteção contra Energia",
      "circulo": "segundo",
      "classe": [
        "mage",
        "cleric"
      ],
      "icone": "🛡️",
      "tipo": "buff_self",
      "descricao": "Absorve 10 dano/rodada de fogo, gelo, eletricidade, ácido, água ou sagrado. Dura 1d6+1.",
      "duracao": "1d6+1"
    },
    {
      "id": "invisibilidade",
      "nome": "Invisibilidade",
      "circulo": "segundo",
      "classe": [
        "mage"
      ],
      "icone": "🫥",
      "tipo": "buff_self",
      "descricao": "Inimigos não atacam. Ataque com vantagem + furtivo. Quebra ao atacar/lançar.",
      "duracao": "1d6+1"
    },
    {
      "id": "visao_escuro",
      "nome": "Visão do Oculto",
      "circulo": "segundo",
      "classe": [
        "mage",
        "cleric"
      ],
      "icone": "👁️",
      "tipo": "buff_aliado",
      "descricao": "Até o fim da missão, o alvo vê no escuro e revela armadilhas, esconderijos e criaturas ocultas ou invisíveis dentro do raio e da linha de visão.",
      "alcance": 6
    },
    {
      "id": "jato_ar",
      "nome": "Jato de Ar",
      "circulo": "segundo",
      "classe": [
        "mage"
      ],
      "icone": "🌪️",
      "tipo": "cone",
      "descricao": "Cone 4q. 1d6 por nível. Falha: empurra 1d6q. Colisão com parede: +1d4.",
      "save": "reflexos",
      "dano_por_nivel": "1d6"
    },
    {
      "id": "velocidade",
      "nome": "Velocidade",
      "circulo": "terceiro",
      "classe": [
        "mage"
      ],
      "icone": "⚡",
      "tipo": "buff_self",
      "descricao": "Dobra todas as ações no turno. Custo normal por ação. Dura 1d4 rodadas.",
      "duracao": "1d4"
    },
    {
      "id": "lentidao",
      "nome": "Lentidão",
      "circulo": "terceiro",
      "classe": [
        "mage"
      ],
      "icone": "🐌",
      "tipo": "area",
      "descricao": "Área 3x3. Falha: 1 ação/rodada, -1 CA, sem reação. Sucesso: mov/2, -1 ataque.",
      "save": "vontade",
      "area_raio": 1,
      "alcance": 5,
      "duracao": "1d4"
    },
    {
      "id": "dominar_mente",
      "nome": "Dominar Mente",
      "circulo": "terceiro",
      "classe": [
        "mage",
        "cleric"
      ],
      "icone": "🧠",
      "tipo": "alvo",
      "descricao": "Vontade ou o conjurador dirige o alvo a cada turno dele por 1d4+1 rodadas. A cada dano sofrido, faz novo teste de Vontade com +2 cumulativo; passar rompe o controle.",
      "save": "vontade",
      "alcance": 5,
      "duracao": "1d4+1"
    },
    {
      "id": "dominar_morto_vivo",
      "nome": "Dominar Morto-Vivo",
      "circulo": "terceiro",
      "classe": [
        "mage"
      ],
      "icone": "💀",
      "tipo": "alvo",
      "descricao": "Morto-vivo testa Vontade (bônus = ND) ao ser lançada e a cada rodada na fase dos servos. Passar quebra o controle (volta hostil); 3 falhas seguidas = controle permanente. Slot único. Não conta para Animar Mortos.",
      "save": "vontade",
      "alcance": 4
    },
    {
      "id": "conjurar_elemental",
      "nome": "Conjurar Elemental",
      "circulo": "terceiro",
      "classe": [
        "cleric"
      ],
      "icone": "🌪️",
      "tipo": "invocacao",
      "descricao": "Invoca elemental controlado. Age após Lewis. Movimento 6q."
    },
    {
      "id": "raio_divino",
      "nome": "Raio Divino",
      "circulo": "terceiro",
      "classe": [
        "cleric"
      ],
      "icone": "✨",
      "tipo": "alvo",
      "descricao": "1d6+1 por nível. Reflexos: metade. Dobrado vs mortos-vivos e demônios.",
      "save": "reflexos",
      "dano_por_nivel": "1d6+1",
      "alcance": 6
    },
    {
      "id": "olhar_petrificante",
      "nome": "Olhar Petrificante",
      "circulo": "quarto",
      "classe": [
        "mage",
        "cleric"
      ],
      "icone": "👁️",
      "tipo": "buff_self",
      "descricao": "O alvo que tiver o conjurador em sua visão testa Vontade. Faz um teste inicial, dois por turno enquanto o conjurador permanecer visível e até cinco testes finais após perdê-lo de vista. Três falhas petrificam permanentemente; três sucessos encerram o efeito.",
      "save": "vontade",
      "duracao": "1d4"
    },
    {
      "id": "metamorfose",
      "nome": "Metamorfose",
      "circulo": "quarto",
      "classe": [
        "mage"
      ],
      "icone": "🦋",
      "tipo": "transformacao",
      "descricao": "Transforma uma criatura viva em uma forma desbloqueada do bestiário. A forma mantém seus atributos, ataques, defesa, movimento e habilidades; a manutenção custa 1 Fome e 1 Sede por rodada.",
      "save": "vontade"
    }
  ],
  "items": [
    {
      "id": "veneno_escorpiao_aprimorado",
      "name": "Veneno Aprimorado do Escorpião Gigante",
      "emoji": "🦂",
      "icon": "assets/itens/veneno_escorpiao_pedra.png",
      "item_slot": "bag",
      "effect": "coat_poison",
      "value": 0,
      "veneno_id": "veneno_escorpiao_aprimorado",
      "loot_only": true,
      "descricao": "-1 em ataques e -1 quadrado de movimento por 1d6 rodadas. Fortitude CD 14 anula."
    },
    {
      "id": "banquete_viagem",
      "name": "Banquete de Viagem",
      "emoji": "🍗",
      "icon": "assets/itens/banquete.png",
      "item_slot": "bag",
      "effect": "meal_survival"
    },
    {
      "id": "carta",
      "name": "Carta",
      "emoji": "✉️",
      "item_slot": "bag",
      "effect": "letter",
      "value": 0,
      "loot_only": true,
      "descricao": "Ao ler, abre a mensagem escrita sem consumir a carta.",
      "texto": "Esta carta não contém nenhuma mensagem."
    },
    {
      "id": "sword",
      "name": "Espada Curta de Ferro Serrilhado",
      "emoji": "⚔️",
      "die": "1d6",
      "stat": "str_",
      "icon": "assets/itens/sword.png",
      "corrosion_max": 2,
      "corrosao_resistente": 0,
      "corrosao_niveis_penalidade": 1,
      "categoria": "cortante",
      "descricao": "Espada Curta de Ferro Serrilhado: 1d6 cortante usando Força, +2 de dano. Crítico apenas no 20 natural. Tolera 0 níveis de corrosão sem penalidade; no nível 1 sofre -2 no acerto e no dano; no nível 2 é destruída."
    },
    {
      "id": "espada_longa_colossal",
      "name": "Espada Longa Colossal",
      "emoji": "⚔️",
      "item_slot": "bag",
      "effect": "treasure",
      "value": 0,
      "loot_only": true,
      "descricao": "Arma de proporções gigantescas: 2d8+6, alcance de 2 quadrados."
    },
    {
      "id": "machado_orc_colossal",
      "name": "Machado Orc Colossal",
      "emoji": "🪓",
      "item_slot": "bag",
      "effect": "treasure",
      "value": 0,
      "loot_only": true,
      "descricao": "Arma de duas mãos: 2d10+6, alcance de 2 quadrados."
    },
    {
      "id": "lanca_longa_colossal",
      "name": "Lança Longa Colossal",
      "emoji": "🔱",
      "item_slot": "bag",
      "effect": "treasure",
      "value": 0,
      "loot_only": true,
      "descricao": "Alcance de 4 quadrados em linha reta, 2 na diagonal e ataques adjacentes; dano 2d8+6."
    },
    {
      "id": "alabarda_colossal",
      "name": "Alabarda Colossal",
      "emoji": "🪓",
      "item_slot": "bag",
      "effect": "treasure",
      "value": 0,
      "loot_only": true,
      "descricao": "Arma de duas mãos: alcance de 4 quadrados em linha reta e 2 na diagonal; dano 2d10+6."
    },
    {
      "id": "armadura_pesada_gigante",
      "name": "Armadura Pesada de Gigante",
      "emoji": "🛡️",
      "item_slot": "bag",
      "effect": "treasure",
      "value": 0,
      "loot_only": true,
      "descricao": "Armadura pesada de proporções gigantescas."
    },
    {
      "id": "martelo_runico_colossal",
      "name": "Martelo Rúnico Colossal",
      "emoji": "🔨",
      "item_slot": "bag",
      "effect": "treasure",
      "value": 0,
      "loot_only": true,
      "descricao": "Martelo colossal gravado com runas: dano 2d8+5 e alcance de 2 quadrados."
    },
    {
      "id": "runa_ancestral",
      "name": "Runa Ancestral",
      "emoji": "✨",
      "item_slot": "bag",
      "effect": "treasure",
      "value": 0,
      "loot_only": true,
      "descricao": "Runa ancestral de poder mágico; item especial para uso futuro."
    },
    {
      "id": "grimorio_bau",
      "name": "Grimório Antigo",
      "emoji": "📘",
      "icon": "assets/itens/grimorio.png",
      "allowed_classes": [
        "mage"
      ],
      "item_slot": "off_hand",
      "effect": "grimoire",
      "value": 0,
      "loot_only": true,
      "descricao": "Livro raro de mago com duas ou três magias fixas. Só funciona equipado na mão do escudo e não concede espaços de magia."
    },
    {
      "id": "joia",
      "name": "Joia",
      "emoji": "💎",
      "item_slot": "bag",
      "effect": "treasure",
      "value": 0
    },
    {
      "id": "dagger",
      "name": "Adaga",
      "emoji": "🗡️",
      "die": "1d4",
      "stat": "str_",
      "finesse": true,
      "off_hand_weapon": true,
      "throw_range": 3,
      "categoria": "perfurante",
      "descricao": "Adaga: 1d4 de dano perfurante, usando Força ou Destreza. Também pode ser arremessada até 3 casas. Pode ser usada na mão secundária para um ataque extra, substituindo o escudo."
    },
    {
      "id": "chicote",
      "name": "Chicote",
      "emoji": "🪢",
      "die": "1d4",
      "stat": "str_",
      "off_hand_weapon": true,
      "allowed_classes": [
        "bard",
        "rogue",
        "paladin",
        "warrior"
      ],
      "range": 2,
      "categoria": "cortante",
      "descricao": "Chicote: 1d4 de dano cortante, usando Força. Alcance: 2 casas em linha reta. Pode ser usada na mão secundária para um ataque extra, substituindo o escudo."
    },
    {
      "id": "hand_crossbow",
      "name": "Besta de Mão",
      "emoji": "🏹",
      "die": "1d4",
      "stat": "dex",
      "range": 4,
      "categoria": "perfurante",
      "descricao": "Besta de Mão: 1d4 de dano perfurante, usando Destreza. Alcance: 4 casas em linha reta."
    },
    {
      "id": "besta_duelista",
      "name": "Besta do Duelista",
      "emoji": "🏹",
      "die": "1d6",
      "stat": "dex",
      "icon": "assets/itens/besta_do_duelista.png",
      "range": 4,
      "categoria": "perfurante",
      "descricao": "Besta do Duelista: arma de uma mão que causa 1d6 de dano perfurante usando Destreza, com alcance de 4 casas em linha reta ortogonal. Aceita todos os tipos de virote, pode ser usada por personagens de qualquer classe e é compatível com a especialização Disparo Duplo quando pareada com outra Besta de Mão ou Besta do Duelista."
    },
    {
      "id": "lanca_curta",
      "name": "Lança Curta",
      "emoji": "🔱",
      "die": "1d6",
      "stat": "str_",
      "allowed_classes": [
        "bard",
        "rogue",
        "paladin",
        "warrior"
      ],
      "throw_range": 4,
      "categoria": "perfurante",
      "descricao": "Lança Curta: 1d6 de dano perfurante, usando Força. Também pode ser arremessada até 4 casas."
    },
    {
      "id": "bordao",
      "name": "Bordão",
      "emoji": "🪄",
      "die": "1d6",
      "stat": "str_",
      "finesse": true,
      "allowed_classes": [
        "cleric",
        "bard",
        "rogue",
        "paladin",
        "warrior"
      ],
      "categoria": "contundente",
      "descricao": "Bordão: 1d6 de dano contundente, usando Força ou Destreza. No 20 natural, o alvo testa Fortitude ou fica tonto."
    },
    {
      "id": "cajado_madeira",
      "name": "Cajado de Madeira",
      "emoji": "🪄",
      "die": "1d6",
      "stat": "str_",
      "finesse": true,
      "reach": "cajado",
      "categoria": "contundente",
      "descricao": "Cajado de Madeira: 1d6 de dano contundente, usando Força ou Destreza. Alcance: qualquer casa adjacente."
    },
    {
      "id": "staff",
      "name": "Cajado Arcano",
      "emoji": "🪄",
      "die": "1d6",
      "stat": "str_",
      "finesse": true,
      "allowed_classes": [
        "mage",
        "cleric",
        "bard",
        "rogue",
        "paladin",
        "warrior"
      ],
      "reach": "cajado",
      "categoria": "contundente",
      "descricao": "Cajado Arcano: 1d6 de dano contundente, usando Força ou Destreza. Alcance: qualquer casa adjacente."
    },
    {
      "id": "maca",
      "name": "Maça",
      "emoji": "🔨",
      "die": "1d6",
      "stat": "str_",
      "allowed_classes": [
        "bard",
        "rogue",
        "paladin",
        "warrior"
      ],
      "crit_nat20_multiplier": 3,
      "categoria": "contundente",
      "descricao": "Maça: 1d6 de dano contundente, usando Força. 20 natural: dano multiplicado por 3."
    },
    {
      "id": "shortsword",
      "name": "Espada Curta",
      "emoji": "⚔️",
      "die": "1d6",
      "stat": "str_",
      "allowed_classes": [
        "bard",
        "rogue",
        "paladin",
        "warrior"
      ],
      "crit_min_nat_roll": 19,
      "categoria": "cortante",
      "descricao": "Espada Curta: 1d6 de dano cortante, usando Força. Crítico natural com 19–20."
    },
    {
      "id": "rapieira_do_dueto",
      "name": "Rapieira do Dueto",
      "emoji": "🗡️",
      "die": "1d6",
      "stat": "str_",
      "icon": "assets/itens/rapieira_duelista.png",
      "allowed_classes": [
        "bard"
      ],
      "categoria": "perfurante",
      "bardo_lira_counter_d4": true,
      "descricao": "Arma mundana exclusiva do Bardo: rapieira de uma mão que causa 1d6 perfurante usando Destreza. Enquanto a Lira estiver equipada na mão secundária e o Dueto Marcial estiver ativo, o primeiro contra-ataque gratuito do Bardo em cada rodada causa +1d4 de dano perfurante."
    },
    {
      "id": "machado_basico",
      "name": "Machado de Ferro",
      "emoji": "🪓",
      "die": "1d6",
      "stat": "str_",
      "allowed_classes": [
        "warrior",
        "rogue",
        "cleric",
        "ranger",
        "paladin"
      ],
      "throw_range": 2,
      "categoria": "cortante",
      "granted_ability": "arremesso_bruto",
      "descricao": "Machado de Ferro: 1d6 de dano cortante, usando Força. Também pode ser arremessada até 2 casas. Qualidade Arremesso Bruto: ao atacar à distância com esta arma arremessada, usa Força no acerto e no dano."
    },
    {
      "id": "machadinha_arremesso_ana",
      "name": "Machadinha de Arremesso Anã",
      "emoji": "🪓",
      "die": "1d6",
      "stat": "str_",
      "off_hand_weapon": true,
      "icon": "assets/itens/machadinha_arremesso_ana.png",
      "allowed_classes": [
        "warrior"
      ],
      "off_hand_forca": true,
      "off_hand_stat": "str_",
      "throw_nat1_damage_levels": 2,
      "corrosion_max": 3,
      "throw_range": 3,
      "categoria": "cortante",
      "granted_ability": "arremesso_bruto",
      "descricao": "Machadinha de Arremesso Anã: 1d6 de dano cortante, usando Força. Também pode ser arremessada até 3 casas. Qualidade Arremesso Bruto: ao atacar à distância com esta arma arremessada, usa Força no acerto e no dano. Pode ser usada na mão secundária para um ataque extra, substituindo o escudo. O ataque usa Força."
    },
    {
      "id": "arco_curto",
      "name": "Arco Curto",
      "emoji": "🏹",
      "die": "1d6",
      "stat": "dex",
      "allowed_classes": [
        "bard",
        "rogue",
        "paladin",
        "warrior"
      ],
      "range": 6,
      "categoria": "perfurante",
      "descricao": "Arco Curto: 1d6 de dano perfurante, usando Destreza. Alcance: 6 casas em linha reta ou 3 na diagonal."
    },
    {
      "id": "arco_composto_curto",
      "name": "Arco Composto Curto",
      "emoji": "🏹",
      "die": "1d8",
      "stat": "dex",
      "icon": "assets/itens/arco_composto_curto.png",
      "allowed_classes": [
        "bard",
        "rogue",
        "paladin",
        "warrior"
      ],
      "range": 6,
      "range_all_directions": true,
      "categoria": "perfurante",
      "descricao": "Arco composto curto não mágico, feito com camadas reforçadas de madeira, chifre e tendão. Causa 1d8 perfurante usando Destreza, alcança até 6 casas em qualquer direção, inclusive diagonais, ocupa só a mão principal (as flechas ficam equipadas na mão do escudo, então não se usa escudo) e aceita todos os tipos de flecha. Uso de Bardo, Ladino, Paladino e Guerreiro."
    },
    {
      "id": "lanca",
      "name": "Lança",
      "emoji": "🔱",
      "die": "1d8",
      "stat": "str_",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "reach": "lanca",
      "throw_range": 4,
      "categoria": "perfurante",
      "descricao": "Lança: 1d8 de dano perfurante, usando Força. Alcance: 2 casas ortogonais à frente ou 1 casa diagonal adjacente. Também pode ser arremessada até 4 casas."
    },
    {
      "id": "lanca_enorme",
      "name": "Lança Enorme",
      "emoji": "🔱",
      "die": "1d10",
      "stat": "str_",
      "two_handed": true,
      "icon": "assets/itens/lanca_enorme.png",
      "reach": "lanca",
      "throw_range": 3,
      "categoria": "perfurante",
      "descricao": "Lança Enorme: causa 1d10 perfurante + Força, alcança 2 casas em linha ortogonal ou 1 casa na diagonal e pode ser arremessada até 3 casas. Exige duas mãos de heróis; ogros conseguem empunhá-la com uma mão."
    },
    {
      "id": "longsword",
      "name": "Espada Longa",
      "emoji": "⚔️",
      "die": "1d8",
      "stat": "str_",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "crit_min_nat_roll": 19,
      "categoria": "cortante",
      "descricao": "Espada Longa: 1d8 de dano cortante, usando Força. Crítico natural com 19–20."
    },
    {
      "id": "longbow",
      "name": "Arco Longo",
      "emoji": "🏹",
      "die": "1d8",
      "stat": "dex",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "range": 10,
      "categoria": "perfurante",
      "descricao": "Arco Longo: 1d8 de dano perfurante, usando Destreza. Alcance: 10 casas em linha reta ou 5 na diagonal."
    },
    {
      "id": "arco_composto_longo",
      "name": "Arco Composto Longo",
      "emoji": "🏹",
      "die": "1d10",
      "stat": "dex",
      "icon": "assets/itens/arco_composto_longo.png",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "range": 10,
      "range_all_directions": true,
      "categoria": "perfurante",
      "descricao": "Arco composto longo não mágico, de grande porte, feito com camadas reforçadas de madeira, chifre e tendão. Causa 1d10 perfurante usando Destreza, alcança até 10 casas em qualquer direção, inclusive diagonais, ocupa só a mão principal (as flechas ficam equipadas na mão do escudo, então não se usa escudo) e aceita todos os tipos de flecha. Uso de Paladino e Guerreiro."
    },
    {
      "id": "arco_bruto_combatente",
      "name": "Arco Bruto do Combatente",
      "emoji": "🏹",
      "die": "1d10",
      "stat": "dex",
      "icon": "assets/itens/arco_bruto_do_combatente.png",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "range": 10,
      "range_all_directions": true,
      "add_strength_to_damage": true,
      "categoria": "perfurante",
      "descricao": "Arco Bruto do Combatente: arco longo composto mundano, de madeira negra grossa e entalhes de guerra. Causa 1d10 perfurante; usa apenas Destreza no acerto e soma os modificadores de Destreza e Força ao dano. Alcance de 10 casas em qualquer direção, inclusive diagonais; ocupa só a mão principal (as flechas ficam equipadas na mão do escudo, então não se usa escudo) e aceita todos os tipos de flecha. Uso exclusivo de Paladino e Guerreiro."
    },
    {
      "id": "warhammer",
      "name": "Martelo de Guerra",
      "emoji": "🔨",
      "die": "1d8",
      "stat": "str_",
      "allowed_classes": [
        "cleric",
        "paladin",
        "warrior"
      ],
      "crit_nat20_multiplier": 3,
      "categoria": "contundente",
      "descricao": "Martelo de Guerra: 1d8 de dano contundente, usando Força. 20 natural: dano multiplicado por 3."
    },
    {
      "id": "besta",
      "name": "Besta",
      "emoji": "🏹",
      "die": "1d8",
      "stat": "dex",
      "allowed_classes": [
        "cleric",
        "rogue",
        "bard",
        "paladin",
        "warrior"
      ],
      "range": 8,
      "categoria": "perfurante",
      "descricao": "Besta: 1d8 de dano perfurante, usando Destreza. Alcance: 8 casas em linha reta."
    },
    {
      "id": "besta_pesada",
      "name": "Besta Pesada",
      "emoji": "🏹",
      "die": "1d10",
      "stat": "dex",
      "two_handed": true,
      "icon": "assets/itens/besta_pesada.png",
      "allowed_classes": [
        "warrior",
        "paladin",
        "cleric",
        "rogue"
      ],
      "range": 12,
      "categoria": "perfurante",
      "descricao": "Besta Pesada mundana: causa 1d10 perfurante usando Destreza, tem alcance de 12 casas em linha reta ortogonal, exige duas mãos e aceita todos os tipos de virote. Uso exclusivo de Guerreiro, Paladino, Clérigo e Ladino."
    },
    {
      "id": "besta_repetidora_patrulha",
      "name": "Besta Repetidora de Patrulha",
      "emoji": "🏹",
      "die": "1d6",
      "stat": "dex",
      "two_handed": true,
      "icon": "assets/itens/besta_repetidora_media.png",
      "allowed_classes": [
        "warrior",
        "paladin",
        "bard",
        "rogue"
      ],
      "range": 6,
      "repeating_crossbow": true,
      "repeating_crossbow_cooldown": 10,
      "categoria": "perfurante",
      "descricao": "Besta Repetidora de Patrulha mundana: causa 1d6 perfurante usando Destreza, tem alcance de 6 casas em linha reta ortogonal, exige duas mãos e aceita todos os tipos de virote. Uma vez a cada 10 rodadas, como ação principal, pode disparar dois virotes contra o mesmo alvo com ataques separados; requer dois virotes disponíveis. Uso de Guerreiro, Paladino, Bardo e Ladino."
    },
    {
      "id": "besta_repetidora_guerra",
      "name": "Besta Repetidora de Guerra",
      "emoji": "🏹",
      "die": "1d8",
      "stat": "dex",
      "two_handed": true,
      "icon": "assets/itens/besta_repetidora_poderosa.png",
      "allowed_classes": [
        "warrior",
        "paladin",
        "bard",
        "rogue"
      ],
      "range": 8,
      "repeating_crossbow": true,
      "repeating_crossbow_cooldown": 10,
      "categoria": "perfurante",
      "descricao": "Besta Repetidora de Guerra mundana: causa 1d8 perfurante usando Destreza, tem alcance de 8 casas em linha reta ortogonal, exige duas mãos e aceita todos os tipos de virote. Uma vez a cada 10 rodadas, como ação principal, pode disparar dois virotes contra o mesmo alvo com ataques separados; requer dois virotes disponíveis. Uso de Guerreiro, Paladino, Bardo e Ladino."
    },
    {
      "id": "gancho_corrente",
      "name": "Gancho de Corrente",
      "emoji": "🪝",
      "die": "1d6",
      "stat": "dex",
      "icon": "assets/itens/get_over_here.png",
      "allowed_classes": [
        "bard",
        "rogue",
        "paladin",
        "warrior"
      ],
      "range": 3,
      "chain_hook_range": 3,
      "chain_pull_distance": 2,
      "chain_pull_cooldown": 10,
      "chain_pull_save_dc": 13,
      "categoria": "perfurante",
      "descricao": "Gancho de Corrente mundano: causa 1d6 perfurante usando Destreza, alcança 3 casas em linha reta e exige linha de visão. Uma vez a cada 10 rodadas, ao acertar, o alvo testa Fortitude CD 13; se falhar, é puxado até 2 casas em direção ao portador. Obstáculos e criaturas bloqueiam o deslocamento; um alvo puxado para um abismo sofre a queda normal. Usável por Bardo, Ladino, Paladino e Guerreiro."
    },
    {
      "id": "gancho_escorpiao_superior",
      "name": "Gancho do Escorpião Superior",
      "emoji": "🪝",
      "die": "1d6",
      "stat": "dex",
      "icon": "assets/itens/get_over_here.png",
      "allowed_classes": [
        "bard",
        "rogue",
        "paladin",
        "warrior"
      ],
      "range": 5,
      "chain_hook_range": 5,
      "chain_pull_distance": 3,
      "chain_pull_cooldown": 10,
      "chain_pull_save_dc": 13,
      "categoria": "perfurante",
      "descricao": "Gancho do Escorpião Superior mundano: causa 1d6 perfurante usando Destreza, alcança 5 casas em linha reta e exige linha de visão. Uma vez a cada 10 rodadas, ao acertar, o alvo testa Fortitude CD 13; se falhar, é puxado até 3 casas em direção ao portador. Obstáculos e criaturas bloqueiam o deslocamento; um alvo puxado para um abismo sofre a queda normal. Usável por Bardo, Ladino, Paladino e Guerreiro."
    },
    {
      "id": "mangual",
      "name": "Mangual",
      "emoji": "⚔️",
      "die": "1d8",
      "stat": "str_",
      "allowed_classes": [
        "cleric",
        "paladin",
        "warrior"
      ],
      "crit_nat20_multiplier": 2.5,
      "reach": "mangual",
      "categoria": "contundente",
      "descricao": "Mangual: 1d8 de dano contundente, usando Força. Alcance: qualquer uma das 8 casas adjacentes, incluindo diagonais. 20 natural: dano multiplicado por 2.5."
    },
    {
      "id": "machado_duplo",
      "name": "Machado Duplo",
      "emoji": "🪓",
      "die": "1d10",
      "stat": "str_",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "extra_attack_on_crit_min_nat": 19,
      "categoria": "cortante",
      "descricao": "Machado Duplo: 1d10 de dano cortante, usando Força. 19 natural: faz um ataque adicional."
    },
    {
      "id": "bastsword",
      "name": "Espada Bastarda",
      "emoji": "⚔️",
      "die": "1d10",
      "stat": "str_",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "crit_min_nat_roll": 19,
      "categoria": "cortante",
      "descricao": "Espada Bastarda: 1d10 de dano cortante, usando Força. Crítico natural com 19–20."
    },
    {
      "id": "machado_orc",
      "name": "Machado de Guerra Órquico",
      "emoji": "🪓",
      "die": "1d12",
      "stat": "str_",
      "two_handed": true,
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "crit_nat20_multiplier": 3,
      "categoria": "cortante",
      "descricao": "Machado de Guerra Órquico: 1d12 de dano cortante, usando Força. Requer as duas mãos. 20 natural: dano multiplicado por 3."
    },
    {
      "id": "alabarda",
      "name": "Alabarda",
      "emoji": "🪓",
      "die": "1d10",
      "stat": "str_",
      "two_handed": true,
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "range": 2,
      "categoria": "perfurante",
      "descricao": "Alabarda: 1d10 de dano perfurante, usando Força. Alcance: 2 casas em linha reta. Requer as duas mãos."
    },
    {
      "id": "espada2m",
      "name": "Espada de 2 Mãos",
      "emoji": "⚔️",
      "die": "2d6",
      "stat": "str_",
      "two_handed": true,
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "crit_min_nat_roll": 19,
      "categoria": "cortante",
      "descricao": "Espada de 2 Mãos: 2d6 de dano cortante, usando Força. Requer as duas mãos. Crítico natural com 19–20."
    },
    {
      "id": "marreta",
      "name": "Marreta",
      "emoji": "🔨",
      "die": "2d8",
      "stat": "str_",
      "two_handed": true,
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "categoria": "contundente",
      "ignora_reducao_dano": 1,
      "descricao": "Marreta: 2d8 de dano contundente, usando Força. Requer as duas mãos. Ignora 1 ponto total de redução de dano por golpe."
    },
    {
      "id": "dagger_prata",
      "name": "Adaga de Prata",
      "emoji": "🗡️",
      "die": "1d4",
      "stat": "str_",
      "finesse": true,
      "off_hand_weapon": true,
      "corrosion_max": 2,
      "throw_range": 3,
      "categoria": "perfurante",
      "corrosion_free_levels": 1,
      "silver": true,
      "descricao": "Adaga de Prata: 1d4 de dano perfurante, usando Força ou Destreza. Também pode ser arremessada até 3 casas. Pode ser usada na mão secundária para um ataque extra, substituindo o escudo. Prata: suporta 1 nível de corrosão sem penalidade e é destruída no segundo, podendo causar dano a inimigos resistentes a armas normais."
    },
    {
      "id": "chicote_prata",
      "name": "Chicote de Prata",
      "emoji": "🪢",
      "die": "1d4",
      "stat": "str_",
      "off_hand_weapon": true,
      "allowed_classes": [
        "bard",
        "rogue",
        "paladin",
        "warrior"
      ],
      "corrosion_max": 2,
      "range": 2,
      "categoria": "cortante",
      "corrosion_free_levels": 1,
      "silver": true,
      "descricao": "Chicote de Prata: 1d4 de dano cortante, usando Força. Alcance: 2 casas em linha reta. Pode ser usada na mão secundária para um ataque extra, substituindo o escudo. Prata: suporta 1 nível de corrosão sem penalidade e é destruída no segundo, podendo causar dano a inimigos resistentes a armas normais."
    },
    {
      "id": "lanca_curta_prata",
      "name": "Lança Curta de Prata",
      "emoji": "🔱",
      "die": "1d6",
      "stat": "str_",
      "allowed_classes": [
        "bard",
        "rogue",
        "paladin",
        "warrior"
      ],
      "corrosion_max": 2,
      "throw_range": 4,
      "categoria": "perfurante",
      "corrosion_free_levels": 1,
      "silver": true,
      "descricao": "Lança Curta de Prata: 1d6 de dano perfurante, usando Força. Também pode ser arremessada até 4 casas. Prata: suporta 1 nível de corrosão sem penalidade e é destruída no segundo, podendo causar dano a inimigos resistentes a armas normais."
    },
    {
      "id": "bordao_prata",
      "name": "Bordão de Prata",
      "emoji": "🪄",
      "die": "1d6",
      "stat": "str_",
      "finesse": true,
      "allowed_classes": [
        "cleric",
        "bard",
        "rogue",
        "paladin",
        "warrior"
      ],
      "corrosion_max": 2,
      "categoria": "contundente",
      "corrosion_free_levels": 1,
      "silver": true,
      "descricao": "Bordão de Prata: 1d6 de dano contundente, usando Força ou Destreza. No 20 natural, o alvo testa Fortitude ou fica tonto. Prata: suporta 1 nível de corrosão sem penalidade e é destruída no segundo, podendo causar dano a inimigos resistentes a armas normais."
    },
    {
      "id": "maca_prata",
      "name": "Maça de Prata",
      "emoji": "🔨",
      "die": "1d6",
      "stat": "str_",
      "allowed_classes": [
        "bard",
        "rogue",
        "paladin",
        "warrior"
      ],
      "corrosion_max": 2,
      "crit_nat20_multiplier": 3,
      "categoria": "contundente",
      "corrosion_free_levels": 1,
      "silver": true,
      "descricao": "Maça de Prata: 1d6 de dano contundente, usando Força. 20 natural: dano multiplicado por 3. Prata: suporta 1 nível de corrosão sem penalidade e é destruída no segundo, podendo causar dano a inimigos resistentes a armas normais."
    },
    {
      "id": "shortsword_prata",
      "name": "Espada Curta de Prata",
      "emoji": "⚔️",
      "die": "1d6",
      "stat": "str_",
      "allowed_classes": [
        "bard",
        "rogue",
        "paladin",
        "warrior"
      ],
      "corrosion_max": 2,
      "crit_min_nat_roll": 19,
      "categoria": "cortante",
      "corrosion_free_levels": 1,
      "silver": true,
      "descricao": "Espada Curta de Prata: 1d6 de dano cortante, usando Força. Crítico natural com 19–20. Prata: suporta 1 nível de corrosão sem penalidade e é destruída no segundo, podendo causar dano a inimigos resistentes a armas normais."
    },
    {
      "id": "sword_prata",
      "name": "Espada Curta Serrilhada de Prata",
      "emoji": "⚔️",
      "die": "1d6",
      "stat": "str_",
      "icon": "assets/itens/sword_prata.png",
      "corrosion_max": 2,
      "corrosao_resistente": 1,
      "corrosao_niveis_penalidade": 1,
      "categoria": "cortante",
      "corrosion_free_levels": 1,
      "silver": true,
      "descricao": "Espada Curta Serrilhada de Prata: 1d6 cortante usando Força, +2 de dano. Crítico apenas no 20 natural. Primeira corrosão sem penalidade; a segunda destrói a arma. Prata: fere criaturas resistentes a armas comuns."
    },
    {
      "id": "rapieira_do_dueto_prata",
      "name": "Rapieira do Dueto de Prata",
      "emoji": "🗡️",
      "die": "1d6",
      "stat": "str_",
      "icon": "assets/itens/rapieira_duelista_prata.png",
      "allowed_classes": [
        "bard"
      ],
      "corrosion_max": 2,
      "categoria": "perfurante",
      "bardo_lira_counter_d4": true,
      "corrosion_free_levels": 1,
      "silver": true,
      "descricao": "Rapieira do Dueto de Prata: arma mundana exclusiva do Bardo, 1d6 perfurante usando Destreza. Prata não mágica: fere criaturas resistentes a armas comuns e é destruída no segundo nível de corrosão. Enquanto a Lira estiver equipada na mão secundária e o Dueto Marcial estiver ativo, o primeiro contra-ataque gratuito do Bardo em cada rodada causa +1d4 de dano perfurante."
    },
    {
      "id": "machado_basico_prata",
      "name": "Machado de Prata",
      "emoji": "🪓",
      "die": "1d6",
      "stat": "str_",
      "allowed_classes": [
        "warrior",
        "rogue",
        "cleric",
        "ranger",
        "paladin"
      ],
      "corrosion_max": 2,
      "throw_range": 2,
      "categoria": "cortante",
      "granted_ability": "arremesso_bruto",
      "corrosion_free_levels": 1,
      "silver": true,
      "descricao": "Machado de Prata: 1d6 de dano cortante, usando Força. Também pode ser arremessada até 2 casas. Qualidade Arremesso Bruto: ao atacar à distância com esta arma arremessada, usa Força no acerto e no dano. Prata: suporta 1 nível de corrosão sem penalidade e é destruída no segundo, podendo causar dano a inimigos resistentes a armas normais."
    },
    {
      "id": "machadinha_ana_prata",
      "name": "Machadinha de Arremesso Anã de Prata",
      "emoji": "🪓",
      "die": "1d6",
      "stat": "str_",
      "off_hand_weapon": true,
      "icon": "assets/itens/machadinha_ana_prata.png",
      "allowed_classes": [
        "warrior"
      ],
      "off_hand_forca": true,
      "off_hand_stat": "str_",
      "throw_nat1_damage_levels": 2,
      "corrosion_max": 2,
      "throw_range": 3,
      "categoria": "cortante",
      "granted_ability": "arremesso_bruto",
      "corrosion_free_levels": 1,
      "silver": true,
      "descricao": "Machadinha de Arremesso Anã de Prata: 1d6 de dano cortante, usando Força. Também pode ser arremessada até 3 casas. Qualidade Arremesso Bruto: ao atacar à distância com esta arma arremessada, usa Força no acerto e no dano. Pode ser usada na mão secundária para um ataque extra, substituindo o escudo. O ataque usa Força. Prata: suporta 1 nível de corrosão sem penalidade e é destruída no segundo, podendo causar dano a inimigos resistentes a armas normais."
    },
    {
      "id": "lanca_prata",
      "name": "Lança de Prata",
      "emoji": "🔱",
      "die": "1d8",
      "stat": "str_",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "corrosion_max": 2,
      "reach": "lanca",
      "throw_range": 4,
      "categoria": "perfurante",
      "corrosion_free_levels": 1,
      "silver": true,
      "descricao": "Lança de Prata: 1d8 de dano perfurante, usando Força. Alcance: 2 casas ortogonais à frente ou 1 casa diagonal adjacente. Também pode ser arremessada até 4 casas. Prata: suporta 1 nível de corrosão sem penalidade e é destruída no segundo, podendo causar dano a inimigos resistentes a armas normais."
    },
    {
      "id": "lanca_enorme_prata",
      "name": "Lança Enorme de Prata",
      "emoji": "🔱",
      "die": "1d10",
      "stat": "str_",
      "two_handed": true,
      "icon": "assets/itens/lanca_enorme_prata.png",
      "corrosion_max": 2,
      "material": "metal",
      "reach": "lanca",
      "throw_range": 3,
      "categoria": "perfurante",
      "corrosion_free_levels": 1,
      "silver": true,
      "descricao": "Lança Enorme de Prata: causa 1d10 perfurante + Força, alcança 2 casas em linha ortogonal ou 1 na diagonal e exige duas mãos de heróis. A prata fere criaturas resistentes a armas comuns, não penaliza no primeiro nível de corrosão e é destruída no segundo. Ogros conseguem empunhá-la com uma mão."
    },
    {
      "id": "longsword_prata",
      "name": "Espada Longa de Prata",
      "emoji": "⚔️",
      "die": "1d8",
      "stat": "str_",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "corrosion_max": 2,
      "crit_min_nat_roll": 19,
      "categoria": "cortante",
      "corrosion_free_levels": 1,
      "silver": true,
      "descricao": "Espada Longa de Prata: 1d8 de dano cortante, usando Força. Crítico natural com 19–20. Prata: suporta 1 nível de corrosão sem penalidade e é destruída no segundo, podendo causar dano a inimigos resistentes a armas normais."
    },
    {
      "id": "warhammer_prata",
      "name": "Martelo de Guerra de Prata",
      "emoji": "🔨",
      "die": "1d8",
      "stat": "str_",
      "allowed_classes": [
        "cleric",
        "paladin",
        "warrior"
      ],
      "corrosion_max": 2,
      "crit_nat20_multiplier": 3,
      "categoria": "contundente",
      "corrosion_free_levels": 1,
      "silver": true,
      "descricao": "Martelo de Guerra de Prata: 1d8 de dano contundente, usando Força. 20 natural: dano multiplicado por 3. Prata: suporta 1 nível de corrosão sem penalidade e é destruída no segundo, podendo causar dano a inimigos resistentes a armas normais."
    },
    {
      "id": "gancho_corrente_prata",
      "name": "Gancho de Corrente de Prata",
      "emoji": "🪝",
      "die": "1d6",
      "stat": "dex",
      "icon": "assets/itens/gancho_corrente_prata.png",
      "allowed_classes": [
        "bard",
        "rogue",
        "paladin",
        "warrior"
      ],
      "corrosion_max": 2,
      "range": 3,
      "chain_hook_range": 3,
      "chain_pull_distance": 2,
      "chain_pull_cooldown": 10,
      "chain_pull_save_dc": 13,
      "categoria": "perfurante",
      "corrosion_free_levels": 1,
      "silver": true,
      "descricao": "Gancho de Corrente de Prata: 1d6 de dano perfurante, usando Destreza. Alcance: 3 casas em linha reta. Prata: suporta 1 nível de corrosão sem penalidade e é destruída no segundo, podendo causar dano a inimigos resistentes a armas normais."
    },
    {
      "id": "gancho_escorpiao_superior_prata",
      "name": "Gancho do Escorpião Superior de Prata",
      "emoji": "🪝",
      "die": "1d6",
      "stat": "dex",
      "icon": "assets/itens/gancho_escorpiao_superior_prata.png",
      "allowed_classes": [
        "bard",
        "rogue",
        "paladin",
        "warrior"
      ],
      "corrosion_max": 2,
      "range": 5,
      "chain_hook_range": 5,
      "chain_pull_distance": 3,
      "chain_pull_cooldown": 10,
      "chain_pull_save_dc": 13,
      "categoria": "perfurante",
      "corrosion_free_levels": 1,
      "silver": true,
      "descricao": "Gancho do Escorpião Superior de Prata: 1d6 de dano perfurante, usando Destreza. Alcance: 5 casas em linha reta. Prata: suporta 1 nível de corrosão sem penalidade e é destruída no segundo, podendo causar dano a inimigos resistentes a armas normais."
    },
    {
      "id": "mangual_prata",
      "name": "Mangual de Prata",
      "emoji": "⚔️",
      "die": "1d8",
      "stat": "str_",
      "allowed_classes": [
        "cleric",
        "paladin",
        "warrior"
      ],
      "corrosion_max": 2,
      "crit_nat20_multiplier": 2.5,
      "reach": "mangual",
      "categoria": "contundente",
      "corrosion_free_levels": 1,
      "silver": true,
      "descricao": "Mangual de Prata: 1d8 de dano contundente, usando Força. Alcance: qualquer uma das 8 casas adjacentes, incluindo diagonais. 20 natural: dano multiplicado por 2.5. Prata: suporta 1 nível de corrosão sem penalidade e é destruída no segundo, podendo causar dano a inimigos resistentes a armas normais."
    },
    {
      "id": "machado_duplo_prata",
      "name": "Machado Duplo de Prata",
      "emoji": "🪓",
      "die": "1d10",
      "stat": "str_",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "corrosion_max": 2,
      "extra_attack_on_crit_min_nat": 19,
      "categoria": "cortante",
      "corrosion_free_levels": 1,
      "silver": true,
      "descricao": "Machado Duplo de Prata: 1d10 de dano cortante, usando Força. 19 natural: faz um ataque adicional. Prata: suporta 1 nível de corrosão sem penalidade e é destruída no segundo, podendo causar dano a inimigos resistentes a armas normais."
    },
    {
      "id": "bastsword_prata",
      "name": "Espada Bastarda de Prata",
      "emoji": "⚔️",
      "die": "1d10",
      "stat": "str_",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "corrosion_max": 2,
      "crit_min_nat_roll": 19,
      "categoria": "cortante",
      "corrosion_free_levels": 1,
      "silver": true,
      "descricao": "Espada Bastarda de Prata: 1d10 de dano cortante, usando Força. Crítico natural com 19–20. Prata: suporta 1 nível de corrosão sem penalidade e é destruída no segundo, podendo causar dano a inimigos resistentes a armas normais."
    },
    {
      "id": "machado_orc_prata",
      "name": "Machado de Guerra Órquico de Prata",
      "emoji": "🪓",
      "die": "1d12",
      "stat": "str_",
      "two_handed": true,
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "corrosion_max": 2,
      "crit_nat20_multiplier": 3,
      "categoria": "cortante",
      "corrosion_free_levels": 1,
      "silver": true,
      "descricao": "Machado de Guerra Órquico de Prata: 1d12 de dano cortante, usando Força. Requer as duas mãos. 20 natural: dano multiplicado por 3. Prata: suporta 1 nível de corrosão sem penalidade e é destruída no segundo, podendo causar dano a inimigos resistentes a armas normais."
    },
    {
      "id": "alabarda_prata",
      "name": "Alabarda de Prata",
      "emoji": "🪓",
      "die": "1d10",
      "stat": "str_",
      "two_handed": true,
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "corrosion_max": 2,
      "range": 2,
      "categoria": "perfurante",
      "corrosion_free_levels": 1,
      "silver": true,
      "descricao": "Alabarda de Prata: 1d10 de dano perfurante, usando Força. Alcance: 2 casas em linha reta. Requer as duas mãos. Prata: suporta 1 nível de corrosão sem penalidade e é destruída no segundo, podendo causar dano a inimigos resistentes a armas normais."
    },
    {
      "id": "espada2m_prata",
      "name": "Espada de 2 Mãos de Prata",
      "emoji": "⚔️",
      "die": "2d6",
      "stat": "str_",
      "two_handed": true,
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "corrosion_max": 2,
      "crit_min_nat_roll": 19,
      "categoria": "cortante",
      "corrosion_free_levels": 1,
      "silver": true,
      "descricao": "Espada de 2 Mãos de Prata: 2d6 de dano cortante, usando Força. Requer as duas mãos. Crítico natural com 19–20. Prata: suporta 1 nível de corrosão sem penalidade e é destruída no segundo, podendo causar dano a inimigos resistentes a armas normais."
    },
    {
      "id": "marreta_prata",
      "name": "Marreta de Prata",
      "emoji": "🔨",
      "die": "2d8",
      "stat": "str_",
      "two_handed": true,
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "corrosion_max": 2,
      "categoria": "contundente",
      "ignora_reducao_dano": 1,
      "corrosion_free_levels": 1,
      "silver": true,
      "descricao": "Marreta de Prata: 2d8 de dano contundente, usando Força. Requer as duas mãos. Ignora 1 ponto total de redução de dano por golpe. Prata: suporta 1 nível de corrosão sem penalidade e é destruída no segundo, podendo causar dano a inimigos resistentes a armas normais."
    },
    {
      "id": "machadinha_runica_vai_e_volta",
      "name": "Machadinha Rúnica Vai-e-Volta",
      "emoji": "🪓",
      "die": "1d6",
      "stat": "str_",
      "off_hand_weapon": true,
      "icon": "assets/itens magicos/vai_e_volta.png",
      "allowed_classes": [
        "warrior"
      ],
      "off_hand_forca": true,
      "off_hand_stat": "str_",
      "throw_nat1_damage_levels": 2,
      "corrosion_max": 3,
      "throw_range": 5,
      "return_on_throw": true,
      "categoria": "cortante",
      "granted_ability": "arremesso_bruto",
      "atk_bonus": 1,
      "damage_bonus": 1,
      "magical": true,
      "descricao": "Raridade: Rara. Machadinha mágica de 1d6 cortante + Força, +1 no acerto e no dano. Mantém o ataque extra da mão secundária usando Força. Arremesso Bruto usa Força no acerto e no dano ao arremessar até 5 casas; retorna automaticamente à mão de quem a arremessou, mesmo se errar. Uso exclusivo de Guerreiro."
    },
    {
      "id": "machadinha_runica_vai_e_volta_maior",
      "name": "Machadinha Rúnica Vai-e-Volta Maior",
      "emoji": "🪓",
      "die": "1d6",
      "stat": "str_",
      "off_hand_weapon": true,
      "icon": "assets/itens magicos/vai_e_volta.png",
      "allowed_classes": [
        "warrior"
      ],
      "off_hand_forca": true,
      "off_hand_stat": "str_",
      "throw_nat1_damage_levels": 2,
      "corrosion_max": 3,
      "throw_range": 5,
      "return_on_throw": true,
      "categoria": "cortante",
      "granted_ability": "arremesso_bruto",
      "atk_bonus": 2,
      "damage_bonus": 2,
      "magical": true,
      "descricao": "Raridade: Muito rara. Machadinha mágica de 1d6 cortante + Força, +2 no acerto e no dano. Mantém o ataque extra da mão secundária usando Força. Arremesso Bruto usa Força no acerto e no dano ao arremessar até 5 casas; retorna automaticamente à mão de quem a arremessou, mesmo se errar. Uso exclusivo de Guerreiro."
    },
    {
      "id": "lamina_de_kriswoo",
      "name": "Lâmina de Kriswoo",
      "emoji": "🪓",
      "die": "1d12",
      "stat": "str_",
      "two_handed": true,
      "icon": "assets/itens magicos/lamina_de_kriswoo.png",
      "allowed_classes": [
        "warrior"
      ],
      "crit_nat20_multiplier": 3,
      "crit_min_nat_roll": 19,
      "categoria": "cortante",
      "granted_ability": "guild_tecnica_ataque_giratorio",
      "atk_bonus": 2,
      "damage_bonus": 2,
      "magical": true,
      "descricao": "Raridade: Lendária. Machado de guerra mágico de duas mãos: 1d12 cortante + Força, +2 no acerto e no dano. Crítico natural com 19–20, multiplicador ×3. Concede Ataque Giratório: ação principal, custo de 4 de fome e 4 de sede, uma varredura contra inimigos nos quatro quadrados ortogonais adjacentes; recarga de 10 rodadas. Uso exclusivo de Guerreiro."
    },
    {
      "id": "punhal_assassino",
      "name": "Punhal do Assassino",
      "emoji": "🗡️",
      "die": "1d4",
      "stat": "str_",
      "finesse": true,
      "off_hand_weapon": true,
      "icon": "assets/itens magicos/punhal_do_assassino.png",
      "throw_range": 3,
      "categoria": "perfurante",
      "atk_bonus": 1,
      "damage_bonus": 1,
      "magical": true,
      "sneak_attack_extra_d4": 1,
      "descricao": "Raridade: Rara. Adaga mágica +1 no acerto e no dano; causa 1d4 perfurante usando Força ou Destreza, pode ser usada na mão secundária e arremessada a até 3 casas. Quando um Ladino acerta um Ataque Furtivo com ela, acrescenta +1d4 ao dano furtivo."
    },
    {
      "id": "punhal_assassino_maior",
      "name": "Punhal do Assassino Maior",
      "emoji": "🗡️",
      "die": "1d4",
      "stat": "str_",
      "finesse": true,
      "off_hand_weapon": true,
      "icon": "assets/itens magicos/punhal_do_assassino.png",
      "throw_range": 3,
      "categoria": "perfurante",
      "atk_bonus": 2,
      "damage_bonus": 2,
      "magical": true,
      "sneak_attack_extra_d4": 2,
      "descricao": "Raridade: Muito rara. Adaga mágica +2 no acerto e no dano; causa 1d4 perfurante usando Força ou Destreza, pode ser usada na mão secundária e arremessada a até 3 casas. Quando um Ladino acerta um Ataque Furtivo com ela, acrescenta +2d4 ao dano furtivo."
    },
    {
      "id": "espada_sangramento_longa",
      "name": "Espada Longa do Sangramento",
      "emoji": "⚔️",
      "die": "1d8",
      "stat": "str_",
      "icon": "assets/itens magicos/espada_vorpal.png",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "crit_min_nat_roll": 19,
      "categoria": "cortante",
      "atk_bonus": 1,
      "damage_bonus": 1,
      "magical": true,
      "descricao": "Raridade: Rara. Arma mágica +1 no acerto e no dano. Cada acerto bem-sucedido aplica Sangramento, seguindo a progressão normal do jogo; um acerto crítico também aplica Hemorragia. Uso exclusivo de Guerreiro e Paladino."
    },
    {
      "id": "espada_sangramento_bastarda",
      "name": "Espada Bastarda do Sangramento",
      "emoji": "⚔️",
      "die": "1d10",
      "stat": "str_",
      "icon": "assets/itens magicos/espada_vorpal.png",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "crit_min_nat_roll": 19,
      "categoria": "cortante",
      "atk_bonus": 1,
      "damage_bonus": 1,
      "magical": true,
      "descricao": "Raridade: Muito rara. Arma mágica +1 no acerto e no dano. Cada acerto bem-sucedido aplica Sangramento, seguindo a progressão normal do jogo; um acerto crítico também aplica Hemorragia. Uso exclusivo de Guerreiro e Paladino."
    },
    {
      "id": "chicote_fogo",
      "name": "Chicote de Fogo",
      "emoji": "🔥",
      "die": "1d4",
      "stat": "dex",
      "off_hand_weapon": true,
      "icon": "assets/itens magicos/chicote_flamejante.png",
      "allowed_classes": [
        "bard",
        "rogue",
        "paladin",
        "warrior"
      ],
      "range": 2,
      "categoria": "cortante",
      "atk_bonus": 1,
      "damage_bonus": 1,
      "magical": true,
      "fire_on_hit": true,
      "fire_crit_damage": "1d6",
      "descricao": "Raridade: Rara. Chicote mágico +1 no acerto e no dano. Em um crítico, causa +1d6 de dano de fogo. Cada acerto bem-sucedido deixa o alvo em chamas por 1d4 rodadas; ele sofre 1 ponto de dano de fogo por rodada. A duração não se soma: novos acertos mantêm o maior valor. Água ou uma ação apagam as chamas. Uso de Bardo, Ladino, Paladino e Guerreiro."
    },
    {
      "id": "chicote_encore",
      "name": "Chicote do Encore",
      "emoji": "🎭",
      "die": "1d4",
      "stat": "dex",
      "off_hand_weapon": true,
      "icon": "assets/itens/chicote_do_encore.png",
      "allowed_classes": [
        "bard"
      ],
      "range": 2,
      "categoria": "cortante",
      "magical": true,
      "chicote_encore": true,
      "chicote_encore_cooldown": 10,
      "descricao": "Raridade: Muito rara. Chicote mágico exclusivo do Bardo; causa 1d4 cortante usando Destreza, tem alcance 2 e pode ser usado na mão secundária. Enquanto estiver equipado junto com uma Gaita, uma vez a cada 10 rodadas após a rolagem inicial de Improviso, o Bardo pode substituir qualquer resultado por um Encore (rola os dois resultados extras normalmente) ou, se obtiver um 12 natural, transformá-lo em Grande Encore. A escolha gasta a mesma recarga de 10 rodadas. Não concede bônus numérico no acerto ou dano."
    },
    {
      "id": "ferroada",
      "name": "Ferroada",
      "emoji": "🪢",
      "die": "1d4",
      "stat": "dex",
      "off_hand_weapon": true,
      "icon": "assets/itens magicos/ferroada.png",
      "allowed_classes": [
        "bard",
        "rogue",
        "paladin",
        "warrior"
      ],
      "range": 2,
      "categoria": "cortante",
      "atk_bonus": 1,
      "damage_bonus": 1,
      "magical": true,
      "descricao": "Raridade: Rara. Chicote mágico farpado +1 no acerto e no dano; causa 1d4 de dano cortante usando Destreza, tem alcance 2 e pode ser usado na mão secundária. Cada acerto bem-sucedido aplica Sangramento, sem limite por rodada, seguindo a progressão normal do jogo. Um crítico natural 20 que aplique Sangramento também causa Hemorragia. Uso de Bardo, Ladino, Paladino e Guerreiro."
    },
    {
      "id": "maca_zero_absoluto",
      "name": "Maça do Zero Absoluto",
      "emoji": "🔨",
      "die": "1d6",
      "stat": "str_",
      "icon": "assets/itens magicos/maca_do_zero_absoluto.png",
      "allowed_classes": [
        "bard",
        "rogue",
        "paladin",
        "warrior"
      ],
      "crit_nat20_multiplier": 3,
      "categoria": "contundente",
      "atk_bonus": 1,
      "damage_bonus": 1,
      "magical": true,
      "extra_damages": [
        {
          "die": "1d4",
          "type": "cold"
        }
      ],
      "descricao": "Raridade: Muito rara. Maça mágica +1 no acerto e no dano; causa 1d6 contundente + Força e +1d4 de frio por acerto. Em um acerto crítico, uma vez por alvo por rodada, prende o alvo em gelo: no início de cada turno, ele faz um teste livre de Força CD 16 para escapar. Se falhar, permanece preso; o efeito termina após no máximo 2 rodadas. Uso de Bardo, Ladino, Paladino e Guerreiro."
    },
    {
      "id": "relampago_de_mao",
      "name": "Relâmpago de Mão",
      "emoji": "⚡",
      "die": "1d6",
      "stat": "str_",
      "icon": "assets/itens magicos/relampago_de_mao.png",
      "allowed_classes": [
        "bard",
        "rogue",
        "paladin",
        "warrior"
      ],
      "throw_range": 4,
      "return_on_throw": true,
      "categoria": "perfurante",
      "atk_bonus": 1,
      "damage_bonus": 1,
      "magical": true,
      "descricao": "Raridade: Muito rara. Lança curta mágica +1 no acerto e no dano; causa 1d6 perfurante + Força e pode ser arremessada até 4 casas, retornando à mão. Como ação principal, arremesse-a em linha reta até 4 casas: todas as criaturas no caminho, inclusive aliados, sofrem 3d6 de eletricidade (Reflexos CD 13 reduz à metade). O alvo final também sofre o dano normal da lança se o ataque acertar. Recarga de 10 rodadas."
    },
    {
      "id": "espada_magica",
      "name": "Espada Mágica",
      "emoji": "⚔️",
      "die": "1d6",
      "stat": "str_",
      "icon": "assets/itens magicos/espada_magica.png",
      "allowed_classes": [
        "bard",
        "rogue",
        "paladin",
        "warrior"
      ],
      "crit_min_nat_roll": 19,
      "categoria": "cortante",
      "atk_bonus": 1,
      "damage_bonus": 1,
      "magical": true,
      "descricao": "Raridade: Incomum. Espada curta mágica +1 no acerto e no dano. Causa 1d6 de dano cortante usando Força e mantém crítico natural com 19–20. Uso de Bardo, Ladino, Paladino e Guerreiro."
    },
    {
      "id": "espada_magica_mais_2",
      "name": "Espada Mágica +2",
      "emoji": "⚔️",
      "die": "1d6",
      "stat": "str_",
      "icon": "assets/itens magicos/espada_magica.png",
      "allowed_classes": [
        "bard",
        "rogue",
        "paladin",
        "warrior"
      ],
      "crit_min_nat_roll": 19,
      "categoria": "cortante",
      "atk_bonus": 2,
      "damage_bonus": 2,
      "magical": true,
      "descricao": "Raridade: Rara. Espada curta mágica +2 no acerto e no dano. Causa 1d6 de dano cortante usando Força e mantém crítico natural com 19–20. Uso de Bardo, Ladino, Paladino e Guerreiro."
    },
    {
      "id": "espada_magica_mais_3",
      "name": "Espada Mágica +3",
      "emoji": "⚔️",
      "die": "1d6",
      "stat": "str_",
      "icon": "assets/itens magicos/espada_magica.png",
      "allowed_classes": [
        "bard",
        "rogue",
        "paladin",
        "warrior"
      ],
      "crit_min_nat_roll": 19,
      "categoria": "cortante",
      "atk_bonus": 3,
      "damage_bonus": 3,
      "magical": true,
      "descricao": "Raridade: Muito rara. Espada curta mágica +3 no acerto e no dano. Causa 1d6 de dano cortante usando Força e mantém crítico natural com 19–20. Uso de Bardo, Ladino, Paladino e Guerreiro."
    },
    {
      "id": "lamina_trovejante",
      "name": "Lâmina Trovejante",
      "emoji": "⚡",
      "die": "1d8",
      "stat": "str_",
      "icon": "assets/itens magicos/lamina_trovejante.png",
      "allowed_classes": [
        "bard",
        "rogue",
        "paladin",
        "warrior"
      ],
      "crit_min_nat_roll": 19,
      "categoria": "cortante",
      "atk_bonus": 1,
      "damage_bonus": 1,
      "magical": true,
      "extra_damages": [
        {
          "die": "1d4",
          "type": "lightning"
        }
      ],
      "extra_damage_once_per_turn": true,
      "descricao": "Raridade: Rara. Espada longa mágica +1 no acerto e no dano; causa 1d8 cortante + Força e acrescenta 1d4 elétrico ao primeiro acerto com ela a cada turno. Mantém crítico natural com 19–20. Uso de Bardo, Ladino, Paladino e Guerreiro."
    },
    {
      "id": "cinzas_ardentes",
      "name": "Cinzas Ardentes",
      "emoji": "🔥",
      "die": "1d8",
      "stat": "str_",
      "icon": "assets/itens magicos/espada_maligna_das_chamas.png",
      "allowed_classes": [
        "bard",
        "rogue",
        "paladin",
        "warrior"
      ],
      "crit_min_nat_roll": 19,
      "categoria": "cortante",
      "atk_bonus": 1,
      "damage_bonus": 1,
      "magical": true,
      "extra_damages": [
        {
          "die": "1d4",
          "type": "fire"
        }
      ],
      "fire_on_hit": true,
      "fire_crit_damage": "1d6",
      "descricao": "Raridade: Muito rara. Espada longa mágica +1 no acerto e no dano; cada acerto causa +1d4 de fogo e deixa o alvo queimando por 1d4 rodadas, sofrendo 1 de fogo por rodada. A duração não se soma: novos acertos mantêm o maior valor. Em crítico, causa mais 1d6 de fogo. Mantém crítico natural com 19–20. Uso de Bardo, Ladino, Paladino e Guerreiro."
    },
    {
      "id": "cinzas_ardentes_mais_3",
      "name": "Cinzas Ardentes +3",
      "emoji": "🔥",
      "die": "1d8",
      "stat": "str_",
      "icon": "assets/itens magicos/espada_maligna_das_chamas.png",
      "allowed_classes": [
        "bard",
        "rogue",
        "paladin",
        "warrior"
      ],
      "crit_min_nat_roll": 19,
      "categoria": "cortante",
      "atk_bonus": 3,
      "damage_bonus": 3,
      "magical": true,
      "extra_damages": [
        {
          "die": "1d4",
          "type": "fire"
        }
      ],
      "fire_on_hit": true,
      "fire_crit_damage": "2d6",
      "descricao": "Raridade: Lendária. Espada longa mágica +3 no acerto e no dano; cada acerto causa +1d4 de fogo e deixa o alvo queimando por 1d4 rodadas, sofrendo 1 de fogo por rodada. A duração não se soma: novos acertos mantêm o maior valor. Em crítico, causa mais 2d6 de fogo. Mantém crítico natural com 19–20. Uso de Bardo, Ladino, Paladino e Guerreiro."
    },
    {
      "id": "choque_do_trovao",
      "name": "Choque do Trovão",
      "emoji": "⚡",
      "die": "1d8",
      "stat": "str_",
      "icon": "assets/itens magicos/choque_do_trovao.png",
      "allowed_classes": [
        "cleric",
        "paladin",
        "warrior"
      ],
      "crit_nat20_multiplier": 3,
      "categoria": "contundente",
      "atk_bonus": 1,
      "damage_bonus": 1,
      "magical": true,
      "extra_damages": [
        {
          "die": "1d4",
          "type": "lightning"
        }
      ],
      "thunder_push_on_crit": true,
      "thunder_pulse": true,
      "thunder_pulse_cooldown": 10,
      "descricao": "Raridade: Muito rara. Martelo de guerra mágico +1 no acerto e no dano; causa 1d8 contundente + Força e +1d4 elétrico por acerto. No crítico, se sobreviver, o alvo testa Força CD 13; falha é empurrada 1 casa. Como ação principal, o portador libera um pulso nas oito casas adjacentes: todas as criaturas, inclusive aliados, exceto o portador, sofrem 2d6 elétrico (Reflexos CD 13 reduz à metade). Recarga: 10 rodadas. Clérigo, Paladino e Guerreiro."
    },
    {
      "id": "mangual_sol_cativo",
      "name": "Mangual do Sol Cativo",
      "emoji": "☀️",
      "die": "1d8",
      "stat": "str_",
      "icon": "assets/itens magicos/mangual_sol_cativo.png",
      "allowed_classes": [
        "cleric",
        "paladin",
        "warrior"
      ],
      "crit_nat20_multiplier": 2.5,
      "reach": "mangual",
      "categoria": "contundente",
      "atk_bonus": 1,
      "damage_bonus": 1,
      "magical": true,
      "extra_damages": [
        {
          "die": "1d4",
          "type": "holy"
        }
      ],
      "solar_flare": true,
      "solar_flare_cooldown": 10,
      "descricao": "Raridade: Muito rara. Mangual mágico +1 no acerto e no dano; causa 1d8 contundente + Força, tem alcance 2 e crítico natural ×2,5. Cada acerto acrescenta 1d4 de dano sagrado. Como ação principal, uma vez a cada 10 rodadas, libera o Clarão Solar: criaturas nas oito casas adjacentes, inclusive aliados mas exceto o portador, sofrem 2d6 sagrado (Reflexos CD 13 reduz à metade). Uso de Clérigo, Paladino e Guerreiro."
    },
    {
      "id": "mangual_elo_astral",
      "name": "Mangual do Elo Astral",
      "emoji": "🌌",
      "die": "1d8",
      "stat": "str_",
      "icon": "assets/itens magicos/mangual_elo_astral.png",
      "allowed_classes": [
        "cleric",
        "paladin",
        "warrior"
      ],
      "crit_nat20_multiplier": 2.5,
      "reach": "mangual",
      "astral_chain_reach": 4,
      "categoria": "contundente",
      "atk_bonus": 2,
      "damage_bonus": 2,
      "magical": true,
      "descricao": "Raridade: Muito rara. Mangual mágico +2 no acerto e no dano; causa 1d8 contundente + Força e tem crítico natural ×2,5. Como poder passivo, a corrente astral alcança até 4 casas em linha reta ortogonal ou diagonal, desde que haja linha de visão; o ataque atinge apenas o alvo escolhido e a corrente retorna imediatamente. Sem recarga. Uso de Clérigo, Paladino e Guerreiro."
    },
    {
      "id": "marreta_quebra_couracas",
      "name": "Marreta Quebra-Couraças",
      "emoji": "🔨",
      "die": "2d8",
      "stat": "str_",
      "two_handed": true,
      "icon": "assets/itens magicos/marreta_quebra_couracas.png",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "categoria": "contundente",
      "atk_bonus": 1,
      "damage_bonus": 1,
      "magical": true,
      "ignora_reducao_dano": 2,
      "descricao": "Raridade: Rara. Marreta mágica de duas mãos que causa 2d8 de dano contundente usando Força, concede +1 no acerto e no dano e ignora 2 pontos de redução de dano físico por golpe. Uso de Paladino e Guerreiro."
    },
    {
      "id": "espada_bastarda_ruptura",
      "name": "Espada Bastarda da Ruptura",
      "emoji": "⚔️",
      "die": "1d10",
      "stat": "str_",
      "icon": "assets/itens magicos/espada_ruptura.png",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "crit_min_nat_roll": 19,
      "categoria": "cortante",
      "atk_bonus": 4,
      "damage_bonus": 4,
      "magical": true,
      "ignora_reducao_dano": 2,
      "descricao": "Raridade: Lendária. Espada bastarda mágica +4 no acerto e no dano; causa 1d10 cortante + Força, mantém crítico natural com 19–20 e ignora 2 pontos de redução de dano físico por golpe. Uso de Paladino e Guerreiro."
    },
    {
      "id": "bordao_serpente_bronze",
      "name": "Bordão da Serpente de Bronze",
      "emoji": "🐍",
      "die": "1d6",
      "stat": "str_",
      "finesse": true,
      "icon": "assets/itens magicos/bordao_serpente_bronze.png",
      "allowed_classes": [
        "cleric",
        "bard",
        "rogue",
        "paladin",
        "warrior"
      ],
      "categoria": "contundente",
      "atk_bonus": 1,
      "damage_bonus": 1,
      "magical": true,
      "bronze_serpent_bind": true,
      "bronze_serpent_cooldown": 10,
      "descricao": "Raridade: Muito rara. Bordão mágico +1 no acerto e no dano; causa 1d6 contundente usando Força ou Destreza e mantém o atordoamento em 20 natural. Uma vez a cada 10 rodadas, ao acertar, a cabeça de serpente de bronze se enrola no alvo: Fortitude CD 13 ou ele perde o próximo turno, ficando imobilizado até o fim dele. Uso de Clérigo, Bardo, Ladino, Paladino e Guerreiro."
    },
    {
      "id": "espada_bastarda_veredito_radiante_mais_1",
      "name": "Espada Bastarda do Veredito Radiante +1",
      "emoji": "⚔️",
      "die": "1d10",
      "stat": "str_",
      "icon": "assets/itens/espada_bastarda_veredito_radiante_mais_1.png",
      "allowed_classes": [
        "paladin"
      ],
      "crit_nat20_multiplier": 2,
      "crit_min_nat_roll": 19,
      "categoria": "cortante",
      "atk_bonus": 1,
      "damage_bonus": 1,
      "magical": true,
      "veredito_radiante": true,
      "veredito_radiante_dano": "2d8",
      "veredito_radiante_cooldown": 10,
      "descricao": "Raridade: Muito rara. Espada bastarda mágica exclusiva do Paladino: 1d10 cortante + Força, crítico natural 19–20 ×2, +1 no acerto e dano. Veredito Radiante: ao acertar, o Paladino pode escolher causar +2d8 de dano sagrado; recarga de 10 rodadas, iniciada apenas quando escolhe usar o poder."
    },
    {
      "id": "espada_bastarda_veredito_radiante_mais_3",
      "name": "Espada Bastarda do Veredito Radiante +3",
      "emoji": "⚔️",
      "die": "1d10",
      "stat": "str_",
      "icon": "assets/itens/espada_bastarda_veredito_radiante_mais_3.png",
      "allowed_classes": [
        "paladin"
      ],
      "crit_nat20_multiplier": 2,
      "crit_min_nat_roll": 19,
      "categoria": "cortante",
      "atk_bonus": 3,
      "damage_bonus": 3,
      "magical": true,
      "veredito_radiante": true,
      "veredito_radiante_dano": "2d8",
      "veredito_radiante_cooldown": 10,
      "veredito_radiante_critico": true,
      "descricao": "Raridade: Lendária. Espada bastarda mágica exclusiva do Paladino: 1d10 cortante + Força, crítico natural 19–20 ×2, +3 no acerto e dano. Veredito Radiante: ao acertar, o Paladino pode escolher causar +2d8 de dano sagrado uma vez a cada 10 rodadas. Além disso, todo crítico natural causa +2d8 sagrado automaticamente; esse dano não é multiplicado pelo crítico nem acumulado com a escolha manual no mesmo golpe."
    },
    {
      "id": "bordao_punho_sismico",
      "name": "Bordão do Punho Sísmico",
      "emoji": "✊",
      "die": "1d6",
      "stat": "str_",
      "finesse": true,
      "icon": "assets/itens magicos/bordao_punho_sismico.png",
      "allowed_classes": [
        "cleric",
        "bard",
        "rogue",
        "paladin",
        "warrior"
      ],
      "crit_min_nat_roll": 19,
      "categoria": "contundente",
      "atk_bonus": 1,
      "damage_bonus": 1,
      "magical": true,
      "stun_crit_min_nat": 19,
      "stun_fort_dc": 13,
      "descricao": "Raridade: Muito rara. Bordão mágico +1 no acerto e no dano; causa 1d6 contundente usando Força ou Destreza e tem crítico natural com 19–20. Em um desses críticos, o punho sísmico exige Fortitude CD 13; falha deixa o alvo atordoado e sem agir no próximo turno. Uso de Clérigo, Bardo, Ladino, Paladino e Guerreiro."
    },
    {
      "id": "bordao_punho_ferro",
      "name": "Bordão do Punho de Ferro",
      "emoji": "✊",
      "die": "1d6",
      "stat": "str_",
      "finesse": true,
      "icon": "assets/itens magicos/bordao_punho_ferro.png",
      "allowed_classes": [
        "cleric",
        "bard",
        "rogue",
        "paladin",
        "warrior"
      ],
      "categoria": "contundente",
      "atk_bonus": 1,
      "damage_bonus": 1,
      "magical": true,
      "stun_crit_min_nat": 20,
      "stun_fort_dc": 15,
      "descricao": "Raridade: Muito rara. Bordão mágico +1 no acerto e no dano; causa 1d6 contundente usando Força ou Destreza. Em um crítico natural 20, o punho de ferro exige Fortitude CD 15; falha deixa o alvo atordoado e sem agir no próximo turno. Uso de Clérigo, Bardo, Ladino, Paladino e Guerreiro."
    },
    {
      "id": "alabarda_vendaval",
      "name": "Alabarda do Vendaval",
      "emoji": "🪓",
      "die": "1d10",
      "stat": "str_",
      "two_handed": true,
      "icon": "assets/itens magicos/alabarda_do_vendaval.png",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "range": 2,
      "categoria": "perfurante",
      "atk_bonus": 1,
      "damage_bonus": 1,
      "magical": true,
      "wind_line": true,
      "wind_line_cooldown": 10,
      "descricao": "Raridade: Muito rara. Alabarda mágica de duas mãos +1 no acerto e no dano; causa 1d10 perfurante + Força e tem alcance 2. Como ação principal, libera uma rajada em linha reta de até 4 casas: criaturas no caminho sofrem 2d6 de dano mágico (Reflexos CD 13 reduz à metade). Se o alvo escolhido falhar, é empurrado 1 casa para trás. Recarga: 10 rodadas. Uso de Paladino e Guerreiro."
    },
    {
      "id": "alabarda_do_eclipse",
      "name": "Alabarda do Eclipse",
      "emoji": "🪓",
      "die": "1d10",
      "stat": "str_",
      "two_handed": true,
      "icon": "assets/itens magicos/alabarda_do_eclipse.png",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "crit_min_nat_roll": 19,
      "range": 2,
      "categoria": "perfurante",
      "atk_bonus": 2,
      "damage_bonus": 2,
      "magical": true,
      "descricao": "Raridade: Muito rara. Alabarda mágica de duas mãos +2 no acerto e no dano; causa 1d10 perfurante + Força, tem alcance 2 e crítico natural com 19–20. Uso de Paladino e Guerreiro."
    },
    {
      "id": "bordao_horizonte_partido",
      "name": "Bordão do Horizonte Partido",
      "emoji": "🌅",
      "die": "1d6",
      "stat": "str_",
      "finesse": true,
      "icon": "assets/itens magicos/bordao_horizonte_partido.png",
      "allowed_classes": [
        "cleric",
        "bard",
        "rogue",
        "paladin",
        "warrior"
      ],
      "categoria": "contundente",
      "atk_bonus": 1,
      "damage_bonus": 1,
      "magical": true,
      "horizon_shock": true,
      "horizon_shock_cooldown": 10,
      "descricao": "Raridade: Muito rara. Bordão mágico +1 no acerto e no dano; causa 1d6 contundente usando Força ou Destreza e mantém o efeito de atordoamento em 20 natural. Uma vez a cada 10 rodadas, como ação principal, libera uma onda de ruptura em linha reta de até 3 casas: criaturas no caminho sofrem 2d6 de dano mágico (Reflexos CD 13 reduz à metade). Quem falhar no teste é empurrado 2 casas. Uso de Clérigo, Bardo, Ladino, Paladino e Guerreiro."
    },
    {
      "id": "bordao_horizonte_despedacado",
      "name": "Bordão do Horizonte Despedaçado",
      "emoji": "🌄",
      "die": "1d6",
      "stat": "str_",
      "finesse": true,
      "icon": "assets/itens magicos/bordao_horizonte_despedacado.png",
      "allowed_classes": [
        "cleric",
        "bard",
        "rogue",
        "paladin",
        "warrior"
      ],
      "categoria": "contundente",
      "atk_bonus": 4,
      "damage_bonus": 4,
      "magical": true,
      "horizon_shock": true,
      "horizon_shock_cooldown": 10,
      "horizon_shock_power": 4,
      "descricao": "Raridade: Lendária. Bordão mágico +4 no acerto e no dano; causa 1d6 contundente usando Força ou Destreza e mantém o efeito de atordoamento em 20 natural. Uma vez a cada 10 rodadas, como ação principal, libera uma ruptura em linha reta de até 4 casas: criaturas no caminho sofrem 4d6 de dano mágico (Reflexos CD 16 reduz à metade). Quem falhar no teste é empurrado 3 casas. Uso de Clérigo, Bardo, Ladino, Paladino e Guerreiro."
    },
    {
      "id": "maca_voto_guardiao",
      "name": "Maça do Voto Guardião",
      "emoji": "🙏",
      "die": "1d8",
      "stat": "str_",
      "icon": "assets/itens/maca_voto_guardiao.png",
      "allowed_classes": [
        "cleric"
      ],
      "crit_nat20_multiplier": 3,
      "categoria": "contundente",
      "magical": true,
      "voto_guardiao": true,
      "voto_guardiao_cooldown": 10,
      "descricao": "Raridade: Muito rara. Arma mágica exclusiva do Clérigo: causa 1d8 contundente usando Força, com crítico natural ×3, sem bônus mágico no acerto ou no dano. Súplica Vital: ao acertar um inimigo, uma vez a cada 10 rodadas o Clérigo pode restaurar 1d6 PV a si mesmo ou a um aliado vivo a até 2 casas; não ressuscita personagens."
    },
    {
      "id": "espada_juramento_inquebrantavel",
      "name": "Espada do Juramento Inquebrantável",
      "emoji": "⚔️",
      "die": "1d8",
      "stat": "str_",
      "icon": "assets/itens/espada_juramento_inquebrantavel.png",
      "allowed_classes": [
        "paladin"
      ],
      "crit_nat20_multiplier": 2,
      "crit_min_nat_roll": 19,
      "categoria": "cortante",
      "magical": true,
      "protecao_juramento": true,
      "protecao_juramento_die": "1d6",
      "protecao_juramento_cooldown": 10,
      "descricao": "Espada do Juramento Inquebrantável: arma mágica exclusiva do Paladino; 1d8 cortante + Força, crítico natural 19–20 ×2, sem bônus fixo no acerto ou dano. Proteção do Juramento: reação opcional quando aliado vivo a até 3 casas sofre dano positivo de ataque; reduz aquele dano em 1d6 antes da perda de PV, uma vez a cada 10 rodadas."
    },
    {
      "id": "espada_juramento_inquebrantavel_prata",
      "name": "Espada do Juramento Inquebrantável de Prata",
      "emoji": "⚔️",
      "die": "1d8",
      "stat": "str_",
      "icon": "assets/itens/espada_juramento_inquebrantavel_prata.png",
      "allowed_classes": [
        "paladin"
      ],
      "corrosion_max": 2,
      "crit_nat20_multiplier": 2,
      "crit_min_nat_roll": 19,
      "categoria": "cortante",
      "magical": true,
      "protecao_juramento": true,
      "protecao_juramento_die": "1d6",
      "protecao_juramento_cooldown": 10,
      "corrosion_free_levels": 1,
      "silver": true,
      "descricao": "Espada do Juramento Inquebrantável de Prata: arma mágica exclusiva do Paladino; causa 1d8 cortante + Força, crítico natural 19–20 ×2, sem bônus fixo no acerto ou dano. Proteção do Juramento: reação para reduzir em 1d6 o dano de um ataque contra aliado vivo a até 3 casas, uma vez a cada 10 rodadas. A prata não penaliza no primeiro nível de corrosão e a arma é destruída no segundo."
    },
    {
      "id": "dagger_aco_damasco",
      "name": "Adaga de Aço Damasco",
      "emoji": "🗡️",
      "die": "1d4",
      "stat": "str_",
      "finesse": true,
      "off_hand_weapon": true,
      "icon": "assets/itens/adaga_aco_damasco.png",
      "corrosao_resistente": 1,
      "corrosao_niveis_penalidade": 2,
      "material": "metal",
      "throw_range": 3,
      "categoria": "perfurante",
      "atk_bonus": 1,
      "descricao": "Adaga de Aço Damasco: 1d4 de dano perfurante, usando Força ou Destreza. Também pode ser arremessada até 3 casas. Pode ser usada na mão secundária para um ataque extra, substituindo o escudo. Variante não mágica de Aço Damasco; +1 no acerto, sem bônus de dano. O material tolera 1 nível de corrosão sem penalidade; os dois níveis seguintes aplicam as penalidades normais e o próximo nível destrói a arma."
    },
    {
      "id": "shortsword_aco_damasco",
      "name": "Espada Curta de Aço Damasco",
      "emoji": "⚔️",
      "die": "1d6",
      "stat": "str_",
      "icon": "assets/itens/espada_curta_aco_damasco.png",
      "allowed_classes": [
        "bard",
        "rogue",
        "paladin",
        "warrior"
      ],
      "corrosao_resistente": 1,
      "corrosao_niveis_penalidade": 2,
      "material": "metal",
      "crit_min_nat_roll": 19,
      "categoria": "cortante",
      "atk_bonus": 1,
      "descricao": "Espada Curta de Aço Damasco: 1d6 de dano cortante, usando Força. Crítico natural com 19–20. Variante não mágica de Aço Damasco; +1 no acerto, sem bônus de dano. O material tolera 1 nível de corrosão sem penalidade; os dois níveis seguintes aplicam as penalidades normais e o próximo nível destrói a arma."
    },
    {
      "id": "sword_aco_damasco",
      "name": "Espada Curta Serrilhada de Aço Damasco",
      "emoji": "⚔️",
      "die": "1d6",
      "stat": "str_",
      "icon": "assets/itens/sword_aco_damasco.png",
      "corrosion_max": 3,
      "corrosao_resistente": 1,
      "corrosao_niveis_penalidade": 1,
      "material": "metal",
      "categoria": "cortante",
      "atk_bonus": 1,
      "descricao": "Espada Curta Serrilhada de Aço Damasco: 1d6 cortante usando Força, +2 de dano. +1 no acerto. Crítico apenas no 20 natural. Tolera 1 níveis de corrosão sem penalidade; no nível 2 sofre -2 no acerto e no dano; no nível 3 é destruída."
    },
    {
      "id": "longsword_aco_damasco",
      "name": "Espada Longa de Aço Damasco",
      "emoji": "⚔️",
      "die": "1d8",
      "stat": "str_",
      "icon": "assets/itens/espada_longa_aco_damasco.png",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "corrosao_resistente": 1,
      "corrosao_niveis_penalidade": 2,
      "material": "metal",
      "crit_min_nat_roll": 19,
      "categoria": "cortante",
      "atk_bonus": 1,
      "descricao": "Espada Longa de Aço Damasco: 1d8 de dano cortante, usando Força. Crítico natural com 19–20. Variante não mágica de Aço Damasco; +1 no acerto, sem bônus de dano. O material tolera 1 nível de corrosão sem penalidade; os dois níveis seguintes aplicam as penalidades normais e o próximo nível destrói a arma."
    },
    {
      "id": "bastsword_aco_damasco",
      "name": "Espada Bastarda de Aço Damasco",
      "emoji": "⚔️",
      "die": "1d10",
      "stat": "str_",
      "icon": "assets/itens/espada_bastarda_aco_damasco.png",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "corrosao_resistente": 1,
      "corrosao_niveis_penalidade": 2,
      "material": "metal",
      "crit_min_nat_roll": 19,
      "categoria": "cortante",
      "atk_bonus": 1,
      "descricao": "Espada Bastarda de Aço Damasco: 1d10 de dano cortante, usando Força. Crítico natural com 19–20. Variante não mágica de Aço Damasco; +1 no acerto, sem bônus de dano. O material tolera 1 nível de corrosão sem penalidade; os dois níveis seguintes aplicam as penalidades normais e o próximo nível destrói a arma."
    },
    {
      "id": "espada2m_aco_damasco",
      "name": "Espada de 2 Mãos de Aço Damasco",
      "emoji": "⚔️",
      "die": "2d6",
      "stat": "str_",
      "two_handed": true,
      "icon": "assets/itens/espada_2m_aco_damasco.png",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "corrosao_resistente": 1,
      "corrosao_niveis_penalidade": 2,
      "material": "metal",
      "crit_min_nat_roll": 19,
      "categoria": "cortante",
      "atk_bonus": 1,
      "descricao": "Espada de 2 Mãos de Aço Damasco: 2d6 de dano cortante, usando Força. Requer as duas mãos. Crítico natural com 19–20. Variante não mágica de Aço Damasco; +1 no acerto, sem bônus de dano. O material tolera 1 nível de corrosão sem penalidade; os dois níveis seguintes aplicam as penalidades normais e o próximo nível destrói a arma."
    },
    {
      "id": "machado_basico_aco_damasco",
      "name": "Machado de Aço Damasco",
      "emoji": "🪓",
      "die": "1d6",
      "stat": "str_",
      "icon": "assets/itens/machado_ferro_aco_damasco.png",
      "allowed_classes": [
        "warrior",
        "rogue",
        "cleric",
        "ranger",
        "paladin"
      ],
      "corrosao_resistente": 1,
      "corrosao_niveis_penalidade": 2,
      "material": "metal",
      "throw_range": 2,
      "categoria": "cortante",
      "granted_ability": "arremesso_bruto",
      "atk_bonus": 1,
      "descricao": "Machado de Aço Damasco: 1d6 de dano cortante, usando Força. Também pode ser arremessada até 2 casas. Qualidade Arremesso Bruto: ao atacar à distância com esta arma arremessada, usa Força no acerto e no dano. Variante não mágica de Aço Damasco; +1 no acerto, sem bônus de dano. O material tolera 1 nível de corrosão sem penalidade; os dois níveis seguintes aplicam as penalidades normais e o próximo nível destrói a arma."
    },
    {
      "id": "machadinha_arremesso_ana_aco_damasco",
      "name": "Machadinha de Arremesso Anã de Aço Damasco",
      "emoji": "🪓",
      "die": "1d6",
      "stat": "str_",
      "off_hand_weapon": true,
      "icon": "assets/itens/machadinha_arremesso_ana_aco_damasco.png",
      "allowed_classes": [
        "warrior"
      ],
      "off_hand_forca": true,
      "off_hand_stat": "str_",
      "throw_nat1_damage_levels": 2,
      "corrosion_max": 3,
      "corrosao_resistente": 1,
      "corrosao_niveis_penalidade": 2,
      "material": "metal",
      "throw_range": 3,
      "categoria": "cortante",
      "granted_ability": "arremesso_bruto",
      "atk_bonus": 1,
      "descricao": "Machadinha de Arremesso Anã de Aço Damasco: 1d6 de dano cortante, usando Força. Também pode ser arremessada até 3 casas. Qualidade Arremesso Bruto: ao atacar à distância com esta arma arremessada, usa Força no acerto e no dano. Pode ser usada na mão secundária para um ataque extra, substituindo o escudo. O ataque usa Força. Variante não mágica de Aço Damasco; +1 no acerto, sem bônus de dano. O material tolera 1 nível de corrosão sem penalidade; os dois níveis seguintes aplicam as penalidades normais e o próximo nível destrói a arma."
    },
    {
      "id": "machado_duplo_aco_damasco",
      "name": "Machado Duplo de Aço Damasco",
      "emoji": "🪓",
      "die": "1d10",
      "stat": "str_",
      "icon": "assets/itens/machado_duplo_aco_damasco.png",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "corrosao_resistente": 1,
      "corrosao_niveis_penalidade": 2,
      "material": "metal",
      "extra_attack_on_crit_min_nat": 19,
      "categoria": "cortante",
      "atk_bonus": 1,
      "descricao": "Machado Duplo de Aço Damasco: 1d10 de dano cortante, usando Força. 19 natural: faz um ataque adicional. Variante não mágica de Aço Damasco; +1 no acerto, sem bônus de dano. O material tolera 1 nível de corrosão sem penalidade; os dois níveis seguintes aplicam as penalidades normais e o próximo nível destrói a arma."
    },
    {
      "id": "machado_orc_aco_damasco",
      "name": "Machado de Guerra Órquico de Aço Damasco",
      "emoji": "🪓",
      "die": "1d12",
      "stat": "str_",
      "two_handed": true,
      "icon": "assets/itens/machado_orc_aco_damasco.png",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "corrosao_resistente": 1,
      "corrosao_niveis_penalidade": 2,
      "material": "metal",
      "crit_nat20_multiplier": 3,
      "categoria": "cortante",
      "atk_bonus": 1,
      "descricao": "Machado de Guerra Órquico de Aço Damasco: 1d12 de dano cortante, usando Força. Requer as duas mãos. 20 natural: dano multiplicado por 3. Variante não mágica de Aço Damasco; +1 no acerto, sem bônus de dano. O material tolera 1 nível de corrosão sem penalidade; os dois níveis seguintes aplicam as penalidades normais e o próximo nível destrói a arma."
    },
    {
      "id": "maca_aco_damasco",
      "name": "Maça de Aço Damasco",
      "emoji": "🔨",
      "die": "1d6",
      "stat": "str_",
      "icon": "assets/itens/maca_aco_damasco.png",
      "allowed_classes": [
        "bard",
        "rogue",
        "paladin",
        "warrior"
      ],
      "corrosao_resistente": 1,
      "corrosao_niveis_penalidade": 2,
      "material": "metal",
      "crit_nat20_multiplier": 3,
      "categoria": "contundente",
      "atk_bonus": 1,
      "descricao": "Maça de Aço Damasco: 1d6 de dano contundente, usando Força. 20 natural: dano multiplicado por 3. Variante não mágica de Aço Damasco; +1 no acerto, sem bônus de dano. O material tolera 1 nível de corrosão sem penalidade; os dois níveis seguintes aplicam as penalidades normais e o próximo nível destrói a arma."
    },
    {
      "id": "maca_voto_guardiao_aco_damasco",
      "name": "Maça do Voto Guardião de Aço Damasco",
      "emoji": "🙏",
      "die": "1d8",
      "stat": "str_",
      "icon": "assets/itens/maca_voto_guardiao_aco_damasco.png",
      "allowed_classes": [
        "cleric"
      ],
      "corrosao_resistente": 1,
      "corrosao_niveis_penalidade": 2,
      "material": "metal",
      "crit_nat20_multiplier": 3,
      "categoria": "contundente",
      "atk_bonus": 1,
      "magical": true,
      "voto_guardiao": true,
      "voto_guardiao_cooldown": 10,
      "descricao": "Maça do Voto Guardião de Aço Damasco: arma mágica exclusiva do Clérigo; 1d8 contundente + Força, crítico natural ×3, sem bônus mágico no acerto ou no dano. Súplica Vital: ao acertar, uma vez a cada 10 rodadas, cura 1d6 PV do Clérigo ou de um aliado vivo a até 2 casas; não ressuscita. Aço Damasco: +1 no acerto, N=1/M=2 contra corrosão."
    },
    {
      "id": "espada_juramento_inquebrantavel_aco_damasco",
      "name": "Espada do Juramento Inquebrantável de Aço Damasco",
      "emoji": "⚔️",
      "die": "1d8",
      "stat": "str_",
      "icon": "assets/itens/espada_juramento_inquebrantavel_aco_damasco.png",
      "allowed_classes": [
        "paladin"
      ],
      "corrosao_resistente": 1,
      "corrosao_niveis_penalidade": 2,
      "material": "metal",
      "crit_nat20_multiplier": 2,
      "crit_min_nat_roll": 19,
      "categoria": "cortante",
      "atk_bonus": 1,
      "magical": true,
      "protecao_juramento": true,
      "protecao_juramento_die": "1d6",
      "protecao_juramento_cooldown": 10,
      "descricao": "Espada do Juramento Inquebrantável de Aço Damasco: conserva 1d8 cortante + Força, crítico natural 19–20 ×2 e Proteção do Juramento (reação, reduz 1d6 do dano de ataque contra aliado vivo a até 3 casas; recarga 10 rodadas). Exclusiva do Paladino; +1 no acerto, N=1/M=2 contra corrosão."
    },
    {
      "id": "warhammer_aco_damasco",
      "name": "Martelo de Guerra de Aço Damasco",
      "emoji": "🔨",
      "die": "1d8",
      "stat": "str_",
      "icon": "assets/itens/martelo_guerra_aco_damasco.png",
      "allowed_classes": [
        "cleric",
        "paladin",
        "warrior"
      ],
      "corrosao_resistente": 1,
      "corrosao_niveis_penalidade": 2,
      "material": "metal",
      "crit_nat20_multiplier": 3,
      "categoria": "contundente",
      "atk_bonus": 1,
      "descricao": "Martelo de Guerra de Aço Damasco: 1d8 de dano contundente, usando Força. 20 natural: dano multiplicado por 3. Variante não mágica de Aço Damasco; +1 no acerto, sem bônus de dano. O material tolera 1 nível de corrosão sem penalidade; os dois níveis seguintes aplicam as penalidades normais e o próximo nível destrói a arma."
    },
    {
      "id": "mangual_aco_damasco",
      "name": "Mangual de Aço Damasco",
      "emoji": "⚔️",
      "die": "1d8",
      "stat": "str_",
      "icon": "assets/itens/mangual_aco_damasco.png",
      "allowed_classes": [
        "cleric",
        "paladin",
        "warrior"
      ],
      "corrosao_resistente": 1,
      "corrosao_niveis_penalidade": 2,
      "material": "metal",
      "crit_nat20_multiplier": 2.5,
      "reach": "mangual",
      "categoria": "contundente",
      "atk_bonus": 1,
      "descricao": "Mangual de Aço Damasco: 1d8 de dano contundente, usando Força. Alcance: qualquer uma das 8 casas adjacentes, incluindo diagonais. 20 natural: dano multiplicado por 2.5. Variante não mágica de Aço Damasco; +1 no acerto, sem bônus de dano. O material tolera 1 nível de corrosão sem penalidade; os dois níveis seguintes aplicam as penalidades normais e o próximo nível destrói a arma."
    },
    {
      "id": "marreta_aco_damasco",
      "name": "Marreta de Aço Damasco",
      "emoji": "🔨",
      "die": "2d8",
      "stat": "str_",
      "two_handed": true,
      "icon": "assets/itens/marreta_aco_damasco.png",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "corrosao_resistente": 1,
      "corrosao_niveis_penalidade": 2,
      "material": "metal",
      "categoria": "contundente",
      "atk_bonus": 1,
      "ignora_reducao_dano": 1,
      "descricao": "Marreta de Aço Damasco: 2d8 de dano contundente, usando Força. Requer as duas mãos. Ignora 1 ponto total de redução de dano por golpe. Variante não mágica de Aço Damasco; +1 no acerto, sem bônus de dano. O material tolera 1 nível de corrosão sem penalidade; os dois níveis seguintes aplicam as penalidades normais e o próximo nível destrói a arma."
    },
    {
      "id": "lanca_curta_aco_damasco",
      "name": "Lança Curta de Aço Damasco",
      "emoji": "🔱",
      "die": "1d6",
      "stat": "str_",
      "icon": "assets/itens/lanca_curta_aco_damasco.png",
      "allowed_classes": [
        "bard",
        "rogue",
        "paladin",
        "warrior"
      ],
      "corrosao_resistente": 1,
      "corrosao_niveis_penalidade": 2,
      "material": "metal",
      "throw_range": 4,
      "categoria": "perfurante",
      "atk_bonus": 1,
      "descricao": "Lança Curta de Aço Damasco: 1d6 de dano perfurante, usando Força. Também pode ser arremessada até 4 casas. Variante não mágica de Aço Damasco; +1 no acerto, sem bônus de dano. O material tolera 1 nível de corrosão sem penalidade; os dois níveis seguintes aplicam as penalidades normais e o próximo nível destrói a arma."
    },
    {
      "id": "lanca_aco_damasco",
      "name": "Lança de Aço Damasco",
      "emoji": "🔱",
      "die": "1d8",
      "stat": "str_",
      "icon": "assets/itens/lanca_aco_damasco.png",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "corrosao_resistente": 1,
      "corrosao_niveis_penalidade": 2,
      "material": "metal",
      "reach": "lanca",
      "throw_range": 4,
      "categoria": "perfurante",
      "atk_bonus": 1,
      "descricao": "Lança de Aço Damasco: 1d8 de dano perfurante, usando Força. Alcance: 2 casas ortogonais à frente ou 1 casa diagonal adjacente. Também pode ser arremessada até 4 casas. Variante não mágica de Aço Damasco; +1 no acerto, sem bônus de dano. O material tolera 1 nível de corrosão sem penalidade; os dois níveis seguintes aplicam as penalidades normais e o próximo nível destrói a arma."
    },
    {
      "id": "lanca_enorme_aco_damasco",
      "name": "Lança Enorme de Aço Damasco",
      "emoji": "🔱",
      "die": "1d10",
      "stat": "str_",
      "two_handed": true,
      "icon": "assets/itens/lanca_enorme_aco_damasco.png",
      "corrosao_resistente": 1,
      "corrosao_niveis_penalidade": 2,
      "material": "metal",
      "reach": "lanca",
      "throw_range": 3,
      "categoria": "perfurante",
      "atk_bonus": 1,
      "descricao": "Lança Enorme de Aço Damasco: causa 1d10 perfurante + Força, alcança 2 casas em linha ortogonal ou 1 casa na diagonal e pode ser arremessada até 3 casas. Exige duas mãos de heróis; ogros conseguem empunhá-la com uma mão. Variante não mágica de Aço Damasco; +1 no acerto, sem bônus de dano. O material tolera 1 nível de corrosão sem penalidade; os dois níveis seguintes aplicam as penalidades normais e o próximo nível destrói a arma."
    },
    {
      "id": "alabarda_aco_damasco",
      "name": "Alabarda de Aço Damasco",
      "emoji": "🪓",
      "die": "1d10",
      "stat": "str_",
      "two_handed": true,
      "icon": "assets/itens/alabarda_aco_damasco.png",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "corrosao_resistente": 1,
      "corrosao_niveis_penalidade": 2,
      "material": "metal",
      "range": 2,
      "categoria": "perfurante",
      "atk_bonus": 1,
      "descricao": "Alabarda de Aço Damasco: 1d10 de dano perfurante, usando Força. Alcance: 2 casas em linha reta. Requer as duas mãos. Variante não mágica de Aço Damasco; +1 no acerto, sem bônus de dano. O material tolera 1 nível de corrosão sem penalidade; os dois níveis seguintes aplicam as penalidades normais e o próximo nível destrói a arma."
    },
    {
      "id": "rapieira_do_dueto_aco_damasco",
      "name": "Rapieira do Dueto de Aço Damasco",
      "emoji": "🗡️",
      "die": "1d6",
      "stat": "str_",
      "icon": "assets/itens/rapieira_duelista_aco_damasco.png",
      "allowed_classes": [
        "bard"
      ],
      "corrosao_resistente": 1,
      "corrosao_niveis_penalidade": 2,
      "material": "metal",
      "categoria": "perfurante",
      "atk_bonus": 1,
      "bardo_lira_counter_d4": true,
      "descricao": "Rapieira do Dueto de Aço Damasco: rapieira de uma mão que causa 1d6 perfurante usando Destreza. Enquanto a Lira estiver equipada na mão secundária e o Dueto Marcial estiver ativo, o primeiro contra-ataque gratuito do Bardo em cada rodada causa +1d4 de dano perfurante. Variante não mágica de Aço Damasco; +1 no acerto, sem bônus de dano. O material tolera 1 nível de corrosão sem penalidade; os dois níveis seguintes aplicam as penalidades normais e o próximo nível destrói a arma."
    },
    {
      "id": "gancho_corrente_aco_damasco",
      "name": "Gancho de Corrente de Aço Damasco",
      "emoji": "🪝",
      "die": "1d6",
      "stat": "dex",
      "icon": "assets/itens/gancho_corrente_aco_damasco.png",
      "allowed_classes": [
        "bard",
        "rogue",
        "paladin",
        "warrior"
      ],
      "corrosao_resistente": 1,
      "corrosao_niveis_penalidade": 2,
      "material": "metal",
      "range": 3,
      "chain_hook_range": 3,
      "chain_pull_distance": 2,
      "chain_pull_cooldown": 10,
      "chain_pull_save_dc": 13,
      "categoria": "perfurante",
      "atk_bonus": 1,
      "descricao": "Gancho de Corrente de Aço Damasco: causa 1d6 perfurante usando Destreza, alcança 3 casas em linha reta e exige linha de visão. Uma vez a cada 10 rodadas, ao acertar, o alvo testa Fortitude CD 13; se falhar, é puxado até 2 casas em direção ao portador. Obstáculos e criaturas bloqueiam o deslocamento; um alvo puxado para um abismo sofre a queda normal. Usável por Bardo, Ladino, Paladino e Guerreiro. Variante não mágica de Aço Damasco; +1 no acerto, sem bônus de dano. O material tolera 1 nível de corrosão sem penalidade; os dois níveis seguintes aplicam as penalidades normais e o próximo nível destrói a arma."
    },
    {
      "id": "gancho_escorpiao_superior_aco_damasco",
      "name": "Gancho do Escorpião Superior de Aço Damasco",
      "emoji": "🪝",
      "die": "1d6",
      "stat": "dex",
      "icon": "assets/itens/gancho_escorpiao_superior_aco_damasco.png",
      "allowed_classes": [
        "bard",
        "rogue",
        "paladin",
        "warrior"
      ],
      "corrosao_resistente": 1,
      "corrosao_niveis_penalidade": 2,
      "material": "metal",
      "range": 5,
      "chain_hook_range": 5,
      "chain_pull_distance": 3,
      "chain_pull_cooldown": 10,
      "chain_pull_save_dc": 13,
      "categoria": "perfurante",
      "atk_bonus": 1,
      "descricao": "Gancho do Escorpião Superior de Aço Damasco: causa 1d6 perfurante usando Destreza, alcança 5 casas em linha reta e exige linha de visão. Uma vez a cada 10 rodadas, ao acertar, o alvo testa Fortitude CD 13; se falhar, é puxado até 3 casas em direção ao portador. Obstáculos e criaturas bloqueiam o deslocamento; um alvo puxado para um abismo sofre a queda normal. Usável por Bardo, Ladino, Paladino e Guerreiro. Variante não mágica de Aço Damasco; +1 no acerto, sem bônus de dano. O material tolera 1 nível de corrosão sem penalidade; os dois níveis seguintes aplicam as penalidades normais e o próximo nível destrói a arma."
    },
    {
      "id": "arco_curto_freixo_negro",
      "name": "Arco Curto de Freixo Negro",
      "emoji": "🏹",
      "die": "1d6",
      "stat": "dex",
      "icon": "assets/itens/arco_curto_freixo_negro.png",
      "allowed_classes": [
        "bard",
        "rogue",
        "paladin",
        "warrior"
      ],
      "corrosao_resistente": 1,
      "corrosao_niveis_penalidade": 2,
      "material": "madeira",
      "range": 6,
      "categoria": "perfurante",
      "atk_bonus": 1,
      "descricao": "Arco Curto de Freixo Negro: 1d6 de dano perfurante, usando Destreza. Alcance: 6 casas em linha reta ou 3 na diagonal. Variante não mágica de Freixo Negro; +1 no acerto, sem bônus de dano. O material tolera 1 nível de corrosão sem penalidade; os dois níveis seguintes aplicam as penalidades normais e o próximo nível destrói a arma."
    },
    {
      "id": "arco_composto_curto_freixo_negro",
      "name": "Arco Composto Curto de Freixo Negro",
      "emoji": "🏹",
      "die": "1d8",
      "stat": "dex",
      "icon": "assets/itens/arco_composto_curto_freixo_negro.png",
      "allowed_classes": [
        "bard",
        "rogue",
        "paladin",
        "warrior"
      ],
      "corrosao_resistente": 1,
      "corrosao_niveis_penalidade": 2,
      "material": "madeira",
      "range": 6,
      "range_all_directions": true,
      "categoria": "perfurante",
      "atk_bonus": 1,
      "descricao": "Arco Composto Curto de Freixo Negro: Arco composto curto não mágico, feito com camadas reforçadas de madeira, chifre e tendão. Causa 1d8 perfurante usando Destreza, alcança até 6 casas em qualquer direção, inclusive diagonais, ocupa só a mão principal (as flechas ficam equipadas na mão do escudo, então não se usa escudo) e aceita todos os tipos de flecha. Uso de Bardo, Ladino, Paladino e Guerreiro. Variante não mágica de Freixo Negro; +1 no acerto, sem bônus de dano. O material tolera 1 nível de corrosão sem penalidade; os dois níveis seguintes aplicam as penalidades normais e o próximo nível destrói a arma."
    },
    {
      "id": "longbow_freixo_negro",
      "name": "Arco Longo de Freixo Negro",
      "emoji": "🏹",
      "die": "1d8",
      "stat": "dex",
      "icon": "assets/itens/arco_longo_freixo_negro.png",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "corrosao_resistente": 1,
      "corrosao_niveis_penalidade": 2,
      "material": "madeira",
      "range": 10,
      "categoria": "perfurante",
      "atk_bonus": 1,
      "descricao": "Arco Longo de Freixo Negro: 1d8 de dano perfurante, usando Destreza. Alcance: 10 casas em linha reta ou 5 na diagonal. Variante não mágica de Freixo Negro; +1 no acerto, sem bônus de dano. O material tolera 1 nível de corrosão sem penalidade; os dois níveis seguintes aplicam as penalidades normais e o próximo nível destrói a arma."
    },
    {
      "id": "arco_composto_longo_freixo_negro",
      "name": "Arco Composto Longo de Freixo Negro",
      "emoji": "🏹",
      "die": "1d10",
      "stat": "dex",
      "icon": "assets/itens/arco_composto_longo_freixo_negro.png",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "corrosao_resistente": 1,
      "corrosao_niveis_penalidade": 2,
      "material": "madeira",
      "range": 10,
      "range_all_directions": true,
      "categoria": "perfurante",
      "atk_bonus": 1,
      "descricao": "Arco Composto Longo de Freixo Negro: Arco composto longo não mágico, de grande porte, feito com camadas reforçadas de madeira, chifre e tendão. Causa 1d10 perfurante usando Destreza, alcança até 10 casas em qualquer direção, inclusive diagonais, ocupa só a mão principal (as flechas ficam equipadas na mão do escudo, então não se usa escudo) e aceita todos os tipos de flecha. Uso de Paladino e Guerreiro. Variante não mágica de Freixo Negro; +1 no acerto, sem bônus de dano. O material tolera 1 nível de corrosão sem penalidade; os dois níveis seguintes aplicam as penalidades normais e o próximo nível destrói a arma."
    },
    {
      "id": "arco_bruto_combatente_freixo_negro",
      "name": "Arco Bruto do Combatente de Freixo Negro",
      "emoji": "🏹",
      "die": "1d10",
      "stat": "dex",
      "icon": "assets/itens/arco_bruto_combatente_freixo_negro.png",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "corrosao_resistente": 1,
      "corrosao_niveis_penalidade": 2,
      "material": "madeira",
      "range": 10,
      "range_all_directions": true,
      "add_strength_to_damage": true,
      "categoria": "perfurante",
      "atk_bonus": 1,
      "descricao": "Arco Bruto do Combatente de Freixo Negro: arco longo composto mundano, de madeira negra grossa e entalhes de guerra. Causa 1d10 perfurante; usa apenas Destreza no acerto e soma os modificadores de Destreza e Força ao dano. Alcance de 10 casas em qualquer direção, inclusive diagonais; ocupa só a mão principal (as flechas ficam equipadas na mão do escudo, então não se usa escudo) e aceita todos os tipos de flecha. Uso exclusivo de Paladino e Guerreiro. Variante não mágica de Freixo Negro; +1 no acerto, sem bônus de dano. O material tolera 1 nível de corrosão sem penalidade; os dois níveis seguintes aplicam as penalidades normais e o próximo nível destrói a arma."
    },
    {
      "id": "hand_crossbow_freixo_negro",
      "name": "Besta de Mão de Freixo Negro",
      "emoji": "🏹",
      "die": "1d4",
      "stat": "dex",
      "icon": "assets/itens/besta_mao_freixo_negro.png",
      "corrosao_resistente": 1,
      "corrosao_niveis_penalidade": 2,
      "material": "madeira",
      "range": 4,
      "categoria": "perfurante",
      "atk_bonus": 1,
      "descricao": "Besta de Mão de Freixo Negro: 1d4 de dano perfurante, usando Destreza. Alcance: 4 casas em linha reta. Variante não mágica de Freixo Negro; +1 no acerto, sem bônus de dano. O material tolera 1 nível de corrosão sem penalidade; os dois níveis seguintes aplicam as penalidades normais e o próximo nível destrói a arma."
    },
    {
      "id": "besta_duelista_freixo_negro",
      "name": "Besta do Duelista de Freixo Negro",
      "emoji": "🏹",
      "die": "1d6",
      "stat": "dex",
      "icon": "assets/itens/besta_duelista_freixo_negro.png",
      "corrosao_resistente": 1,
      "corrosao_niveis_penalidade": 2,
      "material": "madeira",
      "range": 4,
      "categoria": "perfurante",
      "atk_bonus": 1,
      "descricao": "Besta do Duelista de Freixo Negro: arma de uma mão que causa 1d6 de dano perfurante usando Destreza, com alcance de 4 casas em linha reta ortogonal. Aceita todos os tipos de virote, pode ser usada por personagens de qualquer classe e é compatível com a especialização Disparo Duplo quando pareada com outra Besta de Mão ou Besta do Duelista. Variante não mágica de Freixo Negro; +1 no acerto, sem bônus de dano. O material tolera 1 nível de corrosão sem penalidade; os dois níveis seguintes aplicam as penalidades normais e o próximo nível destrói a arma."
    },
    {
      "id": "besta_freixo_negro",
      "name": "Besta de Freixo Negro",
      "emoji": "🏹",
      "die": "1d8",
      "stat": "dex",
      "icon": "assets/itens/besta_freixo_negro.png",
      "allowed_classes": [
        "cleric",
        "rogue",
        "bard",
        "paladin",
        "warrior"
      ],
      "corrosao_resistente": 1,
      "corrosao_niveis_penalidade": 2,
      "material": "madeira",
      "range": 8,
      "categoria": "perfurante",
      "atk_bonus": 1,
      "descricao": "Besta de Freixo Negro: 1d8 de dano perfurante, usando Destreza. Alcance: 8 casas em linha reta. Variante não mágica de Freixo Negro; +1 no acerto, sem bônus de dano. O material tolera 1 nível de corrosão sem penalidade; os dois níveis seguintes aplicam as penalidades normais e o próximo nível destrói a arma."
    },
    {
      "id": "besta_pesada_freixo_negro",
      "name": "Besta Pesada de Freixo Negro",
      "emoji": "🏹",
      "die": "1d10",
      "stat": "dex",
      "two_handed": true,
      "icon": "assets/itens/besta_pesada_freixo_negro.png",
      "allowed_classes": [
        "warrior",
        "paladin",
        "cleric",
        "rogue"
      ],
      "corrosao_resistente": 1,
      "corrosao_niveis_penalidade": 2,
      "material": "madeira",
      "range": 12,
      "categoria": "perfurante",
      "atk_bonus": 1,
      "descricao": "Besta Pesada de Freixo Negro: causa 1d10 perfurante usando Destreza, tem alcance de 12 casas em linha reta ortogonal, exige duas mãos e aceita todos os tipos de virote. Uso exclusivo de Guerreiro, Paladino, Clérigo e Ladino. Variante não mágica de Freixo Negro; +1 no acerto, sem bônus de dano. O material tolera 1 nível de corrosão sem penalidade; os dois níveis seguintes aplicam as penalidades normais e o próximo nível destrói a arma."
    },
    {
      "id": "besta_repetidora_patrulha_freixo_negro",
      "name": "Besta Repetidora de Patrulha de Freixo Negro",
      "emoji": "🏹",
      "die": "1d6",
      "stat": "dex",
      "two_handed": true,
      "icon": "assets/itens/besta_repetidora_patrulha_freixo_negro.png",
      "allowed_classes": [
        "warrior",
        "paladin",
        "bard",
        "rogue"
      ],
      "corrosao_resistente": 1,
      "corrosao_niveis_penalidade": 2,
      "material": "madeira",
      "range": 6,
      "repeating_crossbow": true,
      "repeating_crossbow_cooldown": 10,
      "categoria": "perfurante",
      "atk_bonus": 1,
      "descricao": "Besta Repetidora de Patrulha de Freixo Negro: causa 1d6 perfurante usando Destreza, tem alcance de 6 casas em linha reta ortogonal, exige duas mãos e aceita todos os tipos de virote. Uma vez a cada 10 rodadas, como ação principal, pode disparar dois virotes contra o mesmo alvo com ataques separados; requer dois virotes disponíveis. Uso de Guerreiro, Paladino, Bardo e Ladino. Variante não mágica de Freixo Negro; +1 no acerto, sem bônus de dano. O material tolera 1 nível de corrosão sem penalidade; os dois níveis seguintes aplicam as penalidades normais e o próximo nível destrói a arma."
    },
    {
      "id": "besta_repetidora_guerra_freixo_negro",
      "name": "Besta Repetidora de Guerra de Freixo Negro",
      "emoji": "🏹",
      "die": "1d8",
      "stat": "dex",
      "two_handed": true,
      "icon": "assets/itens/besta_repetidora_guerra_freixo_negro.png",
      "allowed_classes": [
        "warrior",
        "paladin",
        "bard",
        "rogue"
      ],
      "corrosao_resistente": 1,
      "corrosao_niveis_penalidade": 2,
      "material": "madeira",
      "range": 8,
      "repeating_crossbow": true,
      "repeating_crossbow_cooldown": 10,
      "categoria": "perfurante",
      "atk_bonus": 1,
      "descricao": "Besta Repetidora de Guerra de Freixo Negro: causa 1d8 perfurante usando Destreza, tem alcance de 8 casas em linha reta ortogonal, exige duas mãos e aceita todos os tipos de virote. Uma vez a cada 10 rodadas, como ação principal, pode disparar dois virotes contra o mesmo alvo com ataques separados; requer dois virotes disponíveis. Uso de Guerreiro, Paladino, Bardo e Ladino. Variante não mágica de Freixo Negro; +1 no acerto, sem bônus de dano. O material tolera 1 nível de corrosão sem penalidade; os dois níveis seguintes aplicam as penalidades normais e o próximo nível destrói a arma."
    },
    {
      "id": "dagger_obsidiana_ferro",
      "name": "Adaga de Obsidiana de Ferro",
      "emoji": "🗡️",
      "die": "1d4",
      "stat": "str_",
      "finesse": true,
      "off_hand_weapon": true,
      "icon": "assets/itens/adaga_obsidiana_ferro.png",
      "corrosion_max": 1,
      "corrosao_resistente": 0,
      "corrosao_niveis_penalidade": 1,
      "material": "metal",
      "throw_range": 3,
      "categoria": "perfurante",
      "damage_bonus": 1,
      "descricao": "Adaga de Obsidiana de Ferro: 1d4 de dano perfurante, usando Força ou Destreza. Também pode ser arremessada até 3 casas. Pode ser usada na mão secundária para um ataque extra, substituindo o escudo. Variante não mágica de Obsidiana de Ferro; +1 de dano. Material frágil contra corrosão: o primeiro golpe corrosivo destrói a arma."
    },
    {
      "id": "shortsword_obsidiana_ferro",
      "name": "Espada Curta de Obsidiana de Ferro",
      "emoji": "⚔️",
      "die": "1d6",
      "stat": "str_",
      "icon": "assets/itens/espada_curta_obsidiana_ferro.png",
      "allowed_classes": [
        "bard",
        "rogue",
        "paladin",
        "warrior"
      ],
      "corrosion_max": 1,
      "corrosao_resistente": 0,
      "corrosao_niveis_penalidade": 1,
      "material": "metal",
      "crit_min_nat_roll": 19,
      "categoria": "cortante",
      "damage_bonus": 1,
      "descricao": "Espada Curta de Obsidiana de Ferro: 1d6 de dano cortante, usando Força. Crítico natural com 19–20. Variante não mágica de Obsidiana de Ferro; +1 de dano. Material frágil contra corrosão: o primeiro golpe corrosivo destrói a arma."
    },
    {
      "id": "sword_obsidiana_ferro",
      "name": "Espada Curta Serrilhada de Obsidiana de Ferro",
      "emoji": "⚔️",
      "die": "1d6",
      "stat": "str_",
      "icon": "assets/itens/sword_obsidiana_ferro.png",
      "corrosion_max": 1,
      "corrosao_resistente": 0,
      "corrosao_niveis_penalidade": 1,
      "material": "metal",
      "categoria": "cortante",
      "damage_bonus": 1,
      "descricao": "Espada Curta Serrilhada de Obsidiana de Ferro: 1d6 cortante usando Força, +3 de dano. Crítico apenas no 20 natural. Destruída na primeira corrosão."
    },
    {
      "id": "longsword_obsidiana_ferro",
      "name": "Espada Longa de Obsidiana de Ferro",
      "emoji": "⚔️",
      "die": "1d8",
      "stat": "str_",
      "icon": "assets/itens/espada_longa_obsidiana_ferro.png",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "corrosion_max": 1,
      "corrosao_resistente": 0,
      "corrosao_niveis_penalidade": 1,
      "material": "metal",
      "crit_min_nat_roll": 19,
      "categoria": "cortante",
      "damage_bonus": 1,
      "descricao": "Espada Longa de Obsidiana de Ferro: 1d8 de dano cortante, usando Força. Crítico natural com 19–20. Variante não mágica de Obsidiana de Ferro; +1 de dano. Material frágil contra corrosão: o primeiro golpe corrosivo destrói a arma."
    },
    {
      "id": "bastsword_obsidiana_ferro",
      "name": "Espada Bastarda de Obsidiana de Ferro",
      "emoji": "⚔️",
      "die": "1d10",
      "stat": "str_",
      "icon": "assets/itens/espada_bastarda_obsidiana_ferro.png",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "corrosion_max": 1,
      "corrosao_resistente": 0,
      "corrosao_niveis_penalidade": 1,
      "material": "metal",
      "crit_min_nat_roll": 19,
      "categoria": "cortante",
      "damage_bonus": 1,
      "descricao": "Espada Bastarda de Obsidiana de Ferro: 1d10 de dano cortante, usando Força. Crítico natural com 19–20. Variante não mágica de Obsidiana de Ferro; +1 de dano. Material frágil contra corrosão: o primeiro golpe corrosivo destrói a arma."
    },
    {
      "id": "espada2m_obsidiana_ferro",
      "name": "Espada de 2 Mãos de Obsidiana de Ferro",
      "emoji": "⚔️",
      "die": "2d6",
      "stat": "str_",
      "two_handed": true,
      "icon": "assets/itens/espada_2m_obsidiana_ferro.png",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "corrosion_max": 1,
      "corrosao_resistente": 0,
      "corrosao_niveis_penalidade": 1,
      "material": "metal",
      "crit_min_nat_roll": 19,
      "categoria": "cortante",
      "damage_bonus": 1,
      "descricao": "Espada de 2 Mãos de Obsidiana de Ferro: 2d6 de dano cortante, usando Força. Requer as duas mãos. Crítico natural com 19–20. Variante não mágica de Obsidiana de Ferro; +1 de dano. Material frágil contra corrosão: o primeiro golpe corrosivo destrói a arma."
    },
    {
      "id": "machado_basico_obsidiana_ferro",
      "name": "Machado de Obsidiana de Ferro",
      "emoji": "🪓",
      "die": "1d6",
      "stat": "str_",
      "icon": "assets/itens/machado_obsidiana_ferro.png",
      "allowed_classes": [
        "warrior",
        "rogue",
        "cleric",
        "ranger",
        "paladin"
      ],
      "corrosion_max": 1,
      "corrosao_resistente": 0,
      "corrosao_niveis_penalidade": 1,
      "material": "metal",
      "throw_range": 2,
      "categoria": "cortante",
      "granted_ability": "arremesso_bruto",
      "damage_bonus": 1,
      "descricao": "Machado de Obsidiana de Ferro: 1d6 de dano cortante, usando Força. Também pode ser arremessada até 2 casas. Qualidade Arremesso Bruto: ao atacar à distância com esta arma arremessada, usa Força no acerto e no dano. Variante não mágica de Obsidiana de Ferro; +1 de dano. Material frágil contra corrosão: o primeiro golpe corrosivo destrói a arma."
    },
    {
      "id": "machadinha_arremesso_ana_obsidiana_ferro",
      "name": "Machadinha de Arremesso Anã de Obsidiana de Ferro",
      "emoji": "🪓",
      "die": "1d6",
      "stat": "str_",
      "off_hand_weapon": true,
      "icon": "assets/itens/machadinha_arremesso_ana_obsidiana_ferro.png",
      "allowed_classes": [
        "warrior"
      ],
      "off_hand_forca": true,
      "off_hand_stat": "str_",
      "throw_nat1_damage_levels": 2,
      "corrosion_max": 1,
      "corrosao_resistente": 0,
      "corrosao_niveis_penalidade": 1,
      "material": "metal",
      "throw_range": 3,
      "categoria": "cortante",
      "granted_ability": "arremesso_bruto",
      "damage_bonus": 1,
      "descricao": "Machadinha de Arremesso Anã de Obsidiana de Ferro: 1d6 de dano cortante, usando Força. Também pode ser arremessada até 3 casas. Qualidade Arremesso Bruto: ao atacar à distância com esta arma arremessada, usa Força no acerto e no dano. Pode ser usada na mão secundária para um ataque extra, substituindo o escudo. O ataque usa Força. Variante não mágica de Obsidiana de Ferro; +1 de dano. Material frágil contra corrosão: o primeiro golpe corrosivo destrói a arma."
    },
    {
      "id": "machado_duplo_obsidiana_ferro",
      "name": "Machado Duplo de Obsidiana de Ferro",
      "emoji": "🪓",
      "die": "1d10",
      "stat": "str_",
      "icon": "assets/itens/machado_duplo_obsidiana_ferro.png",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "corrosion_max": 1,
      "corrosao_resistente": 0,
      "corrosao_niveis_penalidade": 1,
      "material": "metal",
      "extra_attack_on_crit_min_nat": 19,
      "categoria": "cortante",
      "damage_bonus": 1,
      "descricao": "Machado Duplo de Obsidiana de Ferro: 1d10 de dano cortante, usando Força. 19 natural: faz um ataque adicional. Variante não mágica de Obsidiana de Ferro; +1 de dano. Material frágil contra corrosão: o primeiro golpe corrosivo destrói a arma."
    },
    {
      "id": "machado_orc_obsidiana_ferro",
      "name": "Machado de Guerra Órquico de Obsidiana de Ferro",
      "emoji": "🪓",
      "die": "1d12",
      "stat": "str_",
      "two_handed": true,
      "icon": "assets/itens/machado_orc_obsidiana_ferro.png",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "corrosion_max": 1,
      "corrosao_resistente": 0,
      "corrosao_niveis_penalidade": 1,
      "material": "metal",
      "crit_nat20_multiplier": 3,
      "categoria": "cortante",
      "damage_bonus": 1,
      "descricao": "Machado de Guerra Órquico de Obsidiana de Ferro: 1d12 de dano cortante, usando Força. Requer as duas mãos. 20 natural: dano multiplicado por 3. Variante não mágica de Obsidiana de Ferro; +1 de dano. Material frágil contra corrosão: o primeiro golpe corrosivo destrói a arma."
    },
    {
      "id": "maca_obsidiana_ferro",
      "name": "Maça de Obsidiana de Ferro",
      "emoji": "🔨",
      "die": "1d6",
      "stat": "str_",
      "icon": "assets/itens/maca_obsidiana_ferro.png",
      "allowed_classes": [
        "bard",
        "rogue",
        "paladin",
        "warrior"
      ],
      "corrosion_max": 1,
      "corrosao_resistente": 0,
      "corrosao_niveis_penalidade": 1,
      "material": "metal",
      "crit_nat20_multiplier": 3,
      "categoria": "contundente",
      "damage_bonus": 1,
      "descricao": "Maça de Obsidiana de Ferro: 1d6 de dano contundente, usando Força. 20 natural: dano multiplicado por 3. Variante não mágica de Obsidiana de Ferro; +1 de dano. Material frágil contra corrosão: o primeiro golpe corrosivo destrói a arma."
    },
    {
      "id": "maca_voto_guardiao_obsidiana_ferro",
      "name": "Maça do Voto Guardião de Obsidiana de Ferro",
      "emoji": "🙏",
      "die": "1d8",
      "stat": "str_",
      "icon": "assets/itens/maca_voto_guardiao_obsidiana_ferro.png",
      "allowed_classes": [
        "cleric"
      ],
      "corrosion_max": 1,
      "corrosao_resistente": 0,
      "corrosao_niveis_penalidade": 1,
      "material": "metal",
      "crit_nat20_multiplier": 3,
      "categoria": "contundente",
      "damage_bonus": 1,
      "magical": true,
      "voto_guardiao": true,
      "voto_guardiao_cooldown": 10,
      "descricao": "Maça do Voto Guardião de Obsidiana de Ferro: arma mágica exclusiva do Clérigo; 1d8 contundente + Força, crítico natural ×3, sem bônus mágico no acerto ou no dano. Súplica Vital: ao acertar, uma vez a cada 10 rodadas, cura 1d6 PV do Clérigo ou de um aliado vivo a até 2 casas; não ressuscita. Obsidiana de Ferro: +1 no dano; o primeiro golpe corrosivo destrói a arma."
    },
    {
      "id": "espada_juramento_inquebrantavel_obsidiana_ferro",
      "name": "Espada do Juramento Inquebrantável de Obsidiana de Ferro",
      "emoji": "⚔️",
      "die": "1d8",
      "stat": "str_",
      "icon": "assets/itens/espada_juramento_inquebrantavel_obsidiana_ferro.png",
      "allowed_classes": [
        "paladin"
      ],
      "corrosion_max": 1,
      "corrosao_resistente": 0,
      "corrosao_niveis_penalidade": 1,
      "material": "metal",
      "crit_nat20_multiplier": 2,
      "crit_min_nat_roll": 19,
      "categoria": "cortante",
      "damage_bonus": 1,
      "magical": true,
      "protecao_juramento": true,
      "protecao_juramento_die": "1d6",
      "protecao_juramento_cooldown": 10,
      "descricao": "Espada do Juramento Inquebrantável de Obsidiana de Ferro: conserva 1d8 cortante + Força, crítico natural 19–20 ×2 e Proteção do Juramento (reação, reduz 1d6 do dano de ataque contra aliado vivo a até 3 casas; recarga 10 rodadas). Exclusiva do Paladino; +1 no dano; o primeiro golpe corrosivo destrói a arma."
    },
    {
      "id": "warhammer_obsidiana_ferro",
      "name": "Martelo de Guerra de Obsidiana de Ferro",
      "emoji": "🔨",
      "die": "1d8",
      "stat": "str_",
      "icon": "assets/itens/martelo_guerra_obsidiana_ferro.png",
      "allowed_classes": [
        "cleric",
        "paladin",
        "warrior"
      ],
      "corrosion_max": 1,
      "corrosao_resistente": 0,
      "corrosao_niveis_penalidade": 1,
      "material": "metal",
      "crit_nat20_multiplier": 3,
      "categoria": "contundente",
      "damage_bonus": 1,
      "descricao": "Martelo de Guerra de Obsidiana de Ferro: 1d8 de dano contundente, usando Força. 20 natural: dano multiplicado por 3. Variante não mágica de Obsidiana de Ferro; +1 de dano. Material frágil contra corrosão: o primeiro golpe corrosivo destrói a arma."
    },
    {
      "id": "mangual_obsidiana_ferro",
      "name": "Mangual de Obsidiana de Ferro",
      "emoji": "⚔️",
      "die": "1d8",
      "stat": "str_",
      "icon": "assets/itens/mangual_obsidiana_ferro.png",
      "allowed_classes": [
        "cleric",
        "paladin",
        "warrior"
      ],
      "corrosion_max": 1,
      "corrosao_resistente": 0,
      "corrosao_niveis_penalidade": 1,
      "material": "metal",
      "crit_nat20_multiplier": 2.5,
      "reach": "mangual",
      "categoria": "contundente",
      "damage_bonus": 1,
      "descricao": "Mangual de Obsidiana de Ferro: 1d8 de dano contundente, usando Força. Alcance: qualquer uma das 8 casas adjacentes, incluindo diagonais. 20 natural: dano multiplicado por 2.5. Variante não mágica de Obsidiana de Ferro; +1 de dano. Material frágil contra corrosão: o primeiro golpe corrosivo destrói a arma."
    },
    {
      "id": "marreta_obsidiana_ferro",
      "name": "Marreta de Obsidiana de Ferro",
      "emoji": "🔨",
      "die": "2d8",
      "stat": "str_",
      "two_handed": true,
      "icon": "assets/itens/marreta_obsidiana_ferro.png",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "corrosion_max": 1,
      "corrosao_resistente": 0,
      "corrosao_niveis_penalidade": 1,
      "material": "metal",
      "categoria": "contundente",
      "damage_bonus": 1,
      "ignora_reducao_dano": 1,
      "descricao": "Marreta de Obsidiana de Ferro: 2d8 de dano contundente, usando Força. Requer as duas mãos. Ignora 1 ponto total de redução de dano por golpe. Variante não mágica de Obsidiana de Ferro; +1 de dano. Material frágil contra corrosão: o primeiro golpe corrosivo destrói a arma."
    },
    {
      "id": "lanca_curta_obsidiana_ferro",
      "name": "Lança Curta de Obsidiana de Ferro",
      "emoji": "🔱",
      "die": "1d6",
      "stat": "str_",
      "icon": "assets/itens/lanca_curta_obsidiana_ferro.png",
      "allowed_classes": [
        "bard",
        "rogue",
        "paladin",
        "warrior"
      ],
      "corrosion_max": 1,
      "corrosao_resistente": 0,
      "corrosao_niveis_penalidade": 1,
      "material": "metal",
      "throw_range": 4,
      "categoria": "perfurante",
      "damage_bonus": 1,
      "descricao": "Lança Curta de Obsidiana de Ferro: 1d6 de dano perfurante, usando Força. Também pode ser arremessada até 4 casas. Variante não mágica de Obsidiana de Ferro; +1 de dano. Material frágil contra corrosão: o primeiro golpe corrosivo destrói a arma."
    },
    {
      "id": "lanca_obsidiana_ferro",
      "name": "Lança de Obsidiana de Ferro",
      "emoji": "🔱",
      "die": "1d8",
      "stat": "str_",
      "icon": "assets/itens/lanca_obsidiana_ferro.png",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "corrosion_max": 1,
      "corrosao_resistente": 0,
      "corrosao_niveis_penalidade": 1,
      "material": "metal",
      "reach": "lanca",
      "throw_range": 4,
      "categoria": "perfurante",
      "damage_bonus": 1,
      "descricao": "Lança de Obsidiana de Ferro: 1d8 de dano perfurante, usando Força. Alcance: 2 casas ortogonais à frente ou 1 casa diagonal adjacente. Também pode ser arremessada até 4 casas. Variante não mágica de Obsidiana de Ferro; +1 de dano. Material frágil contra corrosão: o primeiro golpe corrosivo destrói a arma."
    },
    {
      "id": "lanca_enorme_obsidiana_ferro",
      "name": "Lança Enorme de Obsidiana de Ferro",
      "emoji": "🔱",
      "die": "1d10",
      "stat": "str_",
      "two_handed": true,
      "icon": "assets/itens/lanca_enorme_obsidiana_ferro.png",
      "corrosion_max": 1,
      "corrosao_resistente": 0,
      "corrosao_niveis_penalidade": 1,
      "material": "metal",
      "reach": "lanca",
      "throw_range": 3,
      "categoria": "perfurante",
      "damage_bonus": 1,
      "descricao": "Lança Enorme de Obsidiana de Ferro: causa 1d10 perfurante + Força, alcança 2 casas em linha ortogonal ou 1 casa na diagonal e pode ser arremessada até 3 casas. Exige duas mãos de heróis; ogros conseguem empunhá-la com uma mão. Variante não mágica de Obsidiana de Ferro; +1 de dano. Material frágil contra corrosão: o primeiro golpe corrosivo destrói a arma."
    },
    {
      "id": "alabarda_obsidiana_ferro",
      "name": "Alabarda de Obsidiana de Ferro",
      "emoji": "🪓",
      "die": "1d10",
      "stat": "str_",
      "two_handed": true,
      "icon": "assets/itens/alabarda_obsidiana_ferro.png",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "corrosion_max": 1,
      "corrosao_resistente": 0,
      "corrosao_niveis_penalidade": 1,
      "material": "metal",
      "range": 2,
      "categoria": "perfurante",
      "damage_bonus": 1,
      "descricao": "Alabarda de Obsidiana de Ferro: 1d10 de dano perfurante, usando Força. Alcance: 2 casas em linha reta. Requer as duas mãos. Variante não mágica de Obsidiana de Ferro; +1 de dano. Material frágil contra corrosão: o primeiro golpe corrosivo destrói a arma."
    },
    {
      "id": "rapieira_do_dueto_obsidiana_ferro",
      "name": "Rapieira do Dueto de Obsidiana de Ferro",
      "emoji": "🗡️",
      "die": "1d6",
      "stat": "str_",
      "icon": "assets/itens/rapieira_duelista_obsidiana_ferro.png",
      "allowed_classes": [
        "bard"
      ],
      "corrosion_max": 1,
      "corrosao_resistente": 0,
      "corrosao_niveis_penalidade": 1,
      "material": "metal",
      "categoria": "perfurante",
      "damage_bonus": 1,
      "bardo_lira_counter_d4": true,
      "descricao": "Rapieira do Dueto de Obsidiana de Ferro: rapieira de uma mão que causa 1d6 perfurante usando Destreza. Enquanto a Lira estiver equipada na mão secundária e o Dueto Marcial estiver ativo, o primeiro contra-ataque gratuito do Bardo em cada rodada causa +1d4 de dano perfurante. Variante não mágica de Obsidiana de Ferro; +1 de dano. Material frágil contra corrosão: o primeiro golpe corrosivo destrói a arma."
    },
    {
      "id": "gancho_corrente_obsidiana_ferro",
      "name": "Gancho de Corrente de Obsidiana de Ferro",
      "emoji": "🪝",
      "die": "1d6",
      "stat": "dex",
      "icon": "assets/itens/gancho_corrente_obsidiana_ferro.png",
      "allowed_classes": [
        "bard",
        "rogue",
        "paladin",
        "warrior"
      ],
      "corrosion_max": 1,
      "corrosao_resistente": 0,
      "corrosao_niveis_penalidade": 1,
      "material": "metal",
      "range": 3,
      "chain_hook_range": 3,
      "chain_pull_distance": 2,
      "chain_pull_cooldown": 10,
      "chain_pull_save_dc": 13,
      "categoria": "perfurante",
      "damage_bonus": 1,
      "descricao": "Gancho de Corrente de Obsidiana de Ferro: causa 1d6 perfurante usando Destreza, alcança 3 casas em linha reta e exige linha de visão. Uma vez a cada 10 rodadas, ao acertar, o alvo testa Fortitude CD 13; se falhar, é puxado até 2 casas em direção ao portador. Obstáculos e criaturas bloqueiam o deslocamento; um alvo puxado para um abismo sofre a queda normal. Usável por Bardo, Ladino, Paladino e Guerreiro. Variante não mágica de Obsidiana de Ferro; +1 de dano. Material frágil contra corrosão: o primeiro golpe corrosivo destrói a arma."
    },
    {
      "id": "gancho_escorpiao_superior_obsidiana_ferro",
      "name": "Gancho do Escorpião Superior de Obsidiana de Ferro",
      "emoji": "🪝",
      "die": "1d6",
      "stat": "dex",
      "icon": "assets/itens/gancho_escorpiao_superior_obsidiana_ferro.png",
      "allowed_classes": [
        "bard",
        "rogue",
        "paladin",
        "warrior"
      ],
      "corrosion_max": 1,
      "corrosao_resistente": 0,
      "corrosao_niveis_penalidade": 1,
      "material": "metal",
      "range": 5,
      "chain_hook_range": 5,
      "chain_pull_distance": 3,
      "chain_pull_cooldown": 10,
      "chain_pull_save_dc": 13,
      "categoria": "perfurante",
      "damage_bonus": 1,
      "descricao": "Gancho do Escorpião Superior de Obsidiana de Ferro: causa 1d6 perfurante usando Destreza, alcança 5 casas em linha reta e exige linha de visão. Uma vez a cada 10 rodadas, ao acertar, o alvo testa Fortitude CD 13; se falhar, é puxado até 3 casas em direção ao portador. Obstáculos e criaturas bloqueiam o deslocamento; um alvo puxado para um abismo sofre a queda normal. Usável por Bardo, Ladino, Paladino e Guerreiro. Variante não mágica de Obsidiana de Ferro; +1 de dano. Material frágil contra corrosão: o primeiro golpe corrosivo destrói a arma."
    },
    {
      "id": "arco_curto_cedro_rubro",
      "name": "Arco Curto de Cedro Rubro",
      "emoji": "🏹",
      "die": "1d6",
      "stat": "dex",
      "icon": "assets/itens/arco_curto_cedro_rubro.png",
      "allowed_classes": [
        "bard",
        "rogue",
        "paladin",
        "warrior"
      ],
      "corrosion_max": 1,
      "corrosao_resistente": 0,
      "corrosao_niveis_penalidade": 1,
      "material": "madeira",
      "range": 6,
      "categoria": "perfurante",
      "damage_bonus": 1,
      "descricao": "Arco Curto de Cedro Rubro: 1d6 de dano perfurante, usando Destreza. Alcance: 6 casas em linha reta ou 3 na diagonal. Variante não mágica de Cedro Rubro; +1 de dano. Material frágil contra corrosão: o primeiro golpe corrosivo destrói a arma."
    },
    {
      "id": "arco_composto_curto_cedro_rubro",
      "name": "Arco Composto Curto de Cedro Rubro",
      "emoji": "🏹",
      "die": "1d8",
      "stat": "dex",
      "icon": "assets/itens/arco_composto_curto_cedro_rubro.png",
      "allowed_classes": [
        "bard",
        "rogue",
        "paladin",
        "warrior"
      ],
      "corrosion_max": 1,
      "corrosao_resistente": 0,
      "corrosao_niveis_penalidade": 1,
      "material": "madeira",
      "range": 6,
      "range_all_directions": true,
      "categoria": "perfurante",
      "damage_bonus": 1,
      "descricao": "Arco Composto Curto de Cedro Rubro: Arco composto curto não mágico, feito com camadas reforçadas de madeira, chifre e tendão. Causa 1d8 perfurante usando Destreza, alcança até 6 casas em qualquer direção, inclusive diagonais, ocupa só a mão principal (as flechas ficam equipadas na mão do escudo, então não se usa escudo) e aceita todos os tipos de flecha. Uso de Bardo, Ladino, Paladino e Guerreiro. Variante não mágica de Cedro Rubro; +1 de dano. Material frágil contra corrosão: o primeiro golpe corrosivo destrói a arma."
    },
    {
      "id": "longbow_cedro_rubro",
      "name": "Arco Longo de Cedro Rubro",
      "emoji": "🏹",
      "die": "1d8",
      "stat": "dex",
      "icon": "assets/itens/arco_longo_cedro_rubro.png",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "corrosion_max": 1,
      "corrosao_resistente": 0,
      "corrosao_niveis_penalidade": 1,
      "material": "madeira",
      "range": 10,
      "categoria": "perfurante",
      "damage_bonus": 1,
      "descricao": "Arco Longo de Cedro Rubro: 1d8 de dano perfurante, usando Destreza. Alcance: 10 casas em linha reta ou 5 na diagonal. Variante não mágica de Cedro Rubro; +1 de dano. Material frágil contra corrosão: o primeiro golpe corrosivo destrói a arma."
    },
    {
      "id": "arco_composto_longo_cedro_rubro",
      "name": "Arco Composto Longo de Cedro Rubro",
      "emoji": "🏹",
      "die": "1d10",
      "stat": "dex",
      "icon": "assets/itens/arco_composto_longo_cedro_rubro.png",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "corrosion_max": 1,
      "corrosao_resistente": 0,
      "corrosao_niveis_penalidade": 1,
      "material": "madeira",
      "range": 10,
      "range_all_directions": true,
      "categoria": "perfurante",
      "damage_bonus": 1,
      "descricao": "Arco Composto Longo de Cedro Rubro: Arco composto longo não mágico, de grande porte, feito com camadas reforçadas de madeira, chifre e tendão. Causa 1d10 perfurante usando Destreza, alcança até 10 casas em qualquer direção, inclusive diagonais, ocupa só a mão principal (as flechas ficam equipadas na mão do escudo, então não se usa escudo) e aceita todos os tipos de flecha. Uso de Paladino e Guerreiro. Variante não mágica de Cedro Rubro; +1 de dano. Material frágil contra corrosão: o primeiro golpe corrosivo destrói a arma."
    },
    {
      "id": "arco_bruto_combatente_cedro_rubro",
      "name": "Arco Bruto do Combatente de Cedro Rubro",
      "emoji": "🏹",
      "die": "1d10",
      "stat": "dex",
      "icon": "assets/itens/arco_bruto_combatente_cedro_rubro.png",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "corrosion_max": 1,
      "corrosao_resistente": 0,
      "corrosao_niveis_penalidade": 1,
      "material": "madeira",
      "range": 10,
      "range_all_directions": true,
      "add_strength_to_damage": true,
      "categoria": "perfurante",
      "damage_bonus": 1,
      "descricao": "Arco Bruto do Combatente de Cedro Rubro: arco longo composto mundano, de madeira negra grossa e entalhes de guerra. Causa 1d10 perfurante; usa apenas Destreza no acerto e soma os modificadores de Destreza e Força ao dano. Alcance de 10 casas em qualquer direção, inclusive diagonais; ocupa só a mão principal (as flechas ficam equipadas na mão do escudo, então não se usa escudo) e aceita todos os tipos de flecha. Uso exclusivo de Paladino e Guerreiro. Variante não mágica de Cedro Rubro; +1 de dano. Material frágil contra corrosão: o primeiro golpe corrosivo destrói a arma."
    },
    {
      "id": "hand_crossbow_cedro_rubro",
      "name": "Besta de Mão de Cedro Rubro",
      "emoji": "🏹",
      "die": "1d4",
      "stat": "dex",
      "icon": "assets/itens/besta_mao_cedro_rubro.png",
      "corrosion_max": 1,
      "corrosao_resistente": 0,
      "corrosao_niveis_penalidade": 1,
      "material": "madeira",
      "range": 4,
      "categoria": "perfurante",
      "damage_bonus": 1,
      "descricao": "Besta de Mão de Cedro Rubro: 1d4 de dano perfurante, usando Destreza. Alcance: 4 casas em linha reta. Variante não mágica de Cedro Rubro; +1 de dano. Material frágil contra corrosão: o primeiro golpe corrosivo destrói a arma."
    },
    {
      "id": "besta_duelista_cedro_rubro",
      "name": "Besta do Duelista de Cedro Rubro",
      "emoji": "🏹",
      "die": "1d6",
      "stat": "dex",
      "icon": "assets/itens/besta_duelista_cedro_rubro.png",
      "corrosion_max": 1,
      "corrosao_resistente": 0,
      "corrosao_niveis_penalidade": 1,
      "material": "madeira",
      "range": 4,
      "categoria": "perfurante",
      "damage_bonus": 1,
      "descricao": "Besta do Duelista de Cedro Rubro: arma de uma mão que causa 1d6 de dano perfurante usando Destreza, com alcance de 4 casas em linha reta ortogonal. Aceita todos os tipos de virote, pode ser usada por personagens de qualquer classe e é compatível com a especialização Disparo Duplo quando pareada com outra Besta de Mão ou Besta do Duelista. Variante não mágica de Cedro Rubro; +1 de dano. Material frágil contra corrosão: o primeiro golpe corrosivo destrói a arma."
    },
    {
      "id": "besta_cedro_rubro",
      "name": "Besta de Cedro Rubro",
      "emoji": "🏹",
      "die": "1d8",
      "stat": "dex",
      "icon": "assets/itens/besta_cedro_rubro.png",
      "allowed_classes": [
        "cleric",
        "rogue",
        "bard",
        "paladin",
        "warrior"
      ],
      "corrosion_max": 1,
      "corrosao_resistente": 0,
      "corrosao_niveis_penalidade": 1,
      "material": "madeira",
      "range": 8,
      "categoria": "perfurante",
      "damage_bonus": 1,
      "descricao": "Besta de Cedro Rubro: 1d8 de dano perfurante, usando Destreza. Alcance: 8 casas em linha reta. Variante não mágica de Cedro Rubro; +1 de dano. Material frágil contra corrosão: o primeiro golpe corrosivo destrói a arma."
    },
    {
      "id": "besta_pesada_cedro_rubro",
      "name": "Besta Pesada de Cedro Rubro",
      "emoji": "🏹",
      "die": "1d10",
      "stat": "dex",
      "two_handed": true,
      "icon": "assets/itens/besta_pesada_cedro_rubro.png",
      "allowed_classes": [
        "warrior",
        "paladin",
        "cleric",
        "rogue"
      ],
      "corrosion_max": 1,
      "corrosao_resistente": 0,
      "corrosao_niveis_penalidade": 1,
      "material": "madeira",
      "range": 12,
      "categoria": "perfurante",
      "damage_bonus": 1,
      "descricao": "Besta Pesada de Cedro Rubro: causa 1d10 perfurante usando Destreza, tem alcance de 12 casas em linha reta ortogonal, exige duas mãos e aceita todos os tipos de virote. Uso exclusivo de Guerreiro, Paladino, Clérigo e Ladino. Variante não mágica de Cedro Rubro; +1 de dano. Material frágil contra corrosão: o primeiro golpe corrosivo destrói a arma."
    },
    {
      "id": "besta_repetidora_patrulha_cedro_rubro",
      "name": "Besta Repetidora de Patrulha de Cedro Rubro",
      "emoji": "🏹",
      "die": "1d6",
      "stat": "dex",
      "two_handed": true,
      "icon": "assets/itens/besta_repetidora_patrulha_cedro_rubro.png",
      "allowed_classes": [
        "warrior",
        "paladin",
        "bard",
        "rogue"
      ],
      "corrosion_max": 1,
      "corrosao_resistente": 0,
      "corrosao_niveis_penalidade": 1,
      "material": "madeira",
      "range": 6,
      "repeating_crossbow": true,
      "repeating_crossbow_cooldown": 10,
      "categoria": "perfurante",
      "damage_bonus": 1,
      "descricao": "Besta Repetidora de Patrulha de Cedro Rubro: causa 1d6 perfurante usando Destreza, tem alcance de 6 casas em linha reta ortogonal, exige duas mãos e aceita todos os tipos de virote. Uma vez a cada 10 rodadas, como ação principal, pode disparar dois virotes contra o mesmo alvo com ataques separados; requer dois virotes disponíveis. Uso de Guerreiro, Paladino, Bardo e Ladino. Variante não mágica de Cedro Rubro; +1 de dano. Material frágil contra corrosão: o primeiro golpe corrosivo destrói a arma."
    },
    {
      "id": "besta_repetidora_guerra_cedro_rubro",
      "name": "Besta Repetidora de Guerra de Cedro Rubro",
      "emoji": "🏹",
      "die": "1d8",
      "stat": "dex",
      "two_handed": true,
      "icon": "assets/itens/besta_repetidora_guerra_cedro_rubro.png",
      "allowed_classes": [
        "warrior",
        "paladin",
        "bard",
        "rogue"
      ],
      "corrosion_max": 1,
      "corrosao_resistente": 0,
      "corrosao_niveis_penalidade": 1,
      "material": "madeira",
      "range": 8,
      "repeating_crossbow": true,
      "repeating_crossbow_cooldown": 10,
      "categoria": "perfurante",
      "damage_bonus": 1,
      "descricao": "Besta Repetidora de Guerra de Cedro Rubro: causa 1d8 perfurante usando Destreza, tem alcance de 8 casas em linha reta ortogonal, exige duas mãos e aceita todos os tipos de virote. Uma vez a cada 10 rodadas, como ação principal, pode disparar dois virotes contra o mesmo alvo com ataques separados; requer dois virotes disponíveis. Uso de Guerreiro, Paladino, Bardo e Ladino. Variante não mágica de Cedro Rubro; +1 de dano. Material frágil contra corrosão: o primeiro golpe corrosivo destrói a arma."
    },
    {
      "id": "dagger_liga_titanio",
      "name": "Adaga de Liga de Titânio",
      "emoji": "🗡️",
      "die": "1d4",
      "stat": "str_",
      "finesse": true,
      "off_hand_weapon": true,
      "icon": "assets/itens/adaga_liga_titanio.png",
      "corrosao_resistente": 2,
      "corrosao_niveis_penalidade": 3,
      "material": "metal",
      "throw_range": 3,
      "categoria": "perfurante",
      "descricao": "Adaga de Liga de Titânio: 1d4 de dano perfurante, usando Força ou Destreza. Também pode ser arremessada até 3 casas. Pode ser usada na mão secundária para um ataque extra, substituindo o escudo. Variante mundana de Liga de Titânio, sem bônus adicional de ataque ou dano. Tolera 2 níveis de corrosão sem penalidade; os três níveis seguintes aplicam as penalidades normais e o próximo nível destrói a arma."
    },
    {
      "id": "shortsword_liga_titanio",
      "name": "Espada Curta de Liga de Titânio",
      "emoji": "⚔️",
      "die": "1d6",
      "stat": "str_",
      "icon": "assets/itens/espada_curta_liga_titanio.png",
      "allowed_classes": [
        "bard",
        "rogue",
        "paladin",
        "warrior"
      ],
      "corrosao_resistente": 2,
      "corrosao_niveis_penalidade": 3,
      "material": "metal",
      "crit_min_nat_roll": 19,
      "categoria": "cortante",
      "descricao": "Espada Curta de Liga de Titânio: 1d6 de dano cortante, usando Força. Crítico natural com 19–20. Variante mundana de Liga de Titânio, sem bônus adicional de ataque ou dano. Tolera 2 níveis de corrosão sem penalidade; os três níveis seguintes aplicam as penalidades normais e o próximo nível destrói a arma."
    },
    {
      "id": "sword_liga_titanio",
      "name": "Espada Curta Serrilhada de Liga de Titânio",
      "emoji": "⚔️",
      "die": "1d6",
      "stat": "str_",
      "icon": "assets/itens/sword_liga_titanio.png",
      "corrosion_max": 4,
      "corrosao_resistente": 2,
      "corrosao_niveis_penalidade": 1,
      "material": "metal",
      "categoria": "cortante",
      "descricao": "Espada Curta Serrilhada de Liga de Titânio: 1d6 cortante usando Força, +2 de dano. Crítico apenas no 20 natural. Tolera 2 níveis de corrosão sem penalidade; no nível 3 sofre -2 no acerto e no dano; no nível 4 é destruída."
    },
    {
      "id": "longsword_liga_titanio",
      "name": "Espada Longa de Liga de Titânio",
      "emoji": "⚔️",
      "die": "1d8",
      "stat": "str_",
      "icon": "assets/itens/espada_longa_liga_titanio.png",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "corrosao_resistente": 2,
      "corrosao_niveis_penalidade": 3,
      "material": "metal",
      "crit_min_nat_roll": 19,
      "categoria": "cortante",
      "descricao": "Espada Longa de Liga de Titânio: 1d8 de dano cortante, usando Força. Crítico natural com 19–20. Variante mundana de Liga de Titânio, sem bônus adicional de ataque ou dano. Tolera 2 níveis de corrosão sem penalidade; os três níveis seguintes aplicam as penalidades normais e o próximo nível destrói a arma."
    },
    {
      "id": "bastsword_liga_titanio",
      "name": "Espada Bastarda de Liga de Titânio",
      "emoji": "⚔️",
      "die": "1d10",
      "stat": "str_",
      "icon": "assets/itens/espada_bastarda_liga_titanio.png",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "corrosao_resistente": 2,
      "corrosao_niveis_penalidade": 3,
      "material": "metal",
      "crit_min_nat_roll": 19,
      "categoria": "cortante",
      "descricao": "Espada Bastarda de Liga de Titânio: 1d10 de dano cortante, usando Força. Crítico natural com 19–20. Variante mundana de Liga de Titânio, sem bônus adicional de ataque ou dano. Tolera 2 níveis de corrosão sem penalidade; os três níveis seguintes aplicam as penalidades normais e o próximo nível destrói a arma."
    },
    {
      "id": "espada2m_liga_titanio",
      "name": "Espada de 2 Mãos de Liga de Titânio",
      "emoji": "⚔️",
      "die": "2d6",
      "stat": "str_",
      "two_handed": true,
      "icon": "assets/itens/espada_2m_liga_titanio.png",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "corrosao_resistente": 2,
      "corrosao_niveis_penalidade": 3,
      "material": "metal",
      "crit_min_nat_roll": 19,
      "categoria": "cortante",
      "descricao": "Espada de 2 Mãos de Liga de Titânio: 2d6 de dano cortante, usando Força. Requer as duas mãos. Crítico natural com 19–20. Variante mundana de Liga de Titânio, sem bônus adicional de ataque ou dano. Tolera 2 níveis de corrosão sem penalidade; os três níveis seguintes aplicam as penalidades normais e o próximo nível destrói a arma."
    },
    {
      "id": "machado_basico_liga_titanio",
      "name": "Machado de Liga de Titânio",
      "emoji": "🪓",
      "die": "1d6",
      "stat": "str_",
      "icon": "assets/itens/machado_liga_titanio.png",
      "allowed_classes": [
        "warrior",
        "rogue",
        "cleric",
        "ranger",
        "paladin"
      ],
      "corrosao_resistente": 2,
      "corrosao_niveis_penalidade": 3,
      "material": "metal",
      "throw_range": 2,
      "categoria": "cortante",
      "granted_ability": "arremesso_bruto",
      "descricao": "Machado de Liga de Titânio: 1d6 de dano cortante, usando Força. Também pode ser arremessada até 2 casas. Qualidade Arremesso Bruto: ao atacar à distância com esta arma arremessada, usa Força no acerto e no dano. Variante mundana de Liga de Titânio, sem bônus adicional de ataque ou dano. Tolera 2 níveis de corrosão sem penalidade; os três níveis seguintes aplicam as penalidades normais e o próximo nível destrói a arma."
    },
    {
      "id": "machadinha_arremesso_ana_liga_titanio",
      "name": "Machadinha de Arremesso Anã de Liga de Titânio",
      "emoji": "🪓",
      "die": "1d6",
      "stat": "str_",
      "off_hand_weapon": true,
      "icon": "assets/itens/machadinha_arremesso_ana_liga_titanio.png",
      "allowed_classes": [
        "warrior"
      ],
      "off_hand_forca": true,
      "off_hand_stat": "str_",
      "throw_nat1_damage_levels": 2,
      "corrosion_max": 3,
      "corrosao_resistente": 2,
      "corrosao_niveis_penalidade": 3,
      "material": "metal",
      "throw_range": 3,
      "categoria": "cortante",
      "granted_ability": "arremesso_bruto",
      "descricao": "Machadinha de Arremesso Anã de Liga de Titânio: 1d6 de dano cortante, usando Força. Também pode ser arremessada até 3 casas. Qualidade Arremesso Bruto: ao atacar à distância com esta arma arremessada, usa Força no acerto e no dano. Pode ser usada na mão secundária para um ataque extra, substituindo o escudo. O ataque usa Força. Variante mundana de Liga de Titânio, sem bônus adicional de ataque ou dano. Tolera 2 níveis de corrosão sem penalidade; os três níveis seguintes aplicam as penalidades normais e o próximo nível destrói a arma."
    },
    {
      "id": "machado_duplo_liga_titanio",
      "name": "Machado Duplo de Liga de Titânio",
      "emoji": "🪓",
      "die": "1d10",
      "stat": "str_",
      "icon": "assets/itens/machado_duplo_liga_titanio.png",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "corrosao_resistente": 2,
      "corrosao_niveis_penalidade": 3,
      "material": "metal",
      "extra_attack_on_crit_min_nat": 19,
      "categoria": "cortante",
      "descricao": "Machado Duplo de Liga de Titânio: 1d10 de dano cortante, usando Força. 19 natural: faz um ataque adicional. Variante mundana de Liga de Titânio, sem bônus adicional de ataque ou dano. Tolera 2 níveis de corrosão sem penalidade; os três níveis seguintes aplicam as penalidades normais e o próximo nível destrói a arma."
    },
    {
      "id": "machado_orc_liga_titanio",
      "name": "Machado de Guerra Órquico de Liga de Titânio",
      "emoji": "🪓",
      "die": "1d12",
      "stat": "str_",
      "two_handed": true,
      "icon": "assets/itens/machado_orc_liga_titanio.png",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "corrosao_resistente": 2,
      "corrosao_niveis_penalidade": 3,
      "material": "metal",
      "crit_nat20_multiplier": 3,
      "categoria": "cortante",
      "descricao": "Machado de Guerra Órquico de Liga de Titânio: 1d12 de dano cortante, usando Força. Requer as duas mãos. 20 natural: dano multiplicado por 3. Variante mundana de Liga de Titânio, sem bônus adicional de ataque ou dano. Tolera 2 níveis de corrosão sem penalidade; os três níveis seguintes aplicam as penalidades normais e o próximo nível destrói a arma."
    },
    {
      "id": "maca_liga_titanio",
      "name": "Maça de Liga de Titânio",
      "emoji": "🔨",
      "die": "1d6",
      "stat": "str_",
      "icon": "assets/itens/maca_liga_titanio.png",
      "allowed_classes": [
        "bard",
        "rogue",
        "paladin",
        "warrior"
      ],
      "corrosao_resistente": 2,
      "corrosao_niveis_penalidade": 3,
      "material": "metal",
      "crit_nat20_multiplier": 3,
      "categoria": "contundente",
      "descricao": "Maça de Liga de Titânio: 1d6 de dano contundente, usando Força. 20 natural: dano multiplicado por 3. Variante mundana de Liga de Titânio, sem bônus adicional de ataque ou dano. Tolera 2 níveis de corrosão sem penalidade; os três níveis seguintes aplicam as penalidades normais e o próximo nível destrói a arma."
    },
    {
      "id": "maca_voto_guardiao_liga_titanio",
      "name": "Maça do Voto Guardião de Liga de Titânio",
      "emoji": "🙏",
      "die": "1d8",
      "stat": "str_",
      "icon": "assets/itens/maca_voto_guardiao_liga_titanio.png",
      "allowed_classes": [
        "cleric"
      ],
      "corrosao_resistente": 2,
      "corrosao_niveis_penalidade": 3,
      "material": "metal",
      "crit_nat20_multiplier": 3,
      "categoria": "contundente",
      "magical": true,
      "voto_guardiao": true,
      "voto_guardiao_cooldown": 10,
      "descricao": "Maça do Voto Guardião de Liga de Titânio: arma mágica exclusiva do Clérigo; 1d8 contundente + Força, crítico natural ×3, sem bônus mágico no acerto ou no dano. Súplica Vital: ao acertar, uma vez a cada 10 rodadas, cura 1d6 PV do Clérigo ou de um aliado vivo a até 2 casas; não ressuscita. Liga de Titânio: sem bônus ofensivo, N=2/M=3 contra corrosão."
    },
    {
      "id": "espada_juramento_inquebrantavel_liga_titanio",
      "name": "Espada do Juramento Inquebrantável de Liga de Titânio",
      "emoji": "⚔️",
      "die": "1d8",
      "stat": "str_",
      "icon": "assets/itens/espada_juramento_inquebrantavel_liga_titanio.png",
      "allowed_classes": [
        "paladin"
      ],
      "corrosao_resistente": 2,
      "corrosao_niveis_penalidade": 3,
      "material": "metal",
      "crit_nat20_multiplier": 2,
      "crit_min_nat_roll": 19,
      "categoria": "cortante",
      "magical": true,
      "protecao_juramento": true,
      "protecao_juramento_die": "1d6",
      "protecao_juramento_cooldown": 10,
      "descricao": "Espada do Juramento Inquebrantável de Liga de Titânio: conserva 1d8 cortante + Força, crítico natural 19–20 ×2 e Proteção do Juramento (reação, reduz 1d6 do dano de ataque contra aliado vivo a até 3 casas; recarga 10 rodadas). Exclusiva do Paladino; sem bônus ofensivo, N=2/M=3 contra corrosão."
    },
    {
      "id": "warhammer_liga_titanio",
      "name": "Martelo de Guerra de Liga de Titânio",
      "emoji": "🔨",
      "die": "1d8",
      "stat": "str_",
      "icon": "assets/itens/martelo_guerra_liga_titanio.png",
      "allowed_classes": [
        "cleric",
        "paladin",
        "warrior"
      ],
      "corrosao_resistente": 2,
      "corrosao_niveis_penalidade": 3,
      "material": "metal",
      "crit_nat20_multiplier": 3,
      "categoria": "contundente",
      "descricao": "Martelo de Guerra de Liga de Titânio: 1d8 de dano contundente, usando Força. 20 natural: dano multiplicado por 3. Variante mundana de Liga de Titânio, sem bônus adicional de ataque ou dano. Tolera 2 níveis de corrosão sem penalidade; os três níveis seguintes aplicam as penalidades normais e o próximo nível destrói a arma."
    },
    {
      "id": "mangual_liga_titanio",
      "name": "Mangual de Liga de Titânio",
      "emoji": "⚔️",
      "die": "1d8",
      "stat": "str_",
      "icon": "assets/itens/mangual_liga_titanio.png",
      "allowed_classes": [
        "cleric",
        "paladin",
        "warrior"
      ],
      "corrosao_resistente": 2,
      "corrosao_niveis_penalidade": 3,
      "material": "metal",
      "crit_nat20_multiplier": 2.5,
      "reach": "mangual",
      "categoria": "contundente",
      "descricao": "Mangual de Liga de Titânio: 1d8 de dano contundente, usando Força. Alcance: qualquer uma das 8 casas adjacentes, incluindo diagonais. 20 natural: dano multiplicado por 2.5. Variante mundana de Liga de Titânio, sem bônus adicional de ataque ou dano. Tolera 2 níveis de corrosão sem penalidade; os três níveis seguintes aplicam as penalidades normais e o próximo nível destrói a arma."
    },
    {
      "id": "marreta_liga_titanio",
      "name": "Marreta de Liga de Titânio",
      "emoji": "🔨",
      "die": "2d8",
      "stat": "str_",
      "two_handed": true,
      "icon": "assets/itens/marreta_liga_titanio.png",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "corrosao_resistente": 2,
      "corrosao_niveis_penalidade": 3,
      "material": "metal",
      "categoria": "contundente",
      "ignora_reducao_dano": 1,
      "descricao": "Marreta de Liga de Titânio: 2d8 de dano contundente, usando Força. Requer as duas mãos. Ignora 1 ponto total de redução de dano por golpe. Variante mundana de Liga de Titânio, sem bônus adicional de ataque ou dano. Tolera 2 níveis de corrosão sem penalidade; os três níveis seguintes aplicam as penalidades normais e o próximo nível destrói a arma."
    },
    {
      "id": "lanca_curta_liga_titanio",
      "name": "Lança Curta de Liga de Titânio",
      "emoji": "🔱",
      "die": "1d6",
      "stat": "str_",
      "icon": "assets/itens/lanca_curta_liga_titanio.png",
      "allowed_classes": [
        "bard",
        "rogue",
        "paladin",
        "warrior"
      ],
      "corrosao_resistente": 2,
      "corrosao_niveis_penalidade": 3,
      "material": "metal",
      "throw_range": 4,
      "categoria": "perfurante",
      "descricao": "Lança Curta de Liga de Titânio: 1d6 de dano perfurante, usando Força. Também pode ser arremessada até 4 casas. Variante mundana de Liga de Titânio, sem bônus adicional de ataque ou dano. Tolera 2 níveis de corrosão sem penalidade; os três níveis seguintes aplicam as penalidades normais e o próximo nível destrói a arma."
    },
    {
      "id": "lanca_liga_titanio",
      "name": "Lança de Liga de Titânio",
      "emoji": "🔱",
      "die": "1d8",
      "stat": "str_",
      "icon": "assets/itens/lanca_liga_titanio.png",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "corrosao_resistente": 2,
      "corrosao_niveis_penalidade": 3,
      "material": "metal",
      "reach": "lanca",
      "throw_range": 4,
      "categoria": "perfurante",
      "descricao": "Lança de Liga de Titânio: 1d8 de dano perfurante, usando Força. Alcance: 2 casas ortogonais à frente ou 1 casa diagonal adjacente. Também pode ser arremessada até 4 casas. Variante mundana de Liga de Titânio, sem bônus adicional de ataque ou dano. Tolera 2 níveis de corrosão sem penalidade; os três níveis seguintes aplicam as penalidades normais e o próximo nível destrói a arma."
    },
    {
      "id": "lanca_enorme_liga_titanio",
      "name": "Lança Enorme de Liga de Titânio",
      "emoji": "🔱",
      "die": "1d10",
      "stat": "str_",
      "two_handed": true,
      "icon": "assets/itens/lanca_enorme_liga_titanio.png",
      "corrosao_resistente": 2,
      "corrosao_niveis_penalidade": 3,
      "material": "metal",
      "reach": "lanca",
      "throw_range": 3,
      "categoria": "perfurante",
      "descricao": "Lança Enorme de Liga de Titânio: causa 1d10 perfurante + Força, alcança 2 casas em linha ortogonal ou 1 casa na diagonal e pode ser arremessada até 3 casas. Exige duas mãos de heróis; ogros conseguem empunhá-la com uma mão. Variante mundana de Liga de Titânio, sem bônus adicional de ataque ou dano. Tolera 2 níveis de corrosão sem penalidade; os três níveis seguintes aplicam as penalidades normais e o próximo nível destrói a arma."
    },
    {
      "id": "alabarda_liga_titanio",
      "name": "Alabarda de Liga de Titânio",
      "emoji": "🪓",
      "die": "1d10",
      "stat": "str_",
      "two_handed": true,
      "icon": "assets/itens/alabarda_liga_titanio.png",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "corrosao_resistente": 2,
      "corrosao_niveis_penalidade": 3,
      "material": "metal",
      "range": 2,
      "categoria": "perfurante",
      "descricao": "Alabarda de Liga de Titânio: 1d10 de dano perfurante, usando Força. Alcance: 2 casas em linha reta. Requer as duas mãos. Variante mundana de Liga de Titânio, sem bônus adicional de ataque ou dano. Tolera 2 níveis de corrosão sem penalidade; os três níveis seguintes aplicam as penalidades normais e o próximo nível destrói a arma."
    },
    {
      "id": "rapieira_do_dueto_liga_titanio",
      "name": "Rapieira do Dueto de Liga de Titânio",
      "emoji": "🗡️",
      "die": "1d6",
      "stat": "str_",
      "icon": "assets/itens/rapieira_duelista_liga_titanio.png",
      "allowed_classes": [
        "bard"
      ],
      "corrosao_resistente": 2,
      "corrosao_niveis_penalidade": 3,
      "material": "metal",
      "categoria": "perfurante",
      "bardo_lira_counter_d4": true,
      "descricao": "Rapieira do Dueto de Liga de Titânio: rapieira de uma mão que causa 1d6 perfurante usando Destreza. Enquanto a Lira estiver equipada na mão secundária e o Dueto Marcial estiver ativo, o primeiro contra-ataque gratuito do Bardo em cada rodada causa +1d4 de dano perfurante. Variante mundana de Liga de Titânio, sem bônus adicional de ataque ou dano. Tolera 2 níveis de corrosão sem penalidade; os três níveis seguintes aplicam as penalidades normais e o próximo nível destrói a arma."
    },
    {
      "id": "gancho_corrente_liga_titanio",
      "name": "Gancho de Corrente de Liga de Titânio",
      "emoji": "🪝",
      "die": "1d6",
      "stat": "dex",
      "icon": "assets/itens/gancho_corrente_liga_titanio.png",
      "allowed_classes": [
        "bard",
        "rogue",
        "paladin",
        "warrior"
      ],
      "corrosao_resistente": 2,
      "corrosao_niveis_penalidade": 3,
      "material": "metal",
      "range": 3,
      "chain_hook_range": 3,
      "chain_pull_distance": 2,
      "chain_pull_cooldown": 10,
      "chain_pull_save_dc": 13,
      "categoria": "perfurante",
      "descricao": "Gancho de Corrente de Liga de Titânio: causa 1d6 perfurante usando Destreza, alcança 3 casas em linha reta e exige linha de visão. Uma vez a cada 10 rodadas, ao acertar, o alvo testa Fortitude CD 13; se falhar, é puxado até 2 casas em direção ao portador. Obstáculos e criaturas bloqueiam o deslocamento; um alvo puxado para um abismo sofre a queda normal. Usável por Bardo, Ladino, Paladino e Guerreiro. Variante mundana de Liga de Titânio, sem bônus adicional de ataque ou dano. Tolera 2 níveis de corrosão sem penalidade; os três níveis seguintes aplicam as penalidades normais e o próximo nível destrói a arma."
    },
    {
      "id": "gancho_escorpiao_superior_liga_titanio",
      "name": "Gancho do Escorpião Superior de Liga de Titânio",
      "emoji": "🪝",
      "die": "1d6",
      "stat": "dex",
      "icon": "assets/itens/gancho_escorpiao_superior_liga_titanio.png",
      "allowed_classes": [
        "bard",
        "rogue",
        "paladin",
        "warrior"
      ],
      "corrosao_resistente": 2,
      "corrosao_niveis_penalidade": 3,
      "material": "metal",
      "range": 5,
      "chain_hook_range": 5,
      "chain_pull_distance": 3,
      "chain_pull_cooldown": 10,
      "chain_pull_save_dc": 13,
      "categoria": "perfurante",
      "descricao": "Gancho do Escorpião Superior de Liga de Titânio: causa 1d6 perfurante usando Destreza, alcança 5 casas em linha reta e exige linha de visão. Uma vez a cada 10 rodadas, ao acertar, o alvo testa Fortitude CD 13; se falhar, é puxado até 3 casas em direção ao portador. Obstáculos e criaturas bloqueiam o deslocamento; um alvo puxado para um abismo sofre a queda normal. Usável por Bardo, Ladino, Paladino e Guerreiro. Variante mundana de Liga de Titânio, sem bônus adicional de ataque ou dano. Tolera 2 níveis de corrosão sem penalidade; os três níveis seguintes aplicam as penalidades normais e o próximo nível destrói a arma."
    },
    {
      "id": "arco_curto_cerne_tita",
      "name": "Arco Curto de Cerne de Titã",
      "emoji": "🏹",
      "die": "1d6",
      "stat": "dex",
      "icon": "assets/itens/arco_curto_cerne_tita.png",
      "allowed_classes": [
        "bard",
        "rogue",
        "paladin",
        "warrior"
      ],
      "corrosao_resistente": 2,
      "corrosao_niveis_penalidade": 3,
      "material": "madeira",
      "range": 6,
      "categoria": "perfurante",
      "descricao": "Arco Curto de Cerne de Titã: 1d6 de dano perfurante, usando Destreza. Alcance: 6 casas em linha reta ou 3 na diagonal. Variante mundana de Cerne de Titã, sem bônus adicional de ataque ou dano. Tolera 2 níveis de corrosão sem penalidade; os três níveis seguintes aplicam as penalidades normais e o próximo nível destrói a arma."
    },
    {
      "id": "arco_composto_curto_cerne_tita",
      "name": "Arco Composto Curto de Cerne de Titã",
      "emoji": "🏹",
      "die": "1d8",
      "stat": "dex",
      "icon": "assets/itens/arco_composto_curto_cerne_tita.png",
      "allowed_classes": [
        "bard",
        "rogue",
        "paladin",
        "warrior"
      ],
      "corrosao_resistente": 2,
      "corrosao_niveis_penalidade": 3,
      "material": "madeira",
      "range": 6,
      "range_all_directions": true,
      "categoria": "perfurante",
      "descricao": "Arco Composto Curto de Cerne de Titã: Arco composto curto não mágico, feito com camadas reforçadas de madeira, chifre e tendão. Causa 1d8 perfurante usando Destreza, alcança até 6 casas em qualquer direção, inclusive diagonais, ocupa só a mão principal (as flechas ficam equipadas na mão do escudo, então não se usa escudo) e aceita todos os tipos de flecha. Uso de Bardo, Ladino, Paladino e Guerreiro. Variante mundana de Cerne de Titã, sem bônus adicional de ataque ou dano. Tolera 2 níveis de corrosão sem penalidade; os três níveis seguintes aplicam as penalidades normais e o próximo nível destrói a arma."
    },
    {
      "id": "longbow_cerne_tita",
      "name": "Arco Longo de Cerne de Titã",
      "emoji": "🏹",
      "die": "1d8",
      "stat": "dex",
      "icon": "assets/itens/arco_longo_cerne_tita.png",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "corrosao_resistente": 2,
      "corrosao_niveis_penalidade": 3,
      "material": "madeira",
      "range": 10,
      "categoria": "perfurante",
      "descricao": "Arco Longo de Cerne de Titã: 1d8 de dano perfurante, usando Destreza. Alcance: 10 casas em linha reta ou 5 na diagonal. Variante mundana de Cerne de Titã, sem bônus adicional de ataque ou dano. Tolera 2 níveis de corrosão sem penalidade; os três níveis seguintes aplicam as penalidades normais e o próximo nível destrói a arma."
    },
    {
      "id": "arco_composto_longo_cerne_tita",
      "name": "Arco Composto Longo de Cerne de Titã",
      "emoji": "🏹",
      "die": "1d10",
      "stat": "dex",
      "icon": "assets/itens/arco_composto_longo_cerne_tita.png",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "corrosao_resistente": 2,
      "corrosao_niveis_penalidade": 3,
      "material": "madeira",
      "range": 10,
      "range_all_directions": true,
      "categoria": "perfurante",
      "descricao": "Arco Composto Longo de Cerne de Titã: Arco composto longo não mágico, de grande porte, feito com camadas reforçadas de madeira, chifre e tendão. Causa 1d10 perfurante usando Destreza, alcança até 10 casas em qualquer direção, inclusive diagonais, ocupa só a mão principal (as flechas ficam equipadas na mão do escudo, então não se usa escudo) e aceita todos os tipos de flecha. Uso de Paladino e Guerreiro. Variante mundana de Cerne de Titã, sem bônus adicional de ataque ou dano. Tolera 2 níveis de corrosão sem penalidade; os três níveis seguintes aplicam as penalidades normais e o próximo nível destrói a arma."
    },
    {
      "id": "arco_bruto_combatente_cerne_tita",
      "name": "Arco Bruto do Combatente de Cerne de Titã",
      "emoji": "🏹",
      "die": "1d10",
      "stat": "dex",
      "icon": "assets/itens/arco_bruto_combatente_cerne_tita.png",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "corrosao_resistente": 2,
      "corrosao_niveis_penalidade": 3,
      "material": "madeira",
      "range": 10,
      "range_all_directions": true,
      "add_strength_to_damage": true,
      "categoria": "perfurante",
      "descricao": "Arco Bruto do Combatente de Cerne de Titã: arco longo composto mundano, de madeira negra grossa e entalhes de guerra. Causa 1d10 perfurante; usa apenas Destreza no acerto e soma os modificadores de Destreza e Força ao dano. Alcance de 10 casas em qualquer direção, inclusive diagonais; ocupa só a mão principal (as flechas ficam equipadas na mão do escudo, então não se usa escudo) e aceita todos os tipos de flecha. Uso exclusivo de Paladino e Guerreiro. Variante mundana de Cerne de Titã, sem bônus adicional de ataque ou dano. Tolera 2 níveis de corrosão sem penalidade; os três níveis seguintes aplicam as penalidades normais e o próximo nível destrói a arma."
    },
    {
      "id": "hand_crossbow_cerne_tita",
      "name": "Besta de Mão de Cerne de Titã",
      "emoji": "🏹",
      "die": "1d4",
      "stat": "dex",
      "icon": "assets/itens/besta_mao_cerne_tita.png",
      "corrosao_resistente": 2,
      "corrosao_niveis_penalidade": 3,
      "material": "madeira",
      "range": 4,
      "categoria": "perfurante",
      "descricao": "Besta de Mão de Cerne de Titã: 1d4 de dano perfurante, usando Destreza. Alcance: 4 casas em linha reta. Variante mundana de Cerne de Titã, sem bônus adicional de ataque ou dano. Tolera 2 níveis de corrosão sem penalidade; os três níveis seguintes aplicam as penalidades normais e o próximo nível destrói a arma."
    },
    {
      "id": "besta_duelista_cerne_tita",
      "name": "Besta do Duelista de Cerne de Titã",
      "emoji": "🏹",
      "die": "1d6",
      "stat": "dex",
      "icon": "assets/itens/besta_duelista_cerne_tita.png",
      "corrosao_resistente": 2,
      "corrosao_niveis_penalidade": 3,
      "material": "madeira",
      "range": 4,
      "categoria": "perfurante",
      "descricao": "Besta do Duelista de Cerne de Titã: arma de uma mão que causa 1d6 de dano perfurante usando Destreza, com alcance de 4 casas em linha reta ortogonal. Aceita todos os tipos de virote, pode ser usada por personagens de qualquer classe e é compatível com a especialização Disparo Duplo quando pareada com outra Besta de Mão ou Besta do Duelista. Variante mundana de Cerne de Titã, sem bônus adicional de ataque ou dano. Tolera 2 níveis de corrosão sem penalidade; os três níveis seguintes aplicam as penalidades normais e o próximo nível destrói a arma."
    },
    {
      "id": "besta_cerne_tita",
      "name": "Besta de Cerne de Titã",
      "emoji": "🏹",
      "die": "1d8",
      "stat": "dex",
      "icon": "assets/itens/besta_cerne_tita.png",
      "allowed_classes": [
        "cleric",
        "rogue",
        "bard",
        "paladin",
        "warrior"
      ],
      "corrosao_resistente": 2,
      "corrosao_niveis_penalidade": 3,
      "material": "madeira",
      "range": 8,
      "categoria": "perfurante",
      "descricao": "Besta de Cerne de Titã: 1d8 de dano perfurante, usando Destreza. Alcance: 8 casas em linha reta. Variante mundana de Cerne de Titã, sem bônus adicional de ataque ou dano. Tolera 2 níveis de corrosão sem penalidade; os três níveis seguintes aplicam as penalidades normais e o próximo nível destrói a arma."
    },
    {
      "id": "besta_pesada_cerne_tita",
      "name": "Besta Pesada de Cerne de Titã",
      "emoji": "🏹",
      "die": "1d10",
      "stat": "dex",
      "two_handed": true,
      "icon": "assets/itens/besta_pesada_cerne_tita.png",
      "allowed_classes": [
        "warrior",
        "paladin",
        "cleric",
        "rogue"
      ],
      "corrosao_resistente": 2,
      "corrosao_niveis_penalidade": 3,
      "material": "madeira",
      "range": 12,
      "categoria": "perfurante",
      "descricao": "Besta Pesada de Cerne de Titã: causa 1d10 perfurante usando Destreza, tem alcance de 12 casas em linha reta ortogonal, exige duas mãos e aceita todos os tipos de virote. Uso exclusivo de Guerreiro, Paladino, Clérigo e Ladino. Variante mundana de Cerne de Titã, sem bônus adicional de ataque ou dano. Tolera 2 níveis de corrosão sem penalidade; os três níveis seguintes aplicam as penalidades normais e o próximo nível destrói a arma."
    },
    {
      "id": "besta_repetidora_patrulha_cerne_tita",
      "name": "Besta Repetidora de Patrulha de Cerne de Titã",
      "emoji": "🏹",
      "die": "1d6",
      "stat": "dex",
      "two_handed": true,
      "icon": "assets/itens/besta_repetidora_patrulha_cerne_tita.png",
      "allowed_classes": [
        "warrior",
        "paladin",
        "bard",
        "rogue"
      ],
      "corrosao_resistente": 2,
      "corrosao_niveis_penalidade": 3,
      "material": "madeira",
      "range": 6,
      "repeating_crossbow": true,
      "repeating_crossbow_cooldown": 10,
      "categoria": "perfurante",
      "descricao": "Besta Repetidora de Patrulha de Cerne de Titã: causa 1d6 perfurante usando Destreza, tem alcance de 6 casas em linha reta ortogonal, exige duas mãos e aceita todos os tipos de virote. Uma vez a cada 10 rodadas, como ação principal, pode disparar dois virotes contra o mesmo alvo com ataques separados; requer dois virotes disponíveis. Uso de Guerreiro, Paladino, Bardo e Ladino. Variante mundana de Cerne de Titã, sem bônus adicional de ataque ou dano. Tolera 2 níveis de corrosão sem penalidade; os três níveis seguintes aplicam as penalidades normais e o próximo nível destrói a arma."
    },
    {
      "id": "besta_repetidora_guerra_cerne_tita",
      "name": "Besta Repetidora de Guerra de Cerne de Titã",
      "emoji": "🏹",
      "die": "1d8",
      "stat": "dex",
      "two_handed": true,
      "icon": "assets/itens/besta_repetidora_guerra_cerne_tita.png",
      "allowed_classes": [
        "warrior",
        "paladin",
        "bard",
        "rogue"
      ],
      "corrosao_resistente": 2,
      "corrosao_niveis_penalidade": 3,
      "material": "madeira",
      "range": 8,
      "repeating_crossbow": true,
      "repeating_crossbow_cooldown": 10,
      "categoria": "perfurante",
      "descricao": "Besta Repetidora de Guerra de Cerne de Titã: causa 1d8 perfurante usando Destreza, tem alcance de 8 casas em linha reta ortogonal, exige duas mãos e aceita todos os tipos de virote. Uma vez a cada 10 rodadas, como ação principal, pode disparar dois virotes contra o mesmo alvo com ataques separados; requer dois virotes disponíveis. Uso de Guerreiro, Paladino, Bardo e Ladino. Variante mundana de Cerne de Titã, sem bônus adicional de ataque ou dano. Tolera 2 níveis de corrosão sem penalidade; os três níveis seguintes aplicam as penalidades normais e o próximo nível destrói a arma."
    },
    {
      "id": "maca_voto_guardiao_prata",
      "name": "Maça do Voto Guardião de Prata",
      "emoji": "🙏",
      "die": "1d8",
      "stat": "str_",
      "icon": "assets/itens/maca_voto_guardiao_prata.png",
      "allowed_classes": [
        "cleric"
      ],
      "corrosion_max": 2,
      "crit_nat20_multiplier": 3,
      "categoria": "contundente",
      "magical": true,
      "voto_guardiao": true,
      "voto_guardiao_cooldown": 10,
      "corrosion_free_levels": 1,
      "silver": true,
      "descricao": "Maça do Voto Guardião de Prata: arma mágica exclusiva do Clérigo; 1d8 contundente + Força, crítico natural ×3, sem bônus mágico no acerto ou dano. Súplica Vital: ao acertar, uma vez a cada 10 rodadas, cura 1d6 PV do Clérigo ou de um aliado vivo a até 2 casas; não ressuscita. A prata fere criaturas resistentes a armas comuns, não penaliza no primeiro nível de corrosão e é destruída no segundo."
    },
    {
      "id": "lanca_enorme_magica",
      "name": "Lança Enorme Mágica +1",
      "emoji": "🔱",
      "die": "1d10",
      "stat": "str_",
      "two_handed": true,
      "icon": "assets/itens/lanca_enorme.png",
      "reach": "lanca",
      "throw_range": 3,
      "categoria": "perfurante",
      "atk_bonus": 1,
      "damage_bonus": 1,
      "magical": true,
      "descricao": "Lança Enorme: causa 1d10 perfurante + Força, alcança 2 casas em linha ortogonal ou 1 casa na diagonal e pode ser arremessada até 3 casas. Exige duas mãos de heróis; ogros conseguem empunhá-la com uma mão. Recebe um encantamento raro +1 no acerto e no dano."
    },
    {
      "id": "lanca_enorme_aco_damasco_magica",
      "name": "Lança Enorme de Aço Damasco Mágica +1",
      "emoji": "🔱",
      "die": "1d10",
      "stat": "str_",
      "two_handed": true,
      "icon": "assets/itens/lanca_enorme_aco_damasco.png",
      "corrosao_resistente": 1,
      "corrosao_niveis_penalidade": 2,
      "material": "metal",
      "reach": "lanca",
      "throw_range": 3,
      "categoria": "perfurante",
      "atk_bonus": 2,
      "damage_bonus": 1,
      "magical": true,
      "descricao": "Lança Enorme de Aço Damasco: causa 1d10 perfurante + Força, alcança 2 casas em linha ortogonal ou 1 casa na diagonal e pode ser arremessada até 3 casas. Exige duas mãos de heróis; ogros conseguem empunhá-la com uma mão. Variante não mágica de Aço Damasco; +1 no acerto, sem bônus de dano. O material tolera 1 nível de corrosão sem penalidade; os dois níveis seguintes aplicam as penalidades normais e o próximo nível destrói a arma. Recebe um encantamento raro +1 no acerto e no dano."
    },
    {
      "id": "lanca_enorme_obsidiana_ferro_magica",
      "name": "Lança Enorme de Obsidiana de Ferro Mágica +1",
      "emoji": "🔱",
      "die": "1d10",
      "stat": "str_",
      "two_handed": true,
      "icon": "assets/itens/lanca_enorme_obsidiana_ferro.png",
      "corrosion_max": 1,
      "corrosao_resistente": 0,
      "corrosao_niveis_penalidade": 1,
      "material": "metal",
      "reach": "lanca",
      "throw_range": 3,
      "categoria": "perfurante",
      "atk_bonus": 1,
      "damage_bonus": 2,
      "magical": true,
      "descricao": "Lança Enorme de Obsidiana de Ferro: causa 1d10 perfurante + Força, alcança 2 casas em linha ortogonal ou 1 casa na diagonal e pode ser arremessada até 3 casas. Exige duas mãos de heróis; ogros conseguem empunhá-la com uma mão. Variante não mágica de Obsidiana de Ferro; +1 de dano. Material frágil contra corrosão: o primeiro golpe corrosivo destrói a arma. Recebe um encantamento raro +1 no acerto e no dano."
    },
    {
      "id": "lanca_enorme_liga_titanio_magica",
      "name": "Lança Enorme de Liga de Titânio Mágica +1",
      "emoji": "🔱",
      "die": "1d10",
      "stat": "str_",
      "two_handed": true,
      "icon": "assets/itens/lanca_enorme_liga_titanio.png",
      "corrosao_resistente": 2,
      "corrosao_niveis_penalidade": 3,
      "material": "metal",
      "reach": "lanca",
      "throw_range": 3,
      "categoria": "perfurante",
      "atk_bonus": 1,
      "damage_bonus": 1,
      "magical": true,
      "descricao": "Lança Enorme de Liga de Titânio: causa 1d10 perfurante + Força, alcança 2 casas em linha ortogonal ou 1 casa na diagonal e pode ser arremessada até 3 casas. Exige duas mãos de heróis; ogros conseguem empunhá-la com uma mão. Variante mundana de Liga de Titânio, sem bônus adicional de ataque ou dano. Tolera 2 níveis de corrosão sem penalidade; os três níveis seguintes aplicam as penalidades normais e o próximo nível destrói a arma. Recebe um encantamento raro +1 no acerto e no dano."
    },
    {
      "id": "lanca_enorme_prata_magica",
      "name": "Lança Enorme de Prata Mágica +1",
      "emoji": "🔱",
      "die": "1d10",
      "stat": "str_",
      "two_handed": true,
      "icon": "assets/itens/lanca_enorme.png",
      "corrosion_max": 2,
      "reach": "lanca",
      "throw_range": 3,
      "categoria": "perfurante",
      "atk_bonus": 1,
      "damage_bonus": 1,
      "magical": true,
      "corrosion_free_levels": 1,
      "silver": true,
      "descricao": "Lança Enorme de Prata: 1d10 de dano perfurante, usando Força. Alcance: 2 casas ortogonais à frente ou 1 casa diagonal adjacente. Também pode ser arremessada até 3 casas. Requer as duas mãos. Prata: suporta 1 nível de corrosão sem penalidade e é destruída no segundo, podendo causar dano a inimigos resistentes a armas normais. Recebe um encantamento raro +1 no acerto e no dano."
    },
    {
      "id": "dagger_cristal_actus",
      "name": "Adaga de Cristal Actus",
      "emoji": "🗡️",
      "die": "1d4",
      "stat": "str_",
      "finesse": true,
      "off_hand_weapon": true,
      "icon": "assets/itens/dagger_cristal_actus.png",
      "material": "cristal_actus",
      "crit_min_nat_roll": 19,
      "throw_range": 3,
      "categoria": "perfurante",
      "descricao": "Adaga: 1d4 de dano perfurante, usando Força ou Destreza. Também pode ser arremessada até 3 casas. Pode ser usada na mão secundária para um ataque extra, substituindo o escudo. Crítico natural com 19–20. Cristal Actus: bordas de cristal quase transparente integradas ao metal; amplia a margem de ameaça de crítico em 1 ponto."
    },
    {
      "id": "chicote_cristal_actus",
      "name": "Chicote de Cristal Actus",
      "emoji": "🪢",
      "die": "1d4",
      "stat": "str_",
      "off_hand_weapon": true,
      "icon": "assets/itens/chicote_cristal_actus.png",
      "allowed_classes": [
        "bard",
        "rogue",
        "paladin",
        "warrior"
      ],
      "material": "cristal_actus",
      "crit_min_nat_roll": 19,
      "range": 2,
      "categoria": "cortante",
      "descricao": "Chicote: 1d4 de dano cortante, usando Força. Alcance: 2 casas em linha reta. Pode ser usada na mão secundária para um ataque extra, substituindo o escudo. Crítico natural com 19–20. Cristal Actus: bordas de cristal quase transparente integradas ao metal; amplia a margem de ameaça de crítico em 1 ponto."
    },
    {
      "id": "lanca_curta_cristal_actus",
      "name": "Lança Curta de Cristal Actus",
      "emoji": "🔱",
      "die": "1d6",
      "stat": "str_",
      "icon": "assets/itens/lanca_curta_cristal_actus.png",
      "allowed_classes": [
        "bard",
        "rogue",
        "paladin",
        "warrior"
      ],
      "material": "cristal_actus",
      "crit_min_nat_roll": 19,
      "throw_range": 4,
      "categoria": "perfurante",
      "descricao": "Lança Curta: 1d6 de dano perfurante, usando Força. Também pode ser arremessada até 4 casas. Crítico natural com 19–20. Cristal Actus: bordas de cristal quase transparente integradas ao metal; amplia a margem de ameaça de crítico em 1 ponto."
    },
    {
      "id": "shortsword_cristal_actus",
      "name": "Espada Curta de Cristal Actus",
      "emoji": "⚔️",
      "die": "1d6",
      "stat": "str_",
      "icon": "assets/itens/shortsword_cristal_actus.png",
      "allowed_classes": [
        "bard",
        "rogue",
        "paladin",
        "warrior"
      ],
      "material": "cristal_actus",
      "crit_min_nat_roll": 18,
      "categoria": "cortante",
      "descricao": "Espada Curta: 1d6 de dano cortante, usando Força. Crítico natural com 18–20. Cristal Actus: bordas de cristal quase transparente integradas ao metal; amplia a margem de ameaça de crítico em 1 ponto."
    },
    {
      "id": "sword_cristal_actus",
      "name": "Espada Curta de Ferro Serrilhado de Cristal Actus",
      "emoji": "⚔️",
      "die": "1d6",
      "stat": "str_",
      "icon": "assets/itens/sword_cristal_actus.png",
      "corrosion_max": 2,
      "corrosao_resistente": 0,
      "corrosao_niveis_penalidade": 1,
      "material": "cristal_actus",
      "crit_min_nat_roll": 19,
      "categoria": "cortante",
      "descricao": "Espada Curta de Ferro Serrilhado: 1d6 cortante usando Força, +2 de dano. Crítico natural com 19–20. Tolera 0 níveis de corrosão sem penalidade; no nível 1 sofre -2 no acerto e no dano; no nível 2 é destruída. Cristal Actus: bordas de cristal quase transparente integradas ao metal; amplia a margem de ameaça de crítico em 1 ponto."
    },
    {
      "id": "rapieira_do_dueto_cristal_actus",
      "name": "Rapieira do Dueto de Cristal Actus",
      "emoji": "🗡️",
      "die": "1d6",
      "stat": "str_",
      "icon": "assets/itens/rapieira_do_dueto_cristal_actus.png",
      "allowed_classes": [
        "bard"
      ],
      "material": "cristal_actus",
      "crit_min_nat_roll": 19,
      "categoria": "perfurante",
      "bardo_lira_counter_d4": true,
      "descricao": "Arma mundana exclusiva do Bardo: rapieira de uma mão que causa 1d6 perfurante usando Destreza. Enquanto a Lira estiver equipada na mão secundária e o Dueto Marcial estiver ativo, o primeiro contra-ataque gratuito do Bardo em cada rodada causa +1d4 de dano perfurante. Crítico natural com 19–20. Cristal Actus: bordas de cristal quase transparente integradas ao metal; amplia a margem de ameaça de crítico em 1 ponto."
    },
    {
      "id": "machado_basico_cristal_actus",
      "name": "Machado de Ferro de Cristal Actus",
      "emoji": "🪓",
      "die": "1d6",
      "stat": "str_",
      "icon": "assets/itens/machado_basico_cristal_actus.png",
      "allowed_classes": [
        "warrior",
        "rogue",
        "cleric",
        "ranger",
        "paladin"
      ],
      "material": "cristal_actus",
      "crit_min_nat_roll": 19,
      "throw_range": 2,
      "categoria": "cortante",
      "granted_ability": "arremesso_bruto",
      "descricao": "Machado de Ferro: 1d6 de dano cortante, usando Força. Também pode ser arremessada até 2 casas. Qualidade Arremesso Bruto: ao atacar à distância com esta arma arremessada, usa Força no acerto e no dano. Crítico natural com 19–20. Cristal Actus: bordas de cristal quase transparente integradas ao metal; amplia a margem de ameaça de crítico em 1 ponto."
    },
    {
      "id": "machadinha_arremesso_ana_cristal_actus",
      "name": "Machadinha de Arremesso Anã de Cristal Actus",
      "emoji": "🪓",
      "die": "1d6",
      "stat": "str_",
      "off_hand_weapon": true,
      "icon": "assets/itens/machadinha_arremesso_ana_cristal_actus.png",
      "allowed_classes": [
        "warrior"
      ],
      "off_hand_forca": true,
      "off_hand_stat": "str_",
      "throw_nat1_damage_levels": 2,
      "corrosion_max": 3,
      "material": "cristal_actus",
      "crit_min_nat_roll": 19,
      "throw_range": 3,
      "categoria": "cortante",
      "granted_ability": "arremesso_bruto",
      "descricao": "Machadinha de Arremesso Anã: 1d6 de dano cortante, usando Força. Também pode ser arremessada até 3 casas. Qualidade Arremesso Bruto: ao atacar à distância com esta arma arremessada, usa Força no acerto e no dano. Pode ser usada na mão secundária para um ataque extra, substituindo o escudo. O ataque usa Força. Crítico natural com 19–20. Cristal Actus: bordas de cristal quase transparente integradas ao metal; amplia a margem de ameaça de crítico em 1 ponto."
    },
    {
      "id": "lanca_cristal_actus",
      "name": "Lança de Cristal Actus",
      "emoji": "🔱",
      "die": "1d8",
      "stat": "str_",
      "icon": "assets/itens/lanca_cristal_actus.png",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "material": "cristal_actus",
      "crit_min_nat_roll": 19,
      "reach": "lanca",
      "throw_range": 4,
      "categoria": "perfurante",
      "descricao": "Lança: 1d8 de dano perfurante, usando Força. Alcance: 2 casas ortogonais à frente ou 1 casa diagonal adjacente. Também pode ser arremessada até 4 casas. Crítico natural com 19–20. Cristal Actus: bordas de cristal quase transparente integradas ao metal; amplia a margem de ameaça de crítico em 1 ponto."
    },
    {
      "id": "lanca_enorme_cristal_actus",
      "name": "Lança Enorme de Cristal Actus",
      "emoji": "🔱",
      "die": "1d10",
      "stat": "str_",
      "two_handed": true,
      "icon": "assets/itens/lanca_enorme_cristal_actus.png",
      "material": "cristal_actus",
      "crit_min_nat_roll": 19,
      "reach": "lanca",
      "throw_range": 3,
      "categoria": "perfurante",
      "descricao": "Lança Enorme: causa 1d10 perfurante + Força, alcança 2 casas em linha ortogonal ou 1 casa na diagonal e pode ser arremessada até 3 casas. Exige duas mãos de heróis; ogros conseguem empunhá-la com uma mão. Crítico natural com 19–20. Cristal Actus: bordas de cristal quase transparente integradas ao metal; amplia a margem de ameaça de crítico em 1 ponto."
    },
    {
      "id": "longsword_cristal_actus",
      "name": "Espada Longa de Cristal Actus",
      "emoji": "⚔️",
      "die": "1d8",
      "stat": "str_",
      "icon": "assets/itens/longsword_cristal_actus.png",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "material": "cristal_actus",
      "crit_min_nat_roll": 18,
      "categoria": "cortante",
      "descricao": "Espada Longa: 1d8 de dano cortante, usando Força. Crítico natural com 18–20. Cristal Actus: bordas de cristal quase transparente integradas ao metal; amplia a margem de ameaça de crítico em 1 ponto."
    },
    {
      "id": "gancho_corrente_cristal_actus",
      "name": "Gancho de Corrente de Cristal Actus",
      "emoji": "🪝",
      "die": "1d6",
      "stat": "dex",
      "icon": "assets/itens/gancho_corrente_cristal_actus.png",
      "allowed_classes": [
        "bard",
        "rogue",
        "paladin",
        "warrior"
      ],
      "material": "cristal_actus",
      "crit_min_nat_roll": 19,
      "range": 3,
      "chain_hook_range": 3,
      "chain_pull_distance": 2,
      "chain_pull_cooldown": 10,
      "chain_pull_save_dc": 13,
      "categoria": "perfurante",
      "descricao": "Gancho de Corrente mundano: causa 1d6 perfurante usando Destreza, alcança 3 casas em linha reta e exige linha de visão. Uma vez a cada 10 rodadas, ao acertar, o alvo testa Fortitude CD 13; se falhar, é puxado até 2 casas em direção ao portador. Obstáculos e criaturas bloqueiam o deslocamento; um alvo puxado para um abismo sofre a queda normal. Usável por Bardo, Ladino, Paladino e Guerreiro. Crítico natural com 19–20. Cristal Actus: bordas de cristal quase transparente integradas ao metal; amplia a margem de ameaça de crítico em 1 ponto."
    },
    {
      "id": "gancho_escorpiao_superior_cristal_actus",
      "name": "Gancho do Escorpião Superior de Cristal Actus",
      "emoji": "🪝",
      "die": "1d6",
      "stat": "dex",
      "icon": "assets/itens/gancho_escorpiao_superior_cristal_actus.png",
      "allowed_classes": [
        "bard",
        "rogue",
        "paladin",
        "warrior"
      ],
      "material": "cristal_actus",
      "crit_min_nat_roll": 19,
      "range": 5,
      "chain_hook_range": 5,
      "chain_pull_distance": 3,
      "chain_pull_cooldown": 10,
      "chain_pull_save_dc": 13,
      "categoria": "perfurante",
      "descricao": "Gancho do Escorpião Superior mundano: causa 1d6 perfurante usando Destreza, alcança 5 casas em linha reta e exige linha de visão. Uma vez a cada 10 rodadas, ao acertar, o alvo testa Fortitude CD 13; se falhar, é puxado até 3 casas em direção ao portador. Obstáculos e criaturas bloqueiam o deslocamento; um alvo puxado para um abismo sofre a queda normal. Usável por Bardo, Ladino, Paladino e Guerreiro. Crítico natural com 19–20. Cristal Actus: bordas de cristal quase transparente integradas ao metal; amplia a margem de ameaça de crítico em 1 ponto."
    },
    {
      "id": "machado_duplo_cristal_actus",
      "name": "Machado Duplo de Cristal Actus",
      "emoji": "🪓",
      "die": "1d10",
      "stat": "str_",
      "icon": "assets/itens/machado_duplo_cristal_actus.png",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "material": "cristal_actus",
      "crit_min_nat_roll": 19,
      "extra_attack_on_crit_min_nat": 19,
      "categoria": "cortante",
      "descricao": "Machado Duplo: 1d10 de dano cortante, usando Força. 19 natural: faz um ataque adicional. Crítico natural com 19–20. Cristal Actus: bordas de cristal quase transparente integradas ao metal; amplia a margem de ameaça de crítico em 1 ponto."
    },
    {
      "id": "bastsword_cristal_actus",
      "name": "Espada Bastarda de Cristal Actus",
      "emoji": "⚔️",
      "die": "1d10",
      "stat": "str_",
      "icon": "assets/itens/bastsword_cristal_actus.png",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "material": "cristal_actus",
      "crit_min_nat_roll": 18,
      "categoria": "cortante",
      "descricao": "Espada Bastarda: 1d10 de dano cortante, usando Força. Crítico natural com 18–20. Cristal Actus: bordas de cristal quase transparente integradas ao metal; amplia a margem de ameaça de crítico em 1 ponto."
    },
    {
      "id": "machado_orc_cristal_actus",
      "name": "Machado de Guerra Órquico de Cristal Actus",
      "emoji": "🪓",
      "die": "1d12",
      "stat": "str_",
      "two_handed": true,
      "icon": "assets/itens/machado_orc_cristal_actus.png",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "material": "cristal_actus",
      "crit_nat20_multiplier": 3,
      "crit_min_nat_roll": 19,
      "categoria": "cortante",
      "descricao": "Machado de Guerra Órquico: 1d12 de dano cortante, usando Força. Requer as duas mãos. Crítico natural com 19–20: dano multiplicado por 3. Cristal Actus: bordas de cristal quase transparente integradas ao metal; amplia a margem de ameaça de crítico em 1 ponto."
    },
    {
      "id": "alabarda_cristal_actus",
      "name": "Alabarda de Cristal Actus",
      "emoji": "🪓",
      "die": "1d10",
      "stat": "str_",
      "two_handed": true,
      "icon": "assets/itens/alabarda_cristal_actus.png",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "material": "cristal_actus",
      "crit_min_nat_roll": 19,
      "range": 2,
      "categoria": "perfurante",
      "descricao": "Alabarda: 1d10 de dano perfurante, usando Força. Alcance: 2 casas em linha reta. Requer as duas mãos. Crítico natural com 19–20. Cristal Actus: bordas de cristal quase transparente integradas ao metal; amplia a margem de ameaça de crítico em 1 ponto."
    },
    {
      "id": "espada2m_cristal_actus",
      "name": "Espada de 2 Mãos de Cristal Actus",
      "emoji": "⚔️",
      "die": "2d6",
      "stat": "str_",
      "two_handed": true,
      "icon": "assets/itens/espada2m_cristal_actus.png",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "material": "cristal_actus",
      "crit_min_nat_roll": 18,
      "categoria": "cortante",
      "descricao": "Espada de 2 Mãos: 2d6 de dano cortante, usando Força. Requer as duas mãos. Crítico natural com 18–20. Cristal Actus: bordas de cristal quase transparente integradas ao metal; amplia a margem de ameaça de crítico em 1 ponto."
    },
    {
      "id": "bordao_basalto_oxis",
      "name": "Bordão de Basalto Óxis",
      "emoji": "🪄",
      "die": "1d6",
      "stat": "str_",
      "finesse": true,
      "icon": "assets/itens/bordao_basalto_oxis.png",
      "allowed_classes": [
        "cleric",
        "bard",
        "rogue",
        "paladin",
        "warrior"
      ],
      "material": "basalto_oxis",
      "crit_min_nat_roll": 19,
      "categoria": "contundente",
      "descricao": "Bordão: 1d6 de dano contundente, usando Força ou Destreza. No 20 natural, o alvo testa Fortitude ou fica tonto. Crítico natural com 19–20. Basalto Óxis: pedra negra polida como ônix; amplia a margem de ameaça de crítico em 1 ponto."
    },
    {
      "id": "cajado_madeira_basalto_oxis",
      "name": "Cajado de Madeira de Basalto Óxis",
      "emoji": "🪄",
      "die": "1d6",
      "stat": "str_",
      "finesse": true,
      "icon": "assets/itens/cajado_madeira_basalto_oxis.png",
      "material": "basalto_oxis",
      "crit_min_nat_roll": 19,
      "reach": "cajado",
      "categoria": "contundente",
      "descricao": "Cajado de Madeira: 1d6 de dano contundente, usando Força ou Destreza. Alcance: qualquer casa adjacente. Crítico natural com 19–20. Basalto Óxis: pedra negra polida como ônix; amplia a margem de ameaça de crítico em 1 ponto."
    },
    {
      "id": "staff_basalto_oxis",
      "name": "Cajado Arcano de Basalto Óxis",
      "emoji": "🪄",
      "die": "1d6",
      "stat": "str_",
      "finesse": true,
      "icon": "assets/itens/staff_basalto_oxis.png",
      "allowed_classes": [
        "mage",
        "cleric",
        "bard",
        "rogue",
        "paladin",
        "warrior"
      ],
      "material": "basalto_oxis",
      "crit_min_nat_roll": 19,
      "reach": "cajado",
      "categoria": "contundente",
      "descricao": "Cajado Arcano: 1d6 de dano contundente, usando Força ou Destreza. Alcance: qualquer casa adjacente. Crítico natural com 19–20. Basalto Óxis: pedra negra polida como ônix; amplia a margem de ameaça de crítico em 1 ponto."
    },
    {
      "id": "maca_basalto_oxis",
      "name": "Maça de Basalto Óxis",
      "emoji": "🔨",
      "die": "1d6",
      "stat": "str_",
      "icon": "assets/itens/maca_basalto_oxis.png",
      "allowed_classes": [
        "bard",
        "rogue",
        "paladin",
        "warrior"
      ],
      "material": "basalto_oxis",
      "crit_nat20_multiplier": 3,
      "crit_min_nat_roll": 19,
      "categoria": "contundente",
      "descricao": "Maça: 1d6 de dano contundente, usando Força. Crítico natural com 19–20: dano multiplicado por 3. Basalto Óxis: pedra negra polida como ônix; amplia a margem de ameaça de crítico em 1 ponto."
    },
    {
      "id": "warhammer_basalto_oxis",
      "name": "Martelo de Guerra de Basalto Óxis",
      "emoji": "🔨",
      "die": "1d8",
      "stat": "str_",
      "icon": "assets/itens/warhammer_basalto_oxis.png",
      "allowed_classes": [
        "cleric",
        "paladin",
        "warrior"
      ],
      "material": "basalto_oxis",
      "crit_nat20_multiplier": 3,
      "crit_min_nat_roll": 19,
      "categoria": "contundente",
      "descricao": "Martelo de Guerra: 1d8 de dano contundente, usando Força. Crítico natural com 19–20: dano multiplicado por 3. Basalto Óxis: pedra negra polida como ônix; amplia a margem de ameaça de crítico em 1 ponto."
    },
    {
      "id": "mangual_basalto_oxis",
      "name": "Mangual de Basalto Óxis",
      "emoji": "⚔️",
      "die": "1d8",
      "stat": "str_",
      "icon": "assets/itens/mangual_basalto_oxis.png",
      "allowed_classes": [
        "cleric",
        "paladin",
        "warrior"
      ],
      "material": "basalto_oxis",
      "crit_nat20_multiplier": 2.5,
      "crit_min_nat_roll": 19,
      "reach": "mangual",
      "categoria": "contundente",
      "descricao": "Mangual: 1d8 de dano contundente, usando Força. Alcance: qualquer uma das 8 casas adjacentes, incluindo diagonais. Crítico natural com 19–20: dano multiplicado por 2.5. Basalto Óxis: pedra negra polida como ônix; amplia a margem de ameaça de crítico em 1 ponto."
    },
    {
      "id": "marreta_basalto_oxis",
      "name": "Marreta de Basalto Óxis",
      "emoji": "🔨",
      "die": "2d8",
      "stat": "str_",
      "two_handed": true,
      "icon": "assets/itens/marreta_basalto_oxis.png",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "material": "basalto_oxis",
      "crit_min_nat_roll": 19,
      "categoria": "contundente",
      "ignora_reducao_dano": 1,
      "descricao": "Marreta: 2d8 de dano contundente, usando Força. Requer as duas mãos. Ignora 1 ponto total de redução de dano por golpe. Crítico natural com 19–20. Basalto Óxis: pedra negra polida como ônix; amplia a margem de ameaça de crítico em 1 ponto."
    },
    {
      "id": "adaga_retorno",
      "name": "Adaga do Retorno",
      "emoji": "🗡️",
      "die": "1d4",
      "stat": "str_",
      "finesse": true,
      "off_hand_weapon": true,
      "icon": "assets/itens/adaga_retorno.png",
      "allowed_classes": [
        "warrior",
        "mage",
        "rogue",
        "cleric",
        "bard",
        "paladin"
      ],
      "material": "metal",
      "throw_range": 3,
      "return_on_throw": true,
      "categoria": "perfurante",
      "magical": true,
      "descricao": "Adaga do Retorno: adaga mágica de 1d4 perfurante, usando Força ou Destreza; pode ser usada na mão secundária e arremessada até 3 casas. Retorna automaticamente à mão após o arremesso, acerte ou erre. Ferro encantado: retorna automaticamente à mão após ser arremessada, acertando ou errando. Disponível para todas as classes."
    },
    {
      "id": "adaga_retorno_prata",
      "name": "Adaga do Retorno de Prata",
      "emoji": "🗡️",
      "die": "1d4",
      "stat": "str_",
      "finesse": true,
      "off_hand_weapon": true,
      "icon": "assets/itens/adaga_retorno.png",
      "allowed_classes": [
        "warrior",
        "mage",
        "rogue",
        "cleric",
        "bard",
        "paladin"
      ],
      "corrosion_max": 2,
      "material": "metal",
      "throw_range": 3,
      "return_on_throw": true,
      "categoria": "perfurante",
      "magical": true,
      "corrosion_free_levels": 1,
      "silver": true,
      "descricao": "Adaga do Retorno de Prata: adaga mágica de 1d4 perfurante, usando Força ou Destreza; pode ser usada na mão secundária e arremessada até 3 casas. Retorna automaticamente à mão após o arremesso, acerte ou erre. Prata: fere criaturas resistentes a armas comuns; tolera 1 nível de corrosão sem penalidade e se parte no segundo. Disponível para todas as classes."
    },
    {
      "id": "adaga_retorno_aco_damasco",
      "name": "Adaga do Retorno de Aço Damasco",
      "emoji": "🗡️",
      "die": "1d4",
      "stat": "str_",
      "finesse": true,
      "off_hand_weapon": true,
      "icon": "assets/itens/adaga_retorno.png",
      "allowed_classes": [
        "warrior",
        "mage",
        "rogue",
        "cleric",
        "bard",
        "paladin"
      ],
      "corrosao_resistente": 1,
      "corrosao_niveis_penalidade": 2,
      "material": "metal",
      "throw_range": 3,
      "return_on_throw": true,
      "categoria": "perfurante",
      "atk_bonus": 1,
      "magical": true,
      "descricao": "Adaga do Retorno de Aço Damasco: adaga mágica de 1d4 perfurante, usando Força ou Destreza; pode ser usada na mão secundária e arremessada até 3 casas. Retorna automaticamente à mão após o arremesso, acerte ou erre. Aço Damasco: +1 no acerto; tolera 1 nível de corrosão sem penalidade. Disponível para todas as classes."
    },
    {
      "id": "adaga_retorno_obsidiana_ferro",
      "name": "Adaga do Retorno de Obsidiana de Ferro",
      "emoji": "🗡️",
      "die": "1d4",
      "stat": "str_",
      "finesse": true,
      "off_hand_weapon": true,
      "icon": "assets/itens/adaga_retorno.png",
      "allowed_classes": [
        "warrior",
        "mage",
        "rogue",
        "cleric",
        "bard",
        "paladin"
      ],
      "corrosion_max": 1,
      "corrosao_niveis_penalidade": 1,
      "material": "metal",
      "throw_range": 3,
      "return_on_throw": true,
      "categoria": "perfurante",
      "damage_bonus": 1,
      "magical": true,
      "descricao": "Adaga do Retorno de Obsidiana de Ferro: adaga mágica de 1d4 perfurante, usando Força ou Destreza; pode ser usada na mão secundária e arremessada até 3 casas. Retorna automaticamente à mão após o arremesso, acerte ou erre. Obsidiana de Ferro: +1 de dano; o primeiro golpe corrosivo destrói a arma. Disponível para todas as classes."
    },
    {
      "id": "adaga_retorno_liga_titanio",
      "name": "Adaga do Retorno de Liga de Titânio",
      "emoji": "🗡️",
      "die": "1d4",
      "stat": "str_",
      "finesse": true,
      "off_hand_weapon": true,
      "icon": "assets/itens/adaga_retorno.png",
      "allowed_classes": [
        "warrior",
        "mage",
        "rogue",
        "cleric",
        "bard",
        "paladin"
      ],
      "corrosao_resistente": 2,
      "corrosao_niveis_penalidade": 3,
      "material": "metal",
      "throw_range": 3,
      "return_on_throw": true,
      "categoria": "perfurante",
      "magical": true,
      "descricao": "Adaga do Retorno de Liga de Titânio: adaga mágica de 1d4 perfurante, usando Força ou Destreza; pode ser usada na mão secundária e arremessada até 3 casas. Retorna automaticamente à mão após o arremesso, acerte ou erre. Liga de Titânio: tolera 2 níveis de corrosão sem penalidade. Disponível para todas as classes."
    },
    {
      "id": "adaga_retorno_cristal_actus",
      "name": "Adaga do Retorno de Cristal Actus",
      "emoji": "🗡️",
      "die": "1d4",
      "stat": "str_",
      "finesse": true,
      "off_hand_weapon": true,
      "icon": "assets/itens/adaga_retorno.png",
      "allowed_classes": [
        "warrior",
        "mage",
        "rogue",
        "cleric",
        "bard",
        "paladin"
      ],
      "material": "cristal_actus",
      "crit_min_nat_roll": 19,
      "throw_range": 3,
      "return_on_throw": true,
      "categoria": "perfurante",
      "magical": true,
      "descricao": "Adaga do Retorno de Cristal Actus: adaga mágica de 1d4 perfurante, usando Força ou Destreza; pode ser usada na mão secundária e arremessada até 3 casas. Retorna automaticamente à mão após o arremesso, acerte ou erre. Cristal Actus: bordas quase transparentes ampliam a margem de crítico para 19–20. Disponível para todas as classes."
    },
    {
      "id": "escudo_p",
      "name": "Escudo Pequeno",
      "emoji": "🛡️",
      "icon": "assets/itens/escudo_p.png",
      "allowed_classes": [
        "cleric",
        "paladin",
        "warrior"
      ],
      "corrosion_materials": [
        "organic"
      ],
      "kind": "shield",
      "ac_bonus": 1,
      "damage_reduction": 1,
      "descricao": "Bônus de CA +1. Reduz em 1 o dano de cada ataque ou efeito de dano recebido, sem limite por rodada. Também reduz dano de magias e armadilhas; quando um sucesso em Reflexos reduzir o dano à metade, aplique primeiro a metade e depois esta redução."
    },
    {
      "id": "escudo_g",
      "name": "Escudo Grande",
      "emoji": "🛡️",
      "icon": "assets/itens/escudo_g.png",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "corrosion_materials": [
        "metal"
      ],
      "kind": "shield",
      "ac_bonus": 2,
      "damage_reduction": 2,
      "descricao": "Bônus de CA +2. Reduz em 2 o dano de cada ataque ou efeito de dano recebido, sem limite por rodada. Também reduz dano de magias e armadilhas; quando um sucesso em Reflexos reduzir o dano à metade, aplique primeiro a metade e depois esta redução."
    },
    {
      "id": "escudo_torre",
      "name": "Escudo Torre Romano",
      "emoji": "🛡️",
      "icon": "assets/itens/escudo_torre.png",
      "allowed_classes": [
        "paladin"
      ],
      "corrosion_materials": [
        "metal"
      ],
      "kind": "shield",
      "ac_bonus": 3,
      "damage_reduction": 2,
      "descricao": "Escudo torre metálico, exclusivo do Paladino. Concede +3 CA e reduz em 2 cada instância de dano recebido. Pode ser corroído pelo Devorador de Metal."
    },
    {
      "id": "escudo_madeira_grande",
      "name": "Escudo Grande de Madeira Reforçado",
      "emoji": "🛡️",
      "icon": "assets/itens/escudo_madeira_grande.png",
      "allowed_classes": [
        "cleric",
        "warrior",
        "paladin"
      ],
      "corrosion_materials": [
        "organic"
      ],
      "kind": "shield",
      "ac_bonus": 2,
      "damage_reduction": 1,
      "descricao": "Escudo grande de madeira reforçado. Concede +2 CA e reduz em 1 cada instância de dano recebido. Pode ser usado por Clérigo, Guerreiro e Paladino; pode ser corroído pelo Devorador Orgânico."
    },
    {
      "id": "escudo_p_retalhacao_trovejante",
      "name": "Escudo Pequeno da Retaliação Trovejante",
      "emoji": "🛡️",
      "icon": "assets/itens/escudo_pequeno_retalhacao_trovejante.png",
      "allowed_classes": [
        "cleric",
        "paladin",
        "warrior"
      ],
      "kind": "shield",
      "ac_bonus": 2,
      "magical": true,
      "thunder_reaction": true,
      "thunder_reaction_damage": "1d6",
      "thunder_reaction_duration": 5,
      "thunder_reaction_cooldown": 20,
      "damage_reduction": 1,
      "descricao": "Escudo Pequeno mágico: concede +2 CA e reduz em 1 cada instância de dano recebido. Manto de Raios (ação principal): por 5 rodadas, cada criatura que acertar um ataque contra você recebe 1d6 de dano elétrico. Recarga de 20 rodadas; custa 1 fome e 1 sede ao ativar."
    },
    {
      "id": "escudo_g_retalhacao_trovejante",
      "name": "Escudo Grande da Retaliação Trovejante",
      "emoji": "🛡️",
      "icon": "assets/itens/escudo_grande_retalhacao_trovejante.png",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "kind": "shield",
      "ac_bonus": 3,
      "magical": true,
      "thunder_reaction": true,
      "thunder_reaction_damage": "1d6",
      "thunder_reaction_duration": 5,
      "thunder_reaction_cooldown": 20,
      "damage_reduction": 2,
      "descricao": "Escudo Grande metálico mágico: concede +3 CA e reduz em 2 cada instância de dano recebido. Manto de Raios (ação principal): por 5 rodadas, cada criatura que acertar um ataque contra você recebe 1d6 de dano elétrico. Recarga de 20 rodadas; custa 1 fome e 1 sede ao ativar."
    },
    {
      "id": "escudo_madeira_retalhacao_trovejante",
      "name": "Escudo Grande de Madeira da Retaliação Trovejante",
      "emoji": "🛡️",
      "icon": "assets/itens/escudo_madeira_retalhacao_trovejante.png",
      "allowed_classes": [
        "cleric",
        "warrior",
        "paladin"
      ],
      "corrosion_materials": [
        "organic"
      ],
      "kind": "shield",
      "ac_bonus": 3,
      "magical": true,
      "thunder_reaction": true,
      "thunder_reaction_damage": "1d6",
      "thunder_reaction_duration": 5,
      "thunder_reaction_cooldown": 20,
      "damage_reduction": 1,
      "descricao": "Escudo Grande de madeira mágico: concede +3 CA e reduz em 1 cada instância de dano recebido. Manto de Raios (ação principal): por 5 rodadas, cada criatura que acertar um ataque contra você recebe 1d6 de dano elétrico. Recarga de 20 rodadas; custa 1 fome e 1 sede ao ativar. Pode ser corroído pelo Devorador Orgânico."
    },
    {
      "id": "escudo_pequeno_vinculo_espinhoso",
      "name": "Escudo Pequeno do Vínculo Espinhoso",
      "emoji": "🛡️",
      "icon": "assets/itens/escudo_pequeno_vinculo_espinhoso.png",
      "allowed_classes": [
        "cleric",
        "paladin",
        "warrior"
      ],
      "kind": "shield",
      "ac_bonus": 2,
      "magical": true,
      "thorn_bond_shield": true,
      "thorn_bond_duration": 5,
      "thorn_bond_cooldown": 25,
      "damage_reduction": 1,
      "descricao": "Escudo pequeno mágico: concede +2 CA e reduz em 1 cada instância de dano recebido. Concede Vínculo Maldito da Dor sem consumir slot de magia; conserva o teste de Vontade, o limite de quatro vínculos e a penalidade de -1 no próximo ataque do alvo. Cada vínculo deste escudo dura 5 rodadas; recarga de 25 rodadas. Ativar custa 1 fome e 1 sede."
    },
    {
      "id": "escudo_grande_vinculo_espinhoso",
      "name": "Escudo Grande do Vínculo Espinhoso",
      "emoji": "🛡️",
      "icon": "assets/itens/escudo_grande_vinculo_espinhoso.png",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "kind": "shield",
      "ac_bonus": 3,
      "magical": true,
      "thorn_bond_shield": true,
      "thorn_bond_duration": 5,
      "thorn_bond_cooldown": 25,
      "damage_reduction": 2,
      "descricao": "Escudo grande metálico mágico: concede +3 CA e reduz em 2 cada instância de dano recebido. Concede Vínculo Maldito da Dor sem consumir slot de magia; conserva o teste de Vontade, o limite de quatro vínculos e a penalidade de -1 no próximo ataque do alvo. Cada vínculo deste escudo dura 5 rodadas; recarga de 25 rodadas. Ativar custa 1 fome e 1 sede."
    },
    {
      "id": "escudo_torre_vinculo_espinhoso",
      "name": "Escudo Torre do Vínculo Espinhoso",
      "emoji": "🛡️",
      "icon": "assets/itens/escudo_torre_vinculo_espinhoso.png",
      "allowed_classes": [
        "paladin"
      ],
      "corrosion_materials": [
        "metal"
      ],
      "kind": "shield",
      "ac_bonus": 4,
      "magical": true,
      "thorn_bond_shield": true,
      "thorn_bond_duration": 5,
      "thorn_bond_cooldown": 25,
      "damage_reduction": 2,
      "descricao": "Escudo torre metálico mágico, exclusivo do Paladino: concede +4 CA e reduz em 2 cada instância de dano recebido. Concede Vínculo Maldito da Dor sem consumir slot de magia; conserva o teste de Vontade, o limite de quatro vínculos e a penalidade de -1 no próximo ataque do alvo. Cada vínculo deste escudo dura 5 rodadas; recarga de 25 rodadas. Ativar custa 1 fome e 1 sede; pode ser corroído pelo Devorador de Metal."
    },
    {
      "id": "escudo_madeira_vinculo_espinhoso",
      "name": "Escudo de Madeira do Vínculo Espinhoso",
      "emoji": "🛡️",
      "icon": "assets/itens/escudo_madeira_vinculo_espinhoso.png",
      "allowed_classes": [
        "cleric",
        "warrior",
        "paladin"
      ],
      "corrosion_materials": [
        "organic"
      ],
      "kind": "shield",
      "ac_bonus": 3,
      "magical": true,
      "thorn_bond_shield": true,
      "thorn_bond_duration": 5,
      "thorn_bond_cooldown": 25,
      "damage_reduction": 1,
      "descricao": "Escudo grande de madeira mágico: concede +3 CA e reduz em 1 cada instância de dano recebido. Concede Vínculo Maldito da Dor sem consumir slot de magia; conserva o teste de Vontade, o limite de quatro vínculos e a penalidade de -1 no próximo ataque do alvo. Cada vínculo deste escudo dura 5 rodadas; recarga de 25 rodadas. Ativar custa 1 fome e 1 sede; pode ser corroído pelo Devorador Orgânico."
    },
    {
      "id": "cloak",
      "name": "Manto",
      "emoji": "🧣",
      "corrosion_materials": [
        "organic"
      ],
      "kind": "armor",
      "ac_bonus": 1
    },
    {
      "id": "manto_coracao_rubro",
      "name": "Manto do Coração Rubro",
      "emoji": "🧣",
      "icon": "assets/itens/manto_coracao_rubro.png",
      "corrosion_materials": [
        "organic"
      ],
      "kind": "armor",
      "ac_bonus": 1,
      "magical": true,
      "bonuses": [
        {
          "effect": "maxhp",
          "value": 2
        }
      ],
      "descricao": "Manto leve: +1 de Classe de Armadura e +2 de vida máxima enquanto equipado. Pode ser corroído pelo Devorador Orgânico."
    },
    {
      "id": "manto_linho_engomado",
      "name": "Manto de Linho Engomado",
      "emoji": "🧣",
      "icon": "assets/itens/manto_linho_engomado.png",
      "corrosion_materials": [
        "organic"
      ],
      "kind": "armor",
      "ac_bonus": 2,
      "descricao": "Manto mundano de linho espesso e engomado, com capuz e bordados reforçados. Concede +2 CA total. Pode ser corroído pelo Devorador Orgânico."
    },
    {
      "id": "manto_segunda_vida",
      "name": "Manto da Segunda Vida",
      "emoji": "🧣",
      "icon": "assets/itens/manto_segunda_vida.png",
      "corrosion_materials": [
        "organic"
      ],
      "kind": "armor",
      "ac_bonus": 2,
      "magical": true,
      "bonuses": [
        {
          "effect": "maxhp",
          "value": 5
        }
      ],
      "descricao": "Manto leve de linho: +2 de Classe de Armadura e +5 de vida máxima enquanto equipado. Pode ser corroído pelo Devorador Orgânico."
    },
    {
      "id": "manto_seda_aracne",
      "name": "Manto de Seda de Aracne",
      "emoji": "🧣",
      "icon": "assets/itens/manto_seda_aracne.png",
      "corrosion_materials": [
        "organic"
      ],
      "corrosao_resistente": 1,
      "corrosao_niveis_penalidade": 2,
      "kind": "armor",
      "ac_bonus": 1,
      "reflex_save_bonus": 1,
      "bonuses": [
        {
          "effect": "resist",
          "type": "physical",
          "value": 1
        }
      ],
      "descricao": "Manto mundano tecido com Seda de Aracne. Concede +1 CA, +1 nos testes de Reflexos e reduz em 1 cada instância de dano físico recebido, acumulando com outras reduções. Tolera 1 nível de corrosão orgânica sem penalidade; os dois níveis seguintes aplicam as penalidades normais e o quarto nível destrói o manto."
    },
    {
      "id": "manto_das_sombras",
      "name": "Manto das Sombras",
      "emoji": "🌑",
      "icon": "assets/itens/manto_das_sombras.png",
      "allowed_classes": [
        "rogue"
      ],
      "corrosion_materials": [
        "organic"
      ],
      "kind": "armor",
      "ac_bonus": 2,
      "hide_bonus": 2,
      "descricao": "Exclusivo do Ladino. Concede +2 de CA total e +2 em Esconder nas Sombras. Como ação principal, conjura Manto da Escuridão sem gastar espaço de magia. Recarga: 20 rodadas."
    },
    {
      "id": "veste_egide_arcana",
      "name": "Veste da Égide Arcana",
      "emoji": "🧥",
      "icon": "assets/itens/veste_egide_arcana.png",
      "allowed_classes": [
        "mage",
        "cleric"
      ],
      "corrosion_materials": [
        "organic"
      ],
      "kind": "armor",
      "ac_bonus": 2,
      "bonuses": [
        {
          "effect": "magic_save_bonus",
          "value": 1
        }
      ],
      "descricao": "Exclusiva de Mago e Clérigo. Concede +2 de CA total e +1 nos testes de resistência contra magias."
    },
    {
      "id": "leather",
      "name": "Armadura de Couro",
      "emoji": "🥋",
      "allowed_classes": [
        "cleric",
        "bard",
        "rogue",
        "paladin",
        "warrior"
      ],
      "corrosion_materials": [
        "organic"
      ],
      "kind": "armor",
      "ac_bonus": 2
    },
    {
      "id": "couro_do_vigor",
      "name": "Couro do Vigor",
      "emoji": "🥋",
      "icon": "assets/itens/couro_do_vigor.png",
      "allowed_classes": [
        "cleric",
        "bard",
        "rogue",
        "paladin",
        "warrior"
      ],
      "corrosion_materials": [
        "organic"
      ],
      "kind": "armor",
      "ac_bonus": 2,
      "magical": true,
      "bonuses": [
        {
          "effect": "maxhp",
          "value": 2
        }
      ],
      "descricao": "Armadura de couro mágica leve: +2 de Classe de Armadura e +2 de vida máxima enquanto equipada. Pode ser corroída pelo Devorador Orgânico."
    },
    {
      "id": "couro_do_andarilho",
      "name": "Couro do Andarilho",
      "emoji": "🥋",
      "icon": "assets/itens/couro_do_andarilho.png",
      "allowed_classes": [
        "cleric",
        "bard",
        "rogue",
        "paladin",
        "warrior"
      ],
      "corrosion_materials": [
        "organic"
      ],
      "kind": "armor",
      "ac_bonus": 2,
      "magical": true,
      "bonuses": [
        {
          "effect": "fome_max",
          "value": 5
        },
        {
          "effect": "sede_max",
          "value": 5
        }
      ],
      "descricao": "Armadura de couro mágica leve: +2 de Classe de Armadura e +5 aos máximos de fome e sede enquanto equipada. Pode ser corroída pelo Devorador Orgânico."
    },
    {
      "id": "couro_da_fera",
      "name": "Couro da Fera",
      "emoji": "🥋",
      "icon": "assets/itens/couro_da_fera.png",
      "allowed_classes": [
        "cleric",
        "bard",
        "rogue",
        "paladin",
        "warrior"
      ],
      "corrosion_materials": [
        "organic"
      ],
      "kind": "armor",
      "ac_bonus": 2,
      "magical": true,
      "bonuses": [
        {
          "effect": "melee_damage_bonus",
          "value": 1
        }
      ],
      "descricao": "Armadura de couro mágica leve: +2 de Classe de Armadura e +1 de dano em ataques corpo a corpo enquanto equipada. Pode ser corroída pelo Devorador Orgânico."
    },
    {
      "id": "leather_plate",
      "name": "Armadura de Couro e Placas",
      "emoji": "🥋",
      "allowed_classes": [
        "warrior",
        "rogue",
        "bard",
        "paladin"
      ],
      "corrosion_materials": [
        "organic",
        "metal"
      ],
      "kind": "armor",
      "ac_bonus": 3
    },
    {
      "id": "placas_da_besta",
      "name": "Placas da Besta",
      "emoji": "🛡️",
      "icon": "assets/itens/placas_da_besta.png",
      "allowed_classes": [
        "warrior",
        "rogue",
        "bard",
        "paladin"
      ],
      "corrosion_materials": [
        "organic",
        "metal"
      ],
      "corrosao_resistente": 4,
      "corrosao_niveis_penalidade": 2,
      "kind": "armor",
      "ac_bonus": 3,
      "bonuses": [
        {
          "effect": "resist",
          "type": "physical",
          "value": 1
        }
      ],
      "descricao": "Armadura de couro e placas reforçada com ônix. Concede +3 CA, reduz em 1 cada instância de dano físico recebido enquanto equipada e suporta 4 níveis de corrosão sem penalidade. Depois sofre as penalidades normais por 2 níveis; no nível seguinte é destruída."
    },
    {
      "id": "armadura_placas_grotao",
      "name": "Armadura de Placas de Grotão",
      "emoji": "🛡️",
      "icon": "assets/itens/leather_plate_onix.png",
      "allowed_classes": [
        "warrior",
        "rogue",
        "bard",
        "paladin"
      ],
      "corrosion_max": 6,
      "corrosion_materials": [
        "organic",
        "metal"
      ],
      "corrosion_immunities": [
        "acid"
      ],
      "corrosao_resistente": 2,
      "corrosao_niveis_penalidade": 3,
      "corrosao_penalidade_max": 2,
      "kind": "armor",
      "ac_bonus": 3,
      "bonuses": [
        {
          "effect": "resist",
          "type": "physical",
          "value": 2
        },
        {
          "effect": "resist",
          "type": "acid",
          "value": 5
        }
      ],
      "descricao": "Armadura leve de couro de monstro e placas espessas. Concede +3 CA, reduz em 2 cada instância de dano físico e em 5 cada dano de ácido. É imune à corrosão por ácido, mas continua vulnerável à corrosão dos Devoradores Orgânico e Metálico: os níveis 1–2 não penalizam, os níveis 3–5 reduzem a CA em 2 e o nível 6 a destrói."
    },
    {
      "id": "armadura_placas_grotao_superior",
      "name": "Armadura de Placas de Grotão Superior",
      "emoji": "🛡️",
      "icon": "assets/itens/armadura_placas_grotao.png",
      "allowed_classes": [
        "warrior",
        "paladin"
      ],
      "corrosion_max": 6,
      "corrosion_materials": [
        "organic",
        "metal"
      ],
      "corrosion_immunities": [
        "acid"
      ],
      "corrosao_resistente": 2,
      "corrosao_niveis_penalidade": 3,
      "corrosao_penalidade_max": 2,
      "kind": "armor",
      "ac_bonus": 7,
      "bonuses": [
        {
          "effect": "resist",
          "type": "physical",
          "value": 2
        },
        {
          "effect": "resist",
          "type": "acid",
          "value": 5
        }
      ],
      "descricao": "Armadura pesada construída com placas grossas da carapaça do Grotão. Concede +7 CA, reduz em 2 cada instância de dano físico e em 5 cada dano de ácido. É imune à corrosão por ácido, mas continua vulnerável à corrosão dos Devoradores Orgânico e Metálico: os níveis 1–2 não penalizam, os níveis 3–5 reduzem a CA em 2 e o nível 6 a destrói."
    },
    {
      "id": "chainmail",
      "name": "Cota de Malha",
      "emoji": "🪖",
      "allowed_classes": [
        "cleric",
        "bard",
        "paladin",
        "warrior"
      ],
      "corrosion_materials": [
        "metal"
      ],
      "kind": "armor",
      "ac_bonus": 4
    },
    {
      "id": "cota_coracao_ferro",
      "name": "Cota do Coração de Ferro",
      "emoji": "🪖",
      "icon": "assets/itens/cota_coracao_ferro.png",
      "allowed_classes": [
        "cleric",
        "bard",
        "paladin",
        "warrior"
      ],
      "corrosion_materials": [
        "metal"
      ],
      "kind": "armor",
      "ac_bonus": 4,
      "magical": true,
      "bonuses": [
        {
          "effect": "maxhp",
          "value": 4
        },
        {
          "effect": "save_bonus",
          "value": 1
        }
      ],
      "descricao": "Cota de malha mágica: mantém +4 CA e concede +4 de vida máxima e +1 em todos os testes de resistência enquanto equipada."
    },
    {
      "id": "cota_malha_mais_1",
      "name": "Cota de Malha +1",
      "emoji": "🪖",
      "icon": "assets/itens/cota_malha_mais_1.png",
      "allowed_classes": [
        "cleric",
        "bard",
        "paladin",
        "warrior"
      ],
      "corrosion_materials": [
        "metal"
      ],
      "corrosao_resistente": 1,
      "corrosao_niveis_penalidade": 2,
      "kind": "armor",
      "ac_bonus": 5,
      "magical": true,
      "bonuses": [
        {
          "effect": "save_bonus",
          "value": 1
        }
      ],
      "descricao": "Cota de Malha +1: concede +1 CA sobre a cota comum (+5 CA total), +1 em todos os testes de resistência e tolera 1 nível de corrosão sem penalidade; os dois níveis seguintes reduzem a CA e o próximo nível destrói a peça."
    },
    {
      "id": "cota_passo_ferro",
      "name": "Cota do Passo de Ferro",
      "emoji": "🪖",
      "icon": "assets/itens/cota_passo_ferro.png",
      "allowed_classes": [
        "cleric",
        "bard",
        "paladin",
        "warrior"
      ],
      "corrosion_materials": [
        "metal"
      ],
      "kind": "armor",
      "ac_bonus": 4,
      "magical": true,
      "bonuses": [
        {
          "effect": "spd",
          "value": 1
        }
      ],
      "descricao": "Cota de malha mágica: concede +4 CA e +1 quadrado de movimento enquanto equipada."
    },
    {
      "id": "cota_ourico",
      "name": "Cota do Ouriço",
      "emoji": "🪖",
      "icon": "assets/itens/cota_ourico.png",
      "allowed_classes": [
        "cleric",
        "bard",
        "paladin",
        "warrior"
      ],
      "corrosion_materials": [
        "metal"
      ],
      "kind": "armor",
      "ac_bonus": 4,
      "magical": true,
      "descricao": "Cota de malha mágica coberta de espinhos. Uma vez por rodada, o primeiro atacante que acertar o usuário com um ataque corpo a corpo sofre automaticamente 1d4 de dano perfurante."
    },
    {
      "id": "bronze_armor",
      "name": "Armadura de Bronze",
      "emoji": "🪖",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "corrosion_materials": [
        "metal"
      ],
      "kind": "armor",
      "ac_bonus": 5
    },
    {
      "id": "armadura_bronze_brasa",
      "name": "Armadura de Bronze da Brasa",
      "emoji": "🪖",
      "icon": "assets/itens/armadura_bronze_brasa.png",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "corrosion_materials": [
        "metal"
      ],
      "kind": "armor",
      "ac_bonus": 5,
      "magical": true,
      "bonuses": [
        {
          "effect": "resist",
          "type": "fire",
          "value": 3
        }
      ],
      "descricao": "Armadura de bronze mágica: concede +5 CA e reduz em 3 cada instância de dano de fogo recebido enquanto equipada."
    },
    {
      "id": "armadura_bronze_bastiao_dourado",
      "name": "Armadura de Bronze do Bastião Dourado",
      "emoji": "🪖",
      "icon": "assets/itens/armadura_bronze_bastiao_dourado.png",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "corrosion_materials": [
        "metal"
      ],
      "kind": "armor",
      "ac_bonus": 5,
      "magical": true,
      "bonuses": [
        {
          "effect": "resist",
          "type": "physical",
          "value": 2
        }
      ],
      "descricao": "Armadura de bronze mágica: concede +5 CA e reduz em 2 cada instância de dano físico recebido enquanto equipada."
    },
    {
      "id": "armadura_bronze_olho_aguia",
      "name": "Armadura de Bronze do Olho de Águia",
      "emoji": "🪖",
      "icon": "assets/itens/armadura_bronze_olho_aguia.png",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "corrosion_materials": [
        "metal"
      ],
      "kind": "armor",
      "ac_bonus": 5,
      "magical": true,
      "bonuses": [
        {
          "effect": "dex",
          "value": 1
        },
        {
          "effect": "percepcao",
          "value": 1
        },
        {
          "effect": "vision",
          "value": 1
        }
      ],
      "descricao": "Armadura de bronze mágica: concede +5 CA, +1 em Destreza, +1 em Percepção e +1 de visão enquanto equipada."
    },
    {
      "id": "leather_mail",
      "name": "Armadura de Couro Revestido com Malha",
      "emoji": "🪖",
      "allowed_classes": [
        "cleric",
        "bard",
        "paladin",
        "warrior"
      ],
      "corrosion_materials": [
        "organic",
        "metal"
      ],
      "kind": "armor",
      "ac_bonus": 6
    },
    {
      "id": "plate",
      "name": "Armadura de Placas",
      "emoji": "🛡️",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "corrosion_materials": [
        "metal"
      ],
      "kind": "armor",
      "ac_bonus": 6
    },
    {
      "id": "armadura_runica",
      "name": "Armadura Rúnica",
      "emoji": "🛡️",
      "icon": "assets/itens/armadura_runica.png",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "corrosion_materials": [
        "metal"
      ],
      "kind": "armor",
      "ac_bonus": 7,
      "descricao": "Armadura de Placas aprimorada com runas, +7 CA total. Guerreiro ou Paladino pode conjurar Barreira Arcana ou Proteção contra Energia por 5 rodadas, sem gastar espaço de magia. Recarga compartilhada: 30 rodadas."
    },
    {
      "id": "monster_leather_plate",
      "name": "Armadura de Couro de Monstro e Placas",
      "emoji": "🛡️",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "corrosion_materials": [
        "organic",
        "metal"
      ],
      "kind": "armor",
      "ac_bonus": 7
    },
    {
      "id": "fullplate",
      "name": "Armadura Completa",
      "emoji": "🛡️",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "corrosion_materials": [
        "metal"
      ],
      "kind": "armor",
      "ac_bonus": 8
    },
    {
      "id": "leather_plate_aco_damasco",
      "name": "Armadura de Couro e Placas de Aço Damasco",
      "emoji": "🥋",
      "icon": "assets/itens/leather_plate_aco_damasco.png",
      "allowed_classes": [
        "warrior",
        "rogue",
        "bard",
        "paladin"
      ],
      "corrosion_materials": [
        "organic",
        "metal"
      ],
      "corrosao_resistente": 1,
      "corrosao_niveis_penalidade": 2,
      "kind": "armor",
      "ac_bonus": 3,
      "descricao": "Armadura de Couro e Placas de Aço Damasco: armadura mundana com CA +3. Aço Damasco tolera 1 nível de corrosão sem penalidade; depois sofre as duas penalidades normais e é destruída no nível seguinte."
    },
    {
      "id": "leather_plate_obsidiana_ferro",
      "name": "Armadura de Couro e Placas de Obsidiana de Ferro",
      "emoji": "🥋",
      "icon": "assets/itens/leather_plate_obsidiana_ferro.png",
      "allowed_classes": [
        "warrior",
        "rogue",
        "bard",
        "paladin"
      ],
      "corrosion_max": 1,
      "corrosion_materials": [
        "organic",
        "metal"
      ],
      "corrosao_resistente": 0,
      "corrosao_niveis_penalidade": 1,
      "kind": "armor",
      "ac_bonus": 4,
      "descricao": "Armadura de Couro e Placas de Obsidiana de Ferro: armadura mundana que concede +4 CA. Sua estrutura é frágil contra corrosão: o primeiro nível a destrói."
    },
    {
      "id": "leather_plate_liga_titanio",
      "name": "Armadura de Couro e Placas de Liga de Titânio",
      "emoji": "🥋",
      "icon": "assets/itens/leather_plate_liga_titanio.png",
      "allowed_classes": [
        "warrior",
        "rogue",
        "bard",
        "paladin"
      ],
      "corrosion_materials": [
        "organic",
        "metal"
      ],
      "corrosao_resistente": 2,
      "corrosao_niveis_penalidade": 3,
      "kind": "armor",
      "ac_bonus": 3,
      "bonuses": [],
      "descricao": "Armadura de Couro e Placas de Liga de Titânio: armadura mundana com CA +3. Tolera 2 níveis de corrosão sem penalidade; os três níveis seguintes aplicam as penalidades normais e o sexto destrói a peça."
    },
    {
      "id": "chainmail_aco_damasco",
      "name": "Cota de Malha de Aço Damasco",
      "emoji": "🪖",
      "icon": "assets/itens/chainmail_aco_damasco.png",
      "allowed_classes": [
        "cleric",
        "bard",
        "paladin",
        "warrior"
      ],
      "corrosion_materials": [
        "metal"
      ],
      "corrosao_resistente": 1,
      "corrosao_niveis_penalidade": 2,
      "kind": "armor",
      "ac_bonus": 4,
      "descricao": "Cota de Malha de Aço Damasco: armadura mundana com CA +4. Aço Damasco tolera 1 nível de corrosão sem penalidade; depois sofre as duas penalidades normais e é destruída no nível seguinte."
    },
    {
      "id": "chainmail_obsidiana_ferro",
      "name": "Cota de Malha de Obsidiana de Ferro",
      "emoji": "🪖",
      "icon": "assets/itens/chainmail_obsidiana_ferro.png",
      "allowed_classes": [
        "cleric",
        "bard",
        "paladin",
        "warrior"
      ],
      "corrosion_max": 1,
      "corrosion_materials": [
        "metal"
      ],
      "corrosao_resistente": 0,
      "corrosao_niveis_penalidade": 1,
      "kind": "armor",
      "ac_bonus": 5,
      "descricao": "Cota de Malha de Obsidiana de Ferro: armadura mundana que concede +5 CA. Sua estrutura é frágil contra corrosão: o primeiro nível a destrói."
    },
    {
      "id": "chainmail_liga_titanio",
      "name": "Cota de Malha de Liga de Titânio",
      "emoji": "🪖",
      "icon": "assets/itens/chainmail_liga_titanio.png",
      "allowed_classes": [
        "cleric",
        "bard",
        "paladin",
        "warrior"
      ],
      "corrosion_materials": [
        "metal"
      ],
      "corrosao_resistente": 2,
      "corrosao_niveis_penalidade": 3,
      "kind": "armor",
      "ac_bonus": 4,
      "bonuses": [
        {
          "effect": "resist",
          "type": "physical",
          "value": 1
        }
      ],
      "descricao": "Cota de Malha de Liga de Titânio: armadura mundana com CA +4. Tolera 2 níveis de corrosão sem penalidade; os três níveis seguintes aplicam as penalidades normais e o sexto destrói a peça. Reduz em 1 cada instância de dano físico recebido enquanto equipada."
    },
    {
      "id": "bronze_armor_aco_damasco",
      "name": "Armadura de Bronze de Aço Damasco",
      "emoji": "🪖",
      "icon": "assets/itens/bronze_armor_aco_damasco.png",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "corrosion_materials": [
        "metal"
      ],
      "corrosao_resistente": 1,
      "corrosao_niveis_penalidade": 2,
      "kind": "armor",
      "ac_bonus": 5,
      "descricao": "Armadura de Bronze de Aço Damasco: armadura mundana com CA +5. Aço Damasco tolera 1 nível de corrosão sem penalidade; depois sofre as duas penalidades normais e é destruída no nível seguinte."
    },
    {
      "id": "bronze_armor_obsidiana_ferro",
      "name": "Armadura de Bronze de Obsidiana de Ferro",
      "emoji": "🪖",
      "icon": "assets/itens/bronze_armor_obsidiana_ferro.png",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "corrosion_max": 1,
      "corrosion_materials": [
        "metal"
      ],
      "corrosao_resistente": 0,
      "corrosao_niveis_penalidade": 1,
      "kind": "armor",
      "ac_bonus": 6,
      "descricao": "Armadura de Bronze de Obsidiana de Ferro: armadura mundana que concede +6 CA. Sua estrutura é frágil contra corrosão: o primeiro nível a destrói."
    },
    {
      "id": "bronze_armor_liga_titanio",
      "name": "Armadura de Bronze de Liga de Titânio",
      "emoji": "🪖",
      "icon": "assets/itens/bronze_armor_liga_titanio.png",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "corrosion_materials": [
        "metal"
      ],
      "corrosao_resistente": 2,
      "corrosao_niveis_penalidade": 3,
      "kind": "armor",
      "ac_bonus": 5,
      "bonuses": [
        {
          "effect": "resist",
          "type": "physical",
          "value": 1
        }
      ],
      "descricao": "Armadura de Bronze de Liga de Titânio: armadura mundana com CA +5. Tolera 2 níveis de corrosão sem penalidade; os três níveis seguintes aplicam as penalidades normais e o sexto destrói a peça. Reduz em 1 cada instância de dano físico recebido enquanto equipada."
    },
    {
      "id": "leather_mail_aco_damasco",
      "name": "Armadura de Couro Revestido com Malha de Aço Damasco",
      "emoji": "🪖",
      "icon": "assets/itens/leather_mail_aco_damasco.png",
      "allowed_classes": [
        "cleric",
        "bard",
        "paladin",
        "warrior"
      ],
      "corrosion_materials": [
        "organic",
        "metal"
      ],
      "corrosao_resistente": 1,
      "corrosao_niveis_penalidade": 2,
      "kind": "armor",
      "ac_bonus": 6,
      "descricao": "Armadura de Couro Revestido com Malha de Aço Damasco: armadura mundana com CA +6. Aço Damasco tolera 1 nível de corrosão sem penalidade; depois sofre as duas penalidades normais e é destruída no nível seguinte."
    },
    {
      "id": "leather_mail_obsidiana_ferro",
      "name": "Armadura de Couro Revestido com Malha de Obsidiana de Ferro",
      "emoji": "🪖",
      "icon": "assets/itens/leather_mail_obsidiana_ferro.png",
      "allowed_classes": [
        "cleric",
        "bard",
        "paladin",
        "warrior"
      ],
      "corrosion_max": 1,
      "corrosion_materials": [
        "organic",
        "metal"
      ],
      "corrosao_resistente": 0,
      "corrosao_niveis_penalidade": 1,
      "kind": "armor",
      "ac_bonus": 7,
      "descricao": "Armadura de Couro Revestido com Malha de Obsidiana de Ferro: armadura mundana que concede +7 CA. Sua estrutura é frágil contra corrosão: o primeiro nível a destrói."
    },
    {
      "id": "leather_mail_liga_titanio",
      "name": "Armadura de Couro Revestido com Malha de Liga de Titânio",
      "emoji": "🪖",
      "icon": "assets/itens/leather_mail_liga_titanio.png",
      "allowed_classes": [
        "cleric",
        "bard",
        "paladin",
        "warrior"
      ],
      "corrosion_materials": [
        "organic",
        "metal"
      ],
      "corrosao_resistente": 2,
      "corrosao_niveis_penalidade": 3,
      "kind": "armor",
      "ac_bonus": 6,
      "bonuses": [
        {
          "effect": "resist",
          "type": "physical",
          "value": 1
        }
      ],
      "descricao": "Armadura de Couro Revestido com Malha de Liga de Titânio: armadura mundana com CA +6. Tolera 2 níveis de corrosão sem penalidade; os três níveis seguintes aplicam as penalidades normais e o sexto destrói a peça. Reduz em 1 cada instância de dano físico recebido enquanto equipada."
    },
    {
      "id": "plate_aco_damasco",
      "name": "Armadura de Placas de Aço Damasco",
      "emoji": "🛡️",
      "icon": "assets/itens/plate_aco_damasco.png",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "corrosion_materials": [
        "metal"
      ],
      "corrosao_resistente": 2,
      "corrosao_niveis_penalidade": 2,
      "kind": "armor",
      "ac_bonus": 6,
      "descricao": "Armadura de Placas de Aço Damasco: armadura mundana com CA +6. Aço Damasco tolera 2 níveis de corrosão sem penalidade; depois sofre as duas penalidades normais e é destruída no nível seguinte."
    },
    {
      "id": "plate_obsidiana_ferro",
      "name": "Armadura de Placas de Obsidiana de Ferro",
      "emoji": "🛡️",
      "icon": "assets/itens/plate_obsidiana_ferro.png",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "corrosion_max": 1,
      "corrosion_materials": [
        "metal"
      ],
      "corrosao_resistente": 0,
      "corrosao_niveis_penalidade": 1,
      "kind": "armor",
      "ac_bonus": 7,
      "descricao": "Armadura de Placas de Obsidiana de Ferro: armadura mundana que concede +7 CA. Sua estrutura é frágil contra corrosão: o primeiro nível a destrói."
    },
    {
      "id": "plate_liga_titanio",
      "name": "Armadura de Placas de Liga de Titânio",
      "emoji": "🛡️",
      "icon": "assets/itens/plate_liga_titanio.png",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "corrosion_materials": [
        "metal"
      ],
      "corrosao_resistente": 2,
      "corrosao_niveis_penalidade": 3,
      "kind": "armor",
      "ac_bonus": 6,
      "bonuses": [
        {
          "effect": "resist",
          "type": "physical",
          "value": 1
        }
      ],
      "descricao": "Armadura de Placas de Liga de Titânio: armadura mundana com CA +6. Tolera 2 níveis de corrosão sem penalidade; os três níveis seguintes aplicam as penalidades normais e o sexto destrói a peça. Reduz em 1 cada instância de dano físico recebido enquanto equipada."
    },
    {
      "id": "fullplate_aco_damasco",
      "name": "Armadura Completa de Aço Damasco",
      "emoji": "🛡️",
      "icon": "assets/itens/fullplate_aco_damasco.png",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "corrosion_materials": [
        "metal"
      ],
      "corrosao_resistente": 2,
      "corrosao_niveis_penalidade": 2,
      "kind": "armor",
      "ac_bonus": 8,
      "descricao": "Armadura Completa de Aço Damasco: armadura mundana com CA +8. Aço Damasco tolera 2 níveis de corrosão sem penalidade; depois sofre as duas penalidades normais e é destruída no nível seguinte."
    },
    {
      "id": "fullplate_obsidiana_ferro",
      "name": "Armadura Completa de Obsidiana de Ferro",
      "emoji": "🛡️",
      "icon": "assets/itens/fullplate_obsidiana_ferro.png",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "corrosion_max": 1,
      "corrosion_materials": [
        "metal"
      ],
      "corrosao_resistente": 0,
      "corrosao_niveis_penalidade": 1,
      "kind": "armor",
      "ac_bonus": 9,
      "descricao": "Armadura Completa de Obsidiana de Ferro: armadura mundana que concede +9 CA. Sua estrutura é frágil contra corrosão: o primeiro nível a destrói."
    },
    {
      "id": "fullplate_liga_titanio",
      "name": "Armadura Completa de Liga de Titânio",
      "emoji": "🛡️",
      "icon": "assets/itens/fullplate_liga_titanio.png",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "corrosion_materials": [
        "metal"
      ],
      "corrosao_resistente": 2,
      "corrosao_niveis_penalidade": 3,
      "kind": "armor",
      "ac_bonus": 8,
      "bonuses": [
        {
          "effect": "resist",
          "type": "physical",
          "value": 1
        }
      ],
      "descricao": "Armadura Completa de Liga de Titânio: armadura mundana com CA +8. Tolera 2 níveis de corrosão sem penalidade; os três níveis seguintes aplicam as penalidades normais e o sexto destrói a peça. Reduz em 1 cada instância de dano físico recebido enquanto equipada."
    },
    {
      "id": "monster_leather_plate_aco_damasco",
      "name": "Armadura de Couro de Monstro e Placas de Aço Damasco",
      "emoji": "🛡️",
      "icon": "assets/itens/monster_leather_plate_aco_damasco.png",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "corrosion_materials": [
        "organic",
        "metal"
      ],
      "corrosao_resistente": 2,
      "corrosao_niveis_penalidade": 2,
      "kind": "armor",
      "ac_bonus": 7,
      "descricao": "Armadura de Couro de Monstro e Placas de Aço Damasco: armadura mundana com CA +7. Aço Damasco tolera 2 níveis de corrosão sem penalidade; depois sofre as duas penalidades normais e é destruída no nível seguinte."
    },
    {
      "id": "monster_leather_plate_obsidiana_ferro",
      "name": "Armadura de Couro de Monstro e Placas de Obsidiana de Ferro",
      "emoji": "🛡️",
      "icon": "assets/itens/monster_leather_plate_obsidiana_ferro.png",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "corrosion_max": 1,
      "corrosion_materials": [
        "organic",
        "metal"
      ],
      "corrosao_resistente": 0,
      "corrosao_niveis_penalidade": 1,
      "kind": "armor",
      "ac_bonus": 8,
      "descricao": "Armadura de Couro de Monstro e Placas de Obsidiana de Ferro: armadura mundana que concede +8 CA. Sua estrutura é frágil contra corrosão: o primeiro nível a destrói."
    },
    {
      "id": "monster_leather_plate_liga_titanio",
      "name": "Armadura de Couro de Monstro e Placas de Liga de Titânio",
      "emoji": "🛡️",
      "icon": "assets/itens/monster_leather_plate_liga_titanio.png",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "corrosion_materials": [
        "organic",
        "metal"
      ],
      "corrosao_resistente": 2,
      "corrosao_niveis_penalidade": 3,
      "kind": "armor",
      "ac_bonus": 7,
      "bonuses": [
        {
          "effect": "resist",
          "type": "physical",
          "value": 1
        }
      ],
      "descricao": "Armadura de Couro de Monstro e Placas de Liga de Titânio: armadura mundana com CA +7. Tolera 2 níveis de corrosão sem penalidade; os três níveis seguintes aplicam as penalidades normais e o sexto destrói a peça. Reduz em 1 cada instância de dano físico recebido enquanto equipada."
    },
    {
      "id": "escudo_p_freixo_negro",
      "name": "Escudo Pequeno de Freixo Negro",
      "emoji": "🛡️",
      "icon": "assets/itens/escudo_p_freixo_negro.png",
      "allowed_classes": [
        "cleric",
        "paladin",
        "warrior"
      ],
      "corrosion_materials": [
        "organic"
      ],
      "corrosao_resistente": 1,
      "corrosao_niveis_penalidade": 2,
      "kind": "shield",
      "ac_bonus": 1,
      "damage_reduction": 1,
      "descricao": "Escudo Pequeno de Freixo Negro: escudo mundano que mantém CA +1 e redução base 1. Freixo Negro tolera 1 nível de corrosão sem penalidade; depois sofre os dois níveis penalizados normais e quebra no seguinte."
    },
    {
      "id": "escudo_p_cedro_rubro",
      "name": "Escudo Pequeno de Cedro Rubro",
      "emoji": "🛡️",
      "icon": "assets/itens/escudo_p_cedro_rubro.png",
      "allowed_classes": [
        "cleric",
        "paladin",
        "warrior"
      ],
      "corrosion_max": 1,
      "corrosion_materials": [
        "organic"
      ],
      "corrosao_resistente": 0,
      "corrosao_niveis_penalidade": 1,
      "kind": "shield",
      "ac_bonus": 2,
      "damage_reduction": 1,
      "descricao": "Escudo Pequeno de Cedro Rubro: escudo mundano que concede CA +2. Cedro Rubro é frágil contra corrosão: o primeiro golpe corrosivo destrói o escudo."
    },
    {
      "id": "escudo_p_cerne_tita",
      "name": "Escudo Pequeno de Cerne de Titã",
      "emoji": "🛡️",
      "icon": "assets/itens/escudo_p_cerne_tita.png",
      "allowed_classes": [
        "cleric",
        "paladin",
        "warrior"
      ],
      "corrosion_materials": [
        "organic"
      ],
      "corrosao_resistente": 2,
      "corrosao_niveis_penalidade": 3,
      "kind": "shield",
      "ac_bonus": 1,
      "damage_reduction": 1,
      "bonuses": [],
      "descricao": "Escudo Pequeno de Cerne de Titã: escudo mundano com CA +1 e redução base 1. Tolera 2 níveis de corrosão sem penalidade; os três seguintes penalizam e o sexto quebra. O modelo pequeno não recebe redução física adicional."
    },
    {
      "id": "escudo_g_aco_damasco",
      "name": "Escudo Grande de Aço Damasco",
      "emoji": "🛡️",
      "icon": "assets/itens/escudo_g_aco_damasco.png",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "corrosion_materials": [
        "metal"
      ],
      "corrosao_resistente": 1,
      "corrosao_niveis_penalidade": 2,
      "kind": "shield",
      "ac_bonus": 2,
      "damage_reduction": 2,
      "descricao": "Escudo Grande de Aço Damasco: escudo mundano que mantém CA +2 e redução base 2. Aço Damasco tolera 1 nível de corrosão sem penalidade; depois sofre os dois níveis penalizados normais e quebra no seguinte."
    },
    {
      "id": "escudo_g_obsidiana_ferro",
      "name": "Escudo Grande de Obsidiana de Ferro",
      "emoji": "🛡️",
      "icon": "assets/itens/escudo_g_obsidiana_ferro.png",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "corrosion_max": 1,
      "corrosion_materials": [
        "metal"
      ],
      "corrosao_resistente": 0,
      "corrosao_niveis_penalidade": 1,
      "kind": "shield",
      "ac_bonus": 3,
      "damage_reduction": 2,
      "descricao": "Escudo Grande de Obsidiana de Ferro: escudo mundano que concede CA +3. Obsidiana de Ferro é frágil contra corrosão: o primeiro golpe corrosivo destrói o escudo."
    },
    {
      "id": "escudo_g_liga_titanio",
      "name": "Escudo Grande de Liga de Titânio",
      "emoji": "🛡️",
      "icon": "assets/itens/escudo_g_liga_titanio.png",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "corrosion_materials": [
        "metal"
      ],
      "corrosao_resistente": 2,
      "corrosao_niveis_penalidade": 3,
      "kind": "shield",
      "ac_bonus": 2,
      "damage_reduction": 2,
      "bonuses": [
        {
          "effect": "resist",
          "type": "physical",
          "value": 1
        }
      ],
      "descricao": "Escudo Grande de Liga de Titânio: escudo mundano com CA +2 e redução base 2. Tolera 2 níveis de corrosão sem penalidade; os três seguintes penalizam e o sexto quebra. Também reduz em 1 cada instância de dano físico recebido; acumula com outras reduções."
    },
    {
      "id": "escudo_torre_aco_damasco",
      "name": "Escudo Torre Romano de Aço Damasco",
      "emoji": "🛡️",
      "icon": "assets/itens/escudo_torre_aco_damasco.png",
      "allowed_classes": [
        "paladin"
      ],
      "corrosion_materials": [
        "metal"
      ],
      "corrosao_resistente": 1,
      "corrosao_niveis_penalidade": 2,
      "kind": "shield",
      "ac_bonus": 3,
      "damage_reduction": 2,
      "descricao": "Escudo Torre Romano de Aço Damasco: escudo mundano que mantém CA +3 e redução base 2. Aço Damasco tolera 1 nível de corrosão sem penalidade; depois sofre os dois níveis penalizados normais e quebra no seguinte."
    },
    {
      "id": "escudo_torre_obsidiana_ferro",
      "name": "Escudo Torre Romano de Obsidiana de Ferro",
      "emoji": "🛡️",
      "icon": "assets/itens/escudo_torre_obsidiana_ferro.png",
      "allowed_classes": [
        "paladin"
      ],
      "corrosion_max": 1,
      "corrosion_materials": [
        "metal"
      ],
      "corrosao_resistente": 0,
      "corrosao_niveis_penalidade": 1,
      "kind": "shield",
      "ac_bonus": 4,
      "damage_reduction": 2,
      "descricao": "Escudo Torre Romano de Obsidiana de Ferro: escudo mundano que concede CA +4. Obsidiana de Ferro é frágil contra corrosão: o primeiro golpe corrosivo destrói o escudo."
    },
    {
      "id": "escudo_torre_liga_titanio",
      "name": "Escudo Torre Romano de Liga de Titânio",
      "emoji": "🛡️",
      "icon": "assets/itens/escudo_torre_liga_titanio.png",
      "allowed_classes": [
        "paladin"
      ],
      "corrosion_materials": [
        "metal"
      ],
      "corrosao_resistente": 2,
      "corrosao_niveis_penalidade": 3,
      "kind": "shield",
      "ac_bonus": 3,
      "damage_reduction": 2,
      "bonuses": [
        {
          "effect": "resist",
          "type": "physical",
          "value": 1
        }
      ],
      "descricao": "Escudo Torre Romano de Liga de Titânio: escudo mundano com CA +3 e redução base 2. Tolera 2 níveis de corrosão sem penalidade; os três seguintes penalizam e o sexto quebra. Também reduz em 1 cada instância de dano físico recebido; acumula com outras reduções."
    },
    {
      "id": "escudo_madeira_grande_freixo_negro",
      "name": "Escudo Grande de Madeira Reforçado de Freixo Negro",
      "emoji": "🛡️",
      "icon": "assets/itens/escudo_madeira_grande_freixo_negro.png",
      "allowed_classes": [
        "cleric",
        "warrior",
        "paladin"
      ],
      "corrosion_materials": [
        "organic"
      ],
      "corrosao_resistente": 1,
      "corrosao_niveis_penalidade": 2,
      "kind": "shield",
      "ac_bonus": 2,
      "damage_reduction": 1,
      "descricao": "Escudo Grande de Madeira Reforçado de Freixo Negro: escudo mundano que mantém CA +2 e redução base 1. Freixo Negro tolera 1 nível de corrosão sem penalidade; depois sofre os dois níveis penalizados normais e quebra no seguinte."
    },
    {
      "id": "escudo_madeira_grande_cedro_rubro",
      "name": "Escudo Grande de Madeira Reforçado de Cedro Rubro",
      "emoji": "🛡️",
      "icon": "assets/itens/escudo_madeira_grande_cedro_rubro.png",
      "allowed_classes": [
        "cleric",
        "warrior",
        "paladin"
      ],
      "corrosion_max": 1,
      "corrosion_materials": [
        "organic"
      ],
      "corrosao_resistente": 0,
      "corrosao_niveis_penalidade": 1,
      "kind": "shield",
      "ac_bonus": 3,
      "damage_reduction": 1,
      "descricao": "Escudo Grande de Madeira Reforçado de Cedro Rubro: escudo mundano que concede CA +3. Cedro Rubro é frágil contra corrosão: o primeiro golpe corrosivo destrói o escudo."
    },
    {
      "id": "escudo_madeira_grande_cerne_tita",
      "name": "Escudo Grande de Madeira Reforçado de Cerne de Titã",
      "emoji": "🛡️",
      "icon": "assets/itens/escudo_madeira_grande_cerne_tita.png",
      "allowed_classes": [
        "cleric",
        "warrior",
        "paladin"
      ],
      "corrosion_materials": [
        "organic"
      ],
      "corrosao_resistente": 2,
      "corrosao_niveis_penalidade": 3,
      "kind": "shield",
      "ac_bonus": 2,
      "damage_reduction": 1,
      "bonuses": [
        {
          "effect": "resist",
          "type": "physical",
          "value": 1
        }
      ],
      "descricao": "Escudo Grande de Madeira Reforçado de Cerne de Titã: escudo mundano com CA +2 e redução base 1. Tolera 2 níveis de corrosão sem penalidade; os três seguintes penalizam e o sexto quebra. Também reduz em 1 cada instância de dano físico recebido; acumula com outras reduções."
    },
    {
      "id": "aljava_pequena",
      "name": "Aljava Pequena",
      "emoji": "🏹",
      "icon": "assets/itens/aljava.png",
      "item_slot": "off_hand",
      "effect": "quiver",
      "quiver_slots_capacity": 2,
      "descricao": "Equipada na mão secundária, oferece 2 espaços para até 40 flechas ou virotes cada. O conteúdo permanece na aljava ao desequipá-la."
    },
    {
      "id": "aljava_grande",
      "name": "Aljava Grande",
      "emoji": "🏹",
      "icon": "assets/itens/aljava.png",
      "item_slot": "off_hand",
      "effect": "quiver",
      "quiver_slots_capacity": 3,
      "descricao": "Equipada na mão secundária, oferece 3 espaços para até 40 flechas ou virotes cada. O conteúdo permanece na aljava ao desequipá-la."
    },
    {
      "id": "mini_aljava",
      "name": "Mini Aljava",
      "emoji": "🏹",
      "icon": "assets/itens/aljava.png",
      "item_slot": "item",
      "effect": "quiver",
      "quiver_slots_capacity": 1,
      "descricao": "Equipada em um espaço de item, oferece 1 espaço para até 40 flechas ou virotes. O conteúdo permanece na aljava ao desequipá-la."
    },
    {
      "id": "kit_reparo_campo",
      "name": "Kit de Reparo",
      "emoji": "🧰",
      "icon": "assets/itens/kit_reparo.png",
      "item_slot": "bag",
      "effect": "repair_corrosion",
      "value": 1,
      "descricao": "Ação principal. Remove 1 nível de corrosão de uma arma, armadura ou escudo danificado. Não recupera peças destruídas."
    },
    {
      "id": "flechas",
      "name": "Flechas (×10)",
      "emoji": "🏹",
      "item_slot": "ammo",
      "effect": "ammo",
      "ammo_type": "flechas",
      "ammo_count": 10
    },
    {
      "id": "virotes",
      "name": "Virotes (×10)",
      "emoji": "🏹",
      "item_slot": "ammo",
      "effect": "ammo",
      "ammo_type": "virotes",
      "ammo_count": 10
    },
    {
      "id": "flechas_prata",
      "name": "Flechas de Prata (×10)",
      "emoji": "🏹",
      "damage_bonus": 1,
      "item_slot": "ammo",
      "effect": "ammo",
      "silver": true,
      "ammo_type": "flechas_prata",
      "ammo_count": 10
    },
    {
      "id": "virotes_prata",
      "name": "Virotes de Prata (×10)",
      "emoji": "🏹",
      "damage_bonus": 1,
      "item_slot": "ammo",
      "effect": "ammo",
      "silver": true,
      "ammo_type": "virotes_prata",
      "ammo_count": 10
    },
    {
      "id": "flechas_magicas",
      "name": "Flechas Mágicas (×10)",
      "emoji": "🏹",
      "icon": "assets/itens magicos/flechas_magicas.png",
      "atk_bonus": 1,
      "damage_bonus": 1,
      "magical": true,
      "item_slot": "ammo",
      "effect": "ammo",
      "ammo_type": "flechas_magicas",
      "ammo_count": 10,
      "descricao": "Pacote com 10 flechas mágicas. Cada disparo concede +1 no acerto e no dano."
    },
    {
      "id": "flechas_magicas_mais_2",
      "name": "Flechas Mágicas +2 (×10)",
      "emoji": "🏹",
      "icon": "assets/itens magicos/flechas_magicas.png",
      "atk_bonus": 2,
      "damage_bonus": 2,
      "magical": true,
      "item_slot": "ammo",
      "effect": "ammo",
      "ammo_type": "flechas_magicas_mais_2",
      "ammo_count": 10,
      "descricao": "Pacote com 10 flechas mágicas. Cada disparo concede +2 no acerto e no dano."
    },
    {
      "id": "virotes_magicos",
      "name": "Virotes Mágicos (×10)",
      "emoji": "🏹",
      "icon": "assets/itens magicos/virotes_magicos.png",
      "atk_bonus": 1,
      "damage_bonus": 1,
      "magical": true,
      "item_slot": "ammo",
      "effect": "ammo",
      "ammo_type": "virotes_magicos",
      "ammo_count": 10,
      "descricao": "Pacote com 10 virotes mágicos. Cada disparo concede +1 no acerto e no dano."
    },
    {
      "id": "virotes_magicos_mais_2",
      "name": "Virotes Mágicos +2 (×10)",
      "emoji": "🏹",
      "icon": "assets/itens magicos/virotes_magicos.png",
      "atk_bonus": 2,
      "damage_bonus": 2,
      "magical": true,
      "item_slot": "ammo",
      "effect": "ammo",
      "ammo_type": "virotes_magicos_mais_2",
      "ammo_count": 10,
      "descricao": "Pacote com 10 virotes mágicos. Cada disparo concede +2 no acerto e no dano."
    },
    {
      "id": "flechas_cristal_actus",
      "name": "Flechas de Cristal Actus (×10)",
      "emoji": "🏹",
      "icon": "assets/itens/flechas_cristal_actus.png",
      "crit_min_nat_roll": 19,
      "item_slot": "ammo",
      "effect": "ammo",
      "ammo_type": "flechas_cristal_actus",
      "ammo_count": 10,
      "descricao": "Pacote com 10 flechas. Cada disparo que acerta com resultado natural 19 ou 20 é crítico. Se a arma já tiver margem crítica mais ampla, prevalece a da arma; as faixas não se somam. Uma flecha é consumida a cada disparo, mesmo que erre."
    },
    {
      "id": "virotes_cristal_actus",
      "name": "Virotes de Cristal Actus (×10)",
      "emoji": "🏹",
      "icon": "assets/itens/virotes_cristal_actus.png",
      "crit_min_nat_roll": 19,
      "item_slot": "ammo",
      "effect": "ammo",
      "ammo_type": "virotes_cristal_actus",
      "ammo_count": 10,
      "descricao": "Pacote com 10 virotes. Cada disparo que acerta com resultado natural 19 ou 20 é crítico. Se a arma já tiver margem crítica mais ampla, prevalece a da arma; as faixas não se somam. Um virote é consumido a cada disparo, mesmo que erre."
    },
    {
      "id": "flechas_cristal_fragmentacao",
      "name": "Flechas de Cristal de Fragmentação (×10)",
      "emoji": "🏹",
      "icon": "assets/itens/flechas_cristal_fragmentacao.png",
      "item_slot": "ammo",
      "effect": "ammo",
      "ammo_type": "flechas_cristal_fragmentacao",
      "ammo_count": 10,
      "descricao": "Pacote com 10 flechas. Não amplia a margem crítica. Em um acerto crítico, usa multiplicador ×3 no dado da arma + modificador do atributo, substituindo o multiplicador crítico normal da arma, sem acumular. Bônus fixos e danos adicionais são somados normalmente, sem multiplicação. Uma flecha é consumida a cada disparo, mesmo que erre."
    },
    {
      "id": "virotes_cristal_fragmentacao",
      "name": "Virotes de Cristal de Fragmentação (×10)",
      "emoji": "🏹",
      "icon": "assets/itens/virotes_cristal_fragmentacao.png",
      "item_slot": "ammo",
      "effect": "ammo",
      "ammo_type": "virotes_cristal_fragmentacao",
      "ammo_count": 10,
      "descricao": "Pacote com 10 virotes. Não amplia a margem crítica. Em um acerto crítico, usa multiplicador ×3 no dado da arma + modificador do atributo, substituindo o multiplicador crítico normal da arma, sem acumular. Bônus fixos e danos adicionais são somados normalmente, sem multiplicação. Um virote é consumido a cada disparo, mesmo que erre."
    },
    {
      "id": "virote_incendiario",
      "name": "Virotes Incendiários (×5)",
      "emoji": "🔥",
      "item_slot": "ammo",
      "effect": "ammo",
      "ammo_type": "virotes_incendiarios",
      "ammo_count": 5,
      "extra_damage": "1d4",
      "extra_damage_types": [
        "fire"
      ]
    },
    {
      "id": "flecha_incendiaria",
      "name": "Flechas Incendiárias (×5)",
      "emoji": "🔥",
      "item_slot": "ammo",
      "effect": "ammo",
      "ammo_type": "flechas_incendiarias",
      "ammo_count": 5,
      "extra_damage": "1d4",
      "extra_damage_types": [
        "fire"
      ]
    },
    {
      "id": "flechas_explosivas",
      "name": "Flechas Explosivas",
      "emoji": "💥",
      "icon": "assets/itens magicos/municao_explosiva.png",
      "item_slot": "ammo",
      "effect": "ammo",
      "ammo_type": "flechas_explosivas",
      "ammo_count": 5,
      "descricao": "Pacote com 5 flechas. Ao acertar, causa +1d6 de dano físico ao alvo e 1d6 às outras criaturas em raio 1 (Reflexos CD 12 reduz à metade). A explosão pode atingir aliados."
    },
    {
      "id": "virotes_explosivos",
      "name": "Virotes Explosivos",
      "emoji": "💥",
      "icon": "assets/itens magicos/municao_explosiva.png",
      "item_slot": "ammo",
      "effect": "ammo",
      "ammo_type": "virotes_explosivos",
      "ammo_count": 5,
      "descricao": "Pacote com 5 virotes. Ao acertar, causa +1d6 de dano físico ao alvo e 1d6 às outras criaturas em raio 1 (Reflexos CD 12 reduz à metade). A explosão pode atingir aliados."
    },
    {
      "id": "laminas_riposta",
      "name": "Lâminas de Riposta",
      "emoji": "🗡️",
      "icon": "assets/itens/laminas_de_riposta.png",
      "allowed_classes": [
        "rogue"
      ],
      "item_slot": "bag",
      "effect": "counter_blades",
      "value": 2,
      "descricao": "Consumível do Ladino. Quando um ataque corpo a corpo errar contra você e o inimigo estiver adjacente, pode gastar uma lâmina para fazer um contra-ataque corpo a corpo de Destreza que causa 2 de dano. Uma vez por rodada. Pilha máxima: 10."
    },
    {
      "id": "veneno_fungo_acre",
      "name": "Fungo Acre",
      "emoji": "🍄",
      "item_slot": "bag",
      "effect": "coat_poison",
      "value": 0,
      "veneno_id": "veneno_fungo_acre",
      "descricao": "Fortitude CD 10 anula. Se falhar: 1 dano por rodada durante 1d4 rodadas."
    },
    {
      "id": "veneno_dor_escarlate",
      "name": "Dor Escarlate",
      "emoji": "🩸",
      "item_slot": "bag",
      "effect": "coat_poison",
      "value": 0,
      "veneno_id": "veneno_dor_escarlate",
      "descricao": "Fortitude CD 12 anula. Se falhar: 1 dano por rodada durante 1d6 rodadas."
    },
    {
      "id": "veneno_ardonia_negra",
      "name": "Ardonia Negra",
      "emoji": "🕷️",
      "item_slot": "bag",
      "effect": "coat_poison",
      "value": 0,
      "veneno_id": "veneno_ardonia_negra",
      "descricao": "Fortitude CD 14 anula. Se falhar: 1 dano por rodada durante 2d4 rodadas."
    },
    {
      "id": "elixir",
      "name": "Elixir da Força",
      "emoji": "⚗️",
      "item_slot": "bag",
      "effect": "atk_bonus",
      "value": 3
    },
    {
      "id": "antidote",
      "name": "Antídoto",
      "emoji": "💚",
      "item_slot": "bag",
      "effect": "cure_poison",
      "value": 0,
      "descricao": "Neutraliza venenos e protege contra novos por 1d4 rodadas."
    },
    {
      "id": "oleo_dissolvente",
      "name": "Óleo Dissolvente",
      "emoji": "🫗",
      "item_slot": "bag",
      "effect": "cure_petrification",
      "value": 0,
      "descricao": "Dissolve a pedra: cura petrificação e protege por 1d4 rodadas."
    },
    {
      "id": "elixir_depurativo",
      "name": "Elixir Depurativo",
      "emoji": "🧴",
      "item_slot": "bag",
      "effect": "cure_disease",
      "value": 0,
      "descricao": "Purga doenças do corpo e protege por 1d4 rodadas."
    },
    {
      "id": "vela_escuridao",
      "name": "Vela da Escuridão",
      "emoji": "🕯️",
      "item_slot": "bag",
      "effect": "veil_shadow",
      "value": 2,
      "descricao": "Ação bônus. Fica oculto até o fim do próximo turno (+1 rodada); o próximo ataque tem vantagem. Para o Ladino, o próximo ataque ativa automaticamente o Ataque Furtivo."
    },
    {
      "id": "vela_reveladora",
      "name": "Vela Reveladora",
      "emoji": "🕯️",
      "icon": "assets/itens/vela_reveladora.png",
      "item_slot": "bag",
      "effect": "reveal_traps_potion",
      "value": 10,
      "descricao": "Ação bônus. Por 10 rodadas, revela para todo o grupo as armadilhas ativas em um raio de 3 casas ao redor do herói. O raio acompanha o herói; a vela não aciona nem desarma armadilhas."
    },
    {
      "id": "lampada_vigilia_arcana",
      "name": "Lâmpada da Vigília Arcana",
      "emoji": "🏮",
      "icon": "assets/itens/lampada_vigilia_arcana.png",
      "item_slot": "bag",
      "effect": "arcane_vigilance_potion",
      "value": 10,
      "descricao": "Ação bônus. Por 10 rodadas, revela para o grupo criaturas ocultas nas sombras em um raio móvel de 3 casas ao redor de qualquer herói ativo. A revelação não encerra a ocultação; a criatura deixa de ser vista ao sair do raio ou ao fim da duração."
    },
    {
      "id": "ignus_fatus",
      "name": "Ignus Fatus",
      "emoji": "👻",
      "icon": "assets/itens/ignus_fatus.png",
      "item_slot": "bag",
      "effect": "illusion_lure",
      "value": 2,
      "descricao": "Ação bônus. Cria uma imagem fantasmagórica imóvel do herói em uma casa livre e visível a até 6 casas. Monstros automáticos que a percebam a perseguem. Dura 2 rodadas; o primeiro ataque a dissipa sem ferir o herói. Só é possível manter uma ilusão ativa por vez."
    },
    {
      "id": "fata_morgana",
      "name": "Fata Morgana",
      "emoji": "🪞",
      "icon": "assets/itens/fata_morgana.png",
      "item_slot": "bag",
      "effect": "illusion_lure",
      "value": 4,
      "descricao": "Ação bônus. Cria uma imagem realista do herói em uma casa livre e visível a até 6 casas. Monstros automáticos que a percebam a perseguem. Dura 4 rodadas; antes das ações do herói, pode mover até 6 casas uma vez por turno. O primeiro ataque a dissipa sem ferir o herói. Só é possível manter uma ilusão ativa por vez."
    },
    {
      "id": "solucao_mecanismo",
      "name": "Solução do Mecanismo",
      "emoji": "📦",
      "icon": "assets/itens/solucao_mecanismo.png",
      "item_slot": "bag",
      "effect": "disarm_traps_area",
      "value": 3,
      "descricao": "Ação bônus. Antes de confirmar, mostra o raio de 3 casas ao redor do herói. Desarma sem teste todas as armadilhas ativas na área, inclusive ocultas e as embutidas em baús e objetos. Concede XP por armadilha desarmada, em dobro para as permanentes; não recupera ouro."
    },
    {
      "id": "moeda_da_sorte",
      "name": "Moeda da Sorte",
      "emoji": "🪙",
      "item_slot": "bag",
      "effect": "luck_coin",
      "value": 1,
      "descricao": "Ação bônus. Consome a moeda ao ativar. A primeira falha do herói em um ataque ou teste de resistência é rolada novamente; o segundo resultado vale. Permanece ativa até disparar."
    },
    {
      "id": "ring_str",
      "name": "Anel da Precisão",
      "emoji": "💍",
      "icon": "assets/itens/ring_str.png",
      "item_slot": "ring",
      "effect": "atk",
      "value": 1,
      "descricao": "+1 de acerto em ataques enquanto estiver equipado."
    },
    {
      "id": "anel_impacto",
      "name": "Anel do Impacto",
      "emoji": "💍",
      "icon": "assets/itens/ring.png",
      "item_slot": "ring",
      "effect": "damage_bonus",
      "value": 1,
      "descricao": "+1 de dano por acerto com armas corpo a corpo ou à distância."
    },
    {
      "id": "anel_supremacia",
      "name": "Anel da Supremacia",
      "emoji": "💍",
      "icon": "assets/itens/ring_vita.png",
      "item_slot": "ring",
      "effect": "atk",
      "value": 1,
      "bonuses": [
        {
          "effect": "damage_bonus",
          "value": 1
        }
      ],
      "descricao": "+1 de acerto e +1 de dano por acerto com armas corpo a corpo ou à distância."
    },
    {
      "id": "anel_caminhante_incansavel",
      "name": "Anel do Caminhante Incansável",
      "emoji": "💍",
      "icon": "assets/itens/anel_caminhante_incansavel.png",
      "magical": true,
      "item_slot": "ring",
      "effect": "fome_max",
      "value": 10,
      "bonuses": [
        {
          "effect": "sede_max",
          "value": 10
        }
      ],
      "descricao": "+10 aos máximos de fome e sede enquanto estiver equipado."
    },
    {
      "id": "anel_peregrino_vigilante",
      "name": "Anel do Peregrino Vigilante",
      "emoji": "💍",
      "icon": "assets/itens/anel_peregrino_vigilante.png",
      "magical": true,
      "item_slot": "ring",
      "effect": "vision",
      "value": 2,
      "bonuses": [
        {
          "effect": "save_bonus",
          "value": 1
        },
        {
          "effect": "fome_max",
          "value": 5
        },
        {
          "effect": "sede_max",
          "value": 5
        }
      ],
      "descricao": "+2 de visão, +1 em todos os testes de resistência e +5 aos máximos de fome e sede enquanto estiver equipado."
    },
    {
      "id": "ring_vita",
      "name": "Anel da Vitalidade",
      "emoji": "💍",
      "icon": "assets/itens/anel_vitalidade_coracao.png",
      "item_slot": "ring",
      "effect": "maxhp",
      "value": 5,
      "descricao": "+5 de vida máxima enquanto equipado."
    },
    {
      "id": "anel_vitalidade_menor",
      "name": "Anel da Vitalidade Menor",
      "emoji": "💍",
      "icon": "assets/itens/anel_vitalidade_menor.png",
      "item_slot": "ring",
      "effect": "maxhp",
      "value": 2,
      "descricao": "+2 de vida máxima enquanto equipado."
    },
    {
      "id": "anel_touro_ferro",
      "name": "Anel do Touro de Ferro",
      "emoji": "💍",
      "icon": "assets/itens/anel_touro_ferro.png",
      "item_slot": "ring",
      "effect": "str_",
      "value": 4,
      "descricao": "+4 de Força enquanto estiver equipado."
    },
    {
      "id": "anel_olho_esfinge",
      "name": "Anel do Olho da Esfinge",
      "emoji": "💍",
      "icon": "assets/itens/anel_olho_esfinge.png",
      "magical": true,
      "item_slot": "ring",
      "effect": "int_",
      "value": 4,
      "descricao": "+4 de Inteligência enquanto estiver equipado."
    },
    {
      "id": "anel_bastiao_basalto",
      "name": "Anel do Bastião de Basalto",
      "emoji": "💍",
      "icon": "assets/itens/anel_bastiao_basalto.png",
      "item_slot": "ring",
      "effect": "con_",
      "value": 4,
      "descricao": "+4 de Constituição enquanto estiver equipado."
    },
    {
      "id": "anel_danca_vento",
      "name": "Anel da Dança do Vento",
      "emoji": "💍",
      "icon": "assets/itens/anel_danca_vento.png",
      "item_slot": "ring",
      "effect": "dex",
      "value": 4,
      "descricao": "+4 de Destreza enquanto estiver equipado."
    },
    {
      "id": "anel_tigre",
      "name": "Anel do Tigre",
      "emoji": "💍",
      "icon": "assets/itens/anel_tigre.png",
      "item_slot": "ring",
      "effect": "dex",
      "value": 2,
      "bonuses": [
        {
          "effect": "str_",
          "value": 2
        }
      ],
      "descricao": "+2 de Destreza e +2 de Força enquanto estiver equipado."
    },
    {
      "id": "anel_urso_cinzento",
      "name": "Anel do Urso Cinzento",
      "emoji": "💍",
      "icon": "assets/itens/anel_urso_cinzento.png",
      "item_slot": "ring",
      "effect": "str_",
      "value": 3,
      "bonuses": [
        {
          "effect": "con_",
          "value": 2
        }
      ],
      "descricao": "+3 de Força e +2 de Constituição enquanto estiver equipado."
    },
    {
      "id": "anel_negro_corvo",
      "name": "Anel Negro do Corvo",
      "emoji": "💍",
      "icon": "assets/itens/anel_negro_corvo.png",
      "item_slot": "ring",
      "effect": "int_",
      "value": 1,
      "bonuses": [
        {
          "effect": "dex",
          "value": 1
        },
        {
          "effect": "spd",
          "value": 1
        }
      ],
      "descricao": "+1 de Inteligência, +1 de Destreza e +1 de movimento enquanto estiver equipado."
    },
    {
      "id": "anel_aguia",
      "name": "Anel da Águia",
      "emoji": "💍",
      "icon": "assets/itens/anel_aguia.png",
      "item_slot": "ring",
      "effect": "dex",
      "value": 2,
      "bonuses": [
        {
          "effect": "vision",
          "value": 2
        }
      ],
      "descricao": "+2 de Destreza e +2 de visão enquanto estiver equipado."
    },
    {
      "id": "anel_protecao",
      "name": "Anel de Proteção",
      "emoji": "💍",
      "icon": "assets/itens/ring.png",
      "item_slot": "ring",
      "effect": "def_",
      "value": 1,
      "descricao": "+1 de Classe de Armadura enquanto estiver equipado."
    },
    {
      "id": "anel_vigia",
      "name": "Anel do Vigia",
      "emoji": "💍",
      "icon": "assets/itens/ring.png",
      "item_slot": "ring",
      "effect": "vision",
      "value": 2,
      "descricao": "+2 de visão enquanto estiver equipado."
    },
    {
      "id": "bracelete_guarda_reflexa",
      "name": "Bracelete da Guarda Reflexa",
      "emoji": "🛡️",
      "icon": "assets/itens magicos/bracelete_guarda_reflexa.png",
      "magical": true,
      "bracelet_reaction_die": "1d8",
      "bracelet_reaction_cooldown": 8,
      "item_slot": "ring",
      "descricao": "Enquanto equipado no slot de anel, quando um ataque acertar você, pode escolher reduzir o dano em 1d8 (mínimo 0). A escolha é opcional e a recarga de 8 rodadas só começa se ativar."
    },
    {
      "id": "bracelete_guarda_reflexa_maior",
      "name": "Bracelete Maior da Guarda Reflexa",
      "emoji": "🛡️",
      "icon": "assets/itens magicos/bracelete_guarda_reflexa.png",
      "magical": true,
      "bracelet_reaction_die": "2d8",
      "bracelet_reaction_cooldown": 8,
      "item_slot": "ring",
      "descricao": "Enquanto equipado no slot de anel, quando um ataque acertar você, pode escolher reduzir o dano em 2d8 (mínimo 0). A escolha é opcional e a recarga de 8 rodadas só começa se ativar."
    },
    {
      "id": "helm_iron",
      "name": "Elmo de Ferro",
      "emoji": "⛑️",
      "allowed_classes": [
        "warrior",
        "cleric",
        "ranger",
        "paladin"
      ],
      "item_slot": "head",
      "effect": "def_",
      "value": 1
    },
    {
      "id": "circlet",
      "name": "Tiara Arcana",
      "emoji": "👑",
      "allowed_classes": [
        "mage",
        "cleric",
        "rogue",
        "ranger",
        "bard"
      ],
      "item_slot": "head",
      "effect": "def_",
      "value": 1,
      "bonuses": [
        {
          "effect": "maxhp",
          "value": 2
        }
      ],
      "descricao": "+1 de Classe de Armadura e +2 de vida máxima enquanto equipada."
    },
    {
      "id": "tiara_arcana_aprimorada",
      "name": "Tiara Arcana Aprimorada",
      "emoji": "👑",
      "icon": "assets/itens/tiara_arcana_aprimorada.png",
      "allowed_classes": [
        "mage",
        "cleric",
        "rogue",
        "ranger",
        "bard"
      ],
      "magical": true,
      "item_slot": "head",
      "effect": "def_",
      "value": 2,
      "bonuses": [
        {
          "effect": "maxhp",
          "value": 5
        }
      ],
      "descricao": "+2 de Classe de Armadura e +5 de vida máxima enquanto equipada. Uso exclusivo de Mago, Clérigo, Ladino, Patrulheiro e Bardo."
    },
    {
      "id": "amulet_alcance_arcano",
      "name": "Amuleto do Alcance Arcano",
      "emoji": "📿",
      "icon": "assets/itens/amulet.png",
      "item_slot": "item",
      "effect": "spell_range",
      "value": 1,
      "descricao": "+1 quadrado ao alcance de lançamento das magias enquanto equipado."
    },
    {
      "id": "ultimo_suspiro",
      "name": "Último Suspiro",
      "emoji": "📿",
      "icon": "assets/itens/ultimo_suspiro.png",
      "item_slot": "item",
      "effect": "death_ward",
      "value": 1,
      "descricao": "Enquanto equipado, evita uma morte: ao chegar a 0 PV, o herói fica com 1 PV e este amuleto é consumido. Duas cópias equipadas concedem duas proteções, uma por vez."
    },
    {
      "id": "tiara_expansao_arcana",
      "name": "Tiara da Expansão Arcana",
      "emoji": "👑",
      "icon": "assets/itens/circlet.png",
      "allowed_classes": [
        "mage",
        "cleric"
      ],
      "item_slot": "head",
      "effect": "spell_area",
      "value": 1,
      "descricao": "+1 quadrado de raio nas magias de área enquanto equipada. Acumula com o Cajado Arcano. Uso exclusivo do Mago e do Clérigo."
    },
    {
      "id": "tiara_vigilia_arcana",
      "name": "Tiara da Vigília Arcana",
      "emoji": "👑",
      "icon": "assets/itens/tiara_vigilia_arcana.png",
      "allowed_classes": [
        "rogue",
        "ranger",
        "mage",
        "cleric"
      ],
      "granted_ability": "guild_sorrateiro",
      "magical": true,
      "item_slot": "head",
      "effect": "vision",
      "value": 1,
      "bonuses": [
        {
          "effect": "percepcao",
          "value": 1
        }
      ],
      "descricao": "+1 de visão e +1 de Percepção. Enquanto equipada, concede Sorrateiro, que revela o círculo do alcance de visão dos monstros visíveis. Uso exclusivo de Ladino, Patrulheiro, Mago e Clérigo."
    },
    {
      "id": "boina_batedor",
      "name": "Boina do Batedor",
      "emoji": "🧢",
      "icon": "assets/itens/chapeu1.png",
      "item_slot": "head",
      "effect": "vision",
      "value": 1,
      "bonuses": [
        {
          "effect": "percepcao",
          "value": 1
        }
      ],
      "descricao": "+1 de visão e +1 de Percepção enquanto equipada."
    },
    {
      "id": "boina_alerta",
      "name": "Boina do Alerta",
      "emoji": "🧢",
      "icon": "assets/itens/chapeu1.png",
      "item_slot": "head",
      "effect": "vision",
      "value": 1,
      "bonuses": [
        {
          "effect": "save_bonus",
          "value": 1
        }
      ],
      "descricao": "+1 de visão e +1 em todos os testes de resistência enquanto equipada."
    },
    {
      "id": "boina_gatuno",
      "name": "Boina do Gatuno",
      "emoji": "🧢",
      "icon": "assets/itens/chapeu1.png",
      "item_slot": "head",
      "hide_bonus": 2,
      "descricao": "+2 nos testes de Esconder nas Sombras do Ladino enquanto equipada. Acumula com a especialização e com o Manto das Sombras."
    },
    {
      "id": "chapeu_aventureiro",
      "name": "Chapéu do Aventureiro",
      "emoji": "🤠",
      "icon": "assets/itens/chapeu_aventureiro.png",
      "item_slot": "head",
      "effect": "vision",
      "value": 1,
      "bonuses": [
        {
          "effect": "initiative",
          "value": 1
        },
        {
          "effect": "fome_max",
          "value": 5
        },
        {
          "effect": "sede_max",
          "value": 5
        }
      ],
      "descricao": "+1 de visão, +1 de iniciativa e +5 aos máximos de fome e sede enquanto equipado."
    },
    {
      "id": "oculos_terceiro_olho",
      "name": "Óculos do Terceiro Olho",
      "emoji": "👓",
      "icon": "assets/itens/oculos_olho_atento.png",
      "magical": true,
      "item_slot": "head",
      "effect": "perception_bonus",
      "value": 5,
      "descricao": "+5 em Percepção enquanto equipado."
    },
    {
      "id": "oculos_olheiro",
      "name": "Óculos do Olheiro",
      "emoji": "👓",
      "icon": "assets/itens/oculos_olheiro.png",
      "allowed_classes": [
        "rogue"
      ],
      "magical": true,
      "item_slot": "head",
      "effect": "perception_bonus",
      "value": 2,
      "descricao": "+2 em Percepção. Enquanto Detectar Armadilhas estiver ativo, permite testar uma vez por rodada para perceber inimigos escondidos próximos. O sucesso revela o alvo para o Ladino até o fim da rodada. Exclusivo do Ladino."
    },
    {
      "id": "oculos_revelacao",
      "name": "Óculos da Revelação",
      "emoji": "👓",
      "icon": "assets/itens/oculos_revelacao.png",
      "allowed_classes": [
        "rogue"
      ],
      "magical": true,
      "item_slot": "head",
      "effect": "perception_bonus",
      "value": 2,
      "descricao": "+2 em Percepção. Enquanto Detectar Armadilhas estiver ativo, permite testar uma vez por rodada para perceber inimigos escondidos próximos e tentar detectar inimigos invisíveis com penalidade de -4. O sucesso revela o alvo para o Ladino até o fim da rodada. Exclusivo do Ladino."
    },
    {
      "id": "bolsa_bugigangas_pequena",
      "name": "Bolsa de Bugigangas Mortais Pequena",
      "emoji": "👜",
      "icon": "assets/itens/bolsa_bugigangas_pequena.png",
      "allowed_classes": [
        "rogue"
      ],
      "item_slot": "item",
      "effect": "trap_satchel",
      "descricao": "Guarda automaticamente até 2 armadilhas de um único tipo após desarmá-las com sucesso. Cada carga permite posicionar uma armadilha daquele tipo sem gastar ouro.",
      "max_trap_types": 1,
      "max_traps_per_type": 2
    },
    {
      "id": "bolsa_bugigangas_simples",
      "name": "Bolsa de Bugigangas Mortais Simples",
      "emoji": "👜",
      "icon": "assets/itens/bolsa_bugigangas_simples.png",
      "allowed_classes": [
        "rogue"
      ],
      "item_slot": "item",
      "effect": "trap_satchel",
      "descricao": "Guarda automaticamente até 4 armadilhas de cada um de 2 tipos diferentes após desarmá-las. Cada carga permite posicionar uma armadilha daquele tipo sem gastar ouro.",
      "max_trap_types": 2,
      "max_traps_per_type": 4
    },
    {
      "id": "bolsa_bugigangas_intermediaria",
      "name": "Bolsa de Bugigangas Mortais Intermediária",
      "emoji": "👜",
      "icon": "assets/itens/bolsa_bugigangas_intermediaria.png",
      "allowed_classes": [
        "rogue"
      ],
      "item_slot": "item",
      "effect": "trap_satchel",
      "descricao": "Guarda automaticamente até 4 armadilhas de cada um de 4 tipos diferentes após desarmá-las. Cada carga permite posicionar uma armadilha daquele tipo sem gastar ouro.",
      "max_trap_types": 4,
      "max_traps_per_type": 4
    },
    {
      "id": "bolsa_bugigangas_avancada",
      "name": "Bolsa de Bugigangas Mortais Avançada",
      "emoji": "👜",
      "icon": "assets/itens/bolsa_bugigangas_avancada.png",
      "allowed_classes": [
        "rogue"
      ],
      "item_slot": "item",
      "effect": "trap_satchel",
      "descricao": "Guarda automaticamente até 6 armadilhas de cada um de 6 tipos diferentes após desarmá-las. Cada carga permite posicionar uma armadilha daquele tipo sem gastar ouro.",
      "max_trap_types": 6,
      "max_traps_per_type": 6
    },
    {
      "id": "chapeu_explorador",
      "name": "Chapéu do Explorador",
      "emoji": "🤠",
      "icon": "assets/itens/chapeu_aventureiro.png",
      "item_slot": "head",
      "effect": "vision",
      "value": 2,
      "bonuses": [
        {
          "effect": "atk",
          "value": 1
        },
        {
          "effect": "fome_max",
          "value": 4
        },
        {
          "effect": "sede_max",
          "value": 4
        }
      ],
      "descricao": "+2 de visão, +1 nos ataques e +4 aos máximos de fome e sede enquanto equipado."
    },
    {
      "id": "chapeu_cacador",
      "name": "Chapéu do Caçador",
      "emoji": "🤠",
      "icon": "assets/itens/chapeu_aventureiro.png",
      "item_slot": "head",
      "effect": "damage_bonus",
      "value": 2,
      "descricao": "+2 de dano por acerto com armas corpo a corpo ou à distância."
    },
    {
      "id": "chapeu_bruxo",
      "name": "Chapéu do Bruxo",
      "emoji": "🧙",
      "icon": "assets/itens/chapeu_bruxo1.png",
      "allowed_classes": [
        "mage"
      ],
      "item_slot": "head",
      "effect": "spell_dc",
      "value": 1,
      "descricao": "+1 na CD dos testes de resistência das magias enquanto equipado. Exclusivo do Mago."
    },
    {
      "id": "chapeu_conjurador",
      "name": "Chapéu do Conjurador",
      "emoji": "🧙",
      "icon": "assets/itens/chapeu_bruxo2.png",
      "allowed_classes": [
        "mage",
        "cleric"
      ],
      "item_slot": "head",
      "effect": "spell_dc",
      "value": 2,
      "descricao": "+2 na CD dos testes de resistência das magias enquanto equipado. Usável por Mago e Clérigo."
    },
    {
      "id": "chapeu_arquimago",
      "name": "Chapéu do Arquimago",
      "emoji": "🧙",
      "icon": "assets/itens/chapeu_bruxo2.png",
      "allowed_classes": [
        "mage",
        "cleric"
      ],
      "item_slot": "head",
      "descricao": "Concede um slot extra de magia de 1º círculo com recarga de 20 rodadas. O slot tem recarga independente e acumula com o Cajado Arcano.",
      "extra_spell_circle": "primeiro",
      "extra_spell_cooldown": 20
    },
    {
      "id": "chapeu_arquimago_superior",
      "name": "Chapéu do Arquimago Superior",
      "emoji": "🧙",
      "icon": "assets/itens/chapeu_bruxo2.png",
      "allowed_classes": [
        "mage",
        "cleric"
      ],
      "item_slot": "head",
      "descricao": "Concede um slot extra de magia de 2º círculo com recarga própria de 40 rodadas. Pode ser usado por Mago e Clérigo.",
      "extra_spell_circle": "segundo",
      "extra_spell_cooldown": 40
    },
    {
      "id": "bota_alada",
      "name": "Bota Alada",
      "emoji": "🪽",
      "kind": "boots",
      "item_slot": "boots",
      "effect": "voo",
      "value": 0,
      "descricao": "Enquanto equipada, permite Voo por tempo indeterminado, com altura máxima 3."
    },
    {
      "id": "boots",
      "name": "Botas Velozes",
      "emoji": "👢",
      "kind": "boots",
      "item_slot": "boots",
      "effect": "spd",
      "value": 1
    },
    {
      "id": "botas_passo_felino",
      "name": "Botas do Passo Felino",
      "emoji": "👢",
      "icon": "assets/itens/boots.png",
      "item_slot": "boots",
      "effect": "dex",
      "value": 2,
      "descricao": "+2 de Destreza enquanto equipada."
    },
    {
      "id": "botas_passo_silencioso",
      "name": "Botas do Passo Silencioso",
      "emoji": "👢",
      "icon": "assets/itens/botas_passo_silencioso.png",
      "kind": "boots",
      "magical": true,
      "item_slot": "boots",
      "hide_bonus": 2,
      "descricao": "+2 em Furtividade no teste de Esconder-se nas Sombras enquanto equipada."
    },
    {
      "id": "botas_vau_seguro",
      "name": "Botas do Vau Seguro",
      "emoji": "👢",
      "icon": "assets/itens/botas_vau_seguro.png",
      "kind": "boots",
      "magical": true,
      "item_slot": "boots",
      "descricao": "Enquanto equipada, ignora as penalidades de movimento da água rasa e profunda, areia do deserto e pântano. Armaduras ainda afetam o custo de movimento na água."
    },
    {
      "id": "botas_passada_flamejante",
      "name": "Botas da Passada Flamejante",
      "emoji": "👢",
      "icon": "assets/itens/botas_passada_flamejante.png",
      "kind": "boots",
      "magical": true,
      "item_slot": "boots",
      "descricao": "Depois de se mover no seu turno, seu primeiro ataque corpo a corpo que acertar causa +1d4 de dano de fogo. Erros não consomem o efeito. Recarga de 4 rodadas; reações não ativam. O rastro de fogo durante o movimento é apenas visual."
    },
    {
      "id": "botas_investida",
      "name": "Botas de Investida",
      "emoji": "👢",
      "icon": "assets/itens/botas_investida.png",
      "kind": "boots",
      "magical": true,
      "item_slot": "boots",
      "descricao": "Após avançar de 1 a 3 casas em linha reta no seu turno, seu próximo ataque corpo a corpo que acertar causa +1d4 de dano e empurra o alvo 1 casa. Erros não consomem o efeito. Recarga de 5 rodadas. Uso de todos os heróis."
    },
    {
      "id": "botas_passo_espectral",
      "name": "Botas do Passo Espectral",
      "emoji": "👢",
      "icon": "assets/itens/botas_passo_espectral.png",
      "granted_ability": "guild_tecnica_passo_fantasma",
      "kind": "boots",
      "magical": true,
      "item_slot": "boots",
      "effect": "spd",
      "value": 1,
      "descricao": "+1 de movimento enquanto equipadas. Concedem a técnica Passo Fantasma: por 1d4 rodadas, +2 de movimento e atravessa casas ocupadas por objetos (não paredes nem criaturas). Custo 4 de fome/4 de sede; recarga de 5 rodadas."
    },
    {
      "id": "botas_contratempo",
      "name": "Botas do Contratempo",
      "emoji": "👢",
      "icon": "assets/itens/botas_contratempo.png",
      "kind": "boots",
      "magical": true,
      "reflex_save_bonus": 1,
      "item_slot": "boots",
      "bonuses": [
        {
          "effect": "initiative",
          "value": 1
        }
      ],
      "descricao": "+1 nos testes de Reflexos e +1 de iniciativa enquanto equipada."
    },
    {
      "id": "botas_guarda_pedra",
      "name": "Botas da Guarda de Pedra",
      "emoji": "👢",
      "icon": "assets/itens/botas_guarda_pedra.png",
      "kind": "boots",
      "magical": true,
      "item_slot": "boots",
      "effect": "def_",
      "value": 1,
      "descricao": "+1 de Classe de Armadura enquanto equipada."
    },
    {
      "id": "elmo_vontade_ferro",
      "name": "Elmo da Vontade de Ferro",
      "emoji": "🪖",
      "icon": "assets/itens/elmo_vontade_ferro.png",
      "allowed_classes": [
        "warrior",
        "paladin",
        "cleric"
      ],
      "magical": true,
      "will_save_bonus": 2,
      "item_slot": "head",
      "effect": "def_",
      "value": 1,
      "descricao": "+1 de Classe de Armadura e +2 nos testes de Vontade enquanto equipado. Uso exclusivo de Guerreiro, Paladino e Clérigo."
    },
    {
      "id": "elmo_vanguarda",
      "name": "Elmo da Vanguarda",
      "emoji": "🪖",
      "icon": "assets/itens/elmo_vanguarda.png",
      "allowed_classes": [
        "warrior",
        "paladin",
        "cleric"
      ],
      "magical": true,
      "item_slot": "head",
      "effect": "def_",
      "value": 1,
      "bonuses": [
        {
          "effect": "initiative",
          "value": 2
        }
      ],
      "descricao": "+1 de Classe de Armadura e +2 de iniciativa enquanto equipado. Uso exclusivo de Guerreiro, Paladino e Clérigo."
    },
    {
      "id": "amulet",
      "name": "Amuleto da Sorte",
      "emoji": "📿",
      "icon": "assets/itens/amuleto_sorte_coracao.png",
      "item_slot": "item",
      "effect": "maxhp",
      "value": 5,
      "descricao": "+5 de vida máxima enquanto equipado."
    },
    {
      "id": "amuleto_sorte_menor",
      "name": "Amuleto da Sorte Menor",
      "emoji": "📿",
      "icon": "assets/itens/amuleto_sorte_menor.png",
      "item_slot": "item",
      "effect": "maxhp",
      "value": 2,
      "descricao": "+2 de vida máxima enquanto equipado."
    },
    {
      "id": "talisma_despertar_forca",
      "name": "Talismã do Despertar: Força",
      "emoji": "📿",
      "icon": "assets/itens/medalhao3.png",
      "item_slot": "item",
      "effect": "str_",
      "value": 1,
      "descricao": "+1 de Força enquanto equipado."
    },
    {
      "id": "talisma_despertar_destreza",
      "name": "Talismã do Despertar: Destreza",
      "emoji": "📿",
      "icon": "assets/itens/medalhao3.png",
      "item_slot": "item",
      "effect": "dex",
      "value": 1,
      "descricao": "+1 de Destreza enquanto equipado."
    },
    {
      "id": "talisma_despertar_inteligencia",
      "name": "Talismã do Despertar: Inteligência",
      "emoji": "📿",
      "icon": "assets/itens/medalhao3.png",
      "item_slot": "item",
      "effect": "int_",
      "value": 1,
      "descricao": "+1 de Inteligência enquanto equipado."
    },
    {
      "id": "talisma_despertar_constituicao",
      "name": "Talismã do Despertar: Constituição",
      "emoji": "📿",
      "icon": "assets/itens/medalhao3.png",
      "item_slot": "item",
      "effect": "con_",
      "value": 1,
      "descricao": "+1 de Constituição enquanto equipado."
    },
    {
      "id": "talisma_ascensao_forca",
      "name": "Talismã da Ascensão: Força",
      "emoji": "📿",
      "icon": "assets/itens/medalhao4.png",
      "item_slot": "item",
      "effect": "str_",
      "value": 2,
      "descricao": "+2 de Força enquanto equipado."
    },
    {
      "id": "talisma_ascensao_destreza",
      "name": "Talismã da Ascensão: Destreza",
      "emoji": "📿",
      "icon": "assets/itens/medalhao4.png",
      "item_slot": "item",
      "effect": "dex",
      "value": 2,
      "descricao": "+2 de Destreza enquanto equipado."
    },
    {
      "id": "talisma_ascensao_inteligencia",
      "name": "Talismã da Ascensão: Inteligência",
      "emoji": "📿",
      "icon": "assets/itens/medalhao4.png",
      "item_slot": "item",
      "effect": "int_",
      "value": 2,
      "descricao": "+2 de Inteligência enquanto equipado."
    },
    {
      "id": "talisma_ascensao_constituicao",
      "name": "Talismã da Ascensão: Constituição",
      "emoji": "📿",
      "icon": "assets/itens/medalhao4.png",
      "item_slot": "item",
      "effect": "con_",
      "value": 2,
      "descricao": "+2 de Constituição enquanto equipado."
    },
    {
      "id": "amuleto_jornada",
      "name": "Amuleto da Jornada",
      "emoji": "📿",
      "icon": "assets/itens/amuleto_jornada.png",
      "item_slot": "item",
      "effect": "con_",
      "value": 1,
      "bonuses": [
        {
          "effect": "fome_max",
          "value": 5
        },
        {
          "effect": "sede_max",
          "value": 5
        }
      ],
      "descricao": "+1 de Constituição e +5 aos limites máximos de fome e sede enquanto equipado."
    },
    {
      "id": "amuleto_jornada_infindavel",
      "name": "Amuleto da Jornada Infindável",
      "emoji": "📿",
      "icon": "assets/itens/amuleto_jornada_infindavel.png",
      "item_slot": "item",
      "effect": "con_",
      "value": 1,
      "bonuses": [
        {
          "effect": "fome_max",
          "value": 10
        },
        {
          "effect": "sede_max",
          "value": 10
        }
      ],
      "descricao": "+1 de Constituição e +10 aos limites máximos de fome e sede enquanto equipado."
    },
    {
      "id": "relicario_jornada_eterna",
      "name": "Relicário da Jornada Eterna",
      "emoji": "📿",
      "icon": "assets/itens/relicario_jornada_eterna.png",
      "item_slot": "item",
      "effect": "con_",
      "value": 2,
      "bonuses": [
        {
          "effect": "fome_max",
          "value": 20
        },
        {
          "effect": "sede_max",
          "value": 20
        }
      ],
      "descricao": "+2 de Constituição e +20 aos limites máximos de fome e sede enquanto equipado."
    },
    {
      "id": "backpack",
      "name": "Mochila de Couro",
      "emoji": "🎒",
      "item_slot": "item",
      "effect": "bagslots",
      "value": 3
    },
    {
      "id": "mochila_carga",
      "name": "Mochila de Carga",
      "emoji": "🎒",
      "icon": "assets/itens/backpack.png",
      "item_slot": "item",
      "effect": "bagslots",
      "value": 6,
      "descricao": "Equipado, aumenta em 6 espaços a capacidade da mochila."
    },
    {
      "id": "mochila_dimensional",
      "name": "Mochila Dimensional",
      "emoji": "🎒",
      "icon": "assets/itens/backpack.png",
      "item_slot": "item",
      "effect": "bagslots",
      "value": 9,
      "descricao": "Equipado, aumenta em 9 espaços a capacidade da mochila."
    },
    {
      "id": "mochila_aljava_dimensional",
      "name": "Mochila-Aljava Dimensional",
      "emoji": "🎒",
      "icon": "assets/itens magicos/mochila_aljava_dimensional.png",
      "item_slot": "item",
      "effect": "bagslots",
      "value": 9,
      "quiver_slots_capacity": 1,
      "descricao": "Equipado, aumenta em 9 espaços a capacidade da mochila e oferece 1 espaço de aljava para até 40 flechas ou virotes. O conteúdo da aljava permanece guardado ao desequipá-la."
    },
    {
      "id": "alforge_explorador",
      "name": "Alforje de Explorador",
      "emoji": "🎒",
      "icon": "assets/itens/alforge2.png",
      "item_slot": "item",
      "effect": "bagslots",
      "value": 2,
      "descricao": "Equipado, aumenta em 2 espaços a mochila e oferece 1 bolso para arremessáveis, frascos de efeito, poções, venenos, rações, água engarrafada, cervejas e bebidas selecionadas, até 4 unidades iguais. O conteúdo permanece guardado ao desequipá-lo."
    },
    {
      "id": "alforge_explorador_aprimorado",
      "name": "Alforje de Explorador Aprimorado",
      "emoji": "🎒",
      "icon": "assets/itens/alforje1.png",
      "item_slot": "item",
      "effect": "bagslots",
      "value": 4,
      "descricao": "Equipado, aumenta em 4 espaços a mochila e oferece 2 bolsos para arremessáveis, frascos de efeito, poções, venenos, rações, água engarrafada, cervejas e bebidas selecionadas, até 4 unidades iguais por bolso. O conteúdo permanece guardado ao desequipá-lo."
    },
    {
      "id": "alforge_explorador_superior",
      "name": "Alforje de Explorador Superior",
      "emoji": "🎒",
      "icon": "assets/itens/alforje1.png",
      "item_slot": "item",
      "effect": "bagslots",
      "value": 6,
      "descricao": "Equipado, aumenta em 6 espaços a mochila e oferece 3 bolsos para arremessáveis, frascos de efeito, poções, venenos, rações, água engarrafada, cervejas e bebidas selecionadas, até 4 unidades iguais por bolso. O conteúdo permanece guardado ao desequipá-lo."
    },
    {
      "id": "maravilha_aventureiro_menor",
      "name": "Maravilha do Aventureiro Menor Simples",
      "emoji": "🎒",
      "icon": "assets/itens/maravilha_do_aventureiro.png",
      "item_slot": "item",
      "effect": "bagslots",
      "value": 9,
      "quiver_slots_capacity": 1,
      "descricao": "Equipado, aumenta em 9 espaços a mochila, oferece 4 bolsos para consumíveis selecionados: rações, água engarrafada, cervejas e bebidas alcoólicas (até 4 unidades iguais por bolso) e 1 slot de aljava para até 40 flechas ou virotes. Os conteúdos permanecem guardados ao desequipá-lo."
    },
    {
      "id": "maravilha_aventureiro_maior",
      "name": "Maravilha do Aventureiro Maior",
      "emoji": "🎒",
      "icon": "assets/itens/maravilha_do_aventureiro.png",
      "item_slot": "item",
      "effect": "bagslots",
      "value": 12,
      "quiver_slots_capacity": 2,
      "descricao": "Equipado, aumenta em 12 espaços a mochila, oferece 4 bolsos para consumíveis selecionados: rações, água engarrafada, cervejas e bebidas alcoólicas (até 8 unidades iguais por bolso) e 2 slots de aljava para até 40 flechas ou virotes cada. Os conteúdos permanecem guardados ao desequipá-lo."
    },
    {
      "id": "cinto_utilidades",
      "name": "Cinto de Utilidades",
      "emoji": "🎒",
      "icon": "assets/itens/cinto_e_bolsos.png",
      "item_slot": "item",
      "effect": "utility_belt",
      "value": 0,
      "descricao": "Equipado, oferece 4 bolsos para arremessáveis, frascos de efeito, poções, venenos, rações, água engarrafada, cervejas e bebidas selecionadas. Cada bolso guarda até 4 unidades iguais. Os itens permanecem no cinto ao desequipar e ficam inacessíveis até equipá-lo novamente."
    },
    {
      "id": "cinto_utilidades_aprimorado",
      "name": "Cinto de Utilidades Aprimorado",
      "emoji": "🎒",
      "icon": "assets/itens/cinto_e_bolsos.png",
      "item_slot": "item",
      "effect": "utility_belt",
      "value": 0,
      "descricao": "Equipado, oferece 4 bolsos para arremessáveis, frascos de efeito, poções, venenos, rações, água engarrafada, cervejas e bebidas selecionadas. Cada bolso guarda até 8 unidades iguais. Os itens permanecem no cinto ao desequipar e ficam inacessíveis até equipá-lo novamente."
    },
    {
      "id": "cinto_arsenal_encantado",
      "name": "Cinto-Arsenal Encantado",
      "emoji": "🎒",
      "icon": "assets/itens magicos/cinto_arsenal_encantado.png",
      "item_slot": "item",
      "effect": "utility_belt",
      "value": 0,
      "quiver_slots_capacity": 1,
      "descricao": "Equipado, oferece 4 bolsos para arremessáveis, frascos de efeito, poções, venenos, rações, água engarrafada, cervejas e bebidas selecionadas, cada um com até 8 unidades iguais, e 1 espaço de aljava para até 40 flechas ou virotes. Os conteúdos permanecem guardados ao desequipá-lo."
    },
    {
      "id": "cinto_com_bolsos",
      "name": "Cinto com Bolsos",
      "emoji": "🎒",
      "icon": "assets/itens/cinto_e_bolsos.png",
      "item_slot": "item",
      "effect": "utility_belt",
      "value": 0,
      "descricao": "Equipado, oferece 2 bolsos para arremessáveis, frascos de efeito, poções, venenos, rações, água engarrafada, cervejas e bebidas selecionadas. Cada bolso guarda até 4 unidades iguais. Os itens permanecem no cinto ao desequipar e ficam inacessíveis até equipá-lo novamente."
    },
    {
      "id": "veneno_aranha_sombria",
      "name": "Veneno da Aranha Sombria",
      "emoji": "🕷️",
      "item_slot": "bag",
      "effect": "coat_poison",
      "value": 0,
      "veneno_id": "veneno_aranha_sombria"
    },
    {
      "id": "veneno_escorpiao_pedra",
      "name": "Veneno do Escorpião Pedra",
      "emoji": "🦂",
      "item_slot": "bag",
      "effect": "coat_poison",
      "value": 0,
      "veneno_id": "veneno_escorpiao_pedra"
    },
    {
      "id": "veneno_cobra_cuspidora",
      "name": "Veneno de Cobra Cuspidora",
      "emoji": "🐍",
      "item_slot": "bag",
      "effect": "coat_poison",
      "value": 0,
      "veneno_id": "veneno_cobra_cuspidora"
    },
    {
      "id": "veneno_basilisco",
      "name": "Peçonha do Basilisco",
      "emoji": "🦎",
      "item_slot": "bag",
      "effect": "coat_poison",
      "value": 0,
      "veneno_id": "veneno_basilisco"
    },
    {
      "id": "veneno_polvo_abissal",
      "name": "Tinta do Polvo Abissal",
      "emoji": "🐙",
      "item_slot": "bag",
      "effect": "coat_poison",
      "value": 0,
      "veneno_id": "veneno_polvo_abissal",
      "descricao": "Fortitude CD 11. Falha: cegueira por 1d4 rodadas, visão 1 quadrado, -5 percepção, -4 ataques e sem ataques à distância. Sucesso: percepção -2 por 1d4 rodadas."
    },
    {
      "id": "veneno_agonia_sufocante",
      "name": "Agonia Sufocante",
      "emoji": "💀",
      "item_slot": "bag",
      "effect": "coat_poison",
      "value": 0,
      "veneno_id": "veneno_agonia_sufocante"
    },
    {
      "id": "frasco_oleo",
      "name": "Frasco de Óleo Incendiário",
      "emoji": "🔥",
      "item_slot": "bag",
      "effect": "throwable",
      "value": 0
    },
    {
      "id": "frasco_piche",
      "name": "Frasco de Piche",
      "emoji": "🛢️",
      "icon": "assets/itens/frasco_piche.png",
      "item_slot": "bag",
      "effect": "throwable",
      "value": 0
    },
    {
      "id": "fogo_grego",
      "name": "Fogo Grego",
      "emoji": "🟢",
      "item_slot": "bag",
      "effect": "throwable",
      "value": 0
    },
    {
      "id": "bomba_incendiaria",
      "name": "Bomba Incendiária",
      "emoji": "💣",
      "item_slot": "bag",
      "effect": "throwable",
      "value": 0
    },
    {
      "id": "granada",
      "name": "Granada Explosiva",
      "emoji": "💣",
      "item_slot": "bag",
      "effect": "throwable",
      "value": 0
    },
    {
      "id": "granada_superior",
      "name": "Granada Superior",
      "emoji": "💥",
      "item_slot": "bag",
      "effect": "throwable",
      "value": 0
    },
    {
      "id": "bomba_fumaca",
      "name": "Bomba de Fumaça",
      "emoji": "💨",
      "item_slot": "bag",
      "effect": "throwable",
      "value": 0
    },
    {
      "id": "bomba_flash",
      "name": "Bomba de Flash",
      "emoji": "✨",
      "icon": "assets/itens/bomba_flash.png",
      "item_slot": "bag",
      "effect": "throwable",
      "value": 0
    },
    {
      "id": "frasco_acido",
      "name": "Frasco de Ácido",
      "emoji": "🧪",
      "item_slot": "bag",
      "effect": "throwable",
      "value": 0
    },
    {
      "id": "vidro_acido_grande",
      "name": "Vidro de Ácido Grande",
      "emoji": "🫙",
      "item_slot": "bag",
      "effect": "throwable",
      "value": 0
    },
    {
      "id": "cola_alquimica",
      "name": "Cola Alquímica",
      "emoji": "🍯",
      "item_slot": "bag",
      "effect": "throwable",
      "value": 0
    },
    {
      "id": "cola_alquimica_superior",
      "name": "Cola Alquímica Superior",
      "emoji": "🍯",
      "icon": "assets/itens/cola_alquimica.png",
      "item_slot": "bag",
      "effect": "throwable",
      "value": 0
    },
    {
      "id": "rede_arremesso",
      "name": "Rede",
      "emoji": "🕸️",
      "item_slot": "bag",
      "effect": "throwable",
      "value": 0
    },
    {
      "id": "rede_corrosiva",
      "name": "Rede Corrosiva",
      "emoji": "🧪",
      "icon": "assets/itens magicos/rede_corrosiva.png",
      "item_slot": "bag",
      "effect": "throwable",
      "value": 0,
      "descricao": "Arremesso (alcance 4, ataque por Destreza). Ao acertar, prende o alvo. No início de cada turno, teste de Fortitude CD 13: sucesso encerra o efeito e permite agir; falha consome o turno, causa 1 de dano ácido e corrói um equipamento na ordem armadura, escudo, cabeça, arma e botas. Cada peça é destruída após 3 falhas que a atinjam; sem equipamento restante, cada falha reduz a CA em 1 (mínimo 5). Consumível."
    },
    {
      "id": "instrumento_harpa_velho",
      "name": "Harpa Velha",
      "emoji": "🎵",
      "allowed_classes": [
        "bard"
      ],
      "item_slot": "instrumento"
    },
    {
      "id": "instrumento_harpa_rustico",
      "name": "Harpa Rústica",
      "emoji": "🎵",
      "allowed_classes": [
        "bard"
      ],
      "item_slot": "instrumento"
    },
    {
      "id": "instrumento_harpa_padrao",
      "name": "Harpa Padrão",
      "emoji": "🎵",
      "allowed_classes": [
        "bard"
      ],
      "item_slot": "instrumento"
    },
    {
      "id": "instrumento_tambor_rustico",
      "name": "Tambor de Guerra Rústico",
      "emoji": "🥁",
      "allowed_classes": [
        "bard"
      ],
      "item_slot": "instrumento"
    },
    {
      "id": "instrumento_tambor_padrao",
      "name": "Tambor de Guerra Padrão",
      "emoji": "🥁",
      "allowed_classes": [
        "bard"
      ],
      "item_slot": "instrumento"
    },
    {
      "id": "instrumento_sino_rustico",
      "name": "Sino Rústico",
      "emoji": "🔔",
      "allowed_classes": [
        "bard"
      ],
      "item_slot": "instrumento"
    },
    {
      "id": "instrumento_sino_padrao",
      "name": "Sino Padrão",
      "emoji": "🔔",
      "allowed_classes": [
        "bard"
      ],
      "item_slot": "instrumento"
    },
    {
      "id": "instrumento_alaude_rustico",
      "name": "Alaúde Rústico",
      "emoji": "🪕",
      "allowed_classes": [
        "bard"
      ],
      "item_slot": "instrumento"
    },
    {
      "id": "instrumento_alaude_padrao",
      "name": "Alaúde Padrão",
      "emoji": "🪕",
      "allowed_classes": [
        "bard"
      ],
      "item_slot": "instrumento"
    },
    {
      "id": "instrumento_harpa_refinado",
      "name": "Harpa Refinada",
      "emoji": "🎵",
      "allowed_classes": [
        "bard"
      ],
      "item_slot": "instrumento"
    },
    {
      "id": "instrumento_trompa_rustico",
      "name": "Trompa de Guerra Rústica",
      "emoji": "📯",
      "allowed_classes": [
        "bard"
      ],
      "item_slot": "instrumento"
    },
    {
      "id": "instrumento_trompa_padrao",
      "name": "Trompa de Guerra Padrão",
      "emoji": "📯",
      "allowed_classes": [
        "bard"
      ],
      "item_slot": "instrumento"
    },
    {
      "id": "instrumento_lira_rustico",
      "name": "Lira Rústica",
      "emoji": "🎼",
      "allowed_classes": [
        "bard"
      ],
      "item_slot": "instrumento"
    },
    {
      "id": "instrumento_lira_padrao",
      "name": "Lira Padrão",
      "emoji": "🎼",
      "allowed_classes": [
        "bard"
      ],
      "item_slot": "instrumento"
    },
    {
      "id": "instrumento_flauta_rustico",
      "name": "Flauta Rústica",
      "emoji": "🎶",
      "allowed_classes": [
        "bard"
      ],
      "item_slot": "instrumento"
    },
    {
      "id": "instrumento_flauta_padrao",
      "name": "Flauta Padrão",
      "emoji": "🎶",
      "allowed_classes": [
        "bard"
      ],
      "item_slot": "instrumento"
    },
    {
      "id": "instrumento_violino_rustico",
      "name": "Violino Rústico",
      "emoji": "🎻",
      "allowed_classes": [
        "bard"
      ],
      "item_slot": "instrumento"
    },
    {
      "id": "instrumento_violino_padrao",
      "name": "Violino Padrão",
      "emoji": "🎻",
      "allowed_classes": [
        "bard"
      ],
      "item_slot": "instrumento"
    },
    {
      "id": "instrumento_harpa_padrao_elfica",
      "name": "Harpa Padrão Élfica",
      "emoji": "🎵",
      "allowed_classes": [
        "bard"
      ],
      "item_slot": "instrumento"
    },
    {
      "id": "instrumento_trompa_padrao_elfica",
      "name": "Trompa de Guerra Padrão Élfica",
      "emoji": "📯",
      "allowed_classes": [
        "bard"
      ],
      "item_slot": "instrumento"
    },
    {
      "id": "instrumento_sino_padrao_elfica",
      "name": "Sino Padrão Élfico",
      "emoji": "🔔",
      "allowed_classes": [
        "bard"
      ],
      "item_slot": "instrumento"
    },
    {
      "id": "instrumento_tambor_padrao_ana",
      "name": "Tambor de Guerra Padrão Anão",
      "emoji": "🥁",
      "allowed_classes": [
        "bard"
      ],
      "item_slot": "instrumento"
    },
    {
      "id": "instrumento_lira_padrao_ana",
      "name": "Lira Padrão Anã",
      "emoji": "🎼",
      "allowed_classes": [
        "bard"
      ],
      "item_slot": "instrumento"
    },
    {
      "id": "instrumento_violino_padrao_ana",
      "name": "Violino Padrão Anão",
      "emoji": "🎻",
      "allowed_classes": [
        "bard"
      ],
      "item_slot": "instrumento"
    },
    {
      "id": "instrumento_sino_padrao_runico",
      "name": "Sino Padrão Rúnico",
      "emoji": "🔔",
      "allowed_classes": [
        "bard"
      ],
      "item_slot": "instrumento"
    },
    {
      "id": "instrumento_flauta_padrao_runico",
      "name": "Flauta Padrão Rúnica",
      "emoji": "🎶",
      "allowed_classes": [
        "bard"
      ],
      "item_slot": "instrumento"
    },
    {
      "id": "instrumento_trompa_padrao_runico",
      "name": "Trompa de Guerra Padrão Rúnica",
      "emoji": "📯",
      "allowed_classes": [
        "bard"
      ],
      "item_slot": "instrumento"
    },
    {
      "id": "instrumento_violino_padrao_runico",
      "name": "Violino Padrão Rúnico",
      "emoji": "🎻",
      "allowed_classes": [
        "bard"
      ],
      "item_slot": "instrumento"
    },
    {
      "id": "instrumento_lira_padrao_runico",
      "name": "Lira Padrão Rúnica",
      "emoji": "🎼",
      "allowed_classes": [
        "bard"
      ],
      "item_slot": "instrumento"
    },
    {
      "id": "instrumento_harpa_refinado_elfica_runico",
      "name": "Harpa Lendária Élfica",
      "emoji": "🎵",
      "allowed_classes": [
        "bard"
      ],
      "item_slot": "instrumento"
    },
    {
      "id": "instrumento_gaita_velho",
      "name": "Gaita Velha",
      "emoji": "🪗",
      "allowed_classes": [
        "bard"
      ],
      "item_slot": "instrumento"
    },
    {
      "id": "instrumento_gaita_rustico",
      "name": "Gaita Rústica",
      "emoji": "🪗",
      "allowed_classes": [
        "bard"
      ],
      "item_slot": "instrumento"
    },
    {
      "id": "instrumento_gaita_padrao",
      "name": "Gaita Padrão",
      "emoji": "🪗",
      "allowed_classes": [
        "bard"
      ],
      "item_slot": "instrumento"
    },
    {
      "id": "instrumento_gaita_refinado",
      "name": "Gaita Refinada",
      "emoji": "🪗",
      "allowed_classes": [
        "bard"
      ],
      "item_slot": "instrumento"
    },
    {
      "id": "instrumento_gaita_padrao_runico",
      "name": "Gaita Padrão Rúnica",
      "emoji": "🪗",
      "allowed_classes": [
        "bard"
      ],
      "item_slot": "instrumento"
    },
    {
      "id": "instrumento_gaita_refinado_ana_runico",
      "name": "Gaita Lendária Anã",
      "emoji": "🪗",
      "allowed_classes": [
        "bard"
      ],
      "item_slot": "instrumento"
    },
    {
      "id": "regeneration_potion",
      "name": "Poção de Regeneração",
      "emoji": "🌿",
      "item_slot": "bag",
      "effect": "regeneration",
      "value": 10
    },
    {
      "id": "pocao_invisibilidade",
      "name": "Poção de Invisibilidade",
      "emoji": "🧪",
      "icon": "assets/itens/pocao_invisibilidade.png",
      "item_slot": "bag",
      "effect": "invisibility",
      "value": 6,
      "descricao": "Ação bônus. Fica invisível por 6 rodadas; atacar ou lançar outra magia encerra o efeito."
    },
    {
      "id": "pocao_velocidade",
      "name": "Poção de Velocidade",
      "emoji": "⚡",
      "icon": "assets/itens/pocao_velocidade.png",
      "item_slot": "bag",
      "effect": "speed",
      "value": "1d4+1",
      "descricao": "Ação bônus. Dobra o movimento e concede uma ação principal extra por turno por 1d4+1 rodadas. Cada ação mantém seu custo normal."
    },
    {
      "id": "pocao_voo",
      "name": "Poção de Voo",
      "emoji": "🪽",
      "icon": "assets/itens/pocao_voo.png",
      "item_slot": "bag",
      "effect": "flight_potion",
      "value": 10,
      "descricao": "Ação bônus. Permite voar e controlar a altura até 10 por 10 rodadas. Ao expirar, pousa na casa segura mais próxima; se perder o controle ou não houver piso seguro, sofre a queda normal."
    },
    {
      "id": "pocao_manto_escuridao",
      "name": "Poção do Manto da Escuridão",
      "emoji": "🌑",
      "icon": "assets/itens/pocao_manto_escuridao.png",
      "item_slot": "bag",
      "effect": "darkness_mantle",
      "value": "1d4",
      "descricao": "Ação bônus. Cria uma área de escuridão de raio 3 que acompanha você. Você enxerga dentro dela por 1d4 rodadas."
    },
    {
      "id": "pocao_resistencia_fogo",
      "name": "Poção de Resistência ao Fogo",
      "emoji": "🧪",
      "icon": "assets/itens/pocao_resistencia_fogo.png",
      "item_slot": "bag",
      "effect": "elemental_resistance_potion",
      "value": "1d6+4",
      "descricao": "Ação bônus. Absorve até 10 de dano de fogo por rodada durante 1d6+4 rodadas."
    },
    {
      "id": "pocao_resistencia_gelo",
      "name": "Poção de Resistência ao Gelo",
      "emoji": "🧪",
      "icon": "assets/itens/pocao_resistencia_gelo.png",
      "item_slot": "bag",
      "effect": "elemental_resistance_potion",
      "value": "1d6+4",
      "descricao": "Ação bônus. Absorve até 10 de dano de gelo por rodada durante 1d6+4 rodadas."
    },
    {
      "id": "pocao_resistencia_eletricidade",
      "name": "Poção de Resistência à Eletricidade",
      "emoji": "🧪",
      "icon": "assets/itens/pocao_resistencia_eletricidade.png",
      "item_slot": "bag",
      "effect": "elemental_resistance_potion",
      "value": "1d6+4",
      "descricao": "Ação bônus. Absorve até 10 de dano elétrico por rodada durante 1d6+4 rodadas."
    },
    {
      "id": "pocao_resistencia_acido",
      "name": "Poção de Resistência ao Ácido",
      "emoji": "🧪",
      "icon": "assets/itens/pocao_resistencia_acido.png",
      "item_slot": "bag",
      "effect": "elemental_resistance_potion",
      "value": "1d6+4",
      "descricao": "Ação bônus. Absorve até 10 de dano de ácido por rodada durante 1d6+4 rodadas."
    },
    {
      "id": "pocao_resistencia_agua",
      "name": "Poção de Resistência à Água",
      "emoji": "🧪",
      "icon": "assets/itens/pocao_resistencia_agua.png",
      "item_slot": "bag",
      "effect": "elemental_resistance_potion",
      "value": "1d6+4",
      "descricao": "Ação bônus. Absorve até 10 de dano de água por rodada durante 1d6+4 rodadas."
    },
    {
      "id": "pocao_resistencia_sagrado",
      "name": "Poção de Resistência Sagrada",
      "emoji": "🧪",
      "icon": "assets/itens/pocao_resistencia_sagrado.png",
      "item_slot": "bag",
      "effect": "elemental_resistance_potion",
      "value": "1d6+4",
      "descricao": "Ação bônus. Absorve até 10 de dano sagrado por rodada durante 1d6+4 rodadas."
    },
    {
      "id": "pocao_barreira_arcana",
      "name": "Poção de Barreira Arcana",
      "emoji": "🧪",
      "icon": "assets/itens/pocao_barreira_arcana.png",
      "item_slot": "bag",
      "effect": "arcane_barrier_potion",
      "value": "1d6+2",
      "descricao": "Ação bônus. Reduz em 5 todo dano recebido por 1d6+2 rodadas. Pode coexistir com proteções elementais."
    },
    {
      "id": "elixir_cavalo_ferro",
      "name": "Elixir do Cavalo de Ferro",
      "emoji": "🧪",
      "icon": "assets/itens/elixir_cavalo_ferro.png",
      "item_slot": "bag",
      "effect": "constitution_potion",
      "value": "1d6+4",
      "descricao": "Ação bônus. Aumenta a Constituição em 1d4+1 por 1d6+4 rodadas, ajustando Fortitude e PV máximos conforme o nível. O aumento do máximo pode repor PV atuais, exceto quando Último Esforço bloqueia esse top-up; ao expirar, os PV são limitados ao máximo atualizado. Beber outro renova a duração sem acumular o bônus."
    },
    {
      "id": "health_potion",
      "name": "Poção de Cura",
      "emoji": "🧪",
      "item_slot": "bag",
      "effect": "heal",
      "value": 10
    },
    {
      "id": "health_potion_small",
      "name": "Poção de Cura Pequena",
      "emoji": "🧪",
      "item_slot": "bag",
      "effect": "heal",
      "value": 5
    },
    {
      "id": "health_potion_concentrated",
      "name": "Poção de Cura Concentrada",
      "emoji": "🧪",
      "item_slot": "bag",
      "effect": "heal",
      "value": 10,
      "max_uses": 3,
      "uses_left": 3
    },
    {
      "id": "health_potion_improved",
      "name": "Poção de Cura Aprimorada",
      "emoji": "🧪",
      "item_slot": "bag",
      "effect": "heal",
      "value": 20
    },
    {
      "id": "mira_do_falcao",
      "name": "Elixir da Mira do Falcão",
      "emoji": "🧪",
      "icon": "assets/itens/mira_do_falcao.png",
      "item_slot": "bag",
      "effect": "archery_potion",
      "value": "1d4+1",
      "descricao": "Ação bônus. Concede +2 nos ataques com arcos e armas de arremesso por 1d4+1 rodadas. Beber outra renova a duração sem acumular bônus. Não aumenta o dano."
    },
    {
      "id": "essencia_vento_favoravel",
      "name": "Essência do Vento Favorável",
      "emoji": "🧪",
      "icon": "assets/itens/essencia_vento_favoravel.png",
      "item_slot": "bag",
      "effect": "ranged_range_potion",
      "value": "1d6+2",
      "descricao": "Ação bônus. Aumenta em 2 casas o alcance de armas à distância, armas arremessadas e itens arremessáveis por 1d6+2 rodadas. Beber outra renova a duração sem acumular alcance."
    },
    {
      "id": "gole_do_gigante",
      "name": "Gole do Gigante",
      "emoji": "🧪",
      "icon": "assets/itens/gole_do_gigante.png",
      "item_slot": "bag",
      "effect": "strength_potion",
      "value": "1d6+4",
      "descricao": "Ação bônus. Aumenta a Força em 1d4+1 por 1d6+4 rodadas, aplicando o modificador normal a ataques, dano e testes de Força. Beber outro renova a duração sem acumular o bônus; pode coexistir com proteções elementais."
    },
    {
      "id": "bote_da_serpente",
      "name": "Bote da Serpente",
      "emoji": "🧪",
      "icon": "assets/itens/bote_da_serpente.png",
      "item_slot": "bag",
      "effect": "dexterity_potion",
      "value": "1d6+4",
      "descricao": "Ação bônus. Aumenta a Destreza em 1d4+1 por 1d6+4 rodadas, aplicando os modificadores normais a ataques, dano, CA, Reflexos, iniciativa, raio de visão, testes de Destreza e CD de habilidades de instrumento do Bardo. Beber outro renova a duração sem acumular o bônus."
    },
    {
      "id": "sabedoria_liquida",
      "name": "Sabedoria Líquida",
      "emoji": "🧪",
      "icon": "assets/itens/sabedoria_liquida.png",
      "item_slot": "bag",
      "effect": "intelligence_potion",
      "value": "1d6+4",
      "descricao": "Ação bônus. Aumenta a Inteligência em 1d4+1 por 1d6+4 rodadas, aplicando os modificadores normais a Vontade, CD das magias, iniciativa na próxima recalculação, visão, curas que usam INT e slots de controle do Reviver quando aplicável. Não concede slots normais nem magias conhecidas. Beber outra renova a duração sem acumular o bônus."
    },
    {
      "id": "pao",
      "name": "Pão",
      "emoji": "🥖",
      "item_slot": "bag",
      "effect": "food"
    },
    {
      "id": "garrafa_agua",
      "name": "Garrafa de Água",
      "emoji": "💧",
      "item_slot": "bag",
      "effect": "food"
    },
    {
      "id": "suco_fruta",
      "name": "Suco de Fruta",
      "emoji": "🧃",
      "item_slot": "bag",
      "effect": "food"
    },
    {
      "id": "caneca_cerveja",
      "name": "Caneca de Cerveja",
      "emoji": "🍺",
      "item_slot": "bag",
      "effect": "ale",
      "value": 10
    },
    {
      "id": "cerveja_ana",
      "name": "Cerveja Anã",
      "emoji": "🍺",
      "icon": "assets/itens/barril_de_cerveja.png",
      "item_slot": "bag",
      "effect": "ale_ac",
      "value": 18,
      "descricao": "Restaura 18 de fome e sede, mas reduz a CA em 1 por 10 rodadas."
    },
    {
      "id": "garrafa_vinho",
      "name": "Garrafa de Vinho",
      "emoji": "🍷",
      "item_slot": "bag",
      "effect": "wine",
      "value": 15
    },
    {
      "id": "rum",
      "name": "Rum",
      "emoji": "🍾",
      "icon": "assets/itens/rum.png",
      "item_slot": "bag",
      "effect": "rum",
      "value": 15,
      "max_uses": 3,
      "uses_left": 3,
      "descricao": "Garrafa com 3 doses. Cada uso restaura 15 de fome e 15 de sede e aplica −1 no ataque e em Reflexos por 10 rodadas. As penalidades se acumulam; cada dose expira 10 rodadas após seu próprio uso."
    },
    {
      "id": "hidromel",
      "name": "Hidromel",
      "emoji": "🍯",
      "icon": "assets/itens/hidromel.png",
      "item_slot": "bag",
      "effect": "hidromel",
      "value": 18,
      "max_uses": 2,
      "uses_left": 2,
      "descricao": "Garrafa com 2 doses. Cada uso restaura 18 de fome e 18 de sede e aplica −1 em Reflexos e −1 na CA por 10 rodadas. As penalidades se acumulam; cada dose expira 10 rodadas após seu próprio uso."
    },
    {
      "id": "caldo_revigorante",
      "name": "Caldo Revigorante",
      "emoji": "🥣",
      "icon": "assets/itens/caldo_revigorante.png",
      "item_slot": "bag",
      "effect": "heal",
      "value": 5,
      "descricao": "Caldo portátil: restaura 5 PV, 10 de fome e 10 de sede."
    },
    {
      "id": "fermentado_raizes",
      "name": "Fermentado de Raízes",
      "emoji": "🍶",
      "icon": "assets/itens/bebida_raizes_fermentadas.png",
      "item_slot": "bag",
      "effect": "heal",
      "value": 3,
      "descricao": "Bebida fermentada de raízes: restaura 3 PV e 17 de sede."
    },
    {
      "id": "fruto_de_lumen",
      "name": "Fruto de Lúmen",
      "emoji": "🫐",
      "icon": "assets/itens/fruto_de_lumen.png",
      "item_slot": "bag",
      "effect": "heal",
      "value": 2,
      "descricao": "Fruta mística: restaura 2 PV e 18 de fome."
    },
    {
      "id": "absinto",
      "name": "Absinto",
      "emoji": "🍸",
      "icon": "assets/itens/absinto.png",
      "item_slot": "bag",
      "effect": "absinto",
      "value": 15,
      "max_uses": 5,
      "uses_left": 5,
      "descricao": "Garrafa com 5 doses. Cada uso restaura 15 de fome e 15 de sede e aplica −1 no ataque e −1 na CA por 10 rodadas. Com 3–4 doses ativas, reduz o movimento em 1; com 5 ou mais, em 2. As penalidades acumulam; cada dose expira 10 rodadas após seu próprio uso."
    },
    {
      "id": "racao_viagem",
      "name": "Ração de Viagem",
      "emoji": "🥩",
      "item_slot": "bag",
      "effect": "food"
    },
    {
      "id": "racao_completa",
      "name": "Ração Completa",
      "emoji": "🥩",
      "icon": "assets/itens/racao.png",
      "item_slot": "bag",
      "effect": "food"
    },
    {
      "id": "cantil_agua",
      "name": "Cantil de Água",
      "emoji": "🧴",
      "item_slot": "bag",
      "effect": "food"
    },
    {
      "id": "carne_bovina",
      "name": "Carne Bovina",
      "emoji": "🍖",
      "icon": "assets/itens/carne_bovina.png",
      "item_slot": "bag",
      "effect": "food",
      "descricao": "+25 de fome."
    },
    {
      "id": "pernil",
      "name": "Pernil",
      "emoji": "🍖",
      "icon": "assets/itens/pernil.png",
      "item_slot": "bag",
      "effect": "food",
      "descricao": "+35 de fome."
    },
    {
      "id": "leite",
      "name": "Leite",
      "emoji": "🥛",
      "icon": "assets/itens/leite.png",
      "item_slot": "bag",
      "effect": "food",
      "descricao": "+5 de fome e +5 de sede."
    },
    {
      "id": "medalhao_intercessao",
      "name": "Medalhão da Intercessão",
      "emoji": "📿",
      "icon": "assets/itens/medalhao_intercessao.png",
      "allowed_classes": [
        "cleric"
      ],
      "magical": true,
      "intercession_reaction_die": "1d4+2",
      "intercession_reaction_range": 4,
      "intercession_reaction_cooldown": 5,
      "item_slot": "item",
      "descricao": "Exclusivo do Clérigo. Quando um aliado a até 4 casas sofre dano de um ataque, você pode usar uma reação para reduzir aquele dano em 1d4+2 (mínimo 0). Recarga de 5 rodadas; recusar não inicia a recarga."
    },
    {
      "id": "reliquario_misericordia",
      "name": "Relicário da Misericórdia",
      "emoji": "✝️",
      "icon": "assets/itens/reliquario_misericordia.png",
      "allowed_classes": [
        "cleric",
        "paladin"
      ],
      "magical": true,
      "item_slot": "item",
      "descricao": "Exclusivo do Clérigo e do Paladino. Quando uma Cura, Cura em Massa ou Imposição das Mãos recupera PV, cada aliado curado recebe redução 3 contra cada instância de dano físico por 2 rodadas. Não acumula com outra Barreira da Misericórdia nem com a Barreira Arcana, que prevalece. Uma recarga de 8 rodadas vale para todos os alvos; sem custo adicional de fome ou sede.",
      "misericordia_reduction": 3,
      "misericordia_duration": 2,
      "misericordia_cooldown": 8
    },
    {
      "id": "cirio_alva",
      "name": "Círio de Alva",
      "emoji": "🏮",
      "icon": "assets/itens/cirio_alva.png",
      "magical": true,
      "item_slot": "off_hand",
      "effect": "vision",
      "value": 1,
      "descricao": "Enquanto equipado na mão do escudo, concede +1 casa de visão e revela continuamente para o grupo criaturas ocultas nas sombras num raio de 3 casas ao redor do portador. A revelação respeita linha de visão e não encerra a ocultação; o alvo volta a ficar oculto ao sair do raio.",
      "hidden_reveal_radius": 3
    },
    {
      "id": "cirio_maior_alva",
      "name": "Círio Maior de Alva",
      "emoji": "🏮",
      "icon": "assets/itens/cirio_maior_alva.png",
      "magical": true,
      "item_slot": "off_hand",
      "effect": "vision",
      "value": 2,
      "descricao": "Enquanto equipado na mão do escudo, concede +2 casas de visão e revela continuamente para o grupo criaturas ocultas nas sombras num raio de 4 casas ao redor do portador. A revelação respeita linha de visão e não encerra a ocultação; o alvo volta a ficar oculto ao sair do raio.",
      "hidden_reveal_radius": 4
    },
    {
      "id": "agua_benta",
      "name": "Água Benta",
      "emoji": "💧✝️",
      "item_slot": "bag",
      "effect": "throwable"
    },
    {
      "id": "lagrima_ultima_luz",
      "name": "Lágrima da Última Luz",
      "emoji": "💫",
      "icon": "assets/itens/lagrima_ultima_luz.png",
      "item_slot": "bag",
      "effect": "revive_ally",
      "descricao": "Consumível. Use como ação principal em um aliado morto adjacente para trazê-lo de volta com 1 PV. Ele não age neste turno."
    },
    {
      "id": "longsword__vampiro_jovem_mais_1",
      "name": "Espada Longa Mágico +1",
      "emoji": "⚔️",
      "die": "1d8",
      "stat": "str_",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "crit_min_nat_roll": 19,
      "categoria": "cortante",
      "atk_bonus": 1,
      "damage_bonus": 1,
      "magical": true,
      "descricao": "Espada Longa: 1d8 de dano cortante, usando Força. Crítico natural com 19–20. Encantamento mágico: +1 no acerto e no dano."
    },
    {
      "id": "longsword_aco_damasco__vampiro_jovem_mais_1",
      "name": "Espada Longa de Aço Damasco Mágico +1",
      "emoji": "⚔️",
      "die": "1d8",
      "stat": "str_",
      "icon": "assets/itens/espada_longa_aco_damasco.png",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "corrosao_resistente": 1,
      "corrosao_niveis_penalidade": 2,
      "material": "metal",
      "crit_min_nat_roll": 19,
      "categoria": "cortante",
      "atk_bonus": 2,
      "damage_bonus": 1,
      "magical": true,
      "descricao": "Espada Longa de Aço Damasco: 1d8 de dano cortante, usando Força. Crítico natural com 19–20. Variante não mágica de Aço Damasco; +1 no acerto, sem bônus de dano. O material tolera 1 nível de corrosão sem penalidade; os dois níveis seguintes aplicam as penalidades normais e o próximo nível destrói a arma. Encantamento mágico: +1 no acerto e no dano."
    },
    {
      "id": "longsword_obsidiana_ferro__vampiro_jovem_mais_1",
      "name": "Espada Longa de Obsidiana de Ferro Mágico +1",
      "emoji": "⚔️",
      "die": "1d8",
      "stat": "str_",
      "icon": "assets/itens/espada_longa_obsidiana_ferro.png",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "corrosion_max": 1,
      "corrosao_resistente": 0,
      "corrosao_niveis_penalidade": 1,
      "material": "metal",
      "crit_min_nat_roll": 19,
      "categoria": "cortante",
      "atk_bonus": 1,
      "damage_bonus": 2,
      "magical": true,
      "descricao": "Espada Longa de Obsidiana de Ferro: 1d8 de dano cortante, usando Força. Crítico natural com 19–20. Variante não mágica de Obsidiana de Ferro; +1 de dano. Material frágil contra corrosão: o primeiro golpe corrosivo destrói a arma. Encantamento mágico: +1 no acerto e no dano."
    },
    {
      "id": "longsword_liga_titanio__vampiro_jovem_mais_1",
      "name": "Espada Longa de Liga de Titânio Mágico +1",
      "emoji": "⚔️",
      "die": "1d8",
      "stat": "str_",
      "icon": "assets/itens/espada_longa_liga_titanio.png",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "corrosao_resistente": 2,
      "corrosao_niveis_penalidade": 3,
      "material": "metal",
      "crit_min_nat_roll": 19,
      "categoria": "cortante",
      "atk_bonus": 1,
      "damage_bonus": 1,
      "magical": true,
      "descricao": "Espada Longa de Liga de Titânio: 1d8 de dano cortante, usando Força. Crítico natural com 19–20. Variante mundana de Liga de Titânio, sem bônus adicional de ataque ou dano. Tolera 2 níveis de corrosão sem penalidade; os três níveis seguintes aplicam as penalidades normais e o próximo nível destrói a arma. Encantamento mágico: +1 no acerto e no dano."
    },
    {
      "id": "longsword_cristal_actus__vampiro_jovem_mais_1",
      "name": "Espada Longa de Cristal Actus Mágico +1",
      "emoji": "⚔️",
      "die": "1d8",
      "stat": "str_",
      "icon": "assets/itens/longsword_cristal_actus.png",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "material": "cristal_actus",
      "crit_min_nat_roll": 18,
      "categoria": "cortante",
      "atk_bonus": 1,
      "damage_bonus": 1,
      "magical": true,
      "descricao": "Espada Longa: 1d8 de dano cortante, usando Força. Crítico natural com 18–20. Cristal Actus: bordas de cristal quase transparente integradas ao metal; amplia a margem de ameaça de crítico em 1 ponto. Encantamento mágico: +1 no acerto e no dano."
    },
    {
      "id": "bastsword__vampiro_jovem_mais_1",
      "name": "Espada Bastarda Mágico +1",
      "emoji": "⚔️",
      "die": "1d10",
      "stat": "str_",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "crit_min_nat_roll": 19,
      "categoria": "cortante",
      "atk_bonus": 1,
      "damage_bonus": 1,
      "magical": true,
      "descricao": "Espada Bastarda: 1d10 de dano cortante, usando Força. Crítico natural com 19–20. Encantamento mágico: +1 no acerto e no dano."
    },
    {
      "id": "bastsword_aco_damasco__vampiro_jovem_mais_1",
      "name": "Espada Bastarda de Aço Damasco Mágico +1",
      "emoji": "⚔️",
      "die": "1d10",
      "stat": "str_",
      "icon": "assets/itens/espada_bastarda_aco_damasco.png",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "corrosao_resistente": 1,
      "corrosao_niveis_penalidade": 2,
      "material": "metal",
      "crit_min_nat_roll": 19,
      "categoria": "cortante",
      "atk_bonus": 2,
      "damage_bonus": 1,
      "magical": true,
      "descricao": "Espada Bastarda de Aço Damasco: 1d10 de dano cortante, usando Força. Crítico natural com 19–20. Variante não mágica de Aço Damasco; +1 no acerto, sem bônus de dano. O material tolera 1 nível de corrosão sem penalidade; os dois níveis seguintes aplicam as penalidades normais e o próximo nível destrói a arma. Encantamento mágico: +1 no acerto e no dano."
    },
    {
      "id": "bastsword_obsidiana_ferro__vampiro_jovem_mais_1",
      "name": "Espada Bastarda de Obsidiana de Ferro Mágico +1",
      "emoji": "⚔️",
      "die": "1d10",
      "stat": "str_",
      "icon": "assets/itens/espada_bastarda_obsidiana_ferro.png",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "corrosion_max": 1,
      "corrosao_resistente": 0,
      "corrosao_niveis_penalidade": 1,
      "material": "metal",
      "crit_min_nat_roll": 19,
      "categoria": "cortante",
      "atk_bonus": 1,
      "damage_bonus": 2,
      "magical": true,
      "descricao": "Espada Bastarda de Obsidiana de Ferro: 1d10 de dano cortante, usando Força. Crítico natural com 19–20. Variante não mágica de Obsidiana de Ferro; +1 de dano. Material frágil contra corrosão: o primeiro golpe corrosivo destrói a arma. Encantamento mágico: +1 no acerto e no dano."
    },
    {
      "id": "bastsword_liga_titanio__vampiro_jovem_mais_1",
      "name": "Espada Bastarda de Liga de Titânio Mágico +1",
      "emoji": "⚔️",
      "die": "1d10",
      "stat": "str_",
      "icon": "assets/itens/espada_bastarda_liga_titanio.png",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "corrosao_resistente": 2,
      "corrosao_niveis_penalidade": 3,
      "material": "metal",
      "crit_min_nat_roll": 19,
      "categoria": "cortante",
      "atk_bonus": 1,
      "damage_bonus": 1,
      "magical": true,
      "descricao": "Espada Bastarda de Liga de Titânio: 1d10 de dano cortante, usando Força. Crítico natural com 19–20. Variante mundana de Liga de Titânio, sem bônus adicional de ataque ou dano. Tolera 2 níveis de corrosão sem penalidade; os três níveis seguintes aplicam as penalidades normais e o próximo nível destrói a arma. Encantamento mágico: +1 no acerto e no dano."
    },
    {
      "id": "bastsword_cristal_actus__vampiro_jovem_mais_1",
      "name": "Espada Bastarda de Cristal Actus Mágico +1",
      "emoji": "⚔️",
      "die": "1d10",
      "stat": "str_",
      "icon": "assets/itens/bastsword_cristal_actus.png",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "material": "cristal_actus",
      "crit_min_nat_roll": 18,
      "categoria": "cortante",
      "atk_bonus": 1,
      "damage_bonus": 1,
      "magical": true,
      "descricao": "Espada Bastarda: 1d10 de dano cortante, usando Força. Crítico natural com 18–20. Cristal Actus: bordas de cristal quase transparente integradas ao metal; amplia a margem de ameaça de crítico em 1 ponto. Encantamento mágico: +1 no acerto e no dano."
    },
    {
      "id": "machado_duplo__vampiro_jovem_mais_1",
      "name": "Machado Duplo Mágico +1",
      "emoji": "🪓",
      "die": "1d10",
      "stat": "str_",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "extra_attack_on_crit_min_nat": 19,
      "categoria": "cortante",
      "atk_bonus": 1,
      "damage_bonus": 1,
      "magical": true,
      "descricao": "Machado Duplo: 1d10 de dano cortante, usando Força. 19 natural: faz um ataque adicional. Encantamento mágico: +1 no acerto e no dano."
    },
    {
      "id": "machado_duplo_aco_damasco__vampiro_jovem_mais_1",
      "name": "Machado Duplo de Aço Damasco Mágico +1",
      "emoji": "🪓",
      "die": "1d10",
      "stat": "str_",
      "icon": "assets/itens/machado_duplo_aco_damasco.png",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "corrosao_resistente": 1,
      "corrosao_niveis_penalidade": 2,
      "material": "metal",
      "extra_attack_on_crit_min_nat": 19,
      "categoria": "cortante",
      "atk_bonus": 2,
      "damage_bonus": 1,
      "magical": true,
      "descricao": "Machado Duplo de Aço Damasco: 1d10 de dano cortante, usando Força. 19 natural: faz um ataque adicional. Variante não mágica de Aço Damasco; +1 no acerto, sem bônus de dano. O material tolera 1 nível de corrosão sem penalidade; os dois níveis seguintes aplicam as penalidades normais e o próximo nível destrói a arma. Encantamento mágico: +1 no acerto e no dano."
    },
    {
      "id": "machado_duplo_obsidiana_ferro__vampiro_jovem_mais_1",
      "name": "Machado Duplo de Obsidiana de Ferro Mágico +1",
      "emoji": "🪓",
      "die": "1d10",
      "stat": "str_",
      "icon": "assets/itens/machado_duplo_obsidiana_ferro.png",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "corrosion_max": 1,
      "corrosao_resistente": 0,
      "corrosao_niveis_penalidade": 1,
      "material": "metal",
      "extra_attack_on_crit_min_nat": 19,
      "categoria": "cortante",
      "atk_bonus": 1,
      "damage_bonus": 2,
      "magical": true,
      "descricao": "Machado Duplo de Obsidiana de Ferro: 1d10 de dano cortante, usando Força. 19 natural: faz um ataque adicional. Variante não mágica de Obsidiana de Ferro; +1 de dano. Material frágil contra corrosão: o primeiro golpe corrosivo destrói a arma. Encantamento mágico: +1 no acerto e no dano."
    },
    {
      "id": "machado_duplo_liga_titanio__vampiro_jovem_mais_1",
      "name": "Machado Duplo de Liga de Titânio Mágico +1",
      "emoji": "🪓",
      "die": "1d10",
      "stat": "str_",
      "icon": "assets/itens/machado_duplo_liga_titanio.png",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "corrosao_resistente": 2,
      "corrosao_niveis_penalidade": 3,
      "material": "metal",
      "extra_attack_on_crit_min_nat": 19,
      "categoria": "cortante",
      "atk_bonus": 1,
      "damage_bonus": 1,
      "magical": true,
      "descricao": "Machado Duplo de Liga de Titânio: 1d10 de dano cortante, usando Força. 19 natural: faz um ataque adicional. Variante mundana de Liga de Titânio, sem bônus adicional de ataque ou dano. Tolera 2 níveis de corrosão sem penalidade; os três níveis seguintes aplicam as penalidades normais e o próximo nível destrói a arma. Encantamento mágico: +1 no acerto e no dano."
    },
    {
      "id": "machado_duplo_cristal_actus__vampiro_jovem_mais_1",
      "name": "Machado Duplo de Cristal Actus Mágico +1",
      "emoji": "🪓",
      "die": "1d10",
      "stat": "str_",
      "icon": "assets/itens/machado_duplo_cristal_actus.png",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "material": "cristal_actus",
      "crit_min_nat_roll": 19,
      "extra_attack_on_crit_min_nat": 19,
      "categoria": "cortante",
      "atk_bonus": 1,
      "damage_bonus": 1,
      "magical": true,
      "descricao": "Machado Duplo: 1d10 de dano cortante, usando Força. 19 natural: faz um ataque adicional. Crítico natural com 19–20. Cristal Actus: bordas de cristal quase transparente integradas ao metal; amplia a margem de ameaça de crítico em 1 ponto. Encantamento mágico: +1 no acerto e no dano."
    },
    {
      "id": "chicote__vampiro_jovem_mais_1",
      "name": "Chicote Mágico +1",
      "emoji": "🪢",
      "die": "1d4",
      "stat": "str_",
      "off_hand_weapon": true,
      "allowed_classes": [
        "bard",
        "rogue",
        "paladin",
        "warrior"
      ],
      "range": 2,
      "categoria": "cortante",
      "atk_bonus": 1,
      "damage_bonus": 1,
      "magical": true,
      "descricao": "Chicote: 1d4 de dano cortante, usando Força. Alcance: 2 casas em linha reta. Pode ser usada na mão secundária para um ataque extra, substituindo o escudo. Encantamento mágico: +1 no acerto e no dano."
    },
    {
      "id": "chicote_cristal_actus__vampiro_jovem_mais_1",
      "name": "Chicote de Cristal Actus Mágico +1",
      "emoji": "🪢",
      "die": "1d4",
      "stat": "str_",
      "off_hand_weapon": true,
      "icon": "assets/itens/chicote_cristal_actus.png",
      "allowed_classes": [
        "bard",
        "rogue",
        "paladin",
        "warrior"
      ],
      "material": "cristal_actus",
      "crit_min_nat_roll": 19,
      "range": 2,
      "categoria": "cortante",
      "atk_bonus": 1,
      "damage_bonus": 1,
      "magical": true,
      "descricao": "Chicote: 1d4 de dano cortante, usando Força. Alcance: 2 casas em linha reta. Pode ser usada na mão secundária para um ataque extra, substituindo o escudo. Crítico natural com 19–20. Cristal Actus: bordas de cristal quase transparente integradas ao metal; amplia a margem de ameaça de crítico em 1 ponto. Encantamento mágico: +1 no acerto e no dano."
    },
    {
      "id": "chainmail__vampiro_jovem_mais_1",
      "name": "Cota de Malha Mágico +1",
      "emoji": "🪖",
      "allowed_classes": [
        "cleric",
        "bard",
        "paladin",
        "warrior"
      ],
      "corrosion_materials": [
        "metal"
      ],
      "kind": "armor",
      "ac_bonus": 5,
      "magical": true,
      "descricao": "Encantamento mágico: +1 CA adicional."
    },
    {
      "id": "chainmail_aco_damasco__vampiro_jovem_mais_1",
      "name": "Cota de Malha de Aço Damasco Mágico +1",
      "emoji": "🪖",
      "icon": "assets/itens/chainmail_aco_damasco.png",
      "allowed_classes": [
        "cleric",
        "bard",
        "paladin",
        "warrior"
      ],
      "corrosion_materials": [
        "metal"
      ],
      "corrosao_resistente": 1,
      "corrosao_niveis_penalidade": 2,
      "kind": "armor",
      "ac_bonus": 5,
      "magical": true,
      "descricao": "Cota de Malha de Aço Damasco: armadura mundana com CA +4. Aço Damasco tolera 1 nível de corrosão sem penalidade; depois sofre as duas penalidades normais e é destruída no nível seguinte. Encantamento mágico: +1 CA adicional."
    },
    {
      "id": "chainmail_obsidiana_ferro__vampiro_jovem_mais_1",
      "name": "Cota de Malha de Obsidiana de Ferro Mágico +1",
      "emoji": "🪖",
      "icon": "assets/itens/chainmail_obsidiana_ferro.png",
      "allowed_classes": [
        "cleric",
        "bard",
        "paladin",
        "warrior"
      ],
      "corrosion_max": 1,
      "corrosion_materials": [
        "metal"
      ],
      "corrosao_resistente": 0,
      "corrosao_niveis_penalidade": 1,
      "kind": "armor",
      "ac_bonus": 6,
      "magical": true,
      "descricao": "Cota de Malha de Obsidiana de Ferro: armadura mundana que concede +5 CA. Sua estrutura é frágil contra corrosão: o primeiro nível a destrói. Encantamento mágico: +1 CA adicional."
    },
    {
      "id": "chainmail_liga_titanio__vampiro_jovem_mais_1",
      "name": "Cota de Malha de Liga de Titânio Mágico +1",
      "emoji": "🪖",
      "icon": "assets/itens/chainmail_liga_titanio.png",
      "allowed_classes": [
        "cleric",
        "bard",
        "paladin",
        "warrior"
      ],
      "corrosion_materials": [
        "metal"
      ],
      "corrosao_resistente": 2,
      "corrosao_niveis_penalidade": 3,
      "kind": "armor",
      "ac_bonus": 5,
      "magical": true,
      "bonuses": [
        {
          "effect": "resist",
          "type": "physical",
          "value": 1
        }
      ],
      "descricao": "Cota de Malha de Liga de Titânio: armadura mundana com CA +4. Tolera 2 níveis de corrosão sem penalidade; os três níveis seguintes aplicam as penalidades normais e o sexto destrói a peça. Reduz em 1 cada instância de dano físico recebido enquanto equipada. Encantamento mágico: +1 CA adicional."
    },
    {
      "id": "bronze_armor__vampiro_jovem_mais_1",
      "name": "Armadura de Bronze Mágico +1",
      "emoji": "🪖",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "corrosion_materials": [
        "metal"
      ],
      "kind": "armor",
      "ac_bonus": 6,
      "magical": true,
      "descricao": "Encantamento mágico: +1 CA adicional."
    },
    {
      "id": "bronze_armor_aco_damasco__vampiro_jovem_mais_1",
      "name": "Armadura de Bronze de Aço Damasco Mágico +1",
      "emoji": "🪖",
      "icon": "assets/itens/bronze_armor_aco_damasco.png",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "corrosion_materials": [
        "metal"
      ],
      "corrosao_resistente": 1,
      "corrosao_niveis_penalidade": 2,
      "kind": "armor",
      "ac_bonus": 6,
      "magical": true,
      "descricao": "Armadura de Bronze de Aço Damasco: armadura mundana com CA +5. Aço Damasco tolera 1 nível de corrosão sem penalidade; depois sofre as duas penalidades normais e é destruída no nível seguinte. Encantamento mágico: +1 CA adicional."
    },
    {
      "id": "bronze_armor_obsidiana_ferro__vampiro_jovem_mais_1",
      "name": "Armadura de Bronze de Obsidiana de Ferro Mágico +1",
      "emoji": "🪖",
      "icon": "assets/itens/bronze_armor_obsidiana_ferro.png",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "corrosion_max": 1,
      "corrosion_materials": [
        "metal"
      ],
      "corrosao_resistente": 0,
      "corrosao_niveis_penalidade": 1,
      "kind": "armor",
      "ac_bonus": 7,
      "magical": true,
      "descricao": "Armadura de Bronze de Obsidiana de Ferro: armadura mundana que concede +6 CA. Sua estrutura é frágil contra corrosão: o primeiro nível a destrói. Encantamento mágico: +1 CA adicional."
    },
    {
      "id": "bronze_armor_liga_titanio__vampiro_jovem_mais_1",
      "name": "Armadura de Bronze de Liga de Titânio Mágico +1",
      "emoji": "🪖",
      "icon": "assets/itens/bronze_armor_liga_titanio.png",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "corrosion_materials": [
        "metal"
      ],
      "corrosao_resistente": 2,
      "corrosao_niveis_penalidade": 3,
      "kind": "armor",
      "ac_bonus": 6,
      "magical": true,
      "bonuses": [
        {
          "effect": "resist",
          "type": "physical",
          "value": 1
        }
      ],
      "descricao": "Armadura de Bronze de Liga de Titânio: armadura mundana com CA +5. Tolera 2 níveis de corrosão sem penalidade; os três níveis seguintes aplicam as penalidades normais e o sexto destrói a peça. Reduz em 1 cada instância de dano físico recebido enquanto equipada. Encantamento mágico: +1 CA adicional."
    },
    {
      "id": "leather_mail__vampiro_jovem_mais_1",
      "name": "Armadura de Couro Revestido com Malha Mágico +1",
      "emoji": "🪖",
      "allowed_classes": [
        "cleric",
        "bard",
        "paladin",
        "warrior"
      ],
      "corrosion_materials": [
        "organic",
        "metal"
      ],
      "kind": "armor",
      "ac_bonus": 7,
      "magical": true,
      "descricao": "Encantamento mágico: +1 CA adicional."
    },
    {
      "id": "leather_mail_aco_damasco__vampiro_jovem_mais_1",
      "name": "Armadura de Couro Revestido com Malha de Aço Damasco Mágico +1",
      "emoji": "🪖",
      "icon": "assets/itens/leather_mail_aco_damasco.png",
      "allowed_classes": [
        "cleric",
        "bard",
        "paladin",
        "warrior"
      ],
      "corrosion_materials": [
        "organic",
        "metal"
      ],
      "corrosao_resistente": 1,
      "corrosao_niveis_penalidade": 2,
      "kind": "armor",
      "ac_bonus": 7,
      "magical": true,
      "descricao": "Armadura de Couro Revestido com Malha de Aço Damasco: armadura mundana com CA +6. Aço Damasco tolera 1 nível de corrosão sem penalidade; depois sofre as duas penalidades normais e é destruída no nível seguinte. Encantamento mágico: +1 CA adicional."
    },
    {
      "id": "leather_mail_obsidiana_ferro__vampiro_jovem_mais_1",
      "name": "Armadura de Couro Revestido com Malha de Obsidiana de Ferro Mágico +1",
      "emoji": "🪖",
      "icon": "assets/itens/leather_mail_obsidiana_ferro.png",
      "allowed_classes": [
        "cleric",
        "bard",
        "paladin",
        "warrior"
      ],
      "corrosion_max": 1,
      "corrosion_materials": [
        "organic",
        "metal"
      ],
      "corrosao_resistente": 0,
      "corrosao_niveis_penalidade": 1,
      "kind": "armor",
      "ac_bonus": 8,
      "magical": true,
      "descricao": "Armadura de Couro Revestido com Malha de Obsidiana de Ferro: armadura mundana que concede +7 CA. Sua estrutura é frágil contra corrosão: o primeiro nível a destrói. Encantamento mágico: +1 CA adicional."
    },
    {
      "id": "leather_mail_liga_titanio__vampiro_jovem_mais_1",
      "name": "Armadura de Couro Revestido com Malha de Liga de Titânio Mágico +1",
      "emoji": "🪖",
      "icon": "assets/itens/leather_mail_liga_titanio.png",
      "allowed_classes": [
        "cleric",
        "bard",
        "paladin",
        "warrior"
      ],
      "corrosion_materials": [
        "organic",
        "metal"
      ],
      "corrosao_resistente": 2,
      "corrosao_niveis_penalidade": 3,
      "kind": "armor",
      "ac_bonus": 7,
      "magical": true,
      "bonuses": [
        {
          "effect": "resist",
          "type": "physical",
          "value": 1
        }
      ],
      "descricao": "Armadura de Couro Revestido com Malha de Liga de Titânio: armadura mundana com CA +6. Tolera 2 níveis de corrosão sem penalidade; os três níveis seguintes aplicam as penalidades normais e o sexto destrói a peça. Reduz em 1 cada instância de dano físico recebido enquanto equipada. Encantamento mágico: +1 CA adicional."
    },
    {
      "id": "bastsword__vampiro_anciao_mais_1",
      "name": "Espada Bastarda Mágico +1",
      "emoji": "⚔️",
      "die": "1d10",
      "stat": "str_",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "crit_min_nat_roll": 19,
      "categoria": "cortante",
      "atk_bonus": 1,
      "damage_bonus": 1,
      "magical": true,
      "descricao": "Espada Bastarda: 1d10 de dano cortante, usando Força. Crítico natural com 19–20. Encantamento mágico: +1 no acerto e no dano."
    },
    {
      "id": "bastsword_aco_damasco__vampiro_anciao_mais_1",
      "name": "Espada Bastarda de Aço Damasco Mágico +1",
      "emoji": "⚔️",
      "die": "1d10",
      "stat": "str_",
      "icon": "assets/itens/espada_bastarda_aco_damasco.png",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "corrosao_resistente": 1,
      "corrosao_niveis_penalidade": 2,
      "material": "metal",
      "crit_min_nat_roll": 19,
      "categoria": "cortante",
      "atk_bonus": 2,
      "damage_bonus": 1,
      "magical": true,
      "descricao": "Espada Bastarda de Aço Damasco: 1d10 de dano cortante, usando Força. Crítico natural com 19–20. Variante não mágica de Aço Damasco; +1 no acerto, sem bônus de dano. O material tolera 1 nível de corrosão sem penalidade; os dois níveis seguintes aplicam as penalidades normais e o próximo nível destrói a arma. Encantamento mágico: +1 no acerto e no dano."
    },
    {
      "id": "bastsword_obsidiana_ferro__vampiro_anciao_mais_1",
      "name": "Espada Bastarda de Obsidiana de Ferro Mágico +1",
      "emoji": "⚔️",
      "die": "1d10",
      "stat": "str_",
      "icon": "assets/itens/espada_bastarda_obsidiana_ferro.png",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "corrosion_max": 1,
      "corrosao_resistente": 0,
      "corrosao_niveis_penalidade": 1,
      "material": "metal",
      "crit_min_nat_roll": 19,
      "categoria": "cortante",
      "atk_bonus": 1,
      "damage_bonus": 2,
      "magical": true,
      "descricao": "Espada Bastarda de Obsidiana de Ferro: 1d10 de dano cortante, usando Força. Crítico natural com 19–20. Variante não mágica de Obsidiana de Ferro; +1 de dano. Material frágil contra corrosão: o primeiro golpe corrosivo destrói a arma. Encantamento mágico: +1 no acerto e no dano."
    },
    {
      "id": "bastsword_liga_titanio__vampiro_anciao_mais_1",
      "name": "Espada Bastarda de Liga de Titânio Mágico +1",
      "emoji": "⚔️",
      "die": "1d10",
      "stat": "str_",
      "icon": "assets/itens/espada_bastarda_liga_titanio.png",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "corrosao_resistente": 2,
      "corrosao_niveis_penalidade": 3,
      "material": "metal",
      "crit_min_nat_roll": 19,
      "categoria": "cortante",
      "atk_bonus": 1,
      "damage_bonus": 1,
      "magical": true,
      "descricao": "Espada Bastarda de Liga de Titânio: 1d10 de dano cortante, usando Força. Crítico natural com 19–20. Variante mundana de Liga de Titânio, sem bônus adicional de ataque ou dano. Tolera 2 níveis de corrosão sem penalidade; os três níveis seguintes aplicam as penalidades normais e o próximo nível destrói a arma. Encantamento mágico: +1 no acerto e no dano."
    },
    {
      "id": "bastsword_cristal_actus__vampiro_anciao_mais_1",
      "name": "Espada Bastarda de Cristal Actus Mágico +1",
      "emoji": "⚔️",
      "die": "1d10",
      "stat": "str_",
      "icon": "assets/itens/bastsword_cristal_actus.png",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "material": "cristal_actus",
      "crit_min_nat_roll": 18,
      "categoria": "cortante",
      "atk_bonus": 1,
      "damage_bonus": 1,
      "magical": true,
      "descricao": "Espada Bastarda: 1d10 de dano cortante, usando Força. Crítico natural com 18–20. Cristal Actus: bordas de cristal quase transparente integradas ao metal; amplia a margem de ameaça de crítico em 1 ponto. Encantamento mágico: +1 no acerto e no dano."
    },
    {
      "id": "machado_duplo__vampiro_anciao_mais_1",
      "name": "Machado Duplo Mágico +1",
      "emoji": "🪓",
      "die": "1d10",
      "stat": "str_",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "extra_attack_on_crit_min_nat": 19,
      "categoria": "cortante",
      "atk_bonus": 1,
      "damage_bonus": 1,
      "magical": true,
      "descricao": "Machado Duplo: 1d10 de dano cortante, usando Força. 19 natural: faz um ataque adicional. Encantamento mágico: +1 no acerto e no dano."
    },
    {
      "id": "machado_duplo_aco_damasco__vampiro_anciao_mais_1",
      "name": "Machado Duplo de Aço Damasco Mágico +1",
      "emoji": "🪓",
      "die": "1d10",
      "stat": "str_",
      "icon": "assets/itens/machado_duplo_aco_damasco.png",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "corrosao_resistente": 1,
      "corrosao_niveis_penalidade": 2,
      "material": "metal",
      "extra_attack_on_crit_min_nat": 19,
      "categoria": "cortante",
      "atk_bonus": 2,
      "damage_bonus": 1,
      "magical": true,
      "descricao": "Machado Duplo de Aço Damasco: 1d10 de dano cortante, usando Força. 19 natural: faz um ataque adicional. Variante não mágica de Aço Damasco; +1 no acerto, sem bônus de dano. O material tolera 1 nível de corrosão sem penalidade; os dois níveis seguintes aplicam as penalidades normais e o próximo nível destrói a arma. Encantamento mágico: +1 no acerto e no dano."
    },
    {
      "id": "machado_duplo_obsidiana_ferro__vampiro_anciao_mais_1",
      "name": "Machado Duplo de Obsidiana de Ferro Mágico +1",
      "emoji": "🪓",
      "die": "1d10",
      "stat": "str_",
      "icon": "assets/itens/machado_duplo_obsidiana_ferro.png",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "corrosion_max": 1,
      "corrosao_resistente": 0,
      "corrosao_niveis_penalidade": 1,
      "material": "metal",
      "extra_attack_on_crit_min_nat": 19,
      "categoria": "cortante",
      "atk_bonus": 1,
      "damage_bonus": 2,
      "magical": true,
      "descricao": "Machado Duplo de Obsidiana de Ferro: 1d10 de dano cortante, usando Força. 19 natural: faz um ataque adicional. Variante não mágica de Obsidiana de Ferro; +1 de dano. Material frágil contra corrosão: o primeiro golpe corrosivo destrói a arma. Encantamento mágico: +1 no acerto e no dano."
    },
    {
      "id": "machado_duplo_liga_titanio__vampiro_anciao_mais_1",
      "name": "Machado Duplo de Liga de Titânio Mágico +1",
      "emoji": "🪓",
      "die": "1d10",
      "stat": "str_",
      "icon": "assets/itens/machado_duplo_liga_titanio.png",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "corrosao_resistente": 2,
      "corrosao_niveis_penalidade": 3,
      "material": "metal",
      "extra_attack_on_crit_min_nat": 19,
      "categoria": "cortante",
      "atk_bonus": 1,
      "damage_bonus": 1,
      "magical": true,
      "descricao": "Machado Duplo de Liga de Titânio: 1d10 de dano cortante, usando Força. 19 natural: faz um ataque adicional. Variante mundana de Liga de Titânio, sem bônus adicional de ataque ou dano. Tolera 2 níveis de corrosão sem penalidade; os três níveis seguintes aplicam as penalidades normais e o próximo nível destrói a arma. Encantamento mágico: +1 no acerto e no dano."
    },
    {
      "id": "machado_duplo_cristal_actus__vampiro_anciao_mais_1",
      "name": "Machado Duplo de Cristal Actus Mágico +1",
      "emoji": "🪓",
      "die": "1d10",
      "stat": "str_",
      "icon": "assets/itens/machado_duplo_cristal_actus.png",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "material": "cristal_actus",
      "crit_min_nat_roll": 19,
      "extra_attack_on_crit_min_nat": 19,
      "categoria": "cortante",
      "atk_bonus": 1,
      "damage_bonus": 1,
      "magical": true,
      "descricao": "Machado Duplo: 1d10 de dano cortante, usando Força. 19 natural: faz um ataque adicional. Crítico natural com 19–20. Cristal Actus: bordas de cristal quase transparente integradas ao metal; amplia a margem de ameaça de crítico em 1 ponto. Encantamento mágico: +1 no acerto e no dano."
    },
    {
      "id": "chicote__vampiro_anciao_mais_1",
      "name": "Chicote Mágico +1",
      "emoji": "🪢",
      "die": "1d4",
      "stat": "str_",
      "off_hand_weapon": true,
      "allowed_classes": [
        "bard",
        "rogue",
        "paladin",
        "warrior"
      ],
      "range": 2,
      "categoria": "cortante",
      "atk_bonus": 1,
      "damage_bonus": 1,
      "magical": true,
      "descricao": "Chicote: 1d4 de dano cortante, usando Força. Alcance: 2 casas em linha reta. Pode ser usada na mão secundária para um ataque extra, substituindo o escudo. Encantamento mágico: +1 no acerto e no dano."
    },
    {
      "id": "chicote_cristal_actus__vampiro_anciao_mais_1",
      "name": "Chicote de Cristal Actus Mágico +1",
      "emoji": "🪢",
      "die": "1d4",
      "stat": "str_",
      "off_hand_weapon": true,
      "icon": "assets/itens/chicote_cristal_actus.png",
      "allowed_classes": [
        "bard",
        "rogue",
        "paladin",
        "warrior"
      ],
      "material": "cristal_actus",
      "crit_min_nat_roll": 19,
      "range": 2,
      "categoria": "cortante",
      "atk_bonus": 1,
      "damage_bonus": 1,
      "magical": true,
      "descricao": "Chicote: 1d4 de dano cortante, usando Força. Alcance: 2 casas em linha reta. Pode ser usada na mão secundária para um ataque extra, substituindo o escudo. Crítico natural com 19–20. Cristal Actus: bordas de cristal quase transparente integradas ao metal; amplia a margem de ameaça de crítico em 1 ponto. Encantamento mágico: +1 no acerto e no dano."
    },
    {
      "id": "chainmail__vampiro_anciao_mais_1",
      "name": "Cota de Malha Mágico +1",
      "emoji": "🪖",
      "allowed_classes": [
        "cleric",
        "bard",
        "paladin",
        "warrior"
      ],
      "corrosion_materials": [
        "metal"
      ],
      "kind": "armor",
      "ac_bonus": 5,
      "magical": true,
      "descricao": "Encantamento mágico: +1 CA adicional."
    },
    {
      "id": "chainmail_aco_damasco__vampiro_anciao_mais_1",
      "name": "Cota de Malha de Aço Damasco Mágico +1",
      "emoji": "🪖",
      "icon": "assets/itens/chainmail_aco_damasco.png",
      "allowed_classes": [
        "cleric",
        "bard",
        "paladin",
        "warrior"
      ],
      "corrosion_materials": [
        "metal"
      ],
      "corrosao_resistente": 1,
      "corrosao_niveis_penalidade": 2,
      "kind": "armor",
      "ac_bonus": 5,
      "magical": true,
      "descricao": "Cota de Malha de Aço Damasco: armadura mundana com CA +4. Aço Damasco tolera 1 nível de corrosão sem penalidade; depois sofre as duas penalidades normais e é destruída no nível seguinte. Encantamento mágico: +1 CA adicional."
    },
    {
      "id": "chainmail_obsidiana_ferro__vampiro_anciao_mais_1",
      "name": "Cota de Malha de Obsidiana de Ferro Mágico +1",
      "emoji": "🪖",
      "icon": "assets/itens/chainmail_obsidiana_ferro.png",
      "allowed_classes": [
        "cleric",
        "bard",
        "paladin",
        "warrior"
      ],
      "corrosion_max": 1,
      "corrosion_materials": [
        "metal"
      ],
      "corrosao_resistente": 0,
      "corrosao_niveis_penalidade": 1,
      "kind": "armor",
      "ac_bonus": 6,
      "magical": true,
      "descricao": "Cota de Malha de Obsidiana de Ferro: armadura mundana que concede +5 CA. Sua estrutura é frágil contra corrosão: o primeiro nível a destrói. Encantamento mágico: +1 CA adicional."
    },
    {
      "id": "chainmail_liga_titanio__vampiro_anciao_mais_1",
      "name": "Cota de Malha de Liga de Titânio Mágico +1",
      "emoji": "🪖",
      "icon": "assets/itens/chainmail_liga_titanio.png",
      "allowed_classes": [
        "cleric",
        "bard",
        "paladin",
        "warrior"
      ],
      "corrosion_materials": [
        "metal"
      ],
      "corrosao_resistente": 2,
      "corrosao_niveis_penalidade": 3,
      "kind": "armor",
      "ac_bonus": 5,
      "magical": true,
      "bonuses": [
        {
          "effect": "resist",
          "type": "physical",
          "value": 1
        }
      ],
      "descricao": "Cota de Malha de Liga de Titânio: armadura mundana com CA +4. Tolera 2 níveis de corrosão sem penalidade; os três níveis seguintes aplicam as penalidades normais e o sexto destrói a peça. Reduz em 1 cada instância de dano físico recebido enquanto equipada. Encantamento mágico: +1 CA adicional."
    },
    {
      "id": "bronze_armor__vampiro_anciao_mais_1",
      "name": "Armadura de Bronze Mágico +1",
      "emoji": "🪖",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "corrosion_materials": [
        "metal"
      ],
      "kind": "armor",
      "ac_bonus": 6,
      "magical": true,
      "descricao": "Encantamento mágico: +1 CA adicional."
    },
    {
      "id": "bronze_armor_aco_damasco__vampiro_anciao_mais_1",
      "name": "Armadura de Bronze de Aço Damasco Mágico +1",
      "emoji": "🪖",
      "icon": "assets/itens/bronze_armor_aco_damasco.png",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "corrosion_materials": [
        "metal"
      ],
      "corrosao_resistente": 1,
      "corrosao_niveis_penalidade": 2,
      "kind": "armor",
      "ac_bonus": 6,
      "magical": true,
      "descricao": "Armadura de Bronze de Aço Damasco: armadura mundana com CA +5. Aço Damasco tolera 1 nível de corrosão sem penalidade; depois sofre as duas penalidades normais e é destruída no nível seguinte. Encantamento mágico: +1 CA adicional."
    },
    {
      "id": "bronze_armor_obsidiana_ferro__vampiro_anciao_mais_1",
      "name": "Armadura de Bronze de Obsidiana de Ferro Mágico +1",
      "emoji": "🪖",
      "icon": "assets/itens/bronze_armor_obsidiana_ferro.png",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "corrosion_max": 1,
      "corrosion_materials": [
        "metal"
      ],
      "corrosao_resistente": 0,
      "corrosao_niveis_penalidade": 1,
      "kind": "armor",
      "ac_bonus": 7,
      "magical": true,
      "descricao": "Armadura de Bronze de Obsidiana de Ferro: armadura mundana que concede +6 CA. Sua estrutura é frágil contra corrosão: o primeiro nível a destrói. Encantamento mágico: +1 CA adicional."
    },
    {
      "id": "bronze_armor_liga_titanio__vampiro_anciao_mais_1",
      "name": "Armadura de Bronze de Liga de Titânio Mágico +1",
      "emoji": "🪖",
      "icon": "assets/itens/bronze_armor_liga_titanio.png",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "corrosion_materials": [
        "metal"
      ],
      "corrosao_resistente": 2,
      "corrosao_niveis_penalidade": 3,
      "kind": "armor",
      "ac_bonus": 6,
      "magical": true,
      "bonuses": [
        {
          "effect": "resist",
          "type": "physical",
          "value": 1
        }
      ],
      "descricao": "Armadura de Bronze de Liga de Titânio: armadura mundana com CA +5. Tolera 2 níveis de corrosão sem penalidade; os três níveis seguintes aplicam as penalidades normais e o sexto destrói a peça. Reduz em 1 cada instância de dano físico recebido enquanto equipada. Encantamento mágico: +1 CA adicional."
    },
    {
      "id": "leather_plate__vampiro_anciao_mais_1",
      "name": "Armadura de Couro e Placas Mágico +1",
      "emoji": "🥋",
      "allowed_classes": [
        "warrior",
        "rogue",
        "bard",
        "paladin"
      ],
      "corrosion_materials": [
        "organic",
        "metal"
      ],
      "kind": "armor",
      "ac_bonus": 4,
      "magical": true,
      "descricao": "Encantamento mágico: +1 CA adicional."
    },
    {
      "id": "leather_plate_aco_damasco__vampiro_anciao_mais_1",
      "name": "Armadura de Couro e Placas de Aço Damasco Mágico +1",
      "emoji": "🥋",
      "icon": "assets/itens/leather_plate_aco_damasco.png",
      "allowed_classes": [
        "warrior",
        "rogue",
        "bard",
        "paladin"
      ],
      "corrosion_materials": [
        "organic",
        "metal"
      ],
      "corrosao_resistente": 1,
      "corrosao_niveis_penalidade": 2,
      "kind": "armor",
      "ac_bonus": 4,
      "magical": true,
      "descricao": "Armadura de Couro e Placas de Aço Damasco: armadura mundana com CA +3. Aço Damasco tolera 1 nível de corrosão sem penalidade; depois sofre as duas penalidades normais e é destruída no nível seguinte. Encantamento mágico: +1 CA adicional."
    },
    {
      "id": "leather_plate_obsidiana_ferro__vampiro_anciao_mais_1",
      "name": "Armadura de Couro e Placas de Obsidiana de Ferro Mágico +1",
      "emoji": "🥋",
      "icon": "assets/itens/leather_plate_obsidiana_ferro.png",
      "allowed_classes": [
        "warrior",
        "rogue",
        "bard",
        "paladin"
      ],
      "corrosion_max": 1,
      "corrosion_materials": [
        "organic",
        "metal"
      ],
      "corrosao_resistente": 0,
      "corrosao_niveis_penalidade": 1,
      "kind": "armor",
      "ac_bonus": 5,
      "magical": true,
      "descricao": "Armadura de Couro e Placas de Obsidiana de Ferro: armadura mundana que concede +4 CA. Sua estrutura é frágil contra corrosão: o primeiro nível a destrói. Encantamento mágico: +1 CA adicional."
    },
    {
      "id": "leather_plate_liga_titanio__vampiro_anciao_mais_1",
      "name": "Armadura de Couro e Placas de Liga de Titânio Mágico +1",
      "emoji": "🥋",
      "icon": "assets/itens/leather_plate_liga_titanio.png",
      "allowed_classes": [
        "warrior",
        "rogue",
        "bard",
        "paladin"
      ],
      "corrosion_materials": [
        "organic",
        "metal"
      ],
      "corrosao_resistente": 2,
      "corrosao_niveis_penalidade": 3,
      "kind": "armor",
      "ac_bonus": 4,
      "magical": true,
      "bonuses": [],
      "descricao": "Armadura de Couro e Placas de Liga de Titânio: armadura mundana com CA +3. Tolera 2 níveis de corrosão sem penalidade; os três níveis seguintes aplicam as penalidades normais e o sexto destrói a peça. Encantamento mágico: +1 CA adicional."
    },
    {
      "id": "escudo_p__vampiro_anciao_mais_1",
      "name": "Escudo Pequeno Mágico +1",
      "emoji": "🛡️",
      "icon": "assets/itens/escudo_p.png",
      "allowed_classes": [
        "cleric",
        "paladin",
        "warrior"
      ],
      "corrosion_materials": [
        "organic"
      ],
      "kind": "shield",
      "ac_bonus": 2,
      "magical": true,
      "damage_reduction": 1,
      "descricao": "Bônus de CA +1. Reduz em 1 o dano de cada ataque ou efeito de dano recebido, sem limite por rodada. Também reduz dano de magias e armadilhas; quando um sucesso em Reflexos reduzir o dano à metade, aplique primeiro a metade e depois esta redução. Encantamento mágico: +1 CA adicional."
    },
    {
      "id": "escudo_p_freixo_negro__vampiro_anciao_mais_1",
      "name": "Escudo Pequeno de Freixo Negro Mágico +1",
      "emoji": "🛡️",
      "icon": "assets/itens/escudo_p_freixo_negro.png",
      "allowed_classes": [
        "cleric",
        "paladin",
        "warrior"
      ],
      "corrosion_materials": [
        "organic"
      ],
      "corrosao_resistente": 1,
      "corrosao_niveis_penalidade": 2,
      "kind": "shield",
      "ac_bonus": 2,
      "magical": true,
      "damage_reduction": 1,
      "descricao": "Escudo Pequeno de Freixo Negro: escudo mundano que mantém CA +1 e redução base 1. Freixo Negro tolera 1 nível de corrosão sem penalidade; depois sofre os dois níveis penalizados normais e quebra no seguinte. Encantamento mágico: +1 CA adicional."
    },
    {
      "id": "escudo_p_cedro_rubro__vampiro_anciao_mais_1",
      "name": "Escudo Pequeno de Cedro Rubro Mágico +1",
      "emoji": "🛡️",
      "icon": "assets/itens/escudo_p_cedro_rubro.png",
      "allowed_classes": [
        "cleric",
        "paladin",
        "warrior"
      ],
      "corrosion_max": 1,
      "corrosion_materials": [
        "organic"
      ],
      "corrosao_resistente": 0,
      "corrosao_niveis_penalidade": 1,
      "kind": "shield",
      "ac_bonus": 3,
      "magical": true,
      "damage_reduction": 1,
      "descricao": "Escudo Pequeno de Cedro Rubro: escudo mundano que concede CA +2. Cedro Rubro é frágil contra corrosão: o primeiro golpe corrosivo destrói o escudo. Encantamento mágico: +1 CA adicional."
    },
    {
      "id": "escudo_p_cerne_tita__vampiro_anciao_mais_1",
      "name": "Escudo Pequeno de Cerne de Titã Mágico +1",
      "emoji": "🛡️",
      "icon": "assets/itens/escudo_p_cerne_tita.png",
      "allowed_classes": [
        "cleric",
        "paladin",
        "warrior"
      ],
      "corrosion_materials": [
        "organic"
      ],
      "corrosao_resistente": 2,
      "corrosao_niveis_penalidade": 3,
      "kind": "shield",
      "ac_bonus": 2,
      "magical": true,
      "damage_reduction": 1,
      "bonuses": [],
      "descricao": "Escudo Pequeno de Cerne de Titã: escudo mundano com CA +1 e redução base 1. Tolera 2 níveis de corrosão sem penalidade; os três seguintes penalizam e o sexto quebra. O modelo pequeno não recebe redução física adicional. Encantamento mágico: +1 CA adicional."
    },
    {
      "id": "escudo_g__vampiro_anciao_mais_1",
      "name": "Escudo Grande Mágico +1",
      "emoji": "🛡️",
      "icon": "assets/itens/escudo_g.png",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "corrosion_materials": [
        "metal"
      ],
      "kind": "shield",
      "ac_bonus": 3,
      "magical": true,
      "damage_reduction": 2,
      "descricao": "Bônus de CA +2. Reduz em 2 o dano de cada ataque ou efeito de dano recebido, sem limite por rodada. Também reduz dano de magias e armadilhas; quando um sucesso em Reflexos reduzir o dano à metade, aplique primeiro a metade e depois esta redução. Encantamento mágico: +1 CA adicional."
    },
    {
      "id": "escudo_g_aco_damasco__vampiro_anciao_mais_1",
      "name": "Escudo Grande de Aço Damasco Mágico +1",
      "emoji": "🛡️",
      "icon": "assets/itens/escudo_g_aco_damasco.png",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "corrosion_materials": [
        "metal"
      ],
      "corrosao_resistente": 1,
      "corrosao_niveis_penalidade": 2,
      "kind": "shield",
      "ac_bonus": 3,
      "magical": true,
      "damage_reduction": 2,
      "descricao": "Escudo Grande de Aço Damasco: escudo mundano que mantém CA +2 e redução base 2. Aço Damasco tolera 1 nível de corrosão sem penalidade; depois sofre os dois níveis penalizados normais e quebra no seguinte. Encantamento mágico: +1 CA adicional."
    },
    {
      "id": "escudo_g_obsidiana_ferro__vampiro_anciao_mais_1",
      "name": "Escudo Grande de Obsidiana de Ferro Mágico +1",
      "emoji": "🛡️",
      "icon": "assets/itens/escudo_g_obsidiana_ferro.png",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "corrosion_max": 1,
      "corrosion_materials": [
        "metal"
      ],
      "corrosao_resistente": 0,
      "corrosao_niveis_penalidade": 1,
      "kind": "shield",
      "ac_bonus": 4,
      "magical": true,
      "damage_reduction": 2,
      "descricao": "Escudo Grande de Obsidiana de Ferro: escudo mundano que concede CA +3. Obsidiana de Ferro é frágil contra corrosão: o primeiro golpe corrosivo destrói o escudo. Encantamento mágico: +1 CA adicional."
    },
    {
      "id": "escudo_g_liga_titanio__vampiro_anciao_mais_1",
      "name": "Escudo Grande de Liga de Titânio Mágico +1",
      "emoji": "🛡️",
      "icon": "assets/itens/escudo_g_liga_titanio.png",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "corrosion_materials": [
        "metal"
      ],
      "corrosao_resistente": 2,
      "corrosao_niveis_penalidade": 3,
      "kind": "shield",
      "ac_bonus": 3,
      "magical": true,
      "damage_reduction": 2,
      "bonuses": [
        {
          "effect": "resist",
          "type": "physical",
          "value": 1
        }
      ],
      "descricao": "Escudo Grande de Liga de Titânio: escudo mundano com CA +2 e redução base 2. Tolera 2 níveis de corrosão sem penalidade; os três seguintes penalizam e o sexto quebra. Também reduz em 1 cada instância de dano físico recebido; acumula com outras reduções. Encantamento mágico: +1 CA adicional."
    },
    {
      "id": "cinzas_ardentes_mais_2",
      "name": "Cinzas Ardentes +2",
      "emoji": "🔥",
      "die": "1d8",
      "stat": "str_",
      "icon": "assets/itens magicos/espada_maligna_das_chamas.png",
      "allowed_classes": [
        "bard",
        "rogue",
        "paladin",
        "warrior"
      ],
      "crit_min_nat_roll": 19,
      "categoria": "cortante",
      "atk_bonus": 2,
      "damage_bonus": 2,
      "magical": true,
      "extra_damages": [
        {
          "die": "1d4",
          "type": "fire"
        }
      ],
      "fire_on_hit": true,
      "fire_crit_damage": "1d6",
      "descricao": "Raridade: Muito rara. Espada longa mágica +1 no acerto e no dano; cada acerto causa +1d4 de fogo e deixa o alvo queimando por 1d4 rodadas, sofrendo 1 de fogo por rodada. A duração não se soma: novos acertos mantêm o maior valor. Em crítico, causa mais 1d6 de fogo. Mantém crítico natural com 19–20. Uso de Bardo, Ladino, Paladino e Guerreiro. Encantamento +2: +2 no acerto e no dano."
    },
    {
      "id": "machadinha_runica_vai_e_volta__material_machado_basico_aco_damasco",
      "name": "Machadinha Rúnica Vai-e-Volta de Aço Damasco",
      "emoji": "🪓",
      "die": "1d6",
      "stat": "str_",
      "off_hand_weapon": true,
      "icon": "assets/itens magicos/vai_e_volta.png",
      "allowed_classes": [
        "warrior"
      ],
      "off_hand_forca": true,
      "off_hand_stat": "str_",
      "throw_nat1_damage_levels": 2,
      "corrosion_max": 3,
      "corrosao_resistente": 1,
      "corrosao_niveis_penalidade": 2,
      "throw_range": 5,
      "return_on_throw": true,
      "categoria": "cortante",
      "granted_ability": "arremesso_bruto",
      "atk_bonus": 2,
      "damage_bonus": 1,
      "magical": true,
      "descricao": "Raridade: Rara. Machadinha mágica de 1d6 cortante + Força, +1 no acerto e no dano. Mantém o ataque extra da mão secundária usando Força. Arremesso Bruto usa Força no acerto e no dano ao arremessar até 5 casas; retorna automaticamente à mão de quem a arremessou, mesmo se errar. Uso exclusivo de Guerreiro. Material especial: Aço Damasco. Machado de Aço Damasco: 1d6 de dano cortante, usando Força. Também pode ser arremessada até 2 casas. Qualidade Arremesso Bruto: ao atacar à distância com esta arma arremessada, usa Força no acerto e no dano. Variante não mágica de Aço Damasco; +1 no acerto, sem bônus de dano. O material tolera 1 nível de corrosão sem penalidade; os dois níveis seguintes aplicam as penalidades normais e o próximo nível destrói a arma."
    },
    {
      "id": "machadinha_runica_vai_e_volta__material_machado_basico_obsidiana_ferro",
      "name": "Machadinha Rúnica Vai-e-Volta de Obsidiana de Ferro",
      "emoji": "🪓",
      "die": "1d6",
      "stat": "str_",
      "off_hand_weapon": true,
      "icon": "assets/itens magicos/vai_e_volta.png",
      "allowed_classes": [
        "warrior"
      ],
      "off_hand_forca": true,
      "off_hand_stat": "str_",
      "throw_nat1_damage_levels": 2,
      "corrosion_max": 3,
      "corrosao_resistente": 0,
      "corrosao_niveis_penalidade": 1,
      "throw_range": 5,
      "return_on_throw": true,
      "categoria": "cortante",
      "granted_ability": "arremesso_bruto",
      "atk_bonus": 1,
      "damage_bonus": 2,
      "magical": true,
      "descricao": "Raridade: Rara. Machadinha mágica de 1d6 cortante + Força, +1 no acerto e no dano. Mantém o ataque extra da mão secundária usando Força. Arremesso Bruto usa Força no acerto e no dano ao arremessar até 5 casas; retorna automaticamente à mão de quem a arremessou, mesmo se errar. Uso exclusivo de Guerreiro. Material especial: Obsidiana de Ferro. Machado de Obsidiana de Ferro: 1d6 de dano cortante, usando Força. Também pode ser arremessada até 2 casas. Qualidade Arremesso Bruto: ao atacar à distância com esta arma arremessada, usa Força no acerto e no dano. Variante não mágica de Obsidiana de Ferro; +1 de dano. Material frágil contra corrosão: o primeiro golpe corrosivo destrói a arma."
    },
    {
      "id": "machadinha_runica_vai_e_volta__material_machado_basico_liga_titanio",
      "name": "Machadinha Rúnica Vai-e-Volta de Liga de Titânio",
      "emoji": "🪓",
      "die": "1d6",
      "stat": "str_",
      "off_hand_weapon": true,
      "icon": "assets/itens magicos/vai_e_volta.png",
      "allowed_classes": [
        "warrior"
      ],
      "off_hand_forca": true,
      "off_hand_stat": "str_",
      "throw_nat1_damage_levels": 2,
      "corrosion_max": 3,
      "corrosao_resistente": 2,
      "corrosao_niveis_penalidade": 3,
      "throw_range": 5,
      "return_on_throw": true,
      "categoria": "cortante",
      "granted_ability": "arremesso_bruto",
      "atk_bonus": 1,
      "damage_bonus": 1,
      "magical": true,
      "descricao": "Raridade: Rara. Machadinha mágica de 1d6 cortante + Força, +1 no acerto e no dano. Mantém o ataque extra da mão secundária usando Força. Arremesso Bruto usa Força no acerto e no dano ao arremessar até 5 casas; retorna automaticamente à mão de quem a arremessou, mesmo se errar. Uso exclusivo de Guerreiro. Material especial: Liga de Titânio. Machado de Liga de Titânio: 1d6 de dano cortante, usando Força. Também pode ser arremessada até 2 casas. Qualidade Arremesso Bruto: ao atacar à distância com esta arma arremessada, usa Força no acerto e no dano. Variante mundana de Liga de Titânio, sem bônus adicional de ataque ou dano. Tolera 2 níveis de corrosão sem penalidade; os três níveis seguintes aplicam as penalidades normais e o próximo nível destrói a arma."
    },
    {
      "id": "manto_coracao_rubro__material_manto_linho_engomado",
      "name": "Manto do Coração Rubro de Linho Engomado",
      "emoji": "🧣",
      "icon": "assets/itens/manto_coracao_rubro.png",
      "corrosion_materials": [
        "organic"
      ],
      "kind": "armor",
      "ac_bonus": 2,
      "magical": true,
      "bonuses": [
        {
          "effect": "maxhp",
          "value": 2
        }
      ],
      "descricao": "Manto leve: +1 de Classe de Armadura e +2 de vida máxima enquanto equipado. Pode ser corroído pelo Devorador Orgânico. Material especial: Linho Engomado. Manto mundano de linho espesso e engomado, com capuz e bordados reforçados. Concede +2 CA total. Pode ser corroído pelo Devorador Orgânico."
    },
    {
      "id": "manto_segunda_vida__material_manto_linho_engomado",
      "name": "Manto da Segunda Vida de Linho Engomado",
      "emoji": "🧣",
      "icon": "assets/itens/manto_segunda_vida.png",
      "corrosion_materials": [
        "organic"
      ],
      "kind": "armor",
      "ac_bonus": 2,
      "magical": true,
      "bonuses": [
        {
          "effect": "maxhp",
          "value": 5
        }
      ],
      "descricao": "Manto leve de linho: +2 de Classe de Armadura e +5 de vida máxima enquanto equipado. Pode ser corroído pelo Devorador Orgânico. Material especial: Linho Engomado. Manto mundano de linho espesso e engomado, com capuz e bordados reforçados. Concede +2 CA total. Pode ser corroído pelo Devorador Orgânico."
    },
    {
      "id": "couro_do_vigor__material_leather_plate_aco_damasco",
      "name": "Couro do Vigor de Couro e Placas de Aço Damasco",
      "emoji": "🥋",
      "icon": "assets/itens/couro_do_vigor.png",
      "allowed_classes": [
        "cleric",
        "bard",
        "rogue",
        "paladin",
        "warrior"
      ],
      "corrosion_materials": [
        "organic",
        "metal"
      ],
      "corrosao_resistente": 1,
      "corrosao_niveis_penalidade": 2,
      "kind": "armor",
      "ac_bonus": 3,
      "magical": true,
      "bonuses": [
        {
          "effect": "maxhp",
          "value": 2
        }
      ],
      "descricao": "Armadura de couro mágica leve: +2 de Classe de Armadura e +2 de vida máxima enquanto equipada. Pode ser corroída pelo Devorador Orgânico. Material especial: Couro e Placas de Aço Damasco. Armadura de Couro e Placas de Aço Damasco: armadura mundana com CA +3. Aço Damasco tolera 1 nível de corrosão sem penalidade; depois sofre as duas penalidades normais e é destruída no nível seguinte."
    },
    {
      "id": "couro_do_vigor__material_leather_plate_obsidiana_ferro",
      "name": "Couro do Vigor de Couro e Placas de Obsidiana de Ferro",
      "emoji": "🥋",
      "icon": "assets/itens/couro_do_vigor.png",
      "allowed_classes": [
        "cleric",
        "bard",
        "rogue",
        "paladin",
        "warrior"
      ],
      "corrosion_max": 1,
      "corrosion_materials": [
        "organic",
        "metal"
      ],
      "corrosao_resistente": 0,
      "corrosao_niveis_penalidade": 1,
      "kind": "armor",
      "ac_bonus": 4,
      "magical": true,
      "bonuses": [
        {
          "effect": "maxhp",
          "value": 2
        }
      ],
      "descricao": "Armadura de couro mágica leve: +2 de Classe de Armadura e +2 de vida máxima enquanto equipada. Pode ser corroída pelo Devorador Orgânico. Material especial: Couro e Placas de Obsidiana de Ferro. Armadura de Couro e Placas de Obsidiana de Ferro: armadura mundana que concede +4 CA. Sua estrutura é frágil contra corrosão: o primeiro nível a destrói."
    },
    {
      "id": "couro_do_vigor__material_leather_plate_liga_titanio",
      "name": "Couro do Vigor de Couro e Placas de Liga de Titânio",
      "emoji": "🥋",
      "icon": "assets/itens/couro_do_vigor.png",
      "allowed_classes": [
        "cleric",
        "bard",
        "rogue",
        "paladin",
        "warrior"
      ],
      "corrosion_materials": [
        "organic",
        "metal"
      ],
      "corrosao_resistente": 2,
      "corrosao_niveis_penalidade": 3,
      "kind": "armor",
      "ac_bonus": 3,
      "magical": true,
      "bonuses": [
        {
          "effect": "maxhp",
          "value": 2
        }
      ],
      "descricao": "Armadura de couro mágica leve: +2 de Classe de Armadura e +2 de vida máxima enquanto equipada. Pode ser corroída pelo Devorador Orgânico. Material especial: Couro e Placas de Liga de Titânio. Armadura de Couro e Placas de Liga de Titânio: armadura mundana com CA +3. Tolera 2 níveis de corrosão sem penalidade; os três níveis seguintes aplicam as penalidades normais e o sexto destrói a peça."
    },
    {
      "id": "couro_do_andarilho__material_leather_plate_aco_damasco",
      "name": "Couro do Andarilho de Couro e Placas de Aço Damasco",
      "emoji": "🥋",
      "icon": "assets/itens/couro_do_andarilho.png",
      "allowed_classes": [
        "cleric",
        "bard",
        "rogue",
        "paladin",
        "warrior"
      ],
      "corrosion_materials": [
        "organic",
        "metal"
      ],
      "corrosao_resistente": 1,
      "corrosao_niveis_penalidade": 2,
      "kind": "armor",
      "ac_bonus": 3,
      "magical": true,
      "bonuses": [
        {
          "effect": "fome_max",
          "value": 5
        },
        {
          "effect": "sede_max",
          "value": 5
        }
      ],
      "descricao": "Armadura de couro mágica leve: +2 de Classe de Armadura e +5 aos máximos de fome e sede enquanto equipada. Pode ser corroída pelo Devorador Orgânico. Material especial: Couro e Placas de Aço Damasco. Armadura de Couro e Placas de Aço Damasco: armadura mundana com CA +3. Aço Damasco tolera 1 nível de corrosão sem penalidade; depois sofre as duas penalidades normais e é destruída no nível seguinte."
    },
    {
      "id": "couro_do_andarilho__material_leather_plate_obsidiana_ferro",
      "name": "Couro do Andarilho de Couro e Placas de Obsidiana de Ferro",
      "emoji": "🥋",
      "icon": "assets/itens/couro_do_andarilho.png",
      "allowed_classes": [
        "cleric",
        "bard",
        "rogue",
        "paladin",
        "warrior"
      ],
      "corrosion_max": 1,
      "corrosion_materials": [
        "organic",
        "metal"
      ],
      "corrosao_resistente": 0,
      "corrosao_niveis_penalidade": 1,
      "kind": "armor",
      "ac_bonus": 4,
      "magical": true,
      "bonuses": [
        {
          "effect": "fome_max",
          "value": 5
        },
        {
          "effect": "sede_max",
          "value": 5
        }
      ],
      "descricao": "Armadura de couro mágica leve: +2 de Classe de Armadura e +5 aos máximos de fome e sede enquanto equipada. Pode ser corroída pelo Devorador Orgânico. Material especial: Couro e Placas de Obsidiana de Ferro. Armadura de Couro e Placas de Obsidiana de Ferro: armadura mundana que concede +4 CA. Sua estrutura é frágil contra corrosão: o primeiro nível a destrói."
    },
    {
      "id": "couro_do_andarilho__material_leather_plate_liga_titanio",
      "name": "Couro do Andarilho de Couro e Placas de Liga de Titânio",
      "emoji": "🥋",
      "icon": "assets/itens/couro_do_andarilho.png",
      "allowed_classes": [
        "cleric",
        "bard",
        "rogue",
        "paladin",
        "warrior"
      ],
      "corrosion_materials": [
        "organic",
        "metal"
      ],
      "corrosao_resistente": 2,
      "corrosao_niveis_penalidade": 3,
      "kind": "armor",
      "ac_bonus": 3,
      "magical": true,
      "bonuses": [
        {
          "effect": "fome_max",
          "value": 5
        },
        {
          "effect": "sede_max",
          "value": 5
        }
      ],
      "descricao": "Armadura de couro mágica leve: +2 de Classe de Armadura e +5 aos máximos de fome e sede enquanto equipada. Pode ser corroída pelo Devorador Orgânico. Material especial: Couro e Placas de Liga de Titânio. Armadura de Couro e Placas de Liga de Titânio: armadura mundana com CA +3. Tolera 2 níveis de corrosão sem penalidade; os três níveis seguintes aplicam as penalidades normais e o sexto destrói a peça."
    },
    {
      "id": "couro_da_fera__material_leather_plate_aco_damasco",
      "name": "Couro da Fera de Couro e Placas de Aço Damasco",
      "emoji": "🥋",
      "icon": "assets/itens/couro_da_fera.png",
      "allowed_classes": [
        "cleric",
        "bard",
        "rogue",
        "paladin",
        "warrior"
      ],
      "corrosion_materials": [
        "organic",
        "metal"
      ],
      "corrosao_resistente": 1,
      "corrosao_niveis_penalidade": 2,
      "kind": "armor",
      "ac_bonus": 3,
      "magical": true,
      "bonuses": [
        {
          "effect": "melee_damage_bonus",
          "value": 1
        }
      ],
      "descricao": "Armadura de couro mágica leve: +2 de Classe de Armadura e +1 de dano em ataques corpo a corpo enquanto equipada. Pode ser corroída pelo Devorador Orgânico. Material especial: Couro e Placas de Aço Damasco. Armadura de Couro e Placas de Aço Damasco: armadura mundana com CA +3. Aço Damasco tolera 1 nível de corrosão sem penalidade; depois sofre as duas penalidades normais e é destruída no nível seguinte."
    },
    {
      "id": "couro_da_fera__material_leather_plate_obsidiana_ferro",
      "name": "Couro da Fera de Couro e Placas de Obsidiana de Ferro",
      "emoji": "🥋",
      "icon": "assets/itens/couro_da_fera.png",
      "allowed_classes": [
        "cleric",
        "bard",
        "rogue",
        "paladin",
        "warrior"
      ],
      "corrosion_max": 1,
      "corrosion_materials": [
        "organic",
        "metal"
      ],
      "corrosao_resistente": 0,
      "corrosao_niveis_penalidade": 1,
      "kind": "armor",
      "ac_bonus": 4,
      "magical": true,
      "bonuses": [
        {
          "effect": "melee_damage_bonus",
          "value": 1
        }
      ],
      "descricao": "Armadura de couro mágica leve: +2 de Classe de Armadura e +1 de dano em ataques corpo a corpo enquanto equipada. Pode ser corroída pelo Devorador Orgânico. Material especial: Couro e Placas de Obsidiana de Ferro. Armadura de Couro e Placas de Obsidiana de Ferro: armadura mundana que concede +4 CA. Sua estrutura é frágil contra corrosão: o primeiro nível a destrói."
    },
    {
      "id": "couro_da_fera__material_leather_plate_liga_titanio",
      "name": "Couro da Fera de Couro e Placas de Liga de Titânio",
      "emoji": "🥋",
      "icon": "assets/itens/couro_da_fera.png",
      "allowed_classes": [
        "cleric",
        "bard",
        "rogue",
        "paladin",
        "warrior"
      ],
      "corrosion_materials": [
        "organic",
        "metal"
      ],
      "corrosao_resistente": 2,
      "corrosao_niveis_penalidade": 3,
      "kind": "armor",
      "ac_bonus": 3,
      "magical": true,
      "bonuses": [
        {
          "effect": "melee_damage_bonus",
          "value": 1
        }
      ],
      "descricao": "Armadura de couro mágica leve: +2 de Classe de Armadura e +1 de dano em ataques corpo a corpo enquanto equipada. Pode ser corroída pelo Devorador Orgânico. Material especial: Couro e Placas de Liga de Titânio. Armadura de Couro e Placas de Liga de Titânio: armadura mundana com CA +3. Tolera 2 níveis de corrosão sem penalidade; os três níveis seguintes aplicam as penalidades normais e o sexto destrói a peça."
    },
    {
      "id": "cota_coracao_ferro__material_chainmail_aco_damasco",
      "name": "Cota do Coração de Ferro de Malha de Aço Damasco",
      "emoji": "🪖",
      "icon": "assets/itens/cota_coracao_ferro.png",
      "allowed_classes": [
        "cleric",
        "bard",
        "paladin",
        "warrior"
      ],
      "corrosion_materials": [
        "metal"
      ],
      "corrosao_resistente": 1,
      "corrosao_niveis_penalidade": 2,
      "kind": "armor",
      "ac_bonus": 4,
      "magical": true,
      "bonuses": [
        {
          "effect": "maxhp",
          "value": 4
        },
        {
          "effect": "save_bonus",
          "value": 1
        }
      ],
      "descricao": "Cota de malha mágica: mantém +4 CA e concede +4 de vida máxima e +1 em todos os testes de resistência enquanto equipada. Material especial: Malha de Aço Damasco. Cota de Malha de Aço Damasco: armadura mundana com CA +4. Aço Damasco tolera 1 nível de corrosão sem penalidade; depois sofre as duas penalidades normais e é destruída no nível seguinte."
    },
    {
      "id": "cota_coracao_ferro__material_chainmail_obsidiana_ferro",
      "name": "Cota do Coração de Ferro de Malha de Obsidiana de Ferro",
      "emoji": "🪖",
      "icon": "assets/itens/cota_coracao_ferro.png",
      "allowed_classes": [
        "cleric",
        "bard",
        "paladin",
        "warrior"
      ],
      "corrosion_max": 1,
      "corrosion_materials": [
        "metal"
      ],
      "corrosao_resistente": 0,
      "corrosao_niveis_penalidade": 1,
      "kind": "armor",
      "ac_bonus": 5,
      "magical": true,
      "bonuses": [
        {
          "effect": "maxhp",
          "value": 4
        },
        {
          "effect": "save_bonus",
          "value": 1
        }
      ],
      "descricao": "Cota de malha mágica: mantém +4 CA e concede +4 de vida máxima e +1 em todos os testes de resistência enquanto equipada. Material especial: Malha de Obsidiana de Ferro. Cota de Malha de Obsidiana de Ferro: armadura mundana que concede +5 CA. Sua estrutura é frágil contra corrosão: o primeiro nível a destrói."
    },
    {
      "id": "cota_coracao_ferro__material_chainmail_liga_titanio",
      "name": "Cota do Coração de Ferro de Malha de Liga de Titânio",
      "emoji": "🪖",
      "icon": "assets/itens/cota_coracao_ferro.png",
      "allowed_classes": [
        "cleric",
        "bard",
        "paladin",
        "warrior"
      ],
      "corrosion_materials": [
        "metal"
      ],
      "corrosao_resistente": 2,
      "corrosao_niveis_penalidade": 3,
      "kind": "armor",
      "ac_bonus": 4,
      "magical": true,
      "bonuses": [
        {
          "effect": "maxhp",
          "value": 4
        },
        {
          "effect": "save_bonus",
          "value": 1
        }
      ],
      "descricao": "Cota de malha mágica: mantém +4 CA e concede +4 de vida máxima e +1 em todos os testes de resistência enquanto equipada. Material especial: Malha de Liga de Titânio. Cota de Malha de Liga de Titânio: armadura mundana com CA +4. Tolera 2 níveis de corrosão sem penalidade; os três níveis seguintes aplicam as penalidades normais e o sexto destrói a peça. Reduz em 1 cada instância de dano físico recebido enquanto equipada."
    },
    {
      "id": "cota_malha_mais_1__material_chainmail_aco_damasco",
      "name": "Cota de Malha +1 de Malha de Aço Damasco",
      "emoji": "🪖",
      "icon": "assets/itens/cota_malha_mais_1.png",
      "allowed_classes": [
        "cleric",
        "bard",
        "paladin",
        "warrior"
      ],
      "corrosion_materials": [
        "metal"
      ],
      "corrosao_resistente": 1,
      "corrosao_niveis_penalidade": 2,
      "kind": "armor",
      "ac_bonus": 5,
      "magical": true,
      "bonuses": [
        {
          "effect": "save_bonus",
          "value": 1
        }
      ],
      "descricao": "Cota de Malha +1: concede +1 CA sobre a cota comum (+5 CA total), +1 em todos os testes de resistência e tolera 1 nível de corrosão sem penalidade; os dois níveis seguintes reduzem a CA e o próximo nível destrói a peça. Material especial: Malha de Aço Damasco. Cota de Malha de Aço Damasco: armadura mundana com CA +4. Aço Damasco tolera 1 nível de corrosão sem penalidade; depois sofre as duas penalidades normais e é destruída no nível seguinte."
    },
    {
      "id": "cota_malha_mais_1__material_chainmail_obsidiana_ferro",
      "name": "Cota de Malha +1 de Malha de Obsidiana de Ferro",
      "emoji": "🪖",
      "icon": "assets/itens/cota_malha_mais_1.png",
      "allowed_classes": [
        "cleric",
        "bard",
        "paladin",
        "warrior"
      ],
      "corrosion_max": 1,
      "corrosion_materials": [
        "metal"
      ],
      "corrosao_resistente": 1,
      "corrosao_niveis_penalidade": 2,
      "kind": "armor",
      "ac_bonus": 5,
      "magical": true,
      "bonuses": [
        {
          "effect": "save_bonus",
          "value": 1
        }
      ],
      "descricao": "Cota de Malha +1: concede +1 CA sobre a cota comum (+5 CA total), +1 em todos os testes de resistência e tolera 1 nível de corrosão sem penalidade; os dois níveis seguintes reduzem a CA e o próximo nível destrói a peça. Material especial: Malha de Obsidiana de Ferro. Cota de Malha de Obsidiana de Ferro: armadura mundana que concede +5 CA. Sua estrutura é frágil contra corrosão: o primeiro nível a destrói."
    },
    {
      "id": "cota_malha_mais_1__material_chainmail_liga_titanio",
      "name": "Cota de Malha +1 de Malha de Liga de Titânio",
      "emoji": "🪖",
      "icon": "assets/itens/cota_malha_mais_1.png",
      "allowed_classes": [
        "cleric",
        "bard",
        "paladin",
        "warrior"
      ],
      "corrosion_materials": [
        "metal"
      ],
      "corrosao_resistente": 2,
      "corrosao_niveis_penalidade": 3,
      "kind": "armor",
      "ac_bonus": 5,
      "magical": true,
      "bonuses": [
        {
          "effect": "save_bonus",
          "value": 1
        }
      ],
      "descricao": "Cota de Malha +1: concede +1 CA sobre a cota comum (+5 CA total), +1 em todos os testes de resistência e tolera 1 nível de corrosão sem penalidade; os dois níveis seguintes reduzem a CA e o próximo nível destrói a peça. Material especial: Malha de Liga de Titânio. Cota de Malha de Liga de Titânio: armadura mundana com CA +4. Tolera 2 níveis de corrosão sem penalidade; os três níveis seguintes aplicam as penalidades normais e o sexto destrói a peça. Reduz em 1 cada instância de dano físico recebido enquanto equipada."
    },
    {
      "id": "cota_passo_ferro__material_chainmail_aco_damasco",
      "name": "Cota do Passo de Ferro de Malha de Aço Damasco",
      "emoji": "🪖",
      "icon": "assets/itens/cota_passo_ferro.png",
      "allowed_classes": [
        "cleric",
        "bard",
        "paladin",
        "warrior"
      ],
      "corrosion_materials": [
        "metal"
      ],
      "corrosao_resistente": 1,
      "corrosao_niveis_penalidade": 2,
      "kind": "armor",
      "ac_bonus": 4,
      "magical": true,
      "bonuses": [
        {
          "effect": "spd",
          "value": 1
        }
      ],
      "descricao": "Cota de malha mágica: concede +4 CA e +1 quadrado de movimento enquanto equipada. Material especial: Malha de Aço Damasco. Cota de Malha de Aço Damasco: armadura mundana com CA +4. Aço Damasco tolera 1 nível de corrosão sem penalidade; depois sofre as duas penalidades normais e é destruída no nível seguinte."
    },
    {
      "id": "cota_passo_ferro__material_chainmail_obsidiana_ferro",
      "name": "Cota do Passo de Ferro de Malha de Obsidiana de Ferro",
      "emoji": "🪖",
      "icon": "assets/itens/cota_passo_ferro.png",
      "allowed_classes": [
        "cleric",
        "bard",
        "paladin",
        "warrior"
      ],
      "corrosion_max": 1,
      "corrosion_materials": [
        "metal"
      ],
      "corrosao_resistente": 0,
      "corrosao_niveis_penalidade": 1,
      "kind": "armor",
      "ac_bonus": 5,
      "magical": true,
      "bonuses": [
        {
          "effect": "spd",
          "value": 1
        }
      ],
      "descricao": "Cota de malha mágica: concede +4 CA e +1 quadrado de movimento enquanto equipada. Material especial: Malha de Obsidiana de Ferro. Cota de Malha de Obsidiana de Ferro: armadura mundana que concede +5 CA. Sua estrutura é frágil contra corrosão: o primeiro nível a destrói."
    },
    {
      "id": "cota_passo_ferro__material_chainmail_liga_titanio",
      "name": "Cota do Passo de Ferro de Malha de Liga de Titânio",
      "emoji": "🪖",
      "icon": "assets/itens/cota_passo_ferro.png",
      "allowed_classes": [
        "cleric",
        "bard",
        "paladin",
        "warrior"
      ],
      "corrosion_materials": [
        "metal"
      ],
      "corrosao_resistente": 2,
      "corrosao_niveis_penalidade": 3,
      "kind": "armor",
      "ac_bonus": 4,
      "magical": true,
      "bonuses": [
        {
          "effect": "spd",
          "value": 1
        }
      ],
      "descricao": "Cota de malha mágica: concede +4 CA e +1 quadrado de movimento enquanto equipada. Material especial: Malha de Liga de Titânio. Cota de Malha de Liga de Titânio: armadura mundana com CA +4. Tolera 2 níveis de corrosão sem penalidade; os três níveis seguintes aplicam as penalidades normais e o sexto destrói a peça. Reduz em 1 cada instância de dano físico recebido enquanto equipada."
    },
    {
      "id": "sword_magica",
      "name": "Espada Curta de Ferro Serrilhado Mágica +1",
      "emoji": "⚔️",
      "die": "1d6",
      "stat": "str_",
      "icon": "assets/itens/sword.png",
      "corrosion_max": 2,
      "corrosao_resistente": 0,
      "corrosao_niveis_penalidade": 1,
      "categoria": "cortante",
      "atk_bonus": 1,
      "damage_bonus": 1,
      "magical": true,
      "descricao": "Espada Curta de Ferro Serrilhado: 1d6 cortante usando Força, +2 de dano. Crítico apenas no 20 natural. Tolera 0 níveis de corrosão sem penalidade; no nível 1 sofre -2 no acerto e no dano; no nível 2 é destruída."
    },
    {
      "id": "dagger_magica",
      "name": "Adaga Mágica +1",
      "emoji": "🗡️",
      "die": "1d4",
      "stat": "str_",
      "finesse": true,
      "off_hand_weapon": true,
      "throw_range": 3,
      "categoria": "perfurante",
      "atk_bonus": 1,
      "damage_bonus": 1,
      "magical": true,
      "descricao": "Adaga: 1d4 de dano perfurante, usando Força ou Destreza. Também pode ser arremessada até 3 casas. Pode ser usada na mão secundária para um ataque extra, substituindo o escudo. Encantamento mágico +1 no acerto e no dano, acumulável com o material."
    },
    {
      "id": "chicote_magica",
      "name": "Chicote Mágica +1",
      "emoji": "🪢",
      "die": "1d4",
      "stat": "str_",
      "off_hand_weapon": true,
      "allowed_classes": [
        "bard",
        "rogue",
        "paladin",
        "warrior"
      ],
      "range": 2,
      "categoria": "cortante",
      "atk_bonus": 1,
      "damage_bonus": 1,
      "magical": true,
      "descricao": "Chicote: 1d4 de dano cortante, usando Força. Alcance: 2 casas em linha reta. Pode ser usada na mão secundária para um ataque extra, substituindo o escudo. Encantamento mágico +1 no acerto e no dano, acumulável com o material."
    },
    {
      "id": "bordao_magica",
      "name": "Bordão Mágica +1",
      "emoji": "🪄",
      "die": "1d6",
      "stat": "str_",
      "finesse": true,
      "allowed_classes": [
        "cleric",
        "bard",
        "rogue",
        "paladin",
        "warrior"
      ],
      "categoria": "contundente",
      "atk_bonus": 1,
      "damage_bonus": 1,
      "magical": true,
      "descricao": "Bordão: 1d6 de dano contundente, usando Força ou Destreza. No 20 natural, o alvo testa Fortitude ou fica tonto. Encantamento mágico +1 no acerto e no dano, acumulável com o material."
    },
    {
      "id": "maca_magica",
      "name": "Maça Mágica +1",
      "emoji": "🔨",
      "die": "1d6",
      "stat": "str_",
      "allowed_classes": [
        "bard",
        "rogue",
        "paladin",
        "warrior"
      ],
      "crit_nat20_multiplier": 3,
      "categoria": "contundente",
      "atk_bonus": 1,
      "damage_bonus": 1,
      "magical": true,
      "descricao": "Maça: 1d6 de dano contundente, usando Força. 20 natural: dano multiplicado por 3. Encantamento mágico +1 no acerto e no dano, acumulável com o material."
    },
    {
      "id": "shortsword_magica",
      "name": "Espada Curta Mágica +1",
      "emoji": "⚔️",
      "die": "1d6",
      "stat": "str_",
      "allowed_classes": [
        "bard",
        "rogue",
        "paladin",
        "warrior"
      ],
      "crit_min_nat_roll": 19,
      "categoria": "cortante",
      "atk_bonus": 1,
      "damage_bonus": 1,
      "magical": true,
      "descricao": "Espada Curta: 1d6 de dano cortante, usando Força. Crítico natural com 19–20."
    },
    {
      "id": "longsword_magica",
      "name": "Espada Longa Mágica +1",
      "emoji": "⚔️",
      "die": "1d8",
      "stat": "str_",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "crit_min_nat_roll": 19,
      "categoria": "cortante",
      "atk_bonus": 1,
      "damage_bonus": 1,
      "magical": true,
      "descricao": "Espada Longa: 1d8 de dano cortante, usando Força. Crítico natural com 19–20."
    },
    {
      "id": "warhammer_magica",
      "name": "Martelo de Guerra Mágica +1",
      "emoji": "🔨",
      "die": "1d8",
      "stat": "str_",
      "allowed_classes": [
        "cleric",
        "paladin",
        "warrior"
      ],
      "crit_nat20_multiplier": 3,
      "categoria": "contundente",
      "atk_bonus": 1,
      "damage_bonus": 1,
      "magical": true,
      "descricao": "Martelo de Guerra: 1d8 de dano contundente, usando Força. 20 natural: dano multiplicado por 3. Encantamento mágico +1 no acerto e no dano, acumulável com o material."
    },
    {
      "id": "dagger_prata_magica",
      "name": "Adaga de Prata Mágica +1",
      "emoji": "🗡️",
      "die": "1d4",
      "stat": "str_",
      "finesse": true,
      "off_hand_weapon": true,
      "corrosion_max": 2,
      "throw_range": 3,
      "categoria": "perfurante",
      "atk_bonus": 1,
      "damage_bonus": 1,
      "magical": true,
      "corrosion_free_levels": 1,
      "silver": true,
      "descricao": "Adaga de Prata: 1d4 de dano perfurante, usando Força ou Destreza. Também pode ser arremessada até 3 casas. Pode ser usada na mão secundária para um ataque extra, substituindo o escudo. Prata: suporta 1 nível de corrosão sem penalidade e é destruída no segundo, podendo causar dano a inimigos resistentes a armas normais. Encantamento mágico +1 no acerto e no dano, acumulável com o material."
    },
    {
      "id": "chicote_prata_magica",
      "name": "Chicote de Prata Mágica +1",
      "emoji": "🪢",
      "die": "1d4",
      "stat": "str_",
      "off_hand_weapon": true,
      "allowed_classes": [
        "bard",
        "rogue",
        "paladin",
        "warrior"
      ],
      "corrosion_max": 2,
      "range": 2,
      "categoria": "cortante",
      "atk_bonus": 1,
      "damage_bonus": 1,
      "magical": true,
      "corrosion_free_levels": 1,
      "silver": true,
      "descricao": "Chicote de Prata: 1d4 de dano cortante, usando Força. Alcance: 2 casas em linha reta. Pode ser usada na mão secundária para um ataque extra, substituindo o escudo. Prata: suporta 1 nível de corrosão sem penalidade e é destruída no segundo, podendo causar dano a inimigos resistentes a armas normais. Encantamento mágico +1 no acerto e no dano, acumulável com o material."
    },
    {
      "id": "bordao_prata_magica",
      "name": "Bordão de Prata Mágica +1",
      "emoji": "🪄",
      "die": "1d6",
      "stat": "str_",
      "finesse": true,
      "allowed_classes": [
        "cleric",
        "bard",
        "rogue",
        "paladin",
        "warrior"
      ],
      "corrosion_max": 2,
      "categoria": "contundente",
      "atk_bonus": 1,
      "damage_bonus": 1,
      "magical": true,
      "corrosion_free_levels": 1,
      "silver": true,
      "descricao": "Bordão de Prata: 1d6 de dano contundente, usando Força ou Destreza. No 20 natural, o alvo testa Fortitude ou fica tonto. Prata: suporta 1 nível de corrosão sem penalidade e é destruída no segundo, podendo causar dano a inimigos resistentes a armas normais. Encantamento mágico +1 no acerto e no dano, acumulável com o material."
    },
    {
      "id": "maca_prata_magica",
      "name": "Maça de Prata Mágica +1",
      "emoji": "🔨",
      "die": "1d6",
      "stat": "str_",
      "allowed_classes": [
        "bard",
        "rogue",
        "paladin",
        "warrior"
      ],
      "corrosion_max": 2,
      "crit_nat20_multiplier": 3,
      "categoria": "contundente",
      "atk_bonus": 1,
      "damage_bonus": 1,
      "magical": true,
      "corrosion_free_levels": 1,
      "silver": true,
      "descricao": "Maça de Prata: 1d6 de dano contundente, usando Força. 20 natural: dano multiplicado por 3. Prata: suporta 1 nível de corrosão sem penalidade e é destruída no segundo, podendo causar dano a inimigos resistentes a armas normais. Encantamento mágico +1 no acerto e no dano, acumulável com o material."
    },
    {
      "id": "shortsword_prata_magica",
      "name": "Espada Curta de Prata Mágica +1",
      "emoji": "⚔️",
      "die": "1d6",
      "stat": "str_",
      "allowed_classes": [
        "bard",
        "rogue",
        "paladin",
        "warrior"
      ],
      "corrosion_max": 2,
      "crit_min_nat_roll": 19,
      "categoria": "cortante",
      "atk_bonus": 1,
      "damage_bonus": 1,
      "magical": true,
      "corrosion_free_levels": 1,
      "silver": true,
      "descricao": "Espada Curta de Prata: 1d6 de dano cortante, usando Força. Crítico natural com 19–20. Prata: suporta 1 nível de corrosão sem penalidade e é destruída no segundo, podendo causar dano a inimigos resistentes a armas normais."
    },
    {
      "id": "sword_prata_magica",
      "name": "Espada Curta Serrilhada de Prata Mágica +1",
      "emoji": "⚔️",
      "die": "1d6",
      "stat": "str_",
      "icon": "assets/itens/sword_prata.png",
      "corrosion_max": 2,
      "corrosao_resistente": 1,
      "corrosao_niveis_penalidade": 1,
      "categoria": "cortante",
      "atk_bonus": 1,
      "damage_bonus": 1,
      "magical": true,
      "corrosion_free_levels": 1,
      "silver": true,
      "descricao": "Espada Curta Serrilhada de Prata: 1d6 cortante usando Força, +2 de dano. Crítico apenas no 20 natural. Primeira corrosão sem penalidade; a segunda destrói a arma. Prata: fere criaturas resistentes a armas comuns."
    },
    {
      "id": "longsword_prata_magica",
      "name": "Espada Longa de Prata Mágica +1",
      "emoji": "⚔️",
      "die": "1d8",
      "stat": "str_",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "corrosion_max": 2,
      "crit_min_nat_roll": 19,
      "categoria": "cortante",
      "atk_bonus": 1,
      "damage_bonus": 1,
      "magical": true,
      "corrosion_free_levels": 1,
      "silver": true,
      "descricao": "Espada Longa de Prata: 1d8 de dano cortante, usando Força. Crítico natural com 19–20. Prata: suporta 1 nível de corrosão sem penalidade e é destruída no segundo, podendo causar dano a inimigos resistentes a armas normais."
    },
    {
      "id": "warhammer_prata_magica",
      "name": "Martelo de Guerra de Prata Mágica +1",
      "emoji": "🔨",
      "die": "1d8",
      "stat": "str_",
      "allowed_classes": [
        "cleric",
        "paladin",
        "warrior"
      ],
      "corrosion_max": 2,
      "crit_nat20_multiplier": 3,
      "categoria": "contundente",
      "atk_bonus": 1,
      "damage_bonus": 1,
      "magical": true,
      "corrosion_free_levels": 1,
      "silver": true,
      "descricao": "Martelo de Guerra de Prata: 1d8 de dano contundente, usando Força. 20 natural: dano multiplicado por 3. Prata: suporta 1 nível de corrosão sem penalidade e é destruída no segundo, podendo causar dano a inimigos resistentes a armas normais. Encantamento mágico +1 no acerto e no dano, acumulável com o material."
    },
    {
      "id": "dagger_aco_damasco_magica",
      "name": "Adaga de Aço Damasco Mágica +1",
      "emoji": "🗡️",
      "die": "1d4",
      "stat": "str_",
      "finesse": true,
      "off_hand_weapon": true,
      "icon": "assets/itens/adaga_aco_damasco.png",
      "corrosao_resistente": 1,
      "corrosao_niveis_penalidade": 2,
      "material": "metal",
      "throw_range": 3,
      "categoria": "perfurante",
      "atk_bonus": 2,
      "damage_bonus": 1,
      "magical": true,
      "descricao": "Adaga de Aço Damasco: 1d4 de dano perfurante, usando Força ou Destreza. Também pode ser arremessada até 3 casas. Pode ser usada na mão secundária para um ataque extra, substituindo o escudo. Variante não mágica de Aço Damasco; +1 no acerto, sem bônus de dano. O material tolera 1 nível de corrosão sem penalidade; os dois níveis seguintes aplicam as penalidades normais e o próximo nível destrói a arma. Encantamento mágico +1 no acerto e no dano, acumulável com o material."
    },
    {
      "id": "shortsword_aco_damasco_magica",
      "name": "Espada Curta de Aço Damasco Mágica +1",
      "emoji": "⚔️",
      "die": "1d6",
      "stat": "str_",
      "icon": "assets/itens/espada_curta_aco_damasco.png",
      "allowed_classes": [
        "bard",
        "rogue",
        "paladin",
        "warrior"
      ],
      "corrosao_resistente": 1,
      "corrosao_niveis_penalidade": 2,
      "material": "metal",
      "crit_min_nat_roll": 19,
      "categoria": "cortante",
      "atk_bonus": 2,
      "damage_bonus": 1,
      "magical": true,
      "descricao": "Espada Curta de Aço Damasco: 1d6 de dano cortante, usando Força. Crítico natural com 19–20. Variante não mágica de Aço Damasco; +1 no acerto, sem bônus de dano. O material tolera 1 nível de corrosão sem penalidade; os dois níveis seguintes aplicam as penalidades normais e o próximo nível destrói a arma."
    },
    {
      "id": "sword_aco_damasco_magica",
      "name": "Espada Curta Serrilhada de Aço Damasco Mágica +1",
      "emoji": "⚔️",
      "die": "1d6",
      "stat": "str_",
      "icon": "assets/itens/sword_aco_damasco.png",
      "corrosion_max": 3,
      "corrosao_resistente": 1,
      "corrosao_niveis_penalidade": 1,
      "material": "metal",
      "categoria": "cortante",
      "atk_bonus": 2,
      "damage_bonus": 1,
      "magical": true,
      "descricao": "Espada Curta Serrilhada de Aço Damasco: 1d6 cortante usando Força, +2 de dano. +1 no acerto. Crítico apenas no 20 natural. Tolera 1 níveis de corrosão sem penalidade; no nível 2 sofre -2 no acerto e no dano; no nível 3 é destruída."
    },
    {
      "id": "longsword_aco_damasco_magica",
      "name": "Espada Longa de Aço Damasco Mágica +1",
      "emoji": "⚔️",
      "die": "1d8",
      "stat": "str_",
      "icon": "assets/itens/espada_longa_aco_damasco.png",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "corrosao_resistente": 1,
      "corrosao_niveis_penalidade": 2,
      "material": "metal",
      "crit_min_nat_roll": 19,
      "categoria": "cortante",
      "atk_bonus": 2,
      "damage_bonus": 1,
      "magical": true,
      "descricao": "Espada Longa de Aço Damasco: 1d8 de dano cortante, usando Força. Crítico natural com 19–20. Variante não mágica de Aço Damasco; +1 no acerto, sem bônus de dano. O material tolera 1 nível de corrosão sem penalidade; os dois níveis seguintes aplicam as penalidades normais e o próximo nível destrói a arma."
    },
    {
      "id": "maca_aco_damasco_magica",
      "name": "Maça de Aço Damasco Mágica +1",
      "emoji": "🔨",
      "die": "1d6",
      "stat": "str_",
      "icon": "assets/itens/maca_aco_damasco.png",
      "allowed_classes": [
        "bard",
        "rogue",
        "paladin",
        "warrior"
      ],
      "corrosao_resistente": 1,
      "corrosao_niveis_penalidade": 2,
      "material": "metal",
      "crit_nat20_multiplier": 3,
      "categoria": "contundente",
      "atk_bonus": 2,
      "damage_bonus": 1,
      "magical": true,
      "descricao": "Maça de Aço Damasco: 1d6 de dano contundente, usando Força. 20 natural: dano multiplicado por 3. Variante não mágica de Aço Damasco; +1 no acerto, sem bônus de dano. O material tolera 1 nível de corrosão sem penalidade; os dois níveis seguintes aplicam as penalidades normais e o próximo nível destrói a arma. Encantamento mágico +1 no acerto e no dano, acumulável com o material."
    },
    {
      "id": "warhammer_aco_damasco_magica",
      "name": "Martelo de Guerra de Aço Damasco Mágica +1",
      "emoji": "🔨",
      "die": "1d8",
      "stat": "str_",
      "icon": "assets/itens/martelo_guerra_aco_damasco.png",
      "allowed_classes": [
        "cleric",
        "paladin",
        "warrior"
      ],
      "corrosao_resistente": 1,
      "corrosao_niveis_penalidade": 2,
      "material": "metal",
      "crit_nat20_multiplier": 3,
      "categoria": "contundente",
      "atk_bonus": 2,
      "damage_bonus": 1,
      "magical": true,
      "descricao": "Martelo de Guerra de Aço Damasco: 1d8 de dano contundente, usando Força. 20 natural: dano multiplicado por 3. Variante não mágica de Aço Damasco; +1 no acerto, sem bônus de dano. O material tolera 1 nível de corrosão sem penalidade; os dois níveis seguintes aplicam as penalidades normais e o próximo nível destrói a arma. Encantamento mágico +1 no acerto e no dano, acumulável com o material."
    },
    {
      "id": "dagger_obsidiana_ferro_magica",
      "name": "Adaga de Obsidiana de Ferro Mágica +1",
      "emoji": "🗡️",
      "die": "1d4",
      "stat": "str_",
      "finesse": true,
      "off_hand_weapon": true,
      "icon": "assets/itens/adaga_obsidiana_ferro.png",
      "corrosion_max": 1,
      "corrosao_resistente": 0,
      "corrosao_niveis_penalidade": 1,
      "material": "metal",
      "throw_range": 3,
      "categoria": "perfurante",
      "atk_bonus": 1,
      "damage_bonus": 2,
      "magical": true,
      "descricao": "Adaga de Obsidiana de Ferro: 1d4 de dano perfurante, usando Força ou Destreza. Também pode ser arremessada até 3 casas. Pode ser usada na mão secundária para um ataque extra, substituindo o escudo. Variante não mágica de Obsidiana de Ferro; +1 de dano. Material frágil contra corrosão: o primeiro golpe corrosivo destrói a arma. Encantamento mágico +1 no acerto e no dano, acumulável com o material."
    },
    {
      "id": "shortsword_obsidiana_ferro_magica",
      "name": "Espada Curta de Obsidiana de Ferro Mágica +1",
      "emoji": "⚔️",
      "die": "1d6",
      "stat": "str_",
      "icon": "assets/itens/espada_curta_obsidiana_ferro.png",
      "allowed_classes": [
        "bard",
        "rogue",
        "paladin",
        "warrior"
      ],
      "corrosion_max": 1,
      "corrosao_resistente": 0,
      "corrosao_niveis_penalidade": 1,
      "material": "metal",
      "crit_min_nat_roll": 19,
      "categoria": "cortante",
      "atk_bonus": 1,
      "damage_bonus": 2,
      "magical": true,
      "descricao": "Espada Curta de Obsidiana de Ferro: 1d6 de dano cortante, usando Força. Crítico natural com 19–20. Variante não mágica de Obsidiana de Ferro; +1 de dano. Material frágil contra corrosão: o primeiro golpe corrosivo destrói a arma."
    },
    {
      "id": "sword_obsidiana_ferro_magica",
      "name": "Espada Curta Serrilhada de Obsidiana de Ferro Mágica +1",
      "emoji": "⚔️",
      "die": "1d6",
      "stat": "str_",
      "icon": "assets/itens/sword_obsidiana_ferro.png",
      "corrosion_max": 1,
      "corrosao_resistente": 0,
      "corrosao_niveis_penalidade": 1,
      "material": "metal",
      "categoria": "cortante",
      "atk_bonus": 1,
      "damage_bonus": 2,
      "magical": true,
      "descricao": "Espada Curta Serrilhada de Obsidiana de Ferro: 1d6 cortante usando Força, +3 de dano. Crítico apenas no 20 natural. Destruída na primeira corrosão."
    },
    {
      "id": "longsword_obsidiana_ferro_magica",
      "name": "Espada Longa de Obsidiana de Ferro Mágica +1",
      "emoji": "⚔️",
      "die": "1d8",
      "stat": "str_",
      "icon": "assets/itens/espada_longa_obsidiana_ferro.png",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "corrosion_max": 1,
      "corrosao_resistente": 0,
      "corrosao_niveis_penalidade": 1,
      "material": "metal",
      "crit_min_nat_roll": 19,
      "categoria": "cortante",
      "atk_bonus": 1,
      "damage_bonus": 2,
      "magical": true,
      "descricao": "Espada Longa de Obsidiana de Ferro: 1d8 de dano cortante, usando Força. Crítico natural com 19–20. Variante não mágica de Obsidiana de Ferro; +1 de dano. Material frágil contra corrosão: o primeiro golpe corrosivo destrói a arma."
    },
    {
      "id": "maca_obsidiana_ferro_magica",
      "name": "Maça de Obsidiana de Ferro Mágica +1",
      "emoji": "🔨",
      "die": "1d6",
      "stat": "str_",
      "icon": "assets/itens/maca_obsidiana_ferro.png",
      "allowed_classes": [
        "bard",
        "rogue",
        "paladin",
        "warrior"
      ],
      "corrosion_max": 1,
      "corrosao_resistente": 0,
      "corrosao_niveis_penalidade": 1,
      "material": "metal",
      "crit_nat20_multiplier": 3,
      "categoria": "contundente",
      "atk_bonus": 1,
      "damage_bonus": 2,
      "magical": true,
      "descricao": "Maça de Obsidiana de Ferro: 1d6 de dano contundente, usando Força. 20 natural: dano multiplicado por 3. Variante não mágica de Obsidiana de Ferro; +1 de dano. Material frágil contra corrosão: o primeiro golpe corrosivo destrói a arma. Encantamento mágico +1 no acerto e no dano, acumulável com o material."
    },
    {
      "id": "warhammer_obsidiana_ferro_magica",
      "name": "Martelo de Guerra de Obsidiana de Ferro Mágica +1",
      "emoji": "🔨",
      "die": "1d8",
      "stat": "str_",
      "icon": "assets/itens/martelo_guerra_obsidiana_ferro.png",
      "allowed_classes": [
        "cleric",
        "paladin",
        "warrior"
      ],
      "corrosion_max": 1,
      "corrosao_resistente": 0,
      "corrosao_niveis_penalidade": 1,
      "material": "metal",
      "crit_nat20_multiplier": 3,
      "categoria": "contundente",
      "atk_bonus": 1,
      "damage_bonus": 2,
      "magical": true,
      "descricao": "Martelo de Guerra de Obsidiana de Ferro: 1d8 de dano contundente, usando Força. 20 natural: dano multiplicado por 3. Variante não mágica de Obsidiana de Ferro; +1 de dano. Material frágil contra corrosão: o primeiro golpe corrosivo destrói a arma. Encantamento mágico +1 no acerto e no dano, acumulável com o material."
    },
    {
      "id": "dagger_liga_titanio_magica",
      "name": "Adaga de Liga de Titânio Mágica +1",
      "emoji": "🗡️",
      "die": "1d4",
      "stat": "str_",
      "finesse": true,
      "off_hand_weapon": true,
      "icon": "assets/itens/adaga_liga_titanio.png",
      "corrosao_resistente": 2,
      "corrosao_niveis_penalidade": 3,
      "material": "metal",
      "throw_range": 3,
      "categoria": "perfurante",
      "atk_bonus": 1,
      "damage_bonus": 1,
      "magical": true,
      "descricao": "Adaga de Liga de Titânio: 1d4 de dano perfurante, usando Força ou Destreza. Também pode ser arremessada até 3 casas. Pode ser usada na mão secundária para um ataque extra, substituindo o escudo. Variante mundana de Liga de Titânio, sem bônus adicional de ataque ou dano. Tolera 2 níveis de corrosão sem penalidade; os três níveis seguintes aplicam as penalidades normais e o próximo nível destrói a arma. Encantamento mágico +1 no acerto e no dano, acumulável com o material."
    },
    {
      "id": "shortsword_liga_titanio_magica",
      "name": "Espada Curta de Liga de Titânio Mágica +1",
      "emoji": "⚔️",
      "die": "1d6",
      "stat": "str_",
      "icon": "assets/itens/espada_curta_liga_titanio.png",
      "allowed_classes": [
        "bard",
        "rogue",
        "paladin",
        "warrior"
      ],
      "corrosao_resistente": 2,
      "corrosao_niveis_penalidade": 3,
      "material": "metal",
      "crit_min_nat_roll": 19,
      "categoria": "cortante",
      "atk_bonus": 1,
      "damage_bonus": 1,
      "magical": true,
      "descricao": "Espada Curta de Liga de Titânio: 1d6 de dano cortante, usando Força. Crítico natural com 19–20. Variante mundana de Liga de Titânio, sem bônus adicional de ataque ou dano. Tolera 2 níveis de corrosão sem penalidade; os três níveis seguintes aplicam as penalidades normais e o próximo nível destrói a arma."
    },
    {
      "id": "sword_liga_titanio_magica",
      "name": "Espada Curta Serrilhada de Liga de Titânio Mágica +1",
      "emoji": "⚔️",
      "die": "1d6",
      "stat": "str_",
      "icon": "assets/itens/sword_liga_titanio.png",
      "corrosion_max": 4,
      "corrosao_resistente": 2,
      "corrosao_niveis_penalidade": 1,
      "material": "metal",
      "categoria": "cortante",
      "atk_bonus": 1,
      "damage_bonus": 1,
      "magical": true,
      "descricao": "Espada Curta Serrilhada de Liga de Titânio: 1d6 cortante usando Força, +2 de dano. Crítico apenas no 20 natural. Tolera 2 níveis de corrosão sem penalidade; no nível 3 sofre -2 no acerto e no dano; no nível 4 é destruída."
    },
    {
      "id": "longsword_liga_titanio_magica",
      "name": "Espada Longa de Liga de Titânio Mágica +1",
      "emoji": "⚔️",
      "die": "1d8",
      "stat": "str_",
      "icon": "assets/itens/espada_longa_liga_titanio.png",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "corrosao_resistente": 2,
      "corrosao_niveis_penalidade": 3,
      "material": "metal",
      "crit_min_nat_roll": 19,
      "categoria": "cortante",
      "atk_bonus": 1,
      "damage_bonus": 1,
      "magical": true,
      "descricao": "Espada Longa de Liga de Titânio: 1d8 de dano cortante, usando Força. Crítico natural com 19–20. Variante mundana de Liga de Titânio, sem bônus adicional de ataque ou dano. Tolera 2 níveis de corrosão sem penalidade; os três níveis seguintes aplicam as penalidades normais e o próximo nível destrói a arma."
    },
    {
      "id": "maca_liga_titanio_magica",
      "name": "Maça de Liga de Titânio Mágica +1",
      "emoji": "🔨",
      "die": "1d6",
      "stat": "str_",
      "icon": "assets/itens/maca_liga_titanio.png",
      "allowed_classes": [
        "bard",
        "rogue",
        "paladin",
        "warrior"
      ],
      "corrosao_resistente": 2,
      "corrosao_niveis_penalidade": 3,
      "material": "metal",
      "crit_nat20_multiplier": 3,
      "categoria": "contundente",
      "atk_bonus": 1,
      "damage_bonus": 1,
      "magical": true,
      "descricao": "Maça de Liga de Titânio: 1d6 de dano contundente, usando Força. 20 natural: dano multiplicado por 3. Variante mundana de Liga de Titânio, sem bônus adicional de ataque ou dano. Tolera 2 níveis de corrosão sem penalidade; os três níveis seguintes aplicam as penalidades normais e o próximo nível destrói a arma. Encantamento mágico +1 no acerto e no dano, acumulável com o material."
    },
    {
      "id": "warhammer_liga_titanio_magica",
      "name": "Martelo de Guerra de Liga de Titânio Mágica +1",
      "emoji": "🔨",
      "die": "1d8",
      "stat": "str_",
      "icon": "assets/itens/martelo_guerra_liga_titanio.png",
      "allowed_classes": [
        "cleric",
        "paladin",
        "warrior"
      ],
      "corrosao_resistente": 2,
      "corrosao_niveis_penalidade": 3,
      "material": "metal",
      "crit_nat20_multiplier": 3,
      "categoria": "contundente",
      "atk_bonus": 1,
      "damage_bonus": 1,
      "magical": true,
      "descricao": "Martelo de Guerra de Liga de Titânio: 1d8 de dano contundente, usando Força. 20 natural: dano multiplicado por 3. Variante mundana de Liga de Titânio, sem bônus adicional de ataque ou dano. Tolera 2 níveis de corrosão sem penalidade; os três níveis seguintes aplicam as penalidades normais e o próximo nível destrói a arma. Encantamento mágico +1 no acerto e no dano, acumulável com o material."
    },
    {
      "id": "dagger_cristal_actus_magica",
      "name": "Adaga de Cristal Actus Mágica +1",
      "emoji": "🗡️",
      "die": "1d4",
      "stat": "str_",
      "finesse": true,
      "off_hand_weapon": true,
      "icon": "assets/itens/dagger_cristal_actus.png",
      "material": "cristal_actus",
      "crit_min_nat_roll": 19,
      "throw_range": 3,
      "categoria": "perfurante",
      "atk_bonus": 1,
      "damage_bonus": 1,
      "magical": true,
      "descricao": "Adaga: 1d4 de dano perfurante, usando Força ou Destreza. Também pode ser arremessada até 3 casas. Pode ser usada na mão secundária para um ataque extra, substituindo o escudo. Crítico natural com 19–20. Cristal Actus: bordas de cristal quase transparente integradas ao metal; amplia a margem de ameaça de crítico em 1 ponto. Encantamento mágico +1 no acerto e no dano, acumulável com o material."
    },
    {
      "id": "chicote_cristal_actus_magica",
      "name": "Chicote de Cristal Actus Mágica +1",
      "emoji": "🪢",
      "die": "1d4",
      "stat": "str_",
      "off_hand_weapon": true,
      "icon": "assets/itens/chicote_cristal_actus.png",
      "allowed_classes": [
        "bard",
        "rogue",
        "paladin",
        "warrior"
      ],
      "material": "cristal_actus",
      "crit_min_nat_roll": 19,
      "range": 2,
      "categoria": "cortante",
      "atk_bonus": 1,
      "damage_bonus": 1,
      "magical": true,
      "descricao": "Chicote: 1d4 de dano cortante, usando Força. Alcance: 2 casas em linha reta. Pode ser usada na mão secundária para um ataque extra, substituindo o escudo. Crítico natural com 19–20. Cristal Actus: bordas de cristal quase transparente integradas ao metal; amplia a margem de ameaça de crítico em 1 ponto. Encantamento mágico +1 no acerto e no dano, acumulável com o material."
    },
    {
      "id": "shortsword_cristal_actus_magica",
      "name": "Espada Curta de Cristal Actus Mágica +1",
      "emoji": "⚔️",
      "die": "1d6",
      "stat": "str_",
      "icon": "assets/itens/shortsword_cristal_actus.png",
      "allowed_classes": [
        "bard",
        "rogue",
        "paladin",
        "warrior"
      ],
      "material": "cristal_actus",
      "crit_min_nat_roll": 18,
      "categoria": "cortante",
      "atk_bonus": 1,
      "damage_bonus": 1,
      "magical": true,
      "descricao": "Espada Curta: 1d6 de dano cortante, usando Força. Crítico natural com 18–20. Cristal Actus: bordas de cristal quase transparente integradas ao metal; amplia a margem de ameaça de crítico em 1 ponto. Encantamento mágico +1 no acerto e no dano, acumulável com o material."
    },
    {
      "id": "sword_cristal_actus_magica",
      "name": "Espada Curta de Ferro Serrilhado de Cristal Actus Mágica +1",
      "emoji": "⚔️",
      "die": "1d6",
      "stat": "str_",
      "icon": "assets/itens/sword_cristal_actus.png",
      "corrosion_max": 2,
      "corrosao_resistente": 0,
      "corrosao_niveis_penalidade": 1,
      "material": "cristal_actus",
      "crit_min_nat_roll": 19,
      "categoria": "cortante",
      "atk_bonus": 1,
      "damage_bonus": 1,
      "magical": true,
      "descricao": "Espada Curta de Ferro Serrilhado: 1d6 cortante usando Força, +2 de dano. Crítico natural com 19–20. Tolera 0 níveis de corrosão sem penalidade; no nível 1 sofre -2 no acerto e no dano; no nível 2 é destruída. Cristal Actus: bordas de cristal quase transparente integradas ao metal; amplia a margem de ameaça de crítico em 1 ponto. Encantamento mágico +1 no acerto e no dano, acumulável com o material."
    },
    {
      "id": "longsword_cristal_actus_magica",
      "name": "Espada Longa de Cristal Actus Mágica +1",
      "emoji": "⚔️",
      "die": "1d8",
      "stat": "str_",
      "icon": "assets/itens/longsword_cristal_actus.png",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "material": "cristal_actus",
      "crit_min_nat_roll": 18,
      "categoria": "cortante",
      "atk_bonus": 1,
      "damage_bonus": 1,
      "magical": true,
      "descricao": "Espada Longa: 1d8 de dano cortante, usando Força. Crítico natural com 18–20. Cristal Actus: bordas de cristal quase transparente integradas ao metal; amplia a margem de ameaça de crítico em 1 ponto. Encantamento mágico +1 no acerto e no dano, acumulável com o material."
    },
    {
      "id": "bordao_basalto_oxis_magica",
      "name": "Bordão de Basalto Óxis Mágica +1",
      "emoji": "🪄",
      "die": "1d6",
      "stat": "str_",
      "finesse": true,
      "icon": "assets/itens/bordao_basalto_oxis.png",
      "allowed_classes": [
        "cleric",
        "bard",
        "rogue",
        "paladin",
        "warrior"
      ],
      "material": "basalto_oxis",
      "crit_min_nat_roll": 19,
      "categoria": "contundente",
      "atk_bonus": 1,
      "damage_bonus": 1,
      "magical": true,
      "descricao": "Bordão: 1d6 de dano contundente, usando Força ou Destreza. No 20 natural, o alvo testa Fortitude ou fica tonto. Crítico natural com 19–20. Basalto Óxis: pedra negra polida como ônix; amplia a margem de ameaça de crítico em 1 ponto. Encantamento mágico +1 no acerto e no dano, acumulável com o material."
    },
    {
      "id": "maca_basalto_oxis_magica",
      "name": "Maça de Basalto Óxis Mágica +1",
      "emoji": "🔨",
      "die": "1d6",
      "stat": "str_",
      "icon": "assets/itens/maca_basalto_oxis.png",
      "allowed_classes": [
        "bard",
        "rogue",
        "paladin",
        "warrior"
      ],
      "material": "basalto_oxis",
      "crit_nat20_multiplier": 3,
      "crit_min_nat_roll": 19,
      "categoria": "contundente",
      "atk_bonus": 1,
      "damage_bonus": 1,
      "magical": true,
      "descricao": "Maça: 1d6 de dano contundente, usando Força. Crítico natural com 19–20: dano multiplicado por 3. Basalto Óxis: pedra negra polida como ônix; amplia a margem de ameaça de crítico em 1 ponto. Encantamento mágico +1 no acerto e no dano, acumulável com o material."
    },
    {
      "id": "warhammer_basalto_oxis_magica",
      "name": "Martelo de Guerra de Basalto Óxis Mágica +1",
      "emoji": "🔨",
      "die": "1d8",
      "stat": "str_",
      "icon": "assets/itens/warhammer_basalto_oxis.png",
      "allowed_classes": [
        "cleric",
        "paladin",
        "warrior"
      ],
      "material": "basalto_oxis",
      "crit_nat20_multiplier": 3,
      "crit_min_nat_roll": 19,
      "categoria": "contundente",
      "atk_bonus": 1,
      "damage_bonus": 1,
      "magical": true,
      "descricao": "Martelo de Guerra: 1d8 de dano contundente, usando Força. Crítico natural com 19–20: dano multiplicado por 3. Basalto Óxis: pedra negra polida como ônix; amplia a margem de ameaça de crítico em 1 ponto. Encantamento mágico +1 no acerto e no dano, acumulável com o material."
    },
    {
      "id": "espada2m_magica",
      "name": "Espada de 2 Mãos Mágica +1",
      "emoji": "⚔️",
      "die": "2d6",
      "stat": "str_",
      "two_handed": true,
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "crit_min_nat_roll": 19,
      "categoria": "cortante",
      "atk_bonus": 1,
      "damage_bonus": 1,
      "magical": true,
      "descricao": "Espada de 2 Mãos: 2d6 de dano cortante, usando Força. Requer as duas mãos. Crítico natural com 19–20."
    },
    {
      "id": "espada2m_aco_damasco_magica",
      "name": "Espada de 2 Mãos de Aço Damasco Mágica +1",
      "emoji": "⚔️",
      "die": "2d6",
      "stat": "str_",
      "two_handed": true,
      "icon": "assets/itens/espada_2m_aco_damasco.png",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "corrosao_resistente": 1,
      "corrosao_niveis_penalidade": 2,
      "material": "metal",
      "crit_min_nat_roll": 19,
      "categoria": "cortante",
      "atk_bonus": 2,
      "damage_bonus": 1,
      "magical": true,
      "descricao": "Espada de 2 Mãos de Aço Damasco: 2d6 de dano cortante, usando Força. Requer as duas mãos. Crítico natural com 19–20. Variante não mágica de Aço Damasco; +1 no acerto, sem bônus de dano. O material tolera 1 nível de corrosão sem penalidade; os dois níveis seguintes aplicam as penalidades normais e o próximo nível destrói a arma."
    },
    {
      "id": "espada2m_liga_titanio_magica",
      "name": "Espada de 2 Mãos de Liga de Titânio Mágica +1",
      "emoji": "⚔️",
      "die": "2d6",
      "stat": "str_",
      "two_handed": true,
      "icon": "assets/itens/espada_2m_liga_titanio.png",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "corrosao_resistente": 2,
      "corrosao_niveis_penalidade": 3,
      "material": "metal",
      "crit_min_nat_roll": 19,
      "categoria": "cortante",
      "atk_bonus": 1,
      "damage_bonus": 1,
      "magical": true,
      "descricao": "Espada de 2 Mãos de Liga de Titânio: 2d6 de dano cortante, usando Força. Requer as duas mãos. Crítico natural com 19–20. Variante mundana de Liga de Titânio, sem bônus adicional de ataque ou dano. Tolera 2 níveis de corrosão sem penalidade; os três níveis seguintes aplicam as penalidades normais e o próximo nível destrói a arma."
    },
    {
      "id": "espada2m_obsidiana_ferro_magica",
      "name": "Espada de 2 Mãos de Obsidiana de Ferro Mágica +1",
      "emoji": "⚔️",
      "die": "2d6",
      "stat": "str_",
      "two_handed": true,
      "icon": "assets/itens/espada_2m_obsidiana_ferro.png",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "corrosion_max": 1,
      "corrosao_resistente": 0,
      "corrosao_niveis_penalidade": 1,
      "material": "metal",
      "crit_min_nat_roll": 19,
      "categoria": "cortante",
      "atk_bonus": 1,
      "damage_bonus": 2,
      "magical": true,
      "descricao": "Espada de 2 Mãos de Obsidiana de Ferro: 2d6 de dano cortante, usando Força. Requer as duas mãos. Crítico natural com 19–20. Variante não mágica de Obsidiana de Ferro; +1 de dano. Material frágil contra corrosão: o primeiro golpe corrosivo destrói a arma."
    },
    {
      "id": "espada2m_prata_magica",
      "name": "Espada de 2 Mãos de Prata Mágica +1",
      "emoji": "⚔️",
      "die": "2d6",
      "stat": "str_",
      "two_handed": true,
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "corrosion_max": 2,
      "crit_min_nat_roll": 19,
      "categoria": "cortante",
      "atk_bonus": 1,
      "damage_bonus": 1,
      "magical": true,
      "corrosion_free_levels": 1,
      "silver": true,
      "descricao": "Espada de 2 Mãos de Prata: 2d6 de dano cortante, usando Força. Requer as duas mãos. Crítico natural com 19–20. Prata: suporta 1 nível de corrosão sem penalidade e é destruída no segundo, podendo causar dano a inimigos resistentes a armas normais."
    },
    {
      "id": "lanca_curta_magica",
      "name": "Lança Curta Mágica +1",
      "emoji": "🔱",
      "die": "1d6",
      "stat": "str_",
      "allowed_classes": [
        "bard",
        "rogue",
        "paladin",
        "warrior"
      ],
      "throw_range": 4,
      "categoria": "perfurante",
      "atk_bonus": 1,
      "damage_bonus": 1,
      "magical": true,
      "descricao": "Lança Curta: 1d6 de dano perfurante, usando Força. Também pode ser arremessada até 4 casas."
    },
    {
      "id": "lanca_curta_aco_damasco_magica",
      "name": "Lança Curta de Aço Damasco Mágica +1",
      "emoji": "🔱",
      "die": "1d6",
      "stat": "str_",
      "icon": "assets/itens/lanca_curta_aco_damasco.png",
      "allowed_classes": [
        "bard",
        "rogue",
        "paladin",
        "warrior"
      ],
      "corrosao_resistente": 1,
      "corrosao_niveis_penalidade": 2,
      "material": "metal",
      "throw_range": 4,
      "categoria": "perfurante",
      "atk_bonus": 2,
      "damage_bonus": 1,
      "magical": true,
      "descricao": "Lança Curta de Aço Damasco: 1d6 de dano perfurante, usando Força. Também pode ser arremessada até 4 casas. Variante não mágica de Aço Damasco; +1 no acerto, sem bônus de dano. O material tolera 1 nível de corrosão sem penalidade; os dois níveis seguintes aplicam as penalidades normais e o próximo nível destrói a arma."
    },
    {
      "id": "lanca_curta_liga_titanio_magica",
      "name": "Lança Curta de Liga de Titânio Mágica +1",
      "emoji": "🔱",
      "die": "1d6",
      "stat": "str_",
      "icon": "assets/itens/lanca_curta_liga_titanio.png",
      "allowed_classes": [
        "bard",
        "rogue",
        "paladin",
        "warrior"
      ],
      "corrosao_resistente": 2,
      "corrosao_niveis_penalidade": 3,
      "material": "metal",
      "throw_range": 4,
      "categoria": "perfurante",
      "atk_bonus": 1,
      "damage_bonus": 1,
      "magical": true,
      "descricao": "Lança Curta de Liga de Titânio: 1d6 de dano perfurante, usando Força. Também pode ser arremessada até 4 casas. Variante mundana de Liga de Titânio, sem bônus adicional de ataque ou dano. Tolera 2 níveis de corrosão sem penalidade; os três níveis seguintes aplicam as penalidades normais e o próximo nível destrói a arma."
    },
    {
      "id": "lanca_curta_obsidiana_ferro_magica",
      "name": "Lança Curta de Obsidiana de Ferro Mágica +1",
      "emoji": "🔱",
      "die": "1d6",
      "stat": "str_",
      "icon": "assets/itens/lanca_curta_obsidiana_ferro.png",
      "allowed_classes": [
        "bard",
        "rogue",
        "paladin",
        "warrior"
      ],
      "corrosion_max": 1,
      "corrosao_resistente": 0,
      "corrosao_niveis_penalidade": 1,
      "material": "metal",
      "throw_range": 4,
      "categoria": "perfurante",
      "atk_bonus": 1,
      "damage_bonus": 2,
      "magical": true,
      "descricao": "Lança Curta de Obsidiana de Ferro: 1d6 de dano perfurante, usando Força. Também pode ser arremessada até 4 casas. Variante não mágica de Obsidiana de Ferro; +1 de dano. Material frágil contra corrosão: o primeiro golpe corrosivo destrói a arma."
    },
    {
      "id": "lanca_curta_prata_magica",
      "name": "Lança Curta de Prata Mágica +1",
      "emoji": "🔱",
      "die": "1d6",
      "stat": "str_",
      "allowed_classes": [
        "bard",
        "rogue",
        "paladin",
        "warrior"
      ],
      "corrosion_max": 2,
      "throw_range": 4,
      "categoria": "perfurante",
      "atk_bonus": 1,
      "damage_bonus": 1,
      "magical": true,
      "corrosion_free_levels": 1,
      "silver": true,
      "descricao": "Lança Curta de Prata: 1d6 de dano perfurante, usando Força. Também pode ser arremessada até 4 casas. Prata: suporta 1 nível de corrosão sem penalidade e é destruída no segundo, podendo causar dano a inimigos resistentes a armas normais."
    },
    {
      "id": "machado_duplo_magica",
      "name": "Machado Duplo Mágica +1",
      "emoji": "🪓",
      "die": "1d10",
      "stat": "str_",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "extra_attack_on_crit_min_nat": 19,
      "categoria": "cortante",
      "atk_bonus": 1,
      "damage_bonus": 1,
      "magical": true,
      "descricao": "Machado Duplo: 1d10 de dano cortante, usando Força. 19 natural: faz um ataque adicional."
    },
    {
      "id": "machado_duplo_aco_damasco_magica",
      "name": "Machado Duplo de Aço Damasco Mágica +1",
      "emoji": "🪓",
      "die": "1d10",
      "stat": "str_",
      "icon": "assets/itens/machado_duplo_aco_damasco.png",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "corrosao_resistente": 1,
      "corrosao_niveis_penalidade": 2,
      "material": "metal",
      "extra_attack_on_crit_min_nat": 19,
      "categoria": "cortante",
      "atk_bonus": 2,
      "damage_bonus": 1,
      "magical": true,
      "descricao": "Machado Duplo de Aço Damasco: 1d10 de dano cortante, usando Força. 19 natural: faz um ataque adicional. Variante não mágica de Aço Damasco; +1 no acerto, sem bônus de dano. O material tolera 1 nível de corrosão sem penalidade; os dois níveis seguintes aplicam as penalidades normais e o próximo nível destrói a arma."
    },
    {
      "id": "machado_duplo_liga_titanio_magica",
      "name": "Machado Duplo de Liga de Titânio Mágica +1",
      "emoji": "🪓",
      "die": "1d10",
      "stat": "str_",
      "icon": "assets/itens/machado_duplo_liga_titanio.png",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "corrosao_resistente": 2,
      "corrosao_niveis_penalidade": 3,
      "material": "metal",
      "extra_attack_on_crit_min_nat": 19,
      "categoria": "cortante",
      "atk_bonus": 1,
      "damage_bonus": 1,
      "magical": true,
      "descricao": "Machado Duplo de Liga de Titânio: 1d10 de dano cortante, usando Força. 19 natural: faz um ataque adicional. Variante mundana de Liga de Titânio, sem bônus adicional de ataque ou dano. Tolera 2 níveis de corrosão sem penalidade; os três níveis seguintes aplicam as penalidades normais e o próximo nível destrói a arma."
    },
    {
      "id": "machado_duplo_obsidiana_ferro_magica",
      "name": "Machado Duplo de Obsidiana de Ferro Mágica +1",
      "emoji": "🪓",
      "die": "1d10",
      "stat": "str_",
      "icon": "assets/itens/machado_duplo_obsidiana_ferro.png",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "corrosion_max": 1,
      "corrosao_resistente": 0,
      "corrosao_niveis_penalidade": 1,
      "material": "metal",
      "extra_attack_on_crit_min_nat": 19,
      "categoria": "cortante",
      "atk_bonus": 1,
      "damage_bonus": 2,
      "magical": true,
      "descricao": "Machado Duplo de Obsidiana de Ferro: 1d10 de dano cortante, usando Força. 19 natural: faz um ataque adicional. Variante não mágica de Obsidiana de Ferro; +1 de dano. Material frágil contra corrosão: o primeiro golpe corrosivo destrói a arma."
    },
    {
      "id": "machado_duplo_prata_magica",
      "name": "Machado Duplo de Prata Mágica +1",
      "emoji": "🪓",
      "die": "1d10",
      "stat": "str_",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "corrosion_max": 2,
      "extra_attack_on_crit_min_nat": 19,
      "categoria": "cortante",
      "atk_bonus": 1,
      "damage_bonus": 1,
      "magical": true,
      "corrosion_free_levels": 1,
      "silver": true,
      "descricao": "Machado Duplo de Prata: 1d10 de dano cortante, usando Força. 19 natural: faz um ataque adicional. Prata: suporta 1 nível de corrosão sem penalidade e é destruída no segundo, podendo causar dano a inimigos resistentes a armas normais."
    },
    {
      "id": "marreta_magica",
      "name": "Marreta Mágica +1",
      "emoji": "🔨",
      "die": "2d8",
      "stat": "str_",
      "two_handed": true,
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "categoria": "contundente",
      "atk_bonus": 1,
      "damage_bonus": 1,
      "magical": true,
      "ignora_reducao_dano": 1,
      "descricao": "Marreta: 2d8 de dano contundente, usando Força. Requer as duas mãos. Ignora 1 ponto total de redução de dano por golpe."
    },
    {
      "id": "marreta_aco_damasco_magica",
      "name": "Marreta de Aço Damasco Mágica +1",
      "emoji": "🔨",
      "die": "2d8",
      "stat": "str_",
      "two_handed": true,
      "icon": "assets/itens/marreta_aco_damasco.png",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "corrosao_resistente": 1,
      "corrosao_niveis_penalidade": 2,
      "material": "metal",
      "categoria": "contundente",
      "atk_bonus": 2,
      "damage_bonus": 1,
      "magical": true,
      "ignora_reducao_dano": 1,
      "descricao": "Marreta de Aço Damasco: 2d8 de dano contundente, usando Força. Requer as duas mãos. Ignora 1 ponto total de redução de dano por golpe. Variante não mágica de Aço Damasco; +1 no acerto, sem bônus de dano. O material tolera 1 nível de corrosão sem penalidade; os dois níveis seguintes aplicam as penalidades normais e o próximo nível destrói a arma."
    },
    {
      "id": "marreta_liga_titanio_magica",
      "name": "Marreta de Liga de Titânio Mágica +1",
      "emoji": "🔨",
      "die": "2d8",
      "stat": "str_",
      "two_handed": true,
      "icon": "assets/itens/marreta_liga_titanio.png",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "corrosao_resistente": 2,
      "corrosao_niveis_penalidade": 3,
      "material": "metal",
      "categoria": "contundente",
      "atk_bonus": 1,
      "damage_bonus": 1,
      "magical": true,
      "ignora_reducao_dano": 1,
      "descricao": "Marreta de Liga de Titânio: 2d8 de dano contundente, usando Força. Requer as duas mãos. Ignora 1 ponto total de redução de dano por golpe. Variante mundana de Liga de Titânio, sem bônus adicional de ataque ou dano. Tolera 2 níveis de corrosão sem penalidade; os três níveis seguintes aplicam as penalidades normais e o próximo nível destrói a arma."
    },
    {
      "id": "marreta_obsidiana_ferro_magica",
      "name": "Marreta de Obsidiana de Ferro Mágica +1",
      "emoji": "🔨",
      "die": "2d8",
      "stat": "str_",
      "two_handed": true,
      "icon": "assets/itens/marreta_obsidiana_ferro.png",
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "corrosion_max": 1,
      "corrosao_resistente": 0,
      "corrosao_niveis_penalidade": 1,
      "material": "metal",
      "categoria": "contundente",
      "atk_bonus": 1,
      "damage_bonus": 2,
      "magical": true,
      "ignora_reducao_dano": 1,
      "descricao": "Marreta de Obsidiana de Ferro: 2d8 de dano contundente, usando Força. Requer as duas mãos. Ignora 1 ponto total de redução de dano por golpe. Variante não mágica de Obsidiana de Ferro; +1 de dano. Material frágil contra corrosão: o primeiro golpe corrosivo destrói a arma."
    },
    {
      "id": "marreta_prata_magica",
      "name": "Marreta de Prata Mágica +1",
      "emoji": "🔨",
      "die": "2d8",
      "stat": "str_",
      "two_handed": true,
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "corrosion_max": 2,
      "categoria": "contundente",
      "atk_bonus": 1,
      "damage_bonus": 1,
      "magical": true,
      "ignora_reducao_dano": 1,
      "corrosion_free_levels": 1,
      "silver": true,
      "descricao": "Marreta de Prata: 2d8 de dano contundente, usando Força. Requer as duas mãos. Ignora 1 ponto total de redução de dano por golpe. Prata: suporta 1 nível de corrosão sem penalidade e é destruída no segundo, podendo causar dano a inimigos resistentes a armas normais."
    },
    {
      "id": "grimorio_bola_fogo",
      "name": "Grimório: Bola de Fogo",
      "emoji": "📘",
      "icon": "assets/itens/grimorio.png",
      "allowed_classes": [
        "mage"
      ],
      "item_slot": "off_hand",
      "effect": "grimoire",
      "value": 0,
      "descricao": "Contém Bola de Fogo. Magias fixas: não podem ser trocadas. Só pode ser usado pela classe indicada, equipado na mão secundária. Cada conjuração consome um espaço normal do círculo; o livro não concede espaços nem conjurações.",
      "magic_ids": [
        "bola_fogo"
      ],
      "fixed_magic_ids": true
    },
    {
      "id": "grimorio_relampago",
      "name": "Grimório: Relâmpago",
      "emoji": "📘",
      "icon": "assets/itens/grimorio.png",
      "allowed_classes": [
        "mage"
      ],
      "item_slot": "off_hand",
      "effect": "grimoire",
      "value": 0,
      "descricao": "Contém Relâmpago. Magias fixas: não podem ser trocadas. Só pode ser usado pela classe indicada, equipado na mão secundária. Cada conjuração consome um espaço normal do círculo; o livro não concede espaços nem conjurações.",
      "magic_ids": [
        "relampago"
      ],
      "fixed_magic_ids": true
    },
    {
      "id": "grimorio_raio_congelante",
      "name": "Grimório: Raio Congelante",
      "emoji": "📘",
      "icon": "assets/itens/grimorio.png",
      "allowed_classes": [
        "mage"
      ],
      "item_slot": "off_hand",
      "effect": "grimoire",
      "value": 0,
      "descricao": "Contém Raio Congelante. Magias fixas: não podem ser trocadas. Só pode ser usado pela classe indicada, equipado na mão secundária. Cada conjuração consome um espaço normal do círculo; o livro não concede espaços nem conjurações.",
      "magic_ids": [
        "raio_congelante"
      ],
      "fixed_magic_ids": true
    },
    {
      "id": "grimorio_voo",
      "name": "Grimório: Voo",
      "emoji": "📘",
      "icon": "assets/itens/grimorio.png",
      "allowed_classes": [
        "mage"
      ],
      "item_slot": "off_hand",
      "effect": "grimoire",
      "value": 0,
      "descricao": "Contém Voo. Magias fixas: não podem ser trocadas. Só pode ser usado pela classe indicada, equipado na mão secundária. Cada conjuração consome um espaço normal do círculo; o livro não concede espaços nem conjurações.",
      "magic_ids": [
        "voo"
      ],
      "fixed_magic_ids": true
    },
    {
      "id": "grimorio_sono",
      "name": "Grimório: Sono",
      "emoji": "📘",
      "icon": "assets/itens/grimorio.png",
      "allowed_classes": [
        "mage"
      ],
      "item_slot": "off_hand",
      "effect": "grimoire",
      "value": 0,
      "descricao": "Contém Sono. Magias fixas: não podem ser trocadas. Só pode ser usado pela classe indicada, equipado na mão secundária. Cada conjuração consome um espaço normal do círculo; o livro não concede espaços nem conjurações.",
      "magic_ids": [
        "sono"
      ],
      "fixed_magic_ids": true
    },
    {
      "id": "grimorio_comando",
      "name": "Grimório: Comando",
      "emoji": "📘",
      "icon": "assets/itens/grimorio.png",
      "allowed_classes": [
        "mage"
      ],
      "item_slot": "off_hand",
      "effect": "grimoire",
      "value": 0,
      "descricao": "Contém Comando. Magias fixas: não podem ser trocadas. Só pode ser usado pela classe indicada, equipado na mão secundária. Cada conjuração consome um espaço normal do círculo; o livro não concede espaços nem conjurações.",
      "magic_ids": [
        "comando"
      ],
      "fixed_magic_ids": true
    },
    {
      "id": "grimorio_medo",
      "name": "Grimório: Medo",
      "emoji": "📘",
      "icon": "assets/itens/grimorio.png",
      "allowed_classes": [
        "mage"
      ],
      "item_slot": "off_hand",
      "effect": "grimoire",
      "value": 0,
      "descricao": "Contém Medo. Magias fixas: não podem ser trocadas. Só pode ser usado pela classe indicada, equipado na mão secundária. Cada conjuração consome um espaço normal do círculo; o livro não concede espaços nem conjurações.",
      "magic_ids": [
        "medo"
      ],
      "fixed_magic_ids": true
    },
    {
      "id": "grimorio_clarividencia",
      "name": "Grimório: Clarividência",
      "emoji": "📘",
      "icon": "assets/itens/grimorio.png",
      "allowed_classes": [
        "mage"
      ],
      "item_slot": "off_hand",
      "effect": "grimoire",
      "value": 0,
      "descricao": "Contém Clarividência. Magias fixas: não podem ser trocadas. Só pode ser usado pela classe indicada, equipado na mão secundária. Cada conjuração consome um espaço normal do círculo; o livro não concede espaços nem conjurações.",
      "magic_ids": [
        "clarividencia"
      ],
      "fixed_magic_ids": true
    },
    {
      "id": "grimorio_barreira_arcana",
      "name": "Grimório: Barreira Arcana",
      "emoji": "📘",
      "icon": "assets/itens/grimorio.png",
      "allowed_classes": [
        "mage"
      ],
      "item_slot": "off_hand",
      "effect": "grimoire",
      "value": 0,
      "descricao": "Contém Barreira Arcana. Magias fixas: não podem ser trocadas. Só pode ser usado pela classe indicada, equipado na mão secundária. Cada conjuração consome um espaço normal do círculo; o livro não concede espaços nem conjurações.",
      "magic_ids": [
        "barreira_arcana"
      ],
      "fixed_magic_ids": true
    },
    {
      "id": "grimorio_contramagica",
      "name": "Grimório: Contramágica",
      "emoji": "📘",
      "icon": "assets/itens/grimorio.png",
      "allowed_classes": [
        "mage"
      ],
      "item_slot": "off_hand",
      "effect": "grimoire",
      "value": 0,
      "descricao": "Contém Contramágica. Magias fixas: não podem ser trocadas. Só pode ser usado pela classe indicada, equipado na mão secundária. Cada conjuração consome um espaço normal do círculo; o livro não concede espaços nem conjurações.",
      "magic_ids": [
        "contramagica"
      ],
      "fixed_magic_ids": true
    },
    {
      "id": "grimorio_silencio",
      "name": "Grimório: Silêncio",
      "emoji": "📘",
      "icon": "assets/itens/grimorio.png",
      "allowed_classes": [
        "mage"
      ],
      "item_slot": "off_hand",
      "effect": "grimoire",
      "value": 0,
      "descricao": "Contém Silêncio. Magias fixas: não podem ser trocadas. Só pode ser usado pela classe indicada, equipado na mão secundária. Cada conjuração consome um espaço normal do círculo; o livro não concede espaços nem conjurações.",
      "magic_ids": [
        "silencio"
      ],
      "fixed_magic_ids": true
    },
    {
      "id": "grimorio_vinculo_maldito_da_dor",
      "name": "Grimório: Vínculo Maldito da Dor",
      "emoji": "📘",
      "icon": "assets/itens/grimorio.png",
      "allowed_classes": [
        "mage"
      ],
      "item_slot": "off_hand",
      "effect": "grimoire",
      "value": 0,
      "descricao": "Contém Vínculo Maldito da Dor. Magias fixas: não podem ser trocadas. Só pode ser usado pela classe indicada, equipado na mão secundária. Cada conjuração consome um espaço normal do círculo; o livro não concede espaços nem conjurações.",
      "magic_ids": [
        "vinculo_maldito_da_dor"
      ],
      "fixed_magic_ids": true
    },
    {
      "id": "grimorio_manto_escuridao",
      "name": "Grimório: Manto de Escuridão",
      "emoji": "📘",
      "icon": "assets/itens/grimorio.png",
      "allowed_classes": [
        "mage"
      ],
      "item_slot": "off_hand",
      "effect": "grimoire",
      "value": 0,
      "descricao": "Contém Manto de Escuridão. Magias fixas: não podem ser trocadas. Só pode ser usado pela classe indicada, equipado na mão secundária. Cada conjuração consome um espaço normal do círculo; o livro não concede espaços nem conjurações.",
      "magic_ids": [
        "manto_escuridao"
      ],
      "fixed_magic_ids": true
    },
    {
      "id": "grimorio_protecao_energia",
      "name": "Grimório: Proteção contra Energia",
      "emoji": "📘",
      "icon": "assets/itens/grimorio.png",
      "allowed_classes": [
        "mage"
      ],
      "item_slot": "off_hand",
      "effect": "grimoire",
      "value": 0,
      "descricao": "Contém Proteção contra Energia. Magias fixas: não podem ser trocadas. Só pode ser usado pela classe indicada, equipado na mão secundária. Cada conjuração consome um espaço normal do círculo; o livro não concede espaços nem conjurações.",
      "magic_ids": [
        "protecao_energia"
      ],
      "fixed_magic_ids": true
    },
    {
      "id": "grimorio_invisibilidade",
      "name": "Grimório: Invisibilidade",
      "emoji": "📘",
      "icon": "assets/itens/grimorio.png",
      "allowed_classes": [
        "mage"
      ],
      "item_slot": "off_hand",
      "effect": "grimoire",
      "value": 0,
      "descricao": "Contém Invisibilidade. Magias fixas: não podem ser trocadas. Só pode ser usado pela classe indicada, equipado na mão secundária. Cada conjuração consome um espaço normal do círculo; o livro não concede espaços nem conjurações.",
      "magic_ids": [
        "invisibilidade"
      ],
      "fixed_magic_ids": true
    },
    {
      "id": "grimorio_visao_escuro",
      "name": "Grimório: Visão do Oculto",
      "emoji": "📘",
      "icon": "assets/itens/grimorio.png",
      "allowed_classes": [
        "mage"
      ],
      "item_slot": "off_hand",
      "effect": "grimoire",
      "value": 0,
      "descricao": "Contém Visão do Oculto. Magias fixas: não podem ser trocadas. Só pode ser usado pela classe indicada, equipado na mão secundária. Cada conjuração consome um espaço normal do círculo; o livro não concede espaços nem conjurações.",
      "magic_ids": [
        "visao_escuro"
      ],
      "fixed_magic_ids": true
    },
    {
      "id": "grimorio_jato_ar",
      "name": "Grimório: Jato de Ar",
      "emoji": "📘",
      "icon": "assets/itens/grimorio.png",
      "allowed_classes": [
        "mage"
      ],
      "item_slot": "off_hand",
      "effect": "grimoire",
      "value": 0,
      "descricao": "Contém Jato de Ar. Magias fixas: não podem ser trocadas. Só pode ser usado pela classe indicada, equipado na mão secundária. Cada conjuração consome um espaço normal do círculo; o livro não concede espaços nem conjurações.",
      "magic_ids": [
        "jato_ar"
      ],
      "fixed_magic_ids": true
    },
    {
      "id": "grimorio_velocidade",
      "name": "Grimório: Velocidade",
      "emoji": "📘",
      "icon": "assets/itens/grimorio.png",
      "allowed_classes": [
        "mage"
      ],
      "item_slot": "off_hand",
      "effect": "grimoire",
      "value": 0,
      "descricao": "Contém Velocidade. Magias fixas: não podem ser trocadas. Só pode ser usado pela classe indicada, equipado na mão secundária. Cada conjuração consome um espaço normal do círculo; o livro não concede espaços nem conjurações.",
      "magic_ids": [
        "velocidade"
      ],
      "fixed_magic_ids": true
    },
    {
      "id": "grimorio_lentidao",
      "name": "Grimório: Lentidão",
      "emoji": "📘",
      "icon": "assets/itens/grimorio.png",
      "allowed_classes": [
        "mage"
      ],
      "item_slot": "off_hand",
      "effect": "grimoire",
      "value": 0,
      "descricao": "Contém Lentidão. Magias fixas: não podem ser trocadas. Só pode ser usado pela classe indicada, equipado na mão secundária. Cada conjuração consome um espaço normal do círculo; o livro não concede espaços nem conjurações.",
      "magic_ids": [
        "lentidao"
      ],
      "fixed_magic_ids": true
    },
    {
      "id": "grimorio_dominar_mente",
      "name": "Grimório: Dominar Mente",
      "emoji": "📘",
      "icon": "assets/itens/grimorio.png",
      "allowed_classes": [
        "mage"
      ],
      "item_slot": "off_hand",
      "effect": "grimoire",
      "value": 0,
      "descricao": "Contém Dominar Mente. Magias fixas: não podem ser trocadas. Só pode ser usado pela classe indicada, equipado na mão secundária. Cada conjuração consome um espaço normal do círculo; o livro não concede espaços nem conjurações.",
      "magic_ids": [
        "dominar_mente"
      ],
      "fixed_magic_ids": true
    },
    {
      "id": "grimorio_dominar_morto_vivo",
      "name": "Grimório: Dominar Morto-Vivo",
      "emoji": "📘",
      "icon": "assets/itens/grimorio.png",
      "allowed_classes": [
        "mage"
      ],
      "item_slot": "off_hand",
      "effect": "grimoire",
      "value": 0,
      "descricao": "Contém Dominar Morto-Vivo. Magias fixas: não podem ser trocadas. Só pode ser usado pela classe indicada, equipado na mão secundária. Cada conjuração consome um espaço normal do círculo; o livro não concede espaços nem conjurações.",
      "magic_ids": [
        "dominar_morto_vivo"
      ],
      "fixed_magic_ids": true
    },
    {
      "id": "breviario_voo",
      "name": "Breviário: Voo",
      "emoji": "📕",
      "icon": "assets/itens/breviario_sagrado.png",
      "allowed_classes": [
        "cleric"
      ],
      "item_slot": "off_hand",
      "effect": "grimoire",
      "value": 0,
      "descricao": "Contém Voo. Magias fixas: não podem ser trocadas. Só pode ser usado pela classe indicada, equipado na mão secundária. Cada conjuração consome um espaço normal do círculo; o livro não concede espaços nem conjurações.",
      "magic_ids": [
        "voo"
      ],
      "fixed_magic_ids": true
    },
    {
      "id": "breviario_comando",
      "name": "Breviário: Comando",
      "emoji": "📕",
      "icon": "assets/itens/breviario_sagrado.png",
      "allowed_classes": [
        "cleric"
      ],
      "item_slot": "off_hand",
      "effect": "grimoire",
      "value": 0,
      "descricao": "Contém Comando. Magias fixas: não podem ser trocadas. Só pode ser usado pela classe indicada, equipado na mão secundária. Cada conjuração consome um espaço normal do círculo; o livro não concede espaços nem conjurações.",
      "magic_ids": [
        "comando"
      ],
      "fixed_magic_ids": true
    },
    {
      "id": "breviario_medo",
      "name": "Breviário: Medo",
      "emoji": "📕",
      "icon": "assets/itens/breviario_sagrado.png",
      "allowed_classes": [
        "cleric"
      ],
      "item_slot": "off_hand",
      "effect": "grimoire",
      "value": 0,
      "descricao": "Contém Medo. Magias fixas: não podem ser trocadas. Só pode ser usado pela classe indicada, equipado na mão secundária. Cada conjuração consome um espaço normal do círculo; o livro não concede espaços nem conjurações.",
      "magic_ids": [
        "medo"
      ],
      "fixed_magic_ids": true
    },
    {
      "id": "breviario_clarividencia",
      "name": "Breviário: Clarividência",
      "emoji": "📕",
      "icon": "assets/itens/breviario_sagrado.png",
      "allowed_classes": [
        "cleric"
      ],
      "item_slot": "off_hand",
      "effect": "grimoire",
      "value": 0,
      "descricao": "Contém Clarividência. Magias fixas: não podem ser trocadas. Só pode ser usado pela classe indicada, equipado na mão secundária. Cada conjuração consome um espaço normal do círculo; o livro não concede espaços nem conjurações.",
      "magic_ids": [
        "clarividencia"
      ],
      "fixed_magic_ids": true
    },
    {
      "id": "breviario_abencoar",
      "name": "Breviário: Abençoar",
      "emoji": "📕",
      "icon": "assets/itens/breviario_sagrado.png",
      "allowed_classes": [
        "cleric"
      ],
      "item_slot": "off_hand",
      "effect": "grimoire",
      "value": 0,
      "descricao": "Contém Abençoar. Magias fixas: não podem ser trocadas. Só pode ser usado pela classe indicada, equipado na mão secundária. Cada conjuração consome um espaço normal do círculo; o livro não concede espaços nem conjurações.",
      "magic_ids": [
        "abencoar"
      ],
      "fixed_magic_ids": true
    },
    {
      "id": "breviario_amaldicoar",
      "name": "Breviário: Amaldiçoar",
      "emoji": "📕",
      "icon": "assets/itens/breviario_sagrado.png",
      "allowed_classes": [
        "cleric"
      ],
      "item_slot": "off_hand",
      "effect": "grimoire",
      "value": 0,
      "descricao": "Contém Amaldiçoar. Magias fixas: não podem ser trocadas. Só pode ser usado pela classe indicada, equipado na mão secundária. Cada conjuração consome um espaço normal do círculo; o livro não concede espaços nem conjurações.",
      "magic_ids": [
        "amaldicoar"
      ],
      "fixed_magic_ids": true
    },
    {
      "id": "breviario_abencoar_arma",
      "name": "Breviário: Abençoar Arma",
      "emoji": "📕",
      "icon": "assets/itens/breviario_sagrado.png",
      "allowed_classes": [
        "cleric"
      ],
      "item_slot": "off_hand",
      "effect": "grimoire",
      "value": 0,
      "descricao": "Contém Abençoar Arma. Magias fixas: não podem ser trocadas. Só pode ser usado pela classe indicada, equipado na mão secundária. Cada conjuração consome um espaço normal do círculo; o livro não concede espaços nem conjurações.",
      "magic_ids": [
        "abencoar_arma"
      ],
      "fixed_magic_ids": true
    },
    {
      "id": "breviario_saciar",
      "name": "Breviário: Saciar",
      "emoji": "📕",
      "icon": "assets/itens/breviario_sagrado.png",
      "allowed_classes": [
        "cleric"
      ],
      "item_slot": "off_hand",
      "effect": "grimoire",
      "value": 0,
      "descricao": "Contém Saciar. Magias fixas: não podem ser trocadas. Só pode ser usado pela classe indicada, equipado na mão secundária. Cada conjuração consome um espaço normal do círculo; o livro não concede espaços nem conjurações.",
      "magic_ids": [
        "saciar"
      ],
      "fixed_magic_ids": true
    },
    {
      "id": "breviario_maldicao_corpo_pesado",
      "name": "Breviário: Maldição do Corpo Pesado",
      "emoji": "📕",
      "icon": "assets/itens/breviario_sagrado.png",
      "allowed_classes": [
        "cleric"
      ],
      "item_slot": "off_hand",
      "effect": "grimoire",
      "value": 0,
      "descricao": "Contém Maldição do Corpo Pesado. Magias fixas: não podem ser trocadas. Só pode ser usado pela classe indicada, equipado na mão secundária. Cada conjuração consome um espaço normal do círculo; o livro não concede espaços nem conjurações.",
      "magic_ids": [
        "maldicao_corpo_pesado"
      ],
      "fixed_magic_ids": true
    },
    {
      "id": "breviario_silencio",
      "name": "Breviário: Silêncio",
      "emoji": "📕",
      "icon": "assets/itens/breviario_sagrado.png",
      "allowed_classes": [
        "cleric"
      ],
      "item_slot": "off_hand",
      "effect": "grimoire",
      "value": 0,
      "descricao": "Contém Silêncio. Magias fixas: não podem ser trocadas. Só pode ser usado pela classe indicada, equipado na mão secundária. Cada conjuração consome um espaço normal do círculo; o livro não concede espaços nem conjurações.",
      "magic_ids": [
        "silencio"
      ],
      "fixed_magic_ids": true
    },
    {
      "id": "breviario_vinculo_maldito_da_dor",
      "name": "Breviário: Vínculo Maldito da Dor",
      "emoji": "📕",
      "icon": "assets/itens/breviario_sagrado.png",
      "allowed_classes": [
        "cleric"
      ],
      "item_slot": "off_hand",
      "effect": "grimoire",
      "value": 0,
      "descricao": "Contém Vínculo Maldito da Dor. Magias fixas: não podem ser trocadas. Só pode ser usado pela classe indicada, equipado na mão secundária. Cada conjuração consome um espaço normal do círculo; o livro não concede espaços nem conjurações.",
      "magic_ids": [
        "vinculo_maldito_da_dor"
      ],
      "fixed_magic_ids": true
    },
    {
      "id": "breviario_chamado_inverno",
      "name": "Breviário: Chamado do Inverno",
      "emoji": "📕",
      "icon": "assets/itens/breviario_sagrado.png",
      "allowed_classes": [
        "cleric"
      ],
      "item_slot": "off_hand",
      "effect": "grimoire",
      "value": 0,
      "descricao": "Contém Chamado do Inverno. Magias fixas: não podem ser trocadas. Só pode ser usado pela classe indicada, equipado na mão secundária. Cada conjuração consome um espaço normal do círculo; o livro não concede espaços nem conjurações.",
      "magic_ids": [
        "chamado_inverno"
      ],
      "fixed_magic_ids": true
    },
    {
      "id": "breviario_desnutricao",
      "name": "Breviário: Desnutrição",
      "emoji": "📕",
      "icon": "assets/itens/breviario_sagrado.png",
      "allowed_classes": [
        "cleric"
      ],
      "item_slot": "off_hand",
      "effect": "grimoire",
      "value": 0,
      "descricao": "Contém Desnutrição. Magias fixas: não podem ser trocadas. Só pode ser usado pela classe indicada, equipado na mão secundária. Cada conjuração consome um espaço normal do círculo; o livro não concede espaços nem conjurações.",
      "magic_ids": [
        "desnutricao"
      ],
      "fixed_magic_ids": true
    },
    {
      "id": "breviario_definhar",
      "name": "Breviário: Definhar",
      "emoji": "📕",
      "icon": "assets/itens/breviario_sagrado.png",
      "allowed_classes": [
        "cleric"
      ],
      "item_slot": "off_hand",
      "effect": "grimoire",
      "value": 0,
      "descricao": "Contém Definhar. Magias fixas: não podem ser trocadas. Só pode ser usado pela classe indicada, equipado na mão secundária. Cada conjuração consome um espaço normal do círculo; o livro não concede espaços nem conjurações.",
      "magic_ids": [
        "definhar"
      ],
      "fixed_magic_ids": true
    },
    {
      "id": "breviario_senhor_das_aguas",
      "name": "Breviário: Senhor das Águas",
      "emoji": "📕",
      "icon": "assets/itens/breviario_sagrado.png",
      "allowed_classes": [
        "cleric"
      ],
      "item_slot": "off_hand",
      "effect": "grimoire",
      "value": 0,
      "descricao": "Contém Senhor das Águas. Magias fixas: não podem ser trocadas. Só pode ser usado pela classe indicada, equipado na mão secundária. Cada conjuração consome um espaço normal do círculo; o livro não concede espaços nem conjurações.",
      "magic_ids": [
        "senhor_das_aguas"
      ],
      "fixed_magic_ids": true
    },
    {
      "id": "breviario_manto_escuridao",
      "name": "Breviário: Manto de Escuridão",
      "emoji": "📕",
      "icon": "assets/itens/breviario_sagrado.png",
      "allowed_classes": [
        "cleric"
      ],
      "item_slot": "off_hand",
      "effect": "grimoire",
      "value": 0,
      "descricao": "Contém Manto de Escuridão. Magias fixas: não podem ser trocadas. Só pode ser usado pela classe indicada, equipado na mão secundária. Cada conjuração consome um espaço normal do círculo; o livro não concede espaços nem conjurações.",
      "magic_ids": [
        "manto_escuridao"
      ],
      "fixed_magic_ids": true
    },
    {
      "id": "breviario_criar_alimentos",
      "name": "Breviário: Criar Alimentos",
      "emoji": "📕",
      "icon": "assets/itens/breviario_sagrado.png",
      "allowed_classes": [
        "cleric"
      ],
      "item_slot": "off_hand",
      "effect": "grimoire",
      "value": 0,
      "descricao": "Contém Criar Alimentos. Magias fixas: não podem ser trocadas. Só pode ser usado pela classe indicada, equipado na mão secundária. Cada conjuração consome um espaço normal do círculo; o livro não concede espaços nem conjurações.",
      "magic_ids": [
        "criar_alimentos"
      ],
      "fixed_magic_ids": true
    },
    {
      "id": "breviario_regeneracao_magica",
      "name": "Breviário: Regeneração",
      "emoji": "📕",
      "icon": "assets/itens/breviario_sagrado.png",
      "allowed_classes": [
        "cleric"
      ],
      "item_slot": "off_hand",
      "effect": "grimoire",
      "value": 0,
      "descricao": "Contém Regeneração. Magias fixas: não podem ser trocadas. Só pode ser usado pela classe indicada, equipado na mão secundária. Cada conjuração consome um espaço normal do círculo; o livro não concede espaços nem conjurações.",
      "magic_ids": [
        "regeneracao_magica"
      ],
      "fixed_magic_ids": true
    },
    {
      "id": "breviario_protecao_energia",
      "name": "Breviário: Proteção contra Energia",
      "emoji": "📕",
      "icon": "assets/itens/breviario_sagrado.png",
      "allowed_classes": [
        "cleric"
      ],
      "item_slot": "off_hand",
      "effect": "grimoire",
      "value": 0,
      "descricao": "Contém Proteção contra Energia. Magias fixas: não podem ser trocadas. Só pode ser usado pela classe indicada, equipado na mão secundária. Cada conjuração consome um espaço normal do círculo; o livro não concede espaços nem conjurações.",
      "magic_ids": [
        "protecao_energia"
      ],
      "fixed_magic_ids": true
    },
    {
      "id": "breviario_visao_escuro",
      "name": "Breviário: Visão do Oculto",
      "emoji": "📕",
      "icon": "assets/itens/breviario_sagrado.png",
      "allowed_classes": [
        "cleric"
      ],
      "item_slot": "off_hand",
      "effect": "grimoire",
      "value": 0,
      "descricao": "Contém Visão do Oculto. Magias fixas: não podem ser trocadas. Só pode ser usado pela classe indicada, equipado na mão secundária. Cada conjuração consome um espaço normal do círculo; o livro não concede espaços nem conjurações.",
      "magic_ids": [
        "visao_escuro"
      ],
      "fixed_magic_ids": true
    },
    {
      "id": "breviario_dominar_mente",
      "name": "Breviário: Dominar Mente",
      "emoji": "📕",
      "icon": "assets/itens/breviario_sagrado.png",
      "allowed_classes": [
        "cleric"
      ],
      "item_slot": "off_hand",
      "effect": "grimoire",
      "value": 0,
      "descricao": "Contém Dominar Mente. Magias fixas: não podem ser trocadas. Só pode ser usado pela classe indicada, equipado na mão secundária. Cada conjuração consome um espaço normal do círculo; o livro não concede espaços nem conjurações.",
      "magic_ids": [
        "dominar_mente"
      ],
      "fixed_magic_ids": true
    },
    {
      "id": "breviario_conjurar_elemental",
      "name": "Breviário: Conjurar Elemental",
      "emoji": "📕",
      "icon": "assets/itens/breviario_sagrado.png",
      "allowed_classes": [
        "cleric"
      ],
      "item_slot": "off_hand",
      "effect": "grimoire",
      "value": 0,
      "descricao": "Contém Conjurar Elemental. Magias fixas: não podem ser trocadas. Só pode ser usado pela classe indicada, equipado na mão secundária. Cada conjuração consome um espaço normal do círculo; o livro não concede espaços nem conjurações.",
      "magic_ids": [
        "conjurar_elemental"
      ],
      "fixed_magic_ids": true
    },
    {
      "id": "breviario_raio_divino",
      "name": "Breviário: Raio Divino",
      "emoji": "📕",
      "icon": "assets/itens/breviario_sagrado.png",
      "allowed_classes": [
        "cleric"
      ],
      "item_slot": "off_hand",
      "effect": "grimoire",
      "value": 0,
      "descricao": "Contém Raio Divino. Magias fixas: não podem ser trocadas. Só pode ser usado pela classe indicada, equipado na mão secundária. Cada conjuração consome um espaço normal do círculo; o livro não concede espaços nem conjurações.",
      "magic_ids": [
        "raio_divino"
      ],
      "fixed_magic_ids": true
    },
    {
      "id": "bola_cristal_clarividencia",
      "name": "Bola de Cristal da Clarividência",
      "emoji": "🔮",
      "icon": "assets/itens/bola_cristal_clarividencia.png",
      "item_slot": "off_hand",
      "effect": "crystal_ball_clairvoyance",
      "value": 10,
      "descricao": "Ação principal. Reproduz Clarividência sem consumir espaço de magia. Recarga: 10 rodadas. Mago e Clérigo usam a escala normal; outras classes revelam uma área fixa de 4×4 casas."
    },
    {
      "id": "calice_eter",
      "name": "Cálice de Éter",
      "emoji": "🏆",
      "icon": "assets/itens/calice_eter.png",
      "allowed_classes": [
        "mage",
        "cleric"
      ],
      "item_slot": "bag",
      "effect": "restore_spell_slot",
      "descricao": "Ação bônus. Recupera um espaço gasto de magia de 1º círculo; não ultrapassa o máximo de espaços do herói."
    },
    {
      "id": "ensaio_sobre_a_cegueira",
      "name": "Ensaio sobre a Cegueira",
      "emoji": "☠️",
      "item_slot": "bag",
      "effect": "coat_poison",
      "value": 0,
      "veneno_id": "ensaio_sobre_a_cegueira",
      "descricao": "Fortitude CD 14. Falha: cego por 1d4+2 rodadas, visão 1 quadrado, -5 percepção, -4 ataques e sem ataques à distância. Sucesso: visão -2 quadrados e -3 percepção por 1d4 rodadas; ao final, novo Fortitude CD 14. Falha: cegueira por 1d2 rodadas."
    },
    {
      "id": "anel_garra_negra",
      "name": "Anel da Garra Negra",
      "emoji": "💍",
      "granted_ability": "hero_rogue_esconder_sombras",
      "kind": "ring",
      "item_slot": "ring",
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
      "descricao": "+1 de acerto e +1 de visão. Concede a habilidade Esconder nas Sombras enquanto estiver equipado: ação bônus (🍖-2 💧-1); teste de d20 + Destreza contra a percepção dos monstros que o enxergam. Em sucesso você fica invisível e não pode ser escolhido como alvo, e ainda pode atacar na mesma rodada; manter a invisibilidade custa 🍖-1 💧-1 por turno. Para o Ladino, o primeiro golpe saindo das sombras é um Ataque Furtivo."
    },
    {
      "id": "lamina_do_vento",
      "name": "Lamina do Vento",
      "emoji": "🪓",
      "die": "1d10",
      "stat": "str_",
      "finesse": false,
      "two_handed": false,
      "allowed_classes": [
        "paladin",
        "warrior"
      ],
      "corrosao_resistente": 2,
      "corrosao_niveis_penalidade": 2,
      "material": "metal",
      "extra_attack_on_crit_min_nat": 19,
      "categoria": "cortante",
      "granted_ability": "guild_tecnica_ataque_giratorio",
      "atk_bonus": 1,
      "damage_bonus": 1,
      "extra_damages": [],
      "item_slot": "weapon",
      "effect": "atk",
      "value": 0,
      "descricao": "Lamina do Vento: 1d10 de dano cortante, usando Força. 19 natural: faz um ataque adicional. Concede Ataque Giratório: ação principal, custo de 4 de fome e 4 de sede. Uma única jogada de ataque contra os inimigos nos quatro quadrados ortogonais adjacentes, com dano separado por acerto. Recarga de 10 rodadas quando a técnica é concedida pela arma; se equipada pela Guilda, mantém a recarga da técnica."
    },
    {
      "id": "ferrao_do_brejo",
      "name": "Ferrão do Brejo",
      "emoji": "🗡️",
      "die": "1d6",
      "stat": "dex",
      "finesse": true,
      "two_handed": false,
      "corrosao_resistente": 0,
      "corrosao_niveis_penalidade": 2,
      "material": "metal",
      "categoria": "perfurante",
      "granted_ability": null,
      "atk_bonus": 1,
      "damage_bonus": 0,
      "extra_damages": [],
      "item_slot": "weapon",
      "effect": "atk",
      "value": 0,
      "descricao": "Ferrão do Brejo: 1d6 de dano perfurante, usando Força ou Destreza."
    },
    {
      "id": "olho_de_arveluz",
      "name": "Olho de Arveluz",
      "emoji": "👁️",
      "granted_ability": null,
      "kind": "ring",
      "item_slot": "ring",
      "bonuses": [],
      "descricao": "Uma relíquia pesada do Templo de Alva e Luz. Está quente ao toque."
    }
  ],
  "traps": [
    {
      "tipo": "buraco",
      "nome": "Buraco",
      "icone": "🕳️",
      "cr": 0.1,
      "descricao": "Reflexos dif 10 ou perde o movimento. Permanece ativa.",
      "dificuldade": 10,
      "save": "reflexos",
      "custo_ouro": 0,
      "persiste": true,
      "visivel_apos": true,
      "efeitos": [
        {
          "tipo": "perder_movimento"
        }
      ],
      "precisa_veneno": false
    },
    {
      "tipo": "armadilha_urso",
      "nome": "Armadilha de Urso",
      "icone": "🪤",
      "cr": 0.25,
      "descricao": "1d4 de dano + perde movimento. Some após ativar.",
      "dificuldade": 10,
      "save": "reflexos",
      "custo_ouro": 1,
      "persiste": false,
      "efeitos": [
        {
          "tipo": "dano",
          "valor": "1d4",
          "elemento": "fisico"
        },
        {
          "tipo": "perder_movimento"
        }
      ],
      "precisa_veneno": false
    },
    {
      "tipo": "fosso_estacas",
      "nome": "Fosso com Estacas",
      "icone": "⛏️",
      "cr": 0.35,
      "descricao": "1d6 de dano + perde movimento. Fica visível após ativar.",
      "dificuldade": 10,
      "save": "reflexos",
      "custo_ouro": 2,
      "persiste": true,
      "visivel_apos": true,
      "efeitos": [
        {
          "tipo": "dano",
          "valor": "1d6",
          "elemento": "fisico"
        },
        {
          "tipo": "perder_movimento"
        }
      ],
      "precisa_veneno": false
    },
    {
      "tipo": "rede",
      "nome": "Rede",
      "icone": "🕸️",
      "cr": 0.15,
      "descricao": "Perde a rodada inteira. Some após ativar.",
      "dificuldade": 11,
      "save": "reflexos",
      "custo_ouro": 4,
      "persiste": false,
      "efeitos": [
        {
          "tipo": "perder_rodada"
        }
      ],
      "precisa_veneno": false
    },
    {
      "tipo": "armadilha_incendiaria",
      "nome": "Armadilha Incendiária",
      "icone": "🔥",
      "cr": 0.5,
      "descricao": "Dano de fogo progressivo: 1d6 + 1d4 + 1 em 3 rodadas.",
      "dificuldade": 12,
      "save": "reflexos",
      "custo_ouro": 10,
      "persiste": false,
      "efeitos": [
        {
          "tipo": "dano",
          "valor": "1d6",
          "elemento": "fogo",
          "rodada": 1
        },
        {
          "tipo": "dano",
          "valor": "1d4",
          "elemento": "fogo",
          "rodada": 2
        },
        {
          "tipo": "dano",
          "valor": "1",
          "elemento": "fogo",
          "rodada": 3
        }
      ],
      "precisa_veneno": false
    },
    {
      "tipo": "mina_terrestre",
      "nome": "Mina Terrestre",
      "icone": "💣",
      "cr": 0.75,
      "descricao": "2d6 de dano em área de 1 quadrado. Save reduz à metade.",
      "dificuldade": 12,
      "save": "reflexos",
      "save_reduz": true,
      "custo_ouro": 20,
      "persiste": false,
      "area": 1,
      "efeitos": [
        {
          "tipo": "dano",
          "valor": "2d6",
          "elemento": "explosao",
          "area": true
        }
      ],
      "precisa_veneno": false
    },
    {
      "tipo": "armadilha_sono",
      "nome": "Armadilha do Sono",
      "icone": "🌙",
      "cr": 0.5,
      "descricao": "Vontade CD 14 evita. Na falha, adormece por 1d4 rodadas todos os alvos vivos em um quadrado 3×3 ao redor do gatilho.",
      "dificuldade": 14,
      "save": "vontade",
      "custo_ouro": 0,
      "persiste": false,
      "area": 1,
      "duracao_sono": "1d4",
      "special": "sono",
      "precisa_veneno": false
    },
    {
      "tipo": "fosso_envenenado",
      "nome": "Fosso com Estacas Envenenadas",
      "icone": "☠️",
      "cr": 0.5,
      "descricao": "1d6 de dano + efeito do veneno usado. Fica visível após ativar.",
      "dificuldade": 10,
      "save": "reflexos",
      "custo_ouro": 2,
      "persiste": true,
      "visivel_apos": true,
      "custo_veneno": true,
      "efeitos": [
        {
          "tipo": "dano",
          "valor": "1d6",
          "elemento": "fisico"
        },
        {
          "tipo": "veneno"
        }
      ],
      "precisa_veneno": true
    },
    {
      "tipo": "lamina_escondida",
      "nome": "Lâmina Escondida",
      "icone": "🗡️",
      "cr": 0.55,
      "descricao": "Reflexos CD 15 evita a lâmina. Na falha, sofre 1d8 de dano e o veneno combinado.",
      "dificuldade": 15,
      "save": "reflexos",
      "custo_ouro": 8,
      "persiste": false,
      "permite_veneno": true,
      "efeitos": [
        {
          "tipo": "dano",
          "valor": "1d8",
          "elemento": "fisico"
        },
        {
          "tipo": "veneno"
        }
      ],
      "precisa_veneno": false
    },
    {
      "tipo": "lamina_pendulo",
      "nome": "Lâmina Pêndulo",
      "icone": "🗡️",
      "cr": 0.7,
      "descricao": "Reflexos CD 14 evita a lâmina. Na falha, sofre 2d6 de dano. Após ativar, permanece perigosa por 3 rodadas.",
      "dificuldade": 14,
      "save": "reflexos",
      "custo_ouro": 12,
      "persiste": true,
      "visivel_apos": true,
      "duracao_rodadas": 3,
      "efeitos": [
        {
          "tipo": "dano",
          "valor": "2d6",
          "elemento": "fisico"
        }
      ],
      "precisa_veneno": false
    },
    {
      "tipo": "nuvem_gas",
      "nome": "Nuvem de Gás",
      "icone": "🌫️",
      "cr": 0.4,
      "descricao": "-1d6 CON por 3 rodadas em área. Recalcula HP.",
      "dificuldade": 13,
      "save": "fortitude",
      "custo_ouro": 25,
      "persiste": false,
      "area": 1,
      "efeitos": [
        {
          "tipo": "reduzir_con",
          "valor": "1d6",
          "duracao": 3,
          "area": true
        }
      ],
      "precisa_veneno": false
    },
    {
      "tipo": "camara_gas",
      "nome": "Câmara de Gás",
      "icone": "☠️",
      "cr": 0.9,
      "descricao": "Ao entrar no quadrado, libera gás pela sala. Fortitude CD 13 a cada turno; na falha, sofre 1d6 de dano. Permanece ativa por 1d6+1 rodadas.",
      "dificuldade": 13,
      "save": "fortitude",
      "custo_ouro": 30,
      "dano": "1d6",
      "persiste": false,
      "special": "camara_gas",
      "precisa_veneno": false
    },
    {
      "tipo": "jato_acido",
      "nome": "Jato de Ácido",
      "icone": "🧪",
      "cr": 0.8,
      "descricao": "Reflexos CD 18 evita o jato. Na falha, sofre 2d6 de dano, uma peça equipada sofre 1 nível de corrosão e metade do dano volta na rodada seguinte.",
      "dificuldade": 18,
      "save": "reflexos",
      "custo_ouro": 15,
      "dano": "2d6",
      "persiste": false,
      "special": "jato_acido",
      "precisa_veneno": false
    },
    {
      "tipo": "armadilha_raio_congelante",
      "nome": "Armadilha de Raio Congelante",
      "icone": "❄️",
      "cr": 0.8,
      "descricao": "Dispara um raio congelante: causa 3d4 de dano. Fortitude CD 15 evita a paralisia; na falha, escapa com Força CD 16.",
      "dificuldade": 15,
      "save": "fortitude",
      "custo_ouro": 25,
      "dano": "3d4",
      "persiste": false,
      "special": "raio_congelante",
      "escape_save": "forca",
      "escape_dificuldade": 16,
      "precisa_veneno": false
    },
    {
      "tipo": "teto_esmagador",
      "nome": "Teto Esmagador",
      "icone": "🪨",
      "cr": 1.0,
      "descricao": "Ao ser ativado, o teto desaba sobre toda a sala. Reflexos CD 20 evita; na falha, sofre 4d6 de dano.",
      "dificuldade": 20,
      "save": "reflexos",
      "custo_ouro": 30,
      "dano": "4d6",
      "persiste": false,
      "area_sala": true,
      "special": "teto_esmagador",
      "precisa_veneno": false
    },
    {
      "tipo": "bau_engolidor",
      "nome": "Baú Engolidor",
      "icone": "📦",
      "cr": 1.0,
      "descricao": "Reflexos CD 20 evita. Na falha, fica preso dentro do objeto e só escapa com Força CD 20.",
      "dificuldade": 20,
      "save": "reflexos",
      "custo_ouro": 35,
      "persiste": false,
      "special": "bau_engolidor",
      "escape_save": "forca",
      "escape_dificuldade": 20,
      "apenas_objeto": true,
      "precisa_veneno": false
    },
    {
      "tipo": "guilhotina",
      "nome": "Guilhotina",
      "icone": "🪓",
      "cr": 0.8,
      "descricao": "Reflexos CD 14 evita a lâmina. Na falha, sofre 3d6 de dano.",
      "dificuldade": 14,
      "save": "reflexos",
      "custo_ouro": 18,
      "persiste": false,
      "efeitos": [
        {
          "tipo": "dano",
          "valor": "3d6",
          "elemento": "fisico"
        }
      ],
      "precisa_veneno": false
    },
    {
      "tipo": "fosso",
      "nome": "Fosso",
      "icone": "🕳️",
      "cr": 0.45,
      "descricao": "Reflexos CD 15 evita. Na falha, sofre 1d6 de dano, perde o movimento e a próxima rodada; fica oculto e protegido enquanto estiver no fosso.",
      "dificuldade": 15,
      "save": "reflexos",
      "custo_ouro": 8,
      "dano": "1d6",
      "persiste": false,
      "special": "fosso",
      "precisa_veneno": false
    },
    {
      "tipo": "armadilha_teletransporte",
      "nome": "Armadilha de Teletransporte",
      "icone": "🌀",
      "cr": 0.4,
      "descricao": "Vontade CD 12 ou é teleportado para a saída configurada.",
      "dificuldade": 12,
      "save": "vontade",
      "persiste": false,
      "special": "teletransporte",
      "precisa_veneno": false
    },
    {
      "tipo": "armadilha_dardos_envenenados",
      "nome": "Armadilha de Dardos Envenenados",
      "icone": "🎯",
      "cr": 0.4,
      "descricao": "Sofre 1d4 perfurante e testa Fortitude contra o veneno escolhido.",
      "dificuldade": 0,
      "save": "fortitude",
      "dano": "1d4",
      "persiste": false,
      "special": "dardos_envenenados",
      "precisa_veneno": true
    },
    {
      "tipo": "armadilha_maldicao",
      "nome": "Armadilha de Maldição",
      "icone": "☠️",
      "cr": 0.75,
      "descricao": "Vontade CD configurada ou recebe uma maldição específica ou aleatória.",
      "dificuldade": 13,
      "save": "vontade",
      "persiste": false,
      "special": "maldicao",
      "precisa_veneno": false
    },
    {
      "tipo": "chao_illusorio",
      "nome": "Chão Ilusório",
      "icone": "🌀",
      "cr": 0.8,
      "descricao": "Reflexos CD 14 para atravessar sem cair. Na falha, a tábua cede e a criatura cai no piso abaixo; o trecho da ponte desaba.",
      "dificuldade": 14,
      "save": "reflexos",
      "custo_ouro": 0,
      "persiste": true,
      "visivel_apos": true,
      "special": "chao_illusorio",
      "precisa_veneno": false
    }
  ],
  "venoms": [
    {
      "id": "veneno_aranha_sombria",
      "name": "Veneno da Aranha Sombria"
    },
    {
      "id": "veneno_escorpiao_pedra",
      "name": "Veneno do Escorpião Pedra"
    },
    {
      "id": "veneno_escorpiao_aprimorado",
      "name": "Veneno Aprimorado do Escorpião Gigante"
    },
    {
      "id": "veneno_cobra_cuspidora",
      "name": "Veneno de Cobra Cuspidora"
    },
    {
      "id": "veneno_basilisco",
      "name": "Peçonha do Basilisco"
    },
    {
      "id": "veneno_medusa",
      "name": "Veneno da Medusa"
    },
    {
      "id": "veneno_polvo_abissal",
      "name": "Tinta do Polvo Abissal"
    },
    {
      "id": "veneno_agonia_sufocante",
      "name": "Agonia Sufocante"
    },
    {
      "id": "veneno_fungo_acre",
      "name": "Fungo Acre"
    },
    {
      "id": "veneno_dor_escarlate",
      "name": "Dor Escarlate"
    },
    {
      "id": "veneno_ardonia_negra",
      "name": "Ardonia Negra"
    },
    {
      "id": "ensaio_sobre_a_cegueira",
      "name": "Ensaio sobre a Cegueira"
    }
  ],
  "curses": [
    {
      "id": "maos_tremulas",
      "name": "Mãos Trêmulas",
      "category": "leve",
      "description": "-2 em ataques",
      "progressive": false
    },
    {
      "id": "olhos_escuridao",
      "name": "Olhos da Escuridão",
      "category": "leve",
      "description": "-2 alcance de visão",
      "progressive": false
    },
    {
      "id": "passos_pesados",
      "name": "Passos Pesados",
      "category": "leve",
      "description": "mover custa +1 sede",
      "progressive": false
    },
    {
      "id": "lamina_enferrujada",
      "name": "Lâmina Enferrujada",
      "category": "leve",
      "description": "-2 dano físico",
      "progressive": false
    },
    {
      "id": "fraqueza_arcana",
      "name": "Fraqueza Arcana",
      "category": "leve",
      "description": "magias causam metade do dano",
      "progressive": false
    },
    {
      "id": "fortuna_roubada",
      "name": "Fortuna Roubada",
      "category": "leve",
      "description": "recebe metade do ouro",
      "progressive": false
    },
    {
      "id": "azar_sobrenatural",
      "name": "Azar Sobrenatural",
      "category": "leve",
      "description": "primeiro 20 natural não crita",
      "progressive": false
    },
    {
      "id": "marca_cacador",
      "name": "Marca do Caçador",
      "category": "leve",
      "description": "inimigos recebem +1 contra você",
      "progressive": false
    },
    {
      "id": "corpo_exausto",
      "name": "Corpo Exausto",
      "category": "media",
      "description": "ações custam +1 fome e sede",
      "progressive": false
    },
    {
      "id": "carne_fragil",
      "name": "Carne Frágil",
      "category": "media",
      "description": "+2 dano recebido",
      "progressive": false
    },
    {
      "id": "sangramento_profano",
      "name": "Sangramento Profano",
      "category": "media",
      "description": "1 dano no início do turno após sofrer dano",
      "progressive": false
    },
    {
      "id": "correntes_invisiveis",
      "name": "Correntes Invisíveis",
      "category": "media",
      "description": "-3 movimento",
      "progressive": false
    },
    {
      "id": "dor_constante",
      "name": "Dor Constante",
      "category": "media",
      "description": "ações causam 1 dano",
      "progressive": false
    },
    {
      "id": "alma_quebrada",
      "name": "Alma Quebrada",
      "category": "media",
      "description": "não recebe bônus de aliados",
      "progressive": false
    },
    {
      "id": "aura_profana",
      "name": "Aura Profana",
      "category": "media",
      "description": "aliados adjacentes: -1 ataque",
      "progressive": false
    },
    {
      "id": "maldicao_ferrugem",
      "name": "Maldição da Ferrugem",
      "category": "media",
      "description": "equipamento degrada após combate",
      "progressive": false
    },
    {
      "id": "fome_eterna",
      "name": "Fome Eterna",
      "category": "grave",
      "description": "consumo sobrenatural de fome",
      "progressive": true
    },
    {
      "id": "sede_infinita",
      "name": "Sede Infinita",
      "category": "grave",
      "description": "consumo sobrenatural de sede",
      "progressive": true
    },
    {
      "id": "tocado_morte",
      "name": "Tocado pela Morte",
      "category": "grave",
      "description": "recuperação cada vez menos eficaz",
      "progressive": true
    },
    {
      "id": "licantropia",
      "name": "Licantropia",
      "category": "grave",
      "description": "transformação bestial",
      "progressive": true
    },
    {
      "id": "silencio_deuses",
      "name": "Silêncio dos Deuses",
      "category": "grave",
      "description": "não lança magias",
      "progressive": false
    },
    {
      "id": "voz_quebrada",
      "name": "Voz Quebrada",
      "category": "grave",
      "description": "bardo não usa Canções",
      "progressive": false
    },
    {
      "id": "espirito_covarde",
      "name": "Espírito Covarde",
      "category": "grave",
      "description": "-2 Vontade; falha contra medo",
      "progressive": false
    },
    {
      "id": "eco_morte",
      "name": "Eco da Morte",
      "category": "grave",
      "description": "aliado morto causa 10 dano",
      "progressive": false
    },
    {
      "id": "corrupcao_crescente",
      "name": "Corrupção Crescente",
      "category": "grave",
      "description": "gera doenças e maldições",
      "progressive": true
    }
  ],
  "decorations": [
    {
      "type": "grade_esgoto",
      "nome": "Grade de esgoto",
      "emoji": "🕳️",
      "size": [
        1,
        1
      ],
      "gira": false,
      "alto": false,
      "pisavel": true,
      "loot_capaz": false,
      "special": "sewer_hatch",
      "image": "grade_esgoto.png"
    },
    {
      "type": "cama",
      "nome": "Cama",
      "emoji": "🛏️",
      "size": [
        1,
        2
      ],
      "gira": true,
      "alto": false,
      "pisavel": false,
      "loot_capaz": true,
      "special": null,
      "image": null
    },
    {
      "type": "lareira",
      "nome": "Lareira",
      "emoji": "🪵",
      "size": [
        1,
        2
      ],
      "gira": true,
      "alto": true,
      "pisavel": false,
      "loot_capaz": true,
      "special": null,
      "image": null
    },
    {
      "type": "fonte",
      "nome": "Fonte",
      "emoji": "⛲",
      "size": [
        2,
        2
      ],
      "gira": false,
      "alto": false,
      "pisavel": false,
      "loot_capaz": true,
      "special": "fountain",
      "image": null
    },
    {
      "type": "poco_balde",
      "nome": "Poço com balde",
      "emoji": "🪣",
      "size": [
        2,
        2
      ],
      "gira": false,
      "alto": true,
      "pisavel": false,
      "loot_capaz": false,
      "special": "fountain",
      "image": "poco_balde.png",
      "charges": 10
    },
    {
      "type": "cerca_reta",
      "nome": "Cerca de madeira reta",
      "emoji": "🪵",
      "size": [
        1,
        1
      ],
      "gira": true,
      "alto": true,
      "pisavel": false,
      "loot_capaz": false,
      "special": null,
      "image": "cerca_reta.png"
    },
    {
      "type": "cerca_curva",
      "nome": "Cerca de madeira curva",
      "emoji": "🪵",
      "size": [
        1,
        1
      ],
      "gira": true,
      "alto": true,
      "pisavel": false,
      "loot_capaz": false,
      "special": null,
      "image": "cerca_curva.png"
    },
    {
      "type": "cerca_quebrada",
      "nome": "Cerca de madeira quebrada",
      "emoji": "🪵",
      "size": [
        1,
        1
      ],
      "gira": true,
      "alto": false,
      "pisavel": true,
      "loot_capaz": false,
      "special": null,
      "image": "cerca_quebrada.png"
    },
    {
      "type": "porteira_aberta",
      "nome": "Porteira aberta",
      "emoji": "🚪",
      "size": [
        1,
        1
      ],
      "gira": true,
      "alto": false,
      "pisavel": true,
      "loot_capaz": false,
      "special": null,
      "image": "porteira_aberta.png"
    },
    {
      "type": "porteira_fechada",
      "nome": "Porteira fechada",
      "emoji": "🚪",
      "size": [
        1,
        1
      ],
      "gira": true,
      "alto": true,
      "pisavel": false,
      "loot_capaz": false,
      "special": null,
      "image": "porteira_fechada.png"
    },
    {
      "type": "celeiro_medieval",
      "nome": "Celeiro medieval",
      "emoji": "🏚️",
      "size": [
        4,
        4
      ],
      "gira": true,
      "alto": true,
      "pisavel": false,
      "loot_capaz": false,
      "special": null,
      "image": "celeiro_medieval.png"
    },
    {
      "type": "mansao_medieval",
      "nome": "Mansão medieval",
      "emoji": "🏰",
      "size": [
        4,
        4
      ],
      "gira": true,
      "alto": true,
      "pisavel": false,
      "loot_capaz": false,
      "special": null,
      "image": "mansao_medieval.png"
    },
    {
      "type": "galinheiro",
      "nome": "Galinheiro com ninhos e ovos",
      "emoji": "🐔",
      "size": [
        2,
        2
      ],
      "gira": true,
      "alto": true,
      "pisavel": false,
      "loot_capaz": false,
      "special": null,
      "image": "galinheiro.png"
    },
    {
      "type": "cabana_rustica",
      "nome": "Cabana rústica de fazenda",
      "emoji": "🛖",
      "size": [
        3,
        3
      ],
      "gira": true,
      "alto": true,
      "pisavel": false,
      "loot_capaz": false,
      "special": null,
      "image": "cabana_rustica.png"
    },
    {
      "type": "choupana_palha_escura",
      "nome": "Choupana de palha escura",
      "emoji": "🛖",
      "size": [
        3,
        3
      ],
      "gira": true,
      "alto": true,
      "pisavel": false,
      "loot_capaz": false,
      "special": null,
      "image": "choupana_palha_escura.png"
    },
    {
      "type": "cabana_palha_velha",
      "nome": "Cabana de palha velha",
      "emoji": "🛖",
      "size": [
        3,
        3
      ],
      "gira": true,
      "alto": true,
      "pisavel": false,
      "loot_capaz": false,
      "special": null,
      "image": "cabana_palha_velha.png"
    },
    {
      "type": "lago_patos",
      "nome": "Lago com patos",
      "emoji": "🦆",
      "size": [
        3,
        3
      ],
      "gira": false,
      "alto": false,
      "pisavel": false,
      "loot_capaz": false,
      "special": null,
      "image": "lago_patos.png"
    },
    {
      "type": "cocho",
      "nome": "Cocho de madeira",
      "emoji": "🪵",
      "size": [
        2,
        1
      ],
      "gira": true,
      "alto": false,
      "pisavel": false,
      "loot_capaz": false,
      "special": null,
      "image": "cocho.png"
    },
    {
      "type": "barco_medieval",
      "nome": "Barco medieval",
      "emoji": "🛶",
      "size": [
        2,
        1
      ],
      "gira": true,
      "alto": false,
      "pisavel": false,
      "loot_capaz": false,
      "special": null,
      "image": "barco_medieval.png"
    },
    {
      "type": "navio_medieval",
      "nome": "Navio medieval",
      "emoji": "⛵",
      "size": [
        3,
        2
      ],
      "gira": true,
      "alto": true,
      "pisavel": false,
      "loot_capaz": false,
      "special": null,
      "image": "navio_medieval.png"
    },
    {
      "type": "barraca_mercador",
      "nome": "Barraca de mercador",
      "emoji": "🏮",
      "size": [
        2,
        2
      ],
      "gira": true,
      "alto": true,
      "pisavel": false,
      "loot_capaz": false,
      "special": null,
      "image": "barraca_mercador.png"
    },
    {
      "type": "cestos_feira",
      "nome": "Cestos de frutas e pães",
      "emoji": "🧺",
      "size": [
        1,
        1
      ],
      "gira": true,
      "alto": false,
      "pisavel": false,
      "loot_capaz": false,
      "special": null,
      "image": "cestos_feira.png"
    },
    {
      "type": "banca_flores",
      "nome": "Banca de flores",
      "emoji": "💐",
      "size": [
        1,
        1
      ],
      "gira": true,
      "alto": true,
      "pisavel": false,
      "loot_capaz": false,
      "special": null,
      "image": "banca_flores.png"
    },
    {
      "type": "saco_grao",
      "nome": "Saco de grãos",
      "emoji": "🌾",
      "size": [
        1,
        1
      ],
      "gira": false,
      "alto": false,
      "pisavel": false,
      "loot_capaz": true,
      "special": null,
      "image": "saco_grao.png"
    },
    {
      "type": "caixa_ferramentas",
      "nome": "Caixa de ferramentas",
      "emoji": "🧰",
      "size": [
        1,
        1
      ],
      "gira": true,
      "alto": false,
      "pisavel": false,
      "loot_capaz": true,
      "special": null,
      "image": "caixa_ferramentas.png"
    },
    {
      "type": "ancinho",
      "nome": "Ancinho",
      "emoji": "🛠️",
      "size": [
        1,
        1
      ],
      "gira": true,
      "alto": true,
      "pisavel": false,
      "loot_capaz": false,
      "special": null,
      "image": "ancinho.png"
    },
    {
      "type": "forcado",
      "nome": "Forcado",
      "emoji": "🛠️",
      "size": [
        1,
        1
      ],
      "gira": true,
      "alto": true,
      "pisavel": false,
      "loot_capaz": false,
      "special": null,
      "image": "forcado.png"
    },
    {
      "type": "balde_agua_chao",
      "nome": "Balde com água",
      "emoji": "🪣",
      "size": [
        1,
        1
      ],
      "gira": true,
      "alto": false,
      "pisavel": false,
      "loot_capaz": false,
      "special": null,
      "image": "balde_agua_chao.png"
    },
    {
      "type": "placa",
      "nome": "Placa",
      "emoji": "🪧",
      "size": [
        1,
        1
      ],
      "gira": false,
      "alto": false,
      "pisavel": true,
      "loot_capaz": false,
      "special": "plaque",
      "image": "placa_fincada.png"
    },
    {
      "type": "fogueira",
      "nome": "Fogueira",
      "emoji": "🔥",
      "size": [
        1,
        1
      ],
      "gira": false,
      "alto": false,
      "pisavel": true,
      "loot_capaz": false,
      "special": "campfire",
      "image": null
    },
    {
      "type": "pira_chamas",
      "nome": "Pira de chamas",
      "emoji": "🔥",
      "size": [
        1,
        1
      ],
      "gira": true,
      "alto": true,
      "pisavel": false,
      "loot_capaz": false,
      "special": null,
      "image": "pira_chamas.png"
    },
    {
      "type": "chama_viva",
      "nome": "Chama viva",
      "emoji": "🔥",
      "size": [
        1,
        1
      ],
      "gira": false,
      "alto": false,
      "pisavel": true,
      "loot_capaz": false,
      "special": "living_flame",
      "image": null
    },
    {
      "type": "tumba",
      "nome": "Tumba",
      "emoji": "⚰️",
      "size": [
        1,
        2
      ],
      "gira": true,
      "alto": false,
      "pisavel": false,
      "loot_capaz": true,
      "special": null,
      "image": null
    },
    {
      "type": "tumba_lapide",
      "nome": "Tumba com lápide",
      "emoji": "⚰️",
      "size": [
        1,
        2
      ],
      "gira": true,
      "alto": true,
      "pisavel": false,
      "loot_capaz": false,
      "special": null,
      "image": "tumba_lapide.png"
    },
    {
      "type": "lapide",
      "nome": "Lápide",
      "emoji": "🪦",
      "size": [
        1,
        1
      ],
      "gira": false,
      "alto": false,
      "pisavel": false,
      "loot_capaz": false,
      "special": null,
      "image": "lapide.png"
    },
    {
      "type": "cripta",
      "nome": "Cripta",
      "emoji": "⚰️",
      "size": [
        2,
        2
      ],
      "gira": true,
      "alto": true,
      "pisavel": false,
      "loot_capaz": false,
      "special": null,
      "image": "cripta.png"
    },
    {
      "type": "fonte_de_parede",
      "nome": "Fonte de parede",
      "emoji": "⛲",
      "size": [
        1,
        1
      ],
      "gira": true,
      "alto": true,
      "pisavel": false,
      "loot_capaz": false,
      "special": "fountain",
      "image": "fonte_de_parede.png",
      "charges": 2
    },
    {
      "type": "armadura",
      "nome": "Armadura",
      "emoji": "🛡️",
      "size": [
        1,
        1
      ],
      "gira": true,
      "alto": true,
      "pisavel": false,
      "loot_capaz": false,
      "special": null,
      "image": "armadura.png"
    },
    {
      "type": "mesa_cadeiras",
      "nome": "Mesa com cadeiras",
      "emoji": "🪑",
      "size": [
        1,
        2
      ],
      "gira": true,
      "alto": false,
      "pisavel": false,
      "loot_capaz": true,
      "special": null,
      "image": null
    },
    {
      "type": "poste_iluminacao",
      "nome": "Poste de iluminação",
      "emoji": "🏮",
      "size": [
        1,
        1
      ],
      "gira": true,
      "alto": true,
      "pisavel": false,
      "loot_capaz": false,
      "special": null,
      "image": "poste_iluminacao.png"
    },
    {
      "type": "sofa_luxo",
      "nome": "Sofá de luxo",
      "emoji": "🛋️",
      "size": [
        1,
        2
      ],
      "gira": true,
      "alto": true,
      "pisavel": false,
      "loot_capaz": false,
      "special": null,
      "image": "sofa_luxo.png"
    },
    {
      "type": "poltrona_luxo",
      "nome": "Poltrona estofada",
      "emoji": "🪑",
      "size": [
        1,
        2
      ],
      "gira": true,
      "alto": true,
      "pisavel": false,
      "loot_capaz": false,
      "special": null,
      "image": "poltrona_luxo.png"
    },
    {
      "type": "escadaria_luxuosa",
      "nome": "Escadaria luxuosa",
      "emoji": "🏛️",
      "size": [
        4,
        4
      ],
      "gira": true,
      "alto": true,
      "pisavel": false,
      "loot_capaz": false,
      "special": null,
      "image": "escadaria_luxuosa.png"
    },
    {
      "type": "mesa_banquete_luxo",
      "nome": "Mesa de banquete luxuosa",
      "emoji": "🍷",
      "size": [
        2,
        3
      ],
      "gira": true,
      "alto": true,
      "pisavel": false,
      "loot_capaz": true,
      "special": null,
      "image": "mesa_banquete_luxo.png"
    },
    {
      "type": "estante",
      "nome": "Estante",
      "emoji": "🗄️",
      "size": [
        1,
        2
      ],
      "gira": true,
      "alto": true,
      "pisavel": false,
      "loot_capaz": true,
      "special": null,
      "image": "estante_armas_cranios.png"
    },
    {
      "type": "carroca",
      "nome": "Carroça",
      "emoji": "🛒",
      "size": [
        2,
        2
      ],
      "gira": true,
      "alto": true,
      "pisavel": false,
      "loot_capaz": true,
      "special": null,
      "image": "carroca.png"
    },
    {
      "type": "carrinho_entregas",
      "nome": "Carrinho de entregas",
      "emoji": "🛒",
      "size": [
        1,
        2
      ],
      "gira": true,
      "alto": true,
      "pisavel": false,
      "loot_capaz": false,
      "special": null,
      "image": "carrinho_entregas.png"
    },
    {
      "type": "coluna",
      "nome": "Coluna de pedra",
      "emoji": "🏛️",
      "size": [
        1,
        1
      ],
      "gira": false,
      "alto": true,
      "pisavel": false,
      "loot_capaz": true,
      "special": null,
      "image": null
    },
    {
      "type": "barril",
      "nome": "Barril",
      "emoji": "🛢️",
      "size": [
        1,
        1
      ],
      "gira": false,
      "alto": false,
      "pisavel": false,
      "loot_capaz": true,
      "special": null,
      "image": null
    },
    {
      "type": "barril_destilado",
      "nome": "Barril de Destilado",
      "emoji": "🍶",
      "size": [
        1,
        1
      ],
      "gira": false,
      "alto": false,
      "pisavel": false,
      "loot_capaz": true,
      "special": null,
      "image": "barril.png"
    },
    {
      "type": "barril_piche",
      "nome": "Barril de Piche",
      "emoji": "🛢️",
      "size": [
        1,
        1
      ],
      "gira": false,
      "alto": false,
      "pisavel": false,
      "loot_capaz": false,
      "special": null,
      "image": "barril_piche.png"
    },
    {
      "type": "barril_polvora",
      "nome": "Barril de Pólvora",
      "emoji": "💣",
      "size": [
        1,
        1
      ],
      "gira": false,
      "alto": false,
      "pisavel": false,
      "loot_capaz": false,
      "special": null,
      "image": "barril_polvora.png"
    },
    {
      "type": "barril_cerveja",
      "nome": "Barril de cerveja",
      "emoji": "🍺",
      "size": [
        1,
        1
      ],
      "gira": false,
      "alto": false,
      "pisavel": false,
      "loot_capaz": true,
      "special": null,
      "image": "barril_cerveja.png"
    },
    {
      "type": "arca_tesouros",
      "nome": "Arca de tesouros",
      "emoji": "💰",
      "size": [
        1,
        1
      ],
      "gira": false,
      "alto": false,
      "pisavel": false,
      "loot_capaz": true,
      "special": null,
      "image": null
    },
    {
      "type": "cama_casal",
      "nome": "Cama de casal",
      "emoji": "🛌",
      "size": [
        2,
        2
      ],
      "gira": true,
      "alto": false,
      "pisavel": false,
      "loot_capaz": true,
      "special": null,
      "image": null
    },
    {
      "type": "estante_livros",
      "nome": "Estante de livros",
      "emoji": "📚",
      "size": [
        1,
        2
      ],
      "gira": true,
      "alto": true,
      "pisavel": false,
      "loot_capaz": true,
      "special": null,
      "image": null
    },
    {
      "type": "altar",
      "nome": "Altar ritualístico",
      "emoji": "🛐",
      "size": [
        2,
        2
      ],
      "gira": true,
      "alto": false,
      "pisavel": false,
      "loot_capaz": true,
      "special": null,
      "image": null
    },
    {
      "type": "trono",
      "nome": "Trono de rei",
      "emoji": "👑",
      "size": [
        1,
        1
      ],
      "gira": true,
      "alto": false,
      "pisavel": false,
      "loot_capaz": true,
      "special": null,
      "image": null
    },
    {
      "type": "gaiola",
      "nome": "Gaiola com esqueleto",
      "emoji": "⛓️",
      "size": [
        1,
        1
      ],
      "gira": false,
      "alto": false,
      "pisavel": false,
      "loot_capaz": true,
      "special": null,
      "image": null
    },
    {
      "type": "prisao",
      "nome": "Prisão",
      "emoji": "⛓️",
      "size": [
        2,
        2
      ],
      "gira": true,
      "alto": true,
      "pisavel": false,
      "loot_capaz": false,
      "special": null,
      "image": null
    },
    {
      "type": "grades_prisao",
      "nome": "Grades de prisão",
      "emoji": "🚧",
      "size": [
        1,
        1
      ],
      "gira": true,
      "alto": false,
      "pisavel": false,
      "loot_capaz": true,
      "special": null,
      "image": "grades_prisao.png"
    },
    {
      "type": "estante_armas",
      "nome": "Estante de armas",
      "emoji": "⚔️",
      "size": [
        1,
        2
      ],
      "gira": true,
      "alto": true,
      "pisavel": false,
      "loot_capaz": true,
      "special": null,
      "image": null
    },
    {
      "type": "mesa_tortura",
      "nome": "Mesa de tortura",
      "emoji": "🔪",
      "size": [
        1,
        2
      ],
      "gira": true,
      "alto": false,
      "pisavel": false,
      "loot_capaz": false,
      "special": null,
      "image": "mesa_tortura.png"
    },
    {
      "type": "mesa_quimica",
      "nome": "Mesa de química",
      "emoji": "🧪",
      "size": [
        1,
        2
      ],
      "gira": true,
      "alto": false,
      "pisavel": false,
      "loot_capaz": true,
      "special": null,
      "image": null
    },
    {
      "type": "arvore",
      "nome": "Árvore",
      "emoji": "🌳",
      "size": [
        1,
        1
      ],
      "gira": false,
      "alto": true,
      "pisavel": false,
      "loot_capaz": true,
      "special": null,
      "image": null
    },
    {
      "type": "arvore_grande",
      "nome": "Árvore grande",
      "emoji": "🌲",
      "size": [
        2,
        2
      ],
      "gira": false,
      "alto": true,
      "pisavel": false,
      "loot_capaz": true,
      "special": null,
      "image": null
    },
    {
      "type": "arvore_seca",
      "nome": "Árvore seca",
      "emoji": "🪵",
      "size": [
        1,
        1
      ],
      "gira": false,
      "alto": true,
      "pisavel": false,
      "loot_capaz": true,
      "special": null,
      "image": "arvore_seca.png"
    },
    {
      "type": "caverna",
      "nome": "Caverna",
      "emoji": "🕳️",
      "size": [
        2,
        2
      ],
      "gira": true,
      "alto": true,
      "pisavel": false,
      "loot_capaz": false,
      "special": null,
      "image": "caverna.png"
    },
    {
      "type": "casa",
      "nome": "Casa",
      "emoji": "🏠",
      "size": [
        3,
        3
      ],
      "gira": true,
      "alto": true,
      "pisavel": false,
      "loot_capaz": false,
      "special": null,
      "image": "casa.png"
    },
    {
      "type": "brasa_chao",
      "nome": "Brasa no chão",
      "emoji": "🔥",
      "size": [
        1,
        1
      ],
      "gira": false,
      "alto": false,
      "pisavel": true,
      "loot_capaz": false,
      "special": "floor_ember",
      "image": "brasa_chao.png"
    },
    {
      "type": "caldeirao",
      "nome": "Caldeirão",
      "emoji": "⚗️",
      "size": [
        1,
        1
      ],
      "gira": true,
      "alto": false,
      "pisavel": false,
      "loot_capaz": false,
      "special": null,
      "image": null
    },
    {
      "type": "chao",
      "nome": "Chão (grama)",
      "emoji": "🌿",
      "size": [
        1,
        1
      ],
      "gira": false,
      "alto": false,
      "pisavel": true,
      "loot_capaz": false,
      "special": "floor",
      "image": null
    },
    {
      "type": "caminho_pedras_terra",
      "nome": "Caminho de pedra na terra",
      "emoji": "🪨",
      "size": [
        1,
        1
      ],
      "gira": false,
      "alto": false,
      "pisavel": true,
      "loot_capaz": false,
      "special": "floor",
      "image": "caminho_pedras_terra.png"
    },
    {
      "type": "brasao_leao",
      "nome": "Brasão do Leão",
      "emoji": "🦁",
      "size": [
        1,
        1
      ],
      "gira": true,
      "alto": false,
      "pisavel": true,
      "loot_capaz": false,
      "special": "wall",
      "image": "brasao_leao.png"
    },
    {
      "type": "cortina_vermelha",
      "nome": "Cortina vermelha",
      "emoji": "🔴",
      "size": [
        1,
        1
      ],
      "gira": true,
      "alto": false,
      "pisavel": true,
      "loot_capaz": false,
      "special": "wall",
      "image": "cortina_vermelha.png"
    },
    {
      "type": "cortina_branca",
      "nome": "Cortina branca",
      "emoji": "⚪",
      "size": [
        1,
        1
      ],
      "gira": true,
      "alto": false,
      "pisavel": true,
      "loot_capaz": false,
      "special": "wall",
      "image": "cortina_branca.png"
    },
    {
      "type": "tocha_parede",
      "nome": "Tocha de parede",
      "emoji": "🔥",
      "size": [
        1,
        1
      ],
      "gira": true,
      "alto": false,
      "pisavel": true,
      "loot_capaz": false,
      "special": "wall",
      "image": "tocha_parede.png"
    },
    {
      "type": "gruta_parede",
      "nome": "Gruta na parede",
      "emoji": "🪨",
      "size": [
        1,
        1
      ],
      "gira": true,
      "alto": false,
      "pisavel": true,
      "loot_capaz": false,
      "special": "wall",
      "image": "gruta_parede.png"
    },
    {
      "type": "braseiro_parede",
      "nome": "Braseiro de parede",
      "emoji": "🔥",
      "size": [
        1,
        1
      ],
      "gira": true,
      "alto": false,
      "pisavel": true,
      "loot_capaz": false,
      "special": "wall",
      "image": "braseiro_parede.png"
    },
    {
      "type": "vitral_templo",
      "nome": "Vitral de templo",
      "emoji": "🪟",
      "size": [
        1,
        1
      ],
      "gira": true,
      "alto": false,
      "pisavel": true,
      "loot_capaz": false,
      "special": "wall",
      "image": "vitral_templo.png"
    },
    {
      "type": "espelho_dourado",
      "nome": "Espelho dourado",
      "emoji": "🪞",
      "size": [
        1,
        1
      ],
      "gira": true,
      "alto": false,
      "pisavel": true,
      "loot_capaz": false,
      "special": "wall",
      "image": "espelho_dourado.png"
    },
    {
      "type": "templo_alva_e_luz",
      "nome": "Templo de Alva e Luz",
      "emoji": "⛪",
      "size": [
        6,
        6
      ],
      "gira": true,
      "alto": true,
      "pisavel": false,
      "loot_capaz": false,
      "special": null,
      "image": "templo_alva_e_luz.png"
    },
    {
      "type": "igreja_corvin",
      "nome": "Igreja de Corvin",
      "emoji": "⛪",
      "size": [
        3,
        3
      ],
      "gira": true,
      "alto": true,
      "pisavel": false,
      "loot_capaz": false,
      "special": null,
      "image": "igreja_corvin.png"
    },
    {
      "type": "quartel_medieval",
      "nome": "Quartel medieval",
      "emoji": "🏰",
      "size": [
        3,
        3
      ],
      "gira": true,
      "alto": true,
      "pisavel": false,
      "loot_capaz": false,
      "special": null,
      "image": "quartel_medieval.png"
    },
    {
      "type": "torre_alva_e_luz",
      "nome": "Torre de Alva e Luz",
      "emoji": "🗼",
      "size": [
        2,
        2
      ],
      "gira": true,
      "alto": true,
      "pisavel": false,
      "loot_capaz": false,
      "special": null,
      "image": "torre_alva_e_luz_v2.png"
    },
    {
      "type": "sino_ritualistico",
      "nome": "Sino ritualístico",
      "emoji": "🔔",
      "size": [
        1,
        1
      ],
      "gira": true,
      "alto": false,
      "pisavel": false,
      "loot_capaz": false,
      "special": null,
      "image": "sino_ritualistico.png"
    },
    {
      "type": "sino_anuncio",
      "nome": "Sino de anúncio",
      "emoji": "🔔",
      "size": [
        1,
        1
      ],
      "gira": true,
      "alto": true,
      "pisavel": false,
      "loot_capaz": false,
      "special": null,
      "image": "sino_anuncio.png"
    },
    {
      "type": "estatua_divindade",
      "nome": "Estátua de divindade",
      "emoji": "🛐",
      "size": [
        1,
        1
      ],
      "gira": true,
      "alto": true,
      "pisavel": false,
      "loot_capaz": false,
      "special": null,
      "image": "estatua_divindade.png"
    },
    {
      "type": "gargula_pedra",
      "nome": "Gárgula de pedra",
      "emoji": "👹",
      "size": [
        1,
        1
      ],
      "gira": true,
      "alto": false,
      "pisavel": true,
      "loot_capaz": false,
      "special": "wall",
      "image": "gargula_pedra.png"
    },
    {
      "type": "monte_ossos",
      "nome": "Monte de ossos",
      "emoji": "🦴",
      "size": [
        1,
        1
      ],
      "gira": true,
      "alto": false,
      "pisavel": true,
      "loot_capaz": false,
      "special": null,
      "image": "monte_ossos.png"
    },
    {
      "type": "monte_feno",
      "nome": "Monte de feno",
      "emoji": "🌾",
      "size": [
        1,
        1
      ],
      "gira": true,
      "alto": false,
      "pisavel": false,
      "loot_capaz": false,
      "special": null,
      "image": null
    },
    {
      "type": "chao_palha",
      "nome": "Chão de Palha",
      "emoji": "🌾",
      "size": [
        1,
        1
      ],
      "gira": false,
      "alto": false,
      "pisavel": true,
      "loot_capaz": false,
      "special": null,
      "image": "chao_palha.png"
    },
    {
      "type": "espantalho",
      "nome": "Espantalho",
      "emoji": "🧑‍🌾",
      "size": [
        1,
        1
      ],
      "gira": true,
      "alto": true,
      "pisavel": false,
      "loot_capaz": false,
      "special": null,
      "image": "espantalho.png"
    },
    {
      "type": "carroca_feno",
      "nome": "Carroça com feno",
      "emoji": "🔥",
      "size": [
        2,
        2
      ],
      "gira": true,
      "alto": true,
      "pisavel": false,
      "loot_capaz": false,
      "special": null,
      "image": "carroca_feno.png"
    },
    {
      "type": "bola_corrente",
      "nome": "Bola de ferro com corrente",
      "emoji": "⛓️",
      "size": [
        1,
        1
      ],
      "gira": true,
      "alto": false,
      "pisavel": false,
      "loot_capaz": false,
      "special": null,
      "image": "bola_corrente.png"
    },
    {
      "type": "grilhoes_parede",
      "nome": "Grilhões de parede",
      "emoji": "⛓️",
      "size": [
        1,
        1
      ],
      "gira": true,
      "alto": false,
      "pisavel": true,
      "loot_capaz": false,
      "special": "wall",
      "image": "grilhoes_parede.png"
    },
    {
      "type": "tronco_musgo",
      "nome": "Tronco caído com musgo",
      "emoji": "🪵",
      "size": [
        2,
        1
      ],
      "gira": true,
      "alto": false,
      "pisavel": false,
      "loot_capaz": false,
      "special": null,
      "image": "tronco_musgo.png"
    },
    {
      "type": "moita_espinhosa",
      "nome": "Moita espinhosa",
      "emoji": "🌵",
      "size": [
        1,
        1
      ],
      "gira": true,
      "alto": false,
      "pisavel": true,
      "loot_capaz": false,
      "special": null,
      "image": "moita_espinhosa.png"
    },
    {
      "type": "moita",
      "nome": "Moita",
      "emoji": "🌿",
      "size": [
        1,
        1
      ],
      "gira": true,
      "alto": true,
      "pisavel": false,
      "loot_capaz": false,
      "special": null,
      "image": "moita.png"
    },
    {
      "type": "capim_alto",
      "nome": "Capim alto",
      "emoji": "🌾",
      "size": [
        1,
        1
      ],
      "gira": true,
      "alto": false,
      "pisavel": true,
      "loot_capaz": false,
      "special": null,
      "image": "capim_alto.png"
    },
    {
      "type": "capim_seco",
      "nome": "Capim seco",
      "emoji": "🌾",
      "size": [
        1,
        1
      ],
      "gira": true,
      "alto": false,
      "pisavel": true,
      "loot_capaz": false,
      "special": null,
      "image": "capim_seco.png"
    },
    {
      "type": "tronco_podre_fungos",
      "nome": "Tronco podre com fungos",
      "emoji": "🍄",
      "size": [
        2,
        1
      ],
      "gira": true,
      "alto": false,
      "pisavel": false,
      "loot_capaz": false,
      "special": null,
      "image": "tronco_podre_fungos.png"
    },
    {
      "type": "tocos_alagados",
      "nome": "Tocos alagados",
      "emoji": "🌳",
      "size": [
        1,
        1
      ],
      "gira": true,
      "alto": false,
      "pisavel": false,
      "loot_capaz": false,
      "special": null,
      "image": "tocos_alagados.png"
    },
    {
      "type": "juncos",
      "nome": "Juncos",
      "emoji": "🌾",
      "size": [
        1,
        1
      ],
      "gira": true,
      "alto": false,
      "pisavel": true,
      "loot_capaz": false,
      "special": null,
      "image": "juncos.png"
    },
    {
      "type": "raizes_torcidas",
      "nome": "Raízes retorcidas",
      "emoji": "🌱",
      "size": [
        2,
        1
      ],
      "gira": true,
      "alto": false,
      "pisavel": false,
      "loot_capaz": false,
      "special": null,
      "image": "raizes_torcidas.png"
    },
    {
      "type": "estalactites_estalagmites",
      "nome": "Estalactites e estalagmites",
      "emoji": "🪨",
      "size": [
        1,
        1
      ],
      "gira": true,
      "alto": true,
      "pisavel": false,
      "loot_capaz": false,
      "special": null,
      "image": "estalactites_estalagmites.png"
    },
    {
      "type": "fenda_fumegante",
      "nome": "Fenda fumegante",
      "emoji": "♨️",
      "size": [
        1,
        1
      ],
      "gira": true,
      "alto": false,
      "pisavel": true,
      "loot_capaz": false,
      "special": null,
      "image": "fenda_fumegante.png"
    },
    {
      "type": "geiser_lava",
      "nome": "Gêiser de lava",
      "emoji": "🌋",
      "size": [
        1,
        1
      ],
      "gira": true,
      "alto": false,
      "pisavel": true,
      "loot_capaz": false,
      "special": null,
      "image": "geiser_lava.png"
    },
    {
      "type": "fumarola",
      "nome": "Fumarola",
      "emoji": "♨️",
      "size": [
        1,
        1
      ],
      "gira": true,
      "alto": false,
      "pisavel": true,
      "loot_capaz": false,
      "special": null,
      "image": "fumarola.png",
      "intervalo_rodadas": 2
    },
    {
      "type": "cacto_deserto",
      "nome": "Cacto do deserto",
      "emoji": "🌵",
      "size": [
        1,
        1
      ],
      "gira": true,
      "alto": true,
      "pisavel": false,
      "loot_capaz": false,
      "special": null,
      "image": "cacto_deserto.png"
    },
    {
      "type": "ossos_semi_enterrados",
      "nome": "Ossos semienterrados",
      "emoji": "🦴",
      "size": [
        1,
        1
      ],
      "gira": true,
      "alto": false,
      "pisavel": true,
      "loot_capaz": false,
      "special": null,
      "image": "ossos_semi_enterrados.png"
    },
    {
      "type": "arbusto_seco",
      "nome": "Arbusto seco",
      "emoji": "🌿",
      "size": [
        1,
        1
      ],
      "gira": true,
      "alto": false,
      "pisavel": false,
      "loot_capaz": false,
      "special": null,
      "image": "arbusto_seco.png"
    },
    {
      "type": "capim_amarelado",
      "nome": "Capim amarelado",
      "emoji": "🌾",
      "size": [
        1,
        1
      ],
      "gira": true,
      "alto": false,
      "pisavel": true,
      "loot_capaz": false,
      "special": null,
      "image": "capim_amarelado.png"
    },
    {
      "type": "estatua_soterrada",
      "nome": "Estátua soterrada",
      "emoji": "🗿",
      "size": [
        1,
        1
      ],
      "gira": true,
      "alto": false,
      "pisavel": false,
      "loot_capaz": false,
      "special": null,
      "image": "estatua_soterrada.png"
    },
    {
      "type": "rochas_rachadas",
      "nome": "Rochas rachadas",
      "emoji": "🪨",
      "size": [
        1,
        1
      ],
      "gira": true,
      "alto": false,
      "pisavel": true,
      "loot_capaz": false,
      "special": null,
      "image": "rochas_rachadas.png"
    },
    {
      "type": "rocha_grande",
      "nome": "Rocha grande",
      "emoji": "🪨",
      "size": [
        2,
        2
      ],
      "gira": true,
      "alto": true,
      "pisavel": false,
      "loot_capaz": false,
      "special": null,
      "image": "rocha_grande.png"
    },
    {
      "type": "ninho_abutres",
      "nome": "Ninho de abutres",
      "emoji": "🪶",
      "size": [
        1,
        1
      ],
      "gira": true,
      "alto": false,
      "pisavel": true,
      "loot_capaz": false,
      "special": null,
      "image": "ninho_abutres.png"
    },
    {
      "type": "arco_pedra_deserto",
      "nome": "Arco de pedra do deserto",
      "emoji": "⛰️",
      "size": [
        3,
        3
      ],
      "gira": true,
      "alto": true,
      "pisavel": true,
      "loot_capaz": false,
      "special": null,
      "image": "arco_pedra_deserto.png"
    },
    {
      "type": "pedra_sacrificio",
      "nome": "Pedra de sacrifício",
      "emoji": "🪨",
      "size": [
        2,
        2
      ],
      "gira": true,
      "alto": true,
      "pisavel": false,
      "loot_capaz": false,
      "special": null,
      "image": "pedra_sacrificio.png"
    },
    {
      "type": "oasis_pequeno",
      "nome": "Oásis pequeno",
      "emoji": "🏝️",
      "size": [
        4,
        4
      ],
      "gira": true,
      "alto": true,
      "pisavel": false,
      "loot_capaz": false,
      "special": null,
      "image": "oasis_pequeno.png"
    },
    {
      "type": "acampamento_abandonado",
      "nome": "Acampamento abandonado",
      "emoji": "⛺",
      "size": [
        2,
        2
      ],
      "gira": true,
      "alto": true,
      "pisavel": false,
      "loot_capaz": true,
      "special": null,
      "image": "acampamento_abandonado.png"
    },
    {
      "type": "ruinas_pedra",
      "nome": "Ruínas de pedra",
      "emoji": "🏛️",
      "size": [
        2,
        2
      ],
      "gira": true,
      "alto": true,
      "pisavel": false,
      "loot_capaz": false,
      "special": null,
      "image": "ruinas_pedra.png"
    },
    {
      "type": "esqueleto_tiranossauro",
      "nome": "Esqueleto de tiranossauro",
      "emoji": "🦴",
      "size": [
        4,
        2
      ],
      "gira": true,
      "alto": false,
      "pisavel": false,
      "loot_capaz": false,
      "special": null,
      "image": "esqueleto_tiranossauro.png"
    }
  ],
  "materiais": [
    {
      "id": "pedra_cinza",
      "nome": "Pedra cinza",
      "categoria": "piso",
      "cor": "#6f6f78",
      "solido": false,
      "oclui": false
    },
    {
      "id": "terra",
      "nome": "Terra",
      "categoria": "piso",
      "cor": "#75451f",
      "solido": false,
      "oclui": false
    },
    {
      "id": "grama",
      "nome": "Grama",
      "categoria": "piso",
      "cor": "#287322",
      "solido": false,
      "oclui": false
    },
    {
      "id": "agua",
      "nome": "Água",
      "categoria": "piso",
      "cor": "#126da1",
      "solido": false,
      "oclui": false
    },
    {
      "id": "agua_profunda",
      "nome": "Água profunda",
      "categoria": "piso",
      "cor": "#06173f",
      "solido": false,
      "oclui": false
    },
    {
      "id": "ceu_abismo",
      "nome": "Céu/Abismo",
      "categoria": "piso",
      "cor": "#78bce8",
      "solido": false,
      "oclui": false
    },
    {
      "id": "rodamoinho",
      "nome": "Rodamoinho",
      "categoria": "piso",
      "cor": "#126da1",
      "solido": false,
      "oclui": false
    },
    {
      "id": "rodamoinho_profundo",
      "nome": "Rodamoinho profundo",
      "categoria": "piso",
      "cor": "#06173f",
      "solido": false,
      "oclui": false
    },
    {
      "id": "piso_congelado",
      "nome": "Piso congelado",
      "categoria": "piso",
      "cor": "#78c8e2",
      "solido": false,
      "oclui": false
    },
    {
      "id": "planicie_nevada",
      "nome": "Planície nevada",
      "categoria": "piso",
      "cor": "#d8edf2",
      "solido": false,
      "oclui": false
    },
    {
      "id": "lava",
      "nome": "Lava",
      "categoria": "piso",
      "cor": "#d63b13",
      "solido": false,
      "oclui": false,
      "custo_mov": 2
    },
    {
      "id": "pantano",
      "nome": "Pântano",
      "categoria": "piso",
      "cor": "#354e31",
      "solido": false,
      "oclui": false,
      "custo_mov": 1
    },
    {
      "id": "piche",
      "nome": "Piche",
      "categoria": "piso",
      "cor": "#1b1410",
      "solido": false,
      "oclui": false,
      "custo_mov": 2
    },
    {
      "id": "lava_solidificada",
      "nome": "Lava solidificada",
      "categoria": "piso",
      "cor": "#3a2a26",
      "solido": false,
      "oclui": false
    },
    {
      "id": "areia_deserto",
      "nome": "Areia do deserto",
      "categoria": "piso",
      "cor": "#c49a58",
      "solido": false,
      "oclui": false,
      "custo_mov": 2
    },
    {
      "id": "duna_deserto",
      "nome": "Duna do deserto",
      "categoria": "parede",
      "cor": "#b9823f",
      "solido": false,
      "oclui": false
    },
    {
      "id": "parede_terra",
      "nome": "Parede de terra",
      "categoria": "parede",
      "cor": "#75451f",
      "solido": false,
      "oclui": false
    },
    {
      "id": "caverna_congelada",
      "nome": "Parede de caverna congelada",
      "categoria": "parede",
      "cor": "#4b8fa8",
      "solido": false,
      "oclui": false
    },
    {
      "id": "duna_neve",
      "nome": "Duna de neve",
      "categoria": "parede",
      "cor": "#c9e5ef",
      "solido": false,
      "oclui": false
    },
    {
      "id": "rocha",
      "nome": "Rocha",
      "categoria": "parede",
      "cor": "#4a4746",
      "solido": false,
      "oclui": false
    },
    {
      "id": "rocha_marrom",
      "nome": "Rocha marrom",
      "categoria": "parede",
      "cor": "#754b32",
      "solido": false,
      "oclui": false
    },
    {
      "id": "pedra_negra",
      "nome": "Pedra negra",
      "categoria": "piso",
      "cor": "#23232a",
      "solido": false,
      "oclui": false
    },
    {
      "id": "madeira_escura",
      "nome": "Piso de tábuas escuras",
      "categoria": "piso",
      "cor": "#3b200f",
      "solido": false,
      "oclui": false
    },
    {
      "id": "entulho",
      "nome": "Entulho",
      "categoria": "piso",
      "cor": "#4a4640",
      "solido": true,
      "oclui": true
    },
    {
      "id": "pedra_normal",
      "nome": "Pedra normal",
      "categoria": "parede",
      "cor": "#5a5a6a",
      "solido": false,
      "oclui": false
    },
    {
      "id": "enegrecida",
      "nome": "Pedra enegrecida",
      "categoria": "parede",
      "cor": "#2c2b30",
      "solido": false,
      "oclui": false
    },
    {
      "id": "pedra_caverna",
      "nome": "Pedra de caverna",
      "categoria": "parede",
      "cor": "#4d4338",
      "solido": false,
      "oclui": false
    },
    {
      "id": "desmoronada",
      "nome": "Parede desmoronada",
      "categoria": "parede",
      "cor": "#534b40",
      "solido": false,
      "oclui": false
    },
    {
      "id": "madeira",
      "nome": "Parede de madeira envernizada",
      "categoria": "parede",
      "cor": "#4a270f",
      "solido": false,
      "oclui": false
    }
  ]
};
// GERADO por tools/export_catalog.py — não editar à mão.
// Rode `python tools/export_catalog.py` para regenerar.
