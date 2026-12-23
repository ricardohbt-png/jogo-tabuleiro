"""O Olho de Arveluz volta ao Templo pela mão do grupo: a cena só sai quando o herói entrega o item ao
Exequiel, o item sai do inventário e não pode ser vendido. Roda: python -X utf8 tools/test_entrega_olho.py"""
import asyncio, copy, json, os, sys, unittest

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, RAIZ)
import server as S

OLHO, CENA, NPC, CONVERSA = "olho_de_arveluz", "templo_alva", "npc_exequiel", "elara_entregar_olho"
IMAGEM = "assets/story/olho_arveluz_devolvido_exequiel_ignora_herois.png"


def olho():
    return copy.deepcopy(S._DUNGEON_ITEM_CATALOG[OLHO])


def sala(classes=("warrior", "mage")):
    r = S.GameRoom("OLHO")
    for i, c in enumerate(classes):
        r.players[f"p{i}"] = S.make_player(f"p{i}", f"H{i}", c, i)
    r.host_pid = "p0"; r.phase = "city"; r.world_location = "alva_e_luz"
    r.enviados = []

    async def send_to(pid, msg, *a, **k): r.enviados.append(msg)
    async def nada(*a, **k): pass
    r.send_to = send_to; r.broadcast = nada; r.push_state_or_city = nada; r.push_state = nada; r.gm_say = nada
    r._checkpoint_savegame = lambda: None
    return r


def conversas(r):
    cena = r._city_state_payload()["scenes"].get(CENA) or {}
    return {c["id"]: c for s in cena.get("slots", []) for c in s.get("conversations", [])}


def entregar(r, pid="p0"):
    asyncio.run(r.handle_scene_npc(pid, CENA, NPC, CONVERSA))


def tem_olho(r):
    return r._grupo_tem_item(OLHO)


class EntregaTests(unittest.TestCase):
    def test_sem_o_olho_a_conversa_nao_existe(self):
        r = sala()
        r.fatos = {"elara_olho_recuperado"}
        self.assertNotIn(CONVERSA, conversas(r))
        entregar(r)
        self.assertIsNone(r._story_encadeada)

    def test_entregar_tira_o_item_e_mostra_a_cena(self):
        r = sala()
        r.players["p1"]["bag"].append(olho())
        self.assertIn(CONVERSA, conversas(r))
        entregar(r, "p0")        # quem fala não precisa ser quem carrega
        self.assertFalse(tem_olho(r))
        beat = r._city_state_payload()["story"]
        self.assertEqual(beat["slides"][0]["image"], IMAGEM)
        self.assertIn("volta ao Templo", beat["slides"][0]["text"])
        self.assertNotIn(CONVERSA, conversas(r))

    def test_item_equipado_tambem_sai_e_so_uma_copia(self):
        r = sala()
        r.players["p0"]["gear"]["ring1"] = olho()
        r.players["p1"]["bag"].append(olho())
        entregar(r)
        sobras = sum(1 for p in r.players.values()
                     for i in list(p["bag"]) + list(p["gear"].values()) if i and i.get("id") == OLHO)
        self.assertEqual(sobras, 1)

    def test_o_final_das_rotas_nao_entrega_o_olho_sozinho(self):
        dados = json.load(open(os.path.join(RAIZ, "world_adventures.json"), encoding="utf-8"))
        for destino in ("elara_leonel_casa", "elara_leonel_casa_alerta"):
            textos = " ".join(s.get("text", "") for s in dados[destino]["outro_rota"]["slides"])
            self.assertNotIn("volta ao Templo", textos, destino)


class VendaTests(unittest.TestCase):
    def vender(self, r, slot):
        ouro = r.players["p0"]["gold"]
        asyncio.run(r.handle_shop_sell("p0", slot))
        return r.players["p0"]["gold"] - ouro

    def test_nao_vende_da_bolsa_nem_equipado(self):
        for preparar, slot in ((lambda p: p["bag"].insert(0, olho()), "bag_0"),
                               (lambda p: p["gear"].__setitem__("ring1", olho()), "ring1")):
            r = sala()
            preparar(r.players["p0"])
            self.assertEqual(self.vender(r, slot), 0)
            self.assertTrue(tem_olho(r))
            self.assertEqual(r.enviados[-1]["type"], "error")


class LargarTests(unittest.TestCase):
    def test_nao_larga_da_bolsa_nem_equipado(self):
        for preparar, origem in ((lambda p: p["bag"].insert(0, olho()), ("bag", 0, None)),
                                 (lambda p: p["gear"].__setitem__("ring1", olho()), ("gear", None, "ring1"))):
            r = sala()
            r.phase = "playing"
            r.tiles = [[S.FLOOR] * 8 for _ in range(8)]
            r.players["p0"]["pos"] = [3, 3]
            preparar(r.players["p0"])
            asyncio.run(r.handle_drop_item("p0", *origem))
            self.assertTrue(tem_olho(r))
            self.assertEqual(r.ground_items, {})
            self.assertEqual(r.enviados[-1]["type"], "error")


class EntregaDoPremioTests(unittest.TestCase):
    """O Olho ganho numa masmorra vai para a bolsa: num baú esquecido ele se perderia para sempre."""

    def premio(self, r):
        loot = []
        asyncio.run(r._conceder_objetivo_reward({"type": "kill_all", "reward": {"items": [{"id": OLHO}]}},
                                                is_primary=True, loot_acc=loot))
        return loot

    def test_vai_direto_para_um_heroi_vivo(self):
        r = sala()
        r.players["p0"]["alive"] = False
        self.assertEqual(self.premio(r), [])
        self.assertIn(OLHO, [i["id"] for i in r.players["p1"]["bag"]])

    def test_sem_espaco_fica_no_bau(self):
        r = sala(("warrior",))
        p = r.players["p0"]
        p["bag"] = [{"id": f"x{i}", "name": "x", "item_slot": "bag"} for i in range(p["bag_size"])]
        for chave in ("ring1", "ring2"):
            p["gear"][chave] = {"id": "anel", "name": "Anel", "item_slot": "ring"}
        self.assertEqual([i["id"] for i in self.premio(r)], [OLHO])

    def test_conversa_que_da_o_olho_nao_o_perde_com_bolsa_cheia(self):
        r = sala(("warrior",))
        r.world_location = "graciero"
        r.fatos = {"elara_gilo_morreu", "elara_ramo_b"}
        p = r.players["p0"]
        p["bag"] = [{"id": f"x{i}", "name": "x", "item_slot": "bag"} for i in range(p["bag_size"])]
        for chave in ("ring1", "ring2"):
            p["gear"][chave] = {"id": "anel", "name": "Anel", "item_slot": "ring"}
        asyncio.run(r.handle_scene_npc("p0", "taverna", "barman", "elara_gilo_pertences"))
        self.assertNotIn("elara_olho_recuperado", r.fatos)
        p["bag"].pop()
        asyncio.run(r.handle_scene_npc("p0", "taverna", "barman", "elara_gilo_pertences"))
        self.assertTrue(tem_olho(r))


if __name__ == "__main__":
    unittest.main()
