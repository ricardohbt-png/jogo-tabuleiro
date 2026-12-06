"""A Barreira Arcana também protege monstros conjuradores e expira no turno deles."""
import asyncio
import os
import sys
import unittest
from copy import deepcopy
from unittest.mock import patch

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import server as S


class BarreiraArcanaMonstroTests(unittest.IsolatedAsyncioTestCase):
    def sala(self):
        room = S.GameRoom("BARRIER_MONSTER")
        room.phase = "playing"
        room.round_num = 1

        async def noop(*args, **kwargs):
            return None

        room.broadcast = noop
        room.gm_say = noop
        definition = next(m for m in S.MONSTER_DEFS if m.get("type") == "dark_mage")
        mage = S.make_monster(definition, {"id": "room", "cx": 3, "cy": 3})
        mage["id"] = "dark_mage"
        mage["pos"] = [3, 3]
        mage["alertado"] = True
        room.monsters[mage["id"]] = mage
        hero = S.make_player("hero", "Hero", "warrior", 0)
        hero["pos"] = [4, 3]
        room.players[hero["id"]] = hero
        return room, mage, hero

    async def test_dark_mage_barrier_reduces_incoming_damage(self):
        room, mage, hero = self.sala()
        configs = [{"id": "barreira_arcana", "limit_mode": "encounter", "uses_per_combat": 3}]

        self.assertTrue(await room._monster_try_spell(
            mage, [{"kind": "player", "obj": hero}], spell_configs=configs))
        self.assertEqual(mage["barreira_arcana_reducao"], 5)
        self.assertEqual(room._reduzir_dano_barreira_arcana(mage, 10), 5)

    async def test_dark_mage_uses_barrier_when_enemy_is_adjacent(self):
        room, mage, hero = self.sala()
        room.map_w = room.map_h = 10
        room.tiles = [[S.FLOOR] * 10 for _ in range(10)]
        room._tem_linha_de_visao = lambda *args, **kwargs: True
        targets = [{"kind": "player", "obj": hero}]

        self.assertTrue(await room._monster_try_spell(mage, targets))

        self.assertGreater(mage.get("barreira_arcana_rodadas", 0), 0)
        self.assertEqual(mage["spell_slots_remaining"], 2)
        self.assertEqual(mage["spell_uses"]["barreira_arcana"], 2)
        self.assertEqual(mage["spell_uses"]["relampago"], 3)

    async def test_dark_mage_uses_barrier_when_below_half_health(self):
        room, mage, hero = self.sala()
        room.map_w = room.map_h = 10
        room.tiles = [[S.FLOOR] * 10 for _ in range(10)]
        mage["hp"] = 3
        hero["pos"] = [8, 8]
        room._tem_linha_de_visao = lambda *args, **kwargs: True

        self.assertTrue(await room._monster_try_spell(
            mage, [{"kind": "player", "obj": hero}]))

        self.assertGreater(mage.get("barreira_arcana_rodadas", 0), 0)
        self.assertEqual(mage["spell_uses"]["relampago"], 3)

    async def test_dark_mage_does_not_recast_active_barrier(self):
        room, mage, hero = self.sala()
        mage["barreira_arcana_rodadas"] = 4
        mage["barreira_arcana_reducao"] = 5
        configs = [{"id": "barreira_arcana", "limit_mode": "encounter", "uses_per_combat": 3}]

        self.assertFalse(await room._monster_try_spell(
            mage, [{"kind": "player", "obj": hero}], spell_configs=configs))

        self.assertEqual(mage["barreira_arcana_rodadas"], 4)
        self.assertEqual(mage["spell_slots_remaining"], 3)
        self.assertEqual(mage["spell_uses"]["barreira_arcana"], 3)

    async def test_hero_weapon_attack_is_reduced_by_dark_mage_barrier(self):
        room, mage, hero = self.sala()
        mage.update(hp=100, max_hp=100, ac=10,
                    barreira_arcana_rodadas=2, barreira_arcana_reducao=5)
        hero["pos"] = [2, 3]
        weapon = deepcopy(S.WEAPONS["longsword"])
        hero["gear"]["weapon"] = weapon
        room._sincronizar_arma_de_combate(hero, weapon)
        room._is_turn = lambda _pid: True
        room._tem_linha_de_visao = lambda *args, **kwargs: True

        with patch.object(S, "d20_attack", return_value=(True, 12, 20, False)), \
                patch.object(S, "roll_dice", return_value=10):
            await room.handle_attack(hero["id"], mage["id"])

        self.assertEqual(mage["hp"], 90)  # 15 de dano normal, menos 5 da barreira.

    async def test_dark_mage_barrier_duration_ticks_and_clears(self):
        room, mage, _hero = self.sala()
        mage["barreira_arcana_rodadas"] = 2
        mage["barreira_arcana_reducao"] = 5

        await room._upkeep_inicio_turno_monstro(mage, [mage])
        self.assertEqual(mage["barreira_arcana_rodadas"], 1)
        await room._upkeep_inicio_turno_monstro(mage, [mage])
        self.assertNotIn("barreira_arcana_rodadas", mage)
        self.assertNotIn("barreira_arcana_reducao", mage)


if __name__ == "__main__":
    unittest.main(verbosity=2)
