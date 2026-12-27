"""Herói-bot da mesa do editor ("Testar como Mestre").

Mixin de GameRoom. Um herói de teste marcado como automático joga sozinho na vez
dele; o Mestre humano segue controlando os monstros. O bot só age pela ponte
`handle_teste_acao_heroi` (mesmas ações da ficha do herói de teste) e só percebe o
que um herói perceberia. Vale só na sala descartável do editor.

Spec: docs/superpowers/specs/2026-12-01-heroi-bot-mesa-design.md
"""

import asyncio
from collections import deque

import sys

# Constantes ajustáveis.
BOT_PAUSA_S = 0.6                 # pausa entre ações na velocidade normal
BOT_SEM_PROGRESSO_RODADAS = 8     # rodadas sem progresso até "travou"
BOT_TETO_RODADAS = 60             # teto do "rodar tudo"
BOT_ACOES_POR_VEZ = 30            # teto de ações numa vez (rede de segurança contra laço)
BOT_ALCANCE_MAGIA = 4             # distância máxima em que ele tenta lançar magia
BOT_PV_BAIXO = 0.4                # fração de PV abaixo da qual ele cura/recua

# Habilidade preferida por classe, na ordem. tipo "buff": armada no próprio ataque (guerreiro);
# "ativar": liga um efeito antes de atacar (flag = campo que prova que ligou); "magia": lança em
# vez do ataque simples (alvo "monstro" ou "casa"). A que o servidor recusar é pulada.
BOT_HABILIDADE_PREFERIDA = {
    "warrior": [{"tipo": "buff", "id": "golpe_devastador"}, {"tipo": "buff", "id": "mira_certeira"}],
    "mage": [{"tipo": "magia", "id": "raio_congelante", "alvo": "monstro"},
             {"tipo": "magia", "id": "bola_fogo", "alvo": "casa"}],
    "cleric": [],
    "rogue": [],
    "paladin": [{"tipo": "ativar", "id": "golpe_sagrado", "flag": "golpe_sagrado_ativo", "bonus": True}],
    "bard": [{"tipo": "ativar", "id": "cancao_heroica", "flag": "cancao_ativa", "bonus": False}],
}


