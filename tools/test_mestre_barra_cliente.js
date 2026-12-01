// Mestre: barra de ações e cartão do monstro da vez (modelo, atalhos, acionamento) — comportamento, não forma.
// Roda da raiz: node tools/test_mestre_barra_cliente.js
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
const SRC = U.ler('game.js');

const goblin = (extra = {}) => Object.assign({
  id: 'g1', type: 'goblin', hp: 7, max_hp: 7, control_mode: 'manual',
  attacks: [{ name: 'Espada', atk_bonus: 4, range: 0 }, { name: 'Arco', atk_bonus: 3, range: 4 }],
  special_abilities: [
    { id: 'mira_certeira', name: 'Mira Certeira', action_type: 'acao', source: 'heroi', source_id: 'mira_certeira' },
    { id: 'passiva_x', name: 'Passiva', action_type: 'passiva' },
  ],
  equipment_consumables: [{ id: 'health_potion_small', name: 'Poção', effect: 'heal' }],
}, extra);
const mmBase = (extra = {}) => Object.assign({ mid: 'g1', moves_left: 6, moves_max: 6, acao: null, bonus: false, restante: 50, attack_charges: { 0: 1, 1: 1 } }, extra);
const estadoDe = (m, mm, extra = {}) => Object.assign({ test_mode: true, round: 1, monsters: [m], master_manual: mm }, extra);

// ── [1] monstroDaBarraMestre ────────────────────────────────────────────────
console.log('[1] quem a barra mostra');
const comMestre = (st) => { GS.injectPreviewState(Object.assign({ type: 'game_state', master_pid: 'M', tiles: [[0]], players: [], monsters: [] }, st)); return GS.gameState; };
{
  let st = comMestre(estadoDe(goblin(), mmBase(), { master_pid: 'M' }));
  check('mestre + janela → o monstro', GS.monstroDaBarraMestre(st)?.id === 'g1');
  st = comMestre(estadoDe(goblin(), null, { master_pid: 'M' }));
  check('sem janela → null', GS.monstroDaBarraMestre(st) === null);
  st = comMestre(estadoDe(goblin({ hp: 0 }), mmBase(), { master_pid: 'M' }));
  check('monstro morto → null', GS.monstroDaBarraMestre(st) === null);
  st = comMestre(estadoDe(goblin(), mmBase(), { master_pid: 'M', command_control: mmBase() }));
  delete st.master_manual;
  check('só Comando (command_control) → null', GS.monstroDaBarraMestre(st) === null);
  st = comMestre(estadoDe(goblin(), mmBase(), { master_pid: null }));
  check('não sou o mestre → null', GS.monstroDaBarraMestre(st) === null);
}

// ── [2] modelo dos menus ────────────────────────────────────────────────────
console.log('[2] modelo: pode primeiro, indisponíveis no fim com o motivo');
const ctx = { GS, _esc: s => s, t: (k, p) => k + (p ? JSON.stringify(p) : ''), toast: () => {}, window: {}, document: {} };
const R = U.executar(SRC, ['_barraMestreModelo', '_barraMestreNome', '_barraMestreMotivo', '_barraMestreAcionar', '_barraMestreAtalho'], ctx);
const api = R.api;
{
  const m = goblin(), mm = mmBase();
  const mod = api._barraMestreModelo(estadoDe(m, mm), m, mm);
  check('Ações: ataques e habilidade ativável habilitados', mod.acoes.pode.map(e => e.id).join() === 'ataque:0,ataque:1,mira_certeira');
  check('Itens: poção habilitada', mod.itens.pode.length === 1 && mod.itens.pode[0].id === 'health_potion_small');
  const gasto = api._barraMestreModelo(estadoDe(m, mmBase({ acao: 'ataque' })), m, mmBase({ acao: 'ataque' }));
  check('ação principal gasta: habilidade vai a indisponíveis com o motivo', gasto.acoes.ind.some(e => e.id === 'mira_certeira' && e.motivo === 'ui.mestre.acao_gasta'));
  check('indisponível nunca precede o habilitado', gasto.acoes.pode.every(e => e.pode) && gasto.acoes.ind.every(e => !e.pode));
  const semNada = goblin({ attacks: [], atk_bonus: null, special_abilities: [{ id: 'p', action_type: 'passiva' }], equipment_consumables: [] });
  const vazio = api._barraMestreModelo(estadoDe(semNada, mm), semNada, mm);
  check('monstro sem nada usável: os dois menus ficam sem entradas habilitadas', vazio.acoes.pode.length === 0 && vazio.itens.pode.length === 0);
}

// ── [3] acionar chama os mesmos caminhos do painel ──────────────────────────
console.log('[3] clique: mesmos caminhos');
{
  const m = goblin(), mm = mmBase();
  const mod = api._barraMestreModelo(estadoDe(m, mm), m, mm);
  R.chamadas.length = 0;
  api._barraMestreAcionar(mod.acoes.pode[1], m);
  const mira = R.chamadas.find(c => c.nome === '_iniciarMiraMestre');
  check('ataque arma a mira (kind attack, ataque certo)', !!mira && mira.args[0].kind === 'attack' && mira.args[0].attackIndex === 1 && mira.args[0].caster === m);
  R.chamadas.length = 0;
  api._barraMestreAcionar(mod.acoes.pode[2], m);
  const hab = R.chamadas.find(c => c.nome === '_mestreAtivarHabilidade');
  check('habilidade chama _mestreAtivarHabilidade(m, id)', !!hab && hab.args[0] === m && hab.args[1] === 'mira_certeira');
  R.chamadas.length = 0;
  api._barraMestreAcionar(mod.itens.pode[0], m);
  const it = R.chamadas.find(c => c.nome === '_mestreUsarItemFicha');
  check('item chama _mestreUsarItemFicha(m, id)', !!it && it.args[0] === m && it.args[1] === 'health_potion_small');
}

// ── [4] atalhos ─────────────────────────────────────────────────────────────
console.log('[4] atalhos 1–9');
{
  const m = goblin({ attacks: [{ name: 'Golpe', atk_bonus: 2, range: 0 }, { name: 'Golpe', atk_bonus: 2, range: 0 }] }), mm = mmBase();
  const mod = api._barraMestreModelo(estadoDe(m, mm), m, mm);
  R.chamadas.length = 0;
  const ok = api._barraMestreAtalho(2, 'acoes', mod, m);
  const mira = R.chamadas.find(c => c.nome === '_iniciarMiraMestre');
  check('nomes repetidos não se confundem: 2 aponta o 2º ataque', ok && mira && mira.args[0].attackIndex === 1);
  check('número além das entradas habilitadas não faz nada', api._barraMestreAtalho(9, 'acoes', mod, m) === false);
  const gasto = api._barraMestreModelo(estadoDe(m, mmBase({ acao: 'ataque' })), m, mmBase({ acao: 'ataque' }));
  R.chamadas.length = 0;
  check('entrada indisponível não é atingida pelo atalho', api._barraMestreAtalho(3, 'acoes', gasto, m) === false || !R.chamadas.some(c => c.nome === '_mestreAtivarHabilidade'));
}

console.log(`\n${FAIL ? '❌ FALHOU' : '✅ OK'} (${PASS} ok, ${FAIL} falha)`);
process.exit(FAIL ? 1 : 0);
