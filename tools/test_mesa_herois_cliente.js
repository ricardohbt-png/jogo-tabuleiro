// Mesa do editor no cliente: o Mestre é reconhecido pela CONEXÃO, o foco vai ao herói de teste da vez
// e volta ao Mestre na vez do monstro, e o herói manual ganha a barra do jogador. Partida real intacta.
// Roda da raiz: node tools/test_mesa_herois_cliente.js
'use strict';
const fs = require('fs');
const path = require('path');
const U = require('./js_teste_util');
let PASS = 0, FAIL = 0;
const check = (n, c) => { if (c) { PASS++; console.log('  ✅ ' + n); } else { FAIL++; console.log('  ❌ ' + n); } };

let ws = null;
const enviados = [];
global.WebSocket = class {
  constructor() { this.readyState = 1; ws = this; setTimeout(() => this.onopen && this.onopen(), 0); }
  send(m) { enviados.push(JSON.parse(m)); }
  close() {}
};
global.window = {};
global.localStorage = { getItem: () => null, setItem: () => {}, removeItem: () => {} };
global.location = { search: '', protocol: 'http:', host: 'x' };
const GS = eval(fs.readFileSync(path.join(__dirname, '..', 'src', 'gameState.js'), 'utf8') + '; GS');
const SRC = U.ler('game.js');
const chega = (msg) => ws.onmessage({ data: JSON.stringify(msg) });
const espera = (ms) => new Promise(r => setTimeout(r, ms));

const heroi = (id, extra) => Object.assign({ id, name: id, class_id: 'warrior', test_hero: true, alive: true,
  connected: true, hp: 10, max_hp: 10, pos: [1, 1] }, extra || {});
const estado = (extra) => Object.assign({ type: 'game_state', phase: 'playing', test_mode: true, master_pid: 'M',
  tiles: [[1, 1], [1, 1]], players: [heroi('h1', { controlador: 'M' }), heroi('h2')], monsters: [],
  current_turn: null, test_combat: { active: true, round: 1, queue: [], index: 0 } }, extra || {});

(async () => {
  console.log('[1] mesa: foco e Mestre pela conexão');
  GS.connect('ws://x', 'Mestre de Teste', 'test', 'tok');
  await espera(5);
  chega(estado({ current_turn: null }));
  check('na vez do monstro o foco é o Mestre', GS.myPid === 'M' && GS.isMaster());
  chega(estado({ current_turn: 'h1' }));
  check('na vez do herói manual o foco vai a ele', GS.myPid === 'h1');
  check('com o foco no herói, isMaster continua verdadeiro', GS.isMaster());
  check('e é a vez do foco (isMyTurn)', GS.isMyTurn === true);
  enviados.length = 0;
  GS.endTurn();
  check('uma ação do herói sai com heroi = herói em foco (mesmo com um herói só)', enviados.some(m => m.type === 'end_turn' && m.heroi === 'h1'));
  chega(estado({ current_turn: null }));
  check('na vez seguinte de monstro o foco volta ao Mestre', GS.myPid === 'M' && GS.isMaster() && GS.isMyTurn === true);
  chega(estado({ current_turn: 'h2' }));
  check('herói em IA (sem controlador) não é meu herói', !GS.ehMeuHeroi('h2'));
  check('na vez do herói em IA o foco não vai a ele', GS.myPid !== 'h2');

  console.log('[2] partida real com Mestre: nada muda');
  GS.connect('ws://x', 'Mestre', 'join', 'SALA');
  await espera(5);
  chega({ type: 'game_start', pid: 'M' });
  chega({ type: 'game_state', phase: 'playing', master_pid: 'M', tiles: [[1, 1]], monsters: [],
          players: [{ id: 'p1', name: 'Ana', class_id: 'warrior', alive: true, connected: true, hp: 10, max_hp: 10, pos: [0, 0] }],
          current_turn: 'p1' });
  check('o Mestre continua Mestre', GS.isMaster());
  check('na vez de um jogador real o Mestre não ganha a vez', GS.isMyTurn === false && GS.myPid === 'M');
  check('o herói do jogador não é dele', !GS.ehMeuHeroi('p1'));

  console.log('[3] cartão e barra do herói na mesa');
  const rodar = (st, meus) => {
    const barra = [];
    const hud = { hidden: true, classList: { add() {}, remove() {} }, setAttribute() {}, replaceChildren() {}, querySelector() { return null; }, set innerHTML(v) {} };
    const R = U.executar(SRC, ['renderTurnHeroHud'], {
      $: () => hud,
      GS: { monstroDaBarraMestre: () => null, ehMeuHeroi: (id) => meus.includes(id) },
      _renderBarraAcoes: (s, h) => barra.push(h ? h.id : null),
      _renderServosFichas: () => {},
    });
    try { R.api.renderTurnHeroHud(st); } catch (e) { /* o resto do desenho usa o DOM real */ }
    return barra;
  };
  const st = estado({ current_turn: 'h1' });
  check('na mesa o herói manual da vez recebe a barra do jogador', rodar(st, ['h1']).includes('h1'));
  const st2 = estado({ current_turn: 'h2' });
  check('o herói em IA não recebe a barra', !rodar(st2, ['h1']).includes('h2'));

  console.log(`\n${FAIL ? '❌ FALHOU' : '✅ OK'} (${PASS} ok, ${FAIL} falha)`);
  process.exit(FAIL ? 1 : 0);
})();
