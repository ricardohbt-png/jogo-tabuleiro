"""Juízo Solar: Guerreiro da Luz + Golpe Sagrado fazem a luz explodir no alvo.

Roda da raiz: python -X utf8 tools/test_juizo_solar.py
"""
import asyncio
import os
import sys
import unittest

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import server as S
from server import GameRoom, make_player

ESPECS = ["paladino_luz_2", "paladino_ataque_sagrado_2", "paladino_juizo_solar"]


def sala(bonus=2, especs=ESPECS):
    r = GameRoom("TEST")
    r.phase = "playing"
    r.map_w = r.map_h = 12
    r.tiles = [[1] * 12 for _ in range(12)]
    p = make_player("r", "Richard", "paladin", 0)
    p["guild_owned"]["especializacoes"] = list(especs)
    p["pos"] = [4, 5]
    p["guerreiro_luz_ativo"] = True
    p["guerreiro_luz_bonus"] = {"ataque": bonus, "dano": bonus}
    p["golpe_sagrado_ativo"] = True
    r.players["r"] = p
    r.enviados = []

    async def nada(*a, **k):
        pass

    async def capta(msg, *a, **k):
        r.enviados.append(msg)
    r.gm_say = r.send_to = r.push_state = r._broadcast_dado = nada
    r.broadcast = capta
    for mid, pos in (("alvo", [5, 5]), ("lado", [6, 6]), ("longe", [8, 5])):
        r.monsters[mid] = {"id": mid, "type": "goblin", "name": mid, "hp": 100, "max_hp": 100, "pos": pos}
    return r, p


def explodir(r, p, alvo="alvo"):
    asyncio.run(r._juizo_solar(p, r.monsters[alvo]))


class Catalogo(unittest.TestCase):
    def test_item(self):
        item = S.guild_item("paladino_juizo_solar")
        self.assertEqual((item["preco"], item["classe"]), (300, "paladin"))
        self.assertEqual((item["requer"], item["requer_tambem"]),
                         ("paladino_luz_2", "paladino_ataque_sagrado_2"))


class Compra(unittest.TestCase):
    def test_exige_os_dois_requisitos(self):
        for tem, compra in ((["paladino_luz_2"], False), (["paladino_ataque_sagrado_2"], False),
                            (["paladino_luz_2", "paladino_ataque_sagrado_2"], True)):
            r, p = sala(especs=tem)
            r.phase = "city"
            r.broadcast_city_state = r.push_state
            p["gold"] = 1000
            asyncio.run(r.handle_guild_buy("r", "paladino_juizo_solar"))
            self.assertEqual("paladino_juizo_solar" in p["guild_owned"]["especializacoes"], compra, tem)

    def test_heroi_de_teste_recebe_a_cadeia_inteira(self):
        r, _ = sala()
        cfg, erro = r._validar_config_heroi_teste(
            "paladin", {"level": 5, "guild_evolutions": {"paladino_juizo": "paladino_juizo_solar"}})
        self.assertIsNone(erro)
        self.assertTrue(set(ESPECS) <= set(cfg["guild_evolutions"]))


class Explosao(unittest.TestCase):
    def setUp(self):
        original = S.roll_dice
        S.roll_dice = lambda expr: 5
        self.addCleanup(setattr, S, "roll_dice", original)

    def test_fere_os_encostados_no_alvo_e_poupa_o_resto(self):
        for bonus in (1, 2):
            r, p = sala(bonus)
            explodir(r, p)
            self.assertEqual(r.monsters["lado"]["hp"], 100 - 5 * bonus)
            self.assertEqual(r.monsters["alvo"]["hp"], 100)
            self.assertEqual(r.monsters["longe"]["hp"], 100)
            self.assertEqual(p["hp"], p["max_hp"])

    def test_uma_por_rodada(self):
        r, p = sala()
        explodir(r, p)
        explodir(r, p)
        self.assertEqual(r.monsters["lado"]["hp"], 90)
        r.round_num += 1
        explodir(r, p)
        self.assertEqual(r.monsters["lado"]["hp"], 80)

    def test_sem_vizinho_nao_gasta_a_vez(self):
        r, p = sala()
        explodir(r, p, "longe")
        explodir(r, p)
        self.assertEqual(r.monsters["lado"]["hp"], 90)

    def test_precisa_da_compra_e_das_duas_habilidades(self):
        for mexer in (lambda p: p["guild_owned"]["especializacoes"].remove("paladino_juizo_solar"),
                      lambda p: p.update(golpe_sagrado_ativo=False),
                      lambda p: p.update(guerreiro_luz_ativo=False),
                      lambda p: p["guerreiro_luz_bonus"].update(dano=0)):
            r, p = sala()
            mexer(p)
            explodir(r, p)
            self.assertEqual(r.monsters["lado"]["hp"], 100)

    def test_vale_o_menor_entre_acerto_e_dano(self):
        r, p = sala(2)
        p["guerreiro_luz_bonus"]["ataque"] = 1
        explodir(r, p)
        self.assertEqual(r.monsters["lado"]["hp"], 95)

    def test_anima_o_clarao(self):
        r, p = sala()
        explodir(r, p)
        self.assertTrue(any(m.get("spell_id") == "solar_flare" and m.get("phase") == "start"
                            for m in r.enviados))


if __name__ == "__main__":
    unittest.main()
