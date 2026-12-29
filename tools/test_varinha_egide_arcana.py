"""Varinha da Égide Arcana: cadastro, recarga e redução da barreira."""
import sys
import unittest
from pathlib import Path
ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))
import server as S

class VarinhaEgideArcanaTests(unittest.TestCase):
    def test_item_estoque_e_png(self):
        item = next(i for i in S.SHOP_MERCHANT if i["id"] == "varinha_egide_arcana")
        self.assertEqual(item["price"], 4500)
        self.assertEqual(item["allowed_classes"], ["mage"])
        self.assertEqual(item["wand_spell"], "barreira_arcana")
        self.assertEqual(item["wand_cooldown"], 10)
        self.assertEqual(item["wand_barrier_reduction_bonus"], 2)
        self.assertIn("varinha_egide_arcana", S.CITY_SHOPS["porto_saledo"]["arcanus"])
        self.assertTrue((ROOT / item["icon"]).is_file())
        from PIL import Image
        with Image.open(ROOT / item["icon"]) as image:
            self.assertEqual(image.mode, "RGBA")
            self.assertIn(0, image.getchannel("A").getdata())

    def test_fluxo_e_fortalecimento_condicional(self):
        game = (ROOT / "game.js").read_text(encoding="utf-8")
        server = (ROOT / "server.py").read_text(encoding="utf-8")
        self.assertIn("_usarVarinhaEgideArcana()", game)
        self.assertIn("fields.varinha_egide_arcana = true", game)
        self.assertIn('varinha_egide_ready_key = "varinha_egide_ready_round"', server)
        self.assertIn("varinha_egide_fortalecida = bool(varinha_egide and magia_conhecida)", server)
        self.assertIn('magia["reducao_dano"]', server)
        self.assertIn('wand_barrier_reduction_bonus', server)
        self.assertIn("ui.item.varinha_egide_habilidade", (ROOT / "src/lang/interface.js").read_text(encoding="utf-8"))
        self.assertIn("cat.item.varinha_egide_arcana.nome", (ROOT / "src/lang/catalogo.js").read_text(encoding="utf-8"))

if __name__ == "__main__":
    unittest.main()
