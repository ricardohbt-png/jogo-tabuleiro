"""Checks Botas da Dança dos Ventos, merchant stock and both equipment bonuses."""
import json
import sys
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))
import server as S  # noqa: E402


def room_with_player(gold=3000):
    room = S.GameRoom("BOTAS_DANCA_VENTOS_TEST")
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


class BotasDancaVentosTests(unittest.IsolatedAsyncioTestCase):
    def test_item_image_translations_and_all_merchant_stocks(self):
        item = next(i for i in S.SHOP_MERCHANT if i["id"] == "botas_danca_dos_ventos")
        self.assertEqual(item["price"], 1300)
        self.assertEqual((item["item_slot"], item["effect"], item["value"]),
                         ("boots", "dex", 2))
        self.assertEqual(item["bonuses"], [{"effect": "spd", "value": 1}])
        self.assertTrue(item["magical"])
        self.assertEqual(item["icon"], "assets/itens/botas_danca_dos_ventos.png")
        self.assertTrue((ROOT / item["icon"]).is_file())
        self.assertIn("cat.item.botas_danca_dos_ventos.nome", S.LANG_STRINGS)
        self.assertIn("cat.item.botas_danca_dos_ventos.desc", S.LANG_STRINGS)
        shops = json.loads((ROOT / "city_shops.json").read_text(encoding="utf-8"))
        self.assertEqual(len(shops), 8)
        for city, stock in shops.items():
            self.assertEqual(stock["mercador"].count("botas_danca_dos_ventos"), 1, city)
        editor = (ROOT / "tools" / "editor_catalog.js").read_text(encoding="utf-8")
        self.assertIn('"botas_danca_dos_ventos"', editor)

    async def test_purchase_equipment_and_removal_apply_both_bonuses(self):
        room, player = room_with_player()
        starting_dex, starting_speed = player["dex"], player["spd"]
        await room.handle_shop_buy("p1", "mercador", "botas_danca_dos_ventos")
        index = next(i for i, item in enumerate(player["bag"])
                     if item["id"] == "botas_danca_dos_ventos")
        await room.handle_equip_from_bag("p1", index)
        self.assertEqual(player["gear"]["boots"]["id"], "botas_danca_dos_ventos")
        self.assertEqual(player["dex"], starting_dex + 2)
        self.assertEqual(player["spd"], starting_speed + 1)
        await room.handle_unequip("p1", "boots")
        self.assertEqual(player["dex"], starting_dex)
        self.assertEqual(player["spd"], starting_speed)


if __name__ == "__main__":
    unittest.main()
