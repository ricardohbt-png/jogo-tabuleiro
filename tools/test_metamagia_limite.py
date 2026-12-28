"""Metamagia só combina com Tecelagem Arcana, já na hora de armar.
Roda da raiz: python -X utf8 tools/test_metamagia_limite.py"""
import asyncio, sys, os
try: sys.stdout.reconfigure(encoding="utf-8")
except Exception: pass
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from server import GameRoom, make_player

PASS = 0; FAIL = 0
def check(name, cond):
    global PASS, FAIL
    if cond: PASS += 1; print(f"  ✅ {name}")
    else:    FAIL += 1; print(f"  ❌ {name}")

FLAGS = ("aprimorar_ativo", "estender_ativo", "fortalecer_ativo")

def sala(esp=()):
    r = GameRoom("TEST"); erros = []
    async def noop(*a, **k): pass
    async def cap(pid, msg, *a, **k):
        if isinstance(msg, dict) and msg.get("type") == "error": erros.append(str(msg.get("msg", "")))
    r.gm_say = noop; r.broadcast = noop; r.push_state = noop; r.send_to = cap
    r._is_turn = lambda pid: True
    p = make_player("m", "Pedro", "mage", 0)
    p["guild_owned"]["especializacoes"] = list(esp); p["alive"] = True
    r.players["m"] = p
    return r, p, erros

async def armar_tudo(r):
    await r.handle_aprimorar_magia("m")
    await r.handle_estender_magia("m")
    await r.handle_fortalecer_magia("m")

def armadas(p): return [f for f in FLAGS if p.get(f)]

async def main():
    r, p, erros = sala()
    await armar_tudo(r)
    check("sem Tecelagem só 1 fica armada", armadas(p) == ["aprimorar_ativo"])
    check("as outras duas são recusadas com aviso", len(erros) == 2 and "1" in erros[0])
    await r.handle_aprimorar_magia("m")
    check("desarmar continua permitido", armadas(p) == [])
    await r.handle_fortalecer_magia("m")
    check("depois de desarmar, arma outra", armadas(p) == ["fortalecer_ativo"])

    r, p, erros = sala(["mago_tecelagem_2"])
    await armar_tudo(r)
    check("Tecelagem II arma 2", len(armadas(p)) == 2 and len(erros) == 1)

    r, p, erros = sala(["mago_tecelagem_2", "mago_tecelagem_3"])
    await armar_tudo(r)
    check("Tecelagem III arma as 3", len(armadas(p)) == 3 and not erros)

    print(f"\n{PASS} ok, {FAIL} falhas")
    sys.exit(1 if FAIL else 0)

asyncio.run(main())
