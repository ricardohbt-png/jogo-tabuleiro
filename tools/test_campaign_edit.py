"""Livro da Campanha, etapa 2: regras de gravação e versões (campaign_edit.py).

Roda da raiz: python -X utf8 tools/test_campaign_edit.py
"""
import asyncio
import atexit
import copy
import json
import os
import shutil
import sys
import tempfile

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, RAIZ)

import campaign_edit as E  # noqa: E402

_TMP = tempfile.mkdtemp()
atexit.register(shutil.rmtree, _TMP, True)


def limpar(valor):
    import server
    return server._clean_story_field(valor)


def img(n):
    return f"assets/story/{n}.png"


def destinos():
    return {
        "d": {"id": "d", "nome": "D", "fome": 3, "dungeons": [
            {"file": "a.json", "encadear": True, "intro": "Era uma vez.", "outro": ""},
            {"file": "b.json", "encadear": False, "outro": "",
             "intro": {"audio": "assets/story/m.mp3", "slides": [
                 {"text": "um", "image": img("um"), "fit": "cover"}, {"text": "dois"}]}}]},
        "z": {"id": "z", "nome": "Z", "dungeons": [], "outro_rota": "Fim."},
    }


def mudanca(ordem=None, **blocos):
    """A etapas do destino "d" como o cliente as manda; blocos: b_intro=..., a_outro=..."""
    base = {s["file"]: {"file": s["file"], "intro": copy.deepcopy(s.get("intro", "")),
                        "outro": copy.deepcopy(s.get("outro", ""))}
            for s in destinos()["d"]["dungeons"]}
    rota = blocos.pop("rota", "")
    for chave, valor in blocos.items():
        arquivo, bloco = chave.split("_", 1)
        base[arquivo + ".json"][bloco] = valor
    return {"etapas": [base[f] for f in (ordem or ["a.json", "b.json"])], "outro_rota": rota}


def aplicar(alt):
    return E.aplicar_alteracoes(destinos(), alt, limpar)


def test_reordenar_etapas_leva_os_campos():
    ok, novo = aplicar({"d": mudanca(ordem=["b.json", "a.json"])})
    assert ok, novo
    etapas = novo["d"]["dungeons"]
    assert [s["file"] for s in etapas] == ["b.json", "a.json"]
    assert etapas[1]["encadear"] is True and etapas[1]["intro"] == "Era uma vez."
    assert novo["z"] == destinos()["z"] and novo["d"]["fome"] == 3


def test_sem_mudanca_fica_identico():
    ok, novo = aplicar({"d": mudanca()})
    assert ok and novo == destinos(), novo
    ok, novo = aplicar({"d": mudanca(a_intro={"slides": [{"text": "Era uma vez."}]})})
    assert ok and novo == destinos(), "texto puro e um slide só de texto são o mesmo"


def test_editar_um_slide_conserva_o_audio():
    bloco = {"audio": "assets/story/m.mp3", "slides": [{"text": "dois"}, {"text": "um", "image": img("um")}]}
    ok, novo = aplicar({"d": mudanca(b_intro=bloco, rota="Acabou.")})
    assert ok, novo
    intro = novo["d"]["dungeons"][1]["intro"]
    assert intro["audio"] == "assets/story/m.mp3" and intro["slides"][0] == {"text": "dois"}
    assert novo["d"]["outro_rota"] == "Acabou."


def test_recusas():
    ruins = {
        "destino": {"nada": mudanca()},
        "etapa trocada": {"d": {"etapas": [{"file": "x.json"}], "outro_rota": ""}},
        "etapa a menos": {"d": mudanca(ordem=["a.json"])},
        "slide vazio": {"d": mudanca(a_intro={"slides": [{"text": "  "}]})},
        "21 slides": {"d": mudanca(a_intro={"slides": [{"text": str(i)} for i in range(21)]})},
        "texto longo": {"d": mudanca(a_intro={"slides": [{"text": "x" * 2001}]})},
        "fora da pasta": {"d": mudanca(a_intro={"slides": [{"image": "assets/itens/x.png"}]})},
        "video invalido": {"d": mudanca(a_intro={"slides": [{"video": "assets/story/x.exe"}]})},
        "formato": {"d": {"etapas": "x"}},
    }
    for nome, alt in ruins.items():
        ok, motivo = aplicar(alt)
        assert not ok and isinstance(motivo, str) and motivo, (nome, motivo)


