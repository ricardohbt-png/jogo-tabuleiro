// Saídas com marcador no editor de masmorras. Roda da raiz: node tools/test_saidas_editor.js
"use strict";
const { ler, executar, funcao, chamadas } = require("./js_teste_util");

let PASS = 0, FAIL = 0;
const check = (nome, cond) => { if (cond) { PASS++; console.log("  ✅ " + nome); }
                                else { FAIL++; console.log("  ❌ " + nome); } };
const src = ler("tools/editor.js");

const S = { routes: [], routeExits: [], nextRouteId: 0, nextRouteExitId: 0, routeExitRouteId: "" };
const { api } = executar(src, ["serializarSaida", "extrasDaSaida", "rotaDaSaida", "gravarCampoSaida"],
  { S, t: (k, p) => k + ":" + (p ? p.n : "") });

const nova = { id: "route_exit_0", name: "Norte", pos: [2, 3], route_id: "rota_0", marcador: "m_n", fala: "Adiante." };
const salva = api.serializarSaida(nova);
check("guarda marcador e fala", salva.marcador === "m_n" && salva.fala === "Adiante.");
check("reabre os dois campos",
  JSON.stringify(api.extrasDaSaida(salva)) === '{"marcador":"m_n","fala":"Adiante."}');
const antiga = api.serializarSaida({ id: "a", name: "A", pos: [1, 1], route_id: "r" });
check("masmorra antiga não ganha chaves vazias", !("marcador" in antiga) && !("fala" in antiga)
  && JSON.stringify(api.extrasDaSaida(antiga)) === "{}");

const ref = { marcador: "x" };
api.gravarCampoSaida(ref, "marcador", "   ");
check("campo vazio apaga a propriedade", !("marcador" in ref));
api.gravarCampoSaida(ref, "marcador", "  torre_norte  ");
check("campo preenchido é aparado", ref.marcador === "torre_norte");

const rota = api.rotaDaSaida();
check("sem rota: cria uma e seleciona", S.routes.length === 1 && rota === S.routes[0]
  && rota.monster_policy === "persistir_derrotas" && S.routeExitRouteId === rota.id);
api.rotaDaSaida();
check("com rota: não cria outra", S.routes.length === 1);

console.log("\n[fiação]");
check("buildJSON serializa as saídas", /route_exits:\s*S\.routeExits\.map\(serializarSaida\)/.test(src));
check("loadJSON reabre os extras", src.includes("...extrasDaSaida(e)"));
check("colocar a saída usa a rota automática", chamadas(funcao(src, "placeEntity")).includes("rotaDaSaida"));

console.log("\n[validação com saída de rota]");
const validar = funcao(src, "validarEditor");
check("isWall é declarada antes de ser usada nas saídas",
  validar.indexOf("const isWall") >= 0 && validar.indexOf("const isWall") < validar.indexOf("isWall(routeExit.pos)"));

console.log(`\n  ${PASS} passaram, ${FAIL} falharam`);
process.exit(FAIL ? 1 : 0);
