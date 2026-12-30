"""Armadilhas sorteadas na entrada da masmorra: modos, jogo salvo, sincronização."""
import asyncio
import os
import sys
import unittest
from copy import deepcopy

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import server as S  # noqa: E402


def masmorra(receita={"chao": 4, "protecao": 2}, tesouro=None):
    tiles = [[0] * 16] + [[0] + [1] * 14 + [0] for _ in range(6)] + [[0] * 16]
    d = {"schema_version": 1, "id": "teste_arm", "name": "t", "grid": {"w": 16, "h": 8}, "tiles": tiles,
         "entrance": {"x": 1, "y": 1}, "rooms": [{"id": 0, "x": 1, "y": 1, "w": 14, "h": 6, "role": "entrance"}],
         "monsters": [], "chests": [{"pos": [14, 6], "gold": 5, "items": []}],
         "decorations": [{"id": "b1", "type": "barril", "pos": [14, 1], "facing": [0, 1],
                          "loot": {"gold": 2, "items": []}}]}
    if receita:
        d["armadilhas_sorteadas"] = dict(receita)
    if tesouro:
        d["tesouro"] = tesouro
    return d


def sala(planos=None):
    r = S.GameRoom("ARM")
    r.players["p0"] = S.make_player("p0", "Heroi", "rogue", 0)
    r.host_pid = "p0"
    r.phase = "playing"
    r.selected_dungeon = "teste_arm.json"
    r._tesouro_semente = lambda: "sg_teste:1"
    if planos is not None:
        r.armadilhas_planos = deepcopy(planos)
    return r


def entrar(r, defn):
    r.load_authored_dungeon(r._armadilhas_preparar(r._tesouro_preparar(defn)))
    r.dungeon_def = defn


def retrato(r):
    chao = sorted((tuple(a["pos"]), a["tipo"]) for a in r.armadilhas)
    baus = sorted((tuple(c["pos"]), c["trap"]["tipo"]) for c in r.chests.values() if c.get("trap"))
    objs = sorted((d["id"], d["trap"]["tipo"]) for d in r.decorations if d.get("trap"))
    return chao, baus, objs


class Tests(unittest.TestCase):
    def test_sem_receita_masmorra_identica(self):
        d = masmorra(None)
        r = sala()
        self.assertIs(r._armadilhas_preparar(d), d)
        self.assertEqual(r.armadilhas_planos, {})

    def test_validar_recusa_receita_ruim(self):
        self.assertTrue(S.validar_dungeon(masmorra())[0], S.validar_dungeon(masmorra())[1])
        ok, msg = S.validar_dungeon(masmorra({"chao": 99}))
        self.assertFalse(ok)
        self.assertIn("armadilhas_sorteadas", msg)

    def test_coloca_no_chao_no_bau_e_no_objeto(self):
        r = sala()
        entrar(r, masmorra())
        chao, baus, objs = retrato(r)
        self.assertEqual((len(chao), len(baus), len(objs)), (4, 1, 1))
        self.assertFalse(any(a["visivel"] for a in r.armadilhas))

    def test_modo_grupo_repete_os_lugares(self):
        r = sala()
        entrar(r, masmorra())
        r2 = sala(r.armadilhas_planos)
        entrar(r2, masmorra())
        self.assertEqual(retrato(r2), retrato(r))

    def test_modo_sempre_muda_e_nao_salva(self):
        vistos = set()
        for _ in range(6):
            r = sala()
            entrar(r, masmorra({"chao": 4, "modo": "sempre"}))
            vistos.add(tuple(retrato(r)[0]))
            self.assertEqual(r.armadilhas_planos, {})
        self.assertGreater(len(vistos), 1)

    def test_desarmada_ou_consumida_nao_volta_no_modo_grupo(self):
        r = sala()
        entrar(r, masmorra())
        fora = r.armadilhas.pop(0)
        next(c for c in r.chests.values() if c.get("trap"))["trap_disarmed"] = True
        next(d for d in r.decorations if d.get("trap"))["trap_triggered"] = True
        r._armadilhas_sincronizar()
        r2 = sala(r.armadilhas_planos)
        entrar(r2, masmorra())
        chao, baus, objs = retrato(r2)
        self.assertEqual((len(chao), baus, objs), (3, [], []))
        self.assertNotIn(tuple(fora["pos"]), [c[0] for c in chao])

    def test_outro_mapa_carregado_nao_apaga_o_plano(self):
        r = sala()
        entrar(r, masmorra())
        antes = deepcopy(r.armadilhas_planos)
        r.selected_dungeon, r.armadilhas, r.chests = "outra.json", [], {}
        r._armadilhas_sincronizar()
        self.assertEqual(r.armadilhas_planos, antes)

    def test_roda_depois_do_tesouro(self):
        d = masmorra({"protecao": 5}, tesouro={"achados": 2})
        d["chests"].append({"pos": [1, 6]})
        r = sala()
        entrar(r, d)
        cheios = [c for c in r.chests.values() if c["items"] or c["gold"]]
        self.assertTrue(cheios and all(c.get("trap") for c in cheios))

    def test_campos_salvos(self):
        self.assertEqual(S.FOTO_SALA_CATEGORIAS["armadilhas_planos"], "jogo_salvo")
        self.assertEqual(S.FOTO_SALA_CATEGORIAS["armadilhas_aplicadas"], "foto")
        self.assertIn("armadilhas_planos", S.CAMPOS_DO_PONTO)

    def test_entrada_real_da_masmorra_sorteia(self):
        r = sala()
        r.phase = "city"
        r.mode, r.dungeon_def = "authored", masmorra()
        r.dungeon_generated = False
        asyncio.run(r.enter_dungeon("p0"))
        self.assertEqual(len(r.armadilhas), 4)
        self.assertNotIn("traps", r.dungeon_def)


class PreviaTests(unittest.TestCase):
    def test_previa_devolve_o_plano_sem_alterar_a_definicao(self):
        d = masmorra(None)
        original = deepcopy(d)
        ok, r = S._previa_armadilhas({"defn": d, "receita": {"chao": 3, "protecao": 3}})
        self.assertTrue(ok, r)
        self.assertEqual(d, original)
        self.assertEqual(r["resumo"]["baus"] + r["resumo"]["objetos"], 2)
        self.assertEqual(r["resumo"]["chao"], len(r["plano"]["chao"]))
        self.assertEqual(r["resumo"]["chao"] + r["resumo"]["sobra"], 4)      # 3 + 1 que faltou proteger
        self.assertEqual(sum(r["resumo"]["por_categoria"].values()), r["resumo"]["chao"])

    def test_previa_recusa_receita_ruim_vazia_e_mapa_incompleto(self):
        for msg in ({"defn": masmorra(None), "receita": {"chao": 99}},
                    {"defn": masmorra(None), "receita": {}},
                    {"receita": {"chao": 1}},
                    {"defn": {"tiles": "x"}, "receita": {"chao": 1}}):
            ok, erro = S._previa_armadilhas(msg)
            self.assertFalse(ok, msg)
            self.assertIsInstance(erro, str)


if __name__ == "__main__":
    unittest.main(verbosity=1)
