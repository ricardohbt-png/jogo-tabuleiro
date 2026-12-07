"""Bônus de equipamento sobrevivem a salvar e continuar o jogo.

Alguns efeitos de item mexem direto em campos salvos (acerto em atk_bonus, CA,
PV máximo). Outros somam num acumulador próprio (gear_damage_bonus, vision_bonus,
gear_save_bonus...), que não é salvo: ao continuar, o item voltava equipado e o
bônus sumia (Anel da Supremacia: o +1 de acerto ficava, o +1 de dano não).
restore_character recalcula esses acumuladores a partir do equipamento.

Rodar: python -X utf8 tools/test_bonus_equipamento_salvo.py
"""
import copy
import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
import server as S  # noqa: E402

falhas = 0


def check(cond, msg):
    global falhas
    print(("✅ " if cond else "❌ ") + msg)
    if not cond:
        falhas += 1


ACUMULADORES = (
    "gear_damage_bonus", "gear_melee_damage_bonus", "initiative_bonus", "vision_bonus",
    "gear_perception_bonus", "gear_save_bonus", "gear_magic_save_bonus",
    "gear_spell_dc_bonus", "gear_spell_area_bonus", "gear_spell_range_bonus",
    "gear_reflex_save_bonus",
)


def heroi(pid="p1", cls="warrior"):
    return S.make_player(pid, "Ana", cls, 0)


def equipar(room, p, slot, item):
    item = copy.deepcopy(item)
    p["gear"][slot] = item
    room._apply_gear_effect(p, item, True)
    return item


def salvar_e_continuar(p, pid="p2"):
    snap = S.snapshot_character(p)
    novo = heroi(pid, p["class_id"])
    S.restore_character(novo, snap)
    return novo


def acum(p):
    return {k: int(p.get(k, 0) or 0) for k in ACUMULADORES}


room = S.GameRoom("T")

print("[1] Anel da Supremacia: +1 acerto e +1 dano depois de continuar")
p = heroi()
equipar(room, p, "ring1", next(i for i in S.SHOP_MERCHANT if i["id"] == "anel_supremacia"))
check(p.get("gear_damage_bonus") == 1, "equipado: +1 de dano")
q = salvar_e_continuar(p)
check(q["atk_bonus"] == p["atk_bonus"], "continuar: acerto igual")
check(q.get("gear_damage_bonus") == 1, f"continuar: +1 de dano (veio {q.get('gear_damage_bonus')})")

print("[2] Todo acumulador de equipamento volta igual ao de antes de salvar")
p = heroi("p3", "mage")
itens = {
    "ring1": {"id": "t_anel", "name": "Teste", "item_slot": "ring", "effect": "damage_bonus", "value": 2,
              "bonuses": [{"effect": "vision", "value": 2}, {"effect": "save_bonus", "value": 1},
                          {"effect": "magic_save_bonus", "value": 1}, {"effect": "percepcao", "value": 3},
                          {"effect": "resist", "type": "fire", "value": 2}]},
    "ring2": {"id": "t_anel2", "name": "Teste2", "item_slot": "ring", "effect": "initiative", "value": -1,
              "bonuses": [{"effect": "melee_damage_bonus", "value": 1}]},
    "head": {"id": "t_chapeu", "name": "Chapéu", "item_slot": "head", "effect": "spell_dc", "value": 2,
             "bonuses": [{"effect": "spell_area", "value": 1}, {"effect": "spell_range", "value": 1}]},
    "armor": {"id": "t_manto", "name": "Manto", "item_slot": "armor", "effect": "def_", "value": 1,
              "reflex_save_bonus": 1},
}
for slot, it in itens.items():
    equipar(room, p, slot, it)
antes = acum(p)
# melee_damage_bonus e percepcao só existem quando o equipar os conhece
ativos = {k: v for k, v in antes.items() if v != 0}
check(len(ativos) >= 9, f"os acumuladores do equipar ficaram com valor ({ativos})")
q = salvar_e_continuar(p, "p4")
check(acum(q) == antes, f"continuar: iguais (antes {antes}, depois {acum(q)})")
check(q["resistances"] == p["resistances"], "resistências inalteradas (já são salvas pelo item)")

print("[3] Continuar duas vezes não soma o bônus de novo")
r = salvar_e_continuar(q, "p5")
check(acum(r) == antes, "segunda continuação: iguais")

print("[4] Ficha salva com o valor velho é corrigida pelo equipamento")
snap = S.snapshot_character(p)
snap["gear_damage_bonus"] = 7   # valor sem sentido, como se tivesse sido salvo
novo = heroi("p6", "mage")
S.restore_character(novo, snap)
check(novo.get("gear_damage_bonus") == antes["gear_damage_bonus"], "o valor vem do equipamento")

print("[5] Desequipar depois de continuar volta a zero")
q = salvar_e_continuar(p, "p7")
for slot in itens:
    it = q["gear"][slot]
    q["gear"][slot] = None
    room._apply_gear_effect(q, it, False)
check(all(v == 0 for v in acum(q).values()), f"tudo zerado ({acum(q)})")

print("[6] Herói sem equipamento: nada muda")
p = heroi("p8")
q = salvar_e_continuar(p, "p9")
check(acum(q) == acum(p), "iguais")

print("[7] Todo acumulador que o equipar escreve está na tabela de recálculo")
import inspect  # noqa: E402
import re  # noqa: E402
fonte = inspect.getsource(S.GameRoom._apply_single_effect)
escritos = set(re.findall(r'p\["(\w+)"\]\s*=\s*(?:int\()?p\.get\("\1"', fonte))
faltam = escritos - set(S._EFEITOS_ACUMULADOS_EQUIP.values()) - set(S._DURABLE_FIELDS)
check(len(escritos) >= 8, f"a leitura do código achou os acumuladores ({sorted(escritos)})")
check(not faltam, f"nenhum acumulador fora da tabela nem do salvamento (faltam: {sorted(faltam)})")

print(f"\n{'✅ OK' if not falhas else f'❌ {falhas} falha(s)'}")
sys.exit(1 if falhas else 0)
