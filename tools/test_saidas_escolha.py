"""Saídas com marcador próprio: a saída escolhida grava o marcador dela e encerra a missão.

Roda da raiz: python -X utf8 tools/test_saidas_escolha.py
"""
import asyncio
import atexit
import os
import shutil
import sys
import tempfile
import unittest
from copy import deepcopy
from pathlib import Path
from unittest.mock import AsyncMock, patch

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))
import server as S

# Nunca gravar nos arquivos de dados reais.
_TMP = tempfile.mkdtemp()
atexit.register(shutil.rmtree, _TMP, True)
S.WORLD_ADVENTURES_FILE = os.path.join(_TMP, "world_adventures.json")
S.WORLD_MAP_POINTS_FILE = os.path.join(_TMP, "world_map_points.json")

SAIDA_A, SAIDA_B = [4, 1], [4, 3]


def masmorra(marcador="m_a", fala="Pela porta leste.", marcador_b="m_b", objetivo="kill_all"):
    tiles = [[S.FLOOR] * 6 for _ in range(5)]
    for x in range(6):
        tiles[0][x] = tiles[4][x] = S.WALL
    for y in range(5):
        tiles[y][0] = tiles[y][5] = S.WALL
    a = {"id": "a", "name": "Portão Leste", "pos": list(SAIDA_A), "route_id": "r_a"}
    b = {"id": "b", "name": "Portão Sul", "pos": list(SAIDA_B), "route_id": "r_b"}
    for saida, marca, texto in ((a, marcador, fala), (b, marcador_b, None)):
        if marca is not None:
            saida["marcador"] = marca
        if texto is not None:
            saida["fala"] = texto
    return {
        "schema_version": 1, "id": "duas_saidas", "name": "Duas saídas",
        "grid": {"w": 6, "h": 5}, "tiles": tiles, "entrance": {"x": 1, "y": 1},
        "rooms": [{"id": "r1", "x": 1, "y": 1, "w": 4, "h": 3, "role": "entrance", "doors": []}],
        "monsters": [], "decorations": [], "chests": [], "traps": [],
        "routes": [{"id": "r_a", "name": "Leste"}, {"id": "r_b", "name": "Sul"}],
        "route_exits": [a, b],
        "objectives": {"primary": {"type": objetivo}, "secondary": []},
    }


class DadosTests(unittest.TestCase):
    def test_marcadas(self):
        d = masmorra(marcador_b=None)
        self.assertEqual([e["id"] for e in S.saidas_marcadas(d)], ["a"])
        self.assertEqual([e["id"] for e in S.saidas_marcadas(d["route_exits"])], ["a"])
        self.assertEqual(S.saidas_marcadas(None), [])

    def test_validar_campos(self):
        for kw, esperado in (({}, True), ({"marcador": 5}, False), ({"marcador": "x" * 101}, False),
                             ({"fala": "x" * 301}, False), ({"fala": 7}, False),
                             ({"marcador": None, "fala": None, "marcador_b": None}, True)):
            with self.subTest(kw=str(kw)[:40]):
                ok, msg = S.validar_dungeon(masmorra(**kw))
                self.assertEqual(ok, esperado, msg)

    def test_save_do_mundo_recusa_mistura(self):
        defn = masmorra()
        entrada = {"id": "d", "name": "D", "file": "duas.json",
                   "route_exits": [{"id": "a", "name": "A"}]}
        linha = {"id": "x", "nome": "X", "x": 5, "y": 5, "dungeons": [
            {"file": "duas.json", "completion_mode": "route_exits", "required_exit_ids": ["a"]}]}
        antes = S.WORLD_ADVENTURES
        with patch.object(S, "listar_dungeons", return_value=[entrada]), \
             patch.object(S, "carregar_dungeon", return_value=defn), \
             patch.object(S, "_save_world_map_points"), patch.object(S, "_save_world_adventures"):
            ok, motivo = S._save_world_adventures_upload([], [linha])
        S.WORLD_ADVENTURES = antes
        self.assertFalse(ok)
        self.assertIn("marcador", motivo)

    def test_integridade_aceita_saida_marcada_como_saida(self):
        avisos = S.avisos_integridade_masmorra(masmorra(objetivo="reach_exit"))
        self.assertNotIn("objetivo_sem_saida", [a["codigo"] for a in avisos])
        sem = S.avisos_integridade_masmorra(masmorra(marcador=None, marcador_b=None, objetivo="reach_exit"))
        self.assertIn("objetivo_sem_saida", [a["codigo"] for a in sem])


    def test_integridade_avisa_saida_inalcancavel(self):
        d = masmorra()
        for y in range(5):
            d["tiles"][y][3] = S.WALL          # parede separando a entrada das duas saídas
        avisos = [a["codigo"] for a in S.avisos_integridade_masmorra(d)]
        self.assertEqual(avisos.count("inalcancavel"), 2, avisos)

    def test_integridade_avisa_mistura_com_saidas_obrigatorias(self):
        rota = {"x": {"dungeons": [{"file": "duas_saidas.json", "completion_mode": "route_exits"}]}}
        with patch.object(S, "WORLD_ADVENTURES", rota):
            self.assertIn("saidas_misturadas", [a["codigo"] for a in S.avisos_integridade_masmorra(masmorra())])
        self.assertNotIn("saidas_misturadas", [a["codigo"] for a in S.avisos_integridade_masmorra(masmorra())])


