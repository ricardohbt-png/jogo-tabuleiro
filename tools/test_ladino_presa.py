"""Presa Marcada, Armador Ágil I e II e Golpe e Sumiço.

Roda da raiz: python -X utf8 tools/test_ladino_presa.py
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

PRESA, ARMADOR, ARMADOR2, SUMICO = ("ladino_presa_marcada", "ladino_armador",
                                    "ladino_armador_2", "ladino_golpe_sumico")


def sala(*specs):
    r = GameRoom("TEST")
    r.phase = "playing"
    r.round_num = 1
    r.map_w = r.map_h = 20
    r.tiles = [[1] * 20 for _ in range(20)]
    p = make_player("p", "Luccas", "rogue", 0)
    p["guild_owned"]["especializacoes"] = list(specs)
    p.update(pos=[5, 5], connected=True, fome=100, sede=100, gold=500)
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


def monstro(r, pos=(8, 5), hp=200):
    m = make_monster(next(d for d in S.MONSTER_DEFS if d["type"] == "orc"), {"id": 1, "cx": 6, "cy": 5})
    m.update(pos=list(pos), equipment_items=[], weaknesses=[], resistances=[], hp=hp, max_hp=hp,
             ac=1, alertado=True)
    r.monsters[m["id"]] = m
    return m


def colocar(r, tx, ty, tipo="buraco", modo=None):
    asyncio.run(r.handle_criar_armadilha("p", {"tipo": tipo, "tx": tx, "ty": ty, "modo": modo}))
    return any(a["pos"] == [tx, ty] for a in r.armadilhas)


class Catalogo(unittest.TestCase):
    def test_itens(self):
        for tid, preco, requer in ((PRESA, 250, None), (ARMADOR, 200, None),
                                   (ARMADOR2, 300, ARMADOR), (SUMICO, 250, "ladino_esconder_2")):
            item = S.guild_item(tid)
            self.assertEqual((item["preco"], item["classe"], item["requer"], item["categoria"]),
                             (preco, "rogue", requer, "especializacao"), tid)


class Presa(unittest.TestCase):
    def pisar(self, specs=(PRESA,), passou=False):
        r, p = sala(*specs)
        m = monstro(r)
        m["facing"] = [-1, 0]                       # o ladino está na frente dele
        colocar(r, 5, 6)
        arm = r.armadilhas[0]
        m["pos"] = [5, 6]
        r._testar_save = lambda *x, **k: (passou, 10, 0, 10)
        asyncio.run(r._disparar_armadilha(m, arm))
        return r, p, m

    def test_quem_falha_fica_marcado_e_o_ataque_vira_furtivo(self):
        r, p, m = self.pisar()
        self.assertEqual(r._presa_marcada_por(m), "p")
        self.assertTrue(r._verificar_ataque_furtivo(p, m))

    def test_quem_passa_no_teste_nao(self):
        r, p, m = self.pisar(passou=True)
        self.assertIsNone(r._presa_marcada_por(m))

    def test_sem_a_habilidade_nao_marca(self):
        r, p, m = self.pisar(specs=())
        self.assertIsNone(r._presa_marcada_por(m))

    def test_dura_2_rodadas_alem_da_atual(self):
        r, p, m = self.pisar()
        r.round_num = 3
        self.assertEqual(r._presa_marcada_por(m), "p")
        r.round_num = 4
        self.assertIsNone(r._presa_marcada_por(m))

    def test_o_estado_leva_a_marca(self):
        r, p, m = self.pisar()
        estado = next(x for x in r._game_state_payload()["monsters"] if x["id"] == m["id"])
        self.assertEqual(estado["presa_marcada"], 3)

    def test_acertar_consome_a_marca(self):
        r, p, m = self.pisar()
        m["pos"] = [6, 5]
        p["action_done"] = False          # a armadilha usou a ação deste turno
        with mock.patch("server.random.randint", side_effect=lambda a, b: b - 1 if b == 20 else a):
            asyncio.run(r.handle_attack("p", m["id"]))
        self.assertIsNone(r._presa_marcada_por(m))
        self.assertLess(m["hp"], 200)


class Armador(unittest.TestCase):
    def test_sem_a_habilidade_so_vizinha(self):
        r, p = sala()
        self.assertFalse(colocar(r, 7, 5))
        self.assertTrue(colocar(r, 6, 5))

    def test_a_ate_3_casas_com_linha_de_visao(self):
        r, p = sala(ARMADOR)
        self.assertTrue(colocar(r, 8, 8))
        r, p = sala(ARMADOR)
        self.assertFalse(colocar(r, 9, 5), "4 casas")
        r.tiles[5][6] = S.WALL
        self.assertFalse(colocar(r, 7, 5), "atras da parede")

    def test_nunca_em_cima_de_criatura(self):
        r, p = sala(ARMADOR)
        monstro(r, pos=(7, 5))
        antes = (p["gold"], p["fome"])
        self.assertFalse(colocar(r, 7, 5))
        self.assertEqual((p["gold"], p["fome"]), antes)

    def test_ii_soma_2_na_cd_de_qualquer_armadilha(self):
        for specs, extra in (((ARMADOR,), 0), ((ARMADOR, ARMADOR2), 2)):
            r, p = sala(*specs)
            self.assertTrue(colocar(r, 6, 5))
            arm, tipo = r.armadilhas[0], S.ARMADILHAS["buraco"]
            self.assertEqual(S._trap_cd(arm, tipo), tipo["dificuldade"] + extra, specs)
            self.assertEqual((p["action_done"], p["bonus_action_used"]), (True, False))

    def test_a_cd_maior_vale_no_teste_do_monstro(self):
        r, p = sala(ARMADOR, ARMADOR2)
        colocar(r, 5, 6)
        m = monstro(r, pos=(5, 6))
        cds = []

        def teste(alvo, save, cd, *x, **k):
            cds.append(cd)
            return True, 10, 0, 10
        r._testar_save = teste
        asyncio.run(r._disparar_armadilha(m, r.armadilhas[0]))
        self.assertEqual(cds, [S.ARMADILHAS["buraco"]["dificuldade"] + 2])


class Embusteiro(unittest.TestCase):
    ID = "ladino_embusteiro"

    def test_item(self):
        item = S.guild_item(self.ID)
        self.assertEqual((item["preco"], item["classe"], item["requer"]),
                         (300, "rogue", "ladino_veneno_2"))

    def test_uma_com_a_acao_bonus_sem_gastar_fome(self):
        r, p = sala(self.ID)
        ouro = p["gold"]
        self.assertTrue(colocar(r, 6, 5, modo="bonus"))
        self.assertEqual((p["bonus_action_used"], p["action_done"], p["fome"], p["sede"]),
                         (True, False, 100, 100))
        self.assertEqual(p["gold"], ouro - S.ARMADILHAS["buraco"].get("custo_ouro", 0))

    def test_duas_com_a_acao_normal(self):
        r, p = sala(self.ID)
        self.assertTrue(colocar(r, 6, 5, modo="principal"))
        self.assertEqual((p["action_done"], p["bonus_action_used"]), (True, False))
        self.assertTrue(colocar(r, 4, 5))
        self.assertFalse(p["bonus_action_used"], "a segunda nao gasta nada")
        self.assertFalse(colocar(r, 5, 6), "limite de 2 no turno")

    def test_no_maximo_2_por_turno_somando_os_modos(self):
        r, p = sala(self.ID)
        self.assertTrue(colocar(r, 6, 5, modo="bonus"))
        self.assertTrue(colocar(r, 4, 5, modo="principal"))
        self.assertFalse(colocar(r, 5, 6))

    def test_o_credito_nao_passa_para_a_proxima_rodada(self):
        r, p = sala(self.ID)
        colocar(r, 6, 5, modo="principal")
        r.round_num = 2
        p.update(action_done=True, bonus_action_used=True)
        self.assertFalse(colocar(r, 4, 5))

    def test_sem_a_habilidade_o_modo_nao_vale(self):
        r, p = sala()
        self.assertTrue(colocar(r, 6, 5, modo="bonus"))
        self.assertEqual((p["action_done"], p["bonus_action_used"]), (True, False))
        self.assertLess(p["fome"], 100)


class Sumico(unittest.TestCase):
    def golpe(self, specs=(SUMICO,), hp=1, furtivo=True, **extra):
        r, p = sala(*specs)
        m = monstro(r, pos=(6, 5), hp=hp)
        m["facing"] = [1, 0] if furtivo else [-1, 0]
        m.update(extra)
        with mock.patch("server.random.randint", side_effect=lambda a, b: b - 1 if b == 20 else a):
            asyncio.run(r.handle_attack("p", m["id"]))
        return r, p, m

    def test_furtivo_que_mata_esconde_de_novo(self):
        r, p, m = self.golpe()
        self.assertTrue(p.get("invisivel_sombras"))

    def test_o_que_nao_esconde(self):
        for nome, kw in (("sem a habilidade", {"specs": ()}), ("alvo vivo", {"hp": 500}),
                         ("sem furtivo", {"furtivo": False}), ("boneco", {"training_target": True})):
            r, p, m = self.golpe(**kw)
            self.assertFalse(p.get("invisivel_sombras"), nome)

    def test_uma_vez_por_turno(self):
        r, p, m = self.golpe()
        p["invisivel_sombras"] = False
        self.assertFalse(asyncio.run(r._golpe_e_sumico(p, m)))


if __name__ == "__main__":
    unittest.main()
