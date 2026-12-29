"""Mira de aliado no tabuleiro: paridade SERVIDOR x CLIENTE.
Roda da raiz: python -X utf8 tools/test_mira_aliado_paridade.py

Cada caso roda o handler real (Cura, Imposição das Mãos, Purificação, Ressurreição, Protetor, Provocação) e a conta da mira do
`src/gameState.js` sobre o MESMO estado enviado ao cliente. O servidor aceita <=> a mira oferece.
"""
import asyncio
import copy
import json
import os
import subprocess
import sys
import tempfile

try:
    sys.stdout.reconfigure(encoding="utf-8")
except Exception:
    pass
RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, RAIZ)
import server as S  # noqa: E402

FAIL = 0
CASOS = []


def check(nome, cond, detalhe=""):
    global FAIL
    if cond:
        print(f"  ✅ {nome}")
    else:
        FAIL += 1
        print(f"  ❌ {nome} {detalhe}")


ESP = ["clerigo_cura_2", "clerigo_cura_3", "clerigo_purif_2", "clerigo_purif_3", "paladino_cura_maos_3"]
CLASSE_DE = {"imposicao": "paladin", "protetor": "paladin", "provocacao": "bard"}
C = (6, 6)


def sala(classe, paredes=(), elevacoes=None, esp=ESP):
    r = S.GameRoom("MIRA")
    r.erros = []

    async def noop(*a, **k):
        pass

    async def envia(pid, msg, *a, **k):
        if isinstance(msg, dict) and msg.get("type") == "error":
            r.erros.append(str(msg.get("msg", "")))
    r.gm_say = noop; r.broadcast = noop; r.push_state = noop; r.send_to = envia; r._broadcast_dado = noop
    r._is_turn = lambda pid: True
    r.tiles = [[S.WALL] * S.MAP_W for _ in range(S.MAP_H)]
    for y in range(1, 16):
        for x in range(1, 16):
            r.tiles[y][x] = S.FLOOR
    for x, y in paredes:
        r.tiles[y][x] = S.WALL
    r.rooms = [{"id": 0, "x": 1, "y": 1, "w": 15, "h": 15, "cx": 8, "cy": 8, "locked": False}]
    r.elevacoes = dict(elevacoes or {})
    r.phase = "playing"; r.round_num = 3
    eu = S.make_player("eu", "Eu", classe, 0)
    eu.update(pos=list(C), fome=80, sede=80)
    eu["guild_owned"]["especializacoes"] = list(esp)
    al = S.make_player("al", "Aliado", "warrior", 1)
    al.update(pos=[C[0] + 1, C[1]], hp=1, max_hp=50)
    r.players = {"eu": eu, "al": al}
    return r


def estado(r):
    bruto = r._game_state_payload()
    chaves = ("tiles", "players", "prisoners", "round", "materiais", "elevacoes", "pontes", "decorations",
              "monsters", "door_conditions")
    return json.loads(json.dumps({k: bruto[k] for k in chaves if k in bruto}, default=str))


