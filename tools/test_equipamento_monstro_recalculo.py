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


def monstro(tipo="goblin_combatente", **extra):
    """Monstro de teste sem equipamento sorteado: o que vestir fica por conta do teste."""
    d0 = deepcopy(next(d for d in S.MONSTER_DEFS if d["type"] == tipo))
    d0["equipment_enabled"] = True
    d0["equipped_items"] = []
    m = S.make_monster(d0, {"id": 1, "cx": 5, "cy": 5})
    m.setdefault("equipment_base_attacks", deepcopy(m.get("attacks") or []))
    m.setdefault("_equip_aplicado", {k: 0 for k in ("ac", "atk", "dmg", "vision", "hp", "move", "spell_dc", "spell_area")})
    m["equipment_items"] = []
    S._recalcular_equipamento_monstro(m)          # normaliza: monstro "nu", sem o sorteio do nascimento
    m.update(extra)
    return m


def item(i):
    return deepcopy(S._DUNGEON_ITEM_CATALOG[i])


def ficha(m):
    return {k: m.get(k) for k in ("ac", "max_hp", "hp", "movement", "attacks", "equipment_attack_bonus",
                                  "equipment_damage_bonus", "equipment_ac_bonus")}


class RecalculoTests(unittest.TestCase):
    def test_equipar_escudo_soma_ca_e_remover_subtrai(self):
        m = monstro(); ca0 = m["ac"]
        m["equipment_items"] = [item("escudo_p")]
        S._recalcular_equipamento_monstro(m)
        self.assertEqual(m["ac"], ca0 + 1)
        m["equipment_items"] = []
        S._recalcular_equipamento_monstro(m)
        self.assertEqual(m["ac"], ca0)

    def test_equipar_e_desequipar_20_vezes_volta_a_ficha_original(self):
        m = monstro(); antes = ficha(m)
        for _ in range(20):
            m["equipment_items"] = [item("escudo_g"), item("sword"), item("chainmail")]
            S._recalcular_equipamento_monstro(m)
            m["equipment_items"] = []
            S._recalcular_equipamento_monstro(m)
        depois = ficha(m)
        for k in ("ac", "max_hp", "hp", "movement", "attacks"):
            self.assertEqual(depois[k], antes[k], k)

    def test_trocar_arma_refaz_ataque_dado_e_bonus(self):
        m = monstro()
        m["equipment_items"] = [item("sword")]
        S._recalcular_equipamento_monstro(m)
        self.assertEqual(m["attacks"][0]["damage"], item("sword")["die"])
        self.assertEqual(m["attacks"][0]["equipment_weapon_id"], "sword")
        m["equipment_items"] = [item("espada2m")]
        S._recalcular_equipamento_monstro(m)
        self.assertEqual(m["attacks"][0]["equipment_weapon_id"], "espada2m")
        self.assertEqual(m["attacks"][0]["damage"], item("espada2m")["die"])

    def test_bonus_de_pocao_sobrevive_a_troca_de_arma(self):
        m = monstro()
        m["equipment_attack_bonus"] = 2          # poção de ataque bebida antes (handle_mestre_usar_item)
        m["equipment_items"] = [item("espada_magica")]
        S._recalcular_equipamento_monstro(m)
        com_arma = m["equipment_attack_bonus"]
        self.assertGreaterEqual(com_arma, 3)
        m["equipment_items"] = []
        S._recalcular_equipamento_monstro(m)
        self.assertEqual(m["equipment_attack_bonus"], 2)

    def test_pv_atual_acompanha_pv_maximo_sem_curar_alem(self):
        m = monstro(); m["hp"] = max(1, m["max_hp"] - 3)
        base_max = m["max_hp"]
        m["equipment_items"] = [item("anel_vitalidade_menor")]
        S._recalcular_equipamento_monstro(m)
        self.assertEqual(m["max_hp"], base_max + 2)
        self.assertEqual(m["hp"], base_max - 3 + 2)
        m["equipment_items"] = []
        S._recalcular_equipamento_monstro(m)
        self.assertEqual(m["max_hp"], base_max)
        self.assertLessEqual(m["hp"], base_max)
        self.assertGreaterEqual(m["hp"], 1)


class MonstroSemBaseTests(unittest.TestCase):
    def test_monstro_sem_base_de_equipamento_volta_ao_ataque_original(self):
        d0 = deepcopy(next(d for d in S.MONSTER_DEFS if d["type"] == "tiranossauro_rex"))
        m = S.make_monster(d0, {"id": 1, "cx": 5, "cy": 5})
        m.pop("equipment_base_attacks", None); m.pop("_equip_aplicado", None)
        original = deepcopy(m["attacks"])
        m["equipment_items"] = [item("sword")]
        S._recalcular_equipamento_monstro(m)
        self.assertEqual(m["attacks"][0]["equipment_weapon_id"], "sword")
        m["equipment_items"] = []
        S._recalcular_equipamento_monstro(m)
        self.assertEqual(m["attacks"], original)


if __name__ == "__main__":
    if "--gerar" in sys.argv:
        json.dump({t: digest(t) for t in tipos()}, open(GOLDEN, "w", encoding="utf-8"), indent=1)
        print("golden gravado:", len(tipos()), "tipos")
    else:
        unittest.main(verbosity=2)
