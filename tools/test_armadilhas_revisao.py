"""Achados da revisão final das armadilhas sorteadas."""
import asyncio
import os
import sys
import unittest

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import server as S  # noqa: E402
import test_armadilhas_sorteio_servidor as E  # noqa: E402
import test_bau_com_armadilha as B  # noqa: E402


class ConcluirMissaoTests(unittest.TestCase):
    def test_o_desarmado_nao_volta_depois_de_concluir_a_missao(self):
        r = E.sala()
        antiga = S.WORLD_ADVENTURES
        S.WORLD_ADVENTURES = dict(antiga, av={"id": "av", "nome": "A", "dungeons": [{"file": "teste_arm.json"}]})
        try:
            r.world_adventure_id, r.world_adventure_index = "av", 0
            E.entrar(r, E.masmorra())
            r.armadilhas = []
            r.mission_complete_pending = r._objetivo_concluido = True
            asyncio.run(r._handle_encerrar_missao_impl("p0"))
        finally:
            S.WORLD_ADVENTURES = antiga
        self.assertEqual(next(iter(r.armadilhas_planos.values()))["plano"]["chao"], [])


class BauTests(B.Base):
    def test_solucao_do_mecanismo_desarma_o_bau(self):
        n = asyncio.run(self.r._solucao_mecanismo_desarmar_raio(self.p, 3))
        self.assertEqual(n, 1)
        self.assertTrue(self.bau["trap_disarmed"])
        self.assertNotIn("trap_revealed", self.payload())

    def test_fogo_do_bau_continua_nas_rodadas_seguintes(self):
        self.bau["trap"] = {"tipo": "armadilha_incendiaria", "dificuldade": 40}
        asyncio.run(self.r.handle_take_from_chest("p0", self.cid, "item", 0))
        depois = self.p["hp"]
        self.assertLess(depois, 60)
        asyncio.run(self.r._processar_efeitos_armadilha_turno())
        asyncio.run(self.r._processar_efeitos_armadilha_turno())
        self.assertLess(self.p["hp"], depois)
        asyncio.run(self.r._processar_efeitos_armadilha_turno())
        self.assertEqual(self.r.armadilhas, [])
        self.assertEqual(self.r._serializar_armadilhas(), [])


class EsconderijoTests(unittest.TestCase):
    def test_objeto_escondido_nao_recebe_armadilha(self):
        d = E.masmorra({"protecao": 5})
        d["decorations"][0].update(escondido=True, cd_busca=13)
        r = E.sala()
        E.entrar(r, d)
        self.assertFalse(any(x.get("trap") for x in r.decorations))


class RotaParcialTests(unittest.TestCase):
    def test_reabrir_rota_parcial_nao_esquece_o_xp_ganho_depois(self):
        r = E.sala()

        async def restaurar(foto):
            r.armadilhas_xp = set(foto)
        r._restaurar_masmorra_aberta = restaurar
        r.armadilhas_xp = {"b:x.json:1,1"}
        asyncio.run(r._restaurar_rota_parcial({"av:a.json:2,2"}))
        self.assertEqual(r.armadilhas_xp, {"b:x.json:1,1", "av:a.json:2,2"})


if __name__ == "__main__":
    unittest.main(verbosity=1)