async def caso(nome, habilidade, prep, alvo="al", classe=None, **extra):
    """Prepara o mundo, fotografa o estado, roda o handler real e guarda o veredito."""
    classe = classe or CLASSE_DE.get(habilidade, "cleric")
    r = sala(classe, extra.pop("paredes", ()), extra.pop("elevacoes", None), extra.pop("esp", ESP))
    prep(r)
    foto = estado(r)
    servidor = False
    detalhe = []
    if habilidade == "cura":
        dados = extra.get("dados", 1)
        for nivel in range(3):
            r2 = sala(classe, [(x, y) for y, linha in enumerate(r.tiles) for x, v in enumerate(linha)
                               if v == S.WALL and 1 <= x <= 15 and 1 <= y <= 15], r.elevacoes)
            prep(r2)
            await r2.handle_cura("eu", {"target_id": alvo, "num_dados": dados, "alcance_extra": nivel})
            if not r2.erros:
                servidor = True
                extra["nivel_servidor"] = nivel
                break
            detalhe = r2.erros
    elif habilidade == "imposicao":
        await r.handle_imposicao_maos("eu", {"target_id": alvo, "extra_d6": extra.get("d6", 0)})
        servidor, detalhe = not r.erros, r.erros
    elif habilidade == "purificacao":
        await r.handle_purificacao("eu", {"target_id": alvo, "tipo": extra["tipo"]})
        servidor, detalhe = not r.erros, r.erros
    elif habilidade == "pocao":
        antes = len(r.players["eu"]["bag"])
        await r.handle_use_item("eu", extra["item"], alvo)
        servidor, detalhe = len(r.players["eu"]["bag"]) < antes, r.erros
    elif habilidade == "tecnica":
        await r.handle_usar_tecnica("eu", extra["tecnica"], alvo)
        servidor, detalhe = not r.erros, r.erros
    elif habilidade == "vinculo":
        await r.handle_use_thorn_bond_shield("eu", {"target_id": alvo})
        servidor, detalhe = not r.erros, r.erros
    elif habilidade == "protetor":
        await r.handle_protetor("eu", {"target_id": alvo})
        servidor, detalhe = not r.erros, r.erros
    elif habilidade == "provocacao":
        await r.handle_provocacao("eu", {"target_id": alvo})
        servidor, detalhe = not r.erros, r.erros
    else:
        await r.handle_ressurreicao("eu", {"target_id": alvo})
        servidor, detalhe = not r.erros, r.erros
    CASOS.append(dict(nome=nome, habilidade=habilidade, state=foto, alvo=alvo, servidor=servidor,
                      detalhe=detalhe, **extra))


def por(pos, altura=0, **campos):
    def prep(r):
        a = r.players["al"]
        a["pos"] = list(pos); a["altura"] = altura
        a.update(copy.deepcopy(campos))
    return prep


VENENO = dict(efeitos_veneno=[{"id": "x", "operacao": "dano", "rodadas": 2}])
MORTO = dict(alive=False, hp=0)


