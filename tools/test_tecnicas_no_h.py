"""Trocar técnicas pelo menu H: cidade, masmorra fora de combate, sem duplicar.
Roda da raiz: python -X utf8 tools/test_tecnicas_no_h.py"""
import asyncio, os, shutil, sys, tempfile
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import server as S
from server import GameRoom, make_player

PASS = 0; FAIL = 0
def check(name, cond):
    global PASS, FAIL
    if cond: PASS += 1; print(f"  ✅ {name}")
    else:    FAIL += 1; print(f"  ❌ {name}")

def sala(phase):
    r = GameRoom("TEST"); errs = []
    async def noop(*a, **k): pass
    async def cap(pid, msg, *a, **k):
        if isinstance(msg, dict) and msg.get("type") == "error": errs.append(str(msg.get("msg", "")))
    r.gm_say = r.broadcast = r.broadcast_city_state = r.push_state = noop
    r.send_to = cap; r.phase = phase
    w = make_player("p1", "Victor", "warrior", 0); w["level"] = 5
    w["guild_owned"]["tecnicas"] = ["brutalidade", "tecnica_pressa"]
    r.players["p1"] = w
    return r, w, errs

def slots(w): return list(w["guild_equip"]["tecnicas"])

async def main():
    r, w, errs = sala("playing")
    await r.handle_guild_equip("p1", "tecnica", "brutalidade")
    check("na masmorra sem inimigo dá para equipar", slots(w)[0] == "brutalidade" and not errs)

    await r.handle_guild_equip("p1", "tecnica_1", "brutalidade")
    check("mudar de espaço não duplica", slots(w) == [None, "brutalidade"] and w["guild_equip"]["tecnica"] is None)

    r.monsters["m1"] = {"id": "m1", "hp": 5, "alertado": True, "pos": [1, 1]}
    await r.handle_guild_equip("p1", "tecnica", "tecnica_pressa")
    check("com monstro alertado recusa", slots(w) == [None, "brutalidade"] and errs and "combate" in errs[-1])
    await r.handle_guild_equip("p1", "tecnica_1", None)
    check("retirar também é recusado em combate", slots(w) == [None, "brutalidade"])

    r.monsters["m1"]["hp"] = 0
    await r.handle_guild_equip("p1", "tecnica", "tecnica_pressa")
    check("monstro morto não conta", slots(w)[0] == "tecnica_pressa")

    r.monsters["m1"] = {"id": "m1", "hp": 5, "pos": [1, 1], "room_id": None,
                        "ai_last_seen": {"pos": [2, 2], "round": r.round_num, "room_id": None}}
    r._monstro_procurando = lambda m, alvos=None: True
    errs.clear()
    await r.handle_guild_equip("p1", "tecnica", None)
    check("com monstro procurando recusa", slots(w)[0] == "tecnica_pressa" and errs)

    w["fora_masmorra"] = {"fase": "cidade"}
    await r.handle_guild_equip("p1", "tecnica", None)
    check("quem saiu para a cidade troca mesmo com combate lá dentro", slots(w)[0] is None)
    del w["fora_masmorra"]; r.monsters.clear()

    await r.handle_guild_equip("p1", "tecnica_1", "brutalidade")
    w["technique_pending"] = {"brutalidade": True}
    await r.handle_guild_equip("p1", "tecnica_1", None)
    check("retirar desarma a técnica preparada", not w["technique_pending"].get("brutalidade"))

    r2, w2, e2 = sala("city"); r2.monsters["m1"] = {"id": "m1", "hp": 5, "alertado": True}
    await r2.handle_guild_equip("p1", "tecnica", "brutalidade")
    check("na cidade continua livre", slots(w2)[0] == "brutalidade" and not e2)

tmp = tempfile.mkdtemp(); old = S.GUILD_SAVE_DIR; S.GUILD_SAVE_DIR = tmp
try: asyncio.run(main())
finally: S.GUILD_SAVE_DIR = old; shutil.rmtree(tmp, ignore_errors=True)
print(f"\n=== {PASS} passaram, {FAIL} falharam ===")
sys.exit(1 if FAIL else 0)
