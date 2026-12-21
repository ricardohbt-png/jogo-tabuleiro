"""Escudo direcional: 100% pela frente, 50% (para cima) pelo flanco, 0 pelas costas.
Roda da raiz: python -X utf8 tools/test_escudo_direcional.py
Spec: docs/superpowers/specs/2026-12-21-escudo-direcional-design.md"""
import asyncio, math, os, sys, unittest
from copy import deepcopy
RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, RAIZ)
import server as S


async def _nada(*a, **k): pass


def sala():
    r = S.GameRoom("ESC"); r.phase = "playing"; r.round_num = 1
    r.tiles = [[S.FLOOR] * S.MAP_W for _ in range(S.MAP_H)]
    r.rooms = []; r.door_rooms = {}
    for n in ("send_to", "broadcast", "push_state", "gm_say"): setattr(r, n, _nada)
    return r


def escudo(id_):
    return deepcopy(next(i for i in S.SHOP_ARMORS if i["id"] == id_))


def heroi(r, classe="warrior", escudo_id=None, pos=(10, 10), facing=(0, 1)):
    p = S.make_player("h", "H", classe, 0); p["id"] = "h"
    p["pos"] = list(pos); p["facing"] = list(facing)
    if escudo_id:
        p["gear"]["off_hand"] = S._normalizar_item_defesa_equipavel(escudo(escudo_id))
        S._recalculate_ac(p)
    r.players["h"] = p
    return p


def monstro(r, tipo, pos, facing=(0, 1), escudo_id=None):
    d = next(x for x in S.MONSTER_DEFS if x["type"] == tipo)
    m = S.make_monster(d, {"id": "r", "cx": pos[0], "cy": pos[1]})
    m["id"] = f"m_{tipo}_{pos[0]}_{pos[1]}"; m["pos"] = list(pos); m["facing"] = list(facing)
    m["alertado"] = True
    if escudo_id:
        item = escudo(escudo_id)
        m["equipped_items"] = [i for i in m.get("equipped_items", []) if i != escudo_id] + [escudo_id]
        m["equipment_items"] = [i for i in m.get("equipment_items", [])
                                if not (i.get("kind") == "shield")] + [item]
    r.monsters[m["id"]] = m
    return m


# Atacantes em torno de um alvo em (10,10) olhando para o sul (facing [0,1]).
FRENTE, FLANCO, COSTAS = (10, 12), (12, 10), (10, 8)


class Nucleo(unittest.TestCase):
    def test_fator_por_setor(self):
        r = sala(); h = heroi(r)
        for pos, esperado in ((FRENTE, 1.0), (FLANCO, 0.5), ((8, 10), 0.5), (COSTAS, 0.0)):
            a = monstro(r, "goblin_combatente", pos)
            self.assertEqual(r._fator_escudo(a, h), esperado, pos)
        a = monstro(r, "goblin_combatente", FRENTE)
        h["paralisado"] = True
        self.assertEqual(r._fator_escudo(a, h), 0.0)          # incapaz = costas
        h["paralisado"] = False
        self.assertEqual(r._fator_escudo(None, h), 1.0)        # sem atacante: escudo cheio
        self.assertEqual(r._fator_escudo(a, None), 1.0)

    def test_arredondamento(self):
        r = sala()
        for valor, fator, esperado in ((1, .5, 1), (2, .5, 1), (3, .5, 2), (4, .5, 2),
                                       (3, 0.0, 0), (3, 1.0, 3), (0, .5, 0)):
            self.assertEqual(r._escudo_efetivo(valor, fator), esperado, (valor, fator))

    def test_tabela_do_catalogo(self):
        r = sala()
        escudos = [i for i in S.SHOP_ARMORS if i.get("kind") == "shield"]
        self.assertGreater(len(escudos), 20)
        for item in escudos:
            for valor in (int(item.get("ac_bonus", 0)), int(item.get("damage_reduction", 0))):
                self.assertEqual(r._escudo_efetivo(valor, 1.0), valor)
                self.assertEqual(r._escudo_efetivo(valor, 0.5), math.ceil(valor / 2))
                self.assertEqual(r._escudo_efetivo(valor, 0.0), 0)
                if valor > 0:
                    self.assertGreater(r._escudo_efetivo(valor, 0.5), 0, item["id"])

    def test_ca_escudo_heroi(self):
        r = sala()
        self.assertEqual(r._ca_escudo(heroi(r)), 0)
        self.assertEqual(r._ca_escudo(heroi(r, escudo_id="escudo_g")), 2)
        self.assertEqual(r._ca_escudo(heroi(r, "paladin", "escudo_g")), 2)

    def test_ca_escudo_guarda_maxima(self):
        r = sala(); p = heroi(r, "paladin", "escudo_g")
        p["guild_equip"] = {"tecnica": "guarda_maxima"}
        S._recalculate_ac(p)
        self.assertTrue(S.tem_tecnica_equipada(p, "guarda_maxima"))
        self.assertEqual(r._ca_escudo(p), 4)

    def test_ca_escudo_com_corrosao(self):
        r = sala(); p = heroi(r, escudo_id="escudo_g")
        c = r._corr(p); c["escudo_com_ca"] = True; c["escudo_lvl"] = 1
        self.assertEqual(r._ca_escudo(p), 1)                  # a corrosão já cancelou 1
        c["escudo_lvl"] = 9
        self.assertEqual(r._ca_escudo(p), 0)                  # nunca negativo

    def test_ca_escudo_monstro(self):
        r = sala()
        m = monstro(r, "goblin_combatente", (5, 5), escudo_id="escudo_g")
        self.assertEqual(r._ca_escudo(m), 2)
        m["equipment_items"][-1]["corrosion_destroyed"] = True
        self.assertEqual(r._ca_escudo(m), 0)
        sem = monstro(r, "goblin_combatente", (7, 7))
        sem["equipment_items"] = []
        self.assertEqual(r._ca_escudo(sem), 0)


