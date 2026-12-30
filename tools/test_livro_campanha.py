"""Livro da Campanha: o módulo que interpreta as condições (campaign_book.py).

Roda da raiz: python -X utf8 tools/test_livro_campanha.py
"""
import ast
import os
import sys
import tempfile

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, RAIZ)

import campaign_book as cb  # noqa: E402


# ── Cenário mínimo: p → (a | b) → g ─────────────────────────────────────────
def _conv(cid, req, fatos, texto=None, **efeito):
    ef = {"fato": fatos[0]}
    if fatos[1:]:
        ef["fatos"] = list(fatos[1:])
    ef.update(efeito)
    return {"id": cid, "texto": texto or cid, "requisito": req, "efeito": ef}


def _mini(extra_requisito=None, nomes=None, circulo=False, etapas=None, outro_rota=None,
          convs_extra=()):
    masmorras = {
        "p.json": {"name": "P", "objectives": {"primary": {"fato": "fim_p"}}},
        "a.json": {"name": "A", "objectives": {"primary": {"fato": "fim_a"}}},
        "b.json": {"name": "B", "objectives": {"primary": {"fato": "fim_b"}}},
        "g.json": {"name": "G", "objectives": {"primary": {}}},
    }
    reqs = {"p": {}, "a": {"fato": "ramo_a"}, "b": {"fato": "ramo_b"}, "g": {"fato": "rumo"}}
    for d, extra in (extra_requisito or {}).items():
        reqs[d] = dict(reqs[d], **extra)
    destinos = {}
    for d, req in reqs.items():
        destinos[d] = {"id": d, "nome": (nomes or {}).get(d, d.upper()), "requisito": req,
                       "dungeons": (etapas or {}).get(d, [{"file": d + ".json"}]),
                       "outro_rota": (outro_rota or {}).get(d, "")}
    convs = [
        _conv("c1", {"fato": "fim_p"}, ["ramo_a"]),
        _conv("c2", {"fato": "fim_p"}, ["ramo_b"]),
        _conv("c3", {"fato": "fim_a"}, ["rumo"]),
        _conv("c4", {"fato": "fim_b"}, ["rumo"]),
    ]
    if circulo:
        convs += [_conv("x1", {"fato": "gira2"}, ["gira1"]), _conv("x2", {"fato": "gira1"}, ["gira2"])]
    convs += list(convs_extra)
    cenas = {"vila": {"taverna": {"nome": "Taverna", "slots": [
        {"id": "barman", "name": "Barman", "conversations": convs}]}}}
    grupo = {"id": "mini", "nome": "Mini", "finais": ["g"], "opcionais": [],
             "secoes": [{"titulo": "", "destinos": ["p", "a", "b", "g"]}]}
    return grupo, destinos, cenas, masmorras, {"scenes": {}}


def montar_mini(**kw):
    return cb.montar_campanha(*_mini(**kw))


def pares(m):
    return {(s["de"], s["para"]) for s in m["setas"]}


def alertas_mini(masmorras=None, finais=None, itens=("espada",), existe=lambda p: True,
                 extras=(), **kw):
    grupo, destinos, cenas, mm, bib = _mini(**kw)
    if masmorras:
        mm.update(masmorras)
    if finais is not None:
        grupo["finais"] = finais
    montada = cb.montar_campanha(grupo, destinos, cenas, mm, bib)
    return cb.montar_alertas(montada, grupo, destinos, cenas, mm, bib,
                             itens=set(itens), existe=existe, extras=list(extras))


def codigos(alertas, codigo):
    return [x for x in alertas if x["codigo"] == codigo]


# ── Tarefa 1: grupos e fontes de fato ───────────────────────────────────────
def test_fontes():
    cenas = {"v": {"t": {"slots": [{"id": "n", "name": "N", "conversations": [
        _conv("c", {}, ["f_conv", "f_conv2"])]}]}}}
    f = cb.fontes_de_fatos(cenas, {"a.json": {
        "objectives": {"primary": {"fato": "f_obj", "se_falhar": {"fato": "f_falha"},
                                   "faixas": [{"fato": "f_faixa"}]},
                       "secondary": [{"fato": "f_sec"}], "alternativo": {"fatos": ["f_alt"]}},
        "relogio": {"fato_ao_passar": "f_rel"},
        "monsters": [{"fuga_chefe": {"fato": "f_fuga"}}]}},
        {"scenes": {"s": {"events": [{"data": {"effects": [
            {"type": "give_key", "scope": "global", "key": "f_cena"},
            {"type": "give_key", "key": "f_pessoal"}]}}]}}})
    faltam = {"f_obj", "f_falha", "f_faixa", "f_sec", "f_alt", "f_rel", "f_fuga", "f_cena",
              "f_conv", "f_conv2"} - set(f)
    assert not faltam, faltam
    assert "f_pessoal" not in f, "give_key sem escopo global é do herói, não do grupo"


