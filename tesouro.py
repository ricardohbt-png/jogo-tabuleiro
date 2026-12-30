"""Tesouro do mapa: a receita do autor vira conteúdo nos lugares VAZIOS da masmorra.

Puro (não importa o server): recebe a definição da masmorra e o catálogo, devolve um plano
e uma cópia da definição preenchida. O que já tem conteúdo nunca é tocado.
"""
import math
import re
from collections import deque
from copy import deepcopy

CATEGORIAS = ("magicos", "pocoes", "comida", "equipamento")
GENEROSIDADES = ("pouco", "normal", "generoso")
MAX_ACHADOS = 30
MAX_FIXOS = 30
MAX_MOEDAS = 99999

_COMIDA = {"food", "ration", "meal_survival", "ale", "ale_ac", "wine", "rum", "hidromel", "absinto"}
# Efeitos que nunca são sorteados (podem ser postos como fixos).
_FORA = {"scroll", "grimoire", "letter", "treasure", "full_heal", "bless", "cleanse"}
_TETO_PRECO = {1: 400, 2: 1600, 3: 5000}
_PISO_PRECO = {1: 0, 2: 400, 3: 1600}
_MATERIAL_RE = re.compile(r"_(aco_damasco|obsidiana_ferro|liga_titanio|prata|freixo_negro|"
                          r"cedro_rubro|cerne_tita|cristal_actus|basalto_oxis)(_|$)")
_AFINIDADE = {
    "estante_armas": {"equipamento", "magicos"},
    "estante_livros": {"magicos", "pocoes"}, "estante": {"magicos", "pocoes"},
    "barril": {"comida"}, "barril_cerveja": {"comida"}, "saco_grao": {"comida"},
    "mesa_quimica": {"pocoes"},
    "cama": {"comida"}, "cama_casal": {"comida"}, "mesa_cadeiras": {"comida"},
    "mesa_banquete_luxo": {"comida"},
}
# Árvores comuns são centenas nos mapas de floresta: pesam pouco.
_PESO_DECOR = {"arvore": 0.25}


def _inteiro(v):
    return isinstance(v, int) and not isinstance(v, bool)


# ── Receita ──────────────────────────────────────────────────────────────
def normalizar_receita(raw):
    if not isinstance(raw, dict):
        return None
    fixos = []
    for f in raw.get("fixos") if isinstance(raw.get("fixos"), list) else []:
        if isinstance(f, dict) and isinstance(f.get("id"), str) and f["id"]:
            fixos.append({"id": f["id"], "escondido": f.get("escondido") is True})
    achados = min(MAX_ACHADOS, max(0, raw.get("achados"))) if _inteiro(raw.get("achados")) else 0
    moedas = min(MAX_MOEDAS, max(0, raw.get("moedas"))) if _inteiro(raw.get("moedas")) else 0
    if not fixos and not achados and not moedas:
        return None
    escolhidas = raw.get("categorias") if isinstance(raw.get("categorias"), list) else []
    cats = [c for c in CATEGORIAS if c in escolhidas] or list(CATEGORIAS)
    gen = raw.get("generosidade")
    return {"fixos": fixos[:MAX_FIXOS], "achados": achados, "moedas": moedas,
            "categorias": cats, "generosidade": gen if gen in GENEROSIDADES else "normal"}


def validar_receita(raw, catalogo):
    if raw is None:
        return True, ""
    if not isinstance(raw, dict):
        return False, "tesouro deve ser um objeto."
    for campo, teto in (("achados", MAX_ACHADOS), ("moedas", MAX_MOEDAS)):
        v = raw.get(campo, 0)
        if not _inteiro(v) or not 0 <= v <= teto:
            return False, f"tesouro.{campo} deve ser um número de 0 a {teto}."
    fixos = raw.get("fixos", [])
    if not isinstance(fixos, list) or len(fixos) > MAX_FIXOS:
        return False, f"tesouro.fixos deve ser uma lista de até {MAX_FIXOS} itens."
    for f in fixos:
        if not isinstance(f, dict) or not isinstance(f.get("id"), str) or f["id"] not in catalogo:
            return False, f"tesouro.fixos tem um item desconhecido: {f!r}."
    cats = raw.get("categorias", list(CATEGORIAS))
    if not isinstance(cats, list) or any(c not in CATEGORIAS for c in cats):
        return False, "tesouro.categorias tem uma categoria desconhecida."
    if raw.get("generosidade", "normal") not in GENEROSIDADES:
        return False, "tesouro.generosidade deve ser pouco, normal ou generoso."
    return True, ""


