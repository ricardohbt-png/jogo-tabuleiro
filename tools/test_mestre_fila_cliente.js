// Fila do Mestre no cliente: contador de grupo e envio das ações. node tools/test_mestre_fila_cliente.js
const fs = require('fs'), path = require('path'), vm = require('vm');
const src = fs.readFileSync(path.join(__dirname, '..', 'src', 'gameState.js'), 'utf8');
const sent = [];
const ctx = { window: {}, console, WebSocket: function () { this.send = m => sent.push(JSON.parse(m)); this.readyState = 1; },
  localStorage: { getItem() { return null; }, setItem() {} }, setTimeout, clearTimeout, setInterval, clearInterval };
vm.createContext(ctx);
ctx.globalThis = ctx;
vm.runInContext(src + ';globalThis.__GS = GS;', ctx);
const GS = ctx.__GS;
let ok = 0, bad = 0;
const eq = (a, b, m) => { if (JSON.stringify(a) === JSON.stringify(b)) ok++; else { bad++; console.log('❌', m, JSON.stringify(a), '≠', JSON.stringify(b)); } };
const M = t => ({ monster: true, tipo: t }), H = { monster: false, tipo: '' };
eq(GS.filaAgrupada([H, M('goblin'), M('goblin'), M('orc'), M('goblin')]), [0, 2, 0, 0, 0], 'só vizinhos iguais agrupam');
eq(GS.filaAgrupada([M('a'), M('a'), M('a')]), [3, 0, 0], 'três seguidos');
eq(GS.filaAgrupada([H, H]), [0, 0], 'heróis nunca agrupam');
eq(GS.filaAgrupada([]), [], 'vazio');
eq(typeof GS.mestreFila, 'function', 'sender existe');
GS.mestreFila('adiar', 101);
eq(sent.length ? sent[sent.length - 1] : null, null, 'sem conexão não envia');
console.log(bad ? `❌ ${bad} falha(s)` : `✅ OK (${ok} ok, 0 falha)`);
process.exit(bad ? 1 : 0);
