"""Calor da Batalha: usar uma habilidade desconta 1 rodada da recarga de outra.

I: 1 ponto por turno, sobre Fúria e Golpe. II: 1 ponto por habilidade, técnicas incluídas.
Roda da raiz: python -X utf8 tools/test_calor_da_batalha.py
"""
import asyncio
import os
import sys
import unittest
from unittest import mock

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, RAIZ)
import server as S
from server import GameRoom, make_player, make_monster

I, II = "guerreiro_calor_batalha", "guerreiro_calor_batalha_2"
F, G, M = "furia_berserker", "golpe_devastador", "mira_certeira"
GIRO = "tecnica_ataque_giratorio"


def sala(especs=(I,)):
    r = GameRoom("TEST")
    r.phase = "playing"
    r.round_num = 1
    r.map_w = r.map_h = 20
    r.tiles = [[1] * 20 for _ in range(20)]
    p = make_player("p", "Bruno", "warrior", 0)
    p["guild_owned"]["especializacoes"] = ["guerreiro_combinar_2", "guerreiro_mestre_combate"] + list(especs)
    p.update(pos=[5, 5], connected=True, fome=100, sede=100)
    r.players = {"p": p}
    m = make_monster(next(d for d in S.MONSTER_DEFS if d["type"] == "orc"), {"id": 1, "cx": 6, "cy": 5})
    m.update(pos=[6, 5], equipment_items=[], weaknesses=[], resistances=[], hp=9999, max_hp=9999,
             ac=1, alertado=True)
    r.monsters = {m["id"]: m}

    async def nada(*x, **k):
        pass
    r.gm_say = r.push_state = r.broadcast = r.send_to = nada
    r._is_turn = lambda pid: True
    return r, p, m


def usar(r, p, ids):
    async def ir():
        r._calor_usou(p, list(ids))
        await asyncio.sleep(0)
    asyncio.run(ir())


def cds(p, **valores):
    nomes = {"f": F, "g": G, "giro": GIRO}
    p["technique_cooldowns"] = {nomes[k]: v for k, v in valores.items()}


def resta(r, p, tid):
    return r.tecnica_restante(p, tid)


class Catalogo(unittest.TestCase):
    def test_itens(self):
        a, b = S.guild_item(I), S.guild_item(II)
        self.assertEqual((a["preco"], a["classe"], a["requer"]), (300, "warrior", "guerreiro_combinar_2"))
        self.assertEqual((b["preco"], b["classe"], b["requer"]), (250, "warrior", I))


class Primeira(unittest.TestCase):
    def test_uma_so_em_recarga_desconta_sozinha(self):
        r, p, m = sala()
        cds(p, f=10)
        usar(r, p, [M])
        self.assertEqual(resta(r, p, F), 8)          # 9 de base, -1 do bônus

    def test_so_um_ponto_por_turno(self):
        r, p, m = sala()
        cds(p, f=10)
        usar(r, p, [M])
        usar(r, p, [M])
        self.assertEqual(resta(r, p, F), 8)
        r._reset_fim_turno_jogador(p)
        usar(r, p, [M])
        self.assertEqual(resta(r, p, F), 7)

    def test_nunca_reduz_a_propria(self):
        r, p, m = sala()
        cds(p, f=11)
        usar(r, p, [F])
        r._reset_fim_turno_jogador(p)
        self.assertEqual(p["technique_cooldowns"][F], 11)

    def test_duas_em_recarga_espera_a_escolha(self):
        r, p, m = sala()
        cds(p, f=9, g=6)
        usar(r, p, [M])
        self.assertEqual((resta(r, p, F), resta(r, p, G)), (8, 5))
        self.assertEqual(r._calor_opcoes(p), [F, G])
        asyncio.run(r.handle_calor_escolher("p", G))
        self.assertEqual((resta(r, p, F), resta(r, p, G)), (8, 4))
        self.assertEqual(r._calor_opcoes(p), [])
        asyncio.run(r.handle_calor_escolher("p", F))       # sem ponto: nada muda
        self.assertEqual(resta(r, p, F), 8)

    def test_fim_do_turno_sem_escolha_vai_na_maior(self):
        r, p, m = sala()
        cds(p, f=9, g=6)
        usar(r, p, [M])
        r._reset_fim_turno_jogador(p)
        self.assertEqual((p["technique_cooldowns"][F], p["technique_cooldowns"][G]), (8, 6))
        self.assertNotIn("calor_pontos", p)

    def test_tecnicas_ficam_de_fora_da_primeira(self):
        r, p, m = sala()
        cds(p, giro=7)
        usar(r, p, [GIRO])
        usar(r, p, [M])
        r._reset_fim_turno_jogador(p)
        self.assertEqual(p["technique_cooldowns"][GIRO], 7)

    def test_sem_a_compra_nada(self):
        r, p, m = sala(())
        cds(p, f=10)
        usar(r, p, [M])
        self.assertEqual(resta(r, p, F), 9)


class Segunda(unittest.TestCase):
    def test_um_ponto_por_habilidade(self):
        r, p, m = sala((I, II))
        cds(p, f=9)
        usar(r, p, [M, G])                       # mira + golpe no mesmo ataque
        self.assertEqual(resta(r, p, F), 6)

    def test_tecnicas_contam_e_podem_ser_reduzidas(self):
        r, p, m = sala((I, II))
        cds(p, giro=7)
        usar(r, p, [M])
        self.assertEqual(resta(r, p, GIRO), 5)
        cds(p, f=9, giro=7)
        usar(r, p, [GIRO])                       # não reduz a si mesma
        self.assertEqual((resta(r, p, F), resta(r, p, GIRO)), (7, 6))

    def test_passiva_nao_conta_nem_e_reduzida(self):
        r, p, m = sala((I, II))
        p["technique_cooldowns"] = {"tecnica_sangue_frio": 9}
        usar(r, p, [M])
        usar(r, p, ["tecnica_sangue_frio"])
        r._reset_fim_turno_jogador(p)
        self.assertEqual(p["technique_cooldowns"]["tecnica_sangue_frio"], 9)


class NoJogo(unittest.TestCase):
    def test_ataque_com_habilidade_desconta(self):
        r, p, m = sala()
        cds(p, f=10)

        async def ir():
            with mock.patch("server.random.randint", side_effect=lambda a, b: b - 1 if b == 20 else b):
                await r.handle_attack("p", m["id"], buffs=[M])
        asyncio.run(ir())
        self.assertEqual(resta(r, p, F), 8)

    def test_tecnica_armada_conta_quando_a_recarga_comeca(self):
        r, p, m = sala((I, II))
        cds(p, f=9)
        p["technique_pending"] = {"brutalidade": True}
        self.assertEqual(resta(r, p, F), 8)

        async def ir():
            self.assertTrue(r._consumir_tecnica_apos_efeito(p, "brutalidade"))
            await asyncio.sleep(0)
        asyncio.run(ir())
        self.assertEqual(resta(r, p, F), 7)

    def test_caminhos_de_tecnica_chamam_o_calor(self):
        with open(os.path.join(RAIZ, "server.py"), encoding="utf-8") as f:
            linhas = f.read().split("\n")
        for i, linha in enumerate(linhas):
            if "technique_cooldowns\"][tecnica_id] = self.round_num" in linha:
                self.assertIn("_calor_usou(", linhas[i + 1], f"linha {i + 1}")


if __name__ == "__main__":
    unittest.main()
