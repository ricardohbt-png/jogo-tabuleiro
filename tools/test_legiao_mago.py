"""Legião Sombria, Domínio da Morte, Pacto Austero e Comandante dos Mortos.

Roda da raiz: python -X utf8 tools/test_legiao_mago.py
"""
import asyncio
import os
import sys
import unittest

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, RAIZ)
import server as S
from server import GameRoom, make_player

ITENS = {
    "mago_legiao_1": (200, "mago_reviver_3"), "mago_legiao_2": (300, "mago_legiao_1"),
    "mago_dominio_1": (200, "mago_reviver_4"), "mago_dominio_2": (250, "mago_dominio_1"),
    "mago_pacto_1": (200, "mago_reviver_2"), "mago_pacto_2": (300, "mago_pacto_1"),
    "mago_comandante": (200, None), "mago_comandante_2": (250, "mago_comandante"),
    "mago_comandante_3": (300, "mago_comandante_2"),
}


def mago(*specs, desconto=0):
    p = make_player("m", "Pedro", "mage", 0)
    p["guild_owned"]["especializacoes"] = list(specs)
    p.update(level=4, int_=18, gear_undead_upkeep_discount=desconto)
    r = GameRoom("TEST")
    r.players = {"m": p}
    return r, p


def servo(**extra):
    return {"id": "s1", "owner": "m", "vida_atual": 10, "tipo": "skeleton", **extra}


class Catalogo(unittest.TestCase):
    def test_nove_itens_do_mago(self):
        do_mago = {i["id"] for i in S.guild_items_for_class("mage")}
        for tid, (preco, requer) in ITENS.items():
            item = S.guild_item(tid)
            self.assertIn(tid, do_mago)
            self.assertEqual((item["preco"], item["requer"], item["categoria"], item["classe"]),
                             (preco, requer, "especializacao", "mage"), tid)


class Slots(unittest.TestCase):
    def test_legiao_soma_2_e_4(self):
        r, p = mago("mago_reviver_3")
        base = r._reviver_slots_max(p)
        for specs, extra in ((("mago_legiao_1",), 2), (("mago_legiao_1", "mago_legiao_2"), 4)):
            r, p = mago("mago_reviver_3", *specs)
            self.assertEqual(r._reviver_slots_max(p), base + extra, specs)


class Dominio(unittest.TestCase):
    def test_chance_e_risco_do_senhor_da_morte(self):
        casos = ((), (65, 30)), (("mago_dominio_1",), (75, 30)), (("mago_dominio_1", "mago_dominio_2"), (85, 20))
        for specs, esperado in casos:
            r, p = mago(*specs)
            self.assertEqual(r._chance_senhor_da_morte(p, 85, 20), esperado, specs)

    def test_respeita_os_limites(self):
        r, p = mago("mago_dominio_1", "mago_dominio_2")
        self.assertEqual(r._chance_senhor_da_morte(p, 99, 0), (99, 0))


class Pacto(unittest.TestCase):
    def custo(self, specs, unidades, desconto=0, servos=None):
        r, p = mago(*specs, desconto=desconto)
        p["animados"] = [servo() for _ in range(unidades)] if servos is None else servos
        return r._custo_manutencao_animados(p, unidades)

    def test_desconta_2_e_3_do_total(self):
        self.assertEqual(self.custo((), 6), 6)
        self.assertEqual(self.custo(("mago_pacto_1",), 6), 4)
        self.assertEqual(self.custo(("mago_pacto_1", "mago_pacto_2"), 6), 3)

    def test_nunca_abaixo_de_1_por_rodada(self):
        self.assertEqual(self.custo(("mago_pacto_1", "mago_pacto_2"), 2), 1)
        self.assertEqual(self.custo(("mago_pacto_1", "mago_pacto_2"), 4, desconto=1), 1)

    def test_manto_sozinho_continua_igual(self):
        self.assertEqual(self.custo(("mago_pacto_1",), 1, desconto=1), 0)

    def test_so_vale_para_mortos_vivos(self):
        elemental = servo(tipo="elemental", summoned_elemental=True)
        self.assertEqual(self.custo(("mago_pacto_1",), 1, servos=[elemental]), 1)


