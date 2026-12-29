"""Preço de referência do veneno especial de loot do Escorpião Gigante."""
import json
import sys
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))
import server as S


class VenenoEscorpiaoAprimoradoPrecoTests(unittest.TestCase):
    def test_valor_e_loot_only_preservado(self):
        item = next(i for i in S.CHEST_ITEMS if i["id"] == "veneno_escorpiao_aprimorado")
        self.assertEqual(item["price"], 30)
        self.assertTrue(item["loot_only"])
        self.assertEqual(item["veneno_id"], "veneno_escorpiao_aprimorado")
        self.assertFalse(any(i["id"] == item["id"] for i in S.SHOP_MERCHANT))
        self.assertFalse(any(item["id"] in shops.get("mercador", [])
                             for shops in S.CITY_SHOPS.values()))

    def test_catalogo_editor_mantem_o_item_como_loot(self):
        source = (ROOT / "tools/editor_catalog.js").read_text(encoding="utf-8")
        payload = source.split("=", 1)[1].split("\n};", 1)[0] + "\n}"
        catalog = json.loads(payload)
        item = next(i for i in catalog["items"] if i["id"] == "veneno_escorpiao_aprimorado")
        self.assertTrue(item["loot_only"])
        self.assertEqual(item["veneno_id"], "veneno_escorpiao_aprimorado")


if __name__ == "__main__":
    unittest.main()
