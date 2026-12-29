"""Varinha do Sono Profundo: catálogo, estoque, CD, recarga e PNG."""
import sys
import unittest
from pathlib import Path
ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))
import server as S

class VarinhaSonoProfundoTests(unittest.TestCase):
    def test_item_estoque_e_arte(self):
        item = next(i for i in S.SHOP_MERCHANT if i["id"] == "varinha_sono_profundo")
        self.assertEqual(item["price"], 4500)
        self.assertEqual(item["item_slot"], "item")
        self.assertEqual(item["allowed_classes"], ["mage"])
        self.assertEqual(item["wand_spell"], "sono")
        self.assertEqual(item["wand_cooldown"], 10)
        self.assertEqual(item["wand_spell_dc_bonus"], 1)
        self.assertIn("varinha_sono_profundo", S.CITY_SHOPS["porto_saledo"]["arcanus"])
        self.assertTrue((ROOT / item["icon"]).is_file())
        from PIL import Image
        with Image.open(ROOT / item["icon"]) as image:
            self.assertEqual(image.mode, "RGBA")
            self.assertIn(0, image.getchannel("A").getdata())

    def test_fluxo_cliente_servidor_e_localizacao(self):
        game = (ROOT / "game.js").read_text(encoding="utf-8")
        server = (ROOT / "server.py").read_text(encoding="utf-8")
        interface = (ROOT / "src/lang/interface.js").read_text(encoding="utf-8")
        catalog = (ROOT / "src/lang/catalogo.js").read_text(encoding="utf-8")
        self.assertIn("_usarVarinhaSonoProfundo()", game)
        self.assertIn("fields.varinha_sono_profundo = true", game)
        self.assertIn('varinha_sono_ready_key = "varinha_sono_ready_round"', server)
        self.assertIn("varinha_sono_fortalecida", server)
        self.assertIn('dc_bonus += int(varinha_sono_item.get("wand_spell_dc_bonus", 1) or 1)', server)
        self.assertIn("ui.item.varinha_sono_habilidade", interface)
        self.assertIn("cat.item.varinha_sono_profundo.nome", catalog)

if __name__ == "__main__":
    unittest.main()
