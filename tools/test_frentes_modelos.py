"""Frente dos modelos 3D: tabela src/frentesModelos.js e mensagens do editor.

Roda da raiz: python -X utf8 tools/test_frentes_modelos.py
"""
import asyncio, contextlib, io, json, os, re, shutil, sys, tempfile

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, RAIZ)
os.chdir(RAIZ)
with contextlib.redirect_stdout(io.StringIO()):
    import server as S

OK = FALHA = 0


def check(nome, cond, detalhe=""):
    global OK, FALHA
    if cond:
        OK += 1
        print(f"  ✅ {nome}")
    else:
        FALHA += 1
        print(f"  ❌ {nome} {detalhe}")


def modelos_em_uso():
    """Todo .glb de criatura que o jogo pode carregar: o mapa do cliente, os
    `model3d` das fichas e os modelos dos prisioneiros."""
    usados = set()
    src = open("game.js", encoding="utf-8").read()
    ini = src.index("const _MONSTER_GLB_MODELS = Object.freeze(")
    fim = src.index("});", ini)
    usados |= set(re.findall(r"'(assets/[^']+\.glb)'", src[ini:fim]))
    for d in S.MONSTER_DEFS:
        if d.get("model3d"):
            usados.add(d["model3d"])
    pasta = os.path.join("assets", "models3d", "prisioneiros")
    usados |= {f"assets/models3d/prisioneiros/{n}" for n in os.listdir(pasta) if n.endswith(".glb")}
    return usados


print("[1] a tabela cobre todo modelo em uso")
tabela = S.carregar_frentes_modelos()
check("a tabela carrega", len(tabela) > 50, str(len(tabela)))
faltando = sorted(m for m in modelos_em_uso() if m not in tabela)
check("todo modelo usado tem frente definida", not faltando,
      "faltam: " + ", ".join(faltando) + " (defina em tools/frentes.html)")
check("todo valor é 0, 90, 180 ou 270", all(v in S.FRENTES_GRAUS for v in tabela.values()))
check("toda chave aponta para um .glb que existe",
      all(S._arquivo_frente_valido(k) == k for k in tabela), "")

print("[2] validação da gravação")
check("recusa caminho fora de assets", S._arquivo_frente_valido("server.py") is None)
check("recusa subida de pasta", S._arquivo_frente_valido("assets/../server.py") is None)
check("recusa arquivo que não é .glb", S._arquivo_frente_valido("assets/models3d/monstros/") is None)
check("recusa .glb inexistente", S._arquivo_frente_valido("assets/models3d/monstros/nao_existe.glb") is None)
check("recusa tipo errado", S._arquivo_frente_valido(42) is None)
qualquer = next(iter(sorted(tabela)))
check("aceita barra invertida e query", S._arquivo_frente_valido(qualquer.replace("/", "\\") + "?v=1") == qualquer)

tmp = tempfile.mkdtemp()
original = S.FRENTES_MODELOS_JS
try:
    S.FRENTES_MODELOS_JS = os.path.join(tmp, "frentesModelos.js")
    shutil.copy(original, S.FRENTES_MODELOS_JS)
    for ruim in (45, 90.0, True, "90", None):
        ok, _ = S._salvar_frente_modelo(qualquer, ruim)
        check(f"recusa giro {ruim!r}", ok is False)
    ok, _ = S._salvar_frente_modelo("server.py", 90)
    check("recusa arquivo inválido ao salvar", ok is False)
    antes = S.carregar_frentes_modelos()[qualquer]
    novo = (antes + 180) % 360
    ok, rel = S._salvar_frente_modelo(qualquer, novo)
    check("salva um giro válido", ok is True and rel == qualquer)
    depois = S.carregar_frentes_modelos()
    check("o giro salvo volta ao recarregar", depois[qualquer] == novo)
    check("os outros modelos ficam como estavam",
          all(depois[k] == v for k, v in tabela.items() if k != qualquer))
    texto = open(S.FRENTES_MODELOS_JS, encoding="utf-8").read()
    check("o arquivo continua sendo um script com window.FRENTES_MODELOS",
          "window.FRENTES_MODELOS = {" in texto and texto.rstrip().endswith("};"))

    print("[3] mensagens do editor")
    lst = S._listar_modelos_frente()
    check("a lista traz os modelos das pastas", any(m["arquivo"] == qualquer for m in lst))
    check("a lista diz quem usa cada modelo",
          any(m["usado_por"] for m in lst))
    por_arq = {m["arquivo"]: m for m in lst}
    lobo = por_arq.get("assets/models3d/monstros/lobo.glb", {})
    check("tipos lista a ficha cujo modelo principal é o arquivo", "lobo_cinzento" in lobo.get("tipos", []), str(lobo))
    variante = por_arq.get("assets/models3d/monstros/goblinCombatente_maca_sem_escudo.glb", {})
    check("variante por equipamento não vira o modelo principal da ficha",
          "goblin_combatente" not in variante.get("tipos", []) and variante.get("usado_por"), str(variante))
    check("save_model_front fica bloqueado no modo público",
          "save_model_front" in S.HANDLERS_ESCRITA)
    check("list_model_fronts só lê (fica liberado)", "list_model_fronts" not in S.HANDLERS_ESCRITA)

    class FakeWS:
        def __init__(self, msgs):
            self.entrada = [json.dumps(m) for m in msgs]
            self.saida = []
            self.remote_address = ("127.0.0.1", 1)
            self.request_headers = {}

        def __aiter__(self):
            return self

        async def __anext__(self):
            if not self.entrada:
                raise StopAsyncIteration
            return self.entrada.pop(0)

        async def send(self, texto):
            self.saida.append(json.loads(texto))

    async def rodar():
        ws = FakeWS([{"type": "list_model_fronts"},
                     {"type": "save_model_front", "arquivo": qualquer, "graus": antes},
                     {"type": "save_model_front", "arquivo": "../server.py", "graus": 90}])
        await S.handler(ws)
        return ws.saida
    saida = asyncio.run(rodar())
    tipos = [m.get("type") for m in saida]
    check("o servidor responde a lista", "model_fronts" in tipos, str(tipos))
    salvos = [m for m in saida if m.get("type") == "model_front_saved"]
    check("o servidor confirma o salvamento válido", len(salvos) == 2 and salvos[0]["ok"] is True)
    check("o servidor recusa o inválido", len(salvos) == 2 and salvos[1]["ok"] is False and salvos[1].get("error"))
    check("o giro voltou ao original", S.carregar_frentes_modelos()[qualquer] == antes)
finally:
    S.FRENTES_MODELOS_JS = original
    shutil.rmtree(tmp, ignore_errors=True)

print(f"\n=== {OK} passaram, {FALHA} falharam ===")
sys.exit(1 if FALHA else 0)
