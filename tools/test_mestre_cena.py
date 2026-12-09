"""Montar cena na mesa do Mestre (test_mode): criar/remover/mover monstro, PV e itens.
Roda da raiz: python -X utf8 tools/test_mestre_cena.py"""
import asyncio
import os
import sys
import unittest
from copy import deepcopy

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, RAIZ)
import server as S


def sala(mesa=True):
    r = S.GameRoom("CEN")
    r.players["p0"] = S.make_player("p0", "H0", "warrior", 0)
    r.host_pid = "p0"; r.phase = "playing"; r.master_pid = "mestre"
    r.test_mode = mesa

    async def nada(*a, **k): pass
    erros = []

    async def enviar(pid, msg):
        if msg.get("type") == "error":
            erros.append(msg["msg"])
    r.send_to = enviar; r.broadcast = nada; r.push_state_or_city = nada; r.push_state = nada; r.gm_say = nada
    r._checkpoint_savegame = lambda: None
    r.load_authored_dungeon(S.carregar_dungeon("elara_graciero_cais.json"))
    base = next(iter(r.monsters.values()))
    m = S.make_monster(deepcopy(next(d for d in S.MONSTER_DEFS if d["type"] == "zumbi_infectado")), {"id": 1, "cx": 5, "cy": 5})
    m["id"] = base["id"]; m["room_id"] = base["room_id"]
    m["equipment_consumables"] = []; m["equipment_items"] = []
    r.monsters = {m["id"]: m}
    m["pos"] = [8, 6]
    r.players["p0"].update(hp=300, max_hp=300, alive=True, connected=True, pos=[20, 20])
    r._reiniciar_timer_manual = lambda: None
    return r, m, erros


def rodar(coro):
    return asyncio.run(coro)


class AutorizacaoTests(unittest.TestCase):
    def test_recusa_fora_da_mesa_e_de_quem_nao_e_o_mestre(self):
        r, m, erros = sala(mesa=False)
        rodar(r.handle_mestre_cena_criar_monstro("mestre", "goblin_combatente", 10, 6))
        self.assertEqual(len(r.monsters), 1)
        r.test_mode = True
        rodar(r.handle_mestre_cena_criar_monstro("intruso", "goblin_combatente", 10, 6))
        self.assertEqual(len(r.monsters), 1)


class MonstroTests(unittest.TestCase):
    def test_cria_monstro_em_casa_livre_alertado_e_manual(self):
        r, m, erros = sala()
        rodar(r.handle_mestre_cena_criar_monstro("mestre", "goblin_combatente", 10, 6))
        novos = [x for x in r.monsters.values() if x["id"] != m["id"]]
        self.assertEqual(erros, [])
        self.assertEqual(len(novos), 1)
        self.assertEqual(novos[0]["pos"], [10, 6])
        self.assertTrue(novos[0]["alertado"]); self.assertEqual(novos[0]["control_mode"], "manual")

    def test_casa_ocupada_ou_parede_recusa(self):
        r, m, erros = sala()
        rodar(r.handle_mestre_cena_criar_monstro("mestre", "goblin_combatente", 8, 6))
        rodar(r.handle_mestre_cena_criar_monstro("mestre", "goblin_combatente", 4, 0))
        self.assertEqual(len(r.monsters), 1)
        self.assertEqual(len(erros), 2)

    def test_tipo_invalido_recusa(self):
        r, m, erros = sala()
        rodar(r.handle_mestre_cena_criar_monstro("mestre", "nao_existe", 10, 6))
        self.assertEqual(len(r.monsters), 1); self.assertEqual(len(erros), 1)

    def test_monstro_grande_exige_toda_a_pegada_livre(self):
        r, m, erros = sala()
        rodar(r.handle_mestre_cena_criar_monstro("mestre", "jacare", 7, 5))      # 2x2 encostando no monstro de [8,6]
        self.assertEqual(len(r.monsters), 1); self.assertEqual(len(erros), 1)

    def test_remove_monstro_na_vez_da_simulacao_nao(self):
        r, m, erros = sala()
        r.master_manual_mid = m["id"]; r.test_combat = {"active": True}
        rodar(r.handle_mestre_cena_remover_monstro("mestre", m["id"]))
        self.assertIn(m["id"], r.monsters); self.assertEqual(len(erros), 1)
        r.test_combat = {"active": False}
        rodar(r.handle_mestre_cena_remover_monstro("mestre", m["id"]))
        self.assertNotIn(m["id"], r.monsters)

    def test_monstro_selecionado_na_mesa_livre_pode_ser_removido_e_teleportado(self):
        # Selecionar o monstro na lista abre o foco dele (master_manual_mid): foi o que travava os botões.
        r, m, erros = sala()
        r.master_manual_mid = m["id"]
        rodar(r.handle_mestre_cena_mover_monstro("mestre", m["id"], 12, 6))
        self.assertEqual(erros, []); self.assertEqual(m["pos"], [12, 6]); self.assertIsNone(r.master_manual_mid)
        r.master_manual_mid = m["id"]
        rodar(r.handle_mestre_cena_remover_monstro("mestre", m["id"]))
        self.assertEqual(erros, []); self.assertNotIn(m["id"], r.monsters)

    def test_teleporta_monstro_para_casa_livre(self):
        r, m, erros = sala()
        rodar(r.handle_mestre_cena_mover_monstro("mestre", m["id"], 12, 6))
        self.assertEqual(m["pos"], [12, 6])
        rodar(r.handle_mestre_cena_mover_monstro("mestre", m["id"], 4, 0))
        self.assertEqual(m["pos"], [12, 6]); self.assertEqual(len(erros), 1)

    def test_pv_fica_entre_1_e_o_maximo(self):
        r, m, erros = sala()
        rodar(r.handle_mestre_cena_set_pv("mestre", m["id"], 0))
        self.assertEqual(m["hp"], 1)
        rodar(r.handle_mestre_cena_set_pv("mestre", m["id"], 9999))
        self.assertEqual(m["hp"], m["max_hp"])
        rodar(r.handle_mestre_cena_set_pv("mestre", m["id"], "abc"))
        self.assertEqual(m["hp"], m["max_hp"]); self.assertEqual(len(erros), 1)


