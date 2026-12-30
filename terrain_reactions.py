"""Reações elementais (terreno × elemento).

Mixin de GameRoom. Cada fonte elementar diz "este elemento atingiu estas casas"
(`_rx_registrar`) dentro de um escopo por ação (`evento_elemental`); ao fim da
ação o escopo resolve cada linha de `REACOES` UMA vez sobre a união das casas
(é o dedupe por evento). Mudanças de terreno usam o registro de camadas
temporárias do Chamado do Inverno (`_aplicar_camadas_terreno_inverno`).

Spec: docs/superpowers/specs/2026-10-13-reacoes-elementais-design.md
"""
import contextlib
import traceback

# Mesmos valores de server.DMG_FIRE / DMG_COLD / DMG_LIGHTNING (um teste confere).
RX_FIRE = "fire"
RX_COLD = "cold"
RX_LIGHTNING = "lightning"
RX_EXPLOSION = "explosion"
RX_ELEMENTOS = (RX_FIRE, RX_COLD, RX_LIGHTNING, RX_EXPLOSION)

RX_PROFUNDIDADE_MAX = 2
RX_CHOQUE_RAIO = 6
RX_CHOQUE_TETO = 24
RX_PICHE_TETO = 40
RX_DURACAO_GELO = 3
RX_DURACAO_CROSTA = 3
RX_CD_PADRAO = 12
RX_DURACAO_CHAMAS = 3
RX_BARRIL_PICHE_RAIO = 2
RX_BARRIL_PICHE_DANO = "3d6"
RX_BARRIL_PICHE_CD = 15
RX_BARRIL_PICHE_DURACAO = 4  # igual ao piche deixado pelo Frasco de Piche
RX_BARRIL_POVORA_RAIO = 4
RX_BARRIL_POVORA_DANO = "6d6"
RX_BARRIL_POVORA_CD = 15
RX_MESA_QUIMICA_RAIO = 2
RX_MESA_QUIMICA_DANO = "2d8"
RX_MESA_QUIMICA_CD = 15
RX_BARRIL_DESTILADO_RAIO = 2
RX_BARRIL_DESTILADO_DANO_CHEIO = "2d6"
RX_BARRIL_DESTILADO_DANO_RESTANTE = "1d6"
RX_BARRIL_DESTILADO_CD = 15
RX_FENO_TETO = 24          # montes de feno encostados que pegam fogo juntos
RX_DURACAO_FENO = 3        # rodadas em chamas antes de virar fuligem
RX_DADO_FENO = "1d4"       # dano da fogueira
RX_DURACAO_ARBUSTO_SECO = 3  # como o feno, contando a rodada da ignição
RX_DECORACOES_INFLAMAVEIS = {
    "cestos_feira": 4, "saco_grao": 4, "caixa_ferramentas": 4,
    "cerca_reta": 6, "cerca_curva": 6, "cerca_quebrada": 6,
    "porteira_aberta": 6, "porteira_fechada": 6,
    "barril": 6, "barril_cerveja": 6,
    "carroca": 6, "carrinho_entregas": 6,
    "barraca_mercador": 8,
}
RX_PALHA_TETO = 24
RX_DURACAO_PALHA = 2       # a rodada da ignição conta como a primeira
RX_DADO_PALHA = "1d4"
RX_DURACAO_ARVORE_SECA = 16  # 4 rodadas pequenas + 4 médias + 8 totalmente em chamas
RX_DURACAO_ESPANTALHO = 2    # a rodada da ignição conta como a primeira
RX_DADO_CHAMAS = "1d6"
RX_GAS_DANO = "2d6"          # explosão de gás: dano de fogo
RX_GAS_CD = 17               # Reflexos fixo (metade do dano)
RX_GAS_TIPOS = ("camara_gas", "nuvem_gas")
RX_DERRETER_RAIO = 4         # gelo derretido: casas conectadas até 4 do ponto atingido
RX_DERRETER_TETO = 24        # ... e no máximo 24 casas
RX_GELO_MATS = ("piso_congelado", "planicie_nevada")
RX_PISO = (1, 2)             # server.FLOOR, server.DOOR (um teste confere)

# Limitações conhecidas: relâmpago da Tempestade de Ciclones sobre poça VAZIA não conduz
# (só criaturas atingidas pelo funil reagem); a Magia Geminada faz uma 2ª chamada de
# `_executar_magia_grimorio`, que resolve suas reações num escopo próprio (aceitável).
# Fontes do servidor que chamam `_rx_registrar` no próprio corpo (nome da função -> elemento).
# O teste confere por AST. `_executar_tempestade_ciclones` fica de fora: o dano elétrico
# dela passa por `_tempestade_dano` -> `_dano_em_alvo`, coberto pelo funil.
FONTES_COM_REGISTRO = {
    "_executar_bola_fogo": RX_FIRE,
    "_processar_zona_bola_fogo": RX_FIRE,
    "_executar_relampago": RX_LIGHTNING,
    "_executar_raio_congelante": RX_COLD,
    "_executar_prisao_chamas": RX_FIRE,
    "_throw_item_area": RX_FIRE,
    "_disparar_armadilha_impl": RX_FIRE,
    "handle_attack_impl": RX_FIRE,
    "_execute_one_monster_attack_impl": RX_FIRE,
    "_elemental_raio_atacar": RX_LIGHTNING,
    "_linha_eletrica": RX_LIGHTNING,
    "_explosao_municao_acertada": RX_EXPLOSION,
    "_juizo_solar": RX_EXPLOSION,
    "_explosao_elemental": RX_EXPLOSION,
    "_morte_explosiva": RX_EXPLOSION,
    "_usar_explosao_vapor": RX_EXPLOSION,
    "_aplicar_armadilha_area": RX_EXPLOSION,
}

# Tabela de dados: elemento × estado da casa → efeito (nome do método).
# `efeito: None` + `ativa: False` = linha reservada (fogo + gelo, fora da v1).
REACOES = [
    {"id": "choque_na_poca",  "elemento": RX_LIGHTNING, "estado": "agua",      "efeito": "_rx_choque",          "ativa": True},
    {"id": "incendiar_piche", "elemento": RX_FIRE,      "estado": "piche",     "efeito": "_rx_incendiar_piche", "ativa": True},
    {"id": "explodir_barril_piche", "elemento": RX_FIRE, "estado": "barril_piche", "efeito": "_rx_explodir_barril_piche", "ativa": True},
    {"id": "explosao_detonar_barril_piche", "elemento": RX_EXPLOSION, "estado": "barril_piche_exposto", "efeito": "_rx_explodir_barril_piche_por_explosao", "ativa": True},
    {"id": "relampago_detonar_barril_piche", "elemento": RX_LIGHTNING, "estado": "barril_piche_exposto", "efeito": "_rx_explodir_barril_piche_por_raio", "ativa": True},
    {"id": "explodir_barril_polvora", "elemento": RX_FIRE, "estado": "barril_polvora", "efeito": "_rx_explodir_barril_polvora", "ativa": True},
    {"id": "explosao_detonar_barril_polvora", "elemento": RX_EXPLOSION, "estado": "barril_polvora_exposto", "efeito": "_rx_explodir_barril_polvora_por_explosao", "ativa": True},
    {"id": "relampago_detonar_barril_polvora", "elemento": RX_LIGHTNING, "estado": "barril_polvora_exposto", "efeito": "_rx_explodir_barril_polvora_por_raio", "ativa": True},
    {"id": "explodir_mesa_quimica", "elemento": RX_FIRE, "estado": "mesa_quimica", "efeito": "_rx_explodir_mesa_quimica", "ativa": True},
    {"id": "explosao_detonar_mesa_quimica", "elemento": RX_EXPLOSION, "estado": "mesa_quimica_exposta", "efeito": "_rx_explodir_mesa_quimica_por_explosao", "ativa": True},
    {"id": "explodir_barril_destilado", "elemento": RX_FIRE, "estado": "barril_destilado", "efeito": "_rx_explodir_barril_destilado", "ativa": True},
    {"id": "explosao_detonar_barril_destilado", "elemento": RX_EXPLOSION, "estado": "barril_destilado_exposto", "efeito": "_rx_explodir_barril_destilado_por_explosao", "ativa": True},
    {"id": "relampago_detonar_barril_destilado", "elemento": RX_LIGHTNING, "estado": "barril_destilado_exposto", "efeito": "_rx_explodir_barril_destilado_por_raio", "ativa": True},
    {"id": "congelar_agua",   "elemento": RX_COLD,      "estado": "agua",      "efeito": "_rx_congelar_agua",   "ativa": True},
    {"id": "crosta_de_lava",  "elemento": RX_COLD,      "estado": "lava",      "efeito": "_rx_crosta_lava",     "ativa": True},
    {"id": "explodir_gas",    "elemento": RX_FIRE,      "estado": "gas",        "efeito": "_rx_explodir_gas",    "ativa": True},
    {"id": "derreter_gelo",   "elemento": RX_FIRE,      "estado": "gelo",      "efeito": "_rx_derreter_gelo",   "ativa": True},
    {"id": "incendiar_feno",  "elemento": RX_FIRE,      "estado": "feno",      "efeito": "_rx_incendiar_feno",  "ativa": True},
    {"id": "incendiar_arbusto_seco", "elemento": RX_FIRE, "estado": "arbusto_seco", "efeito": "_rx_incendiar_arbusto_seco", "ativa": True},
    {"id": "incendiar_decoracao", "elemento": RX_FIRE, "estado": "decoracao_inflamavel", "efeito": "_rx_incendiar_decoracao", "ativa": True},
    {"id": "incendiar_chao_palha", "elemento": RX_FIRE, "estado": "palha_seca", "efeito": "_rx_incendiar_chao_palha", "ativa": True},
    {"id": "incendiar_carroca_feno", "elemento": RX_FIRE, "estado": "carroca_feno", "efeito": "_rx_incendiar_carroca_feno", "ativa": True},
    {"id": "incendiar_espantalho", "elemento": RX_FIRE, "estado": "espantalho", "efeito": "_rx_incendiar_espantalho", "ativa": True},
]