class HeroiBot:
    def _bot_iniciar_estado(self):
        """Estado efêmero do bot (só existe na sala de teste)."""
        self.bot = {"herois": [], "velocidade": "normal", "rodando": False, "relatorio": None,
                    "acoes": {}, "acoes_por_heroi": {}, "jogando": False, "desligar_depois": []}

    def _bot_estado_payload(self):
        """Bloco `bot` do game_state (None fora da sala de teste)."""
        if not getattr(self, "test_mode", False) or not isinstance(getattr(self, "bot", None), dict):
            return None
        b = self.bot
        return {"herois": list(b.get("herois") or []), "velocidade": b["velocidade"],
                "rodando": b["rodando"], "relatorio": b["relatorio"]}

    def _bot_ativo(self, hero):
        """True para um herói marcado como automático, na sala de teste."""
        b = getattr(self, "bot", None)
        return bool(getattr(self, "test_mode", False) and isinstance(b, dict) and hero
                    and hero.get("id") in (b.get("herois") or []))

    def _bot_definir(self, hero, ligado):
        """Marca/desmarca a IA do herói. Em IA ele deixa de ser herói por procuração do Mestre
        (sem `controlador`: o cliente não lhe dá barra); manual, volta a ser."""
        lista = self.bot.setdefault("herois", [])
        hid = hero["id"]
        if ligado:
            if hid not in lista:
                lista.append(hid)
            hero.pop("controlador", None)
        else:
            if hid in lista:
                lista.remove(hid)
            hero["controlador"] = self.master_pid

    async def _bot_ligar_um(self, hero, ligado):
        """Aplica o interruptor a um herói. Devolve a chave de erro (ou None)."""
        hid = hero["id"]
        if ligado:
            if self._bot_ativo(hero):
                return None
            self._bot_definir(hero, True)
            # Na própria vez: o bot assume agora, joga o resto da vez e a fecha (a fila não fica sem dono).
            vez = self._teste_heroi_da_vez()
            if vez is hero and not self.bot.get("jogando"):
                await self._bot_jogar_vez(hero)
                await self._bot_fechar_vez(hero, avancar=True)
            return None
        if not self._bot_ativo(hero):
            return None
        if self.bot.get("jogando") and self._teste_heroi_da_vez() is hero:
            # O bot está jogando a vez dele: a troca vale da próxima vez (aplicada ao fechar).
            if hid not in self.bot.setdefault("desligar_depois", []):
                self.bot["desligar_depois"].append(hid)
            return "erro.ia_desliga_na_proxima_vez"
        self._bot_definir(hero, False)
        return None

    def _bot_aplicar_pendentes(self):
        for hid in list(self.bot.get("desligar_depois") or []):
            h = self.players.get(hid)
            if h:
                self._bot_definir(h, False)
        self.bot["desligar_depois"] = []

    def _bot_pedido_valido(self, pid):
        return (getattr(self, "test_mode", False) and pid == self.master_pid
                and isinstance(getattr(self, "bot", None), dict) and not self.bot.get("rodando"))

    async def handle_teste_bot_ligar(self, pid, hero_id, ligado):
        """Mestre marca/desmarca a IA de um herói de teste (quantos quiser)."""
        if not self._bot_pedido_valido(pid) or not isinstance(hero_id, str):
            return
        hero = self.players.get(hero_id)
        if not hero or not hero.get("test_hero"):
            return
        erro = await self._bot_ligar_um(hero, ligado is True)
        if erro:
            await self.send_to(pid, {"type": "error", "msg": sys.modules[type(self).__module__].T(erro)})
        await self.push_state()

    async def handle_teste_bot_grupo(self, pid, ligado):
        """Grupo todo em IA (ligado) ou todo manual: aplica a cada herói de teste vivo."""
        if not self._bot_pedido_valido(pid):
            return
        erro = None
        for hero in [p for p in self.players.values() if p.get("test_hero") and p.get("alive")]:
            erro = await self._bot_ligar_um(hero, ligado is True) or erro
        if erro:
            await self.send_to(pid, {"type": "error", "msg": sys.modules[type(self).__module__].T(erro)})
        await self.push_state()

    async def _bot_fechar_vez(self, hero, avancar=False):
        """Fecha a vez do herói em IA pelo fim de vez REAL (Dor Constante, servos, refém...).
        Se a janela dos servos abrir, o bot os comanda e fecha a janela. `avancar`: a fila da
        mesa anda ao fim (False quando quem chama já está dentro do laço da fila)."""
        hid = hero["id"]
        for _ in range(6):
            await self.handle_end_turn(hid, _avancar_fila=avancar)
            if self.animados_phase_pid == hid:
                await self.handle_comandar_animados(hid)
                continue
            break
        self._bot_aplicar_pendentes()

    # ── Percepção e caminho ──────────────────────────────────────────────────
    def _bot_perceber(self, hero):
        """O que o herói automático sabe agora: inimigos que ele enxerga (mesma regra do
        'avistar' dos heróis; oculto nas sombras só se a lâmpada o revela), do mais perto ao
        mais longe, e os recursos do turno."""
        hx, hy = hero["pos"]
        visiveis = []
        for m in self.monsters.values():
            if m.get("hp", 0) <= 0 or not m.get("pos"):
                continue
            if self._ocultacao_impede_mira(hero, m):
                continue
            if not self._heroi_enxerga_monstro(hero, m):
                continue
            visiveis.append((max(abs(m["pos"][0] - hx), abs(m["pos"][1] - hy)), m["id"], m))
        visiveis.sort(key=lambda t: (t[0], t[1]))
        max_hp = max(1, int(hero.get("max_hp", 1) or 1))
        return {
            "inimigos": [m for _, _, m in visiveis],
            "pv_frac": max(0.0, int(hero.get("hp", 0) or 0)) / max_hp,
            "acao": not hero.get("action_done"),
            "bonus": not hero.get("bonus_action_used"),
            "moves": int(hero.get("moves_left", 0) or 0),
        }

    def _bot_casa_livre(self, hero, x, y, porta_ok=False):
        """Casa por onde o herói automático pode andar: dentro do mapa, já explorada, sem parede/objeto/
        escombro/abismo, sem criatura. Porta fechada só vale como DESTINO (porta_ok)."""
        if not (0 <= x < self.map_w and 0 <= y < self.map_h) or (x, y) not in self.explored:
            return False
        if porta_ok and self._is_closed_door(x, y):
            return not self._entity_blocks(x, y, exclude_pid=hero["id"], actor=hero)
        if self._blocks_tile(x, y) or self._casa_abismo(x, y):
            return False
        return not self._entity_blocks(x, y, exclude_pid=hero["id"], actor=hero)

    def _bot_caminho(self, hero, destinos):
        """Menor caminho (BFS, 8 direções) do herói até a casa mais próxima de `destinos`. Devolve
        a lista de casas a percorrer (sem a de partida; [] se já está num destino) ou None."""
        alvo = {tuple(d) for d in destinos}
        inicio = tuple(hero["pos"])
        if inicio in alvo:
            return []
        anterior = {inicio: None}
        fila = deque([inicio])
        while fila:
            x, y = fila.popleft()
            for dx in (-1, 0, 1):
                for dy in (-1, 0, 1):
                    q = (x + dx, y + dy)
                    if (dx == 0 and dy == 0) or q in anterior:
                        continue
                    if not self._bot_casa_livre(hero, q[0], q[1], porta_ok=q in alvo):
                        continue
                    anterior[q] = (x, y)
                    if q in alvo:
                        caminho = [q]
                        while anterior[caminho[-1]] != inicio:
                            caminho.append(anterior[caminho[-1]])
                        return caminho[::-1]
                    fila.append(q)
        return None

    # ── Combate ──────────────────────────────────────────────────────────────
    async def _bot_capturando(self, coro):
        """Roda a ação e devolve os erros que o servidor mandou durante ela (recusas)."""
        erros = []
        original = self.__dict__.get("send_to")
        base = self.send_to
        async def captura(pid, msg, *a, **k):
            if isinstance(msg, dict) and msg.get("type") == "error":
                erros.append(msg)
            return await base(pid, msg, *a, **k)
        self.send_to = captura
        try:
            await coro
        finally:
            if original is None:
                self.__dict__.pop("send_to", None)
            else:
                self.send_to = original
        return erros

    async def _bot_acao(self, hero, acao, payload, chave, deu_certo):
        """Tenta UMA ação pela ponte `handle_teste_acao_heroi`. Devolve True se valeu: sem recusa do
        servidor E com o efeito esperado (`deu_certo()`). Recusa ou efeito nenhum viram jogada inválida
        e a mesma jogada não é repetida na mesma rodada."""
        memo = self.bot.setdefault("invalidas", set())
        k = (self.round_num, hero["id"], chave)
        if k in memo:
            return False
        erros = await self._bot_capturando(
            self.handle_teste_acao_heroi(self.master_pid, hero["id"], acao, payload))
        if erros or not deu_certo():
            memo.add(k)
            return False
        return True

    @staticmethod
    def _bot_dist(a, b):
        return max(abs(a[0] - b[0]), abs(a[1] - b[1]))

    async def _bot_passo(self, hero, destino, chave):
        """Um passo até a casa vizinha `destino`."""
        antes = list(hero["pos"])
        dx, dy = destino[0] - antes[0], destino[1] - antes[1]
        return await self._bot_acao(hero, "move", {"dx": dx, "dy": dy}, f"{chave}:{destino[0]},{destino[1]}",
                                    lambda: list(hero["pos"]) != antes)

    async def _bot_agir(self, hero):
        """Faz UMA ação do herói automático. Devolve "atacou"|"curou"|"moveu"|"recuou"|"invalida"|"nada"."""
        p = self._bot_perceber(hero)
        if not p["inimigos"]:
            return "nada"
        alvo = p["inimigos"][0]
        if p["pv_frac"] <= BOT_PV_BAIXO:
            r = await self._bot_socorro(hero, p)
            if r:
                return r
        if p["acao"] and self._bot_dist(hero["pos"], alvo["pos"]) <= BOT_ALCANCE_MAGIA                 and await self._bot_conjurar(hero, alvo):
            return "atacou"
        if self._alvo_no_alcance_arma(hero, alvo):
            return await self._bot_atacar(hero, alvo, p) if p["acao"] else "nada"
        if p["moves"] > 0:
            return await self._bot_aproximar(hero, alvo)
        return "nada"

    async def _bot_socorro(self, hero, p):
        """PV baixo: cura (Clérigo), poção, ou recua. None se nada disso é possível."""
        if hero.get("class_id") == "cleric" and p["acao"]:
            antes = hero["hp"]
            if await self._bot_acao(hero, "hero_skill", {"skill_id": "cura", "target_id": hero["id"], "num_dados": 1},
                                    "cura_si", lambda: hero["action_done"] or hero["hp"] > antes):
                return "curou"
        if p["bonus"]:
            for it in list(hero.get("bag") or []):
                if it and it.get("effect") == "heal":
                    antes = hero["hp"]
                    memo = self.bot.setdefault("invalidas", set())
                    k = (self.round_num, hero["id"], "pocao:" + str(it.get("id")))
                    if k in memo:
                        continue
                    erros = await self._bot_capturando(self.handle_use_item(hero["id"], it["id"]))
                    if not erros and hero["hp"] > antes:
                        return "curou"
                    memo.add(k)
        if p["moves"] > 0:
            atual = min(self._bot_dist(hero["pos"], m["pos"]) for m in p["inimigos"])
            melhor, melhor_d = None, atual
            for dx in (-1, 0, 1):
                for dy in (-1, 0, 1):
                    q = (hero["pos"][0] + dx, hero["pos"][1] + dy)
                    if (dx, dy) == (0, 0) or not self._bot_casa_livre(hero, q[0], q[1]):
                        continue
                    d = min(self._bot_dist(q, m["pos"]) for m in p["inimigos"])
                    if d > melhor_d:
                        melhor, melhor_d = q, d
            if melhor and await self._bot_passo(hero, melhor, "recuar"):
                return "recuou"
        return None

    async def _bot_conjurar(self, hero, alvo):
        """Lança a primeira magia preferida que o herói conhece e o servidor aceita. True se valeu."""
        for hab in BOT_HABILIDADE_PREFERIDA.get(hero.get("class_id"), []):
            hid = hab["id"]
            if hab["tipo"] != "magia" or hid not in (hero.get("magias_conhecidas") or []):
                continue
            payload = {"magia_id": hid}
            if hab["alvo"] == "monstro":
                payload["target_id"] = alvo["id"]
            else:
                payload["tx"], payload["ty"] = alvo["pos"]
            if await self._bot_acao(hero, "magia", payload, "magia:" + hid, lambda: bool(hero["action_done"])):
                return True
        return False

    async def _bot_atacar(self, hero, alvo, p):
        """Ataque com a habilidade preferida da classe (se houver e valer) e o ataque simples."""
        cls = hero.get("class_id")
        buffs = []
        skills_ids = {s.get("id") for s in hero.get("skills", [])}
        for hab in BOT_HABILIDADE_PREFERIDA.get(cls, []):
            tipo, hid = hab["tipo"], hab["id"]
            if (tipo == "buff" and hid in skills_ids and not buffs
                    and int((hero.get("technique_cooldowns") or {}).get(hid, 0) or 0) <= self.round_num):
                buffs.append(hid)
            elif tipo == "ativar" and not hero.get(hab["flag"]) and (p["bonus"] or not hab.get("bonus")):
                await self._bot_acao(hero, "hero_skill", {"skill_id": hid}, "ativar:" + hid,
                                     lambda f=hab["flag"]: bool(hero.get(f)))
        if await self._bot_acao(hero, "attack", {"target_id": alvo["id"], "buffs": buffs},
                                "ataque", lambda: bool(hero["action_done"])):
            return "atacou"
        return "invalida"

    async def _bot_aproximar(self, hero, alvo):
        """Um passo rumo a uma casa de onde o alvo está ao alcance da arma."""
        wr = (hero.get("weapon") or {}).get("range")
        destinos = set()
        corpo = [tuple(t) for t in self._monster_tiles(alvo)]
        raio = int(wr) if wr else 1
        for (bx, by) in corpo:
            for x in range(bx - raio, bx + raio + 1):
                for y in range(by - raio, by + raio + 1):
                    if (x, y) in destinos or not self._bot_casa_livre(hero, x, y) or not self._tem_linha_de_visao([x, y], [bx, by]):
                        continue
                    # só vale a casa de onde a arma alcança de fato (a espada não pega na diagonal)
                    original = hero["pos"]
                    hero["pos"] = [x, y]
                    try:
                        alcanca = self._alvo_no_alcance_arma(hero, alvo)
                    finally:
                        hero["pos"] = original
                    if alcanca:
                        destinos.add((x, y))
        caminho = self._bot_caminho(hero, destinos)
        if not caminho:
            return "nada"
        return "moveu" if await self._bot_passo(hero, caminho[0], "aproximar") else "invalida"

    # ── Exploração, portas e travamento ──────────────────────────────────────
    def _bot_sala_de(self, pos):
        """Id da sala que contém `pos` (ou None)."""
        for r in self.rooms:
            if r["x"] <= pos[0] < r["x"] + r["w"] and r["y"] <= pos[1] < r["y"] + r["h"]:
                return r["id"]
        return None

    def _bot_falhou(self, causa):
        self.bot["ultima_falha"] = causa
        return "nada"

    async def _bot_explorar(self, hero):
        """Sem inimigo à vista: vai à porta fechada mais próxima e a abre; senão à borda da área
        explorada; senão a uma sala ainda não visitada. Devolve "moveu"|"abriu"|"nada"."""
        b = self.bot
        b.setdefault("salas_visitadas", set())
        b.setdefault("bloqueios", {})
        sala = self._bot_sala_de(hero["pos"])
        if sala is not None:
            b["salas_visitadas"].add(sala)
        srv = sys.modules[type(self).__module__]       # WALL/DOOR são do server.py
        WALL, DOOR = srv.WALL, srv.DOOR
        mapa = self.map_w, self.map_h
        # Inimigo que sumiu de vista: um herói vai até onde o viu pela última vez. Chegou perto e
        # nada à vista, o rastro esfria e sai da lista.
        b["rastro"] = [p for p in b.get("rastro", []) if self._bot_dist(hero["pos"], p) > 1]
        rastro = {p for p in b["rastro"] if self._bot_casa_livre(hero, p[0], p[1])}
        sem_mov = int(hero.get("moves_left", 0) or 0) <= 0
        if rastro and not sem_mov:
            caminho = self._bot_caminho(hero, rastro)
            if caminho and await self._bot_passo(hero, caminho[0], "perseguir"):
                b["ultima_falha"] = None
                return "moveu"
        portas = {(x, y) for y in range(mapa[1]) for x in range(mapa[0])
                  if self.tiles[y][x] == DOOR and (x, y) in self.explored
                  and self._is_closed_door(x, y) and (x, y) not in b["bloqueios"]}
        fronteira = set()
        for (x, y) in self.explored:
            if self.tiles[y][x] == WALL or not self._bot_casa_livre(hero, x, y):
                continue
            if any(0 <= x + dx < mapa[0] and 0 <= y + dy < mapa[1] and (x + dx, y + dy) not in self.explored
                   and self.tiles[y + dy][x + dx] != WALL for dx in (-1, 0, 1) for dy in (-1, 0, 1)):
                fronteira.add((x, y))
        salas = set()
        for r in self.rooms:
            if r["id"] in b["salas_visitadas"]:
                continue
            for x in range(r["x"], r["x"] + r["w"]):
                for y in range(r["y"], r["y"] + r["h"]):
                    if self._bot_casa_livre(hero, x, y):
                        salas.add((x, y))
        for destinos, porta in ((portas, True), (fronteira, False), (salas, False)):
            if not destinos:
                continue
            caminho = self._bot_caminho(hero, destinos)
            if caminho is None:
                continue
            if porta and len(caminho) == 1:
                return await self._bot_abrir(hero, caminho[0])
            if not caminho:
                continue
            if sem_mov:
                return "nada"          # sem movimento sobrando: nada de tentar andar (o servidor recusaria)
            if await self._bot_passo(hero, caminho[0], "explorar"):
                b["ultima_falha"] = None
                return "moveu"
            return "nada"
        return self._bot_falhou("sem_caminho" if (portas or fronteira or salas) else "sem_alvo")

    async def _bot_abrir(self, hero, porta):
        """Abre a porta adjacente. Recusa do servidor (condição, chave) vira bloqueio e não se repete."""
        erros = await self._bot_capturando(self.handle_open_door(hero["id"], porta[0], porta[1]))
        if erros or self._is_closed_door(porta[0], porta[1]):
            self.bot["bloqueios"][porta] = "porta_trancada"
            return self._bot_falhou("porta_trancada")
        self.bot["ultima_falha"] = None
        return "abriu"

    def _bot_assinatura(self, hero):
        """O que conta como progresso: mapa descoberto, vida dos inimigos, portas abertas, salas visitadas."""
        return (len(self.explored), len(self.opened_doors),
                sum(max(0, int(m.get("hp", 0))) for m in self.monsters.values()),
                len(self.bot.get("salas_visitadas", ())), bool(getattr(self, "mission_complete_pending", False)))

    def _bot_registrar_progresso(self, hero):
        """Chamado uma vez por vez do bot: guarda a rodada em que a assinatura mudou pela última vez."""
        assin = self._bot_assinatura(hero)
        if self.bot.get("assin") != assin:
            self.bot["assin"] = assin
            self.bot["progresso_desde"] = self.round_num

    def _bot_travado(self):
        """None, ou {"onde": [x, y], "causa": ...} quando não há progresso há BOT_SEM_PROGRESSO_RODADAS."""
        desde = self.bot.get("progresso_desde")
        if desde is None or self.round_num - desde < BOT_SEM_PROGRESSO_RODADAS:
            return None
        bloqueios = self.bot.get("bloqueios") or {}
        if bloqueios:
            onde, causa = next(iter(bloqueios.items()))
            return {"onde": list(onde), "causa": causa}
        causa = self.bot.get("ultima_falha") or "sem_alvo"
        hero = next((self.players[h] for h in (self.bot.get("herois") or [])
                     if h in self.players and self.players[h].get("alive")), None)
        return {"onde": list(hero["pos"]) if hero else None, "causa": causa}

    # ── A vez do herói automático ────────────────────────────────────────────
    def _bot_contar(self, chave, hero=None):
        a = self.bot.setdefault("acoes", {})
        a[chave] = a.get(chave, 0) + 1
        if hero is not None:
            ph = self.bot.setdefault("acoes_por_heroi", {}).setdefault(hero["id"], {})
            ph[chave] = ph.get(chave, 0) + 1

    async def _bot_uma_acao(self, hero, saida):
        """Uma decisão: com inimigo à vista age contra ele; sem inimigo, explora. Resultado em `saida`."""
        inimigos = self._bot_perceber(hero)["inimigos"]
        if inimigos:
            self.bot["rastro"] = [tuple(m["pos"]) for m in inimigos]   # onde os viu, para ir atrás se fugirem
            saida.append(await self._bot_agir(hero))
        else:
            saida.append(await self._bot_explorar(hero))

    async def _bot_jogar_vez(self, hero):
        """Joga a vez inteira do herói automático e devolve ao chamador, que fecha a vez. Cada decisão
        passa por `_isolar`: exceção encerra a vez dele e entra na contagem de erros, nunca derruba a
        fila. Velocidade normal: estado enviado e pausa entre ações."""
        b = self.bot
        antes = bool(b.get("jogando"))
        b["jogando"] = True
        try:
            self._bot_registrar_progresso(hero)
            for _ in range(BOT_ACOES_POR_VEZ):
                if not hero.get("alive") or not getattr(self, "test_mode", False):
                    break
                saida = []
                if not await self._isolar(self._bot_uma_acao(hero, saida), f"bot: decisão de {hero['id']}"):
                    self._bot_contar("erro", hero)
                    break
                res = saida[0] if saida else "nada"
                if res in ("nada", "invalida"):
                    if res == "invalida":
                        self._bot_contar("invalida", hero)
                    break
                self._bot_contar(res, hero)
                if b.get("velocidade") == "normal":
                    await self.push_state()
                    pausa = b.get("pausa", BOT_PAUSA_S)
                    if pausa:
                        await asyncio.sleep(pausa)
        finally:
            b["jogando"] = antes   # aninhado (Último Esforço no meio de outro ator): devolve o de fora

    # ── Rodar tudo: a masmorra inteira, sem pausa, até o fim ─────────────────
    async def handle_teste_bot_rodar(self, pid):
        """Mestre pede "rodar tudo". Roda numa tarefa própria, para que `parar` (e o resto do
        protocolo) continue sendo atendido enquanto a masmorra corre."""
        b = getattr(self, "bot", None)
        if (not getattr(self, "test_mode", False) or pid != self.master_pid
                or not isinstance(b, dict) or b.get("rodando")):
            return
        if not any(p.get("test_hero") and p.get("alive") for p in self.players.values()):
            await self.send_to(pid, {"type": "error", "msg": sys.modules[type(self).__module__].T("erro.rodar_tudo_sem_heroi")})
            return
        await self._mesa_parar_tarefa()   # uma só condução da fila: a mesa automática para antes
        b["rodando"] = True
        b["parar"] = False
        self._bot_tarefa = asyncio.ensure_future(self._bot_rodar_tudo())

    async def handle_teste_bot_parar(self, pid):
        b = getattr(self, "bot", None)
        if getattr(self, "test_mode", False) and pid == self.master_pid and isinstance(b, dict) and b.get("rodando"):
            b["parar"] = True

    def _bot_herois_teste(self):
        return [p for p in self.players.values() if p.get("test_hero")]

    def _bot_fim_do_tudo(self, inicio):
        """None enquanto segue; senão o resultado do GRUPO: venceu | morreu | parado | travou | teto.
        `morreu` só com todos os heróis de teste caídos."""
        b = self.bot
        test = getattr(self, "test_combat", {})
        if (not any(p.get("alive") for p in self._bot_herois_teste())
                or test.get("ended_reason") == "herois_eliminados"):
            return "morreu"
        if test.get("ended_reason") == "monstros_eliminados" or getattr(self, "mission_complete_pending", False):
            return "venceu"
        if b.get("parar") or not test.get("active"):
            return "parado"
        if self._bot_travado() is not None:
            return "travou"
        if self.round_num - inicio + 1 >= b.get("teto", BOT_TETO_RODADAS):
            return "teto"
        return None

    def _bot_relatorio(self, resultado, inicio, monstros_iniciais):
        vivos = {m["id"] for m in self.monsters.values() if self._teste_combate_monstro_vivo(m)}
        objetivos = []
        try:
            objs = self.objectives or {}
            alvos = [("principal", objs.get("primary"))] + [(f"secundario_{i + 1}", s) for i, s in enumerate(objs.get("secondary") or [])]
            objetivos = [{"id": i, "feito": self._objetivo_status(o) == "done"} for i, o in alvos if o]
        except Exception:
            objetivos = []
        chaves = ("atacou", "curou", "moveu", "recuou", "abriu", "invalida", "erro")
        acoes = {k: 0 for k in chaves}
        acoes.update(self.bot.get("acoes") or {})
        por_heroi = self.bot.get("acoes_por_heroi") or {}
        herois = []
        for p in self._bot_herois_teste():
            a = {k: 0 for k in chaves}
            a.update(por_heroi.get(p["id"]) or {})
            herois.append({"id": p["id"], "nome": p.get("name") or p.get("class_id"),
                           "pv_final": max(0, int(p.get("hp", 0) or 0)), "vivo": bool(p.get("alive")),
                           "acoes": a})
        return {"resultado": resultado, "rodadas": max(1, self.round_num - inicio + 1),
                "objetivos": objetivos, "pv_final": sum(h["pv_final"] for h in herois),
                "mortes": len(monstros_iniciais - vivos),
                "travou_em": self._bot_travado() if resultado == "travou" else None,
                "acoes": acoes, "herois": herois}

    async def _bot_rodar_tudo(self):
        """Joga a mesa inteira sem pausa: monstros Manuais passam à IA (e voltam a Manual no fim),
        a fila anda sozinha até vencer, morrer, travar, bater o teto ou o Mestre parar. Sempre
        termina com UM relatório (enviado ao Mestre e guardado em `bot["relatorio"]`)."""
        b = self.bot
        modos = {m["id"]: m.get("control_mode") for m in self.monsters.values() if m.get("control_mode") not in (None, "auto")}
        # Heróis manuais também jogam pela IA durante a corrida e voltam ao estado anterior no fim.
        manuais = [p for p in self._bot_herois_teste() if p.get("alive") and not self._bot_ativo(p)]
        resultado, inicio, monstros_iniciais = "parado", self.round_num, set()
        try:
            b.update({"velocidade": "tudo", "relatorio": None, "acoes": {}, "acoes_por_heroi": {},
                      "bloqueios": {}, "invalidas": set()})
            for p in manuais:
                self._bot_definir(p, True)
            for k in ("assin", "progresso_desde", "ultima_falha"):
                b.pop(k, None)
            for m in self.monsters.values():
                if self._teste_combate_monstro_vivo(m):
                    m["control_mode"] = "auto"
            monstros_iniciais = {m["id"] for m in self.monsters.values() if self._teste_combate_monstro_vivo(m)}
            if not self.test_combat.get("active"):
                await self.handle_teste_iniciar_combate(self.master_pid)
            inicio = self.round_num
            if self.test_combat.get("active"):
                # A vez que já estava aberta fecha antes de a fila andar: herói (manual até agora)
                # é jogado pela IA e fechado pelo fim real; monstro, pelo fechamento da mesa.
                aberto = self._teste_heroi_da_vez()
                if aberto is not None:
                    await self._bot_jogar_vez(aberto)
                    await self._bot_fechar_vez(aberto, avancar=False)
                else:
                    await self._teste_combate_fechar_vez_atual()
            while True:
                fim = self._bot_fim_do_tudo(inicio)
                if fim:
                    resultado = fim
                    break
                await asyncio.sleep(0)       # deixa o `parar` do Mestre entrar
                await self._teste_combate_avancar()
        except Exception as e:                # nunca derruba a sala: vira "parado" com erro contado
            self._bot_contar("erro")
            print(f"[bot] rodar tudo: {type(e).__name__}: {e}", file=sys.stderr)
            resultado = "parado"
        finally:
            # Solta a trava ANTES de qualquer coisa que possa falhar: a sala nunca fica presa em "rodando".
            b.update({"velocidade": "normal", "rodando": False, "parar": False})
            for p in manuais:
                if p.get("id") in self.players:
                    self._bot_definir(p, False)
            for mid, modo in modos.items():
                if mid in self.monsters:
                    self.monsters[mid]["control_mode"] = modo
            try:
                rel = self._bot_relatorio(resultado, inicio, monstros_iniciais)
            except Exception as e:
                print(f"[bot] relatório: {type(e).__name__}: {e}", file=sys.stderr)
                rel = {"resultado": resultado, "rodadas": 0, "objetivos": [], "pv_final": 0, "mortes": 0,
                       "travou_em": None, "acoes": dict(b.get("acoes") or {})}
            b["relatorio"] = rel
            await self._isolar(self.send_to(self.master_pid, {"type": "bot_relatorio", "relatorio": rel}), "bot: relatório")
            await self._isolar(self.push_state(), "bot: estado final")
