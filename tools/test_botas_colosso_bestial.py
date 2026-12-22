"""Checks Beast Colossus Boots, merchant stock and Strength/Constitution bonuses."""
import json
import sys
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))
import server as S  # noqa: E402


def room_with_player(gold=4000):
    room = S.GameRoom("BOTAS_COLOSSO_BESTIAL_TEST")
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


class BotasColossoBestialTests(unittest.IsolatedAsyncioTestCase):
    def test_item_png_localization_and_all_merchant_stocks(self):
        item = next(i for i in S.SHOP_MERCHANT if i["id"] == "botas_colosso_bestial")
        self.assertEqual(item["price"], 1700)
        self.assertEqual((item["item_slot"], item["effect"], item["value"]),
                         ("boots", "str_", 2))
        self.assertEqual(item["bonuses"], [{"effect": "con_", "value": 2}])
        self.assertTrue(item["magical"])
        self.assertNotIn("allowed_classes", item)
        self.assertEqual(item["icon"], "assets/itens/botas_colosso_bestial.png")
        self.assertTrue((ROOT / item["icon"]).is_file())
        self.assertIn("cat.item.botas_colosso_bestial.nome", S.LANG_STRINGS)
        self.assertIn("cat.item.botas_colosso_bestial.desc", S.LANG_STRINGS)
        shops = json.loads((ROOT / "city_shops.json").read_text(encoding="utf-8"))
        self.assertEqual(len(shops), 8)
        for city, stock in shops.items():
            self.assertEqual(stock["mercador"].count("botas_colosso_bestial"), 1, city)
        editor = (ROOT / "tools" / "editor_catalog.js").read_text(encoding="utf-8")
        self.assertIn('"botas_colosso_bestial"', editor)

    async def test_purchase_equipment_and_removal_apply_both_attributes(self):
        room, player = room_with_player()
        before = (player["str_"], player["con_"])
        await room.handle_shop_buy("p1", "mercador", "botas_colosso_bestial")
        index = next(i for i, item in enumerate(player["bag"])
                     if item["id"] == "botas_colosso_bestial")
        await room.handle_equip_from_bag("p1", index)
        self.assertEqual(player["gear"]["boots"]["id"], "botas_colosso_bestial")
        self.assertEqual((player["str_"], player["con_"]),
                         (before[0] + 2, before[1] + 2))
        await room.handle_unequip("p1", "boots")
        self.assertEqual((player["str_"], player["con_"]), before)


if __name__ == "__main__":
    unittest.main()
