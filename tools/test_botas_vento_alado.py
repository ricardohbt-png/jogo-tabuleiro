"""Checks Botas do Vento Alado, PNG, merchant stock and +3 movement."""
import json
import sys
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))
import server as S  # noqa: E402


def room_with_player(gold=5000):
    room = S.GameRoom("BOTAS_VENTO_ALADO_TEST")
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


class BotasVentoAladoTests(unittest.IsolatedAsyncioTestCase):
    def test_catalog_image_translation_and_merchant_stock(self):
        item = next(i for i in S.SHOP_MERCHANT if i["id"] == "botas_vento_alado")
        self.assertEqual(item["price"], 3500)
        self.assertEqual((item["item_slot"], item["effect"], item["value"]),
                         ("boots", "spd", 3))
        self.assertTrue(item["magical"])
        self.assertNotIn("allowed_classes", item)
        self.assertEqual(item["icon"], "assets/itens/botas_vento_alado.png")
        self.assertTrue((ROOT / item["icon"]).is_file())
        self.assertIn("cat.item.botas_vento_alado.nome", S.LANG_STRINGS)
        self.assertIn("cat.item.botas_vento_alado.desc", S.LANG_STRINGS)
        shops = json.loads((ROOT / "city_shops.json").read_text(encoding="utf-8"))
        self.assertEqual(len(shops), 8)
        for city, stock in shops.items():
            self.assertEqual(stock["mercador"].count("botas_vento_alado"), 1, city)
        editor = (ROOT / "tools" / "editor_catalog.js").read_text(encoding="utf-8")
        self.assertIn('"botas_vento_alado"', editor)

    async def test_purchase_equipment_and_removal_apply_three_movement(self):
        room, player = room_with_player()
        starting_speed = player["spd"]
        await room.handle_shop_buy("p1", "mercador", "botas_vento_alado")
        index = next(i for i, item in enumerate(player["bag"])
                     if item["id"] == "botas_vento_alado")
        await room.handle_equip_from_bag("p1", index)
        self.assertEqual(player["gear"]["boots"]["id"], "botas_vento_alado")
        self.assertEqual(player["spd"], starting_speed + 3)
        await room.handle_unequip("p1", "boots")
        self.assertEqual(player["spd"], starting_speed)


if __name__ == "__main__":
    unittest.main()
