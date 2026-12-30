"""Livro da Campanha: interpreta as condições de destinos, conversas e masmorras.

Módulo puro (sem estado e sem depender do server.py). É a única parte que entende
como a campanha se encadeia; o editor só desenha o que sai daqui.
"""
import hashlib
import json
import os
import re

# Funções do server.py que fazem o grupo ganhar um fato. Um teste confere a lista:
# função nova aqui fora significa fonte nova que `fontes_de_fatos` precisa conhecer.
FUNCOES_QUE_CONCEDEM = frozenset({
    "_aplicar_renome_fato", "_monster_dies_impl", "_relogio_tick",
    "_scene_apply_effects", "handle_scene_npc", "handle_seguir_saida"})

_ID_RE = re.compile(r"[a-z0-9_-]{1,48}")
_FATOS_EXIGIDOS = ("fato", "tambem_fato")


# ── Agrupamento de campanhas (a única coisa gravada) ────────────────────────
def validar_grupos(raw):
    """(True, campanhas normalizadas) ou (False, motivo)."""
    if not isinstance(raw, list):
        return False, "A lista de campanhas é inválida."
    if len(raw) > 40:
        return False, "Máximo de 40 campanhas."
    saida, ids = [], set()
    for row in raw:
        if not isinstance(row, dict):
            return False, "Campanha inválida."
        cid = str(row.get("id") or "")
        if not _ID_RE.fullmatch(cid) or cid in ids:
            return False, f"Id de campanha inválido ou repetido: {cid!r}."
        ids.add(cid)
        nome = str(row.get("nome") or "").strip()[:80]
        if not nome:
            return False, "Toda campanha precisa de um nome."
        secoes, vistos = [], set()
        def lista(obj, chave):           # ausente vale lista vazia; outro tipo é recusado
            return [] if obj.get(chave) is None else obj[chave]
        brutas = lista(row, "secoes")
        listas = [brutas, lista(row, "finais"), lista(row, "opcionais")]
        if isinstance(brutas, list):
            listas += [lista(x, "destinos") for x in brutas if isinstance(x, dict)]
        if not all(isinstance(x, list) for x in listas):
            return False, f"A campanha {cid!r} tem um formato inválido."
        for sec in brutas[:12]:
            if not isinstance(sec, dict):
                continue
            destinos = []
            for d in sec.get("destinos") or []:
                d = str(d)
                if _ID_RE.fullmatch(d) and d not in vistos and len(vistos) < 80:
                    vistos.add(d)
                    destinos.append(d)
            secoes.append({"titulo": str(sec.get("titulo") or "").strip()[:80], "destinos": destinos})
        marcas = {k: [str(d) for d in (row.get(k) or []) if str(d) in vistos]
                  for k in ("finais", "opcionais")}
        brutos = {} if row.get("nomes") is None else row["nomes"]
        if not isinstance(brutos, dict):
            return False, f"A campanha {cid!r} tem um formato inválido."
        nomes = {}
        for chave, valor in brutos.items():
            chave, valor = str(chave), str(valor or "").strip()[:60]
            if valor and len(chave) <= 100 and len(nomes) < 200:
                nomes[chave] = valor
        saida.append(dict({"id": cid, "nome": nome, "secoes": secoes, "nomes": nomes}, **marcas))
    return True, saida


def carregar_grupos(path):
    """(campanhas, ok). Arquivo ausente é normal; ilegível devolve ok=False (salvar o apagaria)."""
    if not os.path.exists(path):
        return [], True
    try:
        with open(path, "r", encoding="utf-8") as f:
            raw = json.load(f)
        ok, res = validar_grupos(raw.get("campanhas"))
    except (OSError, ValueError, AttributeError):
        return [], False
    return (res, True) if ok else ([], False)


def versao_grupos(path):
    """Impressão digital do arquivo: o editor só salva por cima da versão que leu."""
    try:
        with open(path, "rb") as f:
            return hashlib.sha1(f.read()).hexdigest()
    except OSError:
        return ""


