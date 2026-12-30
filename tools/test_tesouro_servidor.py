"""Tesouro do mapa no servidor: entrada, jogo salvo, ponto de salvamento e prévia."""
import os
import shutil
import sys
import tempfile
import unittest
from copy import deepcopy

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import server as S  # noqa: E402

ITEM_FIXO = "espada_magica"


def masmorra(tesouro=True):
    tiles = [[0] * 9] + [[0] + [1] * 7 + [0] for _ in range(5)] + [[0] * 9]
    dec = lambda i, t, x, y: {"id": i, "type": t, "pos": [x, y], "facing": [0, 1], "loot": None}
    d = {"schema_version": 1, "id": "teste_tesouro", "name": "teste",
         "grid": {"w": 9, "h": 7}, "tiles": tiles, "entrance": {"x": 1, "y": 1},
         "rooms": [{"id": 0, "x": 1, "y": 1, "w": 7, "h": 5, "role": "entrance"}],
         "monsters": [], "chests": [{"pos": [7, 5], "gold": 3, "items": []}, {"pos": [6, 5]}],
         "decorations": [dec("b1", "barril", 3, 1), dec("e1", "estante_armas", 5, 1),
                         dec("c1", "cama", 7, 1), dec("e2", "estante_livros", 3, 3)]}
    if tesouro:
        d["tesouro"] = {"fixos": [{"id": ITEM_FIXO, "escondido": True}], "achados": 3, "moedas": 120}
    return d


def sala(sg=None):
    r = S.GameRoom("TES")
    r.players["p0"] = S.make_player("p0", "Heroi", "warrior", 0)
    r.host_pid = "p0"
    r.phase = "playing"
    r.savegame = sg
    r.selected_dungeon = "teste_tesouro.json"
    return r


def entrar(r, defn):
    r.load_authored_dungeon(r._tesouro_preparar(defn))


def conteudo(r):
    baus = sorted((tuple(c["pos"]), c["gold"], tuple(i["id"] for i in c["items"])) for c in r.chests.values())
    decs = sorted((d["id"], d["loot"]["gold"], tuple(i["id"] for i in d["loot"]["items"]), bool(d.get("escondido")))
                  for d in r.decorations if d.get("loot"))
    return baus, decs


def ouro_total(r):
    baus, decs = conteudo(r)
    return sum(b[1] for b in baus) + sum(d[1] for d in decs)


