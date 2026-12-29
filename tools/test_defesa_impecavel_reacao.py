"""Reação voluntária da Defesa Impecável antes de ataques de monstros."""
import asyncio
import sys
import unittest
sys.path.insert(0, "tools")
from test_projeteis import S, sala

class DefesaImpecavelReacaoTests(unittest.IsolatedAsyncioTestCase):
    def setUp(self):
        self.room, self.hero = sala()
        self.room.SMOKE_REACTION_TIMEOUT = .1
        self.room.round_num = 2
        self.hero["guild_equip"]["tecnica"] = "tecnica_defesa_impecavel"
        self.hero["pos"] = [2, 2]
        self.monster = self.room.monsters["m1"]
        self.monster["pos"] = [2, 3]
        self.target = {"kind":"player", "obj":self.hero}
        self.prompted = asyncio.Event()
        async def send(pid,msg):
            if msg.get("type") == "smoke_reaction_prompt": self.prompted.set()
        self.room.send_to = send

    async def start(self):
        task = asyncio.create_task(self.room._prepare_smoke_reaction(self.monster,self.target))
        await asyncio.wait_for(self.prompted.wait(),1)
        return task,self.room._smoke_reaction["request_id"]

    async def test_accept_sets_defense_pays_and_starts_cooldown(self):
        hunger,thirst=self.hero["fome"],self.hero["sede"]
        task,request=await self.start()
        await self.room.handle_smoke_reaction_choice("p1",{
            "request_id":request,"heroi":"p1","usar":True,
            "item_id":"tecnica_defesa_impecavel"})
        effect=await task
        self.assertEqual(effect,{"disadvantage":True,"attack_penalty":0})
        self.assertEqual(self.hero["defesa_impecavel_ate"],self.room.round_num+1)
        self.assertEqual((self.hero["fome"],self.hero["sede"]),(hunger-4,thirst-4))
        self.assertEqual(self.room.tecnica_restante(self.hero,"tecnica_defesa_impecavel"),5)
        self.assertTrue(self.room._defesa_impecavel_ativa(self.hero))

    async def test_decline_keeps_cost_and_cooldown(self):
        hunger,thirst=self.hero["fome"],self.hero["sede"]
        task,request=await self.start()
        await self.room.handle_smoke_reaction_choice("p1",{
            "request_id":request,"heroi":None,"usar":False})
        effect=await task
        self.assertEqual(effect,{"disadvantage":False,"attack_penalty":0})
        self.assertEqual((self.hero["fome"],self.hero["sede"]),(hunger,thirst))
        self.assertEqual(self.room.tecnica_restante(self.hero,"tecnica_defesa_impecavel"),0)
        self.assertFalse(self.room._defesa_impecavel_ativa(self.hero))

    async def test_no_offer_in_cooldown_or_without_equipped_skill(self):
        self.hero["guild_equip"]["tecnica"] = None
        self.assertEqual(self.room._smoke_reaction_candidates(self.monster,self.target),[])
        self.hero["guild_equip"]["tecnica"] = "tecnica_defesa_impecavel"
        self.hero["technique_cooldowns"]["tecnica_defesa_impecavel"] = self.room.round_num+1
        self.assertEqual(self.room._smoke_reaction_candidates(self.monster,self.target),[])

if __name__ == "__main__": unittest.main()
