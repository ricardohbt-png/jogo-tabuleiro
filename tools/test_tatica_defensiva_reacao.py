"""Tática Defensiva como escolha reativa antes de ataques contra aliados."""
import asyncio
import sys
import unittest
sys.path.insert(0, "tools")
from test_projeteis import S, sala

class TaticaDefensivaReacaoTests(unittest.IsolatedAsyncioTestCase):
    def setUp(self):
        self.room, self.protector = sala()
        self.room.SMOKE_REACTION_TIMEOUT = .1
        self.room.round_num = 2
        self.protector["guild_equip"]["tecnica"] = "tecnica_tatica_defensiva"
        self.protector["pos"] = [2, 2]
        self.ally = S.make_player("p2", "Ana", "cleric", 1)
        self.ally.update(alive=True, connected=True, pos=[3,2], hp=20, max_hp=20, fome=20, sede=20)
        self.room.players["p2"] = self.ally
        self.room.connections["p2"] = object()
        self.monster = self.room.monsters["m1"]
        self.monster["pos"] = [3,3]
        self.target = {"kind":"player", "obj":self.ally}
        self.prompted = asyncio.Event()
        async def send(pid,msg):
            if msg.get("type") == "smoke_reaction_prompt": self.prompted.set()
        self.room.send_to = send

    async def start(self):
        task=asyncio.create_task(self.room._prepare_smoke_reaction(self.monster,self.target))
        await asyncio.wait_for(self.prompted.wait(),1)
        return task,self.room._smoke_reaction["request_id"]

    async def test_accept_protects_attacked_ally_and_splits_attack_damage(self):
        hunger,thirst=self.protector["fome"],self.protector["sede"]
        task,request=await self.start()
        await self.room.handle_smoke_reaction_choice("p1",{
            "request_id":request,"heroi":"p1","usar":True,
            "item_id":"tecnica_tatica_defensiva"})
        effect=await task
        self.assertEqual(effect,{"disadvantage":False,"attack_penalty":0})
        self.assertEqual(self.protector["tatica_alvo"],"p2")
        self.assertGreaterEqual(self.protector["tatica_ate"],self.room.round_num+1)
        self.assertLessEqual(self.protector["tatica_ate"],self.room.round_num+4)
        self.assertEqual((self.protector["fome"],self.protector["sede"]),(hunger-4,thirst-4))
        self.assertEqual(self.room.tecnica_restante(self.protector,"tecnica_tatica_defensiva"),5)
        damage,transfer=await self.room._processar_dano_protetor("p2",10)
        self.assertEqual(damage,5)
        self.assertEqual((transfer[0]["id"],transfer[1]),("p1",5))

    async def test_decline_keeps_resources_and_does_not_protect(self):
        hunger,thirst=self.protector["fome"],self.protector["sede"]
        task,request=await self.start()
        await self.room.handle_smoke_reaction_choice("p1",{
            "request_id":request,"heroi":None,"usar":False})
        effect=await task
        self.assertEqual(effect,{"disadvantage":False,"attack_penalty":0})
        self.assertEqual((self.protector["fome"],self.protector["sede"]),(hunger,thirst))
        self.assertIsNone(self.protector.get("tatica_alvo"))
        self.assertEqual(self.room.tecnica_restante(self.protector,"tecnica_tatica_defensiva"),0)

    async def test_no_reaction_outside_radius_or_during_cooldown(self):
        self.ally["pos"]=[8,2]
        self.assertFalse(any(c["item_id"]=="tecnica_tatica_defensiva"
                             for c in self.room._smoke_reaction_candidates(self.monster,self.target)))
        self.ally["pos"]=[3,2]
        self.protector["technique_cooldowns"]["tecnica_tatica_defensiva"]=self.room.round_num+1
        self.assertFalse(any(c["item_id"]=="tecnica_tatica_defensiva"
                             for c in self.room._smoke_reaction_candidates(self.monster,self.target)))

if __name__ == "__main__": unittest.main()
