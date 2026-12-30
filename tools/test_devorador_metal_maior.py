"""Testes do Devorador de Metal Maior, ND 5."""
import asyncio
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import server


def setup_room():
    room = server.GameRoom("TEST")
    async def noop(*_args, **_kwargs):
        return None
    room.gm_say = noop
    room.broadcast = noop
    room.push_state = noop
    room.send_to = noop
    room._tem_linha_de_visao = lambda *_args, **_kwargs: True
    room.tiles = [[server.FLOOR] * server.MAP_W for _ in range(server.MAP_H)]
    room.phase = "playing"
    return room


def check(label, condition):
    if not condition:
        raise AssertionError(label)
    print(f"  PASS {label}")


async def main():
    definition = next(m for m in server.MONSTER_DEFS
                      if m["type"] == "devorador_metal_maior")
    check("ficha ND 5", definition["tier"] == 5 and definition["cr"] == 5)
    check("miniatura original ampliada 30%",
          definition["image"] == "devoradordemetal"
          and definition["vscale"] == [1.3, 1.3])
    check("ataque inclui Força e componente ácido residual",
          definition["attacks"][0].get("apply_attribute_damage")
          and definition["attacks"][0].get("damage_attribute") == "str_"
          and definition["attacks"][0]["extra_damages"][0].get("acid_residual_half"))

    room = setup_room()
    devourer = server.make_monster(definition, {"id": 20, "cx": 5, "cy": 5})
    devourer["pos"] = [5, 5]
    room.monsters[devourer["id"]] = devourer
    hero = server.make_player("p1", "Herói", "warrior", 0)
    hero["pos"] = [5, 6]
    hero["ac"] = -100
    hero["hp"] = hero["max_hp"] = 200
    hero["gear"]["armor"] = None
    hero["gear"]["off_hand"] = None
    hero["weapon"] = {"id": "machado_basico", "name": "Machado"}
    hero["gear"]["weapon"] = hero["weapon"]
    room.players[hero["id"]] = hero

    async def fail_save(*_args, **_kwargs):
        return False, 5, 0, 5
    room._testar_save_reagindo = fail_save
    old_randint = server.random.randint
    old_roll = server.roll_dice
    server.random.randint = lambda _a, b: min(6, b)
    server.roll_dice = lambda _expr: 6
    try:
        await room._ai_devorador_metal(
            devourer, [{"kind": "player", "obj": hero}])
        check("mordida agarra após falha em Fortitude",
              hero.get("preso") and hero.get("preso_por") == devourer["id"])
        check("dano inicial soma 1d8+Força e 1d8 ácido",
              hero["hp"] == 183)
        check("residual é metade somente do d8 ácido",
              hero.get("acido_residual") == 3)
        check("mordida corrói peça metálica",
              room._corr(hero).get("arma_lvl", 0) == 1)

        await room._ai_devorador_metal(
            devourer, [{"kind": "player", "obj": hero}])
        check("presa agarrada recebe mordida automática no turno seguinte",
              hero["hp"] == 166)
        check("mordida automática renova o residual ácido",
              hero.get("acido_residual") == 3)
        check("mordida automática também avança corrosão metálica",
              room._corr(hero).get("arma_lvl", 0) == 2)
    finally:
        server.random.randint = old_randint
        server.roll_dice = old_roll

    room = setup_room()
    room.round_num = 7
    devourer = server.make_monster(definition, {"id": 21, "cx": 5, "cy": 5})
    devourer["pos"] = [5, 5]
    devourer["hp"] = 60
    room.monsters[devourer["id"]] = devourer
    room.ground_items = {
        "metal-1": {"id": "metal-1", "item": {"id": "machado_basico"}, "pos": [6, 5]},
        "metal-2": {"id": "metal-2", "item": {"id": "espada_magica", "material": "metal"}, "pos": [7, 5]},
        "nonmetal": {"id": "nonmetal", "item": {"id": "pocao_cura"}, "pos": [8, 5]},
    }
    room._monster_known_hazard_tiles = lambda *_args, **_kwargs: set()
    room._monster_can_occupy = lambda *_args, **_kwargs: True

    async def commit_step(monster, nx, ny, *_args, **_kwargs):
        monster["pos"] = [nx, ny]
        return True

    room._commit_monster_step = commit_step
    room._emit_entity_step = lambda *_args, **_kwargs: asyncio.sleep(0)
    room._rx_elemental_fogo_ao_mover = lambda *_args, **_kwargs: asyncio.sleep(0)
    room._armadilha_no_tile = lambda *_args, **_kwargs: None
    room._kobold_pickup_lance = lambda *_args, **_kwargs: asyncio.sleep(0)
    old_roll = server.roll_dice
    server.roll_dice = lambda _expr: 4
    try:
        await room._monster_move_step(devourer, [6, 5])
        check("ao pisar, consome metal do chão como ação livre",
              "metal-1" not in room.ground_items and devourer["hp"] == 64)
        check("registra limite de uma alimentação na rodada",
              devourer.get("_devorador_metal_alimentou_round") == 7)

        await room._monster_move_step(devourer, [7, 5])
        check("não consome outro metal na mesma rodada",
              "metal-2" in room.ground_items and devourer["hp"] == 64)

        room.round_num = 8
        await room._monster_move_step(devourer, [8, 5])
        check("não consome poção não metálica",
              "nonmetal" in room.ground_items and devourer["hp"] == 64)

        room.ground_items["metal-3"] = {
            "id": "metal-3", "item": {"id": "espada_magica", "material": "metal"},
            "pos": [9, 5],
        }
        devourer["hp"] = 80
        await room._monster_move_step(devourer, [9, 5])
        check("reconhece metal declarado por material e limita cura ao máximo",
              "metal-3" not in room.ground_items and devourer["hp"] == devourer["max_hp"])

        full = server.make_monster(definition, {"id": 22, "cx": 5, "cy": 6})
        full["pos"] = [5, 6]
        full["hp"] = full["max_hp"]
        room.monsters[full["id"]] = full
        room.ground_items["metal-full"] = {
            "id": "metal-full", "item": {"id": "machado_basico"}, "pos": [6, 6],
        }
        await room._monster_move_step(full, [6, 6])
        check("não consome metal quando está com PV cheio",
              "metal-full" in room.ground_items and full["hp"] == full["max_hp"])

        trapped = server.make_monster(definition, {"id": 23, "cx": 10, "cy": 5})
        trapped["pos"] = [10, 5]
        trapped["hp"] = 60
        room.monsters[trapped["id"]] = trapped
        room.ground_items["metal-trap"] = {
            "id": "metal-trap", "item": {"id": "machado_basico"}, "pos": [11, 5],
        }
        room._armadilha_no_tile = lambda x, y: "trap" if [x, y] == [11, 5] else None

        async def kill_from_trap(monster, _trap):
            monster["hp"] = 0

        room._disparar_armadilha = kill_from_trap
        await room._monster_move_step(trapped, [11, 5])
        check("armadilha letal resolve antes e preserva o item metálico",
              trapped["hp"] == 0 and "metal-trap" in room.ground_items)
    finally:
        server.roll_dice = old_roll

    print("Devorador de Metal Maior: testes concluídos")


if __name__ == "__main__":
    asyncio.run(main())