def test_toda_funcao_que_concede_fato_esta_listada():
    arvore = ast.parse(open(os.path.join(RAIZ, "server.py"), encoding="utf-8").read())
    achadas = set()
    for f in ast.walk(arvore):
        if not isinstance(f, (ast.FunctionDef, ast.AsyncFunctionDef)):
            continue
        for n in ast.walk(f):
            if (isinstance(n, ast.Call) and isinstance(n.func, ast.Attribute)
                    and n.func.attr in ("add", "update")
                    and isinstance(n.func.value, ast.Attribute) and n.func.value.attr == "fatos"):
                achadas.add(f.name)
    assert achadas == set(cb.FUNCOES_QUE_CONCEDEM), (
        "server.py concede fato em função nova: ensine campaign_book.fontes_de_fatos", achadas)


def test_grupos_arquivo_ruim():
    with tempfile.TemporaryDirectory() as d:
        assert cb.carregar_grupos(os.path.join(d, "nao_existe.json")) == ([], True)
        ruim = os.path.join(d, "ruim.json")
        with open(ruim, "w", encoding="utf-8") as f:
            f.write("{lixo")
        assert cb.carregar_grupos(ruim) == ([], False)
        bom = os.path.join(d, "bom.json")
        _, grupos = cb.validar_grupos([{"id": "e", "nome": "E"}])
        cb.salvar_grupos(bom, grupos)
        assert cb.carregar_grupos(bom) == (grupos, True)


def test_grupos_validar():
    ok, g = cb.validar_grupos([{"id": "e", "nome": "E", "secoes": [
        {"titulo": "A", "destinos": ["x", "y"]}, {"titulo": "B", "destinos": ["x"]}]}])
    assert ok and g[0]["secoes"][1]["destinos"] == [] and g[0]["finais"] == []
    assert cb.validar_grupos([{"id": "E X", "nome": "E"}])[0] is False
    assert cb.validar_grupos([{"id": "e", "nome": "E"}, {"id": "e", "nome": "F"}])[0] is False
    assert cb.validar_grupos("x")[0] is False


# ── Tarefa 2: capítulos e setas ─────────────────────────────────────────────
def test_setas_com_cadeia_de_conversas():
    m = montar_mini()
    assert pares(m) == {("p", "a"), ("p", "b"), ("a", "g"), ("b", "g")}, pares(m)
    pa = next(s for s in m["setas"] if (s["de"], s["para"]) == ("p", "a"))
    assert pa["rotulo"] == "c1", pa["rotulo"]


def test_reducao_transitiva():
    m = montar_mini(extra_requisito={"g": {"tambem_fato": "fim_p"}})
    assert ("p", "g") not in pares(m), pares(m)


def test_versoes_de_mesmo_nome():
    m = montar_mini(nomes={"a": "Praça", "b": "Praça"})
    assert [len(c["versoes"]) for c in m["capitulos"] if c["nome"] == "Praça"] == [2]
    assert pares(m) == {("p", "a"), ("a", "g")}, pares(m)


def test_conversas_em_circulo_terminam():
    m = montar_mini(circulo=True, extra_requisito={"a": {"tambem_fato": "gira1"}})
    assert len(m["capitulos"]) == 4


def test_etapa_antiga_e_historia_em_texto():
    v = montar_mini(etapas={"p": ["p.json"]},
                    outro_rota={"p": "Fim."})["capitulos"][0]["versoes"][0]
    assert v["etapas"][0]["file"] == "p.json"
    assert v["fim_rota"] == [{"tipo": "texto", "midia": None, "texto": "Fim.", "condicional": False}]


def test_ordem_chega_e_libera():
    m = montar_mini()
    ids = [c["id"] for c in m["capitulos"]]
    assert ids[0] == "p" and ids[-1] == "g", ids
    p, a = m["capitulos"][0], next(c for c in m["capitulos"] if c["id"] == "a")
    assert sorted(p["libera"]) == ["a", "b"]
    assert [e["fato"] for e in a["chega"]] == ["ramo_a"]
    assert a["chega"][0]["abrir"] == {"aba": "cidade", "cidade": "vila", "cena": "taverna", "npc": "barman"}


