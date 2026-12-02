"""Mestre: "a IA joga este turno" na janela Manual e IA/Auto na mesa do editor.
Roda da raiz: python -X utf8 tools/test_mestre_ia.py"""
import asyncio, sys, os
try: sys.stdout.reconfigure(encoding="utf-8")
except Exception: pass
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import server as S
from test_modo_mestre import playing_room_com_mestre
import test_simulador_turno as T
import random

PASS = 0; FAIL = 0
def check(name, cond):
    global PASS, FAIL
    if cond: PASS += 1; print(f"  ✅ {name}")
    else:    FAIL += 1; print(f"  ❌ {name}")

def sala(demora=0.0):
    """Sala com mestre, um herói vivo e o monstro g1 em Manual; gm_phase vira contador."""
    r = playing_room_com_mestre()
    r.MASTER_MANUAL_LIMIT_S = 60
    r.calls = {"n": 0}
    async def fake_gm_phase(mm):
        r.calls["n"] += 1
        if demora: await asyncio.sleep(demora)
    r.gm_phase = fake_gm_phase
    r.players = {"hA": {"id": "hA", "name": "Vic", "pos": [9, 9], "alive": True, "connected": True, "hp": 10}}
    m = {"id": "g1", "name": "Orc", "type": "goblin", "hp": 12, "max_hp": 12, "pos": [1, 1], "size": [1, 1],
         "movement": 3, "control_mode": "manual", "attacks": [{"name": "Machado", "num_attacks": 1}]}
    r.monsters = {"g1": m}
    return r, m

async def abrir(r, m):
    t = asyncio.create_task(r._master_manual_window(m))
    await asyncio.sleep(0.02)
    return t

