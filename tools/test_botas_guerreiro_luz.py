"""Checks Paladin boots that enhance Warrior of Light conditionally."""
import json
import sys
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))
import server as S  # noqa: E402


def room_with_paladin(gold=4000):
    room = S.GameRoom("BOTAS_GUERREIRO_LUZ_TEST")
    paladin = S.make_player("p1", "Richard", "paladin", 0)
    paladin["gold"] = gold
    room.players["p1"] = paladin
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
    return room, paladin


class BotasGuerreiroLuzTests(unittest.IsolatedAsyncioTestCase):
    def test_catalog_png_localization_editor_and_all_merchant_stocks(self):
        items = {item["id"]: item for item in S.SHOP_MERCHANT
                 if item["id"] in {"botas_luz_vigilante", "botas_guarda_radiante"}}
        self.assertEqual(set(items), {"botas_luz_vigilante", "botas_guarda_radiante"})
        self.assertEqual(items["botas_luz_vigilante"]["price"], 1000)
        self.assertEqual(items["botas_guarda_radiante"]["price"], 1800)
        for item_id, item in items.items():
            self.assertEqual(item["allowed_classes"], ["paladin"])
            self.assertEqual((item.get("gdl_move_bonus"), item["item_slot"]), (1, "boots"))
            self.assertEqual(item["icon"], "assets/itens/botas_guardia_radiante.png")
            self.assertTrue((ROOT / item["icon"]).is_file())
            self.assertEqual(item.get("gdl_bonus_visao"), 1)
            self.assertIn(f"cat.item.{item_id}.nome", S.LANG_STRINGS)
            self.assertIn(f"cat.item.{item_id}.desc", S.LANG_STRINGS)
        self.assertEqual(items["botas_luz_vigilante"].get("gdl_bonus_ca", 0), 0)
        self.assertEqual(items["botas_guarda_radiante"].get("gdl_bonus_ca"), 1)
        shops = json.loads((ROOT / "city_shops.json").read_text(encoding="utf-8"))
        self.assertEqual(len(shops), 8)
        for city, stock in shops.items():
            for item_id in items:
                self.assertEqual(stock["mercador"].count(item_id), 1, city)
        editor = (ROOT / "tools" / "editor_catalog.js").read_text(encoding="utf-8")
        self.assertIn('"gdl_move_bonus": 1', editor)
        self.assertIn('"gdl_bonus_visao": 1', editor)
        self.assertIn('"gdl_bonus_ca": 1', editor)

    async def test_equipment_bonuses_only_apply_during_warrior_of_light(self):
        room, paladin = room_with_paladin()
        before_moves = room._moves_base(paladin)
        before_radius = room._get_raio_visao(paladin)
        before_ac = room._player_effective_ac(paladin)
        await room.handle_shop_buy("p1", "mercador", "botas_luz_vigilante")
        index = next(i for i, item in enumerate(paladin["bag"])
                     if item["id"] == "botas_luz_vigilante")
        await room.handle_equip_from_bag("p1", index)
        self.assertEqual(room._moves_base(paladin), before_moves + 1)
        self.assertEqual(room._get_raio_visao(paladin), before_radius)
        paladin["guerreiro_luz_ativo"] = True
        paladin["guerreiro_luz_bonus"] = {}
        paladin["guerreiro_luz_custo"] = {"fome": 0, "sede": 0}
        self.assertEqual(room._get_raio_visao(paladin), before_radius + 1)
        self.assertEqual(room._player_effective_ac(paladin), before_ac)
        self.assertEqual(paladin["guerreiro_luz_custo"], {"fome": 0, "sede": 0})
        await room.handle_unequip("p1", "boots")
        self.assertEqual(room._get_raio_visao(paladin), before_radius)
        self.assertEqual(room._moves_base(paladin), before_moves)

        await room.handle_shop_buy("p1", "mercador", "botas_guarda_radiante")
        index = next(i for i, item in enumerate(paladin["bag"])
                     if item["id"] == "botas_guarda_radiante")
        await room.handle_equip_from_bag("p1", index)
        self.assertEqual(room._get_raio_visao(paladin), before_radius + 1)
        self.assertEqual(room._player_effective_ac(paladin), before_ac + 1)
        paladin["guerreiro_luz_ativo"] = False
        self.assertEqual(room._get_raio_visao(paladin), before_radius)
        self.assertEqual(room._player_effective_ac(paladin), before_ac)


if __name__ == "__main__":
    unittest.main()