def campo(*specs, nivel=None, distancia=1, **heroi):
    r, p = mago(*specs)
    r.phase = "playing"
    r.round_num = 3
    p.update(pos=[5, 5], connected=True, fome=50, sede=50, alive=True, **heroi)
    a = servo(pos=[5 + distancia, 5], ca=12)
    p["animados"] = [a]
    r.map_w = r.map_h = 30
    r.tiles = [[1] * 30 for _ in range(30)]
    r.erros = []

    async def nada(*x, **k):
        pass

    async def capta(pid, msg, *x, **k):
        r.erros.append(msg)
    r.gm_say = r.push_state = r.broadcast = r._licao_evento = nada
    r.send_to = capta
    r._is_turn = lambda pid: True
    return r, p, a


def usar(r):
    asyncio.run(r.handle_comandante_mortos("m"))


def bonus(r, a):
    return (r._comandante_bonus(a), r._comandante_ca(a), r._comandante_dano(a))


class Comandante(unittest.TestCase):
    def test_cada_versao(self):
        for specs, efeito, raio, dur, custo in (
                (("mago_comandante",), (2, 0, 0), 3, 5, 4),
                (("mago_comandante", "mago_comandante_2"), (3, 2, 0), 4, 6, 6),
                (("mago_comandante", "mago_comandante_2", "mago_comandante_3"), (4, 2, 2), 5, 7, 8)):
            r, p, a = campo(*specs, distancia=raio)
            usar(r)
            self.assertEqual(bonus(r, a), efeito, specs)
            self.assertEqual((p["fome"], p["sede"], p["bonus_action_used"]),
                             (50 - custo, 50 - custo, True), specs)
            a["pos"] = [5 + raio + 1, 5]
            self.assertEqual(bonus(r, a), (0, 0, 0), "fora da aura")
            a["pos"] = [6, 5]
            r.round_num = 3 + dur - 1
            self.assertEqual(bonus(r, a), efeito, "ultima rodada")
            r.round_num = 3 + dur
            self.assertEqual(bonus(r, a), (0, 0, 0), "acabou")

    def test_sem_usar_nao_da_nada(self):
        r, p, a = campo("mago_comandante")
        self.assertEqual(bonus(r, a), (0, 0, 0))

    def test_recusas_nao_cobram(self):
        for specs, extra in (((), {}), (("mago_comandante",), {"bonus_action_used": True}),
                             (("mago_comandante",), {"fome_extra": 0})):
            r, p, a = campo(*specs)
            if "fome_extra" in extra:
                p["fome"] = 3
            else:
                p.update(extra)
            antes = (p["fome"], p["sede"])
            usar(r)
            self.assertEqual((p["fome"], p["sede"]), antes, specs)
            self.assertEqual(bonus(r, a), (0, 0, 0))
            self.assertTrue(r.erros)

    def test_mago_fora_ou_morto_encerra_a_aura(self):
        for extra in ({"alive": False}, {"fora_masmorra": {"fase": "cidade"}}):
            r, p, a = campo("mago_comandante")
            usar(r)
            p.update(extra)
            self.assertEqual(bonus(r, a), (0, 0, 0), extra)

    def test_so_para_os_mortos_do_mago(self):
        r, p, a = campo("mago_comandante")
        usar(r)
        for ent in (dict(a, tipo="elemental", summoned_elemental=True), dict(a, hostil=True),
                    dict(a, dominado_por_monstro="x"), {"id": "orc", "hp": 5, "pos": [6, 5]}):
            self.assertEqual(bonus(r, ent), (0, 0, 0), ent)

    def test_estado_leva_o_efeito_do_servo(self):
        r, p, a = campo("mago_comandante", "mago_comandante_2")
        usar(r)
        eu = next(x for x in r._game_state_payload()["players"] if x["id"] == "m")
        self.assertEqual(eu["animados"][0]["comando"], {"acerto": 3, "ca": 2, "dano": 0})
        self.assertEqual((eu["comando_mortos"]["raio"], eu["comando_mortos"]["rodadas"]), (4, 6))
        self.assertNotIn("comando", a, "o servo guardado nao muda")