def test_versoes_ida_e_volta_e_teto():
    pasta = os.path.join(_TMP, "v")
    atual = os.path.join(_TMP, "wa.json")
    assert E.guardar_versao(pasta, "livro", atual) is None, "sem arquivo não há versão"
    with open(atual, "w", encoding="utf-8") as f:
        json.dump(destinos(), f)
    ids = []
    for i in range(31):
        conteudo = destinos(); conteudo["d"]["fome"] = i
        with open(atual, "w", encoding="utf-8") as f:
            json.dump(conteudo, f)
        ids.append(E.guardar_versao(pasta, "livro", atual, agora=f"20261229-1200{i:02d}"))
    with open(atual, "w", encoding="utf-8") as f:
        json.dump(destinos(), f)
    E.guardar_versao(pasta, "livro", atual, agora="20261229-120031")
    ids.append("20261229-120031__livro"); ids.pop(0)
    assert len(set(ids)) == 31
    agora = destinos(); agora["d"]["nome"] = "Outro"
    lista = E.listar_versoes(pasta, agora)
    assert len(lista) == 30 and lista[0]["id"] == ids[-1] and lista[0]["mudados"] == ["d"], lista[0]
    assert lista[0]["origem"] == "livro" and lista[0]["quando"].startswith("2026-12-29")
    assert E.ler_versao(pasta, ids[-1]) == destinos()
    assert E.ler_versao(pasta, "../wa") is None and E.ler_versao(pasta, ids[0]) is None


def _vinte():
    d = destinos()
    d["d"]["dungeons"][0]["outro"] = {"slides": [{"text": str(i)} for i in range(20)]}
    return d


def test_slide_a_mais_em_bloco_cheio_e_recusado():
    cheio = {"slides": [{"text": str(i)} for i in range(21)]}
    ok, motivo = E.aplicar_alteracoes(_vinte(), {"d": mudanca(a_intro="", a_outro=cheio)}, limpar)
    assert not ok and "20" in motivo, (ok, motivo)


def test_slide_vazio_como_unica_mudanca_e_recusado():
    ok, motivo = aplicar({"d": mudanca(a_intro={"slides": [{"text": "Era uma vez."}, {"text": ""}]})})
    assert not ok and "vazio" in motivo, (ok, motivo)


def test_antigo_acima_do_limite():
    d = destinos()
    d["d"]["dungeons"][0]["outro"] = {"slides": [{"text": str(i)} for i in range(21)]}
    igual = mudanca(a_outro=copy.deepcopy(d["d"]["dungeons"][0]["outro"]), rota="x")
    ok, novo = E.aplicar_alteracoes(d, {"d": igual}, limpar)
    assert ok and novo["d"]["dungeons"][0]["outro"] == d["d"]["dungeons"][0]["outro"], "intocado passa"
    menor = {"slides": [{"text": str(i)} for i in range(20)]}
    ok, novo = E.aplicar_alteracoes(d, {"d": mudanca(a_outro=menor)}, limpar)
    assert ok and len(novo["d"]["dungeons"][0]["outro"]["slides"]) == 20, "apagar o 21º vale"


def test_bloco_so_com_musica_conserva_a_musica():
    bloco = {"slides": [], "audio": "assets/story/m.mp3"}
    ok, novo = aplicar({"d": mudanca(b_intro=bloco)})
    assert ok and novo["d"]["dungeons"][1]["intro"] == bloco, novo
    assert limpar(bloco) == bloco, "o Mapa do Mundo também não pode tirar a música"


