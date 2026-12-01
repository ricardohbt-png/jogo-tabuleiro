"""A conta do dado: o acerto e a CA do ataque básico do herói chegam ao cliente
separados em parcelas nomeadas, e a soma delas é exatamente o número usado no
ataque. Roda da raiz: python -X utf8 tools/test_conta_do_dado.py"""
import ast, asyncio, os, random, subprocess, sys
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


def sala(classe="warrior", tipo="goblin", pos_monstro=(3, 2)):
    r = GameRoom("CONTA")
    enviados, difundidos = [], []
    async def _noop(*a, **k): pass
    async def _cap(pid, msg, *a, **k): enviados.append((pid, msg))
    async def _bc(msg, *a, **k): difundidos.append(msg)
    r.gm_say = _noop; r.push_state = _noop; r._broadcast_dado = _noop
    r.send_to = _cap; r.broadcast = _bc
    r.phase = "playing"
    r.map_w = r.map_h = 8
    r.tiles = [[S.FLOOR] * 8 for _ in range(8)]
    r.rooms = [{"id": 0, "x": 0, "y": 0, "w": 8, "h": 8, "cx": 3, "cy": 2, "locked": False, "doors": []}]
    r._is_turn = lambda pid: True
    p = make_player("h1", "Heroi", classe, 0)
    p["pos"] = [2, 2]; p["alive"] = True
    r.players["h1"] = p
    mdef = next(m for m in S.MONSTER_DEFS if m["type"] == tipo)
    m = make_monster(mdef, r.rooms[0])
    m["id"] = "m1"; m["pos"] = list(pos_monstro); m["hp"] = m["max_hp"] = 9999
    r.monsters = {"m1": m}
    r._enviados, r._difundidos = enviados, difundidos
    return r, p, m


def soma(partes):
    return sum(item["valor"] for item in partes)


def variar(r, p, m, rng):
    """Liga uma combinação aleatória dos modificadores que entram na conta."""
    p["fome"] = rng.choice([100, 40, 5]); p["sede"] = rng.choice([100, 40, 5])
    p["preso"] = rng.random() < .2
    p["skill_bonus_acerto"] = rng.choice([0, 0, 2])
    p["desafinado_ate"] = r.round_num if rng.random() < .2 else -1
    p["ciclope_ataque_penalty_ate"] = r.round_num if rng.random() < .2 else 0
    p["guerreiro_luz_ativo"] = rng.random() < .3
    p["guerreiro_luz_bonus"] = {"ataque": rng.choice([1, 2]), "dano": 1}
    if isinstance(p.get("weapon"), dict):
        p["weapon"]["atk_bonus"] = rng.choice([0, 0, 1, 2])
    m["oculto_sombras"] = rng.random() < .15
    m["facing"] = rng.choice([[1, 0], [-1, 0], [0, 1], [0, -1]])
    m["pos"] = rng.choice([[3, 2], [1, 2], [2, 3], [2, 1]])
    r.elevacoes = {tuple(p["pos"]): rng.choice([0, 0, 1, 2])}
    r.round_num = rng.randint(1, 5)


def funcao_antiga():
    """_modificadores_ataque_heroi como estava no master antes da conta do dado:
    serve de referência para provar que os números não mudaram."""
    try:
        fonte = subprocess.run(["git", "show", "a9009567:server.py"], cwd=RAIZ,
                               capture_output=True, check=True).stdout.decode("utf-8")
    except Exception:
        return None
    arvore = ast.parse(fonte)
    for no in ast.walk(arvore):
        if isinstance(no, ast.FunctionDef) and no.name == "_modificadores_ataque_heroi":
            trecho = ast.get_source_segment(fonte, no)
            linhas = trecho.splitlines()
            recuo = len(linhas[0]) - len(linhas[0].lstrip())
            codigo = "\n".join(linha[recuo:] for linha in linhas)
            ns = {}
            exec(codigo, vars(S), ns)
            return ns["_modificadores_ataque_heroi"]
    return None


