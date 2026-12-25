"""Beijo da Víbora: no Ataque Furtivo, o alvo testa o veneno da arma com desvantagem.

Roda da raiz: python -X utf8 tools/test_beijo_da_vibora.py
"""
import asyncio
import os
import sys
import unittest
from unittest import mock

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import server as S
from server import GameRoom, make_player, make_monster

ID = "ladino_beijo_vibora"
FUNGO, AGONIA = "veneno_fungo_acre", "veneno_agonia_sufocante"


def sala(comprou=True, veneno=FUNGO):
    r = GameRoom("TEST")
    r.phase = "playing"
    r.round_num = 1
    r.map_w = r.map_h = 20
    r.tiles = [[1] * 20 for _ in range(20)]
    p = make_player("p", "Luccas", "rogue", 0)
    p["guild_owned"]["especializacoes"] = ["ladino_veneno_2", "ladino_veneno_3"] + ([ID] if comprou else [])
    p.update(pos=[5, 5], connected=True, fome=100, sede=100)
    r.players = {"p": p}
    m = make_monster(next(d for d in S.MONSTER_DEFS if d["type"] == "orc"), {"id": 1, "cx": 6, "cy": 5})
    m.update(pos=[6, 5], equipment_items=[], weaknesses=[], hp=200, max_hp=200, ac=1, alertado=True)
    r.monsters = {m["id"]: m}
    r._set_weapon_poison_slots(p, [veneno])

    async def nada(*x, **k):
        pass
    r.gm_say = r.push_state = r.send_to = r.broadcast = nada
    r._is_turn = lambda pid: True
    return r, p, m


def atacar(r, m, furtivo):
    """Ataca pelas costas (furtivo) ou de frente; devolve o `desvantagem` de cada veneno aplicado."""
    m["facing"] = [1, 0] if furtivo else [-1, 0]     # o ladino está a oeste do alvo
    aplicados = []
    original = r._aplicar_veneno

    async def espiao(alvo, vid, **k):
        aplicados.append(bool(k.get("desvantagem")))
        await original(alvo, vid, **k)
    r._aplicar_veneno = espiao

    async def ir():
        with mock.patch("server.random.randint", side_effect=lambda a, b: b - 1 if b == 20 else a):
            await r.handle_attack("p", m["id"])
    asyncio.run(ir())
    return aplicados


class Catalogo(unittest.TestCase):
    def test_item(self):
        item = S.guild_item(ID)
        self.assertEqual((item["preco"], item["classe"], item["requer"], item["categoria"]),
                         (300, "rogue", "ladino_veneno_3", "especializacao"))


class NoGolpe(unittest.TestCase):
    def test_furtivo_da_desvantagem(self):
        r, p, m = sala()
        self.assertEqual(atacar(r, m, furtivo=True), [True])

    def test_de_frente_nao(self):
        r, p, m = sala()
        self.assertEqual(atacar(r, m, furtivo=False), [False])

    def test_sem_a_compra_nao(self):
        r, p, m = sala(comprou=False)
        self.assertEqual(atacar(r, m, furtivo=True), [False])


class NoTeste(unittest.TestCase):
    def rolar(self, r, m, veneno, desvantagem, dados):
        fila = list(dados)

        def d(a, b):
            return fila.pop(0) if b == 20 and fila else a

        async def ir():
            with mock.patch("server.random.randint", side_effect=d):
                await r._aplicar_veneno(m, veneno, desvantagem=desvantagem)
        asyncio.run(ir())

    def test_fica_com_o_pior_dos_dois_dados(self):
        r, p, m = sala()
        self.rolar(r, m, FUNGO, False, [20, 1])
        self.assertEqual(m.get("efeitos_veneno", []), [])      # resistiu com o 20
        self.rolar(r, m, FUNGO, True, [20, 1])
        self.assertEqual(len(m["efeitos_veneno"]), 1)          # valeu o 1

    def test_agonia_so_no_primeiro_teste(self):
        r, p, m = sala()
        self.rolar(r, m, AGONIA, True, [])
        pedidos = []

        def save(alvo, tipo, dif, *a, **k):
            pedidos.append(bool(k.get("desvantagem")))
            return False, 1, 0, 1
        r._testar_save = save
        r._dano_em_alvo = r._concentracao_requiem = lambda *a, **k: asyncio.sleep(0)
        for _ in range(2):
            m["efeitos_veneno"][0]["duracao"] = 3
            asyncio.run(r._processar_venenos_turno(m))
        self.assertEqual(pedidos, [True, False])


if __name__ == "__main__":
    unittest.main()