async def montar():
    paredes = [(8, 6), (8, 7), (5, 5)]
    elev = {(5, 6): 1, (7, 5): 2, (6, 9): 1}
    # [1] geometria: toda casa num raio de 8, três alturas de voo, com parede e desnível
    for x in range(1, 15):
        for y in range(1, 15):
            if (x, y) == C or (x, y) in paredes:
                continue
            d = max(abs(x - C[0]), abs(y - C[1]))
            alturas = (0, 2, 4) if d <= 2 else (0, 2)
            for alt in alturas:
                kw = dict(paredes=paredes, elevacoes=elev)
                await caso(f"cura {x},{y} h{alt}", "cura", por((x, y), alt), **kw)
                if d <= 3:
                    await caso(f"imposicao {x},{y} h{alt}", "imposicao", por((x, y), alt), **kw)
                    await caso(f"purif {x},{y} h{alt}", "purificacao", por((x, y), alt, **VENENO), tipo="veneno", **kw)
                    await caso(f"ressur {x},{y} h{alt}", "ressurreicao", por((x, y), alt, **MORTO), **kw)
    # [2] o próprio conjurador
    for hab, extra in (("cura", {}), ("imposicao", {}), ("purificacao", {"tipo": "veneno"})):
        await caso(f"{hab} em si mesmo", hab, lambda r: r.players["eu"].update(VENENO, hp=1), alvo="eu", **extra)
    # [3] recursos e maldições
    mods = {"limpo": {}, "exausto": {"maldicoes": [{"id": "corpo_exausto", "aventuras": 0}], "amaldicoado": True},
            "pesado": {"maldicao_corpo_pesado_rodadas": 2}, "encore_menor": {"encore_menor_ate": 9},
            "grande_encore": {"grande_encore_ate": 9}}
    for nm, mod in mods.items():
        for rec in (0, 1, 2, 3, 4, 5, 6, 8, 10, 11, 20, 22):
            def prep(r, mod=mod, rec=rec, morto=False):
                r.players["eu"].update(copy.deepcopy(mod), fome=rec, sede=rec)
            await caso(f"cura {nm} {rec}", "cura", prep, dados=2)
            await caso(f"imposicao {nm} {rec}", "imposicao", prep)
            await caso(f"imposicao+2d6 {nm} {rec}", "imposicao", prep, d6=2)

            def veneno(r, prep=prep):
                prep(r); r.players["al"].update(copy.deepcopy(VENENO))

            def morto(r, prep=prep):
                prep(r); r.players["al"].update(MORTO)
            await caso(f"purif veneno {nm} {rec}", "purificacao", veneno, tipo="veneno")
            await caso(f"ressur {nm} {rec}", "ressurreicao", morto)
    # [4] cada aflição, com todos os tipos pedidos ao servidor
    maldito = {"maldicoes": [{"id": "corpo_exausto", "aventuras": 0}], "amaldicoado": True}
    aflicoes = {
        "sadio": {}, "veneno": VENENO, "cego": {"cego": True, "cego_rodadas": 2}, "doente": {"doente": {"id": "x"}},
        "petrificado": {"petrificado": True}, "marcas": {"petrificacao_marcas": 1},
        "dex": {"petrificacao_dex_penalidade": 2},
        "movimento": {"penalidades": {"movimento_petrificacao": True, "movimento": -1}},
        "maldito": maldito,
        "preso": {**maldito, "gear": {"ring1": {"id": "anel", "maldicao_id": "corpo_exausto", "maldicao_prende": True}}},
        "lobo": {"maldicoes": [{"id": "licantropia", "aventuras": 6}], "amaldicoado": True},
    }
    for nm, campos in aflicoes.items():
        for tipo in ("veneno", "doenca", "maldicao", "petrificacao"):
            for rec in (0, 1, 2, 3, 4, 5, 8, 9, 10, 20):
                def prep(r, campos=campos, rec=rec):
                    r.players["al"].update(copy.deepcopy(campos))
                    r.players["eu"].update(fome=rec, sede=rec)
                await caso(f"purif {nm}/{tipo}/{rec}", "purificacao", prep, tipo=tipo)
    # [5] morto não se cura nem se purifica; vivo não se ressuscita; aliado fora da masmorra
    await caso("cura em morto", "cura", por((7, 6), 0, **MORTO))
    await caso("imposicao em morto", "imposicao", por((7, 6), 0, **MORTO))
    await caso("ressur em vivo", "ressurreicao", por((7, 6)))
    # [6] refém: só o libertado, e só a Imposição o aceita
    for livre in (True, False):
        for hab, extra in (("imposicao", {}), ("cura", {}), ("purificacao", {"tipo": "veneno"})):
            def prep(r, livre=livre):
                r.players["al"]["pos"] = [1, 1]
                r.prisoners = [{"id": "refem_1", "pos": [C[0], C[1] + 1], "alive": True, "freed": livre,
                                "salvo": False, "hp": 2, "max_hp": 7, "modo": "guiar", "rescuer_pid": "eu",
                                "nome": "Tico"}]
            await caso(f"{hab} no refém {'livre' if livre else 'preso'}", hab, prep, alvo="refem_1", **extra)


def monstro(pos, altura=0, tipo="goblin_combatente", **campos):
    """Põe um monstro `m1` no lugar pedido (a altura é o voo dele)."""
    def prep(r):
        r.players["al"]["pos"] = [1, 1]
        m = S.make_monster(copy.deepcopy(next(v for v in S.MONSTER_DEFS if v["type"] == tipo)), r.rooms[0])
        m.update(id="m1", pos=list(pos), altura=altura)
        m.update(copy.deepcopy(campos))
        r.monsters = {"m1": m}
    return prep