# ── Tarefa 3: alertas ───────────────────────────────────────────────────────
def test_campanha_sa_nao_tem_erro():
    al = alertas_mini()
    assert not [x for x in al if x["nivel"] == "erro"], al
    assert not codigos(al, "sem_continuacao"), al


def test_alerta_fato_sem_origem():
    al = alertas_mini(extra_requisito={"a": {"tambem_fato": "nunca"}})
    assert [(x["nivel"], x["params"]["fato"]) for x in codigos(al, "fato_sem_origem")] == [("erro", "nunca")], al
    assert codigos(al, "inalcancavel"), "quem exige fato inexistente não é alcançável"


def test_alerta_inalcancavel_por_circulo():
    al = alertas_mini(circulo=True, extra_requisito={"a": {"tambem_fato": "gira1"}})
    assert [x["capitulo"] for x in codigos(al, "inalcancavel")] == ["a"], al
    assert not codigos(al, "fato_sem_origem"), al


def test_alerta_destino_e_item():
    al = alertas_mini(extra_requisito={"a": {"aventura_id": "sumiu", "item_id": "nada"}})
    assert codigos(al, "destino_inexistente") and codigos(al, "item_inexistente"), al


def test_alerta_masmorra_ausente_nao_esconde_o_resto():
    al = alertas_mini(masmorras={"p.json": None})
    assert codigos(al, "masmorra_ausente"), al
    assert len(montar_mini()["capitulos"]) == 4


def test_alerta_arquivo_cena_e_slide_sem_midia():
    al = alertas_mini(existe=lambda p: False,
                      etapas={"p": [{"file": "p.json", "scene_trigger": {"scene_id": "fantasma"},
                                     "intro": {"slides": [{"image": "assets/story/x.png"},
                                                          {"text": "só texto"}],
                                               "audio": "assets/story/x.mp3"}}]})
    assert {x["params"]["arquivo"] for x in codigos(al, "arquivo_ausente")} == {
        "assets/story/x.png", "assets/story/x.mp3"}, al
    assert codigos(al, "cena_ausente"), al
    assert [x["nivel"] for x in codigos(al, "slide_sem_midia")] == ["info"], al


def test_alerta_repetido_entre_versoes_sai_uma_vez():
    slide = {"slides": [{"text": "igual"}]}
    al = alertas_mini(nomes={"a": "Praça", "b": "Praça"}, outro_rota={"a": slide, "b": slide})
    assert len(codigos(al, "slide_sem_midia")) == 1, al


def test_final_marcado_nao_avisa_sem_continuacao():
    assert [x["capitulo"] for x in codigos(alertas_mini(finais=[]), "sem_continuacao")] == ["g"]


def test_alerta_de_consumidor_extra():
    al = alertas_mini(extras=[
        {"requisito": {"fato": "mini_nada"}, "onde": "ponto", "abrir": None},
        {"requisito": {"fato": "outra_campanha"}, "onde": "ponto", "abrir": None}])
    assert [x["params"]["fato"] for x in codigos(al, "fato_sem_origem")] == ["mini_nada"], al


# ── Saídas com marcador próprio ─────────────────────────────────────────────
def _duas_saidas():
    return {"p.json": {"name": "P", "objectives": {"primary": {"fato": "fim_p"}}, "route_exits": [
        {"id": "n", "name": "Portão Norte", "marcador": "ramo_a"},
        {"id": "s", "name": "Portão Sul", "marcador": "ramo_b"},
        {"id": "x", "name": "Fosso", "marcador": "mini_ninguem"},
        {"id": "y", "name": "Sem marca"}]}}


def test_saida_marcada_vira_seta_com_o_nome_dela():
    grupo, destinos, cenas, mm, bib = _mini()
    mm.update(_duas_saidas())
    cenas["vila"]["taverna"]["slots"][0]["conversations"][0:2] = []     # só as saídas concedem os ramos
    m = cb.montar_campanha(grupo, destinos, cenas, mm, bib)
    rotulos = {(s["de"], s["para"]): s["rotulo"] for s in m["setas"]}
    assert rotulos.get(("p", "a")) == "Portão Norte" and rotulos.get(("p", "b")) == "Portão Sul", rotulos


