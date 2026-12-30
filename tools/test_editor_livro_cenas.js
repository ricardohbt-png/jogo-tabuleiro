// Referência das cenas do Livro (lógica pura). Roda da raiz: node tools/test_editor_livro_cenas.js
"use strict";
const L = require("./editor_book_logic.js");

let PASS = 0, FAIL = 0;
const check = (nome, fn) => {
  let ok = false, erro = "";
  try { ok = !!fn(); } catch (e) { erro = " -> " + e.message; }
  if (ok) { PASS++; console.log("  ✅ " + nome); } else { FAIL++; console.log("  ❌ " + nome + erro); }
};
const igual = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const s = (requisito, negar) => Object.assign({ text: "x" }, requisito ? { requisito } : {}, negar ? { negar } : {});
const rotulos = (slides, ini) => L.roteiro(slides, ini || 1).linhas.map(l => l.rotulo);

console.log("\n[1] condições");
check("requisito vazio é 'sempre'", () =>
  [undefined, {}, { renome_min: 0, fato: "" }].every(r => igual(L.literais(r), [])));
check("sem_fato e fato negado dão no mesmo", () =>
  igual(L.literais({ sem_fato: "m" }), [{ tipo: "fato", valor: "m", sim: false }])
  && igual(L.literais({ fato: "m" }, true), L.literais({ sem_fato: "m" })));
check("negar várias condições vira uma composta", () => {
  const r = L.literais({ fato: "a", sem_fato: "b" }, true);
  return r.length === 1 && r[0].tipo === "composto" && r[0].sim === false && r[0].valor.length === 2;
});
check("tipos", () => igual(L.literais({ tambem_fato: "t", heroi_no_grupo: "mage", item_id: "i", aventura_id: "d", renome_min: 3, nivel_grupo_min: 2 })
  .map(x => x.tipo), ["fato", "heroi", "item", "destino", "renome", "nivel"]));

console.log("\n[2] numeração");
const base = [s(), s({ fato: "v" }), s({ sem_fato: "v" }), s({ heroi_no_grupo: "mage" }), s()];
check("sempre, alternativas e extra", () => igual(rotulos(base), ["1", "2a", "2b", "+", "3"])
  && L.roteiro(base, 1).proximo === 4);
check("continua de onde o bloco anterior parou", () => igual(rotulos([s(), s()], 5), ["5", "6"]));
check("refinamento é extra", () => igual(rotulos([s({ sem_fato: "m" }), s({ sem_fato: "m", heroi_no_grupo: "mage" }),
  s({ fato: "m" }), s({ fato: "m", heroi_no_grupo: "mage" })]), ["1a", "+", "1b", "+"]));
check("condicional sozinho não consome número", () => {
  const r = L.roteiro([s({ fato: "a" }), s()], 1);
  return igual(r.linhas.map(l => l.rotulo), ["+", "1"]) && r.linhas[0].extra && r.proximo === 2;
});
check("extra independente antes do par não entra nele", () =>
  igual(rotulos([s({ fato: "z" }), s({ fato: "v" }), s({ sem_fato: "v" })]), ["+", "1a", "1b"]));
check("dois pares seguidos têm números diferentes", () =>
  igual(rotulos([s({ fato: "v" }), s({ sem_fato: "v" }), s({ fato: "w" }), s({ sem_fato: "w" })]), ["1a", "1b", "2a", "2b"]));
check("cena sem condição separa as sequências", () =>
  igual(rotulos([s({ fato: "v" }), s(), s({ sem_fato: "v" })]), ["+", "1", "+"]));

check("a cena geral ganha o par; a mais específica é extra", () =>
  igual(rotulos([s({ fato: "f", sem_fato: "c" }), s({ fato: "c" }), s({ sem_fato: "c" })]), ["+", "1a", "1b"]));
check("pares intercalados", () =>
  igual(rotulos([s({ fato: "a" }), s({ fato: "b" }), s({ sem_fato: "a" }), s({ sem_fato: "b" })]), ["1a", "2a", "1b", "2b"]));
check("soltar no vão entre linhas cai no lugar certo", () =>
  L.indiceDeSoltar([10, 50, 90], 30) === 1 && L.indiceDeSoltar([10, 50, 90], 5) === 0 && L.indiceDeSoltar([10, 50, 90], 200) === 3);

console.log("\n[3] nomes e cores");
check("sugestão sem o prefixo", () => igual(L.nomeDoFato("elara_bardo_ajudou", true, {}, ["elara_"]), { nome: "bardo ajudou", proprio: false }));
check("nome próprio da forma negativa", () =>
  igual(L.nomeDoFato("elara_morta", false, { "!elara_morta": "Elara viva" }, ["elara_"]), { nome: "Elara viva", proprio: true })
  && igual(L.nomeDoFato("elara_morta", false, { elara_morta: "Elara morta" }, ["elara_"]), { nome: "Elara morta", proprio: false }));
check("cor estável e dentro da faixa", () => {
  const c = L.corDoFato("elara_morta", 5);
  return c === L.corDoFato("elara_morta", 5) && c >= 0 && c < 5;
});

console.log("\n[4] cadeia");
const f = (exige, proibe) => ({ tipo: "conversa", onde: "o", texto: "", exige: exige || [], proibe: proibe || [] });
check("pré-requisitos vêm antes", () =>
  igual(L.passos({ c: [f(["b"])], b: [f(["a"], ["z"])], a: [f()] }, "c").map(p => p.fato), ["a", "b", "c"]));
check("ciclo termina e não repete", () =>
  igual(L.passos({ a: [f(["b"])], b: [f(["a"])] }, "a").map(p => p.fato), ["b", "a"]));
check("sem origem vira um passo vazio", () => igual(L.passos({}, "x"), [{ fato: "x", fontes: [] }]));
check("várias origens juntam os pré-requisitos", () =>
  igual(L.passos({ c: [f(["a"]), f(["b"])] }, "c").map(p => p.fato), ["a", "b", "c"]));

check("o que o destino exigido pede também entra na cadeia", () =>
  igual(L.passos({ c: [Object.assign(f(), { antes: ["a"] })], a: [f()] }, "c").map(p => p.fato), ["a", "c"]));

console.log("\n[5] organizar");
check("montarGrupo mantém os nomes", () =>
  igual(L.montarGrupo({ id: "e", nome: "E", secoes: [""], marcados: {}, ordem: [], nomes: { a: "A" } }).nomes, { a: "A" }));

console.log("\n" + PASS + " ok, " + FAIL + " falha(s)");
process.exit(FAIL ? 1 : 0);
