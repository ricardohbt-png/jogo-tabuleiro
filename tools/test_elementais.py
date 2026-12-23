"""Elemental conjurado pelo clérigo segue a ficha da criatura, como o servo do Senhor da Morte.
Roda da raiz: python -X utf8 tools/test_elementais.py"""
import asyncio, os, sys, unittest
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import server as S


def run(c):
    return asyncio.run(c)


def sala(tipo, dist=1):
    r = S.GameRoom("ELE")
    r.erros = []; r.msgs = []
    async def nada(*a, **k): pass
    async def send_to(pid, m, *a, **k):
        if isinstance(m, dict) and m.get("type") == "error": r.erros.append(str(m.get("msg")))
    async def broadcast(m, *a, **k): r.msgs.append(m)
    r.gm_say = nada; r.push_state = nada; r.send_to = send_to; r.broadcast = broadcast
    r.phase = "playing"
    r.tiles = [[S.FLOOR] * 20 for _ in range(20)]
    r.rooms = [{"id": 0, "x": 0, "y": 0, "w": 20, "h": 20, "cx": 10, "cy": 10, "locked": False}]
    p = S.make_player("c", "Lewis", "cleric", 0)
    p.update(pos=[3, 3], alive=True, level=5, room_id=0)
    r.players = {"c": p}
    conjurar(r, tipo)
    a = p["animados"][0]; a["pos"] = [3, 5]
    alvo = S.make_monster(next(d for d in S.MONSTER_DEFS if d["type"] == "ogro_clava"), r.rooms[0])
    alvo.update(pos=[3 + dist, 5], hp=999, max_hp=999, ac=1, room_id=0, alertado=True,
                size=[1, 1], porte="medio", resistances=[], weaknesses=[], immunities=[])
    r.monsters = {alvo["id"]: alvo}
    r._is_turn_servos = lambda pid: True
    janela(r)
    return r, p, a, alvo


def conjurar(r, tipo):
    run(r._executar_conjurar_elemental(r.players["c"], S.GRIMORIO["conjurar_elemental"], {"tipo_elemental": tipo}))


def janela(r):
    r.animados_phase_pid = "c"
    r.animados_order = [a["id"] for a in r.players["c"]["animados"]]
    r.animados_done = set(); r.prisioneiros_done = set()


def atacar(r, a, alvo):
    S.random.seed(5)
    run(r.handle_atacar_animado("c", a["id"], alvo["id"], alvo["pos"]))


def abrir_janela_de_novo(r):
    r.animados_phase_pid = None; r.initiative_active = False
    run(r.handle_end_turn("c"))


class UmPorClerigo(unittest.TestCase):
    def test_conjurar_outro_dispensa_o_anterior(self):
        r, p, a, alvo = sala("fogo")
        conjurar(r, "agua")
        self.assertEqual([x["tipo_elemental"] for x in p["animados"]], ["agua"])
        self.assertFalse([m for m in r.msgs if m.get("type") == "explosion_area"])

    def test_mortos_animados_nao_sao_tocados(self):
        r, p, a, alvo = sala("fogo")
        p["animados"].append({"id": "morto", "vida_atual": 5, "pos": [1, 1], "slots": 1})
        conjurar(r, "ar")
        self.assertIn("morto", [x["id"] for x in p["animados"]])

    def test_ficha_tem_ca(self):
        r, p, a, alvo = sala("pedra")
        self.assertEqual(a["ca"], a["ac"])


class DefesaSegueAFicha(unittest.TestCase):
    def apanha(self, tipo, dano=10, categoria="contundente"):
        r, p, a, alvo = sala(tipo)
        a["altura"] = 0        # no chão: o golpe corpo a corpo alcança
        antes = a["vida_atual"]
        atk = {"name": "Golpe", "atk_bonus": 40, "damage": str(dano), "damage_types": ["physical"],
               "categoria": categoria, "num_attacks": 1}
        original = S.random.randint
        S.random.randint = lambda x, y: 10 if y == 20 else original(x, y)    # sem crítico
        try:
            run(r._execute_one_monster_attack(alvo, atk, {"kind": "animado", "obj": a}))
        finally:
            S.random.randint = original
        return antes - a["vida_atual"]

    def test_pedra_contundente_ignora_reducao(self):
        self.assertEqual(self.apanha("pedra"), 12)

    def test_gelo_reduz_so_uma_vez(self):
        self.assertEqual(self.apanha("gelo"), 5)     # -3 físico, -2 núcleo frio

    def test_ar_conjurado_sofre_metade_do_fisico(self):
        self.assertEqual(self.apanha("ar"), 5)
        ficha = next(d for d in S.MONSTER_DEFS if d["type"] == "elemental_ar")
        self.assertIn("physical", ficha["immunities"], "o monstro inimigo continua imune")
        r, p, a, alvo = sala("ar")
        self.assertIn("paralisia", a["immunities"])

    def test_ar_voa_baixo_e_o_corpo_a_corpo_alcanca(self):
        r, p, a, alvo = sala("ar")
        self.assertEqual((a["altura"], a["altura_max"]), (1, 1))
        antes = a["vida_atual"]
        atk = {"name": "Golpe", "atk_bonus": 40, "damage": "10", "damage_types": ["physical"], "num_attacks": 1}
        run(r._execute_one_monster_attack(alvo, atk, {"kind": "animado", "obj": a}))
        self.assertLess(a["vida_atual"], antes)

    def test_imunidade_continua_valendo_no_dano_direto(self):
        r, p, a, alvo = sala("fogo")
        run(r._dano_em_alvo(a, 9, "fire", None))
        self.assertEqual(a["vida_atual"], a["vida_max"])


