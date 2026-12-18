"""Ordenar a bolsa por tipo e nome (2026-12-18).
Roda da raiz: python -X utf8 tools/test_ordenar_bolsa.py"""
import asyncio, os, sys
from copy import deepcopy
try: sys.stdout.reconfigure(encoding="utf-8")
except Exception: pass
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import server as S

PASS = FAIL = 0
def check(label, cond, extra=""):
    global PASS, FAIL
    if cond: PASS += 1; print(f"  ✅ {label}")
    else:    FAIL += 1; print(f"  ❌ {label}" + (f"\n     {extra}" if extra else ""))

def item(lista, ident):
    return deepcopy(next(i for i in lista if i["id"] == ident))

def sala(bag):
    r = S.GameRoom("ORD")
    p = S.make_player("p", "Luccas", "rogue", 0)
    p["bag"] = bag
    r.players = {"p": p}
    r.phase = "city"
    n = {"push": 0}
    async def push(*a, **k): n["push"] += 1
    r.push_state_or_city = push
    return r, p, n

print("[1] ordem por tipo e nome")
pocao = item(S.SHOP_TEMPLE, "health_potion_small")
arma = item(S.SHOP_WEAPONS, "sword")
armadura = item(S.SHOP_ARMORS, "chainmail")
anel = item(S.SHOP_MERCHANT, "anel_protecao")
bag = [pocao, anel, armadura, arma]
r, p, n = sala(list(bag))
ids_antes = sorted(i["id"] for i in p["bag"])
asyncio.run(r.handle_ordenar_bolsa("p"))
ordem = [i["id"] for i in p["bag"]]
check("arma, armadura, anel, consumível", ordem == ["sword", "chainmail", "anel_protecao", "health_potion_small"], str(ordem))
check("nenhum item criado ou perdido", sorted(i["id"] for i in p["bag"]) == ids_antes)
check("estado reenviado", n["push"] == 1)

print("[2] itens iguais ficam juntos e a ordenação é estável")
a1, a2 = item(S.SHOP_WEAPONS, "sword"), item(S.SHOP_WEAPONS, "sword")
a1["marca"], a2["marca"] = 1, 2
r, p, _ = sala([a1, deepcopy(pocao), a2])
asyncio.run(r.handle_ordenar_bolsa("p"))
check("espadas juntas, mesma ordem relativa", [i.get("marca") for i in p["bag"][:2]] == [1, 2] and p["bag"][2]["id"] == "health_potion_small")

print("[3] bolsa vazia e jogador inexistente não quebram")
r, p, _ = sala([])
asyncio.run(r.handle_ordenar_bolsa("p")); asyncio.run(r.handle_ordenar_bolsa("fantasma"))
check("sem erro", p["bag"] == [])

print(f"\n{PASS} ok, {FAIL} falhas")
sys.exit(1 if FAIL else 0)
