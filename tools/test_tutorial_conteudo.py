"""Conteúdo do guia da trilha comum: regras de redação, paridade pt/en e validação."""
import json, re, sys, unittest
from pathlib import Path

RAIZ = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(RAIZ)); sys.path.insert(0, str(RAIZ / "tools"))

import tutorial_guia_comum as C
import gerar_guia_comum as G

IDS_ESPERADOS = ["fala_intro", "fala_0", "fala_1", "fala_2", "fala_3", "fala_4", "fala_18", "fala_19",
                 "fala_29", "fala_30", "fala_31", "fala_32", "fala_33", "fala_atalhos", "fala_camera",
                 "fala_armadilhas", "fala_hostilidade", "fala_primeiro_combate", "fala_res", "fala_vuln", "fala_direcao",
                 "fala_gas", "fala_piche", "fala_gargula", "fala_retirada"]
UI_OK = re.compile(r"^(?:(?:botao|bolsa|slot|monstro|hud):[a-z0-9_]+|(?:casa|porta):\[\d+,\d+\])$")
TERMO = re.compile(r"\[\[([a-z0-9_]+)\]\]")


def textos(passo):
    yield passo["texto"]
    if passo.get("porque"): yield passo["porque"]
    yield from passo.get("dica", [])


class ConteudoTests(unittest.TestCase):
    def test_cobre_todas_as_licoes_com_guia(self):
        self.assertEqual(sorted(C.GUIA), sorted(IDS_ESPERADOS))

    def test_abertura_apresenta_heroi_vida_objetivo_antes_da_camera(self):
        d = json.loads((RAIZ / "dungeons/campo_de_treinamento.json").read_text(encoding="utf-8"))
        falas = {f["id"]: f for f in d["falas"]}
        intro = falas["fala_intro"]
        self.assertLess(intro["ordem"], falas["fala_camera"]["ordem"])
        self.assertEqual(intro["tarefa"]["tipo"], "encerrar_turno")
        passos = C.GUIA["fala_intro"]
        self.assertEqual([p["id"] for p in passos], ["briefing", "objetivo", "vida", "ficha", "continuar"])
        self.assertEqual([p.get("ui") for p in passos],
                         [None, "hud:objetivos", "hud:vida", "botao:ficha", "botao:encerrar_turno"])
        self.assertEqual(passos[0]["texto"][0], "Bem-vindo! Esta é sua primeira missão no Campo de Treinamento. A Guilda perdeu contato com a ala de treino. Confirme o que aconteceu e volte com o grupo.")
        briefing = " ".join(p["texto"][0] for p in passos).lower()
        for tema in ("grupo", "missão", "vida", "ficha", "saída"):
            self.assertIn(tema, briefing)

    def test_aplicador_da_abertura_e_idempotente(self):
        import aplicar_fatia19_tutorial as F19
        d = json.loads((RAIZ / "dungeons/campo_de_treinamento.json").read_text(encoding="utf-8"))
        F19.aplicar(d)
        uma_vez = json.loads(json.dumps(d, ensure_ascii=False))
        F19.aplicar(d)
        self.assertEqual(d, uma_vez)
        ids = [f["id"] for f in d["falas"]]
        self.assertEqual(ids.count("fala_intro"), 1)
        self.assertLess(ids.index("fala_intro"), ids.index("fala_camera"))

    def test_licao_de_atalhos_cobre_camera_cancelamento_e_movimento(self):
        txt = " ".join(p["texto"][0].lower() for p in C.GUIA["fala_atalhos"])
        for tema in (" r ", "esc", "clique", "turno"):
            self.assertIn(tema, " " + txt.replace(".", " ") + " ", tema)

    def test_regras_de_redacao(self):
        for lid, passos in C.GUIA.items():
            max_passos = 8 if lid == "fala_camera" else 5 if lid == "fala_intro" else 7 if lid == "fala_hostilidade" else 4
            self.assertTrue(1 <= len(passos) <= max_passos, lid)
            for i, p in enumerate(passos):
                pt, en = p["texto"]
                limpo = TERMO.sub("x", pt)
                limite = 32 if lid == "fala_intro" and p["id"] == "briefing" else 20 if lid == "fala_intro" else 15
                self.assertLessEqual(len(limpo.split()), limite, f"{lid}/{p['id']}: >{limite} palavras")
                self.assertTrue(pt.strip() and en.strip(), f"{lid}/{p['id']}")
                if p.get("ui"):
                    self.assertRegex(p["ui"], UI_OK, f"{lid}/{p['id']}")
                if i == len(passos) - 1:
                    self.assertFalse(p.get("conclui"), f"{lid}: último passo não conclui")
                self.assertLessEqual(len(p.get("dica", [])), 2, lid)

    def test_conclui_com_nunca_depende_de_evento_anterior(self):
        # evento que o jogador pode ter feito antes da lição travaria o passo
        for lid, passos in C.GUIA.items():
            for p in passos:
                c = p.get("conclui")
                if c: self.assertNotIn(c["tipo"], ("pegar_item", "equipar", "usar_item"), f"{lid}/{p['id']}")

    def test_termos_existem_no_glossario(self):
        for lid, passos in C.GUIA.items():
            for p in passos:
                for par in textos(p):
                    for lang in par:
                        for termo in TERMO.findall(lang):
                            self.assertIn(termo, C.GLOSSARIO, f"{lid}/{p['id']}: [[{termo}]]")

    def test_licoes_de_dano_usam_o_boneco_e_o_glossario(self):
        for lid in ("fala_res", "fala_vuln"):
            self.assertTrue(any(p.get("ui") == "monstro:boneco_treino" for p in C.GUIA[lid]), lid)
            self.assertLessEqual(len(C.GUIA[lid]), 4, lid)
            for p in C.GUIA[lid]:
                self.assertLessEqual(len(p["texto"][0].split()), 15, f"{lid}/{p['id']}")
        self.assertIn("vulnerabilidade", C.GLOSSARIO)
        self.assertIn("resistencia", C.GLOSSARIO)
        # regra de ouro: equipar nunca conclui passo (pode ter ocorrido antes da lição)
        for p in C.GUIA["fala_vuln"]:
            self.assertNotEqual((p.get("conclui") or ""), "equipar")

    def test_licoes_de_dano_seguem_o_primeiro_combate_e_resistencia_e_opcional(self):
        d = json.loads((RAIZ / "dungeons/campo_de_treinamento.json").read_text(encoding="utf-8"))
        comuns = [f for f in d["falas"] if f.get("ordem") is not None and not f.get("classe")]
        o = {f["id"]: f["ordem"] for f in comuns}
        self.assertLess(o["fala_primeiro_combate"], o["fala_res"])
        self.assertLess(o["fala_33"], o["fala_res"])
        self.assertLess(o["fala_atalhos"], o["fala_res"])
        self.assertLess(o["fala_res"], o["fala_vuln"])
        self.assertLess(o["fala_vuln"], o["fala_retirada"])
        self.assertEqual(len(o.values()), len(set(o.values())))
        # a ordem estrita libera as duas em sequência, e só depois de toda a trilha anterior
        import server, types
        sala = types.SimpleNamespace(licoes=comuns, _training_requirements=lambda p, f: True)
        lib = lambda p, f: server.GameRoom._licao_liberada(sala, p, f)
        fala = {f["id"]: f for f in comuns}
        feitas = [f["id"] for f in comuns if f["ordem"] < o["fala_res"]]
        p = {"licoes_feitas": feitas[:-1]}
        self.assertFalse(lib(p, fala["fala_res"]))
        p = {"licoes_feitas": feitas}
        self.assertTrue(lib(p, fala["fala_res"]))
        self.assertTrue(lib(p, fala["fala_vuln"]), "a vulnerabilidade não depende da lição de resistência")
        p["licoes_feitas"] = feitas + ["fala_res"]
        self.assertTrue(lib(p, fala["fala_vuln"]))
        retirada = fala["fala_retirada"]
        self.assertEqual(retirada.get("continua_sem"),
                         ["fala_res", "fala_vuln", "fala_atalhos", "fala_piche", "fala_gargula", "fala_direcao"])
        p["licoes_feitas"] = feitas
        self.assertFalse(lib(p, retirada), "a retirada ainda exige a aula obrigatória de armadilhas")
        p["licoes_feitas"] = feitas + ["fala_armadilhas"]
        self.assertFalse(lib(p, retirada), "e a aula do gás, que sela a porta de baixo")
        p["licoes_feitas"] = feitas + ["fala_armadilhas", "fala_gas"]
        self.assertTrue(lib(p, retirada), "a retirada não depende das lições opcionais (dano e piche)")

    def test_boneco_imovel_substitui_esqueletos_nas_licoes_de_dano(self):
        d = json.loads((RAIZ / "dungeons/campo_de_treinamento.json").read_text(encoding="utf-8"))
        ids = {f["id"] for f in d["falas"]}
        for velho in ("fala_36", "fala_37", "fala_38"):
            self.assertNotIn(velho, ids)
            self.assertNotIn(velho, C.GUIA)
        falas = {f["id"]: f for f in d["falas"]}
        for lid in ("fala_res", "fala_vuln"):
            self.assertEqual(falas[lid]["tarefa"]["tipo"], "atacar")
            self.assertEqual(falas[lid]["tarefa"]["alvo"], "boneco_treino")
            self.assertEqual(falas[lid]["tarefa"]["requer_sala_alvo"], 48)
            self.assertEqual(falas[lid]["falante"].get("cena"),
                             "assets/tela de transição/tutorial/mestre_resistencia_vulnerabilidade.png")
        self.assertEqual(falas["fala_res"]["tarefa"]["requer_categoria_arma"], "cortante")
        self.assertEqual(falas["fala_res"].get("continua_sem_ativas"), ["fala_atalhos"])
        self.assertEqual(falas["fala_vuln"]["tarefa"]["requer_categoria_arma"], "contundente")
        self.assertEqual(falas["fala_vuln"]["pos"], [51, 15])
        self.assertEqual(falas["fala_vuln"]["trigger"], {"tipo": "proximidade", "raio": 1})
        self.assertFalse(any("esqueleto" in m["type"].lower() and m.get("room_id") == 48
                             for m in d["monsters"]))
        sala48 = [m for m in d["monsters"] if m.get("room_id") == 48]
        self.assertEqual([(m["type"], m["pos"]) for m in sala48], [("boneco_treino", [51, 15])])
        bau = next(c for c in d["chests"] if c["pos"] == [49, 17])
        self.assertEqual([i["id"] for i in bau["items"] if not i.get("tutorial_class")], ["cajado_madeira"])
        # Quem não começa com arma cortante (fala_res) pega uma espada curta no baú; guerreiro e paladino já têm.
        self.assertEqual(sorted((i["tutorial_class"], i["id"]) for i in bau["items"] if i.get("tutorial_class")),
                         [("bard", "sword"), ("cleric", "sword"), ("mage", "sword"), ("rogue", "sword")])
        editor = (RAIZ / "tools/editor.js").read_text(encoding="utf-8")
        self.assertIn("out.continua_sem =", editor)
        self.assertIn("continua_sem: Array.isArray(f.continua_sem)", editor)
        self.assertIn("out.continua_sem_ativas =", editor)
        self.assertIn("continua_sem_ativas: Array.isArray(f.continua_sem_ativas)", editor)
        cena = RAIZ / falas["fala_res"]["falante"]["cena"]
        self.assertTrue(cena.is_file(), "a cena do Mestre precisa estar no projeto")
        css = (RAIZ / "game.css").read_text(encoding="utf-8")
        self.assertIn("width:min(330px, 34vw)", css)
        self.assertNotIn("cena-esqueletos", css)

    def test_licao_de_resistencia_abre_na_entrada_da_sala_do_boneco(self):
        d = json.loads((RAIZ / "dungeons/campo_de_treinamento.json").read_text(encoding="utf-8"))
        falas = {f["id"]: f for f in d["falas"]}
        self.assertEqual(falas["fala_res"]["trigger"]["tipo"], "sala")
        import asyncio, server
        disparadas = []
        async def capturar_fala(fala, jogador=None):
            disparadas.append((fala, jogador))
        sala = object.__new__(server.GameRoom)
        sala.falas = [falas["fala_res"]]
        sala.licoes = [falas["fala_res"]]
        sala.rooms = d["rooms"]
        sala._training_requirements = lambda jogador, fala: True
        sala._disparar_fala = capturar_fala
        jogador = {"id": "heroi_teste", "pos": [48, 13], "licao_progresso": {}, "licoes_feitas": []}
        entrada = server.player_room(d["rooms"], *jogador["pos"])
        asyncio.run(server.GameRoom._verificar_falas(sala, jogador, entrada))
        self.assertEqual([f[0]["id"] for f in disparadas], ["fala_res"])
        self.assertEqual(disparadas[0][0]["falante"].get("cena"),
                         "assets/tela de transição/tutorial/mestre_resistencia_vulnerabilidade.png")
        texto = " ".join(par[0] for p in C.GUIA["fala_res"] for par in textos(p)).lower()
        for regra in ("cortante", "resistido", "espada"):
            self.assertIn(regra, texto)
        texto_vuln = " ".join(par[0] for p in C.GUIA["fala_vuln"] for par in textos(p)).lower()
        for regra in ("contundente", "cajado", "vulnerável"):
            self.assertIn(regra, texto_vuln)
        for etapa in ("fala_res", "fala_vuln", "fala_atalhos"):
            textos_pt = " ".join(p["texto"][0] for p in C.GUIA[etapa]).lower()
            self.assertNotIn("menu h", textos_pt, etapa)
            self.assertNotIn("habilidades pelo botão", textos_pt, etapa)

    def test_dano_sagrado_contra_esqueleto_morto_vivo_dobra_uma_vez(self):
        import copy, server, types
        esqueleto = copy.deepcopy(next(m for m in server.MONSTER_DEFS if m["type"] == "esqueleto_humano"))
        sala = types.SimpleNamespace(
            round_num=1,
            _eh_jogador=lambda alvo: False,
            _marcar_contexto_dano_visual=lambda *args, **kwargs: None,
        )
        # O caminho de dano usa outros métodos da sala (ex.: RD vampírica); empresta os reais.
        sala._tem_habilidade = lambda alvo, hid: server.GameRoom._tem_habilidade(sala, alvo, hid)
        dano = server.GameRoom._apply_damage_types(sala, 5, [server.DMG_HOLY], esqueleto)
        self.assertEqual(dano, 10, "a fraqueza geral dos mortos-vivos já dobra o dano sagrado")

    def test_vuln_ensina_pegar_equipar_e_atacar(self):
        g = C.GUIA["fala_vuln"]
        self.assertEqual([p["id"] for p in g], ["pegar", "equipar", "atacar"])
        d = json.loads((RAIZ / "dungeons/campo_de_treinamento.json").read_text(encoding="utf-8"))
        bau = next(c for c in d["chests"] if c["pos"] == [49, 17]
                   and any(i["id"] == "cajado_madeira" for i in c["items"]))
        if g[0].get("ui"):
            self.assertEqual(g[0]["ui"], "casa:" + json.dumps(bau["pos"]).replace(" ", ""))
        for p in g[:2]:
            self.assertFalse(p.get("conclui"), p["id"])
        dicas = " ".join(x[0] for p in g for x in p.get("dica", [])).lower()
        self.assertIn("contundente", dicas)

    def test_termos_iguais_em_pt_e_en(self):
        for lid, passos in C.GUIA.items():
            for p in passos:
                for pt, en in textos(p):
                    self.assertEqual(TERMO.findall(pt), TERMO.findall(en), f"{lid}/{p['id']}")

    def test_glossario_completo(self):
        esperados = {"turno", "movimento", "acao_livre", "acao_bonus", "ca", "fome_sede", "resistencia",
                     "d20", "acao_principal", "slot", "teste_resistencia", "manutencao", "furtivo", "critico", "atalho", "vulnerabilidade", "sinfonia",
                     "inflamavel", "reacao"}
        self.assertEqual(set(C.GLOSSARIO), esperados)
        for k, v in C.GLOSSARIO.items():
            for campo in ("nome", "texto"):
                self.assertTrue(v[campo][0].strip() and v[campo][1].strip(), f"{k}.{campo}")

    def test_ui_bate_com_a_tarefa_da_licao(self):
        d = json.loads((RAIZ / "dungeons/campo_de_treinamento.json").read_text(encoding="utf-8"))
        falas = {f["id"]: f for f in d["falas"]}
        for lid, passos in C.GUIA.items():
            tar = falas[lid]["tarefa"]
            for p in passos:
                ui = p.get("ui") or ""
                if ui.startswith("casa:") or ui.startswith("porta:"):
                    alvo = ui.split(":", 1)[1]
                    baus = {json.dumps(c["pos"]).replace(" ", "") for c in d["chests"]}
                    portas = {json.dumps(pos).replace(" ", "")
                              for r in d["rooms"] for pos in r.get("doors", [])}
                    portas.update(json.dumps([x, y]).replace(" ", "")
                                  for y, row in enumerate(d["tiles"])
                                  for x, tile in enumerate(row) if tile == 2)
                    if ui.startswith("porta:"):
                        alvo_tarefa = json.dumps(tar.get("alvo")).replace(" ", "")
                        self.assertIn(alvo, portas | {alvo_tarefa}, lid)
                    else:
                        # casa pode ser o alvo da tarefa ou o baú da sala.
                        # ... ou uma casa ao lado do mecanismo (decoração) que a tarefa ativa.
                        ao_lado = {json.dumps([dec["pos"][0] + dx, dec["pos"][1] + dy]).replace(" ", "")
                                   for dec in d["decorations"] if dec["id"] == tar.get("alvo")
                                   for dx in (-1, 0, 1) for dy in (-1, 0, 1)}
                        # ... ou uma casa ao redor do monstro que o passo manda atacar (ex.: as costas do boneco).
                        ao_redor_do_monstro = {json.dumps([m["pos"][0] + dx, m["pos"][1] + dy]).replace(" ", "")
                                               for m in d["monsters"]
                                               if any(q.get("ui") == f"monstro:{m['type']}" for q in passos)
                                               for dx in (-1, 0, 1) for dy in (-1, 0, 1)}
                        self.assertIn(alvo, {json.dumps(tar.get("alvo")).replace(" ", "")} | baus | ao_lado
                                      | ao_redor_do_monstro, lid)


