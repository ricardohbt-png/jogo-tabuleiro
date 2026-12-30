"""Tesouro do mapa: receita e distribuição (tesouro.py, puro)."""
import os
import random
import sys
import unittest
from copy import deepcopy

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import tesouro as T  # noqa: E402

DECOR = {n: {"loot_capaz": True} for n in ("barril", "estante_armas", "estante_livros", "cama", "estante", "barril_destilado")}
DECOR["pedra"] = {"loot_capaz": False}

CAT = {
    "pao": {"id": "pao", "item_slot": "bag", "effect": "food", "price": 2},
    "cura": {"id": "cura", "item_slot": "bag", "effect": "heal", "price": 30},
    "anel_bom": {"id": "anel_bom", "item_slot": "ring", "magical": True, "price": 300},
    "anel_fraco": {"id": "anel_fraco", "item_slot": "ring", "magical": True, "price": 100},
    "cajado": {"id": "cajado", "magical": True, "price": 200, "allowed_classes": ["mage"]},
    "machado": {"id": "machado", "magical": True, "price": 250, "allowed_classes": ["warrior"]},
    "espada": {"id": "espada", "price": 40},
    "gema": {"id": "gema", "item_slot": "bag", "effect": "treasure", "price": 500},
    "perg": {"id": "perg", "item_slot": "bag", "effect": "scroll", "price": 50},
    "olho": {"id": "olho", "item_slot": "ring", "magical": True, "price": 100},
    "espada_prata": {"id": "espada_prata", "price": 90},
    "manto__material_linho": {"id": "manto__material_linho", "price": 60},
}


def masmorra():
    """10x5 toda de chão, entrada à esquerda, parede isolando a coluna 9."""
    tiles = [[1] * 10 for _ in range(5)]
    for y in range(5):
        tiles[y][8] = 0
    decor = lambda i, t, x, y, **k: dict({"id": i, "type": t, "pos": [x, y], "loot": None}, **k)
    return {
        "grid": {"w": 10, "h": 5}, "tiles": tiles, "entrance": {"x": 0, "y": 2},
        "expected_party": {"heroes": 4, "level": 1},
        "rooms": [{"id": "r1", "x": 0, "y": 0, "w": 8, "h": 5, "role": "entrance"}],
        "chests": [{"pos": [2, 0]}, {"pos": [4, 0]}],
        "decorations": [decor("d1", "barril", 1, 4), decor("d2", "estante_armas", 3, 4),
                        decor("d3", "estante_livros", 5, 4), decor("d4", "cama", 7, 4)],
        "traps": [], "secret_passages": [],
    }


def receita(**k):
    base = {"fixos": [], "achados": 4, "moedas": 300,
            "categorias": ["magicos", "pocoes", "comida", "equipamento"], "generosidade": "normal"}
    base.update(k)
    return T.normalizar_receita(base)


def dist(defn, rec, semente=1, classes=("warrior", "mage"), ja=(), **k):
    return T.distribuir(defn, rec, catalogo=CAT, decor_types=DECOR, classes=set(classes),
                        ja_sorteados=set(ja), rng=random.Random(semente), **k)


def ids_do_plano(plano):
    return [it["id"] for l in plano["lugares"] for it in l["itens"]] + plano["sobra"]


