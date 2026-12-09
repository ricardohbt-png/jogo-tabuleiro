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
check("opacidade limitada a 0–100%", grande.opac === 1 && MP.ajustar({ opac: -1 }, VW, VH).opac === 0 && MP.ajustar({ opac: 0.05 }, VW, VH).opac === 0.05);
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
check("serializar não leva campos extras", Object.keys(JSON.parse(MP.serializar(pad))).sort().join() === "estado,fonte,h,opac,w,x,y");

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

console.log("[6] legibilidade: fonte maior e contraste");
check("fonte padrão maior que o tamanho original", pad.fonte >= 1.25 && pad.fonte <= MP.LIMITES.fonteMax);
check("fonte limitada entre o mínimo e o máximo", MP.ajustar({ fonte: 9 }, VW, VH).fonte === MP.LIMITES.fonteMax && MP.ajustar({ fonte: 0.1 }, VW, VH).fonte === MP.LIMITES.fonteMin);
check("fonte salva é mantida", MP.ler({ fonte: 1.5 }, VW, VH).fonte === 1.5);
check("janela salva sem fonte (versão anterior) ganha a fonte padrão", MP.ler(JSON.stringify({ x: 100, y: 50, w: 400, h: 500, estado: "aberto", opac: 0.6 }), VW, VH).fonte === pad.fonte);
check("fonte muda em passos e respeita os limites", MP.mudarFonte(1.3, 1) > 1.3 && MP.mudarFonte(MP.LIMITES.fonteMax, 1) === MP.LIMITES.fonteMax && MP.mudarFonte(MP.LIMITES.fonteMin, -1) === MP.LIMITES.fonteMin);
check("conteúdo recebe zoom da fonte", /#hud-mestre-conteudo'\)[^;]*\.style\.zoom|conteudo\.style\.zoom|\.style\.zoom\s*=/.test(js));
check("botões A− e A+ na barra", /mp-b-fonte-menos/.test(js) && /mp-b-fonte-mais/.test(js));
check("fundo escurece o que está atrás (contraste independe do chão)", /#hud-mestre\s*\{[^}]*backdrop-filter:[^;]*brightness\(/.test(css));
const txt2 = /#hud-mestre\s*\{[^}]*--text2\s*:\s*#([0-9a-f]{6})/i.exec(css);
const lum = h => { const c = [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16) / 255).map(v => v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4)); return .2126 * c[0] + .7152 * c[1] + .0722 * c[2]; };
check("texto secundário do painel é claro (contraste >= 4,5 sobre o fundo escurecido)", !!txt2 && (lum(txt2[1]) + .05) / (lum("3e4045") + .05) >= 4.5);

console.log("[7] encaixe nas bordas");
const L = MP.LIMITES, J = { w: 400, h: 500, estado: "aberto", opac: 0.6, fonte: 1.3 };
const enc = (x, y, extra) => MP.encaixar({ ...J, ...extra, x, y }, VW, VH);
let e1 = enc(L.margem + 10, 300);
check("perto da borda esquerda gruda nela", e1.x === L.margem && e1.bordas.includes("esquerda"));
e1 = enc(VW - 400 - L.margem - 12, 300);
check("perto da borda direita gruda nela", e1.x === VW - 400 - L.margem && e1.bordas.includes("direita"));
e1 = enc(500, L.topo + 9);
check("perto do topo gruda abaixo da barra superior (y = topo)", e1.y === L.topo && e1.bordas.includes("topo"));
e1 = enc(500, VH - 500 - L.margem - 15);
check("perto da base gruda nela", e1.y === VH - 500 - L.margem && e1.bordas.includes("base"));
e1 = enc(L.margem + 5, L.topo + 5);
check("canto: gruda nas duas bordas", e1.x === L.margem && e1.y === L.topo && e1.bordas.length === 2);
e1 = enc(500, 300);
check("longe de qualquer borda não mexe", e1.x === 500 && e1.y === 300 && e1.bordas.length === 0);
e1 = enc(L.margem + L.encaixe + 1, 300);
check("logo além do limiar não gruda", e1.x === L.margem + L.encaixe + 1 && !e1.bordas.includes("esquerda"));
e1 = enc(500, VH - L.barra - L.margem - 10, { estado: "min" });
check("minimizada gruda na base pela altura da barra", e1.y === VH - L.barra - L.margem && e1.bordas.includes("base"));
e1 = MP.encaixar({ ...J, x: 20, y: 20, w: VW - 2 * L.margem, h: VH - 2 * L.margem }, VW, VH);
check("janela do tamanho da tela não gera posição inválida", e1.x >= 0 && e1.y >= 0);
check("encaixe ligado ao fim do arrasto e ao aviso visual", /MestrePainel\.encaixar/.test(js) && /mp-encaixando/.test(js) && /mp-encaixando/.test(css));

console.log(`\n${total - falhas}/${total} ok`);
process.exit(falhas ? 1 : 0);