class GeradorTests(unittest.TestCase):
    def setUp(self):
        self.d = json.loads((RAIZ / "dungeons/campo_de_treinamento.json").read_text(encoding="utf-8"))

    def test_guia_todos_junta_os_modulos_existentes(self):
        todos = G.guia_todos()
        for lid in C.GUIA:
            self.assertIn(lid, todos)
        self.assertEqual(len(todos), len(set(todos)))

    def test_gerador_emite_pt_e_en_para_a_abertura(self):
        lang = G.gerar_lang()
        self.assertEqual(lang["ui.tutorial.guia.fala_intro.briefing.texto"], {
            "pt": "Bem-vindo! Esta é sua primeira missão no Campo de Treinamento. A Guilda perdeu contato com a ala de treino. Confirme o que aconteceu e volte com o grupo.",
            "en": "Welcome! This is your first mission in the training grounds. The Guild has lost contact with the training wing. Find out what happened and return with the party."})

    def test_botao_do_grimorio_tem_marcador(self):
        gjs = (RAIZ / "game.js").read_text(encoding="utf-8")
        self.assertRegex(gjs, r'id="fab-magias"[^>]*data-guia="botao:magias"')

    def test_aplicar_guia_injeta_so_chaves_e_valida(self):
        import server
        G.aplicar_guia(self.d)
        for f in self.d["falas"]:
            if f["id"] in C.GUIA:
                self.assertEqual(len(f["guia"]), len(C.GUIA[f["id"]]))
                for s in f["guia"]:
                    self.assertTrue(s["texto"].startswith("ui.tutorial.guia."), s)
        ok, msg = server.validar_dungeon(self.d)
        self.assertTrue(ok, msg)

    def test_aplicador_preserva_demonstracao_autorada(self):
        demo = [
            {"acao": "focar", "alvo": "botao:inventario"},
            {"acao": "abrir_interface", "alvo": "inventario"},
            {"acao": "focar", "alvo": "slot:weapon"},
        ]
        tarefa_golpe = json.loads(json.dumps(
            next(f for f in self.d["falas"] if f["id"] == "treino_golpe")["tarefa"]))
        tarefas = {lid: json.loads(json.dumps(
            next(f for f in self.d["falas"] if f["id"] == lid)["tarefa"]))
            for lid in ("fala_0", "fala_2", "treino_golpe")}
        G.aplicar_guia(self.d)
        movimento = next(p for p in next(f for f in self.d["falas"] if f["id"] == "fala_0")["guia"]
                         if p["id"] == "andar")
        self.assertEqual(movimento["demonstracao"], [
            {"acao": "focar", "alvo": "casa:[5,15]"},
            {"acao": "prever_movimento", "alvo": "casa:[5,15]"},
        ])
        fala = next(f for f in self.d["falas"] if f["id"] == "fala_2")
        passo = next(p for p in fala["guia"] if p["id"] == "abrir")
        passo_antigo = next(p for p in fala["guia"] if p["id"] == "equipar")
        self.assertEqual(passo["demonstracao"], demo)
        self.assertEqual(passo_antigo["ui"], "slot:weapon")
        self.assertEqual(passo_antigo["demonstracao"], [
            {"acao": "focar", "alvo": "slot:weapon"},
            {"acao": "prever_equipamento", "alvo": "slot:weapon"},
        ])

        golpe = next(p for p in G.guia_todos()["treino_golpe"] if p["id"] == "golpe")
        self.assertEqual(golpe["demonstracao"], [
            {"acao": "focar", "alvo": "habilidade:golpe_devastador"},
            {"acao": "focar", "alvo": "monstro:boneco_treino"},
            {"acao": "prever_habilidade", "habilidade": "golpe_devastador",
             "alvo": "monstro:boneco_treino"},
        ])
        self.assertEqual(golpe["demonstracao"][-1]["acao"], "prever_habilidade")
        self.assertEqual(next(f for f in self.d["falas"] if f["id"] == "treino_golpe")["tarefa"], tarefa_golpe)
        for lid, tarefa in tarefas.items():
            self.assertEqual(next(f for f in self.d["falas"] if f["id"] == lid)["tarefa"], tarefa)