class CaDirecional(unittest.TestCase):
    def test_ataque_de_monstro_contra_heroi(self):
        r = sala(); h = heroi(r, escudo_id="escudo_g")        # escudo soma CA 2
        base = r._player_effective_ac(h)
        for pos, perda in ((FRENTE, 0), (FLANCO, 1), (COSTAS, 2)):
            a = monstro(r, "goblin_combatente", pos)
            self.assertEqual(r._player_effective_ac(h, a), base - perda, pos)
        self.assertEqual(r._player_effective_ac(h), base)     # sem atacante: escudo cheio

    def test_heroi_sem_escudo_nao_muda(self):
        r = sala(); h = heroi(r)
        a = monstro(r, "goblin_combatente", COSTAS)
        self.assertEqual(r._player_effective_ac(h, a), r._player_effective_ac(h))

    def _mods(self, r, h, m):
        h["weapon"] = deepcopy(S.WEAPONS["shortsword"])
        return r._modificadores_ataque_heroi(h, m, m["pos"], None, attacker_id="h")

    def test_heroi_ataca_monstro_com_escudo(self):
        r = sala()
        for pos_heroi, id_parte, valor in (((10, 12), None, 0), ((12, 10), "escudo_flanco", -1),
                                           ((10, 8), "escudo_costas", -2)):
            r = sala()
            m = monstro(r, "goblin_combatente", (10, 10), escudo_id="escudo_g")
            h = heroi(r, pos=pos_heroi, facing=(0, 1))
            mods = self._mods(r, h, m)
            ids = {x["id"]: x["valor"] for x in mods["partes_ca"]}
            if id_parte:
                self.assertEqual(ids.get(id_parte), valor, pos_heroi)
            else:
                self.assertFalse(any(k.startswith("escudo") for k in ids), pos_heroi)
            self.assertEqual(mods["eff_target_ac"],
                             mods["ca_base"] + sum(x["valor"] for x in mods["partes_ca"]))

    def test_conta_do_dado_fecha(self):
        r = sala(); m = monstro(r, "goblin_combatente", (10, 10), escudo_id="escudo_g")
        h = heroi(r, pos=(10, 8))
        mods = self._mods(r, h, m)
        conta = S.GameRoom._conta_ataque(mods, mods["eff_atk"], mods["eff_target_ac"])
        self.assertFalse(any(x["id"] == "outros" for x in conta["partes_ca"]))

    def test_ataque_real_de_monstro_usa_a_ca_direcional(self):
        """Pelo executor real: a CA que o ataque enfrenta (a mesma que a narração
        mostra) cai quando o escudo deixa de proteger."""
        esperado = {FRENTE: 15, FLANCO: 14, COSTAS: 12}      # Torre: CA cheia 15, escudo 3 (meio = 2)
        for pos, ca in esperado.items():
            r = sala(); h = heroi(r, escudo_id="escudo_torre")
            h["ac"] = 15
            a = monstro(r, "goblin_combatente", pos)
            a["attacks"] = [{"name": "Golpe", "atk_bonus": 0, "damage": "1d4",
                             "damage_types": ["physical"], "num_attacks": 1}]
            usadas = []

            async def gm(msg, *x, **k):
                par = getattr(msg, "params", None) or {}
                if "effective_ac" in par:
                    usadas.append(par["effective_ac"])
            r.gm_say = gm
            antigo = S.random.randint
            S.random.randint = lambda lo, hi: 13 if (lo, hi) == (1, 20) else lo
            try:
                asyncio.run(r._execute_one_monster_attack(
                    a, dict(a["attacks"][0]), {"kind": "player", "obj": h}))
            finally:
                S.random.randint = antigo
            self.assertEqual(usadas[-1:], [ca], pos)


