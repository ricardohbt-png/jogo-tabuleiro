"""Herói-bot da mesa do editor. Roda da raiz: python -X utf8 tools/test_heroi_bot.py"""
import asyncio, sys, os
try: sys.stdout.reconfigure(encoding="utf-8")
except Exception: pass
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import server as S
import test_simulador_turno as T

PASS = 0; FAIL = 0
def check(name, cond):
    global PASS, FAIL
    if cond: PASS += 1; print(f"  ✅ {name}")
    else:    FAIL += 1; print(f"  ❌ {name}")

async def main():
    print("[1] marcar o herói automático")
    r = T.sala([{"type": "goblin", "pos": [8, 8]}])
    h = await T.heroi(r, "warrior", 3, 3)
    check("sem marcar: bot vazio no payload", r._game_state_payload()["bot"]["hero_id"] is None)
    await r.handle_teste_bot_ligar(T.MASTER, h["id"], True)
    check("ligar marca o herói", r.bot["hero_id"] == h["id"] and r._bot_ativo(h))
    check("o payload traz o bloco bot", r._game_state_payload()["bot"]["hero_id"] == h["id"])

    print("[2] só um bot por sala")
    h2 = await T.heroi(r, "mage", 4, 4)
    await r.handle_teste_bot_ligar(T.MASTER, h2["id"], True)
    check("o segundo desmarca o primeiro", r.bot["hero_id"] == h2["id"] and not r._bot_ativo(h) and r._bot_ativo(h2))

    print("[3] desligar")
    await r.handle_teste_bot_ligar(T.MASTER, h2["id"], False)
    check("desligar limpa", r.bot["hero_id"] is None and not r._bot_ativo(h2))
    await r.handle_teste_bot_ligar(T.MASTER, h["id"], True)
    await r.handle_teste_bot_ligar(T.MASTER, h2["id"], False)
    check("desligar quem não é o automático não mexe no automático", r.bot["hero_id"] == h["id"])

    print("[4] pedidos que não valem: nada acontece, sem erro")
    r._errs.clear(); antes = r.bot["hero_id"]
    await r.handle_teste_bot_ligar("intruso", h2["id"], True)
    await r.handle_teste_bot_ligar(T.MASTER, "heroi_que_nao_existe", True)
    await r.handle_teste_bot_ligar(T.MASTER, None, True)
    mon = next(iter(r.monsters))
    await r.handle_teste_bot_ligar(T.MASTER, mon, True)
    check("pid que não é o Mestre / herói inexistente / id nulo / monstro: bot intacto", r.bot["hero_id"] == antes)
    check("nenhum erro", not r._errs)
    r.players["jogador_real"] = {"id": "jogador_real", "class_id": "warrior", "alive": True}
    await r.handle_teste_bot_ligar(T.MASTER, "jogador_real", True)
    check("herói que não é de teste não vira bot", r.bot["hero_id"] == antes)

    print("[5] fora de sala de teste o bloco bot não existe")
    n = S.GameRoom("ZZZZ")
    check("sala normal: sem bloco bot e sem automático", "bot" not in n._game_state_payload() or n._game_state_payload()["bot"] is None)
    check("_bot_ativo falso em sala normal", not n._bot_ativo({"id": "x"}))

    print(f"\n{'✅ OK' if not FAIL else '❌ FALHOU'} ({PASS} ok, {FAIL} falha)")
    sys.exit(1 if FAIL else 0)

asyncio.run(main())