def test_versoes_no_mesmo_segundo_e_repetidas():
    pasta = os.path.join(_TMP, "s")
    atual = os.path.join(_TMP, "wb.json")
    ids = []
    for i in range(3):
        with open(atual, "w", encoding="utf-8") as f:
            json.dump({"d": {"n": i}}, f)
        ids.append(E.guardar_versao(pasta, "livro", atual, agora="20261229-120000"))
    assert [v["id"] for v in E.listar_versoes(pasta, {})] == ids[::-1]
    assert E.guardar_versao(pasta, "mapa", atual, agora="20261229-130000") == ids[-1], "nada mudou, nada novo"


def test_restaurar_so_os_pedidos():
    antigos = destinos()
    atuais = destinos()
    atuais["d"]["nome"] = "Mudado"
    atuais["z"]["nome"] = "Tambem mudado"
    atuais["novo"] = {"id": "novo"}
    r = E.restaurar_destinos(atuais, antigos, ["d", "novo"])
    assert r["d"]["nome"] == "D" and r["z"]["nome"] == "Tambem mudado" and r["novo"] == {"id": "novo"}
    del atuais["z"]
    assert E.restaurar_destinos(atuais, antigos, ["z"])["z"] == antigos["z"]
    r["d"]["nome"] = "x"
    assert antigos["d"]["nome"] == "D", "a versão lida não pode ser alterada"


def test_listar_midia():
    pasta = os.path.join(_TMP, "story")
    os.makedirs(pasta, exist_ok=True)
    for nome in ("b.png", "A cidade.webp", "cena.mp4", "musica.mp3", ".gitkeep", "solta.jpg", "velha.png"):
        open(os.path.join(pasta, nome), "w").close()
    jogo = '{"x": "assets/story/b.png", "y": "assets/story/a CIDADE.webp"}'
    lista = E.listar_midia(pasta, jogo, '"assets/story/velha.png" "assets/story/b.png"')
    assert [m["caminho"] for m in lista] == ["assets/story/A cidade.webp", "assets/story/b.png",
        "assets/story/cena.mp4", "assets/story/solta.jpg", "assets/story/velha.png"], lista
    por = {m["caminho"].split("/")[-1]: m for m in lista}
    assert por["cena.mp4"]["tipo"] == "video" and por["b.png"]["tipo"] == "imagem"
    assert por["b.png"]["usada"] and not por["b.png"]["antiga"]
    assert por["A cidade.webp"]["usada"], "no Windows a caixa da letra não importa"
    assert not por["solta.jpg"]["usada"] and not por["solta.jpg"]["antiga"]
    assert not por["velha.png"]["usada"] and por["velha.png"]["antiga"]
    assert E.listar_midia(os.path.join(_TMP, "nao_existe"), "", "") == []


def test_servidor_lista_midia_de_verdade():
    import server as S
    assert "list_story_media" not in S.HANDLERS_ESCRITA
    lista = S._midia_de_historia()
    cenas = open(os.path.join(RAIZ, "city_scenes.json"), encoding="utf-8").read()
    assert lista and all(m["usada"] for m in lista if m["caminho"] in cenas)


def test_servidor_versoes_contam_e_arquivo_ilegivel_falha():
    S = _servidor_em_pasta_temporaria()
    alvo = S._midia_de_historia()
    livre = next(m["caminho"] for m in alvo if not m["usada"])
    os.makedirs(S.VERSOES_DIR, exist_ok=True)
    with open(os.path.join(S.VERSOES_DIR, "20261229-120000__livro.json"), "w", encoding="utf-8") as f:
        json.dump({"d": {"outro_rota": {"slides": [{"image": livre}]}}}, f)
    assert next(m for m in S._midia_de_historia() if m["caminho"] == livre)["antiga"]
    with open(S.WORLD_ADVENTURES_FILE, "wb") as f:
        f.write(b"\xff\xfe lixo")
    try:
        S._midia_de_historia()
    except (OSError, ValueError):
        return
    raise AssertionError("arquivo ilegível não pode virar 'sem uso'")


