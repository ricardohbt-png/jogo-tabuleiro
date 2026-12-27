"""Ímpeto do Carrasco: o dano que sobra de um Golpe Devastador letal vai para o próximo ataque.

Roda da raiz: python -X utf8 tools/test_impeto_do_carrasco.py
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
from server import GameRoom, make_player, make_monster

ID = "guerreiro_impeto_carrasco"


def funcoes_async():
    """Texto de cada função async do servidor (fatiado por linha: rápido)."""
    with open(os.path.join(RAIZ, "server.py"), encoding="utf-8") as f:
        src = f.read()
    linhas = src.split("\n")
    return {n.name: "\n".join(linhas[n.lineno - 1:n.end_lineno])
            for n in ast.walk(ast.parse(src)) if isinstance(n, ast.AsyncFunctionDef)}


def sala(comprou=True):
    r = GameRoom("TEST")
    r.phase = "playing"
    r.round_num = 1
    r.map_w = r.map_h = 20
    r.tiles = [[1] * 20 for _ in range(20)]
    p = make_player("p", "Bruno", "warrior", 0)
    p["guild_owned"]["especializacoes"] = ["guerreiro_combinar_2", "guerreiro_golpe_3"] + ([ID] if comprou else [])
    p.update(pos=[5, 5], connected=True, fome=100, sede=100)
    r.players = {"p": p}
    r.monsters = {}

    async def nada(*x, **k):
        pass
    r.gm_say = r.push_state = r.send_to = r.broadcast = nada
    r._is_turn = lambda pid: True
    return r, p


def monstro(r, hp, pos=(6, 5)):
    m = make_monster(next(d for d in S.MONSTER_DEFS if d["type"] == "orc"),
                     {"id": 1, "cx": pos[0], "cy": pos[1]})
    m.update(pos=list(pos), equipment_items=[], weaknesses=[], resistances=[], hp=hp, max_hp=200,
             ac=1, alertado=True, facing=[-1, 0])
    r.monsters[m["id"]] = m
    return m


def golpe(r, p, m, dano):
    async def ir():
        return await r._impeto_golpe(p, m, dano)
    return asyncio.run(ir())


class Catalogo(unittest.TestCase):
    def test_item(self):
        item = S.guild_item(ID)
        self.assertEqual((item["preco"], item["classe"], item["requer"], item["categoria"]),
                         (250, "warrior", "guerreiro_golpe_3", "especializacao"))


class Regra(unittest.TestCase):
    def test_sobra_fica_guardada(self):
        r, p = sala()
        p["skill_dobrar_dano"] = True
        self.assertEqual(golpe(r, p, monstro(r, 6), 17), 17)
        self.assertEqual((p["impeto_dano"], p["impeto_turnos"]), (11, 2))

    def test_teto_de_15(self):
        r, p = sala()
        p["skill_dobrar_dano"] = True
        golpe(r, p, monstro(r, 1), 40)
        self.assertEqual(p["impeto_dano"], 15)

    def test_entra_no_proximo_acerto_e_some(self):
        r, p = sala()
        p["impeto_dano"] = 11
        self.assertEqual(golpe(r, p, monstro(r, 100), 5), 16)
        self.assertNotIn("impeto_dano", p)
        self.assertNotIn("impeto_turnos", p)

    def test_sem_golpe_armado_ou_sem_compra_nao_guarda(self):
        for armado, comprou in ((False, True), (True, False)):
            r, p = sala(comprou)
            p["skill_dobrar_dano"] = armado
            golpe(r, p, monstro(r, 2), 20)
            self.assertNotIn("impeto_dano", p)

    def test_golpe_que_nao_mata_nao_guarda(self):
        r, p = sala()
        p["skill_dobrar_dano"] = True
        golpe(r, p, monstro(r, 30), 20)
        self.assertNotIn("impeto_dano", p)

    def test_dano_zero_nao_gasta(self):
        r, p = sala()
        p["impeto_dano"] = 9
        self.assertEqual(golpe(r, p, monstro(r, 30), 0), 0)
        self.assertEqual(p["impeto_dano"], 9)

    def test_dura_ate_o_fim_do_proximo_turno(self):
        r, p = sala()
        p["skill_dobrar_dano"] = True
        golpe(r, p, monstro(r, 6), 17)
        r._reset_fim_turno_jogador(p)
        self.assertEqual(p.get("impeto_dano"), 11)
        r._reset_fim_turno_jogador(p)
        self.assertNotIn("impeto_dano", p)


class NoAtaque(unittest.TestCase):
    def test_mata_com_golpe_e_descarrega_no_seguinte(self):
        r, p = sala()
        fraco = monstro(r, 1)
        p["skill_dobrar_dano"] = True

        def atacar(alvo):
            p["action_done"] = False

            async def ir():
                with mock.patch("server.random.randint", side_effect=lambda a, b: b - 1 if b == 20 else b):
                    await r.handle_attack("p", alvo["id"])
            asyncio.run(ir())
        atacar(fraco)
        guardado = p.get("impeto_dano")
        self.assertTrue(guardado, "o golpe letal não guardou a sobra")
        p["skill_dobrar_dano"] = False
        r.monsters.clear()
        forte = monstro(r, 200)
        atacar(forte)
        com = 200 - forte["hp"]
        forte["hp"] = 200
        atacar(forte)
        sem = 200 - forte["hp"]
        self.assertEqual(com - sem, guardado)

    def test_todo_ataque_com_arma_passa_pela_passiva(self):
        funcoes = funcoes_async()
        esperado = {"handle_attack_impl": 2, "_executar_ataque_giratorio": 1,
                    "_executar_disparo_duplo": 1, "_executar_tiro_besta_repetidora": 1,
                    "_executar_arremesso": 1, "_ataque_basico_reativo": 1}
        for nome, quantas in esperado.items():
            self.assertEqual(funcoes[nome].count("_impeto_golpe("), quantas, nome)
        for nome, corpo in funcoes.items():
            if "dado.ataque_da_lanca" in corpo or "narracao.forca_a_sorte_e_acerta_com" in corpo:
                self.assertIn("_impeto_golpe(", corpo, nome)

    def test_some_junto_com_a_masmorra(self):
        funcoes = funcoes_async()
        for nome in ("_voltar_para_cidade", "_player_dies_impl", "handle_exit_dungeon",
                     "_emendar_proxima_etapa"):
            self.assertRegex(funcoes[nome], re.compile(r"_encerrar_impeto\("), nome)


if __name__ == "__main__":
    unittest.main()