class ServidorTests(unittest.TestCase):
    def setUp(self):
        self.loja, self.raiz = S.LOJA, tempfile.mkdtemp()
        S.LOJA = S.LojaDocumentos(S.AdaptadorArquivo(self.raiz))
        S.LOJA.carregar()

    def tearDown(self):
        S.LOJA = self.loja
        shutil.rmtree(self.raiz, ignore_errors=True)

    def jogo(self):
        sg = S.create_savegame("Teste", "ana", "procedural", None, False, play_mode="solo")
        sg["members"]["ana"] = {"class_id": "warrior", "status": "active"}
        S.write_savegame(sg)
        return sg

    def test_validar_dungeon(self):
        self.assertEqual(S.validar_dungeon(masmorra())[0], True)
        for ruim in ("x", {"achados": "3"}, {"fixos": [{"id": "nao_existe"}]}):
            d = masmorra()
            d["tesouro"] = ruim
            ok, msg = S.validar_dungeon(d)
            self.assertFalse(ok, ruim)
            self.assertIn("tesouro", msg)

    def test_masmorra_sem_tesouro_fica_identica(self):
        d = masmorra(tesouro=False)
        r = sala()
        self.assertIs(r._tesouro_preparar(d), d)
        self.assertEqual(r.tesouro_planos, {})

    def test_receita_malformada_nao_derruba_a_entrada(self):
        d = masmorra()
        d["tesouro"] = {"achados": "muitos"}
        r = sala()
        self.assertIs(r._tesouro_preparar(d), d)

    def test_entrada_preenche_lugares_vazios(self):
        d = masmorra()
        r = sala()
        original = deepcopy(d)
        entrar(r, d)
        self.assertEqual(d, original)
        self.assertEqual(ouro_total(r), 123)          # 3 que já estavam no baú + 120 sorteadas
        itens = [i for b in conteudo(r)[0] for i in b[2]] + [i for x in conteudo(r)[1] for i in x[2]]
        self.assertIn(ITEM_FIXO, itens)
        self.assertEqual(len(itens), 4)

    def test_recarregar_e_voltar_a_ponto_anterior_repete_o_sorteio(self):
        sg = self.jogo()
        antes = deepcopy(sg)                   # ponto anterior à 1ª entrada: nada do tesouro
        r = sala(sg)
        entrar(r, masmorra())
        for _ in range(3):
            r2 = sala(deepcopy(antes))
            entrar(r2, masmorra())
            self.assertEqual(conteudo(r), conteudo(r2))
        outro = deepcopy(antes)
        outro["capitulo_atual"] = 2
        r3 = sala(outro)
        entrar(r3, masmorra())
        self.assertNotEqual(conteudo(r), conteudo(r3))

    def test_o_que_foi_levado_nao_volta_se_a_masmorra_for_refeita(self):
        sg = self.jogo()
        r = sala(sg)
        entrar(r, masmorra())
        total = ouro_total(r)
        dec = next(d for d in r.decorations if d.get("loot") and d["loot"]["items"])
        levado = dec["loot"]["items"].pop()["id"]
        ouro_dec, dec["loot"]["gold"] = dec["loot"]["gold"], 0
        r.phase = "city"
        r._checkpoint_savegame()
        r2 = sala(S.load_savegame(sg["id"]))
        r2.tesouro_planos = deepcopy(r2.savegame["tesouro_planos"])
        entrar(r2, masmorra())
        self.assertEqual(ouro_total(r2), total - ouro_dec)
        novo = next((d for d in r2.decorations if d["id"] == dec["id"]), None)
        self.assertNotIn(levado, [i["id"] for i in (novo.get("loot") or {}).get("items", [])])

    def test_itens_unicos_e_de_monstro_nunca_sao_sorteados(self):
        proibidos = S._tesouro_proibidos()
        for iid in ("anel_garra_negra", "ferrao_do_brejo", "olho_de_arveluz", "carta"):
            self.assertIn(iid, proibidos)
        self.assertFalse([i for i in S._DUNGEON_ITEM_CATALOG if "__vampiro" in i and i not in proibidos])
        for iid in ("espada_magica", "anel_supremacia", "caldo_revigorante"):
            self.assertNotIn(iid, proibidos)

    def test_revisita_e_pago_nao_sorteiam(self):
        d = masmorra()
        r = sala()
        r.world_adventure_revisit = True
        self.assertIs(r._tesouro_preparar(d), d)
        r = sala()
        r.tesouro_planos = {r._tesouro_chave(d): {"plano": None, "pago": True}}
        self.assertIs(r._tesouro_preparar(d), d)

    def test_plano_vai_para_o_save_e_volta(self):
        sg = self.jogo()
        r = sala(sg)
        entrar(r, masmorra())
        lido = S.load_savegame(sg["id"])
        self.assertEqual(lido["tesouro_planos"], r.tesouro_planos)
        rooms = {}
        novo, erro = S.try_open_savegame_room("ana", sg["id"], rooms)
        self.assertIsNone(erro)
        self.assertEqual(novo.tesouro_planos, r.tesouro_planos)
        S.SAVEGAMES_IN_USE.clear()
        self.assertIn("tesouro_planos", S.CAMPOS_DO_PONTO)

    def test_novo_capitulo_zera(self):
        sg = self.jogo()
        sg["tesouro_planos"] = {"x": {"plano": None, "pago": True}}
        S.write_savegame(sg)
        ok, erro = S.try_novo_capitulo("ana", sg["id"], "dois", None)
        self.assertTrue(ok, erro)
        lido = S.load_savegame(sg["id"])
        self.assertNotIn("tesouro_planos", lido)

    def test_categorias_da_foto(self):
        self.assertEqual(S.FOTO_SALA_CATEGORIAS["tesouro_aplicado"], "foto")
        self.assertEqual(S.FOTO_SALA_CATEGORIAS["tesouro_sobra_paga"], "foto")
        self.assertEqual(S.FOTO_SALA_CATEGORIAS["tesouro_planos"], "jogo_salvo")


