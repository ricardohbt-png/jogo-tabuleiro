"""Lança Enorme (e variantes) é só de Guerreiro e Paladino.

Roda da raiz: python -X utf8 tools/test_lanca_enorme_classes.py
"""
import asyncio
import os
import sys
import unittest

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import server
from server import GameRoom, make_player

IDS = sorted(i["id"] for i in server.SHOP_WEAPONS if i["id"].startswith("lanca_enorme"))


class LancaEnorme(unittest.TestCase):
    def test_todas_as_variantes_restritas(self):
        self.assertGreater(len(IDS), 5)
        for ident in IDS:
            # sem metadados na instância: vale para loot e saves antigos
            self.assertEqual(sorted(server._weapon_allowed_classes({"id": ident}) or []),
                             ["paladin", "warrior"], ident)
            item = next(i for i in server.SHOP_WEAPONS if i["id"] == ident)
            self.assertEqual(sorted(item.get("allowed_classes") or []), ["paladin", "warrior"], ident)

    def test_equipar(self):
        for cls, pode in (("mage", False), ("warrior", True), ("paladin", True)):
            room = GameRoom("TEST")
            async def noop(*a, **k):
                pass
            room.send_to = noop
            p = make_player("p1", "A", cls, 0)
            p["class_id"] = cls
            p["gear"]["off_hand"] = None
            p["bag"] = [dict(next(i for i in server.SHOP_WEAPONS if i["id"] == "lanca_enorme"),
                             item_slot="weapon")]
            room.players = {"p1": p}
            self.assertEqual(asyncio.run(room._executar_equip_from_bag("p1", 0)), pode, cls)


if __name__ == "__main__":
    unittest.main()
