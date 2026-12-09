"""Poções de atributo (Gole do Gigante, Bote da Serpente, Elixir do Cavalo de Ferro, Sabedoria
Líquida) usadas pelo Mestre no monstro. O score do monstro NÃO muda: o bônus é derivado ao vivo.
Roda da raiz: python -X utf8 tools/test_pocoes_atributo_monstro.py"""
import asyncio
import os
import sys
import unittest

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, RAIZ)
sys.path.insert(0, os.path.join(RAIZ, "tools"))
import server as S
from test_mestre_itens_monstro import sala, usar


def fixo(r, bonus=4, rodadas=3):
    """Dados determinísticos: o bônus (1d4+1) e a duração (1d6+4) saem fixos."""
    def rolar(expr, *a, **k):
        return bonus if str(expr).replace(" ", "") == "1d4+1" else rodadas
    r._rolar_dado = rolar


def tick(r, m):
    asyncio.run(r._processar_buffs_atributo_monstro(m))


class PocoesAtributoTests(unittest.TestCase):
    def test_gole_do_gigante_e_usavel_e_gasta_item_e_acao_bonus(self):
        r, m, erros = sala(["gole_do_gigante"]); fixo(r)
        usar(r, m, "gole_do_gigante")
        self.assertEqual(erros, [])
        self.assertEqual(m["equipment_consumables"], [])
        self.assertTrue(m["_master_bonus_acted"])
        self.assertEqual((m["gole_gigante_rodadas"], m["gole_gigante_bonus"]), (3, 4))

    def test_forca_vira_dano_sem_mexer_no_score(self):
        r, m, erros = sala(["gole_do_gigante"]); fixo(r)
        forca = m["str_"]; dano0 = r._pen(m, "dano")
        usar(r, m, "gole_do_gigante")
        self.assertEqual(m["str_"], forca)                       # score intacto
        self.assertGreater(r._pen(m, "dano"), dano0)             # dano maior
        tick(r, m); tick(r, m); tick(r, m)
        self.assertEqual(r._pen(m, "dano"), dano0)               # voltou ao normal

    def test_constituicao_sobe_vida_maxima_e_depois_devolve(self):
        r, m, erros = sala(["elixir_cavalo_ferro"]); fixo(r)
        hp0, max0, fort0 = m["hp"], m["max_hp"], r._veneno_save_delta(m, "fort")
        usar(r, m, "elixir_cavalo_ferro")
        self.assertEqual(erros, [])
        self.assertGreater(m["max_hp"], max0)
        self.assertGreater(m["hp"], hp0)                          # como o herói, repõe a vida
        self.assertGreater(r._veneno_save_delta(m, "fort"), fort0)
        for _ in range(3): tick(r, m)
        self.assertEqual((m["max_hp"], m["hp"]), (max0, hp0))
        self.assertNotIn("elixir_cavalo_ferro_rodadas", m)

    def test_vida_perdida_durante_o_efeito_nao_e_devolvida_no_fim(self):
        r, m, erros = sala(["elixir_cavalo_ferro"]); fixo(r)
        max0 = m["max_hp"]
        usar(r, m, "elixir_cavalo_ferro")
        m["hp"] = 1
        for _ in range(3): tick(r, m)
        self.assertEqual(m["max_hp"], max0)
        self.assertEqual(m["hp"], 1)

    def test_destreza_sobe_ca_e_reflexos(self):
        r, m, erros = sala(["bote_da_serpente"]); fixo(r)
        ca0, ref0 = r._ca_veneno_atributo(m), r._veneno_save_delta(m, "ref_")
        usar(r, m, "bote_da_serpente")
        self.assertGreater(r._ca_veneno_atributo(m), ca0)
        self.assertGreater(r._veneno_save_delta(m, "ref_"), ref0)

    def test_inteligencia_sobe_vontade(self):
        r, m, erros = sala(["sabedoria_liquida"]); fixo(r)
        von0 = r._veneno_save_delta(m, "will")
        usar(r, m, "sabedoria_liquida")
        self.assertGreater(r._veneno_save_delta(m, "will"), von0)

    def test_beber_de_novo_renova_a_duracao_sem_empilhar(self):
        r, m, erros = sala(["gole_do_gigante", "gole_do_gigante"]); fixo(r, bonus=4, rodadas=3)
        usar(r, m, "gole_do_gigante")
        tick(r, m)
        m["_master_bonus_acted"] = False                         # novo turno
        fixo(r, bonus=5, rodadas=6)
        usar(r, m, "gole_do_gigante")
        self.assertEqual((m["gole_gigante_rodadas"], m["gole_gigante_bonus"]), (6, 4))

    def test_veneno_e_pocao_somam_no_mesmo_atributo(self):
        r, m, erros = sala(["gole_do_gigante"]); fixo(r)
        usar(r, m, "gole_do_gigante")
        com_pocao = r._pen(m, "dano")
        m["efeitos_veneno"] = [{"operacao": "reduzir", "attr_mon": "str_", "valor": 4}]
        self.assertLess(r._pen(m, "dano"), com_pocao)

    def test_outras_pocoes_sem_suporte_continuam_recusadas_sem_gastar_nada(self):
        for pid in ("pocao_voo", "pocao_velocidade"):
            r, m, erros = sala([pid])
            usar(r, m, pid)
            self.assertEqual(len(erros), 1, pid)
            self.assertEqual([i["id"] for i in m["equipment_consumables"]], [pid])

    def test_sala_sem_jogadores_nao_quebra_o_calculo_de_visao(self):
        # test_duas_cabecas monta a sala sem passar pelo __init__ (nem `players`): sem poção ativa não pode consultá-lo.
        sala_nua = S.GameRoom.__new__(S.GameRoom)
        self.assertGreaterEqual(S.GameRoom._get_raio_visao_monstro(sala_nua, {"base_movement": 6, "int_": 10, "dex": 10}), 1)

    def test_heroi_continua_alterando_o_score(self):
        r, m, erros = sala([])
        p = r.players["p0"]
        antes = p["str_"]
        r._apply_attribute_delta(p, "str_", 3)
        self.assertEqual(p["str_"], antes + 3)


if __name__ == "__main__":
    unittest.main(verbosity=1)