async def montar_protetor_e_provocacao():
    paredes = [(8, 6), (8, 7), (5, 5)]
    elev = {(5, 6): 1, (7, 5): 2, (6, 9): 1}
    grande = next(v["type"] for v in S.MONSTER_DEFS if v.get("size") == [2, 2] and not v.get("oriented"))
    for x in range(1, 13):
        for y in range(1, 13):
            if (x, y) == C or (x, y) in paredes:
                continue
            for alt in (0, 2, 4):
                kw = dict(paredes=paredes, elevacoes=elev)
                await caso(f"protetor4 {x},{y} h{alt}", "protetor", por((x, y), alt), raio=4, esp=[], **kw)
                await caso(f"protetor5 {x},{y} h{alt}", "protetor", por((x, y), alt), raio=5,
                           esp=["paladino_defensor_2"], **kw)
                await caso(f"provoca {x},{y} h{alt}", "provocacao", monstro((x, y), alt), alvo="m1", **kw)
                await caso(f"provoca grande {x},{y} h{alt}", "provocacao", monstro((x, y), alt, grande), alvo="m1", **kw)
    await caso("protetor em si", "protetor", por((7, 6)), alvo="eu", raio=4)
    await caso("protetor em morto", "protetor", por((7, 6), 0, **MORTO), raio=4)
    await caso("provoca quem já está provocado", "provocacao",
               monstro((7, 6), provocado=True, provocado_turnos=2), alvo="m1")
    await caso("provoca quem já passou", "provocacao",
               monstro((7, 6), provocado=True, provocado_turnos=0), alvo="m1")
    await caso("provoca monstro morto", "provocacao", monstro((7, 6), hp=0), alvo="m1")
    for livre in (True, False):
        def prep(r, livre=livre):
            r.players["al"]["pos"] = [1, 1]
            r.prisoners = [{"id": "refem_1", "pos": [C[0], C[1] + 1], "alive": True, "freed": livre,
                            "salvo": False, "hp": 2, "max_hp": 7, "modo": "guiar", "rescuer_pid": "eu", "nome": "Tico"}]
        await caso(f"protetor no refém {'livre' if livre else 'preso'}", "protetor", prep, alvo="refem_1", raio=4)
    for rec in range(0, 8):
        for nm, mod in (("limpo", {}), ("pesado", {"maldicao_corpo_pesado_rodadas": 2}),
                        ("encore", {"encore_menor_ate": 9, "grande_encore_ate": 9})):
            def recursos(r, rec=rec, mod=mod):
                r.players["eu"].update(copy.deepcopy(mod), fome=rec, sede=rec)

            def prot(r, f=recursos):
                f(r)

            def prov(r, f=recursos):
                monstro((7, 6))(r); f(r)
            await caso(f"protetor {nm} {rec}", "protetor", prot, raio=4)
            await caso(f"provoca {nm} {rec}", "provocacao", prov, alvo="m1")


TECNICAS = {
    "tecnica_pressao_constante": "monstro_adjacente",
    "tecnica_ataque_coordenado": "aliado", "tecnica_oportunidade": "aliado", "tec_ex_magia_geminada": "qualquer_vivo",
}


async def montar_tecnicas():
    paredes = [(8, 6), (8, 7), (5, 5)]
    elev = {(5, 6): 1, (7, 5): 2, (6, 9): 1}
    # As automáticas são reações: não têm mira (o botão fica desativado no cliente).
    esperado = {i: v["alvo"] for i, v in S.GUILD_CATALOG.items() if v.get("alvo") and not v.get("automatica")}
    check("o teste cobre todas as técnicas com alvo do catálogo", esperado == TECNICAS, f"{esperado}")
    for tid, tipo in TECNICAS.items():
        item = S.GUILD_CATALOG[tid]
        classe = "mage" if item.get("exclusiva") else "warrior"
        extra = dict(tecnica=tid, classe=classe, custo=[item["custo_fome"], item["custo_sede"]], tipo_alvo=tipo)

        def equipa(prep, tid=tid):
            def f(r):
                r.players["eu"]["guild_owned"]["tecnicas"] = [tid]
                r.players["eu"]["guild_equip"] = {"tecnica": tid, "tecnica_exclusiva": tid}
                prep(r)
            return f
        for x in range(1, 13):
            for y in range(1, 13):
                if (x, y) == C or (x, y) in paredes:
                    continue
                for alt in (0, 4):
                    kw = dict(paredes=paredes, elevacoes=elev)
                    if tipo != "monstro_adjacente":
                        await caso(f"{tid} aliado {x},{y} h{alt}", "tecnica", equipa(por((x, y), alt)), **kw, **extra)
                    if tipo in ("monstro_adjacente", "qualquer_vivo"):
                        await caso(f"{tid} monstro {x},{y} h{alt}", "tecnica", equipa(monstro((x, y), alt)),
                                   alvo="m1", **kw, **extra)
        if tipo != "monstro_adjacente":
            def com_aprendiz(r):
                ap = S.make_player("ap", "Aprendiz", "mage", 2)
                ap.update(pos=[C[0], C[1] + 1], training_ally=True, allowed_class="mage")
                r.training_allies = {"ap": ap}
            await caso(f"{tid} em aprendiz", "tecnica", equipa(com_aprendiz), alvo="ap", **extra)
        await caso(f"{tid} em si", "tecnica", equipa(por((7, 6))), alvo="eu", **extra)
        await caso(f"{tid} em morto", "tecnica", equipa(por((7, 6), 0, **MORTO)), **extra)
        if tipo == "monstro_adjacente":
            await caso(f"{tid} monstro morto", "tecnica", equipa(monstro((7, 6), hp=0)), alvo="m1", **extra)
        custo = max(item["custo_fome"], item["custo_sede"])
        for nm, mod in (("limpo", {}), ("exausto", {"maldicoes": [{"id": "corpo_exausto", "aventuras": 0}]}),
                        ("pesado", {"maldicao_corpo_pesado_rodadas": 2}), ("encore", {"encore_menor_ate": 9})):
            for rec in (0, custo - 1, custo, custo + 1, custo * 2 - 1, custo * 2, custo * 2 + 2):
                base = monstro((7, 6)) if tipo == "monstro_adjacente" else por((7, 6))

                def prep(r, base=base, mod=mod, rec=rec):
                    base(r); r.players["eu"].update(copy.deepcopy(mod), fome=rec, sede=rec)
                await caso(f"{tid} {nm} {rec}", "tecnica", equipa(prep),
                           alvo="m1" if tipo == "monstro_adjacente" else "al", **extra)


