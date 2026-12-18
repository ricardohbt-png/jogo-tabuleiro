'use strict';
// GS.raridadeDoItem: o texto "Raridade: X" da descrição manda; sem ele, o preço define a faixa.
const fs = require('fs'), path = require('path'), vm = require('vm');
const context = {
  window: { LANG_STRINGS: {} },
  WebSocket: class { constructor(){ this.readyState = 1; } send(){} close(){} },
  localStorage: { getItem: () => null, setItem: () => {}, removeItem: () => {} },
  location: { search: '', protocol: 'http:', host: 'x' },
  setTimeout: () => 0, clearTimeout: () => {},
};
vm.createContext(context);
vm.runInContext(fs.readFileSync(path.join(__dirname, '..', 'src/gameState.js'), 'utf8') + '\nthis.api=GS;', context);
const GS = context.api;
let falhas = 0;
function check(label, actual, expected){
  const ok = actual === expected;
  console.log(`${ok ? 'OK ' : 'FALHOU'} ${label}${ok ? '' : ` -> ${actual} (esperado ${expected})`}`);
  if(!ok) falhas++;
}
const d = txt => ({ price: 10, descricao: txt });
check('texto: Rara', GS.raridadeDoItem(d('Raridade: Rara. Machadinha.')), 'rara');
check('texto: Muito rara', GS.raridadeDoItem(d('Raridade: Muito rara. Arma.')), 'muito_rara');
check('texto: Lendária', GS.raridadeDoItem(d('Raridade: Lendária. Machado.')), 'lendaria');
check('texto: Incomum não vira comum', GS.raridadeDoItem(d('Raridade: Incomum. Espada.')), 'incomum');
check('texto: Comum', GS.raridadeDoItem(d('Raridade: Comum. Item.')), 'comum');
check('texto em inglês', GS.raridadeDoItem({ description: 'Rarity: Very rare. Axe.' }), 'muito_rara');
check('o texto vence o preço', GS.raridadeDoItem({ price: 5000, descricao: 'Raridade: Incomum. X.' }), 'incomum');
check('preço 3 = comum', GS.raridadeDoItem({ price: 3 }), 'comum');
check('preço 40 = incomum', GS.raridadeDoItem({ price: 40 }), 'incomum');
check('preço 200 = rara', GS.raridadeDoItem({ buy_price: 200 }), 'rara');
check('preço 800 = muito rara', GS.raridadeDoItem({ preco: 800 }), 'muito_rara');
check('preço 3000 = lendária', GS.raridadeDoItem({ price: 3000 }), 'lendaria');
check('sem preço nem texto = nenhuma', GS.raridadeDoItem({ id: 'x' }), null);
check('item nulo', GS.raridadeDoItem(null), null);
process.exit(falhas ? 1 : 0);
