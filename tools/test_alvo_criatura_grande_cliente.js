// Criatura grande (2x2) como alvo — lado do cliente.
// Roda da raiz: node tools/test_alvo_criatura_grande_cliente.js
// Clicar em QUALQUER quadrado da criatura vale como atacá-la pela casa que o herói
// alcança; no 3D o modelo alto (criatura ou herói alvo do Mestre) vale pela casa dele
// e não pelo piso que aparece atrás.
'use strict';
const fs = require('fs');
const path = require('path');
const U = require('./js_teste_util');
const GAME = fs.readFileSync(path.join(__dirname, '..', 'game.js'), 'utf8').split('\r\n').join('\n');
let PASS = 0, FAIL = 0;
function check(nome, cond) { if (cond) { PASS++; console.log('  ✅ ' + nome); } else { FAIL++; console.log('  ❌ ' + nome); } }

// Ciclope 2x2 ancorado em (10,10): corpo = (10,10)(11,10)(10,11)(11,11).
const ciclope = { id: 'c', hp: 30, pos: [10, 10], size: [2, 2] };
const corpo = m => { const o = []; for (let dx = 0; dx < m.size[0]; dx++) for (let dy = 0; dy < m.size[1]; dy++) o.push([m.pos[0] + dx, m.pos[1] + dy]); return o; };
// Herói de espada em (9,10): só alcança as casas ortogonalmente coladas a ele.
const heroi = { id: 'h', pos: [9, 10], alive: true };
let atual = heroi;   // quem está agindo (o teste troca para simular um herói distante)
const alcanca = (x, y) => (Math.abs(x - atual.pos[0]) + Math.abs(y - atual.pos[1])) === 1;

function mundo(extra = {}) {
  const enviados = [];
  const GS = {
    me: heroi, myPid: 'h', isMyTurn: true,
    gameState: { players: [heroi], monsters: [ciclope], animados_turn: null },
    monsterTiles: corpo,
    resolveTileClick: (x, y) => corpo(ciclope).some(([a, b]) => a === x && b === y) && alcanca(x, y)
      ? { type: 'attack', targetId: 'c', targetPos: [x, y] } : null,
    canControlMonster: () => false,
  };
  const ctx = Object.assign({
    GS, window: { _modoAtaqueMira: { kind: 'ataque' } },
    _masterMonsterAtTileClient: (st, x, y) => corpo(ciclope).some(([a, b]) => a === x && b === y) ? ciclope : null,
    sendAttack: (id, pos) => enviados.push([id, pos]),
    _aimEnd: () => {}, _aimSetHover: () => {}, _aimSetStatus: () => {}, toast: () => {},
    t: k => k,
  }, extra);
  return { ctx, enviados };
}
const FN = ['_casaDeAtaqueDoMonstro', '_clickTileAtaque', '_aimHoverAttack'];

console.log('\n[1] _casaDeAtaqueDoMonstro: a casa do corpo que o herói alcança');
{
  const { ctx } = mundo();
  const { api } = U.executar(GAME, FN, ctx);
  const r = api._casaDeAtaqueDoMonstro(ciclope, heroi);
  check('devolve a casa colada ao herói', r && r.pos[0] === 10 && r.pos[1] === 10);
  const longe = { id: 'h2', pos: [5, 5], alive: true };
  atual = longe;
  check('sem casa alcançável devolve null', api._casaDeAtaqueDoMonstro(ciclope, longe) === null);
  atual = heroi;
}

console.log('\n[2] clicar num quadrado do fundo ataca pela casa alcançável');
{
  const { ctx, enviados } = mundo();
  const { api } = U.executar(GAME, FN, ctx);
  api._clickTileAtaque(11, 11);                 // canto oposto, fora do alcance da espada
  check('o ataque sai (não recusa por "fora de alcance")', enviados.length === 1);
  check('vai para a criatura certa', enviados[0] && enviados[0][0] === 'c');
  check('pela casa que o herói alcança', enviados[0] && enviados[0][1][0] === 10 && enviados[0][1][1] === 10);
}

console.log('\n[3] clicar fora da criatura continua recusando');
{
  const { ctx, enviados } = mundo();
  const { api } = U.executar(GAME, FN, ctx);
  api._clickTileAtaque(3, 3);
  check('nada é enviado', enviados.length === 0);
}

console.log('\n[4] hover do quadrado do fundo é válido');
{
  const marcas = [];
  const { ctx } = mundo({ _aimSetHover: (x, y, estado) => marcas.push(estado) });
  const { api } = U.executar(GAME, FN, ctx);
  api._aimHoverAttack(11, 11);
  check('destaque verde', marcas[0] === 'valid');
}

console.log('\n[5] fiação do 3D');
{
  const clique = GAME.slice(GAME.indexOf('function on3DClick('));
  const aim = clique.slice(clique.indexOf('if(window._modoAtaqueMira){'));
  const blocoAim = aim.slice(0, aim.indexOf('return;'));
  check('mira de ataque 3D consulta o monstro sob o ponteiro', /get3DMonsterAtPointer\(e\)/.test(blocoAim));
  const mest = clique.slice(clique.indexOf('if(window._modoMestreMira){'));
  const blocoMestre = mest.slice(0, mest.indexOf('return;'));
  check('mira do Mestre 3D consulta o herói sob o ponteiro', /get3DHeroAtPointer\(e\)/.test(blocoMestre));
  check('clique normal do Mestre usa o herói sob o ponteiro na partida real',
    /canControlMonster\?\.\(\) && !GS\.gameState\?\.test_mode\)\{\s*const heroiAlvo = get3DHeroAtPointer\(e\)/.test(clique));
  const mov = GAME.slice(GAME.indexOf('function on3DMouseMove('));
  check('hover da mira segue o corpo do modelo', /get3DHeroAtPointer\(e\)/.test(GAME.slice(GAME.indexOf("function _tileDaMira3D("))));
}

console.log(`\n${PASS} ok, ${FAIL} falhas`);
process.exit(FAIL ? 1 : 0);
