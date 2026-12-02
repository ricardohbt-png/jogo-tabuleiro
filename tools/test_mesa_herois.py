"""Mesa do editor: herói de teste como herói por procuração do Mestre, vez da mesa,
fim de vez real e mesa automática. Roda da raiz: python -X utf8 tools/test_mesa_herois.py"""
import asyncio, sys, os
try: sys.stdout.reconfigure(encoding="utf-8")
except Exception: pass
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import server as S
import test_simulador_turno as T
import test_modo_mestre as MM

PASS = 0; FAIL = 0
def check(name, cond):
    global PASS, FAIL
    if cond: PASS += 1; print(f"  ✅ {name}")
    else:    FAIL += 1; print(f"  ❌ {name}")


def chaves_de_erro(r):
    """Liga um gravador das CHAVES dos erros mandados (o T guarda a chave)."""
    r._chaves = []
    orig = r.send_to
    async def grava(pid, msg, *a, **k):
        if isinstance(msg, dict) and msg.get("type") == "error":
            r._chaves.append(getattr(msg.get("msg"), "key", None))
        return await orig(pid, msg, *a, **k)
    r.send_to = grava


async def main():
    print("[1] procuração: o herói de teste é controlado pelo Mestre")
    r = T.sala([{"type": "goblin", "pos": [6, 3]}])
    h = await T.heroi(r, "warrior", 3, 3)
    check("herói de teste nasce com controlador = Mestre", h.get("controlador") == T.MASTER)
    check("uma mensagem do Mestre com heroi=<herói de teste> age como o herói",
          r.heroi_da_acao(T.MASTER, {"type": "attack", "heroi": h["id"]}) == h["id"])
    check("mensagem do Mestre sem heroi fora da vez do herói continua sendo do Mestre",
          r.heroi_da_acao(T.MASTER, {"type": "mestre_set_modo"}) == T.MASTER)

    print("[2] vez da mesa no payload")
    gob = T.monstro(r)
    await T.iniciar(r)
    await T.ir_para(r, "hero", h["id"])
    check("na vez do herói, current_turn é o herói", r._game_state_payload()["current_turn"] == h["id"])
    check("o helper aponta o herói da vez", (r._teste_heroi_da_vez() or {}).get("id") == h["id"])
    await T.ir_para(r, "monster", gob["id"])
    check("na vez do monstro, current_turn é None", r._game_state_payload()["current_turn"] is None)
    check("na vez do monstro não há herói da vez", r._teste_heroi_da_vez() is None)

    print("[3] Esperar fica de fora na mesa")
    await T.ir_para(r, "hero", h["id"])
    check("herói de teste: pode_esperar falso", r._pode_esperar(h) is False)
    chaves_de_erro(r)
    idx = r.test_combat["index"]
    await r.handle_esperar_vez(h["id"])
    check("esperar_vez do herói de teste recusa com o erro da mesa",
          r._chaves == ["erro.esperar_indisponivel_na_mesa"] and r.test_combat["index"] == idx)

    print("[4] partida real com Mestre: nada muda")
    real = MM.playing_room_com_mestre()
    await MM.add(real, "h1", "Victor")
    real.players["h1"].update({"class_id": "warrior", "alive": True, "pos": [1, 1]})
    await real.handle_mestre_adicionar_heroi_teste("m1", "mage", 2, 2)
    check("o Mestre de uma partida real não cria herói de teste", not any(p.get("test_hero") for p in real.players.values()))
    check("nenhum herói da partida real ganha controlador", not any(p.get("controlador") for p in real.players.values()))
    check("fora da mesa, a vez do payload é a da iniciativa", real._vez_payload() == real.current_pid())
    check("fora da mesa, não há herói da vez da mesa", real._teste_heroi_da_vez() is None)

    print(f"\n{'✅ OK' if not FAIL else '❌ FALHOU'} ({PASS} ok, {FAIL} falha)")
    sys.exit(1 if FAIL else 0)

asyncio.run(main())