class SobraTests(unittest.TestCase):
    def test_sobra_vai_para_o_bau_do_fim_uma_vez(self):
        import asyncio
        r = sala()
        r.dungeon_def = masmorra()
        ouro = []

        async def ganhar(p, v, motivo):
            ouro.append(v)
        r._ganhar_ouro = ganhar
        r.tesouro_planos = {r._tesouro_chave(r.dungeon_def):
                            {"plano": {"sobra": [ITEM_FIXO], "sobra_ouro": 30}, "pago": False}}
        r.tesouro_aplicado = r._tesouro_chave(r.dungeon_def)
        loot = []
        asyncio.run(r._tesouro_pagar_premio(loot))
        asyncio.run(r._tesouro_pagar_premio(loot))
        self.assertEqual([i["id"] for i in loot], [ITEM_FIXO])
        self.assertEqual(ouro, [30])
        self.assertTrue(r.tesouro_planos[r._tesouro_chave(r.dungeon_def)]["pago"])
        # Retomar a foto de antes do objetivo (o save já diz "pago") paga de novo, uma vez.
        r.tesouro_sobra_paga = False
        loot = []
        asyncio.run(r._tesouro_pagar_premio(loot))
        self.assertEqual([i["id"] for i in loot], [ITEM_FIXO])

    def test_sem_plano_nao_faz_nada(self):
        import asyncio
        r = sala()
        r.dungeon_def = masmorra(False)
        loot = []
        asyncio.run(r._tesouro_pagar_premio(loot))
        self.assertEqual((loot, r.tesouro_planos), ([], {}))


PREMIO = {"fixos": [{"id": ITEM_FIXO}], "achados": 2, "moedas": 90}


class _BaseEtapa(unittest.TestCase):

    def setUp(self):
        self.antes = (S.WORLD_ADVENTURES, S.WORLD_ADVENTURES_FILE, S.VERSOES_DIR, S.WORLD_MAP_POINTS_FILE)
        self.raiz = tempfile.mkdtemp()
        S.WORLD_ADVENTURES = dict(S.WORLD_ADVENTURES)
        S.WORLD_ADVENTURES_FILE = os.path.join(self.raiz, "world_adventures.json")
        S.VERSOES_DIR = os.path.join(self.raiz, "versoes")
        S.WORLD_MAP_POINTS_FILE = os.path.join(self.raiz, "world_map_points.json")

    def tearDown(self):
        S.WORLD_ADVENTURES, S.WORLD_ADVENTURES_FILE, S.VERSOES_DIR, S.WORLD_MAP_POINTS_FILE = self.antes
        shutil.rmtree(self.raiz, ignore_errors=True)

    def sala_na_etapa(self, **etapa):
        S.WORLD_ADVENTURES["av_teste"] = {"id": "av_teste", "nome": "A", "dungeons": [
            dict({"file": "teste_tesouro.json"}, **etapa)]}
        r = sala()
        r._tesouro_semente = lambda: "sg_teste:1"       # com jogo salvo ela é fixa
        r.world_adventure_id, r.world_adventure_index = "av_teste", 0
        self.ouro = []

        async def ganhar(p, v, motivo):
            self.ouro.append(v)
        r._ganhar_ouro = ganhar
        return r

    def pagar(self, r):
        import asyncio
        loot = []
        asyncio.run(r._tesouro_pagar_premio(loot))
        return [i["id"] for i in loot]


