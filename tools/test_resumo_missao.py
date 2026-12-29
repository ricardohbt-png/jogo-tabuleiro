"""Resumo da missão: contadores por herói, títulos de destaque e envio na
vitória e na derrota. Roda da raiz: python -X utf8 tools/test_resumo_missao.py"""
import ast, asyncio, os, sys
try: sys.stdout.reconfigure(encoding="utf-8")
except Exception: pass
RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, RAIZ)
import server as S
from server import GameRoom, make_player, make_monster

PASS = 0; FAIL = 0
def check(name, cond):
    global PASS, FAIL
    if cond: PASS += 1; print(f"  ✅ {name}")
    else:    FAIL += 1; print(f"  ❌ {name}")


def sala(classes=("warrior", "cleric")):
    r = GameRoom("RESUMO")
    enviados = []
    async def _noop(*a, **k): pass
    async def _bc(msg, *a, **k): enviados.append(msg)
    r.gm_say = _noop; r.push_state = _noop; r.broadcast = _bc
    r.phase = "playing"
    r.map_w = r.map_h = 8
    r.tiles = [[S.FLOOR] * 8 for _ in range(8)]
    r.rooms = [{"id": 0, "x": 0, "y": 0, "w": 8, "h": 8, "cx": 3, "cy": 2, "locked": False, "doors": []}]
    for i, c in enumerate(classes):
        p = make_player(f"h{i}", f"Heroi{i}", c, i)
        p["pos"] = [1, 1 + i]; p["alive"] = True
        r.players[f"h{i}"] = p
    mdef = next(m for m in S.MONSTER_DEFS if m["type"] == "goblin")
    for j in range(3):
        m = make_monster(mdef, r.rooms[0])
        m["id"] = f"m{j}"; m["pos"] = [5, 1 + j]; m["hp"] = m["max_hp"] = 20
        r.monsters[m["id"]] = m
    r._enviados = enviados
    r._stats_iniciar_missao()
    return r


def heroi(h):
    base = {"pid": "x", "xp": 0, "ouro": 0, "dano": 0, "maior_golpe": 0, "abates": 0, "cura": 0, "itens": 0}
    base.update(h)
    return base


