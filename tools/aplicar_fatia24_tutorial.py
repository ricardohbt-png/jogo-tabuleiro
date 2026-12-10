"""Fatia 24 do tutorial: o Bardo aprende o Conhecimento das Lendas (clique direito mostra a ficha).

Uso (da raiz): python tools/aplicar_fatia24_tutorial.py
Cirúrgico e idempotente: acrescenta um `boneco_palha` (fraco a fogo) na sala 43 e a lição
`treino_lendas` logo depois de `treino_provocar`, empurrando em +1 a ordem das lições seguintes do
Bardo (a ponte `volta_bard`). Roda também no fim de `aplicar_tutorial_missao.aplicar`, então o
pipeline completo (`configurar_tutorial_salas.py`) não a desfaz.
"""
import json
import sys
from copy import deepcopy
from pathlib import Path

RAIZ = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(Path(__file__).resolve().parent))
JSON_CAMPO = RAIZ / "dungeons" / "campo_de_treinamento.json"

LICAO = "treino_lendas"
ANTERIOR = "treino_provocar"
SALA = 43
# Canto sudeste da sala 43: fora das linhas do baú [10,22] e do boneco [12,24] e longe da porta [15,23].
PALHA = {"type": "boneco_palha", "pos": [13, 26], "room_id": SALA, "boss": False, "target": False,
         "source_id": "mob_bardo_palha"}
MESTRE = {"nome": "Mestre de Armas", "emoji": "🎓", "retrato": "assets/portraits/mestre_de_armas.png"}
FALA = {
    "id": LICAO, "pos": [10, 23],
    "falante": dict(MESTRE),
    "texto": ("Um bardo conhece as lendas de toda criatura. Enquanto você estiver vivo na masmorra, o grupo "
              "pode clicar com o botão direito num inimigo e ler a ficha completa dele, fraquezas incluídas. "
              "Experimente no boneco de palha."),
    "trigger": {"tipo": "sala"},
    "classe": "bard",
    "sala_exclusiva": True,
    "tarefa": {"tipo": "inspecionar_monstro", "vezes": 1,
               "texto_curto": "Clique com o botão direito no boneco de palha",
               "alvo": "boneco_palha"},
}


def _bard(falas):
    return [f for f in falas if f.get("classe") == "bard" and f.get("ordem") is not None]


def aplicar(d):
    monstros = d.setdefault("monsters", [])
    if not any(m.get("source_id") == PALHA["source_id"] for m in monstros):
        # Logo depois do boneco da sala 43: a posição na lista não muda se outra fatia reordenar o fim dela.
        ultimo = max((i for i, m in enumerate(monstros) if m.get("room_id") == SALA), default=len(monstros) - 1)
        monstros.insert(ultimo + 1, deepcopy(PALHA))
    falas = d.setdefault("falas", [])
    anterior = next((f for f in falas if f.get("id") == ANTERIOR), None)
    if anterior is None:
        return d
    base = anterior["ordem"]
    atual = next((f for f in falas if f.get("id") == LICAO), None)
    ja_ordenada = (atual is not None and atual.get("ordem") == base + 1 and not any(
        f is not atual and f.get("ordem") == base + 1 for f in _bard(falas)))
    nova = deepcopy(FALA)
    if atual is not None and atual.get("guia"):
        nova["guia"] = deepcopy(atual["guia"])   # o guia é gravado por gerar_guia_comum.aplicar_guia
    if ja_ordenada:
        nova["ordem"] = base + 1
        falas[falas.index(atual)] = nova
        return d
    if atual is not None:
        falas.remove(atual)
    for f in _bard(falas):
        if f["ordem"] > base:
            f["ordem"] += 1
    nova["ordem"] = base + 1
    falas.insert(falas.index(anterior) + 1, nova)
    return d


def main():
    from gerar_guia_comum import aplicar_guia, render_lang, LANG_JS
    d = json.loads(JSON_CAMPO.read_text(encoding="utf-8"))
    aplicar(d)
    aplicar_guia(d)
    LANG_JS.write_text(render_lang(), encoding="utf-8", newline="\n")
    JSON_CAMPO.write_text(json.dumps(d, ensure_ascii=False, indent=2), encoding="utf-8", newline="\n")
    print("ok")


if __name__ == "__main__":
    main()
