"""Regressões das habilidades vampíricas no combate."""
import asyncio
from unittest.mock import AsyncMock, patch

from test_tirano import S, creature, hero, room


async def main():
    r = room()
    jovem = creature(r, "vampiro_jovem", "jovem")
    alvo = hero(r, "alvo", (5, 6))
    aliado = hero(r, "aliado", (6, 6))
    longe = hero(r, "longe", (11, 11))
    # O Jovem sorteia armadura ao nascer, e a Liga de Titânio reduz 1 de todo dano físico:
    # a RD vampírica (5) é medida em relação ao dano sem arma, que ela não reduz.
    sem_arma = r._apply_damage_types(10, [S.DMG_PHYSICAL], jovem, None)
    assert sem_arma in (9, 10)
    for weapon, esperado in [({"id": "espada"}, sem_arma - 5),
                             ({"silver": True}, sem_arma), ({"magical": True}, sem_arma)]:
        assert r._apply_damage_types(10, [S.DMG_PHYSICAL], jovem, weapon) == esperado
    assert r._apply_damage_types(10, [S.DMG_HOLY], jovem) == 20
    assert r._apply_damage_types(10, [S.DMG_FIRE], jovem) == 15

    jovem["hp"] = 10
    r._registrar_dano_combate(jovem, 3, [S.DMG_FIRE])
    await r._upkeep_vampirico(jovem)
    assert jovem["hp"] == 10
    await r._upkeep_vampirico(jovem)
    assert jovem["hp"] == 15

    r.master_pid = "mestre"
    r.master_manual_mid = jovem["id"]
    r._save_mostrado = AsyncMock(return_value=(False,))
    await r.handle_mestre_usar_habilidade("mestre", "jovem", "encantar_vampirico", longe["id"])
    assert not jovem.get("_master_acted") and not r._save_mostrado.called
    await r.handle_mestre_usar_habilidade("mestre", "jovem", "encantar_vampirico", alvo["id"])
    assert jovem["_master_acted"] and jovem["ability_cooldowns"]["encantar_vampirico"] == 3
    assert alvo["encanto_vampirico_por"] == jovem["id"]
    assert not aliado.get("encanto_vampirico_por")
    await r._processar_comando_harpia_turno(alvo)
    assert alvo["action_done"] and "encanto_vampirico_por" not in alvo
    jovem["_master_acted"] = False
    await r.handle_mestre_usar_habilidade("mestre", "jovem", "encantar_vampirico", alvo["id"])
    assert not jovem["_master_acted"] and r._save_mostrado.await_count == 1
    await r._upkeep_inicio_turno_monstro(jovem, [jovem])
    assert jovem["ability_cooldowns"]["encantar_vampirico"] == 2
    jovem["hp"] = 15

    lorde = creature(r, "lorde_vampiro", "lorde", (4, 4))
    lorde["alertado"] = True
    assert r._bonus_comando_vampirico(jovem) == 1
    r._save_mostrado.reset_mock()
    await r._run_monster_ai(lorde, [{"kind": "player", "obj": alvo}])
    assert alvo["encanto_vampirico_por"] == lorde["id"]
    assert aliado["encanto_vampirico_por"] == lorde["id"]
    assert not longe.get("encanto_vampirico_por")
    assert lorde["ability_cooldowns"]["encantar_supremo_vampirico"] == 2
    assert r._save_mostrado.await_count == 2
    anciao = creature(r, "vampiro_anciao", "anciao", (5, 4))
    r.master_manual_mid = anciao["id"]
    for p in (alvo, aliado):
        p.pop("encanto_vampirico_por")
    r._save_mostrado = AsyncMock(side_effect=[(True,), (False,)])
    await r.handle_mestre_usar_habilidade("mestre", "anciao", "encantar_area_vampirico", None)
    assert anciao["_master_acted"] and not alvo.get("encanto_vampirico_por")
    assert aliado["encanto_vampirico_por"] == anciao["id"]

    async def ferir(_m, _atq, target):
        target["obj"]["hp"] -= 4
        return True

    with patch.object(r, "_execute_one_monster_attack_impl", ferir):
        # A Mordida vem depois da arma e, quando o Jovem sorteia Chicote, depois dele também.
        mordida = next(a for a in jovem["attacks"] if a.get("name") == "Mordida")
        await r._execute_one_monster_attack(jovem, mordida, {"kind": "player", "obj": alvo})
    assert jovem["hp"] == 19

    jovem["hp"] = 0
    r._registrar_dano_combate(jovem, 19, [S.DMG_PHYSICAL])
    with patch.object(S, "roll_dice", return_value=2):
        await r._monster_dies(jovem, alvo["id"])
    assert r._monster_regenerando_a_zero(jovem)
    await r._upkeep_vampirico(jovem)
    assert jovem["hp"] == 0
    r.round_num += 2
    await r._upkeep_vampirico(jovem)
    assert jovem["hp"] == jovem["max_hp"] // 2
    assert not r._monster_regenerando_a_zero(jovem)
    jovem["hp"] = 0
    await r._monster_dies(jovem, None)
    assert not r._monster_regenerando_a_zero(jovem)

    lorde["hp"] = 0
    r._registrar_dano_combate(lorde, 20, [S.DMG_HOLY])
    await r._monster_dies(lorde, None)
    assert not r._monster_regenerando_a_zero(lorde)
    assert r._bonus_comando_vampirico(jovem) == 0
    print("OK: defesa, cura, dreno, comando, encantos Manual/IA e ressurreição")


if __name__ == "__main__":
    asyncio.run(main())
