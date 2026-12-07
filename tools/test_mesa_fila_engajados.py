"""Mesa do editor: só monstros engajados (perto/à vista de um herói de teste) entram na fila.
Roda da raiz: python -X utf8 tools/test_mesa_fila_engajados.py"""
import os, sys, unittest
from copy import deepcopy

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, RAIZ)
import server as S


def sala():
    r = S.GameRoom("ENG")
    r.test_mode = True; r.phase = "playing"; r.master_pid = "mestre"
    r.map_w, r.map_h = 60, 20
    r.tiles = [[S.FLOOR] * 60 for _ in range(20)]
    r.rooms = []
    p = S.make_player("h", "Herói", "warrior", 0)
    p.update(alive=True, hp=20, max_hp=20, pos=[2, 2], test_hero=True)
    r.players["h"] = p
    r.monsters = {}
    for mid, pos in ((1, [4, 2]), (2, [55, 18])):
        d = deepcopy(next(x for x in S.MONSTER_DEFS if x["type"] == "goblin_combatente"))
        m = S.make_monster(d, {"id": mid, "cx": pos[0], "cy": pos[1]})
        m.update(id=mid, pos=pos, alertado=True)
        r.monsters[mid] = m
    return r


def ids(fila):
    return [e["id"] for e in fila]


class FilaEngajadosTests(unittest.TestCase):
    def test_monstro_longe_fica_fora(self):
        r = sala()
        self.assertEqual(sorted(map(str, ids(r._teste_combate_fila(1)))), ["1", "h"])

    def test_monstro_entra_quando_heroi_chega_perto(self):
        r = sala()
        r._teste_combate_fila(1)
        r.players["h"]["pos"] = [53, 18]
        self.assertIn(2, ids(r._teste_combate_fila(2)))

    def test_engajado_continua_na_fila_mesmo_longe(self):
        r = sala()
        r._teste_combate_fila(1)
        r.players["h"]["pos"] = [40, 10]
        r.monsters[1]["pos"] = [10, 2]
        self.assertIn(1, ids(r._teste_combate_fila(2)))

    def test_monstro_ferido_entra(self):
        r = sala()
        r.monsters[2]["hp"] = r.monsters[2]["max_hp"] - 1
        self.assertIn(2, ids(r._teste_combate_fila(1)))

    def test_mesma_sala_entra(self):
        r = sala()
        r.rooms = [{"id": 7, "x": 0, "y": 0, "w": 60, "h": 20}]
        r.monsters[2]["room_id"] = 7
        self.assertIn(2, ids(r._teste_combate_fila(1)))


if __name__ == "__main__":
    unittest.main(verbosity=2)
