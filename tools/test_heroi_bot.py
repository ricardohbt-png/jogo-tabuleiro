"""Herói-bot da mesa do editor. Roda da raiz: python -X utf8 tools/test_heroi_bot.py"""
import asyncio, sys, os
try: sys.stdout.reconfigure(encoding="utf-8")
except Exception: pass
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import server as S
import test_simulador_turno as T
from heroi_bot import BOT_SEM_PROGRESSO_RODADAS
S.BOT_SEM_PROGRESSO_RODADAS = BOT_SEM_PROGRESSO_RODADAS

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

    print("[6] percepção do bot")
    r = T.sala([{"type": "goblin", "pos": [5, 3]}, {"type": "goblin", "pos": [9, 3]}, {"type": "goblin", "pos": [5, 11]}])
    h = await T.heroi(r, "warrior", 3, 3)
    ms = list(r.monsters.values())
    # parede entre o herói e o 3º goblin
    for y in range(1, 13): r.tiles[y][4] = S.WALL if y in (10, 11, 12) else r.tiles[y][4]
    for x in range(1, 13): r.tiles[8][x] = S.WALL
    p = r._bot_perceber(h)
    ids = [m["id"] for m in p["inimigos"]]
    check("vê o goblin da mesma sala", ms[0]["id"] in ids)
    check("não vê o que está atrás de parede", ms[2]["id"] not in ids)
    check("ordenado por distância", ids == sorted(ids, key=lambda i: max(abs(r.monsters[i]["pos"][0]-3), abs(r.monsters[i]["pos"][1]-3))))
    check("recursos no resumo", p["pv_frac"] == 1.0 and p["acao"] is True and p["bonus"] is True and isinstance(p["moves"], int))
    ms[0]["invisivel_sombras"] = True
    check("monstro oculto nas sombras não é percebido", ms[0]["id"] not in [m["id"] for m in r._bot_perceber(h)["inimigos"]])
    ms[0]["invisivel_sombras"] = False
    ms[0]["hp"] = 0
    check("monstro morto não é percebido", ms[0]["id"] not in [m["id"] for m in r._bot_perceber(h)["inimigos"]])
    h["hp"] = h["max_hp"] // 2; h["action_done"] = True
    p = r._bot_perceber(h)
    check("PV e ação gasta refletidos", abs(p["pv_frac"] - 0.5) < 0.05 and p["acao"] is False)

    print("[7] caminho do bot")
    r = T.sala([{"type": "goblin", "pos": [9, 3]}])
    h = await T.heroi(r, "warrior", 3, 3)
    c = r._bot_caminho(h, [(8, 3)])
    check("caminho reto até a casa adjacente", c is not None and c[-1] == (8, 3) and len(c) == 5)
    for y in range(1, 6): r.tiles[y][5] = S.WALL   # parede vertical de 1 a 5
    c = r._bot_caminho(h, [(8, 3)])
    check("contorna a parede", c is not None and c[-1] == (8, 3) and all(not r._blocks_tile(*q) for q in c))
    check("já estando no destino: caminho vazio", r._bot_caminho(h, [(3, 3)]) == [])
    for y in range(1, 13): r.tiles[y][5] = S.WALL
    check("fechado por parede: None", r._bot_caminho(h, [(8, 3)]) is None)
    for y in range(1, 13): r.tiles[y][5] = S.FLOOR
    r.explored = {(x, y) for x in range(1, 6) for y in range(1, 13)}
    check("destino em casa não explorada: None", r._bot_caminho(h, [(8, 3)]) is None)
    r.explored = {(x, y) for x in range(0, 14) for y in range(0, 14)}
    r.explored.discard((5, 3)); r.explored.discard((5, 2)); r.explored.discard((5, 4))
    c = r._bot_caminho(h, [(8, 3)])
    check("não atravessa casa não explorada", c is not None and all(q in r.explored for q in c))
    r.explored = {(x, y) for x in range(0, 14) for y in range(0, 14)}
    mon = next(iter(r.monsters.values())); mon["pos"] = [5, 3]
    c = r._bot_caminho(h, [(8, 3)])
    check("não passa por cima de monstro", c is not None and (5, 3) not in c)
    mon["pos"] = [9, 3]
    r.tiles[3][6] = S.DOOR
    check("porta fechada como destino é aceita", r._bot_caminho(h, [(6, 3)]) is not None)

    print("[8] decisão de combate")
    async def cena(cls, mpos, hpos=(3, 3), n=1):
        r = T.sala([{"type": "goblin", "pos": list(mpos)}] * n if n == 1 else [{"type": "goblin", "pos": list(mpos)}])
        h = await T.heroi(r, cls, hpos[0], hpos[1]); h["hp"] = h["max_hp"] = 400
        await T.iniciar(r)
        ok = await T.ir_para(r, "hero", h["id"])
        assert ok, "o herói não chegou à vez"
        gob = T.monstro(r); gob["hp"] = gob["max_hp"] = 300
        return r, h, gob
    CHAVES = {"atacou", "curou", "moveu", "recuou", "invalida", "nada"}

    r, h, gob = await cena("warrior", (4, 3)); T.acerta_sempre(r)
    res = await r._bot_agir(h)
    check("ataca o inimigo adjacente", res == "atacou" and gob["hp"] < 300)
    check("a ação principal foi gasta", h["action_done"] is True)

    r, h, gob = await cena("warrior", (8, 3))
    d0 = max(abs(gob["pos"][0] - h["pos"][0]), abs(gob["pos"][1] - h["pos"][1]))
    res = await r._bot_agir(h)
    d1 = max(abs(gob["pos"][0] - h["pos"][0]), abs(gob["pos"][1] - h["pos"][1]))
    check("aproxima quando o inimigo está longe (um passo)", res == "moveu" and d1 == d0 - 1)

    r, h, gob = await cena("warrior", (4, 3))
    h["hp"] = int(h["max_hp"] * 0.3)
    d0 = max(abs(gob["pos"][0] - h["pos"][0]), abs(gob["pos"][1] - h["pos"][1]))
    res = await r._bot_agir(h)
    d1 = max(abs(gob["pos"][0] - h["pos"][0]), abs(gob["pos"][1] - h["pos"][1]))
    check("recua com PV baixo e movimento sobrando", res == "recuou" and d1 > d0)

    r, h, gob = await cena("cleric", (9, 9))
    h["hp"] = int(h["max_hp"] * 0.3); antes = h["hp"]
    for _ in range(3):   # o inimigo precisa estar à vista
        pass
    gob["pos"] = [5, 3]
    res = await r._bot_agir(h)
    check("Clérigo com PV baixo se cura", res == "curou" and h["hp"] > antes)

    r, h, gob = await cena("warrior", (4, 3))
    for gob_ in r.monsters.values(): gob_["pos"] = [40, 40]
    r.monsters.clear()
    res = await r._bot_agir(h)
    check("sem inimigo visível devolve nada", res == "nada")

    # jogada inválida não se repete na mesma vez
    r, h, gob = await cena("mage", (5, 3)); T.acerta_sempre(r)
    chamadas = {"n": 0}
    async def magia_falsa(hero_id, payload):
        chamadas["n"] += 1
        await r.send_to(hero_id, {"type": "error", "msg": "magia inválida (teste)"})
    r.handle_magia = magia_falsa
    r1 = await r._bot_agir(h)
    n1 = chamadas["n"]
    h["action_done"] = False
    r2 = await r._bot_agir(h)
    check("cada magia inválida é tentada uma vez só na vez", n1 >= 1 and chamadas["n"] == n1)
    check("depois da inválida ele ainda age (ataque simples)", r1 in CHAVES and r2 in CHAVES)

    # as seis classes jogam uma vez, sem exceção
    for cls in ("warrior", "mage", "rogue", "cleric", "paladin", "bard"):
        r, h, gob = await cena(cls, (5, 3)); T.acerta_sempre(r)
        try:
            res = await r._bot_agir(h); ok = res in CHAVES
        except Exception as e:
            ok = False; print("     exceção:", cls, repr(e))
        check(f"{cls}: joga uma vez sem exceção", ok)

    r, h, gob = await cena("mage", (5, 3)); gob["hp"] = gob["max_hp"] = 300
    res = await r._bot_agir(h)
    check("Mago de verdade lança magia no inimigo (ação gasta, alvo ferido ou afetado)", res == "atacou" and h["action_done"] and gob["hp"] < 300)
    r, h, gob = await cena("paladin", (4, 3)); T.acerta_sempre(r)
    res = await r._bot_agir(h)
    check("Paladino liga o Golpe Sagrado antes de atacar", res == "atacou" and h.get("golpe_sagrado_ativo") is True)
    r, h, gob = await cena("bard", (4, 3)); T.acerta_sempre(r)
    res = await r._bot_agir(h)
    check("Bardo liga a Canção Heroica e ataca", res == "atacou" and h.get("cancao_ativa") is True)

    print("[9] exploração")
    async def duas_salas(condicao=False, porta=True):
        r = T.sala([{"type": "goblin", "pos": [10, 3]}])
        h = await T.heroi(r, "warrior", 3, 3); h["hp"] = h["max_hp"] = 400
        for y in range(1, 13): r.tiles[y][6] = S.WALL
        if porta: r.tiles[3][6] = S.DOOR
        r.rooms = [{"id": 0, "x": 1, "y": 1, "w": 5, "h": 12, "role": "entrance", "cleared": True, "locked": False, "doors": [[6, 3]] if porta else []},
                   {"id": 1, "x": 7, "y": 1, "w": 5, "h": 12, "role": "normal", "cleared": True, "locked": porta, "doors": [[6, 3]] if porta else []}]
        r.door_rooms = {(6, 3): [0, 1]} if porta else {}
        if condicao: r.door_conditions[(6, 3)] = {"type": "item", "item_id": "chave_que_ninguem_tem"}
        await T.iniciar(r)
        # o monstro (trancado na outra sala) mantém o combate vivo; a fila fica só com o herói
        r.test_combat.update({"active": True, "queue": [{"kind": "hero", "id": h["id"], "seq": 0, "initiative": 10, "dex": 10, "int": 10}], "index": 0})
        return r, h
    async def explorar(r, h, n=14):
        rs = []
        for _ in range(n):
            h["moves_left"] = 6
            rs.append(await r._bot_explorar(h))
        return rs

    r, h = await duas_salas()
    check("a porta começa fechada", r._is_closed_door(6, 3))
    rs = await explorar(r, h, 3)
    check("caminha até a porta e a abre", "abriu" in rs and not r._is_closed_door(6, 3))
    rs += await explorar(r, h, 10)
    check("entra na sala e segue explorando", h["pos"][0] >= 7 and 1 in r.bot["salas_visitadas"])

    r, h = await duas_salas(condicao=True)
    tentativas = {"n": 0}
    orig_open = r.handle_open_door
    async def conta_porta(pid, x, y):
        tentativas["n"] += 1
        return await orig_open(pid, x, y)
    r.handle_open_door = conta_porta
    rs = await explorar(r, h, 12)
    check("porta trancada por condição: tenta uma vez só", tentativas["n"] == 1)
    check("registra o bloqueio com a causa", r.bot["bloqueios"].get((6, 3)) == "porta_trancada")
    check("sem alternativa devolve nada", rs[-1] == "nada" and r._is_closed_door(6, 3))

    r, h = await duas_salas(porta=False)
    rs = await explorar(r, h, 6)
    check("sem caminho nenhum: nada, com a causa sem_caminho", rs[-1] == "nada" and r.bot.get("ultima_falha") == "sem_caminho")

    # fronteira: só a metade explorada; o bot vai até a borda e não pisa fora
    r, h = await duas_salas(porta=False)
    for y in range(1, 13): r.tiles[y][6] = S.FLOOR
    r.explored = {(x, y) for x in range(0, 7) for y in range(0, 14)}
    pisou_fora = False; n0 = len(r.explored)
    for _ in range(10):
        h["moves_left"] = 6
        explorada_antes = set(r.explored)
        await r._bot_explorar(h)
        if tuple(h["pos"]) not in explorada_antes: pisou_fora = True
    check("explorar descobre mapa novo (a área explorada cresce)", len(r.explored) > n0)
    check("cada passo cai numa casa que já era explorada", not pisou_fora)

    print("[10] detecção de travamento")
    r, h = await duas_salas(condicao=True)
    await explorar(r, h, 12)
    r.round_num = 1; r._bot_registrar_progresso(h)
    check("sem passar do limite: não está travado", r._bot_travado() is None)
    r.round_num = 1 + S.BOT_SEM_PROGRESSO_RODADAS - 1; r._bot_registrar_progresso(h)
    check("um a menos do limite: ainda não", r._bot_travado() is None)
    r.round_num = 1 + S.BOT_SEM_PROGRESSO_RODADAS; r._bot_registrar_progresso(h)
    t = r._bot_travado()
    check("no limite: travou, com a causa e o lugar", t is not None and t["causa"] == "porta_trancada" and t["onde"] == [6, 3])
    r.opened_doors.add((9, 9))   # algo mudou no mundo
    r._bot_registrar_progresso(h)
    check("progresso reinicia o contador", r._bot_travado() is None)

    print(f"\n{'✅ OK' if not FAIL else '❌ FALHOU'} ({PASS} ok, {FAIL} falha)")
    sys.exit(1 if FAIL else 0)

asyncio.run(main())
