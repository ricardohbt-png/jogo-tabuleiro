"""Fúria Berserker, ataques restantes e benefício Mestre de Combate."""
import asyncio
import os
import sys
import unittest
from unittest.mock import patch

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, ROOT)
import server as S


class FuriaMestreCombateTests(unittest.IsolatedAsyncioTestCase):
    def setUp(self):
        self.room = S.GameRoom("FURIA")
        self.room.phase = "playing"
        self.room.round_num = 1
        self.room.map_w = self.room.map_h = 8
        self.room.tiles = [[S.FLOOR] * 8 for _ in range(8)]
        self.room.rooms = [{"id": 0, "x": 0, "y": 0, "w": 8, "h": 8,
                            "cx": 4, "cy": 4, "locked": False, "doors": []}]
        self.errors = []

        async def noop(*args, **kwargs):
            return None

        async def capture(pid, msg, *args, **kwargs):
            if isinstance(msg, dict) and msg.get("type") == "error":
                self.errors.append(msg.get("msg", ""))

        self.room.gm_say = noop
        self.room.push_state = noop
        self.room.broadcast = noop
        self.room._broadcast_dado = noop
        self.room.send_to = capture
        self.room._is_turn = lambda pid: True
        self.room._tem_linha_de_visao = lambda *args: True
        self.room._dano_retaliacao = noop
        self.room._monster_register_attack_alert = lambda *args: None

        self.hero = S.make_player("h", "Victor", "warrior", 0)
        self.hero.update(pos=[2, 2], alive=True, action_done=False, fome=100, sede=100,
                         atk_bonus=50, ac=20)
        self.room.players["h"] = self.hero
        self.first = self.monster("m1", [3, 2], hp=1)
        self.second = self.monster("m2", [2, 3], hp=100)

        async def remove_dead(monster, pid):
            self.room.monsters.pop(monster["id"], None)

        self.room._monster_dies = remove_dead

    def monster(self, mid, pos, hp):
        definition = next(m for m in S.MONSTER_DEFS if m["type"] == "goblin")
        monster = S.make_monster(definition, self.room.rooms[0])
        monster.update(id=mid, pos=list(pos), hp=hp, max_hp=hp, ac=1, alive=True)
        self.room.monsters[mid] = monster
        return monster

    async def attack(self, target_id, buffs=None, furia_attacks=None, hit=True):
        self.errors.clear()
        result = (hit, 20 if hit else 1, 70 if hit else 1, False)
        with patch.object(S, "d20_attack", return_value=result), \
                patch.object(S, "roll_dice", return_value=8):
            await self.room.handle_attack("h", target_id, buffs or [], furia_attacks=furia_attacks)

    async def test_furia_base_deixa_o_extra_depois_do_ataque_inicial(self):
        self.first["hp"] = self.first["max_hp"] = 500
        await self.attack("m1", ["furia_berserker"], furia_attacks=2)
        self.assertEqual(self.hero["skill_ataques_extras"], 1)
        self.assertFalse(self.hero["action_done"])
        self.assertEqual(self.hero["technique_cooldowns"]["furia_berserker"], 11)

        await self.attack("m1")
        self.assertEqual(self.hero["skill_ataques_extras"], 0)
        self.assertTrue(self.hero["action_done"])

    async def test_furia_ii_mantem_dois_extras_e_recarga_de_quinze(self):
        self.first["hp"] = self.first["max_hp"] = 500
        self.hero["guild_owned"]["especializacoes"] = [
            "guerreiro_combinar_2", "guerreiro_mestre_combate", "guerreiro_furia_3"]
        await self.attack("m1", ["furia_berserker"], furia_attacks=3)
        self.assertEqual(self.hero["skill_ataques_extras"], 2)
        self.assertEqual(self.hero["technique_cooldowns"]["furia_berserker"], 16)
        await self.attack("m1")
        self.assertEqual(self.hero["skill_ataques_extras"], 1)
        self.assertFalse(self.hero["action_done"])
        await self.attack("m1")
        self.assertEqual(self.hero["skill_ataques_extras"], 0)
        self.assertTrue(self.hero["action_done"])

    async def test_ataque_extra_ainda_disponivel_quando_o_primeiro_erra(self):
        self.first["hp"] = self.first["max_hp"] = 500
        await self.attack("m1", ["furia_berserker"], furia_attacks=2, hit=False)
        self.assertEqual(self.hero["skill_ataques_extras"], 1)
        hp_antes = self.first["hp"]
        await self.attack("m1")
        self.assertLess(self.first["hp"], hp_antes)
        self.assertTrue(self.hero["action_done"])

    async def test_mestre_redireciona_uma_vez_para_adjacente_e_dentro_do_alcance(self):
        self.hero["guild_owned"]["especializacoes"] = [
            "guerreiro_combinar_2", "guerreiro_mestre_combate"]
        await self.attack("m1", ["furia_berserker"], furia_attacks=2)
        self.assertNotIn("m1", self.room.monsters)
        self.assertEqual(self.hero["skill_ataques_extras"], 1)
        self.assertTrue(self.hero["furia_troca_disponivel"])

        hp_antes = self.second["hp"]
        await self.attack("m2")
        self.assertEqual(self.errors, [])
        self.assertLess(self.second["hp"], hp_antes)
        self.assertTrue(self.hero["action_done"])
        self.assertEqual(self.hero["skill_ataques_extras"], 0)

    async def test_redirecionamento_rejeita_alvo_nao_adjacente_sem_consumir_extra(self):
        self.hero["guild_owned"]["especializacoes"] = [
            "guerreiro_combinar_2", "guerreiro_mestre_combate"]
        self.second["pos"] = [4, 2]
        await self.attack("m1", ["furia_berserker"], furia_attacks=2)
        hp_antes = self.second["hp"]
        await self.attack("m2")
        self.assertTrue(self.errors)
        self.assertEqual(self.second["hp"], hp_antes)
        self.assertEqual(self.hero["skill_ataques_extras"], 1)
        self.assertTrue(self.hero["furia_troca_disponivel"])

    async def test_redirecionamento_respeita_linha_de_visao_da_arma(self):
        self.hero["guild_owned"]["especializacoes"] = [
            "guerreiro_combinar_2", "guerreiro_mestre_combate"]
        self.hero["weapon"]["range"] = 6
        self.room._tem_linha_de_visao = lambda origem, destino: list(destino) != [2, 3]
        await self.attack("m1", ["furia_berserker"], furia_attacks=2)
        hp_antes = self.second["hp"]
        await self.attack("m2")
        self.assertTrue(self.errors)
        self.assertEqual(self.second["hp"], hp_antes)
        self.assertEqual(self.hero["skill_ataques_extras"], 1)
        self.assertTrue(self.hero["furia_troca_disponivel"])
        self.assertEqual(self.hero["furia_alvo_id"], "m1")

    async def test_nao_pode_trocar_alvo_antes_de_abater_o_atual(self):
        self.hero["guild_owned"]["especializacoes"] = [
            "guerreiro_combinar_2", "guerreiro_mestre_combate"]
        self.first["hp"] = self.first["max_hp"] = 500
        await self.attack("m1", ["furia_berserker"], furia_attacks=2)
        hp_antes = self.second["hp"]
        await self.attack("m2")
        self.assertTrue(self.errors)
        self.assertEqual(self.second["hp"], hp_antes)
        self.assertEqual(self.hero["skill_ataques_extras"], 1)
        self.assertFalse(self.hero["furia_troca_disponivel"])
        self.assertEqual(self.hero["furia_alvo_id"], "m1")

    async def test_sem_mestre_o_abate_encurta_a_sequencia(self):
        await self.attack("m1", ["furia_berserker"], furia_attacks=2)
        self.assertEqual(self.hero["skill_ataques_extras"], 0)
        self.assertTrue(self.hero["action_done"])
        self.assertNotIn("furia_troca_disponivel", self.hero)

    async def test_furia_em_recarga_recusa_nova_ativacao(self):
        self.first["hp"] = self.first["max_hp"] = 500
        self.hero["technique_cooldowns"]["furia_berserker"] = 4
        hp_antes = self.first["hp"]
        await self.attack("m1", ["furia_berserker"], furia_attacks=2)
        self.assertTrue(self.errors)
        self.assertEqual(self.first["hp"], hp_antes)
        self.assertEqual(self.hero["skill_ataques_extras"], 0)

    async def test_furia_iii_nao_permite_segunda_troca_depois_do_segundo_abate(self):
        self.hero["guild_owned"]["especializacoes"] = [
            "guerreiro_combinar_2", "guerreiro_mestre_combate", "guerreiro_furia_3"]
        self.second["hp"] = self.second["max_hp"] = 1
        await self.attack("m1", ["furia_berserker"], furia_attacks=3)
        self.assertTrue(self.hero["furia_troca_disponivel"])
        await self.attack("m2")
        self.assertNotIn("m2", self.room.monsters)
        self.assertEqual(self.hero["skill_ataques_extras"], 0)
        self.assertTrue(self.hero["action_done"])
        self.assertNotIn("furia_troca_disponivel", self.hero)


if __name__ == "__main__":
    unittest.main(verbosity=2)
