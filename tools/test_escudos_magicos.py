"""Checks magical shield variants, visuals, translations, editor export and shops."""
import json
from pathlib import Path
import sys

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))
import server


SURCHARGES = {1: 550, 2: 1500, 3: 3500}
VARIANTS = [item for item in server.SHOP_ARMORS if item.get("shield_magic_bonus")]


def main():
    assert len(VARIANTS) == 48, len(VARIANTS)
    assert {tier: sum(item["shield_magic_bonus"] == tier for item in VARIANTS)
            for tier in SURCHARGES} == {1: 16, 2: 16, 3: 16}
    catalog = {item["id"]: item for item in server.SHOP_ARMORS}
    preserved = (
        "damage_reduction", "allowed_classes", "corrosion_materials",
        "corrosion_immunities", "corrosion_max", "corrosao_resistente",
        "corrosao_niveis_penalidade", "corrosao_penalidade_max", "bonuses",
    )
    for item in VARIANTS:
        tier = item["shield_magic_bonus"]
        source_id = item["id"].removesuffix(f"_magico_mais_{tier}")
        source = catalog[source_id]
        assert item["ac_bonus"] == source["ac_bonus"] + tier, item["id"]
        assert item["price"] == source["price"] + SURCHARGES[tier], item["id"]
        assert item["magical"] is True
        assert item["icon"].startswith("assets/itens/magicas/")
        assert (ROOT / item["icon"]).is_file(), (item["id"], item["icon"])
        for field in preserved:
            assert item.get(field) == source.get(field), (item["id"], field)
        assert f"cat.item.{item['id']}.nome" in server.LANG_STRINGS
        assert f"cat.item.{item['id']}.desc" in server.LANG_STRINGS

    shops = json.loads((ROOT / "city_shops.json").read_text(encoding="utf-8"))
    assert len(shops) == 8
    ids = {item["id"] for item in VARIANTS}
    for city_id, city in shops.items():
        stock = set(city["ferreiro_armor"])
        assert ids <= stock, (city_id, ids - stock)

    editor = (ROOT / "tools" / "editor_catalog.js").read_text(encoding="utf-8")
    assert editor.count('"shield_magic_bonus"') == 48
    print("Escudos mágicos +1 a +3: 48 variantes, preços, propriedades, PNGs, traduções, editor e 8 ferreiros verificados.")


if __name__ == "__main__":
    main()