# ── Lugares ──────────────────────────────────────────────────────────────
def _textos(obj):
    if isinstance(obj, str):
        yield obj
    elif isinstance(obj, dict):
        for v in obj.values():
            yield from _textos(v)
    elif isinstance(obj, (list, tuple)):
        for v in obj:
            yield from _textos(v)


def _vazio(loot):
    loot = loot or {}
    return not loot.get("gold") and not loot.get("items")


def _bau_livre(ch):
    return not ch.get("key_objective") and _vazio(ch)


def _decor_livre(d, decor_types, mecanismos):
    return (d.get("id") and d.get("id") not in mecanismos
            and d.get("type") != "barril_destilado"
            and (decor_types.get(d.get("type")) or {}).get("loot_capaz")
            # Fonte e afins respondem ao clique com outra coisa: o conteúdo ficaria preso.
            and not (decor_types.get(d.get("type")) or {}).get("special")
            and not (d.get("key_objective") or d.get("escondido") or d.get("trap")
                     or d.get("chest_trap_monster_type") or d.get("disable_trap_ids"))
            and _vazio(d.get("loot")))


def _distancias(defn):
    tiles = defn.get("tiles") or []
    h, w = len(tiles), len(tiles[0]) if tiles else 0
    ent = defn.get("entrance") or {}
    inicio = [(ent["x"], ent["y"])] if "x" in ent else []
    if not inicio:
        inicio = [tuple(s["pos"]) for s in defn.get("hero_spawns") or [] if s.get("pos")]
    passagens = {tuple(p["pos"]) for p in defn.get("secret_passages") or [] if p.get("pos")}
    dist = {p: 0 for p in inicio}
    fila = deque(inicio)
    while fila:
        x, y = fila.popleft()
        for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            p = (x + dx, y + dy)
            if (0 <= p[0] < w and 0 <= p[1] < h and p not in dist
                    and (tiles[p[1]][p[0]] != 0 or p in passagens)):
                dist[p] = dist[(x, y)] + 1
                fila.append(p)
    return dist


def lugares_livres(defn, decor_types):
    dist = _distancias(defn)
    chefes = [r for r in defn.get("rooms") or [] if r.get("role") == "boss"]
    mecanismos = set(_textos(defn.get("secret_passages") or [])) | set(_textos(defn.get("door_conditions") or {}))
    candidatos = [("chest", i, None, ch.get("pos")) for i, ch in enumerate(defn.get("chests") or [])
                  if _bau_livre(ch)]
    candidatos += [("decor", d["id"], d["type"], d.get("pos")) for d in defn.get("decorations") or []
                   if _decor_livre(d, decor_types, mecanismos)]
    saida = []
    for tipo, ref, decor, pos in candidatos:
        x, y = pos
        perto = [dist[(x + dx, y + dy)] for dx in (-1, 0, 1) for dy in (-1, 0, 1) if (x + dx, y + dy) in dist]
        if not perto:
            continue
        saida.append({"tipo": tipo, "ref": ref, "decor": decor, "pos": [x, y], "dist": min(perto),
                      "chefe": any(r["x"] <= x < r["x"] + r["w"] and r["y"] <= y < r["y"] + r["h"]
                                   for r in chefes),
                      "esconde": tipo == "decor"})
    return saida


def nivel_da_masmorra(defn):
    grupo = defn.get("expected_party")
    nivel = grupo.get("level") if isinstance(grupo, dict) else None
    nivel = nivel if _inteiro(nivel) else 1
    return 1 if nivel <= 2 else 2 if nivel <= 4 else 3


