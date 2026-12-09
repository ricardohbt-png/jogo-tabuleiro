// Painel do Mestre flutuante: lógica pura (src/mestrePainel.js) + fiação no cliente.
const fs = require("fs");
const path = require("path");
const raiz = path.join(__dirname, "..");
let falhas = 0, total = 0;
function check(nome, cond) { total++; if (!cond) { falhas++; console.log("❌", nome); } else console.log("✅", nome); }

global.window = global.window || {};
const MP = eval(fs.readFileSync(path.join(raiz, "src", "mestrePainel.js"), "utf8") + "; window.MestrePainel");
const VW = 1440, VH = 860;

console.log("[1] padrão e leitura");
const pad = MP.padrao(VW, VH);
check("padrão aberto, translúcido e dentro da tela", pad.estado === "aberto" && pad.opac > 0.3 && pad.opac < 0.8
  && pad.x >= 0 && pad.x + pad.w <= VW && pad.y >= 0 && pad.y + pad.h <= VH);
check("lixo vira o padrão", JSON.stringify(MP.ler("{nao json", VW, VH)) === JSON.stringify(pad));
check("null vira o padrão", JSON.stringify(MP.ler(null, VW, VH)) === JSON.stringify(pad));
const salvo = MP.ler(JSON.stringify({ x: 100, y: 50, w: 400, h: 500, estado: "min", opac: 0.8 }), VW, VH);
check("valores válidos são mantidos", salvo.x === 100 && salvo.y === 50 && salvo.w === 400 && salvo.h === 500 && salvo.estado === "min" && salvo.opac === 0.8);
check("estado desconhecido cai em aberto", MP.ler({ estado: "xyz" }, VW, VH).estado === "aberto");

console.log("[2] ajuste à tela");
const grande = MP.ajustar({ x: -500, y: -40, w: 9000, h: 9000, estado: "aberto", opac: 5 }, VW, VH);
check("largura e altura limitadas à tela", grande.w <= VW - 2 * MP.LIMITES.margem && grande.h <= VH - 2 * MP.LIMITES.margem);
check("posição não sai da tela", grande.x >= MP.LIMITES.margem && grande.y >= MP.LIMITES.margem);
check("opacidade limitada a 25–100%", grande.opac === 1 && MP.ajustar({ opac: 0 }, VW, VH).opac === 0.25);
const pequeno = MP.ajustar({ x: 10, y: 10, w: 10, h: 10, estado: "aberto", opac: 0.5 }, VW, VH);
check("tamanho mínimo respeitado", pequeno.w === MP.LIMITES.minW && pequeno.h === MP.LIMITES.minH);
const fora = MP.ajustar({ x: 5000, y: 5000, w: 300, h: 300, estado: "aberto", opac: 0.5 }, VW, VH);
check("janela fora da tela volta para dentro", fora.x + fora.w <= VW && fora.y + fora.h <= VH);
const min = MP.ajustar({ x: 100, y: 5000, w: 300, h: 300, estado: "min", opac: 0.5 }, VW, VH);
check("minimizada só precisa da barra dentro da tela", min.y + MP.LIMITES.barra <= VH);
const telaPeq = MP.ajustar({ x: 0, y: 0, w: 340, h: 600, estado: "aberto", opac: 0.5 }, 300, 400);
check("tela menor que o mínimo não gera tamanho negativo", telaPeq.w > 0 && telaPeq.h > 0);

console.log("[3] atalho G e estados");
check("G: aberto → oculto", MP.alternarG("aberto") === "oculto");
check("G: oculto → aberto", MP.alternarG("oculto") === "aberto");
check("G: minimizado → aberto", MP.alternarG("min") === "aberto");
check("minimizar alterna min ↔ aberto", MP.alternarMin("aberto") === "min" && MP.alternarMin("min") === "aberto");
check("serializar não leva campos extras", Object.keys(JSON.parse(MP.serializar(pad))).sort().join() === "estado,h,opac,w,x,y");

console.log("[4] fiação");
const js = fs.readFileSync(path.join(raiz, "game.js"), "utf8");
const css = fs.readFileSync(path.join(raiz, "game.css"), "utf8");
const html = fs.readFileSync(path.join(raiz, "index.html"), "utf8");
check("index.html carrega o módulo", html.includes("src/mestrePainel.js"));
check("conteúdo vai para #hud-mestre-conteudo, não para o host inteiro", /hud-mestre-conteudo/.test(js) && !/host\.innerHTML\s*=\s*\n?\s*abas/.test(js));
check("tecla G ligada ao painel", /MestrePainel\.alternarG/.test(js));
check("pílula de reabrir existe", /hud-mestre-pilula/.test(js) && /hud-mestre-pilula/.test(css));
check("fundo translúcido com desfoque", /#hud-mestre\s*\{[^}]*backdrop-filter/.test(css));

console.log("[5] cartão e barra do Mestre seguem a opacidade da janela");
const bloco = (sel) => { const i = css.indexOf(sel + " {"); return i < 0 ? "" : css.slice(i, css.indexOf("}", i)); };
check("cartão da vez usa --mp-alpha", /--mp-alpha/.test(bloco("body.modo-mestre #turn-hero-hud")));
check("abas da barra usam --mp-alpha", /--mp-alpha/.test(bloco("body.modo-mestre .tam-tab")));
check("a opacidade é publicada na raiz, para o cartão enxergar", /documentElement\.style\.setProperty\('--mp-alpha'/.test(js));
check("Goblin simples tem retrato", /actor\.type === 'goblin'\s*\?\s*'assets\/retratos\/monstros\/goblin\.png'/.test(js));

console.log(`\n${total - falhas}/${total} ok`);
process.exit(falhas ? 1 : 0);
