"""Resistência Absoluta e Espírito Indomável como reações.
Roda da raiz: python -X utf8 tools/test_reacoes_de_resistencia.py"""
import asyncio, json, sys, os
try: sys.stdout.reconfigure(encoding="utf-8")
except Exception: pass
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import server as S
from server import GameRoom, make_player

PASS = 0; FAIL = 0
def check(name, cond):
    global PASS, FAIL
    if cond: PASS += 1; print(f"  ✅ {name}")
    else:    FAIL += 1; print(f"  ❌ {name}")

def sala(tid, resposta=True):
    r = GameRoom("TEST"); perguntas = []
    async def noop(*a, **k): pass
    async def responde(pid, msg, *a, **k):
        if msg.get("type") == "sorte_reacao":
            perguntas.append(msg["kind"])
            await r.handle_sorte_reacao(pid, resposta)
    r.gm_say = noop; r.broadcast = noop; r.push_state = noop; r.send_to = responde
    r.phase = "playing"; r.round_num = 1
    p = make_player("h", "Heroi", "warrior", 0)
    p.update(pos=[0, 0], alive=True, connected=True, fome=20, sede=20)
    p["guild_owned"]["tecnicas"] = [tid]; p["guild_equip"]["tecnica"] = tid
    r.players["h"] = p
    return r, p, perguntas

async def main():
    tid = "tecnica_resistencia_absoluta"
    esp = S.guild_item("tecnica_espirito_indomavel")
    check("Espírito exige Resistência", esp["requer"] == tid)

    r, p, q = sala(tid)
    await r._testar_save_reagindo(p, "reflexos", 12)
    check("pergunta antes do teste direto", q == [tid])
    check("aceitar paga 4/4 e entra em recarga 6",
          (p["fome"], p["sede"]) == (16, 16) and r.tecnica_restante(p, tid) == 6)
    check("bônus +4 ativo", r._resistencia_saves_bonus(p) == 4)

    r, p, q = sala(tid)
    await r._save_mostrado(p, "vontade", 12)
    check("pergunta também no teste com dado na tela", q == [tid])

    r, p, q = sala(tid, resposta=False)
    await r._testar_save_reagindo(p, "reflexos", 12)
    check("recusar não gasta nada", (p["fome"], p["sede"]) == (20, 20) and r.tecnica_restante(p, tid) == 0)

    r, p, q = sala(tid); p["fome"] = 1
    await r._testar_save_reagindo(p, "reflexos", 12)
    check("sem fome não pergunta", q == [])

    tid = "tecnica_espirito_indomavel"
    r, p, q = sala(tid); p["perde_turno"] = True
    await r._start_initiative_player_turn(p)
    check("atordoado: pergunta ao abrir a vez", q == [tid])
    check("aceitar devolve a vez",
          not p.get("_vez_perdida") and not p["action_done"] and p["moves_left"] > 0)
    r, p, q = sala(tid, resposta=False); p["perde_turno"] = True
    await r._start_initiative_player_turn(p)
    check("recusar: perde a vez", p.get("_vez_perdida") == "imobilizado")
    r, p, q = sala(tid); p["perde_turno"] = True; p["dormindo"] = True; p["dormindo_rodadas"] = 3
    await r._start_initiative_player_turn(p)
    check("dormindo também: não oferece", q == [])
    r._cancelar_timer_turno()

    # a resposta chega pelo MESMO laço da conexão que mandou o comando
    nome = "handle_move"
    fila = asyncio.Queue(); enviados = []
    class WS:
        async def send(self, texto): enviados.append(json.loads(texto))
        def __aiter__(self): return self
        async def __anext__(self):
            m = await fila.get()
            if m is None: raise StopAsyncIteration
            return json.dumps(m)
    original = GameRoom.handle_move
    resolvido = asyncio.Event()
    async def move_com_teste(self, pid, *a, **k):
        p = self.players[pid]
        p["guild_owned"]["tecnicas"] = ["tecnica_resistencia_absoluta"]
        p["guild_equip"]["tecnica"] = "tecnica_resistencia_absoluta"
        p.update(fome=20, sede=20)
        await self._testar_save_reagindo(p, "reflexos", 12)
        if self._resistencia_saves_bonus(p) == 4: resolvido.set()
    GameRoom.handle_move = move_com_teste
    tarefa = asyncio.create_task(S.handler(WS()))
    try:
        await fila.put({"type": "create_room", "name": "A"})
        await fila.put({"type": "select_class", "class_id": "warrior"})
        await fila.put({"type": "start_game"})
        await fila.put({"type": "enter_dungeon"})
        await fila.put({"type": "move", "dx": 1, "dy": 0})
        for _ in range(200):
            if any(m.get("type") == "sorte_reacao" for m in enviados): break
            await asyncio.sleep(0.05)
        check("o aviso chega ao cliente", any(m.get("type") == "sorte_reacao" for m in enviados))
        await fila.put({"type": "sorte_reacao", "usar": True})
        try: await asyncio.wait_for(resolvido.wait(), 3)
        except asyncio.TimeoutError: pass
        check("a resposta é lida no meio do comando", resolvido.is_set())
    finally:
        GameRoom.handle_move = original
        await fila.put(None)
        await asyncio.wait({tarefa}, timeout=20)
        tarefa.cancel()

    print(f"\n{PASS} ok, {FAIL} falhas")
    sys.stdout.flush()
    os._exit(1 if FAIL else 0)

asyncio.run(main())
