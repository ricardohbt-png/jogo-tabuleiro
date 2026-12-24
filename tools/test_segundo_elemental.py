"""Especialização "Segundo Elemental" do clérigo (Guilda).
Roda da raiz: python -X utf8 tools/test_segundo_elemental.py"""
import os, sys, unittest
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import server as S
from test_elementais import run, sala, conjurar, abrir_janela_de_novo

ESPEC = "clerigo_elemental_2"


def com_espec(tipo="fogo"):
    r, p, a, alvo = sala(tipo)
    p["guild_owned"] = {"tecnicas": [], "especializacoes": [ESPEC]}
    return r, p, a, alvo


def tipos(p):
    return sorted(a["tipo_elemental"] for a in p["animados"] if a.get("summoned_elemental"))


def preparar_magia(r, p):
    p["magias_conhecidas"] = ["conjurar_elemental"]
    p.update(fome=50, sede=50, action_done=False)
    r._is_turn = lambda pid: True


def lancar(r, p, tipo, **extra):
    run(r.handle_magia("c", {"magia_id": "conjurar_elemental", "tipo_elemental": tipo, **extra}))


class Catalogo(unittest.TestCase):
    def test_entrada_na_guilda(self):
        i = S.GUILD_CATALOG[ESPEC]
        self.assertEqual((i["categoria"], i["classe"], i["preco"], i["nivel_min"]),
                         ("especializacao", "cleric", 350, 5))

    def _comprar(self, nivel):
        r, p, a, alvo = sala("fogo")
        r.phase = "city"
        r._persistir_guilda = lambda p: None
        async def nada(*a, **k): pass
        r.push_state_or_city = nada
        p.update(level=nivel, gold=1000)
        run(r.handle_guild_buy("c", ESPEC))
        return r, p

    def test_compra_exige_nivel_5(self):
        r, p = self._comprar(4)
        self.assertNotIn(ESPEC, p["guild_owned"]["especializacoes"])
        self.assertEqual(p["gold"], 1000)
        self.assertTrue(r.erros)

    def test_compra_no_nivel_5(self):
        r, p = self._comprar(5)
        self.assertIn(ESPEC, p["guild_owned"]["especializacoes"])
        self.assertEqual(p["gold"], 650)


class Conjurar(unittest.TestCase):
    def test_dois_tipos_diferentes(self):
        r, p, a, alvo = com_espec("fogo")
        conjurar(r, "agua")
        self.assertEqual(tipos(p), ["agua", "fogo"])
        x, y = [e["pos"] for e in p["animados"]]
        self.assertNotEqual(x, y)

    def test_mesmo_tipo_substitui(self):
        r, p, a, alvo = com_espec("fogo")
        conjurar(r, "agua")
        conjurar(r, "fogo")
        self.assertEqual(tipos(p), ["agua", "fogo"])
        self.assertNotIn(a["id"], [e["id"] for e in p["animados"]])

    def test_terceiro_dispensa_o_escolhido(self):
        r, p, a, alvo = com_espec("fogo")
        conjurar(r, "agua")
        preparar_magia(r, p)
        agua = next(e for e in p["animados"] if e["tipo_elemental"] == "agua")
        lancar(r, p, "gelo", dispensar_id=agua["id"])
        self.assertEqual(tipos(p), ["fogo", "gelo"])

    def test_terceiro_sem_escolha_recusa_sem_cobrar(self):
        r, p, a, alvo = com_espec("fogo")
        conjurar(r, "agua")
        preparar_magia(r, p)
        antes = (p["fome"], p["sede"], r._slots_disponiveis(p, "terceiro"))
        for extra in ({}, {"dispensar_id": "outro"}):
            r.erros.clear()
            lancar(r, p, "gelo", **extra)
            self.assertTrue(r.erros)
        self.assertEqual(tipos(p), ["agua", "fogo"])
        self.assertEqual((p["fome"], p["sede"], r._slots_disponiveis(p, "terceiro")), antes)
        self.assertFalse(p["action_done"])

    def test_cada_conjuracao_gasta_um_espaco_de_terceiro_circulo(self):
        r, p, a, alvo = com_espec("fogo")
        preparar_magia(r, p)
        lancar(r, p, "agua")
        self.assertEqual(r._slots_disponiveis(p, "terceiro"), 0)
        self.assertEqual(tipos(p), ["agua", "fogo"])

    def test_sem_especializacao_continua_um(self):
        r, p, a, alvo = sala("fogo")
        conjurar(r, "agua")
        self.assertEqual(tipos(p), ["agua"])


class Manutencao(unittest.TestCase):
    def _custo(self, r, p):
        p.update(fome=50, sede=50)
        r._processar_manutencao_richard = r._processar_manutencao_richard
        abrir_janela_de_novo(r)
        return 50 - p["fome"], 50 - p["sede"]

    def test_um_elemental_custa_1(self):
        r, p, a, alvo = com_espec("fogo")
        self.assertEqual(r._unidades_manutencao_animados(p["animados"]), 1)

    def test_dois_custam_2_cada(self):
        r, p, a, alvo = com_espec("fogo")
        conjurar(r, "agua")
        self.assertEqual(r._unidades_manutencao_animados(p["animados"]), 4)

    def test_janela_cobra_4_de_fome_e_sede(self):
        r, p, a, alvo = sala("fogo")
        um = self._custo(r, p)
        r, p, a, alvo = com_espec("fogo")
        conjurar(r, "agua")
        dois = self._custo(r, p)
        self.assertEqual((dois[0] - um[0], dois[1] - um[1]), (3, 3))


if __name__ == "__main__":
    unittest.main()