class EscolhaTests(unittest.IsolatedAsyncioTestCase):
    def setUp(self):
        self.defn = masmorra()
        sala = self.sala = S.GameRoom("SAI1")
        heroi = S.make_player("h1", "Ana", "warrior", 0)
        sala.players = {"h1": heroi}
        sala.host_pid = "h1"
        sala.load_authored_dungeon(self.defn)
        sala.phase = "playing"
        sala._objetivo_concluido = True
        sala.mission_complete_pending = True
        self.erros, self.falas = [], []

        async def send_to(pid, msg):
            if msg.get("type") == "error":
                self.erros.append(str(msg.get("msg")))

        async def say(texto, *a, **k):
            self.falas.append(str(texto))

        self.encerrou = []

        async def encerrar(pid, **_):
            self.encerrou.append(pid)
            sala.phase = "city"
            sala.mission_complete_pending = False

        sala.send_to, sala.gm_say = send_to, say
        sala.broadcast = AsyncMock()
        sala.push_state = AsyncMock()
        sala.handle_encerrar_missao = encerrar

    def por(self, pos):
        self.sala.players["h1"]["pos"] = list(pos)

    async def test_escolha_grava_so_o_marcador_da_saida(self):
        self.por(SAIDA_A)
        await self.sala.handle_seguir_saida("h1", "a")
        self.assertIn("m_a", self.sala.fatos, self.erros)
        self.assertNotIn("m_b", self.sala.fatos)
        self.assertEqual(self.encerrou, ["h1"])
        self.assertIn("Pela porta leste.", " ".join(self.falas))

    async def test_recusas_nao_mudam_nada(self):
        def fora_da_casa():
            self.por([1, 1])

        def pendente():
            self.por(SAIDA_A); self.sala.mission_complete_pending = False

        def morto():
            self.por(SAIDA_A); self.sala.players["h1"]["alive"] = False

        def na_cidade():
            self.por(SAIDA_A); self.sala.players["h1"]["fora_masmorra"] = {"fase": "cidade"}

        def cidade():
            self.por(SAIDA_A); self.sala.phase = "city"

        for nome, arrumar, saida in (("fora da casa", fora_da_casa, "a"), ("pendente", pendente, "a"),
                                     ("morto", morto, "a"), ("na cidade", na_cidade, "a"),
                                     ("fase", cidade, "a"), ("inexistente", lambda: self.por(SAIDA_A), "z")):
            with self.subTest(nome):
                self.setUp(); arrumar()
                await self.sala.handle_seguir_saida("h1", saida)
                self.assertEqual((set(self.sala.fatos), self.encerrou), (set(), []))
                self.assertTrue(self.erros, nome)

    async def test_pedido_repetido_nao_grava_segundo(self):
        self.por(SAIDA_A)
        await self.sala.handle_seguir_saida("h1", "a")
        self.por(SAIDA_B)
        await self.sala.handle_seguir_saida("h1", "b")
        self.assertEqual(set(self.sala.fatos), {"m_a"})
        self.assertEqual(self.encerrou, ["h1"])

    async def test_dois_jogadores_ao_mesmo_tempo_narram_uma_saida_so(self):
        outro = S.make_player("h2", "Bia", "mage", 1)
        outro["pos"] = list(SAIDA_B)
        self.sala.players["h2"] = outro
        self.por(SAIDA_A)

        async def devagar(texto, *a, **k):
            await asyncio.sleep(0.02)
            self.falas.append(str(texto))

        self.sala.gm_say = devagar
        await asyncio.gather(self.sala.handle_seguir_saida("h1", "a"),
                             self.sala.handle_seguir_saida("h2", "b"))
        self.assertEqual(set(self.sala.fatos), {"m_a"})
        self.assertEqual(self.encerrou, ["h1"])
        self.assertEqual(len(self.falas), 1, self.falas)

    async def test_aviso_de_objetivo_manda_escolher_a_saida(self):
        self.sala._objetivo_concluido = False
        self.sala.mission_complete_pending = False
        self.sala._route_completion_announced = False
        self.sala.exit_pos = None
        self.por(SAIDA_A)
        self.sala.objectives = {"primary": {"type": "reach_exit"}, "secondary": []}
        with patch.object(self.sala, "_conceder_objetivo_reward", new=AsyncMock()):
            await self.sala._check_objectives()
        texto = " ".join(self.falas)
        self.assertIn("saída", texto.lower(), texto)
        self.assertNotIn("Encerrar missão", texto)

    async def test_primeira_escolha_vale_na_revisita(self):
        self.sala.fatos.add("m_a")
        self.por(SAIDA_B)
        await self.sala.handle_seguir_saida("h1", "b")
        self.assertEqual(set(self.sala.fatos), {"m_a"})
        self.assertEqual(self.encerrou, ["h1"])

    async def test_encerrar_comum_recusado(self):
        await S.GameRoom._handle_encerrar_missao_impl(self.sala, "h1")
        self.assertEqual(self.sala.phase, "playing")
        self.assertTrue(self.sala.mission_complete_pending)
        self.assertTrue(self.erros)

    async def test_saida_marcada_cumpre_chegar_a_saida(self):
        self.sala.exit_pos = None
        self.por(SAIDA_B)
        self.assertTrue(self.sala._objetivo_cumprido({"type": "reach_exit"}))
        self.por([1, 1])
        self.assertFalse(self.sala._objetivo_cumprido({"type": "reach_exit"}))

    async def test_estado_do_jogo_e_foto_preservam_as_saidas(self):
        esperado = [{"id": "a", "name": "Portão Leste", "pos": SAIDA_A},
                    {"id": "b", "name": "Portão Sul", "pos": SAIDA_B}]
        self.assertEqual(self.sala._game_state_payload()["saidas_escolha"], esperado)
        corpo = deepcopy(self.sala._montar_foto())
        outra = S.GameRoom("SAI2")
        outra._foto_aplicar_sala(corpo, {"warrior": "novo"}, self.defn)
        self.assertEqual(outra._saidas_escolha(), esperado)
        self.assertEqual(outra.route_exits[0]["marcador"], "m_a")


if __name__ == "__main__":
    unittest.main()
