// Livro da Campanha no editor. Roda da raiz: node tools/test_editor_livro_cliente.js
"use strict";
const path = require("path");
const fs = require("fs");
const raiz = path.join(__dirname, "..");

let PASS = 0, FAIL = 0;
const check = (nome, cond) => { if (cond) { PASS++; console.log("  ✅ " + nome); }
                                else { FAIL++; console.log("  ❌ " + nome); } };

const chamadas = [];
let resposta = false, ultimaDefn = null;
global.window = {
  t: k => k,
  confirm: () => resposta,
  alert: m => chamadas.push(["alert", m]),
  setTab: tab => chamadas.push(["setTab", tab]),
  EDITOR: { loadJSON: d => { ultimaDefn = d; chamadas.push(["loadJSON", d.id]); } },
  EDITOR_DUNGEONS: [{ file: "a.json", defn: { id: "a" } }],
  EDITOR_WORLD: { selecionar: id => chamadas.push(["selecionar", id]) },
  EDITOR_CITY: { abrirCena: (c, s) => chamadas.push(["abrirCena", c, s]) },
};
global.t = global.window.t;
const L = require("./editor_book_logic.js");
window.EDITOR_BOOK_LOGIC = L;
require("./editor_book.js");
const B = window.EDITOR_BOOK;

console.log("\n[1] camadas do mapa");
const setas = [{ de: "p", para: "a" }, { de: "p", para: "b" }, { de: "a", para: "g" }, { de: "b", para: "g" }];
const c = L.camadas(["p", "a", "b", "g"], setas);
check("profundidade", c.p.camada === 0 && c.a.camada === 1 && c.b.camada === 1 && c.g.camada === 2);
check("ordem dentro da camada", c.a.ordem !== c.b.ordem);
check("ciclo não trava", !!L.camadas(["x", "y"], [{ de: "x", para: "y" }, { de: "y", para: "x" }]).y);

console.log("\n[2] organizar campanha");
check("sugere pelo prefixo",
  JSON.stringify(L.sugerirDestinos([{ id: "elara_a" }, { id: "sombras_x" }], "elara_")) === '["elara_a"]');
const g = L.montarGrupo({ id: "e", nome: "E", secoes: ["A", "B"],
  marcados: { x: { secao: 1, final: true }, y: { secao: 0, opcional: true }, z: { secao: 0 } },
  ordem: ["x", "y", "z"] });
check("seções na ordem", g.secoes[0].titulo === "A" && g.secoes[0].destinos.join() === "y,z"
  && g.secoes[1].destinos.join() === "x");
check("finais e opcionais", g.finais.join() === "x" && g.opcionais.join() === "y");
check("id novo a partir do nome, sem repetir",
  L.idDaCampanha("O Resgate de Elara!", []) === "o_resgate_de_elara"
  && L.idDaCampanha("Elara", ["elara"]) === "elara_2");

console.log("\n[3] nome com HTML aparece como texto");
const html = B.htmlCapitulo({ id: "c", nome: "<img onerror=x>", chega: [], libera: [], versoes: [{
  destino: "c", requisito: { fato: "<b>" }, fim_rota: [], etapas: [{ file: "a.json", nome: "\"<script>", cena_entrada: null,
    intro: [{ tipo: "imagem", midia: "assets/story/a b.png", texto: "<i>", condicional: true }], outro: [] }] }] },
  { capitulos: [] }, 0);
const minusculo = html.toLowerCase();
const injetadas = ["<img onerror", "<script", "<b>", "<i>"].filter(tag => minusculo.includes(tag));
check("sem tag injetada", injetadas.length === 0);
check("miniatura pede a versão reduzida", html.includes("../assets/story/a%20b.png?w=192"));

console.log("\n[4] botões Abrir");
resposta = false; chamadas.length = 0;
B.abrir({ aba: "masmorra", file: "a.json" });
check("recusou: não carrega", !chamadas.some(x => x[0] === "loadJSON"));
resposta = true; chamadas.length = 0;
B.abrir({ aba: "masmorra", file: "a.json" });
check("o editor recebe uma cópia, não o catálogo", ultimaDefn !== window.EDITOR_DUNGEONS[0].defn);
check("aceitou: carrega a definição e troca de aba",
  JSON.stringify(chamadas) === '[["setTab","masmorra"],["loadJSON","a"]]');
chamadas.length = 0;
B.abrir({ aba: "mapa_mundi", destino: "d1" });
check("destino selecionado no mapa-múndi",
  JSON.stringify(chamadas) === '[["selecionar","d1"],["setTab","mapa_mundi"]]');
chamadas.length = 0;
B.abrir({ aba: "cidade", cidade: "vila", cena: "taverna" });
check("cena da cidade", JSON.stringify(chamadas) === '[["abrirCena","vila","taverna"],["setTab","cidade"]]');

console.log("\n[5] todo alerta do servidor tem texto nos dois idiomas");
global.window.LANG_STRINGS = {};
require(path.join(raiz, "src", "lang", "editor.js"));
const py = fs.readFileSync(path.join(raiz, "campaign_book.py"), "utf8");
const codigos = [...py.matchAll(/alerta\("(?:erro|aviso|info)", "(\w+)"/g)].map(m => m[1]);
check("achou os códigos", new Set(codigos).size >= 9);
for (const cod of new Set(codigos)) {
  const e = window.LANG_STRINGS["ui.editor.livro.alerta." + cod];
  check("alerta " + cod, !!(e && e.pt && e.en));
}

console.log(`\n  ${PASS} passaram, ${FAIL} falharam`);
process.exit(FAIL ? 1 : 0);
