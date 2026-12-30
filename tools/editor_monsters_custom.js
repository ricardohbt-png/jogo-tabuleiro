window.EDITOR_CUSTOM_MONSTERS = [
  {
    "type": "soldado",
    "name": "soldado",
    "emoji": "👹",
    "tier": 1,
    "cr": 1.0,
    "base_hp": 10,
    "hp": 11,
    "natural_armor": 0,
    "ac": 11,
    "movement": 6,
    "vision_base": 0,
    "visao_escuro": false,
    "base_attack_bonus": 1,
    "caster_level": 1,
    "str_": 14,
    "dex": 12,
    "con_": 12,
    "int_": 10,
    "fort_base": 1,
    "ref_base": 1,
    "will_base": 1,
    "fort": 2,
    "ref_": 2,
    "will": 1,
    "attacks": [
      {
        "name": "Ataque",
        "damage": "1d4",
        "damage_types": [
          "physical"
        ],
        "num_attacks": 1,
        "attack_attribute": "str_",
        "damage_attribute": "str_",
        "apply_attribute_damage": true,
        "attribute_mod_base": 2,
        "base_attack_bonus": 0,
        "atk_bonus": 2,
        "range": null,
        "on_hit": null,
        "on_hit_effect": null,
        "poison_dc": 10,
        "extra_damage": null,
        "extra_damage_types": []
      }
    ],
    "special_abilities": [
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
        "uses_per_day": 3,
        "cooldown_turns": 4
      }
    ],
    "monster_abilities": [
      {
        "id": "hero_warrior_mira_certeira",
        "uses_per_day": 3,
        "cooldown_turns": 4
      }
    ],
    "monster_spells": [],
    "negative_ability_ids": [],
    "immunities": [],
    "resistances": [],
    "weaknesses": [
      {
        "type": "acid",
        "name": "Ácido",
        "multiplier": 2
      }
    ],
    "equipment_enabled": true,
    "equipped_items": [
      "longsword",
      "chainmail",
      "escudo_p",
      "helm_iron",
      "health_potion",
      "cantil_agua",
      "caneca_cerveja",
      "rede_arremesso",
      "granada"
    ],
    "equipment": [
      "longsword",
      "chainmail",
      "escudo_p",
      "helm_iron",
      "health_potion",
      "cantil_agua",
      "caneca_cerveja",
      "rede_arremesso",
      "granada"
    ],
    "guaranteed_loot": [],
    "loot_table": {},
    "loot_drops": [
      {
        "kind": "gold",
        "amount": 15,
        "chance": 100
      }
    ],
    "gold": 0,
    "xp": 25,
    "ai_type": "agressivo",
    "ai_profile": "agressivo",
    "ai_tactics": [],
    "image": "soldado",
    "portrait": "soldado",
    "size": [
      1,
      1
    ],
    "oriented": false,
    "porte": "medio",
    "spawn_min": 0,
    "spawn_max": 0,
    "undead": false,
    "subtipo": "raca_padrao",
    "boss": false
  },
  {
    "type": "sentinela_teste",
    "name": "Sentinela de Teste",
    "emoji": "👹",
    "tier": 1,
    "cr": 1.0,
    "base_hp": 10,
    "hp": 12,
    "natural_armor": 0,
    "ac": 11,
    "movement": 6,
    "vision_base": 0,
    "visao_escuro": false,
    "base_attack_bonus": 3,
    "caster_level": 1,
    "str_": 16,
    "dex": 12,
    "con_": 14,
    "int_": 8,
    "fort_base": 1,
    "ref_base": 0,
    "will_base": 0,
    "fort": 3,
    "ref_": 1,
    "will": -1,
    "attacks": [
      {
        "name": "Martelo",
        "damage": "1d8+2",
        "damage_types": [
          "physical"
        ],
        "num_attacks": 1,
        "attack_attribute": "str_",
        "damage_attribute": "str_",
        "apply_attribute_damage": true,
        "attribute_mod_base": 3,
        "base_attack_bonus": 3,
        "atk_bonus": 6,
        "range": null,
        "on_hit": null,
        "on_hit_effect": null,
        "poison_dc": 10,
        "extra_damage": null,
        "extra_damage_types": []
      }
    ],
    "special_abilities": [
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
        "uses_per_day": 3,
        "cooldown_turns": 6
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
      }
    ],
    "monster_abilities": [
      {
        "id": "hero_warrior_mira_certeira",
        "uses_per_day": 3,
        "cooldown_turns": 6
      },
      {
        "id": "guild_brutalidade",
        "uses_per_day": 1,
        "cooldown_turns": 0
      }
    ],
    "monster_spells": [],
    "negative_ability_ids": [],
    "immunities": [],
    "resistances": [],
    "weaknesses": [],
    "equipment_enabled": true,
    "equipped_items": [
      "warhammer",
      "chainmail",
      "escudo_p"
    ],
    "equipment": [
      "warhammer",
      "chainmail",
      "escudo_p"
    ],
    "guaranteed_loot": [],
    "loot_table": {},
    "loot_drops": [],
    "gold": 0,
    "xp": 0,
    "ai_type": "agressivo",
    "ai_profile": "agressivo",
    "ai_tactics": [],
    "image": "armadura",
    "portrait": "armadura",
    "size": [
      1,
      1
    ],
    "oriented": false,
    "porte": "medio",
    "spawn_min": 0,
    "spawn_max": 0,
    "undead": false,
    "subtipo": "raca_padrao",
    "boss": false
  },
  {
    "type": "rato_gigante",
    "name": "Rato Gigante",
    "emoji": "🐭",
    "tier": 1,
    "cr": 0.125,
    "base_hp": 4,
    "hp": 4,
    "natural_armor": 1,
    "ac": 14,
    "movement": 6,
    "vision_base": 4,
    "visao_escuro": true,
    "base_attack_bonus": 0,
    "caster_level": 1,
    "str_": 10,
    "dex": 16,
    "con_": 11,
    "int_": 2,
    "fort_base": 0,
    "ref_base": 3,
    "will_base": 0,
    "fort": 0,
    "ref_": 6,
    "will": -4,
    "attacks": [
      {
        "name": "Ataque",
        "damage": "1d4",
        "damage_types": [
          "physical"
        ],
        "num_attacks": 1,
        "attack_attribute": "str_",
        "damage_attribute": "str_",
        "apply_attribute_damage": true,
        "attribute_mod_base": 0,
        "base_attack_bonus": 0,
        "atk_bonus": 0,
        "range": null,
        "on_hit": null,
        "on_hit_effect": null,
        "poison_dc": 10,
        "extra_damage": null,
        "extra_damage_types": []
      }
    ],
    "special_abilities": [
      {
        "id": "infeccao",
        "name": "Infecção",
        "action_type": "passiva",
        "dc": 10,
        "save": "fortitude",
        "descricao": "Ao acertar: alvo testa Fortitude CD 10 ou contrai 1 sintoma leve",
        "source": "monstro",
        "uses_per_day": 20,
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
        "id": "olfato_agucado",
        "name": "Olfato Aguçado",
        "action_type": "passiva",
        "descricao": "Detecta invisíveis e impede ocultação.",
        "source": "monstro",
        "uses_per_day": 1,
        "cooldown_turns": 0
      }
    ],
    "monster_abilities": [
      {
        "id": "infeccao",
        "uses_per_day": 20,
        "cooldown_turns": 0
      },
      {
        "id": "predador_oportunista",
        "uses_per_day": 1,
        "cooldown_turns": 0
      },
      {
        "id": "olfato_agucado",
        "uses_per_day": 1,
        "cooldown_turns": 0
      }
    ],
    "monster_spells": [],
    "negative_ability_ids": [],
    "immunities": [],
    "resistances": [],
    "weaknesses": [],
    "equipment_enabled": false,
    "equipped_items": [],
    "equipment": [],
    "guaranteed_loot": [],
    "loot_table": {},
    "loot_drops": [],
    "gold": 0,
    "xp": 0,
    "ai_type": "agressivo",
    "ai_profile": "cacador",
    "ai_tactics": [],
    "image": "rato_gicante",
    "portrait": "rato_gigante_retrato",
    "size": [
      1,
      1
    ],
    "oriented": false,
    "porte": "pequeno",
    "vscale": [
      0.5,
      0.5
    ],
    "spawn_min": 0,
    "spawn_max": 0,
    "undead": false,
    "subtipo": "animal",
    "boss": false
  },
  {
    "type": "escorpiao_de_pedra_customizado",
    "name": "Escorpião de Pedra",
    "emoji": "🦂",
    "tier": 1,
    "cr": 1.0,
    "base_hp": 11,
    "hp": 12,
    "natural_armor": 3,
    "ac": 14,
    "movement": 6,
    "vision_base": 0,
    "visao_escuro": false,
    "base_attack_bonus": 2,
    "caster_level": 1,
    "str_": 10,
    "dex": 12,
    "con_": 12,
    "int_": 1,
    "fort_base": 3,
    "ref_base": 2,
    "will_base": 5,
    "fort": 4,
    "ref_": 3,
    "will": 0,
    "attacks": [
      {
        "name": "Pinça",
        "damage": "1d4",
        "damage_types": [
          "physical"
        ],
        "num_attacks": 2,
        "attack_attribute": "str_",
        "damage_attribute": "str_",
        "apply_attribute_damage": true,
        "attribute_mod_base": 0,
        "base_attack_bonus": 2,
        "atk_bonus": 2,
        "range": null,
        "on_hit": null,
        "on_hit_effect": null,
        "poison_dc": 10,
        "extra_damage": null,
        "extra_damage_types": []
      },
      {
        "name": "Ferrão",
        "damage": "1d4",
        "damage_types": [
          "physical"
        ],
        "num_attacks": 1,
        "attack_attribute": "str_",
        "damage_attribute": "str_",
        "apply_attribute_damage": true,
        "attribute_mod_base": 0,
        "base_attack_bonus": 2,
        "atk_bonus": 2,
        "range": null,
        "on_hit": "veneno_escorpiao_pedra",
        "on_hit_effect": null,
        "poison_dc": 10,
        "extra_damage": null,
        "extra_damage_types": []
      }
    ],
    "special_abilities": [
      {
        "id": "envenenar",
        "name": "Envenenar",
        "action_type": "passiva",
        "attack_index": 1,
        "veneno_id": "veneno_escorpiao_pedra",
        "poison_dc": 10,
        "descricao": "Vincula um veneno escolhido a um dos ataques da criatura.",
        "source": "monstro",
        "uses_per_day": 1,
        "cooldown_turns": 0
      }
    ],
    "monster_abilities": [
      {
        "id": "envenenar",
        "uses_per_day": 1,
        "cooldown_turns": 0,
        "attack_index": 1,
        "veneno_id": "veneno_escorpiao_pedra",
        "poison_dc": 10
      }
    ],
    "monster_spells": [],
    "negative_ability_ids": [],
    "immunities": [],
    "resistances": [],
    "weaknesses": [
      {
        "type": "physical",
        "categoria": "contundente",
        "name": "Contundente",
        "bonus_flat": 2,
        "descricao": "Fraqueza a Contundente: recebe +1 dano"
      }
    ],
    "equipment_enabled": false,
    "equipped_items": [],
    "equipment": [],
    "guaranteed_loot": [],
    "loot_table": {},
    "loot_drops": [],
    "gold": 0,
    "xp": 0,
    "ai_type": "agressivo",
    "ai_profile": "agressivo",
    "ai_tactics": [],
    "image": "escorpiaodepedra",
    "portrait": "escorpiao_pedra",
    "size": [
      1,
      1
    ],
    "oriented": false,
    "porte": "medio",
    "spawn_min": 0,
    "spawn_max": 0,
    "undead": false,
    "subtipo": "animal",
    "boss": false
  },
  {
    "type": "urso_negro_customizado",
    "name": "Urso Negro",
    "emoji": "🐻",
    "tier": 1,
    "cr": 1.0,
    "base_hp": 28,
    "hp": 30,
    "natural_armor": 2,
    "ac": 13,
    "movement": 6,
    "vision_base": 0,
    "visao_escuro": false,
    "base_attack_bonus": 2,
    "caster_level": 1,
    "str_": 20,
    "dex": 12,
    "con_": 14,
    "int_": 2,
    "fort_base": 3,
    "ref_base": 2,
    "will_base": 5,
    "fort": 5,
    "ref_": 3,
    "will": 1,
    "attacks": [
      {
        "name": "Mordida",
        "damage": "1d8+4",
        "damage_types": [
          "physical"
        ],
        "num_attacks": 1,
        "attack_attribute": "str_",
        "damage_attribute": "str_",
        "apply_attribute_damage": true,
        "attribute_mod_base": 4,
        "base_attack_bonus": 2,
        "atk_bonus": 6,
        "range": null,
        "on_hit": null,
        "on_hit_effect": null,
        "poison_dc": 10,
        "extra_damage": null,
        "extra_damage_types": []
      },
      {
        "name": "Garra",
        "damage": "1d6+4",
        "damage_types": [
          "physical"
        ],
        "num_attacks": 1,
        "attack_attribute": "str_",
        "damage_attribute": "str_",
        "apply_attribute_damage": true,
        "attribute_mod_base": 4,
        "base_attack_bonus": 2,
        "atk_bonus": 6,
        "range": null,
        "on_hit": null,
        "on_hit_effect": null,
        "poison_dc": 10,
        "extra_damage": null,
        "extra_damage_types": []
      }
    ],
    "special_abilities": [
      {
        "id": "furia",
        "name": "Fúria",
        "action_type": "passiva",
        "descricao": "Com HP < 50%: +2 de dano em todos os ataques",
        "source": "monstro",
        "uses_per_day": 1,
        "cooldown_turns": 0
      }
    ],
    "monster_abilities": [
      {
        "id": "furia",
        "uses_per_day": 1,
        "cooldown_turns": 0
      }
    ],
    "monster_spells": [],
    "negative_ability_ids": [],
    "immunities": [],
    "resistances": [],
    "weaknesses": [
      {
        "type": "physical",
        "categoria": "contundente",
        "name": "Contundente",
        "bonus_flat": 1,
        "descricao": "Corpo massivo: -1 dano de concussão (martelos, maças, bastões)"
      },
      {
        "type": "physical",
        "categoria": "perfurante",
        "name": "Perfurante",
        "bonus_flat": 1,
        "descricao": "Corpo massivo: +1 dano de perfuração/alcance (arcos, bestas, lanças)"
      }
    ],
    "equipment_enabled": false,
    "equipped_items": [],
    "equipment": [],
    "guaranteed_loot": [],
    "loot_table": {},
    "loot_drops": [],
    "gold": 0,
    "xp": 0,
    "ai_type": "agressivo",
    "ai_profile": "agressivo",
    "ai_tactics": [],
    "image": "ursoNegro",
    "portrait": "ursonegro",
    "size": [
      1,
      1
    ],
    "oriented": false,
    "porte": "grande",
    "spawn_min": 0,
    "spawn_max": 0,
    "undead": false,
    "subtipo": "animal",
    "boss": false
  },
  {
    "type": "esqueleto_animal_customizado",
    "name": "Grande Esqueleto Animal",
    "emoji": "🦴",
    "tier": 2,
    "cr": 2,
    "base_hp": 36,
    "hp": 36,
    "natural_armor": 3,
    "ac": 14,
    "movement": 6,
    "vision_base": 0,
    "visao_escuro": true,
    "base_attack_bonus": 2,
    "caster_level": 1,
    "str_": 18,
    "dex": 12,
    "con_": 16,
    "int_": 2,
    "fort_base": 2,
    "ref_base": 2,
    "will_base": 2,
    "fort": 5,
    "ref_": 3,
    "will": -2,
    "attacks": [
      {
        "name": "Mordida",
        "damage": "1d8",
        "damage_types": [
          "physical"
        ],
        "num_attacks": 1,
        "attack_attribute": "str_",
        "damage_attribute": "str_",
        "apply_attribute_damage": true,
        "attribute_mod_base": 4,
        "base_attack_bonus": 2,
        "atk_bonus": 6,
        "range": null,
        "on_hit": null,
        "on_hit_effect": null,
        "poison_dc": 10,
        "extra_damage": null,
        "extra_damage_types": [],
        "categoria": "perfurante"
      },
      {
        "name": "Garras",
        "damage": "1d6",
        "damage_types": [
          "physical"
        ],
        "num_attacks": 2,
        "attack_attribute": "str_",
        "damage_attribute": "str_",
        "apply_attribute_damage": true,
        "attribute_mod_base": 4,
        "base_attack_bonus": 2,
        "atk_bonus": 6,
        "range": null,
        "on_hit": null,
        "on_hit_effect": null,
        "poison_dc": 10,
        "extra_damage": null,
        "extra_damage_types": [],
        "categoria": "cortante"
      }
    ],
    "special_abilities": [
      {
        "id": "movimento_erratico",
        "name": "Movimento Errático",
        "action_type": "passiva",
        "descricao": "Ignora penalidades de movimento em água e água profunda.",
        "source": "monstro",
        "uses_per_day": 1,
        "cooldown_turns": 0
      },
      {
        "id": "sem_instinto",
        "name": "Sem Instinto",
        "action_type": "passiva",
        "descricao": "Nunca foge nem recua — avança até ser destruído.",
        "source": "monstro",
        "uses_per_day": 1,
        "cooldown_turns": 0
      },
      {
        "id": "guild_brutalidade",
        "name": "Brutalidade",
        "icon": "🪓",
        "action_type": "acao_livre",
        "descricao": "Até o fim do turno, seus ataques causam +2 de dano. Recarga: 4 rodadas.",
        "source": "guilda",
        "source_id": "brutalidade",
        "monster_effect": "brutalidade_todos_ataques",
        "damage_bonus": 2,
        "uses_per_day": null,
        "cooldown_turns": 4
      },
      {
        "id": "esqueleto_golpe_devastador",
        "name": "Golpe Devastador",
        "icon": "💥",
        "action_type": "acao_livre",
        "descricao": "O próximo acerto causa 1,25× o dano bruto. Recarga: 4 rodadas.",
        "source": "guilda",
        "monster_effect": "golpe_devastador_multiplicador",
        "damage_multiplier": 1.25,
        "uses_per_day": null,
        "cooldown_turns": 4
      }
    ],
    "monster_abilities": [
      {
        "id": "movimento_erratico",
        "uses_per_day": 1,
        "cooldown_turns": 0
      },
      {
        "id": "sem_instinto",
        "uses_per_day": 1,
        "cooldown_turns": 0
      },
      {
        "id": "guild_brutalidade",
        "uses_per_day": null,
        "cooldown_turns": 4,
        "monster_effect": "brutalidade_todos_ataques",
        "damage_bonus": 2
      },
      {
        "id": "esqueleto_golpe_devastador",
        "uses_per_day": null,
        "cooldown_turns": 4
      }
    ],
    "monster_spells": [],
    "negative_ability_ids": [
      "fraqueza_magica"
    ],
    "immunities": [
      "veneno",
      "controle_mental"
    ],
    "resistances": [],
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
        "source_ability": "fraqueza_magica",
        "type": "save_penalty",
        "save": "vontade",
        "bonus_flat": -2,
        "em_magia": true,
        "descricao": "Fraqueza mágica: -2 em Vontade contra controle de mortos-vivos"
      }
    ],
    "equipment_enabled": false,
    "equipped_items": [],
    "equipment": [],
    "guaranteed_loot": [],
    "loot_table": {},
    "loot_drops": [],
    "gold": 0,
    "xp": 0,
    "ai_type": "agressivo",
    "ai_profile": "agressivo",
    "ai_tactics": [],
    "image": "esqueleto_animal_grande",
    "portrait": "esqueleto_animal_grande",
    "size": [
      1,
      1
    ],
    "oriented": false,
    "porte": "medio",
    "spawn_min": 0,
    "spawn_max": 0,
    "undead": true,
    "subtipo": "morto_vivo",
    "boss": false
  },
  {
    "type": "esqueleto_humano_customizado",
    "name": "Esqueleto Besteiro",
    "emoji": "💀",
    "overwrite_native": false,
    "tier": 1,
    "cr": 1.0,
    "base_hp": 10,
    "hp": 10,
    "natural_armor": 1,
    "ac": 12,
    "movement": 6,
    "vision_base": 0,
    "visao_escuro": true,
    "base_attack_bonus": 2,
    "caster_level": 1,
    "str_": 10,
    "dex": 12,
    "con_": 10,
    "int_": 2,
    "fort_base": 2,
    "ref_base": 2,
    "will_base": 4,
    "fort": 2,
    "ref_": 3,
    "will": 0,
    "attacks": [
      {
        "name": "Besta",
        "damage": "1d8",
        "damage_types": [
          "physical"
        ],
        "num_attacks": 1,
        "attack_attribute": "dex",
        "damage_attribute": "dex",
        "apply_attribute_damage": true,
        "attribute_mod_base": 1,
        "base_attack_bonus": 2,
        "atk_bonus": 3,
        "range": 8,
        "projectile": "bolt",
        "categoria": "perfurante"
      }
    ],
    "special_abilities": [
      {
        "id": "sem_dor",
        "name": "Sem Dor",
        "action_type": "passiva",
        "source": "monstro",
        "uses_per_day": 1,
        "cooldown_turns": 0
      },
      {
        "id": "corpo_inerte",
        "name": "Corpo Inerte",
        "action_type": "passiva",
        "source": "monstro",
        "uses_per_day": 1,
        "cooldown_turns": 0
      }
    ],
    "monster_abilities": [
      {
        "id": "sem_dor",
        "uses_per_day": 1,
        "cooldown_turns": 0
      },
      {
        "id": "corpo_inerte",
        "uses_per_day": 1,
        "cooldown_turns": 0
      }
    ],
    "monster_spells": [],
    "negative_ability_ids": [
      "fraqueza_magica"
    ],
    "immunities": [],
    "resistances": [],
    "weaknesses": [
      {
        "type": "physical",
        "categoria": "cortante",
        "name": "Cortante",
        "bonus_flat": -1,
        "descricao": "Resistência a cortante (-1 dano)"
      },
      {
        "type": "physical",
        "categoria": "contundente",
        "name": "Contundente",
        "bonus_flat": 2,
        "descricao": "Vulnerável a impacto (+2 dano)"
      },
      {
        "type": "physical",
        "categoria": "perfurante",
        "name": "Perfurante",
        "bonus_flat": -2,
        "descricao": "Resistência a perfurante (-2 dano)"
      },
      {
        "source_ability": "fraqueza_magica",
        "type": "save_penalty",
        "save": "vontade",
        "bonus_flat": -2,
        "em_magia": true,
        "descricao": "Fraqueza mágica: -2 em Vontade contra controle de mortos-vivos"
      }
    ],
    "equipment_enabled": true,
    "equipped_items": [],
    "equipment": [],
    "guaranteed_loot": [],
    "loot_table": {},
    "loot_drops": [],
    "gold": 0,
    "xp": 0,
    "ai_type": "esqueleto_humano",
    "ai_profile": "agressivo",
    "ai_tactics": [],
    "image": "esqueletoBesteiro",
    "portrait": "esqueleto_besteiro",
    "size": [
      1,
      1
    ],
    "oriented": false,
    "porte": "medio",
    "spawn_min": 0,
    "spawn_max": 0,
    "undead": true,
    "subtipo": "morto_vivo",
    "boss": false,
    "model3d": "assets/models3d/monstros/esqueleto_besta.glb"
  },
  {
    "type": "grotao",
    "name": "Grotão",
    "emoji": "🦂",
    "overwrite_native": true,
    "tier": 1,
    "cr": 3.0,
    "base_hp": 69,
    "hp": 72,
    "natural_armor": 5,
    "ac": 16,
    "ac_bonus": 1,
    "movement": 6,
    "vision_base": 0,
    "visao_escuro": false,
    "base_attack_bonus": 2,
    "caster_level": 1,
    "str_": 18,
    "dex": 10,
    "con_": 16,
    "int_": 3,
    "fort_base": 3,
    "ref_base": 3,
    "will_base": 6,
    "fort": 6,
    "ref_": 3,
    "will": 2,
    "attacks": [
      {
        "name": "Mordida",
        "damage": "1d10",
        "damage_types": [
          "physical"
        ],
        "num_attacks": 1,
        "attack_attribute": "str_",
        "damage_attribute": "str_",
        "apply_attribute_damage": true,
        "attribute_mod_base": 4,
        "base_attack_bonus": 2,
        "atk_bonus": 6,
        "range": null,
        "on_hit": null,
        "on_hit_effect": null,
        "poison_dc": 10,
        "extra_damage": null,
        "extra_damage_types": []
      },
      {
        "name": "Garras",
        "damage": "1d8",
        "damage_types": [
          "physical"
        ],
        "num_attacks": 2,
        "attack_attribute": "str_",
        "damage_attribute": "str_",
        "apply_attribute_damage": true,
        "attribute_mod_base": 4,
        "base_attack_bonus": 2,
        "atk_bonus": 6,
        "range": null,
        "on_hit": null,
        "on_hit_effect": null,
        "poison_dc": 10,
        "extra_damage": null,
        "extra_damage_types": []
      }
    ],
    "special_abilities": [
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
      }
    ],
    "monster_abilities": [
      {
        "id": "carapaca_resistente",
        "uses_per_day": 1,
        "cooldown_turns": 0
      },
      {
        "id": "cauda_varredora",
        "uses_per_day": 1,
        "cooldown_turns": 2
      },
      {
        "id": "cuspir_acido",
        "uses_per_day": 1,
        "cooldown_turns": 5,
        "damage_dice": 3,
        "damage_faces": 6,
        "range": 6,
        "dc": 13
      },
      {
        "id": "furia_bestial",
        "uses_per_day": 1,
        "cooldown_turns": 0
      }
    ],
    "monster_spells": [],
    "negative_ability_ids": [
      "corpo_pesado"
    ],
    "immunities": [],
    "resistances": [
      {
        "type": "physical",
        "reduction": 3
      }
    ],
    "weaknesses": [
      {
        "type": "corpo_pesado",
        "descricao": "Corpo Pesado: ao falhar em Reflexos, recebe +1 dano daquele efeito."
      },
      {
        "type": "ponto_vulneravel",
        "nd_penalty": 0.25,
        "tiles": [
          [
            1,
            1
          ]
        ],
        "descricao": "Ponto Vulnerável no quadrado posterior direito: ignora a armadura natural (CA 16 → 11; Destreza permanece) e reduções de dano (–0,25 ND estimado). Apenas um personagem adjacente pode explorá-lo por rodada."
      }
    ],
    "equipment_enabled": false,
    "equipped_items": [],
    "equipment": [],
    "guaranteed_loot": [],
    "loot_table": {
      "1-100": {
        "tipo": "gold",
        "valor": "2d6"
      }
    },
    "loot_drops": [],
    "gold": 0,
    "xp": 0,
    "ai_type": "grotao",
    "ai_profile": "agressivo",
    "ai_tactics": [],
    "image": "grotao",
    "portrait": "grotao",
    "size": [
      2,
      2
    ],
    "oriented": false,
    "porte": "grande",
    "spawn_min": 1,
    "spawn_max": 1,
    "undead": false,
    "subtipo": "raca_padrao",
    "boss": false
  },
  {
    "type": "vela_de_fogo",
    "name": "Vela de Fogo",
    "emoji": "👹",
    "overwrite_native": false,
    "tier": 1,
    "cr": 4.0,
    "base_hp": 56,
    "hp": 58,
    "natural_armor": 6,
    "ac_bonus": 0,
    "ac": 17,
    "movement": 6,
    "movement_exception": false,
    "vision_base": 0,
    "visao_escuro": false,
    "base_attack_bonus": 14,
    "caster_level": 1,
    "str_": 14,
    "dex": 12,
    "con_": 14,
    "int_": 5,
    "fort_base": 3,
    "ref_base": 2,
    "will_base": 2,
    "fort": 5,
    "ref_": 3,
    "will": -1,
    "attacks": [
      {
        "name": "mordida",
        "damage": "1d8",
        "fire_damage": null,
        "damage_types": [
          "physical"
        ],
        "num_attacks": 1,
        "attack_attribute": "str_",
        "damage_attribute": "str_",
        "apply_attribute_damage": true,
        "attribute_mod_base": 2,
        "base_attack_bonus": 5,
        "atk_bonus": 7,
        "range": null,
        "on_hit": null,
        "on_hit_effect": null,
        "poison_dc": 10,
        "causa_sangramento": false,
        "aplica_hemorragia": false,
        "extra_damage": "1d4",
        "extra_damage_types": [
          "fire"
        ]
      },
      {
        "name": "Cauda",
        "damage": "1d4",
        "fire_damage": null,
        "damage_types": [
          "physical"
        ],
        "num_attacks": 1,
        "attack_attribute": "str_",
        "damage_attribute": "str_",
        "apply_attribute_damage": true,
        "attribute_mod_base": 2,
        "base_attack_bonus": 6,
        "atk_bonus": 8,
        "range": 1,
        "on_hit": null,
        "on_hit_effect": null,
        "poison_dc": 10,
        "causa_sangramento": false,
        "aplica_hemorragia": false,
        "extra_damage": "2d6",
        "extra_damage_types": [
          "fire"
        ]
      }
    ],
    "special_abilities": [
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
            "name": "Golpe Devastador II",
            "icon": "💥",
            "description": "Golpe Devastador passa a multiplicar os dados de dano por 2 (era ×1,5)."
          }
        ],
        "uses_per_day": 3,
        "cooldown_turns": 2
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
        "descricao": "Criaturas a até 1 quadrado(s) sofrem 1d4 de fogo no início do turno.",
        "source": "monstro",
        "uses_per_day": 1,
        "cooldown_turns": 0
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
      }
    ],
    "monster_abilities": [
      {
        "id": "hero_warrior_golpe_devastador",
        "uses_per_day": 3,
        "cooldown_turns": 2
      },
      {
        "id": "aura_escaldante",
        "uses_per_day": 1,
        "cooldown_turns": 0,
        "damage_dice": 1,
        "damage_faces": 4,
        "radius": 1
      },
      {
        "id": "sopro_dragao",
        "uses_per_day": 1,
        "cooldown_turns": 6,
        "damage_dice": 3,
        "damage_faces": 6,
        "damage_type": "fire",
        "range": 4,
        "shape": "cone",
        "target_mode": "todos",
        "save": "reflexos",
        "dc": 15,
        "success_effect": "metade"
      }
    ],
    "monster_spells": [],
    "negative_ability_ids": [],
    "immunities": [
      "fire"
    ],
    "resistances": [
      {
        "type": "physical",
        "categoria": "contundente",
        "reduction": 4
      },
      {
        "type": "poison",
        "mode": "half"
      }
    ],
    "weaknesses": [
      {
        "type": "physical",
        "categoria": "perfurante",
        "name": "Perfurante",
        "bonus_flat": 4,
        "descricao": "Fraqueza a Perfurante: recebe +1 dano"
      },
      {
        "type": "cold",
        "name": "Frio / gelo",
        "bonus_flat": 1,
        "descricao": "Fraqueza a Frio / gelo: recebe +1 dano"
      },
      {
        "type": "cold",
        "name": "Frio / gelo",
        "multiplier": 2
      }
    ],
    "equipment_enabled": false,
    "equipped_items": [],
    "equipment": [],
    "guaranteed_loot": [],
    "loot_table": {},
    "loot_drops": [
      {
        "kind": "item",
        "item_id": "flecha_incendiaria",
        "chance": 10
      },
      {
        "kind": "item",
        "item_id": "virote_incendiario",
        "chance": 10
      },
      {
        "kind": "item",
        "item_id": "frasco_oleo",
        "chance": 40
      },
      {
        "kind": "item",
        "item_id": "bomba_fumaca",
        "chance": 30
      }
    ],
    "gold": 0,
    "xp": 0,
    "ai_type": "agressivo",
    "ai_profile": "tatico",
    "ai_tactics": [],
    "image": "vela_fogo",
    "portrait": "vela_fogo_retrato",
    "size": [
      1,
      2
    ],
    "oriented": true,
    "porte": "medio",
    "spawn_min": 0,
    "spawn_max": 0,
    "undead": false,
    "subtipo": "animal",
    "boss": false
  },
  {
    "type": "crocodilo_jovem",
    "name": "Crocodilo Jovem",
    "emoji": "🐊",
    "overwrite_native": true,
    "tier": 1,
    "cr": 1.0,
    "base_hp": 14,
    "hp": 16,
    "natural_armor": 3,
    "ac_bonus": 0,
    "ac": 13,
    "movement": 6,
    "movement_exception": false,
    "vision_base": 0,
    "visao_escuro": false,
    "base_attack_bonus": 2,
    "caster_level": 1,
    "str_": 16,
    "dex": 10,
    "con_": 14,
    "int_": 2,
    "fort_base": 3,
    "ref_base": 2,
    "will_base": 5,
    "fort": 5,
    "ref_": 2,
    "will": 1,
    "attacks": [
      {
        "name": "Mordida",
        "damage": "1d8",
        "fire_damage": null,
        "damage_types": [
          "physical"
        ],
        "num_attacks": 1,
        "attack_attribute": "str_",
        "damage_attribute": "str_",
        "apply_attribute_damage": true,
        "attribute_mod_base": 3,
        "base_attack_bonus": 2,
        "atk_bonus": 5,
        "range": null,
        "on_hit": null,
        "on_hit_effect": null,
        "poison_dc": 10,
        "causa_sangramento": false,
        "aplica_hemorragia": false,
        "extra_damage": null,
        "extra_damage_types": []
      }
    ],
    "special_abilities": [
      {
        "id": "arrastar",
        "name": "Arrastar",
        "action_type": "passiva",
        "descricao": "Uma criatura Presa acompanha todos os movimentos do Tirano, permanecendo adjacente.",
        "source": "monstro",
        "uses_per_day": 1,
        "cooldown_turns": 0
      },
      {
        "id": "agarrar",
        "name": "Agarrar",
        "action_type": "passiva",
        "dc": 12,
        "save": "fortitude",
        "descricao": "Ao acertar, alvo testa FOR ou REF CD 12 — falha: preso",
        "source": "monstro",
        "uses_per_day": 1,
        "cooldown_turns": 0
      },
      {
        "id": "atq_mandibula",
        "name": "Ataque de Mandíbula",
        "action_type": "passiva",
        "descricao": "Se alvo preso e adjacente: 1d8+3 dano direto (sem rolagem de acerto)",
        "source": "monstro",
        "uses_per_day": 1,
        "cooldown_turns": 0
      }
    ],
    "monster_abilities": [
      {
        "id": "arrastar",
        "uses_per_day": 1,
        "cooldown_turns": 0
      },
      {
        "id": "agarrar",
        "uses_per_day": 1,
        "cooldown_turns": 0
      },
      {
        "id": "atq_mandibula",
        "uses_per_day": 1,
        "cooldown_turns": 0
      }
    ],
    "monster_spells": [],
    "negative_ability_ids": [],
    "immunities": [],
    "resistances": [],
    "weaknesses": [
      {
        "type": "lightning",
        "name": "Eletricidade",
        "bonus_flat": 1,
        "descricao": "+50% dano elétrico (dobrado na água)"
      },
      {
        "type": "lightning",
        "name": "Eletricidade",
        "multiplier": 2
      }
    ],
    "equipment_enabled": false,
    "equipped_items": [],
    "equipment": [],
    "guaranteed_loot": [],
    "loot_table": {},
    "loot_drops": [],
    "gold": 0,
    "xp": 0,
    "ai_type": "agressivo",
    "ai_profile": "agressivo",
    "ai_tactics": [],
    "image": "crocodiloJovem",
    "portrait": "crocodilo_jovem",
    "size": [
      2,
      2
    ],
    "porte": "medio",
    "spawn_min": 1,
    "spawn_max": 2,
    "undead": false,
    "subtipo": "animal",
    "boss": false,
    "fill_footprint_3d": true
  },
  {
    "type": "lobo_cinzento_customizado",
    "name": "Lobo Alfa",
    "emoji": "🐺",
    "overwrite_native": false,
    "tier": 2,
    "cr": 2,
    "base_hp": 30,
    "hp": 30,
    "natural_armor": 2,
    "ac_bonus": 0,
    "ac": 14,
    "movement": 8,
    "movement_exception": true,
    "vision_base": 0,
    "visao_escuro": false,
    "base_attack_bonus": 2,
    "caster_level": 1,
    "str_": 16,
    "dex": 14,
    "con_": 12,
    "int_": 2,
    "fort_base": 3,
    "ref_base": 2,
    "will_base": 5,
    "fort": 4,
    "ref_": 4,
    "will": 1,
    "attacks": [
      {
        "name": "Mordida",
        "damage": "1d8+3",
        "fire_damage": null,
        "damage_types": [
          "physical"
        ],
        "num_attacks": 1,
        "attack_attribute": "str_",
        "damage_attribute": "str_",
        "apply_attribute_damage": true,
        "attribute_mod_base": 3,
        "base_attack_bonus": 2,
        "atk_bonus": 5,
        "range": null,
        "on_hit": null,
        "on_hit_effect": null,
        "poison_dc": 10,
        "causa_sangramento": false,
        "aplica_hemorragia": false,
        "extra_damage": null,
        "extra_damage_types": []
      }
    ],
    "special_abilities": [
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
        "id": "olfato_agucado",
        "name": "Olfato Aguçado",
        "action_type": "passiva",
        "descricao": "Detecta invisíveis e impede ocultação.",
        "source": "monstro",
        "uses_per_day": 1,
        "cooldown_turns": 0
      }
    ],
    "monster_abilities": [
      {
        "id": "lider_matilha",
        "cooldown_turns": 0
      },
      {
        "id": "derrubar",
        "uses_per_day": 1,
        "cooldown_turns": 0
      },
      {
        "id": "olfato_agucado",
        "uses_per_day": 1,
        "cooldown_turns": 0
      }
    ],
    "monster_spells": [],
    "negative_ability_ids": [],
    "immunities": [],
    "resistances": [],
    "weaknesses": [],
    "equipment_enabled": false,
    "equipped_items": [],
    "equipment": [],
    "guaranteed_loot": [],
    "loot_table": {},
    "loot_drops": [],
    "gold": 0,
    "xp": 0,
    "ai_type": "lobo_cinzento",
    "ai_profile": "agressivo",
    "ai_tactics": [],
    "image": "lobo_alfa",
    "portrait": "lobo_cinzento_customizado",
    "size": [
      1,
      1
    ],
    "oriented": false,
    "porte": "medio",
    "spawn_min": 0,
    "spawn_max": 0,
    "undead": false,
    "subtipo": "animal",
    "boss": false,
    "vscale": [
      0.8,
      0.8
    ]
  },
  {
    "type": "lobo_cinzento",
    "name": "Lobo Cinzento",
    "emoji": "🐺",
    "overwrite_native": true,
    "tier": 1,
    "cr": 0.5,
    "base_hp": 15,
    "hp": 16,
    "natural_armor": 1,
    "ac_bonus": 0,
    "ac": 13,
    "movement": 6,
    "movement_exception": false,
    "vision_base": 0,
    "visao_escuro": false,
    "base_attack_bonus": 2,
    "caster_level": 1,
    "str_": 14,
    "dex": 14,
    "con_": 12,
    "int_": 2,
    "fort_base": 3,
    "ref_base": 2,
    "will_base": 5,
    "fort": 4,
    "ref_": 4,
    "will": 1,
    "attacks": [
      {
        "name": "Mordida",
        "damage": "1d6+2",
        "fire_damage": null,
        "damage_types": [
          "physical"
        ],
        "num_attacks": 1,
        "attack_attribute": "str_",
        "damage_attribute": "str_",
        "apply_attribute_damage": true,
        "attribute_mod_base": 2,
        "base_attack_bonus": 2,
        "atk_bonus": 4,
        "range": null,
        "on_hit": null,
        "on_hit_effect": null,
        "poison_dc": 10,
        "causa_sangramento": false,
        "aplica_hemorragia": false,
        "extra_damage": null,
        "extra_damage_types": []
      }
    ],
    "special_abilities": [
      {
        "id": "caca_em_bando",
        "name": "Caça em Bando",
        "action_type": "passiva",
        "source": "monstro",
        "descricao": "Com 2 ou mais lobos vivos e ativos na mesma sala, todos recebem +1 no acerto.",
        "cooldown_turns": 0
      },
      {
        "id": "derrubar",
        "name": "Derrubar",
        "action_type": "passiva",
        "dc": 11,
        "save": "reflexos",
        "source": "monstro",
        "uses_per_day": 1,
        "cooldown_turns": 0
      },
      {
        "id": "olfato_agucado",
        "name": "Olfato Aguçado",
        "action_type": "passiva",
        "descricao": "Detecta invisíveis e impede ocultação.",
        "source": "monstro",
        "uses_per_day": 1,
        "cooldown_turns": 0
      }
    ],
    "monster_abilities": [
      {
        "id": "caca_em_bando",
        "cooldown_turns": 0
      },
      {
        "id": "derrubar",
        "uses_per_day": 1,
        "cooldown_turns": 0
      },
      {
        "id": "olfato_agucado",
        "uses_per_day": 1,
        "cooldown_turns": 0
      }
    ],
    "monster_spells": [],
    "negative_ability_ids": [],
    "immunities": [],
    "resistances": [],
    "weaknesses": [],
    "equipment_enabled": false,
    "equipped_items": [],
    "equipment": [],
    "guaranteed_loot": [],
    "loot_table": {},
    "loot_drops": [],
    "gold": 0,
    "xp": 0,
    "ai_type": "agressivo",
    "ai_profile": "agressivo",
    "ai_tactics": [],
    "image": "loboCinzento",
    "portrait": "lobo_cinzento",
    "size": [
      1,
      1
    ],
    "oriented": false,
    "porte": "medio",
    "spawn_min": 2,
    "spawn_max": 4,
    "undead": false,
    "subtipo": "animal",
    "boss": false,
    "vscale": [
      0.8,
      0.8
    ]
  },
  {
    "type": "escorpiao_pequeno",
    "name": "escorpiao pequeno",
    "emoji": "👹",
    "overwrite_native": false,
    "tier": 1,
    "cr": 1.0,
    "base_hp": 1,
    "hp": 1,
    "natural_armor": 0,
    "ac_bonus": 0,
    "ac": 11,
    "movement": 6,
    "movement_exception": false,
    "vision_base": 0,
    "visao_escuro": false,
    "base_attack_bonus": 0,
    "caster_level": 1,
    "str_": 3,
    "dex": 12,
    "con_": 8,
    "int_": 3,
    "fort_base": 0,
    "ref_base": 0,
    "will_base": 0,
    "fort": -1,
    "ref_": 1,
    "will": -4,
    "attacks": [
      {
        "name": "Ataque",
        "damage": "1",
        "fire_damage": null,
        "damage_types": [
          "physical"
        ],
        "num_attacks": 1,
        "attack_attribute": "str_",
        "damage_attribute": "str_",
        "apply_attribute_damage": true,
        "attribute_mod_base": -4,
        "base_attack_bonus": 0,
        "atk_bonus": -4,
        "range": null,
        "on_hit": null,
        "on_hit_effect": null,
        "poison_dc": 12,
        "causa_sangramento": false,
        "aplica_hemorragia": false,
        "extra_damage": "1",
        "extra_damage_types": [
          "poison"
        ]
      }
    ],
    "special_abilities": [],
    "monster_abilities": [],
    "monster_spells": [],
    "negative_ability_ids": [],
    "immunities": [],
    "resistances": [],
    "weaknesses": [],
    "equipment_enabled": false,
    "equipped_items": [],
    "equipment": [],
    "guaranteed_loot": [],
    "loot_table": {},
    "loot_drops": [],
    "gold": 0,
    "xp": 0,
    "ai_type": "agressivo",
    "ai_profile": "emboscador",
    "ai_tactics": [],
    "image": "escorpiaodepedra_original",
    "portrait": "escorpiao_pequeno_amarelo",
    "size": [
      1,
      1
    ],
    "oriented": false,
    "porte": "minusculo",
    "spawn_min": 0,
    "spawn_max": 0,
    "undead": false,
    "subtipo": "animal",
    "boss": false,
    "vscale": [
      0.5,
      0.5
    ]
  },
  {
    "type": "goblin",
    "name": "Goblin",
    "emoji": "👺",
    "overwrite_native": true,
    "tier": 1,
    "cr": 0.25,
    "base_hp": 8,
    "hp": 8,
    "natural_armor": 2,
    "ac_bonus": 0,
    "ac": 12,
    "movement": 6,
    "movement_exception": false,
    "vision_base": 0,
    "visao_escuro": false,
    "base_attack_bonus": 2,
    "caster_level": 1,
    "str_": 10,
    "dex": 10,
    "con_": 10,
    "int_": 10,
    "fort_base": 0,
    "ref_base": 0,
    "will_base": 0,
    "fort": 0,
    "ref_": 0,
    "will": 0,
    "attacks": [
      {
        "name": "Ataque",
        "damage": "1d4",
        "fire_damage": null,
        "damage_types": [
          "physical"
        ],
        "num_attacks": 1,
        "attack_attribute": "str_",
        "damage_attribute": "str_",
        "apply_attribute_damage": true,
        "attribute_mod_base": 0,
        "base_attack_bonus": 2,
        "atk_bonus": 2,
        "range": null,
        "on_hit": null,
        "on_hit_effect": null,
        "poison_dc": 10,
        "causa_sangramento": false,
        "aplica_hemorragia": false,
        "extra_damage": null,
        "extra_damage_types": []
      }
    ],
    "special_abilities": [],
    "monster_abilities": [],
    "monster_spells": [],
    "negative_ability_ids": [
      "vulnerabilidade"
    ],
    "immunities": [],
    "resistances": [],
    "weaknesses": [
      {
        "type": "save_penalty",
        "saves": [
          "vontade"
        ],
        "bonus_flat": -2,
        "vulnerabilidade": true,
        "source_ability": "vulnerabilidade",
        "descricao": "Vulnerabilidade: -2 em testes de Vontade"
      }
    ],
    "equipment_enabled": false,
    "equipped_items": [],
    "equipment": [],
    "guaranteed_loot": [],
    "loot_table": {},
    "loot_drops": [],
    "gold": 0,
    "xp": 10,
    "ai_type": "agressivo",
    "ai_profile": "agressivo",
    "ai_tactics": [],
    "image": "goblin",
    "portrait": "goblin",
    "size": [
      1,
      1
    ],
    "oriented": false,
    "porte": "medio",
    "spawn_min": 0,
    "spawn_max": 0,
    "undead": false,
    "subtipo": "raca_padrao",
    "boss": false,
    "vscale": [
      0.6,
      0.6
    ],
    "atk_bonus": 2,
    "damage": "1d4",
    "negative_ability_configs": {
      "vulnerabilidade": {
        "penalty": 2,
        "saves": [
          "vontade"
        ]
      }
    }
  },
  {
    "type": "lagarto_carniceiro",
    "name": "Lagarto Carniceiro",
    "emoji": "🦎",
    "overwrite_native": true,
    "tier": 1,
    "cr": 2.0,
    "base_hp": 41,
    "hp": 43,
    "natural_armor": 2,
    "ac_bonus": 0,
    "ac": 14,
    "movement": 6,
    "movement_exception": false,
    "vision_base": 0,
    "visao_escuro": false,
    "base_attack_bonus": 3,
    "caster_level": 1,
    "str_": 16,
    "dex": 14,
    "con_": 14,
    "int_": 6,
    "fort_base": 2,
    "ref_base": 2,
    "will_base": 3,
    "fort": 4,
    "ref_": 4,
    "will": 1,
    "attacks": [
      {
        "name": "Mordida",
        "damage": "1d8",
        "fire_damage": null,
        "damage_types": [
          "physical"
        ],
        "num_attacks": 2,
        "attack_attribute": "str_",
        "damage_attribute": "str_",
        "apply_attribute_damage": true,
        "attribute_mod_base": 3,
        "base_attack_bonus": 3,
        "atk_bonus": 6,
        "range": null,
        "on_hit": null,
        "on_hit_effect": null,
        "poison_dc": 10,
        "causa_sangramento": false,
        "aplica_hemorragia": false,
        "extra_damage": null,
        "extra_damage_types": []
      }
    ],
    "special_abilities": [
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
      }
    ],
    "monster_abilities": [
      {
        "id": "predador_oportunista",
        "uses_per_day": 1,
        "cooldown_turns": 0
      },
      {
        "id": "combo_devorador",
        "uses_per_day": 1,
        "cooldown_turns": 0
      },
      {
        "id": "faro_carnica",
        "uses_per_day": 1,
        "cooldown_turns": 0
      },
      {
        "id": "duas_cabecas",
        "uses_per_day": 1,
        "cooldown_turns": 0
      }
    ],
    "monster_spells": [],
    "negative_ability_ids": [],
    "immunities": [],
    "resistances": [],
    "weaknesses": [
      {
        "type": "veneno_dobrado",
        "descricao": "Sensível a venenos: todos os efeitos dobrados"
      }
    ],
    "equipment_enabled": false,
    "equipped_items": [],
    "equipment": [],
    "guaranteed_loot": [],
    "loot_table": {},
    "loot_drops": [],
    "gold": 0,
    "xp": 0,
    "ai_type": "agressivo",
    "ai_profile": "agressivo",
    "ai_tactics": [],
    "image": "lagartoCarniceiro",
    "portrait": "lagarto_carniceiro",
    "size": [
      2,
      2
    ],
    "porte": "grande",
    "spawn_min": 1,
    "spawn_max": 1,
    "undead": false,
    "subtipo": "animal",
    "boss": false,
    "fill_footprint_3d": true,
    "garra_attack": {
      "name": "Garra",
      "atk_bonus": 5,
      "damage": "1d6+3",
      "damage_types": [
        "physical"
      ],
      "num_attacks": 1,
      "on_hit": null,
      "categoria": "cortante"
    },
    "percepcao": 13
  },
  {
    "type": "grotao_customizado",
    "name": "Grotão",
    "emoji": "🦂",
    "overwrite_native": false,
    "tier": 1,
    "cr": 3.0,
    "base_hp": 69,
    "hp": 72,
    "natural_armor": 5,
    "ac_bonus": 1,
    "ac": 16,
    "movement": 6,
    "movement_exception": false,
    "vision_base": 0,
    "visao_escuro": false,
    "base_attack_bonus": 2,
    "caster_level": 1,
    "str_": 18,
    "dex": 10,
    "con_": 16,
    "int_": 3,
    "fort_base": 3,
    "ref_base": 3,
    "will_base": 6,
    "fort": 6,
    "ref_": 3,
    "will": 2,
    "attacks": [
      {
        "name": "Mordida",
        "damage": "1d10+4",
        "fire_damage": null,
        "damage_types": [
          "physical"
        ],
        "num_attacks": 1,
        "attack_attribute": "str_",
        "damage_attribute": "str_",
        "apply_attribute_damage": true,
        "attribute_mod_base": 4,
        "base_attack_bonus": 2,
        "atk_bonus": 6,
        "range": null,
        "on_hit": null,
        "on_hit_effect": null,
        "poison_dc": 10,
        "causa_sangramento": false,
        "aplica_hemorragia": false,
        "extra_damage": null,
        "extra_damage_types": []
      },
      {
        "name": "Garras",
        "damage": "1d8+4",
        "fire_damage": null,
        "damage_types": [
          "physical"
        ],
        "num_attacks": 2,
        "attack_attribute": "str_",
        "damage_attribute": "str_",
        "apply_attribute_damage": true,
        "attribute_mod_base": 4,
        "base_attack_bonus": 2,
        "atk_bonus": 6,
        "range": null,
        "on_hit": null,
        "on_hit_effect": null,
        "poison_dc": 10,
        "causa_sangramento": false,
        "aplica_hemorragia": false,
        "extra_damage": null,
        "extra_damage_types": []
      }
    ],
    "special_abilities": [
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
        "range": 3,
        "damage": "2d6",
        "save": "reflexos",
        "dc": 13,
        "descricao": "Alvo único em linha reta dentro do alcance configurado (3 quadrado(s)): 2d6 de ácido; Reflexos CD 13 reduz o dano à metade. Em caso de falha, metade do dano é repetida na rodada seguinte e equipamentos podem ser danificados.",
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
      }
    ],
    "monster_abilities": [
      {
        "id": "carapaca_resistente",
        "uses_per_day": 1,
        "cooldown_turns": 0
      },
      {
        "id": "cauda_varredora",
        "uses_per_day": 1,
        "cooldown_turns": 2
      },
      {
        "id": "cuspir_acido",
        "uses_per_day": 1,
        "cooldown_turns": 5,
        "damage_dice": 2,
        "damage_faces": 6,
        "range": 3,
        "dc": 13
      },
      {
        "id": "furia_bestial",
        "uses_per_day": 1,
        "cooldown_turns": 0
      }
    ],
    "monster_spells": [],
    "negative_ability_ids": [],
    "immunities": [],
    "resistances": [],
    "weaknesses": [],
    "equipment_enabled": false,
    "equipped_items": [],
    "equipment": [],
    "guaranteed_loot": [],
    "loot_table": {},
    "loot_drops": [],
    "gold": 0,
    "xp": 0,
    "ai_type": "agressivo",
    "ai_profile": "agressivo",
    "ai_tactics": [],
    "image": "grotao",
    "portrait": "grotao",
    "size": [
      1,
      2
    ],
    "oriented": true,
    "porte": "grande",
    "spawn_min": 0,
    "spawn_max": 0,
    "undead": false,
    "subtipo": "raca_padrao",
    "boss": false
  },
  {
    "type": "xama_goblin_customizado",
    "name": "Xamã Goblin",
    "emoji": "👺",
    "overwrite_native": false,
    "tier": 1,
    "cr": 1.0,
    "base_hp": 10,
    "hp": 10,
    "natural_armor": 0,
    "ac_bonus": 0,
    "ac": 12,
    "movement": 6,
    "movement_exception": false,
    "vision_base": 0,
    "visao_escuro": false,
    "base_attack_bonus": 4,
    "caster_level": 1,
    "str_": 8,
    "dex": 14,
    "con_": 10,
    "int_": 12,
    "fort_base": 2,
    "ref_base": 2,
    "will_base": 2,
    "fort": 2,
    "ref_": 4,
    "will": 3,
    "attacks": [
      {
        "name": "Cajado",
        "damage": "1d6-1",
        "fire_damage": null,
        "damage_types": [
          "physical"
        ],
        "num_attacks": 1,
        "attack_attribute": "dex",
        "damage_attribute": "dex",
        "apply_attribute_damage": true,
        "attribute_mod_base": 2,
        "base_attack_bonus": 4,
        "atk_bonus": 6,
        "range": null,
        "on_hit": null,
        "on_hit_effect": null,
        "poison_dc": 10,
        "causa_sangramento": false,
        "aplica_hemorragia": false,
        "extra_damage": null,
        "extra_damage_types": []
      }
    ],
    "special_abilities": [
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
        ],
        "uses_per_day": 2,
        "cooldown_turns": 4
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
        ],
        "uses_per_day": 2,
        "cooldown_turns": 4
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
        "monster_maintenance": true,
        "uses_per_day": 1,
        "cooldown_turns": 0,
        "duration_rounds": 4
      }
    ],
    "monster_abilities": [
      {
        "id": "hero_mage_aprimorar_magia",
        "uses_per_day": 2,
        "cooldown_turns": 4
      },
      {
        "id": "hero_mage_estender_magia",
        "uses_per_day": 2,
        "cooldown_turns": 4
      },
      {
        "id": "hero_bard_cancao_heroica",
        "uses_per_day": 1,
        "cooldown_turns": 0,
        "duration_rounds": 4
      }
    ],
    "monster_spells": [
      {
        "id": "abencoar",
        "limit_mode": "encounter",
        "uses_per_combat": 1
      },
      {
        "id": "amaldicoar",
        "limit_mode": "encounter",
        "uses_per_combat": 1
      },
      {
        "id": "silencio",
        "limit_mode": "encounter",
        "uses_per_combat": 1
      }
    ],
    "negative_ability_ids": [
      "concentracao_fragil"
    ],
    "immunities": [],
    "resistances": [],
    "weaknesses": [
      {
        "source_ability": "concentracao_fragil",
        "type": "concentracao_fragil",
        "descricao": "Concentração frágil: ao sofrer dano, pode perder a próxima magia"
      }
    ],
    "equipment_enabled": true,
    "equipped_items": [
      "cajado_madeira",
      "cloak",
      "escudo_p",
      "instrumento_tambor_rustico",
      "health_potion_small",
      "cola_alquimica"
    ],
    "equipment": [
      "cajado_madeira",
      "cloak",
      "escudo_p",
      "instrumento_tambor_rustico",
      "health_potion_small",
      "cola_alquimica"
    ],
    "guaranteed_loot": [],
    "loot_table": {},
    "loot_drops": [],
    "gold": 0,
    "xp": 0,
    "ai_type": "agressivo",
    "ai_profile": "agressivo",
    "ai_tactics": [],
    "image": "xamaGoblin",
    "portrait": "xama_goblin_customizado",
    "size": [
      1,
      1
    ],
    "oriented": false,
    "porte": "pequeno",
    "spawn_min": 0,
    "spawn_max": 0,
    "undead": false,
    "subtipo": "raca_padrao",
    "boss": false,
    "vscale": [
      0.6,
      0.6
    ]
  },
  {
    "type": "goblin_xama",
    "name": "Xamã Goblin",
    "emoji": "👺",
    "overwrite_native": true,
    "tier": 1,
    "cr": 1.0,
    "base_hp": 10,
    "hp": 10,
    "natural_armor": 0,
    "ac_bonus": 0,
    "ac": 12,
    "movement": 6,
    "movement_exception": false,
    "vision_base": 0,
    "visao_escuro": false,
    "base_attack_bonus": 4,
    "caster_level": 1,
    "str_": 8,
    "dex": 14,
    "con_": 10,
    "int_": 12,
    "fort_base": 2,
    "ref_base": 2,
    "will_base": 2,
    "fort": 2,
    "ref_": 4,
    "will": 3,
    "attacks": [
      {
        "name": "Cajado",
        "damage": "1d6-1",
        "fire_damage": null,
        "damage_types": [
          "physical"
        ],
        "num_attacks": 1,
        "attack_attribute": "str_",
        "damage_attribute": "str_",
        "apply_attribute_damage": true,
        "attribute_mod_base": -1,
        "base_attack_bonus": 4,
        "atk_bonus": 3,
        "range": null,
        "on_hit": null,
        "on_hit_effect": null,
        "poison_dc": 10,
        "causa_sangramento": false,
        "aplica_hemorragia": false,
        "extra_damage": null,
        "extra_damage_types": [],
        "categoria": "contundente"
      }
    ],
    "special_abilities": [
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
        ],
        "uses_per_day": 1,
        "cooldown_turns": 0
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
        ],
        "uses_per_day": 1,
        "cooldown_turns": 0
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
        "monster_maintenance": true,
        "uses_per_day": 1,
        "cooldown_turns": 0,
        "duration_rounds": 4
      },
      {
        "id": "guild_tecnica_grito_guerra",
        "source": "guilda",
        "source_id": "tecnica_grito_guerra",
        "name": "Grito de Guerra",
        "icon": "✦",
        "descricao": "Todos os aliados vivos recebem +2 de movimento até o fim da rodada seguinte e +1 de iniciativa na próxima rodada.",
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
        "id": "vulnerabilidade",
        "name": "Vulnerabilidade",
        "source": "monstro",
        "action_type": "passiva",
        "saves": [
          "vontade"
        ],
        "penalty": 2,
        "descricao": "-2 em testes de Vontade"
      }
    ],
    "monster_abilities": [
      {
        "id": "hero_mage_aprimorar_magia",
        "uses_per_day": 1,
        "cooldown_turns": 0
      },
      {
        "id": "hero_mage_estender_magia",
        "uses_per_day": 1,
        "cooldown_turns": 0
      },
      {
        "id": "hero_bard_cancao_heroica",
        "uses_per_day": 1,
        "cooldown_turns": 0,
        "duration_rounds": 4
      },
      {
        "id": "guild_tecnica_grito_guerra",
        "uses_per_day": 1,
        "cooldown_turns": 0
      },
      {
        "id": "guild_bardo_cancao_dano",
        "uses_per_day": 1,
        "cooldown_turns": 0
      },
      {
        "id": "guild_bardo_cancao_ca",
        "uses_per_day": 1,
        "cooldown_turns": 0
      },
      {
        "id": "guild_bardo_cancao_movimento",
        "uses_per_day": 1,
        "cooldown_turns": 0
      },
      {
        "id": "guild_bardo_cancao_resistencia",
        "uses_per_day": 1,
        "cooldown_turns": 0
      }
    ],
    "monster_spells": [
      {
        "id": "abencoar",
        "limit_mode": "encounter",
        "uses_per_combat": 1
      },
      {
        "id": "amaldicoar",
        "limit_mode": "encounter",
        "uses_per_combat": 1
      },
      {
        "id": "silencio",
        "limit_mode": "encounter",
        "uses_per_combat": 1
      },
      {
        "id": "medo",
        "limit_mode": "encounter",
        "uses_per_combat": 1
      }
    ],
    "negative_ability_ids": [
      "concentracao_fragil",
      "vulnerabilidade"
    ],
    "immunities": [],
    "resistances": [],
    "weaknesses": [
      {
        "source_ability": "concentracao_fragil",
        "type": "concentracao_fragil",
        "descricao": "Concentração frágil: ao sofrer dano, pode perder a próxima magia"
      },
      {
        "type": "save_penalty",
        "saves": [
          "vontade"
        ],
        "bonus_flat": -2,
        "vulnerabilidade": true,
        "source_ability": "vulnerabilidade",
        "descricao": "Vulnerabilidade: -2 nos testes de resistência escolhidos."
      }
    ],
    "equipment_enabled": true,
    "equipped_items": [
      "cajado_madeira",
      "cloak",
      "escudo_p",
      "instrumento_sino_rustico",
      "bomba_fumaca",
      "health_potion_small"
    ],
    "equipment": [
      "cajado_madeira",
      "cloak",
      "escudo_p",
      "instrumento_sino_rustico",
      "bomba_fumaca",
      "health_potion_small"
    ],
    "guaranteed_loot": [],
    "loot_table": {
      "1-20": null,
      "21-40": {
        "tipo": "item",
        "id": "garrafa_vinho"
      },
      "41-70": {
        "tipo": "gold",
        "valor": 2
      },
      "71-90": {
        "tipo": "gold",
        "valor": 4
      },
      "91-98": {
        "tipo": "gold",
        "valor": 6
      },
      "99-100": {
        "tipo": "raro_xama"
      }
    },
    "loot_drops": [],
    "gold": 0,
    "xp": 0,
    "ai_type": "goblin_xama",
    "ai_profile": "agressivo",
    "ai_tactics": [],
    "image": "xamaGoblin",
    "portrait": "goblin_xama",
    "size": [
      1,
      1
    ],
    "oriented": false,
    "porte": "pequeno",
    "spawn_min": 1,
    "spawn_max": 1,
    "undead": false,
    "subtipo": "raca_padrao",
    "boss": false,
    "vscale": [
      0.6,
      0.6
    ],
    "spawn_companions": [
      {
        "type": "goblin_combatente",
        "min": 1,
        "max": 2
      },
      {
        "type": "goblin_arqueiro",
        "min": 1,
        "max": 1
      }
    ],
    "negative_ability_configs": {
      "vulnerabilidade": {
        "penalty": 2,
        "saves": [
          "vontade"
        ]
      }
    }
  },
  {
    "type": "estrangulador",
    "name": "estrangulador",
    "emoji": "👹",
    "overwrite_native": false,
    "tier": 1,
    "cr": 1.0,
    "base_hp": 10,
    "hp": 10,
    "natural_armor": 0,
    "ac_bonus": 0,
    "ac": 10,
    "movement": 6,
    "movement_exception": false,
    "vision_base": 0,
    "visao_escuro": false,
    "base_attack_bonus": 10,
    "caster_level": 1,
    "str_": 10,
    "dex": 10,
    "con_": 10,
    "int_": 10,
    "fort_base": 0,
    "ref_base": 0,
    "will_base": 0,
    "fort": 0,
    "ref_": 0,
    "will": 0,
    "attacks": [
      {
        "name": "Ataque",
        "damage": "1d4",
        "fire_damage": null,
        "damage_types": [
          "physical"
        ],
        "num_attacks": 1,
        "attack_attribute": "str_",
        "damage_attribute": "str_",
        "apply_attribute_damage": true,
        "attribute_mod_base": 0,
        "base_attack_bonus": 0,
        "atk_bonus": 0,
        "range": null,
        "on_hit": null,
        "on_hit_effect": null,
        "poison_dc": 10,
        "causa_sangramento": false,
        "aplica_hemorragia": false,
        "extra_damage": null,
        "extra_damage_types": []
      }
    ],
    "special_abilities": [
      {
        "id": "engolir",
        "name": "Engolir",
        "action_type": "acao",
        "dc": 19,
        "save": "fortitude",
        "acid_damage": "1d4",
        "stomach_hp": 5,
        "escape_dc": 22,
        "descricao": "Alvo Preso testa Fortitude CD 19 ou é Engolido; sofre 1d4 de ácido por turno.",
        "source": "monstro",
        "uses_per_day": 8,
        "cooldown_turns": 0
      },
      {
        "id": "agarrar",
        "name": "Agarrar",
        "action_type": "passiva",
        "dc": 16,
        "save": "fortitude",
        "descricao": "Ao acertar, alvo testa FOR ou REF CD 16 — falha: preso",
        "source": "monstro",
        "uses_per_day": 5,
        "cooldown_turns": 0,
        "escape_saves": [
          "fortitude",
          "reflexos"
        ]
      }
    ],
    "monster_abilities": [
      {
        "id": "engolir",
        "uses_per_day": 8,
        "cooldown_turns": 0,
        "dc": 19,
        "acid_dice": 1,
        "acid_faces": 4,
        "stomach_hp": 5
      },
      {
        "id": "agarrar",
        "uses_per_day": 5,
        "cooldown_turns": 0,
        "dc": 16
      }
    ],
    "monster_spells": [],
    "negative_ability_ids": [],
    "immunities": [],
    "resistances": [],
    "weaknesses": [],
    "equipment_enabled": false,
    "equipped_items": [],
    "equipment": [],
    "guaranteed_loot": [],
    "loot_table": {},
    "loot_drops": [],
    "gold": 0,
    "xp": 0,
    "ai_type": "agressivo",
    "ai_profile": "agressivo",
    "ai_tactics": [],
    "image": "estrangulador",
    "portrait": "nova_criatura_customizado",
    "size": [
      1,
      1
    ],
    "oriented": false,
    "porte": "medio",
    "spawn_min": 0,
    "spawn_max": 0,
    "undead": false,
    "subtipo": "raca_padrao",
    "boss": false
  },
  {
    "type": "minotauro",
    "name": "Minotauro",
    "emoji": "🐂",
    "overwrite_native": false,
    "tier": 4,
    "cr": 4.0,
    "base_hp": 50,
    "hp": 52,
    "natural_armor": 4,
    "ac_bonus": 0,
    "ac": 14,
    "movement": 6,
    "movement_exception": false,
    "vision_base": 0,
    "visao_escuro": true,
    "base_attack_bonus": 0,
    "caster_level": 1,
    "str_": 19,
    "dex": 10,
    "con_": 15,
    "int_": 7,
    "fort_base": 4,
    "ref_base": 5,
    "will_base": 7,
    "fort": 6,
    "ref_": 5,
    "will": 5,
    "attacks": [
      {
        "name": "Alabarda",
        "damage": "2d8",
        "damage_types": [
          "physical"
        ],
        "num_attacks": 1,
        "attack_attribute": "str_",
        "damage_attribute": "str_",
        "apply_attribute_damage": false,
        "attribute_mod_base": 0,
        "base_attack_bonus": 5,
        "atk_bonus": 9,
        "range": 2,
        "on_hit": null,
        "on_hit_effect": null,
        "poison_dc": 10,
        "extra_damage": null,
        "extra_damage_types": []
      },
      {
        "name": "Chifres",
        "damage": "1d8+4",
        "damage_types": [
          "physical"
        ],
        "num_attacks": 2,
        "attack_attribute": "str_",
        "damage_attribute": "str_",
        "apply_attribute_damage": false,
        "attribute_mod_base": 0,
        "base_attack_bonus": 0,
        "atk_bonus": 4,
        "range": null,
        "on_hit": null,
        "on_hit_effect": null,
        "poison_dc": 10,
        "extra_damage": null,
        "extra_damage_types": []
      }
    ],
    "special_abilities": [
      {
        "id": "investida_poderosa_minotauro",
        "source": "monstro",
        "name": "Investida Poderosa",
        "icon": "🐂",
        "action_type": "passiva",
        "move_required": 3,
        "damage": "4d6+6",
        "attack_bonus": 4,
        "descricao": "Após mover pelo menos 3 casas, faz um único ataque de chifres causando 4d6+6. Não pode realizar outros ataques no turno."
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
        "id": "guild_brutalidade",
        "source": "guilda",
        "source_id": "brutalidade",
        "name": "Brutalidade",
        "icon": "🪓",
        "action_type": "acao",
        "monster_effect": "brutalidade_todos_ataques",
        "damage_bonus": 2,
        "uses_per_day": null,
        "cooldown_turns": 3,
        "descricao": "Todos os ataques realizados neste turno recebem +2 de dano."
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
      }
    ],
    "monster_abilities": [
      {
        "id": "investida_poderosa_minotauro"
      },
      {
        "id": "faro_implacavel_minotauro"
      },
      {
        "id": "guild_brutalidade",
        "uses_per_day": null,
        "cooldown_turns": 3,
        "monster_effect": "brutalidade_todos_ataques",
        "damage_bonus": 2
      },
      {
        "id": "guild_tecnica_investida",
        "uses_per_day": null,
        "cooldown_turns": 2,
        "monster_effect": "investida_heroica_minotauro",
        "movement_multiplier": 2,
        "damage_bonus": 2
      },
      {
        "id": "guild_tecnica_pressao_constante",
        "uses_per_day": null,
        "cooldown_turns": 4,
        "monster_effect": "pressao_constante_minotauro",
        "ca_penalty": 2,
        "duration_rounds": 2
      },
      {
        "id": "guild_tecnica_instinto_sobrevivencia",
        "uses_per_day": null,
        "cooldown_turns": 10,
        "monster_effect": "instinto_sobrevivencia_minotauro"
      }
    ],
    "monster_spells": [],
    "negative_ability_ids": [],
    "immunities": [],
    "resistances": [],
    "weaknesses": [],
    "equipment_enabled": false,
    "equipped_items": [],
    "equipment": [],
    "guaranteed_loot": [],
    "loot_table": {},
    "loot_drops": [],
    "gold": 0,
    "xp": 400,
    "ai_type": "agressivo",
    "ai_profile": "agressivo",
    "ai_tactics": [],
    "image": "minotauro",
    "portrait": "minotauro_retrato",
    "model3d": "assets/models3d/monstros/minotauro.glb",
    "size": [
      1,
      1
    ],
    "oriented": false,
    "porte": "grande",
    "spawn_min": 0,
    "spawn_max": 0,
    "undead": false,
    "subtipo": "raca_padrao",
    "boss": false
  },
  {
    "type": "minotauro_elite",
    "name": "Minotauro de Elite",
    "emoji": "🐂",
    "overwrite_native": false,
    "tier": 5,
    "cr": 5.0,
    "base_hp": 50,
    "hp": 52,
    "natural_armor": 8,
    "ac_bonus": 0,
    "ac": 18,
    "movement": 6,
    "movement_exception": false,
    "vision_base": 0,
    "visao_escuro": true,
    "base_attack_bonus": 0,
    "caster_level": 1,
    "str_": 19,
    "dex": 10,
    "con_": 15,
    "int_": 7,
    "fort_base": 4,
    "ref_base": 5,
    "will_base": 7,
    "fort": 6,
    "ref_": 5,
    "will": 5,
    "attacks": [
      {
        "name": "Alabarda",
        "damage": "2d8",
        "damage_types": [
          "physical"
        ],
        "num_attacks": 1,
        "attack_attribute": "str_",
        "damage_attribute": "str_",
        "apply_attribute_damage": false,
        "attribute_mod_base": 0,
        "base_attack_bonus": 5,
        "atk_bonus": 9,
        "range": 2,
        "on_hit": null,
        "on_hit_effect": null,
        "poison_dc": 10,
        "extra_damage": null,
        "extra_damage_types": []
      },
      {
        "name": "Chifres",
        "damage": "1d8+4",
        "damage_types": [
          "physical"
        ],
        "num_attacks": 2,
        "attack_attribute": "str_",
        "damage_attribute": "str_",
        "apply_attribute_damage": false,
        "attribute_mod_base": 0,
        "base_attack_bonus": 0,
        "atk_bonus": 4,
        "range": null,
        "on_hit": null,
        "on_hit_effect": null,
        "poison_dc": 10,
        "extra_damage": null,
        "extra_damage_types": []
      }
    ],
    "special_abilities": [
      {
        "id": "investida_poderosa_minotauro",
        "source": "monstro",
        "name": "Investida Poderosa",
        "icon": "🐂",
        "action_type": "passiva",
        "move_required": 3,
        "damage": "4d6+6",
        "attack_bonus": 4,
        "descricao": "Após mover pelo menos 3 casas, faz um único ataque de chifres causando 4d6+6. Não pode realizar outros ataques no turno."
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
        "id": "guild_brutalidade",
        "source": "guilda",
        "source_id": "brutalidade",
        "name": "Brutalidade",
        "icon": "🪓",
        "action_type": "acao",
        "monster_effect": "brutalidade_todos_ataques",
        "damage_bonus": 2,
        "uses_per_day": null,
        "cooldown_turns": 3,
        "descricao": "Todos os ataques realizados neste turno recebem +2 de dano."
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
      }
    ],
    "monster_abilities": [
      {
        "id": "investida_poderosa_minotauro"
      },
      {
        "id": "faro_implacavel_minotauro"
      },
      {
        "id": "guild_brutalidade",
        "uses_per_day": null,
        "cooldown_turns": 3,
        "monster_effect": "brutalidade_todos_ataques",
        "damage_bonus": 2
      },
      {
        "id": "guild_tecnica_investida",
        "uses_per_day": null,
        "cooldown_turns": 2,
        "monster_effect": "investida_heroica_minotauro",
        "movement_multiplier": 2,
        "damage_bonus": 2
      },
      {
        "id": "guild_tecnica_pressao_constante",
        "uses_per_day": null,
        "cooldown_turns": 4,
        "monster_effect": "pressao_constante_minotauro",
        "ca_penalty": 2,
        "duration_rounds": 2
      },
      {
        "id": "guild_tecnica_ultimo_esforco",
        "uses_per_day": null,
        "cooldown_turns": 10,
        "monster_effect": "ultimo_esforco_minotauro"
      }
    ],
    "monster_spells": [],
    "negative_ability_ids": [],
    "immunities": [],
    "resistances": [],
    "weaknesses": [],
    "equipment_enabled": false,
    "equipped_items": [],
    "equipment": [],
    "guaranteed_loot": [],
    "loot_table": {},
    "loot_drops": [],
    "gold": 0,
    "xp": 600,
    "ai_type": "agressivo",
    "ai_profile": "agressivo",
    "ai_tactics": [],
    "image": "minotauro",
    "portrait": "minotauro_retrato",
    "model3d": "assets/models3d/monstros/minotauro.glb",
    "armor_description": "Armadura completa — descrição mecânica; não é equipamento nem gera saque.",
    "size": [
      1,
      1
    ],
    "oriented": false,
    "porte": "grande",
    "spawn_min": 0,
    "spawn_max": 0,
    "undead": false,
    "subtipo": "raca_padrao",
    "boss": false
  },
  {
    "type": "harpia",
    "name": "Harpia",
    "emoji": "🦅",
    "tier": 4,
    "cr": 4.0,
    "base_hp": 31,
    "hp": 31,
    "natural_armor": 1,
    "ac": 13,
    "movement": 6,
    "vision_base": 0,
    "visao_escuro": true,
    "voo": true,
    "altura_inicial": 2,
    "altura_max": 10,
    "pode_alterar_altura": true,
    "custo_mov_altura": 1,
    "ignora_obstaculos_voo": true,
    "percepcao": 13,
    "base_attack_bonus": 5,
    "caster_level": 1,
    "str_": 10,
    "dex": 15,
    "con_": 10,
    "int_": 7,
    "fort_base": 2,
    "ref_base": 5,
    "will_base": 8,
    "fort": 2,
    "ref_": 7,
    "will": 6,
    "attacks": [
      {
        "name": "Garra esquerda",
        "damage": "1d4",
        "damage_types": [
          "physical"
        ],
        "num_attacks": 1,
        "attack_attribute": "dex",
        "damage_attribute": "dex",
        "apply_attribute_damage": true,
        "attribute_mod_base": 2,
        "base_attack_bonus": 5,
        "atk_bonus": 7,
        "range": null,
        "on_hit": null,
        "on_hit_effect": null,
        "poison_dc": 10,
        "extra_damage": null,
        "extra_damage_types": []
      },
      {
        "name": "Garra direita",
        "damage": "1d4",
        "damage_types": [
          "physical"
        ],
        "num_attacks": 1,
        "attack_attribute": "dex",
        "damage_attribute": "dex",
        "apply_attribute_damage": true,
        "attribute_mod_base": 2,
        "base_attack_bonus": 5,
        "atk_bonus": 7,
        "range": null,
        "on_hit": null,
        "on_hit_effect": null,
        "poison_dc": 10,
        "extra_damage": null,
        "extra_damage_types": []
      }
    ],
    "special_abilities": [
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
        "id": "medo",
        "source": "monstro",
        "name": "Medo",
        "icon": "😨",
        "action_type": "magia",
        "uses_per_combat": 1,
        "descricao": "Magia de área; 1 uso por encontro."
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
        "id": "voo",
        "source": "monstro",
        "name": "Voo",
        "icon": "🪽",
        "action_type": "passiva",
        "descricao": "Começa na altura 2. Pode alterar a altura gastando 1 ponto de movimento por ponto; perder o controle provoca queda."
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
        "id": "investida_heroica",
        "source": "monstro",
        "name": "Investida Heroica",
        "icon": "⚡",
        "action_type": "acao_bonus",
        "uses_per_day": null,
        "cooldown_turns": 5,
        "movement_multiplier": 2,
        "damage_bonus": 2,
        "descricao": "Recarga 5 rodadas. Dobra o deslocamento da rodada e concede +2 de dano ao próximo ataque."
      },
      {
        "id": "furia_berserker",
        "source": "monstro",
        "name": "Fúria Berserker",
        "icon": "🔥",
        "action_type": "acao",
        "uses_per_day": null,
        "cooldown_turns": 5,
        "extra_attacks": 1,
        "descricao": "Recarga 5 rodadas. Repete uma vez os dois ataques de garras neste turno."
      }
    ],
    "monster_abilities": [
      {
        "id": "voo",
        "uses_per_day": null,
        "cooldown_turns": 0
      },
      {
        "id": "agarrar_aereo",
        "uses_per_day": null,
        "cooldown_turns": 0
      },
      {
        "id": "soltar_presa",
        "uses_per_day": null,
        "cooldown_turns": 0
      },
      {
        "id": "investida_heroica",
        "uses_per_day": null,
        "cooldown_turns": 5
      },
      {
        "id": "furia_berserker",
        "uses_per_day": null,
        "cooldown_turns": 5
      }
    ],
    "monster_spells": [
      {
        "id": "comando",
        "limit_mode": "encounter",
        "uses_per_combat": 3
      },
      {
        "id": "medo",
        "limit_mode": "encounter",
        "uses_per_combat": 1
      },
      {
        "id": "sono",
        "limit_mode": "encounter",
        "uses_per_combat": 1
      }
    ],
    "negative_ability_ids": [],
    "immunities": [],
    "resistances": [],
    "weaknesses": [],
    "equipment_enabled": false,
    "equipped_items": [],
    "equipment": [],
    "guaranteed_loot": [],
    "loot_table": {},
    "loot_drops": [],
    "gold": 0,
    "xp": 0,
    "ai_type": "agressivo",
    "ai_profile": "agressivo",
    "ai_tactics": [],
    "image": "harpia",
    "portrait": "harpia",
    "model3d": "assets/models3d/monstros/harpia.glb",
    "size": [
      1,
      1
    ],
    "oriented": false,
    "porte": "medio",
    "spawn_min": 0,
    "spawn_max": 0,
    "undead": false,
    "subtipo": "raca_padrao",
    "boss": false
  },
  {
    "type": "boneco_treino",
    "name": "Boneco de Treino",
    "emoji": "🎯",
    "overwrite_native": false,
    "tier": 1,
    "cr": 0.05,
    "base_hp": 4,
    "hp": 4,
    "natural_armor": 0,
    "ac_bonus": 0,
    "ac": 8,
    "movement": 0,
    "movement_exception": true,
    "vision_base": 0,
    "visao_escuro": false,
    "base_attack_bonus": 0,
    "caster_level": 1,
    "str_": 1,
    "dex": 10,
    "con_": 10,
    "int_": 1,
    "fort_base": 0,
    "ref_base": 0,
    "will_base": 0,
    "fort": 0,
    "ref_": 0,
    "will": -5,
    "attacks": [],
    "special_abilities": [],
    "monster_abilities": [],
    "monster_spells": [],
    "negative_ability_ids": [],
    "immunities": [],
    "resistances": [],
    "weaknesses": [],
    "equipment_enabled": false,
    "equipped_items": [],
    "equipment": [],
    "guaranteed_loot": [],
    "loot_table": [],
    "loot_drops": [],
    "gold": 0,
    "xp": 0,
    "ai_type": "sentinela",
    "ai_profile": "sentinela",
    "ai_tactics": [],
    "image": "armadura",
    "portrait": "boneco_treino_retrato",
    "model3d": "assets/objetos/boneco_palha_treino.glb",
    "size": [
      1,
      1
    ],
    "oriented": false,
    "porte": "medio",
    "spawn_min": 1,
    "spawn_max": 1,
    "undead": false,
    "subtipo": "construto",
    "boss": false,
    "vscale": null
  },
  {
    "type": "boneco_treino_veneno",
    "name": "Boneco Sensível a Veneno",
    "emoji": "☠️",
    "overwrite_native": false,
    "tier": 1,
    "cr": 0.05,
    "base_hp": 20,
    "hp": 20,
    "natural_armor": 0,
    "ac_bonus": 0,
    "ac": 10,
    "movement": 0,
    "movement_exception": true,
    "vision_base": 0,
    "visao_escuro": false,
    "base_attack_bonus": 0,
    "caster_level": 1,
    "str_": 1,
    "dex": 10,
    "con_": 10,
    "int_": 1,
    "fort_base": -20,
    "ref_base": 0,
    "will_base": 0,
    "fort": -20,
    "ref_": 0,
    "will": -5,
    "attacks": [],
    "special_abilities": [],
    "monster_abilities": [],
    "monster_spells": [],
    "negative_ability_ids": [],
    "immunities": [],
    "resistances": [],
    "weaknesses": [
      {
        "type": "poison",
        "multiplier": 2,
        "descricao": "Veneno causa 2× de dano (boneco encharcado de seiva)."
      }
    ],
    "equipment_enabled": false,
    "equipped_items": [],
    "equipment": [],
    "guaranteed_loot": [],
    "loot_table": [],
    "loot_drops": [],
    "gold": 0,
    "xp": 0,
    "ai_type": "sentinela",
    "ai_profile": "sentinela",
    "ai_tactics": [],
    "image": "armadura",
    "portrait": "boneco_treino_retrato",
    "model3d": "assets/objetos/boneco_palha_treino.glb",
    "size": [
      1,
      1
    ],
    "oriented": false,
    "porte": "medio",
    "spawn_min": 1,
    "spawn_max": 1,
    "undead": false,
    "subtipo": "raca_padrao",
    "boss": false,
    "vscale": null
  },
  {
    "type": "boneco_palha",
    "name": "Boneco de Palha",
    "emoji": "🌾",
    "overwrite_native": false,
    "tier": 1,
    "cr": 0.05,
    "base_hp": 24,
    "hp": 24,
    "natural_armor": 0,
    "ac_bonus": 0,
    "ac": 10,
    "movement": 0,
    "movement_exception": true,
    "vision_base": 0,
    "visao_escuro": false,
    "base_attack_bonus": 0,
    "caster_level": 1,
    "str_": 1,
    "dex": 10,
    "con_": 10,
    "int_": 1,
    "fort_base": 0,
    "ref_base": 0,
    "will_base": 0,
    "fort": 0,
    "ref_": 0,
    "will": -5,
    "attacks": [],
    "special_abilities": [],
    "monster_abilities": [],
    "monster_spells": [],
    "negative_ability_ids": [],
    "immunities": [],
    "resistances": [],
    "weaknesses": [
      {
        "type": "fire",
        "multiplier": 2,
        "descricao": "Fogo causa 2× de dano (palha seca)."
      }
    ],
    "equipment_enabled": false,
    "equipped_items": [],
    "equipment": [],
    "guaranteed_loot": [],
    "loot_table": [],
    "loot_drops": [],
    "gold": 0,
    "xp": 0,
    "ai_type": "sentinela",
    "ai_profile": "sentinela",
    "ai_tactics": [],
    "image": "armadura",
    "portrait": "boneco_palha_retrato",
    "model3d": "assets/objetos/boneco_palha_treino.glb",
    "size": [
      1,
      1
    ],
    "oriented": false,
    "porte": "medio",
    "spawn_min": 1,
    "spawn_max": 1,
    "undead": false,
    "subtipo": "construto",
    "boss": false,
    "vscale": null
  },
  {
    "type": "boneco_mira",
    "name": "Alvo de Mira",
    "emoji": "⚔️",
    "overwrite_native": false,
    "tier": 1,
    "cr": 0.05,
    "base_hp": 4,
    "hp": 4,
    "natural_armor": 0,
    "ac_bonus": 0,
    "ac": 8,
    "movement": 0,
    "movement_exception": true,
    "vision_base": 0,
    "visao_escuro": false,
    "base_attack_bonus": 0,
    "caster_level": 1,
    "str_": 1,
    "dex": 10,
    "con_": 10,
    "int_": 1,
    "fort_base": 0,
    "ref_base": 0,
    "will_base": 0,
    "fort": 0,
    "ref_": 0,
    "will": -5,
    "attacks": [],
    "special_abilities": [],
    "monster_abilities": [],
    "monster_spells": [],
    "negative_ability_ids": [],
    "immunities": [],
    "resistances": [],
    "weaknesses": [],
    "equipment_enabled": false,
    "equipped_items": [],
    "equipment": [],
    "guaranteed_loot": [],
    "loot_table": [],
    "loot_drops": [],
    "gold": 0,
    "xp": 0,
    "ai_type": "sentinela",
    "ai_profile": "sentinela",
    "ai_tactics": [],
    "image": "armadura",
    "portrait": "armadura",
    "model3d": "assets/objetos/armadura.glb",
    "size": [
      1,
      1
    ],
    "oriented": false,
    "porte": "medio",
    "spawn_min": 1,
    "spawn_max": 1,
    "undead": false,
    "subtipo": "construto",
    "boss": false,
    "vscale": null,
    "so_habilidade": "mira_certeira"
  },
  {
    "type": "boneco_golpe",
    "name": "Alvo de Golpe",
    "emoji": "💥",
    "overwrite_native": false,
    "tier": 1,
    "cr": 0.05,
    "base_hp": 4,
    "hp": 4,
    "natural_armor": 0,
    "ac_bonus": 0,
    "ac": 8,
    "movement": 0,
    "movement_exception": true,
    "vision_base": 0,
    "visao_escuro": false,
    "base_attack_bonus": 0,
    "caster_level": 1,
    "str_": 1,
    "dex": 10,
    "con_": 10,
    "int_": 1,
    "fort_base": 0,
    "ref_base": 0,
    "will_base": 0,
    "fort": 0,
    "ref_": 0,
    "will": -5,
    "attacks": [],
    "special_abilities": [],
    "monster_abilities": [],
    "monster_spells": [],
    "negative_ability_ids": [],
    "immunities": [],
    "resistances": [],
    "weaknesses": [],
    "equipment_enabled": false,
    "equipped_items": [],
    "equipment": [],
    "guaranteed_loot": [],
    "loot_table": [],
    "loot_drops": [],
    "gold": 0,
    "xp": 0,
    "ai_type": "sentinela",
    "ai_profile": "sentinela",
    "ai_tactics": [],
    "image": "armadura",
    "portrait": "armadura",
    "model3d": "assets/objetos/armadura.glb",
    "size": [
      1,
      1
    ],
    "oriented": false,
    "porte": "medio",
    "spawn_min": 1,
    "spawn_max": 1,
    "undead": false,
    "subtipo": "construto",
    "boss": false,
    "vscale": null,
    "so_habilidade": "golpe_devastador"
  },
  {
    "type": "boneco_furia",
    "name": "Alvo de Fúria",
    "emoji": "🔥",
    "overwrite_native": false,
    "tier": 1,
    "cr": 0.05,
    "base_hp": 4,
    "hp": 4,
    "natural_armor": 0,
    "ac_bonus": 0,
    "ac": 8,
    "movement": 0,
    "movement_exception": true,
    "vision_base": 0,
    "visao_escuro": false,
    "base_attack_bonus": 0,
    "caster_level": 1,
    "str_": 1,
    "dex": 10,
    "con_": 10,
    "int_": 1,
    "fort_base": 0,
    "ref_base": 0,
    "will_base": 0,
    "fort": 0,
    "ref_": 0,
    "will": -5,
    "attacks": [],
    "special_abilities": [],
    "monster_abilities": [],
    "monster_spells": [],
    "negative_ability_ids": [],
    "immunities": [],
    "resistances": [],
    "weaknesses": [],
    "equipment_enabled": false,
    "equipped_items": [],
    "equipment": [],
    "guaranteed_loot": [],
    "loot_table": [],
    "loot_drops": [],
    "gold": 0,
    "xp": 0,
    "ai_type": "sentinela",
    "ai_profile": "sentinela",
    "ai_tactics": [],
    "image": "armadura",
    "portrait": "armadura",
    "size": [
      1,
      1
    ],
    "oriented": false,
    "porte": "medio",
    "spawn_min": 1,
    "spawn_max": 1,
    "undead": false,
    "subtipo": "construto",
    "boss": false,
    "vscale": null,
    "model3d": "assets/objetos/armadura.glb",
    "so_habilidade": "furia_berserker"
  },
  {
    "type": "leonel",
    "name": "Leonel",
    "emoji": "🎩",
    "overwrite_native": false,
    "tier": 3,
    "cr": 3.0,
    "base_hp": 54,
    "hp": 55,
    "natural_armor": 4,
    "ac_bonus": 0,
    "ac": 15,
    "movement": 6,
    "movement_exception": false,
    "vision_base": 0,
    "visao_escuro": false,
    "base_attack_bonus": 1,
    "caster_level": 1,
    "str_": 14,
    "dex": 12,
    "con_": 12,
    "int_": 10,
    "fort_base": 1,
    "ref_base": 1,
    "will_base": 1,
    "fort": 2,
    "ref_": 2,
    "will": 1,
    "attacks": [
      {
        "name": "Florete",
        "damage": "1d8",
        "fire_damage": null,
        "damage_types": [
          "physical"
        ],
        "num_attacks": 2,
        "attack_attribute": "dex",
        "damage_attribute": "dex",
        "apply_attribute_damage": true,
        "attribute_mod_base": 1,
        "base_attack_bonus": 4,
        "atk_bonus": 5,
        "range": null,
        "on_hit": null,
        "on_hit_effect": null,
        "poison_dc": 10,
        "disease_severity": null,
        "disease_dc": 10,
        "disease_save": "fortitude",
        "causa_sangramento": false,
        "aplica_hemorragia": false,
        "extra_damage": null,
        "extra_damage_types": []
      }
    ],
    "special_abilities": [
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
            "name": "Mira Certeira II",
            "icon": "🎯",
            "description": "Mira Certeira também concede +2 de dano (além do +2 de acerto)."
          }
        ],
        "uses_per_day": 3,
        "cooldown_turns": 4
      }
    ],
    "monster_abilities": [
      {
        "id": "hero_warrior_mira_certeira",
        "uses_per_day": 3,
        "cooldown_turns": 4
      }
    ],
    "monster_spells": [],
    "negative_ability_ids": [],
    "negative_ability_configs": {},
    "immunities": [],
    "resistances": [],
    "weaknesses": [
      {
        "type": "acid",
        "name": "Ácido",
        "multiplier": 2
      }
    ],
    "equipment_enabled": true,
    "equipped_items": [
      "ultimo_suspiro"
    ],
    "equipment": [
      "ultimo_suspiro"
    ],
    "guaranteed_loot": [],
    "loot_table": {},
    "loot_drops": [
      {
        "kind": "gold",
        "amount": 120,
        "chance": 100
      }
    ],
    "gold": 0,
    "xp": 120,
    "ai_type": "agressivo",
    "ai_profile": "agressivo",
    "ai_tactics": [],
    "image": "leonel",
    "portrait": "leonel_retrato",
    "model3d": "assets/models3d/monstros/leonel.glb",
    "armor_description": null,
    "size": [
      1,
      1
    ],
    "oriented": false,
    "porte": "medio",
    "vscale": [
      0.85,
      0.85
    ],
    "spawn_min": 0,
    "spawn_max": 0,
    "undead": false,
    "subtipo": "raca_padrao",
    "boss": true,
    "voo": false,
    "altura_inicial": 0,
    "altura_max": 0,
    "pode_alterar_altura": false,
    "custo_mov_altura": 1,
    "ignora_obstaculos_voo": false,
    "level": 1,
    "leonel_loadout": {
      "consumables": {
        "granada_superior": 3,
        "bomba_incendiaria": 2,
        "bomba_fumaca": 2,
        "bomba_flash": 2
      }
    }
  },
  {
    "type": "assassino_da_caravana",
    "name": "O Assassino da Serra",
    "emoji": "🗡️",
    "overwrite_native": false,
    "tier": 3,
    "cr": 3.0,
    "base_hp": 45,
    "hp": 46,
    "natural_armor": 0,
    "ac_bonus": 0,
    "ac": 13,
    "movement": 6,
    "movement_exception": false,
    "vision_base": 0,
    "visao_escuro": false,
    "base_attack_bonus": 1,
    "caster_level": 1,
    "str_": 14,
    "dex": 16,
    "con_": 12,
    "int_": 10,
    "fort_base": 1,
    "ref_base": 1,
    "will_base": 1,
    "fort": 2,
    "ref_": 4,
    "will": 1,
    "attacks": [
      {
        "name": "Espada Longa de Aço Damasco",
        "damage": "1d8",
        "fire_damage": null,
        "damage_types": [
          "physical"
        ],
        "num_attacks": 1,
        "attack_attribute": "str_",
        "damage_attribute": "str_",
        "apply_attribute_damage": true,
        "attribute_mod_base": 2,
        "base_attack_bonus": 1,
        "atk_bonus": 4,
        "range": null,
        "on_hit": null,
        "on_hit_effect": null,
        "poison_dc": 10,
        "disease_severity": null,
        "disease_dc": 10,
        "disease_save": "fortitude",
        "causa_sangramento": false,
        "aplica_hemorragia": false,
        "extra_damage": null,
        "extra_damage_types": []
      },
      {
        "name": "Adaga de Obsidiana de Ferro",
        "damage": "1d4",
        "fire_damage": null,
        "damage_types": [
          "physical"
        ],
        "num_attacks": 1,
        "attack_attribute": "dex",
        "damage_attribute": "dex",
        "apply_attribute_damage": true,
        "attribute_mod_base": 3,
        "base_attack_bonus": 1,
        "atk_bonus": 4,
        "damage_bonus": 1,
        "range": null,
        "on_hit": null,
        "on_hit_effect": null,
        "poison_dc": 10,
        "disease_severity": null,
        "disease_dc": 10,
        "disease_save": "fortitude",
        "causa_sangramento": false,
        "aplica_hemorragia": false,
        "extra_damage": null,
        "extra_damage_types": []
      }
    ],
    "special_abilities": [
      {
        "id": "assassino_veneno_rapido",
        "source": "monstro",
        "name": "Veneno Rápido",
        "icon": "☠️",
        "descricao": "Ação livre antes de atacar. Consome um frasco de Agonia Sufocante e envenena uma arma por 3 acertos; prioriza a adaga e, se ela já estiver envenenada, usa a espada. Recarga: 4 rodadas.",
        "action_type": "acao_livre",
        "repeatable": true,
        "uses_per_day": null,
        "cooldown_turns": 4
      }
    ],
    "monster_abilities": [
      {
        "id": "assassino_veneno_rapido",
        "uses_per_day": null,
        "repeatable": true,
        "cooldown_turns": 4
      }
    ],
    "monster_spells": [],
    "negative_ability_ids": [],
    "negative_ability_configs": {},
    "immunities": [],
    "resistances": [],
    "weaknesses": [
      {
        "type": "acid",
        "name": "Ácido",
        "multiplier": 2
      }
    ],
    "equipment_enabled": true,
    "equipped_items": [
      "longsword_aco_damasco",
      "dagger_obsidiana_ferro"
    ],
    "equipment": [
      "longsword_aco_damasco",
      "dagger_obsidiana_ferro"
    ],
    "assassino_loadout": {
      "weapons": [
        "longsword_aco_damasco",
        "dagger_obsidiana_ferro"
      ],
      "consumables": {
        "veneno_agonia_sufocante": 4
      }
    },
    "guaranteed_loot": [],
    "loot_table": {},
    "loot_drops": [
      {
        "kind": "gold",
        "amount": 90,
        "chance": 100
      }
    ],
    "gold": 0,
    "xp": 120,
    "ai_type": "agressivo",
    "ai_profile": "agressivo",
    "ai_tactics": [],
    "image": "assassino_da_serra",
    "portrait": "assassino_da_serra_retrato",
    "model3d": "assets/models3d/monstros/assassino_da_serra.glb",
    "armor_description": null,
    "size": [
      1,
      1
    ],
    "oriented": false,
    "porte": "medio",
    "spawn_min": 0,
    "spawn_max": 0,
    "undead": false,
    "subtipo": "raca_padrao",
    "boss": true,
    "voo": false,
    "altura_inicial": 0,
    "altura_max": 0,
    "pode_alterar_altura": false,
    "custo_mov_altura": 1,
    "ignora_obstaculos_voo": false
  },
  {
    "type": "escorpiao_gigante",
    "name": "Escorpião Gigante",
    "emoji": "🦂",
    "overwrite_native": false,
    "tier": 1,
    "cr": 1.5,
    "base_hp": 17,
    "hp": 18,
    "natural_armor": 4,
    "ac_bonus": 0,
    "ac": 15,
    "movement": 6,
    "movement_exception": false,
    "vision_base": 0,
    "visao_escuro": false,
    "base_attack_bonus": 4,
    "caster_level": 1,
    "str_": 10,
    "dex": 12,
    "con_": 12,
    "int_": 1,
    "fort_base": 3,
    "ref_base": 2,
    "will_base": 5,
    "fort": 4,
    "ref_": 3,
    "will": 0,
    "attacks": [
      {
        "name": "Pinça",
        "damage": "2d4",
        "fire_damage": null,
        "damage_types": [
          "physical"
        ],
        "num_attacks": 2,
        "attack_attribute": "str_",
        "damage_attribute": "str_",
        "apply_attribute_damage": true,
        "attribute_mod_base": 0,
        "base_attack_bonus": 4,
        "atk_bonus": 4,
        "range": null,
        "on_hit": null,
        "on_hit_effect": null,
        "poison_dc": 10,
        "disease_severity": null,
        "disease_dc": 10,
        "disease_save": "fortitude",
        "causa_sangramento": false,
        "aplica_hemorragia": false,
        "extra_damage": null,
        "extra_damage_types": []
      },
      {
        "name": "Ferrão",
        "damage": "1d6",
        "fire_damage": null,
        "damage_types": [
          "physical"
        ],
        "num_attacks": 1,
        "attack_attribute": "str_",
        "damage_attribute": "str_",
        "apply_attribute_damage": true,
        "attribute_mod_base": 0,
        "base_attack_bonus": 4,
        "atk_bonus": 4,
        "range": null,
        "on_hit": "veneno_escorpiao_pedra",
        "on_hit_effect": null,
        "poison_dc": 14,
        "disease_severity": null,
        "disease_dc": 10,
        "disease_save": "fortitude",
        "causa_sangramento": false,
        "aplica_hemorragia": false,
        "extra_damage": null,
        "extra_damage_types": []
      }
    ],
    "special_abilities": [
      {
        "id": "envenenar",
        "name": "Envenenar",
        "action_type": "passiva",
        "attack_index": 1,
        "veneno_id": "veneno_escorpiao_pedra",
        "poison_dc": 14,
        "descricao": "Vincula um veneno escolhido a um dos ataques da criatura.",
        "source": "monstro",
        "uses_per_day": 1,
        "cooldown_turns": 0
      }
    ],
    "monster_abilities": [
      {
        "id": "envenenar",
        "uses_per_day": 1,
        "cooldown_turns": 0,
        "attack_index": 1,
        "veneno_id": "veneno_escorpiao_pedra",
        "poison_dc": 14
      }
    ],
    "monster_spells": [],
    "negative_ability_ids": [],
    "negative_ability_configs": {},
    "immunities": [],
    "resistances": [],
    "weaknesses": [
      {
        "type": "physical",
        "categoria": "contundente",
        "name": "Contundente",
        "bonus_flat": 2,
        "descricao": "Fraqueza a Contundente: recebe +1 dano"
      }
    ],
    "equipment_enabled": false,
    "equipped_items": [],
    "equipment": [],
    "guaranteed_loot": [],
    "loot_table": {
      "1-15": {
        "tipo": "item",
        "id": "veneno_escorpiao_aprimorado",
        "quantidade": 1
      },
      "16-25": {
        "tipo": "item",
        "id": "veneno_escorpiao_aprimorado",
        "quantidade": 2
      },
      "26-30": {
        "tipo": "item",
        "id": "veneno_escorpiao_aprimorado",
        "quantidade": 3
      },
      "31-100": null
    },
    "loot_drops": [],
    "gold": 0,
    "xp": 0,
    "ai_type": "agressivo",
    "ai_profile": "agressivo",
    "ai_tactics": [],
    "image": "escorpiaodepedra",
    "portrait": "escorpiao_negro_gigante",
    "model3d": "assets/models3d/monstros/escorpiao_gigante_preto.glb",
    "armor_description": null,
    "size": [
      1,
      1
    ],
    "oriented": false,
    "porte": "medio",
    "spawn_min": 0,
    "spawn_max": 0,
    "undead": false,
    "subtipo": "animal",
    "boss": false,
    "voo": false,
    "altura_inicial": 0,
    "altura_max": 0,
    "pode_alterar_altura": false,
    "custo_mov_altura": 1,
    "ignora_obstaculos_voo": false
  },
  {
    "type": "gilo_dedos_sujos",
    "name": "Gilo Dedos Sujos",
    "emoji": "🗡️",
    "overwrite_native": false,
    "tier": 2,
    "cr": 2.5,
    "base_hp": 35,
    "hp": 36,
    "natural_armor": 0,
    "ac_bonus": 0,
    "ac": 12,
    "movement": 6,
    "movement_exception": false,
    "vision_base": 0,
    "visao_escuro": false,
    "base_attack_bonus": 3,
    "caster_level": 1,
    "str_": 14,
    "dex": 15,
    "con_": 12,
    "int_": 11,
    "fort_base": 1,
    "ref_base": 4,
    "will_base": 1,
    "fort": 2,
    "ref_": 6,
    "will": 1,
    "attacks": [
      {
        "name": "Besta de Mão",
        "damage": "1d4",
        "fire_damage": null,
        "damage_types": [
          "physical"
        ],
        "num_attacks": 1,
        "attack_attribute": "dex",
        "damage_attribute": "dex",
        "apply_attribute_damage": true,
        "attribute_mod_base": 2,
        "base_attack_bonus": 3,
        "atk_bonus": 5,
        "range": 4,
        "on_hit": null,
        "on_hit_effect": null,
        "poison_dc": 10,
        "disease_severity": null,
        "disease_dc": 10,
        "disease_save": "fortitude",
        "causa_sangramento": false,
        "aplica_hemorragia": false,
        "extra_damage": null,
        "extra_damage_types": []
      },
      {
        "name": "Besta de Mão (segunda)",
        "damage": "1d4",
        "fire_damage": null,
        "damage_types": [
          "physical"
        ],
        "num_attacks": 1,
        "attack_attribute": "dex",
        "damage_attribute": "dex",
        "apply_attribute_damage": true,
        "attribute_mod_base": 2,
        "base_attack_bonus": 3,
        "atk_bonus": 5,
        "range": 4,
        "on_hit": null,
        "on_hit_effect": null,
        "poison_dc": 10,
        "disease_severity": null,
        "disease_dc": 10,
        "disease_save": "fortitude",
        "causa_sangramento": false,
        "aplica_hemorragia": false,
        "extra_damage": null,
        "extra_damage_types": []
      }
    ],
    "special_abilities": [],
    "monster_abilities": [],
    "monster_spells": [],
    "negative_ability_ids": [],
    "negative_ability_configs": {},
    "immunities": [],
    "resistances": [],
    "weaknesses": [
      {
        "type": "acid",
        "name": "Ácido",
        "multiplier": 2
      }
    ],
    "equipment_enabled": true,
    "equipped_items": [
      "leather_plate",
      "hand_crossbow",
      "ring_vita",
      "circlet",
      "boots",
      "amulet",
      "cinto_utilidades"
    ],
    "equipment": [
      "leather_plate",
      "hand_crossbow",
      "ring_vita",
      "circlet",
      "boots",
      "amulet",
      "cinto_utilidades"
    ],
    "guaranteed_loot": [],
    "loot_table": {},
    "loot_drops": [
      {
        "kind": "gold",
        "amount": 40,
        "chance": 100
      }
    ],
    "gold": 0,
    "xp": 60,
    "ai_type": "agressivo",
    "ai_profile": "agressivo",
    "ai_tactics": [],
    "image": "gilo_dedos_sujos",
    "portrait": "gilo_dedos_sujos",
    "model3d": "assets/models3d/monstros/gilo_dedos_sujos.glb",
    "armor_description": null,
    "size": [
      1,
      1
    ],
    "oriented": false,
    "porte": "medio",
    "spawn_min": 0,
    "spawn_max": 0,
    "undead": false,
    "subtipo": "raca_padrao",
    "boss": true,
    "voo": false,
    "altura_inicial": 0,
    "altura_max": 0,
    "pode_alterar_altura": false,
    "custo_mov_altura": 1,
    "ignora_obstaculos_voo": false,
    "level": 4,
    "class_id": "rogue",
    "gilo_loadout": {
      "weapons": [
        {
          "id": "hand_crossbow",
          "quantity": 2
        }
      ],
      "armor": "leather_plate",
      "accessories": [
        "ring_vita",
        "ring_vita",
        "amulet",
        "circlet",
        "boots",
        "cinto_utilidades"
      ],
      "consumables": {
        "virote_incendiario": 30,
        "virote_alquimico": 10,
        "frasco_piche": 2,
        "frasco_oleo": 2,
        "fogo_grego": 2,
        "health_potion_concentrated": 3,
        "veneno_agonia_sufocante": 2,
        "ensaio_sobre_a_cegueira": 1,
        "veneno_ardonia_negra": 1,
        "bomba_flash": 4
      },
      "veneno_rapido_level": 3,
      "flash_reaction": "somente_quando_gilo_for_atacado",
      "abilities": [
        {
          "id": "disparo_duplo",
          "name": "Disparo Duplo",
          "uses": "ataques duplos com as duas bestas"
        },
        {
          "id": "mira_perfeita",
          "name": "Mira Perfeita",
          "cooldown_rounds": 4
        },
        {
          "id": "arremesso_rapido",
          "name": "Arremesso Rápido",
          "cooldown_rounds": 4
        },
        {
          "id": "sangue_frio",
          "name": "Sangue Frio",
          "cooldown_rounds": 5
        },
        {
          "id": "veneno_rapido_3",
          "name": "Veneno Rápido III",
          "effect": "dois venenos diferentes por conjunto de 10 virotes"
        }
      ]
    }
  }
];
// GERADO pelo servidor ao salvar no Editor de criaturas.
