"""Sangue Frio passivo: rerrola o primeiro ataque com arma que errar e entra em recarga.

Roda da raiz: python -X utf8 tools/test_sangue_frio.py
"""
import asyncio
import os
import random
import sys
import unittest

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import server as S
from server import GameRoom, make_player

ID = "tecnica_sangue_frio"


def sala(equipado=True):
    r = GameRoom("TEST")
    r.phase = "playing"
    r.round_num = 1
    r.map_w = r.map_h = 8
    r.tiles = [[1] * 8 for _ in range(8)]
    p = make_player("a", "Ana", "warrior", 0)
    p.update(pos=[2, 2], connected=True, fome=50, sede=50)
    p["guild_owned"]["tecnicas"] = [ID]
    if equipado:
        p["guild_equip"]["tecnica"] = ID
    r.players["a"] = p
    r.monsters["m"] = {"id": "m", "type": "goblin", "name": "Goblin", "hp": 500, "max_hp": 500,
                       "pos": [3, 2], "ac": 30}
    r.enviados = []

    async def nada(*a, **k):
        pass

    async def capta(msg, *a, **k):
        r.enviados.append(msg)
    r.gm_say = r.push_state = r.send_to = nada
    r.broadcast = capta
    r._is_turn = lambda pid: True
    return r, p


def d20s(r):
    return [m for m in r.enviados if m.get("type") == "dice_roll" and m.get("die") == "d20"]


class Catalogo(unittest.TestCase):
    def test_passiva_com_recarga_de_8(self):
        item = S.guild_item(ID)
        self.assertTrue(item["automatica"])
        self.assertEqual((item["recarga_rodadas"], item["custo_fome"], item["custo_sede"]), (8, 2, 2))

    def test_nao_se_ativa_no_botao(self):
        r, p = sala()
        asyncio.run(r.handle_usar_tecnica("a", ID))
        self.assertFalse(p["technique_cooldowns"].get(ID))
        self.assertEqual(p["fome"], 50)


class NoAtaque(unittest.TestCase):
    def setUp(self):
        original = S.d20_attack
        self.rolagens = []

        def erra(atk, ca):
            self.rolagens.append(atk)
            return (False, 3, 3 + atk, False)
        S.d20_attack = erra
        self.addCleanup(setattr, S, "d20_attack", original)

    def atacar(self, r, p):
        p["action_done"] = False
        r.enviados.clear()
        asyncio.run(r.handle_attack("a", "m", {}))

    def test_errou_rola_de_novo_mostrando_o_dado_descartado(self):
        r, p = sala()
        self.atacar(r, p)
        self.assertEqual(len(self.rolagens), 2)
        dados = d20s(r)
        self.assertEqual(len(dados), 2)
        self.assertTrue(dados[0].get("discarded"))
        self.assertFalse(dados[1].get("discarded"))
        self.assertEqual(p["technique_cooldowns"][ID], 9)

    def test_em_recarga_nao_rerrola_e_volta_depois(self):
        r, p = sala()
        self.atacar(r, p)
        self.rolagens.clear()
        self.atacar(r, p)
        self.assertEqual(len(self.rolagens), 1)
        r.round_num = 9
        self.rolagens.clear()
        self.atacar(r, p)
        self.assertEqual(len(self.rolagens), 2)

    def test_sem_equipar_ou_sem_recursos_nao_dispara(self):
        for r, p in (sala(equipado=False), sala()):
            if p["guild_equip"].get("tecnica"):
                p["sede"] = 0
            self.rolagens.clear()
            self.atacar(r, p)
            self.assertEqual(len(self.rolagens), 1)
            self.assertFalse(p["technique_cooldowns"].get(ID))


class NoArremesso(unittest.TestCase):
    def test_arremesso_de_arma_tambem_rerrola(self):
        r, p = sala()
        original = random.randint
        saidas = iter([2])

        def dado(a, b):
            return next(saidas, 2) if (a, b) == (1, 20) else original(a, b)
        random.randint = dado
        self.addCleanup(setattr, random, "randint", original)
        p["gear"]["off_hand"] = dict(S.WEAPONS["dagger"], id="dagger", item_slot="weapon")
        asyncio.run(r.handle_throw("a", "m", slot="off_hand"))
        dados = d20s(r)
        self.assertEqual(len(dados), 2)
        self.assertTrue(dados[0].get("discarded"))


if __name__ == "__main__":
    unittest.main()
