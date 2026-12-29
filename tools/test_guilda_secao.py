"""Guilda — Sorrateiro, Arremesso Rápido e Atirador Ambidestro são passivas gerais.

Roda da raiz:  python -X utf8 tools/test_guilda_secao.py
"""
import os, sys
try: sys.stdout.reconfigure(encoding="utf-8")
except Exception: pass
RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, RAIZ)
import server as S

PASS = FAIL = 0
def check(label, cond, extra=""):
    global PASS, FAIL
    if cond: PASS += 1; print(f"  ✅ {label}")
    else:    FAIL += 1; print(f"  ❌ {label}" + (f"\n     {extra}" if extra else ""))

print("\n[1] Catálogo")
for gid, preco in (("sorrateiro", 150), ("arremesso_rapido", 250), ("disparo_duplo", 250)):
    item = S.GUILD_CATALOG[gid]
    check(f"{gid}: passiva geral, sem espaço de técnica",
          item["categoria"] == "especializacao" and item["classe"] is None
          and not item.get("secao") and item["preco"] == preco)
check("renomeada", S.GUILD_CATALOG["disparo_duplo"]["nome"] == "Atirador Ambidestro")

print("\n[2] Save antigo")
ficha = {"guild_owned": {"tecnicas": ["sorrateiro", "brutalidade"], "especializacoes": []},
         "guild_equip": {"tecnica": "sorrateiro", "tecnicas": ["sorrateiro", "brutalidade"]}}
check("migra uma vez", S._sorrateiro_virou_passivo(ficha) and not S._sorrateiro_virou_passivo(ficha))
check("vira passiva e libera o espaço",
      ficha["guild_owned"] == {"tecnicas": ["brutalidade"], "especializacoes": ["sorrateiro"]}
      and ficha["guild_equip"] == {"tecnica": None, "tecnicas": [None, "brutalidade"]})

print(f"\n=== {PASS} passaram, {FAIL} falharam ===")
sys.exit(1 if FAIL else 0)
