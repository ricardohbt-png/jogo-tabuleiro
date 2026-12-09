"""Poções de Mira do Falcão, Essência do Vento, Voo e Velocidade usadas pelo Mestre no monstro.
Roda da raiz: python -X utf8 tools/test_pocoes_restantes_monstro.py"""
import asyncio
import os
import sys
import unittest
from copy import deepcopy

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, RAIZ)
sys.path.insert(0, os.path.join(RAIZ, "tools"))
import server as S
from test_mestre_itens_monstro import sala, usar

BESTA = {"name": "Besta", "range": 3, "categoria": "perfurante", "projectile": "bolt", "atk_bonus": 4, "damage": "1d6"}
SOCO = {"name": "Soco", "atk_bonus": 4, "damage": "1d4", "categoria": "contundente"}


def fixo(r, bonus=4, rodadas=3):
    def rolar(expr, *a, **k):
        return bonus if str(expr).replace(" ", "") == "1d4+1" else rodadas
    r._rolar_dado = rolar


def tick(r, m, n=1):
    for _ in range(n):
        asyncio.run(r._processar_buffs_atributo_monstro(m))


def alvo(r):
    p = r.players["p0"]
    return {"kind": "player", "obj": p, "id": p["id"]}


def acerto_usado(r, m, atk):
    """Bônus de acerto que a rolagem recebeu (captura o que _rolar_ataque viu)."""
    vistos = []
    original = r.broadcast

    async def captura(msg, *a, **k):
        if isinstance(msg, dict) and msg.get("type") == "dice_roll" and "modifier" in msg:
            vistos.append(msg["modifier"])
        return await original(msg, *a, **k)
    r.broadcast = captura
    try:
        asyncio.run(r._execute_one_monster_attack_impl(m, deepcopy(atk), alvo(r)))
    finally:
        r.broadcast = original
    return vistos[0]


class MiraDoFalcaoTests(unittest.TestCase):
    def test_usavel_gasta_item_e_acao_bonus(self):
        r, m, erros = sala(["mira_do_falcao"]); fixo(r)
        usar(r, m, "mira_do_falcao")
        self.assertEqual(erros, [])
        self.assertEqual(m["equipment_consumables"], [])
        self.assertTrue(m["_master_bonus_acted"])
        self.assertEqual(m["mira_falcao_rodadas"], 4)       # a poção rola 1d4+1 (fixo em 4 no teste)

    def test_mais_dois_so_em_ataque_de_arco_besta_ou_arremesso(self):
        r, m, erros = sala(["mira_do_falcao"]); fixo(r)
        base_besta, base_soco = acerto_usado(r, m, BESTA), acerto_usado(r, m, SOCO)
        usar(r, m, "mira_do_falcao")
        self.assertEqual(acerto_usado(r, m, BESTA), base_besta + 2)
        self.assertEqual(acerto_usado(r, m, SOCO), base_soco)

    def test_acaba_no_prazo_e_o_acerto_volta(self):
        r, m, erros = sala(["mira_do_falcao"]); fixo(r, bonus=2)
        base = acerto_usado(r, m, BESTA)
        usar(r, m, "mira_do_falcao")
        tick(r, m, 2)
        self.assertNotIn("mira_falcao_rodadas", m)
        self.assertEqual(acerto_usado(r, m, BESTA), base)


