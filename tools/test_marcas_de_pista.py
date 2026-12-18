"""Marcas de pista: onde há conversa que leva a algo novo.
Roda da raiz: python -X utf8 tools/test_marcas_de_pista.py"""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import server as S
from server import GameRoom

PASS = 0; FAIL = 0
def check(name, cond, extra=""):
    global PASS, FAIL
    if cond: PASS += 1; print(f"  ✅ {name}")
    else:    FAIL += 1; print(f"  ❌ {name} {extra}")


def conv(cid, fato="", requisito=None, pista=None, uma_vez=True):
    c = {"id": cid, "texto": cid, "requisito": requisito or {},
         "efeito": {"renome": 0, "fato": fato, "item_id": ""}, "uma_vez": uma_vez}
    if pista: c["pista"] = pista
    return c

def cena(*slots):
    return {"nome": "c", "slots": [{"id": i, "name": i, "conversations": S._clean_scene_conversations(cs)}
                                   for i, cs in slots]}

A, B = list(S.WORLD_LOCATIONS)[:2]
S.CITY_SCENES.clear(); S.CITY_MAP_POINTS.clear(); S.WORLD_ADVENTURES.clear()
S.CITY_SCENES[A] = {"taverna": cena(
    ("barman", [conv("gancho", "f_destino"), conv("papo"), conv("sem_uso", "f_ninguem")]),
    ("fundo",  [conv("corrente", "f_elo"), conv("segredo", "f_destino2", pista="nunca")]),
    ("bardo",  [conv("travada", "f_destino", {"fato": "f_elo"}), conv("forcada", pista="sempre")]))}
S.CITY_SCENES[B] = {"taverna": cena(("velha", [conv("longe", "f_fim", {"fato": "f_elo"})]))}
S.CITY_MAP_POINTS[A] = {"taverna": {"scene": "taverna"}}
S.CITY_MAP_POINTS[B] = {"taverna": {"scene": "taverna"}}
S.WORLD_ADVENTURES.update({
    "d1": {"id": "d1", "requisito": {"fato": "f_destino"}},
    "d2": {"id": "d2", "requisito": {"fato": "f_x", "tambem_fato": "f_destino2"}},
    "d3": {"id": "d3", "requisito": {"fato": "f_fim"}}})

r = GameRoom("T"); r.players = {}; r.world_location = A

def marcas():
    cenas = r._cenas_payload()
    return ({c["id"] for s in cenas["taverna"]["slots"] for c in s["conversations"] if c.get("tem_pista")},
            {s["id"] for s in cenas["taverna"]["slots"] if s.get("tem_pista")}, cenas)

convs, slots, cenas = marcas()
check("marca o que abre destino ou outra conversa e o 'sempre'", convs == {"gancho", "corrente", "forcada"}, convs)
check("marca os personagens", slots == {"barman", "fundo", "bardo"}, slots)
check("o ajuste do autor não vai ao cliente",
      not any("pista" in c for s in cenas["taverna"]["slots"] for c in s["conversations"]))
check("cidade sem nada liberado não é marcada", not r._cidade_tem_pista(B))
check("cidade com pista é marcada", r._cidade_tem_pista(A))

r.fatos.add("f_destino")
convs, slots, _ = marcas()
check("fato que o grupo já tem não é novidade", "gancho" not in convs and "barman" not in slots, convs)

r.fatos.add("f_elo")
check("a corrente passa para outra cidade", r._cidade_tem_pista(B))
S.CITY_MAP_POINTS[B] = {}
check("cena sem ponto na cidade não marca o mapa", not r._cidade_tem_pista(B))

r.scene_conversations_done.add(f"{A}:taverna:bardo:forcada")
check("conversa feita perde a marca", "forcada" not in marcas()[0])

check("'sempre'/'nunca' são preservados e o resto descartado",
      [c.get("pista") for c in S._clean_scene_conversations(
          [conv("a", pista="sempre"), conv("b", pista="nunca"), conv("c", pista="xyz"), conv("d")])]
      == ["sempre", "nunca", None, None])

print(f"\n{PASS} passaram, {FAIL} falharam"); sys.exit(1 if FAIL else 0)