# ── Itens ────────────────────────────────────────────────────────────────
def preco(item):
    return item.get("price") or item.get("buy_price") or 0


def categoria(item):
    efeito = item.get("effect")
    if efeito in _COMIDA:
        return "comida"
    if item.get("item_slot") == "bag":
        return "pocoes"
    return "magicos" if item.get("magical") else "equipamento"


def montar_pools(catalogo, proibidos=frozenset()):
    pools = {c: {n: [] for n in _TETO_PRECO} for c in CATEGORIAS}
    for iid in sorted(catalogo):
        item = catalogo[iid]
        valor = preco(item)
        if (not valor or iid in proibidos or item.get("effect") in _FORA or _MATERIAL_RE.search(iid) or "__material_" in iid
                or (item.get("item_slot") == "bag" and not item.get("effect"))):
            continue
        cat = categoria(item)
        if cat == "comida" and item.get("item_slot") != "bag":
            continue          # refeição de balcão não vai para a bolsa
        for nivel, teto in _TETO_PRECO.items():
            consumivel = cat in ("comida", "pocoes")
            if valor <= teto and (consumivel or valor > _PISO_PRECO[nivel]):
                pools[cat][nivel].append(iid)
    return pools


def _serve(item, classes):
    permitidas = item.get("allowed_classes")
    return not permitidas or not classes or bool(set(permitidas) & set(classes))


def _sortear_item(pools, catalogo, categorias, nivel, generosidade, classes, usados, rng):
    if generosidade == "pouco":
        nivel = max(1, nivel - 1)
    elif generosidade == "generoso" and rng.random() < 0.25:
        nivel = min(3, nivel + 1)
    cats = list(categorias)
    rng.shuffle(cats)
    # Categorias pedidas esgotadas (poucos mágicos no nível): um consumível, para o achado não sumir.
    cats += [c for c in ("pocoes", "comida") if c not in cats]
    for cat in cats:
        # O nível pedido primeiro; se esgotou, desce.
        for n in range(nivel, 0, -1):
            livres = [i for i in pools[cat][n] if _serve(catalogo[i], classes)
                      and not (catalogo[i].get("magical") and i in usados)]
            if livres:
                iid = rng.choice(livres)
                if catalogo[iid].get("magical"):
                    usados.add(iid)
                return iid
    return None


def _repartir(total, partes, rng):
    if partes <= 0:
        return []
    pesos = [rng.uniform(0.5, 1.5) for _ in range(partes)]
    soma = sum(pesos)
    fatias = [int(total * p / soma) for p in pesos]
    for i in range(total - sum(fatias)):
        fatias[i % partes] += 1
    return fatias


def _amostra(lugares, n, rng):
    """Escolhe n lugares ao acaso, com peso por objeto."""
    pool, saida = list(lugares), []
    while pool and len(saida) < n:
        lugar = rng.choices(pool, weights=[_PESO_DECOR.get(x["decor"], 1.0) for x in pool])[0]
        pool.remove(lugar)
        saida.append(lugar)
    return saida


