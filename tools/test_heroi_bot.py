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

async def assenta(r, limite=15.0):
    """Espera a mesa automática terminar (ela joga os atores automáticos com pausa, fora da mensagem)."""
    t = getattr(r, "_mesa_tarefa", None)
    if t is not None and not t.done():
        await asyncio.wait_for(asyncio.shield(t), limite)


async def main():
    print("[1] marcar o herói automático")
    r = T.sala([{"type": "goblin", "pos": [8, 8]}])
    h = await T.heroi(r, "warrior", 3, 3)
    check("sem marcar: nenhum herói em IA no payload", r._game_state_payload()["bot"]["herois"] == [])
    await r.handle_teste_bot_ligar(T.MASTER, h["id"], True)
    check("ligar marca o herói", r.bot["herois"] == [h["id"]] and r._bot_ativo(h))
    check("o payload traz o bloco bot", r._game_state_payload()["bot"]["herois"] == [h["id"]])

    print("[2] vários heróis em IA")
    h2 = await T.heroi(r, "mage", 4, 4)
    await r.handle_teste_bot_ligar(T.MASTER, h2["id"], True)
    check("marcar o segundo mantém o primeiro", set(r.bot["herois"]) == {h["id"], h2["id"]} and r._bot_ativo(h) and r._bot_ativo(h2))

    print("[3] desligar")
    await r.handle_teste_bot_ligar(T.MASTER, h2["id"], False)
    check("desligar tira só aquele", r.bot["herois"] == [h["id"]] and not r._bot_ativo(h2))
    await r.handle_teste_bot_ligar(T.MASTER, h2["id"], False)
    check("desligar quem não está em IA não mexe nos outros", r.bot["herois"] == [h["id"]])

    print("[4] pedidos que não valem: nada acontece, sem erro")
    r._errs.clear(); antes = list(r.bot["herois"])
    await r.handle_teste_bot_ligar("intruso", h2["id"], True)
    await r.handle_teste_bot_ligar(T.MASTER, "heroi_que_nao_existe", True)
    await r.handle_teste_bot_ligar(T.MASTER, None, True)
    mon = next(iter(r.monsters))
    await r.handle_teste_bot_ligar(T.MASTER, mon, True)
    check("pid que não é o Mestre / herói inexistente / id nulo / monstro: bot intacto", r.bot["herois"] == antes)
    check("nenhum erro", not r._errs)
    r.players["jogador_real"] = {"id": "jogador_real", "class_id": "warrior", "alive": True}
    await r.handle_teste_bot_ligar(T.MASTER, "jogador_real", True)
    check("herói que não é de teste não vira bot", r.bot["herois"] == antes)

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
        await T.iniciar(r); await assenta(r)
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
        await T.iniciar(r); await assenta(r)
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

    print("[11] o bot na fila (velocidade normal)")
    async def fila_com_bot(mpos=(4, 3), extra_heroi=None):
        r = T.sala([{"type": "goblin", "pos": list(mpos)}])
        h = await T.heroi(r, "warrior", 3, 3); h["hp"] = h["max_hp"] = 600
        outro = None
        if extra_heroi:
            outro = await T.heroi(r, extra_heroi, 2, 4); outro["hp"] = outro["max_hp"] = 600
        await r.handle_teste_bot_ligar(T.MASTER, h["id"], True)
        r.bot["pausa"] = 0
        T.acerta_sempre(r)
        gob = T.monstro(r); gob["hp"] = gob["max_hp"] = 400
        return r, h, gob, outro

    r, h, gob, _ = await fila_com_bot()
    await T.iniciar(r); await assenta(r)
    for _ in range(4):
        a = r._teste_combate_ator()
        if a["kind"] == "monster" and r.master_manual_mid == a["id"] and r.bot.get("acoes", {}).get("atacou"):
            break
        await r.handle_teste_encerrar_vez(T.MASTER); await assenta(r)
    check("a vez do herói automático acabou sozinha e a fila chegou ao monstro do Mestre",
          r._teste_combate_ator()["kind"] == "monster" and r.master_manual_mid == r._teste_combate_ator()["id"])
    check("o bot atacou o goblin", gob["hp"] < 400 and r.bot["acoes"].get("atacou", 0) >= 1)
    check("o bot não deixou a trava de vez ligada", not r.bot.get("jogando"))

    r, h, gob, _ = await fila_com_bot(mpos=(8, 3))
    empurroes = {"n": 0}
    orig_push = r.push_state
    async def conta_push(*a, **k):
        empurroes["n"] += 1
        return await orig_push(*a, **k)
    r.push_state = conta_push
    await T.iniciar(r); await assenta(r)
    for _ in range(4):
        if r.bot.get("acoes"): break
        await r.handle_teste_encerrar_vez(T.MASTER); await assenta(r)
    acoes = sum(r.bot.get("acoes", {}).values())
    check("o estado é enviado entre as ações do bot", acoes >= 2 and empurroes["n"] >= acoes)

    r, h, gob, _ = await fila_com_bot()
    async def explode(hero): raise RuntimeError("falha de teste na decisão")
    r._bot_agir = explode
    await T.iniciar(r); await assenta(r)
    for _ in range(4):
        if r.bot.get("acoes", {}).get("erro"): break
        await r.handle_teste_encerrar_vez(T.MASTER); await assenta(r)
    check("exceção na decisão: o erro entra no relatório", r.bot["acoes"].get("erro", 0) >= 1)
    check("exceção na decisão: a fila continua (chegou ao monstro)", r._teste_combate_ator()["kind"] == "monster")

    r, h, gob, _ = await fila_com_bot()
    async def mata_o_bot(hero):
        hero["alive"] = False; hero["hp"] = 0
        return "atacou"
    r._bot_agir = mata_o_bot
    await T.iniciar(r); await assenta(r)
    for _ in range(4):
        if not r.test_combat.get("active"): break
        await r.handle_teste_encerrar_vez(T.MASTER); await assenta(r)
    check("o herói automático morre na própria vez: a fila fecha", r.test_combat.get("ended_reason") == "herois_eliminados")

    r, h, gob, outro = await fila_com_bot(extra_heroi="mage")
    await T.iniciar(r); await assenta(r)
    esperou_manual = False
    for _ in range(8):
        a = r._teste_combate_ator()
        if a["kind"] == "hero" and a["id"] == outro["id"]:
            esperou_manual = True; break
        await r.handle_teste_encerrar_vez(T.MASTER); await assenta(r)
    check("o herói manual ao lado do automático continua esperando o Mestre", esperou_manual and r._teste_combate_ator()["id"] == outro["id"])

    r, h, gob, _ = await fila_com_bot()
    async def devagar(hero):
        await asyncio.sleep(0.2)
        return "nada"
    r._bot_agir = devagar
    await T.iniciar(r); await assenta(r)    # se o bot joga na hora de iniciar, a vez dele já passou
    r.test_combat.update({"active": True, "queue": [{"kind": "hero", "id": h["id"], "seq": 0, "initiative": 10, "dex": 10, "int": 10},
                                                    {"kind": "monster", "id": gob["id"], "seq": 1, "initiative": 5, "dex": 10, "int": 10}], "index": 0})
    tarefa = asyncio.create_task(r._bot_jogar_vez(h))
    await asyncio.sleep(0.05)
    idx0 = r.test_combat["index"]
    await r.handle_teste_encerrar_vez(T.MASTER); await assenta(r)
    check("o Mestre encerrar a vez durante a jogada do bot é ignorado", r.test_combat["index"] == idx0 and r.bot.get("jogando"))
    await tarefa
    check("terminada a jogada a trava solta", not r.bot.get("jogando"))

    r, h, gob, _ = await fila_com_bot()
    await r.handle_teste_bot_ligar(T.MASTER, h["id"], False)
    await T.iniciar(r); await assenta(r)
    for _ in range(3):
        if r._teste_combate_ator()["kind"] == "hero": break
        await r.handle_teste_encerrar_vez(T.MASTER); await assenta(r)
    check("sem herói marcado o herói de teste espera o Mestre como sempre", r._teste_combate_ator()["kind"] == "hero" and not r.bot.get("acoes"))

    print("[12] rodar tudo, parar e relatório")
    async def mesa_tudo(hp_heroi=600, hp_monstro=400, mpos=(6, 3), manual=True):
        r = T.sala([{"type": "goblin", "pos": list(mpos)}])
        h = await T.heroi(r, "warrior", 3, 3); h["hp"] = h["max_hp"] = hp_heroi
        await r.handle_teste_bot_ligar(T.MASTER, h["id"], True)
        T.acerta_sempre(r)
        gob = T.monstro(r); gob["hp"] = gob["max_hp"] = hp_monstro
        gob["control_mode"] = "manual" if manual else "auto"
        r._msgs = []
        orig = r.send_to
        async def grava(pid, msg, *a, **k):
            if isinstance(msg, dict): r._msgs.append(msg)
            return await orig(pid, msg, *a, **k)
        r.send_to = grava
        return r, h, gob
    async def rodar(r, limite=30):
        await r.handle_teste_bot_rodar(T.MASTER)
        tarefa = getattr(r, "_bot_tarefa", None)
        if tarefa is not None:
            await asyncio.wait_for(tarefa, limite)
        return r.bot.get("relatorio")
    ZERADAS = ("atacou", "curou", "moveu", "recuou", "abriu", "invalida", "erro")

    r, h, gob = await mesa_tudo(hp_monstro=8)
    rel = await rodar(r)
    check("herói forte contra goblin fraco: venceu", rel is not None and rel["resultado"] == "venceu")
    check("o relatório tem rodadas, ações e o PV final", rel["rodadas"] >= 1 and rel["acoes"]["atacou"] >= 1 and rel["pv_final"] == h["hp"])
    check("o relatório lista toda ação, mesmo a que não houve", all(k in rel["acoes"] for k in ZERADAS))
    check("o relatório conta o monstro derrotado", rel["mortes"] == 1 and rel["travou_em"] is None)
    check("terminou: sem rodando, velocidade normal", not r.bot["rodando"] and r.bot["velocidade"] == "normal")
    check("o payload leva o relatório", r._game_state_payload()["bot"]["relatorio"]["resultado"] == "venceu")
    check("o relatório foi enviado uma vez", sum(1 for m in r._msgs if m.get("type") == "bot_relatorio") == 1)

    r, h, gob = await mesa_tudo(hp_heroi=1, hp_monstro=2000, mpos=(4, 3))
    gob["atk_bonus"] = 40
    r._rolar_ataque = lambda *a, **k: (True, 15, 15, False, None)
    rel = await rodar(r)
    check("herói fraco contra monstro forte: morreu", rel["resultado"] == "morreu" and rel["pv_final"] <= 0)

    r, h, gob = await mesa_tudo(mpos=(10, 3), manual=False)
    for y in range(1, 13): r.tiles[y][6] = S.WALL
    r.tiles[3][6] = S.DOOR
    r.rooms = [{"id": 0, "x": 1, "y": 1, "w": 5, "h": 12, "role": "entrance", "cleared": True, "locked": False, "doors": [[6, 3]]},
               {"id": 1, "x": 7, "y": 1, "w": 5, "h": 12, "role": "normal", "cleared": True, "locked": True, "doors": [[6, 3]]}]
    r.door_rooms = {(6, 3): [0, 1]}
    r.door_conditions[(6, 3)] = {"type": "item", "item_id": "chave_que_ninguem_tem"}
    rel = await rodar(r)
    check("porta trancada sem saída: travou", rel["resultado"] == "travou")
    check("travou diz onde e por quê", rel["travou_em"] is not None and rel["travou_em"]["causa"] == "porta_trancada" and rel["travou_em"]["onde"] == [6, 3])

    r, h, gob = await mesa_tudo(hp_monstro=100000, mpos=(4, 3))
    r.bot["teto"] = 3
    rel = await rodar(r, limite=20)
    check("teto de rodadas: resultado teto, sem laço infinito", rel["resultado"] == "teto" and 3 <= rel["rodadas"] <= 3 + 6)

    r, h, gob = await mesa_tudo(hp_monstro=100000, mpos=(4, 3))
    r.bot["teto"] = 500
    chamadas = {"n": 0}
    orig_av = r._teste_combate_avancar
    async def avancar_e_para():
        chamadas["n"] += 1
        if chamadas["n"] == 2:
            await r.handle_teste_bot_parar(T.MASTER)
        return await orig_av()
    r._teste_combate_avancar = avancar_e_para
    rel = await rodar(r, limite=20)
    check("parar no meio: resultado parado, logo em seguida", rel["resultado"] == "parado" and chamadas["n"] <= 4)
    check("parado também devolve a velocidade normal", not r.bot["rodando"] and r.bot["velocidade"] == "normal")

    r, h, gob = await mesa_tudo(hp_monstro=100000)
    modos = []
    orig_ia = r._teste_combate_jogar_ia
    async def espia_ia(m):
        modos.append(m.get("control_mode"))
        return await orig_ia(m)
    r._teste_combate_jogar_ia = espia_ia
    r.bot["teto"] = 2
    await rodar(r)
    check("monstro Manual joga pela IA durante o rodar tudo", modos and all(m == "auto" for m in modos))
    check("e volta a Manual quando acaba", gob["control_mode"] == "manual")

    r = T.sala([{"type": "goblin", "pos": [8, 8]}])
    r._chaves = []
    orig_send = r.send_to
    async def grava_erro(pid, msg, *a, **k):
        if isinstance(msg, dict) and msg.get("type") == "error": r._chaves.append(getattr(msg.get("msg"), "key", None))
        return await orig_send(pid, msg, *a, **k)
    r.send_to = grava_erro
    await r.handle_teste_bot_rodar(T.MASTER)
    check("sem herói de teste: recusa com o erro certo", r._chaves == ["erro.rodar_tudo_sem_heroi"])
    check("a recusa não deixa nada rodando", not r.bot["rodando"] and getattr(r, "_bot_tarefa", None) is None)
    await r.handle_teste_bot_rodar("intruso")
    check("quem não é o Mestre é ignorado em silêncio", r._chaves == ["erro.rodar_tudo_sem_heroi"])

    r, h, gob = await mesa_tudo(hp_monstro=100000, mpos=(4, 3))
    r.bot["teto"] = 2
    await r.handle_teste_bot_rodar(T.MASTER)
    segunda = r._bot_tarefa
    await r.handle_teste_bot_rodar(T.MASTER)
    check("rodar de novo durante o rodar tudo não cria outra tarefa", r._bot_tarefa is segunda)
    await asyncio.wait_for(segunda, 20)

    print("[13] perseguir o inimigo que sumiu de vista")
    r = T.sala([{"type": "goblin", "pos": [11, 11]}])
    h = await T.heroi(r, "warrior", 2, 2); h["hp"] = h["max_hp"] = 400
    await T.iniciar(r); await assenta(r)
    r.test_combat.update({"active": True, "queue": [{"kind": "hero", "id": h["id"], "seq": 0, "initiative": 10, "dex": 10, "int": 10}], "index": 0})
    gob = T.monstro(r)
    r._bot_definir(h, True)   # direto: mede a decisão, sem a tomada de vez
    r._heroi_enxerga_monstro = lambda hero, m: True
    saida = []
    await r._bot_uma_acao(h, saida)
    check("vendo o inimigo, o bot guarda onde ele estava", tuple(gob["pos"]) in {tuple(p) for p in r.bot.get("rastro", [])})
    r._heroi_enxerga_monstro = lambda hero, m: False
    gob["pos"] = [1, 12]            # o inimigo fugiu para longe do rastro
    h["moves_left"] = 6
    antes = r._bot_dist(h["pos"], r.bot["rastro"][0])
    res = await r._bot_explorar(h)
    check("sem ver ninguém, o bot vai até onde o viu pela última vez", res == "moveu" and r._bot_dist(h["pos"], r.bot["rastro"][0]) < antes)
    for _ in range(12):
        h["moves_left"] = 6
        await r._bot_explorar(h)
    check("chegou ao rastro e nada: o rastro é descartado", not r.bot.get("rastro"))

    print("[14] alvo na diagonal: o bot se posiciona em vez de ficar parado")
    r = T.sala([{"type": "goblin", "pos": [5, 3]}])
    h = await T.heroi(r, "warrior", 4, 2); h["hp"] = h["max_hp"] = 400
    await T.iniciar(r); await assenta(r)
    r.test_combat.update({"active": True, "queue": [{"kind": "hero", "id": h["id"], "seq": 0, "initiative": 10, "dex": 10, "int": 10}], "index": 0})
    gob = T.monstro(r)
    r._bot_definir(h, True)   # direto: mede a decisão, sem a tomada de vez
    h["moves_left"] = 6; h["action_done"] = False
    sem_alcance = not r._alvo_no_alcance_arma(h, gob)
    res = await r._bot_agir(h)
    check("a espada não alcança na diagonal (premissa do cenário)", sem_alcance)
    check("o bot anda para uma casa de onde alcança", res == "moveu" and r._alvo_no_alcance_arma(h, gob))

    print("[15] achados da revisão final")
    # 1. o rodar tudo devolve cada monstro ao modo que ele tinha (semi inclusive)
    r, h, gob = await mesa_tudo(hp_monstro=100000)
    gob["control_mode"] = "semi"
    r.bot["teto"] = 2
    await rodar(r)
    check("monstro em Semi volta a Semi depois do rodar tudo", gob["control_mode"] == "semi")

    # 2. trocar ou desmarcar o 🤖 no meio do rodar tudo é ignorado
    r, h, gob = await mesa_tudo(hp_monstro=100000, mpos=(4, 3))
    r.bot["teto"] = 2
    await r.handle_teste_bot_rodar(T.MASTER)
    await r.handle_teste_bot_ligar(T.MASTER, h["id"], False)
    check("desmarcar durante o rodar tudo não vale", h["id"] in r.bot["herois"])
    await asyncio.wait_for(r._bot_tarefa, 20)
    await r.handle_teste_bot_ligar(T.MASTER, h["id"], False)
    check("terminado o rodar tudo o interruptor volta a valer", h["id"] not in r.bot["herois"])

    # 3. qualquer falha no fim ainda solta o rodar tudo
    r, h, gob = await mesa_tudo(hp_monstro=100000)
    await r.handle_teste_bot_rodar(T.MASTER)
    h["alive"] = False; h["hp"] = 0    # o herói cai antes de a tarefa começar
    await asyncio.wait_for(r._bot_tarefa, 20)
    check("herói que sumiu: não fica rodando para sempre e há relatório", not r.bot["rodando"] and r.bot["relatorio"] is not None)
    r, h, gob = await mesa_tudo(hp_monstro=100000)
    r.bot["teto"] = 2
    def quebra(*a, **k): raise RuntimeError("falha de teste no relatório")
    r._bot_relatorio = quebra
    await r.handle_teste_bot_rodar(T.MASTER)
    await asyncio.wait_for(r._bot_tarefa, 20)
    check("relatório que falha: o rodar tudo mesmo assim termina e solta a trava", not r.bot["rodando"] and r.bot["velocidade"] == "normal")
    await r.handle_teste_bot_rodar(T.MASTER)
    check("e dá para rodar de novo", r.bot["rodando"] or getattr(r, "_bot_tarefa", None) is not None)
    r.bot["parar"] = True
    await asyncio.wait_for(r._bot_tarefa, 20)

    # 4. sem movimento sobrando o bot não tenta andar (nada de recusa a cada vez)
    r = T.sala([{"type": "goblin", "pos": [11, 11]}])
    h = await T.heroi(r, "warrior", 2, 2); h["hp"] = h["max_hp"] = 400
    await T.iniciar(r); await assenta(r)
    r.test_combat.update({"active": True, "queue": [{"kind": "hero", "id": h["id"], "seq": 0, "initiative": 10, "dex": 10, "int": 10}], "index": 0})
    await r.handle_teste_bot_ligar(T.MASTER, h["id"], True)
    r._heroi_enxerga_monstro = lambda hero, m: False
    r.bot["rastro"] = [(9, 9)]
    pontes = {"n": 0}
    orig_ponte = r.handle_teste_acao_heroi
    async def conta_ponte(*a, **k):
        pontes["n"] += 1
        return await orig_ponte(*a, **k)
    r.handle_teste_acao_heroi = conta_ponte
    h["moves_left"] = 0
    res = await r._bot_explorar(h)
    check("sem movimento: o bot não manda andar nem gera recusa", res == "nada" and pontes["n"] == 0 and not r._errs)

    # 6. o rodar tudo fecha a vez que já estava aberta antes de avançar
    r, h, gob = await mesa_tudo(hp_monstro=100000)
    r.bot["teto"] = 2
    ordem = []
    of, oa = r._teste_combate_fechar_vez_atual, r._teste_combate_avancar
    async def f(*a, **k): ordem.append("fechar"); return await of(*a, **k)
    async def av(*a, **k): ordem.append("avancar"); return await oa(*a, **k)
    r._teste_combate_fechar_vez_atual, r._teste_combate_avancar = f, av
    await T.iniciar(r)                  # a vez do primeiro ator fica aberta (monstro Manual ou herói)
    ordem.clear()
    await rodar(r)
    check("rodar tudo com vez aberta: fecha antes de avançar", ordem and ordem[0] == "fechar")

    # 8. encerrar a simulação no meio sinaliza a tarefa; um Iniciar logo depois não cria uma 2ª condução
    r, h, gob = await mesa_tudo(hp_monstro=100000, mpos=(4, 3))
    r.bot["teto"] = 500
    chamadas = {"n": 0, "depois": 0}
    oav = r._teste_combate_avancar
    async def av2():
        chamadas["n"] += 1
        if chamadas["n"] == 2:
            await r.handle_teste_encerrar_combate(T.MASTER)
            await r.handle_teste_iniciar_combate(T.MASTER)
        elif chamadas["n"] > 2:
            chamadas["depois"] += 1
        return await oav()
    r._teste_combate_avancar = av2
    rel = await rodar(r, limite=20)
    check("encerrar e iniciar no meio: o rodar tudo para em vez de dirigir a fila nova", rel["resultado"] == "parado" and chamadas["n"] <= 4)

    print("[16] vários heróis em IA, grupo todo e fim de vez real")
    async def mesa2(hp_monstro=400):
        r = T.sala([{"type": "goblin", "pos": [9, 9]}])
        h1 = await T.heroi(r, "warrior", 3, 3); h1["hp"] = h1["max_hp"] = 600
        h2 = await T.heroi(r, "mage", 2, 5); h2["hp"] = h2["max_hp"] = 600
        T.acerta_sempre(r)
        g = T.monstro(r); g["hp"] = g["max_hp"] = hp_monstro
        r.bot["pausa"] = 0
        return r, h1, h2, g

    r, h1, h2, g = await mesa2()
    await r.handle_teste_bot_ligar(T.MASTER, h1["id"], True)
    check("ligar a IA tira o controlador do herói", "controlador" not in h1 or h1.get("controlador") is None)
    await r.handle_teste_bot_ligar(T.MASTER, h1["id"], False)
    check("desligar devolve o controlador ao Mestre", h1.get("controlador") == T.MASTER)

    await r.handle_teste_bot_grupo(T.MASTER, True)
    check("grupo todo em IA liga os dois", set(r.bot["herois"]) == {h1["id"], h2["id"]})
    await r.handle_teste_bot_grupo(T.MASTER, False)
    check("grupo todo manual desliga os dois e devolve o controlador",
          r.bot["herois"] == [] and h1.get("controlador") == T.MASTER and h2.get("controlador") == T.MASTER)

    r, h1, h2, g = await mesa2()
    await r.handle_teste_bot_grupo(T.MASTER, True)
    jogaram = set()
    orig = r._bot_jogar_vez
    async def espia(hero):
        jogaram.add(hero["id"]); return await orig(hero)
    r._bot_jogar_vez = espia
    await T.iniciar(r); await assenta(r)
    for _ in range(4):
        if jogaram == {h1["id"], h2["id"]}: break
        await r.handle_teste_encerrar_vez(T.MASTER); await assenta(r)
    check("dois heróis em IA jogam cada um a sua vez", jogaram == {h1["id"], h2["id"]})

    r, h1, h2, g = await mesa2()
    g["pos"] = [4, 3]                    # ao alcance: o bot usa a ação principal (a Dor Constante só cobra assim)
    h1["maldicoes"] = ["dor_constante"]
    await r.handle_teste_bot_ligar(T.MASTER, h1["id"], True)
    hp0 = h1["hp"]
    await T.iniciar(r); await assenta(r)
    for _ in range(4):
        if h1["hp"] < hp0: break
        await r.handle_teste_encerrar_vez(T.MASTER); await assenta(r)
    check("o bot fecha a vez pelo fim de vez real (a Dor Constante é cobrada)", h1["hp"] < hp0)

    r, h1, h2, g = await mesa2()
    await T.iniciar(r); await assenta(r)
    await T.ir_para(r, "hero", h1["id"])
    h1["action_done"] = False
    await r.handle_teste_bot_ligar(T.MASTER, h1["id"], True)
    a = r._teste_combate_ator()
    check("ligar a IA na vez do herói: o bot termina essa vez e a fila anda", a and a["id"] != h1["id"])

    r, h1, h2, g = await mesa2()
    await r.handle_teste_bot_ligar(T.MASTER, h1["id"], True)
    chaves_bot = []
    orig_send = r.send_to
    async def grava(pid, msg, *a, **k):
        if isinstance(msg, dict) and msg.get("type") == "error": chaves_bot.append(getattr(msg.get("msg"), "key", None))
        return await orig_send(pid, msg, *a, **k)
    r.send_to = grava
    desligou = {}
    orig_uma = r._bot_uma_acao
    async def desliga_no_meio(hero, saida):
        if not desligou:
            desligou["ok"] = True
            await r.handle_teste_bot_ligar(T.MASTER, h1["id"], False)
            desligou["durante"] = h1["id"] in r.bot["herois"]
        return await orig_uma(hero, saida)
    r._bot_uma_acao = desliga_no_meio
    await T.iniciar(r); await assenta(r)
    for _ in range(4):
        if desligou: break
        await r.handle_teste_encerrar_vez(T.MASTER); await assenta(r)
    check("desligar durante a vez do bot é recusado nessa vez", desligou.get("durante") is True and "erro.ia_desliga_na_proxima_vez" in chaves_bot)
    check("e vale a partir da próxima vez dele", h1["id"] not in r.bot["herois"] and h1.get("controlador") == T.MASTER)

    r, h1, h2, g = await mesa2()
    h2.setdefault("animados", []).append({
        "id": "a1", "owner": h2["id"], "pos": [3, 6], "vida_atual": 8, "vida_max": 8,
        "movimento": 6, "moves_left": 6, "tipo": "skeleton", "nome": "Esqueleto",
        "porte": "medio", "acted": False, "dex": 10})
    await r.handle_teste_bot_ligar(T.MASTER, h2["id"], True)
    await T.iniciar(r); await assenta(r)
    for _ in range(4):
        if h2["animados"][0].get("acted"): break
        await r.handle_teste_encerrar_vez(T.MASTER); await assenta(r)
    check("herói em IA com servos: o bot comanda os servos", h2["animados"][0].get("acted") is True)
    check("e a janela fecha (a fila não para nela)", r.animados_phase_pid is None)

    r, h1, h2, g = await mesa2(hp_monstro=100000)
    await r.handle_teste_bot_ligar(T.MASTER, h1["id"], True)
    r.bot["teto"] = 2
    rel = await rodar(r)
    check("rodar tudo com um herói manual: ele joga pela IA na corrida e volta a manual",
          r.bot["herois"] == [h1["id"]] and h2.get("controlador") == T.MASTER and "controlador" not in h1)
    nomes = {x["id"]: x for x in (rel or {}).get("herois", [])}
    check("o relatório traz uma linha por herói", set(nomes) == {h1["id"], h2["id"]}
          and all({"nome", "pv_final", "vivo", "acoes"} <= set(x) for x in nomes.values()))

    r, h1, h2, g = await mesa2(hp_monstro=100000)
    await T.iniciar(r); r.bot["teto"] = 500
    h1["alive"] = False; h1["hp"] = 0
    check("um herói caído não é 'morreu': o grupo segue", r._bot_fim_do_tudo(r.round_num) != "morreu")
    h2["alive"] = False; h2["hp"] = 0
    check("morreu só com todos os heróis caídos", r._bot_fim_do_tudo(r.round_num) == "morreu")

    print(f"\n{'✅ OK' if not FAIL else '❌ FALHOU'} ({PASS} ok, {FAIL} falha)")
    sys.exit(1 if FAIL else 0)

asyncio.run(main())
