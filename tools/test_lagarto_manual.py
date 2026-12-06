"""Regressões do Lagarto Carniceiro no Mestre Manual (partida real e editor)."""
import asyncio
import os
import sys
import unittest
from unittest.mock import patch

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, ROOT)
import server as S


async def noop(*_args, **_kwargs):
    return None


def make_room(hp=1000, hp_max=1000):
    room = S.GameRoom("LAGARTO_MANUAL")
    room.phase = "playing"
    room.master_pid = "mestre"
    room.master_manual_mid = "lagarto"
    room.map_w = room.map_h = 10
    room.tiles = [[S.FLOOR] * 10 for _ in range(10)]
    room.rooms = [{"id": "r1", "x": 0, "y": 0, "w": 10, "h": 10,
                   "cx": 5, "cy": 5}]
    room.gm_say = room.broadcast = room.push_state = room.send_to = noop
    room._reiniciar_timer_manual = lambda: None

    definition = next(d for d in S.MONSTER_DEFS if d.get("type") == "lagarto_carniceiro")
    monster = S.make_monster(definition, room.rooms[0])
    monster.update({"id": "lagarto", "pos": [3, 3], "room_id": "r1",
                    "control_mode": "manual"})
    room.monsters = {monster["id"]: monster}
    room._preparar_janela_controle_monstro(monster)

    hero = S.make_player("h1", "Alvo", "warrior", 0)
    hero.update({"id": "h1", "pos": [3, 5], "facing": [0, -1],
                 "hp": hp, "max_hp": hp_max, "ac": 1, "ac_base": 1,
                 "alive": True, "connected": True})
    room.players = {hero["id"]: hero}
    return room, monster, hero


class LagartoManualTests(unittest.IsolatedAsyncioTestCase):
    async def test_predador_oportunista_da_um_no_acerto_abaixo_de_metade_dos_pv(self):
        room, monster, hero = make_room(hp=49, hp_max=100)
        chamadas = []
        executar = room._execute_one_monster_attack

        async def observar(atacante, ataque, alvo, **kwargs):
            chamadas.append(dict(ataque))
            return await executar(atacante, ataque, alvo, **kwargs)

        room._execute_one_monster_attack = observar
        base = monster["attacks"][0]["atk_bonus"]
        with patch.object(S.random, "randint", side_effect=lambda _a, b: b):
            await room.handle_mestre_atacar_monstro("mestre", "lagarto", "h1", 0)

        self.assertEqual(len(chamadas), 1)
        self.assertEqual(chamadas[0]["atk_bonus"], base + 1)

    async def test_predador_oportunista_nao_da_bonus_a_alvo_com_metade_ou_mais(self):
        room, monster, hero = make_room(hp=50, hp_max=100)
        chamadas = []
        executar = room._execute_one_monster_attack

        async def observar(atacante, ataque, alvo, **kwargs):
            chamadas.append(dict(ataque))
            return await executar(atacante, ataque, alvo, **kwargs)

        room._execute_one_monster_attack = observar
        base = monster["attacks"][0]["atk_bonus"]
        with patch.object(S.random, "randint", side_effect=lambda _a, b: b):
            await room.handle_mestre_atacar_monstro("mestre", "lagarto", "h1", 0)

        self.assertEqual(chamadas[0]["atk_bonus"], base)

    async def test_combo_dispara_garras_e_sangramento_sem_test_mode(self):
        room, monster, hero = make_room()
        chamadas = []
        executar = room._execute_one_monster_attack

        async def observar(atacante, ataque, alvo, **kwargs):
            chamadas.append(ataque.get("name"))
            return await executar(atacante, ataque, alvo, **kwargs)

        room._execute_one_monster_attack = observar
        self.assertFalse(getattr(room, "test_mode", False))
        with patch.object(S.random, "randint", side_effect=lambda _a, b: b):
            await room.handle_mestre_atacar_monstro("mestre", "lagarto", "h1", 0)
            await room.handle_mestre_atacar_monstro("mestre", "lagarto", "h1", 0)

        self.assertEqual(sum(name == "Garra" for name in chamadas), 2)
        self.assertEqual(chamadas.count("Mordida"), 2)
        self.assertIn("h1", monster.get("_master_combo_devorador_done", []))
        self.assertGreater(hero.get("sangramento_nivel", 0), 0)


if __name__ == "__main__":
    unittest.main(verbosity=2)
