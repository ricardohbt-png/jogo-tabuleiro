"""Servo do Senhor da Morte: ataques à distância, magias e habilidades da criatura.
Roda da raiz: python -X utf8 tools/test_servo_senhor_morte.py"""
import asyncio, os, sys
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import server as S
from server import GameRoom, make_player, make_monster

PASS = 0; FAIL = 0
def check(name, cond, extra=""):
    global PASS, FAIL
    if cond: PASS += 1; print(f"  ✅ {name}")
    else:    FAIL += 1; print(f"  ❌ {name} {extra}")


def defn(tipo):
    return next(d for d in S.MONSTER_DEFS if d["type"] == tipo)


async def servo(tipo, dist=3, versao="senhor_da_morte"):
    """Mata um monstro de `tipo`, reanima e abre a vez do servo, com um alvo a `dist` casas."""
    r = GameRoom("T"); errs = []
    async def noop(*a, **k): pass
    async def cap(pid, msg, *a, **k):
        if isinstance(msg, dict) and msg.get("type") == "error": errs.append(str(msg.get("msg")))
    r.gm_say = noop; r.broadcast = noop; r.push_state = noop; r.send_to = cap; r._broadcast_dado = noop
    r.phase = "playing"
    r.tiles = [[S.FLOOR] * 20 for _ in range(20)]
    r.rooms = [{"id": 0, "x": 0, "y": 0, "w": 20, "h": 20, "cx": 10, "cy": 10, "locked": False}]
    p = make_player("m", "Pedro", "mage", 0)
    p.update(pos=[3, 3], alive=True, level=5, int_=40)
    p["guild_owned"]["especializacoes"] = ["mago_reviver_4", "mago_reviver_3"]
    r.players = {"m": p}
    m = make_monster(defn(tipo), r.rooms[0])
    m.update(pos=[3, 5], room_id=0, boss=False, hp=0)
    r.monsters = {m["id"]: m}
    await r._monster_dies(m, "m")
    r._is_turn = lambda pid: True
    r._reviver_chance = lambda *a: 99
    original = S.random.randint
    S.random.randint = lambda a, b: 5 if (a, b) == (0, 9) else (a + b) // 2
    try:
        await r.handle_animar_mortos("m", {"cadaver_id": m["id"], "versao": versao})
    finally:
        S.random.randint = original
    a = p["animados"][0]
    a["pos"] = [3, 5]
    alvo = make_monster(defn("ogro_clava"), r.rooms[0])
    alvo.update(pos=[3 + dist, 5], hp=999, max_hp=999, ac=1, room_id=0)
    r.monsters = {alvo["id"]: alvo}
    r.animados_phase_pid = "m"
    r._is_turn_servos = lambda pid: True
    async def livre(*x): return False
    r._fora_da_vez_do_servo = livre
    errs.clear()
    return r, a, alvo, errs


def espiar_ataques(r):
    usados = []
    async def um(m, atk, alvo, attack_index=None):
        usados.append(atk.get("name"))
        return False
    r._execute_one_monster_attack = um
    return usados


