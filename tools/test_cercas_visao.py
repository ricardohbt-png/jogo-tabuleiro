"""Cercas e porteira fechada barram o passo, mas não a visão.

Roda da raiz: python -X utf8 tools/test_cercas_visao.py
"""
import os
import re
import sys
import unittest

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, RAIZ)
from server import DECOR_TYPES, GameRoom, decor_visao_padrao

CERCAS = ("cerca_reta", "cerca_curva", "porteira_fechada")


class Cercas(unittest.TestCase):
    def test_sao_baixas(self):
        for t in CERCAS:
            self.assertEqual(decor_visao_padrao(DECOR_TYPES[t]), "baixo", t)

    def test_barram_o_passo_e_deixam_ver(self):
        for t in CERCAS:
            room = GameRoom("TEST")
            room.map_w = room.map_h = 8
            room.tiles = [[1] * 8 for _ in range(8)]
            room.decorations = [{"id": "d1", "type": t, "pos": [3, 2], "facing": [0, 1]}]
            room._rebuild_decor_index()
            self.assertIn((3, 2), room._decor_block_tiles, t)
            self.assertTrue(room._tem_linha_de_visao([1, 2], [5, 2]), t)
            self.assertFalse(room._tall_oclui_caminho(1, 2, 5, 2), t)

    def test_catalogo_do_editor_concorda(self):
        js = open(os.path.join(RAIZ, "tools", "editor_catalog.js"), encoding="utf-8").read()
        for t in CERCAS:
            bloco = re.search(r'"type": "%s",.*?\}' % t, js, re.S).group(0)
            self.assertIn('"alto": false', bloco, t)


if __name__ == "__main__":
    unittest.main()
