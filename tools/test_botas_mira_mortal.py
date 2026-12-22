"""Checks Deadly Aim Boots catalog, cooldown and additional damage."""
import json
import sys
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))
import server as S  # noqa: E402


def room_with_warrior():
    room = S.GameRoom("BOTAS_MIRA_MORTAL_TEST")
    player = S.make_player("p1", "Ana", "warrior", 0)
    player["gold"] = 5000
    room.players["p1"] = player
    room.player_order = ["p1"]
    room.phase = "city"
    room.round_num = 10

    async def noop(*args, **kwargs):
        pass

    room.send_to = noop
    room.gm_say = noop
    room.broadcast = noop
    room.push_state = noop
    room.broadcast_city_state = noop
    room.push_state_or_city = noop
    return room, player


class BotasMiraMortalTests(unittest.IsolatedAsyncioTestCase):
    def test_catalog_image_localization_and_all_merchant_stocks(self):
        items = {item["id"]: item for item in S.SHOP_MERCHANT
                 if item["id"] in {"botas_mira_mortal", "botas_mira_mortal_superior"}}
        self.assertEqual(set(items), {"botas_mira_mortal", "botas_mira_mortal_superior"})
        expected = {"botas_mira_mortal": (1500, "1d4"),
                    "botas_mira_mortal_superior": (2500, "2d4")}
        for item_id, (price, die) in expected.items():
            item = items[item_id]
            self.assertEqual(item["price"], price)
            self.assertEqual((item["item_slot"], item["effect"], item["value"]),
                             ("boots", "spd", 1))
            self.assertEqual(item["allowed_classes"], ["warrior"])
            self.assertEqual(item["mira_mortal_damage_die"], die)
            self.assertEqual(item["icon"], "assets/itens/botas_mira_mortal.png")
            self.assertTrue((ROOT / item["icon"]).is_file())
            self.assertIn(f"cat.item.{item_id}.nome", S.LANG_STRINGS)
            self.assertIn(f"cat.item.{item_id}.desc", S.LANG_STRINGS)
        shops = json.loads((ROOT / "city_shops.json").read_text(encoding="utf-8"))
        self.assertEqual(len(shops), 8)
        for city, stock in shops.items():
            for item_id in expected:
                self.assertEqual(stock["mercador"].count(item_id), 1, city)
        editor = (ROOT / "tools" / "editor_catalog.js").read_text(encoding="utf-8")
        for item_id, (_, die) in expected.items():
            self.assertIn(f'"{item_id}"', editor)
            self.assertIn(f'"mira_mortal_damage_die": "{die}"', editor)

    async def test_purchase_equip_movement_and_each_tier_cooldown(self):
        room, player = room_with_warrior()
        base_moves = room._moves_base(player)
        await room.handle_shop_buy("p1", "mercador", "botas_mira_mortal")
        index = next(i for i, item in enumerate(player["bag"])
                     if item["id"] == "botas_mira_mortal")
        await room.handle_equip_from_bag("p1", index)
        self.assertEqual(room._moves_base(player), base_moves + 1)
        target = {"id": "m1", "hp": 50, "resistances": []}
        room._apply_damage_types = lambda raw, *args, **kwargs: raw
        room._rolar_dado = lambda die: {"1d4": 3, "2d4": 7}[die]
        damage, boots = await room._aplicar_bonus_botas_mira_mortal(
            player, target, [1, 0], mira_certeira_ativada=False)
        self.assertEqual((damage, boots), (0, None))
        damage, boots = await room._aplicar_bonus_botas_mira_mortal(
            player, target, [1, 0], mira_certeira_ativada=True)
        self.assertEqual(damage, 3)
        self.assertEqual(boots["mira_mortal_ready_round"], 15)
        damage, _ = await room._aplicar_bonus_botas_mira_mortal(
            player, target, [1, 0], mira_certeira_ativada=True)
        self.assertEqual(damage, 0)
        await room.handle_unequip("p1", "boots")
        await room.handle_shop_buy("p1", "mercador", "botas_mira_mortal_superior")
        index = next(i for i, item in enumerate(player["bag"])
                     if item["id"] == "botas_mira_mortal_superior")
        await room.handle_equip_from_bag("p1", index)
        room.round_num = 15
        damage, boots = await room._aplicar_bonus_botas_mira_mortal(
            player, target, [1, 0], mira_certeira_ativada=True)
        self.assertEqual(damage, 7)
        self.assertEqual(boots["mira_mortal_ready_round"], 20)


if __name__ == "__main__":
    unittest.main()
