"""Comando da Harpia que vence sobre herói liga o controle temporário (Mestre ou IA).
Roda da raiz: python -X utf8 tools/test_comando_harpia_controle.py"""
import asyncio
import os
import sys
import unittest
from copy import deepcopy

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, RAIZ)
sys.path.insert(0, os.path.join(RAIZ, "tools"))
import server as S
from test_controle_heroi import sala, comecar_vez


def harpia(r, pos=(10, 6)):
    d = deepcopy(next(x for x in S.MONSTER_DEFS if x["type"] == "harpia"))
    m = S.make_monster(d, {"id": 50, "cx": pos[0], "cy": pos[1]})
    m.update(id="h50", pos=list(pos), alertado=True)
    r.monsters["h50"] = m
    return m


def comandar(r, m, alvo="p0", passa=False):
    async def save(*a, **k): return (passa, 10, 0, 10)
    async def sem_reacao(*a, **k): return False
    r._save_mostrado = save
    r._reacao_anti_magia = sem_reacao
    magia = S.GRIMORIO["comando"]
    asyncio.run(r._executar_comando(m, magia, {"target_id": alvo}))


class GatilhoTests(unittest.TestCase):
    def test_falha_no_teste_marca_controle_e_nao_o_ataque_automatico(self):
        r, _ = sala()
        m = harpia(r)
        comandar(r, m)
        p = r.players["p0"]
        self.assertEqual(p.get("controle_inimigo", {}).get("por"), "h50")
        self.assertNotIn("comando_harpia_por", p)

    def test_sucesso_no_teste_nao_marca_nada(self):
        r, _ = sala()
        m = harpia(r)
        comandar(r, m, passa=True)
        self.assertNotIn("controle_inimigo", r.players["p0"])

    def test_na_vez_seguinte_o_mestre_joga_o_heroi(self):
        r, _ = sala()
        comandar(r, harpia(r))
        comecar_vez(r)
        p = r.players["p0"]
        self.assertEqual(p["controle_inimigo"]["modo"], "mestre")
        self.assertEqual(p["controlador"], "mestre")
        self.assertFalse(p.get("action_done"))         # o Mestre usa a ação, não um ataque automático

    def test_sem_mestre_a_ia_joga(self):
        r, _ = sala(com_mestre=False)
        r._ia_joga_heroi_comandado = lambda h: asyncio.sleep(0)
        comandar(r, harpia(r))
        comecar_vez(r)
        self.assertEqual(r.players["p0"]["controle_inimigo"]["modo"], "ia")

    def test_harpia_morta_antes_da_vez_cancela_o_controle(self):
        r, _ = sala()
        m = harpia(r)
        comandar(r, m)
        m["hp"] = 0
        comecar_vez(r)
        p = r.players["p0"]
        self.assertNotIn("controle_inimigo", p)
        self.assertNotEqual(p.get("controlador"), "mestre")

    def test_heroi_ja_comandado_nao_e_alvo_de_novo(self):
        r, _ = sala()
        m = harpia(r)
        comandar(r, m)
        self.assertFalse(r._alvo_comando_harpia(m, r.players["p0"], {"alcance": 4}))

    def test_heroi_de_teste_mantem_o_ataque_automatico(self):
        r, _ = sala()
        r.players["p0"]["test_hero"] = True
        comandar(r, harpia(r))
        p = r.players["p0"]
        self.assertEqual(p.get("comando_harpia_por"), "h50")
        self.assertNotIn("controle_inimigo", p)


if __name__ == "__main__":
    unittest.main(verbosity=2)
