// Armadilhas sorteadas no editor: receita igual à do servidor, painel, fixar e ida e volta.
// Roda da raiz: node tools/test_armadilhas_editor.js
const fs = require("fs");
const path = require("path");
const assert = require("assert");
const { execFileSync } = require("child_process");

let chaves = [];
global.t = (k, p) => { chaves.push(k); return k + (p ? JSON.stringify(p) : ""); };
global.nomeCat = (fam, id, padrao) => padrao || id;
const A = require("./editor_armadilhas.js");

const RAIZ = path.dirname(__dirname);
const py = (codigo, arg) => JSON.parse(execFileSync("python", ["-X", "utf8", "-c", codigo, arg || "null"], { cwd: RAIZ, encoding: "utf8" }));
let n = 0;
function caso(nome, fn) { fn(); n++; console.log("ok - " + nome); }

caso("normalizar concorda com o servidor", () => {
  const casos = [{ chao: 99, protecao: -5 }, {}, "x", null, { chao: "3" }, { protecao: 2 },
    { chao: 1, modo: "x", forca: "y", tipos: "rede" },
    { chao: 2, modo: "sempre", forca: "forte", tipos: ["bau_engolidor", "rede", "rede", "nada"] }];
  assert.deepStrictEqual(casos.map(c => A.normalizar(c)),
    py("import json,sys,armadilhas_sorteio as a;print(json.dumps([a.normalizar(c) for c in json.loads(sys.argv[1])]))", JSON.stringify(casos)));
});

caso("os tipos oferecidos são os do servidor", () => {
  assert.deepStrictEqual(A.TIPOS,
    py("import json,armadilhas_sorteio as a;print(json.dumps(list(dict.fromkeys(a.TIPOS_CHAO+a.TIPOS_CONTAINER))))"));
});

caso("campo do JSON só existe quando há quantidade", () => {
  assert.deepStrictEqual(A.campo(null), {});
  assert.deepStrictEqual(A.campo({ chao: 0, protecao: 0 }), {});
  assert.strictEqual(A.campo({ chao: 3 }).armadilhas_sorteadas.chao, 3);
});

caso("painel desligado só oferece ligar; ligado marca modo, força e tipos", () => {
  const off = A.html("x", null);
  assert(off.includes('id="x-on"') && !off.includes('id="x-chao"'));
  const on = A.html("x", { chao: 6, protecao: 2, modo: "sempre", forca: "forte", tipos: ["rede"] });
  assert(on.includes('value="6"') && on.includes('value="2"'));
  assert(/<option value="sempre" selected/.test(on) && /<option value="forte" selected/.test(on));
  assert(/data-x-tipo="rede"[^>]*checked/.test(on));
  assert(!/data-x-tipo="guilhotina"[^>]*checked/.test(on));
});

caso("fixar grava no chão, no baú e no objeto e desliga o sorteio", () => {
  const S = { nextTrapId: 4, traps: [], chests: [{ pos: [1, 1] }, { pos: [2, 2] }],
    decorations: [{ id: "b1" }, { id: "b2" }], armadilhas: { chao: 1, protecao: 2 } };
  A.fixar(S, { chao: [{ pos: [5, 5], tipo: "rede" }], baus: [{ ref: 1, tipo: "mina_terrestre" }],
    decor: [{ ref: "b2", tipo: "jato_acido" }], sobra: 0 });
  assert.deepStrictEqual(S.traps, [{ id: "trap_4", tipo: "rede", pos: [5, 5] }]);
  assert.strictEqual(S.nextTrapId, 5);
  assert.deepStrictEqual(S.chests.map(c => c.trap), [undefined, { tipo: "mina_terrestre" }]);
  assert.deepStrictEqual(S.decorations.map(d => d.trap), [undefined, { tipo: "jato_acido" }]);
  assert.strictEqual(S.armadilhas, null);
});

caso("o editor preserva a receita e a armadilha do baú", () => {
  const src = fs.readFileSync(path.join(__dirname, "editor.js"), "utf8").replace(/\r\n/g, "\n");
  assert(src.includes("...EDITOR_ARMADILHAS.campo(S.armadilhas)"));
  assert(src.includes("S.armadilhas = EDITOR_ARMADILHAS.normalizar(obj.armadilhas_sorteadas)"));
  assert.strictEqual(src.split("...(c.trap ? { trap: ").length - 1, 2, "buildJSON e loadJSON levam o trap do baú");
  const html = fs.readFileSync(path.join(__dirname, "editor.html"), "utf8");
  assert(html.indexOf("editor_armadilhas.js") > 0 && html.indexOf("editor_armadilhas.js") < html.indexOf('"editor.js"'));
});

console.log(n + " casos OK");
