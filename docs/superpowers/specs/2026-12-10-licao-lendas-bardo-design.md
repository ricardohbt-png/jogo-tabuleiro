# Lição final do Bardo: Conhecimento das Lendas

Data: 2026-12-10. Tamanho: pequena mudança (design curto, aprovado na conversa).

## Intenção
Fechar a trilha do Bardo no Campo de Treinamento ensinando a passiva **Conhecimento das Lendas**:
clique direito num inimigo abre a ficha completa dele, inclusive as fraquezas.

## Não-objetivos / anti-objetivos
- Não mudar nenhuma regra de jogo: `handle_inspect_monster` já entrega o nível 3 quando há Bardo vivo.
- Não mexer em lição, ordem relativa, sala ou monstro de nenhuma outra classe nem da trilha comum.
- Não alterar os testes das lições existentes além do que a nova ordem exigir.

## Abordagens consideradas
1. **Boneco novo com fraqueza na sala do Bardo + verbo novo de lição (escolhida).** Mostra fraqueza de verdade
   e usa o mesmo mecanismo de todas as lições (evento -> tarefa).
2. Usar o `boneco_treino` existente: sem risco para as outras lições, mas a ficha não tem fraqueza nenhuma.
3. Concluir a lição por tempo ou por "Entendi", sem evento: não prova que o jogador fez o clique direito.

## Design
- **Monstro:** um `boneco_palha` (24 PV, fraco a fogo x2, imóvel, sem ataques) em `[13,26]` da sala 43,
  fora das linhas ortogonais de quem fica perto do baú e do outro boneco (`[12,24]`), e fora do caminho
  da porta `[15,23]`. A sala já cria os alvos de treino como privados (`training_target`).
- **Lição `treino_lendas`:** ordem 12 (depois de `treino_provocar`); `volta_bard` passa para 13.
  `sala_exclusiva`, trigger de sala, tarefa `inspecionar_monstro` com alvo `boneco_palha`.
  Guia de dois passos: (1) informativo sobre a passiva; (2) clique direito no boneco (halo em `monstro:boneco_palha`).
- **Evento:** verbo novo `inspecionar_monstro` em `LICAO_VERBOS` (servidor, `editor_guia_logic.js`, `editor.js`,
  chave de idioma). `handle_inspect_monster` chama `_licao_evento(player, "inspecionar_monstro", alvo=tipo)` depois
  de enviar a ficha; sem lição pendente é um no-op.
- **Dados:** script idempotente `tools/aplicar_fatia24_tutorial.py`, encadeado em `aplicar_tutorial_missao.aplicar`
  como as fatias anteriores, para o pipeline completo não desfazer a lição.

## Deixado ao implementador
Textos exatos da fala e do guia (pt/en), seguindo o tom das outras lições do Bardo.
