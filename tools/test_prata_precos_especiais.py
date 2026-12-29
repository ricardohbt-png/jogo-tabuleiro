"""Preços de prata de armas especiais somam o custo do metal ao item-base."""
from pathlib import Path
import json
import sys

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))
import server as S


def weapon(item_id):
    return next(item for item in S.SHOP_WEAPONS if item["id"] == item_id)


def test_prices():
    expected = {
        "espada_juramento_inquebrantavel_prata": 2250,
        "maca_voto_guardiao_prata": 1700,
        "adaga_retorno_prata": 850,
        "rapieira_do_dueto_prata": 260,
        "gancho_escorpiao_superior_prata": 980,
    }
    for item_id, price in expected.items():
        item = weapon(item_id)
        assert item["price"] == price, (item_id, item["price"], price)
        assert item.get("silver") is True, item_id

    # A prata do gancho-base continua sendo dez vezes o preço do próprio gancho.
    assert weapon("gancho_corrente_prata")["price"] == 800

    shops = json.loads((ROOT / "city_shops.json").read_text(encoding="utf-8"))
    for city in shops.values():
        for shop_id in ("ferreiro_weapon",):
            if shop_id in city:
                stock = city[shop_id]
                for item_id in expected:
                    assert item_id in stock, (city.get("name", ""), item_id)


if __name__ == "__main__":
    test_prices()
    print("OK: 5 armas de prata especiais e estoque validados")
