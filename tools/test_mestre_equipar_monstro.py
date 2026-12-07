"""Mestre equipa e desequipa itens do monstro na janela Manual (ação livre) e a ficha muda de verdade.
Roda da raiz: python -X utf8 tools/test_mestre_equipar_monstro.py"""
import asyncio
import os
import sys
import unittest
from copy import deepcopy

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, RAIZ)
import server as S


def sala(bolsa=(), vestido=()):
    r = S.GameRoom("EQP")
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
    d["equipment_enabled"] = True; d["equipped_items"] = []
    m = S.make_monster(d, {"id": 1, "cx": 5, "cy": 5})
    m["id"] = b["id"]; m["room_id"] = b["room_id"]; m["pos"] = [8, 6]
    m.setdefault("equipment_base_attacks", deepcopy(m.get("attacks") or []))
    m.setdefault("_equip_aplicado", {k: 0 for k in ("ac", "atk", "dmg", "vision", "hp", "move", "spell_dc", "spell_area")})
    m["equipment_items"] = []
    S._recalcular_equipamento_monstro(m)
    r.monsters = {m["id"]: m}
    m["equipment_bag_gear"] = [deepcopy(S._DUNGEON_ITEM_CATALOG[i]) for i in bolsa]
    m["equipment_items"] = [deepcopy(S._DUNGEON_ITEM_CATALOG[i]) for i in vestido]
    S._recalcular_equipamento_monstro(m)
    r.players["p0"].update(hp=300, max_hp=300, alive=True, connected=True, pos=[9, 6])
    r.master_manual_mid = m["id"]
    r._reiniciar_timer_manual = lambda: None
    return r, m, erros


def equipar(r, m, iid, pid="mestre"):
    asyncio.run(r.handle_mestre_equipar_item(pid, m["id"], iid))


def desequipar(r, m, iid):
    asyncio.run(r.handle_mestre_desequipar_item("mestre", m["id"], iid))


def ids(lista):
    return [i["id"] for i in lista]


class EquiparTests(unittest.TestCase):
    def test_equipar_move_da_bolsa_para_o_corpo_e_recalcula(self):
        r, m, erros = sala(bolsa=["escudo_g"])
        ca = m["ac"]
        equipar(r, m, "escudo_g")
        self.assertEqual(erros, [])
        self.assertIn("escudo_g", ids(m["equipment_items"]))
        self.assertEqual(m["equipment_bag_gear"], [])
        self.assertEqual(m["ac"], ca + 2)

    def test_desequipar_devolve_a_bolsa_e_a_ficha_volta(self):
        r, m, erros = sala(vestido=["escudo_g"])
        ca = m["ac"]
        desequipar(r, m, "escudo_g")
        self.assertEqual(erros, [])
        self.assertEqual(ids(m["equipment_bag_gear"]), ["escudo_g"])
        self.assertEqual(m["ac"], ca - 2)

    def test_item_no_mesmo_slot_troca_e_o_antigo_volta_para_a_bolsa(self):
        r, m, erros = sala(bolsa=["espada2m"], vestido=["sword"])
        equipar(r, m, "espada2m")
        self.assertEqual(ids(m["equipment_bag_gear"]), ["sword"])
        self.assertEqual(m["attacks"][0]["equipment_weapon_id"], "espada2m")

    def test_duas_maos_recusa_com_escudo_sem_gastar_nada(self):
        r, m, erros = sala(bolsa=["espada2m"], vestido=["escudo_p"])
        equipar(r, m, "espada2m")
        self.assertEqual(len(erros), 1)
        self.assertEqual(ids(m["equipment_bag_gear"]), ["espada2m"])
        self.assertFalse(m.get("_master_acted")); self.assertFalse(m.get("_master_bonus_acted"))

    def test_nao_gasta_acao_nem_bonus(self):
        r, m, erros = sala(bolsa=["escudo_p"])
        equipar(r, m, "escudo_p")
        self.assertFalse(m.get("_master_acted")); self.assertFalse(m.get("_master_bonus_acted"))

    def test_so_na_janela_manual_do_monstro(self):
        r, m, erros = sala(bolsa=["escudo_p"])
        equipar(r, m, "escudo_p", pid="intruso")
        self.assertEqual(ids(m["equipment_bag_gear"]), ["escudo_p"])
        r.master_manual_mid = "outro"
        equipar(r, m, "escudo_p")
        self.assertEqual(ids(m["equipment_bag_gear"]), ["escudo_p"])

    def test_item_que_nao_e_equipamento_e_recusado(self):
        r, m, erros = sala(bolsa=["health_potion_small"])
        equipar(r, m, "health_potion_small")
        self.assertEqual(len(erros), 1)


class SaqueTests(unittest.TestCase):
    def test_saque_inclui_bolsa_e_o_que_o_mestre_vestiu_sem_duplicar(self):
        r, m, erros = sala(bolsa=["escudo_g", "chainmail"])
        equipar(r, m, "chainmail")
        soltos = []
        r._spawn_monster_loot = lambda pos, gold, items, source_id=None: soltos.extend(items) or "chest"
        r.players = {}
        m["hp"] = 0
        asyncio.run(r._monster_dies(m, None, force=True))
        nomes = sorted(i["id"] for i in soltos if i["id"] in ("escudo_g", "chainmail"))
        self.assertEqual(nomes, ["chainmail", "escudo_g"])


if __name__ == "__main__":
    unittest.main(verbosity=2)
