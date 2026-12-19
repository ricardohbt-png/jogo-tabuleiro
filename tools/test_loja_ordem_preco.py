"""Itens das lojas saem do mais barato ao mais caro (por dentro de cada aba), em toda cidade.
Roda da raiz: python -X utf8 tools/test_loja_ordem_preco.py"""
import os
import sys
import unittest

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, RAIZ)
import server as S


def blocos(nome, itens):
    """Taverna tem dois blocos (refeições de balcão, depois o resto); as demais lojas, um."""
    if nome != "taverna":
        return [itens]
    balcao = [i for i in itens if i.get("effect") == "meal_survival" and not i.get("item_slot")]
    return [balcao, itens[len(balcao):]]


def lojas_da_cidade(cidade):
    r = S.GameRoom("ORDEM")
    r.world_location = cidade
    shops = r._city_state_payload()["shops"]
    return {"ferreiro.weapons": shops["ferreiro"]["weapons"], "ferreiro.armors": shops["ferreiro"]["armors"],
            "ferreiro.ammo": shops["ferreiro"]["ammo"], "mercador": shops["mercador"],
            "arcanus": shops["arcanus"], "templo": shops["templo"], "taverna": shops["taverna"]}


class OrdemPorPrecoTests(unittest.TestCase):
    def test_taverna_comeca_pelas_refeicoes_de_balcao(self):
        for cidade in S.CITY_SHOPS:
            itens = lojas_da_cidade(cidade)["taverna"]
            if not itens:
                continue
            ids = [i["id"] for i in itens]
            n = sum(1 for i in itens if i.get("effect") == "meal_survival" and not i.get("item_slot"))
            balcao, resto = itens[:n], itens[n:]
            self.assertTrue(all(i.get("effect") == "meal_survival" and not i.get("item_slot") for i in balcao), (cidade, ids))
            self.assertFalse(any(i.get("effect") == "meal_survival" and not i.get("item_slot") for i in resto), (cidade, ids))
            for parte in (balcao, resto):
                precos = [i.get("price") or 0 for i in parte]
                self.assertEqual(precos, sorted(precos), cidade)

    def test_toda_loja_de_toda_cidade_esta_em_ordem_crescente(self):
        total = 0
        for cidade in S.CITY_SHOPS:
            for nome, itens in lojas_da_cidade(cidade).items():
                for parte in blocos(nome, itens):
                    precos = [i.get("price") or 0 for i in parte]
                    self.assertEqual(precos, sorted(precos), (cidade, nome))
                total += len(itens)
        self.assertGreater(total, 500)

    def test_nada_some_nem_duplica(self):
        cidade = "alva_e_luz"
        itens = lojas_da_cidade(cidade)["ferreiro.weapons"]
        ids = [i["id"] for i in S._city_shop_items(cidade, "ferreiro_weapon")]
        self.assertEqual(sorted(i["id"] for i in itens), sorted(ids))

    def test_preco_igual_mantem_a_ordem_de_cadastro(self):
        itens = [{"id": "c", "price": 5}, {"id": "a", "price": 1}, {"id": "b", "price": 5}, {"id": "z"}]
        self.assertEqual([i["id"] for i in S._por_preco_crescente(itens)], ["z", "a", "c", "b"])

    def test_preco_ajustado_da_cidade_vale_na_ordem(self):
        r = S.GameRoom("ORDEM2")
        r.world_location = "vila_dos_charcos"
        r.fatos = {"charcos_criancas_mortas"}
        for nome, itens in lojas_da_cidade("vila_dos_charcos").items():
            for parte in blocos(nome, itens):
                precos = [i.get("price") or 0 for i in parte]
                self.assertEqual(precos, sorted(precos), nome)


if __name__ == "__main__":
    unittest.main()