async def main():
    print("\n[1] A conta sempre fecha com o número do ataque")
    rng = random.Random(11)
    fechou = fechou_ca = 0
    N = 400
    for _ in range(N):
        r, p, m = sala(rng.choice(["warrior", "rogue", "paladin", "bard"]))
        variar(r, p, m, rng)
        mods = r._modificadores_ataque_heroi(p, m, m["pos"], None, previa=True)
        fechou += soma(mods["partes_acerto"]) == mods["eff_atk"]
        fechou_ca += mods["ca_base"] + soma(mods["partes_ca"]) == mods["eff_target_ac"]
    check(f"acerto = soma das parcelas ({fechou}/{N})", fechou == N)
    check(f"CA = base + parcelas ({fechou_ca}/{N})", fechou_ca == N)

    print("\n[2] Nenhum número mudou em relação ao código anterior")
    antiga = funcao_antiga()
    if antiga is None:
        print("  ⏭️  histórico do git indisponível (clone raso): equivalência não conferida aqui")
    else:
        rng = random.Random(23)
        iguais = 0; N = 400
        for _ in range(N):
            semente = rng.random()
            casos = []
            for _ in range(2):
                r, p, m = sala(random.Random(semente).choice(["warrior", "rogue", "paladin", "bard"]))
                variar(r, p, m, random.Random(semente))
                casos.append((r, p, m))
            (r1, p1, m1), (r2, p2, m2) = casos
            novo = r1._modificadores_ataque_heroi(p1, m1, m1["pos"], None, previa=True)
            velho = antiga(r2, p2, m2, m2["pos"], None, previa=True)
            iguais += all(novo[k] == velho[k] for k in velho)
        check(f"mesmos valores em todas as chaves antigas ({iguais}/{N})", iguais == N)

    print("\n[3] Parcelas com nome: costas, altura, cobertura e o teto da posição")
    r, p, m = sala()
    m["facing"] = [1, 0]                      # monstro em (3,2) de costas para o herói em (2,2)
    mods = r._modificadores_ataque_heroi(p, m, m["pos"], None, previa=True)
    ids = {item["id"]: item["valor"] for item in mods["partes_acerto"]}
    check("pelas costas aparece como +2", ids.get("costas") == 2)
    check("a base é a primeira parcela", mods["partes_acerto"][0]["id"] == "base")
    r.elevacoes = {(2, 2): 3}                  # costas +2 e altura até +2 passam do teto 4?
    mods = r._modificadores_ataque_heroi(p, m, m["pos"], None, previa=True)
    ids = {item["id"]: item["valor"] for item in mods["partes_acerto"]}
    posicao = ids.get("costas", 0) + ids.get("flanco", 0) + ids.get("altura", 0) + ids.get("teto_posicao", 0)
    check("o teto da posição entra como parcela e a soma respeita o máximo",
          posicao == mods["posicional"]["total"] <= S.BONUS_POSICIONAL_MAX)
    check("nenhuma parcela é zero", all(item["valor"] for item in mods["partes_acerto"] + mods["partes_ca"]))

    print("\n[4] 'outros' fecha a conta quando algo mexe no acerto depois")
    conta = GameRoom._conta_ataque({"partes_acerto": [{"id": "base", "valor": 5}], "ca_base": 12,
                                    "partes_ca": []}, 3, 14)
    check("acerto 3 com base 5 vira parcela outros −2",
          {"id": "outros", "valor": -2} in conta["partes"] and soma(conta["partes"]) == 3)
    check("CA 14 com base 12 vira parcela outros +2",
          {"id": "outros", "valor": 2} in conta["partes_ca"] and conta["ca"] == 14)

    print("\n[5] A prévia do tooltip traz a conta")
    r, p, m = sala()
    m["facing"] = [1, 0]
    await r.handle_prever_ataque("h1", {"target_id": "m1", "target_pos": [3, 2], "buffs": [], "chave": "k"})
    prev = next((msg for _, msg in r._enviados if msg.get("type") == "previsao_ataque"), None)
    check("responde", prev is not None)
    if prev:
        mods = r._modificadores_ataque_heroi(p, m, m["pos"], None, previa=True)
        check("parcelas do acerto somam o acerto da prévia", soma(prev["partes"]) == mods["eff_atk"])
        check("traz a CA efetiva e a base", prev["ca"] == mods["eff_target_ac"] and prev["ca_base"] == m["ac"])
        check("costas está na lista", any(item["id"] == "costas" for item in prev["partes"]))

    print("\n[6] O dado do ataque real traz a conta, e ela fecha com o total")
    random.seed(5)
    r, p, m = sala()
    m["facing"] = [1, 0]
    dados = []
    for _ in range(30):
        r._difundidos.clear()
        p["action_done"] = False; p["bonus_action_used"] = False; p["moves_left"] = 6
        await r.handle_attack("h1", "m1", [], [3, 2])
        dados += [msg for msg in r._difundidos
                  if msg.get("type") == "dice_roll" and msg.get("partes") is not None]
    check("o dado do ataque traz parcelas e CA", bool(dados))
    check("modificador do dado = soma das parcelas",
          bool(dados) and all(soma(d["partes"]) == d["modifier"] for d in dados))
    check("total = valor + modificador",
          bool(dados) and all(d["total"] == d["value"] + d["modifier"] for d in dados))
    check("CA = base + parcelas da CA",
          bool(dados) and all(d["ca"] == d["ca_base"] + soma(d["partes_ca"]) for d in dados))

    print(f"\n{PASS} ok, {FAIL} falha(s)")
    return FAIL


if __name__ == "__main__":
    sys.exit(1 if asyncio.run(main()) else 0)
