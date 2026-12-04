"""Fila de iniciativa conduzida pelo Mestre: adiar, pular, agrupar, esconder (jogo real e mesa).
Roda da raiz: python -X utf8 tools/test_mestre_fila.py"""
import asyncio, os, sys, unittest
from copy import deepcopy

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, RAIZ)
import server as S


def sala(mesa=False):
    r = S.GameRoom("FIL")
    r.players["p0"] = S.make_player("p0", "H0", "warrior", 0)
    r.host_pid = "p0"; r.phase = "playing"; r.master_pid = "mestre"; r.test_mode = mesa
    erros = []

    async def nada(*a, **k): pass

    async def enviar(pid, msg):
        if msg.get("type") == "error":
            erros.append(msg["msg"])
    r.send_to = enviar; r.broadcast = nada; r.push_state = nada; r.gm_say = nada
    r.players["p0"].update(alive=True, connected=True, hp=50, max_hp=50, pos=[1, 1])
    r.monsters = {}
    tipos = ["goblin_combatente", "goblin_combatente", "orc", "goblin_combatente"]
    for i, t in enumerate(tipos):
        d = deepcopy(next(x for x in S.MONSTER_DEFS if x["type"] == t))
        m = S.make_monster(d, {"id": 100 + i, "cx": 5 + i, "cy": 5})
        m["id"] = 100 + i
        r.monsters[m["id"]] = m
    ordem = [{"kind": "player", "id": "p0"}] + [{"kind": "monster", "id": 100 + i} for i in range(4)]
    if mesa:
        r.test_combat = {"active": True, "round": 1, "index": 0, "queue": [
            {"kind": "hero", "id": "p0"}] + ordem[1:]}
        r.players["p0"]["test_hero"] = True
    else:
        r.initiative_active = True; r.initiative_order = ordem; r.initiative_index = 0
        r._intro_masmorra_bloqueada = lambda: False
    return r, erros


def fila(r):
    f = r.test_combat["queue"] if r.test_mode else r.initiative_order
    return [e["id"] for e in f]


def rodar(c): return asyncio.run(c)


class FilaTests(unittest.TestCase):
    def cada(self):
        for mesa in (False, True):
            yield sala(mesa)

    def test_adiar_manda_para_o_fim(self):
        for r, er in self.cada():
            rodar(r.handle_mestre_fila("mestre", "adiar", 101))
            self.assertEqual(fila(r), ["p0", 100, 102, 103, 101], er)

    def test_pular_tira_da_rodada(self):
        for r, er in self.cada():
            rodar(r.handle_mestre_fila("mestre", "pular", 102))
            self.assertEqual(fila(r), ["p0", 100, 101, 103], er)

    def test_agrupar_junta_os_do_mesmo_tipo(self):
        for r, er in self.cada():
            rodar(r.handle_mestre_fila("mestre", "agrupar", 100))
            self.assertEqual(fila(r), ["p0", 100, 101, 103, 102], er)

    def test_agrupar_sem_iguais_recusa(self):
        for r, er in self.cada():
            rodar(r.handle_mestre_fila("mestre", "agrupar", 102))
            self.assertEqual(fila(r), ["p0", 100, 101, 102, 103])
            self.assertTrue(er)

    def test_so_o_mestre(self):
        for r, er in self.cada():
            rodar(r.handle_mestre_fila("p0", "adiar", 101))
            self.assertEqual(fila(r), ["p0", 100, 101, 102, 103]); self.assertTrue(er)

    def test_quem_ja_agiu_ou_esta_agindo_nao_mexe(self):
        for r, er in self.cada():
            if r.test_mode: r.test_combat["index"] = 2
            else: r.initiative_index = 2
            antes = fila(r)
            for acao in ("adiar", "pular", "agrupar"):
                rodar(r.handle_mestre_fila("mestre", acao, 100))   # ja agiu
                rodar(r.handle_mestre_fila("mestre", acao, 101))   # esta agindo
            self.assertEqual(fila(r), antes); self.assertEqual(len(er), 6)

    def test_ultimo_nao_adia(self):
        for r, er in self.cada():
            rodar(r.handle_mestre_fila("mestre", "adiar", 103))
            self.assertEqual(fila(r)[-1], 103); self.assertTrue(er)

    def test_esconder_alterna_e_nao_mexe_na_fila(self):
        for r, er in self.cada():
            rodar(r.handle_mestre_fila("mestre", "esconder", 100))
            self.assertTrue(r.monsters[100]["fila_oculta"])
            rodar(r.handle_mestre_fila("mestre", "esconder", 100))
            self.assertFalse(r.monsters[100]["fila_oculta"])
            self.assertEqual(fila(r), ["p0", 100, 101, 102, 103])

    def test_monstro_morto_recusa(self):
        for r, er in self.cada():
            r.monsters[102]["hp"] = 0
            rodar(r.handle_mestre_fila("mestre", "pular", 102))
            self.assertTrue(er)


if __name__ == "__main__":
    unittest.main(verbosity=1)
