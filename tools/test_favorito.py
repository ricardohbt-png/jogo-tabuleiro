"""Item favorito (2026-12-18): a estrela impede vender e largar; a marca anda com o item.
Roda da raiz: python -X utf8 tools/test_favorito.py"""
import asyncio, os, sys
from copy import deepcopy
try: sys.stdout.reconfigure(encoding="utf-8")
except Exception: pass
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import server as S
from server import GameRoom, make_player, FLOOR, SHOP_ARMORS

PASS = FAIL = 0
def check(label, cond, extra=""):
    global PASS, FAIL
    if cond: PASS += 1; print(f"  ✅ {label}")
    else:    FAIL += 1; print(f"  ❌ {label}" + (f"\n     {extra}" if extra else ""))

def sala(fase):
    r = GameRoom("FAV")
    errs = []
    async def noop(*a, **k): pass
    async def cap(pid, msg, *a, **k):
        if isinstance(msg, dict) and msg.get("type") == "error": errs.append(str(msg.get("msg", "")))
    r.gm_say = noop; r.broadcast = noop; r.push_state = noop; r.push_state_or_city = noop
    r.broadcast_city_state = noop; r._broadcast_dado = noop; r.send_to = cap
    r._is_turn = lambda pid: True
    r.phase = fase
    r.tiles = [[FLOOR] * 7 for _ in range(7)]; r.map_w = 7; r.map_h = 7
    r._decor_block_tiles = set(); r._mat_solid_tiles = set(); r._is_closed_door = lambda x, y: False
    r._errs = errs
    return r

def couro():
    return deepcopy(next(a for a in SHOP_ARMORS if a["id"] == "leather"))

async def main():
    print("[1] alternar na bolsa e no equipado")
    r = sala("city")
    p = make_player("p1", "V", "warrior", 0); p["pos"] = [3, 3]; r.players["p1"] = p
    p["bag"] = [couro()]
    await r.handle_alternar_favorito("p1", "bag", 0, None)
    check("marcou", p["bag"][0].get("favorito") is True)
    await r.handle_alternar_favorito("p1", "bag", 0, None)
    check("desmarcou", "favorito" not in p["bag"][0])
    await r.handle_alternar_favorito("p1", "bag", 5, None)
    check("índice inválido avisa e não quebra", len(r._errs) == 1)
    p["gear"]["weapon"] = {"id": "unarmed", "name": "Desarmado", "item_slot": "weapon"}
    await r.handle_alternar_favorito("p1", "gear", None, "weapon")
    check("desarmado não vira favorito", not p["gear"]["weapon"].get("favorito"))

    print("[2] favorito não pode ser vendido")
    p["bag"] = [couro()]; p["bag"][0]["favorito"] = True
    ouro = p.get("gold", 0)
    await r.handle_shop_sell("p1", "bag_0")
    check("segue na bolsa e o ouro não mudou", len(p["bag"]) == 1 and p.get("gold", 0) == ouro)
    check("avisou o motivo", any("favorito" in e.lower() for e in r._errs[1:]), str(r._errs))
    p["bag"][0].pop("favorito")
    await r.handle_shop_sell("p1", "bag_0")
    check("sem a estrela, vende normalmente", len(p["bag"]) == 0 and p.get("gold", 0) > ouro)

    print("[3] favorito equipado também não vende")
    p["gear"]["armor"] = couro(); p["gear"]["armor"]["favorito"] = True
    await r.handle_shop_sell("p1", "armor")
    check("armadura equipada segue lá", p["gear"]["armor"] is not None)

    print("[4] favorito não pode ser largado (masmorra)")
    r = sala("playing")
    p = make_player("p1", "V", "warrior", 0); p["pos"] = [3, 3]; r.players["p1"] = p
    p["bag"] = [couro()]; p["bag"][0]["favorito"] = True
    await r.handle_drop_item("p1", "bag", 0, None)
    check("não saiu da bolsa e nada caiu no chão", len(p["bag"]) == 1 and not r.ground_items)
    p["bag"][0].pop("favorito")
    await r.handle_drop_item("p1", "bag", 0, None)
    check("sem a estrela, larga", len(p["bag"]) == 0 and len(r.ground_items) == 1)

    print("[5] a marca anda com o item (equipar rápido e desequipar)")
    r = sala("city")
    p = make_player("p1", "V", "warrior", 0); r.players["p1"] = p
    p["gear"]["armor"] = None
    it = couro(); it["favorito"] = True
    p["bag"] = [it]
    await r._executar_quick_equip_from_bag("p1", 0)
    check("equipado continua favorito", (p["gear"]["armor"] or {}).get("favorito") is True, str(p["gear"]["armor"]))
    await r.handle_unequip("p1", "armor")
    check("de volta na bolsa continua favorito", any(i.get("favorito") for i in p["bag"]), str(p["bag"]))

    print(f"\n{PASS} ok, {FAIL} falhas")
    sys.exit(1 if FAIL else 0)

asyncio.run(main())
