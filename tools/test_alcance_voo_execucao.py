"""A altura de uma criatura voadora consome alcance do ataque à distância também NA EXECUÇÃO.
Antes, `_alvo_no_alcance_arma` (validador/prévia/reações) descontava a altura do alvo, mas o
ataque real (`handle_attack_impl`, mão secundária, Disparo Duplo, besta repetidora e gancho)
não: um arco de alcance 10 atirava em quem voava a altura 2 a 10 casas (limite real: 9).
Roda da raiz: python -X utf8 tools/test_alcance_voo_execucao.py"""
import os, sys, unittest
from copy import deepcopy
from unittest.mock import patch
RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, RAIZ)
import server as S


class Voo(unittest.IsolatedAsyncioTestCase):
    def setUp(self):
        r = self.room = S.GameRoom("VOO"); r.phase = "playing"; r.round_num = 3
        r.tiles = [[S.FLOOR] * S.MAP_W for _ in range(S.MAP_H)]
        self.erros = []

        async def nada(*a, **k): pass

        async def captura(pid, msg):
            if isinstance(msg, dict) and msg.get("type") == "error":
                self.erros.append(str(msg.get("msg")))
        r.push_state = r.broadcast_city_state = r.gm_say = r.broadcast = nada
        r.send_to = captura; r._is_turn = lambda pid: True
        r._tem_linha_de_visao = lambda *a, **k: True
        r._apply_damage_types = lambda dmg, *a, **k: dmg
        d = next(m for m in S.MONSTER_DEFS if m["type"] == "urso_negro")
        self.alvo = S.make_monster(d, {"id": 1, "cx": 8, "cy": 5})
        self.alvo.update(pos=[8, 5], hp=5000, max_hp=5000, ac=10)
        r.monsters = {self.alvo["id"]: self.alvo}

    def heroi(self, arma_id):
        p = S.make_player("h", "h", "warrior", 0)
        p.update(pos=[5, 5], action_done=False, bonus_action_used=False, fome=80, sede=80,
                 connected=True, alive=True)
        p["bag"] = []
        arma = deepcopy(next(i for i in S.SHOP_WEAPONS if i["id"] == arma_id))
        p["gear"]["weapon"] = arma
        self.room._sincronizar_arma_de_combate(p, arma)
        self.room.players["h"] = p; self.room.connections["h"] = object()
        return p

    async def atirar(self, p, dist, altura):
        self.alvo.update(pos=[5 + dist, 5], altura=altura, hp=5000)
        p["action_done"] = False; self.erros.clear()
        with patch.object(S, "d20_attack", return_value=(True, 12, 20, False)), \
                patch.object(S, "roll_dice", return_value=4):
            await self.room.handle_attack("h", self.alvo["id"])
        return self.alvo["hp"] < 5000

    async def test_arco_respeita_a_altura_do_alvo(self):
        f = deepcopy(next(i for i in S.SHOP_AMMO if i["id"] == "flechas"))
        f.update(effect="ammo", ammo_count=10, item_slot="bag")
        for altura, dist, atira in ((0, 10, True), (2, 10, False), (2, 9, True), (4, 9, False), (4, 8, True)):
            p = self.heroi("longbow"); p["gear"]["off_hand"] = deepcopy(f)
            self.assertEqual(await self.atirar(p, dist, altura), atira, (altura, dist))
            self.assertEqual(atira, self.room._alvo_no_alcance_arma(p, self.alvo),
                             "a execução concorda com o validador")
            if not atira:
                self.assertTrue(any("alcance" in e for e in self.erros), self.erros)

    async def test_gancho_respeita_a_altura_do_alvo(self):
        p = self.heroi("gancho_corrente")
        self.alvo.update(pos=[8, 5], altura=0)
        self.assertTrue(self.room._alvo_no_alcance_arma(p, self.alvo))          # 3 casas, no chão
        self.alvo.update(pos=[8, 5], altura=2)
        self.assertFalse(self.room._alvo_no_alcance_arma(p, self.alvo))         # +1 casa de altura
        self.assertFalse(await self.atirar(p, 3, 2))


if __name__ == "__main__":
    unittest.main()
