"""Verso Ferino, Desafino e Coro do Escárnio: Provocação com a Canção Heroica ativa.

Roda da raiz: python -X utf8 tools/test_provocacao_cantada.py
"""
import asyncio
import os
import sys
import unittest

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import server as S
from server import GameRoom, make_player

VERSO, DESAFINO, CORO = "bardo_verso_ferino", "bardo_desafino", "bardo_coro_escarnio"


def sala(*especs, cancao=True):
    r = GameRoom("TEST")
    r.phase = "playing"
    r.round_num = 1
    r.map_w = r.map_h = 20
    r.tiles = [[1] * 20 for _ in range(20)]
    b = make_player("b", "Henrique", "bard", 0)
    b["guild_owned"]["especializacoes"] = list(especs)
    b.update(pos=[5, 5], connected=True, fome=50, sede=50, cancao_ativa=cancao)
    r.players = {"b": b}
    for mid, pos in (("m1", [6, 5]), ("m2", [5, 7]), ("longe", [15, 15])):
        r.monsters[mid] = {
            "id": mid, "type": "goblin", "name": mid, "hp": 100, "max_hp": 100, "pos": pos,
            "special_abilities": [{"id": "sopro", "action_type": "acao"},
                                  {"id": "faro", "action_type": "passiva"}],
            "monster_spells": [{"id": "sono"}],
        }
    r.enviados = []

    async def nada(*a, **k):
        pass

    async def capta(msg, *a, **k):
        r.enviados.append(msg)
    r.gm_say = r.push_state = r.send_to = nada
    r.broadcast = capta
    r._is_turn = lambda pid: True
    return r, b


def provocar(r, mid="m1"):
    asyncio.run(r.handle_provocacao("b", {"target_id": mid}))


class Catalogo(unittest.TestCase):
    def test_precos_e_requisitos(self):
        esperado = {VERSO: (200, "bardo_provocacao_2"), DESAFINO: (350, "bardo_provocacao_3"),
                    CORO: (300, "bardo_provocacao_2")}
        for iid, (preco, requer) in esperado.items():
            item = S.guild_item(iid)
            self.assertEqual((item["preco"], item["requer"], item["classe"]), (preco, requer, "bard"), iid)

    def test_heroi_de_teste_recebe_o_prerequisito(self):
        r, _ = sala()
        cfg, erro = r._validar_config_heroi_teste(
            "bard", {"level": 5, "guild_evolutions": {"bardo_desafino": DESAFINO}})
        self.assertIsNone(erro)
        self.assertTrue({DESAFINO, "bardo_provocacao_3", "bardo_provocacao_2"} <= set(cfg["guild_evolutions"]))


class Coro(unittest.TestCase):
    def setUp(self):
        self.salvou = False

    def salas(self, passou, **k):
        r, b = sala(CORO, **k)

        async def save(*a, **kw):
            return (passou, 10, 0, 10)
        r._save_mostrado = save
        return r, b

    def test_provoca_todos_no_raio_que_falharem(self):
        r, b = self.salas(False)
        provocar(r)
        self.assertTrue(r.monsters["m1"].get("provocado"))
        self.assertTrue(r.monsters["m2"].get("provocado"))
        self.assertFalse(r.monsters["longe"].get("provocado"))
        self.assertEqual(b["technique_cooldowns"][CORO], 9)

    def test_quem_resiste_escapa_mas_o_alvo_escolhido_nao(self):
        r, b = self.salas(True)
        provocar(r)
        self.assertTrue(r.monsters["m1"].get("provocado"))
        self.assertFalse(r.monsters["m2"].get("provocado"))

    def test_sem_cancao_ou_em_recarga_provoca_so_um(self):
        for preparar in (lambda b: b.update(cancao_ativa=False),
                         lambda b: b["technique_cooldowns"].update({CORO: 9})):
            r, b = self.salas(False)
            preparar(b)
            provocar(r)
            self.assertFalse(r.monsters["m2"].get("provocado"))


class Verso(unittest.TestCase):
    def test_provocado_que_ataca_sofre_1d6(self):
        r, b = sala(VERSO)
        original = S.roll_dice
        S.roll_dice = lambda e: 4
        self.addCleanup(setattr, S, "roll_dice", original)
        provocar(r)
        m = r.monsters["m1"]
        asyncio.run(r._verso_ferino(m))
        self.assertEqual(m["hp"], 96)
        b["cancao_ativa"] = False
        asyncio.run(r._verso_ferino(m))
        self.assertEqual(m["hp"], 96)
        b["cancao_ativa"] = True
        asyncio.run(r._verso_ferino(r.monsters["m2"]))
        self.assertEqual(r.monsters["m2"]["hp"], 100)

    def test_o_ataque_do_monstro_chama_o_verso(self):
        r, b = sala(VERSO)
        chamados = []

        async def espiao(m):
            chamados.append(m["id"])

        async def impl(*a, **k):
            return False
        r._verso_ferino = espiao
        r._execute_one_monster_attack_impl = impl
        asyncio.run(r._execute_one_monster_attack(
            r.monsters["m1"], {"name": "Golpe"}, {"obj": b, "kind": "player", "id": "b"}))
        self.assertEqual(chamados, ["m1"])


class Desafino(unittest.TestCase):
    def test_tira_poderes_e_magias_so_do_provocado_durante_o_turno(self):
        r, b = sala(DESAFINO)
        provocar(r)
        m = r.monsters["m1"]
        with r._sem_poderes(m):
            self.assertEqual([a["id"] for a in m["special_abilities"]], ["faro"])
            self.assertEqual(m["monster_spells"], [])
        self.assertEqual(len(m["special_abilities"]), 2)
        self.assertEqual(len(m["monster_spells"]), 1)
        with r._sem_poderes(r.monsters["m2"]):
            self.assertEqual(len(r.monsters["m2"]["special_abilities"]), 2)

    def test_sem_cancao_nao_desafina(self):
        r, b = sala(DESAFINO)
        provocar(r)
        b["cancao_ativa"] = False
        self.assertFalse(r._desafinado(r.monsters["m1"]))


if __name__ == "__main__":
    unittest.main()
