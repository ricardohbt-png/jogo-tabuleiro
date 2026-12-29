"""Contra-Ataque passivo: escolha de reação, custo no aceite e um por rodada."""
import asyncio
import sys
import unittest
sys.path.insert(0, "tools")
from test_projeteis import S, sala

class ContraAtaqueReacaoTests(unittest.IsolatedAsyncioTestCase):
    def setUp(self):
        self.room, self.hero = sala()
        self.room.SMOKE_REACTION_TIMEOUT = .1
        self.room.round_num = 3
        self.hero["guild_equip"]["tecnica"] = "tecnica_contra_ataque"
        self.hero["weapon"] = {"id":"machado_basico", "die":"1d8", "stat":"str"}
        self.hero["pos"] = [2, 2]
        self.attacker = {"id":"m1", "name":"Orc", "nome":"Orc", "pos":[2,3],
                         "hp":30, "max_hp":30, "ac":10, "ca":10}
        self.target = {"kind":"player", "obj":self.hero}
        self.prompts = []
        self.opened = asyncio.Event()
        async def send(pid, msg):
            if msg.get("type") == "smoke_reaction_prompt":
                self.prompts.append((pid,msg)); self.opened.set()
        self.room.send_to = send
        self.attacks = []
        async def attack(hero, monster): self.attacks.append((hero["id"],monster["id"]))
        self.room._ataque_basico_reativo = attack

    async def open_prompt(self):
        task = asyncio.create_task(self.room._prepare_counter_attack_reaction(
            self.attacker, self.target))
        await asyncio.wait_for(self.opened.wait(), 1)
        return task, self.room._smoke_reaction["request_id"]

    async def test_accept_spends_cost_attacks_and_has_no_cooldown(self):
        hunger, thirst = self.hero["fome"], self.hero["sede"]
        task, request = await self.open_prompt()
        await self.room.handle_smoke_reaction_choice("p1", {
            "request_id":request, "heroi":"p1", "usar":True,
            "item_id":"tecnica_contra_ataque"})
        await task
        self.assertEqual((self.hero["fome"],self.hero["sede"]),(hunger-4,thirst-4))
        self.assertEqual(self.room.tecnica_restante(self.hero,"tecnica_contra_ataque"),0)
        self.assertEqual(self.attacks,[("p1","m1")])

    async def test_decline_keeps_resources_and_technique_ready(self):
        self.hero["weapon"] = {"id":"hand_crossbow", "die":"1d4", "stat":"dex", "range":4}
        bolts = {"id":"virotes", "effect":"ammo", "ammo_type":"virotes", "ammo_count":3}
        self.hero["bag"] = [bolts]
        hunger, thirst = self.hero["fome"], self.hero["sede"]
        task, request = await self.open_prompt()
        await self.room.handle_smoke_reaction_choice("p1", {
            "request_id":request, "heroi":None, "usar":False})
        await task
        self.assertEqual((self.hero["fome"],self.hero["sede"]),(hunger,thirst))
        self.assertEqual(self.room.tecnica_restante(self.hero,"tecnica_contra_ataque"),0)
        self.assertEqual(bolts["ammo_count"],3)
        self.assertFalse(self.attacks)

    async def test_no_offer_without_equipped_technique_or_during_cooldown(self):
        self.hero["guild_equip"]["tecnica"] = None
        self.assertEqual(self.room._counter_attack_reaction_candidates(
            self.attacker,self.target),[])

    async def test_hand_crossbow_requires_and_consumes_one_bolt(self):
        self.hero["weapon"] = {"id":"hand_crossbow", "die":"1d4", "stat":"dex", "range":4}
        bolts = {"id":"virotes", "effect":"ammo", "ammo_type":"virotes", "ammo_count":3}
        self.hero["bag"] = [bolts]
        hunger, thirst = self.hero["fome"], self.hero["sede"]
        task, request = await self.open_prompt()
        await self.room.handle_smoke_reaction_choice("p1", {
            "request_id":request, "heroi":"p1", "usar":True,
            "item_id":"tecnica_contra_ataque"})
        await task
        self.assertEqual(bolts["ammo_count"],2)
        self.assertEqual((self.hero["fome"],self.hero["sede"]),(hunger-4,thirst-4))
        self.assertEqual(self.attacks,[("p1","m1")])

    async def test_hand_crossbow_without_bolts_has_no_reaction_offer(self):
        self.hero["weapon"] = {"id":"hand_crossbow", "die":"1d4", "stat":"dex", "range":4}
        self.hero["bag"] = []
        self.assertEqual(self.room._counter_attack_reaction_candidates(
            self.attacker,self.target),[])

    async def accept(self):
        task, request = await self.open_prompt()
        await self.room.handle_smoke_reaction_choice("p1", {
            "request_id":request, "heroi":"p1", "usar":True,
            "item_id":"tecnica_contra_ataque"})
        await task

    async def test_only_one_counter_attack_per_round(self):
        await self.accept()
        hunger, thirst = self.hero["fome"], self.hero["sede"]
        self.assertEqual(self.room._counter_attack_reaction_candidates(
            self.attacker,self.target),[])
        self.assertEqual((self.hero["fome"],self.hero["sede"]),(hunger,thirst))
        self.room.round_num += 1
        self.opened.clear()
        await self.accept()
        self.assertEqual(self.attacks,[("p1","m1"),("p1","m1")])

    async def test_declining_does_not_use_up_the_round(self):
        task, request = await self.open_prompt()
        await self.room.handle_smoke_reaction_choice("p1", {
            "request_id":request, "heroi":None, "usar":False})
        await task
        self.assertTrue(self.room._counter_attack_reaction_candidates(
            self.attacker,self.target))

    async def test_needs_only_four_food_and_water(self):
        self.hero["fome"] = self.hero["sede"] = 4
        self.assertTrue(self.room._counter_attack_reaction_candidates(
            self.attacker,self.target))
        self.hero["sede"] = 3
        self.assertEqual(self.room._counter_attack_reaction_candidates(
            self.attacker,self.target),[])

if __name__ == "__main__":
    unittest.main()
