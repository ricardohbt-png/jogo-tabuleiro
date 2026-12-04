// Controle temporário de herói: o herói comandado ataca aliados pelo clique e o dono vê a faixa "sob comando".
// Roda da raiz: node tools/test_controle_heroi_cliente.js
'use strict';
const fs = require('fs');
const vm = require('vm');
const U = require('./js_teste_util');

const src = fs.readFileSync('src/gameState.js', 'utf8');
const sandbox = { window: {}, console, WebSocket: function () {},
  localStorage: { getItem: () => null, setItem: () => {}, removeItem: () => {} },
  setTimeout, clearTimeout, setInterval, clearInterval };
sandbox.globalThis = sandbox;
vm.createContext(sandbox);
vm.runInContext(src + '\n;globalThis.__GS = GS;', sandbox);
const GS = sandbox.__GS;
let PASS = 0, FAIL = 0;
const check = (n, c, extra) => { if (c) { PASS++; console.log('  ✅ ' + n); } else { FAIL++; console.log('  ❌ ' + n + (extra ? '\n     ' + extra : '')); } };

const piso = Array.from({ length: 12 }, () => Array(12).fill(1));
function estado(extra = {}, marca = { ativo: true, modo: 'mestre', por: 'h' }) {
  GS.injectPreviewState({
    type: 'game_state', phase: 'playing', master_pid: 'p0', current_turn: 'p0',
    tiles: piso, explored: [], chests: [], monsters: [],
    players: [
      { id: 'p0', alive: true, class_id: 'warrior', pos: [5, 5], weapon: { id: 'sword' }, action_done: false,
        controle_inimigo: marca, ...extra },
      { id: 'p1', alive: true, class_id: 'mage', pos: [6, 5] },
      { id: 'p2', alive: true, class_id: 'rogue', pos: [9, 5] },
      { id: 'p3', alive: false, class_id: 'cleric', pos: [5, 6] }],
  });
}

console.log('[1] clicar num aliado ao alcance ataca');
estado();
let r = GS.resolveTileClick(6, 5);
check('aliado adjacente vira ataque', r && r.type === 'attack' && r.targetId === 'p1', JSON.stringify(r));
r = GS.resolveTileClick(9, 5);
check('aliado fora do alcance não ataca', !r || r.type !== 'attack', JSON.stringify(r));
r = GS.resolveTileClick(5, 6);
check('aliado morto não é alvo', !r || r.type !== 'attack', JSON.stringify(r));
estado({ action_done: true });
r = GS.resolveTileClick(6, 5);
check('sem ação principal não ataca', !r || r.type !== 'attack', JSON.stringify(r));
estado({}, null);
r = GS.resolveTileClick(6, 5);
check('sem controle inimigo nada muda (não é ataque)', !r || r.type !== 'attack', JSON.stringify(r));

console.log('[2] funções puras');
estado();
const st = GS.gameState;
check('heroiSobMeuControle: Mestre vê o herói comandado', GS.heroiSobMeuControle(st)?.id === 'p0');
check('heroiSobComando: o dono vê a faixa', GS.heroiSobComando(st, 'p0') === true);
check('heroiSobComando: outro jogador não', GS.heroiSobComando(st, 'p1') === false);
estado({}, { ativo: false, modo: null, por: 'h' });
check('marca pendente (vez ainda não abriu) não conta', GS.heroiSobMeuControle(GS.gameState) === null && GS.heroiSobComando(GS.gameState, 'p0') === false);

console.log('[3] fiação em game.js');
const GAME = U.ler('game.js');
check('_heroiDeProcuracaoEmFoco reconhece o herói comandado', /controle_inimigo/.test(U.funcao(GAME, '_heroiDeProcuracaoEmFoco')));
check('handleTileClick deixa o Mestre jogar o herói comandado', /_heroiDeProcuracaoEmFoco/.test(U.funcao(GAME, 'handleTileClick')));
console.log(`\n${PASS} passaram, ${FAIL} falharam`);
process.exit(FAIL ? 1 : 0);
