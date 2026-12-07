"""Assassino da Serra: o Mestre usa Veneno Rápido (ação livre) na janela Manual.
Roda da raiz: python -X utf8 tools/test_veneno_rapido_assassino_mestre.py"""
import asyncio
import os
import sys
import unittest

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, RAIZ)
import server as S

AID = "assassino_veneno_rapido"


def sala():
    r = S.GameRoom("VR")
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
    d = next(x for x in S.MONSTER_DEFS if x["type"] == "assassino_da_caravana")
    m = S.make_monster(d, next(x for x in r.rooms if x["id"] == b["room_id"]))
    m["id"] = b["id"]; m["pos"] = [8, 6]
    r.monsters = {m["id"]: m}
    r.master_manual_mid = m["id"]
    r._reiniciar_timer_manual = lambda: None
    return r, m, erros


def usar(r, m):
    asyncio.run(r.handle_mestre_usar_habilidade("mestre", m["id"], AID, None))


def frascos(m):
    return [i for i in m.get("equipment_consumables", []) if i.get("veneno_id") == "veneno_agonia_sufocante"]


class VenenoRapidoMestreTests(unittest.TestCase):
    def test_ficha_nasce_com_a_habilidade_e_frascos(self):
        r, m, _ = sala()
        self.assertTrue(any(a["id"] == AID for a in m["special_abilities"]))
        self.assertEqual(len(frascos(m)), 4)

    def test_habilidade_e_ativavel_pelo_mestre(self):
        r, m, _ = sala()
        ab = next(a for a in m["special_abilities"] if a["id"] == AID)
        self.assertTrue(r._habilidade_ativavel_manual(ab))

    def test_unta_a_adaga_gasta_um_frasco_e_nao_gasta_a_acao(self):
        r, m, erros = sala()
        usar(r, m)
        self.assertEqual(erros, [])
        self.assertEqual(len(frascos(m)), 3)
        self.assertEqual(m["monster_ability_cooldowns"][AID], 4)
        self.assertFalse(m.get("_master_acted"))                 # ação livre
        self.assertFalse(m.get("_master_bonus_acted"))
        adaga = next(i for i, a in enumerate(m["attacks"]) if a.get("equipment_weapon_id") == "dagger_obsidiana_ferro")
        self.assertTrue(r._monster_attack_poison_slots(m, adaga))   # a adaga tem prioridade

    def test_em_recarga_recusa_sem_gastar_frasco(self):
        r, m, erros = sala()
        usar(r, m)
        usar(r, m)
        self.assertEqual(len(erros), 1)
        self.assertEqual(len(frascos(m)), 3)

    def test_sem_frasco_recusa(self):
        r, m, erros = sala()
        m["equipment_consumables"] = []
        usar(r, m)
        self.assertEqual(len(erros), 1)
        self.assertFalse((m.get("monster_ability_cooldowns") or {}).get(AID))

    def test_duas_armas_ja_envenenadas_recusa(self):
        r, m, erros = sala()
        usar(r, m)
        m["monster_ability_cooldowns"][AID] = 0
        usar(r, m)                                               # a espada recebe o 2º frasco
        self.assertEqual(erros, [])
        m["monster_ability_cooldowns"][AID] = 0
        usar(r, m)                                               # as duas armas já estão untadas
        self.assertEqual(len(erros), 1)
        self.assertEqual(len(frascos(m)), 2)


if __name__ == "__main__":
    unittest.main(verbosity=2)
