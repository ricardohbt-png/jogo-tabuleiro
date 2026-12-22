"""Talismãs do Despertar: +1 atributo, +1 CA e preço mantido."""
import os
import sys
from copy import deepcopy

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import server as S
from server import GameRoom, make_player


def main():
    room = GameRoom("TEST")
    itens = {item["id"]: item for item in S.SHOP_MERCHANT}
    casos = {
        "talisma_despertar_forca": "str_",
        "talisma_despertar_destreza": "dex",
        "talisma_despertar_inteligencia": "int_",
        "talisma_despertar_constituicao": "con_",
    }
    falhas = 0

    for iid, atributo in casos.items():
        item = itens.get(iid)
        ok = bool(item and item.get("price") == 250
                  and item.get("effect") == atributo and item.get("value") == 1
                  and {b.get("effect"): b.get("value") for b in item.get("bonuses", [])}.get("def_") == 1)
        print(("✅ " if ok else "❌ ") + f"{iid}: +1 {atributo}, +1 CA, 250 PO")
        falhas += not ok
        if not item:
            continue

        hero = make_player("m", "Pedro", "mage", 0)
        ac_antes = hero["ac"]
        atributo_antes = hero[atributo]
        room._equip_into_slot(hero, deepcopy(item), "item1")
        ok_equip = hero["ac"] == ac_antes + 1 and hero[atributo] == atributo_antes + 1
        print(("✅ " if ok_equip else "❌ ") + f"equipar {iid} aplica os dois bônus")
        falhas += not ok_equip

    for iid in ("talisma_ascensao_forca", "talisma_ascensao_destreza",
                "talisma_ascensao_inteligencia", "talisma_ascensao_constituicao"):
        item = itens.get(iid)
        ok = bool(item and item.get("price") == 500 and item.get("value") == 2
                  and not item.get("bonuses"))
        print(("✅ " if ok else "❌ ") + f"{iid} permanece inalterado")
        falhas += not ok

    if falhas:
        print(f"FAIL={falhas}")
        return 1
    print("PASS")
    return 0


if __name__ == "__main__":
    sys.exit(main())
