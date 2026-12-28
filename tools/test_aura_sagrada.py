"""Aura Sagrada I e II e Comunhão Elemental (Clérigo).

Roda da raiz: python -X utf8 tools/test_aura_sagrada.py
"""
import asyncio
import os
import sys
import unittest
from unittest import mock

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, RAIZ)
import server as S
from server import GameRoom, make_player, make_monster

AURA, AURA2, COMUNHAO = "clerigo_aura_sagrada", "clerigo_aura_sagrada_2", "clerigo_comunhao_elemental"


def sala(*specs):
    r = GameRoom("TEST")
    r.phase = "playing"
    r.round_num = 1
    r.map_w = r.map_h = 20
    r.tiles = [[1] * 20 for _ in range(20)]
    p = make_player("p", "Lewis", "cleric", 0)
    p["guild_owned"]["especializacoes"] = ["clerigo_massa_2", *specs]
    p.update(pos=[5, 5], connected=True, fome=100, sede=100, int_=10)
    r.players = {"p": p}
    r.erros = []

    async def nada(*x, **k):
        pass

    async def capta(pid, msg, *x, **k):
        if msg.get("type") == "error":
            r.erros.append(msg)
    r.gm_say = r.push_state = r.broadcast = r._licao_evento = nada
    r.send_to = capta
    r._is_turn = lambda pid: True
    return r, p


def monstro(r, tipo="esqueleto_humano", pos=(7, 5), hp=100, **extra):
    m = make_monster(next(d for d in S.MONSTER_DEFS if d["type"] == tipo), {"id": 1, "cx": 6, "cy": 5})
    m.update(pos=list(pos), equipment_items=[], hp=hp, max_hp=hp, alertado=True, **extra)
    r.monsters[m["id"]] = m
    return m


def elemental(p, pos=(6, 5), vida=1):
    a = {"id": "el1", "owner": "p", "tipo": "elemental", "tipo_elemental": "pedra",
         "summoned_elemental": True, "pos": list(pos), "vida_atual": vida, "vida_max": 30, "nome": "Elemental"}
    p.setdefault("animados", []).append(a)
    return a


def curar(r, dado=5):
    with mock.patch("server.random.randint", side_effect=lambda a, b: min(b, dado)):
        asyncio.run(r.handle_cura_area("p", {"num_dados": 1}))


class Catalogo(unittest.TestCase):
    def test_itens(self):
        for tid, preco, requer in ((AURA, 300, "clerigo_massa_2"), (AURA2, 250, AURA),
                                   (COMUNHAO, 300, "clerigo_elemental_2")):
            item = S.guild_item(tid)
            self.assertEqual((item["preco"], item["classe"], item["requer"], item["categoria"]),
                             (preco, "cleric", requer, "especializacao"), tid)


class Aura(unittest.TestCase):
    def dano(self, specs, tipo="esqueleto_humano", **kw):
        r, p = sala(*specs)
        m = monstro(r, tipo, **kw)
        curar(r)
        return 100 - m["hp"]

    def test_1d8_dobrado_contra_morto_vivo_e_2d8_no_ii(self):
        self.assertEqual(self.dano((AURA,)), 10, "5 no dado, sagrado dobrado uma vez")
        self.assertEqual(self.dano((AURA, AURA2)), 20)

    def test_nao_fere_vivos_nem_sem_a_habilidade(self):
        self.assertEqual(self.dano((AURA,), "orc"), 0)
        self.assertEqual(self.dano(()), 0)

    def test_respeita_raio_parede_e_dominio(self):
        self.assertEqual(self.dano((AURA,), pos=(10, 5)), 0, "fora do raio 4")
        self.assertEqual(self.dano((AURA,), dominado_por="p"), 0)
        r, p = sala(AURA)
        r.tiles[5][6] = S.WALL
        m = monstro(r)
        curar(r)
        self.assertEqual(m["hp"], 100)

    def test_mata_e_vale_sem_aliado_ferido(self):
        r, p = sala(AURA)
        m = monstro(r, hp=3)
        curar(r)
        self.assertLessEqual(m["hp"], 0)
        self.assertEqual((p["action_done"], r.erros), (True, []))


class Comunhao(unittest.TestCase):
    def test_cura_em_massa_alcanca_o_meu_elemental(self):
        for specs, vida in (((COMUNHAO,), 6), ((), 1)):
            r, p = sala(*specs)
            a = elemental(p)
            curar(r)
            self.assertEqual(a["vida_atual"], vida, specs)

    def test_nao_passa_do_maximo_nem_alcanca_longe(self):
        r, p = sala(COMUNHAO)
        a = elemental(p, vida=28)
        curar(r)
        self.assertEqual(a["vida_atual"], 30)
        r, p = sala(COMUNHAO)
        a = elemental(p, pos=(15, 5))
        curar(r)
        self.assertEqual(a["vida_atual"], 1)

    def test_dois_elementais_custam_1_cada(self):
        dois = [{"summoned_elemental": True, "vida_atual": 5} for _ in range(2)]
        r, p = sala()
        self.assertEqual(r._unidades_manutencao_animados(dois, p), 4)
        r, p = sala(COMUNHAO)
        self.assertEqual(r._unidades_manutencao_animados(dois, p), 2)


if __name__ == "__main__":
    unittest.main()
