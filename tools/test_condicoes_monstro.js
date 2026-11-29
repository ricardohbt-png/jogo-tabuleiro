// Condições do monstro na ficha do Mestre: o registro vira chip com tooltip; o resto segue texto.
// Roda da raiz: node tools/test_condicoes_monstro.js
'use strict';
const fs = require('fs');
const path = require('path');
const U = require('./js_teste_util');
let PASS = 0, FAIL = 0;
const check = (n, c) => { if (c) { PASS++; console.log('  ✅ ' + n); } else { FAIL++; console.log('  ❌ ' + n); } };

global.WebSocket = class { constructor() { this.readyState = 1; } send() {} close() {} };
global.window = {};
global.localStorage = { getItem: () => null, setItem: () => {}, removeItem: () => {} };
global.location = { search: '', protocol: 'http:', host: 'x' };
global.setTimeout = () => 0; global.clearTimeout = () => {};
const GSreal = eval(fs.readFileSync(path.join(__dirname, '..', 'src', 'gameState.js'), 'utf8') + '; GS');
const game = U.ler('game.js');
const t = (k, p) => 'T:' + k;
const { api } = U.executar(game, ['_mpCondicoes', '_condsTraduzidas'], {
  t, GS: Object.assign({}, GSreal, { gameState: null }) });
const r = api._mpCondicoes({ com_medo: true, medo_rodadas: 2, perde_turno: true, efeitos_veneno: [{ duracao: 3 }],
  mov_reduzido_rodadas: 1, oculto_sombras: true, em_chamas_rodadas: 2 });
const ids = r.chips.map(c => c.id);
console.log('[1] o registro cobre o que o monstro tem');
['medo', 'imobilizado', 'veneno', 'em_chamas'].forEach(id => check('chip ' + id, ids.includes(id)));
check('chip traz nome por chave de idioma (não texto fixo)', r.chips.every(c => /^T:/.test(c.nome)));
check('chip de medo guarda as rodadas', r.chips.find(c => c.id === 'medo').rodadas === 2);
console.log('[2] o que o registro não cobre continua como texto traduzido');
check('movimento reduzido e oculto em extras', r.extras.length === 2 && r.extras.every(x => /T:/.test(x)));
console.log('[3] monstro sem condição');
const v = api._mpCondicoes({});
check('nada a mostrar', v.chips.length === 0 && v.extras.length === 0);
console.log(`\n${PASS} ok, ${FAIL} falhas`);
process.exit(FAIL ? 1 : 0);
