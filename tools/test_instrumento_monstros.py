"""Instrumento no Xamã Goblin e no Bardo: nasce equipado, o Mestre usa a habilidade na
janela Manual e a IA do Xamã também. Recarga padrão de 4 rodadas.
Roda da raiz: python -X utf8 tools/test_instrumento_monstros.py"""
import asyncio
import os
import random
import sys
import unittest
from copy import deepcopy

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, RAIZ)
import server as S

AID = "bardo_habilidade_instrumento"


def molde(tipo):
    return next(d for d in S.MONSTER_DEFS if d["type"] == tipo)


def nascer(tipo, cfg=None, sem_instrumento_equipado=True):
    d = deepcopy(molde(tipo))
    if sem_instrumento_equipado:       # a ficha salva do editor já equipa um; aqui o sorteio é que se testa
        d["equipped_items"] = [i for i in d.get("equipped_items", []) if not str(i).startswith("instrumento_")]
    if cfg:
        d.setdefault("random_equipment", {}).update(cfg)
    return S.make_monster(d, {"id": 1, "cx": 5, "cy": 5})


def sala(base=None, tipo="goblin_xama"):
    """Sala com um Xamã (ou Bardo) tocando `base` e um herói ao lado, na janela Manual do Mestre."""
    r = S.GameRoom("INSTR")
    r.players["p0"] = S.make_player("p0", "H0", "warrior", 0)
    r.host_pid = "p0"; r.phase = "playing"
    r.master_pid = "mestre"

    async def nada(*a, **k): pass
    erros = []

    async def enviar(pid, msg):
        if msg.get("type") == "error":
            erros.append(msg["msg"])
    r.send_to = enviar; r.broadcast = nada; r.push_state_or_city = nada; r.push_state = nada; r.gm_say = nada
    r._checkpoint_savegame = lambda: None
    r.load_authored_dungeon(S.carregar_dungeon("elara_graciero_cais.json"))
    b = next(iter(r.monsters.values()))
    m = nascer(tipo)
    m["id"] = b["id"]; m["room_id"] = b["room_id"]; m["pos"] = [8, 6]
    r.monsters = {m["id"]: m}
    m.pop("bardo_instrumento", None)                  # o sorteio de nascimento não pode interferir
    m["equipped_items"] = [i for i in m.get("equipped_items", []) if not str(i).startswith("instrumento_")]
    m["special_abilities"] = [a for a in m["special_abilities"] if a.get("id") != AID]
    if base:
        m["bardo_instrumento"] = S.criar_instrumento(base, qualidade="padrao")
        if not any(a.get("id") == AID for a in m["special_abilities"]):
            m["special_abilities"].append({"id": AID, "name": "Habilidade do Instrumento",
                                           "cooldown_turns": 4, "action_type": "acao"})
    h = r.players["p0"]
    h.update(hp=300, max_hp=300, alive=True, connected=True, pos=[9, 6])
    r.master_manual_mid = m["id"]
    r._reiniciar_timer_manual = lambda: None
    return r, m, h, erros


def usar(r, m, alvo="p0"):
    asyncio.run(r.handle_mestre_usar_habilidade("mestre", m["id"], AID, alvo))


class NascimentoTests(unittest.TestCase):
    def test_xama_nasce_com_instrumento_e_habilidade_na_chance_certa(self):
        random.seed(7)
        n = 3000
        com = [nascer("goblin_xama") for _ in range(n)]
        tem = [x for x in com if (x.get("bardo_instrumento") or {}).get("base")]
        self.assertTrue(0.26 < len(tem) / n < 0.34, len(tem) / n)       # 30%
        for x in tem:
            self.assertTrue(any(a["id"] == AID for a in x["special_abilities"]))
        for x in com:
            if x not in tem:
                self.assertFalse(any(a["id"] == AID for a in x["special_abilities"]))

    def test_chance_vem_da_ficha_quando_definida(self):
        random.seed(1)
        self.assertTrue(all((nascer("goblin_xama", {"instrument_chance": 100}).get("bardo_instrumento") or {}).get("base")
                            for _ in range(50)))
        self.assertFalse(any(nascer("goblin_xama", {"instrument_chance": 0}).get("bardo_instrumento")
                             for _ in range(50)))

    def test_bardo_continua_nascendo_sempre_com_instrumento(self):
        for _ in range(50):
            m = nascer("bardo")
            self.assertTrue(m["bardo_instrumento"]["base"])
            self.assertEqual(sum(a["id"] == AID for a in m["special_abilities"]), 1)


