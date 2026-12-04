"""Controle temporário de herói (Comando sobre herói): Mestre joga, ou a IA joga contra os aliados.
Roda da raiz: python -X utf8 tools/test_controle_heroi.py"""
import asyncio
import os
import sys
import unittest

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, RAIZ)
import server as S


def sala(com_mestre=True):
    r = S.GameRoom("CTL")
    r.players["p0"] = S.make_player("p0", "Ana", "warrior", 0)
    r.players["p1"] = S.make_player("p1", "Bia", "mage", 1)
    r.host_pid = "p0"; r.phase = "playing"
    if com_mestre:
        r.master_pid = "mestre"; r.master_name = "M"
        r.connections["mestre"] = object()
    async def nada(*a, **k): pass
    erros = []

    async def enviar(pid, msg):
        if msg.get("type") == "error":
            erros.append(msg["msg"])
    r.send_to = enviar; r.broadcast = nada; r.push_state_or_city = nada; r.push_state = nada; r.gm_say = nada
    r._checkpoint_savegame = lambda: None
    r.load_authored_dungeon(S.carregar_dungeon("elara_graciero_cais.json"))
    r.monsters = {}
    r.players["p0"].update(hp=40, max_hp=40, alive=True, connected=True, pos=[8, 6])
    r.players["p1"].update(hp=40, max_hp=40, alive=True, connected=True, pos=[9, 6])
    r.initiative_active = True
    r.initiative_order = [{"kind": "player", "id": "p0", "seq": 0, "initiative": 10},
                          {"kind": "player", "id": "p1", "seq": 1, "initiative": 5}]
    r.initiative_index = 0
    return r, erros


def comecar_vez(r, pid="p0"):
    asyncio.run(r._start_initiative_player_turn(r.players[pid]))


class CicloDeVidaTests(unittest.TestCase):
    def test_marca_vira_modo_mestre_com_mestre_ativo(self):
        r, _ = sala()
        self.assertTrue(r._tomar_controle_heroi(r.players["p0"], "harpia_1"))
        comecar_vez(r)
        self.assertEqual(r.players["p0"]["controle_inimigo"]["modo"], "mestre")

    def test_marca_vira_modo_ia_sem_mestre(self):
        r, _ = sala(com_mestre=False)
        r._ia_joga_heroi_comandado = lambda h: asyncio.sleep(0)     # a IA tem teste próprio (Task 3)
        r._tomar_controle_heroi(r.players["p0"], "harpia_1")
        comecar_vez(r)
        self.assertEqual(r.players["p0"]["controle_inimigo"]["modo"], "ia")

    def test_mestre_vira_controlador_na_vez_e_o_original_volta_no_fim(self):
        r, _ = sala()
        r._tomar_controle_heroi(r.players["p0"], "harpia_1")
        comecar_vez(r)
        self.assertEqual(r.players["p0"]["controlador"], "mestre")
        self.assertEqual(r.heroi_da_acao("mestre", {"heroi": "p0"}), "p0")      # o Mestre age pelo herói
        r._reset_fim_turno_jogador(r.players["p0"])
        self.assertIsNone(r.players["p0"].get("controlador"))
        self.assertNotIn("controle_inimigo", r.players["p0"])

    def test_dono_nao_age_na_vez_controlada_sem_gastar_nada(self):
        r, erros = sala()
        r._tomar_controle_heroi(r.players["p0"], "harpia_1")
        comecar_vez(r)
        self.assertTrue(r._bloqueado_por_comando("p0", "p0", "attack"))
        self.assertFalse(r._bloqueado_por_comando("mestre", "p0", "attack"))
        self.assertFalse(r._bloqueado_por_comando("p0", "p0", "prever_ataque"))
        self.assertFalse(r._bloqueado_por_comando("p1", "p1", "attack"))

    def test_controle_dura_uma_vez(self):
        r, _ = sala()
        r._tomar_controle_heroi(r.players["p0"], "harpia_1")
        comecar_vez(r)
        r._reset_fim_turno_jogador(r.players["p0"])
        comecar_vez(r)
        self.assertNotIn("controle_inimigo", r.players["p0"])
        self.assertFalse(r._bloqueado_por_comando("p0", "p0", "attack"))

    def test_heroi_que_morre_limpa_a_marca(self):
        r, _ = sala()
        r._tomar_controle_heroi(r.players["p0"], "harpia_1")
        comecar_vez(r)
        r.players["p0"]["hp"] = 0
        asyncio.run(r._player_dies("p0", force=True))
        self.assertNotIn("controle_inimigo", r.players["p0"])
        self.assertIsNone(r.players["p0"].get("controlador"))

    def test_estado_publica_a_marca_e_so_vale_para_heroi_vivo(self):
        r, _ = sala()
        self.assertTrue(r._tomar_controle_heroi(r.players["p0"], "harpia_1"))
        self.assertIn("controle_inimigo", r._game_state_payload()["players"][0] if isinstance(r._game_state_payload()["players"], list) else r._game_state_payload()["players"]["p0"])
        r.players["p1"]["alive"] = False
        self.assertFalse(r._tomar_controle_heroi(r.players["p1"], "harpia_1"))

    def test_solo_com_grupo_devolve_a_procuracao_ao_dono_original(self):
        r, _ = sala()
        r.players["p0"]["controlador"] = "conexao_dona"
        r._tomar_controle_heroi(r.players["p0"], "harpia_1")
        comecar_vez(r)
        self.assertEqual(r.players["p0"]["controlador"], "mestre")
        r._reset_fim_turno_jogador(r.players["p0"])
        self.assertEqual(r.players["p0"]["controlador"], "conexao_dona")


