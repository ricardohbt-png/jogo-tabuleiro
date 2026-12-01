"""Herói-bot da mesa do editor ("Testar como Mestre").

Mixin de GameRoom. Um herói de teste marcado como automático joga sozinho na vez
dele; o Mestre humano segue controlando os monstros. O bot só age pela ponte
`handle_teste_acao_heroi` (mesmas ações da ficha do herói de teste) e só percebe o
que um herói perceberia. Vale só na sala descartável do editor.

Spec: docs/superpowers/specs/2026-12-01-heroi-bot-mesa-design.md
"""

# Constantes ajustáveis.
BOT_PAUSA_S = 0.6                 # pausa entre ações na velocidade normal
BOT_SEM_PROGRESSO_RODADAS = 8     # rodadas sem progresso até "travou"
BOT_TETO_RODADAS = 60             # teto do "rodar tudo"
BOT_PV_BAIXO = 0.4                # fração de PV abaixo da qual ele cura/recua


class HeroiBot:
    def _bot_iniciar_estado(self):
        """Estado efêmero do bot (só existe na sala de teste)."""
        self.bot = {"hero_id": None, "velocidade": "normal", "rodando": False, "relatorio": None}

    def _bot_estado_payload(self):
        """Bloco `bot` do game_state (None fora da sala de teste)."""
        if not getattr(self, "test_mode", False) or not isinstance(getattr(self, "bot", None), dict):
            return None
        b = self.bot
        return {"hero_id": b["hero_id"], "velocidade": b["velocidade"],
                "rodando": b["rodando"], "relatorio": b["relatorio"]}

    def _bot_ativo(self, hero):
        """True só para o herói marcado como automático, na sala de teste."""
        b = getattr(self, "bot", None)
        return bool(getattr(self, "test_mode", False) and isinstance(b, dict) and hero
                    and b.get("hero_id") is not None and b["hero_id"] == hero.get("id"))

    async def handle_teste_bot_ligar(self, pid, hero_id, ligado):
        """Mestre marca/desmarca o herói de teste automático (um por sala)."""
        if (not getattr(self, "test_mode", False) or pid != self.master_pid
                or not isinstance(getattr(self, "bot", None), dict)
                or not isinstance(hero_id, str)):
            return
        hero = self.players.get(hero_id)
        if not hero or not hero.get("test_hero"):
            return
        if ligado is True:
            self.bot["hero_id"] = hero_id          # marcar outro desmarca o anterior
        elif self.bot["hero_id"] == hero_id:
            self.bot["hero_id"] = None
        else:
            return
        await self.push_state()
