"""Esplendor Celestial (especialização do Paladino).

Roda da raiz: python -X utf8 tools/test_esplendor_celestial.py
"""
import asyncio
import os
import sys
import unittest

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import server as S
from server import GameRoom, make_player

ESPECS = ["paladino_luz_2", "paladino_luz_3", "paladino_esplendor"]


def sala(bonus=2, especs=ESPECS):
    r = GameRoom("TEST")
    r.phase = "playing"
    r.map_w = r.map_h = 12
    r.tiles = [[1] * 12 for _ in range(12)]
    p = make_player("r", "Richard", "paladin", 0)
    p["guild_owned"]["especializacoes"] = list(especs)
    p["pos"] = [5, 5]
    p["guerreiro_luz_ativo"] = True
    p["guerreiro_luz_bonus"] = {k: bonus for k in ("visao", "ataque", "dano", "ca")}
    r.players["r"] = p
    return r, p


def monstro(pos, **extra):
    return {"id": "m1", "type": "goblin", "name": "Goblin", "hp": 10, "pos": list(pos), **extra}


class Catalogo(unittest.TestCase):
    def test_item_da_guilda(self):
        item = S.guild_item("paladino_esplendor")
        self.assertEqual(item["requer"], "paladino_luz_3")
        self.assertEqual(item["preco"], 300)
        self.assertEqual(item["classe"], "paladin")
        self.assertEqual(item["categoria"], "especializacao")


class Nivel(unittest.TestCase):
    def test_vale_o_menor_dos_quatro(self):
        for bonus, nivel in ((1, 1), (2, 2)):
            r, p = sala(bonus)
            self.assertEqual(r._esplendor_nivel(p), nivel)
        r, p = sala(2)
        p["guerreiro_luz_bonus"]["ca"] = 1
        self.assertEqual(r._esplendor_nivel(p), 1)
        p["guerreiro_luz_bonus"]["ca"] = 0
        self.assertEqual(r._esplendor_nivel(p), 0)

    def test_precisa_da_compra_da_luz_ligada_e_de_estar_vivo(self):
        r, p = sala(especs=ESPECS[:2])
        self.assertEqual(r._esplendor_nivel(p), 0)
        r, p = sala()
        p["guerreiro_luz_ativo"] = False
        self.assertEqual(r._esplendor_nivel(p), 0)
        r, p = sala()
        p["alive"] = False
        self.assertEqual(r._esplendor_nivel(p), 0)


class Ofuscamento(unittest.TestCase):
    def test_so_quem_encosta_inclusive_na_diagonal(self):
        for bonus in (1, 2):
            r, _ = sala(bonus)
            self.assertEqual(r._esplendor_atk_pen(monstro((6, 6))), -bonus)
            self.assertEqual(r._esplendor_atk_pen(monstro((7, 5))), 0)

    def test_monstro_sem_posicao_nao_quebra(self):
        r, _ = sala()
        self.assertEqual(r._esplendor_atk_pen({"id": "x", "type": "goblin"}), 0)
        self.assertFalse(r._esplendor_revela({"id": "x", "invisivel_sombras": True}))

    def test_criatura_grande_conta_qualquer_casa(self):
        r, _ = sala()
        self.assertEqual(r._esplendor_atk_pen(monstro((3, 3), size=[2, 2])), -2)

    def test_o_ataque_do_monstro_recebe_a_penalidade(self):
        async def rodar(bonus):
            r, p = sala(bonus)
            rolagens = []

            async def nada(*a, **k):
                pass
            r.gm_say = r.broadcast = r.send_to = r.push_state = r._broadcast_dado = nada
            original = S.d20_attack

            def espiao(atk, ca):
                rolagens.append(atk)
                return original(atk, ca)
            S.d20_attack = espiao
            self.addCleanup(setattr, S, "d20_attack", original)
            m = monstro((6, 5), atk_bonus=4, damage="1d4", facing=[-1, 0])
            p["facing"] = [1, 0]
            r.monsters["m1"] = m
            await r._execute_one_monster_attack_impl(
                m, {"name": "Golpe", "atk_bonus": 4, "damage": "1d4", "type": "physical"},
                {"obj": p, "kind": "player", "id": "r"})
            return rolagens[0]
        sem = asyncio.run(rodar(0))
        self.assertEqual(asyncio.run(rodar(1)), sem - 1)
        self.assertEqual(asyncio.run(rodar(2)), sem - 2)


class Revelacao(unittest.TestCase):
    def test_revela_ocultos_no_raio_3(self):
        for campo in ("invisivel_sombras", "invisivel_magico", "oculto_vela", "oculto_item", "oculto_sombras"):
            r, p = sala(1)
            perto = monstro((8, 8), **{campo: True})
            longe = monstro((9, 5), **{campo: True})
            self.assertTrue(r._esplendor_revela(perto), campo)
            self.assertFalse(r._esplendor_revela(longe), campo)
            self.assertFalse(r._ocultacao_impede_mira(p, perto), campo)

    def test_parede_tapa_a_luz(self):
        r, _ = sala()
        r.tiles[5][6] = S.WALL
        self.assertFalse(r._esplendor_revela(monstro((7, 5), invisivel_sombras=True)))

    def test_nao_quebra_a_ocultacao(self):
        r, _ = sala()
        m = monstro((6, 5), invisivel_sombras=True)
        self.assertTrue(r._esplendor_revela(m))
        self.assertTrue(m["invisivel_sombras"])


if __name__ == "__main__":
    unittest.main()
