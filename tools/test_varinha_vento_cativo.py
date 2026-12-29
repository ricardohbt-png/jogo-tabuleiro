"""Varinha do Vento Cativo: catálogo, aba Arcanus, arte e contrato de conjuração."""
import json
import os
import sys
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))
import server as S


class VarinhaVentoCativoTests(unittest.TestCase):
    def test_catalogo_e_estoque_exclusivo_do_arcanus(self):
        item = next(i for i in S.SHOP_MERCHANT if i["id"] == "varinha_vento_cativo")
        self.assertEqual(item["price"], 3500)
        self.assertEqual(item["item_slot"], "item")
        self.assertEqual(item["allowed_classes"], ["mage"])
        self.assertEqual(item["wand_spell"], "jato_ar")
        self.assertEqual(item["wand_cooldown"], 10)
        self.assertEqual(item["wand_push_bonus"], 2)
        self.assertIn("varinha_vento_cativo", S.CITY_SHOPS["porto_saledo"]["arcanus"])
        self.assertFalse(any("varinha_vento_cativo" in shops.get("arcanus", [])
                             for city, shops in S.CITY_SHOPS.items() if city != "porto_saledo"))
        self.assertTrue((ROOT / item["icon"]).is_file())

    def test_cliente_separa_varinhas_no_arcanus(self):
        gs = (ROOT / "src/gameState.js").read_text(encoding="utf-8")
        game = (ROOT / "game.js").read_text(encoding="utf-8")
        lang = (ROOT / "src/lang/interface.js").read_text(encoding="utf-8")
        self.assertIn("if (item.wand_spell) return 'varinhas';", gs)
        self.assertIn("['grimorios','consumiveis','pergaminhos','varinhas','cetros']", game)
        self.assertIn("if (item.cetro) return 'cetros';", gs)
        self.assertIn('"ui.loja.aba.varinhas"', lang)

    def test_conjuracao_e_efeito_fortalecido_com_recarga(self):
        source = (ROOT / "server.py").read_text(encoding="utf-8")
        self.assertIn('varinha_ready_key = "varinha_vento_ready_round"', source)
        self.assertIn('data.get("_varinha_vento_fortalecida")', source)
        self.assertIn('push += int((varinha or {}).get("wand_push_bonus", 2) or 2)', source)
        self.assertIn('varinha_item[varinha_ready_key] = round_atual + int(', source)


if __name__ == "__main__":
    unittest.main()