class EssenciaDoVentoTests(unittest.TestCase):
    def test_alcance_mais_dois_para_ataque_a_distancia(self):
        r, m, erros = sala(["essencia_vento_favoravel"]); fixo(r)
        m["pos"] = [8, 6]
        longe = [8 + BESTA["range"] + 2, 6]
        self.assertFalse(r._monster_attack_in_range(m, longe, BESTA))
        usar(r, m, "essencia_vento_favoravel")
        self.assertEqual(erros, [])
        self.assertTrue(r._monster_attack_in_range(m, longe, BESTA))
        self.assertFalse(r._monster_attack_in_range(m, [8 + BESTA["range"] + 3, 6], BESTA))

    def test_nao_muda_o_corpo_a_corpo(self):
        r, m, erros = sala(["essencia_vento_favoravel"]); fixo(r)
        usar(r, m, "essencia_vento_favoravel")
        self.assertEqual(r._bonus_alcance_pocao_monstro(m, SOCO), 0)

    def test_arremessavel_do_item_tambem_ganha_alcance(self):
        r, m, erros = sala(["essencia_vento_favoravel", "frasco_oleo"]); fixo(r, rodadas=6)
        usar(r, m, "essencia_vento_favoravel")
        m["_master_bonus_acted"] = False
        alc = S.ARREMESSAVEIS["frasco_oleo"]["alcance"]
        r.players["p0"]["pos"] = [m["pos"][0] + alc + 2, m["pos"][1]]
        r._tem_linha_de_visao = lambda *a, **k: True
        async def nada(*a, **k): return None
        r._monster_throw_item = nada
        usar(r, m, "frasco_oleo", "p0")
        self.assertEqual(erros, [], erros)

    def test_acaba_no_prazo(self):
        r, m, erros = sala(["essencia_vento_favoravel"]); fixo(r, rodadas=2)
        usar(r, m, "essencia_vento_favoravel")
        tick(r, m, 2)
        self.assertNotIn("essencia_vento_rodadas", m)
        self.assertEqual(r._bonus_alcance_pocao_monstro(m, BESTA), 0)


class VooTests(unittest.TestCase):
    def test_da_voo_e_devolve_o_chao_no_fim(self):
        r, m, erros = sala(["pocao_voo"])
        self.assertFalse(m.get("voo"))
        usar(r, m, "pocao_voo")
        self.assertEqual(erros, [])
        self.assertTrue(m["voo"])
        self.assertTrue(m["pode_alterar_altura"])
        self.assertEqual(m["altura_max"], S.ALTURA_MAX)
        self.assertGreaterEqual(m["altura"], S.ALTURA_INICIAL_VOO)
        tick(r, m, 10)                      # o item dá 10 rodadas fixas
        self.assertFalse(m.get("voo"))
        self.assertEqual(m["altura"], S.ALTURA_MIN)
        self.assertFalse(m["pode_alterar_altura"])
        self.assertGreater(m["hp"], 0)
        self.assertNotIn("voo_pocao_rodadas", m)

    def test_quem_ja_voa_continua_voando_depois(self):
        r, m, erros = sala(["pocao_voo"])
        m["voo"] = True; m["altura"] = 2; m["altura_max"] = 4; m["pode_alterar_altura"] = True
        usar(r, m, "pocao_voo")
        self.assertEqual(m["altura_max"], S.ALTURA_MAX)
        tick(r, m, 10)
        self.assertTrue(m["voo"])
        self.assertEqual(m["altura_max"], 4)
        self.assertLessEqual(m["altura"], 4)

    def test_beber_de_novo_renova_sem_perder_o_estado_original(self):
        r, m, erros = sala(["pocao_voo", "pocao_voo"])
        usar(r, m, "pocao_voo")
        tick(r, m, 4)
        m["_master_bonus_acted"] = False
        usar(r, m, "pocao_voo")
        self.assertEqual(m["voo_pocao_rodadas"], 10)
        tick(r, m, 10)
        self.assertFalse(m.get("voo"))


