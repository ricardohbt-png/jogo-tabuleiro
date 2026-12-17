"""Comprar em Arcanus (Porto Saledo) entrega o item e cobra o ouro."""
import asyncio
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
import server as S


async def comprar(item_id, classe="mage"):
    room = S.GameRoom("ARC")
    room.phase = "city"
    room.world_location = "porto_saledo"
    p = S.make_player("p1", "Pedro", classe, 0)
    p["gold"] = 100000
    p["bag"] = []
    room.players["p1"] = p
    enviados = []

    async def capturar(*args, **kwargs):
        enviados.append(args[-1])

    async def nada(*args, **kwargs):
        return None

    room.send_to = capturar
    room.broadcast = capturar
    room.push_state_or_city = nada
    await room.handle_shop_buy("p1", "arcanus", item_id)
    return room, p, enviados


async def main():
    estoque = S._city_shop_items("porto_saledo", "arcanus")
    assert estoque, "Arcanus sem estoque em Porto Saledo"
    falhas = []
    for item in estoque:
        classe = (item.get("allowed_classes") or ["mage"])[0]
        _room, p, enviados = await comprar(item["id"], classe)
        na_bolsa = any(i.get("id") == item["id"] for i in p["bag"])
        equipado = any((g or {}).get("id") == item["id"] for g in p["gear"].values())
        if not (p["gold"] < 100000 and (na_bolsa or equipado)):
            falhas.append(item["id"])
        elif not any(isinstance(m, dict) and m.get("type") == "shop_result" for m in enviados):
            falhas.append(item["id"] + " (sem aviso)")
    assert not falhas, f"{len(falhas)}/{len(estoque)} compras não entregaram o item: {falhas}"

    # Pergaminho do estoque rotativo, também vendido na Arcanum.
    room = S.GameRoom("ARC")
    for scroll in room.shop_scrolls[:1]:
        room.phase = "city"
        room.world_location = "porto_saledo"
        p = S.make_player("p1", "Pedro", "mage", 0)
        p["gold"] = 100000
        p["bag"] = []
        room.players["p1"] = p

        async def nada(*args, **kwargs):
            return None

        room.send_to = room.broadcast = room.push_state_or_city = nada
        await room.handle_shop_buy("p1", "arcanus", scroll["id"])
        assert any(i.get("id") == scroll["id"] for i in p["bag"]), "pergaminho não entregue"
    print(f"OK: {len(estoque)} itens e pergaminho comprados em Arcanus.")


asyncio.run(main())