def _servidor_em_pasta_temporaria():
    import server as S
    d = tempfile.mkdtemp(dir=_TMP)
    S.WORLD_ADVENTURES_FILE = os.path.join(d, "wa.json")
    S.VERSOES_DIR = os.path.join(d, "versoes")
    S.WORLD_ADVENTURES = destinos()
    S._save_world_adventures()
    return S


def _arquivo(S):
    with open(S.WORLD_ADVENTURES_FILE, encoding="utf-8") as f:
        return json.load(f)


def _versao(S):
    return S.campaign_book.versao_grupos(S.WORLD_ADVENTURES_FILE)


def test_servidor_versao_velha_nao_grava():
    S = _servidor_em_pasta_temporaria()
    ok, motivo = S._salvar_conteudo_campanha({"d": mudanca(rota="x")}, "velha")
    assert not ok and motivo and _arquivo(S) == destinos() and not os.path.exists(S.VERSOES_DIR)


def test_servidor_salva_so_o_destino_e_guarda_versao():
    S = _servidor_em_pasta_temporaria()
    ok, motivo = S._salvar_conteudo_campanha({"d": mudanca(rota="Acabou.")}, _versao(S))
    assert ok, motivo
    esperado = destinos(); esperado["d"]["outro_rota"] = "Acabou."
    assert _arquivo(S) == esperado and S.WORLD_ADVENTURES == esperado
    assert len(S.campaign_edit.listar_versoes(S.VERSOES_DIR, esperado)) == 1
    ok, _ = S._salvar_conteudo_campanha({"d": mudanca(rota="Acabou.")}, _versao(S))
    assert ok and len(S.campaign_edit.listar_versoes(S.VERSOES_DIR, esperado)) == 1, "sem mudança, sem versão"


def test_servidor_conserva_edicao_feita_fora():
    S = _servidor_em_pasta_temporaria()
    fora = destinos(); fora["z"]["nome"] = "Editado por fora"
    with open(S.WORLD_ADVENTURES_FILE, "w", encoding="utf-8") as f:
        json.dump(fora, f)
    ok, motivo = S._salvar_conteudo_campanha({"d": mudanca(rota="y")}, _versao(S))
    assert ok, motivo
    assert _arquivo(S)["z"]["nome"] == "Editado por fora"


def test_servidor_restaurar():
    S = _servidor_em_pasta_temporaria()
    assert S._salvar_conteudo_campanha({"d": mudanca(rota="1")}, _versao(S))[0]
    vid = S.campaign_edit.listar_versoes(S.VERSOES_DIR, {})[0]["id"]
    ok, motivo = S._restaurar_versao_campanha(vid, ["d"], _versao(S))
    assert ok, motivo
    assert _arquivo(S) == destinos()
    assert len(S.campaign_edit.listar_versoes(S.VERSOES_DIR, {})) == 2, "o estado anterior também vira versão"
    assert not S._restaurar_versao_campanha("x", ["d"], _versao(S))[0]


def test_servidor_arquivo_ilegivel_nao_grava():
    S = _servidor_em_pasta_temporaria()
    assert S._salvar_conteudo_campanha({"d": mudanca(rota="1")}, _versao(S))[0]
    vid = S.campaign_edit.listar_versoes(S.VERSOES_DIR, {})[0]["id"]
    with open(S.WORLD_ADVENTURES_FILE, "w", encoding="utf-8") as f:
        f.write("<<<<<<< conflito")
    for ok, motivo in (S._restaurar_versao_campanha(vid, ["d"], _versao(S)),
                       S._salvar_conteudo_campanha({"d": mudanca(rota="2")}, _versao(S))):
        assert not ok and "ilegível" in motivo, (ok, motivo)
    with open(S.WORLD_ADVENTURES_FILE, encoding="utf-8") as f:
        assert f.read() == "<<<<<<< conflito"
    assert S._world_adventures_editor_payload()["versao"] != _versao(S), "o mapa não pode gravar por cima"


