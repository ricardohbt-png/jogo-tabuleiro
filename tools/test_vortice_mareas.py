"""Regressões essenciais da habilidade Vórtice das Marés."""
import asyncio
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import server as S


def setup(material="agua"):
    room = S.GameRoom("TEST")
    room.map_w = room.map_h = 12
    room.tiles = [[S.FLOOR] * 12 for _ in range(12)]
    room.materiais = {(x, y): material for x in range(12) for y in range(12)}
    room.round_num = 4
    room.zonas_especiais = []
    room.monsters = {}
    room.players = {}
    room._tem_linha_de_visao = lambda *args: True
    room._aplicar_camadas_terreno_inverno = lambda tiles, mat, zid, **kw: [
        room.materiais.__setitem__((int(x), int(y)), mat) for x, y in tiles]
    room._alvos_no_inverno = lambda tiles: []
    room._rolar_dado = lambda *_: 2
    room.push_state = lambda: asyncio.sleep(0)
    return room


def check(label, value):
    print(("PASS" if value else "FAIL") + " " + label)
    if not value:
        raise AssertionError(label)


async def main():
    r = setup()
    elemental = {"id": "e", "pos": [5, 5], "tipo_elemental": "agua"}
    hostiles = [{"kind": "monster", "obj": {"id": "m1", "hp": 20, "pos": [6, 5]}},
                {"kind": "monster", "obj": {"id": "m2", "hp": 20, "pos": [7, 5]}},
                {"kind": "monster", "obj": {"id": "m3", "hp": 20, "pos": [8, 5]}}]
    tiles, mat = r._vortice_mareas_tiles_validos(elemental, hostiles)
    check("água rasa escolhe no máximo duas casas hostis", len(tiles) == 2)
    check("não altera a regra de origem", mat == "agua")
    r.materiais[(5, 5)] = "agua"
    distant = [{"kind": "monster", "obj": {"id": "m9", "hp": 20, "pos": [10, 5]}}]
    check("alcance de nove casas", len(r._vortice_mareas_tiles_validos(elemental, distant)[0]) == 1)
    r.materiais[(5, 5)] = "terra"
    check("fora da água não pode conjurar", r._vortice_mareas_tiles_validos(elemental, hostiles) == ([], None))

    r = setup("agua_profunda")
    elemental = {"id": "e", "pos": [5, 5], "tipo_elemental": "agua"}
    hostiles = [{"kind": "monster", "obj": {"id": "m1", "hp": 20, "pos": [6, 5]}}]
    check("água profunda cria redemoinho profundo", r._vortice_mareas_tiles_validos(elemental, hostiles)[1] == "agua_profunda")
    owner = {"vortice_mareas_pronto_em": 0}
    check("uso controlado aplica o poder", await r._usar_vortice_das_mareas(elemental, hostiles, dono=owner))
    check("recarga controlada de 20 rodadas", owner["vortice_mareas_pronto_em"] == 24)
    check("duração usa 1d4+4", r.zonas_especiais[0]["duracao"] == 6)
    print("Todos os testes passaram.")


if __name__ == "__main__":
    asyncio.run(main())
