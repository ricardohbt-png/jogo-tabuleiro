"""rodar_testes mostra as linhas de falha mesmo quando ficam fora das linhas finais.
Roda da raiz: python -X utf8 tools/test_rodar_testes_falhas.py"""
import os
import sys
import unittest

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import rodar_testes as R


class LinhasDeFalhaTests(unittest.TestCase):
    def test_pega_falhas_que_ficam_fora_da_cauda(self):
        saida = "\n".join(["  ❌ cidade nova no payload"] + [f"  ✅ ok {i}" for i in range(40)]
                          + ["===== RESULTADO: 40 passaram, 1 falharam ====="])
        self.assertEqual(R.linhas_de_falha(saida, cauda=25), ["  ❌ cidade nova no payload"])

    def test_nao_repete_o_que_a_cauda_ja_mostra(self):
        saida = "  ✅ a\n  ❌ b\n=== 1 passaram, 1 falharam ==="
        self.assertEqual(R.linhas_de_falha(saida, cauda=25), [])

    def test_reconhece_os_formatos_dos_testes(self):
        saida = "\n".join(["  [FALHA] campo da senha", "FAIL: test_x (__main__.T.test_x)",
                           "AssertionError: 2 != 1", "Traceback (most recent call last):",
                           "  FALHOU  algo do node", "  ✅ passou"] + ["linha"] * 30)
        self.assertEqual(R.linhas_de_falha(saida, cauda=25),
                         ["  [FALHA] campo da senha", "FAIL: test_x (__main__.T.test_x)",
                          "AssertionError: 2 != 1", "Traceback (most recent call last):",
                          "  FALHOU  algo do node"])

    def test_limita_a_quantidade(self):
        saida = "\n".join([f"  ❌ falha {i}" for i in range(100)] + ["linha"] * 30)
        self.assertEqual(len(R.linhas_de_falha(saida, cauda=25, maximo=40)), 40)


if __name__ == "__main__":
    unittest.main(verbosity=2)
