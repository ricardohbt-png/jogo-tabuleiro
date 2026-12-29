"""Cetro do Raio Divino: loja, acesso, dano extra e imagem."""
import sys
import unittest
from pathlib import Path
ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))
import server as S

class CetroRaioDivinoTests(unittest.TestCase):
    def test_item_e_lojas(self):
        item = next(i for i in S.SHOP_TEMPLE if i["id"] == "cetro_raio_divino")
        self.assertEqual(item["price"], 8500)
        self.assertEqual(item["item_slot"], "weapon")
        self.assertEqual(item["allowed_classes"], ["cleric"])
        self.assertEqual(item["cetro_spell"], "raio_divino")
        self.assertEqual(item["cetro_cooldown"], 15)
        self.assertEqual(item["cetro_dano_bonus"], "1d6")
        for city, shops in S.CITY_SHOPS.items():
            if "templo" in shops:
                self.assertIn("cetro_raio_divino", shops["templo"], city)
        from PIL import Image
        with Image.open(ROOT / item["icon"]) as image:
            self.assertEqual(image.mode, "RGBA")
            self.assertIn(0, image.getchannel("A").getdata())

    def test_fluxo(self):
        game = (ROOT / "game.js").read_text(encoding="utf-8")
        server = (ROOT / "server.py").read_text(encoding="utf-8")
        self.assertIn("_usarCetroRaioDivino()", game)
        self.assertIn("fields.cetro_raio_divino = true", game)
        self.assertIn('cetro_raio_ready_key = "cetro_raio_divino_ready_round"', server)
        self.assertIn('_cetro_raio_divino_fortalecido', server)
        self.assertIn('cetro_raio_item.get("cetro_cooldown", 15)', server)
        self.assertIn('arma.get("cetro_dano_bonus", "1d6")', server)

if __name__ == "__main__":
    unittest.main()
