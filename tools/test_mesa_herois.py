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

    print("[5] fim de vez real: end_turn do herói anda a fila da mesa")
    async def mesa(classe="warrior", hp=60, monstros=None):
        r = T.sala(monstros or [{"type": "goblin", "pos": [9, 9]}])
        h = await T.heroi(r, classe, 3, 3); h["hp"] = h["max_hp"] = hp
        gob = T.monstro(r); gob["hp"] = gob["max_hp"] = 500
        await T.iniciar(r)
        await T.ir_para(r, "hero", h["id"])
        return r, h, gob
    r, h, gob = await mesa()
    ordem0 = list(r.initiative_order)
    await r.handle_end_turn(h["id"])
    a = r._teste_combate_ator()
    check("encerrar a vez do herói passa a vez ao monstro", a and a["kind"] == "monster" and a["id"] == gob["id"])
    check("a iniciativa real não é tocada", r.initiative_order == ordem0)

    print("[6] servos na mesa: a janela abre, o servo age e a fila segue")
    r, h, gob = await mesa("mage")
    h.setdefault("animados", []).append({
        "id": "a1", "owner": h["id"], "pos": [4, 4], "vida_atual": 8, "vida_max": 8,
        "movimento": 6, "moves_left": 6, "tipo": "skeleton", "nome": "Esqueleto",
        "porte": "medio", "acted": False, "dex": 10})
    await r.handle_end_turn(h["id"])
    check("encerrar a vez com servo abre a janela dos servos", r.animados_phase_pid == h["id"])
    check("a vez da mesa continua no herói enquanto os servos agem", r._teste_combate_ator()["id"] == h["id"])
    check("a janela é mandada ao cliente como animados_turn", r._game_state_payload().get("animados_turn") == h["id"])
    await r.handle_comandar_animados(h["id"])
    check("o servo agiu", h["animados"][0].get("acted") is True)
    await r.handle_end_turn(h["id"])
    a = r._teste_combate_ator()
    check("fechada a janela, a fila da mesa anda", r.animados_phase_pid is None and a and a["kind"] == "monster")

    print("[7] Conjurar Elemental na mesa")
    r, h, gob = await mesa("cleric")
    await r._executar_conjurar_elemental(h, S.GRIMORIO["conjurar_elemental"], {"tipo_elemental": "pedra", "tx": 4, "ty": 3})
    elementais = [x for x in h.get("animados", []) if x.get("tipo") == "elemental"]
    check("o elemental nasce como servo do herói de teste", len(elementais) == 1)
    h["action_done"] = True
    await r.handle_end_turn(h["id"])
    check("encerrar a vez abre a janela do elemental", r.animados_phase_pid == h["id"])
    await r.handle_comandar_animados(h["id"]); await r.handle_end_turn(h["id"])
    check("e depois a fila segue", r._teste_combate_ator()["kind"] == "monster")

    print("[8] Dor Constante cobrada ao encerrar na mesa")
    r, h, gob = await mesa()
    h["maldicoes"] = ["dor_constante"]; h["action_done"] = True; hp0 = h["hp"]
    await r.handle_end_turn(h["id"])
    check("a Dor Constante tira 1 de PV ao encerrar a vez", h["hp"] == hp0 - 1)
    r, h, gob = await mesa()
    h["maldicoes"] = ["dor_constante"]; h["action_done"] = True; hp0 = h["hp"]
    await r.handle_teste_encerrar_vez(T.MASTER)
    check("o Encerrar vez do painel do Mestre também passa pelo fim de vez real", h["hp"] == hp0 - 1
          and r._teste_combate_ator()["kind"] == "monster")

    print("[9] Último Esforço na mesa não trava a mensagem do Mestre")
    r, h, gob = await mesa()
    h["guild_owned"]["tecnicas"] = ["tecnica_ultimo_esforco"]; h["guild_equip"]["tecnica"] = "tecnica_ultimo_esforco"
    await T.ir_para(r, "monster", gob["id"])
    try:
        await asyncio.wait_for(r._player_dies(h["id"]), 3)
        nao_travou = True
    except asyncio.TimeoutError:
        nao_travou = False
    check("o herói cai na vez do monstro e a chamada volta (não espera os mini-turnos)", nao_travou)
    check("o herói fica de pé com 1 PV no Último Esforço", r.last_stand_pid == h["id"] and h["alive"] and h["hp"] == 1)
    check("o herói pode agir nos mini-turnos", r._is_turn(h["id"]))
    await r.handle_end_turn(h["id"]); await r.handle_end_turn(h["id"])
    for _ in range(20):
        if not h["alive"]: break
        await asyncio.sleep(0.01)
    check("terminados os mini-turnos, a morte se completa", r.last_stand_pid is None and not h["alive"])

    print("[10] herói que morre na própria vez não trava a fila")
    r = T.sala([{"type": "goblin", "pos": [9, 9]}])
    h = await T.heroi(r, "warrior", 3, 3); h["hp"] = h["max_hp"] = 60
    h2 = await T.heroi(r, "mage", 2, 5); h2["hp"] = h2["max_hp"] = 60
    gob = T.monstro(r); gob["hp"] = gob["max_hp"] = 500
    await T.iniciar(r)
    await T.ir_para(r, "hero", h["id"])
    await r._player_dies(h["id"], force=True)
    a = r._teste_combate_ator()
    check("a vez sai do herói morto", r.test_combat.get("active") and a and a["id"] != h["id"])
    check("o payload não aponta o morto como vez", r._game_state_payload()["current_turn"] != h["id"])

    print("[11] a mesa anda sozinha quando ninguém precisa do Mestre")
    async def mesa_auto(monstros=(("goblin", (9, 9), "auto"),)):
        r = T.sala([{"type": t, "pos": list(p)} for t, p, _ in monstros])
        h1 = await T.heroi(r, "warrior", 3, 3); h1["hp"] = h1["max_hp"] = 900
        h2 = await T.heroi(r, "mage", 2, 5); h2["hp"] = h2["max_hp"] = 900
        for m, (_, _, modo) in zip(r.monsters.values(), monstros):
            m["hp"] = m["max_hp"] = 9000
            m["control_mode"] = modo
        r.bot["pausa"] = 0
        await r.handle_teste_bot_grupo(T.MASTER, True)
        return r, h1, h2
    async def ate(cond, limite=8.0):
        t0 = asyncio.get_running_loop().time()
        while not cond():
            if asyncio.get_running_loop().time() - t0 > limite:
                return False
            await asyncio.sleep(0.01)
        return True

    r, h1, h2 = await mesa_auto()
    encerrou = {"n": 0}
    orig_enc = r.handle_teste_encerrar_vez
    async def conta_enc(*a, **k):
        encerrou["n"] += 1; return await orig_enc(*a, **k)
    r.handle_teste_encerrar_vez = conta_enc
    await T.iniciar(r)
    check("grupo em IA e monstros Auto: a mesa anda várias rodadas sem clique",
          await ate(lambda: r.test_combat.get("round", 0) >= 4) and encerrou["n"] == 0)
    check("enquanto anda, o payload diz test_combat.auto", r._game_state_payload()["test_combat"].get("auto") is True)
    t0 = asyncio.get_running_loop().time()
    await r.handle_teste_mesa_parar(T.MASTER)
    check("parar responde logo (não espera o tempo-limite)", asyncio.get_running_loop().time() - t0 < 2.0)
    rodada = r.test_combat["round"]
    await asyncio.sleep(0.2)
    check("parar interrompe e a rodada não anda mais", r.test_combat["round"] == rodada
          and (r._mesa_tarefa is None or r._mesa_tarefa.done()) and not r.test_combat.get("auto"))

    r, h1, h2 = await mesa_auto((("goblin", (9, 9), "auto"), ("goblin", (10, 9), "auto")))
    manual = list(r.monsters.values())[1]
    await T.iniciar(r)
    check("com todos automáticos a mesa está andando", await ate(lambda: r.test_combat.get("auto")))
    manual["control_mode"] = "manual"          # o Mestre assume um monstro no meio da corrida
    check("para ao chegar a um monstro Manual", await ate(lambda: r.master_manual_mid == manual["id"]
          and (r._mesa_tarefa is None or r._mesa_tarefa.done())))
    check("e deixa de dizer auto", not r.test_combat.get("auto"))

    r, h1, h2 = await mesa_auto()
    await T.iniciar(r)
    await ate(lambda: r.test_combat.get("auto"))
    await r.handle_teste_mesa_parar(T.MASTER)
    r.test_combat["auto"] = True          # a trava, sem disputar com a tarefa
    antes = (r.test_combat["index"], r.test_combat["round"])
    await r.handle_teste_encerrar_vez(T.MASTER)
    check("Encerrar vez durante a corrida é ignorado", (r.test_combat["index"], r.test_combat["round"]) == antes)
    r.test_combat["auto"] = False
    await r._teste_combate_avancar()      # a mesa volta a andar sozinha
    await ate(lambda: r.test_combat.get("auto"))
    await r.handle_teste_encerrar_combate(T.MASTER)
    check("encerrar a simulação para a tarefa", (r._mesa_tarefa is None or r._mesa_tarefa.done())
          and not r.test_combat.get("active"))

    r, h1, h2 = await mesa_auto()
    await T.iniciar(r)
    await ate(lambda: r.test_combat.get("auto"))
    primeira = r._mesa_tarefa
    await r._teste_combate_avancar()
    check("só uma tarefa por vez", r._mesa_tarefa is primeira)
    r.bot["teto"] = 2
    await r.handle_teste_bot_rodar(T.MASTER)
    check("rodar tudo com a mesa andando: a mesa para antes (uma só condução)", primeira.done())
    await asyncio.wait_for(r._bot_tarefa, 20)
    check("e o rodar tudo termina com relatório", r.bot["relatorio"] is not None)
    check("o rodar tudo não deixa a mesa andando por trás", r._mesa_tarefa is None or r._mesa_tarefa.done())

    print("[12] na pausa da mesa, a vez que acabou não reabre (revisão 1)")
    r, h1, h2 = await mesa_auto()
    r.bot["pausa"] = 0.3
    jogou = {}
    orig_jogar = r._bot_jogar_vez
    async def conta_jogar(hero):
        jogou[hero["id"]] = jogou.get(hero["id"], 0) + 1
        return await orig_jogar(hero)
    r._bot_jogar_vez = conta_jogar
    passos = {"n": 0, "ator": None}
    orig_av = r._teste_combate_avancar
    async def conta_av(*a, **k):
        st = await orig_av(*a, **k)
        if k.get("_limite") == 1:
            q = r.test_combat.get("queue") or []; i = r.test_combat.get("index", 0)
            passos["ator"] = q[i] if 0 <= i < len(q) else None
            passos["n"] += 1
        return st
    r._teste_combate_avancar = conta_av
    await T.iniciar(r)
    ok = await ate(lambda: passos["ator"] and passos["ator"]["kind"] == "hero")
    hid = passos["ator"]["id"] if ok else None
    check("um passo da mesa jogou um herói em IA", ok)
    n_antes = jogou.get(hid, 0)
    check("na pausa, a vez já fechada não é do herói (sem herói da vez, sem _is_turn)",
          r._teste_heroi_da_vez() is None and not r._is_turn(hid) and r._game_state_payload()["current_turn"] is None)
    await r.handle_teste_bot_ligar(T.MASTER, hid, False)
    await r.handle_teste_bot_ligar(T.MASTER, hid, True)
    check("desligar e religar a IA na pausa não dá uma segunda vez ao herói", jogou.get(hid, 0) == n_antes)
    await r.handle_teste_bot_grupo(T.MASTER, False)
    await r.handle_teste_bot_grupo(T.MASTER, True)
    check("o mesmo com Grupo todo manual / em IA", jogou.get(hid, 0) == n_antes)
    await r.handle_teste_encerrar_combate(T.MASTER)

    print("[13] com todos em IA, a fila não roda dentro da mensagem do Mestre (revisão 3)")
    r, h1, h2 = await mesa_auto()
    r.bot["pausa"] = 0.3
    t0 = asyncio.get_running_loop().time()
    await T.iniciar(r)
    dt = asyncio.get_running_loop().time() - t0
    check("iniciar o combate volta logo (sem jogar a primeira leva inteira)", dt < 0.25)
    check("e a mesa automática assume (o Parar aparece desde já)",
          r._mesa_tarefa is not None and not r._mesa_tarefa.done() and r.test_combat.get("round") == 1)
    await asyncio.sleep(0)
    check("o payload já diz que a mesa anda sozinha", r._game_state_payload()["test_combat"].get("auto") is True)
    await r.handle_teste_mesa_parar(T.MASTER)
    rodada = (r.test_combat["round"], r.test_combat["index"])
    await r.handle_teste_encerrar_vez(T.MASTER)
    check("depois de parar, Encerrar vez retoma a mesa", await ate(lambda: r.test_combat.get("auto")
          or (r.test_combat["round"], r.test_combat["index"]) != rodada))
    await r.handle_teste_encerrar_combate(T.MASTER)

    r = T.sala([{"type": "goblin", "pos": [6, 3]}])
    h1 = await T.heroi(r, "warrior", 3, 3); h1["hp"] = h1["max_hp"] = 900
    h2 = await T.heroi(r, "mage", 2, 5); h2["hp"] = h2["max_hp"] = 900
    gob = T.monstro(r); gob["hp"] = gob["max_hp"] = 9000
    await T.iniciar(r)
    await T.ir_para(r, "hero", h1["id"])
    await r.handle_teste_bot_ligar(T.MASTER, h2["id"], True)
    r.bot["pausa"] = 0.3
    t0 = asyncio.get_running_loop().time()
    await r.handle_end_turn(h1["id"])
    dt = asyncio.get_running_loop().time() - t0
    check("encerrar a vez do herói manual antes de um herói em IA volta logo e a mesa automática assume",
          dt < 0.25 and r._mesa_tarefa is not None and not r._mesa_tarefa.done())
    await r.handle_teste_encerrar_combate(T.MASTER)

    print("[14] Último Esforço na mesa (revisão 2)")
    r, h, gob = await mesa()
    h["guild_owned"]["tecnicas"] = ["tecnica_ultimo_esforco"]; h["guild_equip"]["tecnica"] = "tecnica_ultimo_esforco"
    r.bot["pausa"] = 0
    await r.handle_teste_bot_ligar(T.MASTER, h["id"], True)
    await T.ir_para(r, "monster", gob["id"])
    r.bot["jogando"] = True          # quem está no laço é outro ator automático
    jogou_ls = {"n": 0}
    orig_j = r._bot_jogar_vez
    async def conta_ls(hero):
        jogou_ls["n"] += 1
        return await orig_j(hero)
    r._bot_jogar_vez = conta_ls
    await r._player_dies(h["id"])
    check("herói em IA joga os mini-turnos ali mesmo, sem tarefa paralela à fila",
          jogou_ls["n"] >= 1 and r.last_stand_pid is None and not h["alive"]
          and (r._ultimo_esforco_tarefa is None or r._ultimo_esforco_tarefa.done()))
    check("e devolve o 'jogando' de quem estava no laço", r.bot.get("jogando") is True)

    print(f"\n{'✅ OK' if not FAIL else '❌ FALHOU'} ({PASS} ok, {FAIL} falha)")
    sys.exit(1 if FAIL else 0)

asyncio.run(main())
