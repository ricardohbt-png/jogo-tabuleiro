"""Escudo direcional: 100% pela frente, 50% (para cima) pelo flanco, 0 pelas costas.
Roda da raiz: python -X utf8 tools/test_escudo_direcional.py
Spec: docs/superpowers/specs/2026-12-21-escudo-direcional-design.md"""
import asyncio, math, os, sys, unittest
from copy import deepcopy
RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, RAIZ)
import server as S


async def _nada(*a, **k): pass


def sala():
    r = S.GameRoom("ESC"); r.phase = "playing"; r.round_num = 1
    r.tiles = [[S.FLOOR] * S.MAP_W for _ in range(S.MAP_H)]
    r.rooms = []; r.door_rooms = {}
    for n in ("send_to", "broadcast", "push_state", "gm_say"): setattr(r, n, _nada)
    return r


def escudo(id_):
    return deepcopy(next(i for i in S.SHOP_ARMORS if i["id"] == id_))


def heroi(r, classe="warrior", escudo_id=None, pos=(10, 10), facing=(0, 1)):
    p = S.make_player("h", "H", classe, 0); p["id"] = "h"
    p["pos"] = list(pos); p["facing"] = list(facing)
    if escudo_id:
        p["gear"]["off_hand"] = S._normalizar_item_defesa_equipavel(escudo(escudo_id))
        S._recalculate_ac(p)
    r.players["h"] = p
    return p


def monstro(r, tipo, pos, facing=(0, 1), escudo_id=None):
    d = next(x for x in S.MONSTER_DEFS if x["type"] == tipo)
    m = S.make_monster(d, {"id": "r", "cx": pos[0], "cy": pos[1]})
    m["id"] = f"m_{tipo}_{pos[0]}_{pos[1]}"; m["pos"] = list(pos); m["facing"] = list(facing)
    m["alertado"] = True
    if escudo_id:
        item = escudo(escudo_id)
        m["equipped_items"] = [i for i in m.get("equipped_items", []) if i != escudo_id] + [escudo_id]
        m["equipment_items"] = [i for i in m.get("equipment_items", [])
                                if not (i.get("kind") == "shield")] + [item]
    r.monsters[m["id"]] = m
    return m


# Atacantes em torno de um alvo em (10,10) olhando para o sul (facing [0,1]).
FRENTE, FLANCO, COSTAS = (10, 12), (12, 10), (10, 8)


class Nucleo(unittest.TestCase):
    def test_fator_por_setor(self):
        r = sala(); h = heroi(r)
        for pos, esperado in ((FRENTE, 1.0), (FLANCO, 0.5), ((8, 10), 0.5), (COSTAS, 0.0)):
            a = monstro(r, "goblin_combatente", pos)
            self.assertEqual(r._fator_escudo(a, h), esperado, pos)
        a = monstro(r, "goblin_combatente", FRENTE)
        h["paralisado"] = True
        self.assertEqual(r._fator_escudo(a, h), 0.0)          # incapaz = costas
        h["paralisado"] = False
        self.assertEqual(r._fator_escudo(None, h), 1.0)        # sem atacante: escudo cheio
        self.assertEqual(r._fator_escudo(a, None), 1.0)

    def test_arredondamento(self):
        r = sala()
        for valor, fator, esperado in ((1, .5, 1), (2, .5, 1), (3, .5, 2), (4, .5, 2),
                                       (3, 0.0, 0), (3, 1.0, 3), (0, .5, 0)):
            self.assertEqual(r._escudo_efetivo(valor, fator), esperado, (valor, fator))

    def test_tabela_do_catalogo(self):
        r = sala()
        escudos = [i for i in S.SHOP_ARMORS if i.get("kind") == "shield"]
        self.assertGreater(len(escudos), 20)
        for item in escudos:
            for valor in (int(item.get("ac_bonus", 0)), int(item.get("damage_reduction", 0))):
                self.assertEqual(r._escudo_efetivo(valor, 1.0), valor)
                self.assertEqual(r._escudo_efetivo(valor, 0.5), math.ceil(valor / 2))
                self.assertEqual(r._escudo_efetivo(valor, 0.0), 0)
                if valor > 0:
                    self.assertGreater(r._escudo_efetivo(valor, 0.5), 0, item["id"])

    def test_ca_escudo_heroi(self):
        r = sala()
        self.assertEqual(r._ca_escudo(heroi(r)), 0)
        self.assertEqual(r._ca_escudo(heroi(r, escudo_id="escudo_g")), 2)
        self.assertEqual(r._ca_escudo(heroi(r, "paladin", "escudo_g")), 2)

    def test_ca_escudo_guarda_maxima(self):
        r = sala(); p = heroi(r, "paladin", "escudo_g")
        p["guild_equip"] = {"tecnica": "guarda_maxima"}
        S._recalculate_ac(p)
        self.assertTrue(S.tem_tecnica_equipada(p, "guarda_maxima"))
        self.assertEqual(r._ca_escudo(p), 4)

    def test_ca_escudo_com_corrosao(self):
        r = sala(); p = heroi(r, escudo_id="escudo_g")
        c = r._corr(p); c["escudo_com_ca"] = True; c["escudo_lvl"] = 1
        self.assertEqual(r._ca_escudo(p), 1)                  # a corrosão já cancelou 1
        c["escudo_lvl"] = 9
        self.assertEqual(r._ca_escudo(p), 0)                  # nunca negativo

    def test_ca_escudo_monstro(self):
        r = sala()
        m = monstro(r, "goblin_combatente", (5, 5), escudo_id="escudo_g")
        self.assertEqual(r._ca_escudo(m), 2)
        m["equipment_items"][-1]["corrosion_destroyed"] = True
        self.assertEqual(r._ca_escudo(m), 0)
        sem = monstro(r, "goblin_combatente", (7, 7))
        sem["equipment_items"] = []
        self.assertEqual(r._ca_escudo(sem), 0)


if __name__ == "__main__":
    unittest.main()
