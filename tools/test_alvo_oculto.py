"""Monstro escondido nas sombras não pode ser alvo direto de herói.

O servidor manda o monstro escondido (Assassino Goblin, Bandido) no
`game_state` e quem o esconde é o cliente, na hora de desenhar. Só o ataque
básico recusava o alvo; magia, arremesso, técnica, instrumento, Provocação e o
Vínculo do escudo espinhoso aceitavam o `target_id` dele. A trava agora fica no
despachante de mensagens (`_recusar_alvo_oculto`), que cobre toda ação de herói
que mira um monstro pelo id. Área atinge quem estiver nela, escondido ou não.
"""
import asyncio
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import server as S

FALHAS = []


def check(cond, msg):
    print(("  ok   " if cond else "  FALHA ") + msg)
    if not cond:
        FALHAS.append(msg)


def sala():
    r = S.GameRoom("OCULTO")
    r.erros = []

    async def send_to(pid, msg, **k):
        if msg.get("type") == "error":
            r.erros.append(str(msg.get("msg")))
    r.send_to = send_to
    r.phase = "playing"
    p = S.make_player("p1", "Ana", "rogue", 0)
    p["pos"] = [1, 1]
    r.players["p1"] = p
    r.monsters["m1"] = {"id": "m1", "type": "goblin_assassino", "hp": 9, "pos": [3, 1],
                        "size": [1, 1], "invisivel_sombras": True}
    r.monsters["m2"] = {"id": "m2", "type": "goblin", "hp": 9, "pos": [4, 1], "size": [1, 1]}
    return r


async def main():
    print("[1] ações que miram o monstro escondido são recusadas")
    for tipo in ("magia", "throw_item", "usar_tecnica", "usar_instrumento", "provocacao",
                 "use_thorn_bond_shield", "improviso_alvo"):
        r = sala()
        recusou = await r._recusar_alvo_oculto("p1", {"type": tipo, "target_id": "m1"})
        check(recusou and r.erros, f"{tipo}: recusado com aviso")

    print("[2] o que não deve ser recusado")
    r = sala()
    check(not await r._recusar_alvo_oculto("p1", {"type": "magia", "target_id": "m2"}),
          "monstro visível segue sendo alvo")
    check(not await r._recusar_alvo_oculto("p1", {"type": "magia", "tx": 3, "ty": 1}),
          "magia de área na casa do escondido não é recusada (área atinge quem estiver lá)")
    r.monsters["m1"]["revealed_by_arcane_vigilance"] = True
    r._lampada_vigilia_arcana_revela_monstro = lambda m: True
    check(not await r._recusar_alvo_oculto("p1", {"type": "magia", "target_id": "m1"}),
          "revelado pela Lâmpada da Vigília Arcana vira alvo")
    r = sala()
    r.master_pid = "mestre"
    check(not await r._recusar_alvo_oculto("mestre", {"type": "mestre_set_alvo", "target_id": "m1"}),
          "o Mestre não é barrado")
    r = sala()
    r.phase = "city"
    check(not await r._recusar_alvo_oculto("p1", {"type": "magia", "target_id": "m1"}),
          "fora da masmorra não interfere")

    print("[3] o despachante chama a trava antes de despachar")
    src = open(os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "server.py"),
               encoding="utf-8").read()
    check(re.search(r"await room\._recusar_alvo_oculto\(pid, msg\)", src) is not None,
          "handler chama room._recusar_alvo_oculto(pid, msg)")

    print("[4] Visão do Oculto por observador")
    r = sala()
    r.map_w, r.map_h = 10, 3
    r.tiles = [[S.FLOOR] * r.map_w for _ in range(r.map_h)]
    p = r.players["p1"]
    q = S.make_player("p2", "Richard", "warrior", 0)
    q["pos"] = [1, 2]
    r.players["p2"] = q
    m = r.monsters["m1"]
    m.update(oculto_sombras=True, invisivel_magico=True)
    p["visao_escuro"] = True
    check(r._ocultacao_impede_mira(p, m), "visão noturna comum não revela")
    await r._executar_magia_grimorio(p, S.GRIMORIO["visao_escuro"], {})
    check(r._visao_do_oculto_por_heroi() == {"p1": ["m1"]}, "revelação individual ao conjurar")
    check(not r._ocultacao_protege_bugbear(p, m) and r._ocultacao_protege_bugbear(q, m),
          "só quem enxerga elimina as proteções do Bugbear")
    check(not await r._recusar_alvo_oculto("p1", {"type": "magia", "target_id": "m1"})
          and await r._recusar_alvo_oculto("p2", {"type": "magia", "target_id": "m1"}),
          "alvo só é aceito para o observador")

    r.tiles[1][2] = S.WALL
    check(r._visao_do_oculto_por_heroi() == {"p1": []}, "parede interrompe a revelação")
    r.traps = [{"pos": [3, 1], "triggered": False, "damage": 1}]
    await r._visao_do_oculto_buscar_perigos(p)
    check((3, 1) not in r.explored, "armadilha atrás da parede continua escondida")
    r.tiles[1][2] = S.FLOOR
    await r._visao_do_oculto_buscar_perigos(p)
    check((3, 1) in r.explored and "detect_trap" not in p.get("status", []),
          "a magia descobre a armadilha sem ativar a habilidade do Ladino")
    p["ref_"] = 50
    await r._verificar_trap_procedural(p["id"], p, 3, 1)
    check(r.traps[0]["triggered"], "o buraco revelado ainda dispara ao pisar nele")
    r.tiles[1][2] = S.WALL
    m["pos"] = [8, 1]
    check(not r._visao_do_oculto_revela(p, m), "alvo distante continua oculto")

    m.update(pos=[3, 1], visao_escuro=True, visao_escuro_missao=True)
    r.tiles[1][2] = S.FLOOR
    p["invisivel_sombras"] = True
    alvos = [{"kind": "player", "obj": p}]
    check(r._alvos_visiveis_para_monstro(m, alvos) == alvos,
          "monstro com a magia inclui o Ladino escondido entre os seus alvos")
    m.pop("visao_escuro_missao")
    check(not r._alvos_visiveis_para_monstro(m, alvos), "visão natural não tem esse efeito na IA")


asyncio.run(main())
print()
if FALHAS:
    print(f"{len(FALHAS)} falha(s)")
    sys.exit(1)
print("todos passaram")
