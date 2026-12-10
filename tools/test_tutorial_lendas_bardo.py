"""Fatia 24: lição final do Bardo, Conhecimento das Lendas (clique direito mostra a ficha).

Handlers reais (handle_inspect_monster) sobre o mapa real do Campo de Treinamento."""
import sys
import unittest
from pathlib import Path

RAIZ = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(RAIZ)); sys.path.insert(0, str(RAIZ / "tools"))
import server as S
from test_tutorial_salas import room, lesson, D

LICAO = "treino_lendas"
PALHA = [13, 26]


def bard_falas():
    return [f for f in D["falas"] if f.get("classe") == "bard" and f.get("ordem") is not None]


def palha_da_sala(r):
    return next(m for m in r.monsters.values()
                if m.get("type") == "boneco_palha" and m.get("room_id") == 43)


class MapaETrilhaTests(unittest.TestCase):
    def test_lendas_vem_antes_da_volta_e_depois_de_provocar(self):
        por = {f["id"]: f["ordem"] for f in bard_falas()}
        ordens = list(por.values())
        self.assertEqual(len(ordens), len(set(ordens)))
        self.assertEqual(por["volta_bard"], por[LICAO] + 1)
        self.assertEqual(por[LICAO], por["treino_provocar"] + 1)

    def test_tarefa_e_sala_exclusiva(self):
        f = next(f for f in D["falas"] if f["id"] == LICAO)
        self.assertEqual(f["classe"], "bard")
        self.assertTrue(f["sala_exclusiva"])
        self.assertEqual(f["tarefa"]["tipo"], "inspecionar_monstro")
        self.assertEqual(f["tarefa"]["alvo"], "boneco_palha")

    def test_boneco_palha_na_sala_43_em_chao_livre(self):
        sala = next(r for r in D["rooms"] if r["id"] == 43)
        m = next(m for m in D["monsters"] if m["type"] == "boneco_palha" and m["room_id"] == 43)
        self.assertEqual(m["pos"], PALHA)
        self.assertTrue(sala["x"] <= PALHA[0] < sala["x"] + sala["w"] and sala["y"] <= PALHA[1] < sala["y"] + sala["h"])
        self.assertNotEqual(D["tiles"][PALHA[1]][PALHA[0]], S.WALL)
        ocupadas = [c["pos"] for c in D["chests"]] + [d["pos"] for d in D["decorations"]] + \
                   [o["pos"] for o in D["monsters"] if o is not m]
        self.assertNotIn(PALHA, ocupadas)

    def test_mapa_continua_valido(self):
        self.assertEqual(S.validar_dungeon(D), (True, "ok"))

    def test_verbo_novo_existe(self):
        self.assertIn("inspecionar_monstro", S.LICAO_VERBOS)


class FluxoTests(unittest.IsolatedAsyncioTestCase):
    async def test_inspecionar_o_boneco_conclui_a_lição(self):
        r, p = room("bard")
        await lesson(r, p, LICAO, [11, 23])
        m = palha_da_sala(r)
        self.assertTrue(m.get("training_target"))
        r.messages.clear()
        await r.handle_inspect_monster(p["id"], m["id"])
        ficha = [x for x in r.messages if x.get("type") == "monster_knowledge_state"]
        self.assertEqual(ficha[0]["level"], 3)
        self.assertEqual(ficha[0]["knowledge_source"], "bard")
        self.assertIn(LICAO, p["licoes_feitas"])
        self.assertEqual(p["licao_atual"], "volta_bard")

    async def test_inspecionar_o_outro_boneco_nao_conclui(self):
        r, p = room("bard")
        await lesson(r, p, LICAO, [11, 23])
        outro = next(m for m in r.monsters.values() if m.get("type") == "boneco_treino" and m.get("room_id") == 43)
        await r.handle_inspect_monster(p["id"], outro["id"])
        self.assertNotIn(LICAO, p["licoes_feitas"])
        self.assertEqual(p["licao_atual"], LICAO)

    async def test_fora_da_licao_inspecionar_nao_muda_nada(self):
        r, p = room("bard")
        await lesson(r, p, "treino_provocar", [11, 23])
        m = palha_da_sala(r)
        await r.handle_inspect_monster(p["id"], m["id"])
        self.assertEqual(p["licao_atual"], "treino_provocar")
        self.assertNotIn(LICAO, p["licoes_feitas"])

    def test_palha_tem_fraqueza_a_fogo(self):
        r, p = room("bard")
        m = palha_da_sala(r)
        self.assertTrue(any(w.get("type") == S.DMG_FIRE and w.get("multiplier") == 2
                            for w in m.get("weaknesses", [])))


if __name__ == "__main__":
    unittest.main()