def salvar_grupos(path, campanhas):
    tmp = path + ".tmp"
    with open(tmp, "w", encoding="utf-8") as f:
        json.dump({"campanhas": campanhas}, f, ensure_ascii=False, indent=2)
    os.replace(tmp, path)


# ── Leitura das estruturas do jogo ──────────────────────────────────────────
def _d(v):
    return v if isinstance(v, dict) else {}


def _l(v):
    return v if isinstance(v, list) else []


def _texto(v):
    return str(v or "").strip()


def _fatos_de(obj):
    obj = _d(obj)
    return [f for f in [_texto(obj.get("fato"))] + [_texto(x) for x in _l(obj.get("fatos"))] if f]


def _exigidos(req):
    req = _d(req)
    return [f for f in (_texto(req.get(k)) for k in _FATOS_EXIGIDOS) if f]


def _etapas(destino):
    out = []
    for item in _l(_d(destino).get("dungeons")):
        item = {"file": item} if isinstance(item, str) else _d(item)
        if item.get("file"):
            out.append(item)
    return out


def _conversas(cidades_cenas):
    """(cidade, cena, personagem, conversa) de todo o jogo."""
    for cidade, cenas in _d(cidades_cenas).items():
        for cena_id, cena in _d(cenas).items():
            for slot in _l(_d(cena).get("slots")):
                if _d(slot).get("removed"):
                    continue
                for conv in _l(_d(slot).get("conversations")):
                    if isinstance(conv, dict):
                        yield cidade, cena_id, slot, conv


def _efeitos_da_biblioteca(obj):
    """Efeitos `give_key` globais em qualquer ponto da biblioteca de cenas."""
    if isinstance(obj, dict):
        if obj.get("type") == "give_key" and obj.get("scope") == "global" and obj.get("key"):
            yield _texto(obj["key"])
        for v in obj.values():
            yield from _efeitos_da_biblioteca(v)
    elif isinstance(obj, list):
        for v in obj:
            yield from _efeitos_da_biblioteca(v)


def _saidas_marcadas(defn):
    return [s for s in _l(_d(defn).get("route_exits")) if _texto(_d(s).get("marcador"))]


def _fatos_da_masmorra(defn):
    """(tipo, fato) concedidos por uma masmorra."""
    defn = _d(defn)
    objetivos = _d(defn.get("objectives"))
    primario = _d(objetivos.get("primary"))
    blocos = [primario, objetivos.get("alternativo"), primario.get("se_falhar")]
    blocos += _l(objetivos.get("secondary")) + _l(primario.get("faixas"))
    for bloco in blocos:
        for fato in _fatos_de(bloco):
            yield "objetivo", fato
    fato = _texto(_d(defn.get("relogio")).get("fato_ao_passar"))
    if fato:
        yield "relogio", fato
    for monstro in _l(defn.get("monsters")):
        fato = _texto(_d(_d(monstro).get("fuga_chefe")).get("fato"))
        if fato:
            yield "fuga", fato


def fontes_de_fatos(cidades_cenas, masmorras, biblioteca, nomes_cidades=None):
    """{fato: [fonte]} — tudo que pode fazer o grupo ganhar cada fato."""
    nomes_cidades = nomes_cidades or {}
    fontes = {}

    def junta(fato, fonte):
        fontes.setdefault(fato, []).append(fonte)

    for cidade, cena, slot, conv in _conversas(cidades_cenas):
        npc = _texto(slot.get("name")) or _texto(slot.get("id"))
        for fato in _fatos_de(conv.get("efeito")):
            junta(fato, {"tipo": "conversa", "cidade": cidade, "cena": cena, "npc": slot.get("id"),
                         "conversa": conv.get("id"), "texto": _texto(conv.get("texto")),
                         "requisito": _d(conv.get("requisito")),
                         "onde": f"{nomes_cidades.get(cidade, cidade)} · {npc}",
                         "abrir": {"aba": "cidade", "cidade": cidade, "cena": cena, "npc": slot.get("id")}})
    for file, defn in _d(masmorras).items():
        for tipo, fato in _fatos_da_masmorra(defn):
            nome = _texto(_d(defn).get("name")) or file
            junta(fato, {"tipo": tipo, "file": file, "texto": "", "onde": nome,
                         "abrir": {"aba": "masmorra", "file": file}})
        for saida in _saidas_marcadas(defn):
            nome = _texto(_d(defn).get("name")) or file
            junta(_texto(saida["marcador"]), {
                "tipo": "saida", "file": file, "texto": _texto(saida.get("name")) or _texto(saida.get("id")),
                "onde": nome, "abrir": {"aba": "masmorra", "file": file}})
    for fato in _efeitos_da_biblioteca(biblioteca):
        junta(fato, {"tipo": "cena", "texto": "", "onde": "", "requisito": {},
                     "abrir": {"aba": "cenas"}})
    return fontes


