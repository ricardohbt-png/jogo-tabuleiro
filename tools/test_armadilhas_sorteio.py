"""Motor puro das armadilhas sorteadas."""
import os
import random
import sys
import unittest
from collections import Counter
from copy import deepcopy

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import armadilhas_sorteio as A  # noqa: E402

MAPA = [
    "####################",
    "#.....#######......#",
    "#..E..#######......#",
    "#.....D......D.....#",
    "#.....#######......#",
    "#.....#######......#",
    "####################",
]
PORTAS = {(6, 3), (13, 3)}
TIPOS_DECOR = {"barril": {"size": [1, 1], "loot_capaz": True, "pisavel": False},
               "mesa": {"size": [2, 1], "loot_capaz": False, "pisavel": False},
               "fonte": {"size": [1, 1], "loot_capaz": True, "special": "fountain", "pisavel": False}}


def CR(tipo):
    return {"buraco": 0.1, "rede": 0.15, "armadilha_urso": 0.25, "fosso_estacas": 0.35,
            "armadilha_incendiaria": 0.5, "armadilha_sono": 0.5, "lamina_escondida": 0.55,
            "mina_terrestre": 0.75, "guilhotina": 0.8, "bau_engolidor": 1.0}.get(tipo, 0.45)


def mapa():
    tiles = [[0 if c == "#" else 2 if c == "D" else 1 for c in linha] for linha in MAPA]
    return {"grid": {"w": 20, "h": 7}, "tiles": tiles, "entrance": {"x": 3, "y": 2},
            "rooms": [{"id": 0, "x": 1, "y": 1, "w": 5, "h": 5, "role": "entrance"},
                      {"id": 1, "x": 13 + 1, "y": 1, "w": 5, "h": 5, "role": "boss"}],
            "monsters": [{"type": "goblin", "pos": [15, 2]}],
            "chests": [{"pos": [18, 1], "gold": 5, "items": []}, {"pos": [16, 5]}],
            "decorations": [{"id": "b1", "type": "barril", "pos": [18, 5], "facing": [0, 1],
                             "loot": {"gold": 0, "items": [{"id": "pao"}]}},
                            {"id": "m1", "type": "mesa", "pos": [15, 4], "facing": [0, 1]}],
            "traps": [{"tipo": "rede", "pos": [17, 3]}],
            "materiais": {"14,1": "lava", "14,5": "agua"}}


def receita(**kw):
    return A.normalizar(dict({"chao": 4, "protecao": 0}, **kw))


def dist(a, b):
    return max(abs(a[0] - b[0]), abs(a[1] - b[1]))


def sortear(defn=None, semente=1, faixa=3, **kw):
    return A.distribuir(defn or mapa(), receita(**kw), decor_types=TIPOS_DECOR, cr_de=CR,
                        faixa=faixa, rng=random.Random(semente))


class ReceitaTests(unittest.TestCase):
    def test_receita_vazia_e_malformada(self):
        for ruim in ({}, "x", None, {"chao": "3"}):
            self.assertIsNone(A.normalizar(ruim), ruim)
        self.assertFalse(A.validar({"chao": 31})[0])
        self.assertFalse(A.validar({"chao": 1, "modo": "x"})[0])
        self.assertFalse(A.validar({"chao": 1, "forca": "x"})[0])
        self.assertFalse(A.validar({"chao": 1, "tipos": ["teletransporte_x"]})[0])
        self.assertTrue(A.validar(None)[0])
        self.assertEqual(A.normalizar({"protecao": 2}),
                         {"chao": 0, "protecao": 2, "modo": "grupo", "forca": "normal", "tipos": []})

    def test_forca_limita_nd(self):
        for faixa, teto in ((0, 0.35), (1, 0.5), (2, 0.75), (3, 1.0)):
            for onde in ("chao", "container"):
                tipos = A.tipos_permitidos(onde, faixa, [], CR)
                self.assertTrue(tipos)
                if onde == "chao" or faixa >= 1:
                    self.assertTrue(all(CR(t) <= teto for t in tipos), (faixa, onde, tipos))

    def test_tipos_escolhidos_fora_do_teto_caem_no_mais_fraco(self):
        self.assertEqual(A.tipos_permitidos("chao", 0, ["guilhotina", "mina_terrestre"], CR), ["mina_terrestre"])
        self.assertEqual(A.tipos_permitidos("chao", 3, ["rede"], CR), ["rede"])
        # Nenhum escolhido serve para o lugar: valem todos os do lugar.
        self.assertIn("mina_terrestre", A.tipos_permitidos("container", 3, ["rede"], CR))