def test_mapa_le_o_arquivo():
    S = _servidor_em_pasta_temporaria()
    fora = destinos(); fora["z"]["nome"] = "Por fora"
    with open(S.WORLD_ADVENTURES_FILE, "w", encoding="utf-8") as f:
        json.dump(fora, f)
    nomes = [a["nome"] for a in S._world_adventures_editor_payload()["adventures"]]
    assert "Por fora" in nomes, nomes


def test_payload_do_livro_tem_historias_cruas():
    S = _servidor_em_pasta_temporaria()
    p = S._livro_campanha_payload()
    assert p["versao_mundo"] == _versao(S)
    assert p["historias"]["d"]["etapas"][0]["intro"] == "Era uma vez."
    assert p["historias"]["z"]["outro_rota"] == "Fim."
    assert S._world_adventures_editor_payload()["versao"] == _versao(S)


def test_tesouro_e_premio_da_etapa():
    cat = {"x": {}}
    alt = mudanca()
    alt["etapas"][0].update(tesouro={"moedas": 5}, premio={"fixos": [{"id": "x"}]})
    ok, novo = E.aplicar_alteracoes(destinos(), {"d": alt}, limpar, cat)
    assert ok, novo
    etapa = novo["d"]["dungeons"][0]
    assert etapa["tesouro"]["moedas"] == 5 and etapa["premio"]["fixos"][0]["id"] == "x", etapa
    assert novo["d"]["dungeons"][1] == destinos()["d"]["dungeons"][1]

    ok, igual = E.aplicar_alteracoes(novo, {"d": mudanca()}, limpar, cat)   # chave ausente mantém
    assert ok and igual == novo, igual
    alt = mudanca()
    alt["etapas"][0].update(tesouro=None, premio={"achados": 0})            # None ou vazio remove
    ok, sem = E.aplicar_alteracoes(novo, {"d": alt}, limpar, cat)
    assert ok and "tesouro" not in sem["d"]["dungeons"][0] and "premio" not in sem["d"]["dungeons"][0], sem


def test_receita_ruim_recusa_o_save_inteiro():
    alt = mudanca(rota="Novo fim.")
    alt["etapas"][1]["premio"] = {"fixos": [{"id": "nao_existe"}]}
    ok, motivo = E.aplicar_alteracoes(destinos(), {"d": alt}, limpar, {})
    assert not ok and "D" in motivo, motivo


def test_item_apagado_ja_gravado_nao_trava_a_edicao():
    atual = destinos()
    premio = {"fixos": [{"id": "sumiu", "escondido": False}], "achados": 0, "moedas": 0,
              "categorias": ["magicos", "pocoes", "comida", "equipamento"], "generosidade": "normal"}
    atual["d"]["dungeons"][0]["premio"] = premio
    alt = mudanca(rota="Novo fim.")
    alt["etapas"][0].update(tesouro=None, premio=premio)
    ok, novo = E.aplicar_alteracoes(atual, {"d": alt}, limpar, {})
    assert ok and novo["d"]["dungeons"][0]["premio"] == premio, novo


def test_mensagens_de_gravacao_protegidas():
    import server as S
    assert {"save_campaign_content", "restore_campaign_version"} <= S.HANDLERS_ESCRITA
    assert "load_campaign_versions" not in S.HANDLERS_ESCRITA


if __name__ == "__main__":
    falhas = 0
    for nome, fn in list(globals().items()):
        if nome.startswith("test_") and callable(fn):
            try:
                fn()
                print("  ✅", nome)
            except Exception as exc:  # noqa: BLE001
                falhas += 1
                print("  ❌", nome, "->", type(exc).__name__, str(exc)[:300])
    print(f"{falhas} falha(s)")
    sys.exit(1 if falhas else 0)
