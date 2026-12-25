"""Monstros em luta autônoma ficam um no outro até um herói atacá-los.

Roda da raiz: python -X utf8 tools/test_hostilidade_foco.py
"""
import os
import sys
import unittest

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from test_tutorial_hostilidade import _sala


async def cena():
    r, p = await _sala()
    for sala in r.rooms:
        sala["locked"] = False            # porta já aberta
    rato = next(m for m in r.monsters.values() if m["type"] == "rato_gigante")
    esc = next(m for m in r.monsters.values() if m["type"] == "escorpiao_pedra")
    for m in (rato, esc):
        m["alertado"] = True
    rato["pos"], esc["pos"], p["pos"] = [37, 14], [39, 16], [36, 14]   # rival fora de alcance; herói colado no rato
    ataques = []

    async def atacar(m, attack, alvo):
        ataques.append((m["type"], alvo["obj"].get("type") or "heroi"))
    r._execute_one_monster_attack = atacar

    async def muitos(m, alvo):
        ataques.append((m["type"], alvo["obj"].get("type") or "heroi"))
    r._monster_execute_attacks = muitos
    return r, p, rato, esc, ataques


class Foco(unittest.IsolatedAsyncioTestCase):
    async def test_ignora_o_heroi_ao_lado_enquanto_o_rival_vive(self):
        r, p, rato, esc, ataques = await cena()
        for rodada in range(1, 6):
            r.round_num = rodada
            await r.gm_phase(rato)
        self.assertTrue(ataques)
        self.assertEqual({alvo for _, alvo in ataques}, {"escorpiao_pedra"}, ataques)

    async def test_atacado_pelo_heroi_troca_o_foco(self):
        r, p, rato, esc, ataques = await cena()
        r._monster_register_attack_alert(p, rato)
        await r.gm_phase(rato)
        self.assertEqual([alvo for _, alvo in ataques], ["heroi"], ataques)

    async def test_so_o_atacado_troca(self):
        r, p, rato, esc, ataques = await cena()
        r._monster_register_attack_alert(p, rato)
        await r.gm_phase(esc)
        self.assertNotIn("heroi", [alvo for _, alvo in ataques])


if __name__ == "__main__":
    unittest.main()