# ── Capítulos e setas ───────────────────────────────────────────────────────
def _slide(s):
    midia, tipo = None, "texto"
    if s.get("video"):
        midia, tipo = s["video"], "video"
    elif s.get("image"):
        midia, tipo = s["image"], "imagem"
    elif s.get("cinematica"):
        tipo = "cinematica"
    return {"tipo": tipo, "midia": midia, "texto": _texto(s.get("text")),
            "condicional": bool(s.get("requisito"))}


def _slides(historia):
    if isinstance(historia, str):
        return [_slide({"text": historia})] if historia.strip() else []
    return [_slide(s) for s in _l(_d(historia).get("slides")) if isinstance(s, dict)]


def _versao(destino_id, destino, masmorras):
    etapas = []
    for et in _etapas(destino):
        etapas.append({"file": et["file"],
                       "nome": _texto(_d(masmorras.get(et["file"])).get("name")) or et["file"],
                       "cena_entrada": _d(et.get("scene_trigger")).get("scene_id"),
                       "encadear": bool(et.get("encadear")),
                       "intro": _slides(et.get("intro")), "outro": _slides(et.get("outro"))})
    requisito = {k: v for k, v in _d(destino.get("requisito")).items() if v}
    return {"destino": destino_id, "requisito": requisito, "etapas": etapas,
            "fim_rota": _slides(destino.get("outro_rota"))}


def _capitulos(grupo, destinos, masmorras):
    caps, por_nome = [], {}
    for indice, secao in enumerate(grupo.get("secoes") or []):
        for did in secao.get("destinos") or []:
            destino = destinos.get(did)
            if not destino:
                continue
            nome = _texto(destino.get("nome")) or did
            cap = por_nome.get(nome)
            if cap is None:
                cap = por_nome[nome] = {"id": did, "nome": nome, "secao": secao.get("titulo", ""),
                                        "_secao": indice, "final": False, "opcional": False,
                                        "versoes": [], "chega": [], "libera": []}
                caps.append(cap)
            cap["versoes"].append(_versao(did, destino, masmorras))
            cap["final"] = cap["final"] or did in (grupo.get("finais") or [])
            cap["opcional"] = cap["opcional"] or did in (grupo.get("opcionais") or [])
    return caps


def _unir(alvo, novos):
    for ev in novos:
        if ev not in alvo:
            alvo.append(ev)


def _produtores(fontes, capitulo_do_arquivo, capitulo_do_destino):
    """{fato: {capítulo: [eventos, da origem até o fato]}}.

    Ponto fixo, sem recursão: cada volta só acrescenta eventos, então termina mesmo com
    conversas em círculo e não cresce exponencialmente com cadeias longas.
    """
    achados = {fato: {} for fato in fontes}
    mudou = True
    while mudou:
        mudou = False
        for fato, lista in fontes.items():
            for fonte in lista:
                evento = dict(fonte, fato=fato)
                if "file" in fonte:
                    anteriores = {cap: [] for cap in capitulo_do_arquivo.get(fonte["file"], [])}
                else:
                    req = _d(fonte.get("requisito"))
                    anteriores = {}
                    for exigido in _exigidos(req):
                        for cap, eventos in achados.get(exigido, {}).items():
                            _unir(anteriores.setdefault(cap, []), eventos)
                    rota = capitulo_do_destino.get(_texto(req.get("aventura_id")))
                    if rota:
                        anteriores.setdefault(rota, [])
                for cap, eventos in anteriores.items():
                    alvo = achados[fato].get(cap)
                    if alvo is None:
                        alvo = achados[fato][cap] = []
                        mudou = True
                    antes = len(alvo)
                    _unir(alvo, eventos + [evento])
                    mudou = mudou or len(alvo) != antes
    return achados


