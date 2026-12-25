"""Graça Transbordante: a cura que passaria do máximo vira um escudo que absorve dano.

Roda da raiz: python -X utf8 tools/test_graca_transbordante.py
"""
import ast
import asyncio
import os
import re
import sys
import unittest
from unittest import mock

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, RAIZ)
import server as S
from server import GameRoom, make_player

ID = "clerigo_graca_transbordante"


def sala(comprou=True):
    r = GameRoom("TEST")
    r.phase = "playing"
    r.round_num = 1
    r.map_w = r.map_h = 20
    r.tiles = [[1] * 20 for _ in range(20)]
    c = make_player("c", "Lewis", "cleric", 0)
    c["guild_owned"]["especializacoes"] = ["clerigo_cura_2", "clerigo_cura_3"] + ([ID] if comprou else [])
    c.update(pos=[2, 2], connected=True, fome=100, sede=100)
    a = make_player("a", "Ana", "warrior", 1)
    a.update(pos=[3, 2], connected=True, hp=30, max_hp=34)
    r.players = {"c": c, "a": a}
    r.enviados = []

    async def nada(*x, **k):
        pass

    async def capta(msg, *x, **k):
        r.enviados.append(msg)
    r.gm_say = r.push_state = r.send_to = nada
    r.broadcast = capta
    r._is_turn = lambda pid: True
    return r, c, a


def curar(r, alvo="a", dado=8, handler="handle_cura", **data):
    async def ir():
        with mock.patch("server.random.randint", return_value=dado):
            await getattr(r, handler)("c", dict({"target_id": alvo, "num_dados": 1}, **data))
        await asyncio.sleep(0)
    asyncio.run(ir())


def absorver(r, p, dano):
    async def ir():
        resto = r._absorver_graca(p, dano)
        await asyncio.sleep(0)
        return resto
    return asyncio.run(ir())


class Catalogo(unittest.TestCase):
    def test_item(self):
        item = S.guild_item(ID)
        self.assertEqual((item["preco"], item["classe"], item["requer"], item["categoria"]),
                         (250, "cleric", "clerigo_cura_3", "especializacao"))


