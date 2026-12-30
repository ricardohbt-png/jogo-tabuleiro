// Tesouro do mapa no editor: receita igual à do servidor, painel e ida e volta do mapa.
// Roda da raiz: node tools/test_tesouro_editor.js
const fs = require("fs");
const path = require("path");
const assert = require("assert");
const { execFileSync } = require("child_process");
const U = require("./js_teste_util.js");

let chaves = [];
global.t = (k, p) => { chaves.push(k); return k + (p ? JSON.stringify(p) : ""); };
global.nomeCat = (fam, id, padrao) => padrao || id;
const T = require("./editor_tesouro.js");

const RAIZ = path.dirname(__dirname);
let n = 0;
function caso(nome, fn) { fn(); n++; console.log("ok - " + nome); }

caso("normalizar concorda com o servidor", () => {
  const casos = [{ achados: 99, moedas: -5 }, {}, "x", null, { achados: "muitos" }, { fixos: "pao" },
    { fixos: [{ id: "pao", escondido: true }, { id: "" }, 3], categorias: ["comida", "ouro"], generosidade: "muito" },
    { moedas: 10, categorias: [], generosidade: "pouco" }];
  const py = JSON.parse(execFileSync("python", ["-X", "utf8", "-c",
    "import json,sys,tesouro;print(json.dumps([tesouro.normalizar_receita(c) for c in json.loads(sys.argv[1])]))",
    JSON.stringify(casos)], { cwd: RAIZ, encoding: "utf8" }));
  assert.deepStrictEqual(casos.map(c => T.normalizar(c)), py);
});

caso("campo do JSON da masmorra só existe quando há algo a dar", () => {
  assert.deepStrictEqual(T.campo(null), {});
  assert.deepStrictEqual(T.campo({ fixos: [], achados: 0, moedas: 0 }), {});
  assert.strictEqual(T.campo({ achados: 2 }).tesouro.achados, 2);
});

caso("painel desligado só oferece ligar; ligado marca fixos, categorias e generosidade", () => {
  const itens = [{ id: "pao", name: "Pão" }, { id: "olho_de_arveluz", name: "Olho" }];
  const off = T.html("x", null, itens);
  assert(off.includes('id="x-on"') && !off.includes('id="x-achados"'));
  const on = T.html("x", { fixos: [{ id: "pao", escondido: true }], achados: 3, moedas: 40,
    categorias: ["comida"], generosidade: "generoso" }, itens);
  assert(/data-x-esc="0"[^>]*checked/.test(on), "fixo escondido marcado");
  assert(/data-x-cat="comida"[^>]*checked/.test(on));
  assert(!/data-x-cat="magicos"[^>]*checked/.test(on));
  assert(/<option value="generoso" selected/.test(on));
  assert(on.includes('value="3"') && on.includes('value="40"') && on.includes("Pão"));
  assert(!on.includes('value="olho_de_arveluz"'), "item de missão não é oferecido");
});

caso("nome de item é escapado", () => {
  const html = T.html("x", { fixos: [{ id: "a" }] }, [{ id: "a", name: "<b>x</b>" }]);
  assert(!html.includes("<b>x</b>"));
});

caso("resumo mostra capacidade e sobra", () => {
  chaves = [];
  T.resumoHTML({ achados: 2, escondidos: 1, moedas: 5, valor: 9, capacidade: 4, sobra: 0, itens: ["pao"] }, [{ id: "pao", name: "Pão" }]);
  assert(chaves.includes("ui.editor.tesouro.resumo") && !chaves.includes("ui.editor.tesouro.sobra"));
  chaves = [];
  T.resumoHTML({ achados: 2, escondidos: 0, moedas: 0, valor: 0, capacidade: 2, sobra: 3, itens: [] }, []);
  assert(chaves.includes("ui.editor.tesouro.sobra"));
});

caso("digitar número não redesenha o painel (senão o clique seguinte se perde)", () => {
  const els = {};
  const raiz = { querySelector: s => (els[s] = els[s] || {}), querySelectorAll: () => [] };
  const pedidos = [];
  T.ligar(raiz, "x", { achados: 1 }, { itens: [], aoMudar: (r, redesenhar) => pedidos.push([r.achados, redesenhar]) });
  els["#x-achados"].onchange({ target: { value: "4" } });
  assert.deepStrictEqual(pedidos, [[4, false]]);
  const src = fs.readFileSync(path.join(__dirname, "editor.js"), "utf8");
  assert(/aoMudar: \(r, redesenhar\)/.test(src));
});

caso("todas as chaves usadas existem em pt e en", () => {
  const src = fs.readFileSync(path.join(__dirname, "editor_tesouro.js"), "utf8");
  const dic = fs.readFileSync(path.join(RAIZ, "src/lang/editor.js"), "utf8");
  const usadas = [...src.matchAll(/"(ui\.editor\.tesouro\.[a-z0-9_]+)"/g)].map(m => m[1]);
  ["magicos", "pocoes", "comida", "equipamento"].forEach(c => usadas.push("ui.editor.tesouro.cat_" + c));
  ["pouco", "normal", "generoso"].forEach(g => usadas.push("ui.editor.tesouro." + g));
  assert(usadas.length > 10);
  for (const k of usadas) {
    if (k.endsWith("_")) continue;
    const linha = dic.split("\n").find(l => l.includes('"' + k + '"'));
    assert(linha && linha.includes('"pt"') && linha.includes('"en"'), "falta " + k);
  }
});

caso("o editor de masmorra grava e lê o campo, e carrega o componente", () => {
  const src = fs.readFileSync(path.join(__dirname, "editor.js"), "utf8");
  assert(U.funcao(src, "buildJSON").includes("EDITOR_TESOURO.campo(S.tesouro)"));
  assert(U.funcao(src, "loadJSON").includes("EDITOR_TESOURO.normalizar(obj.tesouro)"));
  const html = fs.readFileSync(path.join(__dirname, "editor.html"), "utf8");
  assert(html.indexOf('"editor_tesouro.js"') > 0 && html.indexOf('"editor_tesouro.js"') < html.indexOf('"editor.js"'));
});

console.log(`\n${n} casos ok`);
