"""Regressões das magias de lado do Xamã na barra do Mestre."""
import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
import server as S


class MagiasXamaGoblinTests(unittest.IsolatedAsyncioTestCase):
    def setUp(self):
        self.sala = S.GameRoom("XAMA")
        self.sala.map_w = self.sala.map_h = 12
        self.sala.tiles = [[S.FLOOR] * 12 for _ in range(12)]
        self.sala._manual_control_kind = lambda *_: "master"
        self.sala._reiniciar_timer_manual = lambda: None
        self.sala._rolar_dado = lambda *_: 3

        async def noop(*args, **kwargs):
            pass

        self.sala.gm_say = self.sala.send_to = self.sala.push_state = self.sala.broadcast = noop
        self.sala._enviar_trap_result = noop
        self.xama = self.monstro("goblin_xama", "xama", [3, 3])
        self.aliado = self.monstro("goblin_combatente", "aliado", [5, 4])
        self.longe = self.monstro("goblin_combatente", "longe", [8, 8])
        self.heroi = S.make_player("heroi", "Richard", "warrior", 0)
        self.heroi["pos"] = [5, 3]
        self.sala.players["heroi"] = self.heroi

    def monstro(self, tipo, mid, pos):
        ficha = next(m for m in S.MONSTER_DEFS if m["type"] == tipo)
        m = S.make_monster(ficha, {"id": "sala", "cx": pos[0], "cy": pos[1]})
        m.update(id=mid, pos=pos)
        self.sala.monsters[mid] = m
        return m

    async def test_abencoar_centrado_no_xama_protege_aliados(self):
        await self.sala.handle_mestre_usar_magia("gm", "xama", "abencoar")
        for alvo in (self.xama, self.aliado):
            self.assertEqual(alvo["mods_magia"]["ataque"], 1)
        for alvo in (self.heroi, self.longe):
            self.assertFalse(alvo.get("mods_magia"))
        self.assertEqual(self.xama["spell_uses"]["abencoar"], 0)
        self.assertTrue(self.xama["_master_acted"])

    async def test_amaldicoar_em_casa_vazia_afeta_so_heroi(self):
        await self.sala.handle_mestre_usar_magia("gm", "xama", "amaldicoar", tx=4, ty=3)
        self.assertEqual(self.heroi["mods_magia"]["ca"], -1)
        for alvo in (self.xama, self.aliado):
            self.assertFalse(alvo.get("mods_magia"))
        self.assertEqual(self.xama["spell_uses"]["amaldicoar"], 0)
        self.assertTrue(self.xama["_master_acted"])

    async def test_atalho_de_habilidade_tambem_respeita_os_lados(self):
        # Fichas antigas oferecem a mesma magia como habilidade especial.
        self.xama["special_abilities"].append({"id": "amaldicoar", "action_type": "magia"})
        await self.sala.handle_mestre_usar_habilidade("gm", "xama", "amaldicoar", "heroi")
        self.assertEqual(self.heroi["mods_magia"]["ca"], -1)
        self.assertFalse(self.aliado.get("mods_magia"))

    async def test_ia_do_xama_personalizado_amaldicoa_um_heroi(self):
        xama = self.monstro("xama_goblin_customizado", "xama_custom", [3, 3])
        configs = [self.sala._spell_cfg(xama, "amaldicoar")]
        self.assertTrue(await self.sala._monster_try_spell(
            xama, [{"kind": "player", "obj": self.heroi}], spell_configs=configs))
        self.assertEqual(self.heroi["mods_magia"]["resistencia"], -1)
        self.assertFalse(self.aliado.get("mods_magia"))


if __name__ == "__main__":
    unittest.main(verbosity=2)
