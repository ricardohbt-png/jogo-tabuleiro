"""Comida na cidade sem limite de uso; preços da Ração de Viagem e do Cantil.

As refeições da taverna (balcão e de grupo) podem ser pedidas quantas vezes o
herói quiser, enquanto tiver ouro. Ração de Viagem custa 3 e Cantil de Água 4.
Roda da raiz: python -X utf8 tools/test_taverna_sem_limite.py"""
import asyncio
import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
import server as S  # noqa: E402

falhas = 0


def check(cond, msg):
    global falhas
    print(("✅ " if cond else "❌ ") + msg)
    if not cond:
        falhas += 1


def sala(ouro=500, herois=1):
    r = S.GameRoom("TAVERNA")
    for i in range(herois):
        p = S.make_player(f"p{i + 1}", f"H{i}", ("warrior", "mage")[i % 2], i)
        p["gold"] = ouro
        p["fome"] = 0
        p["sede"] = 0
        r.players[p["id"]] = p
    r.player_order = list(r.players)
    r.phase = "city"
    r.msgs = []

    async def send(pid, m, *a, **k): r.msgs.append(m)

    async def noop(*a, **k): pass
    r.send_to = send; r.gm_say = noop; r.broadcast = noop
    r.push_state = noop; r.broadcast_city_state = noop; r.push_state_or_city = noop
    return r


def erros(r):
    return [m for m in r.msgs if m.get("type") == "error"]


async def main():
    print("[1] Refeição de balcão: pedir de novo na mesma visita")
    for item_id in ("refeicao_simples", "banquete"):
        r = sala()
        p = r.players["p1"]
        preco = next(i for i in S.SHOP_TAVERN if i["id"] == item_id)["price"]
        for _ in range(3):
            await r.handle_shop_buy("p1", "taverna", item_id)
        check(not erros(r), f"{item_id}: três pedidos sem recusa ({[str(m.get('msg')) for m in erros(r)]})")
        check(p["gold"] == 500 - 3 * preco, f"{item_id}: cobrou os três ({p['gold']})")

    print("[2] Refeição de grupo: pedir de novo na mesma visita")
    for item_id in ("banquete_comemoracao", "grande_celebracao"):
        r = sala(herois=2)
        p = r.players["p1"]
        preco = next(i for i in S.SHOP_TAVERN if i["id"] == item_id)["price"]
        await r.handle_shop_buy("p1", "taverna", item_id)
        await r.handle_shop_buy("p1", "taverna", item_id)
        check(not erros(r), f"{item_id}: dois pedidos sem recusa")
        check(p["gold"] == 500 - 2 * 2 * preco, f"{item_id}: cobrou por herói duas vezes ({p['gold']})")

    print("[3] Sem ouro continua recusando")
    r = sala(ouro=3)
    await r.handle_shop_buy("p1", "taverna", "refeicao_simples")
    check(bool(erros(r)) and r.players["p1"]["gold"] == 3, "recusa sem cobrar")

    print("[4] Preços das provisões")
    loja = {i["id"]: i for i in S.SHOP_TAVERN}
    check(loja["racao_viagem"]["price"] == 3, f"Ração de Viagem custa 3 ({loja['racao_viagem']['price']})")
    check(loja["cantil_agua"]["price"] == 4, f"Cantil de Água custa 4 ({loja['cantil_agua']['price']})")
    r = sala()
    await r.handle_shop_buy("p1", "taverna", "racao_viagem")
    await r.handle_shop_buy("p1", "taverna", "cantil_agua")
    check(r.players["p1"]["gold"] == 500 - 3 - 4, f"compra cobra 3 + 4 ({r.players['p1']['gold']})")

    print("[5] As descrições não falam mais em limite por visita")
    for item_id in ("banquete_comemoracao", "grande_celebracao"):
        desc_pt = S.SHOP_TAVERN and next(i for i in S.SHOP_TAVERN if i["id"] == item_id).get("descricao", "")
        check("visita" not in desc_pt, f"{item_id}: descrição do servidor")
        for lang in ("pt", "en"):
            txt = S.t(f"cat.item.{item_id}.desc", lang)
            check("visita" not in txt and "visit" not in txt, f"{item_id}: descrição {lang}")


asyncio.run(main())
print(f"\n{'✅ OK' if not falhas else f'❌ {falhas} falha(s)'}")
sys.exit(1 if falhas else 0)
