// Operações do rascunho do Livro. Roda da raiz: node tools/test_editor_livro_edicao.js
"use strict";
const L = require("./editor_book_logic.js");
let PASS = 0, FAIL = 0;
const check = (nome, cond) => { if (cond) { PASS++; console.log("  ✅ " + nome); }
                                else { FAIL++; console.log("  ❌ " + nome); } };
const igual = (a, b) => JSON.stringify(a) === JSON.stringify(b);

const base = () => ({
  d: { etapas: [
    { file: "a.json", nome: "A", intro: "Era uma vez.", outro: "" },
    { file: "b.json", nome: "B", outro: "", intro: { audio: "assets/story/m.mp3", slides: [
      { text: "um", image: "assets/story/um.png", requisito: { item_id: "x" } }, { text: "dois" }] } }],
    outro_rota: "" },
  z: { etapas: [], outro_rota: "Fim." },
});
const em = (destino, bloco, etapa, i) => ({ destino, bloco, etapa, i });
const textos = v => L.slidesDe(v).map(s => s.text || "");

console.log("\n[1] leitura");
check("texto puro vira um slide", igual(L.slidesDe("oi"), [{ text: "oi" }]) && igual(L.slidesDe(""), []));
check("sem mudança não há alteração", igual(L.alteracoes(base(), base()), {}));
const mesmo = base(); mesmo.d.etapas[0].intro = { slides: [{ text: "Era uma vez.", fit: "cover" }] };
check("texto puro e um slide só de texto são iguais", igual(L.alteracoes(base(), mesmo), {}));

console.log("\n[2] mover");
let h = base();
let r = L.moverSlide(h, em("d", "intro", 1, 0), em("d", "intro", 1, 1));
check("dentro do bloco", igual(textos(r.d.etapas[1].intro), ["dois", "um"]));
check("o áudio do bloco fica", r.d.etapas[1].intro.audio === "assets/story/m.mp3");
check("a entrada não muda", igual(h, base()));
r = L.moverSlide(h, em("d", "intro", 0, 0), em("d", "outro", 0, 9));
check("entre blocos, índice além do fim vai ao fim", r.d.etapas[0].intro === "" && igual(textos(r.d.etapas[0].outro), ["Era uma vez."]));
r = L.moverSlide(h, em("d", "intro", 1, 1), em("z", "rota", 0, 0));
check("entre destinos", igual(textos(r.z.outro_rota), ["dois", "Fim."]) && textos(r.d.etapas[1].intro).join() === "um");
check("duas alterações", igual(Object.keys(L.alteracoes(base(), r)).sort(), ["d", "z"]));
r = L.moverSlide(h, em("d", "intro", 1, 1), em("d", "intro", 1, 1));
check("mesmo lugar não conta", igual(L.alteracoes(base(), r), {}));

console.log("\n[3] editar");
r = L.editarSlide(h, em("d", "intro", 1, 0), { text: "<a \"b\">\n", image: "" });
const s = L.slidesDe(r.d.etapas[1].intro)[0];
check("texto volta igual", s.text === "<a \"b\">\n");
check("campo vazio sai e a condição fica", !("image" in s) && s.requisito.item_id === "x");
r = L.duplicarSlide(h, em("d", "intro", 1, 0));
check("duplicar copia a condição", L.slidesDe(r.d.etapas[1].intro)[1].requisito.item_id === "x");
r = L.inserirSlide(h, em("d", "outro", 1, 0), { text: "" });
check("slide novo vazio conta como alteração", Object.keys(L.alteracoes(base(), r)).join() === "d");
r = L.apagarSlide(h, em("z", "rota", 0, 0));
check("apagar o último deixa o bloco vazio", r.z.outro_rota === "");
check("formato enviado", igual(L.alteracoes(base(), r).z, { etapas: [], outro_rota: "" }));

