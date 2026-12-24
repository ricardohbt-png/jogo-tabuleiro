"""Condições que tiram todas as ações fazem o personagem perder a vez.

Roda da raiz: python -X utf8 tools/test_condicoes_perdem_vez.py
"""
import asyncio
import os
import sys
import unittest

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from server import GameRoom, make_player


def sala(n=2):
    room = GameRoom("TEST")
    room.phase = "playing"
    room.turn_timer_enabled = False
    room.players = {}
    room.monsters = {}
    room.armadilhas = []
    room.log = []
    room.passou = []
    room.PAUSA_VEZ_PERDIDA_S = 0

    async def noop(*a, **k):
        pass

    async def narrar(texto, *a, **k):
        room.log.append(str(texto))

    async def avancar():
        room.passou.append(room.current_pid())

    room.gm_say = narrar
    room.broadcast = noop
    room.push_state = noop
    room.send_to = noop
    room._advance_initiative = avancar
    for i, cls in enumerate(["warrior", "mage"][:n]):
        p = make_player(f"p{i}", cls.title(), cls, i)
        p.update(class_id=cls, connected=True, alive=True, pos=[2 + i, 2])
        room.players[p["id"]] = p
    room.initiative_order = [{"kind": "player", "id": pid, "initiative": 10}
                             for pid in room.players]
    room.initiative_index = 0
    room.initiative_active = True
    return room


async def vez(room):
    room.initiative_task = None
    await room._activate_initiative_actor()
    if room.initiative_task:
        await room.initiative_task


class HeroiPerdeAVez(unittest.IsolatedAsyncioTestCase):
    async def assert_pulou(self, room, p):
        await vez(room)
        self.assertEqual(room.passou, [p["id"]], room.log)

    async def assert_jogou(self, room):
        await vez(room)
        self.assertEqual(room.passou, [], room.log)

    async def test_sem_condicao_joga(self):
        room = sala()
        await self.assert_jogou(room)

    async def test_petrificado_permanente_com_aliado_livre(self):
        room = sala()
        p = room.players["p0"]
        p.update(petrificado=True, petrificado_permanente=True)
        await self.assert_pulou(room, p)

    async def test_petrificado_de_uma_rodada_custa_uma_vez(self):
        room = sala()
        p = room.players["p0"]
        p.update(petrificado=True, petrificado_rodadas=1)
        await self.assert_pulou(room, p)
        self.assertFalse(p["petrificado"])
        room.passou.clear()
        await self.assert_jogou(room)

    async def test_sono_de_uma_rodada_custa_uma_vez(self):
        room = sala()
        p = room.players["p0"]
        p.update(dormindo=True, dormindo_rodadas=1)
        await self.assert_pulou(room, p)
        self.assertFalse(p.get("dormindo"))
        room.passou.clear()
        await self.assert_jogou(room)

    async def test_atordoado_ou_preso_em_rede(self):
        room = sala()
        p = room.players["p0"]
        p["perde_turno"] = True
        await self.assert_pulou(room, p)
        self.assertFalse(p.get("perde_turno"))

    async def test_paralisado_que_falha_perde_e_que_passa_joga(self):
        for passou in (False, True):
            room = sala()
            p = room.players["p0"]
            p.update(paralisado=True, paralisado_rodada_max=3, paralisado_rodadas=0)
            room._testar_save = lambda *a, **k: (passou, 1, 0, 1)
            if passou:
                await self.assert_jogou(room)
            else:
                await self.assert_pulou(room, p)

    async def test_paralisia_de_n_rodadas_custa_n_vezes(self):
        for maximo in (1, 2, 3):
            room = sala()
            p = room.players["p0"]
            p.update(paralisado=True, paralisado_rodada_max=maximo, paralisado_rodadas=0)
            room._testar_save = lambda *a, **k: (False, 1, 0, 1)
            for _ in range(maximo):
                room.passou.clear()
                await self.assert_pulou(room, p)
            self.assertFalse(p.get("paralisado"))
            room.passou.clear()
            await self.assert_jogou(room)

    async def test_controle_parcial_nao_pula(self):
        for extra in ({"derrubado_sem_movimento": True}, {"com_medo": True, "medo_rodadas": 2},
                      {"lento": True, "lento_rodadas": 2}, {"turbilhao_perde_acao": True}):
            room = sala()
            room.players["p0"].update(extra)
            await self.assert_jogou(room)

    async def test_grupo_todo_petrificado_para_sempre_nao_entra_em_laco(self):
        room = sala()
        for p in room.players.values():
            p.update(petrificado=True, petrificado_permanente=True)
        await self.assert_jogou(room)

    async def test_servos_de_quem_perdeu_a_vez_ainda_agem(self):
        room = sala()
        room.initiative_index = 1
        p = room.players["p1"]
        p["perde_turno"] = True
        p["animados"] = [{"id": "s1", "tipo": "zumbi", "vida_atual": 5, "pos": [4, 4],
                          "movimento": 3, "owner": "p1"}]
        await self.assert_jogou(room)
        self.assertEqual(room.animados_phase_pid, "p1", room.log)


class ServoIncapaz(unittest.IsolatedAsyncioTestCase):
    async def abrir(self, extra):
        room = sala()
        room.initiative_index = 1
        p = room.players["p1"]
        p["animados"] = [{"id": "s1", "tipo": "zumbi", "vida_atual": 5, "pos": [4, 4],
                          "movimento": 3, "owner": "p1", **extra}]
        await room.handle_end_turn("p1")
        return room

    async def test_servo_petrificado_ou_paralisado_fica_fora_da_fila(self):
        for extra in ({"petrificado": True, "petrificado_permanente": True},
                      {"petrificado": True, "petrificado_rodadas": 1},
                      {"paralisado": True, "paralisado_rodada_max": 9,
                       "paralisado_dificuldade": 99}):
            room = await self.abrir(extra)
            self.assertIsNone(room.animados_phase_pid, (extra, room.log))


class MonstroParalisado(unittest.IsolatedAsyncioTestCase):
    async def test_perde_a_ultima_vez_antes_de_se_soltar(self):
        room = sala(1)
        m = {"id": "m1", "type": "goblin", "name": "Goblin", "hp": 9, "max_hp": 9, "pos": [8, 8],
             "paralisado": True, "paralisado_rodada_max": 1, "paralisado_rodadas": 0}
        room.monsters = {"m1": m}
        room._testar_save = lambda *a, **k: (False, 1, 0, 1)
        self.assertFalse(await room._upkeep_inicio_turno_monstro(m, [m]))
        self.assertFalse(m.get("paralisado"))
        self.assertTrue(await room._upkeep_inicio_turno_monstro(m, [m]))


class MonstroPetrificado(unittest.IsolatedAsyncioTestCase):
    async def test_perde_a_vez_e_a_petrificacao_acaba(self):
        room = sala(1)
        m = {"id": "m1", "type": "goblin", "name": "Goblin", "hp": 9, "max_hp": 9, "pos": [8, 8],
             "petrificado": True, "petrificado_rodadas": 1}
        room.monsters = {"m1": m}
        agiu = []

        async def fase(mon):
            agiu.append(mon["id"])

        room.gm_phase = fase
        room.initiative_order = [{"kind": "monster", "id": "m1", "initiative": 10}]
        await vez(room)
        self.assertEqual(agiu, [])
        self.assertFalse(m["petrificado"], room.log)


if __name__ == "__main__":
    unittest.main()
