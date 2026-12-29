"""Anel da Invisibilidade: universalidade, ativação, recarga e arte."""
import sys
import asyncio
from copy import deepcopy
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))
import server as S


class AnelInvisibilidadeTests(unittest.TestCase):
    def test_item_e_venda_em_todos_os_mercadores(self):
        item = next(i for i in S.SHOP_MERCHANT if i["id"] == "anel_invisibilidade")
        self.assertEqual(item["price"], 8000)
        self.assertEqual(item["item_slot"], "ring")
        self.assertNotIn("allowed_classes", item)
        self.assertTrue(item["ring_invisibility"])
        self.assertEqual(item["ring_invisibility_cooldown"], 10)
        self.assertEqual(len([city for city, shops in S.CITY_SHOPS.items()
                              if "anel_invisibilidade" in shops.get("mercador", [])]), 8)
        from PIL import Image
        with Image.open(ROOT / item["icon"]) as image:
            self.assertEqual(image.mode, "RGBA")
            self.assertIn(0, image.getchannel("A").getdata())

    def test_ativacao_como_acao_bonus_sem_slot(self):
        server = (ROOT / "server.py").read_text(encoding="utf-8")
        game = (ROOT / "game.js").read_text(encoding="utf-8")
        interface = (ROOT / "src/lang/interface.js").read_text(encoding="utf-8")
        self.assertIn('elif t == "use_invisibility_ring"', server)
        self.assertIn('ring["anel_invisibilidade_ready_round"] = round_atual + int(', server)
        self.assertIn('if not await self._executar_acao_bonus(p):', server)
        self.assertIn('deepcopy(GRIMORIO["invisibilidade"])', server)
        self.assertIn("send({type:'use_invisibility_ring'})", game)
        self.assertIn("ui.item.anel_invisibilidade_desc", interface)

    def test_servidor_ativa_para_guerreiro_e_persiste_recarga(self):
        class FakeRoom:
            round_num = 4

            def __init__(self):
                self.item = deepcopy(next(i for i in S.SHOP_MERCHANT
                                          if i["id"] == "anel_invisibilidade"))
                self.players = {"p1": {"id": "p1", "name": "Teste", "alive": True,
                                        "class_id": "warrior", "gear": {"ring1": self.item},
                                        "bonus_action_used": False}}
                self.errors = []
                self.cast = None

            def _is_turn(self, pid):
                return True

            async def _executar_acao_bonus(self, player):
                player["bonus_action_used"] = True
                return True

            async def _executar_invisibilidade(self, player, spell, duration_bonus):
                self.cast = (player["id"], spell["duracao"], duration_bonus)

            def _verificar_estado_sobrevivencia(self, player):
                pass

            async def push_state(self):
                pass

            async def send_to(self, pid, payload):
                self.errors.append(payload)

        async def run():
            room = FakeRoom()
            await S.GameRoom.handle_use_invisibility_ring(room, "p1", {})
            self.assertEqual(room.cast, ("p1", "1d6+1", 0))
            self.assertEqual(room.item["anel_invisibilidade_ready_round"], 14)
            self.assertTrue(room.players["p1"]["bonus_action_used"])
            room.players["p1"]["bonus_action_used"] = False
            await S.GameRoom.handle_use_invisibility_ring(room, "p1", {})
            self.assertEqual(len(room.errors), 1)
            self.assertFalse(room.players["p1"]["bonus_action_used"])

        asyncio.run(run())


if __name__ == "__main__":
    unittest.main()
