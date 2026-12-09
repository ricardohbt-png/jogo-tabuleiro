// Mestre: itens do monstro — o cliente só oferece o que o servidor sabe aplicar (MONSTRO_EFEITOS_ITEM).
// Roda da raiz: node tools/test_mestre_itens_cliente.js
'use strict';
const fs = require('fs');
const path = require('path');
let PASS = 0, FAIL = 0;
const check = (n, c) => { if (c) { PASS++; console.log('  ✅ ' + n); } else { FAIL++; console.log('  ❌ ' + n); } };
global.WebSocket = class { constructor() { this.readyState = 1; } send() {} close() {} };
global.window = {};
global.localStorage = { getItem: () => null, setItem: () => {}, removeItem: () => {} };
global.location = { search: '', protocol: 'http:', host: 'x' };
global.setTimeout = () => 0; global.clearTimeout = () => {};
const GS = eval(fs.readFileSync(path.join(__dirname, '..', 'src', 'gameState.js'), 'utf8') + '; GS');

console.log('[1] efeitos que o servidor aplica no monstro');
for (const e of ['heal', 'regeneration', 'atk_bonus', 'antidote', 'coat_poison', 'veil_shadow', 'invisibility',
  'darkness_mantle', 'arcane_barrier_potion', 'elemental_resistance_potion', 'throwable', 'scroll',
  'strength_potion', 'dexterity_potion', 'constitution_potion', 'intelligence_potion',
  'archery_potion', 'ranged_range_potion', 'flight_potion', 'speed'])
  check(e + ' é utilizável', GS.efeitoItemMonstroUsavel(e) === true);
for (const e of ['food', 'wine', 'ration', 'meal_survival'])
  check(e + ' NÃO é utilizável', GS.efeitoItemMonstroUsavel(e) === false);

console.log('[2] acoesDoMonstro marca item sem efeito como indisponível');
const m = { id: 'm1', hp: 5, equipment_consumables: [
  { id: 'pocao_invisibilidade', effect: 'invisibility', name: 'Inv' },
  { id: 'comida_x', effect: 'food', name: 'Comida' }] };
const a = GS.acoesDoMonstro(m, { mid: 'm1', acao: false, bonus: false }, { round: 1 }, {});
check('invisibilidade em itens', a.itens.some(e => e.id === 'pocao_invisibilidade' && e.pode));
check('comida em indisponíveis', a.indisponiveis.some(e => e.id === 'comida_x'));
console.log('[3] venenoAlvosMonstro: um cartão por ataque com dado');
const mv = { attacks: [
  { name: 'Espada', damage: '1d8' },
  { name: 'Adaga', damage_dice: '1d4', poison_slots: [{ id: 'x', cargas: 3 }] },
  { name: 'Rugido' }] };
const alvos = GS.venenoAlvosMonstro(mv);
check('2 cartões (Rugido sem dado fica fora)', alvos.length === 2);
check('Espada livre', alvos[0].attackIndex === 0 && !alvos[0].bloqueado);
check('Adaga bloqueada com motivo', alvos[1].attackIndex === 1 && alvos[1].bloqueado && !!alvos[1].motivo);
check('sem ataque elegível = lista vazia', GS.venenoAlvosMonstro({ attacks: [{ name: 'R' }] }).length === 0);
check('monstro sem attacks não quebra', GS.venenoAlvosMonstro({}).length === 0);
console.log(`\n${PASS} passaram, ${FAIL} falharam`);
process.exit(FAIL ? 1 : 0);