class ChaoTests(unittest.TestCase):
    def proibidas(self):
        return PORTAS | {(3, 2), (18, 1), (16, 5), (18, 5), (15, 4), (16, 4), (17, 3), (15, 2), (14, 1), (14, 5)}

    def test_chao_respeita_distancias_e_casas_proibidas(self):
        for semente in range(60):
            chao = sortear(semente=semente)["chao"]
            self.assertEqual(len(chao), 4, semente)
            pos = [tuple(t["pos"]) for t in chao]
            for p in pos:
                self.assertNotIn(p, self.proibidas())
                self.assertEqual(MAPA[p[1]][p[0]], ".")
                self.assertGreaterEqual(abs(p[0] - 3) + abs(p[1] - 2), 4, p)
            for i, p in enumerate(pos):
                for q in pos[i + 1:]:
                    self.assertGreaterEqual(dist(p, q), 3, (semente, p, q))

    def test_categorias_das_casas(self):
        cats = A.categorias_das_casas(mapa(), TIPOS_DECOR)
        self.assertNotIn((5, 3), cats)              # porta, mas perto demais da entrada
        for p in ((7, 3), (12, 3), (14, 3)):
            self.assertEqual(cats[p], "porta", p)
        self.assertEqual(cats[(9, 3)], "caminho")      # corredor de uma casa
        self.assertEqual(cats[(17, 1)], "bau")         # ao lado do baú, do lado de quem vem
        self.assertEqual(cats[(1, 5)], "solta")
        self.assertNotIn((3, 2), cats)

    def test_preferencia_por_pontos_estrategicos(self):
        cats = A.categorias_das_casas(mapa(), TIPOS_DECOR)
        conta = Counter()
        for semente in range(200):
            conta.update(cats[tuple(t["pos"])] for t in sortear(semente=semente, chao=2)["chao"])
        total = sum(conta.values())
        self.assertLessEqual(conta["solta"] / total, 0.2, conta)
        for c in ("porta", "bau", "caminho"):
            self.assertGreater(conta[c], 0, conta)

    def test_uma_por_porta(self):
        for semente in range(60):
            pos = [tuple(t["pos"]) for t in sortear(semente=semente, chao=8)["chao"]]
            for porta in PORTAS:
                junto = [p for p in pos if abs(p[0] - porta[0]) + abs(p[1] - porta[1]) == 1]
                self.assertLessEqual(len(junto), 1, (semente, porta, junto))

    def test_mapa_sem_lugar_devolve_sobra(self):
        d = {"tiles": [[0, 0, 0], [0, 1, 0], [0, 0, 0]], "entrance": {"x": 1, "y": 1}}
        r = sortear(d, chao=5)
        self.assertEqual((r["chao"], r["sobra"]), ([], 5))


class ProtecaoTests(unittest.TestCase):
    def test_protecao_prefere_bau_e_excesso_vai_ao_chao(self):
        r = sortear(chao=1, protecao=1)
        self.assertEqual(([b["ref"] for b in r["baus"]], r["decor"]), ([0], []))
        r = sortear(chao=1, protecao=4)
        self.assertEqual([b["ref"] for b in r["baus"]], [0])
        self.assertEqual([x["ref"] for x in r["decor"]], ["b1"])
        self.assertEqual(len(r["chao"]), 3)
        self.assertIn(r["baus"][0]["tipo"], A.TIPOS_CONTAINER)

    def test_container_vazio_com_armadilha_ou_mecanismo_fica_fora(self):
        d = mapa()
        d["chests"][0]["trap"] = {"tipo": "rede"}
        d["chests"].append({"pos": [15, 1], "gold": 1, "key_objective": True})
        d["decorations"][0]["trap"] = {"tipo": "rede"}
        d["decorations"].append({"id": "f1", "type": "fonte", "pos": [14, 2], "loot": {"gold": 3}})
        d["decorations"].append({"id": "b2", "type": "barril", "pos": [17, 5], "loot": {"gold": 3}})
        d["secret_passages"] = [{"id": "p", "pos": [12, 1], "key_decor_ids": ["b2"]}]
        r = sortear(d, chao=0, protecao=5)
        self.assertEqual((r["baus"], r["decor"]), ([], []))


class AplicarTests(unittest.TestCase):
    def test_aplicar_nao_muda_o_original_e_pula_lugar_invalido(self):
        d = mapa()
        original = deepcopy(d)
        plano = sortear(d, chao=2, protecao=2)
        novo = A.aplicar(d, plano)
        self.assertEqual(d, original)
        self.assertEqual(len(novo["traps"]), 3)
        self.assertTrue(all(t.get("sorteada") for t in novo["traps"][1:]))
        self.assertEqual(novo["chests"][0]["trap"]["sorteada"], True)
        self.assertEqual(novo["decorations"][0]["trap"]["sorteada"], True)
        mudado = mapa()
        x, y = plano["chao"][0]["pos"]
        mudado["tiles"][y][x] = 0
        mudado["chests"] = []
        mudado["decorations"] = []
        outro = A.aplicar(mudado, plano)
        self.assertEqual(len(outro["traps"]), 2)

    def test_mesma_semente_mesmo_plano(self):
        self.assertEqual(sortear(semente=9, protecao=2), sortear(semente=9, protecao=2))
        self.assertNotEqual([t["pos"] for t in sortear(semente=1)["chao"]],
                            [t["pos"] for t in sortear(semente=2)["chao"]])


if __name__ == "__main__":
    unittest.main(verbosity=1)
