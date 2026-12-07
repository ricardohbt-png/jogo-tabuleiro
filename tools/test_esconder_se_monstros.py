"""Assassino Goblin e Bandido: Esconder-se ativável pelo Mestre (ação bônus) e Ataque Furtivo
também pelas costas, como o Ladino. Roda da raiz: python -X utf8 tools/test_esconder_se_monstros.py"""
import asyncio
import os
import sys
import unittest
from unittest.mock import patch

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, RAIZ)
import server as S

HIDE = {"goblin_assassino": "hero_rogue_esconder_sombras", "bandido": "bandido_esconder_se"}


def sala(tipo="goblin_assassino"):
    r = S.GameRoom("ESC")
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
    m["id"] = b["id"]; m["pos"] = [8, 6]; m["dex"] = 30         # DES alta: o teste passa sempre
    r.monsters = {m["id"]: m}
    h = r.players["p0"]
    h.update(hp=300, max_hp=300, alive=True, connected=True, pos=[10, 6], facing=[-1, 0])
    r.master_manual_mid = m["id"]
    r._reiniciar_timer_manual = lambda: None
    return r, m, h, erros


def esconder(r, m, tipo):
    asyncio.run(r.handle_mestre_usar_habilidade("mestre", m["id"], HIDE[tipo], None))


class EscondeTests(unittest.TestCase):
    def test_a_habilidade_agora_e_acao_bonus_ativavel(self):
        for tipo, aid in HIDE.items():
            r, m, *_ = sala(tipo)
            ab = next(a for a in m["special_abilities"] if a["id"] == aid)
            self.assertEqual(ab["action_type"], "acao_bonus")
            self.assertTrue(r._habilidade_ativavel_manual(ab))

    def test_mestre_esconde_gastando_so_a_acao_bonus(self):
        for tipo in HIDE:
            r, m, h, erros = sala(tipo)
            with patch.object(S.random, "randint", return_value=20):
                esconder(r, m, tipo)
            self.assertEqual(erros, [])
            self.assertTrue(m["invisivel_sombras"], tipo)
            self.assertTrue(m["_master_bonus_acted"])
            self.assertFalse(m.get("_master_acted"))          # a ação principal segue livre para atacar

    def test_falhar_o_teste_tambem_gasta_a_acao(self):
        r, m, h, erros = sala()
        with patch.object(S.random, "randint", return_value=1):
            m["dex"] = 1                                       # d20 1 + (-5) contra Percepção
            esconder(r, m, "goblin_assassino")
        self.assertFalse(m.get("invisivel_sombras"))
        self.assertTrue(m["_master_bonus_acted"])

    def test_ja_escondido_recusa_sem_gastar(self):
        r, m, h, erros = sala()
        m["invisivel_sombras"] = True
        esconder(r, m, "goblin_assassino")
        self.assertEqual(len(erros), 1)
        self.assertFalse(m.get("_master_bonus_acted"))

    def test_bandido_respeita_a_recarga_da_ficha(self):
        r, m, h, erros = sala("bandido")
        with patch.object(S.random, "randint", return_value=20):
            esconder(r, m, "bandido")
        self.assertEqual(m["monster_ability_cooldowns"]["bandido_esconder_se"], 4)
        m["invisivel_sombras"] = False; m["_master_bonus_acted"] = False
        esconder(r, m, "bandido")
        self.assertEqual(len(erros), 1)                        # em recarga

    def test_ia_do_assassino_continua_se_escondendo(self):
        r, m, h, erros = sala()
        m.pop("_master_acted", None)
        with patch.object(S.random, "randint", return_value=20):
            asyncio.run(r._ai_goblin_assassin(m, [{"kind": "player", "obj": h}]))
        self.assertTrue(m["invisivel_sombras"])


class FurtivoPelasCostasTests(unittest.TestCase):
    def _golpe(self, tipo, heroi_olha):
        r, m, h, _ = sala(tipo)
        m["pos"] = [9, 6]; h["pos"] = [10, 6]                  # monstro a oeste do herói
        h["facing"] = heroi_olha                               # [1,0]: de costas para ele; [-1,0]: de frente
        m["atk_bonus"] = 99
        m["attacks"][0]["atk_bonus"] = 99
        furtivos = []
        orig = r._monster_editor_sneak_damage

        def espiao(mm, hidden=False):
            furtivos.append(hidden)
            return orig(mm, hidden=hidden)
        r._monster_editor_sneak_damage = espiao
        asyncio.run(r._execute_one_monster_attack(m, m["attacks"][0], {"kind": "player", "obj": h}))
        return furtivos

    def test_pelas_costas_dispara_o_furtivo_sem_estar_escondido(self):
        for tipo in HIDE:
            self.assertEqual(self._golpe(tipo, [1, 0])[0], True, tipo)

    def test_de_frente_e_sem_esconder_nao_dispara(self):
        for tipo in HIDE:
            self.assertEqual(self._golpe(tipo, [-1, 0])[0], False, tipo)


if __name__ == "__main__":
    unittest.main(verbosity=2)
