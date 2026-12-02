"""Gilo Dedos Sujos: virotes organizados em pilhas de até 20 (e não 30 pacotes de 5 na bolsa).
Roda da raiz: python -X utf8 tools/test_gilo_virotes_slots.py"""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import server

PASS = FAIL = 0
def check(n, c):
    global PASS, FAIL
    if c: PASS += 1; print("  ✅ " + n)
    else: FAIL += 1; print("  ❌ " + n)

def novo_gilo():
    d = next(x for x in server.MONSTER_DEFS if x.get("type") == "gilo_dedos_sujos" or x.get("id") == "gilo_dedos_sujos")
    return server.make_monster(d, {"cx": 5, "cy": 5, "id": "r1", "w": 3, "h": 3})

g = novo_gilo()
bolsa = g["equipment_consumables"]
print("[1] reserva de munição")
check("30 virotes incendiários e 10 alquímicos", g["gilo_virotes_incendiarios"] == 30 and g["gilo_virotes_alquimicos"] == 10)
print("[2] a bolsa não carrega mais 30 pacotes de virotes")
check("nenhum item de munição na bolsa", not [i for i in bolsa if i.get("effect") == "ammo" or i.get("item_slot") == "ammo"])
check("os outros consumíveis continuam (óleo, piche, fogo grego, poções)",
      {i["id"] for i in bolsa} >= {"frasco_oleo", "frasco_piche", "fogo_grego", "health_potion_concentrated"})
print(f"\nPASS: {PASS}  FAIL: {FAIL}")
raise SystemExit(1 if FAIL else 0)