class Nasce(unittest.TestCase):
    def test_sobra_da_cura_vira_escudo(self):
        r, c, a = sala()
        curar(r)                       # 8 + INT, faltavam 4
        cura = 8 + S.mod(c["int_"])
        self.assertEqual(a["hp"], 34)
        self.assertEqual(a["graca_escudo"], cura - 4)
        self.assertEqual(a["graca_turnos"], 2)

    def test_vida_cheia_vira_escudo_inteiro(self):
        r, c, a = sala()
        a["hp"] = 34
        curar(r)
        self.assertEqual(a["graca_escudo"], 8 + S.mod(c["int_"]))

    def test_sem_a_compra_nao_ha_escudo(self):
        r, c, a = sala(comprou=False)
        curar(r)
        self.assertNotIn("graca_escudo", a)

    def test_sem_sobra_nao_ha_escudo(self):
        r, c, a = sala()
        a["hp"] = 1
        curar(r)
        self.assertNotIn("graca_escudo", a)

    def test_teto_metade_da_vida_e_nao_acumula(self):
        r, c, a = sala()
        a.update(hp=10, max_hp=10)
        curar(r)
        self.assertEqual(a["graca_escudo"], 5)
        c["action_done"] = False
        a["graca_turnos"] = 1
        curar(r)
        self.assertEqual((a["graca_escudo"], a["graca_turnos"]), (5, 2))

    def test_cura_menor_mantem_o_maior(self):
        r, c, a = sala()
        a.update(hp=34, graca_escudo=15, graca_turnos=1)
        curar(r, dado=1)
        self.assertEqual((a["graca_escudo"], a["graca_turnos"]), (15, 2))

    def test_cura_em_massa_tambem(self):
        r, c, a = sala()
        a["hp"] = 34
        c["hp"] = c["max_hp"]
        curar(r, handler="handle_cura_area")
        self.assertGreater(a["graca_escudo"], 0)
        self.assertGreater(c["graca_escudo"], 0)

    def test_tocado_pela_morte_reduz_antes_da_sobra(self):
        r, c, a = sala()
        a["hp"] = 34
        r._maldicao_estagio_cfg = lambda alvo, mid: {"reducao_cura_pct": 50} if mid == "tocado_morte" else None
        curar(r)
        cura = 8 + S.mod(c["int_"])
        self.assertEqual(a["graca_escudo"], cura - cura // 2)


class Absorve(unittest.TestCase):
    def test_parcial_e_total(self):
        r, c, a = sala()
        a.update(graca_escudo=10, graca_turnos=2)
        self.assertEqual(absorver(r, a, 4), 0)
        self.assertEqual(a["graca_escudo"], 6)
        self.assertEqual(absorver(r, a, 9), 3)
        self.assertNotIn("graca_escudo", a)
        self.assertNotIn("graca_turnos", a)
        fases = [(m["phase"], m["absorbed"], m["remaining"]) for m in r.enviados
                 if m.get("spell_id") == "graca"]
        self.assertEqual(fases, [("hit", 4, 6), ("break", 6, 0)])

    def test_funil_de_dano(self):
        r, c, a = sala()
        a.update(hp=20, graca_escudo=10, graca_turnos=2)
        asyncio.run(r._dano_em_alvo(a, 6, "fire"))
        self.assertEqual((a["hp"], a["graca_escudo"]), (20, 4))
        asyncio.run(r._aplicar_dano_alvo(a, 9, S.DMG_PHYSICAL))
        self.assertEqual(a["hp"], 15)
        self.assertNotIn("graca_escudo", a)

    def test_golpe_letal_maior_que_o_escudo(self):
        r, c, a = sala()
        a.update(hp=3, graca_escudo=5, graca_turnos=2)
        asyncio.run(r._dano_em_alvo(a, 7, "fire"))
        self.assertEqual(a["hp"], 1)
        self.assertTrue(a["alive"])

    def test_dano_direto_de_maldicao(self):
        r, c, a = sala()
        a.update(hp=20, graca_escudo=5, graca_turnos=2)
        asyncio.run(r._aplicar_dano_protetor_direto(a, 1, S.DMG_PHYSICAL, None, piso_hp=1))
        self.assertEqual((a["hp"], a["graca_escudo"]), (20, 4))

    def test_monstro_nao_usa(self):
        r, c, a = sala()
        m = {"id": "m1", "hp": 10, "graca_escudo": 9}
        self.assertEqual(absorver(r, m, 4), 4)


class Termina(unittest.TestCase):
    def test_dois_turnos_do_protegido(self):
        r, c, a = sala()
        a.update(graca_escudo=8, graca_turnos=2)
        r._tique_graca(a)
        self.assertEqual((a["graca_escudo"], a["graca_turnos"]), (8, 1))
        r._tique_graca(a)
        self.assertNotIn("graca_escudo", a)

    def test_tique_no_prologo_do_turno(self):
        src = open(os.path.join(RAIZ, "server.py"), encoding="utf-8").read()
        for funcao, chamada in (("_start_initiative_player_turn", "_tique_graca("),
                                ("_voltar_para_cidade", "_encerrar_graca("),
                                ("_player_dies_impl", "_encerrar_graca("),
                                ("handle_exit_dungeon", "_encerrar_graca("),
                                ("_emendar_proxima_etapa", "_encerrar_graca(")):
            no = next(n for n in ast.walk(ast.parse(src))
                      if isinstance(n, ast.AsyncFunctionDef) and n.name == funcao)
            self.assertIn(chamada, ast.get_source_segment(src, no), funcao)


class NenhumDanoEscapa(unittest.TestCase):
    """Toda linha que tira PV precisa passar pelo escudo ou dizer por que não.

    Falhou aqui? Antes de subtrair, faça `dano = self._absorver_graca(alvo, dano)`.
    Se o alvo nunca pode ser um herói, marque a linha com `# sem graça: <motivo>`.
    """
    ARQUIVOS = ("server.py", "tutorial_training.py", "terrain_reactions.py",
                "monster_intent.py", "heroi_bot.py")

    def test_toda_perda_de_pv(self):
        faltando = []
        for nome in self.ARQUIVOS:
            src = open(os.path.join(RAIZ, nome), encoding="utf-8").read()
            linhas = src.split("\n")
            for no in ast.walk(ast.parse(src)):
                if isinstance(no, ast.AugAssign):
                    alvo, tira = no.target, isinstance(no.op, ast.Sub)
                elif isinstance(no, ast.Assign):
                    alvo, valor = no.targets[0], ast.unparse(no.value)
                    tira = " - " in valor or valor == "0" or valor.startswith("0 if ")
                else:
                    continue
                if not (tira and isinstance(alvo, ast.Subscript)
                        and isinstance(alvo.slice, ast.Constant) and alvo.slice.value == "hp"):
                    continue
                quem = ast.unparse(alvo.value)
                if "# sem graça:" in linhas[no.lineno - 1]:
                    continue
                antes = "\n".join(linhas[max(0, no.lineno - 16):no.lineno])
                if not re.search(r"_absorver_graca\(\s*%s\b" % re.escape(quem), antes):
                    faltando.append(f"{nome}:{no.lineno}: {linhas[no.lineno - 1].strip()}")
        self.assertEqual(faltando, [])


if __name__ == "__main__":
    unittest.main()
