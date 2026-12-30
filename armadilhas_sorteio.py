"""Armadilhas sorteadas: a receita do autor vira armadilhas em pontos estratégicos.

Puro (não importa o server): recebe a definição da masmorra (já com o tesouro) e devolve um
plano e uma cópia da definição com as armadilhas. O que o autor colocou nunca é tocado.
"""
from collections import deque
from copy import deepcopy

import tesouro

TIPOS_CHAO = ("buraco", "armadilha_urso", "fosso_estacas", "fosso", "rede", "armadilha_incendiaria",
              "mina_terrestre", "armadilha_sono", "lamina_escondida", "lamina_pendulo", "guilhotina",
              "nuvem_gas", "jato_acido", "armadilha_raio_congelante")
TIPOS_CONTAINER = ("armadilha_incendiaria", "mina_terrestre", "armadilha_sono", "lamina_escondida",
                   "nuvem_gas", "jato_acido", "armadilha_raio_congelante", "bau_engolidor")
MODOS = ("grupo", "sempre")
FORCAS = ("fraca", "normal", "forte")
MAX_QTD = 30
TETO_ND = {0: 0.35, 1: 0.5, 2: 0.75, 3: 1.0}
PESOS = {"porta": 35, "bau": 30, "caminho": 25, "solta": 10}
DISTANCIA_DA_ENTRADA = 4
ESPACOS = (3, 2, 1)
_CHAO_PERIGOSO = {"agua", "agua_profunda", "rodamoinho", "rodamoinho_profundo", "lava",
                  "ceu_abismo", "entulho"}
_LADOS = ((1, 0), (-1, 0), (0, 1), (0, -1))


def _inteiro(v):
    return isinstance(v, int) and not isinstance(v, bool)


# ── Receita ──────────────────────────────────────────────────────────────
def normalizar(raw):
    if not isinstance(raw, dict):
        return None
    chao, protecao = (min(MAX_QTD, max(0, raw.get(c))) if _inteiro(raw.get(c)) else 0
                      for c in ("chao", "protecao"))
    if not chao and not protecao:
        return None
    escolhidos = raw.get("tipos") if isinstance(raw.get("tipos"), list) else []
    modo, forca = raw.get("modo"), raw.get("forca")
    return {"chao": chao, "protecao": protecao,
            "modo": modo if modo in MODOS else "grupo",
            "forca": forca if forca in FORCAS else "normal",
            "tipos": [t for t in dict.fromkeys(TIPOS_CHAO + TIPOS_CONTAINER) if t in escolhidos]}


def validar(raw):
    if raw is None:
        return True, ""
    if not isinstance(raw, dict):
        return False, "armadilhas_sorteadas deve ser um objeto."
    for campo in ("chao", "protecao"):
        v = raw.get(campo, 0)
        if not _inteiro(v) or not 0 <= v <= MAX_QTD:
            return False, f"armadilhas_sorteadas.{campo} deve ser um número de 0 a {MAX_QTD}."
    if raw.get("modo", "grupo") not in MODOS:
        return False, "armadilhas_sorteadas.modo deve ser grupo ou sempre."
    if raw.get("forca", "normal") not in FORCAS:
        return False, "armadilhas_sorteadas.forca deve ser fraca, normal ou forte."
    tipos = raw.get("tipos", [])
    if not isinstance(tipos, list) or any(t not in TIPOS_CHAO + TIPOS_CONTAINER for t in tipos):
        return False, "armadilhas_sorteadas.tipos tem um tipo que não é sorteável."
    return True, ""


def faixa_da_receita(defn, receita):
    ajuste = {"fraca": -1, "normal": 0, "forte": 1}[receita["forca"]]
    return max(0, min(3, tesouro.nivel_da_masmorra(defn) + ajuste))


def tipos_permitidos(onde, faixa, escolhidos, cr_de):
    lista = TIPOS_CHAO if onde == "chao" else TIPOS_CONTAINER
    base = [t for t in lista if t in escolhidos] or list(lista)
    dentro = [t for t in base if cr_de(t) <= TETO_ND[faixa]]
    return dentro or [min(base, key=cr_de)]


# ── Mapa ─────────────────────────────────────────────────────────────────
def _casa(pos):
    if isinstance(pos, dict):
        return (pos["x"], pos["y"]) if "x" in pos else None
    return (pos[0], pos[1]) if isinstance(pos, (list, tuple)) and len(pos) >= 2 else None


def _casas_do_objeto(d, decor_types):
    x, y = d["pos"][0], d["pos"][1]
    tam = d.get("size") if isinstance(d.get("size"), list) and len(d["size"]) == 2 else (
        (decor_types.get(d.get("type")) or {}).get("size") or [1, 1])
    w, h = tam
    if (d.get("facing") or [0, 1])[0] != 0:
        w, h = h, w
    return [(x + i, y + j) for i in range(w) for j in range(h)]


