// Mesa do editor: o herói de teste que o Mestre joga por procuração precisa ter a lista de habilidades
// montada (a barra de ações a espelha). Antes o renderMyPanel saía cedo para o Mestre e o menu abria vazio.
// Roda da raiz: node tools/test_habilidades_heroi_mesa_cliente.js
'use strict';
const U = require('./js_teste_util');
const fs = require('fs');
let PASS = 0, FAIL = 0;
const check = (n, c) => { if (c) { PASS++; console.log('  ✅ ' + n); } else { FAIL++; console.log('  ❌ ' + n); } };
const SRC = fs.readFileSync(require('path').join(__dirname, '..', 'game.js'), 'utf8');

function ctxDe({ master, testHero, testMode = true }) {
  const els = {};
  const el = () => ({ style: {}, hidden: false, classList: { add() {}, remove() {} } });
  const hero = { id: 'h1', class_id: 'warrior', test_hero: testHero };
  const state = { test_mode: testMode, players: [hero] };
  return { state, ctx: {
    GS: { myPid: 'h1', isMyTurn: true, isMaster: () => master, canControlMonster: () => master },
    state, document: { getElementById: id => els[id] || (els[id] = el()) },
    $: id => els[id] || (els[id] = el()), els,
    _atualizarBotaoEncerrarTurno() {}, renderMasterPanel() {}, _avisoControleMonstro() {},
  } };
}

console.log('[1] _heroiDeProcuracaoEmFoco');
{
  const f = (o) => { const { state, ctx } = ctxDe(o); return U.executar(SRC, ['_heroiDeProcuracaoEmFoco'], ctx).api._heroiDeProcuracaoEmFoco(state); };
  check('Mestre com herói de teste em foco → sim', f({ master: true, testHero: true }) === true);
  check('Mestre sem herói de teste em foco → não', f({ master: true, testHero: false }) === false);
  check('jogador comum → não', f({ master: false, testHero: true }) === false);
  check('fora da mesa de teste → não', f({ master: true, testHero: true, testMode: false }) === false);
}

console.log('[2] o começo do renderMyPanel só sai cedo se o Mestre NÃO está com herói de procuração');
{
  const ini = SRC.indexOf('function renderMyPanel(state){');
  const fim = SRC.indexOf('const me = state.players.find', ini);
  const cabeca = SRC.slice(ini, fim).replace('function renderMyPanel(state){', '');
  const rodar = (o) => {
    const { state, ctx } = ctxDe(o);
    ctx._heroiDeProcuracaoEmFoco = U.executar(SRC, ['_heroiDeProcuracaoEmFoco'], ctx).api._heroiDeProcuracaoEmFoco;
    const fn = new Function(...Object.keys(ctx), 'state', cabeca + '; return "seguiu";');
    return fn(...Object.values(ctx), state);
  };
  check('Mestre com procuração segue e monta a lista do herói', rodar({ master: true, testHero: true }) === 'seguiu');
  check('Mestre sem herói em foco sai cedo (só painel do Mestre)', rodar({ master: true, testHero: false }) === undefined);
  check('jogador comum segue', rodar({ master: false, testHero: false }) === 'seguiu');
}
console.log(`\n${FAIL ? '❌ FALHOU' : '✅ OK'} (${PASS} ok, ${FAIL} falha)`);
process.exit(FAIL ? 1 : 0);