class EtapaTests(_BaseEtapa):
    """Parte B: a etapa do destino substitui o tesouro do mapa e pode ter prêmio."""

    def test_etapa_obj_so_leva_receita_preenchida(self):
        et = S._etapa_obj({"file": "a.json", "tesouro": {"moedas": 5}, "premio": PREMIO})
        self.assertEqual((et["tesouro"]["moedas"], et["premio"]["achados"]), (5, 2))
        for cru in ("a.json", {"file": "a.json"}, {"file": "a.json", "tesouro": {}, "premio": "x"}):
            et = S._etapa_obj(cru)
            self.assertNotIn("tesouro", et)
            self.assertNotIn("premio", et)

    def test_salvar_pelo_mapa_do_mundo_mantem_e_recusa_receita_ruim(self):
        arquivo = next(d["file"] for d in S.listar_dungeons() if d.get("file"))
        linha = {"id": "av_teste", "nome": "A", "x": 1, "y": 1,
                 "dungeons": [{"file": arquivo, "tesouro": {"moedas": 5}, "premio": PREMIO}]}
        ok, res = S._save_world_adventures_upload([], [linha])
        self.assertTrue(ok, res)
        etapa = S.WORLD_ADVENTURES["av_teste"]["dungeons"][0]
        self.assertEqual((etapa["tesouro"]["moedas"], etapa["premio"]["moedas"]), (5, 90))
        for campo in ("tesouro", "premio"):
            linha["dungeons"] = [{"file": arquivo, campo: {"fixos": [{"id": "nao_existe"}]}}]
            ok, motivo = S._save_world_adventures_upload([], [linha])
            self.assertFalse(ok)
            self.assertIn(arquivo, motivo)

    def test_etapa_substitui_o_tesouro_do_mapa(self):
        r = self.sala_na_etapa(tesouro={"moedas": 500})
        entrar(r, masmorra())
        self.assertEqual(ouro_total(r), 503)
        itens = [i for b in conteudo(r)[0] for i in b[2]] + [i for x in conteudo(r)[1] for i in x[2]]
        self.assertEqual(itens, [])

    def test_premio_pago_uma_vez_e_igual_ao_retomar_a_foto(self):
        r = self.sala_na_etapa(premio=PREMIO)
        d = masmorra(False)
        entrar(r, d)
        self.assertEqual(ouro_total(r), 3)                    # o mapa fica como estava
        primeiro = self.pagar(r)
        self.assertEqual((len(primeiro), primeiro[0], self.ouro), (3, ITEM_FIXO, [90]))
        self.assertEqual(self.pagar(r), [])
        r.tesouro_sobra_paga = False
        self.assertEqual(self.pagar(r), primeiro)
        magicos = [i for i in primeiro if S._DUNGEON_ITEM_CATALOG[i].get("magical")]
        self.assertEqual(r.tesouro_planos[r.tesouro_aplicado]["premio_magicos"], magicos)

    def test_premio_soma_com_a_sobra_do_mapa(self):
        r = self.sala_na_etapa(premio={"moedas": 90}, tesouro={"achados": 7, "moedas": 70})
        entrar(r, masmorra())                                  # 5 lugares vazios, 7 achados
        sobra = r.tesouro_planos[r.tesouro_aplicado]["plano"]
        loot = self.pagar(r)
        self.assertEqual(len(loot), len(sobra["sobra"]))
        self.assertEqual(self.ouro, [90 + sobra["sobra_ouro"]])

    def test_revisita_nao_tem_premio(self):
        r = self.sala_na_etapa(premio=PREMIO)
        r.world_adventure_revisit = True
        entrar(r, masmorra(False))
        self.assertEqual((self.pagar(r), self.ouro), ([], []))

    def test_outra_masmorra_nao_usa_a_etapa(self):
        r = self.sala_na_etapa(premio=PREMIO, tesouro={"moedas": 500})
        r.selected_dungeon = "emboscada.json"
        entrar(r, masmorra(False))
        self.assertEqual((ouro_total(r), self.pagar(r)), (3, []))

    def test_livro_recebe_as_receitas_e_a_do_mapa(self):
        destinos = {"d": {"dungeons": [{"file": "m.json", "premio": PREMIO}, "n.json"]}}
        saida = S._historias_dos_destinos(destinos, {"m.json": masmorra()})["d"]["etapas"]
        self.assertEqual((saida[0]["premio"]["moedas"], saida[0]["tesouro"]), (90, None))
        self.assertEqual(saida[0]["tesouro_do_mapa"]["moedas"], 120)
        self.assertEqual((saida[1]["premio"], saida[1]["tesouro_do_mapa"]), (None, None))


