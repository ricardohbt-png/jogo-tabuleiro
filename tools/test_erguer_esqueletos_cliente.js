// Magias de esqueleto no cliente. Roda da raiz: node tools/test_erguer_esqueletos_cliente.js
const fs = require("fs");
const path = require("path");
const { executar, constante, funcao } = require("./js_teste_util");
const ler = f => fs.readFileSync(path.join(__dirname, "..", f), "utf8").split("\r\n").join("\n");
const game = ler("game.js"), gs = ler("src/gameState.js"), srv = ler("server.py");
let falhas = 0;
const check = (nome, ok) => { console.log((ok ? "  ✅ " : "  ❌ ") + nome); if (!ok) falhas++; };
const tabela = new Function("return " + /const ESQUELETOS_DAS_MAGIAS = (\{[\s\S]*?\n\});/.exec(game)[1])();
const { api } = executar(game, ["_combosEsqueletos"], { ESQUELETOS_DAS_MAGIAS: tabela });
const c1 = api._combosEsqueletos("erguer_esqueletos").map(c => c.join("+"));
check("1º círculo: três combinações", c1.join(",") === "humano+humano,humano+animal,animal+animal");
check("2º círculo: três combinações", api._combosEsqueletos("erguer_guerreiros_osseos").length === 3);
check("3º círculo: uma só", api._combosEsqueletos("erguer_colosso_osseo").join() === "grande");
for (const id of ["erguer_esqueletos", "erguer_guerreiros_osseos", "erguer_colosso_osseo"]) {
  check("magia no grimório do cliente: " + id, new RegExp("\\n  " + id + ": \\{").test(game));
  check("magia implementada no cliente: " + id, /GRIMORIO_IMPLEMENTADAS_CLIENT = new Set\(\[[\s\S]*?\]\)/.exec(game)[0].includes("'" + id + "'"));
}
check("mensagem de fixar no cliente", gs.includes("'tornar_permanente'"));
check("mensagem de fixar no servidor", srv.includes('t == "tornar_permanente"'));
check("menu de habilidades oferece fixar", funcao(game, "_habilidadesEspelhadas").includes("GS.tornarPermanente("));
process.exit(falhas ? 1 : 0);