def test_marcador_de_saida_sem_uso_avisa():
    al = alertas_mini(masmorras=_duas_saidas())
    assert [(x["nivel"], x["params"]["fato"], x["params"]["saida"])
            for x in codigos(al, "saida_sem_destino")] == [("aviso", "mini_ninguem", "Fosso")], al


def test_marcador_usado_so_como_sem_fato_numa_fala_nao_avisa():
    mm = _duas_saidas()
    mm["a.json"] = {"name": "A", "objectives": {"primary": {"fato": "fim_a"}},
                    "falas": [{"requisito": {"sem_fato": "mini_ninguem"}}]}
    assert not codigos(alertas_mini(masmorras=mm), "saida_sem_destino")


def test_conversa_que_so_exige_o_marcador_da_saida_e_conferida():
    mm = _duas_saidas()
    mm["p.json"]["route_exits"][2]["marcador"] = "porta_estranha"
    al = alertas_mini(masmorras=mm, convs_extra=[_conv("c7", {"fato": "porta_estranha", "item_id": "nada"}, ["solto"])])
    assert [x["params"]["item"] for x in codigos(al, "item_inexistente")] == ["nada"], al


# ── Tarefa 4: servidor, com os dados reais ──────────────────────────────────
def _servidor():
    import server
    return server


def test_servidor_so_escreve_o_agrupamento():
    s = _servidor()
    assert "save_campaign_groups" in s.HANDLERS_ESCRITA
    assert "load_campaign_book" not in s.HANDLERS_ESCRITA


def test_servidor_payload_elara():
    import json
    s = _servidor()
    ids = [a for a in s.WORLD_ADVENTURES if a.startswith("elara_")]
    _ok, grupos = cb.validar_grupos([{"id": "elara", "nome": "Elara",
                                      "secoes": [{"titulo": "", "destinos": ids}]}])
    original = s.CAMPANHAS_MAPA_FILE
    with tempfile.TemporaryDirectory() as d:
        s.CAMPANHAS_MAPA_FILE = os.path.join(d, "c.json")
        try:
            cb.salvar_grupos(s.CAMPANHAS_MAPA_FILE, grupos)
            p = s._livro_campanha_payload()
            json.dumps(p, default=lambda o: s._t_render(o, "pt"))
        finally:
            s.CAMPANHAS_MAPA_FILE = original
    assert p["grupos_ok"] and len(p["campanhas"]) == 1
    m = p["campanhas"][0]
    setas = pares(m)
    assert ("elara_parte1", "elara_riacho_casa") in setas, sorted(setas)
    assert ("elara_parte1", "elara_adhadal") in setas, sorted(setas)
    assert sorted(len(c["versoes"]) for c in m["capitulos"])[-2:] == [2, 3]
    for a in m["alertas"]:
        if a["nivel"] == "erro":
            print("     alerta real:", a["codigo"], a["params"])


# ── Achados da revisão final ────────────────────────────────────────────────
def test_marcador_com_erro_de_digitacao_usa_o_prefixo_dos_destinos():
    # id de campanha vindo do nome não é o prefixo dos marcadores
    grupo, destinos, cenas, mm, bib = _mini()
    grupo["id"] = "o_nome_longo"
    destinos = {("mini_" + d): dict(v, id="mini_" + d) for d, v in destinos.items()}
    grupo["secoes"][0]["destinos"] = list(destinos)
    montada = cb.montar_campanha(grupo, destinos, cenas, mm, bib)
    al = cb.montar_alertas(montada, grupo, destinos, cenas, mm, bib, itens=set(), existe=lambda p: True,
                           extras=[{"requisito": {"fato": "mini_errado"}, "onde": "preço", "abrir": None}])
    assert [x["params"]["fato"] for x in codigos(al, "fato_sem_origem")] == ["mini_errado"], al


