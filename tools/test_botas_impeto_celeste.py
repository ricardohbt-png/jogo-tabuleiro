"""Checks Botas do Ímpeto Celeste catalog, image, merchant stock and movement."""
import json
import sys
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))
import server as S  # noqa: E402


def room_with_player(gold=3000):
    room = S.GameRoom("BOTAS_IMPETO_TEST")
    player = S.make_player("p1", "Ana", "warrior", 0)
    player["gold"] = gold
    room.players["p1"] = player
    room.player_order = ["p1"]
    room.phase = "city"

    async def noop(*args, **kwargs):
        pass

    room.send_to = noop
    room.gm_say = noop
    room.broadcast = noop
    room.push_state = noop
    room.broadcast_city_state = noop
    room.push_state_or_city = noop
    return room, player


class BotasImpetoCelesteTests(unittest.IsolatedAsyncioTestCase):
    def test_item_image_translations_and_all_merchant_stocks(self):
        item = next(i for i in S.SHOP_MERCHANT if i["id"] == "botas_impeto_celeste")
        self.assertEqual(item["price"], 1500)
        self.assertEqual(
            (item["item_type"], item["kind"], item["item_slot"], item["effect"], item["value"]),
            ("boots", "boots", "boots", "spd", 2),
        )
        self.assertTrue(item["magical"])
        self.assertEqual(item["icon"], "assets/itens/botas_impeto_celeste.png")
        self.assertTrue((ROOT / item["icon"]).is_file())
        self.assertIn("cat.item.botas_impeto_celeste.nome", S.LANG_STRINGS)
        self.assertIn("cat.item.botas_impeto_celeste.desc", S.LANG_STRINGS)
        shops = json.loads((ROOT / "city_shops.json").read_text(encoding="utf-8"))
        self.assertEqual(len(shops), 8)
        for city, stock in shops.items():
            self.assertEqual(stock["mercador"].count("botas_impeto_celeste"), 1, city)

    async def test_purchase_and_equipment_add_two_movement(self):
        room, player = room_with_player()
        starting_speed = player["spd"]
        await room.handle_shop_buy("p1", "mercador", "botas_impeto_celeste")
        index = next(i for i, item in enumerate(player["bag"])
                     if item["id"] == "botas_impeto_celeste")
        await room.handle_equip_from_bag("p1", index)
        self.assertEqual(player["gear"]["boots"]["id"], "botas_impeto_celeste")
        self.assertEqual(player["spd"], starting_speed + 2)
        await room.handle_unequip("p1", "boots")
        self.assertEqual(player["spd"], starting_speed)


if __name__ == "__main__":
    unittest.main()