class ReducaoDirecional(unittest.TestCase):
    def test_reducao_heroi_por_setor(self):
        r = sala(); h = heroi(r, escudo_id="escudo_g")        # redução 2
        for pos, esperado in ((FRENTE, 8), (FLANCO, 9), (COSTAS, 10)):
            a = monstro(r, "goblin_combatente", pos)
            self.assertEqual(r._reduzir_dano_escudo(h, 10, a), esperado, pos)
        self.assertEqual(r._reduzir_dano_escudo(h, 10), 8)     # sem atacante: escudo cheio

    def test_guarda_maxima_depois_o_fator(self):
        r = sala(); p = heroi(r, "paladin", "escudo_torre")    # redução 2, dobrada = 4
        p["guild_equip"] = {"tecnica": "guarda_maxima"}
        a_frente = monstro(r, "goblin_combatente", FRENTE)
        a_flanco = monstro(r, "goblin_combatente", FLANCO)
        self.assertEqual(r._reduzir_dano_escudo(p, 10, a_frente), 6)
        self.assertEqual(r._reduzir_dano_escudo(p, 10, a_flanco), 8)   # ceil(4 x .5) = 2

    def test_funis_usam_o_atacante_so_em_ataque(self):
        for is_attack, pos, esperado_hp_perdido in (
                (True, FRENTE, 8), (True, FLANCO, 9), (True, COSTAS, 10),
                (False, COSTAS, 8)):                              # sem ataque: escudo cheio
            for funil in ("_aplicar_dano_alvo", "_dano_em_alvo"):
                r = sala(); h = heroi(r, escudo_id="escudo_g"); h["hp"] = h["max_hp"] = 40
                a = monstro(r, "goblin_combatente", pos)
                asyncio.run(getattr(r, funil)(h, 10, "physical", a["id"], is_attack=is_attack))
                self.assertEqual(40 - h["hp"], esperado_hp_perdido, (funil, is_attack, pos))

    def _ogro(self, r, pos):
        m = monstro(r, "ogro_lanca", (10, 10), escudo_id="escudo_g")
        return m

    def test_monstro_com_reducao_de_escudo_por_setor(self):
        r = sala()
        ogro = monstro(r, "ogro_lanca", (10, 10), escudo_id="escudo_g")
        # Material limpo: o mesmo golpe, só mudando de onde ele vem.
        perdidos = {}
        for nome, pos in (("frente", FRENTE), ("flanco", FLANCO), ("costas", COSTAS)):
            h = heroi(r, pos=pos)
            perdidos[nome] = r._apply_damage_types(10, [S.DMG_PHYSICAL], ogro, attacker_id="h")
        self.assertEqual(perdidos["flanco"] - perdidos["frente"], 1)
        self.assertEqual(perdidos["costas"] - perdidos["frente"], 2)
        # sem atacante (magia): escudo cheio = igual à frente
        self.assertEqual(r._apply_damage_types(10, [S.DMG_PHYSICAL], ogro), perdidos["frente"])
        # a posição do atacante também basta
        self.assertEqual(r._apply_damage_types(10, [S.DMG_PHYSICAL], ogro, attacker_pos=list(COSTAS)),
                         perdidos["costas"])

    def test_monstro_sem_reducao_de_escudo_nao_muda(self):
        r = sala()
        g = monstro(r, "goblin_combatente", (10, 10), escudo_id="escudo_g")
        for pos in (FRENTE, FLANCO, COSTAS):
            heroi(r, pos=pos)
            self.assertEqual(r._apply_damage_types(10, [S.DMG_PHYSICAL], g, attacker_id="h"), 10)

    def test_chamadas_de_ataque_passam_o_atacante(self):
        """Toda chamada de `_reduzir_dano_escudo` nos caminhos de ataque informa quem
        atacou. As exceções (sem direção) estão listadas aqui de propósito."""
        import ast
        arvore = ast.parse(open(os.path.join(RAIZ, "server.py"), encoding="utf-8").read())
        sem = []
        for no in ast.walk(arvore):
            if isinstance(no, ast.Call) and isinstance(no.func, ast.Attribute) \
                    and no.func.attr == "_reduzir_dano_escudo":
                if len(no.args) < 3 and not any(k.arg == "atacante" for k in no.keywords):
                    sem.append(no.lineno)
        # A transferência do Protetor para a licantropia (sem atacante) é a única exceção.
        self.assertLessEqual(len(sem), 1, f"chamadas sem atacante: {sem}")


if __name__ == "__main__":
    unittest.main()