async def main():
    print("\n[1] XP acumulado atravessa a subida de nível")
    check("nível 1 com 300 XP = 300", S._xp_acumulado({"level": 1, "xp": 300}) == 300)
    check("nível 3 com 10 XP = 1040 + 2080 + 10", S._xp_acumulado({"level": 3, "xp": 10}) == 1040 + 2080 + 10)

    print("\n[2] Dano, maior golpe, abates e cura medidos pela ação do herói")
    r = sala()
    foto = r._stats_foto()
    r.monsters["m0"]["hp"] -= 7                  # golpe de 7
    r.monsters["m1"]["hp"] = 0                   # abate de 20
    r._stats_contar("h0", foto)
    st = r.mission_stats["h0"]
    check("dano soma os dois monstros (27)", st["dano"] == 27)
    check("maior golpe é o maior num só monstro (20)", st["maior_golpe"] == 20)
    check("um abate", st["abates"] == 1)
    foto = r._stats_foto()
    del r.monsters["m2"]                         # monstro que some (morreu e saiu do mapa)
    r._stats_contar("h0", foto)
    check("monstro removido conta como abate com a vida que tinha",
          r.mission_stats["h0"]["abates"] == 2 and r.mission_stats["h0"]["dano"] == 47)
    guerreiro = r.players["h0"]
    guerreiro["hp"] = 5
    foto = r._stats_foto()
    guerreiro["hp"] = 12                         # o clérigo cura o guerreiro
    r._stats_contar("h1", foto)
    check("cura de aliado vai para quem agiu (7)", r.mission_stats["h1"]["cura"] == 7)
    foto = r._stats_foto()
    guerreiro["max_hp"] += 6; guerreiro["hp"] += 6   # subida de nível ou item de vida máxima
    r._stats_contar("h0", foto)
    check("subir o PV máximo não conta como cura", r.mission_stats["h0"]["cura"] == 0)
    r.phase = "city"
    foto = r._stats_foto(); r.monsters["m0"]["hp"] -= 3
    r._stats_contar("h0", foto)
    check("fora da masmorra não conta", r.mission_stats["h0"]["dano"] == 47)

    print("\n[3] Itens recolhidos pelo funil de aquisição")
    r = sala()
    p = r.players["h0"]
    item = dict(S._DUNGEON_ITEM_CATALOG["health_potion_small"]) if "health_potion_small" in S._DUNGEON_ITEM_CATALOG \
        else {"id": "health_potion_small", "name": "Poção", "item_slot": "bag", "effect": "heal"}
    check("item na bolsa durante a missão conta", r._route_acquired_item(p, dict(item)) in ("bag", "equipped")
          and r.mission_stats["h0"]["itens"] == 1)
    p["fora_masmorra"] = {"fase": "cidade"}
    r._route_acquired_item(p, dict(item))
    check("compra na cidade durante a missão não conta", r.mission_stats["h0"]["itens"] == 1)
    p.pop("fora_masmorra")
    p["bag"] = [dict(item)] * 60
    p["max_bag"] = 1
    check("bolsa cheia (item recusado) não conta",
          r._route_acquired_item(p, {"id": "x", "name": "X", "item_slot": "bag"}) == "full"
          and r.mission_stats["h0"]["itens"] == 1)

    print("\n[4] Títulos de destaque")
    t = GameRoom._destaques_missao([heroi({"pid": "a", "maior_golpe": 20, "dano": 60, "abates": 3}),
                                    heroi({"pid": "b", "maior_golpe": 8, "dano": 30, "cura": 25}),
                                    heroi({"pid": "c", "maior_golpe": 5, "dano": 10, "itens": 4})])
    check("quem liderou o maior golpe leva o título", t.get("a") == ("maior_golpe", "lider"))
    check("um título por herói: o líder de dano já tem título, a categoria passa", all(c != "dano" for c, _ in t.values()))
    check("quem mais curou", t.get("b") == ("cura", "lider"))
    check("quem mais recolheu itens", t.get("c") == ("itens", "lider"))
    t = GameRoom._destaques_missao([heroi({"pid": "a", "maior_golpe": 20, "dano": 60, "cura": 10}),
                                    heroi({"pid": "b", "maior_golpe": 8, "dano": 30, "cura": 4})])
    check("sem liderar nada, ganha a melhor marca pessoal em relação ao grupo",
          t.get("a") == ("maior_golpe", "lider") and t.get("b") == ("dano", "pessoal"))
    t = GameRoom._destaques_missao([heroi({"pid": "v", "maior_golpe": 23, "dano": 84, "abates": 5}),
                                    heroi({"pid": "l", "maior_golpe": 7, "cura": 31}),
                                    heroi({"pid": "p", "maior_golpe": 18, "dano": 55, "abates": 3})])
    check("marca pessoal prefere categoria que ninguém liderou (Pedro: dano, não maior golpe)",
          t.get("v") == ("maior_golpe", "lider") and t.get("p") == ("dano", "pessoal"))
    t = GameRoom._destaques_missao([heroi({"pid": "a", "dano": 5}), heroi({"pid": "b"})])
    check("herói sem nenhum número fica sem título", "b" not in t)
    t = GameRoom._destaques_missao([heroi({"pid": "a", "maior_golpe": 9}), heroi({"pid": "b", "maior_golpe": 9})])
    check("empate vai para quem vem antes", t.get("a") == ("maior_golpe", "lider"))
    check("um herói só: leva o primeiro título com número",
          GameRoom._destaques_missao([heroi({"pid": "a", "dano": 5, "maior_golpe": 5})]) == {"a": ("maior_golpe", "lider")})

    print("\n[5] O resumo: XP, ouro, ordem e limpeza")
    r = sala()
    r.players["h0"]["xp"] += 150
    r.players["h1"]["gold"] = int(r.players["h1"].get("gold", 0) or 0) + 40
    r.mission_stats["h0"]["dano"] = 12; r.mission_stats["h0"]["maior_golpe"] = 12
    res = r._resumo_missao("vitoria")
    h0 = next(h for h in res["herois"] if h["pid"] == "h0")
    h1 = next(h for h in res["herois"] if h["pid"] == "h1")
    check("XP ganho na missão", h0["xp"] == 150)
    check("ouro ganho na missão", h1["ouro"] == 40)
    check("ordem dos heróis pelo slot", [h["pid"] for h in res["herois"]] == ["h0", "h1"])
    check("título e campos do herói", h0["titulo"] == "maior_golpe" and h0["titulo_tipo"] == "lider"
          and h0["class_id"] == "warrior" and h0["nome"] == "Heroi0")
    check("os contadores são limpos depois do resumo", r.mission_stats == {})

    print("\n[6] Envio na vitória (encerrar missão) e na derrota (fim de jogo)")
    r = sala()
    async def _impl_cidade(pid, **_): r.phase = "city"
    r._handle_encerrar_missao_impl = _impl_cidade
    await r.handle_encerrar_missao("h0")
    resumos = [m for m in r._enviados if m.get("type") == "mission_summary"]
    check("voltou à cidade: manda o resumo da vitória", len(resumos) == 1 and resumos[0]["resultado"] == "vitoria")
    r = sala()
    async def _impl_emenda(pid, **_): r.phase = "playing"
    r._handle_encerrar_missao_impl = _impl_emenda
    await r.handle_encerrar_missao("h0")
    check("etapa emendada (segue na masmorra): sem resumo e contadores guardados",
          not any(m.get("type") == "mission_summary" for m in r._enviados) and r.mission_stats)
    r = sala()
    r.pending_world_travel = {"phase": "cleared"}
    r._handle_encerrar_missao_impl = _impl_cidade
    await r.handle_encerrar_missao("h0")
    check("fim de emboscada: sem resumo", not any(m.get("type") == "mission_summary" for m in r._enviados))
    r = sala()
    r._apagar_foto = lambda *a, **k: None
    await r.end_game(False)
    go = next(m for m in r._enviados if m.get("type") == "game_over")
    check("derrota: o fim de jogo leva o resumo", go.get("resumo", {}).get("resultado") == "derrota")
    r = sala(); r.mission_stats = {}
    r._apagar_foto = lambda *a, **k: None
    await r.end_game(True)
    go = next(m for m in r._enviados if m.get("type") == "game_over")
    check("sem contadores: o fim de jogo vai sem resumo", go.get("resumo") is None)

    print("\n[7] Fiação: início da missão, ação do herói e salvamento")
    check("os contadores vão na foto da masmorra, por herói", S.FOTO_SALA_CATEGORIAS.get("mission_stats") == "foto_pid")
    fonte = open(os.path.join(RAIZ, "server.py"), encoding="utf-8").read()
    arvore = ast.parse(fonte)
    entrar = next(n for n in ast.walk(arvore) if isinstance(n, ast.AsyncFunctionDef) and n.name == "enter_dungeon")
    guardado = any(isinstance(n, ast.If) and "_emendando" in ast.unparse(n.test)
                   and "_stats_iniciar_missao" in ast.unparse(n.body[0]) for n in ast.walk(entrar))
    check("a missão começa na masmorra nova que não é emenda", guardado)
    handler = next(n for n in ast.walk(arvore) if isinstance(n, ast.AsyncFunctionDef) and n.name == "handler")
    chamadas = {ast.unparse(n.func) for n in ast.walk(handler) if isinstance(n, ast.Call)}
    check("o laço de mensagens tira a foto e conta a ação",
          "room._stats_foto" in chamadas and "room._stats_contar" in chamadas)

    print(f"\n{PASS} ok, {FAIL} falha(s)")
    return FAIL


if __name__ == "__main__":
    sys.exit(1 if asyncio.run(main()) else 0)
