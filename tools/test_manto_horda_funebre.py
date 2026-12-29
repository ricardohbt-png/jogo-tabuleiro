"""Mantos da Horda Fúnebre: catálogo, lojas, bônus e manutenção dos minions."""
from copy import deepcopy
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import server as S
from server import GameRoom, make_player


def check(name, cond):
    print(("  ✅ " if cond else "  ❌ ") + name)
    return bool(cond)


def main():
    ids = ("manto_horda_funebre", "manto_horda_funebre_superior")
    armaduras = {item["id"]: item for item in S.SHOP_ARMORS}
    mercador = {item["id"]: item for item in S.SHOP_MERCHANT}
    falhas = 0

    for iid, preco, ca, pv, slots in (
        (ids[0], 5000, 2, 3, 2),
        (ids[1], 12500, 3, 5, 4),
    ):
        item = armaduras.get(iid)
        falhas += not check(f"{iid} definido como armadura", item is not None and item.get("kind") == "armor")
        if item:
            falhas += not check(f"{iid} preço e CA", item.get("price") == preco and item.get("ac_bonus") == ca)
            falhas += not check(f"{iid} PV e slots", {b.get("effect"): b.get("value") for b in item.get("bonuses", [])}.get("maxhp") == pv and {b.get("effect"): b.get("value") for b in item.get("bonuses", [])}.get("reviver_slots") == slots)
            falhas += not check(f"{iid} desconto de manutenção global", {b.get("effect"): b.get("value") for b in item.get("bonuses", [])}.get("undead_upkeep_discount") == 1)
            falhas += not check(f"{iid} exclusivo do Mago", item.get("allowed_classes") == ["mage"])
            falhas += not check(f"{iid} imagem presente", os.path.isfile(os.path.join(os.path.dirname(__file__), "..", item.get("icon", ""))))
        falhas += not check(f"{iid} não está na fonte SHOP_MERCHANT", iid not in mercador)

    for cidade, lojas in S.CITY_SHOPS.items():
        falhas += not check(f"estoque de Mercador em {cidade} não contém os mantos", all(iid not in lojas.get("mercador", []) for iid in ids))
        itens_visiveis = {item["id"] for item in S._city_shop_items(cidade, "mercador")}
        falhas += not check(f"Mercador de {cidade} não exibe os mantos", all(iid not in itens_visiveis for iid in ids))
        falhas += not check(f"estoque do Ferreiro em {cidade} contém os dois mantos", all(iid in lojas.get("ferreiro_armor", []) for iid in ids))
        armaduras_visiveis = {item["id"] for item in S._city_shop_items(cidade, "ferreiro_armor")}
        falhas += not check(f"Ferreiro de {cidade} resolve os dois mantos", all(iid in armaduras_visiveis for iid in ids))

    room = GameRoom("TEST")
    mage = make_player("m", "Pedro", "mage", 0)
    mage["int_"] = 18
    mage["level"] = 1
    mage["gear"] = {"armor": None}
    falhas += not check("slots base = 4", room._reviver_slots_max(mage) == 4)

    for iid, esperado in ((ids[0], 6), (ids[1], 8)):
        mage["gear"]["armor"] = dict(armaduras[iid])
        S._recalcular_bonus_do_equipamento(mage)
        falhas += not check(f"{iid} aumenta Slots de Controle", room._reviver_slots_max(mage) == esperado)
        falhas += not check(f"{iid} desconto limita manutenção total a 1", room._custo_manutencao_animados(mage, 5) == 4)
    mage["gear"]["armor"] = None
    S._recalcular_bonus_do_equipamento(mage)
    falhas += not check("desequipar remove bônus e desconto", room._reviver_slots_max(mage) == 4 and room._custo_manutencao_animados(mage, 5) == 5)

    equipado = make_player("equip", "Pedro", "mage", 0)
    room._equip_into_slot(equipado, deepcopy(armaduras[ids[0]]), "armor")
    falhas += not check("item do Ferreiro equipa como manto", equipado["gear"]["armor"].get("id") == ids[0])
    falhas += not check("equipar aplica CA, PV, slots e desconto", equipado["ac"] == 13 and equipado["max_hp"] == 10 and room._reviver_slots_max(equipado) == 6 and room._custo_manutencao_animados(equipado, 3) == 2)

    if falhas:
        print(f"\nFAIL={falhas}")
        return 1
    print("\nPASS")
    return 0


if __name__ == "__main__":
    sys.exit(main())
