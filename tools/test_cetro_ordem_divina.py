"""Cetro da Ordem Divina: estoque Arcanus, acesso e bônus de CD."""
import sys
import unittest
from pathlib import Path
ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))
import server as S

class CetroOrdemDivinaTests(unittest.TestCase):
    def test_item_estoque_e_arte(self):
        item = next(i for i in S.SHOP_MERCHANT if i["id"] == "cetro_ordem_divina")
        self.assertEqual(item["price"], 4500)
        self.assertEqual(item["allowed_classes"], ["cleric"])
        self.assertEqual(item["cetro_spell"], "comando")
        self.assertEqual(item["cetro_cooldown"], 10)
        self.assertEqual(item["cetro_cd_bonus"], 1)
        self.assertIn("cetro_ordem_divina", S.CITY_SHOPS["porto_saledo"]["arcanus"])
        self.assertTrue((ROOT / item["icon"]).is_file())
        from PIL import Image
        with Image.open(ROOT / item["icon"]) as image:
            self.assertEqual(image.mode, "RGBA")
            self.assertIn(0, image.getchannel("A").getdata())

    def test_fluxo_cliente_servidor_e_aba(self):
        game = (ROOT / "game.js").read_text(encoding="utf-8")
        state = (ROOT / "src/gameState.js").read_text(encoding="utf-8")
        server = (ROOT / "server.py").read_text(encoding="utf-8")
        self.assertIn("_usarCetroOrdemDivina()", game)
        self.assertIn("fields.cetro_ordem_divina = true", game)
        self.assertIn("'cetros'", game)
        self.assertIn("if (item.cetro) return 'cetros'", state)
        self.assertIn('cetro_ordem_ready_key = "cetro_comando_ready_round"', server)
        self.assertIn("cetro_ordem_fortalecido = bool(cetro_ordem_divina and magia_conhecida)", server)
        self.assertIn('cetro_ordem_item.get("cetro_cd_bonus", 1)', server)
        self.assertIn('dc_bonus += int(cetro_ordem_item.get("cetro_cd_bonus", 1) or 1)', server)

if __name__ == "__main__":
    unittest.main()
