"""Checks the Bard-exclusive Heroic Rhythm Shoes and Heroic Song bonuses."""
import json
import sys
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))
import server as S  # noqa: E402


def room_with_bard(gold=3000):
    room = S.GameRoom("SAPATOS_COMPASSO_HEROICO_TEST")
    bard = S.make_player("p1", "Ana", "bard", 0)
    ally = S.make_player("p2", "Beto", "warrior", 1)
    bard["gold"] = gold
    bard["pos"] = [2, 2]
    ally["pos"] = [8, 2]
    room.players.update(p1=bard, p2=ally)
    room.player_order = ["p1", "p2"]
    room.phase = "city"

    async def noop(*args, **kwargs):
        pass

    room.send_to = noop
    room.gm_say = noop
    room.broadcast = noop
    room.push_state = noop
    room.broadcast_city_state = noop
    room.push_state_or_city = noop
    return room, bard, ally


class SapatosCompassoHeroicoTests(unittest.IsolatedAsyncioTestCase):
    def test_catalog_image_localization_and_all_merchant_stocks(self):
        item = next(i for i in S.SHOP_MERCHANT if i["id"] == "sapatos_compasso_heroico")
        self.assertEqual(item["price"], 1500)
        self.assertEqual(item["item_slot"], "boots")
        self.assertEqual(item["allowed_classes"], ["bard"])
        self.assertEqual(item["icon"], "assets/itens/sapatos_compasso_heroico.png")
        self.assertTrue((ROOT / item["icon"]).is_file())
        self.assertIn("cat.item.sapatos_compasso_heroico.nome", S.LANG_STRINGS)
        self.assertIn("cat.item.sapatos_compasso_heroico.desc", S.LANG_STRINGS)
        shops = json.loads((ROOT / "city_shops.json").read_text(encoding="utf-8"))
        self.assertEqual(len(shops), 8)
        for city, stock in shops.items():
            self.assertEqual(stock["mercador"].count("sapatos_compasso_heroico"), 1, city)
        editor = (ROOT / "tools" / "editor_catalog.js").read_text(encoding="utf-8")
        self.assertIn('"sapatos_compasso_heroico"', editor)

    async def test_purchase_equip_song_movement_and_extended_radius(self):
        room, bard, ally = room_with_bard()
        base_moves = room._moves_base(bard)
        await room.handle_shop_buy("p1", "mercador", "sapatos_compasso_heroico")
        index = next(i for i, item in enumerate(bard["bag"])
                     if item["id"] == "sapatos_compasso_heroico")
        await room.handle_equip_from_bag("p1", index)
        self.assertEqual(bard["gear"]["boots"]["id"], "sapatos_compasso_heroico")
        self.assertEqual(room._cancao_raio_efetivo(bard), S.CANCAO_RAIO)
        bard["cancao_ativa"] = True
        self.assertEqual(room._moves_base(bard), base_moves + 1)
        self.assertEqual(room._cancao_raio_efetivo(bard), S.CANCAO_RAIO + 1)
        await room._aplicar_buffs_cancao(bard)
        self.assertIn("buffs_cancao", ally)
        await room.handle_unequip("p1", "boots")
        self.assertIsNone(bard["gear"].get("boots"))
        self.assertNotIn("buffs_cancao", ally)
        self.assertEqual(room._moves_base(bard), base_moves)
        self.assertEqual(room._cancao_raio_efetivo(bard), S.CANCAO_RAIO)
        bard["cancao_ativa"] = False


if __name__ == "__main__":
    unittest.main()