class EquipadoNaFichaTests(unittest.TestCase):
    """O instrumento escolhido no editor (equipped_items) libera a habilidade."""

    def _com(self, tipo, equipados, **extra):
        d = deepcopy(molde(tipo))
        d["equipment_enabled"] = True
        d["equipped_items"] = list(equipados)
        d.setdefault("random_equipment", {}).update(extra)
        return S.make_monster(d, {"id": 1, "cx": 5, "cy": 5})

    def test_instrumento_equipado_no_xama_vira_habilidade_sem_sorteio(self):
        for _ in range(30):
            m = self._com("goblin_xama", ["cajado_madeira", "instrumento_sino_rustico"], instrument_chance=0)
            self.assertEqual(m["bardo_instrumento"]["base"], "sino")
            self.assertEqual(m["bardo_instrumento"]["qualidade"], "rustico")
            self.assertEqual(sum(a["id"] == AID for a in m["special_abilities"]), 1)

    def test_o_equipado_vence_o_sorteio_do_xama(self):
        for _ in range(30):
            m = self._com("goblin_xama", ["instrumento_tambor_rustico"], instrument_chance=100)
            self.assertEqual(m["bardo_instrumento"]["base"], "tambor")

    def test_bardo_com_instrumento_na_ficha_toca_esse(self):
        for _ in range(20):
            m = self._com("bardo", ["instrumento_sino_rustico"])
            self.assertEqual(m["bardo_instrumento"]["base"], "sino")
            self.assertEqual(sum(a["id"] == AID for a in m["special_abilities"]), 1)

    def test_instrumento_equipado_nao_e_deixado_em_dobro(self):
        r, m, h, _ = sala(None)
        m["equipped_items"].append("instrumento_sino_rustico")
        m["bardo_instrumento"] = S._instrumento_do_equipamento(m)
        soltos = []
        r._spawn_monster_loot = lambda pos, gold, items: soltos.extend(items) or "chest"
        r.players = {}
        m["hp"] = 0
        asyncio.run(r._monster_dies(m, None, force=True))
        self.assertEqual(sum(i.get("tipo_item") == "instrumento" for i in soltos), 1)


class RecargaTests(unittest.TestCase):
    def test_padrao_e_4_e_a_ficha_manda_quando_define(self):
        r, m, *_ = sala("sino")
        m.pop("bardo_recarga", None)
        m["special_abilities"] = [a for a in m["special_abilities"] if a["id"] != AID]
        self.assertEqual(r._recarga_instrumento(m), 4)                    # sem nenhuma informação
        m["special_abilities"].append({"id": AID, "cooldown_turns": 6})
        self.assertEqual(r._recarga_instrumento(m), 6)                    # habilidade
        m["bardo_recarga"] = 3
        self.assertEqual(r._recarga_instrumento(m), 3)                    # ficha do monstro