HAB = "comandante_dos_mortos"


def necro(distancia=2, habs=(HAB,), usos=None, recarga=8):
    r, p = mago()
    r.phase = "playing"
    r.round_num = 3
    p.update(pos=[20, 20], connected=True, alive=True)
    r.map_w = r.map_h = 30
    r.tiles = [[1] * 30 for _ in range(30)]
    sala = {"id": 1, "cx": 5, "cy": 5}
    mob = lambda tipo: S.make_monster(next(d for d in S.MONSTER_DEFS if d["type"] == tipo), sala)
    n, esq, orc = mob("necromante"), mob("esqueleto_humano"), mob("orc")
    n.update(pos=[5, 5], alertado=True)
    # O Necromante nativo não nasce com a habilidade: o autor a marca no editor.
    n["special_abilities"] = list(n["special_abilities"]) + [
        dict(S._base_ability_library()[hid], uses_per_day=usos, cooldown_turns=recarga)
        for hid in habs]
    esq.update(pos=[5 + distancia, 5], alertado=True)
    orc.update(pos=[5, 6], alertado=True)
    r.monsters = {x["id"]: x for x in (n, esq, orc)}

    async def nada(*x, **k):
        pass
    r.gm_say = r.push_state = r.broadcast = r.send_to = nada
    return r, p, n, esq, orc


def comandar(r, n):
    return asyncio.run(r._comandar_mortos_monstro(n))


