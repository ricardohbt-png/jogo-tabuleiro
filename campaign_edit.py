"""Livro da Campanha: o que pode ser gravado nos destinos e as versões anteriores.

Módulo puro. Só mexe nas histórias (abertura, encerramento, fim da rota), na ordem das
etapas de um destino e no tesouro e prêmio de cada etapa; o resto passa intocado.
"""
import copy
import datetime
import json
import os
import re

import tesouro

MAX_SLIDES = 20
MAX_TEXTO = 2000
MAX_VERSOES = 30
_PASTA_MIDIA = "assets/story/"
_VIDEO = (".mp4", ".webm")
_IMAGEM = (".png", ".jpg", ".jpeg", ".webp", ".gif")
_ID_RE = re.compile(r"(\d{8})-(\d{6})(?:-\d+)?__([a-z]+)")


# ── Alterações ──────────────────────────────────────────────────────────────
def _canonico(valor, limpar):
    """Forma comparável: texto puro e um slide só de texto são a mesma história."""
    v = limpar(valor)
    if isinstance(v, str):
        return {"slides": [{"text": v}]} if v else {"slides": []}
    return v


def _conferir(bloco, onde):
    """Motivo da recusa, ou None. Nada é cortado em silêncio."""
    if isinstance(bloco, str):
        return f"{onde}: texto com mais de {MAX_TEXTO} caracteres." if len(bloco) > MAX_TEXTO else None
    if not isinstance(bloco, dict) or not isinstance(bloco.get("slides", []), list):
        return f"{onde}: formato inválido."
    slides = bloco.get("slides", [])
    if len(slides) > MAX_SLIDES:
        return f"{onde}: máximo de {MAX_SLIDES} slides."
    for n, s in enumerate(slides, 1):
        if not isinstance(s, dict):
            return f"{onde}, slide {n}: formato inválido."
        texto = s.get("text") or ""
        if not isinstance(texto, str) or len(texto) > MAX_TEXTO:
            return f"{onde}, slide {n}: texto com mais de {MAX_TEXTO} caracteres."
        for campo in ("image", "video"):
            midia = s.get(campo)
            if midia and (not isinstance(midia, str) or not midia.startswith(_PASTA_MIDIA) or ".." in midia):
                return f"{onde}, slide {n}: o arquivo precisa estar em {_PASTA_MIDIA}"
        if s.get("video") and not s["video"].lower().endswith(_VIDEO):
            return f"{onde}, slide {n}: vídeo precisa ser mp4 ou webm."
        if not (texto.strip() or s.get("image") or s.get("video") or s.get("cinematica")):
            return f"{onde}, slide {n}: está vazio."
    return None


def _trocar(alvo, chave, novo, limpar, onde):
    """Grava `novo` em alvo[chave] só se o conteúdo mudou. Devolve o motivo da recusa."""
    antigo = alvo.get(chave, "")
    if novo == antigo:
        return None
    motivo = _conferir(novo, onde)          # antes de normalizar: normalizar corta e descarta
    if motivo:
        return motivo
    if _conferir(antigo, onde) is None and _canonico(novo, limpar) == _canonico(antigo, limpar):
        return None
    alvo[chave] = limpar(novo)
    return None


def _trocar_receita(etapa, chave, valor, catalogo):
    """Motivo da recusa, ou None. Vazio remove; igual ao que há não regrava."""
    nova = tesouro.normalizar_receita(valor)
    if nova == tesouro.normalizar_receita(etapa.get(chave)):
        return None          # já gravado: um item apagado depois não trava o resto
    ok, motivo = tesouro.validar_receita(valor, catalogo)
    if not ok:
        return motivo
    if nova is None:
        etapa.pop(chave, None)
    else:
        etapa[chave] = nova
    return None


def aplicar_alteracoes(destinos, alteracoes, limpar, catalogo=None):
    """(True, destinos novos) ou (False, motivo). Não modifica a entrada."""
    if not isinstance(alteracoes, dict):
        return False, "Alterações inválidas."
    novos = copy.deepcopy(destinos)
    for did, mudanca in alteracoes.items():
        destino = novos.get(did)
        if not destino or not isinstance(mudanca, dict):
            return False, f"Destino desconhecido: {did}."
        nome = destino.get("nome", did)
        etapas = mudanca.get("etapas")
        atuais = [{"file": e} if isinstance(e, str) else e for e in destino.get("dungeons") or []]
        por_arquivo = {e.get("file"): (e, original) for e, original in zip(atuais, destino.get("dungeons") or [])}
        if not isinstance(etapas, list) or not all(isinstance(e, dict) for e in etapas) \
                or sorted(str(e.get("file")) for e in etapas) != sorted(str(f) for f in por_arquivo):
            return False, f"{nome}: as masmorras mudaram desde a leitura; atualize."
        lista = []
        for n, etapa in enumerate(etapas, 1):
            atual, original = por_arquivo[etapa["file"]]
            editada = dict(atual)
            for chave, rotulo in (("intro", "abertura"), ("outro", "encerramento")):
                motivo = _trocar(editada, chave, etapa.get(chave, ""), limpar,
                                 f"{nome}, {rotulo} {n}")
                if motivo:
                    return False, motivo
            for chave, rotulo in (("tesouro", "tesouro"), ("premio", "prêmio")):
                if chave not in etapa:          # ausente mantém
                    continue
                motivo = _trocar_receita(editada, chave, etapa[chave], catalogo or {})
                if motivo:
                    return False, f"{nome}, {rotulo} {n}: {motivo}"
            lista.append(original if editada == atual else editada)
        destino["dungeons"] = lista
        motivo = _trocar(destino, "outro_rota", mudanca.get("outro_rota", ""), limpar, f"{nome}, fim da rota")
        if motivo:
            return False, motivo
    return True, novos


