// Mestre: clicar num item do chão ao alcance do monstro da janela Manual manda o monstro pegar.
// Roda da raiz: node tools/test_mestre_pegar_item_cliente.js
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
const GS = eval(fs.readFileSync(path.join(__dirname, '..', 'src', 'gameState.js'), 'utf8') + '; GS');

console.log('[1] itemDoChaoAoAlcanceDoMonstro (pura)');
const st = { ground_items: [
  { id: 'g1', item: { id: 'escudo_g' }, pos: [9, 6] },
  { id: 'g2', item: { id: 'escudo_p' }, pos: [12, 6] },
  { id: 'g3', kind: 'gold', amount: 5, pos: [8, 7] },
  { id: 'g4', item: { id: 'sword' }, pos: [10, 8] }] };
const m1 = { id: 'm', pos: [8, 6] };
check('adjacente de monstro 1x1', GS.itemDoChaoAoAlcanceDoMonstro(st, m1, 9, 6)?.id === 'g1');
check('longe devolve null', GS.itemDoChaoAoAlcanceDoMonstro(st, m1, 12, 6) === null);
check('ouro é ignorado', GS.itemDoChaoAoAlcanceDoMonstro(st, m1, 8, 7) === null);
check('casa sem item devolve null', GS.itemDoChaoAoAlcanceDoMonstro(st, m1, 5, 5) === null);
const m2 = { id: 'm2', pos: [8, 6], size: [2, 2] };
check('2x2 pega pelo canto', GS.itemDoChaoAoAlcanceDoMonstro(st, m2, 10, 8)?.id === 'g4');
check('sem monstro não quebra', GS.itemDoChaoAoAlcanceDoMonstro(st, null, 9, 6) === null);

console.log('[2] fiação');
const fonte = fs.readFileSync(path.join(__dirname, '..', 'src', 'gameState.js'), 'utf8');
const servidor = fs.readFileSync(path.join(__dirname, '..', 'server.py'), 'utf8');
check('cliente e servidor falam mestre_pegar_item', fonte.includes("type: 'mestre_pegar_item'") && servidor.includes('t == "mestre_pegar_item"'));
const GAME = U.ler('game.js');
const clique = U.funcao(GAME, 'handleTileClick');
check('handleTileClick usa mestrePegarItem', /mestrePegarItem/.test(clique) && /itemDoChaoAoAlcanceDoMonstro/.test(clique));
console.log(`\n${PASS} passaram, ${FAIL} falharam`);
process.exit(FAIL ? 1 : 0);
