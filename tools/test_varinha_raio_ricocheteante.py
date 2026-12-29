"""Varinha do Raio Ricocheteante: catálogo, estoque, regra de retorno e arte."""
import sys
import unittest
from pathlib import Path
ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))
import server as S

class VarinhaRaioRicocheteanteTests(unittest.TestCase):
    def test_item_estoque_e_arte(self):
        item = next(i for i in S.SHOP_MERCHANT if i["id"] == "varinha_raio_ricocheteante")
        self.assertEqual(item["price"], 4000)
        self.assertEqual(item["item_slot"], "item")
        self.assertEqual(item["allowed_classes"], ["mage"])
        self.assertEqual(item["wand_spell"], "relampago")
        self.assertEqual(item["wand_cooldown"], 12)
        self.assertEqual(item["wand_return_damage_bonus"], "1d6")
        self.assertIn("varinha_raio_ricocheteante", S.CITY_SHOPS["porto_saledo"]["arcanus"])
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
        self.assertIn("_usarVarinhaRaioRicocheteante()", game)
        self.assertIn("fields.varinha_raio_ricocheteante = true", game)
        self.assertIn('varinha_raio_ready_key = "varinha_raio_ready_round"', server)
        self.assertIn('data or {}).get("_varinha_raio_fortalecida")', server)
        self.assertIn('"wand_return_damage_bonus"', server)
        self.assertIn("ui.item.varinha_raio_habilidade", interface)
        self.assertIn("cat.item.varinha_raio_ricocheteante.nome", catalog)
        self.assertIn("seq_i >= primeiro_retorno", server)

if __name__ == "__main__":
    unittest.main()

