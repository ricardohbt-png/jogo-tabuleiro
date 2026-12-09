"""Itens do monstro pelo Mestre: mesma tabela de efeitos e economia do jogador.
Roda da raiz: python -X utf8 tools/test_mestre_itens_monstro.py"""
import asyncio
import os
import sys
import unittest
from copy import deepcopy

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, RAIZ)
import server as S


def sala(itens):
    """Sala com um goblin na janela Manual do Mestre carregando `itens` (ids do catálogo)."""
    r = S.GameRoom("ITM")
    r.players["p0"] = S.make_player("p0", "H0", "warrior", 0)
    r.host_pid = "p0"; r.phase = "playing"; r.master_pid = "mestre"

    async def nada(*a, **k): pass
    erros = []

    async def enviar(pid, msg):
        if msg.get("type") == "error":
            erros.append(msg["msg"])
    r.send_to = enviar; r.broadcast = nada; r.push_state_or_city = nada; r.push_state = nada; r.gm_say = nada
    r._checkpoint_savegame = lambda: None
    r.load_authored_dungeon(S.carregar_dungeon("elara_graciero_cais.json"))
    b = next(iter(r.monsters.values()))
    d = deepcopy(next(x for x in S.MONSTER_DEFS if x["type"] == "goblin_combatente"))
    m = S.make_monster(d, {"id": 1, "cx": 5, "cy": 5})
    m["id"] = b["id"]; m["room_id"] = b["room_id"]; m["pos"] = [8, 6]
    r.monsters = {m["id"]: m}
    m["equipment_consumables"] = [deepcopy(S._DUNGEON_ITEM_CATALOG[i]) for i in itens]
    r.players["p0"].update(hp=300, max_hp=300, alive=True, connected=True, pos=[9, 6])
    r.master_manual_mid = m["id"]
    r._reiniciar_timer_manual = lambda: None
    return r, m, erros


def usar(r, m, item_id, alvo=None):
    asyncio.run(r.handle_mestre_usar_item("mestre", m["id"], item_id, alvo, None, None))


class EfeitosDeItemTests(unittest.TestCase):
    def test_pocao_de_cura_cura_e_gasta_acao_bonus(self):
        r, m, erros = sala(["health_potion_small"])
        m["hp"] = max(1, m["hp"] - 4)
        antes = m["hp"]
        usar(r, m, "health_potion_small")
        self.assertEqual(erros, [])
        self.assertGreater(m["hp"], antes)
        self.assertTrue(m["_master_bonus_acted"])
        self.assertEqual(m["equipment_consumables"], [])

    def test_segunda_pocao_no_mesmo_turno_e_recusada_sem_gastar_item(self):
        r, m, erros = sala(["health_potion_small", "pocao_invisibilidade"])
        usar(r, m, "health_potion_small")
        usar(r, m, "pocao_invisibilidade")
        self.assertEqual(len(erros), 1)
        self.assertEqual([i["id"] for i in m["equipment_consumables"]], ["pocao_invisibilidade"])
        self.assertFalse(m.get("invisivel_magico"))

    def test_pocao_de_invisibilidade_usa_o_executor_da_magia(self):
        r, m, erros = sala(["pocao_invisibilidade"])
        usar(r, m, "pocao_invisibilidade")
        self.assertEqual(erros, [])
        self.assertTrue(m["invisivel_magico"])
        self.assertEqual(m["invisivel_magico_rodadas"], 6)
        self.assertTrue(m["_master_bonus_acted"])

    def test_pocao_de_barreira_arcana_aplica_reducao_5(self):
        r, m, erros = sala(["pocao_barreira_arcana"])
        usar(r, m, "pocao_barreira_arcana")
        self.assertEqual(erros, [])
        self.assertEqual(m["barreira_arcana_reducao"], 5)
        self.assertGreater(m["barreira_arcana_rodadas"], 0)

    def test_pocao_de_resistencia_elemental_protege_o_monstro(self):
        r, m, erros = sala(["pocao_resistencia_fogo"])
        usar(r, m, "pocao_resistencia_fogo")
        self.assertEqual(erros, [])
        self.assertEqual(m["protecao_pocoes_elementais"]["fogo"]["restante"], 10)

    def test_pocao_de_manto_da_escuridao_da_visao_no_escuro(self):
        r, m, erros = sala(["pocao_manto_escuridao"])
        usar(r, m, "pocao_manto_escuridao")
        self.assertEqual(erros, [])
        self.assertTrue(m["visao_escuro"])

    def test_efeito_sem_sentido_em_monstro_e_recusado_sem_gastar_nada(self):
        r, m, erros = sala(["racao_viagem"])
        usar(r, m, "racao_viagem")
        self.assertEqual(len(erros), 1)
        self.assertFalse(m.get("_master_bonus_acted"))
        self.assertEqual(len(m["equipment_consumables"]), 1)


if __name__ == "__main__":
    unittest.main(verbosity=2)