class ResgateFalhoTests(_BaseEtapa):
    """Resgate em falha total não paga o prêmio da etapa."""

    def cumprir(self, primario, refens, falhou=False, alternativo=None):
        import asyncio
        r = self.sala_na_etapa(premio=PREMIO)
        r.players["p0"]["pos"] = [3, 3]
        entrar(r, masmorra(False))
        r.objectives = {"primary": primario}
        if alternativo:
            r.objectives["alternativo"] = alternativo
        r.prisoners = refens
        r.rescue_failed = falhou
        antes = set(r.chests)
        asyncio.run(r._check_objectives())
        self.assertTrue(r._objetivo_concluido)
        return sum((r.chests[k]["items"] for k in set(r.chests) - antes), [])

    def refem(self, salvo):
        return {"id": "refem_1", "alive": salvo, "salvo": salvo, "freed": salvo, "pos": [-1, -1]}

    FAIXAS = {"type": "rescue_prisoner", "meta": 1, "faixas": [{"de": 0, "ate": 2}]}

    def test_faixas_sem_ninguem_salvo_nao_paga_premio(self):
        itens = self.cumprir(self.FAIXAS, [self.refem(False), self.refem(False)])
        self.assertEqual((itens, self.ouro), ([], []))

    def test_faixas_com_um_salvo_paga_premio(self):
        itens = self.cumprir(self.FAIXAS, [self.refem(True), self.refem(False)])
        self.assertTrue(itens)
        self.assertTrue(self.ouro)

    def test_refem_unico_morto_e_objetivo_alternativo_nao_paga_premio(self):
        itens = self.cumprir({"type": "rescue_prisoner"}, [], falhou=True,
                             alternativo={"type": "kill_all"})
        self.assertEqual((itens, self.ouro), ([], []))


