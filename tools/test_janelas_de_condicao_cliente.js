// Janela de condição só para quem sofre; o Mestre recebe cartões dos monstros.
// Roda da raiz: node tools/test_janelas_de_condicao_cliente.js
const fs = require('fs'), assert = require('assert');
const { executar, bloco } = require('./js_teste_util');
const gsSrc = fs.readFileSync('src/gameState.js', 'utf8');
const game = fs.readFileSync('game.js', 'utf8');

// 1. só condições NOVAS de monstros acordados; o 1º estado não avisa.
const conds = a => Object.keys(a.c || {}).map(id => ({ id }));
const { novasCondicoesMonstros } = executar(gsSrc, ['novasCondicoesMonstros'], { condicoesDe: conds }).api;
const m = (extra) => ({ id: 'm1', hp: 5, initiative_engaged: true, ...extra });
let r = novasCondicoesMonstros(null, { monsters: [m({ c: { sono: 1 } })] });
assert.strictEqual(r.novas.length, 0);
r = novasCondicoesMonstros(r.vistas, { monsters: [m({ c: { sono: 1, veneno: 1 } })] });
assert.deepStrictEqual(Array.from(r.novas, n => n.cond.id), ['veneno']);
r = novasCondicoesMonstros(r.vistas, { monsters: [m({ c: { sono: 1, veneno: 1 } })] });
assert.strictEqual(r.novas.length, 0);
const fora = novasCondicoesMonstros(new Map(), { monsters: [
  m({ initiative_engaged: false, c: { sono: 1 } }), m({ id: 'm2', hp: 0, c: { sono: 1 } })] });
assert.strictEqual(fora.novas.length, 0);

// 2. os dois ouvintes reais.
function ouvinte(evento){
  const i = game.indexOf(`GS.on('${evento}',`);
  assert(i >= 0, evento);
  const corpo = bloco(game.slice(i), `GS.on('${evento}',`);
  return corpo;
}
function rodar(evento, msg, { meus = [], mestre = false, monstros = [] } = {}){
  const janelas = [], cartoes = [], toasts = [];
  const ctx = {
    GS: { myPid: meus[0] || 'eu', ehMeuHeroi: id => meus.includes(id), gameState: { monsters: monstros, players: [] } },
    queueTrapResult: x => janelas.push(x), _avisoMestre: (...a) => cartoes.push(a),
    _monstroAvisavel: id => mestre ? monstros.find(x => x.id === id) || null : null,
    toast: x => toasts.push(x), t: k => k, _rotulo: () => 'Metamorfose',
    _receiveFlightFall: () => {}, _atualizarMetamorfoseStatus: () => {},
  };
  const ini = game.indexOf(`GS.on('${evento}',`);
  const fim = game.indexOf('\n});', ini) + 4;
  let fn;
  new Function('GS', 'ctx', 'with(ctx){ ' + game.slice(ini, fim).replace('GS.on(', 'ctx.pegar(') + ' }')(
    ctx.GS, Object.assign(ctx, { pegar: (_, f) => { fn = f; } }));
  fn(msg);
  return { janelas: janelas.length, cartoes: cartoes.length, toasts: toasts.length };
}
const goblin = { id: 'm1', name: 'Goblin', initiative_engaged: true };
const queda = { target_id: 'm1', dano: 4 };
assert.deepStrictEqual(rodar('fallResult', queda, { meus: ['p1'], monstros: [goblin] }), { janelas: 0, cartoes: 0, toasts: 0 });
assert.deepStrictEqual(rodar('fallResult', queda, { mestre: true, monstros: [goblin] }), { janelas: 0, cartoes: 1, toasts: 0 });
assert.strictEqual(rodar('fallResult', { target_id: 'p1', dano: 2 }, { meus: ['p1'] }).janelas, 1);

const meta = { target_id: 'm1', caster_id: 'p1', forma: { name: 'Rato' } };
assert.deepStrictEqual(rodar('metamorfoseResult', meta, { meus: ['p1'], monstros: [goblin] }), { janelas: 0, cartoes: 0, toasts: 1 });
assert.deepStrictEqual(rodar('metamorfoseResult', meta, { mestre: true, monstros: [goblin] }), { janelas: 0, cartoes: 1, toasts: 0 });
assert.strictEqual(rodar('metamorfoseResult', { ...meta, target_id: 'p2' }, { meus: ['p2'] }).janelas, 1);
assert(/_avisarCondicoesMestre\(msg\)/.test(game));
console.log('OK');