def test_porta_cena_de_entrada_e_consumo_de_item_tambem_exigem():
    porta = {"name": "P", "objectives": {"primary": {"fato": "fim_p"}}, "door_conditions": {
        "1,1": {"type": "requirement", "requirement": {"fato": "porta_x"}},
        "2,2": {"type": "item", "item_id": "chave_x"}}}
    conv = _conv("c9", {"fato": "fim_p"}, ["z"], consumir_item="item_y")
    al = alertas_mini(masmorras={"p.json": porta}, convs_extra=[_conv("c9", {"fato": "ramo_a"}, ["mini_z"], consumir_item="item_y")],
                      etapas={"p": [{"file": "p.json", "scene_trigger": {"scene_id": "s", "requires": {
                          "keywords_all": ["cena_x"], "key_items_all": ["item_w"]}}}]})
    assert {x["params"]["fato"] for x in codigos(al, "fato_sem_origem")} == {"porta_x", "cena_x"}, al
    assert {x["params"]["item"] for x in codigos(al, "item_inexistente")} == {"chave_x", "item_y", "item_w"}, al


def test_masmorra_fora_do_mapa_nao_concede():
    orfa = {"name": "Velha", "objectives": {"primary": {"fato": "so_na_velha"}}}
    al = alertas_mini(masmorras={"velha.json": orfa}, extra_requisito={"a": {"tambem_fato": "so_na_velha"}})
    assert codigos(al, "fato_sem_origem") and codigos(al, "inalcancavel"), al


def test_reducao_nao_isola_um_ciclo():
    caps = ["a", "x", "y"]
    setas = {(d, p): {"de": d, "para": p} for d, p in (("a", "x"), ("a", "y"), ("x", "y"), ("y", "x"))}
    assert set(cb._reduzir(setas)) >= {("a", "x"), ("a", "y")}, (caps, sorted(cb._reduzir(setas)))


def test_bloqueio_so_vale_se_vale_para_todas_as_versoes():
    m = montar_mini(nomes={"a": "Praça", "b": "Praça"}, extra_requisito={"a": {"sem_fato": "tarde"}})
    assert [s["bloqueios"] for s in m["setas"] if s["de"] == "p"] == [[]], m["setas"]
    m = montar_mini(extra_requisito={"a": {"sem_fato": "tarde"}})
    assert next(s for s in m["setas"] if s["para"] == "a")["bloqueios"] == ["tarde"]


def test_grupos_com_formato_errado_nao_derrubam():
    for ruim in ({"secoes": {}}, {"secoes": [{"destinos": 5}]}, {"finais": 3}):
        assert cb.validar_grupos([dict({"id": "e", "nome": "E"}, **ruim)])[0] is False, ruim


def test_versao_inalcancavel_avisa_mesmo_com_outra_aberta():
    al = alertas_mini(nomes={"a": "Praça", "b": "Praça"}, extra_requisito={"b": {"tambem_fato": "nunca"}})
    assert len(codigos(al, "inalcancavel")) == 1, al


def test_historia_em_texto_tambem_conta_como_slide_sem_imagem():
    assert codigos(alertas_mini(outro_rota={"p": "Fim."}), "slide_sem_midia")


def test_cadeia_longa_de_conversas_e_rapida():
    import time
    extra = [_conv("n0%d" % k, {"fato": "n%d" % (i), "tambem_fato": "n%d" % (i)}, ["n%d" % (i + 1)])
             for i in range(1, 40) for k in (0, 1)]
    extra.append(_conv("n00", {"fato": "fim_p"}, ["n1"]))
    t0 = time.time()
    m = montar_mini(convs_extra=extra, extra_requisito={"g": {"tambem_fato": "n40"}})
    assert time.time() - t0 < 1.0, time.time() - t0
    assert ("a", "g") in pares(m)


def test_versao_do_arquivo_muda_quando_ele_muda():
    with tempfile.TemporaryDirectory() as d:
        p = os.path.join(d, "c.json")
        vazio = cb.versao_grupos(p)
        cb.salvar_grupos(p, cb.validar_grupos([{"id": "e", "nome": "E"}])[1])
        assert cb.versao_grupos(p) != vazio


def test_servidor_recusa_salvar_sobre_arquivo_que_mudou():
    s = _servidor()
    original = s.CAMPANHAS_MAPA_FILE
    with tempfile.TemporaryDirectory() as d:
        s.CAMPANHAS_MAPA_FILE = os.path.join(d, "c.json")
        try:
            antiga = cb.versao_grupos(s.CAMPANHAS_MAPA_FILE)
            assert s._salvar_grupos_campanha([{"id": "a", "nome": "A"}], antiga)[0]
            ok, motivo = s._salvar_grupos_campanha([{"id": "b", "nome": "B"}], antiga)
            assert not ok and motivo
            assert [g["id"] for g in cb.carregar_grupos(s.CAMPANHAS_MAPA_FILE)[0]] == ["a"]
        finally:
            s.CAMPANHAS_MAPA_FILE = original


