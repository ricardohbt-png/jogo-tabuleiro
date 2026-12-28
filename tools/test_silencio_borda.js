// A área do Silêncio tem borda visível em 2D e 3D. Roda da raiz: node tools/test_silencio_borda.js
const fs = require("fs");
const path = require("path");
const { executar, funcao } = require("./js_teste_util");
const game = fs.readFileSync(path.join(__dirname, "..", "game.js"), "utf8").split("\r\n").join("\n");
let falhas = 0;
const check = (nome, ok) => { console.log((ok ? "  ✅ " : "  ❌ ") + nome); if (!ok) falhas++; };

const { api } = executar(game, ["_addQuadrado", "_bordasDaArea"], {});
const casas = new Set(); api._addQuadrado(5, 5, 4, casas);
const bordas = api._bordasDaArea(casas);
check("4x4 tem 16 lados de borda", bordas.length === 16);
check("casa do meio não tem borda", !bordas.some(b => b.startsWith("5,5,")));
check("canto tem dois lados", bordas.filter(b => b.startsWith("4,4,")).sort().join(";") === "4,4,N;4,4,O");
check("2D usa a borda", /_bordasDaArea\(silSet\)/.test(funcao(game, "_desenharSpellHL2D")));
check("3D usa a borda", /_bordasDaArea\(silSet\)/.test(funcao(game, "_aplicarSpellHL3D")));
process.exit(falhas ? 1 : 0);
