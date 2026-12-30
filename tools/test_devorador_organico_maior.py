"""Testes focados no Devorador Orgânico Maior."""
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


def monster_def():
    return next(m for m in server.MONSTER_DEFS
                if m["type"] == "devorador_organico_maior")


def check(label, condition):
    if not condition:
        raise AssertionError(label)
    print(f"  PASS {label}")


async def main():
    definition = monster_def()
    check("ficha ND 4", definition["tier"] == 4 and definition["cr"] == 4)
    check("miniatura reaproveitada e ampliada 30%",
          definition["image"] == "devoradorOrganico"
          and definition["vscale"] == [1.3, 1.3])

    room = setup_room()
    devourer = server.make_monster(definition, {"id": 1, "cx": 5, "cy": 5})
    devourer["pos"] = [5, 5]
    room.monsters[devourer["id"]] = devourer
    hero = server.make_player("p1", "Herói", "mage", 0)
    hero["pos"] = [5, 6]
    hero["hp"] = hero["max_hp"] = 60
    hero["gear"]["armor"] = None
    hero["weapon"] = {"id": "unarmed", "name": "Desarmado"}
    room.players[hero["id"]] = hero

    async def fail_save(*_args, **_kwargs):
        return False, 5, 0, 5
    room._testar_save_reagindo = fail_save
    await room._agarrao_no_acerto(devourer, hero, definition["attacks"][0])
    check("ataque acertado pode agarrar por Fortitude", hero.get("preso")
          and hero.get("preso_por") == devourer["id"])

    original_roll = server.roll_dice
    server.roll_dice = lambda _expr: 8
    try:
        hp_before = hero["hp"]
        await room._ai_devorador_organico(
            devourer, [{"kind": "player", "obj": hero}])
    finally:
        server.roll_dice = original_roll
    check("IA usa dano automático na presa adjacente", hero["hp"] == hp_before - 8)
    check("ataque automático marca metade como ácido residual",
          hero.get("acido_residual") == 4)
    check("ataque automático aplica Corrosão Viva sem teto de pilhas",
          hero.get("corrosao_viva") == [2])

    # Outro ataque acrescenta outra pilha, e conserva o maior resíduo pendente.
    await room._aplicar_efeitos_devorador_maior(devourer, hero, 6)
    check("Corrosão Viva continua acumulando sem limite",
          hero.get("corrosao_viva") == [2, 2])
    check("resíduo pendente conserva o maior valor", hero.get("acido_residual") == 4)
    hp_before_residual = hero["hp"]
    await room._processar_acido_residual_turno()
    check("resíduo é aplicado uma vez e removido",
          hero["hp"] == hp_before_residual - 4 and hero.get("acido_residual") == 0)

    # Também valida o ataque normal da IA, incluindo o pipeline comum de acerto.
    room = setup_room()
    devourer = server.make_monster(definition, {"id": 2, "cx": 5, "cy": 5})
    devourer["pos"] = [5, 5]
    room.monsters[devourer["id"]] = devourer
    hero = server.make_player("p2", "Outro Herói", "mage", 0)
    hero["pos"] = [5, 6]
    hero["ac"] = -100
    hero["hp"] = hero["max_hp"] = 60
    hero["gear"]["armor"] = None
    room.players[hero["id"]] = hero
    devourer["hp"] = 40
    async def fail_save_again(*_args, **_kwargs):
        return False, 5, 0, 5
    room._testar_save_reagindo = fail_save_again
    old_randint = server.random.randint
    old_roll = server.roll_dice
    server.random.randint = lambda _a, b: min(6, b)
    server.roll_dice = lambda _expr: 2
    try:
        await room._ai_devorador_organico(
            devourer, [{"kind": "player", "obj": hero}])
    finally:
        server.random.randint = old_randint
        server.roll_dice = old_roll
    check("ataque da IA aplica agarrão, resíduo e Corrosão Viva",
          hero.get("preso") and hero.get("acido_residual", 0) > 0
          and len(hero.get("corrosao_viva", [])) == 1)
    check("ataque da IA corrói equipamento orgânico",
          room._corr(hero).get("arma_lvl", 0) == 1)

    # Alimentação Orgânica ao pisar em equipamento orgânico solto.
    room = setup_room()
    room.round_num = 4
    devourer = server.make_monster(definition, {"id": 3, "cx": 5, "cy": 5})
    devourer["pos"] = [5, 5]
    devourer["hp"] = 40
    room.monsters[devourer["id"]] = devourer
    room.ground_items = {
        "wood-1": {"id": "wood-1", "item": {"id": "cajado_madeira"}, "pos": [6, 5]},
        "wood-2": {"id": "wood-2", "item": {"id": "bordao"}, "pos": [7, 5]},
        "metal": {"id": "metal", "item": {"id": "espada_magica", "material": "metal"}, "pos": [8, 5]},
        "organic-meta": {"id": "organic-meta", "item": {
            "id": "custom_item", "corrosion_materials": ["organic"]}, "pos": [9, 5]},
    }
    room._monster_known_hazard_tiles = lambda *_args, **_kwargs: set()
    room._monster_can_occupy = lambda *_args, **_kwargs: True

    async def commit_step_organic(monster, nx, ny, *_args, **_kwargs):
        monster["pos"] = [nx, ny]
        return True

    room._commit_monster_step = commit_step_organic
    room._emit_entity_step = lambda *_args, **_kwargs: asyncio.sleep(0)
    room._rx_elemental_fogo_ao_mover = lambda *_args, **_kwargs: asyncio.sleep(0)
    room._armadilha_no_tile = lambda *_args, **_kwargs: None
    room._kobold_pickup_lance = lambda *_args, **_kwargs: asyncio.sleep(0)
    original_roll = server.roll_dice
    server.roll_dice = lambda _expr: 2
    try:
        await room._monster_move_step(devourer, [6, 5])
        check("ao pisar em item orgânico, consome e cura 1d4 como ação livre",
              "wood-1" not in room.ground_items and devourer["hp"] == 42)
        await room._monster_move_step(devourer, [7, 5])
        check("consome no máximo um item orgânico por rodada",
              "wood-2" in room.ground_items and devourer["hp"] == 42)
        room.round_num = 5
        await room._monster_move_step(devourer, [8, 5])
        check("não consome item metálico como matéria orgânica",
              "metal" in room.ground_items and devourer["hp"] == 42)
        devourer["hp"] = devourer["max_hp"] - 1
        await room._monster_move_step(devourer, [9, 5])
        check("reconhece material orgânico e limita cura aos PV máximos",
              "organic-meta" not in room.ground_items
              and devourer["hp"] == devourer["max_hp"])

        base_definition = next(m for m in server.MONSTER_DEFS
                               if m["type"] == "devorador_organico")
        base = server.make_monster(base_definition, {"id": 4, "cx": 10, "cy": 10})
        base["pos"] = [10, 10]
        base["hp"] = base["max_hp"] - 2
        room.monsters[base["id"]] = base
        room.ground_items["base-organic"] = {
            "id": "base-organic", "item": {"id": "cajado_madeira"}, "pos": [11, 10],
        }
        await room._monster_move_step(base, [11, 10])
        check("Devorador Orgânico comum também ativa Absorver Matéria ao pisar",
              "base-organic" not in room.ground_items and base["hp"] == base["max_hp"])
    finally:
        server.roll_dice = original_roll

    room = setup_room()
    devourer = server.make_monster(definition, {"id": 5, "cx": 5, "cy": 5})
    devourer["pos"] = [5, 5]
    devourer["hp"] = 40
    room.monsters[devourer["id"]] = devourer
    hero = server.make_player("p3", "Alvo Distante", "mage", 0)
    hero["pos"] = [8, 5]
    hero["hp"] = hero["max_hp"] = 60
    hero["gear"]["armor"] = None
    room.players[hero["id"]] = hero
    room.zonas_especiais = [{"tipo": "bola_fogo", "ativa": True,
                             "cx": 6, "cy": 5, "raio": 0}]
    room.ground_items["fire-retreat-organic"] = {
        "id": "fire-retreat-organic", "item": {"id": "cajado_madeira"}, "pos": [5, 5],
    }

    async def step_into_fire(monster, _target_pos, *_args, **_kwargs):
        monster["pos"] = [6, 5]

    async def retreat_one_step(monster, *_args, **_kwargs):
        monster["pos"] = [5, 5]
        return True

    room._monster_move_step = step_into_fire
    room._passo_monstro = retreat_one_step
    room._aplicar_piso_congelado_se_pisar = lambda *_args, **_kwargs: asyncio.sleep(0)
    room._aplicar_fogueira_se_pisar = lambda *_args, **_kwargs: asyncio.sleep(0)
    old_roll = server.roll_dice
    server.roll_dice = lambda _expr: 2
    try:
        await room._ai_devorador_organico(
            devourer, [{"kind": "player", "obj": hero}])
    finally:
        server.roll_dice = old_roll
    check("recuo do fogo também consome matéria orgânica ao pisar",
          "fire-retreat-organic" not in room.ground_items and devourer["hp"] == 42)

    print("Devorador Orgânico Maior: testes concluídos")


if __name__ == "__main__":
    asyncio.run(main())
