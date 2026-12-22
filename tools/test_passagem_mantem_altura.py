"""Passagem secreta que abre mantém a altura que a parede mostrava: o chão revelado fica
no nível da parede (`alturas_parede`, ou a altura automática do chão vizinho), e não em 0.
Roda da raiz: python -X utf8 tools/test_passagem_mantem_altura.py"""
import asyncio, os, sys, unittest
RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, RAIZ)
import server as S


async def _nada(*a, **k): pass


def sala(paredes, alturas_parede=None, elevacoes=None, pos=(2, 3)):
    """Chão em tudo, menos `paredes` (todas passagens secretas abertas pelo decor `k`)."""
    r = S.GameRoom("PAS"); r.phase = "playing"
    r.tiles = [[S.FLOOR] * S.MAP_W for _ in range(S.MAP_H)]; r.rooms = []; r.door_rooms = {}
    for n in ("send_to", "broadcast", "push_state", "gm_say"): setattr(r, n, _nada)
    r.decorations = [{"id": "k", "type": "barril", "pos": list(pos), "facing": [0, 1]}]
    r._rebuild_decor_index()
    r.alturas_parede = dict(alturas_parede or {}); r.elevacoes = dict(elevacoes or {})
    r.secret_passages = []
    for i, (x, y) in enumerate(paredes):
        r.tiles[y][x] = S.WALL
        r.secret_passages.append({"id": f"s{i}", "type": "mechanism", "pos": [x, y],
            "key_decor_ids": ["k"], "keys_mode": "any", "activated_decor_ids": [], "opened": False,
            "relogio_desconto": 0, "revealed_by_clarividencia_until": 0})
    p = S.make_player("h", "H", "warrior", 0); p["id"] = "h"; p["pos"] = [pos[0] - 1, pos[1]]
    r.players["h"] = p
    return r


def abrir(r):
    asyncio.run(r.handle_activate_decor_mechanism("h", "k"))


class Altura(unittest.TestCase):
    def test_chao_herda_a_altura_pintada_na_parede(self):
        r = sala([(5, 5), (5, 6)], alturas_parede={(5, 5): 3, (5, 6): 2})
        abrir(r)
        self.assertEqual(r.tiles[5][5], S.FLOOR)
        self.assertEqual((r._elevacao_terreno(5, 5), r._elevacao_terreno(5, 6)), (3, 2))
        self.assertEqual(r._serializar_elevacoes().get("5,5"), 3)

    def test_da_para_descer_um_nivel_por_passo(self):
        r = sala([(5, 5), (5, 6), (5, 7)], alturas_parede={(5, 5): 3, (5, 6): 2, (5, 7): 1},
                 elevacoes={(5, 4): 3})
        abrir(r)
        h = r.players["h"]
        for origem, destino in (((5, 4), (5, 5)), ((5, 5), (5, 6)), ((5, 6), (5, 7)), ((5, 7), (5, 8))):
            self.assertTrue(r._passo_elevacao_permitido(h, list(origem), list(destino)), (origem, destino))

    def test_sem_altura_pintada_vale_a_altura_automatica_que_a_parede_mostrava(self):
        r = sala([(5, 5)], elevacoes={(6, 5): 2})
        abrir(r)
        self.assertEqual(r._elevacao_terreno(5, 5), 2)

    def test_altura_zero_travada_continua_zero(self):
        r = sala([(5, 5)], alturas_parede={(5, 5): 0}, elevacoes={(6, 5): 2})
        abrir(r)
        self.assertEqual(r._elevacao_terreno(5, 5), 0)

    def test_altura_automatica_nao_se_espalha_de_uma_passagem_para_a_outra(self):
        """Todas as casas são medidas ANTES de abrir: a de baixo não herda a da vizinha revelada."""
        paredes = [(4, 4), (5, 4), (6, 4), (4, 5), (5, 5), (6, 5), (4, 6), (5, 6), (6, 6)]
        r = sala(paredes, alturas_parede={(4, 4): 3, (5, 4): 3, (6, 4): 3})
        abrir(r)
        self.assertEqual([r._elevacao_terreno(x, 5) for x in (4, 5, 6)], [0, 0, 0])


if __name__ == "__main__":
    unittest.main()