async def montar_vinculo():
    paredes = [(8, 6), (8, 7), (5, 5)]
    elev = {(5, 6): 1, (7, 5): 2, (6, 9): 3}
    escudo = dict(next(i for i in S.SHOP_ARMORS if i["id"] == "escudo_grande_vinculo_espinhoso"), item_slot="off_hand")
    grande = next(v["type"] for v in S.MONSTER_DEFS if v.get("size") == [2, 2] and not v.get("oriented"))

    def com_escudo(prep, links=(), pronta=0):
        def f(r):
            prep(r)
            item = copy.deepcopy(escudo); item["thorn_bond_ready_round"] = pronta
            r.players["eu"]["gear"]["off_hand"] = item
            r.players["eu"]["vinculos_malditos_dor"] = []
            for mid, expira in links:
                if mid not in r.monsters:
                    r.monsters[mid] = dict(next(iter(r.monsters.values())), id=mid, pos=[1, 14])
                r.players["eu"]["vinculos_malditos_dor"].append({"target_id": mid, "expira_em": expira, "duracao": 3})
        return f

    async def v(nome, prep, **kw):
        await caso(f"vinculo {nome}", "vinculo", prep, alvo="m1", classe="warrior", esp=[], **kw)
    for x in range(1, 16):
        for y in range(1, 16):
            if (x, y) == C or (x, y) in paredes:
                continue
            for alt in (0, 4):
                await v(f"{x},{y} h{alt}", com_escudo(monstro((x, y), alt)), paredes=paredes, elevacoes=elev)
            if x < 15 and y < 15:
                await v(f"grande {x},{y}", com_escudo(monstro((x, y), 0, grande)), paredes=paredes, elevacoes=elev)
    perto = monstro((8, 9))
    await v("morto", com_escudo(monstro((8, 9), hp=0)))
    await v("já ligado", com_escudo(perto, links=[("m1", 9)]))
    await v("vínculo vencido", com_escudo(perto, links=[("m1", 3)]))
    await v("três ligados", com_escudo(perto, links=[("a", 9), ("b", 9), ("c", 9)]))
    await v("quatro ligados", com_escudo(perto, links=[("a", 9), ("b", 9), ("c", 9), ("d", 9)]))
    await v("quatro, um vencido", com_escudo(perto, links=[("a", 9), ("b", 9), ("c", 9), ("d", 2)]))
    for rodada in (3, 4):
        await v(f"recarga até {rodada}", com_escudo(perto, pronta=rodada))

    def gasto(r):
        perto(r); r.players["eu"]["action_done"] = True
    await v("ação gasta", com_escudo(gasto))

    def faminto(r):
        perto(r); r.players["eu"].update(fome=0, sede=0)
    await v("sem fome nem sede", com_escudo(faminto))


def item_de(efeito):
    for fonte in (S.SHOP_TEMPLE, S.SHOP_MERCHANT, S.SHOP_TAVERN):
        for it in (fonte.values() if isinstance(fonte, dict) else fonte):
            if it.get("effect") == efeito:
                return dict(it, item_slot="bag")
    raise KeyError(efeito)