def _alcanca(origem, destino, adj, ignorar=None):
    visitados, fila = set(), [origem]
    while fila:
        atual = fila.pop()
        for prox in adj.get(atual, ()):
            if (atual, prox) == ignorar or prox in visitados:
                continue
            if prox == destino:
                return True
            visitados.add(prox)
            fila.append(prox)
    return False


def _reduzir(setas):
    """Tira A→C quando há outro caminho de A até C que não passa pelo círculo de C."""
    adj = {}
    for de, para in setas:
        adj.setdefault(de, set()).add(para)
    reduzidas = {}
    for (de, para), s in setas.items():
        circulo = {n for n in adj if n != para and _alcanca(para, n, adj) and _alcanca(n, para, adj)}
        circulo.discard(de)
        sem = {o: {p for p in ps if p not in circulo} for o, ps in adj.items() if o not in circulo}
        if _alcanca(para, de, adj) or not _alcanca(de, para, sem, ignorar=(de, para)):
            reduzidas[(de, para)] = s
    return reduzidas


def _rotulo(setas):
    """O que distingue um caminho dos outros que saem do mesmo capítulo."""
    for seta in setas:
        outros = [s for s in setas if s is not seta and s["de"] == seta["de"]]
        comuns = [e for s in outros for e in s["eventos"]]
        saidas = [e for e in seta["eventos"] if e["tipo"] == "saida" and e not in comuns]
        conversas = [e for e in seta["eventos"] if e["tipo"] == "conversa"]
        proprias = [e for e in conversas if e not in comuns]
        escolhida = (saidas[0] if saidas else proprias[0] if outros and proprias
                     else conversas[-1] if conversas else None)
        texto = escolhida["texto"] if escolhida else ""
        seta["rotulo"] = texto if len(texto) <= 40 else texto[:39].rstrip() + "…"


def _setas(caps, fontes):
    capitulo_do_destino, capitulo_do_arquivo = {}, {}
    for cap in caps:
        for v in cap["versoes"]:
            capitulo_do_destino[v["destino"]] = cap["id"]
            for et in v["etapas"]:
                _unir(capitulo_do_arquivo.setdefault(et["file"], []), [cap["id"]])
    setas, bloqueios = {}, {}
    produtores = _produtores(fontes, capitulo_do_arquivo, capitulo_do_destino)

    def seta(de, para, eventos):
        if de == para:
            return
        s = setas.setdefault((de, para), {"de": de, "para": para, "rotulo": "",
                                          "eventos": [], "bloqueios": []})
        _unir(s["eventos"], eventos)
        # Um caminho só é bloqueado se TODAS as versões que ele alcança recusam o marcador.
        seu = {bloqueio} if bloqueio else set()
        bloqueios[(de, para)] = bloqueios.get((de, para), seu) & seu

    for cap in caps:
        for v in cap["versoes"]:
            req = v["requisito"]
            bloqueio = _texto(req.get("sem_fato"))
            rota = capitulo_do_destino.get(_texto(req.get("aventura_id")))
            if rota:
                evento = {"tipo": "destino", "fato": "", "texto": "", "onde": req["aventura_id"],
                          "abrir": {"aba": "mapa_mundi", "destino": req["aventura_id"]}}
                if rota != cap["id"]:
                    _unir(cap["chega"], [evento])
                seta(rota, cap["id"], [evento])
            for fato in _exigidos(req):
                _unir(cap["chega"], [dict(f, fato=fato) for f in fontes.get(fato, [])])
                for de, eventos in produtores.get(fato, {}).items():
                    seta(de, cap["id"], eventos)
    for chave, s in setas.items():
        s["bloqueios"] = sorted(bloqueios[chave])
    reduzidas = list(_reduzir(setas).values())
    _rotulo(reduzidas)
    return reduzidas


