"""Armadilha própria no baú: validação, segredo, disparo, detecção, desarme."""
import asyncio
import os
import sys
import unittest

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import server as S  # noqa: E402

ITEM = "espada_magica"
ARM = {"tipo": "mina_terrestre", "dano": "1d4", "area": 0, "dificuldade": 40}   # o teste de resistência falha


def masmorra(trap=ARM):
    tiles = [[0] * 9] + [[0] + [1] * 7 + [0] for _ in range(5)] + [[0] * 9]
    bau = {"pos": [6, 3], "gold": 9, "items": [{"id": ITEM}]}
    if trap:
        bau["trap"] = dict(trap) if isinstance(trap, dict) else trap
    return {"schema_version": 1, "id": "t", "name": "t", "grid": {"w": 9, "h": 7}, "tiles": tiles,
            "entrance": {"x": 1, "y": 1}, "rooms": [{"id": 0, "x": 1, "y": 1, "w": 7, "h": 5, "role": "entrance"}],
            "monsters": [], "chests": [bau]}


class Base(unittest.TestCase):
    def setUp(self):
        self.r = S.GameRoom("BAU")
        p = S.make_player("p0", "Luccas", "rogue", 0)
        self.r.players["p0"] = p
        self.r.host_pid = "p0"
        self.r.phase = "playing"
        self.r.load_authored_dungeon(masmorra())
        p.update(pos=[5, 3], hp=60, max_hp=60, dex=30, fome=100, sede=100, xp=0)
        self.p = p
        self.cid, self.bau = next(iter(self.r.chests.items()))
        self.erros = []

        async def enviar(pid, msg):
            if msg.get("type") == "error":
                self.erros.append(str(msg.get("msg")))
        self.r.send_to = enviar

    def run_(self, coro):
        return asyncio.run(coro)

    def payload(self):
        return next(c for c in self.r._serializar_baus() if c["id"] == self.cid)


class ValidacaoTests(unittest.TestCase):
    def test_validador_aceita_e_recusa_trap_de_bau(self):
        self.assertTrue(S.validar_dungeon(masmorra())[0], S.validar_dungeon(masmorra())[1])
        for ruim in ("x", {"tipo": "nada"}, {"tipo": "mina_terrestre", "dificuldade": 99},
                     {"tipo": "armadilha_dardos_envenenados"}, {"tipo": "chao_illusorio", "permanente": True}):
            ok, msg = S.validar_dungeon(masmorra(ruim))
            self.assertFalse(ok, ruim)


class SegredoTests(Base):
    def test_payload_nao_revela_armadilha_escondida(self):
        self.bau["buscado_por"] = {"rogue": [1]}
        dados = self.payload()
        self.assertEqual(set(dados), {"id", "pos", "gold", "items", "source_id", "key_objective"})
        self.bau["trap_revealed"] = True
        dados = self.payload()
        self.assertIs(dados["trap_revealed"], True)
        self.assertNotIn("trap", dados)
        self.assertIn("trap", self.bau)

    def test_bau_sem_armadilha_fica_igual(self):
        self.r.load_authored_dungeon(masmorra(None))
        bau = list(self.r.chests.values())[-1]
        self.assertNotIn("trap", bau)
        self.assertNotIn("trap_revealed", self.r._serializar_baus()[-1])


class DisparoTests(Base):
    def test_pegar_dispara_e_nao_entrega(self):
        antes = self.p["gold"]
        self.run_(self.r.handle_take_from_chest("p0", self.cid, "item", 0))
        self.assertTrue(self.bau["trap_triggered"])
        self.assertLess(self.p["hp"], 60)
        self.assertEqual((self.bau["gold"], len(self.bau["items"]), self.p["gold"]), (9, 1, antes))
        self.run_(self.r.handle_take_from_chest("p0", self.cid, "gold", 0))
        self.assertEqual(self.p["gold"], antes + 9)

    def test_pegar_tudo_dispara_uma_vez_e_nao_entrega(self):
        self.run_(self.r.handle_take_all_from_chest("p0", self.cid))
        self.assertTrue(self.bau["trap_triggered"])
        self.assertEqual((self.bau["gold"], len(self.bau["items"])), (9, 1))
        hp = self.p["hp"]
        self.run_(self.r.handle_take_all_from_chest("p0", self.cid))
        self.assertEqual(self.p["hp"], hp)
        self.assertNotIn(self.cid, self.r.chests)

    def test_heroi_voando_nao_dispara_e_a_armadilha_continua(self):
        self.r._voo_imune_terreno = lambda alvo: True
        self.run_(self.r.handle_take_from_chest("p0", self.cid, "item", 0))
        self.assertFalse(self.bau["trap_triggered"])
        self.assertEqual(self.bau["items"], [])

    def test_de_longe_nao_dispara(self):
        self.p["pos"] = [1, 1]
        self.run_(self.r.handle_take_from_chest("p0", self.cid, "item", 0))
        self.assertFalse(self.bau["trap_triggered"])


class DeteccaoTests(Base):
    def test_detectar_armadilhas_revela(self):
        self.assertEqual(self.r._revelar_armadilhas_raio(self.p, 3), 1)
        self.assertTrue(self.payload()["trap_revealed"])

    def test_percepcao_inclui_o_bau(self):
        alvos = [(o, t) for o, t, _, _ in self.r._alvos_de_percepcao(self.p, 4)]
        self.assertIn((self.bau, "armadilha_objeto"), alvos)
        self.r._tentar_perceber = lambda *a: True
        falas = []

        async def falar(msg):
            falas.append(str(msg))
        self.r.gm_say = falar
        self.run_(self.r._procurar_esconderijos(self.p))
        self.assertTrue(self.bau["trap_revealed"])
        self.assertTrue(falas)

    def test_desarmar_bau_adjacente_revelado_e_dar_xp(self):
        self.r._is_turn = lambda pid: True
        self.run_(self.r.handle_desarmar_armadilha("p0", {"tx": 6, "ty": 3}))
        self.assertFalse(self.bau.get("trap_disarmed"))          # escondida: não há o que desarmar
        self.assertTrue(self.erros)
        self.bau["trap_revealed"] = True
        S.random.seed(3)
        rolar = S.random.randint
        S.random.randint = lambda a, b: 19 if b == 20 else rolar(a, b)
        try:
            self.run_(self.r.handle_desarmar_armadilha("p0", {"tx": 6, "ty": 3}))
        finally:
            S.random.randint = rolar
        self.assertTrue(self.bau["trap_disarmed"])
        self.assertGreater(self.p["xp"] + self.p.get("level", 1) * 1000, 1000)
        self.assertNotIn("trap_revealed", self.payload())
        self.run_(self.r.handle_take_from_chest("p0", self.cid, "item", 0))
        self.assertEqual(self.bau["items"], [])


if __name__ == "__main__":
    unittest.main(verbosity=1)
