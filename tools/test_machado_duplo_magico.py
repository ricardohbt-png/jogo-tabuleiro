from pathlib import Path
import json
import sys

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
import server as S


def main():
    expected = {1: "Machado Duplo Mágico +1",
                2: "Machado Duplo Mágico +2",
                3: "Machado Duplo Mágico +3"}
    items = {item["id"]: item for item in S.SHOP_WEAPONS
             if item["id"] in {f"machado_duplo_magica_mais_{n}" for n in expected}}
    assert len(items) == 3, items.keys()
    for tier, name in expected.items():
        item = items[f"machado_duplo_magica_mais_{tier}"]
        assert item["name"] == name
        assert item["icon"] == "assets/itens/magicas/armas/machado_duplo_magica.png"
        assert item["magical"] and Path(item["icon"]).is_file()

    png = Path("assets/itens/magicas/armas/machado_duplo_magica.png").read_bytes()
    assert png[:8] == b"\x89PNG\r\n\x1a\n" and png[25] == 6, "PNG needs RGBA transparency"

    shops = json.loads(Path("city_shops.json").read_text(encoding="utf-8"))
    ferreiros = [stock["ferreiro_weapon"] for stock in shops.values() if "ferreiro_weapon" in stock]
    assert len(ferreiros) == 8
    assert all(all(f"machado_duplo_magica_mais_{n}" in stock for n in expected)
               for stock in ferreiros)

    editor = Path("tools/editor_catalog.js").read_text(encoding="utf-8")
    localized = Path("src/lang/catalogo.js").read_text(encoding="utf-8")
    assert editor.count('"icon": "assets/itens/magicas/armas/machado_duplo_magica.png"') >= 4
    assert all(f'"pt": "{name}"' in localized for name in expected.values())
    assert '"name": "Machado Duplo de Aço Damasco Mágico +1"' in editor
    print("Machado Duplo Mágico: PNG RGBA, +1/+2/+3, nomes e estoques verificados.")


if __name__ == "__main__":
    main()