def _profundidades(caps, setas):
    ids = [c["id"] for c in caps]
    prof = {i: 0 for i in ids}
    for _ in ids:                      # no máximo len(ids) rodadas: ciclo não trava
        for s in setas:
            prof[s["para"]] = max(prof[s["para"]], min(prof[s["de"]] + 1, len(ids) - 1))
    return prof


# ── Referência das cenas: de onde vem cada marcador ────────────────────────
def _antes_do_destino(req, destinos):
    """Marcadores que o destino exigido (e os que ele exige) pedem."""
    fatos, vistos = [], set()
    rota = _texto(_d(req).get("aventura_id"))
    while rota in destinos and rota not in vistos:
        vistos.add(rota)
        anterior = _d(destinos[rota].get("requisito"))
        fatos += [f for f in _exigidos(anterior) if f not in fatos]
        rota = _texto(anterior.get("aventura_id"))
    return fatos


def _fonte_publica(fonte, req, destinos):
    req = _d(req)
    return {"requisito": {k: v for k, v in req.items() if v}, "antes": _antes_do_destino(req, destinos),"tipo": fonte["tipo"], "onde": fonte.get("onde", ""), "texto": fonte.get("texto", ""),
            "abrir": fonte.get("abrir"), "exige": _exigidos(req),
            "proibe": [f for f in [_texto(req.get("sem_fato"))] if f]}


def origens_dos_fatos(caps, destinos, cidades_cenas, masmorras, biblioteca, nomes_cidades=None, prefixos=()):
    """{fato: [fonte]} de tudo que as cenas da campanha citam, direta ou indiretamente."""
    fontes = fontes_de_fatos(cidades_cenas, masmorras, biblioteca, nomes_cidades)
    usos = {}
    for destino in destinos.values():
        for et in _etapas(destino):
            usos.setdefault(et["file"], []).append(destino)
    requisitos = [v["requisito"] for cap in caps for v in cap["versoes"]]
    for historia, _capitulo, _abrir in _historias({"capitulos": caps}, destinos, masmorras):
        requisitos += [_d(s).get("requisito") for s in _l(_d(historia).get("slides"))]
    fila = []
    for req in requisitos:
        fila += _exigidos(req) + [f for f in [_texto(_d(req).get("sem_fato"))] if f]
    # A janela do slide deixa escolher qualquer marcador da campanha, mesmo o que nenhuma cena usa ainda.
    fila += [f for f in fontes if prefixos and f.startswith(prefixos)]
    saida = {}
    while fila:
        fato = fila.pop(0)
        if fato in saida:
            continue
        saida[fato] = []
        for fonte in fontes.get(fato, []):
            if "file" in fonte:
                # A masmorra pede o que o destino que a usa pede; sem destino ela não é jogada.
                brutas = [_fonte_publica(fonte, d.get("requisito"), destinos) for d in usos.get(fonte["file"], [])]
            else:
                brutas = [_fonte_publica(fonte, fonte.get("requisito"), destinos)]
            for item in brutas:
                if item not in saida[fato]:
                    saida[fato].append(item)
                    fila += item["exige"] + item["proibe"] + item["antes"]
    return saida