async def montar_pocoes():
    paredes = [(8, 6), (8, 7), (5, 5)]
    elev = {(5, 6): 1, (7, 5): 2, (6, 9): 1}
    pocoes = [item_de(e) for e in ("cure_poison", "cure_petrification", "cure_disease", "revive_ally")]
    for item in pocoes:
        revive = item["effect"] == "revive_ally"
        extra = dict(item=item["id"], revive=revive)

        def com_item(prep, item=item):
            def f(r):
                r.players["eu"]["bag"] = [copy.deepcopy(item)]
                prep(r)
            return f
        campos = MORTO if revive else {}
        for x in range(3, 11):
            for y in range(3, 11):
                if (x, y) == C or (x, y) in paredes:
                    continue
                for alt in (0, 2, 4):
                    await caso(f"{item['id']} {x},{y} h{alt}", "pocao", com_item(por((x, y), alt, **campos)),
                               paredes=paredes, elevacoes=elev, **extra)
        await caso(f"{item['id']} em si", "pocao", com_item(lambda r: None), alvo="eu", **extra)
        await caso(f"{item['id']} estado contrário", "pocao",
                   com_item(por((7, 6), 0, **({} if revive else MORTO))), **extra)
        await caso(f"{item['id']} herói de teste", "pocao", com_item(por((7, 6), 0, test_hero=True, **campos)), **extra)

        def aprendiz(r, campos=campos):
            ap = S.make_player("ap", "Aprendiz", "mage", 2)
            ap.update(pos=[C[0], C[1] + 1], training_ally=True, allowed_class="mage", **campos)
            r.training_allies = {"ap": ap}
        await caso(f"{item['id']} em aprendiz", "pocao", com_item(aprendiz), alvo="ap", **extra)
        for gasto in ("action_done", "bonus_action_used"):
            def usado(r, gasto=gasto, campos=campos):
                por((7, 6), 0, **campos)(r); r.players["eu"][gasto] = True
            await caso(f"{item['id']} com {gasto}", "pocao", com_item(usado), **extra)


