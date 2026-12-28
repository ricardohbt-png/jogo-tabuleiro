"""Magias do mago que erguem esqueletos temporários, que podem virar permanentes.
Roda da raiz: python -X utf8 tools/test_erguer_esqueletos.py"""
import asyncio, os, sys, unittest
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import server as S


def run(c):
    return asyncio.run(c)


def sala(*magias):
    r = S.GameRoom("ESQ")
    r.erros = []; r.msgs = []
    async def nada(*a, **k): pass
    async def send_to(pid, m, *a, **k):
        if isinstance(m, dict) and m.get("type") == "error": r.erros.append(str(m.get("msg")))
    async def broadcast(m, *a, **k): r.msgs.append(m)
    r.gm_say = nada; r.push_state = nada; r.send_to = send_to; r.broadcast = broadcast
    r.phase = "playing"
    r.tiles = [[S.FLOOR] * 20 for _ in range(20)]
    r.rooms = [{"id": 0, "x": 0, "y": 0, "w": 20, "h": 20, "cx": 10, "cy": 10, "locked": False}]
    p = S.make_player("m", "Pedro", "mage", 0)
    p.update(pos=[5, 5], alive=True, level=5, room_id=0, fome=100, sede=100, max_fome=100, max_sede=100)
    p["magias_conhecidas"] = list(magias)
    r.players = {"m": p}
    r._is_turn = lambda pid: True
    r._is_turn_servos = lambda pid: True
    return r, p


def lancar(r, p, magia, *escolha):
    p["action_done"] = False
    run(r.handle_magia("m", {"magia_id": magia, "esqueletos": list(escolha)}))


def tipos(p):
    return sorted(a.get("esqueleto_tipo") for a in p.get("animados", []) if a.get("esqueleto_tipo"))


class Conjurar(unittest.TestCase):
    def test_primeiro_circulo_ergue_dois_sem_ocupar_slot(self):
        r, p = sala("erguer_esqueletos")
        antes = r._slots_disponiveis(p, "primeiro")
        lancar(r, p, "erguer_esqueletos", "humano", "animal")
        self.assertEqual(tipos(p), ["animal", "humano"], r.erros)
        self.assertEqual(r._slots_disponiveis(p, "primeiro"), antes - 1)
        for a in p["animados"]:
            self.assertEqual(a["slots"], 0)
            self.assertTrue(3 <= a["erguido_rodadas"] <= 6)
            self.assertTrue(a["senhor_da_morte"] and a["undead"])
            self.assertTrue(r._eh_morto_vivo_servo(a))
            self.assertEqual(a["vida_atual"], a["vida_max"])
        self.assertNotEqual(p["animados"][0]["pos"], p["animados"][1]["pos"])

    def test_segundo_e_terceiro_circulos(self):
        r, p = sala("erguer_guerreiros_osseos")
        lancar(r, p, "erguer_guerreiros_osseos", "besteiro", "armadurado")
        self.assertEqual(tipos(p), ["armadurado", "besteiro"], r.erros)
        besteiro = next(a for a in p["animados"] if a["esqueleto_tipo"] == "besteiro")
        self.assertTrue(any(atk.get("range") for atk in besteiro["attacks"]))
        r, p = sala("erguer_colosso_osseo")
        lancar(r, p, "erguer_colosso_osseo")
        self.assertEqual(tipos(p), ["grande"], r.erros)
        self.assertEqual(len(p["animados"][0]["attacks"]), 2)

    def test_escolha_errada_nao_cobra(self):
        r, p = sala("erguer_esqueletos")
        antes = (p["fome"], r._slots_disponiveis(p, "primeiro"))
        for escolha in ((), ("grande", "grande"), ("humano",), ("humano", "animal", "humano")):
            r.erros.clear()
            lancar(r, p, "erguer_esqueletos", *escolha)
            self.assertTrue(r.erros, escolha)
        self.assertEqual((p["fome"], r._slots_disponiveis(p, "primeiro")), antes)
        self.assertEqual(tipos(p), [])

    def test_sem_casa_livre_nao_cobra(self):
        r, p = sala("erguer_esqueletos")
        r._tile_livre_para_animado = lambda *a, **k: False
        antes = r._slots_disponiveis(p, "primeiro")
        lancar(r, p, "erguer_esqueletos", "humano", "humano")
        self.assertTrue(r.erros)
        self.assertEqual(r._slots_disponiveis(p, "primeiro"), antes)

    def test_so_uma_conjuracao_temporaria(self):
        r, p = sala("erguer_esqueletos", "erguer_colosso_osseo")
        p["animados"] = [{"id": "morto", "vida_atual": 5, "pos": [1, 1], "slots": 1, "owner": "m"}]
        lancar(r, p, "erguer_esqueletos", "humano", "humano")
        lancar(r, p, "erguer_colosso_osseo")
        self.assertEqual(tipos(p), ["grande"], r.erros)
        self.assertIn("morto", [a["id"] for a in p["animados"]])