class RevisaoBTests(_BaseEtapa):
    """Achados da revisão final da parte B."""

    def test_bau_do_fim_nasce_junto_de_quem_esta_na_masmorra(self):
        r = sala()
        entrar(r, masmorra(False))
        r.players["p1"] = S.make_player("p1", "Outro", "mage", 1)
        r.players["p0"].update(pos=[-1, -1], fora_masmorra={"rodadas_restantes": 0})
        r.players["p1"]["pos"] = [3, 3]
        r._spawn_bau_do_fim([{"id": ITEM_FIXO}], premio=True)
        pos = next(c["pos"] for c in r.chests.values() if [i["id"] for i in c["items"]] == [ITEM_FIXO])
        self.assertTrue(abs(pos[0] - 3) <= 1 and abs(pos[1] - 3) <= 1, pos)

    def cumprir(self, r):
        r.players["p0"]["pos"] = [3, 3]
        entrar(r, masmorra(False))
        ids = self.pagar(r)
        r._spawn_bau_do_fim(S.hidratar_itens_bau([{"id": i} for i in ids]), premio=True)
        return ids, next(c for c in r.chests.values() if c["gold"] == 0 and c["items"])

    def refazer(self, r):
        r2 = self.sala_na_etapa(premio=PREMIO)
        r2.tesouro_planos = deepcopy(r.tesouro_planos)
        entrar(r2, masmorra(False))
        return r2

    def test_premio_deixado_no_bau_volta_sem_pagar_o_ouro_de_novo(self):
        r = self.sala_na_etapa(premio=PREMIO)
        ids, bau = self.cumprir(r)
        levado = bau["items"].pop()["id"]
        r._tesouro_sincronizar()                       # o grupo voltou à cidade sem encerrar
        r2 = self.refazer(r)
        resta = list(ids)
        resta.remove(levado)
        self.assertEqual((self.pagar(r2), self.ouro), (resta, []))

    def test_premio_todo_recolhido_nao_volta(self):
        r = self.sala_na_etapa(premio=PREMIO)
        _, bau = self.cumprir(r)
        r.chests = {k: v for k, v in r.chests.items() if v is not bau}
        r._tesouro_sincronizar()
        r2 = self.refazer(r)
        self.assertEqual((self.pagar(r2), self.ouro), ([], []))

    def test_outro_mapa_carregado_nao_apaga_o_plano(self):
        r = self.sala_na_etapa()
        entrar(r, masmorra())
        antes = deepcopy(r.tesouro_planos)
        r.selected_dungeon, r.world_adventure_id = "estrada_floresta_emboscada.json", None
        r.dungeon_def = masmorra(False)
        r.chests, r.decorations = {}, []
        r._tesouro_sincronizar()
        self.assertEqual(r.tesouro_planos, antes)

    def test_item_que_deixou_de_existir_nao_trava_o_mapa_do_mundo(self):
        arquivo = next(d["file"] for d in S.listar_dungeons() if d.get("file"))
        velho = {"fixos": [{"id": "item_apagado", "escondido": False}], "achados": 0, "moedas": 0,
                 "categorias": ["magicos", "pocoes", "comida", "equipamento"], "generosidade": "normal"}
        S.WORLD_ADVENTURES["av_teste"] = {"id": "av_teste", "nome": "A",
                                          "dungeons": [{"file": arquivo, "premio": velho}]}
        linha = {"id": "av_teste", "nome": "A", "x": 1, "y": 1,
                 "dungeons": [{"file": arquivo, "premio": velho}]}
        ok, res = S._save_world_adventures_upload([], [linha])
        self.assertTrue(ok, res)
        self.assertEqual(S.WORLD_ADVENTURES["av_teste"]["dungeons"][0]["premio"], velho)


class PreviaTests(unittest.TestCase):
    RECEITA = {"achados": 9, "moedas": 50, "fixos": [{"id": ITEM_FIXO, "escondido": True}]}

    def test_previa_informa_capacidade_sobra_e_nao_altera_a_definicao(self):
        d = masmorra(tesouro=False)
        original = deepcopy(d)
        ok, r = S._previa_tesouro({"defn": d, "receita": self.RECEITA, "tipo": "tabuleiro"})
        self.assertTrue(ok, r)
        self.assertEqual(d, original)
        self.assertEqual((r["capacidade"], r["moedas"]), (5, 50))
        self.assertEqual(r["achados"] + r["sobra"], 10)
        self.assertEqual(len(r["itens"]), 10)
        self.assertLessEqual(r["escondidos"], r["achados"])
        self.assertGreater(r["valor"], 50)

    def test_previa_do_premio(self):
        ok, r = S._previa_tesouro({"defn": masmorra(False), "receita": self.RECEITA, "tipo": "premio"})
        self.assertTrue(ok, r)
        self.assertEqual((r["escondidos"], r["sobra"], r["moedas"], len(r["itens"])), (0, 0, 50, 10))
        self.assertIsNone(r["capacidade"])      # o prêmio não ocupa lugar no mapa

    def test_previa_recusa_receita_ruim_vazia_e_arquivo_inexistente(self):
        for msg in ({"defn": masmorra(False), "receita": {"achados": "3"}},
                    {"defn": masmorra(False), "receita": {}},
                    {"file": "nao_existe.json", "receita": self.RECEITA},
                    {"receita": self.RECEITA},
                    {"defn": {"tiles": "x"}, "receita": self.RECEITA}):
            ok, erro = S._previa_tesouro(msg)
            self.assertFalse(ok, msg)
            self.assertIsInstance(erro, str)

    def test_previa_nao_e_escrita(self):
        self.assertNotIn("preview_tesouro", S.HANDLERS_ESCRITA)


if __name__ == "__main__":
    unittest.main()
