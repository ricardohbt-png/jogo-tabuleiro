// O Mapa do Mundo regrava as etapas campo a campo: tesouro e prêmio não podem sumir.
// Roda da raiz: node tools/test_tesouro_mundo.js
"use strict";
const fs = require("fs");
const path = require("path");
const { executar } = require("./js_teste_util");

let FAIL = 0;
const check = (nome, cond) => { if (cond) console.log("  ✅ " + nome); else { FAIL++; console.log("  ❌ " + nome); } };
const src = fs.readFileSync(path.join(__dirname, "editor_world.js"), "utf8");
const ES = { storyToSaved: v => v };
const { etapaParaSalvar } = executar(src, ["etapaParaSalvar"], {}).api;

const receita = { fixos: [], achados: 2, moedas: 9 };
const o = etapaParaSalvar({ file: "a.json", encadear: true, tesouro: receita, premio: receita, intro: "", outro: "" }, ES);
check("leva o tesouro e o prêmio", o.tesouro.achados === 2 && o.premio.moedas === 9);
const s = etapaParaSalvar({ file: "a.json" }, ES);
check("sem receita não cria as chaves", !("tesouro" in s) && !("premio" in s));
check("a etapa antiga em texto continua texto", etapaParaSalvar("a.json", ES) === "a.json");
check("o formulário conserva os campos ao abrir", /tesouro:d\.tesouro,premio:d\.premio/.test(src));
process.exit(FAIL ? 1 : 0);
