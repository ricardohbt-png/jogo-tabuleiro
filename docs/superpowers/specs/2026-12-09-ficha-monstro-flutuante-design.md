# Ficha do monstro flutuante (tecla C, Mestre) — design

## Intenção
A ficha completa do monstro (tecla C) é hoje um modal de tela cheia, escuro e cheio de espaço vazio. O Mestre
quer consultá-la enquanto joga, num visual translúcido igual ao do painel do Mestre e dos cartões do canto inferior
esquerdo, e quer ver nela o efeito dos itens mágicos equipados e das poções (bônus e duração).

## Decisões do autor
- Painel **flutuante** que não bloqueia o mapa (opção A: mesma lógica de janela do painel do Mestre — arrastar pela
  barra, redimensionar, minimizar, encaixar na borda, opacidade 0–100%, tamanho da letra).
- Abre **só quando o Mestre aperta C** (C alterna abrir/fechar); depois acompanha o monstro selecionado.
- Itens equipados mudam a **CA mostrada na ficha**; poção de atributo mostra o bônus e o tempo restante.

## Não-objetivos
Não muda regra de jogo, protocolo nem servidor. Não troca os números do cartão da barra do Mestre.
Não edita itens pela ficha (usar/equipar continua na barra e no inventário).

## Abordagens consideradas
- A) Reusar `MestrePainel` (lógica pura de janela) com chave de armazenamento própria — **escolhida**.
- B) Cartão fixo sem arrastar — descartada: atrapalha em tela pequena e não tem opacidade.

## Conteúdo (cada bloco some se estiver vazio)
1. Faixa de topo: retrato, nome, ND/nível, PV, CA, movimento, visão.
2. Atributos e testes em chips. Bônus ao lado do valor `FOR 14 (+2)`, somando equipamento (🎒) e poção (🧪) e
   subtraindo veneno (☠️); tooltip com a origem de cada parte e as rodadas restantes da poção.
3. CA efetiva = `m.ac` (já inclui o `ac_bonus` do equipamento) + ganho do modificador de DES por equipamento/poção
   − perda por veneno (espelho de `_ca_veneno_atributo`). Tooltip: base, 🎒 equipamento, DES.
4. Equipado: uma linha por item com ícone, nome e efeito curto (`+2 CA`, `+1d4 fogo`...); sem efeito numérico, a
   descrição do item.
5. Efeitos ativos: poções e condições com rodadas restantes (`GS.statusTemporariosMonstro` + modificadores
   temporários existentes), destacando os que acabam em 1 rodada.
6. Ataques, habilidades, magias (com espaços), defesas em chips, características, bolsa compacta.

## Estrutura
- `src/gameState.js` (puro): `fichaMonstroResumo(m, rodada)` → atributos com origem do bônus, CA efetiva com
  origem, `efeitosDoItem(item)` → lista de efeitos curtos. Testável em node.
- `game.js`: `abrirFichaMonstro` cria `#ficha-monstro-flutuante` (barra, alça, opacidade, A−/A+, minimizar, fechar),
  posição em `localStorage["lfh_ficha_monstro_janela"]`; `_fmAtualizar(state)` redesenha a cada `game_state` e
  segue o monstro selecionado. C alterna.
- `game.css`: vidro translúcido (`--fm-alpha`), chips, linhas compactas.
- `src/lang/interface.js`: textos novos `ui.ficha.*`.

## Testes
`tools/test_ficha_monstro_resumo.js` (resumo puro) e `tools/test_ficha_monstro_flutuante_cliente.js` (janela e
comportamento de C). Ajustar testes existentes que citam `ficha-monstro-overlay`.
