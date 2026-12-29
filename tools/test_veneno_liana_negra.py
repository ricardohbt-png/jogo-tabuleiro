"""Testes da Liana Negra, veneno de paralisia e estoque dos mercadores."""
import asyncio
import json
from pathlib import Path
import sys

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
import server as S

def room_and_target():
    room = S.GameRoom("TEST_LIANA")
    async def noop(*args, **kwargs):
        pass
    room.gm_say = noop
    room.broadcast = noop
    room.push_state = noop
    room.send_to = noop
    room.players["p1"] = S.make_player("p1", "Herói", "warrior", 0)
    target = {"id": "m1", "name": "Alvo", "hp": 20, "ac": 10,
              "pos": [2, 1], "alive": True, "special_abilities": [],
              "immunities": []}
    room.monsters["m1"] = target
    return room, target

def main():
    item = next(i for i in S.SHOP_MERCHANT if i["id"] == "veneno_liana_negra")
    assert item["price"] == 150 and item["effect"] == "coat_poison"
    assert item["veneno_id"] == "veneno_liana_negra"
    assert item["icon"] == "assets/itens/veneno_liana_negra.png"
    definition = S.VENENOS["veneno_liana_negra"]
    assert definition["dificuldade"] == 14 and definition["operacao"] == "paralisar"
    shops = json.loads(Path("city_shops.json").read_text(encoding="utf-8"))
    assert len(shops) == 8
    assert all("veneno_liana_negra" in city["mercador"] for city in shops.values())

    room, target = room_and_target()
    room._testar_save = lambda *args, **kwargs: (False, 1, 0, 1)
    room._rolar_dado = lambda dado: 2 if dado == "1d2" else 1
    asyncio.run(room._aplicar_veneno(target, "veneno_liana_negra"))
    assert target["paralisado"] is True
    assert target["paralisado_rodada_max"] == 2
    assert target["paralisado_save"] == "fortitude"
    assert target["paralisado_veneno_id"] == "veneno_liana_negra"
    assert room._curar_veneno_status(target) is True
    assert not target.get("paralisado") and "paralisado_veneno_id" not in target

    room, target = room_and_target()
    room._testar_save = lambda *args, **kwargs: (True, 20, 5, 25)
    asyncio.run(room._aplicar_veneno(target, "veneno_liana_negra"))
    assert not target.get("paralisado")

    room, target = room_and_target()
    room._testar_save = lambda *args, **kwargs: (True, 20, 5, 25)
    target.update({"paralisado": True, "paralisado_rodadas": 0,
                   "paralisado_save": "fortitude", "paralisado_dificuldade": 14,
                   "paralisado_rodada_max": 2, "paralisado_veneno_id": "veneno_liana_negra"})
    asyncio.run(room._processar_paralisacao_turno(target))
    assert "paralisado_veneno_id" not in target

    room, target = room_and_target()
    room._tem_imunidade = lambda alvo, status: status == "paralisia"
    asyncio.run(room._aplicar_veneno(target, "veneno_liana_negra"))
    assert not target.get("paralisado")
    print("Liana Negra: preço, 8 mercadores, falha/sucesso e imunidade OK")

if __name__ == "__main__":
    main()