class Necromante(unittest.TestCase):
    def test_nativo_nao_nasce_com_ela(self):
        nativo = next(d for d in S.MONSTER_DEFS if d["type"] == "necromante")
        self.assertFalse([a for a in nativo["special_abilities"] if a["id"].startswith(HAB)])

    def test_as_tres_versoes_estao_na_biblioteca_do_editor(self):
        lib = S._base_ability_library()
        r = GameRoom("TEST")
        for hid in (HAB, HAB + "_2", HAB + "_3"):
            self.assertEqual((lib[hid]["action_type"], lib[hid]["source"]), ("acao_bonus", "monstro"), hid)
            self.assertTrue(r._habilidade_ativavel_manual(lib[hid]), hid)
            self.assertIn(hid, S.SERVO_HABILIDADES_BLOQUEADAS)

    def test_ficha_personalizada_guarda_usos_e_recarga(self):
        ok, ficha = S._validate_custom_monster({
            "type": "necromante_chefe_teste", "name": "Chefe", "hp": 30, "ac": 12,
            "attacks": [{"name": "Adaga", "atk_bonus": 4, "damage": "1d4", "damage_types": ["physical"]}],
            "monster_abilities": [{"id": HAB + "_2", "uses_per_day": 3, "cooldown_turns": 6}]})
        self.assertTrue(ok, ficha)
        hab = next(a for a in ficha["special_abilities"] if a["id"] == HAB + "_2")
        self.assertEqual((hab["uses_per_day"], hab["cooldown_turns"]), (3, 6))

    def test_versoes_mais_fortes(self):
        for habs, efeito in (((HAB + "_2",), (3, 2, 0)), ((HAB + "_3",), (4, 2, 2)),
                             ((HAB, HAB + "_3"), (4, 2, 2))):
            r, p, n, esq, orc = necro(habs=habs)
            comandar(r, n)
            self.assertEqual(bonus(r, esq), efeito, habs)

    def test_limite_de_usos(self):
        r, p, n, esq, orc = necro(usos=2, recarga=0)
        for esperado in (True, True, False):
            self.assertEqual(comandar(r, n), esperado)
            r.round_num += 10

    def test_sem_a_habilidade_nao_usa(self):
        r, p, n, esq, orc = necro(habs=())
        self.assertFalse(comandar(r, n))

    def test_fortalece_os_mortos_vivos_por_perto(self):
        r, p, n, esq, orc = necro()
        self.assertEqual(bonus(r, esq), (0, 0, 0))
        self.assertTrue(comandar(r, n))
        self.assertEqual(bonus(r, esq), (2, 0, 0))
        self.assertEqual(bonus(r, orc), (0, 0, 0), "vivo nao ganha")
        self.assertEqual(bonus(r, n), (0, 0, 0), "o proprio necromante nao")
        esq["pos"] = [9, 5]
        self.assertEqual(bonus(r, esq), (0, 0, 0), "fora da aura")

    def test_servo_dominado_por_ele_tambem_ganha(self):
        r, p, n, esq, orc = necro()
        a = servo(pos=[6, 5], dominado_por_monstro=n["id"])
        p["animados"] = [a]
        comandar(r, n)
        self.assertEqual(bonus(r, a), (2, 0, 0))

    def test_nao_vale_para_quem_esta_com_os_herois(self):
        r, p, n, esq, orc = necro()
        comandar(r, n)
        self.assertEqual(bonus(r, dict(esq, dominado_por="m")), (0, 0, 0))

    def test_sem_mortos_por_perto_ou_em_recarga_nao_usa(self):
        r, p, n, esq, orc = necro(distancia=8)
        self.assertFalse(comandar(r, n))
        self.assertEqual(n.get("monster_ability_cooldowns", {}).get(HAB, 0), 0)
        r, p, n, esq, orc = necro()
        comandar(r, n)
        self.assertFalse(comandar(r, n), "recarga")

    def test_acaba_com_o_tempo_ou_a_morte_do_necromante(self):
        r, p, n, esq, orc = necro()
        comandar(r, n)
        r.round_num = 8
        self.assertEqual(bonus(r, esq), (0, 0, 0))
        r.round_num = 4
        n["hp"] = 0
        self.assertEqual(bonus(r, esq), (0, 0, 0))

    def test_ia_usa_no_turno(self):
        r, p, n, esq, orc = necro()
        n["_ja_executou_acao"] = True
        r._necro_controla_animado = lambda m: True
        r._get_monster_primary_target = lambda *x: None

        async def nao(*x, **k):
            return False
        r._necro_tentar_dominar = nao
        r._necro_cluster = lambda h: None
        asyncio.run(r._ai_necromante(n, []))
        self.assertEqual(bonus(r, esq), (2, 0, 0))

    def test_estado_leva_a_aura_do_monstro(self):
        r, p, n, esq, orc = necro()
        comandar(r, n)
        estado = {m["id"]: m for m in r._game_state_payload()["monsters"]}
        self.assertEqual((estado[n["id"]]["comando_mortos"]["raio"], estado[esq["id"]].get("comando_mortos")),
                         (3, None))


class TurnoDaIA(unittest.TestCase):
    def test_qualquer_ia_usa_no_comeco_do_turno(self):
        with open(os.path.join(RAIZ, "server.py"), encoding="utf-8") as f:
            src = f.read()
        ini = src.index("editor_cds = m.get(\"monster_ability_cooldowns\", {})")
        self.assertIn("_comandar_mortos_monstro(m)", src[ini:ini + 700])


class Caminhos(unittest.TestCase):
    """Todo caminho de ataque de servo soma o bônus."""

    def test_chamadas_no_codigo(self):
        with open(os.path.join(RAIZ, "server.py"), encoding="utf-8") as f:
            src = f.read()
        for funcao in ("handle_atacar_animado", "handle_comandar_animados",
                       "_execute_one_monster_attack_impl", "_animado_ataca_jogador"):
            ini = src.index(f"async def {funcao}(")
            fim = src.index("\n    async def ", ini + 10)
            for chamada in ("_comandante_bonus(", "_comandante_dano("):
                self.assertIn(chamada, src[ini:fim], funcao)


if __name__ == "__main__":
    unittest.main()
