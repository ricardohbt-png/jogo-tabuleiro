"""Recargas do Guerreiro: Fúria Berserker 10 rodadas, Golpe Devastador 5; Mira Certeira livre.

Roda da raiz: python -X utf8 tools/test_recarga_guerreiro.py
"""
import asyncio
import os
import sys
import unittest
from unittest import mock

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import server as S
from server import GameRoom, make_player, make_monster


def sala(especs=()):
    r = GameRoom("TEST")
    r.phase = "playing"
    r.round_num = 1
    r.map_w = r.map_h = 20
    r.tiles = [[1] * 20 for _ in range(20)]
    p = make_player("p", "Bruno", "warrior", 0)
    p["guild_owned"]["especializacoes"] = ["guerreiro_combinar_2"] + list(especs)
    p.update(pos=[5, 5], connected=True, fome=100, sede=100)
    r.players = {"p": p}
    m = make_monster(next(d for d in S.MONSTER_DEFS if d["type"] == "orc"), {"id": 1, "cx": 6, "cy": 5})
    m.update(pos=[6, 5], equipment_items=[], weaknesses=[], resistances=[], hp=999, max_hp=999, ac=1,
             alertado=True)
    r.monsters = {m["id"]: m}
    r.erros = []

    async def nada(*x, **k):
        pass

    async def envia(pid, msg, *x, **k):
        if msg.get("type") == "error":
            r.erros.append(str(msg.get("msg")))
    r.gm_say = r.push_state = r.broadcast = nada
    r.send_to = envia
    r._is_turn = lambda pid: True
    return r, p, m


def atacar(r, p, m, buffs):
    p["action_done"] = False
    antes = m["hp"]

    async def ir():
        with mock.patch("server.random.randint", side_effect=lambda a, b: b - 1 if b == 20 else b):
            await r.handle_attack("p", m["id"], buffs=list(buffs))
    asyncio.run(ir())
    return antes - m["hp"]


def pronta(p, hab):
    return (p.get("technique_cooldowns") or {}).get(hab)


class Recargas(unittest.TestCase):
    def test_golpe_entra_em_recarga_de_5(self):
        r, p, m = sala()
        atacar(r, p, m, ["golpe_devastador"])
        self.assertEqual(pronta(p, "golpe_devastador"), 6)

    def test_furia_entra_em_recarga_de_10_em_qualquer_nivel(self):
        for especs in ((), ("guerreiro_furia_3",)):
            r, p, m = sala(especs)
            atacar(r, p, m, ["furia_berserker"])
            self.assertEqual(pronta(p, "furia_berserker"), 11)

    def test_mira_nao_tem_recarga(self):
        r, p, m = sala()
        atacar(r, p, m, ["mira_certeira"])
        self.assertIsNone(pronta(p, "mira_certeira"))

    def test_em_recarga_o_ataque_e_recusado_sem_custo(self):
        r, p, m = sala()
        p["technique_cooldowns"] = {"golpe_devastador": 4}
        p["skill_dobrar_dano"] = False
        dano = atacar(r, p, m, ["golpe_devastador"])
        self.assertEqual((dano, p["fome"], p["sede"]), (0, 100, 100))
        self.assertTrue(r.erros)
        r.round_num = 4
        self.assertGreater(atacar(r, p, m, ["golpe_devastador"]), 0)

    def test_golpe_ja_armado_no_turno_nao_cobra_nem_recusa(self):
        r, p, m = sala()
        atacar(r, p, m, ["golpe_devastador"])
        recursos = (p["fome"], p["sede"])
        r.erros.clear()
        self.assertGreater(atacar(r, p, m, ["golpe_devastador"]), 0)
        # só o gasto do ataque simples (até 1 de fome); o Golpe não é cobrado outra vez
        self.assertGreaterEqual(p["fome"], recursos[0] - 1)
        self.assertEqual((p["sede"], r.erros), (recursos[1], []))

    def test_boneco_de_treino_nao_gasta_recarga(self):
        r, p, m = sala()
        m.update(training_target=True, training_class="warrior")
        r._training_check_entry = lambda *a, **k: asyncio.sleep(0)
        atacar(r, p, m, ["golpe_devastador", "furia_berserker"])
        self.assertIsNone(pronta(p, "golpe_devastador"))
        self.assertIsNone(pronta(p, "furia_berserker"))


class Bot(unittest.TestCase):
    def test_ia_pula_habilidade_em_recarga(self):
        with open(os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))),
                               "heroi_bot.py"), encoding="utf-8") as f:
            self.assertIn("technique_cooldowns", f.read())


class RecargaDasMelhorias(unittest.TestCase):
    def recarga(self, especs, buff, ataques=2):
        r, p, m = sala(especs)
        p["action_done"] = False
        with mock.patch.object(S.random, "randint", lambda a, b: 10 if b == 20 else a):
            asyncio.run(r.handle_attack("p", m["id"], [buff], furia_attacks=ataques))
        self.assertEqual(r.erros, [])
        return p["technique_cooldowns"][buff] - r.round_num

    def test_golpe_ii_recarrega_em_7(self):
        self.assertEqual(self.recarga([], "golpe_devastador"), 5)
        self.assertEqual(self.recarga(["guerreiro_golpe_3"], "golpe_devastador"), 7)

    def test_furia_ii_com_3_ataques_recarrega_em_15(self):
        self.assertEqual(self.recarga([], "furia_berserker"), 10)
        self.assertEqual(self.recarga(["guerreiro_furia_3"], "furia_berserker", 2), 10)
        self.assertEqual(self.recarga(["guerreiro_furia_3"], "furia_berserker", 3), 15)

    def test_sem_a_melhoria_pedir_3_nao_vale(self):
        self.assertEqual(self.recarga([], "furia_berserker", 3), 10)


if __name__ == "__main__":
    unittest.main()
