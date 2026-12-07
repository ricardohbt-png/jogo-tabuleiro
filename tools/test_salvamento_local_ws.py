"""Salvamento no navegador: as mensagens locais saem pelo adaptador _WS real do servidor.
Roda da raiz: python -X utf8 tools/test_salvamento_local_ws.py"""
import asyncio
import json
import os
import sys
import unittest

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, RAIZ)
import server as S


class AiohttpFalso:
    """Só o que o aiohttp oferece e o _WS usa: send_str."""
    def __init__(self):
        self.enviados = []

    async def send_str(self, texto):
        self.enviados.append(json.loads(texto))


class SalvamentoLocalWsTests(unittest.TestCase):
    def test_documento_local_chega_pelo_adaptador_real(self):
        cru = AiohttpFalso()
        ws = S._WS(cru)
        S._LOCAL_WS.setdefault("ana", set()).add(ws)
        try:
            asyncio.run(S._send_local_doc("ana", "savegames", "s1", {"nome": "Jogo"}))
        finally:
            S._LOCAL_WS.get("ana", set()).discard(ws)
        self.assertEqual(cru.enviados, [{"type": "local_document", "collection": "savegames",
                                         "key": "s1", "document": {"nome": "Jogo"}}])

    def test_handler_nao_usa_metodos_que_o_adaptador_nao_tem(self):
        # O _WS só oferece send e a iteração; send_json/closed quebram em produção.
        with open(os.path.join(RAIZ, "server.py"), encoding="utf-8") as f:
            fonte = f.read()
        self.assertFalse(".send_json(" in fonte, "server.py chama send_json, que o _WS não tem")
        self.assertFalse("socket.closed" in fonte, "server.py lê socket.closed, que o _WS não tem")


if __name__ == "__main__":
    unittest.main(verbosity=2)
