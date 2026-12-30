"""Técnicas da Guilda — Recarga Curta (Fase 2a). Roda: python tools/test_tecnicas_espec.py"""
import asyncio, sys, os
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

def setup(phase="playing"):
    r = GameRoom("TEST")
    errs = []
    async def noop(*a, **k): pass
    async def cap_send(pid, msg, *a, **k):
        if isinstance(msg, dict) and msg.get("type") == "error": errs.append(msg.get("msg",""))
    r.gm_say = noop; r.broadcast = noop; r._broadcast_dado = noop
    r.broadcast_city_state = noop; r.push_state = noop; r.send_to = cap_send
    r.phase = phase; r._errs = errs; r.round_num = 1
    return r

def hero(cls="warrior", tid=None, **kw):
    p = make_player("h", "Heroi", cls, 0)
    p["pos"] = [0, 0]; p["alive"] = True
    p["fome"] = 20; p["sede"] = 20
    if tid:
        p["guild_owned"]["tecnicas"] = [tid]
        p["guild_equip"]["tecnica"] = tid
    for k, v in kw.items(): p[k] = v
    return p

async def main():
    # [1] Catálogo
    print("\n[1] Catálogo — Recarga Curta")
    for tid in ["tecnica_mira_perfeita","tecnica_espirito_indomavel","tecnica_grito_guerra",
                "tecnica_grito_vanguarda","tecnica_grito_furia","tecnica_grito_comandante","tecnica_pressa"]:
        it = S.guild_item(tid)
        check(f"existe {tid}", it is not None)
        recarga_esperada = {"tecnica_mira_perfeita": 0, "tecnica_espirito_indomavel": 8,
                            "tecnica_grito_guerra": 4,
                            "tecnica_grito_comandante": 8}.get(tid, 5 if tid.startswith("tecnica_grito_") else 3)
        preco_esperado = (280 if tid == "tecnica_espirito_indomavel"
                          else 200 if tid == "tecnica_grito_guerra" else
                          300 if tid in ("tecnica_grito_vanguarda", "tecnica_grito_furia") else
                          700 if tid == "tecnica_grito_comandante" else 100)
        check(f"{tid} recarga {recarga_esperada}", it and it["recarga_rodadas"] == recarga_esperada)
        check(f"{tid} preco {preco_esperado}", it and it["preco"] == preco_esperado)
        check(f"{tid} classe None", it and it["classe"] is None)
    check("pressa custa 4/4", S.guild_item("tecnica_pressa")["custo_fome"] == 4
          and S.guild_item("tecnica_pressa")["custo_sede"] == 4)
    check("mira custa 2/2", S.guild_item("tecnica_mira_perfeita")["custo_fome"] == 2)
    grito = S.guild_item("tecnica_grito_guerra")
    check("grito: custo 2/2 e +1 de iniciativa no catálogo",
          grito["custo_fome"] == 2 and grito["custo_sede"] == 2
          and grito["efeito"].get("bonus_iniciativa") == 1)
    check("sangue frio: exige Mira Perfeita",
          S.requisitos_guilda(S.guild_item("tecnica_sangue_frio")) == ["tecnica_mira_perfeita"])
    check("golpe decisivo: inclui Sangue Frio entre os requisitos",
          S.requisitos_guilda(S.guild_item("tecnica_golpe_decisivo")) == [
              "tecnica_mira_perfeita", "brutalidade", "tecnica_pressao_constante", "tecnica_sangue_frio"])
    for tid, chave in [("tecnica_grito_vanguarda", "bonus_acerto"),
                       ("tecnica_grito_furia", "bonus_dano")]:
        it = S.guild_item(tid)
        check(f"{tid}: custo 3/3 e bônus +2", it["custo_fome"] == 3 and it["custo_sede"] == 3
              and it["efeito"].get(chave) == 2)
    comandante = S.guild_item("tecnica_grito_comandante")
    check("comandante: exige os três gritos", S.requisitos_guilda(comandante) == [
        "tecnica_grito_guerra", "tecnica_grito_vanguarda", "tecnica_grito_furia"])
    check("comandante: bônus +1 movimento, +2 acerto/dano e +2 iniciativa",
          comandante and comandante["efeito"].get("bonus_mov") == 1
          and comandante["efeito"].get("bonus_acerto") == 2
          and comandante["efeito"].get("bonus_dano") == 2
          and comandante["efeito"].get("bonus_iniciativa") == 2)

    # [2] Pressa
    print("\n[2] Pressa")
    r = setup()
    p = hero("warrior", "tecnica_pressa"); r.players["h"] = p
    r.current_pid = lambda: "h"
    spd = p["spd"]; p["moves_left"] = spd; f0, s0 = p["fome"], p["sede"]
    await r.handle_usar_tecnica("h", "tecnica_pressa")
    check("pressa: +spd de movimento", p["moves_left"] == spd + spd)
    check("pressa: custo 4/4", p["fome"] == f0 - 4 and p["sede"] == s0 - 4)
    check("pressa: recarga setada", r.tecnica_restante(p, "tecnica_pressa") > 0)

    # [3] Grito de Guerra
    print("\n[3] Grito de Guerra")
    r = setup(); r.current_pid = lambda: "h"
    p = hero("warrior", "tecnica_grito_guerra"); r.players["h"] = p
    ally = make_player("a", "Ana", "cleric", 1); ally["alive"] = True; ally["pos"] = [1,1]
    ally["moves_left"] = ally["spd"]; r.players["a"] = ally
    p["moves_left"] = p["spd"]
    await r.handle_usar_tecnica("h", "tecnica_grito_guerra")
    check("grito: usuário +2 movimento", p["moves_left"] == p["spd"] + 2)
    check("grito: aliado +2 movimento", ally["moves_left"] == ally["spd"] + 2)
    check("grito: custo permanece 2/2", p["fome"] == 18 and p["sede"] == 18)
    check("grito: recarga de 4 rodadas", r.tecnica_restante(p, "tecnica_grito_guerra") == 4)
    check("grito: buff transitório setado", p["mov_bonus_ate"] == r.round_num + 1)
    check("grito: iniciativa temporária setada para a próxima rodada",
          p.get("grito_iniciativa_ate") == r.round_num + 1
          and p.get("grito_iniciativa_val") == 1)
    check("grito: bônus de iniciativa aplicado ao valor calculado",
          r.initiative_value(p) == r._initiative_attribute(p, "dex")
          + S.mod(r._initiative_attribute(p, "int_"))
          + int(p.get("initiative_bonus", 0) or 0) + 1)
    # O buff DEVE fluir pelo cálculo autoritativo de movimento (_moves_base),
    # que é o que roda no reset de início de turno (senão o buff é descartado).
    check("grito: _moves_base do aliado inclui +2", r._moves_base(ally) == ally["spd"] + 2)
    check("grito: _grito_mov_bonus = 2 na janela", r._grito_mov_bonus(ally) == 2)
    # mov_bonus_ate = round_num+1 → cobre a rodada seguinte (o turno do aliado nela)
    r.round_num += 1
    check("grito: ainda ativo na rodada seguinte (o 'por 1 rodada')", r._grito_mov_bonus(ally) == 2)
    r.round_num += 1   # 2 rodadas após ativar → expira
    check("grito: expira 2 rodadas após ativar", r._grito_mov_bonus(ally) == 0)
    check("grito: _moves_base volta ao spd após expirar", r._moves_base(ally) == ally["spd"])

    # O bônus não altera a fila que já foi montada. Ele ordena o grupo na próxima
    # remontagem e expira antes da seguinte.
    print("\n[3b] Iniciativa do Grito de Guerra")
    r = setup(); r.current_pid = lambda: "h"; r.round_num = 2
    p = hero("warrior", "tecnica_grito_guerra", dex=10, int_=10, initiative_bonus=-1)
    ally = make_player("a", "Ana", "cleric", 1)
    ally.update({"alive": True, "pos": [1, 1], "dex": 10, "int_": 10, "initiative_bonus": -1})
    r.players = {"h": p, "a": ally}; r.player_order = ["h", "a"]
    r.monsters["m"] = {"id": "m", "hp": 10, "dex": 10, "int_": 10, "initiative_bonus": 0}
    r._rebuild_initiative()
    check("antes do grito, o monstro age antes dos heróis", r.initiative_order[0]["kind"] == "monster")
    init_p_antes = r.initiative_value(p)
    init_ally_antes = r.initiative_value(ally)
    await r.handle_usar_tecnica("h", "tecnica_grito_guerra")
    check("grito: ambos os heróis recebem +1 de iniciativa",
          r.initiative_value(p) == init_p_antes + 1
          and r.initiative_value(ally) == init_ally_antes + 1)
    check("grito: fila atual permanece sem alteração", r.initiative_order[0]["kind"] == "monster")
    r.round_num = 3
    r._rebuild_initiative()
    check("na próxima rodada, os heróis passam antes do monstro",
          [entry["kind"] for entry in r.initiative_order[:2]] == ["player", "player"])
    r.round_num = 4
    r._rebuild_initiative()
    check("na rodada seguinte, o bônus expira e o monstro volta à frente",
          r.initiative_order[0]["kind"] == "monster")

    r = setup(); r.current_pid = lambda: "h"
    p = hero("warrior", "tecnica_grito_guerra"); r.players["h"] = p
    amal = make_player("a", "Amaldiçoada", "cleric", 1)
    amal.update({"alive": True, "pos": [1, 1], "moves_left": 4,
                 "maldicoes": [{"id": "alma_quebrada", "aventuras": 0}]})
    r.players["a"] = amal
    await r.handle_usar_tecnica("h", "tecnica_grito_guerra")
    check("Alma Quebrada bloqueia o movimento imediato do grito", amal["moves_left"] == 4)
    check("Alma Quebrada bloqueia o bônus de iniciativa do grito",
          r.initiative_value(amal) == r._initiative_attribute(amal, "dex")
          + S.mod(r._initiative_attribute(amal, "int_"))
          + int(amal.get("initiative_bonus", 0) or 0))

    # [3c] Gritos de Vanguarda e Fúria
    print("\n[3c] Gritos de Vanguarda e Fúria")
    r = setup(); r.current_pid = lambda: "h"
    p = hero("warrior", "tecnica_grito_vanguarda"); p["pos"] = [0,0]; r.players["h"] = p
    ally = make_player("a", "Ana", "cleric", 1); ally.update({"alive":True,"pos":[1,0],"fome":20,"sede":20})
    r.players["a"] = ally
    dead = make_player("d", "Morta", "warrior", 2); dead.update({"alive":False,"pos":[2,0]}); r.players["d"] = dead
    cursed = make_player("c", "Amaldiçoado", "warrior", 3)
    cursed.update({"alive":True,"pos":[2,1],"maldicoes":[{"id":"alma_quebrada","aventuras":0}]})
    r.players["c"] = cursed
    f0, s0 = p["fome"], p["sede"]
    await r.handle_usar_tecnica("h", "tecnica_grito_vanguarda")
    check("vanguarda: caster e aliado recebem +2 no acerto pendente",
          p.get("grito_vanguarda_pendente") == 2 and ally.get("grito_vanguarda_pendente") == 2)
    check("vanguarda: mortos e Alma Quebrada não recebem bônus",
          not dead.get("grito_vanguarda_pendente") and not cursed.get("grito_vanguarda_pendente"))
    check("vanguarda: custo e recarga", (p["fome"],p["sede"]) == (f0-3,s0-3)
          and r.tecnica_restante(p,"tecnica_grito_vanguarda") == 5)

    def _mk_grito_attack(tid="tecnica_grito_vanguarda", hit=True):
        rr = setup(); rr.current_pid = lambda: "h"; rr._is_turn = lambda pid: True
        hh = hero("warrior", tid); hh["pos"]=[0,0]
        hh["weapon"]={"id":"machado_basico","name":"Machado","die":"1d6","stat":"str_"}
        hh["grito_vanguarda_pendente"] = 2 if tid in ("tecnica_grito_vanguarda", "tecnica_grito_comandante") else 0
        hh["grito_furia_pendente"] = 2 if tid in ("tecnica_grito_furia", "tecnica_grito_comandante") else 0
        rr.players["h"] = hh
        mob={"id":"m1","name":"Alvo","nome":"Alvo","pos":[0,1],"hp":30,"max_hp":30,"ac":10,"ca":10}
        rr.monsters={"m1":mob}; rr._tem_linha_de_visao=lambda *a,**k:True
        seen={}
        rr._rolar_ataque=lambda atk, ac, v=False, d=False, atacante=None: (seen.setdefault("atk",atk) is None, 5, 8, False, 3) # replaced below
        def roller(atk,ac,v=False,d=False,atacante=None): seen["atk"]=atk; return (hit, 12 if hit else 2, atk+1, False, 3)
        rr._rolar_ataque=roller
        rr._monster_dies=lambda *a,**k: None
        return rr,hh,mob,seen
    rr, hh, mob, seen = _mk_grito_attack()
    mods = rr._modificadores_ataque_heroi(hh,mob,mob["pos"],None)
    check("vanguarda: prévia de acerto inclui +2", mods["eff_atk"] >= 2)
    await rr.handle_attack("h","m1")
    check("vanguarda: rolagem real usa bônus +2", seen.get("atk",0) >= 2)
    check("vanguarda: bônus consumido no ataque válido", hh.get("grito_vanguarda_pendente",0) == 0)

    rr, hh, mob, seen = _mk_grito_attack("tecnica_grito_furia", hit=True)
    # Isola o bônus fixo comparando com a mesma rolagem e o mesmo dado.
    import server as _server
    _server.roll_dice = lambda expr: 3
    hp0=mob["hp"]
    await rr.handle_attack("h","m1")
    dano_com_furia = hp0-mob["hp"]
    rr_base, hh_base, mob_base, _ = _mk_grito_attack("tecnica_grito_furia", hit=True)
    hh_base["grito_furia_pendente"] = 0
    hp_base = mob_base["hp"]
    await rr_base.handle_attack("h","m1")
    check("fúria: exatamente +2 de dano e consumido ao acertar", dano_com_furia == hp_base-mob_base["hp"]+2
          and hh.get("grito_furia_pendente",0) == 0)
    rr, hh, mob, seen = _mk_grito_attack("tecnica_grito_furia", hit=False)
    await rr.handle_attack("h","m1")
    check("fúria: tentativa real que erra consome o próximo ataque", hh.get("grito_furia_pendente",0) == 0)
    rr, hh, mob, seen = _mk_grito_attack()
    mob["pos"] = [0,5]
    await rr.handle_attack("h","m1")
    check("grito: alvo fora de alcance não consome bônus", hh.get("grito_vanguarda_pendente") == 2)

    # Os dois campos são independentes e, juntos, entram no mesmo ataque.
    rr, hh, mob, seen = _mk_grito_attack()
    hh["grito_furia_pendente"] = 2
    hp0 = mob["hp"]
    await rr.handle_attack("h","m1")
    check("gritos: Vanguarda e Fúria combinam no mesmo ataque", seen.get("atk",0) >= 2
          and hp0-mob["hp"] >= 2 and hh.get("grito_vanguarda_pendente",0) == 0
          and hh.get("grito_furia_pendente",0) == 0)

    r = setup(); r.current_pid = lambda: "h"; r.round_num = 4
    p = hero("warrior", "tecnica_grito_comandante"); p["moves_left"] = p["spd"]
    r.players["h"] = p
    ally = make_player("a", "Ana", "cleric", 1)
    ally.update({"alive":True,"pos":[1,0],"fome":20,"sede":20,"moves_left":ally["spd"]})
    r.players["a"] = ally
    cursed = make_player("c", "Amaldiçoado", "warrior", 3)
    cursed.update({"alive":True,"pos":[2,1],"maldicoes":[{"id":"alma_quebrada","aventuras":0}]})
    r.players["c"] = cursed
    init0 = r.initiative_value(p); f0, s0 = p["fome"], p["sede"]
    await r.handle_usar_tecnica("h", "tecnica_grito_comandante")
    check("comandante: aplica +1 movimento imediato e temporário ao grupo",
          p["moves_left"] == p["spd"]+1 and r._grito_mov_bonus(p) == 1
          and r._grito_mov_bonus(ally) == 1)
    check("comandante: aplica +2 de iniciativa ao grupo",
          r.initiative_value(p) == init0+2 and r.initiative_value(ally) == r._initiative_attribute(ally,"dex")
          + S.mod(r._initiative_attribute(ally,"int_")) + int(ally.get("initiative_bonus",0) or 0)+2)
    check("comandante: prepara acerto/dano, custo 5/5 e recarga 8",
          p["grito_vanguarda_pendente"] == 2 and p["grito_furia_pendente"] == 2
          and p["fome"] == f0-5 and p["sede"] == s0-5
          and r.tecnica_restante(p,"tecnica_grito_comandante") == 8)
    check("comandante: Alma Quebrada não recebe nenhum efeito",
          not cursed.get("grito_comandante_mov_val")
          and not cursed.get("grito_comandante_iniciativa_val")
          and not cursed.get("grito_vanguarda_pendente") and not cursed.get("grito_furia_pendente"))
    # Grito de Guerra e Comandante usam campos distintos, então seus bônus se somam
    # sem um sobrescrever a duração ou o valor do outro.
    ally["guild_owned"]["tecnicas"].append("tecnica_grito_guerra")
    ally["guild_equip"]["tecnica"] = "tecnica_grito_guerra"
    r.current_pid = lambda: "a"
    await r.handle_usar_tecnica("a", "tecnica_grito_guerra")
    check("comandante + guerra: movimento e iniciativa independentes somam",
          r._grito_mov_bonus(p) == 3 and r.initiative_value(p) == init0+3)
    r.round_num += 2
    check("comandante: movimento e iniciativa expiram após a próxima rodada",
          r._grito_mov_bonus(p) == 0 and r.initiative_value(p) == init0)
    rr, hh, mob, seen = _mk_grito_attack("tecnica_grito_comandante", hit=True)
    hp0 = mob["hp"]
    await rr.handle_attack("h", "m1")
    check("comandante: o próximo ataque consome os bônus de acerto e dano",
          seen.get("atk",0) >= 2 and hp0-mob["hp"] >= 2
          and hh["grito_vanguarda_pendente"] == 0 and hh["grito_furia_pendente"] == 0)
    rbuy = setup("city"); buyer = hero("warrior"); buyer["gold"] = 1000
    rbuy.players["h"] = buyer; rbuy._persistir_guilda = lambda *a, **k: None
    rbuy.push_state_or_city = lambda *a, **k: asyncio.sleep(0)
    await rbuy.handle_guild_buy("h", "tecnica_grito_comandante")
    check("compra: bloqueia Comandante sem os requisitos e não cobra ouro",
          "tecnica_grito_comandante" not in buyer["guild_owned"]["tecnicas"]
          and buyer["gold"] == 1000)
    buyer["guild_owned"]["tecnicas"] = ["tecnica_grito_guerra", "tecnica_grito_vanguarda", "tecnica_grito_furia"]
    await rbuy.handle_guild_buy("h", "tecnica_grito_comandante")
    check("compra: libera Comandante quando os três gritos estão comprados",
          "tecnica_grito_comandante" in buyer["guild_owned"]["tecnicas"] and buyer["gold"] == 300)

    # [4] Espírito Indomável
    print("\n[4] Espírito Indomável")
    r = setup(); r.current_pid = lambda: "h"
    p = hero("warrior", "tecnica_espirito_indomavel"); r.players["h"] = p
    # Lentidão real usa os campos "lento"/"lento_rodadas"/"lento_pulou" (o campo
    # "lentidao" é só o id da magia — nunca um status na entidade).
    p["com_medo"] = True; p["medo_rodadas"] = 3; p["perde_turno"] = True
    p["lento"] = True; p["lento_rodadas"] = 2; p["lento_pulou"] = True
    await r.handle_usar_tecnica("h", "tecnica_espirito_indomavel")
    check("indomável: remove medo", not p.get("com_medo"))
    check("indomável: remove atordoamento", not p.get("perde_turno"))
    check("indomável: remove lentidão", not p.get("lento") and not p.get("lento_rodadas"))
    check("indomável: imunidade a silêncio setada", p["imune_silencio_ate"] == r.round_num + 1)
    # _em_silencio respeita a imunidade mesmo dentro de zona
    r._zonas_ativas = lambda tipo: [{"cx":0,"cy":0,"raio":3}] if tipo == "silencio" else []
    r._em_zona_quadrada = lambda x,y,z: True
    check("indomável: imune a silêncio ativo", r._em_silencio(p) is False)

    # [5] Mira Perfeita
    print("\n[5] Mira Perfeita")
    r = setup(); r.current_pid = lambda: "h"
    p = hero("warrior", "tecnica_mira_perfeita"); r.players["h"] = p
    await r.handle_usar_tecnica("h", "tecnica_mira_perfeita")
    check("mira: flag armada", p.get("tecnica_mira_perfeita") is True)
    # Mira Perfeita entra em `efeitos_adiados`: custo e recarga só começam quando
    # o ataque à distância realmente consome a flag (em handle_attack).
    check("mira: fica pendente, sem recarga na ativação",
          r.tecnica_restante(p, "tecnica_mira_perfeita") == 0
          and p.get("technique_pending", {}).get("tecnica_mira_perfeita") is True)
    # Integração: um ataque à distância consome a flag e passa vantagem ao rolar;
    # um ataque corpo a corpo NÃO consome (aguarda um ataque à distância).
    def _mk_attack_room(w_range):
        rr = setup(); rr.current_pid = lambda: "h"; rr._is_turn = lambda pid: True
        hh = hero("warrior"); hh["tecnica_mira_perfeita"] = True; hh["pos"] = [0,0]
        hh["weapon"] = {"id":"arco","name":"Arco","die":"1d6","stat":"dex","range":w_range} if w_range else \
                       {"id":"machado","name":"Machado","die":"1d6","stat":"str_"}
        rr.players["h"] = hh
        rr.monsters = {"m1": {"id":"m1","name":"Alvo","nome":"Alvo","pos":[0,1] if not w_range else [0,3],
                              "hp":30,"max_hp":30,"ac":10,"ca":10}}
        cap = {}
        def fake_rolar(atk, ac, vant=False, desv=False, atacante=None):
            cap["vant"] = vant; return (False, 5, 8, False, 3)   # erra (não precisa resolver dano)
        rr._rolar_ataque = fake_rolar
        rr._tem_linha_de_visao = lambda *a, **k: True
        rr._alcance_escuridao = lambda p_, t_, w_: w_
        return rr, hh, cap
    import asyncio as _a
    rr, hh, cap = _mk_attack_room(5)          # arco (à distância)
    await rr.handle_attack("h", "m1")
    check("mira: vantagem no ataque à distância", cap.get("vant") is True)
    check("mira: flag consumida após ataque à distância", hh.get("tecnica_mira_perfeita") is False)
    rr2, hh2, cap2 = _mk_attack_room(None)    # machado (corpo a corpo)
    await rr2.handle_attack("h", "m1")
    check("mira: flag NÃO consumida no corpo a corpo", hh2.get("tecnica_mira_perfeita") is True)
    rbuy = setup("city"); buyer = hero("warrior"); buyer["gold"] = 2000
    rbuy.players["h"] = buyer; rbuy._persistir_guilda = lambda *a, **k: None
    rbuy.push_state_or_city = lambda *a, **k: asyncio.sleep(0)
    buyer["guild_owned"]["tecnicas"] = ["tecnica_mira_perfeita", "brutalidade", "tecnica_pressao_constante"]
    await rbuy.handle_guild_buy("h", "tecnica_golpe_decisivo")
    check("compra: Golpe Decisivo bloqueado sem Sangue Frio e sem cobrança",
          "tecnica_golpe_decisivo" not in buyer["guild_owned"]["tecnicas"] and buyer["gold"] == 2000)
    buyer["guild_owned"]["tecnicas"].remove("tecnica_mira_perfeita")
    await rbuy.handle_guild_buy("h", "tecnica_sangue_frio")
    check("compra: Sangue Frio bloqueado sem Mira Perfeita",
          "tecnica_sangue_frio" not in buyer["guild_owned"]["tecnicas"] and buyer["gold"] == 2000)
    buyer["guild_owned"]["tecnicas"].append("tecnica_mira_perfeita")
    await rbuy.handle_guild_buy("h", "tecnica_sangue_frio")
    await rbuy.handle_guild_buy("h", "tecnica_golpe_decisivo")
    check("compra: Golpe Decisivo libera com todos os requisitos",
          "tecnica_golpe_decisivo" in buyer["guild_owned"]["tecnicas"])

    # [6] Catálogo — Recarga Média (2b)
    print("\n[6] Catálogo — Recarga Média")
    for tid in ["tecnica_investida","tecnica_defesa_impecavel","tecnica_pressao_constante",
                "tecnica_tatica_defensiva","tecnica_passo_fantasma"]:
        it = S.guild_item(tid)
        check(f"existe {tid}", it is not None)
        check(f"{tid} recarga 5", it and it["recarga_rodadas"] == 5)
        check(f"{tid} preco 180", it and it["preco"] == 180)
        check(f"{tid} custo 4/4", it and it["custo_fome"] == 4 and it["custo_sede"] == 4)
        check(f"{tid} classe None", it and it["classe"] is None)
    check("pressao exige alvo monstro adjacente",
          S.guild_item("tecnica_pressao_constante").get("alvo") == "monstro_adjacente")
    check("tatica exige alvo aliado",
          S.guild_item("tecnica_tatica_defensiva").get("alvo") == "aliado_raio4")

    # [7] Pressão Constante
    print("\n[7] Pressão Constante")
    r = setup(); r.current_pid = lambda: "h"; r.round_num = 1
    p = hero("warrior", "tecnica_pressao_constante"); p["pos"] = [0,0]; r.players["h"] = p
    mob = {"id":"m1","name":"Orc","nome":"Orc","pos":[0,1],"hp":20,"max_hp":20,"ac":14,"ca":14}
    r.monsters = {"m1": mob}
    await r.handle_usar_tecnica("h", "tecnica_pressao_constante", "m1")
    check("pressao: -2 CA marcado no alvo", mob.get("pressao_ca_val") == 2 and mob["pressao_ca_ate"] == r.round_num + 2)
    check("pressao: helper _pressao_ca_pen = 2 na janela", r._pressao_ca_pen(mob) == 2)
    r2 = setup(); r2.current_pid = lambda: "h"; r2.round_num = 1
    p2 = hero("warrior", "tecnica_pressao_constante"); p2["pos"] = [0,0]; r2.players["h"] = p2
    far = {"id":"m2","name":"Orc","nome":"Orc","pos":[5,5],"hp":20,"max_hp":20,"ac":14,"ca":14}
    r2.monsters = {"m2": far}
    await r2.handle_usar_tecnica("h", "tecnica_pressao_constante", "m2")
    check("pressao: recusa alvo não-adjacente", far.get("pressao_ca_val") is None and any("adjacente" in e.lower() for e in r2._errs))
    r.round_num += 3
    check("pressao: expira", r._pressao_ca_pen(mob) == 0)

    # [8] Defesa Impecável
    print("\n[8] Defesa Impecável")
    r = setup(); r.current_pid = lambda: "h"; r.round_num = 1
    p = hero("warrior", "tecnica_defesa_impecavel"); r.players["h"] = p
    await r.handle_usar_tecnica("h", "tecnica_defesa_impecavel")
    check("defesa: ativação manual recusada", not p.get("defesa_impecavel_ate"))
    check("defesa: sem custo antes de aceitar reação", p["fome"] == 20 and p["sede"] == 20)

    # [9] Tática Defensiva
    print("\n[9] Tática Defensiva")
    import random as _rnd; _rnd.seed(3)
    r = setup(); r.current_pid = lambda: "h"; r.round_num = 1
    r._no_raio = lambda a,b,raio,*x,**k: max(abs(a["pos"][0]-b["pos"][0]), abs(a["pos"][1]-b["pos"][1])) <= raio
    p = hero("warrior", "tecnica_tatica_defensiva"); p["pos"] = [0,0]; p["hp"] = 20; p["max_hp"] = 20; r.players["h"] = p
    ally = make_player("a","Ana","cleric",1); ally["alive"] = True; ally["pos"] = [1,1]; ally["hp"] = 20; ally["max_hp"] = 20; r.players["a"] = ally
    await r.handle_usar_tecnica("h", "tecnica_tatica_defensiva", "a")
    check("tatica: ativação manual recusada", p.get("tatica_alvo") is None)
    check("tatica: sem custo antes da reação", p["fome"] == 20 and p["sede"] == 20)
    r3 = setup(); r3.current_pid = lambda: "h"; r3.round_num = 1; r3._no_raio = r._no_raio
    p3 = hero("warrior","tecnica_tatica_defensiva"); p3["pos"]=[0,0]; r3.players["h"]=p3
    far = make_player("a","Ana","cleric",1); far["alive"]=True; far["pos"]=[9,9]; r3.players["a"]=far
    await r3.handle_usar_tecnica("h","tecnica_tatica_defensiva","a")
    check("tatica: recusa aliado fora do raio 4", p3.get("tatica_alvo") is None)

    # [10] Passo Fantasma
    print("\n[10] Passo Fantasma")
    import random as _rnd2; _rnd2.seed(5)
    r = setup(); r.current_pid = lambda: "h"; r.round_num = 1
    p = hero("warrior", "tecnica_passo_fantasma"); p["moves_left"] = p["spd"]; r.players["h"] = p
    check("passo: catalogado como evolução de Pressa",
          S.requisitos_guilda(S.guild_item("tecnica_passo_fantasma")) == ["tecnica_pressa"])
    rbuy = setup("city"); buyer = hero("warrior"); buyer["gold"] = 1000
    rbuy.players["h"] = buyer; rbuy._persistir_guilda = lambda *a, **k: None
    rbuy.push_state_or_city = lambda *a, **k: asyncio.sleep(0)
    await rbuy.handle_guild_buy("h", "tecnica_passo_fantasma")
    check("compra: Passo Fantasma bloqueado sem Pressa e sem cobrança",
          "tecnica_passo_fantasma" not in buyer["guild_owned"]["tecnicas"] and buyer["gold"] == 1000)
    buyer["guild_owned"]["tecnicas"].append("tecnica_pressa")
    await rbuy.handle_guild_buy("h", "tecnica_passo_fantasma")
    check("compra: Passo Fantasma liberado com Pressa",
          "tecnica_passo_fantasma" in buyer["guild_owned"]["tecnicas"] and buyer["gold"] == 820)
    await r.handle_usar_tecnica("h", "tecnica_passo_fantasma")
    check("passo: +2 movimento imediato", p["moves_left"] == p["spd"] + 2)
    check("passo: buff de mov transitório", p["mov_bonus_ate"] == r.round_num + 1 and p.get("mov_bonus_val") == 2)
    check("passo: janela 1d4 setada", p["passo_fantasma_ate"] >= r.round_num + 1 and p["passo_fantasma_ate"] <= r.round_num + 4)
    check("passo: _passo_fantasma_ativo True", r._passo_fantasma_ativo(p) is True)
    r.round_num += 5
    check("passo: expira", r._passo_fantasma_ativo(p) is False)

    # [11] Investida Heroica
    print("\n[11] Investida Heroica")
    r = setup(); r.current_pid = lambda: "h"; r.round_num = 1
    p = hero("warrior", "tecnica_investida"); p["pos"] = [0,0]; p["moves_left"] = p["spd"]; r.players["h"] = p
    await r.handle_usar_tecnica("h", "tecnica_investida")
    check("investida: dobra movimento", p["moves_left"] == p["spd"] + p["spd"])
    check("investida: armada + origem", p["investida_armada"] is True and p["investida_origem"] == [0,0])
    p["pos"] = [0,3]   # andou 3 em linha reta (coluna)
    check("investida: reto ≥2 melee → 2", r._investida_tecnica_bonus(p, is_ranged=False) == 2)
    check("investida: ranged → 0", r._investida_tecnica_bonus(p, is_ranged=True) == 0)
    p["pos"] = [1,1]   # L (dx=1,dy=1) → não é reto
    check("investida: L → 0", r._investida_tecnica_bonus(p, is_ranged=False) == 0)
    p["pos"] = [0,1]   # reto mas só 1
    check("investida: reto <2 → 0", r._investida_tecnica_bonus(p, is_ranged=False) == 0)
    p2 = hero("warrior"); p2["pos"] = [0,5]
    check("investida: sem flag → 0", r._investida_tecnica_bonus(p2, is_ranged=False) == 0)

    # [12] Catálogo — Reações (2c)
    print("\n[12] Catálogo — Reações")
    for tid, rec, preco, cf in [("tecnica_ataque_coordenado",5,180,4),("tecnica_sangue_frio",8,180,2),
                                ("tecnica_resistencia_absoluta",6,220,4),("tecnica_contra_ataque",0,280,4)]:
        it = S.guild_item(tid)
        check(f"existe {tid}", it is not None)
        check(f"{tid} recarga {rec}", it and it["recarga_rodadas"] == rec)
        check(f"{tid} preco {preco}", it and it["preco"] == preco)
        check(f"{tid} custo {cf}/{cf}", it and it["custo_fome"] == cf and it["custo_sede"] == cf)
        check(f"{tid} classe None", it and it["classe"] is None)
    check("coordenado exige alvo aliado", S.guild_item("tecnica_ataque_coordenado").get("alvo") == "aliado")
    check("contra: catalogada como passiva", S.guild_item("tecnica_contra_ataque").get("automatica") is True)

    # [13] _ataque_basico_reativo (fundação)
    print("\n[13] _ataque_basico_reativo")
    r = setup()
    async def _mdies(*a, **k): return None
    r._monster_dies = _mdies
    r._rolar_ataque = lambda atk, ac, v=False, d=False, atacante=None: (True, 18, 20, False, 3)
    atacante = hero("warrior"); atacante["atk_bonus"] = 3
    atacante["weapon"] = {"id":"machado_basico","name":"Machado","die":"1d6","stat":"str_"}
    alvo = {"id":"m1","name":"Orc","nome":"Orc","pos":[0,1],"hp":20,"max_hp":20,"ac":10,"ca":10}
    r.monsters = {"m1": alvo}
    hp0 = alvo["hp"]
    await r._ataque_basico_reativo(atacante, alvo)
    check("reativo: aplica dano no acerto", alvo["hp"] < hp0)
    r._rolar_ataque = lambda atk, ac, v=False, d=False, atacante=None: (False, 2, 4, False, 1)
    alvo2 = {"id":"m2","name":"Orc","nome":"Orc","pos":[0,1],"hp":20,"max_hp":20,"ac":10,"ca":10}
    hp2 = alvo2["hp"]
    await r._ataque_basico_reativo(atacante, alvo2)
    check("reativo: erro não aplica dano", alvo2["hp"] == hp2)
    alvo3 = {"id":"m3","name":"Orc","nome":"Orc","pos":[0,1],"hp":0,"max_hp":20,"ac":10,"ca":10}
    r._rolar_ataque = lambda atk, ac, v=False, d=False, atacante=None: (True, 18, 20, False, 3)
    await r._ataque_basico_reativo(atacante, alvo3)
    check("reativo: ignora alvo morto", alvo3["hp"] == 0)

    # [14] Resistência Absoluta
    print("\n[14] Resistência Absoluta")
    r = setup(); r.current_pid = lambda: "h"; r.round_num = 1
    p = hero("warrior", "tecnica_resistencia_absoluta"); r.players["h"] = p
    p["connected"] = True
    async def aceita(pid, msg, *a, **k):
        if msg.get("type") == "sorte_reacao": await r.handle_sorte_reacao(pid, True)
    r.send_to = aceita
    await r._oferecer_resistencia(p, "fortitude", 12)
    check("resist: janela 2 rodadas", p["resistencia_saves_ate"] == r.round_num + 2 and p["resistencia_saves_val"] == 4)
    check("resist: helper = 4 na janela", r._resistencia_saves_bonus(p) == 4)
    janela_ate = p["resistencia_saves_ate"]
    _, _d, sb_yes, _t = r._testar_save(p, "fortitude", 99)
    p["resistencia_saves_ate"] = 0  # desliga a janela p/ isolar a diferença
    _, _d2, sb_no, _t2 = r._testar_save(p, "fortitude", 99)
    check("resist: _testar_save soma +4", sb_yes - sb_no == 4)
    p["resistencia_saves_ate"] = janela_ate  # restaura p/ testar expiração natural
    r.round_num += 3
    check("resist: expira", r._resistencia_saves_bonus(p) == 0)

    # [15] Sangue Frio
    print("\n[15] Sangue Frio")
    r = setup(); r.current_pid = lambda: "h"; r.round_num = 1
    p = hero("warrior", "tecnica_sangue_frio"); r.players["h"] = p
    check("sangue frio: dispara sozinho no erro", await r._sangue_frio(p, False, 3) is True)
    check("sangue frio: entra em recarga", r.tecnica_restante(p, "tecnica_sangue_frio") > 0)
    check("sangue frio: não repete em recarga", await r._sangue_frio(p, False, 3) is False)

    # [16] Ataque Coordenado
    print("\n[16] Ataque Coordenado")
    r = setup(); r.current_pid = lambda: "h"; r.round_num = 1; r.turn_index = 0
    r._alvo_no_alcance_arma = lambda p_, t_: True
    p = hero("warrior", "tecnica_ataque_coordenado"); p["pos"] = [0,0]; r.players["h"] = p
    ally = make_player("a","Ana","warrior",1); ally["alive"]=True; ally["pos"]=[1,0]
    ally["atk_bonus"]=3; ally["weapon"]={"id":"machado_basico","die":"1d6","stat":"str_"}; r.players["a"]=ally
    await r.handle_usar_tecnica("h", "tecnica_ataque_coordenado", "a")
    check("coord: par gravado", p["coordenado_alvo"] == "a" and p["coordenado_turno"] == r.turn_index)
    alvo = {"id":"m1","name":"Orc","nome":"Orc","pos":[0,1],"hp":20,"max_hp":20,"ac":10,"ca":10}
    r.monsters = {"m1": alvo}; r._rolar_ataque = lambda a,b,v=False,d=False,atacante=None:(True,18,20,False,3)
    async def _mdies(*a,**k): return None
    r._monster_dies = _mdies
    hp0 = alvo["hp"]
    await r._reacao_ataque_coordenado(p, alvo)
    check("coord: par atacou o alvo", alvo["hp"] < hp0)
    check("coord: consumiu no turno", p["coordenado_alvo"] is None)
    r2 = setup(); r2.current_pid = lambda: "h"; r2.round_num = 1
    p2 = hero("warrior","tecnica_ataque_coordenado"); r2.players["h"]=p2
    await r2.handle_usar_tecnica("h","tecnica_ataque_coordenado", None)
    check("coord: recusa sem aliado", p2.get("coordenado_alvo") is None)

    # [17] Contra-Ataque
    print("\n[17] Contra-Ataque")
    r = setup(); r.current_pid = lambda: "h"; r.round_num = 1
    p = hero("warrior", "tecnica_contra_ataque"); r.players["h"] = p
    await r.handle_usar_tecnica("h", "tecnica_contra_ataque")
    check("contra: não ativa manualmente", not p.get("contra_ataque_ate"))
    check("contra: sem custo ao apenas equipar", p["fome"] == 20 and p["sede"] == 20)
    def _w(wid, extra=None):
        pp = hero("warrior"); pp["weapon"] = {"id": wid, **(extra or {})}; return pp
    check("contra: machado (melee) elegível", r._arma_contra_ataque_ok(_w("machado_basico")) is True)
    check("contra: lança elegível", r._arma_contra_ataque_ok(_w("lanca", {"reach":"lanca"})) is True)
    check("contra: chicote elegível", r._arma_contra_ataque_ok(_w("chicote", {"range":2})) is True)
    check("contra: besta de mão elegível", r._arma_contra_ataque_ok(_w("hand_crossbow", {"range":4})) is True)
    check("contra: arco NÃO elegível", r._arma_contra_ataque_ok(_w("arco_curto", {"range":8})) is False)
    check("contra: besta pesada NÃO elegível", r._arma_contra_ataque_ok(_w("besta", {"range":10})) is False)
    # alcance por tipo de arma
    mob = {"id":"m1","name":"Orc","nome":"Orc","pos":[0,1],"hp":9,"max_hp":9,"ac":10,"ca":10}
    melee = _w("machado_basico"); melee["pos"] = [0,0]
    r._is_adjacent_to_monster = lambda pos, t: max(abs(pos[0]-t["pos"][0]),abs(pos[1]-t["pos"][1]))<=1
    r._monster_tiles = lambda m: [m["pos"]]
    check("contra: melee adjacente no alcance", r._alvo_no_alcance_arma(melee, mob) is True)
    far = _w("machado_basico"); far["pos"] = [0,5]
    check("contra: melee longe fora do alcance", r._alvo_no_alcance_arma(far, mob) is False)
    hx = _w("hand_crossbow", {"range":4}); hx["pos"] = [0,0]
    check("contra: besta de mão alcança 4", r._alvo_no_alcance_arma(hx, {"id":"m2","pos":[0,4],"hp":9}) is True)

    # [18] Catálogo — Oportunidade (2d)
    print("\n[18] Catálogo — Oportunidade")
    it = S.guild_item("tecnica_oportunidade")
    check("existe tecnica_oportunidade", it is not None)
    check("oportunidade recarga 10", it and it["recarga_rodadas"] == 10)
    check("oportunidade preco 350", it and it["preco"] == 350)
    check("oportunidade custo 6/6", it and it["custo_fome"] == 6 and it["custo_sede"] == 6)
    check("oportunidade classe None", it and it["classe"] is None)
    check("oportunidade exige alvo aliado", it and it.get("alvo") == "aliado")
    check("oportunidade exige ataque coordenado e tatica defensiva",
          it and S.requisitos_guilda(it) == ["tecnica_ataque_coordenado", "tecnica_tatica_defensiva"])
    rbuy = setup("city"); buyer = hero("warrior"); buyer["gold"] = 1000
    rbuy.players["h"] = buyer; rbuy._persistir_guilda = lambda *a, **k: None
    rbuy.push_state_or_city = lambda *a, **k: asyncio.sleep(0)
    buyer["guild_owned"]["tecnicas"] = ["tecnica_ataque_coordenado"]
    await rbuy.handle_guild_buy("h", "tecnica_oportunidade")
    check("compra: Oportunidade bloqueada sem Tática Defensiva e sem cobrança",
          "tecnica_oportunidade" not in buyer["guild_owned"]["tecnicas"] and buyer["gold"] == 1000)
    buyer["guild_owned"]["tecnicas"].append("tecnica_tatica_defensiva")
    await rbuy.handle_guild_buy("h", "tecnica_oportunidade")
    check("compra: Oportunidade liberada com os dois pré-requisitos",
          "tecnica_oportunidade" in buyer["guild_owned"]["tecnicas"] and buyer["gold"] == 650)
    p_tmpl = hero("warrior")
    check("template: oportunidade_credito default False", p_tmpl["oportunidade_credito"] is False)
    check("template: oportunidade_round default 0", p_tmpl["oportunidade_round"] == 0)

    # [19] _acao_bloqueada — crédito de Oportunidade
    print("\n[19] _acao_bloqueada — crédito de Oportunidade")
    r = setup(); r.round_num = 5
    p = hero("warrior"); p["action_done"] = True
    check("sem crédito: continua bloqueado", r._acao_bloqueada(p) is True)
    p["oportunidade_credito"] = True; p["oportunidade_round"] = 5
    check("com crédito válido (round bate): libera", r._acao_bloqueada(p) is False)
    check("libera: action_done volta a False", p["action_done"] is False)
    check("libera: crédito consumido", p["oportunidade_credito"] is False)
    # Crédito de rodada anterior (expirado) não libera
    p2 = hero("warrior"); p2["action_done"] = True
    p2["oportunidade_credito"] = True; p2["oportunidade_round"] = 3   # round atual é 5
    check("crédito de rodada anterior: expirado, continua bloqueado", r._acao_bloqueada(p2) is True)
    # Coexistência com Velocidade: os dois créditos não interferem entre si
    p3 = hero("warrior"); p3["action_done"] = True
    p3["velocidade_rodadas"] = 2; p3["velocidade_extra_usada"] = False
    p3["oportunidade_credito"] = True; p3["oportunidade_round"] = 5
    check("velocidade consumida primeiro", r._acao_bloqueada(p3) is False)
    check("velocidade: extra usada marcada", p3["velocidade_extra_usada"] is True)
    check("velocidade consumida NÃO gasta o crédito de Oportunidade", p3["oportunidade_credito"] is True)
    p3["action_done"] = True   # agiu de novo
    check("2ª ação extra: agora usa o crédito de Oportunidade", r._acao_bloqueada(p3) is False)
    check("crédito de Oportunidade agora consumido", p3["oportunidade_credito"] is False)
    p3["action_done"] = True   # agiu uma 3ª vez, sem mais créditos disponíveis
    check("3ª tentativa: sem mais créditos, bloqueado", r._acao_bloqueada(p3) is True)

    # [20] Oportunidade — concessão (handle_usar_tecnica)
    print("\n[20] Oportunidade — concessão")
    r = setup(); r.current_pid = lambda: "h"; r.round_num = 7
    p = hero("warrior", "tecnica_oportunidade"); r.players["h"] = p
    ally = make_player("a", "Ana", "cleric", 1); ally["alive"] = True; ally["pos"] = [1, 1]
    r.players["a"] = ally
    await r.handle_usar_tecnica("h", "tecnica_oportunidade", "a")
    check("concessão: crédito no aliado", ally["oportunidade_credito"] is True)
    check("concessão: round gravado", ally["oportunidade_round"] == 7)
    check("concessão: recarga setada no ativador", r.tecnica_restante(p, "tecnica_oportunidade") > 0)
    check("concessão: custo 6/6 debitado", p["fome"] == 20 - 6 and p["sede"] == 20 - 6)
    # Recusa: não pode escolher a si mesmo
    r2 = setup(); r2.current_pid = lambda: "h"; r2.round_num = 7
    p2 = hero("warrior", "tecnica_oportunidade"); r2.players["h"] = p2
    await r2.handle_usar_tecnica("h", "tecnica_oportunidade", "h")
    check("concessão: recusa auto-alvo", p2.get("oportunidade_credito") is False
          and any("não pode ser você" in e.lower() for e in r2._errs))
    # Recusa: aliado morto
    r3 = setup(); r3.current_pid = lambda: "h"; r3.round_num = 7
    p3 = hero("warrior", "tecnica_oportunidade"); r3.players["h"] = p3
    morto = make_player("m", "Morto", "cleric", 1); morto["alive"] = False; r3.players["m"] = morto
    await r3.handle_usar_tecnica("h", "tecnica_oportunidade", "m")
    check("concessão: recusa aliado morto", morto.get("oportunidade_credito") is False)

    # [21] Oportunidade — via movimento
    print("\n[21] Oportunidade — via movimento")
    r = setup(); r.current_pid = lambda: "h"; r.round_num = 7
    p = hero("warrior"); p["moves_left"] = p["spd"]
    p["oportunidade_credito"] = True; p["oportunidade_round"] = 7
    r.players["h"] = p
    await r.handle_usar_oportunidade_movimento("h")
    check("movimento: +spd em moves_left", p["moves_left"] == p["spd"] + p["spd"])
    check("movimento: crédito consumido", p["oportunidade_credito"] is False)
    # Sem crédito válido: recusa e não mexe no movimento
    r2 = setup(); r2.current_pid = lambda: "h"; r2.round_num = 7
    p2 = hero("warrior"); p2["moves_left"] = p2["spd"]; r2.players["h"] = p2
    await r2.handle_usar_oportunidade_movimento("h")
    check("movimento: recusa sem crédito", p2["moves_left"] == p2["spd"]
          and any("oportunidade" in e.lower() for e in r2._errs))
    # Crédito de rodada anterior (expirado): recusa
    r3 = setup(); r3.current_pid = lambda: "h"; r3.round_num = 8
    p3 = hero("warrior"); p3["moves_left"] = p3["spd"]
    p3["oportunidade_credito"] = True; p3["oportunidade_round"] = 7   # round atual é 8
    r3.players["h"] = p3
    await r3.handle_usar_oportunidade_movimento("h")
    check("movimento: recusa crédito expirado", p3["moves_left"] == p3["spd"])
    # Fora do próprio turno: recusa
    r4 = setup(); r4.current_pid = lambda: "outro"; r4.round_num = 7
    p4 = hero("warrior"); p4["moves_left"] = p4["spd"]
    p4["oportunidade_credito"] = True; p4["oportunidade_round"] = 7
    r4.players["h"] = p4
    await r4.handle_usar_oportunidade_movimento("h")
    check("movimento: recusa fora do próprio turno", p4["moves_left"] == p4["spd"])

    # [22] Handlers migrados para _acao_bloqueada (Oportunidade cobre todas as ações principais)
    print("\n[22] Handlers migrados para _acao_bloqueada")
    # Regressão: sem crédito, action_done=True continua bloqueando cada handler
    # exatamente como antes (mesma mensagem de erro, nenhuma mudança de estado).

    r = setup(); r.current_pid = lambda: "h"; r.round_num = 1
    p = hero("mage"); p["pos"] = [0, 0]; p["action_done"] = True; r.players["h"] = p
    await r.handle_animar_mortos("h", {})
    check("animar_mortos: bloqueado sem crédito (regressão)",
          any("já usada" in e.lower() for e in r._errs))

    r = setup(); r.current_pid = lambda: "h"; r.round_num = 1
    p = hero("cleric"); p["pos"] = [0, 0]; p["action_done"] = True; r.players["h"] = p
    await r.handle_cura("h", {})
    check("cura: bloqueado sem crédito (regressão)",
          any("já usada" in e.lower() for e in r._errs))

    r = setup(); r.current_pid = lambda: "h"; r.round_num = 1
    p = hero("cleric"); p["pos"] = [0, 0]; p["action_done"] = True; r.players["h"] = p
    await r.handle_cura_area("h", {})
    check("cura_area: bloqueado sem crédito (regressão)",
          any("já usada" in e.lower() for e in r._errs))

    r = setup(); r.current_pid = lambda: "h"; r.round_num = 1
    p = hero("cleric"); p["pos"] = [0, 0]; p["action_done"] = True; r.players["h"] = p
    await r.handle_purificacao("h", {})
    check("purificacao: bloqueado sem crédito (regressão)",
          any("já usada" in e.lower() for e in r._errs))

    r = setup(); r.current_pid = lambda: "h"; r.round_num = 1
    p = hero("cleric"); p["pos"] = [0, 0]; p["action_done"] = True; r.players["h"] = p
    await r.handle_ressurreicao("h", {})
    check("ressurreicao: bloqueado sem crédito (regressão)",
          any("já usada" in e.lower() for e in r._errs))

    r = setup(); r.current_pid = lambda: "h"; r.round_num = 1
    p = hero("paladin"); p["pos"] = [0, 0]; p["action_done"] = True; r.players["h"] = p
    await r.handle_imposicao_maos("h", {})
    check("imposicao_maos: bloqueado sem crédito (regressão)",
          any("já usada" in e.lower() for e in r._errs))

    r = setup(); r.current_pid = lambda: "h"; r.round_num = 1
    p = hero("rogue"); p["pos"] = [0, 0]; p["action_done"] = True; r.players["h"] = p
    await r.handle_criar_armadilha("h", {})
    check("criar_armadilha: bloqueado sem crédito (regressão)",
          any("já usada" in e.lower() for e in r._errs))

    r = setup(); r.current_pid = lambda: "h"; r.round_num = 1
    p = hero("rogue"); p["pos"] = [0, 0]; p["action_done"] = True; r.players["h"] = p
    await r.handle_desarmar_armadilha("h", {})
    check("desarmar_armadilha: bloqueado sem crédito (regressão)",
          any("já usada" in e.lower() for e in r._errs))

    # libertar_prisioneiro: assinatura diferente (sem `data`), retorno silencioso
    # (sem mensagem de erro) — a checagem é `p.get("action_done")` embutida no `if`.
    r = setup(); r.current_pid = lambda: "h"; r.round_num = 1
    p = hero("warrior"); p["pos"] = [0, 0]; p["action_done"] = True
    r.players["h"] = p
    r.prisoner = {"pos": [0, 1], "alive": True, "freed": False}
    await r.handle_libertar_prisioneiro("h")
    check("libertar_prisioneiro: bloqueado sem crédito (regressão)", r.prisoner["freed"] is False)

    # Integração: COM crédito válido, libertar_prisioneiro (o mais simples dos 9) passa
    r2 = setup(); r2.current_pid = lambda: "h"; r2.round_num = 3
    p2 = hero("warrior"); p2["pos"] = [0, 0]; p2["action_done"] = True
    p2["oportunidade_credito"] = True; p2["oportunidade_round"] = 3
    r2.players["h"] = p2
    r2.prisoner = {"pos": [0, 1], "alive": True, "freed": False}
    await r2.handle_libertar_prisioneiro("h")
    check("libertar_prisioneiro: crédito de Oportunidade libera a ação", r2.prisoner["freed"] is True)
    check("libertar_prisioneiro: crédito consumido", p2["oportunidade_credito"] is False)

    # [23] Catálogo — Recarga Longa (Fase 2e)
    print("\n[23] Catálogo — Recarga Longa (2e)")
    for tid, cf in [("tecnica_instinto_sobrevivencia", 6), ("tecnica_ultimo_esforco", 6),
                    ("tecnica_golpe_decisivo", 6), ("tecnica_sorte", 2)]:
        it = S.guild_item(tid)
        check(f"existe {tid}", it is not None)
        check(f"{tid} recarga 10", it and it["recarga_rodadas"] == 10)
        preco = 700 if tid == "tecnica_ultimo_esforco" else 350   # Último Esforço encareceu (2026-10-26)
        check(f"{tid} preco {preco}", it and it["preco"] == preco)
        check(f"{tid} custo {cf}/{cf}", it and it["custo_fome"] == cf and it["custo_sede"] == cf)
        check(f"{tid} classe None", it and it["classe"] is None)
    check("instinto exige Sorte",
          S.requisitos_guilda(S.guild_item("tecnica_instinto_sobrevivencia")) == ["tecnica_sorte"])

    # [24] Instinto de Sobrevivência
    print("\n[24] Instinto de Sobrevivência")
    rbuy = setup("city"); buyer = hero("warrior"); buyer["gold"] = 2000
    rbuy.players["h"] = buyer; rbuy._persistir_guilda = lambda *a, **k: None
    rbuy.push_state_or_city = lambda *a, **k: asyncio.sleep(0)
    await rbuy.handle_guild_buy("h", "tecnica_instinto_sobrevivencia")
    check("compra: Instinto bloqueado sem Sorte e sem cobrança",
          "tecnica_instinto_sobrevivencia" not in buyer["guild_owned"]["tecnicas"] and buyer["gold"] == 2000)
    buyer["guild_owned"]["tecnicas"].append("tecnica_sorte")
    await rbuy.handle_guild_buy("h", "tecnica_instinto_sobrevivencia")
    check("compra: Instinto liberado com Sorte",
          "tecnica_instinto_sobrevivencia" in buyer["guild_owned"]["tecnicas"] and buyer["gold"] == 1650)
    r = setup(); r.current_pid = lambda: "h"; r.round_num = 5
    p = hero("warrior", "tecnica_instinto_sobrevivencia"); p["hp"] = 10; p["alive"] = True
    r.players["h"] = p
    await r._player_dies("h")
    check("instinto: sobrevive com 1 HP", p["hp"] == 1 and p["alive"] is True)
    check("instinto: recarga ativada", r.tecnica_restante(p, "tecnica_instinto_sobrevivencia") == 10)
    # Dentro da recarga, um novo "zerou o HP" mata normalmente.
    p["hp"] = 0
    await r._player_dies("h")
    check("instinto: morre normalmente dentro da recarga", p["alive"] is False)

    # Prioridade: Regeneração do Paladino (já existente) vence se ambos disponíveis.
    r2 = setup(); r2.current_pid = lambda: "h2"; r2.round_num = 1
    p2 = hero("paladin", "tecnica_instinto_sobrevivencia")
    p2["hp"] = 10; p2["alive"] = True; p2["regen_ressurge"] = True; p2["regen_pool"] = 5
    r2.players["h2"] = p2
    await r2._player_dies("h2")
    check("instinto: Regeneração do Paladino tem prioridade", p2["hp"] == 1 and p2["alive"] is True
          and r2.tecnica_restante(p2, "tecnica_instinto_sobrevivencia") == 0)

    # [25] Golpe Decisivo
    print("\n[25] Golpe Decisivo")
    r = setup(); r.current_pid = lambda: "h"; r.round_num = 1; r._is_turn = lambda pid: True
    p = hero("warrior", "tecnica_golpe_decisivo"); r.players["h"] = p
    await r.handle_usar_tecnica("h", "tecnica_golpe_decisivo")
    check("golpe: flag armada", p.get("tecnica_golpe_decisivo_armado") is True)
    # Golpe Decisivo também é adiado: a recarga 10 só começa no ataque que o usa.
    check("golpe: fica pendente, sem recarga na ativação",
          r.tecnica_restante(p, "tecnica_golpe_decisivo") == 0
          and p.get("technique_pending", {}).get("tecnica_golpe_decisivo") is True)

    # Integração: acerto SEM nat20 vira crítico (×2); acerto COM nat20 vira ×3.
    def _mk_room_golpe(natural20):
        rr = setup(); rr.current_pid = lambda: "h"; rr._is_turn = lambda pid: True
        hh = hero("warrior"); hh["tecnica_golpe_decisivo_armado"] = True; hh["pos"] = [0, 0]
        hh["atk_bonus"] = 0
        hh["weapon"] = {"id": "machado_basico", "name": "Machado", "die": "1d6", "stat": "str_"}
        rr.players["h"] = hh
        rr.monsters = {"m1": {"id": "m1", "name": "Alvo", "nome": "Alvo", "pos": [0, 1],
                              "hp": 30, "max_hp": 30, "ac": 10, "ca": 10}}
        roll = 20 if natural20 else 12
        rr._rolar_ataque = lambda atk, ac, v=False, d=False, atacante=None: (True, roll, roll + atk, roll == 20, None)
        rr._golpe_raw = lambda p_, raw: raw   # sem especialização do guerreiro interferindo
        return rr, hh
    rr1, hh1 = _mk_room_golpe(False)
    hp0 = rr1.monsters["m1"]["hp"]
    await rr1.handle_attack("h", "m1")
    dmg1 = hp0 - rr1.monsters["m1"]["hp"]
    check("golpe: acerto sem nat20 vira crítico (dobrado)", dmg1 >= 2)   # 1d6(min1)+0, dobrado >=2
    check("golpe: flag consumida após o ataque", hh1.get("tecnica_golpe_decisivo_armado") is False)

    rr2, hh2 = _mk_room_golpe(True)
    hp0b = rr2.monsters["m1"]["hp"]
    await rr2.handle_attack("h", "m1")
    dmg2 = hp0b - rr2.monsters["m1"]["hp"]
    check("golpe: nat20 enquanto armado triplica", dmg2 >= 3)

    # Regressão: SEM a técnica armada (nem Último Esforço), nat20 continua ×2 — não ×3.
    # Stub 1d6 sempre 4 (raw) + stat_bonus=mod(STR 18)=4 (guerreiro-padrão, sem _golpe_raw
    # multiplicando) → dano previsível: ×2 = 16, ×3 = 24 (discrimina claramente).
    rr_reg = setup(); rr_reg.current_pid = lambda: "h"; rr_reg._is_turn = lambda pid: True
    hh_reg = hero("warrior"); hh_reg["pos"] = [0, 0]; hh_reg["atk_bonus"] = 0
    hh_reg["weapon"] = {"id": "machado_basico", "name": "Machado", "die": "1d6", "stat": "str_"}
    rr_reg.players["h"] = hh_reg
    rr_reg.monsters = {"m1": {"id": "m1", "name": "Alvo", "nome": "Alvo", "pos": [0, 1],
                              "hp": 30, "max_hp": 30, "ac": 10, "ca": 10}}
    rr_reg._rolar_ataque = lambda atk, ac, v=False, d=False, atacante=None: (True, 20, 20 + atk, True, None)
    rr_reg._golpe_raw = lambda p_, raw: raw
    orig_roll_dice = S.roll_dice
    S.roll_dice = lambda die_str: 4
    try:
        hp0c = rr_reg.monsters["m1"]["hp"]
        await rr_reg.handle_attack("h", "m1")
        dmg_reg = hp0c - rr_reg.monsters["m1"]["hp"]
    finally:
        S.roll_dice = orig_roll_dice
    check("golpe: nat20 SEM técnica armada permanece ×2 (não ×3)", dmg_reg == 16)
    check("golpe: flag não estava setada (controle)", hh_reg.get("tecnica_golpe_decisivo_armado") is not True
          and hh_reg.get("ultimo_esforco_ativo") is not True)

    # Consumida mesmo em erro.
    rr3, hh3 = _mk_room_golpe(False)
    rr3._rolar_ataque = lambda atk, ac, v=False, d=False, atacante=None: (False, 2, 2, False, None)
    await rr3.handle_attack("h", "m1")
    check("golpe: consumida mesmo errando", hh3.get("tecnica_golpe_decisivo_armado") is False)

    # Expira no fim do turno sem uso.
    r4 = setup(); r4.current_pid = lambda: "h"
    p4 = hero("warrior"); p4["tecnica_golpe_decisivo_armado"] = True; p4["moves_left"] = p4["spd"]
    r4.players["h"] = p4
    r4.player_order = ["h"]; r4.turn_index = 0
    await r4.handle_end_turn("h")
    check("golpe: expira no fim do turno sem uso", p4.get("tecnica_golpe_decisivo_armado") is False)

    # [26] Sorte — REAÇÃO por prompt (não é mais ativação manual)
    # A Sorte deixou de ser uma técnica que o jogador dispara: hoje ela é uma
    # reação passiva. Quando uma rolagem do jogador falha, `_oferecer_sorte`
    # manda um `sorte_reacao` ao cliente e ESPERA a resposta
    # (`handle_sorte_reacao`); só se ele aceitar é que paga custo, entra em
    # recarga e a rolagem é refeita. Hooks: erro de ataque, falha de save
    # (`_testar_save_com_sorte`) e acerto de monstro contra o jogador.
    print("\n[26] Sorte — reação por prompt")

    def sala_sorte(responder=None):
        """Sala onde o 'cliente' responde ao prompt de Sorte na hora em que ele
        chega — assim `_oferecer_sorte` não fica esperando o timeout de 12 s."""
        rr = setup(); rr.current_pid = lambda: "h"; rr.round_num = 1
        rr._is_turn = lambda pid: True
        prompts = []
        async def send(pid, msg, *a, **k):
            if isinstance(msg, dict) and msg.get("type") == "error":
                rr._errs.append(msg.get("msg", ""))
            elif isinstance(msg, dict) and msg.get("type") == "sorte_reacao":
                prompts.append(msg)
                if responder is not None:
                    await rr.handle_sorte_reacao(pid, responder)
        rr.send_to = send
        rr._prompts = prompts
        return rr

    def heroi_sorte(rr):
        pp = hero("warrior", "tecnica_sorte")
        pp["pos"] = [0, 0]; pp["atk_bonus"] = 0; pp["connected"] = True
        pp["weapon"] = {"id": "machado_basico", "name": "Machado", "die": "1d6", "stat": "str_"}
        rr.players["h"] = pp
        rr.monsters = {"m1": {"id": "m1", "name": "Alvo", "nome": "Alvo", "pos": [0, 1],
                              "hp": 30, "max_hp": 30, "ac": 10, "ca": 10}}
        return pp

    # Ativação manual é recusada — a técnica é passiva.
    rm = setup(); rm.current_pid = lambda: "h"; rm._is_turn = lambda pid: True
    pm = hero("warrior", "tecnica_sorte"); rm.players["h"] = pm
    await rm.handle_usar_tecnica("h", "tecnica_sorte")
    check("sorte: ativação manual recusada (é passiva)",
          any("passiva" in e.lower() for e in rm._errs))
    check("sorte: recusa não gasta recarga", rm.tecnica_restante(pm, "tecnica_sorte") == 0)

    # Aceitar: paga o custo e entra em recarga 10.
    ra = sala_sorte(responder=True)
    pa = heroi_sorte(ra)
    f0, s0 = pa["fome"], pa["sede"]
    usou = await ra._oferecer_sorte(pa, {"kind": "attack", "texto": "?"})
    item_sorte = S.guild_item("tecnica_sorte")
    check("sorte: aceitar devolve True", usou is True)
    check("sorte: prompt sorte_reacao enviado", len(ra._prompts) == 1)
    check("sorte: cobra o custo ao aceitar",
          pa["fome"] == f0 - item_sorte["custo_fome"] and pa["sede"] == s0 - item_sorte["custo_sede"])
    check("sorte: recarga 10 ao aceitar", ra.tecnica_restante(pa, "tecnica_sorte") == 10)

    # Recusar: nada é cobrado.
    rd = sala_sorte(responder=False)
    pd = heroi_sorte(rd)
    f0, s0 = pd["fome"], pd["sede"]
    usou = await rd._oferecer_sorte(pd, {"kind": "attack", "texto": "?"})
    check("sorte: recusar devolve False", usou is False)
    check("sorte: recusar não cobra nada", pd["fome"] == f0 and pd["sede"] == s0)
    check("sorte: recusar não inicia recarga", rd.tecnica_restante(pd, "tecnica_sorte") == 0)

    # Sem a técnica equipada não há oferta; em recarga também não.
    rn = sala_sorte(responder=True)
    pn = hero("warrior"); pn["connected"] = True; rn.players["h"] = pn
    check("sorte: sem a técnica não oferece",
          await rn._oferecer_sorte(pn, {"kind": "attack", "texto": "?"}) is False)
    rc = sala_sorte(responder=True)
    pc = heroi_sorte(rc)
    pc["technique_cooldowns"]["tecnica_sorte"] = rc.round_num + 5
    check("sorte: em recarga não oferece",
          await rc._oferecer_sorte(pc, {"kind": "attack", "texto": "?"}) is False)

    # Integração: erro de ataque abre a oferta e o reroll pode acertar.
    ri = sala_sorte(responder=True)
    pi = heroi_sorte(ri)
    async def _mdies(*a, **k): return None
    ri._monster_dies = _mdies
    ri._golpe_raw = lambda p_, raw: raw
    rolagens = iter([(False, 2, 2, False, None), (True, 18, 18, False, None)])
    ri._rolar_ataque = lambda atk, ac, v=False, d=False, atacante=None: next(rolagens)
    hp0 = ri.monsters["m1"]["hp"]
    await ri.handle_attack("h", "m1")
    check("sorte: erro de ataque oferece a reação", len(ri._prompts) == 1)
    check("sorte: reroll acerta e aplica dano", ri.monsters["m1"]["hp"] < hp0)

    # Integração: falha de save é refeita com +2 via _testar_save_com_sorte.
    rsv = sala_sorte(responder=True)
    psv = heroi_sorte(rsv)
    vistos = []
    def _save_fake(alvo, tipo, cd, extra_mod=0, fonte=None, desvantagem=False):
        vistos.append(extra_mod)
        return (len(vistos) > 1, 10, 0, 10)      # falha na 1ª, passa na 2ª
    rsv._testar_save = _save_fake
    passou, _d20, _b, _t = await rsv._testar_save_com_sorte(psv, "reflexos", 15)
    check("sorte: save falho oferece a reação", len(rsv._prompts) == 1)
    check("sorte: reroll do save soma +2", vistos == [0, 2])
    check("sorte: save refeito passa", passou is True)

    # [27] Último Esforço — abertura da sub-fase
    print("\n[27] Último Esforço — abertura")
    r = setup(); r.current_pid = lambda: "outro"; r.round_num = 3
    p = hero("warrior", "tecnica_ultimo_esforco"); p["hp"] = 10; p["alive"] = True; p["spd"] = 6
    r.players["h"] = p
    r.players["outro"] = hero("cleric"); r.players["outro"]["id"] = "outro"
    r.player_order = ["h", "outro"]

    # Não sobrescrevemos _abrir_ultimo_esforco — deixamos rodar de verdade, mas
    # fechamos a janela "de fora" via uma task concorrente logo após ela abrir.
    # IMPORTANTE: hp=1/ativo=True só valem ENQUANTO a janela está aberta — uma
    # vez que ela fecha (aqui, via este stub; na Task 6, via handle_end_turn de
    # verdade), _player_dies cai no fluxo normal de morte (hp=0/alive=False).
    # Por isso o check de "HP=1" precisa rodar DENTRO da task concorrente, no
    # momento em que a janela está detectada aberta — não depois que
    # _player_dies() já retornou (nesse ponto a morte já foi finalizada).
    async def _fechar_logo():
        while r.last_stand_pid != "h":
            await asyncio.sleep(0)
        check("último esforço: HP=1 enquanto a janela está aberta", p["hp"] == 1)
        check("último esforço: ainda vivo durante a janela", p["alive"] is True)
        check("último esforço: flag ativa durante a janela", p.get("ultimo_esforco_ativo") is True)
        r.players["h"]["ultimo_esforco_turnos_restantes"] = 0
        r.last_stand_pid = None
        r.last_stand_event.set()
    asyncio.create_task(_fechar_logo())
    await r._player_dies("h")
    check("último esforço: morte finalizada após a janela fechar", p["alive"] is False)
    check("último esforço: flag ativa desligada ao fechar", p.get("ultimo_esforco_ativo") is False)
    check("último esforço: recarga setada", r.tecnica_restante(p, "tecnica_ultimo_esforco") == 10)

    # _is_turn aceita o pid em último esforço mesmo sem ser current_pid()
    r2 = setup(); r2.current_pid = lambda: "outro"
    r2.last_stand_pid = "h"
    check("último esforço: _is_turn aceita last_stand_pid", r2._is_turn("h") is True)
    check("último esforço: _is_turn normal p/ outros", r2._is_turn("ninguem") is False)

    # Não sobrepõe uma janela já aberta de OUTRO herói (2 mortes na mesma fase).
    r3 = setup(); r3.current_pid = lambda: "z"; r3.round_num = 1
    r3.last_stand_pid = "outro_heroi"   # janela já ativa de outro jogador
    p3 = hero("warrior", "tecnica_ultimo_esforco"); p3["hp"] = 0; p3["alive"] = True
    r3.players["h"] = p3
    await r3._player_dies("h")
    check("último esforço: 2ª morte simultânea não abre 2ª janela", p3["alive"] is False and p3["hp"] == 0)
    check("último esforço: janela original preservada", r3.last_stand_pid == "outro_heroi")
    check("último esforço: recarga NÃO consumida (técnica não disparou)",
          r3.tecnica_restante(p3, "tecnica_ultimo_esforco") == 0)

    # [27b] Último Esforço — fechamento via end_turn (2 mini-turnos)
    print("\n[27b] Último Esforço — fechamento")
    r3 = setup(); r3.current_pid = lambda: "outro"; r3.round_num = 1
    p3 = hero("warrior", "tecnica_ultimo_esforco"); p3["hp"] = 1; p3["alive"] = True; p3["spd"] = 6
    r3.players["h"] = p3
    r3.last_stand_pid = "h"
    r3.last_stand_event = asyncio.Event()
    p3["ultimo_esforco_ativo"] = True
    p3["ultimo_esforco_turnos_restantes"] = 2
    check("fechamento: is_turn aceita antes de fechar", r3._is_turn("h") is True)
    await r3.handle_end_turn("h")   # fecha o 1º mini-turno
    check("fechamento: 1 mini-turno restante", p3["ultimo_esforco_turnos_restantes"] == 1)
    check("fechamento: janela ainda aberta", r3.last_stand_pid == "h")
    check("fechamento: moves_left resetado p/ o 2º mini-turno", p3["moves_left"] == p3["spd"])
    await r3.handle_end_turn("h")   # fecha o 2º mini-turno
    check("fechamento: janela fecha de vez", r3.last_stand_pid is None)
    check("fechamento: event sinalizado", r3.last_stand_event.is_set())

    # [27c] Último Esforço — ciclo PONTA-A-PONTA: morte real → 2 mini-turnos
    # fechados via handle_end_turn REAL (não stub) → _player_dies (suspensa
    # esse tempo todo no await do Event) retoma e finaliza a morte. Isso
    # exercita exatamente a passagem de bastão entre corotinas que o teste
    # [27] (stub sintético) e o [27b] (janela construída à mão) cobrem só em
    # metades — aqui é o ciclo completo em uma única execução.
    print("\n[27c] Último Esforço — ciclo ponta-a-ponta (morte real + 2 end_turn reais)")
    r5 = setup(); r5.current_pid = lambda: "outro"; r5.round_num = 5
    p5 = hero("warrior", "tecnica_ultimo_esforco"); p5["hp"] = 10; p5["alive"] = True; p5["spd"] = 6
    r5.players["h"] = p5
    r5.players["outro"] = hero("cleric"); r5.players["outro"]["id"] = "outro"
    # handle_end_turn intercepta ANTES da lógica normal de avanço de turno
    # (o branch last_stand_pid==pid retorna cedo — ver comentário no server.py),
    # então não precisamos de player_order/turn_index "reais" para as 2 chamadas
    # dentro da janela; setamos mesmo assim por realismo/robustez.
    r5.player_order = ["h", "outro"]; r5.turn_index = 0

    janela_estado = {"apos_1o_end_turn": None, "apos_2o_end_turn": None}

    async def _fechar_via_end_turn_real():
        # Espera a janela abrir de verdade (via _abrir_ultimo_esforco dentro
        # de _player_dies, que está suspensa lá embaixo em last_stand_event.wait()).
        while r5.last_stand_pid != "h":
            await asyncio.sleep(0)
        # 1ª chamada REAL a handle_end_turn — fecha o 1º mini-turno.
        await r5.handle_end_turn("h")
        janela_estado["apos_1o_end_turn"] = {
            "last_stand_pid": r5.last_stand_pid,
            "moves_left": p5["moves_left"],
            "turnos_restantes": p5.get("ultimo_esforco_turnos_restantes"),
        }
        # 2ª chamada REAL a handle_end_turn — fecha o 2º mini-turno e
        # dispara last_stand_event.set(), liberando _player_dies. Capturamos
        # last_stand_pid IMEDIATAMENTE ao retornar (sem sleep(0) antes): ele já
        # foi zerado sincronamente dentro de _fechar_mini_turno_ultimo_esforco,
        # antes do .set() — não esperamos aqui para não perder a corrida contra
        # a retomada de _player_dies() (que finaliza a morte assim que puder
        # rodar de novo).
        await r5.handle_end_turn("h")
        janela_estado["apos_2o_end_turn"] = {"last_stand_pid": r5.last_stand_pid}

    asyncio.create_task(_fechar_via_end_turn_real())
    await r5._player_dies("h")   # é isto que aciona todo o ciclo

    # Depois que _player_dies() retorna, a morte já foi finalizada de verdade.
    check("ponta-a-ponta: morte finalizada (alive=False)", p5["alive"] is False)
    check("ponta-a-ponta: morte finalizada (hp=0)", p5["hp"] == 0)
    check("ponta-a-ponta: flag ativa desligada", p5.get("ultimo_esforco_ativo") is False)
    check("ponta-a-ponta: recarga da técnica setada (10 rodadas)",
          r5.tecnica_restante(p5, "tecnica_ultimo_esforco") == 10)

    # Estado capturado DENTRO da task concorrente, nos momentos certos.
    apos1 = janela_estado["apos_1o_end_turn"]
    apos2 = janela_estado["apos_2o_end_turn"]
    check("ponta-a-ponta: após o 1º end_turn real, janela ainda aberta",
          apos1 is not None and apos1["last_stand_pid"] == "h")
    check("ponta-a-ponta: após o 1º end_turn real, moves_left resetado",
          apos1 is not None and apos1["moves_left"] == p5["spd"])
    check("ponta-a-ponta: após o 1º end_turn real, 1 mini-turno restante",
          apos1 is not None and apos1["turnos_restantes"] == 1)
    check("ponta-a-ponta: após o 2º end_turn real, janela fechada",
          apos2 is not None and apos2["last_stand_pid"] is None)

    # [28] Último Esforço — proibição de auto-cura
    print("\n[28] Último Esforço — sem auto-cura")
    r = setup(); r.current_pid = lambda: "h"; r._is_turn = lambda pid: True
    p = hero("warrior"); p["ultimo_esforco_ativo"] = True; p["hp"] = 1; p["max_hp"] = 20
    p["bag"] = [{"id": "pocao1", "effect": "heal", "value": 10, "emoji": "🧪", "name": "Poção"}]
    r.players["h"] = p
    await r.handle_use_item("h", "pocao1")
    check("último esforço: recusa poção de cura", p["hp"] == 1
          and "curar" in (r._errs[-1] if r._errs else "").lower())

    r2 = setup(); r2.current_pid = lambda: "h"; r2._is_turn = lambda pid: True
    lewis = hero("cleric"); lewis["ultimo_esforco_ativo"] = True; lewis["hp"] = 1; lewis["max_hp"] = 20
    lewis["fome"] = 20; lewis["sede"] = 20
    r2.players["h"] = lewis
    await r2.handle_cura("h", {"target_id": "h", "num_dados": 1})
    check("último esforço: recusa Cura em si mesmo", lewis["hp"] == 1)

    r3 = setup(); r3.current_pid = lambda: "h"; r3._is_turn = lambda pid: True
    lewis3 = hero("cleric"); lewis3["ultimo_esforco_ativo"] = True; lewis3["hp"] = 1; lewis3["max_hp"] = 20
    lewis3["fome"] = 20; lewis3["sede"] = 20; lewis3["pos"] = [0, 0]
    ally3 = make_player("a", "Ana", "warrior", 1); ally3["alive"] = True; ally3["hp"] = 1; ally3["max_hp"] = 20; ally3["pos"] = [1, 0]
    r3.players["h"] = lewis3; r3.players["a"] = ally3
    r3._tem_linha_de_visao = lambda a, b: True
    await r3.handle_cura_area("h", {"num_dados": 1})
    check("último esforço: Cura em Área não cura a si mesmo", lewis3["hp"] == 1)
    check("último esforço: Cura em Área cura os aliados normalmente", ally3["hp"] > 1)

    # [28b] Último Esforço — poção de cura não gasta ação bônus/recursos à toa
    print("\n[28b] Último Esforço — poção recusada não consome ação bônus")
    r = setup(); r.current_pid = lambda: "h"; r._is_turn = lambda pid: True
    p = hero("warrior"); p["ultimo_esforco_ativo"] = True; p["hp"] = 1; p["max_hp"] = 20
    p["bag"] = [{"id": "pocao1", "effect": "heal", "value": 10, "emoji": "🧪", "name": "Poção"}]
    fome_antes, sede_antes = p["fome"], p["sede"]
    r.players["h"] = p
    await r.handle_use_item("h", "pocao1")
    check("poção recusada: hp não muda", p["hp"] == 1)
    check("poção recusada: ação bônus NÃO consumida", not p.get("bonus_action_used"))
    check("poção recusada: fome intacta", p["fome"] == fome_antes)
    check("poção recusada: sede intacta", p["sede"] == sede_antes)
    check("poção recusada: item continua na bolsa (nada foi gasto)",
          any(i["id"] == "pocao1" for i in p["bag"]))

    # [28c] Último Esforço — equipar item maxhp não faz top-up de HP (fecha a
    # brecha do code review: equipar/reequipar é ação livre, mas o BUMP de HP
    # imediato ao equipar é cura disfarçada).
    print("\n[28c] Último Esforço — equipar item maxhp não cura")
    r = setup(); r.current_pid = lambda: "h"; r._is_turn = lambda pid: True
    p = hero("warrior"); p["ultimo_esforco_ativo"] = True; p["hp"] = 1; p["max_hp"] = 20
    ring = next(i for i in S.SHOP_MERCHANT if i["id"] == "ring_vita")
    assert ring["effect"] == "maxhp" and ring["value"] == 5
    p["bag"] = [dict(ring)]
    r.players["h"] = p
    await r.handle_equip_from_bag("h", 0)
    check("equipar maxhp em Último Esforço: hp NÃO sobe", p["hp"] == 1)
    check("equipar maxhp em Último Esforço: max_hp sobe normalmente", p["max_hp"] == 25)
    check("equipar maxhp em Último Esforço: item foi para o gear (ring1/ring2)",
          (p["gear"].get("ring1") or {}).get("id") == "ring_vita"
          or (p["gear"].get("ring2") or {}).get("id") == "ring_vita")

    # Reequipar (desequipar + equipar de novo) durante a janela também não deve
    # empilhar HP — a trava reavalia ultimo_esforco_ativo a cada chamada.
    slot_key = "ring1" if (p["gear"].get("ring1") or {}).get("id") == "ring_vita" else "ring2"
    await r.handle_unequip("h", slot_key)
    check("desequipar maxhp em Último Esforço: hp não muda", p["hp"] == 1)
    check("desequipar maxhp em Último Esforço: max_hp volta ao normal", p["max_hp"] == 20)
    novo_slot = next(i for i, it in enumerate(p["bag"]) if it["id"] == "ring_vita")
    await r.handle_equip_from_bag("h", novo_slot)
    check("reequipar maxhp em Último Esforço: hp ainda não sobe (sem stacking)", p["hp"] == 1)
    check("reequipar maxhp em Último Esforço: max_hp sobe de novo (não é cura)", p["max_hp"] == 25)

    # Fora do Último Esforço, o comportamento normal (top-up de HP ao equipar)
    # continua intacto — evita regressão no fluxo comum.
    print("\n[28d] Equipar item maxhp fora de Último Esforço continua curando (regressão)")
    r = setup(); r.current_pid = lambda: "h"; r._is_turn = lambda pid: True
    p = hero("warrior"); p["hp"] = 10; p["max_hp"] = 20
    p["bag"] = [dict(ring)]
    r.players["h"] = p
    await r.handle_equip_from_bag("h", 0)
    check("equipar maxhp fora de Último Esforço: hp sobe (top-up normal)", p["hp"] == 15)
    check("equipar maxhp fora de Último Esforço: max_hp sobe", p["max_hp"] == 25)

    # Desconexão durante a janela fecha imediatamente (não trava o jogo).
    r4 = setup(); r4.current_pid = lambda: "outro"
    p4 = hero("warrior"); p4["hp"] = 1; p4["alive"] = True; p4["connected"] = True
    r4.players["h"] = p4
    r4.host_pid = "outro"
    r4.players["outro"] = hero("cleric"); r4.players["outro"]["id"] = "outro"; r4.players["outro"]["connected"] = True
    r4.last_stand_pid = "h"
    r4.last_stand_event = asyncio.Event()
    p4["ultimo_esforco_ativo"] = True
    p4["ultimo_esforco_turnos_restantes"] = 2
    await r4.handle_disconnect_em_jogo("h")
    check("desconexão: fecha a janela do Último Esforço", r4.last_stand_pid is None)
    check("desconexão: event sinalizado", r4.last_stand_event.is_set())

    # [29] Recusa ativação manual de técnicas automáticas
    print("\n[29] Recusa ativação manual (automáticas)")
    for tid in ("tecnica_instinto_sobrevivencia", "tecnica_ultimo_esforco"):
        r = setup(); r.current_pid = lambda: "h"
        p = hero("warrior", tid); r.players["h"] = p
        f0 = p["fome"]
        await r.handle_usar_tecnica("h", tid)
        check(f"{tid}: recusa uso manual", "automática" in (r._errs[-1] if r._errs else "").lower())
        check(f"{tid}: não gasta fome/sede", p["fome"] == f0)
        check(f"{tid}: não ativa recarga", r.tecnica_restante(p, tid) == 0)

    print(f"\n{'='*40}\nPASS={PASS} FAIL={FAIL}\n{'='*40}")
    sys.exit(1 if FAIL else 0)

if __name__ == "__main__":
    asyncio.run(main())
