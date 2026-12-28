"""A mesa de teste do editor aceita toda evolução da Guilda que ela mesma oferece.

Roda da raiz: python -X utf8 tools/test_mesa_prerequisitos.py
"""
import os
import sys
import unittest

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import server as S


class Mesa(unittest.TestCase):
    def test_toda_opcao_oferecida_e_aceita_com_o_prerequisito(self):
        sala = S.GameRoom("TEST")
        recusadas = []
        for classe in S.CLASSES:
            for tid, item in S.GUILD_CATALOG.items():
                if (item.get("categoria") != "especializacao" or not item.get("linha")
                        or not S._guild_classe_ok(item.get("classe"), classe)):
                    continue
                config, erro = sala._validar_config_heroi_teste(
                    classe, {"level": 20, "guild_evolutions": {item["linha"]: tid}})
                if erro:
                    recusadas.append((classe, tid))
                elif item.get("requer"):
                    self.assertIn(item["requer"], config["guild_evolutions"], tid)
        self.assertEqual(recusadas, [])


if __name__ == "__main__":
    unittest.main()
