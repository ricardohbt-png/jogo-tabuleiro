"""Equipamento com bônus de atributo (Anel da Águia etc.) vale no monstro do Mestre.
Roda da raiz: python -X utf8 tools/test_equip_atributos_monstro.py"""
import os
import sys
import unittest

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, RAIZ)
sys.path.insert(0, os.path.join(RAIZ, "tools"))
import server as S
from test_mestre_equipar_monstro import sala, equipar, desequipar


class AtributoPorEquipamentoTests(unittest.TestCase):
    def test_anel_da_aguia_sobe_destreza_ca_reflexos_e_visao(self):
        r, m, erros = sala(["anel_aguia"])
        dex = m["dex"]
        ganho0 = r._ganho_modificador_pocao(m, "dex")
        visao0 = r._get_raio_visao_monstro(m)
        equipar(r, m, "anel_aguia")
        self.assertEqual(erros, [])
        self.assertEqual(m["dex"], dex)                          # o score bruto não muda
        self.assertEqual(m["_equip_aplicado"]["attrs"]["dex"], 2)
        ganho = r._ganho_modificador_pocao(m, "dex")
        self.assertEqual(ganho, S.mod(dex + 2) - S.mod(dex))
        self.assertGreater(ganho, 0)
        self.assertGreaterEqual(r._get_raio_visao_monstro(m), visao0 + 2)
        self.assertEqual(r._ca_veneno_atributo(m), ganho)
        desequipar(r, m, "anel_aguia")
        self.assertEqual(r._ganho_modificador_pocao(m, "dex"), 0)
        self.assertEqual(r._get_raio_visao_monstro(m), visao0)

    def test_forca_vira_dano_e_constituicao_vira_pv(self):
        r, m, erros = sala(["anel_touro_ferro", "anel_bastiao_basalto"])
        dano0 = r._pen(m, "dano")
        hp0, max0 = m["hp"], m["max_hp"]
        equipar(r, m, "anel_touro_ferro")
        self.assertGreater(r._pen(m, "dano"), dano0)
        equipar(r, m, "anel_bastiao_basalto")
        self.assertGreater(m["max_hp"], max0)
        self.assertGreater(m["hp"], hp0)
        desequipar(r, m, "anel_bastiao_basalto")
        self.assertEqual(m["max_hp"], max0)
        desequipar(r, m, "anel_touro_ferro")
        self.assertEqual(r._pen(m, "dano"), dano0)

    def test_bonus_secundario_do_anel_do_tigre(self):
        r, m, erros = sala(["anel_tigre"])
        equipar(r, m, "anel_tigre")
        self.assertEqual(m["_equip_aplicado"]["attrs"]["dex"], 2)
        self.assertEqual(m["_equip_aplicado"]["attrs"]["str_"], 2)

    def test_somar_com_pocao_e_nao_dobrar_ao_reequipar(self):
        r, m, erros = sala(["anel_aguia"])
        equipar(r, m, "anel_aguia")
        g = r._ganho_modificador_pocao(m, "dex")
        desequipar(r, m, "anel_aguia"); equipar(r, m, "anel_aguia")
        self.assertEqual(r._ganho_modificador_pocao(m, "dex"), g)


if __name__ == "__main__":
    unittest.main(verbosity=1)
