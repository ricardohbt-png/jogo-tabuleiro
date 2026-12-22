"""Decorações que ferem ao entrar também ferem quem COMEÇA o turno sobre elas.
Antes só a Chama Viva (2d4) cobrava no início do turno; fogueira (1d4), brasa no chão (1)
e moita espinhosa (1 físico) feriam só ao pisar. Roda da raiz:
python -X utf8 tools/test_dano_decor_inicio_turno.py"""
import asyncio, os, sys, unittest
RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, RAIZ)
import server as S


async def _nada(*a, **k): pass


def sala(tipo, pos=(5, 5)):
    r = S.GameRoom("DEC"); r.phase = "playing"; r.round_num = 2
    r.tiles = [[S.FLOOR] * S.MAP_W for _ in range(S.MAP_H)]; r.rooms = []; r.door_rooms = {}
    for n in ("send_to", "broadcast", "push_state", "gm_say"): setattr(r, n, _nada)
    r.decorations = [{"id": "d1", "type": tipo, "pos": list(pos), "facing": [0, 1]}]
    r._rebuild_decor_index()
    return r


def heroi(r, pos=(5, 5)):
    p = S.make_player("h", "H", "warrior", 0); p["id"] = "h"; p["pos"] = list(pos)
    p["hp"] = p["max_hp"] = 200
    r.players["h"] = p
    return p


DANOSAS = ("fogueira", "brasa_chao", "chama_viva", "moita_espinhosa")


class InicioDoTurno(unittest.TestCase):
    def test_quem_comeca_o_turno_sobre_a_decoracao_se_fere(self):
        for tipo in DANOSAS:
            r = sala(tipo); p = heroi(r)
            asyncio.run(r._processar_zona_molochus_inicio_turno(p))
            self.assertLess(p["hp"], 200, tipo)

    def test_fora_da_casa_nao_se_fere(self):
        for tipo in DANOSAS:
            r = sala(tipo); p = heroi(r, (9, 9))
            asyncio.run(r._processar_zona_molochus_inicio_turno(p))
            self.assertEqual(p["hp"], 200, tipo)

    def test_voo_segue_imune_a_fogueira_e_moita(self):
        for tipo in ("fogueira", "moita_espinhosa"):
            r = sala(tipo); p = heroi(r); p.update(voo=True, altura=2)
            asyncio.run(r._processar_zona_molochus_inicio_turno(p))
            self.assertEqual(p["hp"], 200, tipo)

    def test_inicio_de_turno_nao_cobra_movimento_de_novo(self):
        """O -1 de movimento da moita já vem no orçamento do turno (`_water_turn_moves`):
        o dano do início do turno não pode descontar de novo."""
        r = sala("moita_espinhosa"); p = heroi(r)
        p["moves_left"] = 5
        asyncio.run(r._processar_zona_molochus_inicio_turno(p))
        self.assertEqual(p["moves_left"], 5)
        self.assertFalse(p.get("_thorn_bush_penalty_applied"))

    def test_monstro_tambem(self):
        for tipo in DANOSAS:
            r = sala(tipo)
            d = next(x for x in S.MONSTER_DEFS if x["type"] == "goblin_combatente")
            m = S.make_monster(d, {"id": "r", "cx": 5, "cy": 5}); m["id"] = "m"; m["pos"] = [5, 5]
            m["hp"] = m["max_hp"] = 200; r.monsters["m"] = m
            asyncio.run(r._processar_zona_molochus_inicio_turno(m))
            self.assertLess(m["hp"], 200, tipo)

    def test_turno_completo_do_heroi_cobra_uma_vez(self):
        r = sala("brasa_chao"); p = heroi(r)
        asyncio.run(r._start_initiative_player_turn(p))
        self.assertEqual(p["hp"], 199)                       # brasa = 1, uma vez só


if __name__ == "__main__":
    unittest.main()