class MestreTests(unittest.TestCase):
    def test_habilidade_e_ativavel_a_mao(self):
        r, *_ = sala("sino")
        self.assertTrue(r._habilidade_ativavel_manual({"id": AID, "action_type": "acao"}))

    def test_xama_usa_o_instrumento_gasta_acao_e_entra_em_recarga_de_4(self):
        r, m, h, erros = sala("sino")
        usar(r, m)
        self.assertEqual(erros, [])
        self.assertGreaterEqual(m.get("bardo_ecos_ate", 0), r.round_num)
        self.assertEqual(m["monster_ability_cooldowns"][AID], 4)
        self.assertTrue(m["_master_acted"])
        usar(r, m)                                                       # em recarga: recusa sem gastar
        self.assertEqual(len(erros), 1)

    def test_harpa_acerta_so_o_heroi_escolhido(self):
        r, m, h, erros = sala("harpa")
        h2 = S.make_player("p1", "H1", "mage", 1)
        h["pos"] = [10, 6]                                                       # escolhido, a 2 casas
        h2.update(hp=300, max_hp=300, alive=True, connected=True, pos=[8, 5])   # mais perto, mas não escolhido
        r.players["p1"] = h2
        atingidos = []

        async def dano(mm, alvo, expr, salv="reflexos"):
            atingidos.append(alvo["id"])
            return 1, False
        r._bardo_dano_instrumento = dano
        usar(r, m, "p0")
        self.assertEqual(atingidos, ["p0"])

    def test_sem_alvo_valido_recusa_e_nao_gasta_nada(self):
        r, m, h, erros = sala("harpa")
        h["pos"] = [9, 7]                                                # diagonal: a Harpa só vai em linha reta
        usar(r, m)
        self.assertEqual(len(erros), 1)
        self.assertFalse(m.get("_master_acted"))
        self.assertFalse((m.get("monster_ability_cooldowns") or {}).get(AID))

    def test_sem_instrumento_recusa(self):
        r, m, h, erros = sala(None)
        m["special_abilities"].append({"id": AID, "action_type": "acao"})
        usar(r, m)
        self.assertEqual(len(erros), 1)
        self.assertFalse(m.get("_master_acted"))

    def test_bardo_tambem_usa_a_mao(self):
        r, m, h, erros = sala("sino", tipo="bardo")
        usar(r, m)
        self.assertEqual(erros, [])
        self.assertTrue(m["_master_acted"])


class IATests(unittest.TestCase):
    def test_ia_do_xama_toca_o_instrumento_quando_pronto_e_respeita_a_recarga(self):
        r, m, h, erros = sala("sino")
        m["_cf_hp_ref"] = m["hp"] + 1                                    # sofreu dano: sem magia neste turno
        alvos = [{"kind": "player", "obj": h}]
        asyncio.run(r._ai_xama_goblin(m, alvos))
        self.assertEqual(m["monster_ability_cooldowns"][AID], 4)
        self.assertGreaterEqual(m.get("bardo_ecos_ate", 0), r.round_num)
        m["bardo_ecos_ate"] = -1
        m["_cf_hp_ref"] = m["hp"] + 1
        asyncio.run(r._ai_xama_goblin(m, alvos))                         # ainda em recarga: não toca de novo
        self.assertEqual(m["bardo_ecos_ate"], -1)


class SaqueTests(unittest.TestCase):
    def _matar(self, tipo, base):
        r, m, h, _ = sala(base, tipo=tipo)
        soltos = []
        r._spawn_monster_loot = lambda pos, gold, items: soltos.extend(items) or "chest"
        r.players = {}
        m["hp"] = 0
        asyncio.run(r._monster_dies(m, None, force=True))
        return m, soltos

    def test_xama_deixa_o_instrumento_que_tocava(self):
        m, soltos = self._matar("goblin_xama", "harpa")
        inst = [i for i in soltos if i.get("tipo_item") == "instrumento"]
        self.assertEqual([i["base"] for i in inst], ["harpa"])
        self.assertEqual(inst[0]["id"], m["bardo_instrumento"]["id"])

    def test_bardo_deixa_o_instrumento(self):
        _, soltos = self._matar("bardo", "tambor")
        self.assertEqual([i["base"] for i in soltos if i.get("tipo_item") == "instrumento"], ["tambor"])

    def test_sem_instrumento_nao_deixa_nenhum(self):
        _, soltos = self._matar("goblin_xama", None)
        self.assertFalse([i for i in soltos if i.get("tipo_item") == "instrumento"])


if __name__ == "__main__":
    unittest.main(verbosity=2)