def _casas_de_ponte(ponte):
    casas = [c for c in map(_casa, ponte.get("tiles") or []) if c]
    a, b = _casa(ponte.get("inicio") or ponte.get("start")), _casa(ponte.get("fim") or ponte.get("end"))
    if a and b:
        largura = max(1, min(3, ponte.get("largura", ponte.get("width", 1)) or 1))
        horizontal = a[1] == b[1]
        eixo, lado = (0, 1) if horizontal else (1, 0)
        for i in range(min(a[eixo], b[eixo]), max(a[eixo], b[eixo]) + 1):
            for j in range(a[lado] - largura // 2, a[lado] - largura // 2 + largura):
                casas.append((i, j) if horizontal else (j, i))
    return casas


def _ocupadas(defn, decor_types, monster_sizes):
    fora = set()
    for d in defn.get("decorations") or []:
        fora.update(_casas_do_objeto(d, decor_types))
    for chave in ("chests", "traps", "secret_passages", "route_exits", "hero_spawns", "prisoners"):
        fora.update(filter(None, (_casa(x.get("pos")) for x in defn.get(chave) or [] if isinstance(x, dict))))
    for m in defn.get("monsters") or []:
        x, y = m["pos"][0], m["pos"][1]
        w, h = (monster_sizes or {}).get(m.get("type"), (1, 1))
        lado = max(w, h)                       # a criatura pode estar virada para qualquer lado
        fora.update((x + i, y + j) for i in range(lado) for j in range(lado))
    for chave in ("entrance", "exit"):
        fora.add(_casa(defn.get(chave) or {}))
    fora.add(_casa((defn.get("prisoner") or {}).get("pos")))
    for ponte in defn.get("pontes") or []:
        fora.update(_casas_de_ponte(ponte))
    for chave, material in (defn.get("materiais") or {}).items():
        if material in _CHAO_PERIGOSO:
            x, y = chave.split(",")
            fora.add((int(x), int(y)))
    return fora


def _tem_conteudo(loot):
    return not tesouro._vazio(loot)


def _baus_protegiveis(defn):
    return [i for i, c in enumerate(defn.get("chests") or [])
            if _tem_conteudo(c) and not c.get("trap") and not c.get("key_objective")]


def _objetos_protegiveis(defn, decor_types):
    mecanismos = set(tesouro._textos(defn.get("secret_passages") or []))
    mecanismos |= set(tesouro._textos(defn.get("door_conditions") or {}))
    saida = []
    for d in defn.get("decorations") or []:
        meta = decor_types.get(d.get("type")) or {}
        if (d.get("id") and d["id"] not in mecanismos and meta.get("loot_capaz") and not meta.get("special")
                and _tem_conteudo(d.get("loot"))
                and not (d.get("trap") or d.get("chest_trap_monster_type") or d.get("key_objective")
                         or d.get("disable_trap_ids") or d.get("escondido"))):
            saida.append(d)
    return saida


def _passos_ate(inicios, piso, limite=None):
    """Distância em passos ortogonais e o pai de cada casa."""
    dist, pai = {p: 0 for p in inicios}, {}
    fila = deque(inicios)
    while fila:
        p = fila.popleft()
        if limite is not None and dist[p] >= limite:
            continue
        for dx, dy in _LADOS:
            q = (p[0] + dx, p[1] + dy)
            if q in piso and q not in dist:
                dist[q], pai[q] = dist[p] + 1, p
                fila.append(q)
    return dist, pai


def _analise(defn, decor_types, monster_sizes=None):
    """(categorias das casas sorteáveis, portas)."""
    tiles = defn.get("tiles") or []
    andaveis = {(x, y) for y, linha in enumerate(tiles) for x, v in enumerate(linha) if v != 0}
    portas = {(x, y) for x, y in andaveis if tiles[y][x] == 2}
    da_entrada = tesouro._distancias(defn)
    fora = _ocupadas(defn, decor_types, monster_sizes)

    inicios = [p for p in da_entrada if da_entrada[p] == 0]
    _, pai = _passos_ate(inicios, andaveis)

    salas = defn.get("rooms") or []
    def sala_de(p):
        return next((i for i, r in enumerate(salas)
                     if r["x"] <= p[0] < r["x"] + r["w"] and r["y"] <= p[1] < r["y"] + r["h"]), None)

    def perto_de(casas):
        return {(x + dx, y + dy) for x, y in casas for dx, dy in _LADOS if (x + dx, y + dy) in da_entrada}

    containers = [[_casa(defn["chests"][i]["pos"])] for i in _baus_protegiveis(defn)]
    containers += [_casas_do_objeto(d, decor_types) for d in _objetos_protegiveis(defn, decor_types)]

    antes_do_tesouro, alvos = set(), []
    for casas in containers:
        encostadas = perto_de(casas)
        if not encostadas:
            continue
        fundo = min(da_entrada[p] for p in encostadas)
        alvos.append(min(encostadas, key=lambda p: (da_entrada[p], p)))
        perto, _ = _passos_ate(sorted(encostadas), andaveis, limite=1)
        antes_do_tesouro |= {p for p in perto if p in da_entrada and da_entrada[p] <= fundo}
    for r in salas:
        if r.get("role") == "boss":
            dentro = [p for p in da_entrada if r["x"] <= p[0] < r["x"] + r["w"] and r["y"] <= p[1] < r["y"] + r["h"]]
            if dentro:
                alvos.append(min(dentro, key=lambda p: (da_entrada[p], p)))
    saida = _casa(defn.get("exit") or {})
    if saida in da_entrada:
        alvos.append(saida)
    caminho = set()
    for alvo in alvos:
        while alvo is not None:
            caminho.add(alvo)
            alvo = pai.get(alvo)

    categorias = {}
    for p, d in da_entrada.items():
        if d < DISTANCIA_DA_ENTRADA or p in fora or p in portas or p not in andaveis:
            continue
        x, y = p
        sala = sala_de(p)
        porta = any((x + dx, y + dy) in portas for dx, dy in _LADOS)
        boca = sala is not None and any((x + dx, y + dy) in andaveis and sala_de((x + dx, y + dy)) is None
                                        for dx, dy in _LADOS)
        estreita = any((x + a, y + b) not in andaveis and (x - a, y - b) not in andaveis
                       for a, b in ((1, 0), (0, 1)))
        categorias[p] = ("porta" if porta or boca else "bau" if p in antes_do_tesouro
                         else "caminho" if estreita or p in caminho else "solta")
    return categorias, portas


def categorias_das_casas(defn, decor_types, monster_sizes=None):
    return _analise(defn, decor_types, monster_sizes)[0]


# ── Distribuição ─────────────────────────────────────────────────────────
def _sortear_casa(categorias, portas, postas, preferida, rng):
    for espaco in ESPACOS:
        ocupadas = {q for p in postas for q in portas if abs(p[0] - q[0]) + abs(p[1] - q[1]) == 1}
        livres = {}
        for p, cat in sorted(categorias.items()):
            if any(max(abs(p[0] - q[0]), abs(p[1] - q[1])) < espaco for q in postas):
                continue
            if any(abs(p[0] - q[0]) + abs(p[1] - q[1]) == 1 for q in ocupadas):
                continue
            livres.setdefault(cat, []).append(p)
        if not livres:
            continue
        cats = [preferida] if preferida in livres else [c for c in PESOS if c in livres]
        cat = rng.choices(cats, weights=[PESOS[c] for c in cats])[0]
        return rng.choice(livres[cat])
    return None


def distribuir(defn, receita, *, decor_types, cr_de, faixa, rng, monster_sizes=None):
    chao_ok = tipos_permitidos("chao", faixa, receita["tipos"], cr_de)
    dentro_ok = tipos_permitidos("container", faixa, receita["tipos"], cr_de)

    baus = _baus_protegiveis(defn)
    objetos = [d["id"] for d in _objetos_protegiveis(defn, decor_types)]
    rng.shuffle(baus)
    rng.shuffle(objetos)
    pedidas = receita["protecao"]
    baus = baus[:pedidas]
    objetos = objetos[:pedidas - len(baus)]
    excesso = pedidas - len(baus) - len(objetos)
    plano = {"chao": [], "sobra": 0,
             "baus": [{"ref": i, "tipo": rng.choice(dentro_ok)} for i in baus],
             "decor": [{"ref": i, "tipo": rng.choice(dentro_ok)} for i in objetos]}

    categorias, portas = _analise(defn, decor_types, monster_sizes)
    postas = []
    # Primeiro o que sobrou da proteção, que prefere o caminho até o tesouro.
    for preferida in ["bau"] * excesso + [None] * receita["chao"]:
        casa = _sortear_casa(categorias, portas, postas, preferida, rng)
        if casa is None:
            plano["sobra"] += 1
            continue
        postas.append(casa)
        plano["chao"].append({"pos": [casa[0], casa[1]], "tipo": rng.choice(chao_ok)})
    return plano


def aplicar(defn, plano):
    """Cópia da definição com o plano aplicado; lugar que deixou de servir é pulado."""
    novo = deepcopy(defn)
    tiles = novo.get("tiles") or []
    ocupadas = {_casa(t.get("pos")) for t in novo.get("traps") or []}
    ocupadas |= {_casa(c.get("pos")) for c in novo.get("chests") or []}
    for t in plano.get("chao", []):
        x, y = t["pos"]
        if (x, y) in ocupadas or not (0 <= y < len(tiles) and 0 <= x < len(tiles[y]) and tiles[y][x] == 1):
            continue
        ocupadas.add((x, y))
        novo.setdefault("traps", []).append({"tipo": t["tipo"], "pos": [x, y], "sorteada": True})
    baus = novo.get("chests") or []
    for b in plano.get("baus", []):
        if 0 <= b["ref"] < len(baus) and _tem_conteudo(baus[b["ref"]]) and not baus[b["ref"]].get("trap"):
            baus[b["ref"]]["trap"] = {"tipo": b["tipo"], "sorteada": True}
    decors = {d.get("id"): d for d in novo.get("decorations") or []}
    for o in plano.get("decor", []):
        d = decors.get(o["ref"])
        if d is not None and not d.get("trap") and _tem_conteudo(d.get("loot")):
            d["trap"] = {"tipo": o["tipo"], "sorteada": True}
    return novo
