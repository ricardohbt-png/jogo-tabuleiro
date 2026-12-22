"""Talismãs da Transcendência: +4 no atributo, +1 CA e estoque dos Mercadores."""
import os
import sys
from copy import deepcopy

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import server as S
from server import GameRoom, make_player


def main():
    room = GameRoom("TEST")
    ids = {
        "talisma_transcendencia_forca": "str_",
        "talisma_transcendencia_destreza": "dex",
        "talisma_transcendencia_inteligencia": "int_",
        "talisma_transcendencia_constituicao": "con_",
    }
    merchant = {item["id"]: item for item in S.SHOP_MERCHANT}
    falhas = 0
    for iid, attr in ids.items():
        item = merchant.get(iid)
        valid = bool(item and item.get("price") == 1500 and item.get("effect") == attr
                     and item.get("value") == 4 and item.get("magical")
                     and item.get("icon") == "assets/itens/medalhao_transcendencia.png"
                     and {b.get("effect"): b.get("value") for b in item.get("bonuses", [])}.get("def_") == 1)
        print(("✅ " if valid else "❌ ") + f"{iid}: +4 {attr}, +1 CA, 1.500 PO")
        falhas += not valid
        if not item:
            continue
        hero = make_player("m", "Pedro", "mage", 0)
        hero["gear"]["item1"] = None
        ac_before, attr_before = hero["ac"], hero[attr]
        room._equip_into_slot(hero, deepcopy(item), "item1")
        total_expected_ac = ac_before + 1
        if attr == "dex":
            total_expected_ac += 2
        equipped = hero[attr] == attr_before + 4 and hero["ac"] == total_expected_ac
        print(("✅ " if equipped else "❌ ") + f"equipar {iid} aplica atributo e CA (CA {hero['ac']})")
        falhas += not equipped

    for city, shops in S.CITY_SHOPS.items():
        stock = set(shops.get("mercador", []))
        visible = {item["id"] for item in S._city_shop_items(city, "mercador")}
        available = set(ids).issubset(stock) and set(ids).issubset(visible)
        print(("✅ " if available else "❌ ") + f"quatro variantes disponíveis no Mercador de {city}")
        falhas += not available

    if falhas:
        print(f"FAIL={falhas}")
        return 1
    print("PASS")
    return 0


if __name__ == "__main__":
    sys.exit(main())
