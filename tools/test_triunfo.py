"""Triunfo: cada inimigo que o guerreiro derrota desconta 1 rodada de uma recarga.

Até 3 pontos por turno; soma com o Calor da Batalha.
Roda da raiz: python -X utf8 tools/test_triunfo.py
"""
import asyncio
import os
import sys
import unittest

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, RAIZ)
import server as S
from server import GameRoom, make_player, make_monster

ID = "guerreiro_triunfo"
F, G, M = "furia_berserker", "golpe_devastador", "mira_certeira"
GIRO = "tecnica_ataque_giratorio"


def sala(especs=(ID,), minha_vez=True):
    r = GameRoom("TEST")
    r.phase = "playing"
    r.round_num = 1
    r.map_w = r.map_h = 20
    r.tiles = [[1] * 20 for _ in range(20)]
    p = make_player("p", "Bruno", "warrior", 0)
    p["guild_owned"]["especializacoes"] = list(especs)
    p.update(pos=[5, 5], connected=True)
    r.players = {"p": p}
    r.monsters = {}

    async def nada(*x, **k):
        pass
    r.gm_say = r.push_state = r.send_to = r.broadcast = nada
    r._licao_evento = r._licao_verificar_sala_limpa = r._processar_fim_de_combate = nada
    r._is_turn = lambda pid: minha_vez
    return r, p


def monstro(r, tipo="orc", **extra):
    m = make_monster(next(d for d in S.MONSTER_DEFS if d["type"] == tipo), {"id": 1, "cx": 6, "cy": 5})
    m.update(pos=[6, 5], equipment_items=[], weaknesses=[], resistances=[], **extra)
    r.monsters[m["id"]] = m
    return m


def matar(r, m=None, quem="p", vezes=1):
    async def ir():
        for _ in range(vezes):
            alvo = m or monstro(r)
            alvo["hp"] = 0
            await r._monster_dies(alvo, quem)
        await asyncio.sleep(0)
    asyncio.run(ir())


def cds(p, **valores):
    nomes = {"f": F, "g": G, "giro": GIRO}
    p["technique_cooldowns"] = {nomes[k]: v for k, v in valores.items()}


def resta(r, p, tid):
    return r.tecnica_restante(p, tid)


class Catalogo(unittest.TestCase):
    def test_item(self):
        a = S.guild_item(ID)
        self.assertEqual((a["preco"], a["classe"], a["requer"]), (250, "warrior", None))


class Mortes(unittest.TestCase):
    def test_uma_recarga_desconta_sozinha(self):
        r, p = sala()
        cds(p, f=10)
        matar(r)
        self.assertEqual(resta(r, p, F), 8)

    def test_maximo_de_tres_por_turno(self):
        r, p = sala()
        cds(p, f=11)
        matar(r, vezes=5)
        self.assertEqual(resta(r, p, F), 7)          # 10 de base, -3
        r._reset_fim_turno_jogador(p)
        matar(r)
        self.assertEqual(resta(r, p, F), 6)

    def test_duas_recargas_o_jogador_escolhe_cada_ponto(self):
        r, p = sala()
        cds(p, f=9, giro=7)
        matar(r, vezes=2)
        self.assertEqual(r._calor_opcoes(p), [F, GIRO])
        asyncio.run(r.handle_calor_escolher("p", GIRO))
        asyncio.run(r.handle_calor_escolher("p", F))
        self.assertEqual((resta(r, p, F), resta(r, p, GIRO)), (7, 5))
        self.assertEqual(r._calor_opcoes(p), [])

    def test_sem_recarga_o_ponto_espera_ate_o_fim_do_turno(self):
        r, p = sala()
        matar(r)
        cds(p, giro=7)                               # técnica que só entra em recarga depois
        r._calor_usou(p, [GIRO])
        self.assertEqual(resta(r, p, GIRO), 5)

    def test_ponto_sem_uso_se_perde(self):
        r, p = sala()
        matar(r)
        r._reset_fim_turno_jogador(p)
        cds(p, f=10)
        r._calor_usou(p, [M])
        self.assertEqual(resta(r, p, F), 9)

    def test_fora_do_turno_vai_na_maior(self):
        r, p = sala(minha_vez=False)
        cds(p, f=9, g=6)
        matar(r)
        self.assertEqual((resta(r, p, F), resta(r, p, G)), (7, 5))
        self.assertNotIn("calor_pontos", p)

    def test_soma_com_o_calor_da_batalha(self):
        r, p = sala((ID, "guerreiro_combinar_2", "guerreiro_calor_batalha"))
        cds(p, f=9, g=6)
        matar(r)
        r._calor_usou(p, [M])
        self.assertEqual(len(p["calor_pontos"]), 2)

    def test_o_que_nao_conta(self):
        for nome, (r, p), extra, quem in (("sem a compra", sala(()), {}, "p"),
                                          ("outro matou", sala(), {}, "x"),
                                          ("boneco", sala(), {"training_target": True}, "p")):
            cds(p, f=10)
            matar(r, monstro(r, **extra), quem)
            self.assertEqual(resta(r, p, F), 9, nome)

    def test_mesmo_monstro_conta_uma_vez(self):
        r, p = sala()
        cds(p, f=10)
        m = monstro(r)
        matar(r, m, vezes=3)
        self.assertEqual(resta(r, p, F), 8)


if __name__ == "__main__":
    unittest.main()