class DuracaoEManutencao(unittest.TestCase):
    def setUp(self):
        self.r, self.p = sala("erguer_esqueletos")
        lancar(self.r, self.p, "erguer_esqueletos", "humano", "humano")

    def test_temporario_nao_paga_manutencao(self):
        vivos = self.p["animados"]
        unidades = self.r._unidades_manutencao_animados(vivos, self.p)
        self.assertEqual(self.r._custo_manutencao_animados(self.p, unidades), 0)

    def test_acaba_quando_a_duracao_zera(self):
        for a in self.p["animados"]:
            a["erguido_rodadas"] = 2
        run(self.r._tique_erguidos(self.p))
        self.assertEqual(len(self.p["animados"]), 2)
        run(self.r._tique_erguidos(self.p))
        self.assertEqual(self.p["animados"], [])

    def test_o_tique_roda_no_inicio_do_turno_do_mago(self):
        import inspect
        self.assertIn("_tique_erguidos", inspect.getsource(S.GameRoom._start_initiative_player_turn))

    def test_volta_para_a_cidade_desfaz_os_temporarios(self):
        import inspect
        self.assertIn("_desfazer_erguidos", inspect.getsource(S.GameRoom._voltar_para_cidade))


class TornarPermanente(unittest.TestCase):
    def setUp(self):
        self.r, self.p = sala("erguer_colosso_osseo")
        lancar(self.r, self.p, "erguer_colosso_osseo")
        self.a = self.p["animados"][0]
        self.a["vida_atual"] = 7

    def tornar(self):
        run(self.r.handle_tornar_permanente("m", self.a["id"]))

    def test_custa_20_e_ocupa_slots_pelo_nd(self):
        self.r._reviver_slots_max = lambda p: 6
        antes = (self.p["fome"], self.p["sede"])
        self.tornar()
        self.assertEqual((antes[0] - self.p["fome"], antes[1] - self.p["sede"]), (20, 20), self.r.erros)
        self.assertEqual(self.a["slots"], 2)           # ND 2, mesmo sem Reviver II
        self.assertNotIn("erguido_rodadas", self.a)
        self.assertEqual(self.a["vida_atual"], 7)      # fica como está
        run(self.r._tique_erguidos(self.p))
        self.assertIn(self.a, self.p["animados"])
        unidades = self.r._unidades_manutencao_animados(self.p["animados"], self.p)
        self.assertEqual(self.r._custo_manutencao_animados(self.p, unidades), 1)

    def test_sem_slot_recusa_sem_cobrar(self):
        self.r._reviver_slots_max = lambda p: 1
        antes = self.p["fome"]
        self.tornar()
        self.assertTrue(self.r.erros)
        self.assertEqual((self.p["fome"], self.a["slots"]), (antes, 0))

    def test_nao_vale_duas_vezes(self):
        self.r._reviver_slots_max = lambda p: 9
        self.tornar(); antes = self.p["fome"]; self.r.erros.clear()
        self.tornar()
        self.assertTrue(self.r.erros)
        self.assertEqual(self.p["fome"], antes)




class AVenda(unittest.TestCase):
    def _loja(self, cidade, loja):
        return {i["id"] for i in S._city_shop_items(cidade, loja)}

    def test_primeiro_circulo_em_todos_os_mercadores(self):
        cidades = [c for c in S.CITY_SHOPS if "grimorio_sono" in self._loja(c, "mercador")]
        self.assertGreaterEqual(len(cidades), 8)
        for cidade in cidades:
            self.assertIn("grimorio_erguer_esqueletos", self._loja(cidade, "mercador"), cidade)

    def test_segundo_e_terceiro_no_arcanus(self):
        estoque = self._loja("porto_saledo", "arcanus")
        self.assertIn("grimorio_erguer_guerreiros_osseos", estoque)
        self.assertIn("grimorio_erguer_colosso_osseo", estoque)


if __name__ == "__main__":
    unittest.main()
