"""Atacar invisível (2026-12-08).

1. Ladino sob a magia/poção de Invisibilidade ativa o Ataque Furtivo.
2. Ladino em Esconder-se nas Sombras ataca com vantagem.
3. Assassino Goblin e Bandido invisíveis pela magia/poção não gastam o turno
   tentando se esconder: já estão ocultos e atacam (vantagem + furtivo).
4. Bugbear das Sombras invisível pela magia/poção ativa o Ataque das Sombras.

Roda da raiz: python -X utf8 tools/test_invisivel_ataque.py"""
import asyncio
import os
import sys
import unittest
from unittest.mock import patch

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, RAIZ)
import server as S


def sala(tipo="goblin_assassino", classe="warrior"):
    r = S.GameRoom("INV")
    r.players["p0"] = S.make_player("p0", "H0", classe, 0)
    r.host_pid = "p0"; r.phase = "playing"

    async def nada(*a, **k): pass
    r.send_to = nada; r.broadcast = nada; r.push_state_or_city = nada; r.push_state = nada; r.gm_say = nada
    r._checkpoint_savegame = lambda: None
    r.load_authored_dungeon(S.carregar_dungeon("elara_graciero_cais.json"))
    b = next(iter(r.monsters.values()))
    d = next(x for x in S.MONSTER_DEFS if x["type"] == tipo)
    m = S.make_monster(d, next(x for x in r.rooms if x["id"] == b["room_id"]))
    m["id"] = b["id"]; m["pos"] = [8, 6]
    m["alertado"] = True
    r.monsters = {m["id"]: m}
    h = r.players["p0"]
    h.update(hp=300, max_hp=300, alive=True, connected=True, pos=[9, 6], facing=[-1, 0])
    return r, m, h


class LadinoTests(unittest.TestCase):
    def test_invisibilidade_magica_ativa_o_furtivo(self):
        r, m, h = sala(classe="rogue")
        h["facing"] = [1, 0]
        m["facing"] = [1, 0]                  # monstro olha para o ladino: não é pelas costas
        h["pos"] = [9, 6]
        self.assertFalse(r._verificar_ataque_furtivo(h, m))
        h["invisivel_magico"] = True
        self.assertTrue(r._verificar_ataque_furtivo(h, m))

    def test_visao_do_oculto_anula_o_furtivo_da_invisibilidade(self):
        r, m, h = sala(classe="rogue")
        m["facing"] = [1, 0]
        h["invisivel_magico"] = True
        with patch.object(r, "_visao_do_oculto_revela", return_value=True):
            self.assertFalse(r._verificar_ataque_furtivo(h, m))

    def test_esconder_nas_sombras_da_vantagem(self):
        r, m, h = sala(classe="rogue")
        m["facing"] = [1, 0]
        mods = r._modificadores_ataque_heroi(h, m, m["pos"], None)
        self.assertFalse(mods["vantagem"])
        h["invisivel_sombras"] = True
        mods = r._modificadores_ataque_heroi(h, m, m["pos"], None)
        self.assertTrue(mods["vantagem"])


class MonstrosTests(unittest.TestCase):
    def _turno(self, tipo):
        r, m, h = sala(tipo)
        m["invisivel_magico"] = True
        m["invisivel_magico_rodadas"] = 3
        chamadas = {"esconder": 0, "ataque": 0}

        async def esconder(*a, **k):
            chamadas["esconder"] += 1
            return True

        async def atacar(*a, **k):
            chamadas["ataque"] += 1
        r._monstro_esconder_se = esconder
        r._monster_execute_attacks = atacar
        r._execute_one_monster_attack = atacar
        targets = [{"type": "player", "obj": h, "id": h["id"]}]
        ia = r._ai_goblin_assassin if tipo == "goblin_assassino" else r._ai_bandido
        asyncio.run(ia(m, targets))
        return chamadas

    def test_assassino_invisivel_ataca_sem_tentar_se_esconder(self):
        c = self._turno("goblin_assassino")
        self.assertEqual(c["esconder"], 0)
        self.assertGreater(c["ataque"], 0)

    def test_bandido_invisivel_nao_gasta_turno_se_escondendo(self):
        c = self._turno("bandido")
        self.assertEqual(c["esconder"], 0)

    def test_furtivo_de_monstro_vale_com_invisibilidade_magica(self):
        r, m, h = sala("goblin_assassino")
        m["invisivel_magico"] = True
        self.assertTrue(r._ocultacao_completa(m))
        with patch.object(S, "roll_dice", return_value=5):
            self.assertEqual(r._monster_editor_sneak_damage(m, hidden=True), 5)

    def test_bugbear_invisivel_ativa_ataque_das_sombras(self):
        r, m, h = sala("bugbear_sombras")
        with patch.object(r, "_em_escuridao", return_value=False):
            self.assertFalse(r._ataque_das_sombras_ativo(m, h))
            m["invisivel_magico"] = True
            self.assertTrue(r._ataque_das_sombras_ativo(m, h))
            with patch.object(r, "_visao_do_oculto_revela", return_value=True):
                self.assertFalse(r._ataque_das_sombras_ativo(m, h))


if __name__ == "__main__":
    unittest.main(verbosity=2)
