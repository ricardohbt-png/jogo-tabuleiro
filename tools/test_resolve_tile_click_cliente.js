// resolveTileClick não pode lançar exceção: um identificador fora de lugar (monstroNaCasa) fazia
// TODO clique no tabuleiro falhar em silêncio e o herói parava de andar.
// Roda da raiz: node tools/test_resolve_tile_click_cliente.js
'use strict';
const fs = require('fs');
const path = require('path');
let PASS = 0, FAIL = 0;
const check = (n, c) => { if (c) { PASS++; console.log('  ✅ ' + n); } else { FAIL++; console.log('  ❌ ' + n); } };
global.WebSocket = class { constructor() { this.readyState = 1; this.OPEN = 1; } send() {} close() {} };
global.window = {};
global.localStorage = { getItem: () => null, setItem: () => {}, removeItem: () => {} };
global.location = { search: '', protocol: 'http:', host: 'x' };
global.setTimeout = () => 0; global.clearTimeout = () => {};
const FONTE = process.env.GS_FONTE_TESTE || fs.readFileSync(path.join(__dirname, '..', 'src', 'gameState.js'), 'utf8');
const GS = eval(FONTE + '; GS');

const W = 8, H = 8;
const tiles = Array.from({ length: H }, () => Array(W).fill(1));
const estado = {
  master_pid: 'h1', phase: 'playing', tiles, rooms: [], explored: [], materiais: {}, decorations: [], armadilhas: [],
  current_turn: 'h1', round: 1, monsters: [{ id: 'm1', type: 'goblin', hp: 5, max_hp: 5, pos: [5, 3] }],
  players: [{ id: 'h1', class_id: 'warrior', alive: true, pos: [2, 3], moves_left: 6, hp: 10, max_hp: 10,
    action_done: false, weapon: { die: '1d6' } }],
};
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) estado.explored.push([x, y]);

console.log('[1] clicar numa casa livre e numa casa com monstro não lança exceção');
let erro = null, livre, monstro;
try {
  GS.injectPreviewState({ type: 'game_state', ...estado });
  livre = GS.resolveTileClick(3, 3);
  monstro = GS.resolveTileClick(5, 3);
} catch (e) { erro = e; }
check('sem exceção (' + (erro ? erro.message : 'ok') + ')', !erro);
check('casa livre vira movimento', !!livre && livre.type === 'move');
check('casa com monstro vira ataque (ou aproximação), não nulo', !!monstro);
console.log(`\n${FAIL ? '❌ FALHOU' : '✅ OK'} (${PASS} ok, ${FAIL} falha)`);
process.exit(FAIL ? 1 : 0);