def listar_midia(pasta_story, texto_do_jogo, texto_das_versoes):
    """Imagens e vídeos de assets/story. `usada`: o jogo cita hoje; `antiga`: só
    uma versão anterior cita (restaurar precisaria do arquivo). Sem diferenciar
    maiúsculas: no Windows é o mesmo arquivo."""
    try:
        nomes = sorted(os.listdir(pasta_story), key=str.lower)
    except OSError:
        return []
    jogo, versoes = texto_do_jogo.lower(), texto_das_versoes.lower()
    saida = []
    for nome in nomes:
        ext = os.path.splitext(nome)[1].lower()
        if ext not in _IMAGEM and ext not in _VIDEO:
            continue
        caminho = _PASTA_MIDIA + nome
        usada = caminho.lower() in jogo
        saida.append({"caminho": caminho, "tipo": "video" if ext in _VIDEO else "imagem",
                      "usada": usada, "antiga": not usada and caminho.lower() in versoes})
    return saida


def restaurar_destinos(atuais, antigos, ids):
    """Devolve ao que eram só os destinos pedidos; os criados depois ficam."""
    novos = copy.deepcopy(atuais)
    for did in ids:
        if did in antigos:
            novos[did] = copy.deepcopy(antigos[did])
    return novos


# ── Versões ─────────────────────────────────────────────────────────────────
def _ordem(vid):
    dia, hora, _origem = _ID_RE.fullmatch(vid).groups()
    partes = vid.split("__")[0].split("-")
    return dia, hora, int(partes[2]) if len(partes) > 2 else 1


def _ids(pasta):
    try:
        nomes = os.listdir(pasta)
    except OSError:
        return []
    achados = [n[:-5] for n in nomes if n.endswith(".json") and _ID_RE.fullmatch(n[:-5])]
    return sorted(achados, key=_ordem)


def guardar_versao(pasta, origem, caminho_atual, agora=None):
    """Copia o arquivo atual antes de uma gravação. None se ainda não há arquivo."""
    try:
        with open(caminho_atual, "rb") as f:
            conteudo = f.read()
    except FileNotFoundError:
        return None
    os.makedirs(pasta, exist_ok=True)
    existentes = _ids(pasta)
    if existentes:                          # salvar recusado ou sem mudança não gasta o histórico
        with open(os.path.join(pasta, existentes[-1] + ".json"), "rb") as f:
            if f.read() == conteudo:
                return existentes[-1]
    agora = agora or datetime.datetime.now().strftime("%Y%m%d-%H%M%S")
    vid, n = f"{agora}__{origem}", 2
    while os.path.exists(os.path.join(pasta, vid + ".json")):
        vid, n = f"{agora}-{n:03d}__{origem}", n + 1
    with open(os.path.join(pasta, vid + ".json"), "wb") as f:
        f.write(conteudo)
    for velho in _ids(pasta)[:-MAX_VERSOES]:
        try:
            os.remove(os.path.join(pasta, velho + ".json"))
        except OSError:
            pass                            # arquivo preso não impede o salvamento
    return vid


def ler_versao(pasta, versao_id):
    if not isinstance(versao_id, str) or not _ID_RE.fullmatch(versao_id):
        return None
    try:
        with open(os.path.join(pasta, versao_id + ".json"), "r", encoding="utf-8") as f:
            dados = json.load(f)
    except (OSError, ValueError):
        return None
    return dados if isinstance(dados, dict) else None


def listar_versoes(pasta, destinos_atuais):
    """[{id, quando, origem, mudados}], da mais nova para a mais antiga."""
    saida = []
    for vid in reversed(_ids(pasta)):
        dados = ler_versao(pasta, vid)
        if dados is None:
            continue
        dia, hora, origem = _ID_RE.fullmatch(vid).groups()
        saida.append({"id": vid, "origem": origem,
                      "quando": f"{dia[:4]}-{dia[4:6]}-{dia[6:]} {hora[:2]}:{hora[2:4]}:{hora[4:]}",
                      "mudados": sorted(k for k in set(dados) | set(destinos_atuais)
                                        if dados.get(k) != destinos_atuais.get(k))})
    return saida