class DemonstracaoFantasmaContentTests(unittest.TestCase):
    def setUp(self):
        self.d = json.loads((RAIZ / "dungeons/campo_de_treinamento.json").read_text(encoding="utf-8"))

    def _assert_rota(self, fala_id, passo_id, esperado):
        fala = next(f for f in self.d["falas"] if f["id"] == fala_id)
        tarefa_antes = json.loads(json.dumps(fala.get("tarefa")))
        conclui_antes = {p["id"]: json.loads(json.dumps(p.get("conclui_com")))
                         for p in fala.get("guia", [])}
        G.aplicar_guia(self.d)
        fala = next(f for f in self.d["falas"] if f["id"] == fala_id)
        passo = next(p for p in fala["guia"] if p["id"] == passo_id)
        self.assertEqual(passo["demonstracao"], esperado, f"{fala_id}.{passo_id}")
        self.assertLessEqual(len(passo["demonstracao"]), 4, f"{fala_id}.{passo_id}")
        self.assertEqual(fala.get("tarefa"), tarefa_antes, f"tarefa alterada em {fala_id}")
        self.assertEqual({p["id"]: p.get("conclui_com") for p in fala["guia"]},
                         conclui_antes, f"conclui_com alterado em {fala_id}")

    def test_demo_fantasma_rota_de_movimento(self):
        self._assert_rota("fala_0", "andar", [
            {"acao": "focar", "alvo": "casa:[5,15]"},
            {"acao": "prever_movimento", "alvo": "casa:[5,15]"},
        ])

    def test_demo_fantasma_rota_de_equipamento(self):
        self._assert_rota("fala_2", "equipar", [
            {"acao": "focar", "alvo": "slot:weapon"},
            {"acao": "prever_equipamento", "alvo": "slot:weapon"},
        ])

    def test_demo_fantasma_rota_de_habilidade(self):
        self._assert_rota("treino_golpe", "golpe", [
            {"acao": "focar", "alvo": "habilidade:golpe_devastador"},
            {"acao": "focar", "alvo": "monstro:boneco_treino"},
            {"acao": "prever_habilidade", "habilidade": "golpe_devastador",
             "alvo": "monstro:boneco_treino"},
        ])

    def test_aplicar_guia_e_idempotente(self):
        G.aplicar_guia(self.d); a = json.dumps(self.d, sort_keys=True)
        G.aplicar_guia(self.d); self.assertEqual(a, json.dumps(self.d, sort_keys=True))

    def test_lang_tem_pt_e_en_para_toda_chave_usada(self):
        lang = G.gerar_lang()
        G.aplicar_guia(self.d)
        usadas = set()
        for f in self.d["falas"]:
            for s in f.get("guia", []):
                for campo in ("texto", "porque"):
                    if s.get(campo): usadas.add(s[campo])
                usadas.update(s.get("dica", []))
        self.assertTrue(usadas)
        for k in usadas:
            self.assertIn(k, lang, k)
            self.assertTrue(lang[k]["pt"] and lang[k]["en"], k)
        for termo in C.GLOSSARIO:
            self.assertIn(f"ui.tutorial.glossario.{termo}.nome", lang)
            self.assertIn(f"ui.tutorial.glossario.{termo}.texto", lang)

    def test_arquivo_gerado_esta_em_dia(self):
        arq = (RAIZ / "src/lang/tutorial_guia.js").read_text(encoding="utf-8").replace("\r\n", "\n")
        self.assertEqual(arq, G.render_lang(), "rode: python tools/gerar_guia_comum.py")