class EfeitosDeAcertoEmMonstro(unittest.TestCase):
    def test_gelo_reduz_movimento_e_acumula(self):
        r, p, a, alvo = sala("gelo")
        mov = alvo["movement"]
        atacar(r, a, alvo)
        self.assertEqual(alvo["movement"], mov - 1)
        a["acted"] = False
        atacar(r, a, alvo)
        self.assertEqual(alvo["movement"], mov - 2)

    def test_ar_empurra(self):
        r, p, a, alvo = sala("ar", 1)
        alvo["pos"] = [4, 5]
        atacar(r, a, alvo)
        self.assertEqual(alvo["pos"], [5, 5])

    def test_agua_prende_afoga_e_o_alvo_nao_anda(self):
        r, p, a, alvo = sala("agua")
        atacar(r, a, alvo)
        self.assertEqual(alvo.get("preso_por"), a["id"])
        self.assertIs(r._captor_ativo(alvo), a)
        pv = alvo["hp"]
        abrir_janela_de_novo(r)
        self.assertLess(alvo["hp"], pv)

    def test_criatura_grande_nao_e_presa(self):
        r, p, a, alvo = sala("agua")
        alvo["size"] = [2, 2]
        atacar(r, a, alvo)
        self.assertFalse(alvo.get("preso"))

    def test_dispensar_solta_o_preso(self):
        r, p, a, alvo = sala("agua")
        atacar(r, a, alvo)
        run(r.handle_dispensar_animado("c", a["id"]))
        self.assertFalse(alvo.get("preso"))

    def test_morte_do_elemental_solta_o_preso(self):
        r, p, a, alvo = sala("agua")
        atacar(r, a, alvo)
        run(r._animado_morre(a))
        self.assertFalse(alvo.get("preso"))


class NaVezDoElemental(unittest.TestCase):
    def test_mare_viva_recupera_perto_da_agua(self):
        r, p, a, alvo = sala("agua", 4)
        r.materiais = {(3, 5): "agua"}
        a["vida_atual"] = 10
        abrir_janela_de_novo(r)
        self.assertGreater(a["vida_atual"], 10)

    def test_impacto_devastador_so_parado(self):
        r, p, a, alvo = sala("pedra", 3)
        abrir_janela_de_novo(r)
        self.assertEqual(r._impacto_devastador_bonus(a), 4)
        run(r.handle_mover_animado("c", a["id"], 1, 0))
        self.assertEqual(r._impacto_devastador_bonus(a), 0)


class AtravessarInimigos(unittest.TestCase):
    def test_fogo_atravessa_e_queima(self):
        r, p, a, alvo = sala("fogo")
        alvo["pos"] = [4, 5]; a["moves_left"] = 6
        run(r.handle_mover_animado_caminho("c", a["id"], [[1, 0], [1, 0]]))
        self.assertEqual(a["pos"], [5, 5], r.erros)
        self.assertLess(alvo["hp"], 999)
        self.assertEqual(a["moves_left"], 4)

    def test_nao_termina_em_cima(self):
        r, p, a, alvo = sala("ar")
        alvo["pos"] = [4, 5]; a["moves_left"] = 6
        run(r.handle_mover_animado_caminho("c", a["id"], [[1, 0]]))
        self.assertEqual(a["pos"], [3, 5])
        self.assertTrue(r.erros)

    def test_pedra_continua_bloqueada(self):
        r, p, a, alvo = sala("pedra")
        alvo["pos"] = [4, 5]; a["moves_left"] = 6
        run(r.handle_mover_animado_caminho("c", a["id"], [[1, 0], [1, 0]]))
        self.assertEqual(a["pos"], [3, 5])


class Altura(unittest.TestCase):
    def test_ar_sobe_e_desce_gastando_movimento(self):
        r, p, a, alvo = sala("ar", 4)
        a["moves_left"] = 3
        run(r.handle_alterar_altura("c", 1, animado_id=a["id"]))
        self.assertEqual((a["altura"], a["moves_left"]), (1, 3), "1 é o teto")
        run(r.handle_alterar_altura("c", -1, animado_id=a["id"]))
        self.assertEqual((a["altura"], a["moves_left"]), (0, 2), r.erros)
        run(r.handle_alterar_altura("c", 1, animado_id=a["id"]))
        self.assertEqual((a["altura"], a["moves_left"]), (1, 1))

    def test_quem_nao_voa_e_quem_esta_sem_movimento(self):
        r, p, a, alvo = sala("pedra", 4)
        run(r.handle_alterar_altura("c", 1, animado_id=a["id"]))
        self.assertTrue(r.erros)
        r, p, a, alvo = sala("ar", 4)
        a["moves_left"] = 0
        run(r.handle_alterar_altura("c", 1, animado_id=a["id"]))
        self.assertEqual(a["altura"], 1)


if __name__ == "__main__":
    unittest.main()
