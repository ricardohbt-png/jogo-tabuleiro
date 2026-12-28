// Habilidade em recarga mostra no menu quantas rodadas faltam. Roda da raiz: node tools/test_menu_recarga.js
const fs = require("fs");
const path = require("path");
const { executar, funcao } = require("./js_teste_util");
const ler = f => fs.readFileSync(path.join(__dirname, "..", f), "utf8").split("\r\n").join("\n");
const game = ler("game.js"), css = ler("game.css");
let falhas = 0;
const check = (nome, ok) => { console.log((ok ? "  ✅ " : "  ❌ ") + nome); if (!ok) falhas++; };
const { api } = executar(game, ["_rodadasDeRecarga"], {});
const botao = (recarga, emClasse) => ({ dataset: recarga == null ? {} : { recarga: String(recarga) },
  classList: { contains: c => emClasse && c === "skill-cooldown" } });
check("habilidade do guerreiro: lê a marca do botão", api._rodadasDeRecarga(botao(7, false), "🍖2 💧4") === "7");
check("técnica e arma: continuam pelo custo", api._rodadasDeRecarga(botao(null, true), "12r") === "12");
check("pronta: sem número", api._rodadasDeRecarga(botao(null, false), "🍖2 💧4") === null);
check("recarga zerada não marca", api._rodadasDeRecarga(botao(0, false), "—") === null);
check("o botão do guerreiro leva a marca", /btn\.dataset\.recarga = emRecarga/.test(game));
check("o menu usa a função", funcao(game, "_habilidadesEspelhadas").includes("_rodadasDeRecarga(orig, custo)"));
const numero = /\.tam-icon\.is-cd \.tam-badge\s*\{([^}]*)\}/.exec(css);
check("número grande sobre o ícone em recarga", !!numero && /inset:\s*0/.test(numero[1]));
process.exit(falhas ? 1 : 0);
