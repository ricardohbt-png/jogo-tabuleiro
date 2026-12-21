// Escudo direcional no cliente: as parcelas "escudo (flanco/costas)" aparecem na
// conta do dado, em pt e en. A regra em si mora no servidor (tools/test_escudo_direcional.py).
// Roda da raiz: node tools/test_escudo_direcional_cliente.js
'use strict';
const fs = require('fs'), path = require('path');
let PASS = 0, FAIL = 0;
const check = (n, c) => { if (c) { PASS++; console.log('  ✅ ' + n); } else { FAIL++; console.log('  ❌ ' + n); } };
global.WebSocket = class { constructor() { this.readyState = 1; } send() {} close() {} };
global.localStorage = { getItem: () => null, setItem: () => {}, removeItem: () => {} };
global.location = { search: '', protocol: 'http:', host: 'x' };
global.setTimeout = () => 0; global.clearTimeout = () => {};
const raiz = path.join(__dirname, '..');
global.window = {};
const GS = eval(fs.readFileSync(path.join(raiz, 'src', 'gameState.js'), 'utf8') + '; GS');
global.window = { LANG_STRINGS: {} };
eval(fs.readFileSync(path.join(raiz, 'src', 'lang', 'interface.js'), 'utf8'));
const DIC = global.window.LANG_STRINGS;
const tradutor = lang => (chave, params) => {
  const e = DIC[chave]; if (!e) return chave;
  let s = e[lang] || e.pt;
  for (const [k, v] of Object.entries(params || {})) s = s.split('{' + k + '}').join(String(v));
  return s;
};

console.log('\n[1] a conta do dado mostra a perda do escudo');
for (const [id, valor, pt, en] of [['escudo_flanco', -1, 'escudo (flanco) −1', 'shield (flank) −1'],
                                   ['escudo_costas', -2, 'escudo (costas) −2', 'shield (back) −2']]) {
  const msg = { partes: [{ id: 'base', valor: 4 }], ca: 12, ca_base: 14, partes_ca: [{ id, valor }] };
  GS.setTranslator(tradutor('pt'));
  check(`${id} em português`, GS.contaAtaque(msg).ca === `CA 12 (14 · ${pt})`);
  GS.setTranslator(tradutor('en'));
  check(`${id} em inglês`, GS.contaAtaque(msg).ca === `AC 12 (14 · ${en})`);
}
console.log(`\n${PASS} ok, ${FAIL} falhas`);
process.exit(FAIL ? 1 : 0);
