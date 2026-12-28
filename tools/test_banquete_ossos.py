"""Banquete de Ossos: o mago desfaz um morto-vivo e os PV dele curam os outros.
Roda da raiz: python -X utf8 tools/test_banquete_ossos.py"""
import asyncio, os, sys, unittest
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import server as S

ESPEC = "mago_banquete_ossos"


def run(c):
    return asyncio.run(c)


def servo(sid, vida, vmax, **extra):
    return {"id": sid, "owner": "m", "nome": sid, "name": sid, "pos": [1, int(sid[-1])],
            "vida_atual": vida, "vida_max": vmax, "slots": 1, **extra}


class Banquete(unittest.TestCase):
    def setUp(self):
        r = self.r = S.GameRoom("BANQ")
        r.erros = []; r.msgs = []
        async def nada(*a, **k): pass
        async def send_to(pid, m, *a, **k):
            if isinstance(m, dict) and m.get("type") == "error": r.erros.append(str(m.get("msg")))
        async def broadcast(m, *a, **k): r.msgs.append(m)
        r.gm_say = nada; r.push_state = nada; r.send_to = send_to; r.broadcast = broadcast
        r.phase = "playing"
        p = self.p = S.make_player("m", "Pedro", "mage", 0)
        p.update(pos=[5, 5], alive=True, level=5)
        p["guild_owned"] = {"tecnicas": [], "especializacoes": [ESPEC]}
        r.players = {"m": p}
        r._is_turn = lambda pid: True
        p["animados"] = [servo("s1", 10, 10), servo("s2", 2, 10), servo("s3", 7, 10)]

    def comer(self, sid):
        run(self.r.handle_banquete_ossos("m", sid))

    def vidas(self):
        return {a["id"]: a["vida_atual"] for a in self.p["animados"]}

    def test_catalogo(self):
        i = S.GUILD_CATALOG[ESPEC]
        self.assertEqual((i["classe"], i["preco"], i["requer"]), ("mage", 250, "mago_reviver_2"))

    def test_reparte_comecando_pelo_mais_ferido_e_gasta_a_acao_bonus(self):
        self.comer("s1")
        self.assertEqual(self.vidas(), {"s2": 10, "s3": 9}, self.r.erros)
        self.assertTrue(self.p["bonus_action_used"])
        self.assertFalse(self.p.get("action_done"))

    def test_animacao_leva_origem_e_quanto_cada_um_curou(self):
        self.comer("s1")
        m = next(m for m in self.r.msgs if m.get("spell_id") == "banquete_ossos")
        self.assertEqual((m["origin"], [(t["id"], t["amount"]) for t in m["targets"]]),
                         ([1, 1], [("s2", 8), ("s3", 2)]))
        self.assertFalse([m for m in self.r.msgs if m.get("type") in ("servos_viram_po", "explosion_area")])

    def test_temporario_entrega_so_metade(self):
        self.p["animados"] = [servo("s1", 9, 9, erguido_rodadas=3), servo("s2", 1, 20)]
        self.comer("s1")
        self.assertEqual(self.vidas(), {"s2": 5}, self.r.erros)

    def test_recusas_nao_gastam_nada(self):
        def recusa(sid):
            antes = self.vidas(); self.r.erros.clear()
            self.comer(sid)
            self.assertTrue(self.r.erros, sid)
            self.assertEqual(self.vidas(), antes)
            self.assertFalse(self.p.get("bonus_action_used") and sid != "usada")
        recusa("nao_existe")
        self.p["animados"] = [servo("s1", 10, 10), servo("s2", 10, 10)]
        recusa("s1")                                   # ninguém ferido
        self.p["animados"] = [servo("s1", 3, 10)]
        recusa("s1")                                   # o único ferido é o consumido
        self.p["animados"] = [servo("s1", 5, 10, summoned_elemental=True, tipo="elemental"), servo("s2", 1, 10)]
        recusa("s1")                                   # elemental não entra
        self.p["animados"] = [servo("s1", 10, 10), servo("s2", 1, 10)]
        self.p["guild_owned"]["especializacoes"] = []
        recusa("s1")

    def test_acao_bonus_ja_usada(self):
        self.p["bonus_action_used"] = True
        self.comer("s1")
        self.assertTrue(self.r.erros)
        self.assertEqual(len(self.p["animados"]), 3)


if __name__ == "__main__":
    unittest.main()
