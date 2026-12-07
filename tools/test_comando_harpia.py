"""Comando da Harpia no controle manual e na IA: caminho do ataque automático.

Herói de verdade que falha passa ao controle temporário (Mestre ou IA), coberto em
test_comando_harpia_controle.py. O ataque automático no início da vez segue valendo para o
herói de teste da mesa do editor, que não aceita o controle; por isso os heróis daqui são de teste."""
import sys
import unittest
from copy import deepcopy
from pathlib import Path
from unittest.mock import patch

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
import server as S


class ComandoHarpiaTests(unittest.IsolatedAsyncioTestCase):
    def setUp(self):
        self.room = S.GameRoom("HARPIA")
        self.room.map_w = self.room.map_h = 12
        self.room.tiles = [[S.FLOOR] * 12 for _ in range(12)]
        self.room._manual_control_kind = lambda *_: "master"
        self.room._reiniciar_timer_manual = lambda: None
        self.room._iniciar_timer_turno = lambda: None

        async def noop(*args, **kwargs):
            pass

        async def save_falhou(*args, **kwargs):
            return False, 2, 0, 2

        self.room.broadcast = self.room.gm_say = self.room.send_to = self.room.push_state = noop
        self.room._save_mostrado = save_falhou
        ficha = next(m for m in S.MONSTER_DEFS if m["type"] == "harpia")
        self.harpia = S.make_monster(ficha, {"id": "sala", "cx": 3, "cy": 3})
        self.harpia.update(id="harpia", pos=[3, 3], altura=0)
        self.room.monsters["harpia"] = self.harpia
        self.heroi = self.jogador("heroi", [5, 3])
        self.aliado = self.jogador("aliado", [6, 3])

    def jogador(self, pid, pos):
        p = S.make_player(pid, pid, "warrior", 0)
        p.update(pos=pos, connected=True, hp=100, max_hp=100, test_hero=True)
        self.room.players[pid] = p
        return p

    async def test_comando_manual_forca_um_ataque_na_proxima_acao(self):
        await self.room.handle_mestre_usar_magia("gm", "harpia", "comando", "heroi")
        self.assertEqual(self.heroi.get("comando_harpia_por"), "harpia")
        self.assertEqual(self.harpia["spell_uses"]["comando"], 2)
        self.assertEqual(self.aliado["hp"], 100)
        with patch.object(S, "d20_attack", return_value=(True, 16, 20, False)):
            await self.room._start_initiative_player_turn(self.heroi)
        self.assertLess(self.aliado["hp"], 100)
        self.assertTrue(self.heroi["action_done"])
        self.assertNotIn("comando_harpia_por", self.heroi)
        self.assertFalse(self.heroi["bonus_action_used"])

    async def test_ia_nao_ignora_comando(self):
        await self.room._ai_harpia(self.harpia, [{"kind": "player", "obj": self.heroi}])
        self.assertEqual(self.heroi.get("comando_harpia_por"), "harpia")

    async def test_parede_bloqueia_comando_sem_gastar_uso(self):
        self.room.tiles[3][4] = S.WALL
        await self.room.handle_mestre_usar_magia("gm", "harpia", "comando", "heroi")
        self.assertEqual(self.harpia["spell_uses"]["comando"], 3)
        self.assertFalse(self.harpia.get("_master_acted"))
        self.assertNotIn("comando_harpia_por", self.heroi)

    async def test_sem_aliado_ao_alcance_gasta_so_a_acao_principal(self):
        self.aliado["pos"] = [11, 11]
        await self.room.handle_mestre_usar_magia("gm", "harpia", "comando", "heroi")
        await self.room._start_initiative_player_turn(self.heroi)
        self.assertEqual(self.aliado["hp"], 100)
        self.assertTrue(self.heroi["action_done"])
        self.assertFalse(self.heroi["bonus_action_used"])
        self.assertNotIn("comando_harpia_por", self.heroi)

    async def test_vontade_e_morte_da_harpia_liberam_acao(self):
        save_falhou = self.room._save_mostrado

        async def save_passou(*args, **kwargs):
            return True, 20, 0, 20

        self.room._save_mostrado = save_passou
        await self.room.handle_mestre_usar_magia("gm", "harpia", "comando", "heroi")
        self.assertNotIn("comando_harpia_por", self.heroi)
        self.assertEqual(self.harpia["spell_uses"]["comando"], 2)

        self.harpia["_master_acted"] = False
        self.room._save_mostrado = save_falhou
        await self.room.handle_mestre_usar_magia("gm", "harpia", "comando", "heroi")
        self.harpia["hp"] = 0
        await self.room._start_initiative_player_turn(self.heroi)
        self.assertFalse(self.heroi["action_done"])
        self.assertEqual(self.aliado["hp"], 100)

    async def test_ataque_forcado_com_arco_consume_uma_flecha(self):
        arma = deepcopy(S.WEAPONS["arco_curto"])
        self.heroi["gear"]["weapon"] = arma
        self.room._sincronizar_arma_de_combate(self.heroi, arma)
        municao = {"effect": "ammo", "ammo_type": "flechas", "ammo_count": 2}
        self.heroi["gear"]["off_hand"] = municao
        self.aliado["pos"] = [8, 3]
        await self.room.handle_mestre_usar_magia("gm", "harpia", "comando", "heroi")
        with patch.object(S, "d20_attack", return_value=(True, 16, 20, False)):
            await self.room._start_initiative_player_turn(self.heroi)
        self.assertEqual(municao["ammo_count"], 1)
        self.assertLess(self.aliado["hp"], 100)


if __name__ == "__main__":
    unittest.main(verbosity=2)
