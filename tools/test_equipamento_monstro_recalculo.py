"""Equipamento do monstro: a soma que o equipamento concede é uma função pura e o recálculo
é por diferença. Roda da raiz: python -X utf8 tools/test_equipamento_monstro_recalculo.py
(`--gerar` regrava o golden de spawns; só use com o código antigo de referência)."""
import hashlib
import json
import os
import random
import sys
import unittest
from copy import deepcopy

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, RAIZ)
import server as S

GOLDEN = os.path.join(RAIZ, "tools", ".golden_equip_monstro.json")
CAMPOS = ("ac", "max_hp", "hp", "movement", "equipment_ac_bonus", "equipment_attack_bonus",
          "equipment_damage_bonus", "equipment_vision_bonus", "equipment_hp_bonus",
          "equipment_movement_bonus", "gear_spell_dc_bonus", "gear_spell_area_bonus",
          "equipment_poison", "attacks")


def tipos():
    return sorted({d["type"] for d in S.MONSTER_DEFS if d.get("equipment_enabled")})


def digest(tipo, n=30):
    d0 = next(d for d in S.MONSTER_DEFS if d["type"] == tipo)
    h = hashlib.sha1()
    for i in range(n):
        random.seed(i * 7919 + 1)
        m = S.make_monster(deepcopy(d0), {"id": 1, "cx": 5, "cy": 5})
        h.update(json.dumps({k: m.get(k) for k in CAMPOS}, sort_keys=True, default=str).encode())
    return h.hexdigest()


class RefatorTests(unittest.TestCase):
    def test_refator_nao_muda_nenhum_spawn(self):
        golden = json.load(open(GOLDEN, encoding="utf-8"))
        atuais = {t: digest(t) for t in tipos()}
        self.assertEqual(sorted(golden), sorted(atuais))
        mudou = [t for t in atuais if atuais[t] != golden[t]]
        self.assertEqual(mudou, [])

    def test_contribuicao_bate_com_o_que_foi_aplicado(self):
        d0 = next(d for d in S.MONSTER_DEFS if d["type"] == "goblin_combatente")
        for i in range(30):
            random.seed(i)
            m = S.make_monster(deepcopy(d0), {"id": 1, "cx": 5, "cy": 5})
            if not m.get("equipment_items"):
                continue
            c = S._contribuicao_equipamento_monstro(m, m["equipment_items"])
            self.assertEqual(m.get("_equip_aplicado"), c)
            self.assertEqual(c["ac"], m.get("equipment_ac_bonus", 0))
            self.assertEqual(c["atk"], m.get("equipment_attack_bonus", 0))


if __name__ == "__main__":
    if "--gerar" in sys.argv:
        json.dump({t: digest(t) for t in tipos()}, open(GOLDEN, "w", encoding="utf-8"), indent=1)
        print("golden gravado:", len(tipos()), "tipos")
    else:
        unittest.main(verbosity=2)
