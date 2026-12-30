// Livro, "E se…?": o que toca em cada momento e o que perguntar. node tools/test_editor_livro_ese.js
"use strict";
const assert = require("assert");
const L = require("./editor_book_logic.js");

const h = { etapas: [{ file: "a.json", intro: "ia", outro: "oa" }, { file: "b.json", intro: "ib", outro: "ob" },
                     { file: "c.json", intro: "ic", outro: "oc" }], outro_rota: "fim" };
const enc = { "a.json": true };
const toca = (bloco, etapa) => L.cenaDoMomento(h, enc, { bloco, etapa }).join();

assert.strictEqual(toca("intro", 0), "ia");
assert.strictEqual(toca("intro", 1), "oa,ib", "abertura depois de etapa emendada");
assert.strictEqual(toca("intro", 2), "ic");
assert.strictEqual(toca("outro", 0), "oa,ib", "transição emendada");
assert.strictEqual(toca("outro", 1), "ob");
assert.strictEqual(toca("outro", 2), "oc,fim", "última etapa junta o fim da rota");
assert.strictEqual(toca("rota", 0), "oc,fim");
assert.strictEqual(L.cenaDoMomento({ etapas: [], outro_rota: "fim" }, {}, { bloco: "rota" }).join(), "fim");

const slides = [{ text: "a" }, { requisito: { sem_fato: "morta" } }, { requisito: { fato: "morta", heroi_no_grupo: "mage" } },
  { requisito: { item_id: "anel" }, negar: true }, { requisito: { renome_min: 5 } }, { requisito: { renome_min: 2 } },
  { requisito: { fato: "x", nivel_grupo_min: 3 }, negar: true }, { requisito: { aventura_id: "d1" } }];
const p = L.perguntas(slides);
assert.deepStrictEqual(p.map(x => x.chave),
  ['fato:"morta"', 'heroi:"mage"', 'item:"anel"', "renome:5", "renome:2", 'fato:"x"', "nivel:3", 'destino:"d1"']);
assert.ok(p.every(x => x.sim === true), "a pergunta é sempre no afirmativo");

assert.deepStrictEqual(L.cenario(p, new Set()), { fatos: [], itens: [], herois: [], destinos: [], renome: 0, nivel: 0 });
assert.deepStrictEqual(L.cenario(p, new Set(p.map(x => x.chave))),
  { fatos: ["morta", "x"], itens: ["anel"], herois: ["mage"], destinos: ["d1"], renome: 5, nivel: 3 });
console.log("ok");