class TerrainReactions:
    # ── escopo por ação ──────────────────────────────────────────────────────
    @contextlib.asynccontextmanager
    async def evento_elemental(self, origem):
        """Abre o escopo de uma ação; aninhado reaproveita o escopo aberto."""
        if self._rx_escopo is not None:
            yield self._rx_escopo
            return
        esc = {"origem": dict(origem or {}), "pend": {}}
        self._rx_escopo = esc
        try:
            yield esc
        finally:
            self._rx_escopo = None
        # Se o corpo lançar, esta linha não roda: ação abortada não reage (pendências descartadas).
        await self._rx_resolver(esc, 0)
        await self._rx_publicar(esc)

    async def _rx_publicar(self, esc):
        """A ação já mandou o game_state ao terminar, mas a reação só resolve DEPOIS (ao sair do
        escopo): sem este envio o terreno novo e as zonas de fogo só chegavam ao cliente no próximo
        envio de estado — por exemplo, quando o herói andava. Uma publicação só, e só se algo mudou."""
        if not esc.get("mudou"):
            return
        try:
            await self.push_state()
        except Exception:      # publicar não pode derrubar uma ação já aplicada
            traceback.print_exc()

    def _rx_origem_atual(self, **kw):
        if self._rx_escopo is not None:
            self._rx_escopo["origem"].update({k: v for k, v in kw.items() if v is not None})

    async def _rx_registrar(self, elemento, casas, *, dano=None, atingidos=(), origem=None):
        if self._rx_em_reacao or elemento not in RX_ELEMENTOS or not casas:
            return
        implicito = self._rx_escopo is None
        esc = self._rx_escopo if not implicito else {"origem": dict(origem or {}), "pend": {}}
        pend = esc["pend"].setdefault(elemento, {"casas": set(), "dano": 0, "atingidos": set()})
        pend["casas"].update((int(x), int(y)) for x, y in casas)
        if dano:
            pend["dano"] = max(pend["dano"], int(dano))
        pend["atingidos"].update(atingidos)
        if origem and not implicito:
            esc["origem"].update({k: v for k, v in origem.items() if v is not None})
        if implicito:
            await self._rx_resolver(esc, 0)

    async def _rx_registrar_alvo(self, alvo, elemento, dano, caster_id=None):
        """Atalho dos funis de dano: registra as casas da criatura atingida."""
        if elemento not in RX_ELEMENTOS or self._rx_em_reacao:
            return
        await self._rx_registrar(
            elemento, self._rx_tiles_da(alvo), dano=dano,
            atingidos={alvo.get("id")}, origem={"tipo": "dano", "caster_id": caster_id})

    # ── geometria e estado das casas ────────────────────────────────────────
    def _rx_tiles_da(self, criatura):
        pos = criatura.get("pos")
        if not isinstance(pos, (list, tuple)) or len(pos) < 2:
            return []
        if self.monsters.get(criatura.get("id")) is criatura:
            return [(int(x), int(y)) for x, y in self._monster_tiles(criatura)]
        return [(int(pos[0]), int(pos[1]))]

    def _rx_tiles_area(self, cx, cy, raio=None, lado=None):
        """Casas de chão de uma área quadrada: `lado` explícito, ou o quadrado de
        raio Chebyshev `raio` (lado 2*raio+1, âncora simétrica)."""
        lado = int(lado) if lado else 2 * int(raio or 0) + 1
        if not self.tiles:      # sala sem mapa montado: não há casa para reagir
            return []
        return [(int(x), int(y)) for x, y in self._inverno_area_tiles(cx, cy, lado)]

    def _rx_estado(self, estado, tile):
        x, y = tile
        mat = self.materiais.get((x, y))
        if estado == "agua":        # qualquer água: rasa, profunda, redemoinho (fora de ponte)
            return self._water_tile_kind(x, y) is not None
        if estado == "agua_rasa":
            return self._water_tile_kind(x, y) == "agua"
        if estado == "piche":
            return mat == "piche" and not self._ponte_em(x, y)
        if estado == "barril_piche":
            return self._rx_barril_piche_em(tile, adjacente=True) is not None
        if estado == "barril_piche_exposto":
            return self._rx_barril_piche_em(tile) is not None
        if estado == "barril_polvora":
            return self._rx_barril_polvora_em(tile, adjacente=True) is not None
        if estado == "barril_polvora_exposto":
            return self._rx_barril_polvora_em(tile) is not None
        if estado == "mesa_quimica":
            return self._rx_mesa_quimica_em(tile, adjacente=True) is not None
        if estado == "mesa_quimica_exposta":
            return self._rx_mesa_quimica_em(tile) is not None
        if estado == "barril_destilado":
            return self._rx_barril_destilado_em(tile, adjacente=True) is not None
        if estado == "barril_destilado_exposto":
            return self._rx_barril_destilado_em(tile) is not None
        if estado == "lava":
            return self._is_lava_tile(x, y)
        if estado == "gelo":
            return mat in RX_GELO_MATS and not self._ponte_em(x, y)
        if estado == "gas":
            return any(tile in self._rx_gas_tiles(z) for z in self._rx_gas_zonas())
        if estado == "feno":
            return self._rx_feno_em(tile) is not None
        if estado == "arbusto_seco":
            return self._rx_arbusto_seco_em(tile) is not None
        if estado == "decoracao_inflamavel":
            return self._rx_decoracao_inflamavel_em(tile) is not None
        if estado == "chao_palha":
            return self._rx_chao_palha_em(tile) is not None
        if estado == "palha_seca":
            return (self._rx_chao_palha_em(tile) is not None
                    or self._rx_arvore_seca_em(tile) is not None)
        if estado == "carroca_feno":
            return self._rx_carroca_feno_em(tile) is not None
        if estado == "espantalho":
            return self._rx_espantalho_em(tile) is not None
        return False

    def _rx_feno_em(self, tile):
        """Monte de feno (ainda intacto) que ocupa a casa, ou None."""
        for d in getattr(self, "decorations", []):
            if d.get("type") == "monte_feno" and not d.get("queimando") and list(tile) in [list(t) for t in self._decor_tiles(d)]:
                return d
        return None

    def _rx_barril_piche_em(self, tile, adjacente=False):
        """Barril de piche intacto na casa; opcionalmente inclui as quatro casas laterais."""
        return next(iter(self._rx_barris_piche_em(tile, adjacente=adjacente)), None)

    def _rx_barris_piche_em(self, tile, adjacente=False):
        """Todos os barris intactos atingidos por uma casa e suas laterais imediatas."""
        x, y = int(tile[0]), int(tile[1])
        encontrados = []
        for d in getattr(self, "decorations", []):
            if d.get("type") != "barril_piche" or d.get("detonando"):
                continue
            ocupadas = {(int(tx), int(ty)) for tx, ty in self._decor_tiles(d)}
            if (x, y) in ocupadas:
                encontrados.append(d)
            elif adjacente and any((x + dx, y + dy) in ocupadas
                                   for dx, dy in ((0, -1), (1, 0), (0, 1), (-1, 0))):
                encontrados.append(d)
        return encontrados

    def _rx_barril_polvora_em(self, tile, adjacente=False):
        """Barril de pólvora intacto na casa; opcionalmente inclui casas laterais."""
        return next(iter(self._rx_barris_polvora_em(tile, adjacente=adjacente)), None)

    def _rx_barris_polvora_em(self, tile, adjacente=False):
        """Todos os barris de pólvora intactos atingidos por esta casa e suas laterais."""
        x, y = int(tile[0]), int(tile[1])
        encontrados = []
        for d in getattr(self, "decorations", []):
            if d.get("type") != "barril_polvora" or d.get("detonando"):
                continue
            ocupadas = {(int(tx), int(ty)) for tx, ty in self._decor_tiles(d)}
            if (x, y) in ocupadas:
                encontrados.append(d)
            elif adjacente and any((x + dx, y + dy) in ocupadas
                                   for dx, dy in ((0, -1), (1, 0), (0, 1), (-1, 0))):
                encontrados.append(d)
        return encontrados

    def _rx_mesa_quimica_em(self, tile, adjacente=False):
        """Mesa de química ainda intacta na casa ou nas casas laterais."""
        x, y = int(tile[0]), int(tile[1])
        for d in getattr(self, "decorations", []):
            if d.get("type") != "mesa_quimica" or d.get("detonando"):
                continue
            ocupadas = {(int(tx), int(ty)) for tx, ty in self._decor_tiles(d)}
            if (x, y) in ocupadas:
                return d
            if adjacente and any((x + dx, y + dy) in ocupadas
                                 for dx, dy in ((0, -1), (1, 0), (0, 1), (-1, 0))):
                return d
        return None

    def _rx_barril_destilado_em(self, tile, adjacente=False):
        """Barril de destilado ainda com bebidas na casa ou nas casas laterais."""
        return next(iter(self._rx_barris_destilado_em(tile, adjacente=adjacente)), None)

    def _rx_barris_destilado_em(self, tile, adjacente=False):
        """Todos os barris de destilado com loot, atingidos por esta casa ou suas laterais."""
        x, y = int(tile[0]), int(tile[1])
        encontrados = []
        for d in getattr(self, "decorations", []):
            if d.get("type") != "barril_destilado" or d.get("detonando"):
                continue
            loot = d.get("loot") or {}
            if not isinstance(loot.get("items"), list) or not loot["items"]:
                continue
            ocupadas = {(int(tx), int(ty)) for tx, ty in self._decor_tiles(d)}
            if (x, y) in ocupadas:
                encontrados.append(d)
            elif adjacente and any((x + dx, y + dy) in ocupadas
                                   for dx, dy in ((0, -1), (1, 0), (0, 1), (-1, 0))):
                encontrados.append(d)
        return encontrados

    def _rx_chao_palha_em(self, tile):
        """Chão de Palha ou variações de capim seco intactas na casa."""
        for d in getattr(self, "decorations", []):
            if (d.get("type") in ("chao_palha", "capim_amarelado", "capim_seco")
                    and not d.get("queimando")
                    and list(tile) in [list(t) for t in self._decor_tiles(d)]):
                return d
        return None

    def _rx_arbusto_seco_em(self, tile):
        """Arbusto seco intacto que ocupa a casa, ou None."""
        for d in getattr(self, "decorations", []):
            if (d.get("type") == "arbusto_seco" and not d.get("queimando")
                    and list(tile) in [list(t) for t in self._decor_tiles(d)]):
                return d
        return None

    def _rx_decoracao_inflamavel_em(self, tile):
        """Objeto de madeira, tecido ou fibras intacto que pode queimar."""
        for d in getattr(self, "decorations", []):
            if (d.get("type") in RX_DECORACOES_INFLAMAVEIS
                    and not int(d.get("fire_stage", 0) or 0)
                    and list(tile) in [list(t) for t in self._decor_tiles(d)]):
                return d
        return None

    def _rx_arvore_seca_em(self, tile):
        """Estrutura seca ou de madeira intacta que ocupa a casa."""
        for d in getattr(self, "decorations", []):
            if (d.get("type") in ("arvore_seca", "arvore_folhas_secas", "choupana_palha_escura", "cabana_palha_velha",
                                   "galinheiro", "cabana_rustica")
                    and not int(d.get("fire_stage", 0) or 0)
                    and list(tile) in [list(t) for t in self._decor_tiles(d)]):
                return d
        return None

    def _rx_carroca_feno_em(self, tile):
        """Carroça carregada de feno intacta que ocupa a casa, ou None."""
        for d in getattr(self, "decorations", []):
            if (d.get("type") == "carroca_feno" and not d.get("queimando")
                    and list(tile) in [list(t) for t in self._decor_tiles(d)]):
                return d
        return None

    def _rx_espantalho_em(self, tile):
        """Espantalho ainda intacto que ocupa a casa, ou None."""
        for d in getattr(self, "decorations", []):
            if (d.get("type") == "espantalho" and not int(d.get("fire_stage", 0) or 0)
                    and list(tile) in [list(t) for t in self._decor_tiles(d)]):
                return d
        return None

    # ── zonas de gás (Câmara de Gás / Nuvem de Gás) ─────────────────────────
    def _rx_gas_zonas(self):
        return [z for z in self.zonas_especiais if z.get("ativa") and z.get("tipo") in RX_GAS_TIPOS]

    def _rx_gas_tiles(self, zona):
        """Casas ocupadas pelo gás: a Câmara cobre o piso da sala; a Nuvem tem casas próprias."""
        if zona.get("tipo") == "camara_gas" and zona.get("room_id") is not None:
            sala = self._room_by_id(zona.get("room_id"))
            if not sala:
                return set()
            return {(x, y)
                    for y in range(sala["y"], min(sala["y"] + sala["h"], len(self.tiles)))
                    for x in range(sala["x"], min(sala["x"] + sala["w"], len(self.tiles[0])))
                    if self.tiles[y][x] in RX_PISO}
        return {(int(x), int(y)) for x, y in (zona.get("tiles") or [])}

    def _agua_protege(self, criatura, *, pantano=False):
        """True se TODAS as casas do footprint são água (ou, com `pantano`, também
        pântano) e a criatura não voa acima do chão. Derivado de posição/material:
        nenhum estado novo, nada a persistir."""
        if not criatura or self._voo_imune_terreno(criatura):
            return False
        tiles = self._rx_tiles_da(criatura)
        if not tiles:
            return False
        for x, y in tiles:
            if self._water_tile_kind(x, y):
                continue
            if pantano and not self._ponte_em(x, y) and self.materiais.get((x, y)) == "pantano":
                continue
            return False
        return True

    def _rx_regiao(self, sementes, pred, *, raio, teto):
        """Casas conectadas (4 vizinhos) que satisfazem `pred`, a partir das
        sementes, dentro de `raio` (Chebyshev, None = sem limite) e até `teto`."""
        sem = sorted({tuple(s) for s in sementes if pred(tuple(s))}, key=lambda t: (t[1], t[0]))
        vistos = list(sem)
        conj = set(sem)
        i = 0
        while i < len(vistos) and len(vistos) < teto:
            x, y = vistos[i]
            i += 1
            for dx, dy in ((0, -1), (1, 0), (0, 1), (-1, 0)):
                n = (x + dx, y + dy)
                if n in conj or not pred(n):
                    continue
                if raio is not None and min(max(abs(n[0] - s[0]), abs(n[1] - s[1])) for s in sem) > raio:
                    continue
                conj.add(n)
                vistos.append(n)
                if len(vistos) >= teto:
                    break
        return vistos[:teto]

    # ── resolução ───────────────────────────────────────────────────────────
    async def _rx_resolver(self, esc, profundidade):
        if profundidade > RX_PROFUNDIDADE_MAX:
            return
        antes = self._rx_em_reacao
        self._rx_em_reacao = True
        try:
            for elemento in sorted(esc["pend"]):
                pend = esc["pend"][elemento]
                casas = sorted(pend["casas"], key=lambda t: (t[1], t[0]))
                for linha in REACOES:
                    if not linha["ativa"] or not linha["efeito"] or linha["elemento"] != elemento:
                        continue
                    alvo_casas = [t for t in casas if self._rx_estado(linha["estado"], t)]
                    if not alvo_casas:
                        continue
                    try:
                        await getattr(self, linha["efeito"])(alvo_casas, esc["origem"], pend, profundidade)
                        esc["mudou"] = True
                    except Exception:  # uma reação com defeito não aborta a ação já aplicada
                        traceback.print_exc()
        finally:
            self._rx_em_reacao = antes

    async def _rx_encadear(self, elemento, casas, esc, profundidade):
        """Uma reação que dispara outra: novo escopo, profundidade + 1."""
        filho = {"origem": dict(esc.get("origem", {})),
                 "pend": {elemento: {"casas": {tuple(c) for c in casas}, "dano": 0, "atingidos": set()}}}
        await self._rx_resolver(filho, profundidade + 1)
        if filho.get("mudou"):
            esc["mudou"] = True

    def _rx_id(self, tipo):
        self._rx_seq += 1
        return f"rx_{tipo}_{self.round_num}_{self._rx_seq}"

    async def _rx_anunciar(self, tipo, casas, origem_pos):
        await self.broadcast({"type": "reacao_elemental", "tipo": tipo,
                              "casas": [list(c) for c in casas], "origem": list(origem_pos)})

    # ── efeitos ─────────────────────────────────────────────────────────────
    async def _rx_choque(self, tiles, origem, pend, prof):
        regiao = self._rx_regiao(tiles, lambda t: self._rx_estado("agua", t),
                                 raio=RX_CHOQUE_RAIO, teto=RX_CHOQUE_TETO)
        await self._rx_anunciar("choque", regiao, tiles[0])
        await self.gm_say(self._rx_T("narracao.reacao.choque"))
        base = int(pend.get("dano") or origem.get("dano") or 0)
        if base <= 0:
            return
        cd = int(origem.get("cd") or RX_CD_PADRAO)
        for alvo in self._alvos_no_inverno(regiao):
            if not self._vivo(alvo):      # morreu em cascata nesta mesma reação
                continue
            if alvo.get("id") in pend["atingidos"] or self._voo_imune_terreno(alvo):
                continue
            ok, *_ = await self._save_mostrado(alvo, "reflexos", cd, mitigacao="half_damage")
            d = max(1, base // 2)
            if ok:
                d = max(1, d // 2)
            if "vida_atual" not in alvo:
                d = self._apply_damage_types(d, [RX_LIGHTNING], alvo)
            if d > 0:
                await self._dano_em_alvo(alvo, d, "eletricidade", origem.get("caster_id"))

    async def _rx_congelar_agua(self, tiles, origem, pend, prof):
        zid = self._rx_id("gelo")
        self._aplicar_camadas_terreno_inverno(
            tiles, "piso_congelado", zid, permanente=False,
            expira_em=self.round_num + RX_DURACAO_GELO)
        # redemoinho congelado deixa de ser redemoinho: quem estava preso nele é solto
        self._liberar_presos_sem_rodamoinho()
        await self._rx_anunciar("congelar", tiles, tiles[0])
        await self.gm_say(self._rx_T("narracao.reacao.congelar"))
        cd = int(origem.get("cd") or RX_CD_PADRAO)
        for alvo in self._alvos_no_inverno(tiles):
            if not self._vivo(alvo) or self._voo_imune_terreno(alvo):
                continue
            ok, *_ = await self._save_mostrado(alvo, "reflexos", cd)
            if not ok:
                alvo["moves_left"] = 0
                alvo["movimento_perdido"] = True
                # os prólogos de turno (herói, monstro, servo, prisioneiro) consomem
                # esta flag com pop: sem ela o alvo congelado fora da vez andaria
                alvo["turbilhao_perde_movimento"] = True

    async def _rx_explodir_gas(self, tiles, origem, pend, prof):
        """Fogo em gás: toda zona de gás tocada explode inteira e se consome."""
        tocadas = [z for z in self._rx_gas_zonas() if set(tiles) & self._rx_gas_tiles(z)]
        if not tocadas:
            return
        area = sorted({t for z in tocadas for t in self._rx_gas_tiles(z)}, key=lambda t: (t[1], t[0]))
        for z in tocadas:
            z["ativa"] = False          # o gás queimou: não explode de novo
        await self._rx_anunciar("explosao_gas", area, tiles[0])
        await self.gm_say(self._rx_T("narracao.reacao.explosao_gas"))
        # Zona autoral (treinamento) pode pedir uma explosão mais fraca.
        expr = next((z["dano_explosao"] for z in tocadas if z.get("dano_explosao")), RX_GAS_DANO)
        base = self._rolar_dado(expr)
        caster = origem.get("caster_id")
        for alvo in self._alvos_no_inverno(area):
            if not self._vivo(alvo):      # morreu em cascata nesta mesma explosão
                continue
            ok, *_ = await self._save_mostrado(alvo, "reflexos", RX_GAS_CD, mitigacao="half_damage")
            d = max(1, base // 2) if ok else base
            if "vida_atual" not in alvo:
                d = self._apply_damage_types(d, [RX_FIRE], alvo)
            if d > 0:
                await self._dano_em_alvo(alvo, d, RX_FIRE, caster)
        # o fogo da explosão alcança tudo que estava no gás (piche, por exemplo)
        await self._rx_encadear(RX_FIRE, area, {"origem": origem}, prof)
        for z in tocadas:
            await self._training_gas_consumido(z)

    async def _rx_explodir_barril_piche(self, tiles, origem, pend, prof, *, adjacente=True):
        """Fogo detona barris de piche próximos, causa 3d6 e deixa piche em chamas."""
        barris = {}
        for tile in tiles:
            for d in self._rx_barris_piche_em(tile, adjacente=adjacente):
                barris[d["id"]] = d
        if not barris:
            return

        ids = set(barris)
        self.decorations = [d for d in self.decorations if d.get("id") not in ids]
        self._rebuild_decor_index()
        if getattr(self, "_rx_escopo", None) is not None:
            self._rx_escopo["mudou"] = True
        area_por_barril = []
        for d in barris.values():
            centro = d.get("pos") or [0, 0]
            area = self._rx_tiles_area(centro[0], centro[1], raio=RX_BARRIL_PICHE_RAIO)
            area_por_barril.append((d, [list(t) for t in area]))

        for d, area in area_por_barril:
            centro = [int(d["pos"][0]), int(d["pos"][1])]
            await self.broadcast({
                "type": "barrel_fire_explosion",
                "cx": centro[0], "cy": centro[1], "tiles": area,
                "raio": RX_BARRIL_PICHE_RAIO, "duracao_ms": 900,
            })
            await self.gm_say(self._rx_T("narracao.reacao.barril_piche_explode"))
            bruto = self._rolar_dado(RX_BARRIL_PICHE_DANO)
            await self.broadcast({
                "type": "dice_roll", "die": RX_BARRIL_PICHE_DANO, "value": bruto,
                "label": self._rx_T("dado.barril_piche_explosao"), "damage_type": RX_FIRE,
            })
            caster_id = origem.get("caster_id")
            for alvo in self._alvos_no_inverno(area):
                if not self._vivo(alvo):
                    continue
                sucesso, *_ = await self._save_mostrado(
                    alvo, "reflexos", RX_BARRIL_PICHE_CD, mitigacao="half_damage")
                dano = max(1, bruto // 2) if sucesso else bruto
                if "vida_atual" not in alvo:
                    dano = self._apply_damage_types(dano, [RX_FIRE], alvo)
                if dano > 0:
                    await self._dano_em_alvo(alvo, dano, RX_FIRE, caster_id)

            em_chamas = {
                (int(x), int(y))
                for z in self.zonas_especiais
                if z.get("tipo") == "chamas_piche" and z.get("ativa")
                for x, y in z.get("tiles", [])
            }
            novas_casas = sorted(
                {(int(x), int(y)) for x, y in area} - em_chamas,
                key=lambda t: (t[1], t[0]),
            )
            if novas_casas:
                self.zonas_especiais.append({
                    "id": self._rx_id("barril_piche"), "tipo": "chamas_piche",
                    "barril_piche": True, "tiles": [list(t) for t in novas_casas],
                    "criado_em": self.round_num,
                    "dano_a_partir_de": self.round_num + 1,
                    "expira_em": self.round_num + 1 + RX_BARRIL_PICHE_DURACAO,
                    "ativa": True, "caster": caster_id,
                })
                await self._rx_anunciar("incendio", [list(t) for t in novas_casas], centro)
                await self.broadcast({
                    "type": "spell_animation", "spell_id": "ignicao_piche", "phase": "start",
                    "animation_id": f"ignicao_barril_piche_{self.round_num}_{centro[0]}_{centro[1]}_{self._rx_id('anim')}",
                    "origin": centro, "center": centro,
                    "tiles": [list(t) for t in novas_casas], "one_shot": True,
                })

            await self._rx_derreter_sob_chamas(area, origem, prof)
            await self._rx_encadear(RX_FIRE, area, {"origem": origem}, prof)

    async def _rx_explodir_barril_piche_por_explosao(self, tiles, origem, pend, prof):
        """Explosão externa atinge o barril de piche diretamente."""
        await self._rx_explodir_barril_piche(
            tiles, origem, pend, prof, adjacente=False)

    async def _rx_explodir_barril_piche_por_raio(self, tiles, origem, pend, prof):
        """A magia Relâmpago atinge diretamente o barril de piche."""
        if origem.get("tipo") != "magia" or origem.get("id") != "relampago":
            return
        await self._rx_explodir_barril_piche(
            tiles, origem, pend, prof, adjacente=False)

    async def _rx_explodir_barril_polvora(self, tiles, origem, pend, prof, *, adjacente=True):
        """Fogo detona barris de pólvora próximos: 6d6 físico, sem fogo residual."""
        barris = {}
        for tile in tiles:
            for d in self._rx_barris_polvora_em(tile, adjacente=adjacente):
                barris[d["id"]] = d
        if not barris:
            return

        ids = set(barris)
        self.decorations = [d for d in self.decorations if d.get("id") not in ids]
        self._rebuild_decor_index()
        if getattr(self, "_rx_escopo", None) is not None:
            self._rx_escopo["mudou"] = True

        areas = []
        for d in barris.values():
            centro = [int(d["pos"][0]), int(d["pos"][1])]
            area = [list(t) for t in self._rx_tiles_area(
                centro[0], centro[1], raio=RX_BARRIL_POVORA_RAIO)]
            areas.append((centro, area))

        caster_id = origem.get("caster_id")
        fuligem = set()
        for centro, area in areas:
            fuligem.update((int(x), int(y)) for x, y in area)
            await self.broadcast({
                "type": "explosion_area",
                "cx": centro[0], "cy": centro[1],
                "tiles": area, "raio": RX_BARRIL_POVORA_RAIO,
                "duracao_ms": 2200,
            })
            await self.gm_say(self._rx_T("narracao.reacao.barril_polvora_explode"))
            bruto = self._rolar_dado(RX_BARRIL_POVORA_DANO)
            await self.broadcast({
                "type": "dice_roll", "die": RX_BARRIL_POVORA_DANO, "value": bruto,
                "label": self._rx_T("dado.barril_polvora_explosao"),
                "damage_type": "physical",
            })
            for alvo in self._alvos_no_inverno(area):
                if not self._vivo(alvo):
                    continue
                sucesso, *_ = await self._save_mostrado(
                    alvo, "reflexos", RX_BARRIL_POVORA_CD, mitigacao="half_damage")
                dano = max(1, bruto // 2) if sucesso else bruto
                dano = self._apply_damage_types(dano, ["physical"], alvo)
                if dano > 0:
                    await self._dano_em_alvo(alvo, dano, "physical", caster_id)
            # A onda pode detonar outros barris, mas somente se cobrir a casa deles.
            await self._rx_encadear(
                RX_EXPLOSION, [(int(x), int(y)) for x, y in area],
                {"origem": origem}, prof)

        if fuligem:
            await self._rx_anunciar(
                "fuligem", sorted(fuligem, key=lambda t: (t[1], t[0])),
                areas[0][0] if areas else [0, 0])

    async def _rx_explodir_barril_polvora_por_explosao(self, tiles, origem, pend, prof):
        """Uma explosão externa detona barris diretamente cobertos pelo impacto."""
        await self._rx_explodir_barril_polvora(
            tiles, origem, pend, prof, adjacente=False)

    async def _rx_explodir_barril_polvora_por_raio(self, tiles, origem, pend, prof):
        """A magia Relâmpago atinge diretamente o barril de pólvora."""
        if origem.get("tipo") != "magia" or origem.get("id") != "relampago":
            return
        await self._rx_explodir_barril_polvora(
            tiles, origem, pend, prof, adjacente=False)

    async def _rx_explodir_mesa_quimica(self, tiles, origem, pend, prof, *, adjacente=True):
        """Fogo detona mesas próximas; explosões externas exigem cobrir a casa."""
        mesas = {}
        for tile in tiles:
            d = self._rx_mesa_quimica_em(tile, adjacente=adjacente)
            if d is not None:
                mesas[d["id"]] = d
        if not mesas:
            return

        ids = set(mesas)
        self.decorations = [d for d in self.decorations if d.get("id") not in ids]
        self._rebuild_decor_index()
        if getattr(self, "_rx_escopo", None) is not None:
            self._rx_escopo["mudou"] = True

        fuligem = set()
        origem_pos = None
        for d in mesas.values():
            centro = [int(d["pos"][0]), int(d["pos"][1])]
            if origem_pos is None:
                origem_pos = centro
            area = [list(t) for t in self._rx_tiles_area(
                centro[0], centro[1], raio=RX_MESA_QUIMICA_RAIO)]
            fuligem.update((int(x), int(y)) for x, y in area)
            await self.broadcast({
                "type": "explosion_area", "cx": centro[0], "cy": centro[1],
                "tiles": area, "raio": RX_MESA_QUIMICA_RAIO, "duracao_ms": 2200,
            })
            await self.gm_say(self._rx_T("narracao.reacao.mesa_quimica_explode"))
            bruto = self._rolar_dado(RX_MESA_QUIMICA_DANO)
            await self.broadcast({
                "type": "dice_roll", "die": RX_MESA_QUIMICA_DANO, "value": bruto,
                "label": self._rx_T("dado.mesa_quimica_explosao"),
                "damage_type": "physical",
            })
            for alvo in self._alvos_no_inverno(area):
                if not self._vivo(alvo):
                    continue
                sucesso, *_ = await self._save_mostrado(
                    alvo, "reflexos", RX_MESA_QUIMICA_CD, mitigacao="half_damage")
                dano = max(1, bruto // 2) if sucesso else bruto
                dano = self._apply_damage_types(dano, ["physical"], alvo)
                if dano > 0:
                    await self._dano_em_alvo(alvo, dano, "physical", origem.get("caster_id"))
            await self._rx_encadear(
                RX_EXPLOSION, [(int(x), int(y)) for x, y in area],
                {"origem": origem}, prof)

        if fuligem:
            await self._rx_anunciar(
                "fuligem", sorted(fuligem, key=lambda t: (t[1], t[0])),
                origem_pos or [0, 0])

    async def _rx_explodir_mesa_quimica_por_explosao(self, tiles, origem, pend, prof):
        """Explosão externa atinge a mesa de química diretamente."""
        await self._rx_explodir_mesa_quimica(
            tiles, origem, pend, prof, adjacente=False)

    async def _rx_explodir_barril_destilado(self, tiles, origem, pend, prof, *, adjacente=True):
        """Fogo detona destilados restantes, com menos dano após retirar metade do loot."""
        barris = {}
        for tile in tiles:
            for d in self._rx_barris_destilado_em(tile, adjacente=adjacente):
                barris[d["id"]] = d
        if not barris:
            return

        ids = set(barris)
        self.decorations = [d for d in self.decorations if d.get("id") not in ids]
        self._rebuild_decor_index()
        if getattr(self, "_rx_escopo", None) is not None:
            self._rx_escopo["mudou"] = True

        caster_id = origem.get("caster_id")
        for d in barris.values():
            centro = [int(d["pos"][0]), int(d["pos"][1])]
            area = [list(t) for t in self._rx_tiles_area(
                centro[0], centro[1], raio=RX_BARRIL_DESTILADO_RAIO)]
            itens_restantes = len((d.get("loot") or {}).get("items") or [])
            dado = (RX_BARRIL_DESTILADO_DANO_CHEIO if itens_restantes > 5
                    else RX_BARRIL_DESTILADO_DANO_RESTANTE)
            await self.broadcast({
                "type": "barrel_fire_explosion",
                "cx": centro[0], "cy": centro[1], "tiles": area,
                "raio": RX_BARRIL_DESTILADO_RAIO, "duracao_ms": 900,
            })
            await self.gm_say(self._rx_T("narracao.reacao.barril_destilado_explode"))
            bruto = self._rolar_dado(dado)
            await self.broadcast({
                "type": "dice_roll", "die": dado, "value": bruto,
                "label": self._rx_T("dado.barril_destilado_explosao"),
                "damage_type": RX_FIRE,
            })
            for alvo in self._alvos_no_inverno(area):
                if not self._vivo(alvo):
                    continue
                sucesso, *_ = await self._save_mostrado(
                    alvo, "reflexos", RX_BARRIL_DESTILADO_CD, mitigacao="half_damage")
                dano = max(1, bruto // 2) if sucesso else bruto
                dano = self._apply_damage_types(dano, [RX_FIRE], alvo)
                if dano > 0:
                    await self._dano_em_alvo(alvo, dano, RX_FIRE, caster_id)
            # A explosão é de fogo e pode detonar outros barris ou inflamar o terreno.
            await self._rx_encadear(RX_FIRE, area, {"origem": origem}, prof)

    async def _rx_explodir_barril_destilado_por_explosao(self, tiles, origem, pend, prof):
        """Explosão externa detona barris de destilado atingidos, preservando as faixas de loot."""
        await self._rx_explodir_barril_destilado(
            tiles, origem, pend, prof, adjacente=False)

    async def _rx_explodir_barril_destilado_por_raio(self, tiles, origem, pend, prof):
        """A magia Relâmpago atinge diretamente o barril de destilado."""
        if origem.get("tipo") != "magia" or origem.get("id") != "relampago":
            return
        await self._rx_explodir_barril_destilado(
            tiles, origem, pend, prof, adjacente=False)

    def _rx_derreter_casa(self, tile):
        """Derrete UMA casa de gelo/neve. Camada temporária sai e a casa volta ao que havia
        embaixo; gelo permanente/do mapa (sem registro) ou cuja base também é gelo vira ÁGUA RASA."""
        registro = self._terrenos_inverno.get(tile)
        if not registro:
            self.materiais[tile] = "agua"
            return
        camadas = [c for c in registro.get("camadas", []) if c.get("material") not in RX_GELO_MATS]
        novo = camadas[-1]["material"] if camadas else registro.get("base")
        if novo in RX_GELO_MATS:                 # o chão original também era gelo
            self.materiais[tile] = "agua"
            self._terrenos_inverno.pop(tile, None)
            return
        if novo is None:
            self.materiais.pop(tile, None)
        else:
            self.materiais[tile] = novo
        if camadas:
            registro["camadas"] = camadas
        else:
            self._terrenos_inverno.pop(tile, None)

    async def _rx_derreter_gelo(self, tiles, origem, pend, prof):
        regiao = self._rx_regiao(tiles, lambda t: self._rx_estado("gelo", t),
                                 raio=RX_DERRETER_RAIO, teto=RX_DERRETER_TETO)
        if not regiao:
            return
        for t in regiao:
            self._rx_derreter_casa(t)
        self._rebuild_materiais_index()
        await self._rx_anunciar("derreter", regiao, tiles[0])
        await self.gm_say(self._rx_T("narracao.reacao.derreter"))
        # a casa virou água: quem queimava com chamas apagáveis se apaga (Fogo Grego não)
        for alvo in self._alvos_no_inverno(regiao):
            await self._apagar_chamas_na_agua(alvo)

    async def _rx_incendiar_feno(self, tiles, origem, pend, prof):
        """Fogo no feno: o monte (e os encostados) arde como o piche, numa zona de chamas por
        RX_DURACAO_FENO rodadas (1d4 de fogo, como a fogueira). O monte continua com a mesma
        imagem e deixa de bloquear a passagem; ao fim das chamas some e deixa fuligem."""
        regiao = self._rx_regiao(tiles, lambda t: self._rx_estado("feno", t),
                                 raio=None, teto=RX_FENO_TETO)
        if not regiao:
            return
        casas, ids = [], []
        for t in regiao:
            d = self._rx_feno_em(t)
            if d is None:
                continue
            d["queimando"] = True
            ids.append(d["id"])
            casas.extend(list(q) for q in self._decor_tiles(d))
        self._rebuild_decor_index()
        zona = {"id": self._rx_id("chamas_feno"), "tipo": "chamas_piche", "feno": True,
                "dado": RX_DADO_FENO, "dano_adjacente": 1,
                "tiles": [list(c) for c in casas], "decor_ids": ids, "criado_em": self.round_num,
                "expira_em": self.round_num + RX_DURACAO_FENO, "ativa": True,
                "caster": origem.get("caster_id")}
        self.zonas_especiais.append(zona)
        await self._rx_anunciar("incendio", casas, regiao[0])
        centro = [int(regiao[0][0]), int(regiao[0][1])]
        await self.broadcast({
            "type": "spell_animation", "spell_id": "ignicao_piche", "phase": "start",
            "animation_id": f"ignicao_feno_{self.round_num}_{centro[0]}_{centro[1]}_{self._rx_id('anim')}",
            "origin": centro, "center": centro, "tiles": casas, "one_shot": True,
        })
        await self.gm_say(self._rx_T("narracao.reacao.feno_pegou_fogo"))
        zona["ignicao"] = {}
        for alvo in self._alvos_no_inverno(casas):
            await self._rx_fogo_piche(alvo, zona, "ignição")
            pos = alvo.get("pos") or [0, 0]
            zona["ignicao"][str(alvo.get("id"))] = [self.round_num, int(pos[0]), int(pos[1])]

    async def _rx_incendiar_arbusto_seco(self, tiles, origem, pend, prof):
        """Acende juntos até 24 arbustos contíguos; ardem três rodadas como o feno."""
        regiao = self._rx_regiao(tiles, lambda t: self._rx_estado("arbusto_seco", t),
                                 raio=None, teto=RX_FENO_TETO)
        if not regiao:
            return
        casas, ids = [], []
        for tile in regiao:
            d = self._rx_arbusto_seco_em(tile)
            if d is None or d["id"] in ids:
                continue
            d["queimando"] = True
            ids.append(d["id"])
            casas.extend(list(t) for t in self._decor_tiles(d))
        if not ids:
            return
        casas = [list(t) for t in sorted({(int(x), int(y)) for x, y in casas},
                                         key=lambda t: (t[1], t[0]))]
        self._rebuild_decor_index()
        zona = {"id": self._rx_id("arbusto_seco"), "tipo": "chamas_piche",
                "feno": True, "arbusto_seco": True, "dado": RX_DADO_FENO,
                "dano_adjacente": 1,
                "tiles": casas, "decor_ids": ids, "criado_em": self.round_num,
                "expira_em": self.round_num + RX_DURACAO_ARBUSTO_SECO,
                "ativa": True, "caster": origem.get("caster_id"), "ignicao": {}}
        self.zonas_especiais.append(zona)
        await self._rx_anunciar("incendio", casas, casas[0])
        centro = casas[0]
        await self.broadcast({
            "type": "spell_animation", "spell_id": "ignicao_piche", "phase": "start",
            "animation_id": f"ignicao_arbusto_{self.round_num}_{centro[0]}_{centro[1]}_{self._rx_id('anim')}",
            "origin": centro, "center": centro, "tiles": casas, "one_shot": True,
        })
        for alvo in self._alvos_no_inverno(casas):
            await self._rx_fogo_piche(alvo, zona, "ignição")
            pos = alvo.get("pos") or [0, 0]
            zona["ignicao"][str(alvo.get("id"))] = [self.round_num, int(pos[0]), int(pos[1])]

    async def _rx_feno_acabou(self, zona):
        """Fim das chamas do feno: o monte queimado some e o chão fica com fuligem."""
        ids = set(zona.get("decor_ids") or [])
        self.decorations = [d for d in self.decorations if d.get("id") not in ids]
        self._rebuild_decor_index()
        await self._rx_anunciar("fuligem", zona.get("tiles", []), (zona.get("tiles") or [[0, 0]])[0])
        await self.gm_say(self._rx_T("narracao.reacao.feno_virou_cinzas"))

    async def _rx_arbusto_seco_acabou(self, zona):
        """Remove os arbustos queimados e deixa fuligem no chão."""
        ids = set(zona.get("decor_ids") or [])
        self.decorations = [d for d in self.decorations if d.get("id") not in ids]
        self._rebuild_decor_index()
        await self._rx_anunciar("fuligem", zona.get("tiles", []), (zona.get("tiles") or [[0, 0]])[0])
        await self.gm_say(self._rx_T("narracao.reacao.arvore_seca_virou_carvao"))

    async def _rx_incendiar_decoracao(self, tiles, origem, pend, prof):
        """Queima objetos de madeira/tecido em estágios e destrói seu conteúdo."""
        decoracoes = {}
        for tile in tiles:
            d = self._rx_decoracao_inflamavel_em(tile)
            if d is not None:
                decoracoes[d["id"]] = d
        for d in decoracoes.values():
            footprint = [list(t) for t in self._decor_tiles(d)]
            centro = [int(d["pos"][0]), int(d["pos"][1])]
            duracao = RX_DECORACOES_INFLAMAVEIS[d["type"]]
            zona_id = self._rx_id("decoracao_inflamavel")
            d["fire_stage"] = 1
            d["fire_ignited_round"] = int(self.round_num)
            d["fire_zone_id"] = zona_id
            # Conteúdo de recipientes/caixas não pode ser recolhido durante o incêndio.
            d["loot"] = {"gold": 0, "items": []}
            d["tem_loot"] = False
            self.zonas_especiais.append({
                "id": zona_id, "tipo": "chamas_piche", "decoracao_inflamavel": True,
                "decor_id": d["id"], "tiles": footprint, "tile": centro,
                "criado_em": int(self.round_num), "expira_em": int(self.round_num) + duracao,
                "duracao_fogo": duracao, "dado": RX_DADO_FENO,
                "feno": True, "dano_adjacente": 1, "ativa": True,
                "caster": origem.get("caster_id"), "ignicao": {}, "fire_stage": 1,
            })
            await self._rx_anunciar("incendio", footprint, centro)
            await self.broadcast({
                "type": "spell_animation", "spell_id": "ignicao_piche", "phase": "start",
                "animation_id": f"ignicao_decor_{self.round_num}_{centro[0]}_{centro[1]}_{self._rx_id('anim')}",
                "origin": centro, "center": centro, "tiles": footprint, "one_shot": True,
            })
            zona = self.zonas_especiais[-1]
            for alvo in self._alvos_no_inverno(footprint):
                await self._rx_fogo_piche(alvo, zona, "ignição")
                pos = alvo.get("pos") or [0, 0]
                zona["ignicao"][str(alvo.get("id"))] = [self.round_num, int(pos[0]), int(pos[1])]

    async def _rx_decoracao_inflamavel_acabou(self, zona):
        """Remove o objeto consumido pelo fogo e deixa fuligem em toda a pegada."""
        decor_id = zona.get("decor_id")
        self.decorations = [d for d in self.decorations if d.get("id") != decor_id]
        self._rebuild_decor_index()
        tiles = zona.get("tiles", [])
        await self._rx_anunciar("fuligem_estrutura", tiles, zona.get("tile") or (tiles or [[0, 0]])[0])
        await self.gm_say(self._rx_T("narracao.reacao.arvore_seca_virou_carvao"))

    async def _rx_incendiar_chao_palha(self, tiles, origem, pend, prof):
        """Acende palha ou uma estrutura seca; estruturas usam queima gradual."""
        palha, arvores = [], []
        vistos_arvores = set()
        for tile in tiles:
            d = self._rx_arvore_seca_em(tile)
            if d is not None:
                if d["id"] not in vistos_arvores:
                    arvores.append(tile)
                    vistos_arvores.add(d["id"])
            elif self._rx_chao_palha_em(tile) is not None:
                palha.append(tile)
        if palha:
            await self._rx_chao_palha_acender(palha, origem)
        if arvores:
            await self._rx_arvore_seca_acender(arvores, origem)

    async def _rx_arvore_seca_acender(self, tiles, origem):
        """Inicia a queima gradual da estrutura; dano adjacente começa no estágio total."""
        criadas = []
        for tile in tiles:
            d = self._rx_arvore_seca_em(tile)
            if d is None:
                continue
            tree_tile = [int(d["pos"][0]), int(d["pos"][1])]
            tree_tiles = [list(t) for t in self._decor_tiles(d)]
            zone_id = self._rx_id("arvore_seca")
            d["fire_stage"] = 1
            d["fire_ignited_round"] = int(self.round_num)
            d["fire_zone_id"] = zone_id
            self.zonas_especiais.append({
                "id": zone_id, "tipo": "arvore_seca_fogo", "arvore_id": d["id"],
                "tile": tree_tile, "tree_tiles": tree_tiles, "criado_em": int(self.round_num),
                "expira_em": int(self.round_num) + RX_DURACAO_ARVORE_SECA,
                "ativa": True, "caster": origem.get("caster_id"), "fire_stage": 1,
            })
            criadas.append(tree_tile)
        if not criadas:
            return
        self._rebuild_decor_index()
        for tile in criadas:
            await self._rx_anunciar("incendio", [tile], tile)
            await self.broadcast({
                "type": "spell_animation", "spell_id": "ignicao_piche", "phase": "start",
                "animation_id": f"ignicao_arvore_seca_{self.round_num}_{tile[0]}_{tile[1]}_{self._rx_id('anim')}",
                "origin": tile, "center": tile, "tiles": [tile], "one_shot": True,
            })
        await self.gm_say(self._rx_T("narracao.reacao.arvore_seca_pegando_fogo"))

    async def _rx_chao_palha_acender(self, tiles, origem, propaga_em=None):
        """Acende até 24 casas nesta leva; cada leva agenda a vizinha para a rodada seguinte."""
        casas_atingidas = sorted({(int(t[0]), int(t[1])) for t in tiles}, key=lambda t: (t[1], t[0]))
        ids, casas = [], []
        for tile in casas_atingidas:
            d = self._rx_chao_palha_em(tile)
            if d is None or d.get("id") in ids:
                continue
            d["queimando"] = True
            ids.append(d["id"])
            casas.extend([list(q) for q in self._decor_tiles(d)])
            if len(ids) >= RX_PALHA_TETO:
                break
        if not ids:
            return
        casas = [list(t) for t in sorted({(int(q[0]), int(q[1])) for q in casas}, key=lambda t: (t[1], t[0]))]
        self._rebuild_decor_index()
        centro = casas[0]
        zona = {
            "id": self._rx_id("chamas_palha"), "tipo": "chamas_piche", "feno": True,
            "chao_palha": True, "dado": RX_DADO_PALHA, "tiles": casas, "decor_ids": ids,
            "criado_em": self.round_num, "expira_em": self.round_num + RX_DURACAO_PALHA,
            "propaga_em": int(propaga_em if propaga_em is not None else self.round_num + 1),
            "propagacao_feita": False, "ativa": True, "caster": origem.get("caster_id"),
        }
        self.zonas_especiais.append(zona)
        await self._rx_anunciar("incendio", casas, centro)
        await self.broadcast({
            "type": "spell_animation", "spell_id": "ignicao_piche", "phase": "start",
            "animation_id": f"ignicao_palha_{self.round_num}_{centro[0]}_{centro[1]}_{self._rx_id('anim')}",
            "origin": centro, "center": centro, "tiles": casas, "one_shot": True,
        })
        await self.gm_say(self._rx_T("narracao.reacao.chao_palha_pegou_fogo"))
        zona["ignicao"] = {}
        for alvo in self._alvos_no_inverno(casas):
            await self._rx_fogo_piche(alvo, zona, "ignição")
            pos = alvo.get("pos") or [0, 0]
            zona["ignicao"][str(alvo.get("id"))] = [self.round_num, int(pos[0]), int(pos[1])]

    async def _rx_chao_palha_propagar(self, zona):
        """Acende palha e árvores secas nas quatro casas ortogonais desta leva."""
        vizinhas_palha, vizinhas_arvores, vizinhos_arbustos = set(), set(), set()
        for x, y in zona.get("tiles", []):
            for dx, dy in ((0, -1), (1, 0), (0, 1), (-1, 0)):
                tile = (int(x) + dx, int(y) + dy)
                if self._rx_chao_palha_em(tile) is not None:
                    vizinhas_palha.add(tile)
                arvore = self._rx_arvore_seca_em(tile)
                if arvore is not None:
                    vizinhas_arvores.add(tuple(arvore.get("pos") or tile))
                arbusto = self._rx_arbusto_seco_em(tile)
                if arbusto is not None:
                    vizinhos_arbustos.add(tuple(arbusto.get("pos") or tile))
        origem = {"caster_id": zona.get("caster")}
        if vizinhas_palha:
            await self._rx_chao_palha_acender(sorted(vizinhas_palha, key=lambda t: (t[1], t[0])), origem)
        if vizinhas_arvores:
            await self._rx_arvore_seca_acender(sorted(vizinhas_arvores, key=lambda t: (t[1], t[0])), origem)
        if vizinhos_arbustos:
            await self._rx_incendiar_arbusto_seco(sorted(vizinhos_arbustos, key=lambda t: (t[1], t[0])),
                                                  origem, {}, 0)

    async def _rx_chao_palha_acabou(self, zona):
        """Remove a palha consumida e deixa a fuligem temporária padrão."""
        ids = set(zona.get("decor_ids") or [])
        self.decorations = [d for d in self.decorations if d.get("id") not in ids]
        self._rebuild_decor_index()
        await self._rx_anunciar("fuligem", zona.get("tiles", []), (zona.get("tiles") or [[0, 0]])[0])
        await self.gm_say(self._rx_T("narracao.reacao.chao_palha_virou_cinzas"))

    async def _rx_incendiar_carroca_feno(self, tiles, origem, pend, prof):
        """Acende a carroça atingida/alcançada; ela vira cinza no início da rodada 5."""
        carrocas = {}
        for tile in tiles:
            d = self._rx_carroca_feno_em(tile)
            if d is not None:
                carrocas[d["id"]] = d
        if not carrocas:
            return

        casas, ids = [], []
        for d in carrocas.values():
            d["queimando"] = True
            d["fire_ignited_round"] = int(self.round_num)
            d["burn_stage"] = 1
            d["image"] = "carroca_feno_feno_fogo.png"
            d["model3d"] = "assets/objetos/carroca_feno_feno_fogo.glb"
            ids.append(d["id"])
            casas.extend(list(q) for q in self._decor_tiles(d))
        casas_unicas = sorted({(int(x), int(y)) for x, y in casas}, key=lambda t: (t[1], t[0]))
        casas = [list(t) for t in casas_unicas]
        self._rebuild_decor_index()
        zona = {"id": self._rx_id("carroca_feno"), "tipo": "chamas_piche",
                "feno": True, "carroca_feno": True, "dado": RX_DADO_FENO,
                "tiles": casas, "decor_ids": ids, "criado_em": self.round_num,
                "burn_stage": 1, "expira_em": self.round_num + 4, "ativa": True,
                "caster": origem.get("caster_id"), "ignicao": {}}
        for d in carrocas.values():
            d["fire_zone_id"] = zona["id"]
        self.zonas_especiais.append(zona)
        await self._rx_anunciar("incendio", casas, casas[0])
        centro = [int(casas[0][0]), int(casas[0][1])]
        await self.broadcast({
            "type": "spell_animation", "spell_id": "ignicao_piche", "phase": "start",
            "animation_id": f"ignicao_carroca_{self.round_num}_{centro[0]}_{centro[1]}_{self._rx_id('anim')}",
            "origin": centro, "center": centro, "tiles": casas, "one_shot": True,
        })
        await self.gm_say(self._rx_T("narracao.reacao.feno_pegou_fogo"))
        for alvo in self._alvos_no_inverno(casas):
            await self._rx_fogo_piche(alvo, zona, "ignição")
            pos = alvo.get("pos") or [0, 0]
            zona["ignicao"][str(alvo.get("id"))] = [self.round_num, int(pos[0]), int(pos[1])]

    async def _rx_carroca_feno_acabou(self, zona):
        """Remove a carroça consumida e marca o footprint com fuligem."""
        ids = set(zona.get("decor_ids") or [])
        self.decorations = [d for d in self.decorations if d.get("id") not in ids]
        self._rebuild_decor_index()
        await self._rx_anunciar("fuligem", zona.get("tiles", []), (zona.get("tiles") or [[0, 0]])[0])
        await self.gm_say(self._rx_T("narracao.reacao.feno_virou_cinzas"))

    async def _rx_incendiar_espantalho(self, tiles, origem, pend, prof):
        """O espantalho queima por duas rodadas com chama visual, sem causar dano."""
        encontrados = {}
        for tile in tiles:
            d = self._rx_espantalho_em(tile)
            if d is not None:
                encontrados[d["id"]] = d
        if not encontrados:
            return

        casas = []
        for d in encontrados.values():
            footprint = [list(t) for t in self._decor_tiles(d)]
            casas.extend(footprint)
            zone_id = self._rx_id("espantalho_fogo")
            d["fire_stage"] = 1
            d["fire_ignited_round"] = int(self.round_num)
            d["fire_zone_id"] = zone_id
            self.zonas_especiais.append({
                "id": zone_id, "tipo": "espantalho_fogo", "decor_id": d["id"],
                "tile": list(d.get("pos") or [0, 0]), "tiles": footprint,
                "criado_em": int(self.round_num),
                "expira_em": int(self.round_num) + RX_DURACAO_ESPANTALHO,
                "ativa": True, "caster": origem.get("caster_id"), "fire_stage": 1,
            })
        casas = [list(t) for t in sorted({(int(x), int(y)) for x, y in casas},
                                         key=lambda t: (t[1], t[0]))]
        self._rebuild_decor_index()
        await self._rx_anunciar("incendio", casas, casas[0])
        centro = casas[0]
        await self.broadcast({
            "type": "spell_animation", "spell_id": "ignicao_piche", "phase": "start",
            "animation_id": f"ignicao_espantalho_{self.round_num}_{centro[0]}_{centro[1]}_{self._rx_id('anim')}",
            "origin": centro, "center": centro, "tiles": casas, "one_shot": True,
        })

    async def _rx_carroca_feno_ao_redor_das_chamas(self, zona):
        """Acende a carroça na rodada seguinte se uma zona de fogo tocar sua borda."""
        if (not zona.get("ativa") or zona.get("carroca_feno")
                or self.round_num <= int(zona.get("criado_em", self.round_num) or self.round_num)):
            return
        tipo = zona.get("tipo")
        if tipo == "chamas_piche":
            fontes = zona.get("tiles") or []
        elif tipo == "arvore_seca_fogo":
            fontes = zona.get("tree_tiles") or [zona.get("tile") or [0, 0]]
        elif tipo == "prisao_chamas":
            fontes = zona.get("flame_tiles") or zona.get("tiles") or []
        elif tipo == "bola_fogo":
            fontes = self._rx_tiles_area(zona.get("cx", 0), zona.get("cy", 0),
                                         raio=zona.get("raio", 2), lado=zona.get("area_lado"))
        elif tipo == "molochus_chamas":
            fontes = self._rx_tiles_area(zona.get("cx", 0), zona.get("cy", 0),
                                         raio=zona.get("raio", 1))
        else:
            return

        anchors = set()
        for x, y in fontes:
            for dx, dy in ((0, -1), (1, 0), (0, 1), (-1, 0)):
                cart = self._rx_carroca_feno_em((int(x) + dx, int(y) + dy))
                if cart is not None:
                    anchors.add(tuple(cart.get("pos") or (int(x) + dx, int(y) + dy)))
        if anchors:
            origem = {"caster_id": zona.get("caster")}
            await self._rx_incendiar_carroca_feno(sorted(anchors, key=lambda t: (t[1], t[0])),
                                                  origem, {}, 0)

    async def _rx_monte_feno_ao_redor_das_chamas(self, zona):
        """Acende montes intactos na rodada seguinte se uma zona de fogo tocar sua borda."""
        if (not zona.get("ativa")
                or (zona.get("tipo") == "chamas_piche" and zona.get("carroca_feno"))
                or self.round_num <= int(zona.get("criado_em", self.round_num) or self.round_num)):
            return
        tipo = zona.get("tipo")
        if tipo == "chamas_piche":
            fontes = zona.get("tiles") or []
        elif tipo == "arvore_seca_fogo":
            fontes = zona.get("tree_tiles") or [zona.get("tile") or [0, 0]]
        elif tipo == "prisao_chamas":
            fontes = zona.get("flame_tiles") or zona.get("tiles") or []
        elif tipo == "bola_fogo":
            fontes = self._rx_tiles_area(zona.get("cx", 0), zona.get("cy", 0),
                                         raio=zona.get("raio", 2), lado=zona.get("area_lado"))
        elif tipo == "molochus_chamas":
            fontes = self._rx_tiles_area(zona.get("cx", 0), zona.get("cy", 0),
                                         raio=zona.get("raio", 1))
        else:
            return

        tiles_feno = set()
        for x, y in fontes:
            for dx, dy in ((0, -1), (1, 0), (0, 1), (-1, 0)):
                tile = (int(x) + dx, int(y) + dy)
                if self._rx_feno_em(tile) is not None:
                    tiles_feno.add(tile)
        if tiles_feno:
            origem = {"caster_id": zona.get("caster")}
            await self._rx_incendiar_feno(sorted(tiles_feno, key=lambda t: (t[1], t[0])),
                                          origem, {}, 0)

    async def _rx_barril_piche_ao_redor_das_chamas(self, zona):
        """Detona barris no primeiro pulso em que uma zona de fogo toca a borda."""
        if (not zona.get("ativa")
                or (zona.get("tipo") == "chamas_piche" and zona.get("carroca_feno"))
                or self.round_num < int(zona.get("criado_em", self.round_num) or self.round_num)):
            return
        tipo = zona.get("tipo")
        if tipo == "chamas_piche":
            fontes = zona.get("tiles") or []
        elif tipo == "arvore_seca_fogo":
            fontes = zona.get("tree_tiles") or [zona.get("tile") or [0, 0]]
        elif tipo == "prisao_chamas":
            fontes = zona.get("flame_tiles") or zona.get("tiles") or []
        elif tipo == "bola_fogo":
            fontes = self._rx_tiles_area(zona.get("cx", 0), zona.get("cy", 0),
                                         raio=zona.get("raio", 2), lado=zona.get("area_lado"))
        elif tipo == "molochus_chamas":
            fontes = self._rx_tiles_area(zona.get("cx", 0), zona.get("cy", 0),
                                         raio=zona.get("raio", 1))
        else:
            return

        anchors = set()
        for x, y in fontes:
            for dx, dy in ((0, -1), (1, 0), (0, 1), (-1, 0)):
                barril = self._rx_barril_piche_em((int(x) + dx, int(y) + dy))
                if barril is not None:
                    anchors.add(tuple(barril.get("pos") or (int(x) + dx, int(y) + dy)))
        if anchors:
            await self._rx_explodir_barril_piche(
                sorted(anchors, key=lambda t: (t[1], t[0])),
                {"caster_id": zona.get("caster")}, {}, 0)

    async def _rx_barril_polvora_ao_redor_das_chamas(self, zona):
        """Detona barris de pólvora tocados por fogo persistente ortogonalmente."""
        if (not zona.get("ativa")
                or self.round_num < int(zona.get("criado_em", self.round_num) or self.round_num)):
            return
        tipo = zona.get("tipo")
        if tipo == "chamas_piche":
            fontes = zona.get("tiles") or []
        elif tipo == "arvore_seca_fogo":
            fontes = zona.get("tree_tiles") or [zona.get("tile") or [0, 0]]
        elif tipo == "prisao_chamas":
            fontes = zona.get("flame_tiles") or zona.get("tiles") or []
        elif tipo == "bola_fogo":
            fontes = self._rx_tiles_area(zona.get("cx", 0), zona.get("cy", 0),
                                         raio=zona.get("raio", 2), lado=zona.get("area_lado"))
        elif tipo == "molochus_chamas":
            fontes = self._rx_tiles_area(zona.get("cx", 0), zona.get("cy", 0),
                                         raio=zona.get("raio", 1))
        else:
            return

        anchors = set()
        for x, y in fontes:
            for dx, dy in ((0, -1), (1, 0), (0, 1), (-1, 0)):
                barril = self._rx_barril_polvora_em((int(x) + dx, int(y) + dy))
                if barril is not None:
                    anchors.add(tuple(barril.get("pos") or (int(x) + dx, int(y) + dy)))
        if anchors:
            await self._rx_explodir_barril_polvora(
                sorted(anchors, key=lambda t: (t[1], t[0])),
                {"caster_id": zona.get("caster")}, {}, 0)

    async def _rx_mesa_quimica_ao_redor_das_chamas(self, zona):
        """Detona mesas de química tocadas por uma zona persistente de fogo."""
        if (not zona.get("ativa")
                or self.round_num < int(zona.get("criado_em", self.round_num) or self.round_num)):
            return
        tipo = zona.get("tipo")
        if tipo == "chamas_piche":
            fontes = zona.get("tiles") or []
        elif tipo == "arvore_seca_fogo":
            fontes = zona.get("tree_tiles") or [zona.get("tile") or [0, 0]]
        elif tipo == "prisao_chamas":
            fontes = zona.get("flame_tiles") or zona.get("tiles") or []
        elif tipo == "bola_fogo":
            fontes = self._rx_tiles_area(zona.get("cx", 0), zona.get("cy", 0),
                                         raio=zona.get("raio", 2), lado=zona.get("area_lado"))
        elif tipo == "molochus_chamas":
            fontes = self._rx_tiles_area(zona.get("cx", 0), zona.get("cy", 0),
                                         raio=zona.get("raio", 1))
        else:
            return

        anchors = set()
        for x, y in fontes:
            mesa = self._rx_mesa_quimica_em((int(x), int(y)), adjacente=True)
            if mesa is not None:
                anchors.add(tuple(mesa.get("pos") or (int(x), int(y))))
        if anchors:
            await self._rx_explodir_mesa_quimica(
                sorted(anchors, key=lambda t: (t[1], t[0])),
                {"caster_id": zona.get("caster")}, {}, 0)

    async def _rx_barril_destilado_ao_redor_das_chamas(self, zona):
        """Detona destilados com loot tocados por fogo persistente ortogonalmente."""
        if (not zona.get("ativa")
                or self.round_num < int(zona.get("criado_em", self.round_num) or self.round_num)):
            return
        tipo = zona.get("tipo")
        if tipo == "chamas_piche":
            fontes = zona.get("tiles") or []
        elif tipo == "arvore_seca_fogo":
            fontes = zona.get("tree_tiles") or [zona.get("tile") or [0, 0]]
        elif tipo == "prisao_chamas":
            fontes = zona.get("flame_tiles") or zona.get("tiles") or []
        elif tipo == "bola_fogo":
            fontes = self._rx_tiles_area(zona.get("cx", 0), zona.get("cy", 0),
                                         raio=zona.get("raio", 2), lado=zona.get("area_lado"))
        elif tipo == "molochus_chamas":
            fontes = self._rx_tiles_area(zona.get("cx", 0), zona.get("cy", 0),
                                         raio=zona.get("raio", 1))
        else:
            return

        anchors = set()
        for x, y in fontes:
            for dx, dy in ((0, -1), (1, 0), (0, 1), (-1, 0)):
                barril = self._rx_barril_destilado_em((int(x) + dx, int(y) + dy))
                if barril is not None:
                    anchors.add(tuple(barril.get("pos") or (int(x) + dx, int(y) + dy)))
        if anchors:
            await self._rx_explodir_barril_destilado(
                sorted(anchors, key=lambda t: (t[1], t[0])),
                {"caster_id": zona.get("caster")}, {}, 0)

    async def _rx_elemental_fogo_ao_mover(self, elemental):
        """Quando um Elemental de Fogo pisa, acende o inflamável sob ele e ao lado."""
        if not isinstance(elemental, dict) or not elemental.get("pos"):
            return
        tipo = elemental.get("type")
        eh_monstro = tipo in {"elemental_fogo", "elemental_fogo_maior"}
        eh_servo = (elemental.get("tipo") == "elemental"
                    and elemental.get("tipo_elemental") == "fogo")
        vivo = (elemental.get("hp", 0) > 0 if eh_monstro
                else elemental.get("vida_atual", 0) > 0)
        if not vivo or not (eh_monstro or eh_servo):
            return
        if self.monsters.get(elemental.get("id")) is elemental:
            fontes = self._monster_tiles(elemental)
        else:
            fontes = [tuple(elemental["pos"][:2])]
        await self._rx_fontes_decorativas_acender_inflamaveis(fontes_override=fontes)

    async def _rx_fontes_decorativas_acender_inflamaveis(self, fontes_override=None):
        """Fogueiras e elementais de fogo acendem inflamáveis adjacentes."""
        if fontes_override is None:
            fontes = [tile for decor in getattr(self, "decorations", [])
                      if decor.get("type") in {
                          "chama_viva", "geiser_lava", "fogueira", "pira_chamas", "brasa_chao",
                      }
                      for tile in self._decor_tiles(decor)]
            fontes.extend(
                tile
                for monstro in getattr(self, "monsters", {}).values()
                if monstro.get("type") in {"elemental_fogo", "elemental_fogo_maior"}
                and monstro.get("hp", 0) > 0 and monstro.get("pos")
                for tile in self._monster_tiles(monstro)
            )
            fontes.extend(
                tuple(elemental["pos"][:2])
                for elemental in self._all_animados()
                if elemental.get("tipo") == "elemental"
                and elemental.get("tipo_elemental") == "fogo"
                and elemental.get("vida_atual", 0) > 0 and elemental.get("pos")
            )
        else:
            fontes = list(fontes_override)
        if not fontes:
            return

        inflamaveis = {
            "barris_piche": {}, "barris_polvora": {}, "barris_destilado": {},
            "feno": {}, "arbustos": {}, "palha": {}, "arvores": {},
            "carrocas": {}, "espantalhos": {}, "decoracoes": {}, "mesas_quimica": {},
        }
        for x, y in set(tuple(tile[:2]) for tile in fontes):
            for dx, dy in ((0, 0), (0, -1), (1, 0), (0, 1), (-1, 0)):
                tile = (int(x) + dx, int(y) + dy)
                for chave, buscar in (
                    ("barris_piche", self._rx_barril_piche_em),
                    ("barris_polvora", self._rx_barril_polvora_em),
                    ("barris_destilado", self._rx_barril_destilado_em),
                    ("mesas_quimica", self._rx_mesa_quimica_em),
                    ("feno", self._rx_feno_em),
                    ("arbustos", self._rx_arbusto_seco_em),
                    ("palha", self._rx_chao_palha_em),
                    ("arvores", self._rx_arvore_seca_em),
                    ("carrocas", self._rx_carroca_feno_em),
                    ("espantalhos", self._rx_espantalho_em),
                    ("decoracoes", self._rx_decoracao_inflamavel_em),
                ):
                    decor = buscar(tile)
                    if decor is not None:
                        inflamaveis[chave][decor["id"]] = tuple(decor.get("pos") or tile)
                        break

        origem = {"caster_id": None}
        if inflamaveis["barris_piche"]:
            await self._rx_explodir_barril_piche(sorted(inflamaveis["barris_piche"].values()), origem, {}, 0)
        if inflamaveis["barris_polvora"]:
            await self._rx_explodir_barril_polvora(
                sorted(inflamaveis["barris_polvora"].values()), origem, {}, 0)
        if inflamaveis["barris_destilado"]:
            await self._rx_explodir_barril_destilado(
                sorted(inflamaveis["barris_destilado"].values()), origem, {}, 0)
        if inflamaveis["mesas_quimica"]:
            await self._rx_explodir_mesa_quimica(
                sorted(inflamaveis["mesas_quimica"].values()), origem, {}, 0)
        if inflamaveis["feno"]:
            await self._rx_incendiar_feno(sorted(inflamaveis["feno"].values()), origem, {}, 0)
        if inflamaveis["arbustos"]:
            await self._rx_incendiar_arbusto_seco(sorted(inflamaveis["arbustos"].values()), origem, {}, 0)
        if inflamaveis["palha"]:
            await self._rx_chao_palha_acender(sorted(inflamaveis["palha"].values()), origem)
        if inflamaveis["arvores"]:
            await self._rx_arvore_seca_acender(sorted(inflamaveis["arvores"].values()), origem)
        if inflamaveis["carrocas"]:
            await self._rx_incendiar_carroca_feno(sorted(inflamaveis["carrocas"].values()), origem, {}, 0)
        if inflamaveis["espantalhos"]:
            await self._rx_incendiar_espantalho(sorted(inflamaveis["espantalhos"].values()), origem, {}, 0)
        if inflamaveis["decoracoes"]:
            await self._rx_incendiar_decoracao(sorted(inflamaveis["decoracoes"].values()), origem, {}, 0)

    async def _rx_espantalho_ao_redor_das_chamas(self, zona):
        """Acende espantalhos intactos tocados por uma zona persistente de fogo."""
        if (not zona.get("ativa")
                or (zona.get("tipo") == "chamas_piche" and zona.get("carroca_feno"))
                or self.round_num <= int(zona.get("criado_em", self.round_num) or self.round_num)):
            return
        tipo = zona.get("tipo")
        if tipo == "chamas_piche":
            fontes = zona.get("tiles") or []
        elif tipo == "arvore_seca_fogo":
            fontes = zona.get("tree_tiles") or [zona.get("tile") or [0, 0]]
        elif tipo == "prisao_chamas":
            fontes = zona.get("flame_tiles") or zona.get("tiles") or []
        elif tipo == "bola_fogo":
            fontes = self._rx_tiles_area(zona.get("cx", 0), zona.get("cy", 0),
                                         raio=zona.get("raio", 2), lado=zona.get("area_lado"))
        elif tipo == "molochus_chamas":
            fontes = self._rx_tiles_area(zona.get("cx", 0), zona.get("cy", 0),
                                         raio=zona.get("raio", 1))
        else:
            return

        anchors = set()
        for x, y in fontes:
            for dx, dy in ((0, -1), (1, 0), (0, 1), (-1, 0)):
                espantalho = self._rx_espantalho_em((int(x) + dx, int(y) + dy))
                if espantalho is not None:
                    anchors.add(tuple(espantalho.get("pos") or (int(x) + dx, int(y) + dy)))
        if anchors:
            await self._rx_incendiar_espantalho(sorted(anchors, key=lambda t: (t[1], t[0])),
                                                {"caster_id": zona.get("caster")}, {}, 0)

    async def _rx_arbusto_seco_ao_redor_das_chamas(self, zona):
        """Acende arbustos intactos tocados por uma zona persistente de fogo."""
        if (not zona.get("ativa")
                or (zona.get("tipo") == "chamas_piche" and zona.get("carroca_feno"))
                or self.round_num <= int(zona.get("criado_em", self.round_num) or self.round_num)):
            return
        tipo = zona.get("tipo")
        if tipo == "chamas_piche":
            fontes = zona.get("tiles") or []
        elif tipo == "arvore_seca_fogo":
            fontes = zona.get("tree_tiles") or [zona.get("tile") or [0, 0]]
        elif tipo == "prisao_chamas":
            fontes = zona.get("flame_tiles") or zona.get("tiles") or []
        elif tipo == "bola_fogo":
            fontes = self._rx_tiles_area(zona.get("cx", 0), zona.get("cy", 0),
                                         raio=zona.get("raio", 2), lado=zona.get("area_lado"))
        elif tipo == "molochus_chamas":
            fontes = self._rx_tiles_area(zona.get("cx", 0), zona.get("cy", 0),
                                         raio=zona.get("raio", 1))
        else:
            return

        anchors = set()
        for x, y in fontes:
            for dx, dy in ((0, -1), (1, 0), (0, 1), (-1, 0)):
                arbusto = self._rx_arbusto_seco_em((int(x) + dx, int(y) + dy))
                if arbusto is not None:
                    anchors.add(tuple(arbusto.get("pos") or (int(x) + dx, int(y) + dy)))
        if anchors:
            await self._rx_incendiar_arbusto_seco(sorted(anchors, key=lambda t: (t[1], t[0])),
                                                  {"caster_id": zona.get("caster")}, {}, 0)

    async def _rx_decoracao_inflamavel_ao_redor_das_chamas(self, zona):
        """Acende objetos inflamáveis na rodada seguinte se o fogo tocar sua borda."""
        if (not zona.get("ativa")
                or self.round_num <= int(zona.get("criado_em", self.round_num) or self.round_num)):
            return
        tipo = zona.get("tipo")
        if tipo == "chamas_piche":
            fontes = zona.get("tiles") or []
        elif tipo == "arvore_seca_fogo":
            fontes = zona.get("tree_tiles") or [zona.get("tile") or [0, 0]]
        elif tipo == "prisao_chamas":
            fontes = zona.get("flame_tiles") or zona.get("tiles") or []
        elif tipo == "bola_fogo":
            fontes = self._rx_tiles_area(zona.get("cx", 0), zona.get("cy", 0),
                                         raio=zona.get("raio", 2), lado=zona.get("area_lado"))
        elif tipo == "molochus_chamas":
            fontes = self._rx_tiles_area(zona.get("cx", 0), zona.get("cy", 0),
                                         raio=zona.get("raio", 1))
        else:
            return

        anchors = set()
        for x, y in fontes:
            for dx, dy in ((0, -1), (1, 0), (0, 1), (-1, 0)):
                decor = self._rx_decoracao_inflamavel_em((int(x) + dx, int(y) + dy))
                if decor is not None:
                    anchors.add(tuple(decor.get("pos") or (int(x) + dx, int(y) + dy)))
        if anchors:
            await self._rx_incendiar_decoracao(
                sorted(anchors, key=lambda t: (t[1], t[0])),
                {"caster_id": zona.get("caster")}, {}, 0)

    async def _rx_crosta_lava(self, tiles, origem, pend, prof):
        zid = self._rx_id("crosta")
        self._aplicar_camadas_terreno_inverno(
            tiles, "lava_solidificada", zid, permanente=False,
            expira_em=self.round_num + RX_DURACAO_CROSTA)
        await self._rx_anunciar("crosta", tiles, tiles[0])
        await self.gm_say(self._rx_T("narracao.reacao.crosta"))

    # ── piche em chamas ─────────────────────────────────────────────────────
    def _rx_em_zona_chamas(self, tile):
        for z in self.zonas_especiais:
            if z.get("tipo") == "chamas_piche" and z.get("ativa") \
                    and any((int(a), int(b)) == tile for a, b in z.get("tiles", [])):
                return True
        return False

    def _rx_alvo_na_zona(self, alvo, zona):
        area = {(int(a), int(b)) for a, b in zona.get("tiles", [])}
        return any(t in area for t in self._rx_tiles_da(alvo))

    async def _rx_incendiar_piche(self, tiles, origem, pend, prof):
        regiao = self._rx_regiao(
            tiles, lambda t: self._rx_estado("piche", t) and not self._rx_em_zona_chamas(t),
            raio=None, teto=RX_PICHE_TETO)
        if not regiao:
            return
        zona = {"id": self._rx_id("chamas_piche"), "tipo": "chamas_piche",
                "tiles": [list(t) for t in regiao], "criado_em": self.round_num,
                "expira_em": self.round_num + RX_DURACAO_CHAMAS, "ativa": True,
                "caster": origem.get("caster_id")}
        self.zonas_especiais.append(zona)
        # a mancha temporária (frasco) não pode acabar antes das chamas: senão o
        # material volta ao original com a zona ainda ativa
        for t in regiao:
            for c in (self._terrenos_inverno.get(tuple(t)) or {}).get("camadas", []):
                if c.get("material") == "piche" and c.get("expira_em") is not None                         and int(c["expira_em"]) < zona["expira_em"]:
                    c["expira_em"] = zona["expira_em"]
        await self._rx_anunciar("incendio", regiao, tiles[0])
        # chamas subindo da mancha, em cadeia a partir do ponto atingido (animação do cliente)
        centro = [int(tiles[0][0]), int(tiles[0][1])]
        await self.broadcast({
            "type": "spell_animation", "spell_id": "ignicao_piche", "phase": "start",
            "animation_id": f"ignicao_piche_{self.round_num}_{centro[0]}_{centro[1]}_{self._rx_id('anim')}",
            "origin": centro, "center": centro,
            "tiles": [list(t) for t in regiao], "one_shot": True,
        })
        await self.gm_say(self._rx_T("narracao.reacao.piche_pegou_fogo"))
        zona["ignicao"] = {}
        for alvo in self._alvos_no_inverno(regiao):
            await self._rx_fogo_piche(alvo, zona, "ignição")
            # quem foi atingido aqui não leva o dano de "entrada" no mesmo passo
            pos = alvo.get("pos") or [0, 0]
            zona["ignicao"][str(alvo.get("id"))] = [self.round_num, int(pos[0]), int(pos[1])]
        await self._rx_derreter_sob_chamas(regiao, origem, prof)
        await self._training_piche_aceso(origem.get("caster_id"))

    async def _rx_derreter_sob_chamas(self, regiao, origem, prof):
        """O piche em chamas derrete o gelo sob ele (a base vira água quando o fogo acabar)
        e o gelo encostado nas chamas, que é a mesma reação do fogo em gelo."""
        area = {tuple(t) for t in regiao}
        sob = []
        for t in sorted(area):
            reg = self._terrenos_inverno.get(t)
            if reg and reg.get("base") in RX_GELO_MATS:
                reg["base"] = "agua"
                sob.append(t)
        vizinhas = sorted({(x + dx, y + dy) for x, y in area for dx in (-1, 0, 1) for dy in (-1, 0, 1)
                           if (x + dx, y + dy) not in area and self._rx_estado("gelo", (x + dx, y + dy))})
        if sob:
            await self._rx_anunciar("derreter", sob, sob[0])
        if vizinhas:
            await self._rx_derreter_gelo(vizinhas, origem, {}, prof)

    async def _rx_fogo_piche(self, alvo, zona, motivo):
        """1d6 de fogo + em chamas, só no piso. Não reentra no motor."""
        if not self._vivo(alvo) or self._voo_imune_terreno(alvo):
            return
        if (zona.get("barril_piche")
                and self.round_num < int(zona.get("dano_a_partir_de", zona.get("criado_em", 0)) or 0)):
            return
        if motivo == "entrada":
            marca = (zona.get("ignicao") or {}).get(str(alvo.get("id")))
            pos = alvo.get("pos") or [0, 0]
            if marca and marca == [self.round_num, int(pos[0]), int(pos[1])]:
                return
        if self._rx_altura(alvo) > 0:
            return
        antes = self._rx_em_reacao
        self._rx_em_reacao = True
        try:
            feno = bool(zona.get("feno"))
            raw = self._rolar_dado(zona.get("dado") or RX_DADO_CHAMAS)
            await self.broadcast({"type": "dice_roll", "die": "d4" if feno else "d6", "value": raw,
                                  "label": self._rx_T("dado.fogueira" if feno else "dado.chamas_de_piche"),
                                  "damage_type": RX_FIRE})
            dano = raw if "vida_atual" in alvo else self._apply_damage_types(raw, [RX_FIRE], alvo)
            await self._dano_em_alvo(alvo, dano, "fogo", zona.get("caster"))
            if self._vivo(alvo) and not feno:     # fogueira e feno não põem ninguém em chamas
                self._aplicar_em_chamas(alvo, self._rolar_dado("1d4"), True)
        finally:
            self._rx_em_reacao = antes

    def _consumir_piche(self, tiles):
        """O fogo consumiu o piche: mancha temporária volta ao material original;
        piche pintado no editor (base == piche) vira pedra_negra."""
        for t in (tuple(x) for x in tiles):
            reg = self._terrenos_inverno.get(t)
            if reg:
                reg["camadas"] = [c for c in reg.get("camadas", []) if c.get("material") != "piche"]
                if reg["camadas"]:
                    self.materiais[t] = reg["camadas"][-1]["material"]
                else:
                    base = reg.get("base")
                    novo = "pedra_negra" if base == "piche" else base
                    if novo is None:
                        self.materiais.pop(t, None)
                    else:
                        self.materiais[t] = novo
                    self._terrenos_inverno.pop(t, None)
            elif self.materiais.get(t) == "piche":
                self.materiais[t] = "pedra_negra"
        self._rebuild_materiais_index()