async def main():
    print("\n[1] Ataque à distância do servo")
    r, a, alvo, errs = await servo("goblin_arqueiro")
    usados = espiar_ataques(r)
    await r.handle_atacar_animado("m", a["id"], alvo["id"])
    check("arqueiro atira a 3 casas", not errs and usados == [a["attacks"][0]["name"]], f"{errs} {usados}")

    r, a, alvo, errs = await servo("medusa")
    usados = espiar_ataques(r)
    await r.handle_atacar_animado("m", a["id"], alvo["id"])
    check("medusa longe usa só o arco", not errs and usados == ["Arco Longo"], f"{errs} {usados}")

    r, a, alvo, errs = await servo("goblin_arqueiro")
    a["attacks"] = [{"name": "Garra", "damage": "1d4", "atk_bonus": 2},
                    {"name": "Cuspe", "damage": "1d4", "atk_bonus": 2, "range": 5}]
    usados = espiar_ataques(r)
    await r.handle_atacar_animado("m", a["id"], alvo["id"])
    check("de longe, o golpe corpo a corpo não sai", usados == ["Cuspe"], f"{errs} {usados}")

    r, a, alvo, errs = await servo("orc")
    usados = espiar_ataques(r)
    await r.handle_atacar_animado("m", a["id"], alvo["id"])
    check("criatura só de corpo a corpo continua recusada de longe",
          errs and not usados and not a.get("acted"), f"{errs} {usados}")

    r, a, alvo, errs = await servo("goblin_arqueiro", versao="animar_mortos")
    await r.handle_atacar_animado("m", a["id"], alvo["id"])
    check("Animar Mortos básico não ganhou ataque à distância", bool(errs) and not a.get("acted"), str(errs))

    print("\n[2] Magias da ficha (monster_spells)")
    r, a, alvo, errs = await servo("dark_mage")
    hp = alvo["hp"]
    await r.handle_usar_habilidade_animado("m", a["id"], "relampago", alvo["id"])
    check("Mago das Trevas revivido lança Relâmpago no inimigo",
          not errs and a.get("acted") and alvo["hp"] < hp, f"{errs} {hp}->{alvo['hp']}")

    r, a, alvo, errs = await servo("goblin_xama", dist=1)
    await r.handle_usar_habilidade_animado("m", a["id"], "abencoar", alvo["id"])
    check("Abençoar do servo não abençoa o inimigo",
          not (alvo.get("mods_magia") or {}).get("ataque", 0) > 0, str(alvo.get("mods_magia")))

    print("\n[3] Habilidades próprias da criatura")
    for _ in range(50):
        r, a, alvo, errs = await servo("goblin_dual", dist=3)
        if a.get("pode_arremessar"):
            break
    hp = alvo["hp"]
    original = S.random.randint
    S.random.randint = lambda x, y: y - 1
    try:
        await r.handle_usar_habilidade_animado("m", a["id"], "arremesso", alvo["id"])
    finally:
        S.random.randint = original
    check("Arremesso do goblin acerta o inimigo", not errs and alvo["hp"] < hp, f"{errs} {hp}->{alvo['hp']}")

    r, a, alvo, errs = await servo("ciclope", dist=5)
    usados = espiar_ataques(r)
    await r.handle_usar_habilidade_animado("m", a["id"], "arremesso_colossal", alvo["id"])
    check("Arremesso Colossal do ciclope", not errs and usados == ["Arremesso Colossal"] and a.get("acted"),
          f"{errs} {usados}")

    r, a, alvo, errs = await servo("gigante_guerra", dist=1)
    await r.handle_usar_habilidade_animado("m", a["id"], "mira_certeira", alvo["id"])
    check("Mira Certeira do gigante tem efeito", not errs and a.get("_gigante_mira_bonus"), str(errs))

    r, a, alvo, errs = await servo("bardo", dist=1)
    await r.handle_usar_habilidade_animado("m", a["id"], "bardo_provocacao", alvo["id"])
    check("habilidade sem uso pelo servo é recusada, sem gastar nada",
          errs and not a.get("acted") and not a.get("bonus_acted")
          and not a.get("ability_cooldowns", {}).get("bardo_provocacao"), str(errs))

    print("\n[4] Recargas andam na janela dos servos")
    r, a, alvo, errs = await servo("goblin_arqueiro")
    a["ability_cooldowns"] = {"x": 2}; a["monster_ability_cooldowns"] = {"y": 1}
    r._recargas_do_servo(a)
    check("cada vez do servo baixa 1", a["ability_cooldowns"] == {"x": 1}
          and a["monster_ability_cooldowns"] == {"y": 0}, f"{a['ability_cooldowns']} {a['monster_ability_cooldowns']}")

    print("\n[5] O ataque do servo nunca some depois de erros seguidos")
    def falhar_duas_vezes(r, atacante, alvo, atk):
        for _ in range(2):
            r._monster_note_attack_outcome(atacante, {"kind": "monster", "obj": alvo}, atk, False, effective=False)

    r, a, alvo, errs = await servo("orc", dist=1)
    falhar_duas_vezes(r, a, alvo, a["attacks"][0])
    usados = espiar_ataques(r)
    await r.handle_atacar_animado("m", a["id"], alvo["id"])
    check("servo ataca mesmo depois de errar duas vezes", not errs and usados, f"{errs} {usados}")

    r, a, alvo, errs = await servo("orc", dist=1)
    alvo["resistances"] = [{"type": S.DMG_PHYSICAL, "reduction": 99}]
    usados = espiar_ataques(r)
    await r.handle_atacar_animado("m", a["id"], alvo["id"])
    check("servo ordenado ataca mesmo um alvo resistente", not errs and usados, f"{errs} {usados}")

    r, a, alvo, errs = await servo("orc", dist=1)
    alvo["altura"] = 6
    usados = espiar_ataques(r)
    await r.handle_atacar_animado("m", a["id"], alvo["id"])
    check("alvo alto demais é recusado sem gastar o ataque",
          errs and not usados and not a.get("acted"), f"{errs} {usados} {a.get('acted')}")

    r, a, alvo, errs = await servo("goblin_arqueiro")
    a.update(cego=True, bloqueia_distancia=True)
    usados = espiar_ataques(r)
    await r.handle_atacar_animado("m", a["id"], alvo["id"])
    check("servo cego não perde o ataque tentando atirar",
          errs and not usados and not a.get("acted"), f"{errs} {usados} {a.get('acted')}")

    print("\n[6] Monstro da IA: não desiste de atacar")
    def ia(ataques, dist=1):
        m = make_monster(defn("orc"), r.rooms[0]); m.update(pos=[8, 8], attacks=ataques)
        h = r.players["m"]; h.update(pos=[8 + dist, 8], hp=999, max_hp=999)
        return m, h
    garra = {"name": "Garra", "damage": "1d4", "atk_bonus": 2}
    mordida = {"name": "Mordida", "damage": "1d4", "atk_bonus": 2}
    for nome, ataques, esperado in (("só um ataque: insiste", [garra], ["Garra"]),
                                    ("tem outro: troca", [garra, mordida], ["Mordida"])):
        r, a, alvo, errs = await servo("orc", dist=1)
        m, h = ia(ataques)
        falhar_duas_vezes(r, m, h, garra)
        usados = espiar_ataques(r)
        await r._monster_execute_attacks(m, {"kind": "player", "obj": h})
        check(nome, usados == esperado, str(usados))
    r.round_num += 2
    usados.clear()
    await r._monster_execute_attacks(m, {"kind": "player", "obj": h})
    check("passada a rodada, volta a tentar o ataque", usados == ["Garra", "Mordida"], str(usados))

    print(f"\n{PASS} passaram, {FAIL} falharam")
    sys.exit(1 if FAIL else 0)


asyncio.run(main())
