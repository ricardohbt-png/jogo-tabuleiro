"""Dar item a um monstro pelo catálogo numa PARTIDA REAL (sem test_mode), só o Mestre.
Roda da raiz: python -X utf8 tools/test_mestre_itens_partida.py"""
import os
import sys
import unittest

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, RAIZ)
sys.path.insert(0, os.path.join(RAIZ, "tools"))
import server as S
from test_mestre_cena import sala, rodar


class PartidaRealTests(unittest.TestCase):
    def test_mestre_da_item_na_bolsa_sem_test_mode(self):
        r, m, erros = sala(mesa=False)
        self.assertFalse(r.test_mode)
        rodar(r.handle_mestre_cena_dar_item("mestre", m["id"], "escudo_g", "bolsa"))
        self.assertEqual(erros, [])
        self.assertEqual([i["id"] for i in m["equipment_bag_gear"]], ["escudo_g"])

    def test_mestre_veste_e_a_ficha_muda(self):
        r, m, erros = sala(mesa=False)
        ca0 = m["ac"]
        rodar(r.handle_mestre_cena_dar_item("mestre", m["id"], "escudo_g", "vestido"))
        self.assertEqual(erros, [])
        self.assertGreater(m["ac"], ca0)
        self.assertTrue(any(i.get("_do_mestre") for i in m["equipment_items"]))

    def test_consumivel_vai_para_a_bolsa(self):
        r, m, erros = sala(mesa=False)
        rodar(r.handle_mestre_cena_dar_item("mestre", m["id"], "health_potion_small", "bolsa"))
        self.assertEqual([i["id"] for i in m["equipment_consumables"]], ["health_potion_small"])

    def test_quem_nao_e_o_mestre_nao_da_item(self):
        r, m, erros = sala(mesa=False)
        rodar(r.handle_mestre_cena_dar_item("p0", m["id"], "escudo_g", "bolsa"))
        rodar(r.handle_mestre_cena_dar_item("intruso", m["id"], "escudo_g", "bolsa"))
        self.assertEqual(m.get("equipment_bag_gear") or [], [])

    def test_sem_partida_em_andamento_nao_da_item(self):
        r, m, erros = sala(mesa=False)
        r.phase = "lobby"
        rodar(r.handle_mestre_cena_dar_item("mestre", m["id"], "escudo_g", "bolsa"))
        self.assertEqual(m.get("equipment_bag_gear") or [], [])

    def test_teto_da_bolsa_vale_na_partida_real(self):
        r, m, erros = sala(mesa=False)
        for _ in range(S.MONSTRO_BOLSA_MAX):
            rodar(r.handle_mestre_cena_dar_item("mestre", m["id"], "sword", "bolsa"))
        rodar(r.handle_mestre_cena_dar_item("mestre", m["id"], "sword", "bolsa"))
        self.assertEqual(len(m["equipment_bag_gear"]), S.MONSTRO_BOLSA_MAX)
        self.assertTrue(erros)

    def test_outras_acoes_da_cena_continuam_so_na_mesa(self):
        r, m, erros = sala(mesa=False)
        n = len(r.monsters)
        rodar(r.handle_mestre_cena_criar_monstro("mestre", "goblin_combatente", 10, 6))
        rodar(r.handle_mestre_cena_remover_monstro("mestre", m["id"]))
        self.assertEqual(len(r.monsters), n)
        self.assertIn(m["id"], r.monsters)

    def test_catalogo_chega_so_ao_mestre(self):
        r, m, erros = sala(mesa=False)
        enviados = []

        async def enviar(pid, msg): enviados.append((pid, msg.get("type")))
        r.send_to = enviar
        rodar(r.handle_mestre_premio_catalogo("p0"))
        rodar(r.handle_mestre_premio_catalogo("mestre"))
        self.assertEqual([e for e in enviados if e[1] == "premio_catalogo"], [("mestre", "premio_catalogo")])
        payload = r._game_state_payload() if hasattr(r, "_game_state_payload") else {}
        self.assertFalse(payload.get("cena_catalogo"))


if __name__ == "__main__":
    unittest.main(verbosity=1)