NODE = r"""
const fs = require("fs"), path = require("path");
const raiz = process.argv[2], casos = JSON.parse(fs.readFileSync(process.argv[3], "utf8"));
let sock = null;
global.WebSocket = class { constructor() { this.readyState = 1; sock = this; } send() {} close() {} };
global.localStorage = { getItem: () => null, setItem: () => {}, removeItem: () => {} };
global.location = { search: "", protocol: "http:", host: "x" };
global.setTimeout = () => 0; global.clearTimeout = () => {};
const GS = eval(fs.readFileSync(path.join(raiz, "src", "gameState.js"), "utf8") + "; GS");
GS.connect("ws://x", "Ana", "create");
const out = casos.map(c => {
  sock.onmessage({ data: JSON.stringify({ type: "game_state", explored: [], materiais: {}, monsters: [], rooms: [],
    phase: "playing", current_turn: "eu", ...c.state }) });
  const state = GS.gameState, me = state.players.find(p => p.id === "eu");
  const paga = x => Number(me.fome || 0) >= x.fome && Number(me.sede || 0) >= x.sede;
  if (c.habilidade === "cura") {
    const a = GS.planoCura(state, me, c.dados || 1).alvos.find(a => a.id === c.alvo);
    return { oferece: !!(a && a.paga), nivel: a && a.nivel };
  }
  if (c.habilidade === "imposicao") {
    const a = GS.planoAliado(state, me, { semSelf: true, refens: true }).alvos.find(a => a.id === c.alvo);
    return { oferece: !!a && paga(GS.custoEfetivo(state, me, 3 + 2 * (c.d6 || 0), 2 + 2 * (c.d6 || 0))) };
  }
  if (c.habilidade === "pocao") {
    const a = GS.planoAliado(state, me, c.revive ? { semSelf: true, mortos: true, soHerois: true } : { semAprendizes: true })
      .alvos.find(a => a.id === c.alvo);
    return { oferece: !!a && !(c.revive ? me.action_done : me.bonus_action_used) };
  }
  if (c.habilidade === "tecnica") {
    const aliados = () => GS.planoAliado(state, me,
      { raio: c.tipo_alvo === "aliado_raio4" ? 4 : Infinity, semSelf: true, semAprendizes: true }).alvos;
    const inimigos = () => GS.planoInimigo(state, me,
      { raio: c.tipo_alvo === "monstro_adjacente" ? 1 : Infinity, altura: false }).alvos;
    const alvos = c.tipo_alvo === "monstro_adjacente" ? inimigos()
      : c.tipo_alvo === "qualquer_vivo" ? [...aliados(), ...inimigos()] : aliados();
    return { oferece: alvos.some(a => a.id === c.alvo) && paga(GS.custoEfetivo(state, me, c.custo[0], c.custo[1])) };
  }
  if (c.habilidade === "protetor") {
    const a = GS.planoAliado(state, me, { raio: c.raio, semSelf: true, refens: true }).alvos.find(a => a.id === c.alvo);
    return { oferece: !!a && paga({ fome: 2, sede: 2 }) };
  }
  if (c.habilidade === "vinculo") {
    const item = me.gear.off_hand;
    const a = GS.planoInimigo(state, me, { raio: Infinity, altura: false, los: true, semLigados: true }).alvos
      .find(a => a.id === c.alvo);
    return { oferece: !!a && !me.action_done && Number(item.thorn_bond_ready_round || 0) <= Number(state.round) };
  }
  if (c.habilidade === "provocacao") {
    const a = GS.planoInimigo(state, me, { raio: 3, semProvocados: true }).alvos.find(a => a.id === c.alvo);
    return { oferece: !!a && paga({ fome: 3, sede: 3 }) };
  }
  if (c.habilidade === "ressurreicao") {
    const a = GS.planoAliado(state, me, { semSelf: true, mortos: true }).alvos.find(a => a.id === c.alvo);
    return { oferece: !!a && paga(GS.custoEfetivo(state, me, 10, 10)) };
  }
  const a = GS.planoAliado(state, me, {}).alvos.find(a => a.id === c.alvo);
  const tipo = a && GS.purificacaoTipos(state, me, state.players.find(p => p.id === c.alvo),
    ["veneno", "doenca", "maldicao", "petrificacao"]).find(t => t.id === c.tipo);
  return { oferece: !!(tipo && tipo.paga) };
});
console.log(JSON.stringify(out));
"""


def main():
    asyncio.run(montar())
    asyncio.run(montar_protetor_e_provocacao())
    asyncio.run(montar_tecnicas())
    asyncio.run(montar_pocoes())
    asyncio.run(montar_vinculo())
    with tempfile.TemporaryDirectory() as pasta:
        dados = os.path.join(pasta, "casos.json")
        script = os.path.join(pasta, "cliente.js")
        with open(dados, "w", encoding="utf-8") as f:
            json.dump(CASOS, f, ensure_ascii=False)
        with open(script, "w", encoding="utf-8") as f:
            f.write(NODE)
        saida = subprocess.run(["node", script, RAIZ, dados], capture_output=True, text=True, encoding="utf-8")
        if saida.returncode:
            print(saida.stderr[-3000:])
            sys.exit(1)
        cliente = json.loads(saida.stdout.strip().splitlines()[-1])
    for hab in ("cura", "imposicao", "purificacao", "ressurreicao", "protetor", "provocacao", "tecnica", "pocao", "vinculo"):
        meus = [(c, k) for c, k in zip(CASOS, cliente) if c["habilidade"] == hab]
        dif = [f"{c['nome']}: servidor={c['servidor']} mira={k['oferece']} {c['detalhe'][:1]}"
               for c, k in meus if c["servidor"] != k["oferece"]]
        if hab == "cura":
            dif += [f"{c['nome']}: nível servidor={c.get('nivel_servidor')} mira={k.get('nivel')}"
                    for c, k in meus if c["servidor"] and k["oferece"] and c.get("nivel_servidor") != k.get("nivel")]
        aceitos = sum(1 for c, _ in meus if c["servidor"])
        check(f"{hab}: {len(meus)} casos ({aceitos} aceitos) sem divergência", not dif and aceitos > 0,
              f"\n      {len(dif)} divergências: " + "\n      ".join(dif[:12]))
    sys.exit(1 if FAIL else 0)


if __name__ == "__main__":
    main()
