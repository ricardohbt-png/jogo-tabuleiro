"""Catálogo da aba Cena: cada item traz categoria (c) e marca de mágico (m)."""
import sys, unittest
sys.path.insert(0, ".")
import server as S


class CatalogoCena(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        r = S.GameRoom.__new__(S.GameRoom)
        if hasattr(S.GameRoom, "_cena_cache"):
            del S.GameRoom._cena_cache
        cls.itens = {i["id"]: i for i in r._cena_catalogo()["itens"]}

    def test_toda_entrada_tem_categoria_valida(self):
        validas = {"arma", "escudo", "armadura", "elmo", "anel", "botas", "consumivel"}
        for i in self.itens.values():
            self.assertIn(i.get("c"), validas, i["id"])

    def test_categorias_conhecidas(self):
        esperado = {"sword": "arma", "escudo_g": "escudo", "couro_do_vigor": "armadura",
                    "anel_protecao": "anel", "helm_iron": "elmo", "boots": "botas",
                    "health_potion_small": "consumivel"}
        for k, c in esperado.items():
            self.assertEqual(self.itens[k]["c"], c, k)

    def test_cada_categoria_tem_itens(self):
        for c in ("arma", "escudo", "armadura", "elmo", "anel", "botas", "consumivel"):
            self.assertTrue(any(i["c"] == c for i in self.itens.values()), c)

    def test_magico(self):
        for k in ("espada_magica", "couro_do_vigor", "armadura_runica", "manto_das_sombras", "cota_malha_mais_1"):
            self.assertTrue(self.itens[k].get("m"), k)
        for k in ("sword", "escudo_g", "escudo_p"):
            self.assertFalse(self.itens[k].get("m"), k)

    def test_consumivel_nunca_e_magico_nem_perde_o_tipo_antigo(self):
        self.assertFalse(self.itens["health_potion_small"].get("m"))
        self.assertEqual(self.itens["sword"]["t"], "e")
        self.assertEqual(self.itens["health_potion_small"]["t"], "c")


if __name__ == "__main__":
    unittest.main(verbosity=1)