async def main():
    print("[1] janela aberta, sem toque: a IA joga uma vez e a janela fecha")
    r, m = sala(); t = await abrir(r, m)
    await r.handle_mestre_ia_joga("m1", "g1")
    await asyncio.wait_for(t, 1)
    check("gm_phase chamado 1 vez", r.calls["n"] == 1)
    check("janela fechada", r.master_manual_mid is None)

    print("[2] depois de o Mestre agir, a IA recusa (sem turno duplo) e a janela segue")
    r, m = sala(); t = await abrir(r, m)
    await r.handle_mestre_mover_monstro_para("m1", "g1", 2, 1)
    r._errs.clear()
    await r.handle_mestre_ia_joga("m1", "g1")
    check("IA não chamada", r.calls["n"] == 0)
    check("erro.ia_so_antes_de_agir enviado", any("antes de você agir" in e for e in r._errs))
    check("janela continua aberta", r.master_manual_mid == "g1" and not t.done())
    await r._ia_joga_janela("g1", "timeout Manual")
    check("relógio estourando depois de o Mestre agir também não joga a IA", r.calls["n"] == 0)
    await asyncio.wait_for(t, 1)

    print("[3] pedidos que não valem: nada acontece, sem erro")
    r, m = sala(); t = await abrir(r, m); r._errs.clear()
    await r.handle_mestre_ia_joga("m1", "outro")
    await r.handle_mestre_ia_joga("hA", "g1")
    await r.handle_mestre_ia_joga("m1", None)
    check("id de outro monstro / pid que não é o Mestre / id nulo: IA não chamada", r.calls["n"] == 0)
    check("nenhum erro", not r._errs)
    check("janela intacta", r.master_manual_mid == "g1" and not t.done())
    await r.handle_mestre_encerrar_monstro("m1", "g1"); await asyncio.wait_for(t, 1)
    await r.handle_mestre_ia_joga("m1", "g1")
    check("janela já fechada: nada acontece", r.calls["n"] == 0 and not r._errs)

    print("[4] Comando: monstro sob command_control não aceita")
    r, m = sala(); t = await abrir(r, m)
    r.master_manual_mid = None; r.command_control_mid = "g1"; r.command_control_pid = "hA"
    await r.handle_mestre_ia_joga("m1", "g1")
    await r.handle_mestre_ia_joga("hA", "g1")
    check("IA não chamada (Comando fica na aba antiga)", r.calls["n"] == 0)
    r.command_control_mid = None; r.master_manual_mid = "g1"
    await r.handle_mestre_encerrar_monstro("m1", "g1"); await asyncio.wait_for(t, 1)

    print("[5] corrida: relógio e botão no mesmo instante → uma IA só")
    r, m = sala(demora=0.05); t = await abrir(r, m)
    res = await asyncio.gather(r._ia_joga_janela("g1", "timeout Manual"), r._ia_joga_janela("g1", "botão"))
    await asyncio.wait_for(t, 1)
    check("gm_phase exatamente 1 vez", r.calls["n"] == 1)
    check("um True e um False", sorted(res) == [False, True])

    print("[6] auto=True sem toque: vira auto e a IA joga uma vez")
    r, m = sala(); t = await abrir(r, m); m["master_target_id"] = "hA"
    await r.handle_mestre_ia_joga("m1", "g1", auto=True)
    await asyncio.wait_for(t, 1)
    check("control_mode auto", m["control_mode"] == "auto")
    check("alvo forçado removido", "master_target_id" not in m)
    check("IA jogou 1 vez", r.calls["n"] == 1)

    print("[7] auto=True com toque: vira auto, a IA NÃO joga, a janela segue")
    r, m = sala(); t = await abrir(r, m)
    await r.handle_mestre_mover_monstro_para("m1", "g1", 2, 1)
    r._errs.clear()
    await r.handle_mestre_ia_joga("m1", "g1", auto=True)
    check("control_mode auto", m["control_mode"] == "auto")
    check("IA não chamada", r.calls["n"] == 0)
    check("sem erro (o aviso é do próprio botão)", not r._errs)
    check("janela segue aberta", r.master_manual_mid == "g1" and not t.done())
    await r.handle_mestre_encerrar_monstro("m1", "g1"); await asyncio.wait_for(t, 1)

    print("[8] payload master_manual.tocou")
    r, m = sala(); t = await abrir(r, m)
    antes = r._master_manual_payload()["tocou"]
    await r.handle_mestre_mover_monstro_para("m1", "g1", 2, 1)
    depois = r._master_manual_payload()["tocou"]
    check("falso antes, verdadeiro depois de agir", antes is False and depois is True)
    await r.handle_mestre_encerrar_monstro("m1", "g1"); await asyncio.wait_for(t, 1)

    print("[9] com _smoke_hold ativo o pedido é ignorado")
    r, m = sala(); t = await abrir(r, m)
    r._smoke_hold = {"event": asyncio.Event()}
    await r.handle_mestre_ia_joga("m1", "g1")
    check("IA não chamada e janela aberta", r.calls["n"] == 0 and r.master_manual_mid == "g1")
    r._smoke_hold = None
    await r.handle_mestre_encerrar_monstro("m1", "g1"); await asyncio.wait_for(t, 1)


    # ── Mesa do editor ("Testar como Mestre") ───────────────────────────────
    async def mesa(tipos, auto=()):
        r = T.sala([{"type": t, "pos": [6 + i, 6]} for i, t in enumerate(tipos)])
        r.calls = {"n": 0}
        orig = r.gm_phase
        async def contado(mm):
            r.calls["n"] += 1
            return await orig(mm)
        r.gm_phase = contado
        h = await T.heroi(r, "warrior", 2, 2); h["hp"] = h["max_hp"] = 900
        for i, m in enumerate(r.monsters.values()):
            if i in auto: m["control_mode"] = "auto"
        r.bot["pausa"] = 0
        return r, h

    async def assenta(r):
        """Ator automático joga pela mesa automática (fora da mensagem do Mestre): espera ela."""
        t = r._mesa_tarefa
        if t is not None and not t.done():
            await asyncio.wait_for(asyncio.shield(t), 20)

    async def ate_monstro(r, i=0):
        mid = list(r.monsters)[i]
        return await T.ir_para(r, "monster", mid)

    print("[10] mesa: mestre_ia_joga no monstro da vez joga a IA uma vez e a fila anda")
    r, h = await mesa(["goblin", "goblin"]); await T.iniciar(r)
    await ate_monstro(r, 0)
    a0 = r._teste_combate_ator()["id"]; n0 = r.calls["n"]
    await r.handle_mestre_ia_joga(T.MASTER, a0)
    check("gm_phase chamado 1 vez", r.calls["n"] == n0 + 1)
    check("a fila avançou para outro ator", r._teste_combate_ator()["id"] != a0)

    print("[11] mesa: depois de o Mestre agir, a IA recusa")
    r, h = await mesa(["goblin"]); await T.iniciar(r)
    await ate_monstro(r, 0); mid = r._teste_combate_ator()["id"]
    r.monsters[mid]["_master_touched"] = True
    r._errs.clear(); n0 = r.calls["n"]
    await r.handle_mestre_ia_joga(T.MASTER, mid)
    check("IA não chamada, erro enviado, vez segue do monstro",
          r.calls["n"] == n0 and any("antes de você agir" in e for e in r._errs) and r._teste_combate_ator()["id"] == mid)
    await r.handle_mestre_ia_joga(T.MASTER, "id_que_nao_e_o_da_vez")
    check("monstro que não é o da vez: nada acontece", r.calls["n"] == n0)

    print("[12] mesa: monstro em auto joga sozinho e a fila para no próximo herói")
    r, h = await mesa(["goblin"], auto=(0,)); await T.iniciar(r); await assenta(r)
    for _ in range(6):
        if r._teste_combate_ator()["kind"] == "hero": break
        await r.handle_teste_encerrar_vez(T.MASTER); await assenta(r)
    check("a vez parou no herói", r._teste_combate_ator()["kind"] == "hero")
    check("a IA jogou o goblin", r.calls["n"] >= 1)
    check("nenhuma janela Manual aberta", r.master_manual_mid is None)

    print("[13] mesa: todos em auto + herói: fecha a rodada e para no herói, sem laço infinito")
    r, h = await mesa(["goblin", "goblin", "goblin"], auto=(0, 1, 2)); await T.iniciar(r); await assenta(r)
    r0 = r.round_num
    for _ in range(3):
        await asyncio.wait_for(r.handle_teste_encerrar_vez(T.MASTER), 20); await assenta(r)
    check("a fila está no herói", r._teste_combate_ator()["kind"] == "hero")
    check("as rodadas andaram", r.round_num > r0)

    print("[14] mesa: sem ação do Mestre, monstros Manual abrem janela a cada vez (inalterado)")
    r, h = await mesa(["goblin", "goblin"]); await T.iniciar(r)
    vistos = []
    for _ in range(8):
        a = r._teste_combate_ator()
        vistos.append((a["kind"], r.master_manual_mid is not None))
        await r.handle_teste_encerrar_vez(T.MASTER)
    check("monstro sempre com janela, herói sem", all((k == "monster") == j for k, j in vistos))
    check("nenhuma chamada à IA", r.calls["n"] == 0)

    print("[15] prólogo: IA pura × IA entregue no meio da janela andam as recargas igual")
    async def um_turno(modo):
        random.seed(11)
        r, h = await mesa(["molochus_adulto"])
        m = list(r.monsters.values())[0]
        m["ability_cooldowns"] = {"explosao_vapor": 6, "x": 4}
        m["monster_ability_cooldowns"] = {"y": 5}
        r.round_num = 3
        if modo == "A":
            await r.gm_phase(m)
        else:
            r.MASTER_MANUAL_LIMIT_S = 60
            t = asyncio.create_task(r._master_manual_window(m)); await asyncio.sleep(0.05)
            await r.handle_mestre_ia_joga(T.MASTER, m["id"])
            await asyncio.wait_for(t, 2)
        return dict(m["ability_cooldowns"]), dict(m["monster_ability_cooldowns"])
    A = await um_turno("A"); B = await um_turno("B")
    check("A × B: recargas idênticas (sem tique em dobro)", A == B)
    check("as recargas andaram", A[0]["x"] < 4 and A[1]["y"] < 5)

    print(f"\n{'✅ OK' if not FAIL else '❌ FALHOU'} ({PASS} ok, {FAIL} falha)")
    sys.exit(1 if FAIL else 0)

asyncio.run(main())
