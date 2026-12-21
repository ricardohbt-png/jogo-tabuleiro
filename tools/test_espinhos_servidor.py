"""O servidor cobra o -1 da moita espinhosa DEPOIS do passo (piso em zero).
Roda da raiz: python -X utf8 tools/test_espinhos_servidor.py
Par do teste do cliente (tools/test_alcance_espinhos_cliente.js)."""
import json, os, sys, unittest
RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, RAIZ)
import server as S


class Espinhos(unittest.IsolatedAsyncioTestCase):
    def sala(self):
        d = json.load(open(os.path.join(RAIZ, "dungeons", "charcos_1_bordas.json"), encoding="utf-8"))
        r = S.GameRoom("ESP"); r.players["p0"] = S.make_player("p0", "H", "warrior", 0)
        r.host_pid = "p0"; r.phase = "playing"

        async def nada(*a, **k): pass
        for n in ("send_to", "broadcast", "push_state_or_city", "push_state", "gm_say"): setattr(r, n, nada)
        r._checkpoint_savegame = lambda: None
        r.load_authored_dungeon(d); r._is_turn = lambda pid: True
        r.armadilhas = []; r.traps = []; r.monsters = {}
        return r

    async def andar(self, r, inicio, passos):
        p = r.players["p0"]; p["pos"] = list(inicio); p["hp"] = p["max_hp"] = 9999
        p["moved_this_turn"] = False
        p["moves_left"] = r._water_turn_moves(p, 6)
        for dx, dy in passos:
            await r._handle_move_impl("p0", dx, dy, _push=False)
        return p

    async def test_moita_no_caminho_custa_um_a_mais(self):
        r = self.sala()
        # (1,4) -> (1,9): atravessa a moita em (1,6); 5 passos custam 5 + 1 = 6.
        p = await self.andar(r, (1, 4), [(0, 1)] * 5)
        self.assertEqual(p["pos"], [1, 9]); self.assertEqual(p["moves_left"], 0)
        # O sexto passo, até (1,10), não cabe.
        await r._handle_move_impl("p0", 0, 1, _push=False)
        self.assertEqual(p["pos"], [1, 9])

    async def test_moita_no_limite_ainda_e_alcancavel(self):
        r = self.sala()
        # (1,1) -> (1,6) = 5 passos; a moita em (1,6) é a 5ª casa e o -1 vem depois.
        p = await self.andar(r, (1, 1), [(0, 1)] * 5)
        self.assertEqual(p["pos"], [1, 6])


if __name__ == "__main__":
    unittest.main()