def montar_campanha(grupo, destinos, cidades_cenas, masmorras, biblioteca, nomes_cidades=None):
    caps = _capitulos(grupo, destinos, masmorras)
    fontes = fontes_de_fatos(cidades_cenas, masmorras, biblioteca, nomes_cidades)
    setas = _setas(caps, fontes)
    prof = _profundidades(caps, setas)
    ordem = {c["id"]: i for i, c in enumerate(caps)}
    caps.sort(key=lambda c: (c["_secao"], prof[c["id"]], ordem[c["id"]]))
    for cap in caps:
        cap["libera"] = [s["para"] for s in setas if s["de"] == cap["id"]]
        del cap["_secao"]
    return {"id": grupo["id"], "nome": grupo["nome"], "capitulos": caps, "setas": setas,
            "fatos": origens_dos_fatos(caps, destinos, cidades_cenas, masmorras, biblioteca, nomes_cidades, _prefixos(grupo)),
            "nomes": dict(grupo.get("nomes") or {})}


# ── Alertas ─────────────────────────────────────────────────────────────────
def _alcancaveis(destinos, cidades_cenas, masmorras, biblioteca):
    """Destinos que dá para jogar, contando só o que se acumula (fatos e destinos)."""
    fontes = fontes_de_fatos(cidades_cenas, masmorras, biblioteca)
    # Cenas da biblioteca não têm condição conhecida aqui: contam como concedíveis.
    fatos = {fato for fato, lista in fontes.items() if any(f["tipo"] == "cena" for f in lista)}
    abertos, concluidos = set(), set()

    def atende(req):
        rota = _texto(_d(req).get("aventura_id"))
        return all(f in fatos for f in _exigidos(req)) and (not rota or rota in concluidos)

    mudou = True
    while mudou:
        antes = (len(fatos), len(abertos), len(concluidos))
        for _cidade, _cena, _slot, conv in _conversas(cidades_cenas):
            if atende(conv.get("requisito")):
                fatos.update(_fatos_de(conv.get("efeito")))
        for did, destino in destinos.items():
            if not atende(destino.get("requisito")):
                continue
            abertos.add(did)
            completo = True
            for et in _etapas(destino):
                if not atende(et.get("requisito")):
                    completo = False
                    break
                fatos.update(f for _tipo, f in _fatos_da_masmorra(masmorras.get(et["file"])))
                fatos.update(_texto(s["marcador"]) for s in _saidas_marcadas(masmorras.get(et["file"])))
            if completo:
                concluidos.add(did)
        mudou = antes != (len(fatos), len(abertos), len(concluidos))
    return abertos


def _historias(montada, destinos, masmorras):
    """(história crua, capítulo, abrir) de cada destino da campanha."""
    for cap in montada["capitulos"]:
        for v in cap["versoes"]:
            destino = destinos[v["destino"]]
            abrir = {"aba": "mapa_mundi", "destino": v["destino"]}
            for et in _etapas(destino):
                yield et.get("intro"), cap["id"], abrir
                yield et.get("outro"), cap["id"], abrir
            yield destino.get("outro_rota"), cap["id"], abrir


def _prefixos(grupo):
    """Começo dos marcadores desta campanha: o dos destinos (`elara_`) e o do id."""
    ids = [d for s in grupo.get("secoes") or [] for d in s.get("destinos") or []]
    return tuple({i.split("_")[0] + "_" for i in ids if "_" in i} - {"destino_"} | {grupo["id"] + "_"})


def _conversas_da_campanha(grupo, montada, destinos, cidades_cenas, masmorras):
    """Conversas ligadas, direta ou indiretamente, aos fatos desta campanha."""
    fatos = set()
    for cap in montada["capitulos"]:
        for v in cap["versoes"]:
            fatos.update(_exigidos(v["requisito"]))
            for et in v["etapas"]:
                fatos.update(f for _t, f in _fatos_da_masmorra(masmorras.get(et["file"])))
                fatos.update(_texto(s["marcador"]) for s in _saidas_marcadas(masmorras.get(et["file"])))
    todas = list(_conversas(cidades_cenas))
    escolhidas = {}
    mudou = True
    while mudou:
        mudou = False
        for i, (cidade, cena, slot, conv) in enumerate(todas):
            if i in escolhidas:
                continue
            seus = set(_fatos_de(conv.get("efeito"))) | set(_exigidos(conv.get("requisito")))
            if seus & fatos or any(f.startswith(_prefixos(grupo)) for f in seus):
                escolhidas[i] = (cidade, cena, slot, conv)
                fatos |= seus
                mudou = True
    return [escolhidas[i] for i in sorted(escolhidas)], fatos


