"""Desfazer o movimento do monstro na janela do Mestre.
Roda da raiz: python -X utf8 tools/test_mestre_desfazer_monstro.py"""
import asyncio, os, sys, unittest
RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, RAIZ); sys.path.insert(0, os.path.join(RAIZ, "tools"))
import test_mestre_cena as C


def rodar(c): return asyncio.run(c)


def abrir():
    r, m, erros = C.sala()
    r.master_manual_mid = m["id"]
    r._preparar_janela_controle_monstro(m)
    r.master_manual_deadline = 1e12
    return r, m, erros


class DesfazerMonstroTests(unittest.TestCase):
    def andar(self, r, m):
        x, y = m["pos"]
        rodar(r.handle_mestre_mover_monstro_para("mestre", m["id"], x + 2, y))
        return [x, y]

    def test_desfaz_posicao_e_movimento(self):
        r, m, er = abrir()
        antes = list(m["pos"]); mov = m["master_moves_left"]; toc = m.get("_master_touched")
        self.andar(r, m)
        self.assertNotEqual(m["pos"], antes, er)
        self.assertTrue(r._pode_desfazer_monstro(m))
        rodar(r.handle_mestre_desfazer_movimento("mestre", m["id"]))
        self.assertEqual(m["pos"], antes); self.assertEqual(m["master_moves_left"], mov)
        self.assertEqual(bool(m.get("_master_touched")), bool(toc))

    def test_sem_movimento_nao_ha_o_que_desfazer(self):
        r, m, er = abrir()
        rodar(r.handle_mestre_mover_monstro_para("mestre", m["id"], 0, 0))   # parede: não anda
        self.assertFalse(r._pode_desfazer_monstro(m))
        rodar(r.handle_mestre_desfazer_movimento("mestre", m["id"]))
        self.assertTrue(er)

    def test_dano_depois_de_andar_bloqueia(self):
        r, m, er = abrir()
        self.andar(r, m); m["hp"] -= 1
        self.assertFalse(r._pode_desfazer_monstro(m))

    def test_acao_gasta_bloqueia(self):
        r, m, er = abrir()
        self.andar(r, m); m["_master_acted"] = True
        self.assertFalse(r._pode_desfazer_monstro(m))

    def test_mundo_mudou_bloqueia(self):
        r, m, er = abrir()
        self.andar(r, m); r.ground_items["g1"] = {"id": "g1", "item": {"id": "sword"}, "pos": [1, 1]}
        self.assertFalse(r._pode_desfazer_monstro(m))

    def test_so_quem_controla_desfaz(self):
        r, m, er = abrir()
        self.andar(r, m)
        rodar(r.handle_mestre_desfazer_movimento("p0", m["id"]))
        self.assertTrue(er); self.assertNotEqual(m["pos"], [8, 6])

    def test_payload_expoe_pode_desfazer(self):
        r, m, er = abrir()
        self.assertFalse(r._master_manual_payload()["pode_desfazer"])
        self.andar(r, m)
        self.assertTrue(r._master_manual_payload()["pode_desfazer"])

    def test_janela_nova_zera(self):
        r, m, er = abrir()
        self.andar(r, m)
        r._preparar_janela_controle_monstro(m)
        self.assertFalse(r._pode_desfazer_monstro(m))


if __name__ == "__main__":
    unittest.main(verbosity=1)
