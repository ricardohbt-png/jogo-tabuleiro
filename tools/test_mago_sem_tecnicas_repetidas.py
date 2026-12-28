"""O Mago não compra técnicas que repetem suas habilidades; quem comprou recebe o ouro.
Roda da raiz: python -X utf8 tools/test_mago_sem_tecnicas_repetidas.py"""
import asyncio, os, shutil, sys, tempfile
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import server as S
from server import GameRoom, make_player

PASS = 0; FAIL = 0
def check(name, cond):
    global PASS, FAIL
    if cond: PASS += 1; print(f"  ✅ {name}")
    else:    FAIL += 1; print(f"  ❌ {name}")

TRES = ("tec_ex_aprimorar_magia", "tec_ex_estender_magia", "tec_ex_empoderar_magia")

def sala():
    r = GameRoom("TEST"); errs = []
    async def noop(*a, **k): pass
    async def cap(pid, msg, *a, **k):
        if isinstance(msg, dict) and msg.get("type") == "error": errs.append(msg)
    r.gm_say = r.broadcast = r.broadcast_city_state = r.push_state = noop
    r.send_to = cap; r.phase = "city"
    return r, errs

async def main():
    r, errs = sala()
    for pid, cls in (("m", "mage"), ("c", "cleric")):
        p = make_player(pid, pid, cls, 0); p["gold"] = 2000; r.players[pid] = p
    for tid in TRES:
        await r.handle_guild_buy("m", tid)
        await r.handle_guild_buy("c", tid)
    m, c = r.players["m"], r.players["c"]
    check("o Mago não compra nenhuma das três nem paga", not m["guild_owned"]["tecnicas"] and m["gold"] == 2000 and len(errs) == 3)
    check("o Clérigo continua comprando", set(c["guild_owned"]["tecnicas"]) == set(TRES))
    ids = [i["id"] for i in S.guild_items_for_class("mage")]
    check("não aparecem no catálogo do Mago, as outras quatro sim",
          not set(TRES) & set(ids) and {"tec_ex_canalizacao_arcana", "tec_ex_magia_geminada",
          "tec_ex_canalizacao_perfeita", "tec_ex_magia_acelerada"} <= set(ids))

    # Jogo sem conta: o save por classe é lido, devolvido e regravado uma vez só.
    antigo = make_player("a", "Pedro", "mage", 0)
    antigo["guild_owned"]["tecnicas"] = ["tec_ex_aprimorar_magia", "tec_ex_empoderar_magia", "sorte"]
    antigo["guild_equip"]["tecnicas"] = ["tec_ex_aprimorar_magia"]
    S.write_guild_save(antigo)
    r2, _ = sala()
    h = r2._montar_heroi("h", {"name": "Pedro", "class_id": "mage", "magias_conhecidas": []}, 0)
    check("devolve o preço das duas compradas (180 + 280)", h["gold"] == make_player("x", "x", "mage", 0)["gold"] + 460)
    check("sai da posse e do espaço, o resto fica",
          h["guild_owned"]["tecnicas"] == ["sorte"] and h["guild_equip"]["tecnicas"][0] is None)
    h2 = r2._montar_heroi("h", {"name": "Pedro", "class_id": "mage", "magias_conhecidas": []}, 0)
    check("na segunda entrada não devolve de novo", h2["gold"] == make_player("x", "x", "mage", 0)["gold"])

    # Jogo salvo: o ouro volta para a ficha restaurada.
    ficha = make_player("f", "Pedro", "mage", 0); ficha["gold"] = 50
    ficha["guild_owned"]["tecnicas"] = ["tec_ex_estender_magia"]
    S._devolver_tecnicas_repetidas(ficha)
    S._devolver_tecnicas_repetidas(ficha)
    check("a devolução não se repete na mesma ficha", ficha["gold"] == 230 and not ficha["guild_owned"]["tecnicas"])
    cl = make_player("k", "Lewis", "cleric", 0); cl["guild_owned"]["tecnicas"] = list(TRES); ouro = cl["gold"]
    S._devolver_tecnicas_repetidas(cl)
    check("o Clérigo não é tocado", cl["gold"] == ouro and len(cl["guild_owned"]["tecnicas"]) == 3)

tmp = tempfile.mkdtemp(); old = S.GUILD_SAVE_DIR; S.GUILD_SAVE_DIR = tmp
try: asyncio.run(main())
finally: S.GUILD_SAVE_DIR = old; shutil.rmtree(tmp, ignore_errors=True)
print(f"\n=== {PASS} passaram, {FAIL} falharam ===")
sys.exit(1 if FAIL else 0)
