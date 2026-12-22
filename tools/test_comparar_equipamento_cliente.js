'use strict';
// GS.compararEquipamento: o tooltip da bolsa compara a instância real com o equipado.
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const root = path.join(__dirname, '..');
const context = {
  window: { LANG_STRINGS: {} },
  WebSocket: class { constructor(){ this.readyState = 1; } send(){} close(){} },
  localStorage: { getItem: () => null, setItem: () => {}, removeItem: () => {} },
  location: { search: '', protocol: 'http:', host: 'x' },
  setTimeout: () => 0, clearTimeout: () => {},
};
vm.createContext(context);
vm.runInContext(fs.readFileSync(path.join(root, 'src/gameState.js'), 'utf8') + '\nthis.api=GS;', context);
const GS = context.api;
let falhas = 0;
function check(label, actual, expected){
  const ok = JSON.stringify(actual) === JSON.stringify(expected);
  console.log(`${ok ? 'OK ' : 'FALHOU'} ${label}${ok ? '' : ` -> ${JSON.stringify(actual)} (esperado ${JSON.stringify(expected)})`}`);
  if(!ok) falhas++;
}
const resumo = rows => rows.map(r => `${r.key}:${r.oldDisplay}>${r.newDisplay}:${r.arrow}`);

// Armadura: CA maior é "up"
check('armadura melhor', resumo(GS.compararEquipamento({ ac_bonus: 5 }, { ac_bonus: 4 })), ['ca:+4>+5:up']);
// Bônus mágico da instância entra na conta (o catálogo não via isso)
check('arma mágica +1 pesa no dano e no acerto',
  resumo(GS.compararEquipamento({ die: '1d6', dmg_bonus: 1, atk_bonus: 1 }, { die: '1d6' })),
  ['dano:3.5>4.5:up', 'acerto:—>+1:up']);
// Escudo: CA e redução de dano
check('escudo', resumo(GS.compararEquipamento({ ac_bonus: 2, damage_reduction: 2 }, { ac_bonus: 1, damage_reduction: 1 })),
  ['ca:+1>+2:up', 'reducao:+1>+2:up']);
// Anel com efeito principal + bônus extra; o mais fraco aparece como "down"
check('anel com bonuses[]',
  resumo(GS.compararEquipamento({ effect: 'dex', value: 2, bonuses: [{ effect: 'str_', value: 2 }] }, { effect: 'dex', value: 4 })),
  ['str_:—>+2:up', 'dex:+4>+2:down']);
check('talismã compara atributo e CA',
  resumo(GS.compararEquipamento({ effect: 'str_', value: 1, bonuses: [{ effect: 'def_', value: 1 }] }, null)),
  ['ca:—>+1:up', 'str_:—>+1:up']);
// def_ e atk_bonus vindos de effect contam como CA e acerto
check('def_ vira CA', resumo(GS.compararEquipamento({ effect: 'def_', value: 1 }, null)), ['ca:—>+1:up']);
// Espaço vazio: tudo do item novo aparece
check('contra espaço vazio', resumo(GS.compararEquipamento({ ac_bonus: 3, effect: 'vision', value: 1 }, null)), ['ca:—>+3:up', 'vision:—>+1:up']);
// Iguais: nenhuma linha
check('iguais não geram linha', GS.compararEquipamento({ ac_bonus: 3 }, { ac_bonus: 3 }), []);
// Efeito desconhecido é ignorado
check('efeito desconhecido', GS.compararEquipamento({ effect: 'cura_misteriosa', value: 9 }, null), []);
check('slots de controle do manto', resumo(GS.compararEquipamento({ bonuses: [{ effect: 'reviver_slots', value: 2 }] }, null)), ['reviver_slots:—>+2:up']);
check('desconto da manutenção do manto', resumo(GS.compararEquipamento({ bonuses: [{ effect: 'undead_upkeep_discount', value: 1 }] }, null)), ['undead_upkeep_discount:—>+1:up']);
// Item nulo não quebra
check('sem item novo', GS.compararEquipamento(null, { ac_bonus: 2 }).map(r => r.key), ['ca']);
process.exit(falhas ? 1 : 0);
