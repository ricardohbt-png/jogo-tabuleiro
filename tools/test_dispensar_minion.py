"""Dispensar um minion pela ficha: some sem morrer, libera slots e não gasta ação.
Roda da raiz: python -X utf8 tools/test_dispensar_minion.py"""
import asyncio, os, sys, unittest
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import server as S


def servo(i, **extra):
    return {"id": i, "nome": i, "owner": "p0", "vida_atual": 8, "vida_max": 8, "pos": [3, 4],
            "slots": 1, "movimento": 3, "moves_left": 3, "acted": False, **extra}


def sala(servos):
    r = S.GameRoom("DISP")
    p = S.make_player("p0", "Pedro", "mage", 0)
    p.update(pos=[3, 3], alive=True, animados=servos)
    r.players = {"p0": p}
    r.phase = "playing"
    r.tiles = [[S.FLOOR] * 10 for _ in range(10)]
    r.enviados, r.publicados, r.fins = [], [], []
    async def nada(*a, **k): pass
    async def send_to(pid, msg, *a, **k): r.enviados.append(msg)
    async def broadcast(msg, *a, **k): r.publicados.append(msg)
    async def end_turn(pid, *a, **k): r.fins.append(pid)
    r.send_to = send_to; r.broadcast = broadcast; r.gm_say = nada; r.push_state = nada
    r.handle_end_turn = end_turn
    r._is_turn = lambda pid: r.animados_phase_pid != pid
    r._intro_masmorra_bloqueada = lambda: False
    return r


def janela(r):
    r.animados_phase_pid = "p0"
    r.animados_order = [a["id"] for a in r.players["p0"]["animados"]]
    r.animados_done = set(); r.prisioneiros_done = set()


def dispensar(r, aid):
    asyncio.run(r.handle_dispensar_animado("p0", aid))


def ids(r):
    return [a["id"] for a in r.players["p0"]["animados"]]


class DispensarTests(unittest.TestCase):
    def test_na_vez_do_dono_remove_sem_gastar_nada(self):
        r = sala([servo("a"), servo("b")])
        p = r.players["p0"]; antes = (p["fome"], p["sede"], p["action_done"], p["bonus_action_used"])
        dispensar(r, "a")
        self.assertEqual(ids(r), ["b"])
        self.assertEqual((p["fome"], p["sede"], p["action_done"], p["bonus_action_used"]), antes)
        po = [m for m in r.publicados if m.get("type") == "servos_viram_po"]
        self.assertEqual(po, [{"type": "servos_viram_po", "owner": "p0", "posicoes": [[3, 4]]}])

    def test_elemental_de_fogo_nao_explode(self):
        r = sala([servo("f", especial="explosao_6d6", tipo="elemental")])
        dispensar(r, "f")
        self.assertEqual(ids(r), [])
        self.assertFalse([m for m in r.publicados if m.get("type") in ("explosion_area", "dice_roll")])
        self.assertEqual(r.players["p0"]["hp"], r.players["p0"]["max_hp"])

    def test_dispensar_o_da_vez_passa_para_o_proximo(self):
        r = sala([servo("a"), servo("b")]); janela(r)
        dispensar(r, "a")
        self.assertEqual(r._animados_atual("p0"), "b")
        self.assertEqual(r.fins, [])

    def test_dispensar_o_ultimo_da_janela_encerra_o_turno(self):
        r = sala([servo("a")]); janela(r)
        dispensar(r, "a")
        self.assertEqual(r.fins, ["p0"])

    def test_dispensar_quem_ainda_nao_agiu_nao_mexe_na_vez(self):
        r = sala([servo("a"), servo("b")]); janela(r)
        dispensar(r, "b")
        self.assertEqual(r._animados_atual("p0"), "a")
        self.assertEqual(r.fins, [])

    def test_solta_quem_o_minion_segurava(self):
        r = sala([servo("a")])
        r.monsters = {"m": {"id": "m", "name": "Rato", "hp": 5, "pos": [3, 5],
                            "preso": True, "preso_por": "a"}}
        dispensar(r, "a")
        self.assertFalse(r.monsters["m"].get("preso"))

    def test_recusas(self):
        for preparar, aid in ((lambda r: None, "x"),
                              (lambda r: r.players["p0"]["animados"][0].update(dominado_por_monstro=True), "a"),
                              (lambda r: setattr(r, "_is_turn", lambda pid: False), "a")):
            r = sala([servo("a")]); preparar(r)
            dispensar(r, aid)
            self.assertEqual(ids(r), ["a"], aid)


if __name__ == "__main__":
    unittest.main()
