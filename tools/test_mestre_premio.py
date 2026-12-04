"""Prêmio manual do Mestre. Roda da raiz: python -X utf8 tools/test_mestre_premio.py"""
import asyncio, os, sys, unittest
RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, RAIZ)
import server as S


def sala():
    r = S.GameRoom("PRE"); r.phase = "playing"; r.master_pid = "mestre"
    for i, c in enumerate(("warrior", "mage")):
        r.players[f"p{i}"] = S.make_player(f"p{i}", f"H{i}", c, i)
        r.players[f"p{i}"].update(alive=True, connected=True)
    erros, privs = [], []

    async def nada(*a, **k): pass

    async def enviar(pid, msg):
        (erros if msg.get("type") == "error" else privs).append(msg)
    r.send_to = enviar; r.broadcast = nada; r.gm_say = nada; r.push_state = nada
    return r, erros, privs


def rodar(c): return asyncio.run(c)


class PremioTests(unittest.TestCase):
    def test_ouro_e_xp_para_um_heroi(self):
        r, er, _ = sala(); p = r.players["p0"]; g0, x0 = p["gold"], p["xp"]
        rodar(r.handle_mestre_premio("mestre", "p0", 10, 25))
        self.assertEqual((p["gold"], p["xp"]), (g0 + 25, x0 + 10)); self.assertFalse(er)
        self.assertEqual(r.players["p1"]["gold"], S.make_player("x", "x", "mage", 0)["gold"])

    def test_todos_recebem_o_valor_cheio(self):
        r, er, _ = sala()
        g = [r.players[k]["gold"] for k in ("p0", "p1")]
        rodar(r.handle_mestre_premio("mestre", "todos", 0, 5))
        self.assertEqual([r.players[k]["gold"] for k in ("p0", "p1")], [x + 5 for x in g])

    def test_item_vai_para_a_bolsa(self):
        r, er, _ = sala(); p = r.players["p0"]; n = len(p["bag"])
        rodar(r.handle_mestre_premio("mestre", "p0", 0, 0, "health_potion_small"))
        self.assertFalse(er); self.assertEqual(len(p["bag"]), n + 1)

    def test_subir_de_nivel_pelo_xp(self):
        r, er, _ = sala(); p = r.players["p0"]; n0 = p["level"]
        rodar(r.handle_mestre_premio("mestre", "p0", 5000))
        self.assertGreater(p["level"], n0)

    def test_recusas(self):
        r, er, _ = sala()
        r.players["p1"]["alive"] = False
        for args in [("p0", 0, 0), ("p0", -1, 0), ("p0", 100000, 0), ("p0", 0, 0, "nao_existe"),
                     ("p1", 5, 0), ("fantasma", 5, 0), ("p0", "abc", 0)]:
            rodar(r.handle_mestre_premio("mestre", *args))
        rodar(r.handle_mestre_premio("p0", "p0", 5, 0))
        self.assertEqual(len(er), 8)
        self.assertEqual(r.players["p0"]["xp"], 0)

    def test_catalogo_so_ao_mestre(self):
        r, er, privs = sala()
        rodar(r.handle_mestre_premio_catalogo("p0")); self.assertTrue(er and not privs)
        rodar(r.handle_mestre_premio_catalogo("mestre"))
        self.assertEqual(privs[0]["type"], "premio_catalogo"); self.assertTrue(privs[0]["itens"])


if __name__ == "__main__":
    unittest.main(verbosity=1)
