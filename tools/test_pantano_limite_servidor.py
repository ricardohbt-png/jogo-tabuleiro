"""O servidor deixa entrar em pântano no limite do movimento: o -1 vem depois do passo.
Roda da raiz: python -X utf8 tools/test_pantano_limite_servidor.py
Par do teste do cliente (tools/test_alcance_pantano_cliente.js): se esta regra mudar,
as casas azuis do cliente precisam mudar junto."""
import asyncio, json, os, sys, unittest
RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, RAIZ)
import server as S


class PantanoNoLimite(unittest.IsolatedAsyncioTestCase):
    async def test_entrar_no_pantano_com_o_ultimo_ponto(self):
        d = json.load(open(os.path.join(RAIZ, "dungeons", "charcos_1_bordas.json"), encoding="utf-8"))
        r = S.GameRoom("PANT"); r.players["p0"] = S.make_player("p0", "H", "warrior", 0)
        r.host_pid = "p0"; r.phase = "playing"

        async def nada(*a, **k): pass
        for n in ("send_to", "broadcast", "push_state_or_city", "push_state", "gm_say"): setattr(r, n, nada)
        r._checkpoint_savegame = lambda: None
        r.load_authored_dungeon(d); r._is_turn = lambda pid: True
        r.armadilhas = []; r.traps = []; r.monsters = {}
        p = r.players["p0"]
        p["pos"] = [10, 3]; p["moves_left"] = 6; p["moved_this_turn"] = False
        caminho = [(0, 1)] * 4 + [(1, 0)] * 2          # (10,3) -> (10,7) -> (12,7): 6 passos
        for dx, dy in caminho:
            await r._handle_move_impl("p0", dx, dy, _push=False)
        self.assertEqual(p["pos"], [12, 7])
        self.assertEqual(r.materiais.get((12, 7)), "pantano")
        self.assertEqual(p["moves_left"], 0)


if __name__ == "__main__":
    unittest.main()
