"""Cetro da Proteção Elemental: catálogo, templos e limite de absorção."""
import sys
import unittest
from pathlib import Path
ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))
import server as S

class CetroProtecaoElementalTests(unittest.TestCase):
    def test_item_templos_e_png(self):
        item = next(i for i in S.SHOP_TEMPLE if i["id"] == "cetro_protecao_elemental")
        self.assertEqual(item["price"], 6000)
        self.assertEqual(item["item_slot"], "weapon")
        self.assertEqual(item["allowed_classes"], ["cleric"])
        self.assertEqual(item["cetro_spell"], "protecao_energia")
        self.assertEqual(item["cetro_cooldown"], 10)
        self.assertEqual(item["cetro_reducao_bonus"], 2)
        temples = [shops["templo"] for shops in S.CITY_SHOPS.values() if "templo" in shops]
        self.assertEqual(len(temples), 7)
        for stock in temples:
            self.assertIn("cetro_protecao_elemental", stock)
        from PIL import Image
        with Image.open(ROOT / item["icon"]) as image:
            self.assertEqual(image.mode, "RGBA")
            self.assertIn(0, image.getchannel("A").getdata())

    def test_lancamento_e_bonus_condicional(self):
        game = (ROOT / "game.js").read_text(encoding="utf-8")
        server = (ROOT / "server.py").read_text(encoding="utf-8")
        self.assertIn("_usarCetroProtecaoElemental()", game)
        self.assertIn("fields.cetro_protecao_elemental = true", game)
        self.assertIn('cetro_protecao_ready_key = "cetro_protecao_ready_round"', server)
        self.assertIn("cetro_protecao_fortalecido = bool(cetro_protecao and magia_conhecida)", server)
        self.assertIn('cetro_reducao_bonus", 2', server)
        self.assertIn('magia["reducao_por_rodada"]', server)
        self.assertIn("cat.item.cetro_protecao_elemental.nome", (ROOT / "src/lang/catalogo.js").read_text(encoding="utf-8"))

if __name__ == "__main__":
    unittest.main()
