"""Balada dos Heróis: com os cinco modificadores da canção, cura por turno e imunidade a medo.

Roda da raiz: python -X utf8 tools/test_balada_dos_herois.py
"""
import asyncio
import os
import sys
import unittest

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import server as S
from server import GameRoom, make_player

ID = "bardo_balada_herois"
TODOS = ["acerto", "dano", "ca", "movimento", "resistencia"]
PLUS2 = ["bardo_cancao_" + a for a in TODOS]


def sala(especs=("bardo_cancao_suprema", ID), atributos=TODOS):
    r = GameRoom("TEST")
    r.phase = "playing"
    r.round_num = 1
    r.map_w = r.map_h = 20
    r.tiles = [[1] * 20 for _ in range(20)]
    b = make_player("b", "Henrique", "bard", 0)
    b["guild_owned"]["especializacoes"] = list(especs)
    b.update(pos=[2, 2], connected=True, cancao_ativa=True, cancao_atributos=list(atributos))
    b["gear"]["off_hand"] = None
    a = make_player("a", "Ana", "warrior", 1)
    a.update(pos=[4, 2], connected=True, hp=3)
    r.players = {"b": b, "a": a}
    r.enviados = []

    async def nada(*x, **k):
        pass

    async def capta(msg, *x, **k):
        r.enviados.append(msg)
    r.gm_say = r.push_state = r.send_to = nada
    r.broadcast = capta
    return r, b, a


def turno(r, p):
    asyncio.run(r._processar_balada_inicio_turno(p))


class Catalogo(unittest.TestCase):
    def test_item(self):
        item = S.guild_item(ID)
        self.assertEqual((item["preco"], item["classe"], item["requer"]),
                         (300, "bard", "bardo_cancao_suprema"))


class Nivel(unittest.TestCase):
    def test_um_ou_dois_conforme_os_cinco_bonus(self):
        r, b, a = sala()
        self.assertEqual(r._balada_nivel(a), 1)
        r, b, a = sala(especs=["bardo_cancao_suprema", ID] + PLUS2)
        self.assertEqual(r._balada_nivel(a), 2)
        r, b, a = sala(especs=["bardo_cancao_suprema", ID] + PLUS2[:4])
        self.assertEqual(r._balada_nivel(a), 1)

    def test_exige_compra_cancao_completa_e_alcance(self):
        for mexer in (lambda b, a: b["guild_owned"]["especializacoes"].remove(ID),
                      lambda b, a: b.update(cancao_ativa=False),
                      lambda b, a: b.update(cancao_atributos=TODOS[:4]),
                      lambda b, a: b.update(alive=False),
                      lambda b, a: a.update(pos=[12, 2])):
            r, b, a = sala()
            mexer(b, a)
            self.assertEqual(r._balada_nivel(a), 0)


class NoTurno(unittest.TestCase):
    def test_cura_aliado_e_o_proprio_bardo(self):
        r, b, a = sala()
        turno(r, a)
        self.assertEqual(a["hp"], 4)
        b["hp"] = 2
        turno(r, b)
        self.assertEqual(b["hp"], 3)
        self.assertTrue(any(m.get("spell_id") == "cancao_heroica" for m in r.enviados))

    def test_cheio_nao_passa_do_maximo(self):
        r, b, a = sala()
        a["hp"] = a["max_hp"]
        turno(r, a)
        self.assertEqual(a["hp"], a["max_hp"])

    def test_tira_o_medo_que_ja_tinha(self):
        r, b, a = sala()
        a.update(com_medo=True, medo_rodadas=3)
        turno(r, a)
        self.assertFalse(a.get("com_medo"))

    def test_o_turno_do_heroi_chama_a_balada(self):
        r, b, a = sala()
        chamados = []

        async def espiao(p):
            chamados.append(p["id"])
        r._processar_balada_inicio_turno = espiao
        asyncio.run(r._start_initiative_player_turn(a))
        self.assertEqual(chamados, ["a"])


class Imunidade(unittest.TestCase):
    def test_magia_medo_nao_pega(self):
        r, b, a = sala()
        self.assertTrue(r._imune_a_medo(a))
        a["pos"] = [15, 15]
        self.assertFalse(r._imune_a_medo(a))
        self.assertFalse(r._imune_a_medo({"id": "m", "type": "goblin", "pos": [3, 2]}))

    def test_presenca_aterradora_nao_pega(self):
        r, b, a = sala()
        ciclope = {"id": "c", "type": "ciclope", "name": "Ciclope", "hp": 50, "pos": [5, 5]}
        r._ciclope_ability = lambda m, i: {"radius": 8, "dc": 99}
        asyncio.run(r._ciclope_presenca_aterradora(ciclope))
        self.assertFalse(a.get("ciclope_ataque_penalty_ate"))


if __name__ == "__main__":
    unittest.main()
