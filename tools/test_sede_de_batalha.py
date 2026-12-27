"""Sede de Batalha: cada morte feita pelo guerreiro dá +1 de dano, com um relógio único.

I: até +3 por 10 rodadas. II: até +5 por 15 rodadas.
Roda da raiz: python -X utf8 tools/test_sede_de_batalha.py
"""
import ast
import asyncio
import os
import sys
import unittest

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, RAIZ)
import server as S
from server import GameRoom, make_player, make_monster

I, II = "guerreiro_sede_batalha", "guerreiro_sede_batalha_2"


def sala(especs=(I,), classe="warrior"):
    r = GameRoom("TEST")
    r.phase = "playing"
    r.round_num = 2
    r.map_w = r.map_h = 20
    r.tiles = [[1] * 20 for _ in range(20)]
    p = make_player("p", "Bruno", classe, 0)
    p["guild_owned"]["especializacoes"] = list(especs)
    p.update(pos=[5, 5], connected=True)
    r.players = {"p": p}
    r.monsters = {}

    async def nada(*x, **k):
        pass
    r.gm_say = r.push_state = r.send_to = r.broadcast = nada
    r._licao_evento = r._licao_verificar_sala_limpa = r._processar_fim_de_combate = nada
    return r, p


def monstro(r, tipo="orc", **extra):
    m = make_monster(next(d for d in S.MONSTER_DEFS if d["type"] == tipo), {"id": 1, "cx": 6, "cy": 5})
    m.update(pos=[6, 5], equipment_items=[], weaknesses=[], resistances=[], **extra)
    r.monsters[m["id"]] = m
    return m


def matar(r, m, quem="p"):
    m["hp"] = 0
    asyncio.run(r._monster_dies(m, quem))


def golpe(r, p, dano):
    alvo = {"id": "x", "hp": 999}
    return asyncio.run(r._impeto_golpe(p, alvo, dano))


class Catalogo(unittest.TestCase):
    def test_itens(self):
        a, b = S.guild_item(I), S.guild_item(II)
        self.assertEqual((a["preco"], a["classe"], a["requer"]), (200, "warrior", None))
        self.assertEqual((b["preco"], b["classe"], b["requer"]), (250, "warrior", I))


class Mortes(unittest.TestCase):
    def test_cada_morte_soma_ate_o_teto_e_reinicia_o_relogio(self):
        r, p = sala()
        for i in range(1, 6):
            r.round_num = 2 + i
            matar(r, monstro(r))
            self.assertEqual(r._sede_bonus(p), min(3, i))
            self.assertEqual(p["sede_expira"], r.round_num + 10)

    def test_versao_2(self):
        r, p = sala((I, II))
        for _ in range(7):
            matar(r, monstro(r))
        self.assertEqual((r._sede_bonus(p), p["sede_expira"]), (5, 17))

    def test_vence_o_bonus_inteiro_e_recomeca_do_um(self):
        r, p = sala()
        matar(r, monstro(r))
        matar(r, monstro(r))
        r.round_num = 11
        self.assertEqual(r._sede_bonus(p), 2)
        r.round_num = 12
        self.assertEqual(r._sede_bonus(p), 0)
        matar(r, monstro(r))
        self.assertEqual(r._sede_bonus(p), 1)

    def test_o_que_nao_conta(self):
        casos = [("sem a compra", sala(()), {}, "p"),
                 ("outra classe", sala(classe="rogue"), {}, "p"),
                 ("morte de outro", sala(), {}, "outro"),
                 ("morte sem dono", sala(), {}, None),
                 ("boneco", sala(), {"training_target": True}, "p")]
        for nome, (r, p), extra, quem in casos:
            matar(r, monstro(r, **extra), quem)
            self.assertEqual(r._sede_bonus(p), 0, nome)

    def test_animal_pacifico_nao_conta(self):
        r, p = sala()
        matar(r, monstro(r, "vaca"))
        self.assertEqual(r._sede_bonus(p), 0)

    def test_troll_conta_so_na_morte_definitiva(self):
        r, p = sala()
        troll = monstro(r, "troll")
        matar(r, troll)
        self.assertEqual(r._sede_bonus(p), 0)
        troll["troll_morte_definitiva"] = True
        matar(r, troll)
        matar(r, troll)
        self.assertEqual(r._sede_bonus(p), 1)


class Dano(unittest.TestCase):
    def test_soma_em_todo_acerto_sem_gastar(self):
        r, p = sala()
        matar(r, monstro(r))
        matar(r, monstro(r))
        self.assertEqual([golpe(r, p, 5), golpe(r, p, 5), golpe(r, p, 0)], [7, 7, 0])

    def test_soma_junto_com_o_impeto(self):
        r, p = sala()
        matar(r, monstro(r))
        p["impeto_dano"] = 4
        self.assertEqual(golpe(r, p, 5), 10)


class Fim(unittest.TestCase):
    def test_some_junto_com_a_masmorra(self):
        with open(os.path.join(RAIZ, "server.py"), encoding="utf-8") as f:
            src = f.read()
        linhas = src.split("\n")
        funcoes = {n.name: "\n".join(linhas[n.lineno - 1:n.end_lineno])
                   for n in ast.walk(ast.parse(src)) if isinstance(n, ast.AsyncFunctionDef)}
        for nome in ("_voltar_para_cidade", "_player_dies_impl", "handle_exit_dungeon",
                     "_emendar_proxima_etapa"):
            self.assertIn("_encerrar_sede(", funcoes[nome], nome)


if __name__ == "__main__":
    unittest.main()
