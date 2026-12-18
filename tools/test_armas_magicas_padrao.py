"""Checks +1 to +3 enchantments for standard weapons."""
import json
from pathlib import Path
import sys

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))
import server


SURCHARGES = {1: 500, 2: 1500, 3: 3500}
EXISTING_PRICES = {
    "espada_magica": 500,
    "espada_magica_mais_2": 1500,
    "espada_magica_mais_3": 3500,
    "lanca_enorme_magica": 530,
}
VARIANTS = [item for item in server.SHOP_WEAPONS if item.get("weapon_magic_bonus")]


def _source_id(item):
    ident = item["id"]
    if ident.startswith("espada_magica"):
        return "shortsword"
    if ident == "lanca_enorme_magica":
        return "lanca_enorme"
    tier = item["weapon_magic_bonus"]
    return ident.removesuffix(f"_magica_mais_{tier}")


def main():
    for weapon in server.SHOP_WEAPONS:
        icon = weapon.get("icon") or f"assets/itens/{weapon['id']}.png"
        magica = server._arma_brilha(weapon) or server._arma_brilha(server.WEAPONS.get(weapon["id"], {}))
        assert ("assets/itens/magicas/armas/" in icon.replace("\\", "/")) == magica, (weapon["id"], icon)
        assert Path(ROOT / icon).is_file(), (weapon["id"], icon)

    assert len(VARIANTS) == 75, len(VARIANTS)
    assert {tier: sum(item["weapon_magic_bonus"] == tier for item in VARIANTS)
            for tier in SURCHARGES} == {1: 25, 2: 25, 3: 25}
    shop = {item["id"]: item for item in server.SHOP_WEAPONS}
    for item in VARIANTS:
        tier = item["weapon_magic_bonus"]
        source_id = _source_id(item)
        source = shop[source_id]
        assert item["magical"] is True
        assert item["atk_bonus"] == tier, item["id"]
        assert item["damage_bonus"] == tier, item["id"]
        if item["id"] in EXISTING_PRICES:
            assert item["price"] == EXISTING_PRICES[item["id"]]
        else:
            assert item["price"] == source["price"] + SURCHARGES[tier], item["id"]
        assert Path(ROOT / item["icon"]).is_file(), (item["id"], item["icon"])
        assert item["id"] in server.WEAPONS
        assert server.WEAPONS[item["id"]]["atk_bonus"] == tier
        assert f"cat.item.{item['id']}.nome" in server.LANG_STRINGS
        assert f"cat.item.{item['id']}.desc" in server.LANG_STRINGS

    shops = json.loads((ROOT / "city_shops.json").read_text(encoding="utf-8"))
    assert len(shops) == 8
    ids = {item["id"] for item in VARIANTS}
    for city_id, city in shops.items():
        stock = set(city["ferreiro_weapon"])
        assert ids <= stock, (city_id, ids - stock)

    editor = (ROOT / "tools" / "editor_catalog.js").read_text(encoding="utf-8")
    assert editor.count('"weapon_magic_bonus"') == 75
    print("Armas padrão mágicas +1 a +3: 75 variantes, preço, combate, PNG, traduções, editor e 8 ferreiros verificados.")


if __name__ == "__main__":
    main()