class ItemTests(unittest.TestCase):
    def test_da_equipamento_na_bolsa_e_consumivel_na_bolsa_de_itens(self):
        r, m, erros = sala()
        rodar(r.handle_mestre_cena_dar_item("mestre", m["id"], "escudo_g", "bolsa"))
        rodar(r.handle_mestre_cena_dar_item("mestre", m["id"], "health_potion_small", "bolsa"))
        self.assertEqual([i["id"] for i in m["equipment_bag_gear"]], ["escudo_g"])
        self.assertEqual([i["id"] for i in m["equipment_consumables"]], ["health_potion_small"])

    def test_da_ja_vestido_e_a_ficha_muda(self):
        r, m, erros = sala(); ca = m["ac"]
        rodar(r.handle_mestre_cena_dar_item("mestre", m["id"], "escudo_g", "vestido"))
        self.assertEqual(m["ac"], ca + 2)
        self.assertIn("escudo_g", [i["id"] for i in m["equipment_items"]])

    def test_consumivel_nao_pode_ser_vestido(self):
        r, m, erros = sala()
        rodar(r.handle_mestre_cena_dar_item("mestre", m["id"], "health_potion_small", "vestido"))
        self.assertEqual(len(erros), 1); self.assertEqual(m.get("equipment_consumables", []), [])

    def test_bolsa_cheia_recusa(self):
        r, m, erros = sala()
        m["equipment_consumables"] = [deepcopy(S._DUNGEON_ITEM_CATALOG["health_potion_small"]) for _ in range(S.MONSTRO_BOLSA_MAX)]
        rodar(r.handle_mestre_cena_dar_item("mestre", m["id"], "escudo_g", "bolsa"))
        self.assertEqual(len(erros), 1); self.assertEqual(m.get("equipment_bag_gear", []), [])

    def test_item_inexistente_recusa(self):
        r, m, erros = sala()
        rodar(r.handle_mestre_cena_dar_item("mestre", m["id"], "nao_existe", "bolsa"))
        self.assertEqual(len(erros), 1)

    def test_larga_item_no_chao_em_casa_livre(self):
        r, m, erros = sala()
        rodar(r.handle_mestre_cena_largar_item("mestre", "escudo_g", 10, 6))
        self.assertEqual([(g["item"]["id"], g["pos"]) for g in r.ground_items.values()], [("escudo_g", [10, 6])])
        rodar(r.handle_mestre_cena_largar_item("mestre", "escudo_g", 10, 6))     # ocupada pelo item
        self.assertEqual(len(r.ground_items), 1); self.assertEqual(len(erros), 1)

    def test_item_dado_pode_ser_pego_equipado_e_tirado_sem_perder_o_ataque(self):
        r, m, erros = sala(); original = deepcopy(m["attacks"])
        rodar(r.handle_mestre_cena_dar_item("mestre", m["id"], "sword", "vestido"))
        rodar(r.handle_mestre_cena_dar_item("mestre", m["id"], "sword", "bolsa"))
        r.master_manual_mid = m["id"]
        rodar(r.handle_mestre_desequipar_item("mestre", m["id"], "sword"))
        self.assertEqual(m["attacks"], original)


if __name__ == "__main__":
    unittest.main(verbosity=2)