# ── Distribuição ─────────────────────────────────────────────────────────
def distribuir(defn, receita, *, catalogo, decor_types, classes, ja_sorteados, rng,
               proibidos=frozenset()):
    pools = montar_pools(catalogo, proibidos)
    nivel = nivel_da_masmorra(defn)
    fixos = [f for f in receita["fixos"] if f["id"] in catalogo]
    usados = set(ja_sorteados) | {f["id"] for f in fixos}

    achados = [{"itens": [f["id"]], "ouro": 0, "escondido": f["escondido"]} for f in fixos]
    n = receita["achados"] or (1 if receita["moedas"] else 0)
    moedas = _repartir(receita["moedas"], n, rng)
    sorteados = []
    for i in range(n):
        iid = None
        if receita["achados"]:
            iid = _sortear_item(pools, catalogo, receita["categorias"], nivel, receita["generosidade"],
                                classes, usados, rng)
        if iid or moedas[i]:
            sorteados.append({"itens": [iid] if iid else [], "ouro": moedas[i], "escondido": True})
    achados += sorteados

    livres = lugares_livres(defn, decor_types)
    cabem, sobram = achados[:len(livres)], achados[len(livres):]
    no_mapa = cabem[len(fixos):]
    for a in rng.sample(no_mapa, math.ceil(len(no_mapa) / 3)):
        a["escondido"] = False

    esconde = [x for x in livres if x["esconde"]]
    pedem = [a for a in cabem if a["escondido"]]
    for a in pedem[len(esconde):]:
        a["escondido"] = False
    pedem = pedem[:len(esconde)]
    escolhidos = _amostra(esconde, len(pedem), rng)
    escolhidos += _amostra([x for x in livres if x not in escolhidos], len(cabem) - len(escolhidos), rng)

    def valor(a):
        return a["ouro"] + sum(preco(catalogo[i]) for i in a["itens"])

    def fundura(lugar):
        return (lugar["chefe"], lugar["dist"])

    saida, restantes = [], list(escolhidos)
    pendentes_escondidos = len(pedem)
    for a in sorted(cabem, key=valor, reverse=True):
        cats = {categoria(catalogo[i]) for i in a["itens"]}
        opcoes = [x for x in restantes if x["esconde"] or not a["escondido"]]
        if not a["escondido"]:
            # Não gastar com um achado visível a decoração que um escondido ainda precisa.
            if sum(x["esconde"] for x in restantes) <= pendentes_escondidos:
                opcoes = [x for x in opcoes if not x["esconde"]] or opcoes

        def afinidade(lugar):
            pref = _AFINIDADE.get(lugar["decor"])
            return 1 if pref is None else 0 if cats & pref else 2

        lugar = min(opcoes, key=lambda x: (afinidade(x), not x["chefe"], -x["dist"]))
        restantes.remove(lugar)
        pendentes_escondidos -= a["escondido"]
        saida.append({"tipo": lugar["tipo"], "ref": lugar["ref"], "ouro": a["ouro"],
                      "itens": [{"id": i} for i in a["itens"]], "escondido": a["escondido"],
                      "cd": rng.randint(10 + nivel, 12 + nivel)})

    todos = [i for a in achados for i in a["itens"]]
    return {"lugares": saida,
            "sobra": [i for a in sobram for i in a["itens"]],
            "sobra_ouro": sum(a["ouro"] for a in sobram) + (receita["moedas"] - sum(moedas) if n else receita["moedas"]),
            "magicos": [i for i in todos if catalogo[i].get("magical")]}


def aplicar(defn, plano):
    """Cópia da definição com o plano aplicado; lugar sumido ou já preenchido é pulado."""
    novo = deepcopy(defn)
    baus = novo.get("chests") or []
    decors = {d.get("id"): d for d in novo.get("decorations") or []}
    for p in plano.get("lugares", []):
        itens = deepcopy(p["itens"])
        if p["tipo"] == "chest":
            ref = p["ref"]
            if 0 <= ref < len(baus) and _bau_livre(baus[ref]):
                baus[ref]["gold"], baus[ref]["items"] = p["ouro"], itens
            continue
        d = decors.get(p["ref"])
        if d is None or d.get("escondido") or d.get("key_objective") or not _vazio(d.get("loot")):
            continue
        d["loot"] = {"gold": p["ouro"], "items": itens}
        if p["escondido"]:
            d["escondido"], d["cd_busca"] = True, p["cd"]
    return novo


def sortear_premio(receita, *, catalogo, classes, nivel, ja_sorteados, rng, proibidos=frozenset()):
    pools = montar_pools(catalogo, proibidos)
    itens = [f["id"] for f in receita["fixos"] if f["id"] in catalogo]
    usados = set(ja_sorteados) | set(itens)
    for _ in range(receita["achados"]):
        iid = _sortear_item(pools, catalogo, receita["categorias"], nivel, receita["generosidade"],
                            classes, usados, rng)
        if iid:
            itens.append(iid)
    return {"itens": itens, "ouro": receita["moedas"],
            "magicos": [i for i in itens if catalogo[i].get("magical")]}
