"""XP de armadilha: uma vez por casa e masmorra em cada jogo salvo."""
import asyncio
import os
import shutil
import sys
import tempfile
import unittest

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import server as S  # noqa: E402


def sala(dungeon="a.json", sg=None):
    r = S.GameRoom("XP")
    r.players["p0"] = S.make_player("p0", "Heroi", "rogue", 0)
    r.host_pid = "p0"
    r.phase = "playing"
    r.savegame = sg
    r.selected_dungeon = dungeon
    r.dungeon_def = {"id": dungeon}
    return r


def arm(pos, **kw):
    return dict({"id": S.new_id(), "tipo": "mina_terrestre", "pos": list(pos), "aliada": False}, **kw)


def ganho(r, a):
    p = r.players["p0"]
    antes = (p.get("level", 1), p.get("xp", 0))
    asyncio.run(r._conceder_xp_armadilha(a))
    return (p.get("level", 1), p.get("xp", 0)) != antes


class Tests(unittest.TestCase):
    def test_mesmo_lugar_nao_repete_e_lugar_novo_da(self):
        r = sala()
        self.assertTrue(ganho(r, arm((3, 3))))
        self.assertFalse(ganho(r, arm((3, 3))))
        self.assertTrue(ganho(r, arm((4, 3))))

    def test_outra_masmorra_no_mesmo_ponto_da_xp(self):
        r = sala()
        self.assertTrue(ganho(r, arm((3, 3))))
        r.selected_dungeon = "b.json"
        self.assertTrue(ganho(r, arm((3, 3))))

    def test_bau_conta_pela_casa_do_bau(self):
        r = sala()
        self.assertTrue(ganho(r, arm((2, 2), lugar=[6, 3])))
        self.assertFalse(ganho(r, arm((5, 5), lugar=[6, 3])))
        self.assertTrue(ganho(r, arm((2, 2))))

    def test_aliada_continua_sem_xp_e_nao_marca(self):
        r = sala()
        self.assertFalse(ganho(r, arm((3, 3), aliada=True)))
        self.assertEqual(r.armadilhas_xp, set())

    def test_permanente_disparada_nao_marca(self):
        r = sala()
        self.assertFalse(ganho(r, arm((3, 3), permanente=True)))
        self.assertEqual(r.armadilhas_xp, set())

    def test_vai_para_a_foto_e_para_o_ponto(self):
        self.assertEqual(S.FOTO_SALA_CATEGORIAS["armadilhas_xp"], "foto")
        self.assertIn("armadilhas_xp", S.CAMPOS_DO_PONTO)


class JogoSalvoTests(unittest.TestCase):
    def setUp(self):
        self.loja, self.raiz = S.LOJA, tempfile.mkdtemp()
        S.LOJA = S.LojaDocumentos(S.AdaptadorArquivo(self.raiz))
        S.LOJA.carregar()

    def tearDown(self):
        S.LOJA = self.loja
        shutil.rmtree(self.raiz, ignore_errors=True)

    def test_sobrevive_ao_jogo_salvo(self):
        sg = S.create_savegame("Teste", "ana", "procedural", None, False, play_mode="solo")
        sg["members"]["ana"] = {"class_id": "rogue", "status": "active"}
        S.write_savegame(sg)
        r = sala(sg=sg)
        self.assertTrue(ganho(r, arm((3, 3))))
        r.phase = "city"
        r._checkpoint_savegame()
        self.assertEqual(sg["armadilhas_xp"], [":a.json:3,3"])
        aberta, erro = S.try_open_savegame_room("ana", sg["id"], {})
        self.assertIsNone(erro)
        outra = sala()
        outra.armadilhas_xp = aberta.armadilhas_xp
        self.assertFalse(ganho(outra, arm((3, 3))))


if __name__ == "__main__":
    unittest.main(verbosity=1)
