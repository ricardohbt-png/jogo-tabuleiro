"""Bardo inimigo: o Mestre usa Provocação na janela Manual (ação bônus, herói a até 3 casas).
Roda da raiz: python -X utf8 tools/test_provocacao_bardo_mestre.py"""
import asyncio
import os
import sys
import unittest

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, RAIZ)
import server as S

AID = "bardo_provocacao"


def sala(tipo="bardo"):
    r = S.GameRoom("PROV")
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
    d = next(x for x in S.MONSTER_DEFS if x["type"] == tipo)
    m = S.make_monster(d, next(x for x in r.rooms if x["id"] == b["room_id"]))
    m["id"] = b["id"]; m["pos"] = [8, 6]
    r.monsters = {m["id"]: m}
    h = r.players["p0"]
    h.update(hp=300, max_hp=300, alive=True, connected=True, pos=[10, 6])
    r.master_manual_mid = m["id"]
    r._reiniciar_timer_manual = lambda: None
    return r, m, h, erros


def usar(r, m, alvo="p0"):
    asyncio.run(r.handle_mestre_usar_habilidade("mestre", m["id"], AID, alvo))


class ProvocacaoMestreTests(unittest.TestCase):
    def test_e_ativavel_a_mao(self):
        r, m, *_ = sala()
        ab = next(a for a in m["special_abilities"] if a["id"] == AID)
        self.assertTrue(r._habilidade_ativavel_manual(ab))

    def test_provoca_o_heroi_gasta_so_a_acao_bonus_e_entra_em_recarga(self):
        for tipo, recarga in (("bardo", 4), ("bardo_da_caravana", 3)):
            r, m, h, erros = sala(tipo)
            usar(r, m)
            self.assertEqual(erros, [], tipo)
            self.assertEqual(h["bardo_provocado_por"], m["id"])
            self.assertEqual(h["bardo_provocacao_turnos"], 3)
            self.assertEqual(m["monster_ability_cooldowns"][AID], recarga)
            self.assertTrue(m["_master_bonus_acted"])
            self.assertFalse(m.get("_master_acted"))

    def test_em_recarga_recusa_sem_provocar(self):
        r, m, h, erros = sala()
        m["monster_ability_cooldowns"] = {AID: 2}
        usar(r, m)
        self.assertEqual(len(erros), 1)
        self.assertFalse(h.get("bardo_provocado_por"))

    def test_fora_do_alcance_recusa_sem_gastar(self):
        r, m, h, erros = sala()
        h["pos"] = [13, 6]                                       # 5 casas
        usar(r, m)
        self.assertEqual(len(erros), 1)
        self.assertFalse(h.get("bardo_provocado_por"))
        self.assertFalse(m.get("_master_bonus_acted"))

    def test_heroi_ja_provocado_recusa(self):
        r, m, h, erros = sala()
        h["bardo_provocado_por"] = "outro"; h["bardo_provocacao_turnos"] = 2
        usar(r, m)
        self.assertEqual(len(erros), 1)
        self.assertEqual(h["bardo_provocado_por"], "outro")

    def test_alvo_invalido_recusa(self):
        r, m, h, erros = sala()
        usar(r, m, "nao_existe")
        self.assertEqual(len(erros), 1)

    def test_ia_continua_provocando(self):
        r, m, h, erros = sala()
        m.setdefault("monster_ability_uses", {})["hero_bard_cancao_heroica"] = 0
        asyncio.run(r._ai_bardo(m, [{"kind": "player", "obj": h}]))
        self.assertEqual(h.get("bardo_provocado_por"), m["id"])


if __name__ == "__main__":
    unittest.main(verbosity=2)
