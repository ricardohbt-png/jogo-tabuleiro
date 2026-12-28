"""Silêncio lançado por inimigo: mesma animação do herói e estado publicado na hora."""
import os
import sys
import unittest
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import server


class SilencioDoInimigo(unittest.IsolatedAsyncioTestCase):
    def setUp(self):
        self.room = server.GameRoom("SILENCIO_VIS")
        self.room.phase = "playing"
        self.room.round_num = 2
        self.hero = server.make_player("h1", "Teste", "mage", 0)
        self.hero.update(pos=[3, 3], alive=True)
        self.room.players = {"h1": self.hero}
        self.xama = {"id": "m1", "type": "goblin_xama", "name": "Xamã Goblin", "pos": [6, 3], "hp": 10}
        self.sent, self.publicou = [], 0
        async def broadcast(msg, *a, **k): self.sent.append(msg)
        async def push(*a, **k): self.publicou += 1
        async def noop(*a, **k): pass
        self.room.broadcast = broadcast
        self.room.push_state = push
        self.room.gm_say = noop
        self.room._heroi_enxerga_monstro = lambda h, m: True

    def anim(self):
        return [m for m in self.sent if m.get("type") == "spell_animation" and m.get("spell_id") == "silencio"]

    async def test_manda_a_animacao_com_o_id_da_zona(self):
        await self.room._xama_silencio(self.xama, [3, 3])
        zona = self.room.zonas_especiais[-1]
        self.assertEqual([m["phase"] for m in self.anim()], ["start", "resolve"])
        for m in self.anim():
            self.assertEqual(m["animation_id"], zona["id"])
            self.assertEqual((m["center"], m["side"], m["origin"]), ([3, 3], 4, [6, 3]))

    async def test_publica_o_estado_com_a_area(self):
        await self.room._xama_silencio(self.xama, [3, 3])
        self.assertEqual(self.publicou, 1)

    async def test_xama_que_ninguem_ve_nao_revela_onde_esta(self):
        self.room._heroi_enxerga_monstro = lambda h, m: False
        await self.room._xama_silencio(self.xama, [3, 3])
        self.assertTrue(all(m["origin"] == [3, 3] for m in self.anim()))


if __name__ == "__main__":
    unittest.main()
