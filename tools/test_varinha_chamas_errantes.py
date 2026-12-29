"""Varinha das Chamas Errantes: catálogo, estoque, abas e recarga."""
import os
import sys
import unittest
from pathlib import Path
ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))
import server as S

class VarinhaChamasErrantesTests(unittest.TestCase):
    def test_item_estoque_e_arte(self):
        item = next(i for i in S.SHOP_MERCHANT if i["id"] == "varinha_chamas_errantes")
        self.assertEqual(item["price"], 4500)
        self.assertEqual(item["item_slot"], "item")
        self.assertEqual(item["allowed_classes"], ["mage"])
        self.assertEqual(item["wand_spell"], "bola_fogo")
        self.assertEqual(item["wand_cooldown"], 10)
        self.assertEqual(item["wand_fire_duration_bonus"], 1)
        self.assertIn("varinha_chamas_errantes", S.CITY_SHOPS["porto_saledo"]["arcanus"])
        self.assertTrue((ROOT / item["icon"]).is_file())

    def test_fluxo_cliente_e_servidor(self):
        game = (ROOT / "game.js").read_text(encoding="utf-8")
        server = (ROOT / "server.py").read_text(encoding="utf-8")
        self.assertIn("_usarVarinhaChamasErrantes()", game)
        self.assertIn("fields.varinha_chamas_errantes = true", game)
        self.assertIn('varinha_chamas_ready_key = "varinha_chamas_ready_round"', server)
        self.assertIn('data.get("_varinha_chamas_fortalecida")', server)
        self.assertIn('wand_fire_duration_bonus', server)

if __name__ == "__main__":
    unittest.main()
