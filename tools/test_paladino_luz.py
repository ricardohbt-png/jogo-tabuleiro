"""Juramento de Vingança, Aura de Devoção, Toque da Bravura e Luz Compartilhada.

Roda da raiz: python -X utf8 tools/test_paladino_luz.py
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

JURA, AURA, TOQUE, LUZ, LUZ2 = ("paladino_juramento_vinganca", "paladino_aura_devocao",
                                "paladino_toque_bravura", "paladino_luz_partilhada",
                                "paladino_luz_partilhada_2")


def sala(*specs, distancia=1):
    r = GameRoom("TEST")
    r.phase = "playing"
    r.round_num = 1
    r.map_w = r.map_h = 20
    r.tiles = [[1] * 20 for _ in range(20)]
    a = make_player("a", "Richard", "paladin", 0)
    b = make_player("b", "Victor", "warrior", 1)
    a["guild_owned"]["especializacoes"] = ["paladino_defensor_2", *specs]
    a.update(pos=[5, 5], connected=True, fome=100, sede=100)
    b.update(pos=[5 + distancia, 5], connected=True, fome=100, sede=100)
    r.players = {"a": a, "b": b}

    async def nada(*x, **k):
        pass
    r.gm_say = r.push_state = r.broadcast = r.send_to = r._licao_evento = r._training_event = nada
    r._is_turn = lambda pid: True
    return r, a, b


def monstro(r, pos=(5, 6), tipo="orc", hp=200):
    m = make_monster(next(d for d in S.MONSTER_DEFS if d["type"] == tipo), {"id": 1, "cx": 6, "cy": 5})
    m.update(pos=list(pos), equipment_items=[], weaknesses=[], resistances=[], hp=hp, max_hp=hp,
             ac=1, alertado=True, facing=[0, -1])
    r.monsters[m["id"]] = m
    return m


def proteger(a, b):
    a.update(protetor_ativo=True, protetor_alvo=b["id"])


def luz(a, **bonus):
    a.update(guerreiro_luz_ativo=True,
             guerreiro_luz_bonus={"visao": 0, "ataque": 0, "dano": 0, "ca": 0, **bonus})


def atacar(r, pid, m):
    with mock.patch("server.random.randint", side_effect=lambda a, b: b - 1 if b == 20 else a):
        asyncio.run(r.handle_attack(pid, m["id"]))


class Catalogo(unittest.TestCase):
    def test_itens(self):
        for tid, preco, requer, tambem in (
                (JURA, 300, "paladino_defensor_2", None), (AURA, 250, "paladino_regen_2", None),
                (TOQUE, 250, "paladino_cura_maos_2", None),
                (LUZ, 300, "paladino_defensor_2", "paladino_luz_2"), (LUZ2, 250, LUZ, None)):
            item = S.guild_item(tid)
            self.assertEqual((item["preco"], item["classe"], item["requer"], item.get("requer_tambem")),
                             (preco, "paladin", requer, tambem), tid)


class LuzCompartilhada(unittest.TestCase):
    def bonus(self, r, p):
        return tuple(r._gl_bonus(p, k) for k in ("ataque", "dano", "ca", "visao"))

    def test_em_qualquer_ordem(self):
        for ordem in (("protetor", "luz"), ("luz", "protetor")):
            r, a, b = sala(LUZ)
            for passo in ordem:
                proteger(a, b) if passo == "protetor" else luz(a, ataque=2, ca=2)
            self.assertEqual(self.bonus(r, b), (1, 0, 1, 0), ordem)

    def test_ii_passa_o_valor_inteiro(self):
        r, a, b = sala(LUZ, LUZ2)
        proteger(a, b)
        luz(a, ataque=2, dano=1, ca=2, visao=2)
        self.assertEqual(self.bonus(r, b), (2, 1, 2, 2))
        self.assertEqual(self.bonus(r, a), (2, 1, 2, 2), "o paladino mantem os dele, sem dobrar")

    def test_desliga_junto(self):
        r, a, b = sala(LUZ, distancia=10)
        proteger(a, b)
        luz(a, ataque=2)
        self.assertEqual(self.bonus(r, b)[0], 0, "fora do raio")
        r, a, b = sala(LUZ)
        luz(a, ataque=2)
        self.assertEqual(self.bonus(r, b)[0], 0, "sem protetor")
        r, a, b = sala()
        proteger(a, b)
        luz(a, ataque=2)
        self.assertEqual(self.bonus(r, b)[0], 0, "sem a compra")

    def test_chega_na_ca_na_visao_e_no_estado(self):
        r, a, b = sala(LUZ)
        ca, visao = r._player_effective_ac(b), r._get_raio_visao(b)
        proteger(a, b)
        luz(a, ataque=1, ca=1, visao=1)
        self.assertEqual((r._player_effective_ac(b) - ca, r._get_raio_visao(b) - visao), (1, 1))
        estado = {p["id"]: p for p in r._game_state_payload()["players"]}
        self.assertEqual((estado["b"]["luz_partilhada"], estado["a"]["luz_partilhada"]), (1, 0))


class Devocao(unittest.TestCase):
    def test_soma_ca_e_resistencia_no_raio(self):
        r, a, b = sala(AURA, "paladino_regen_2")
        ca = r._player_effective_ac(b)
        base = r._testar_save(b, "fortitude", 10)[2]
        a["regeneracao_ativa"] = True
        self.assertEqual(r._player_effective_ac(b) - ca, 1)
        self.assertEqual(r._testar_save(b, "fortitude", 10)[2] - base, 1)
        self.assertEqual(r._aura_devocao(a), 1, "o proprio paladino tambem")
        b["pos"] = [15, 5]
        self.assertEqual(r._aura_devocao(b), 0)


class Bravura(unittest.TestCase):
    def test_cura_da_bonus_por_2_rodadas(self):
        r, a, b = sala(TOQUE)
        b["hp"] = 1
        asyncio.run(r.handle_imposicao_maos("a", {"target_id": "b"}))
        for rodada, esperado in ((1, 2), (3, 2), (4, 0)):
            r.round_num = rodada
            self.assertEqual(r._bravura(b), esperado, rodada)

    def test_entra_na_conta_do_ataque(self):
        r, a, b = sala(TOQUE)
        m = monstro(r, pos=(7, 5))
        antes = r._modificadores_ataque_heroi(b, m, target_tile=m["pos"], w_range=None, previa=True)
        b["bravura_ate"] = 3
        depois = r._modificadores_ataque_heroi(b, m, target_tile=m["pos"], w_range=None, previa=True)
        self.assertEqual(depois["eff_atk"] - antes["eff_atk"], 2)
        self.assertEqual(depois["gl_dano"] - antes["gl_dano"], 2)


class Juramento(unittest.TestCase):
    def ferir(self, specs=(JURA,), dano=10, is_attack=True):
        r, a, b = sala(*specs)
        proteger(a, b)
        m = monstro(r)
        asyncio.run(r._processar_dano_protetor("b", dano, is_attack=is_attack, attacker_id=m["id"]))
        return r, a, b, m

    def test_quem_fere_o_protegido_fica_jurado(self):
        r, a, b, m = self.ferir()
        self.assertTrue(r._juramento_contra(a, m))
        self.assertTrue(r._modificadores_ataque_heroi(a, m, target_tile=m["pos"], w_range=None, previa=True)["vantagem"])
        r.round_num = 4
        self.assertFalse(r._juramento_contra(a, m))

    def test_o_que_nao_jura(self):
        for kw in ({"specs": ()}, {"dano": 0}, {"is_attack": False}):
            r, a, b, m = self.ferir(**kw)
            self.assertFalse(r._juramento_contra(a, m), kw)

    def test_o_acerto_soma_o_dado_sagrado_e_gasta_o_juramento(self):
        r, a, b, m = self.ferir()
        sem, _, _, outro = self.ferir(specs=())
        atacar(r, "a", m)
        atacar(sem, "a", outro)
        self.assertGreater(200 - m["hp"], 200 - outro["hp"])
        self.assertFalse(r._juramento_contra(a, m))


if __name__ == "__main__":
    unittest.main()