VERBOS_PT = ("clique", "ande", "ataque", "equipe", "abra", "use", "beba", "coma", "pegue",
             "arraste", "selecione", "escolha", "encerre", "aperte", "pressione", "lance",
             "arremesse", "unte", "ative", "desative", "fique", "aproxime", "toque", "arme",
             "cure", "derrube", "acerte", "esconda", "desarme", "crie", "comande", "liberte",
             "proteja", "passe", "confira", "leia", "mova", "gire", "cancele", "troque", "feche",
             "saia", "siga", "volte", "afaste", "desloque")
VAGOS_PT = ("mostre-me", "me mostra", "mostre", "demonstre", "veja como", "observe")


def _primeira_palavra(pt):
    return re.sub(r"\[\[[a-z0-9_]+\]\]", "x", pt).strip().lower().split()[0].strip(".,:;!?")


class AtalhoInventarioTests(unittest.TestCase):
    """Fatia 12: todo passo que manda abrir a bolsa mostra o atalho (teclado ou controle)."""
    ATALHO = re.compile(r"\[\[atalho:([a-z0-9_]+)\]\]")

    def _todos(self):
        for modulo in G.modulos_de_guia():
            for lid, passos in modulo.items():
                for p in passos:
                    yield lid, p

    def test_passo_que_manda_abrir_a_bolsa_traz_o_token(self):
        ruins = [f"{lid}/{p['id']}: {p['texto'][0]!r}" for lid, p in self._todos()
                 if re.match(r"abra a bolsa", p["texto"][0].lower()) and not self.ATALHO.search(p["texto"][0])]
        self.assertEqual(ruins, [], "\n".join(ruins))

    def test_pelo_menos_os_passos_conhecidos(self):
        for lid, pid in (("fala_2", "abrir"), ("fala_30", "abrir")):
            p = [x for x in C.GUIA[lid] if x["id"] == pid][0]
            self.assertTrue(self.ATALHO.search(p["texto"][0]), lid)

    def test_token_igual_em_pt_e_en_e_com_id_conhecido(self):
        n = 0
        for lid, p in self._todos():
            for pt, en in textos(p):
                self.assertEqual(self.ATALHO.findall(pt), self.ATALHO.findall(en), f"{lid}/{p['id']}")
                for aid in self.ATALHO.findall(pt):
                    n += 1
                    self.assertIn(aid, ("inventario", "encerrar_turno", "mover"), f"{lid}/{p['id']}")
        self.assertGreaterEqual(n, 4)

    def test_chaves_de_atalho_existem_em_pt_e_en(self):
        js = (RAIZ / "src/lang/tutorial.js").read_text(encoding="utf-8").replace("\r\n", "\n")
        for disp in ("teclado", "controle"):
            m = re.search(r'"ui\.tutorial\.atalho\.inventario\.%s":\s*\{([\s\S]*?)\n  \}' % disp, js)
            self.assertTrue(m, disp)
            self.assertIn('"en"', m.group(1)); self.assertIn('"pt"', m.group(1))
        self.assertIn("{botao}", re.search(r'inventario\.controle":\s*\{([\s\S]*?)\n  \}', js).group(1))

    def test_regra_das_15_palavras_continua_valendo_com_o_token(self):
        for lid, p in self._todos():
            limpo = TERMO.sub("x", p["texto"][0])
            limite = 32 if lid == "fala_intro" and p["id"] == "briefing" else 20 if lid == "fala_intro" else 15
            self.assertLessEqual(len(limpo.split()), limite, f"{lid}/{p['id']}")


