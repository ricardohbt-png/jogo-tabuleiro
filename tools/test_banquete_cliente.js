// Banquete de Ossos no cliente. Roda da raiz: node tools/test_banquete_cliente.js
const fs = require("fs");
const path = require("path");
const { executar } = require("./js_teste_util");
const game = fs.readFileSync(path.join(__dirname, "..", "game.js"), "utf8").split("\r\n").join("\n");
let falhas = 0;
const check = (nome, ok) => { console.log((ok ? "  ✅ " : "  ❌ ") + nome); if (!ok) falhas++; };
const { api } = executar(game, ["_banqueteOpcoes", "_banqueteFases", "_banquetePonto"],
  { BANQUETE_MS: { consumo: 700, voo: 800, cura: 1100 }, BANQUETE_FIM: 2600 });
const s = (id, v, extra) => Object.assign({ id, vida_atual: v, vida_max: 10 }, extra);
const ids = l => api._banqueteOpcoes({ animados: l }).map(a => a.id).join();
check("só pode comer quem deixa outro ferido", ids([s("a", 10), s("b", 4), s("c", 10)]) === "a,c");
check("ninguém ferido: nada", ids([s("a", 10), s("b", 10)]) === "");
check("elemental fica de fora", ids([s("e", 2, { summoned_elemental: true }), s("a", 10)]) === "");
check("a cura só começa depois do voo", api._banqueteFases(600).cura === 0 && api._banqueteFases(2000).cura > 0);
check("a animação termina", api._banqueteFases(2600).fim && !api._banqueteFases(2000).fim);
const [x0, y0] = api._banquetePonto([1, 1], [5, 3], 0, 2), [x1, y1] = api._banquetePonto([1, 1], [5, 3], 1, 2);
check("o fio sai da origem e chega no alvo", Math.abs(x0 - 1) + Math.abs(y0 - 1) < 1e-9 && Math.abs(x1 - 5) + Math.abs(y1 - 3) < 1e-9);
check("o servidor é ouvido", /\n  _receberAnimacaoBanquete,\n/.test(game));
process.exit(falhas ? 1 : 0);
