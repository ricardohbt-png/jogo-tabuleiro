"""Rolagem livre do Mestre. Roda da raiz: python -X utf8 tools/test_mestre_rolagem.py"""
import asyncio, os, sys, unittest
RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, RAIZ); sys.path.insert(0, os.path.join(RAIZ, "tools"))
import server as S


def sala():
    r = S.GameRoom("ROL"); r.phase = "playing"; r.master_pid = "mestre"
    pub, priv, erros, log = [], [], [], []

    async def nada(*a, **k): pass

    async def enviar(pid, msg):
        (erros if msg.get("type") == "error" else priv).append(msg)

    async def broad(msg, *a, **k): pub.append(msg)

    async def say(t, *a, **k): log.append(t)
    r.send_to = enviar; r.broadcast = broad; r.gm_say = say; r.push_state = nada
    return r, pub, priv, erros, log


def rodar(c): return asyncio.run(c)


class RolagemTests(unittest.TestCase):
    def test_le_expressoes(self):
        r = sala()[0]
        self.assertEqual(len(r._rolagem_ler("2d6+3")), 2)
        self.assertEqual(len(r._rolagem_ler(" 1d20 - 1d4 + 2 ")), 3)
        for ruim in ("", "abc", "2d7", "13d6", "d", "2d6+", "+", "99999d6", "2d6 3", "1d100", "0d6"):
            self.assertIsNone(r._rolagem_ler(ruim), ruim)

    def test_publica_manda_um_dado_por_dado_e_o_total_no_ultimo(self):
        r, pub, priv, er, log = sala()
        rodar(r.handle_mestre_rolar("mestre", "2d6+3", "Ataque do chefe", False))
        dados = [m for m in pub if m["type"] == "dice_roll"]
        self.assertEqual(len(dados), 2)
        soma = sum(m["value"] for m in dados)
        self.assertEqual(dados[-1]["total"], soma + 3)
        self.assertTrue(all(1 <= m["value"] <= 6 and m["die"] == "d6" for m in dados))
        self.assertIn("Ataque do chefe", dados[0]["label"])
        self.assertEqual(len(log), 1); self.assertFalse(priv)

    def test_secreta_so_vai_ao_mestre(self):
        r, pub, priv, er, log = sala()
        rodar(r.handle_mestre_rolar("mestre", "1d20", None, True))
        self.assertFalse(pub); self.assertFalse(log)
        self.assertEqual([m["type"] for m in priv], ["dice_roll", "rolagem_mestre"])
        self.assertTrue(1 <= priv[-1]["total"] <= 20)

    def test_subtracao(self):
        r, pub, *_ = sala()
        rodar(r.handle_mestre_rolar("mestre", "1d4-1d4-2", None, False))
        d = [m for m in pub if m["type"] == "dice_roll"]
        self.assertEqual(d[-1]["total"], d[0]["value"] - d[1]["value"] - 2)

    def test_so_o_mestre_e_so_valida(self):
        r, pub, priv, er, log = sala()
        rodar(r.handle_mestre_rolar("p0", "1d20"))
        rodar(r.handle_mestre_rolar("mestre", "5"))          # sem dado
        rodar(r.handle_mestre_rolar("mestre", "2d7"))
        self.assertEqual(len(er), 3); self.assertFalse(pub)

    def test_rotulo_longo_e_cortado(self):
        r, pub, *_ = sala()
        rodar(r.handle_mestre_rolar("mestre", "1d6", "x" * 200, False))
        self.assertLessEqual(len(pub[0]["label"]), 60)


if __name__ == "__main__":
    unittest.main(verbosity=1)
