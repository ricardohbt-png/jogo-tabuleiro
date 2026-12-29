// Botão "Seguir por…" no jogo. Roda da raiz: node tools/test_saidas_escolha_cliente.js
"use strict";
const { ler, executar } = require("./js_teste_util");

let PASS = 0, FAIL = 0;
const check = (nome, cond) => { if (cond) { PASS++; console.log("  ✅ " + nome); }
                                else { FAIL++; console.log("  ❌ " + nome); } };

const gs = ler("src/gameState.js");
const jogo = ler("game.js");
const saidas = [{ id: "a", name: "<img onerror=x>", pos: [4, 1] }];
const estado = (extra) => Object.assign({ mission_complete_pending: true, saidas_escolha: saidas,
  players: [{ id: "h1", alive: true, pos: [4, 1] }] }, extra);

function escolhida(gameState, pendente = true) {
  const enviados = [];
  const { api } = executar(gs, ["getSaidaEscolhida", "seguirSaida"],
    { gameState, myPid: "h1", send: m => enviados.push(m) });
  return { saida: api.getSaidaEscolhida(), api, enviados };
}

console.log("\n[1] qual saída o herói pode seguir");
check("na casa da saída", escolhida(estado()).saida?.id === "a");
check("fora dela", escolhida(estado({ players: [{ id: "h1", alive: true, pos: [1, 1] }] })).saida === null);
check("herói morto", escolhida(estado({ players: [{ id: "h1", alive: false, pos: [4, 1] }] })).saida === null);
check("herói na cidade",
  escolhida(estado({ players: [{ id: "h1", alive: true, pos: [4, 1], fora_masmorra: {} }] })).saida === null);
check("objetivo pendente", escolhida(estado({ mission_complete_pending: false })).saida === null);
const c = escolhida(estado()); c.api.seguirSaida("a");
check("envia a escolha", JSON.stringify(c.enviados) === '[{"type":"seguir_saida","exit_id":"a"}]');

console.log("\n[2] o que o painel de objetivos mostra");
const _esc = v => String(v).replace(/[&<>"']/g, x => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[x]));
function html(GS) {
  const { api } = executar(jogo, ["_htmlFimDeMissao"], { GS, _esc, t: (k, p) => k + (p ? ":" + p.nome : "") });
  return api._htmlFimDeMissao();
}
const na = html({ missionCompletePending: true, saidasEscolha: saidas, saidaEscolhida: saidas[0] });
check("botão de seguir, sem o de encerrar", na.includes("btn-seguir-saida") && !na.includes("encerrarMissaoConfirm"));
check("nome escapado", !na.toLowerCase().includes("<img onerror"));
const longe = html({ missionCompletePending: true, saidasEscolha: saidas, saidaEscolhida: null });
check("longe: orienta, sem botões", longe.includes("ui.missao.leve_a_uma_saida") && !longe.includes("<button"));
check("sem saídas marcadas: botão de sempre",
  html({ missionCompletePending: true, saidasEscolha: [], saidaEscolhida: null }).includes("encerrarMissaoConfirm"));
check("sem pendência: nada", html({ missionCompletePending: false, saidasEscolha: saidas }) === "");

console.log("\n[3] as saídas aparecem no tabuleiro");
const marcos = executar(jogo, ["_marcosDeSaida"], { GS: { exitPos: [2, 2], saidasEscolha: saidas }, t: k => k })
  .api._marcosDeSaida();
check("saída principal e saídas marcadas", JSON.stringify(marcos.map(m => m.pos)) === "[[2,2],[4,1]]");
check("cada marcada leva o próprio nome", marcos[1].rotulo === "<img onerror=x>");
check("2D e 3D desenham os marcos", (jogo.match(/_marcosDeSaida\(\)/g) || []).length >= 3);
check("a orientação diz os nomes",
  html({ missionCompletePending: true, saidasEscolha: [{ name: "Leste" }, { name: "Sul" }], saidaEscolhida: null })
    .includes("Leste, Sul"));

console.log(`\n  ${PASS} passaram, ${FAIL} falharam`);
process.exit(FAIL ? 1 : 0);
