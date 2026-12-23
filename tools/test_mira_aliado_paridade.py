"""Mira de aliado no tabuleiro: paridade SERVIDOR x CLIENTE.
Roda da raiz: python -X utf8 tools/test_mira_aliado_paridade.py

Cada caso roda o handler real (Cura, Imposição das Mãos, Purificação, Ressurreição) e a conta da mira do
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
    r.rooms = [{"id": 0, "x": 1, "y": 1, "w": 15, "h": 15, "locked": False}]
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
    classe = classe or ("paladin" if habilidade == "imposicao" else "cleric")
    r = sala(classe, extra.pop("paredes", ()), extra.pop("elevacoes", None))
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
    for hab in ("cura", "imposicao", "purificacao", "ressurreicao"):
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
