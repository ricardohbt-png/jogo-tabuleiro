"""Regressões do equipamento sorteado e ataques da Cria Vampírica."""
import os
import sys
from unittest.mock import patch

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, ROOT)
import server as S


ARMAS = ("shortsword", "machado_basico", "longsword", "sword")
ARMADURAS = ("cloak", "leather_plate", "chainmail")
ARMAS_PESOS = (30, 30, 25, 15)
ARMADURAS_PESOS = (40, 35, 25)


def spawn_cria(arma="shortsword", armadura="cloak", *, rolls=0.99):
    definition = next(m for m in S.MONSTER_DEFS if m.get("type") == "escravo_vampirico")
    chamadas_choices = []

    def escolher(population, weights=None, k=1):
        population = tuple(population)
        chamadas_choices.append((population, tuple(weights or ())))
        if population == ARMAS:
            return [arma]
        if population == ARMADURAS:
            return [armadura]
        return [population[0]]

    random_values = rolls if isinstance(rolls, (list, tuple)) else None
    random_mock = (patch.object(S.random, "random", side_effect=random_values)
                   if random_values is not None else
                   patch.object(S.random, "random", return_value=rolls))
    with patch.object(S.random, "choices", side_effect=escolher), random_mock:
        monster = S.make_monster(definition, {"id": "r1", "cx": 3, "cy": 3})
    return monster, chamadas_choices


def test_spawn_roda_opcoes_com_pesos_equipados_reais_e_preserva_mordida():
    monster, choices = spawn_cria("longsword", "chainmail")

    assert (ARMAS, ARMAS_PESOS) in choices
    assert (ARMADURAS, ARMADURAS_PESOS) in choices
    assert monster["equipped_items"] == ["longsword", "chainmail"]
    assert monster["equipment_enabled"] is True
    assert monster["ac"] == 16  # 10 + DES +2 + cota +4
    assert len(monster["attacks"]) == 2
    assert monster["attacks"][0]["name"] == "Espada Longa"
    assert monster["attacks"][1]["name"] == "Mordida"
    assert monster["attacks"][1]["damage"] == "1d4+2"
    assert S.GameRoom._montar_cargas_ataque(None, monster) == {0: 1, 1: 1}


def test_manto_de_linho_engomado_e_variante_especial_do_manto():
    definition = next(m for m in S.MONSTER_DEFS if m.get("type") == "escravo_vampirico")
    monster = dict(definition, equipment_enabled=True, base_attack_bonus=2,
                   equipped_items=["shortsword", "cloak"])
    with patch.object(S.random, "random", return_value=0.0):
        S._aplicar_material_aleatorio_armadura_monstro(monster)
    assert "manto_linho_engomado" in monster["equipped_items"]
    S._aplicar_equipamentos_monstro(monster)
    armor = next(item for item in monster["equipment_items"] if item.get("kind") == "armor")
    assert armor["id"] == "manto_linho_engomado"
    assert monster["ac"] == 14  # 10 + DES +2 + linho +2


def test_manto_especial_pode_combinar_com_encantamento_sem_perder_o_material():
    definition = next(m for m in S.MONSTER_DEFS if m.get("type") == "escravo_vampirico")
    monster = dict(definition, max_hp=definition["hp"], equipment_enabled=True, base_attack_bonus=2,
                   equipped_items=["shortsword", "manto_linho_engomado"])
    with patch.object(S.random, "random", return_value=0.0), \
            patch.object(S.random, "choice", return_value="manto_coracao_rubro"):
        S._aplicar_encantamentos_escravo_vampirico_spawn(monster)
    S._aplicar_equipamentos_monstro(monster)
    armor = next(item for item in monster["equipment_items"] if item.get("kind") == "armor")
    assert armor["id"] == "manto_coracao_rubro__material_manto_linho_engomado"
    assert armor.get("magical") is True
    assert monster["ac"] == 14
    assert monster["max_hp"] == 20


def test_materiais_da_cria_nao_sorteiam_prata():
    for base in ARMAS:
        with patch.object(S.random, "random", return_value=0.0), \
                patch.object(S.random, "choices", side_effect=lambda population, **_: [population[0]]):
            variante = S._sortear_material_arma_monstro(base, 20, allow_silver=False)
        item = S._DUNGEON_ITEM_CATALOG[variante]
        assert not item.get("silver")
        assert variante == base or any(material in variante for material in (
            "aco_damasco", "obsidiana_ferro", "liga_titanio"))


def test_magia_e_material_se_combinam_e_bite_nao_recebe_bonus_da_arma():
    monster, _ = spawn_cria("shortsword", "chainmail", rolls=[0.0, 0.0, 0.0, 0.0])
    weapon = next(item for item in monster["equipment_items"] if item.get("die"))
    armor = next(item for item in monster["equipment_items"] if item.get("kind") == "armor")

    assert weapon.get("magical") is True
    assert any(material in weapon["id"] for material in (
        "aco_damasco", "obsidiana_ferro", "liga_titanio"))
    assert armor.get("magical") is True
    assert any(material in armor["id"] for material in (
        "aco_damasco", "obsidiana_ferro", "liga_titanio"))
    assert monster["attacks"][0]["atk_bonus"] > monster["attacks"][1]["atk_bonus"]
    assert monster["attacks"][0].get("damage_bonus", 0) > 0
    assert monster["attacks"][1].get("damage_bonus", 0) == 0


if __name__ == "__main__":
    for test in (test_spawn_roda_opcoes_com_pesos_equipados_reais_e_preserva_mordida,
                 test_manto_de_linho_engomado_e_variante_especial_do_manto,
                 test_manto_especial_pode_combinar_com_encantamento_sem_perder_o_material,
                 test_materiais_da_cria_nao_sorteiam_prata,
                 test_magia_e_material_se_combinam_e_bite_nao_recebe_bonus_da_arma):
        test()
    print("OK: equipamento, CA, dois ataques e chances raras da Cria Vampírica")
