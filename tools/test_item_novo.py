"""Ponto "novo" nos itens recém-chegados à bolsa (2026-12-18).
Roda da raiz: python -X utf8 tools/test_item_novo.py"""
import asyncio, os, sys
from copy import deepcopy
try: sys.stdout.reconfigure(encoding="utf-8")
except Exception: pass
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import server as S
from server import GameRoom, make_player, SHOP_ARMORS, SHOP_WEAPONS

PASS = FAIL = 0
def check(label, cond, extra=""):
    global PASS, FAIL
    if cond: PASS += 1; print(f"  ✅ {label}")
    else:    FAIL += 1; print(f"  ❌ {label}" + (f"\n     {extra}" if extra else ""))

async def main():
    r = GameRoom("NOVO")
    n = {"push": 0}
    async def noop(*a, **k): pass
    async def push(*a, **k): n["push"] += 1
    r.gm_say = noop; r.send_to = noop; r.push_state_or_city = push; r.push_state = noop
    p = make_player("p", "V", "warrior", 0); r.players = {"p": p}
    p["bag"] = []

    print("[1] item recolhido entra marcado como novo")
    espada = deepcopy(next(i for i in SHOP_WEAPONS if i["id"] == "sword"))
    res = r._route_acquired_item(p, espada)
    check("foi para a bolsa", res == "bag" and len(p["bag"]) == 1)
    check("marcado como novo", p["bag"][0].get("novo") is True)
    outro = deepcopy(next(i for i in SHOP_ARMORS if i["id"] == "leather"))
    r._route_acquired_item(p, outro)
    check("o segundo também; o primeiro continua novo", p["bag"][0].get("novo") and p["bag"][1].get("novo"))

    print("[2] ver o item tira a marca")
    await r.handle_item_visto("p", 0)
    check("o 0 deixou de ser novo", "novo" not in p["bag"][0])
    check("o 1 segue novo", p["bag"][1].get("novo") is True)
    antes = n["push"]
    await r.handle_item_visto("p", 0)
    check("repetir não reenvia o estado", n["push"] == antes)
    await r.handle_item_visto("p", 9); await r.handle_item_visto("p", "x"); await r.handle_item_visto("fantasma", 0)
    check("índice inválido não quebra", True)

    print("[3] equipar apaga a marca (não volta como novo ao desequipar)")
    r.phase = "city"
    await r._executar_quick_equip_from_bag("p", 1)
    equipado = p["gear"].get("armor") or {}
    check("equipada sem a marca", equipado.get("id") == "leather" and "novo" not in equipado, str(equipado))

    print(f"\n{PASS} ok, {FAIL} falhas")
    sys.exit(1 if FAIL else 0)
asyncio.run(main())
