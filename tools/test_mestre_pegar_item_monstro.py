"""Mestre manda o monstro pegar item do chão (ação livre, janela Manual).
Roda da raiz: python -X utf8 tools/test_mestre_pegar_item_monstro.py"""
import asyncio
import os
import sys
import unittest
from copy import deepcopy

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, RAIZ)
import server as S


def sala(tipo="goblin_combatente"):
    r = S.GameRoom("PEG")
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
    d = deepcopy(next(x for x in S.MONSTER_DEFS if x["type"] == tipo))
    m = S.make_monster(d, {"id": 1, "cx": 5, "cy": 5})
    m["id"] = b["id"]; m["room_id"] = b["room_id"]; m["pos"] = [8, 6]
    m.setdefault("equipment_base_attacks", deepcopy(m.get("attacks") or []))
    m.setdefault("_equip_aplicado", {k: 0 for k in ("ac", "atk", "dmg", "vision", "hp", "move", "spell_dc", "spell_area")})
    m["equipment_items"] = []; m["equipment_consumables"] = []; m["equipment_bag_gear"] = []
    S._recalcular_equipamento_monstro(m)
    r.monsters = {m["id"]: m}
    r.players["p0"].update(hp=300, max_hp=300, alive=True, connected=True, pos=[20, 20])
    r.master_manual_mid = m["id"]
    r._reiniciar_timer_manual = lambda: None
    return r, m, erros


def no_chao(r, item_id, pos, **extra):
    gid = S.new_id()
    r.ground_items[gid] = {"id": gid, "item": deepcopy(S._DUNGEON_ITEM_CATALOG[item_id]), "pos": list(pos), **extra}
    return gid


def pegar(r, m, gid, pid="mestre"):
    asyncio.run(r.handle_mestre_pegar_item(pid, m["id"], gid))


class PegarTests(unittest.TestCase):
    def test_pega_equipamento_para_a_bolsa_de_equipamento(self):
        r, m, erros = sala(); gid = no_chao(r, "escudo_g", [9, 6])
        pegar(r, m, gid)
        self.assertEqual(erros, [])
        self.assertEqual([i["id"] for i in m["equipment_bag_gear"]], ["escudo_g"])
        self.assertNotIn(gid, r.ground_items)

    def test_pega_consumivel_para_a_bolsa_de_itens(self):
        r, m, erros = sala(); gid = no_chao(r, "health_potion_small", [8, 7])
        pegar(r, m, gid)
        self.assertEqual([i["id"] for i in m["equipment_consumables"]], ["health_potion_small"])

    def test_item_some_do_chao_uma_vez(self):
        r, m, erros = sala(); gid = no_chao(r, "escudo_g", [9, 6])
        pegar(r, m, gid); pegar(r, m, gid)
        self.assertEqual(len(m["equipment_bag_gear"]), 1)
        self.assertEqual(len(erros), 1)

    def test_longe_recusa_sem_mexer_no_chao(self):
        r, m, erros = sala(); gid = no_chao(r, "escudo_g", [12, 6])
        pegar(r, m, gid)
        self.assertEqual(len(erros), 1)
        self.assertIn(gid, r.ground_items)
        self.assertEqual(m["equipment_bag_gear"], [])

    def test_monstro_2x2_pega_pelo_canto(self):
        r, m, erros = sala("jacare")
        tiles = r._monster_tiles(m)
        if len(tiles) < 2:
            self.skipTest("monstro 1x1 neste bestiário")
        xs = [t[0] for t in tiles]; ys = [t[1] for t in tiles]
        gid = no_chao(r, "escudo_g", [max(xs) + 1, max(ys) + 1])
        pegar(r, m, gid)
        self.assertEqual(erros, [])
        self.assertEqual(len(m["equipment_bag_gear"]), 1)

    def test_bolsa_cheia_recusa_e_item_fica_no_chao(self):
        r, m, erros = sala()
        m["equipment_consumables"] = [deepcopy(S._DUNGEON_ITEM_CATALOG["health_potion_small"]) for _ in range(S.MONSTRO_BOLSA_MAX)]
        gid = no_chao(r, "escudo_g", [9, 6])
        pegar(r, m, gid)
        self.assertEqual(len(erros), 1)
        self.assertIn(gid, r.ground_items)

    def test_ouro_e_municao_recusados(self):
        r, m, erros = sala()
        g1 = S.new_id(); r.ground_items[g1] = {"id": g1, "kind": "gold", "amount": 5, "pos": [9, 6]}
        g2 = no_chao(r, "flechas", [8, 7])
        pegar(r, m, g1); pegar(r, m, g2)
        self.assertEqual(len(erros), 2)
        self.assertIn(g1, r.ground_items); self.assertIn(g2, r.ground_items)

    def test_nao_gasta_acao_nem_bonus(self):
        r, m, erros = sala(); gid = no_chao(r, "escudo_g", [9, 6])
        pegar(r, m, gid)
        self.assertFalse(m.get("_master_acted")); self.assertFalse(m.get("_master_bonus_acted"))

    def test_so_na_janela_manual_do_monstro(self):
        r, m, erros = sala(); gid = no_chao(r, "escudo_g", [9, 6])
        pegar(r, m, gid, pid="intruso")
        self.assertIn(gid, r.ground_items)

    def test_pegar_e_equipar_muda_a_ficha(self):
        r, m, erros = sala(); gid = no_chao(r, "escudo_g", [9, 6]); ca = m["ac"]
        pegar(r, m, gid)
        asyncio.run(r.handle_mestre_equipar_item("mestre", m["id"], "escudo_g"))
        self.assertEqual(m["ac"], ca + 2)


if __name__ == "__main__":
    unittest.main(verbosity=2)
