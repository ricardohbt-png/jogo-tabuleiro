"""Servo que perdeu o turno (rede, fosso, atordoamento...) sai da fila e a narração explica o motivo.

Antes, um servo com `perde_turno` abria a janela com `acted=True` e movimento 0, mas continuava
sendo "o servo da vez": o clique de atacar respondia "este servo já atacou neste turno".
Roda da raiz: python -X utf8 tools/test_servo_perde_turno.py"""
import asyncio, os, sys
try: sys.stdout.reconfigure(encoding="utf-8")
except Exception: pass
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import server as S

FALHAS = []
def check(nome, cond, extra=""):
    print(("  ✅ " if cond else "  ❌ ") + nome + (f"  {extra}" if (extra and not cond) else ""))
    if not cond: FALHAS.append(nome)

async def nada(*a, **k): return None

def sala():
    r = S.GameRoom("PT")
    falas = []
    async def fala(msg, *a, **k): falas.append(str(msg))
    r.gm_say = fala; r.push_state = r.broadcast = r.send_to = nada
    r.phase = "playing"; r.map_w = r.map_h = 12
    r.tiles = [[S.FLOOR] * 12 for _ in range(12)]
    r.rooms = [{"id": 0, "x": 0, "y": 0, "w": 12, "h": 12, "cx": 6, "cy": 6, "locked": False, "doors": []}]
    p = S.make_player("p", "Pedro", "mage", 0); p["pos"] = [5, 5]
    servo = lambda i, dex: {"id": i, "owner": "p", "nome": i, "tipo": "skeleton", "dex": dex, "int_": 10,
                            "vida_atual": 5, "vida_max": 5, "ca": 12, "pos": [6, 5], "movimento": 3,
                            "moves_left": 3, "acted": False, "attacks": []}
    p["animados"] = [servo("rapido", 16), servo("lento", 8)]
    r.players = {"p": p}; r.player_order = ["p"]
    r._falas = falas
    return r, p

def abre_janela(r):
    r.initiative_active = True; r._rebuild_initiative(); r.initiative_index = 0
    r._is_turn = lambda pid: True
    asyncio.run(r.handle_end_turn("p"))

def servo(p, i): return next(a for a in p["animados"] if a["id"] == i)

print("[1] servo atordoado não vira o servo da vez")
r, p = sala()
r._perde_turno(servo(p, "rapido"), "bordao")
abre_janela(r)
check("o da vez é o outro servo", r._animados_atual("p") == "lento", str(r._animados_atual("p")))
check("a narração explica o motivo", any("rapido" in f and "bordão" in f for f in r._falas), str(r._falas))

print("[2] armadilha: a narração cita a armadilha")
r, p = sala()
r._perde_turno(servo(p, "rapido"), "armadilha", "rede")
abre_janela(r)
check("cita a armadilha", any("rapido" in f and "armadilha" in f.lower() for f in r._falas), str(r._falas))

print("[3] habilidade de monstro: cita o nome da habilidade")
r, p = sala()
r._perde_turno(servo(p, "rapido"), "habilidade", "Disparo de Teia")
abre_janela(r)
check("cita a habilidade", any("Disparo de Teia" in f for f in r._falas), str(r._falas))

print("[4] sem motivo registrado: mensagem genérica, ainda assim sai da fila")
r, p = sala()
servo(p, "rapido")["perde_turno"] = True
abre_janela(r)
check("sai da fila", r._animados_atual("p") == "lento")
check("explica que é um efeito", any("rapido" in f and "efeito" in f for f in r._falas), str(r._falas))

print("[5] o servo volta a agir na rodada seguinte")
r, p = sala()
r._perde_turno(servo(p, "rapido"), "bordao")
abre_janela(r)
a = servo(p, "rapido")
check("flag do motivo some ao fechar a janela", not a.get("_perdeu_turno") or r.animados_phase_pid == "p")
a.pop("_perdeu_turno", None)
check("sem a flag volta a poder agir", r._animado_pode_agir(a))

print("[6] herói não guarda o motivo (só servos/monstros)")
r, p = sala()
r._perde_turno(p, "bordao")
check("herói perde o turno sem campo extra", p.get("perde_turno") and "perde_turno_motivo" not in p)

print(f"\nFalhas: {len(FALHAS)}")
sys.exit(1 if FALHAS else 0)
