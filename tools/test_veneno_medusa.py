"""Veneno da Medusa: preço, imagem, estoque e regra de aplicação."""
import sys
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))
import server as S


class VenenoMedusaTests(unittest.TestCase):
    def test_item_preco_png_e_venda_nos_mercadores(self):
        item = next(i for i in S.SHOP_MERCHANT if i["id"] == "veneno_medusa")
        self.assertEqual(item["price"], 100)
        self.assertEqual(item["item_slot"], "bag")
        self.assertEqual(item["effect"], "coat_poison")
        self.assertEqual(item["veneno_id"], "veneno_medusa")
        self.assertEqual(item["icon"], "assets/itens/veneno_medusa.png")
        self.assertEqual(len([city for city, shops in S.CITY_SHOPS.items()
                              if "veneno_medusa" in shops.get("mercador", [])]), 8)
        self.assertTrue((ROOT / item["icon"]).is_file())

    def test_regra_da_medusa_e_traducoes(self):
        venom = S.VENENOS["veneno_medusa"]
        self.assertEqual(venom["dificuldade"], 15)
        self.assertEqual(venom["dano_falha"], "2d4")
        self.assertEqual(venom["dano_sucesso"], 2)
        self.assertEqual(venom["reducoes_falha"], [("forca", 2), ("constituicao", 2)])
        catalog = (ROOT / "src/lang/catalogo.js").read_text(encoding="utf-8")
        self.assertIn('"cat.item.veneno_medusa.nome"', catalog)
        self.assertIn('"cat.item.veneno_medusa.desc"', catalog)


if __name__ == "__main__":
    unittest.main()
