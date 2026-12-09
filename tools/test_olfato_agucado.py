"""Olfato Aguçado / Faro Implacável (2026-12-09): a criatura acha e ataca o herói
oculto (Invisibilidade, Esconder nas Sombras, Vela); um monstro comum não.
Roda a IA real (gm_phase). Roda da raiz: python -X utf8 tools/test_olfato_agucado.py"""
import asyncio
import os
import sys
import unittest

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, RAIZ)
import server as S

FAREJADORES = ["lobo_cinzento", "lobo_cinzento_customizado", "lobisomem", "lobisomem_alfa",
               "rato_gigante", "minotauro", "minotauro_elite"]
OCULTOS = {"magia": {"invisivel_magico": True, "invisivel_magico_rodadas": 3},
           "sombras": {"invisivel_sombras": True},
           "vela": {"oculto_vela": True, "oculto_vela_rodadas": 2}}


def ataques_no_turno(tipo, estado):
    r = S.GameRoom("FARO")
    r.players["p0"] = S.make_player("p0", "H", "rogue", 0)
    r.host_pid = "p0"; r.phase = "playing"

    async def nada(*a, **k): pass
    r.send_to = nada; r.broadcast = nada; r.push_state = nada; r.push_state_or_city = nada; r.gm_say = nada
    r._checkpoint_savegame = lambda: None
    r.load_authored_dungeon(S.carregar_dungeon("elara_graciero_cais.json"))
    base = next(iter(r.monsters.values()))
    d = next(x for x in S.MONSTER_DEFS if x["type"] == tipo)
    m = S.make_monster(d, next(x for x in r.rooms if x["id"] == base["room_id"]))
    m["id"] = base["id"]; m["pos"] = [8, 6]; m["alertado"] = True
    r.monsters = {m["id"]: m}
    h = r.players["p0"]
    h.update(hp=999, max_hp=999, alive=True, connected=True, pos=[9, 6])
    h.update(estado)
    contagem = [0]
    original = r._execute_one_monster_attack

    async def contar(*a, **k):
        contagem[0] += 1
        return await original(*a, **k)
    r._execute_one_monster_attack = contar
    asyncio.run(r.gm_phase(m))
    return contagem[0]


class OlfatoTests(unittest.TestCase):
    def test_fichas_tem_a_habilidade(self):
        for tipo in FAREJADORES:
            d = next(x for x in S.MONSTER_DEFS if x["type"] == tipo)
            ids = {a.get("id") for a in d.get("special_abilities", [])}
            self.assertTrue(ids & {"olfato_agucado", "faro_implacavel_minotauro"}, tipo)

    def test_farejador_ataca_heroi_oculto(self):
        for tipo in FAREJADORES:
            for nome, estado in OCULTOS.items():
                with self.subTest(tipo=tipo, oculto=nome):
                    self.assertGreater(ataques_no_turno(tipo, estado), 0)

    def test_monstro_comum_nao_acha_heroi_oculto(self):
        for nome, estado in OCULTOS.items():
            with self.subTest(oculto=nome):
                self.assertEqual(ataques_no_turno("goblin_combatente", estado), 0)
        self.assertGreater(ataques_no_turno("goblin_combatente", {}), 0)


if __name__ == "__main__":
    unittest.main(verbosity=1)