console.log("\n[4] ordem das masmorras");
r = L.moverEtapa(h, "d", 1, 0);
check("leva a história junto", r.d.etapas[0].file === "b.json" && r.d.etapas[1].intro === "Era uma vez.");
check("só a ordem já é alteração", L.alteracoes(base(), r).d.etapas.map(e => e.file).join() === "b.json,a.json");
check("fora do intervalo não faz nada", igual(L.moverEtapa(h, "d", 0, -1), h));

console.log("\n[5] reassentar sobre uma leitura nova");
const meu = L.editarSlide(base(), em("z", "rota", 0, 0), { text: "Meu fim." });
const fora = base(); fora.d.etapas[0].intro = "Mudou fora.";
let n = L.rebasear(base(), meu, fora);
check("o que não mexi vem novo e o meu fica", n.conflitos.length === 0 && n.rascunho.d.etapas[0].intro === "Mudou fora."
  && textos(n.rascunho.z.outro_rota).join() === "Meu fim." && igual(n.base, fora));
const briga = base(); briga.z.outro_rota = "Outro fim.";
n = L.rebasear(base(), meu, briga);
check("mudado dos dois lados é conflito e o meu fica", n.conflitos.join() === "z"
  && textos(n.rascunho.z.outro_rota).join() === "Meu fim." && n.base.z.outro_rota === "Fim.");

console.log("\n[6] limites e resposta perdida");
const lotado = base(); lotado.d.etapas[0].outro = { slides: Array.from({ length: 20 }, (_, i) => ({ text: "s" + i })) };
check("mover para bloco cheio não faz nada", igual(L.moverSlide(lotado, em("d", "intro", 0, 0), em("d", "outro", 0, 99)), lotado));
check("duplicar e inserir em bloco cheio não fazem nada", igual(L.duplicarSlide(lotado, em("d", "outro", 0, 0)), lotado)
  && igual(L.inserirSlide(lotado, em("d", "outro", 0, 0), { text: "" }), lotado));
check("mover dentro do bloco cheio vale", textos(L.moverSlide(lotado, em("d", "outro", 0, 0), em("d", "outro", 0, 19)).d.etapas[0].outro)[19] === "s0");
n = L.rebasear(base(), meu, JSON.parse(JSON.stringify(meu)));
check("o servidor já tem o meu: não é conflito", n.conflitos.length === 0 && igual(L.alteracoes(n.base, n.rascunho), {}));

console.log("\n[6] tesouro e prêmio da etapa");
const receita = { fixos: [{ id: "x", escondido: false }], achados: 2, moedas: 30 };
r = L.definirTesouro(base(), "d", 0, "tesouro", receita);
receita.moedas = 999;
check("grava uma cópia na etapa", r.d.etapas[0].tesouro.moedas === 30);
check("conta como alteração", L.alteracoes(base(), r).d.etapas[0].tesouro.achados === 2
  && L.alteracoes(base(), r).d.etapas[0].premio === null);
check("receita vazia é o mesmo que nenhuma",
  igual(L.alteracoes(base(), L.definirTesouro(base(), "d", 0, "premio", { fixos: [], achados: 0, moedas: 0 })), {}));
check("remover volta ao original", igual(L.alteracoes(base(), L.definirTesouro(r, "d", 0, "tesouro", null)), {}));
let tot = base();
tot.d.etapas[0].tesouro_do_mapa = { fixos: [{ id: "a" }], achados: 3, moedas: 10 };
tot.d.etapas[1].tesouro_do_mapa = { fixos: [], achados: 9, moedas: 90 };
tot = L.definirTesouro(tot, "d", 1, "tesouro", { fixos: [], achados: 1, moedas: 5 });
tot = L.definirTesouro(tot, "d", 1, "premio", { fixos: [{ id: "b" }], achados: 2, moedas: 100 });
check("total: etapa definida, senão o mapa, mais os prêmios",
  igual(L.totalTesouro(tot, ["d", "z", "nao"]), { achados: 6, moedas: 115, fixos: 2 }));

console.log(`\n  ${PASS} passaram, ${FAIL} falharam`);
process.exit(FAIL ? 1 : 0);
