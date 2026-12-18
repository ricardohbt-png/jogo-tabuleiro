"""Rumores ao chegar à cidade. Roda da raiz: python -X utf8 tools/test_rumores.py"""
import asyncio, os, sys
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import server as S
from server import GameRoom, make_player

PASS = 0; FAIL = 0
def check(name, cond, extra=""):
    global PASS, FAIL
    if cond: PASS += 1; print(f"  ✅ {name}")
    else:    FAIL += 1; print(f"  ❌ {name} {extra}")


def conv(cid, rumor="", requisito=None, **extra):
    return {"id": cid, "texto": "fala " + cid, "requisito": requisito or {},
            "efeito": {"renome": 0, "fato": "", "item_id": ""}, "uma_vez": True, "rumor": rumor, **extra}

def cena(*convs):
    return {"nome": "Taverna", "slots": [{"id": "barman", "name": "Barman",
                                          "conversations": S._clean_scene_conversations(list(convs))}]}

A, B = list(S.WORLD_LOCATIONS)[:2]
S.CITY_SCENES.clear(); S.CITY_MAP_POINTS.clear(); S.WORLD_ADVENTURES.clear()
S.CITY_SCENES[A] = {"taverna": cena(conv("aqui", "rumor daqui"), conv("mudo"))}
S.CITY_SCENES[B] = {"taverna": cena(conv("longe", "rumor de fora"),
                                    conv("travada", "rumor travado", {"fato": "f_x"}))}
S.CITY_MAP_POINTS[A] = {"taverna": {"scene": "taverna"}}
S.CITY_MAP_POINTS[B] = {"taverna": {"scene": "taverna"}}


async def main():
    r = GameRoom("T"); env = []
    async def noop(*a, **k): pass
    async def bc(msg, *a, **k): env.append(msg)
    async def cap(pid, msg, *a, **k): env.append(msg)
    r.gm_say = noop; r.broadcast = bc; r.push_state_or_city = noop; r.send_to = cap
    r.phase = "city"; r.world_location = A
    r.players = {"p": make_player("p", "Ana", "warrior", 0)}

    async def chegar():
        env.clear()
        await r._contar_rumor()
        return next((m["texto"] for m in env if m.get("type") == "rumor"), None)

    async def caderno():
        env.clear()
        await r.handle_abrir_caderno("p")
        return next(m for m in env if m.get("type") == "caderno_estado")

    check("primeiro o de outra cidade", await chegar() == "rumor de fora")
    check("depois o da atual", await chegar() == "rumor daqui")
    check("cada rumor sai uma vez; sem candidato, nada", await chegar() is None)
    m = await caderno()
    check("o caderno guarda os não seguidos", m["rumores"] == ["rumor daqui", "rumor de fora"], m["rumores"])
    await r.handle_scene_npc("p", "taverna", "barman", "aqui")
    m = await caderno()
    check("conversa feita sai dos rumores e entra em 'já ouvido'",
          m["rumores"] == ["rumor de fora"] and [x["texto"] for x in m["ouvido"]] == ["fala aqui"], m)
    r.fatos.add("f_x")
    check("requisito atendido libera o rumor", await chegar() == "rumor travado")

    cenas = r._cenas_payload()
    check("o rumor não viaja com a cena",
          not any("rumor" in c for s in cenas["taverna"]["slots"] for c in s["conversations"]))
    check("o registro é salvo com o jogo",
          "rumores_ouvidos" in S.CAMPOS_DO_PONTO and S.FOTO_SALA_CATEGORIAS.get("rumores_ouvidos") == "jogo_salvo")
    check("rumor é limitado a 200",
          len(S._clean_scene_conversations([conv("a", "x" * 300)])[0]["rumor"]) == 200)

asyncio.run(main())
print(f"\n{PASS} passaram, {FAIL} falharam"); sys.exit(1 if FAIL else 0)
