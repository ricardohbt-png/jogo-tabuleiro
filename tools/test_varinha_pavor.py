"""Varinha do Pavor: item, estoque, arte e fluxo de conjuração."""
import sys
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))
import server as S


class VarinhaPavorTests(unittest.TestCase):
    def test_item_estoque_e_arte(self):
        item = next(i for i in S.SHOP_MERCHANT if i["id"] == "varinha_pavor")
        self.assertEqual(item["price"], 4500)
        self.assertEqual(item["item_slot"], "item")
        self.assertEqual(item["allowed_classes"], ["mage"])
        self.assertEqual(item["wand_spell"], "medo")
        self.assertEqual(item["wand_cooldown"], 10)
        self.assertEqual(item["wand_spell_dc_bonus"], 1)
        self.assertIn("varinha_pavor", S.CITY_SHOPS["porto_saledo"]["arcanus"])
        self.assertFalse(any("varinha_pavor" in shops.get("arcanus", [])
                             for city, shops in S.CITY_SHOPS.items() if city != "porto_saledo"))
        from PIL import Image
        with Image.open(ROOT / item["icon"]) as image:
            self.assertEqual(image.mode, "RGBA")
            self.assertIn(0, image.getchannel("A").getdata())

    def test_fluxo_cliente_servidor_e_localizacao(self):
        game = (ROOT / "game.js").read_text(encoding="utf-8")
        server = (ROOT / "server.py").read_text(encoding="utf-8")
        interface = (ROOT / "src/lang/interface.js").read_text(encoding="utf-8")
        catalog = (ROOT / "src/lang/catalogo.js").read_text(encoding="utf-8")
        self.assertIn("_usarVarinhaPavor()", game)
        self.assertIn("fields.varinha_pavor = true", game)
        self.assertIn('varinha_pavor_ready_key = "varinha_pavor_ready_round"', server)
        self.assertIn("varinha_pavor_fortalecida", server)
        self.assertIn('dc_bonus += int(varinha_pavor_item.get("wand_spell_dc_bonus", 1) or 1)', server)
        self.assertIn("ui.item.varinha_pavor_habilidade", interface)
        self.assertIn("cat.item.varinha_pavor.nome", catalog)


if __name__ == "__main__":
    unittest.main()
