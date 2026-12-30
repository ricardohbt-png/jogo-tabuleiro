"""Livro da Campanha, "E se…?": o servidor decide o que aparece, com a regra do jogo.
Roda da raiz: python -X utf8 tools/test_previa_historia.py"""
import asyncio
import json
import os
import sys
import unittest

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, RAIZ)
import server as S  # noqa: E402

IMG = "assets/story/a.png"
BLOCOS = [
    {"slides": [{"text": "sempre"},
                {"text": "morta", "requisito": {"fato": "elara_morta"}},
                {"text": "viva", "requisito": {"sem_fato": "elara_morta"}}],
     "audio": "assets/story/m.mp3"},
    {"slides": [{"text": "mago", "image": IMG, "requisito": {"heroi_no_grupo": "mage"}},
                {"text": "item", "requisito": {"item_id": "anel"}, "negar": True},
                {"text": "nivel", "requisito": {"nivel_grupo_min": 3}},
                {"text": ""}]},
]


def previa(**cenario):
    ok, res = S._previa_historia({"blocos": BLOCOS, "cenario": cenario})
    assert ok, res
    return res


class Previa(unittest.TestCase):
    def test_sem_nada_marcado(self):
        r = previa()
        self.assertEqual(r["mantidos"], [True, False, True, False, True, False, False])
        self.assertEqual([s["text"] for s in r["beat"]["slides"]], ["sempre", "viva", "item"])
        self.assertEqual(r["beat"]["audio"], "assets/story/m.mp3")
        self.assertNotIn("requisito", r["beat"]["slides"][1])

    def test_com_o_que_aconteceu(self):
        r = previa(fatos=["elara_morta"], herois=["mage"], itens=["anel"], nivel=3)
        self.assertEqual(r["mantidos"], [True, True, False, True, False, True, False])
        self.assertEqual(r["beat"]["slides"][2]["image"], IMG)

    def test_entrada_estranha_nao_derruba(self):
        for msg in ({}, {"blocos": "x"}, {"blocos": [1, None], "cenario": {"fatos": "x", "herois": [7]}}):
            ok, res = S._previa_historia(msg)
            self.assertTrue(ok, res)
            self.assertIsNone(res["beat"])

    def test_bloco_so_com_espacos_nao_desalinha(self):
        ok, res = S._previa_historia({"blocos": ["   ", {"slides": [{"text": "x"}]}]})
        self.assertEqual(res["mantidos"], [True])

    def test_dado_quebrado_vira_erro_respondido(self):
        for slide in ({"cinematica": []}, {"text": "a", "requisito": {"renome_min": float("inf")}}):
            ok, res = S._previa_historia({"blocos": [{"slides": [slide]}]})
            self.assertFalse(ok)
            self.assertIsInstance(res, str)

    def test_cada_previa_tem_chave_propria(self):
        self.assertNotEqual(previa()["beat"]["key"], previa()["beat"]["key"])

    def test_pelo_servidor(self):
        """A mensagem do editor tem de voltar pela conexão, não só a função responder."""
        class Conexao:
            def __init__(self):
                self.entrada = [json.dumps({"type": "preview_story", "upload_id": 7,
                                            "blocos": BLOCOS, "cenario": {}})]
                self.saida = []
                self.remote_address = ("127.0.0.1", 0)

            def __aiter__(self):
                return self

            async def __anext__(self):
                if not self.entrada:
                    raise StopAsyncIteration
                return self.entrada.pop(0)

            async def send(self, texto):
                self.saida.append(json.loads(texto))

        c = Conexao()
        asyncio.run(S.handler(c))
        resposta = [m for m in c.saida if m.get("upload_id") == 7]
        self.assertEqual(len(resposta), 1, c.saida)
        self.assertEqual(resposta[0]["type"], "upload_result")
        self.assertTrue(resposta[0]["ok"])
        self.assertEqual(resposta[0]["config"]["mantidos"][0], True)


if __name__ == "__main__":
    unittest.main()
