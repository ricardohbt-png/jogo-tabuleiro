// Prêmio do Mestre no cliente: filtro do item e senders. node tools/test_mestre_premio_cliente.js
const fs = require('fs'), path = require('path'), vm = require('vm');
const src = fs.readFileSync(path.join(__dirname, '..', 'src', 'gameState.js'), 'utf8');
const ctx = { window: {}, console, WebSocket: function () { this.readyState = 1; this.send = () => {}; },
  localStorage: { getItem() { return null; }, setItem() {} }, setTimeout, clearTimeout, setInterval, clearInterval };
ctx.globalThis = ctx; vm.createContext(ctx);
vm.runInContext(src + ';globalThis.__GS = GS;', ctx);
const GS = ctx.__GS;
let ok = 0, bad = 0;
const eq = (a, b, m) => { if (JSON.stringify(a) === JSON.stringify(b)) ok++; else { bad++; console.log('❌', m, JSON.stringify(a), '≠', JSON.stringify(b)); } };
const itens = [{ id: 'a', name: 'Poção de Cura' }, { id: 'b', name: 'Espada Curta' }, { id: 'c', name: 'Pocão Árcana' }];
eq(GS.premioItens(itens, 'pocao').map(i => i.id), ['a', 'c'], 'sem acento nem caixa');
eq(GS.premioItens(itens, '').length, 3, 'vazio devolve tudo');
eq(GS.premioItens(null, 'x'), [], 'sem catálogo');
eq(typeof GS.mestrePremio, 'function', 'sender');
eq(typeof GS.mestrePremioCatalogo, 'function', 'sender do catálogo');
console.log(bad ? `❌ ${bad} falha(s)` : `✅ OK (${ok} ok, 0 falha)`);
process.exit(bad ? 1 : 0);