# ── Referência das cenas: de onde vem cada marcador ────────────────────────
def test_origem_de_conversa_traz_exige_e_proibe():
    extra = [_conv("y1", {"fato": "c_poupado", "tambem_fato": "c_gentil", "sem_fato": "c_maltratado"},
                   ["c_ajudou"])]
    m = montar_mini(convs_extra=extra, extra_requisito={"g": {"tambem_fato": "c_ajudou"}})
    f = m["fatos"]["c_ajudou"][0]
    assert f["exige"] == ["c_poupado", "c_gentil"], f
    assert f["proibe"] == ["c_maltratado"] and f["tipo"] == "conversa" and f["onde"]


def test_origens_fecham_a_cadeia():
    extra = [_conv("y1", {"fato": "c_poupado"}, ["c_ajudou"]), _conv("y2", {}, ["c_poupado"])]
    m = montar_mini(convs_extra=extra, extra_requisito={"g": {"tambem_fato": "c_ajudou"}})
    assert "c_poupado" in m["fatos"] and m["fatos"]["c_poupado"][0]["exige"] == []


def test_origem_de_masmorra_herda_requisito_do_destino():
    grupo, destinos, cenas, mm, bib = _mini(extra_requisito={"g": {"tambem_fato": "fim_a"}})
    m = cb.montar_campanha(grupo, destinos, cenas, mm, bib)
    f = m["fatos"]["fim_a"][0]
    assert f["exige"] == ["ramo_a"] and f["onde"] == "A", f


def test_slide_tambem_puxa_a_origem():
    extra = [_conv("y1", {}, ["so_na_cena"])]
    m = montar_mini(convs_extra=extra,
                    outro_rota={"g": {"slides": [{"text": "x", "requisito": {"sem_fato": "so_na_cena"}}]}})
    assert "so_na_cena" in m["fatos"]


def test_origens_em_circulo_terminam():
    m = montar_mini(circulo=True, extra_requisito={"g": {"tambem_fato": "gira1"}})
    assert set(m["fatos"]) >= {"gira1", "gira2"}


def test_nomes_sao_preservados_e_limitados():
    base = {"id": "e", "nome": "E"}
    ok, res = cb.validar_grupos([dict(base, nomes={"c_x": "X", "!c_x": "nao X", "c_y": " ", "c_z": "z" * 90})])
    assert ok and res[0]["nomes"] == {"c_x": "X", "!c_x": "nao X", "c_z": "z" * 60}, res
    assert cb.validar_grupos([base])[1][0]["nomes"] == {}
    assert not cb.validar_grupos([dict(base, nomes=["x"])])[0]
    grupo, destinos, cenas, mm, bib = _mini()
    assert cb.montar_campanha(dict(grupo, nomes={"rumo": "Rumo"}), destinos, cenas, mm, bib)["nomes"] == {"rumo": "Rumo"}


def test_origem_leva_o_requisito_inteiro_e_segue_o_destino_exigido():
    extra = [_conv("y1", {"aventura_id": "a", "heroi_no_grupo": "mage"}, ["depois_de_a"])]
    m = montar_mini(convs_extra=extra, extra_requisito={"g": {"tambem_fato": "depois_de_a"}})
    f = m["fatos"]["depois_de_a"][0]
    assert f["requisito"] == {"aventura_id": "a", "heroi_no_grupo": "mage"}, f
    assert f["antes"] == ["ramo_a"] and "ramo_a" in m["fatos"], f


def test_marcadores_da_campanha_entram_mesmo_sem_cena_que_os_use():
    extra = [_conv("y1", {}, ["mini_ajudou"]), _conv("y2", {}, ["outra_coisa"])]
    m = montar_mini(convs_extra=extra)
    assert "mini_ajudou" in m["fatos"] and m["fatos"]["mini_ajudou"], sorted(m["fatos"])
    assert "outra_coisa" not in m["fatos"], sorted(m["fatos"])


if __name__ == "__main__":
    falhas = 0
    for nome, fn in sorted(globals().items()):
        if nome.startswith("test_") and callable(fn):
            try:
                fn()
                print("  ✅", nome)
            except Exception as exc:  # noqa: BLE001
                falhas += 1
                print("  ❌", nome, "->", type(exc).__name__, exc)
    print(f"{falhas} falha(s)")
    sys.exit(1 if falhas else 0)
