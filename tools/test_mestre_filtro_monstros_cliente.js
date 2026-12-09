// Filtro da lista de monstros do Mestre. node tools/test_mestre_filtro_monstros_cliente.js
const fs = require('fs'), path = require('path'), vm = require('vm');
const src = fs.readFileSync(path.join(__dirname, '..', 'src', 'gameState.js'), 'utf8');
const ctx = { window: {}, console, WebSocket: function () { this.readyState = 1; this.send = () => {}; },
  localStorage: { getItem() { return null; }, setItem() {} }, setTimeout, clearTimeout, setInterval, clearInterval };
ctx.globalThis = ctx; vm.createContext(ctx);
vm.runInContext(src + ';globalThis.__GS = GS;', ctx);
const GS = ctx.__GS;
let ok = 0, bad = 0;
const eq = (a, b, m) => { if (JSON.stringify(a) === JSON.stringify(b)) ok++; else { bad++; console.log('❌', m, JSON.stringify(a), '≠', JSON.stringify(b)); } };
const ms = [
  { id: 1, name: 'Goblin Arqueiro', type: 'goblin_arqueiro', alertado: true, control_mode: 'manual' },
  { id: 2, name: 'Goblin Dual', type: 'goblin_dual', alertado: false },
  { id: 3, name: 'Escorpião de Pedra', type: 'escorpiao_pedra', alertado: true, control_mode: 'auto' },
  { id: 4, name: 'Orc', type: 'orc', alertado: true, control_mode: 'semi' }];
const ids = f => GS.filtrarMonstros(ms, f).map(m => m.id);
eq(ids({}), [1, 2, 3, 4], 'sem filtro devolve tudo');
eq(ids({ q: 'GOBLIN' }), [1, 2], 'texto sem caixa');
eq(ids({ q: 'escorpiao' }), [3], 'sem acento');
eq(ids({ q: 'dual' }), [2], 'pelo tipo/nome');
eq(ids({ acordados: true }), [1, 3, 4], 'só acordados');
eq(ids({ modo: 'auto' }), [2, 3], 'modo auto inclui quem não tem control_mode');
eq(ids({ modo: 'manual', q: 'goblin' }), [1], 'filtros combinam (E)');
eq(GS.filtrarMonstros(null, { q: 'x' }), [], 'sem lista');
// Agrupamento por sala (aba Monstros)
const salas = [{ id: 1, role: 'entrance' }, { id: 2 }, { id: 3, role: 'boss' }];
const mm = [
  { id: 'a', name: 'Orc', room_id: 3, alertado: true }, { id: 'b', name: 'Goblin', room_id: 1 },
  { id: 'c', name: 'Troll', room_id: 3 }, { id: 'd', name: 'Rato', room_id: 99 }, { id: 'e', name: 'Gato' }];
const gr = GS.agruparMonstros(mm, salas);
eq(gr.map(g => g.room_id), [1, 3, 99, null], 'grupos na ordem das salas; sala desconhecida e sem sala no fim; sala vazia some');
eq(gr.find(g => g.room_id === 3).monstros.map(m => m.id), ['a', 'c'], 'monstros da sala 3');
eq(gr.find(g => g.room_id === 3).acordados, 1, 'conta acordados');
eq(gr.find(g => g.room_id === 3).role, 'boss', 'carrega o papel da sala');
eq(gr[gr.length - 1].monstros.map(m => m.id), ['e'], 'sem sala por último');
eq(GS.agruparMonstros([], salas), [], 'lista vazia');
eq(GS.agruparMonstros(null, null), [], 'sem dados');
eq(GS.agruparMonstros([{ id: 'x', room_id: 2 }], undefined).map(g => g.room_id), [2], 'sem lista de salas ainda agrupa');
console.log(bad ? `❌ ${bad} falha(s)` : `✅ OK (${ok} ok, 0 falha)`);
process.exit(bad ? 1 : 0);
