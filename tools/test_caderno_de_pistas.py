"""Caderno de pistas: o que fazer agora e o que o grupo já ouviu.
Roda da raiz: python -X utf8 tools/test_caderno_de_pistas.py"""
import asyncio, os, sys
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import server as S
from server import GameRoom, make_player

PASS = 0; FAIL = 0
def check(name, cond, extra=""):
    global PASS, FAIL
    if cond: PASS += 1; print(f"  ✅ {name}")
    else:    FAIL += 1; print(f"  ❌ {name} {extra}")


def conv(cid, fato="", requisito=None, uma_vez=True, **extra):
    return {"id": cid, "texto": "fala " + cid, "requisito": requisito or {},
            "efeito": {"renome": 0, "fato": fato, "item_id": ""}, "uma_vez": uma_vez, **extra}

def cena(*slots):
    return {"nome": "Taverna", "slots": [{"id": i, "name": i.title(),
                                          "conversations": S._clean_scene_conversations(cs)}
                                         for i, cs in slots]}

A = list(S.WORLD_LOCATIONS)[0]
S.CITY_SCENES.clear(); S.CITY_MAP_POINTS.clear(); S.WORLD_ADVENTURES.clear()
S.CITY_SCENES[A] = {"taverna": cena(
    ("barman", [conv("gancho", "f_vau", anotacao="Caravanas somem."), conv("papo")]),
    ("velho",  [conv("repete", "f_elo", uma_vez=False)]),
    ("bardo",  [conv("depois", "f_fim", {"fato": "f_elo"})]))}
S.CITY_MAP_POINTS[A] = {"taverna": {"scene": "taverna"}}
S.WORLD_ADVENTURES.update({
    "vau": {"id": "vau", "nome": "Emboscada no Vau", "requisito": {"fato": "f_vau"},
            "oculto_ate_liberar": True, "dungeons": ["x.json"]},
    "fim": {"id": "fim", "nome": "Fim", "requisito": {"fato": "f_fim"},
            "oculto_ate_liberar": True, "dungeons": ["x.json"]}})


def sala():
    r = GameRoom("T"); enviados = []
    async def noop(*a, **k): pass
    async def cap(pid, msg, *a, **k): enviados.append(msg)
    r.gm_say = noop; r.broadcast = noop; r.push_state_or_city = noop; r.send_to = cap
    r.phase = "city"; r.world_location = A
    r.players = {"p": make_player("p", "Ana", "warrior", 0)}
    return r, enviados


async def abrir(r, enviados):
    enviados.clear()
    await r.handle_abrir_caderno("p")
    return next((m for m in enviados if m.get("type") == "caderno_estado"), None)


async def main():
    r, env = sala()
    m = await abrir(r, env)
    check("no começo nada foi ouvido", m["ouvido"] == [] and m["destinos"] == [], m)
    check("a seguir aponta lugar e personagem",
          [(x["local"], x["personagem"]) for x in m["a_seguir"]] == [("Taverna", "Barman"), ("Taverna", "Velho")], m["a_seguir"])
    check("a seguir não entrega a fala", "fala" not in str(m["a_seguir"]))

    await r.handle_scene_npc("p", "taverna", "barman", "gancho")
    await r.handle_scene_npc("p", "taverna", "barman", "papo")
    await r.handle_scene_npc("p", "taverna", "velho", "repete")
    await r.handle_scene_npc("p", "taverna", "velho", "repete")
    m = await abrir(r, env)
    check("ouvido: da mais recente para a mais antiga, sem repetir nem conversa fiada",
          [x["texto"] for x in m["ouvido"]] == ["fala repete", "Caravanas somem."], m["ouvido"])
    check("destino liberado aparece", m["destinos"] == ["Emboscada no Vau"], m["destinos"])
    check("conversa ainda não feita não vai no envio", "fala depois" not in str(m))

    r.world_adventure_progress["vau"] = 1
    m = await abrir(r, env)
    check("destino concluído sai da lista e marca ✓",
          m["destinos"] == [] and [x["feito"] for x in m["ouvido"]] == [False, True], m)

    antigo, env2 = sala()
    antigo.fatos = {"f_vau", "f_elo"}
    antigo.scene_conversations_done = {f"{A}:taverna:barman:gancho", f"{A}:taverna:barman:papo"}
    m = await abrir(antigo, env2)
    check("jogo antigo é reconstruído",
          sorted(x["texto"] for x in m["ouvido"]) == ["Caravanas somem.", "fala repete"], m["ouvido"])

    r.phase = "playing"
    check("fora da cidade não envia", await abrir(r, env) is None)

    check("o registro é salvo com o jogo",
          "caderno_pistas" in S.CAMPOS_DO_PONTO and S.FOTO_SALA_CATEGORIAS.get("caderno_pistas") == "jogo_salvo")
    longa = S._clean_scene_conversations([conv("a", anotacao="x" * 400)])[0]
    check("anotação é limitada a 300", len(longa["anotacao"]) == 300)
    cenas = sala()[0]._cenas_payload()
    check("a anotação não viaja com a cena",
          not any("anotacao" in c for s in cenas["taverna"]["slots"] for c in s["conversations"]))

asyncio.run(main())
print(f"\n{PASS} passaram, {FAIL} falharam"); sys.exit(1 if FAIL else 0)