def sob_controle(r, pid="p0"):
    r._tomar_controle_heroi(r.players[pid], "harpia_1")
    comecar_vez(r, pid)
    return r.players[pid]


def acertar(r):
    r._rolar_ataque = lambda *a, **k: (True, 15, 25, False, None)


class AtaqueAoAliadoTests(unittest.TestCase):
    def test_ataca_aliado_adjacente_rola_d20_contra_ca_e_gasta_acao(self):
        r, erros = sala(); h = sob_controle(r); acertar(r)
        vida = r.players["p1"]["hp"]
        self.assertTrue(asyncio.run(r._heroi_ataca_aliado(h, r.players["p1"])))
        self.assertLess(r.players["p1"]["hp"], vida)
        self.assertTrue(h["action_done"])

    def test_erro_no_d20_nao_causa_dano_mas_gasta_a_acao(self):
        r, erros = sala(); h = sob_controle(r)
        r._rolar_ataque = lambda *a, **k: (False, 3, 9, False, None)
        vida = r.players["p1"]["hp"]
        asyncio.run(r._heroi_ataca_aliado(h, r.players["p1"]))
        self.assertEqual(r.players["p1"]["hp"], vida)
        self.assertTrue(h["action_done"])

    def test_acerto_passa_pelo_funil_de_dano_com_resistencia(self):
        r, erros = sala(); h = sob_controle(r); acertar(r)
        r.players["p1"].update(barreira_arcana_rodadas=3, barreira_arcana_reducao=999)
        vida = r.players["p1"]["hp"]
        asyncio.run(r._heroi_ataca_aliado(h, r.players["p1"]))
        self.assertEqual(r.players["p1"]["hp"], vida)

    def test_fora_do_alcance_recusa_sem_gastar(self):
        r, erros = sala(); h = sob_controle(r); acertar(r)
        r.players["p1"]["pos"] = [14, 6]
        self.assertFalse(asyncio.run(r._heroi_ataca_aliado(h, r.players["p1"])))
        self.assertFalse(h["action_done"])

    def test_nao_ataca_a_si_nem_morto(self):
        r, erros = sala(); h = sob_controle(r); acertar(r)
        self.assertFalse(asyncio.run(r._heroi_ataca_aliado(h, h)))
        r.players["p1"]["alive"] = False
        self.assertFalse(asyncio.run(r._heroi_ataca_aliado(h, r.players["p1"])))
        self.assertFalse(h["action_done"])

    def test_mensagem_attack_em_aliado_so_vale_sob_controle(self):
        r, erros = sala(); acertar(r)
        vida = r.players["p1"]["hp"]
        asyncio.run(r.handle_attack("p0", "p1"))            # sem controle: não é alvo válido
        self.assertEqual(r.players["p1"]["hp"], vida)
        r.players["p0"]["action_done"] = False
        sob_controle(r)
        asyncio.run(r.handle_attack("p0", "p1"))
        self.assertLess(r.players["p1"]["hp"], vida)


if __name__ == "__main__":
    unittest.main(verbosity=2)
