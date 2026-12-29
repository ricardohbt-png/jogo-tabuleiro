from pathlib import Path
import asyncio
from copy import deepcopy
import sys
sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
import server as S

def main():
    item = next(i for i in S.SHOP_MERCHANT if i.get("id") == "elixir")
    assert item["name"] == "Óleo da Precisão"
    assert item["price"] == 30
    assert item["effect"] == "atk_bonus" and item["value"] == 3
    assert item["icon"] == "assets/itens/oleo_da_precisao.png"
    assert Path(item["icon"]).is_file()
    assert "Força ou Destreza" in item["descricao"]
    assert "cat.item.elixir.nome" in Path("src/lang/catalogo.js").read_text(encoding="utf-8")

    room = S.GameRoom("PRECISAO")
    async def noop(*args, **kwargs):
        return None
    room.gm_say = room.push_state = room.broadcast = noop
    room._is_turn = lambda pid: True
    errors = []
    async def send(pid, msg, *args, **kwargs):
        errors.append(msg)
    room.send_to = send
    player = S.make_player("p1", "Teste", "warrior", 0)
    room.players[player["id"]] = player
    player["bag"] = [deepcopy(item)]
    before = {
        stat: S._hero_attack_bonus_with_weapon(player, {"stat": stat, "finesse": stat == "dex"})
        for stat in ("str_", "dex")
    }
    asyncio.run(room.handle_use_item(player["id"], "elixir"))
    assert player["atk_bonus"] == player["base_atk_bonus"] + 3
    assert room.blessed[player["id"]] == 3
    assert player["bag"] == []
    assert not [e for e in errors if e.get("type") == "error"]
    for stat in ("str_", "dex"):
        after = S._hero_attack_bonus_with_weapon(player, {"stat": stat, "finesse": stat == "dex"})
        assert after == before[stat] + 3, (stat, before[stat], after)
    print("Óleo da Precisão: catálogo, PNG e bônus +3 para Força/Destreza verificados.")

if __name__ == "__main__":
    main()
