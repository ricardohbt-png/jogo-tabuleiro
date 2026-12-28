"""As melhorias das três habilidades do Guerreiro são "II", e o Golpe inicial diz ×1,5.
Roda da raiz: python -X utf8 tools/test_guerreiro_nomes_ii.py"""
import os, sys, unittest
RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, RAIZ)
import server as S


class Nomes(unittest.TestCase):
    def test_nomes_no_catalogo(self):
        nomes = {i: S.GUILD_CATALOG[i]["nome"] for i in
                 ("guerreiro_mira_3", "guerreiro_golpe_3", "guerreiro_furia_3")}
        self.assertEqual(nomes, {"guerreiro_mira_3": "Mira Certeira II",
                                 "guerreiro_golpe_3": "Golpe Devastador II",
                                 "guerreiro_furia_3": "Fúria Berserker II"})

    def test_descricao_do_golpe_inicial(self):
        desc = next(s for s in S.CLASSES["warrior"]["skills"] if s["id"] == "golpe_devastador")["description"]
        self.assertIn("1,5", desc)
        self.assertNotIn("Dobra", desc)

    def test_nenhum_texto_do_jogo_cita_o_III_antigo(self):
        import re
        velho = re.compile(r"(Mira Certeira|Golpe Devastador|Fúria Berserker|Sure Aim|Devastating Strike|Berserker Rage|Berserker Fury) III")
        for arq in ("server.py", "game.js", "src/lang/catalogo.js", "src/lang/erros.js",
                    "src/lang/interface.js", "src/lang/monstros.js", "tools/editor_catalog.js"):
            texto = open(os.path.join(RAIZ, arq), encoding="utf-8").read()
            self.assertEqual(velho.findall(texto), [], arq)


if __name__ == "__main__":
    unittest.main()
