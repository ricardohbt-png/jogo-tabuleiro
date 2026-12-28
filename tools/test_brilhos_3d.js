// Todo brilho preso ao peão 3D precisa estar no resumo que manda redesenhar a cena.
// Roda da raiz: node tools/test_brilhos_3d.js
const fs = require("fs");
const path = require("path");
const game = fs.readFileSync(path.join(__dirname, "..", "game.js"), "utf8").split("\r\n").join("\n");
const i = game.indexOf("const entitySig = JSON.stringify([");
const j = game.indexOf("if(entitySig !== g3._entitySig)", i);
if (i < 0 || j < 0) throw new Error("resumo das entidades não encontrado");
const resumo = game.slice(i, j);
const jogadores = resumo.slice(0, resumo.indexOf("state.monsters.map"));
const monstros = resumo.slice(resumo.indexOf("state.monsters.map"), resumo.indexOf("GS.refensNoMapa"));
let falhas = 0;
const check = (nome, ok) => { console.log((ok ? "  ✅ " : "  ❌ ") + nome); if (!ok) falhas++; };
for (const campo of ["p.esplendor_celestial", "p.luz_partilhada", "p.comando_mortos", "p.graca_escudo",
                     "p.impeto_dano", "p.sede_batalha"])
  check("herói: " + campo, jogadores.includes(campo));
check("monstro: m.comando_mortos", monstros.includes("m.comando_mortos"));
process.exit(falhas ? 1 : 0);