class UsarItemTests(unittest.TestCase):
    """Fatia 7: o guia ensina a USAR o item como o jogo faz (clique direito), não só destaca."""
    def test_oleo_ensina_bolsa_clique_direito_e_mira(self):
        g = C.GUIA["fala_30"]
        self.assertEqual([p["id"] for p in g], ["abrir", "usar", "mirar"])
        self.assertEqual([p.get("ui") for p in g], ["botao:inventario", "bolsa:frasco_oleo", "monstro:boneco_palha"])
        self.assertIn("botão direito", g[1]["texto"][0].lower())
        self.assertIn("right", g[1]["texto"][1].lower())
        self.assertIn("inimigo", " ".join(x[0] for x in g[2].get("dica", [])).lower())
        for p in g[:2]:
            self.assertFalse(p.get("conclui"), p["id"])        # abrir a bolsa pode ter ocorrido antes
        # vulnerável a fogo + as cores do dano (ui.menu.damage.status.* já está no master)
        txt = " ".join(x[0] for x in [g[2]["texto"], g[2]["porque"]]).lower()
        self.assertIn("fogo", txt); self.assertIn("vulnerabilidade", g[2]["porque"][0])
        self.assertIn("VULNERÁVEL", g[2]["porque"][0]); self.assertIn("VULNERABLE", g[2]["porque"][1])
        self.assertIn("vermelho", g[2]["porque"][0]); self.assertIn("red", g[2]["porque"][1])
        # as palavras do guia são as do jogo (strings.js): se o rótulo mudar, o guia acompanha
        strings = (RAIZ / "src/lang/strings.js").read_text(encoding="utf-8")
        self.assertIn('"ui.menu.damage.status.vulnerable": { "pt": "VULNERÁVEL"', strings)
        self.assertIn('"ui.menu.damage.status.resisted": { "pt": "RESISTIDO"', strings)
        self.assertIn("RESISTIDO", C.GUIA["fala_res"][1]["porque"][0])
        self.assertIn("VULNERÁVEL", C.GUIA["fala_vuln"][2]["porque"][0])

    def test_veneno_e_pocao_tambem_dizem_botao_direito(self):
        for lid in ("fala_31", "fala_33"):
            p = C.GUIA[lid][0]
            self.assertIn("botão direito", p["texto"][0].lower(), lid)
            self.assertIn("right", p["texto"][1].lower(), lid)


class RedacaoAcionavelTests(unittest.TestCase):
    def _todos(self):
        for modulo in G.modulos_de_guia():
            for lid, passos in modulo.items():
                for p in passos:
                    yield lid, p

    def test_todo_passo_com_ui_comeca_por_verbo_de_acao(self):
        ruins = [f"{lid}/{p['id']}: {p['texto'][0]!r}" for lid, p in self._todos()
                 if p.get("ui") and _primeira_palavra(p["texto"][0]) not in VERBOS_PT]
        self.assertEqual(ruins, [], "\n".join(ruins))

    def test_nenhum_texto_pede_para_so_mostrar(self):
        ruins = [f"{lid}/{p['id']}: {p['texto'][0]!r}" for lid, p in self._todos()
                 if any(p["texto"][0].lower().startswith(v) for v in VAGOS_PT)]
        self.assertEqual(ruins, [], "\n".join(ruins))


if __name__ == "__main__":
    unittest.main()
