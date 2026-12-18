"""Regressões do Bastão do Inverno Eterno.

Roda da raiz com `python -X utf8 tools/test_bastao_inverno.py`.
"""
import asyncio
import copy
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import server as S


def check(label, condition):
    print(("✅ " if condition else "❌ ") + label)
    if not condition:
        raise AssertionError(label)


async def main():
    room = S.GameRoom("TEST")

    async def noop(*_args, **_kwargs):
        return None

    async def no_error(*_args, **_kwargs):
        return None

    room.broadcast = room.push_state = room.gm_say = room.send_to = noop
    room._tem_linha_de_visao = lambda *_a, **_k: True
    room._alcance_com_altura = lambda *_a, **_k: True
    room.phase = "playing"
    room.round_num = 1
    room.map_w = room.map_h = 14
    room.tiles = [[S.FLOOR] * 14 for _ in range(14)]
    room.explored = {(x, y) for y in range(14) for x in range(14)}
    room.monsters = {}
    room.decorations = []
    room._rebuild_decor_index()
    room.materiais = {}
    room._rebuild_materiais_index()

    mage = S.make_player("m", "Mago", "mage", 0)
    mage.update(level=5, pos=[1, 1], alive=True, hp=40, max_hp=40,
                fome=50, sede=50, action_done=False, magias_conhecidas=[])
    item = copy.deepcopy(next(i for i in S.SHOP_WEAPONS if i["id"] == "bastao_inverno_eterno"))
    mage["gear"]["weapon"] = item
    room.players["m"] = mage
    room.player_order = ["m"]
    room.initiative_active = True
    room._rebuild_initiative()
    room._rolar_dado = lambda _expr: 1

    check("item custa 11.000 e está restrito a Mago/Clérigo",
          item["price"] == 11000 and item["allowed_classes"] == ["mage", "cleric"])
    room._apply_gear_effect(mage, item, True)
    check("equipar concede +2 na CD e resistência a frio",
          mage.get("gear_spell_dc_bonus") == 2
          and {"type": "cold", "mode": "half"} in mage.get("resistances", []))

    await room.handle_magia("m", {
        "magia_id": "chamado_inverno", "terreno": "piso_congelado",
        "tx": 6, "ty": 6, "bastao_inverno": True,
    })
    zone = next(z for z in room.zonas_especiais if z.get("tipo") == "chamado_inverno")
    check("Mago conjura Chamado do Inverno sem conhecer a magia",
          zone.get("bastao_inverno") is True and mage.get("action_done"))
    check("Chamado do Inverno tem recarga individual de 10 rodadas",
          item.get("bastao_inverno_chamado_ready_round") == 11)
    check("área normal de nível 5 tem lado 6", zone.get("lado") == 6)

    mage["action_done"] = False
    room.round_num = 2
    target = S.make_player("ally", "Aliado", "warrior", 1)
    target.update(pos=[6, 6], alive=True, hp=40, max_hp=40, action_done=False)
    room.players["ally"] = target
    room.player_order.append("ally")
    room._rebuild_initiative()
    room._preparar_congelamento_chamado_inverno_turno(mage)
    check("Mago pode usar o congelamento secundário da área criada pelo bastão",
          zone.get("congelamento_alvos_restantes", 0) > 0)

    async def falha_fortitude(*_args, **_kwargs):
        return False, 1, 0, 0
    room._save_mostrado = falha_fortitude
    await room.handle_chamado_inverno_congelar("m", zone["id"], [{"kind": "player", "id": "ally"}])
    check("seleção de alvos do Chamado aceita o Mago da conjuração do bastão",
          bool(target.get("_paralisado_chamado_inverno")))

    mage["action_done"] = False
    mage["magias_conhecidas"] = ["chamado_inverno", "raio_congelante"]
    target["pos"] = [3, 1]
    rolls = []

    async def roll_damage(dice, sides, *_args, **_kwargs):
        rolls.append((dice, sides))
        return dice * sides

    async def failed_save(*_args, **_kwargs):
        return False, 1, 0, 0

    room._rolar_dano_mostrado = roll_damage
    room._save_mostrado = failed_save
    room._aplicar_queda = noop
    room._rx_registrar = noop
    room.round_num = 2
    await room.handle_magia("m", {
        "magia_id": "raio_congelante", "target_id": "ally",
        "bastao_inverno": True, "bastao_inverno_fortalecido": True,
    })
    check("Raio Congelante pode ser fortalecido com +2d8",
          (2, 8) in rolls and item.get("bastao_inverno_raio_ready_round") == 12)

    mage["action_done"] = False
    room.round_num = 11
    await room.handle_magia("m", {
        "magia_id": "chamado_inverno", "terreno": "piso_congelado",
        "tx": 6, "ty": 6, "bastao_inverno": True,
        "bastao_inverno_fortalecido": True,
    })
    zonas = [z for z in room.zonas_especiais if z.get("tipo") == "chamado_inverno"]
    check("Chamado fortalecido amplia a área em 2 casas",
          zonas[-1].get("lado") == 8 and item.get("bastao_inverno_chamado_ready_round") == 21)


if __name__ == "__main__":
    asyncio.run(main())
