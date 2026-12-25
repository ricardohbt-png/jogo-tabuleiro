"""A resposta a um aviso aberto durante o próprio comando tem de ser lida na hora.

Passa pelo `server.handler` real, com uma única conexão (jogo Solo).
Roda da raiz: python -X utf8 tools/test_aviso_nao_trava.py
"""
import asyncio
import json
import os
import sys
import time
import unittest

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, RAIZ)
import server as S

NOME = "Chamas"


class WS:
    """Conexão falsa viva: responde ao aviso de chamas assim que ele chega."""

    def __init__(self):
        self.entrada = asyncio.Queue()
        self.sent = []

    def mandar(self, **msg):
        self.entrada.put_nowait(json.dumps(msg))

    def __aiter__(self):
        return self

    async def __anext__(self):
        m = await self.entrada.get()
        if m is None:
            raise StopAsyncIteration
        return m

    async def send(self, data):
        d = json.loads(data)
        self.sent.append(d)
        if d.get("type") == "fire_prompt":
            self.mandar(type="fire_choice", choice="action")

    async def close(self, *a, **k):
        pass


def sala():
    for r in S.rooms.values():
        for pid, p in r.players.items():
            if p.get("name") == NOME:
                return r, pid
    return None, None


async def ate(cond, limite=8.0):
    fim = time.monotonic() + limite
    while time.monotonic() < fim:
        if cond():
            return True
        await asyncio.sleep(0.02)
    return False


class EncerrarTurnoEmChamas(unittest.TestCase):
    def test_a_escolha_e_aplicada_sem_travar(self):
        async def cenario():
            ws = WS()
            conexao = asyncio.create_task(S.handler(ws))
            ws.mandar(type="create_room", name=NOME)
            ws.mandar(type="select_class", class_id="warrior")
            ws.mandar(type="start_game")
            ws.mandar(type="enter_dungeon")
            self.assertTrue(await ate(lambda: sala()[0] is not None and sala()[0].phase == "playing"))
            r, pid = sala()
            await r._liberar_intro_masmorra(True)
            self.assertTrue(await ate(lambda: r.current_pid() == pid))
            r.monsters.clear()
            r.initiative_order = [e for e in r.initiative_order if e["kind"] == "player"]
            r.initiative_index = 0
            p = r.players[pid]
            p.update(em_chamas_rodadas=3, chamas_agua_apaga=False)
            hp, rodada = p["hp"], r.round_num
            inicio = time.monotonic()
            ws.mandar(type="end_turn")
            apagou = await ate(lambda: p["em_chamas_rodadas"] == 0, 5.0)
            virou = await ate(lambda: r.round_num > rodada and r._smoke_command_task is None, 5.0)
            demorou = time.monotonic() - inicio
            ws.mandar(type="end_turn")          # a conexão continua atendendo
            seguiu = await ate(lambda: r.round_num > rodada + 1, 5.0)
            vivo = p["hp"]
            ws.entrada.put_nowait(None)
            await asyncio.wait_for(conexao, 10)
            self.assertTrue(apagou, "a escolha não foi aplicada")
            self.assertTrue(virou, "a rodada não seguiu")
            self.assertLess(demorou, 5.0)
            self.assertEqual(vivo, hp, "tomou dano mesmo apagando")
            self.assertTrue(seguiu, "a conexão parou de atender")
        asyncio.run(cenario())


if __name__ == "__main__":
    unittest.main()
