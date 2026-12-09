// Aba "Itens" do Mestre na partida real: catálogo por mensagem privada, categorias e envio do item.
const fs = require('fs'), vm = require('vm');
let bad = 0, ok = 0;
const check = (nome, c) => { if (c) { ok++; console.log('  ✅', nome); } else { bad++; console.log('  ❌', nome); } };
const js = fs.readFileSync('game.js', 'utf8'), css = fs.readFileSync('game.css', 'utf8');
const gsSrc = fs.readFileSync('src/gameState.js', 'utf8');

console.log('[1] catálogo vindo do prêmio serve ao seletor');
const sandbox = { window: {}, console, setTimeout, clearTimeout, localStorage: { getItem: () => null, setItem() {} } };
sandbox.globalThis = sandbox; vm.createContext(sandbox);
vm.runInContext(gsSrc + '\n;globalThis.__GS = GS;', sandbox);
const GS = sandbox.__GS;
const cat = [{ id: 'sword', name: 'Espada Curta', t: 'e', c: 'arma', m: 0 }, { id: 'escudo_g', name: 'Escudo Grande', t: 'e', c: 'escudo', m: 0 },
  { id: 'health_potion_small', name: 'Poção', t: 'c', c: 'consumivel', m: 0 }];
check('cenaItens aceita o catálogo do prêmio', GS.cenaItens({ cena_catalogo: { itens: cat } }, '', 'escudo').map(i => i.id).join() === 'escudo_g');

console.log('[2] fiação');
check('aba Itens existe e só fora da mesa do editor', /data-aba="itens"/.test(js) && /!state\.test_mode[^\n]*data-aba="itens"|data-aba="itens"[^\n]*!state\.test_mode|aba === 'itens' && !state\.test_mode|!state\.test_mode && aba === 'itens'/.test(js));
check('aba usa o catálogo do prêmio (mensagem privada ao Mestre)', /_mpAbaItens/.test(js) && /window\._premioCat/.test(js) && /GS\.mestrePremioCatalogo\(\)/.test(js));
check('catálogo chegando redesenha a aba Itens', /premioCatalogo'[\s\S]{0,200}_masterTab === 'itens'/.test(js));
check('seletor compartilhado com a aba Cena', /function _mpSeletorItens/.test(js) && (js.match(/_mpSeletorItens\(/g) || []).length >= 3);
check('envia pelo mesmo caminho da Cena', /GS\.mestreCenaDarItem/.test(js));

console.log(bad ? `❌ ${bad} falha(s)` : `✅ OK (${ok} ok, 0 falha)`);
process.exit(bad ? 1 : 0);