class VelocidadeTests(unittest.TestCase):
    def test_usavel_e_dobra_o_movimento_que_resta(self):
        r, m, erros = sala(["pocao_velocidade"]); fixo(r, rodadas=3)
        m["master_moves_left"] = 5
        usar(r, m, "pocao_velocidade")
        self.assertEqual(erros, [])
        self.assertEqual(m["master_moves_left"], 10)
        self.assertGreater(m["velocidade_rodadas"], 0)
        self.assertEqual(m["equipment_consumables"], [])

    def test_proximo_turno_comeca_com_movimento_dobrado(self):
        r, m, erros = sala(["pocao_velocidade"]); fixo(r, rodadas=3)
        usar(r, m, "pocao_velocidade")
        r._preparar_janela_controle_monstro(m)
        com = m["master_moves_left"]
        for k in ("velocidade_rodadas", "velocidade_nova", "velocidade_extra_usada"):
            m.pop(k, None)
        r._preparar_janela_controle_monstro(m)
        self.assertEqual(com, 2 * m["master_moves_left"])

    def test_uma_acao_principal_extra_por_turno(self):
        r, m, erros = sala(["pocao_velocidade"]); fixo(r, rodadas=3)
        usar(r, m, "pocao_velocidade")
        self.assertFalse(r._principal_bloqueada(m))
        r._debitar_acao_mestre(m, "principal", "item")
        self.assertFalse(r._principal_bloqueada(m))              # a extra reabre
        r._debitar_acao_mestre(m, "principal", "item")
        self.assertTrue(r._principal_bloqueada(m))               # só uma extra

    def test_sem_a_pocao_so_ha_uma_acao_principal(self):
        r, m, erros = sala([])
        r._debitar_acao_mestre(m, "principal", "item")
        self.assertTrue(r._principal_bloqueada(m))

    def test_segundo_ataque_do_turno_usa_a_acao_extra(self):
        r, m, erros = sala(["pocao_velocidade"]); fixo(r, rodadas=3)
        m["attacks"] = [deepcopy(SOCO) | {"range": None}]
        m["master_attack_charges"] = r._montar_cargas_ataque(m)
        r._rolar_ataque = lambda a, ca, v, d: (False, 5, a + 5, False, None)
        asyncio.run(r.handle_mestre_atacar_monstro("mestre", m["id"], "p0", 0))
        asyncio.run(r.handle_mestre_atacar_monstro("mestre", m["id"], "p0", 0))
        self.assertEqual(len(erros), 1)                          # sem a poção o 2º ataque é recusado
        r2, m2, erros2 = sala(["pocao_velocidade"]); fixo(r2, rodadas=3)
        usar(r2, m2, "pocao_velocidade")
        m2["attacks"] = [deepcopy(SOCO) | {"range": None}]
        m2["master_attack_charges"] = r2._montar_cargas_ataque(m2)
        r2._rolar_ataque = lambda a, ca, v, d: (False, 5, a + 5, False, None)
        asyncio.run(r2.handle_mestre_atacar_monstro("mestre", m2["id"], "p0", 0))
        asyncio.run(r2.handle_mestre_atacar_monstro("mestre", m2["id"], "p0", 0))
        self.assertEqual(erros2, [])
        asyncio.run(r2.handle_mestre_atacar_monstro("mestre", m2["id"], "p0", 0))
        self.assertEqual(len(erros2), 1)                         # a terceira acaba

    def test_payload_avisa_que_ha_acao_extra(self):
        r, m, erros = sala(["pocao_velocidade"]); fixo(r, rodadas=3)
        usar(r, m, "pocao_velocidade")
        self.assertFalse(r._master_manual_payload()["acao_extra"])
        r._debitar_acao_mestre(m, "principal", "item")
        self.assertTrue(r._master_manual_payload()["acao_extra"])
        r._principal_bloqueada(m)
        r._debitar_acao_mestre(m, "principal", "item")
        self.assertFalse(r._master_manual_payload()["acao_extra"])

    def test_duracao_conta_turnos_e_a_acao_extra_renova_a_cada_turno(self):
        r, m, erros = sala(["pocao_velocidade"]); fixo(r, rodadas=2)
        usar(r, m, "pocao_velocidade")
        total = m["velocidade_rodadas"]
        tick(r, m)                          # o 1º início de turno não desconta (velocidade_nova)
        self.assertEqual(m["velocidade_rodadas"], total)
        m["velocidade_extra_usada"] = True
        tick(r, m)
        self.assertFalse(m["velocidade_extra_usada"])
        self.assertEqual(m["velocidade_rodadas"], total - 1)
        tick(r, m, total)
        self.assertNotIn("velocidade_rodadas", m)


class TabelaTests(unittest.TestCase):
    def test_as_quatro_estao_na_tabela_do_servidor(self):
        for e in ("speed", "flight_potion", "archery_potion", "ranged_range_potion"):
            self.assertIn(e, S.GameRoom.MONSTRO_EFEITOS_ITEM)


if __name__ == "__main__":
    unittest.main(verbosity=1)