class TesouroTests(unittest.TestCase):
    def test_normalizar_descarta_vazio_e_limita(self):
        r = T.normalizar_receita({"achados": 99, "moedas": -5})
        self.assertEqual((r["achados"], r["moedas"]), (T.MAX_ACHADOS, 0))
        self.assertEqual(r["categorias"], list(T.CATEGORIAS))
        self.assertEqual(r["generosidade"], "normal")
        for ruim in ({}, "x", None, {"achados": "muitos"}, {"fixos": "pao"}):
            self.assertIsNone(T.normalizar_receita(ruim))

    def test_validar_recusa_id_desconhecido_e_tipo_errado(self):
        self.assertTrue(T.validar_receita({"achados": 2, "fixos": [{"id": "pao"}]}, CAT)[0])
        self.assertTrue(T.validar_receita(None, CAT)[0])
        for ruim in ("x", {"fixos": [{"id": "nada"}]}, {"achados": "3"}, {"fixos": "pao"},
                     {"categorias": ["ouro"]}, {"generosidade": "muito"}, {"moedas": -1}):
            self.assertFalse(T.validar_receita(ruim, CAT)[0], ruim)

    def test_lugares_ignoram_ocupado_chave_armadilha_mecanismo_e_inalcancavel(self):
        d = masmorra()
        d["chests"] = [{"pos": [2, 0], "gold": 5}, {"pos": [4, 0], "items": [{"id": "pao"}]},
                       {"pos": [6, 0], "key_objective": True}, {"pos": [9, 0]}, {"pos": [7, 0]}]
        d["decorations"] += [
            {"id": "a", "type": "barril", "pos": [1, 1], "loot": {"gold": 1, "items": []}},
            {"id": "b", "type": "barril", "pos": [2, 1], "key_objective": True},
            {"id": "c", "type": "barril", "pos": [3, 1], "trap": {"tipo": "rede"}},
            {"id": "e", "type": "estante", "pos": [4, 1], "disable_trap_ids": ["t0"]},
            {"id": "f", "type": "estante", "pos": [5, 1]},
            {"id": "g", "type": "barril_destilado", "pos": [6, 1]},
            {"id": "h", "type": "pedra", "pos": [6, 2]},
            {"id": "i", "type": "barril", "pos": [9, 2]},
            {"id": "j", "type": "barril", "pos": [7, 1], "chest_trap_monster_type": "goblin"},
        ]
        d["secret_passages"] = [{"id": "s", "key_decor_ids": ["f"]}]
        refs = {(l["tipo"], l["ref"]) for l in T.lugares_livres(d, DECOR)}
        self.assertEqual(refs, {("chest", 4), ("decor", "d1"), ("decor", "d2"),
                                ("decor", "d3"), ("decor", "d4")})

    def test_conteudo_autorado_fica_identico(self):
        d = masmorra()
        d["chests"][0] = {"pos": [2, 0], "gold": 7, "items": [{"id": "olho"}], "key_objective": True}
        d["decorations"][0]["loot"] = {"gold": 3, "items": [{"id": "pao"}]}
        d["decorations"][0]["escondido"] = True
        d["decorations"][0]["cd_busca"] = 20
        original = deepcopy(d)
        novo = T.aplicar(d, dist(d, receita(achados=10)))
        self.assertEqual(d, original)
        self.assertEqual(novo["chests"][0], original["chests"][0])
        self.assertEqual(novo["decorations"][0], original["decorations"][0])
        self.assertNotEqual(novo, original)

    def test_um_terco_visivel_e_bau_nunca_escondido(self):
        for s in range(20):
            p = dist(masmorra(), receita(achados=5), semente=s)
            visiveis = [l for l in p["lugares"] if not l["escondido"]]
            self.assertGreaterEqual(len(visiveis), 2, s)
            for l in p["lugares"]:
                if l["tipo"] == "chest":
                    self.assertFalse(l["escondido"])
                if l["escondido"]:
                    self.assertTrue(11 <= l["cd"] <= 15)

    def test_moedas_somam_o_total(self):
        for s in range(10):
            p = dist(masmorra(), receita(), semente=s)
            self.assertEqual(sum(l["ouro"] for l in p["lugares"]) + p["sobra_ouro"], 300)

    def test_nenhum_lugar_fica_vazio(self):
        for s in range(20):
            for l in dist(masmorra(), receita(moedas=0, achados=6, categorias=["comida"]), semente=s)["lugares"]:
                self.assertTrue(l["itens"] or l["ouro"])

    def test_grupo_so_de_mago_nao_recebe_item_de_guerreiro(self):
        for s in range(30):
            p = dist(masmorra(), receita(categorias=["magicos"], achados=6), semente=s, classes=("mage",))
            self.assertNotIn("machado", ids_do_plano(p))

    def test_magico_nao_repete_nem_sai_o_ja_sorteado(self):
        for s in range(30):
            p = dist(masmorra(), receita(categorias=["magicos"], achados=6), semente=s, ja={"anel_bom"})
            ids = ids_do_plano(p)
            self.assertNotIn("anel_bom", ids)
            magicos = [i for i in ids if CAT[i].get("magical")]
            self.assertEqual(len(magicos), len(set(magicos)))
            self.assertEqual(sorted(p["magicos"]), sorted(magicos))

    def test_proibidos_pergaminho_tesouro_e_variante_nunca_saem(self):
        for s in range(30):
            ids = ids_do_plano(dist(masmorra(), receita(achados=6), semente=s, proibidos={"olho"}))
            self.assertFalse({"olho", "perg", "gema", "espada_prata", "manto__material_linho"} & set(ids), ids)

    def test_sem_lugar_tudo_vai_para_sobra(self):
        d = masmorra()
        d["chests"], d["decorations"] = [], []
        p = dist(d, receita(fixos=[{"id": "olho", "escondido": True}], achados=2))
        self.assertEqual(p["lugares"], [])
        self.assertIn("olho", p["sobra"])
        self.assertEqual(len(p["sobra"]), 3)
        self.assertEqual(p["sobra_ouro"], 300)

    def test_melhor_item_no_lugar_mais_fundo(self):
        d = masmorra()
        d["decorations"] = []
        d["chests"] = [{"pos": [1, 2]}, {"pos": [7, 2]}]
        for s in range(10):
            p = dist(d, receita(achados=0, moedas=0, fixos=[{"id": "pao"}, {"id": "anel_bom"}]), semente=s)
            por_ref = {l["ref"]: [i["id"] for i in l["itens"]] for l in p["lugares"]}
            self.assertEqual(por_ref, {0: ["pao"], 1: ["anel_bom"]})

    def test_mesma_semente_mesmo_plano(self):
        self.assertEqual(dist(masmorra(), receita(), 7), dist(masmorra(), receita(), 7))

    def test_fixo_escondido_sem_decoracao_fica_visivel(self):
        d = masmorra()
        d["decorations"] = []
        p = dist(d, receita(achados=0, moedas=0, fixos=[{"id": "olho", "escondido": True}]))
        self.assertEqual([(l["tipo"], l["escondido"]) for l in p["lugares"]], [("chest", False)])

    def test_fixo_escondido_vai_para_decoracao(self):
        p = dist(masmorra(), receita(achados=0, moedas=0, fixos=[{"id": "olho", "escondido": True}]))
        self.assertEqual([(l["tipo"], l["escondido"]) for l in p["lugares"]], [("decor", True)])

    def test_aplicar_pula_ref_sumido_ou_preenchido(self):
        d = masmorra()
        plano = dist(d, receita(achados=6))
        d["decorations"] = [x for x in d["decorations"] if x["id"] != "d1"]
        d["chests"] = [{"pos": [2, 0], "gold": 9}]
        novo = T.aplicar(d, plano)
        self.assertEqual(novo["chests"], [{"pos": [2, 0], "gold": 9}])

    def test_premio_sorteia_itens_e_ouro(self):
        r = T.sortear_premio(receita(achados=2, moedas=100, categorias=["magicos"], fixos=[{"id": "pao"}]),
                             catalogo=CAT, classes={"mage"}, nivel=1, ja_sorteados=set(), rng=random.Random(3))
        self.assertEqual(r["ouro"], 100)
        self.assertEqual(r["itens"][0], "pao")
        self.assertEqual(len(r["itens"]), 3)
        self.assertNotIn("machado", r["itens"])
        self.assertEqual(r["magicos"], r["itens"][1:])

    def test_objeto_especial_nao_recebe_nada(self):
        d = masmorra()
        d["chests"], d["decorations"] = [], [{"id": "f", "type": "fonte", "pos": [3, 3]}]
        decor = dict(DECOR, fonte={"loot_capaz": True, "special": "fountain"})
        self.assertEqual(T.lugares_livres(d, decor), [])

    def test_variante_no_meio_do_id_servico_e_refeicao_de_balcao_ficam_fora(self):
        cat = {"b_aco_damasco_magica_mais_1": {"id": "x", "price": 700, "magical": True},
               "cura_total": {"id": "x", "price": 10, "effect": "full_heal"},
               "banquete_balcao": {"id": "x", "price": 5, "effect": "meal_survival"}}
        self.assertFalse([i for p in T.montar_pools(cat).values() for l in p.values() for i in l])

    def test_pool_esgotado_vira_consumivel_e_nenhum_achado_some(self):
        d = masmorra()
        for s in range(10):
            p = dist(d, receita(categorias=["magicos"], achados=6, moedas=0), semente=s, classes=("mage",))
            self.assertEqual(len(p["lugares"]), 6, s)

    def test_um_terco_visivel_mesmo_faltando_lugar(self):
        d = masmorra()
        d["chests"] = []
        d["decorations"] = d["decorations"][:3]
        for s in range(100):
            p = dist(d, receita(achados=9), semente=s)
            self.assertTrue(any(not l["escondido"] for l in p["lugares"]), s)

    def test_receita_e_grupo_malformados_nao_estouram(self):
        self.assertFalse(T.validar_receita({"fixos": [{"id": ["a"]}]}, CAT)[0])
        self.assertEqual(T.nivel_da_masmorra({"expected_party": [4, 1]}), 1)


if __name__ == "__main__":
    unittest.main()
