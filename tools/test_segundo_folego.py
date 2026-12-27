"""Segundo Fôlego (+3 ao eliminar) e Espírito da Alcateia (+1 quando um aliado perto elimina).

Roda da raiz: python -X utf8 tools/test_segundo_folego.py
"""
import asyncio
import os
import sys
import unittest

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, RAIZ)
import server as S
from server import GameRoom, make_player, make_monster

FOLEGO, ALCATEIA = "segundo_folego", "espirito_alcateia"
FOLEGO2, ALFA = "segundo_folego_2", "espirito_alfa"


def sala(do_matador=(FOLEGO,), do_aliado=(ALCATEIA,), distancia=3, classe="cleric"):
    r = GameRoom("TEST")
    r.phase = "playing"
    r.round_num = 1
    r.map_w = r.map_h = 20
    r.tiles = [[1] * 20 for _ in range(20)]
    a = make_player("a", "Ana", classe, 0)
    b = make_player("b", "Bia", "bard", 1)
    a["guild_owned"]["especializacoes"] = list(do_matador)
    b["guild_owned"]["especializacoes"] = list(do_aliado)
    a.update(pos=[5, 5], connected=True, fome=50, sede=50)
    b.update(pos=[5 + distancia, 5], connected=True, fome=50, sede=50)
    r.players = {"a": a, "b": b}
    r.monsters = {}
    r.enviados = []

    async def nada(*x, **k):
        pass

    async def capta(msg, *x, **k):
        r.enviados.append(msg)
    r.gm_say = r.push_state = r.send_to = nada
    r.broadcast = capta
    r._licao_evento = r._licao_verificar_sala_limpa = r._processar_fim_de_combate = nada
    return r, a, b


def monstro(r, tipo="orc", **extra):
    m = make_monster(next(d for d in S.MONSTER_DEFS if d["type"] == tipo), {"id": 1, "cx": 6, "cy": 5})
    m.update(pos=[6, 5], equipment_items=[], weaknesses=[], resistances=[], **extra)
    r.monsters[m["id"]] = m
    return m


def matar(r, m=None, quem="a", vezes=1):
    async def ir():
        for _ in range(vezes):
            alvo = m or monstro(r)
            alvo["hp"] = 0
            await r._monster_dies(alvo, quem)
    asyncio.run(ir())


def vitais(p):
    return (p["fome"], p["sede"])


class Catalogo(unittest.TestCase):
    def test_itens_para_todas_as_classes(self):
        for tid, preco, requer in ((FOLEGO, 250, None), (ALCATEIA, 150, None),
                                   (FOLEGO2, 300, FOLEGO), (ALFA, 250, ALCATEIA)):
            item = S.guild_item(tid)
            self.assertEqual((item["preco"], item["classe"], item["requer"], item["categoria"]),
                             (preco, None, requer, "especializacao"))


class Ganhos(unittest.TestCase):
    def test_quem_mata_ganha_3_e_o_aliado_perto_ganha_1(self):
        r, a, b = sala()
        matar(r)
        self.assertEqual((vitais(a), vitais(b)), ((53, 53), (51, 51)))
        ganhos = {(m["target_id"], m["amount"]) for m in r.enviados if m.get("spell_id") == "folego"}
        self.assertEqual(ganhos, {("a", 3), ("b", 1)})

    def test_a_propria_morte_nao_conta_para_a_alcateia(self):
        r, a, b = sala(do_matador=(FOLEGO, ALCATEIA), do_aliado=())
        matar(r)
        self.assertEqual(vitais(a), (53, 53))

    def test_longe_morto_ou_fora_nao_recebe(self):
        for mexer in (lambda b: None, lambda b: b.update(alive=False),
                      lambda b: b.update(fora_masmorra={"fase": "cidade"}),
                      lambda b: b.update(connected=False)):
            r, a, b = sala(distancia=4 if mexer.__code__.co_names == () else 1)
            mexer(b)
            matar(r)
            self.assertEqual(vitais(b), (50, 50))

    def test_nunca_passa_do_maximo(self):
        r, a, b = sala()
        a.update(fome=99, sede=100)
        matar(r)
        self.assertEqual(vitais(a), (100, 100))

    def test_o_que_nao_conta(self):
        for nome, extra, quem, tipo in (("boneco", {"training_target": True}, "a", "orc"),
                                        ("sem autor", {}, None, "orc"),
                                        ("animal", {}, "a", "vaca")):
            r, a, b = sala()
            matar(r, monstro(r, tipo, **extra), quem)
            self.assertEqual((vitais(a), vitais(b)), ((50, 50), (50, 50)), nome)

    def test_mesmo_monstro_conta_uma_vez(self):
        r, a, b = sala()
        m = monstro(r)
        matar(r, m, vezes=3)
        self.assertEqual(vitais(a), (53, 53))


class Evolucoes(unittest.TestCase):
    def test_folego_2_da_5_no_lugar_de_3(self):
        r, a, b = sala(do_matador=(FOLEGO, FOLEGO2), do_aliado=())
        matar(r)
        self.assertEqual((vitais(a), vitais(b)), ((55, 55), (50, 50)))

    def test_alfa_da_2_a_ate_5_casas(self):
        for distancia, ganho in ((5, 2), (6, 0)):
            r, a, b = sala(do_matador=(), do_aliado=(ALCATEIA, ALFA), distancia=distancia)
            matar(r)
            self.assertEqual(vitais(b), (50 + ganho, 50 + ganho), distancia)

    def test_quando_o_alfa_elimina_o_bando_recebe_1_sem_ter_comprado(self):
        r, a, b = sala(do_matador=(ALCATEIA, ALFA), do_aliado=(), distancia=5)
        matar(r)
        self.assertEqual((vitais(a), vitais(b)), ((50, 50), (51, 51)))

    def test_lider_e_alcateia_nao_somam(self):
        for do_aliado, ganho in (((ALCATEIA,), 1), ((ALCATEIA, ALFA), 2)):
            r, a, b = sala(do_matador=(ALCATEIA, ALFA), do_aliado=do_aliado, distancia=2)
            matar(r)
            self.assertEqual(vitais(b), (50 + ganho, 50 + ganho), do_aliado)


if __name__ == "__main__":
    unittest.main()