def montar_alertas(montada, grupo, destinos, cidades_cenas, masmorras, biblioteca, *,
                   itens, existe, extras=(), integridade=None):
    alertas = []
    exigidos = set()

    def alerta(nivel, codigo, capitulo=None, abrir=None, **params):
        item = {"nivel": nivel, "codigo": codigo, "params": params,
                "capitulo": capitulo, "abrir": abrir}
        # As versões de um capítulo repetem histórias: o mesmo aviso sai uma vez só.
        if not any(a["codigo"] == codigo and a["params"] == params for a in alertas):
            alertas.append(item)

    # Masmorra que nenhum destino usa não é jogada: o que ela concederia não existe.
    usados = {et["file"] for d in destinos.values() for et in _etapas(d)}
    fontes = fontes_de_fatos(cidades_cenas, {f: m for f, m in masmorras.items() if f in usados}, biblioteca)
    prefixos = _prefixos(grupo)
    convs, fatos_campanha = _conversas_da_campanha(grupo, montada, destinos, cidades_cenas, masmorras)
    cenas_bib = _d(_d(biblioteca).get("scenes"))

    def consumidor(req, onde, capitulo, abrir):
        req = _d(req)
        exigidos.update(_exigidos(req))
        exigidos.update(f for f in [_texto(req.get("sem_fato"))] if f)
        for fato in _exigidos(req):
            if fato not in fontes:
                alerta("erro", "fato_sem_origem", capitulo, abrir, fato=fato, onde=onde)
        item = _texto(req.get("item_id"))
        if item and item not in itens:
            alerta("erro", "item_inexistente", capitulo, abrir, item=item, onde=onde)
        rota = _texto(req.get("aventura_id"))
        if rota and rota not in destinos:
            alerta("erro", "destino_inexistente", capitulo, abrir, destino=rota, onde=onde)

    def historia(crua, capitulo, abrir, onde):
        if isinstance(crua, str) and crua.strip():
            crua = {"slides": [{"text": crua}]}
        audio = _texto(_d(crua).get("audio"))
        if audio and not existe(audio):
            alerta("erro", "arquivo_ausente", capitulo, abrir, arquivo=audio, onde=onde)
        for n, s in enumerate([x for x in _l(_d(crua).get("slides")) if isinstance(x, dict)], 1):
            consumidor(s.get("requisito"), onde, capitulo, abrir)
            midias = [_texto(s.get(k)) for k in ("image", "video")]
            for midia in midias:
                if midia and not existe(midia):
                    alerta("erro", "arquivo_ausente", capitulo, abrir, arquivo=midia, onde=onde)
            if not any(midias) and not s.get("cinematica"):
                alerta("info", "slide_sem_midia", capitulo, abrir, slide=n, onde=onde,
                       texto=_texto(s.get("text"))[:40])

    abertos = _alcancaveis(destinos, cidades_cenas, masmorras, biblioteca)
    conferidas = set()
    for cap in montada["capitulos"]:
        for v in cap["versoes"]:
            did = v["destino"]
            abrir = {"aba": "mapa_mundi", "destino": did}
            consumidor(destinos[did].get("requisito"), cap["nome"], cap["id"], abrir)
            for et in _etapas(destinos[did]):
                file = et["file"]
                consumidor(et.get("requisito"), cap["nome"], cap["id"], abrir)
                gatilho = _d(_d(et.get("scene_trigger")).get("requires"))
                for fato in _l(gatilho.get("keywords_all")):
                    consumidor({"fato": fato}, cap["nome"], cap["id"], abrir)
                for item in _l(gatilho.get("key_items_all")):
                    consumidor({"item_id": item}, cap["nome"], cap["id"], abrir)
                cena = _texto(_d(et.get("scene_trigger")).get("scene_id"))
                if cena and cena not in cenas_bib:
                    alerta("erro", "cena_ausente", cap["id"], abrir, cena=cena, onde=cap["nome"])
                defn = masmorras.get(file)
                if not isinstance(defn, dict):
                    alerta("erro", "masmorra_ausente", cap["id"], abrir, arquivo=file, onde=cap["nome"])
                    continue
                if file in conferidas:
                    continue
                conferidas.add(file)
                abre = {"aba": "masmorra", "file": file}
                nome = _texto(defn.get("name")) or file
                for porta in _d(defn.get("door_conditions")).values():
                    porta = _d(porta)
                    if porta.get("type") == "requirement":
                        consumidor(porta.get("requirement"), nome, cap["id"], abre)
                    elif porta.get("type") == "item":
                        consumidor({"item_id": porta.get("item_id")}, nome, cap["id"], abre)
                for fala in _l(defn.get("falas")):
                    consumidor(_d(fala).get("requisito"), nome, cap["id"], abre)
                for aviso in (integridade(defn) if integridade else []):
                    alerta("aviso", "integridade", cap["id"], abre, onde=nome, texto=aviso.get("texto"))
        for n, v in enumerate(cap["versoes"], 1):
            if v["destino"] not in abertos:
                onde = cap["nome"] if len(cap["versoes"]) == 1 else f"{cap['nome']} ({v['destino']})"
                alerta("erro", "inalcancavel", cap["id"],
                       {"aba": "mapa_mundi", "destino": v["destino"]}, onde=onde)
        if not cap["libera"] and not cap["final"] and not cap["opcional"]:
            alerta("aviso", "sem_continuacao", cap["id"],
                   {"aba": "mapa_mundi", "destino": cap["id"]}, onde=cap["nome"])
    for crua, capitulo, abrir in _historias(montada, destinos, masmorras):
        nome = next(c["nome"] for c in montada["capitulos"] if c["id"] == capitulo)
        historia(crua, capitulo, abrir, nome)
    for cidade, cena, slot, conv in convs:
        onde = f"{slot.get('name') or slot.get('id')}"
        abrir = {"aba": "cidade", "cidade": cidade, "cena": cena, "npc": slot.get("id")}
        consumidor(conv.get("requisito"), onde, None, abrir)
        consumidor({"item_id": _d(conv.get("efeito")).get("consumir_item")}, onde, None, abrir)
        historia(_d(conv.get("efeito")).get("cena"), None, abrir, onde)
    for extra in extras:
        seus = _exigidos(extra.get("requisito"))
        if any(f in fatos_campanha or f.startswith(prefixos) for f in seus):
            consumidor(extra.get("requisito"), extra.get("onde", ""), None, extra.get("abrir"))
    # Marcador de saída que nada no jogo exige: escolher aquela porta não muda nada.
    todos = [a.get("requisito") for a in destinos.values()]
    todos += [et.get("requisito") for a in destinos.values() for et in _etapas(a)]
    todos += [c.get("requisito") for _ci, _ce, _sl, c in _conversas(cidades_cenas)]
    todos += [x.get("requisito") for x in extras]
    for req in todos:
        exigidos.update(_exigidos(req))
        exigidos.update(f for f in [_texto(_d(req).get("sem_fato"))] if f)
    for cap in montada["capitulos"]:
        for v in cap["versoes"]:
            for et in _etapas(destinos[v["destino"]]):
                defn = masmorras.get(et["file"])
                for saida in _saidas_marcadas(defn):
                    fato = _texto(saida["marcador"])
                    if fato not in exigidos:
                        alerta("aviso", "saida_sem_destino", cap["id"], {"aba": "masmorra", "file": et["file"]},
                               fato=fato, saida=_texto(saida.get("name")) or _texto(saida.get("id")),
                               onde=_texto(_d(defn).get("name")) or et["file"])
    peso = {"erro": 0, "aviso": 1, "info": 2}
    return sorted(alertas, key=lambda a: peso[a["nivel"]])
