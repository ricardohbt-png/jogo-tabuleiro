// A conta do dado no cliente: GS.contaAtaque monta o texto das parcelas; a
// prévia do tooltip e o dado do ataque o mostram. Roda da raiz:
//   node tools/test_conta_do_dado_cliente.js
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
const raiz = path.join(__dirname, '..');
const GS = eval(fs.readFileSync(path.join(raiz, 'src', 'gameState.js'), 'utf8') + '; GS');

// Dicionário real: pt e en.
global.window = { LANG_STRINGS: {} };
eval(fs.readFileSync(path.join(raiz, 'src', 'lang', 'interface.js'), 'utf8'));
const DIC = global.window.LANG_STRINGS;
const tradutor = lang => (chave, params) => {
  const e = DIC[chave]; if (!e) return chave;
  let s = e[lang] || e.pt;
  for (const [k, v] of Object.entries(params || {})) s = s.split('{' + k + '}').join(String(v));
  return s;
};

const msg = {
  partes: [{ id: 'base', valor: 4 }, { id: 'costas', valor: 2 }, { id: 'cancao', valor: 1 }, { id: 'fome_sede', valor: -1 }],
  ca: 15, ca_base: 13, partes_ca: [{ id: 'cobertura', valor: 2 }],
};

console.log('\n[1] GS.contaAtaque monta o texto das parcelas');
GS.setTranslator(tradutor('pt'));
let c = GS.contaAtaque(msg);
check('acerto com nome e sinal de cada parcela',
  c && c.acerto === 'base +4 · costas +2 · Canção +1 · fome/sede −1');
check('CA com base e parcelas', c && c.ca === 'CA 15 (13 · cobertura +2)');
check('valor da CA à parte', c && c.caValor === 15);
check('CA sem parcelas fica só o número',
  GS.contaAtaque({ ...msg, partes_ca: [] }).ca === 'CA 15');
check('sem conta na mensagem: nada', GS.contaAtaque({ value: 12, modifier: 3 }) === null && GS.contaAtaque(null) === null);
GS.setTranslator(tradutor('en'));
c = GS.contaAtaque(msg);
check('em inglês', c.acerto === 'base +4 · back +2 · Song +1 · hunger/thirst −1' && c.ca === 'AC 15 (13 · cover +2)');

console.log('\n[2] Toda parcela que o servidor pode mandar tem nome em pt e en');
const srv = fs.readFileSync(path.join(raiz, 'server.py'), 'utf8');
const ids = new Set([...srv.matchAll(/_parte\(partes_(?:acerto|ca), "([a-z_]+)"/g)].map(m => m[1]));
ids.add('flash'); ids.add('outros'); ids.add('ca');
check(`o servidor declara parcelas (${ids.size})`, ids.size > 20);
const faltam = [...ids].filter(id => !(DIC['ui.conta.' + id] && DIC['ui.conta.' + id].pt && DIC['ui.conta.' + id].en));
check('todas com tradução' + (faltam.length ? ': faltam ' + faltam.join(', ') : ''), faltam.length === 0);

console.log('\n[3] O dado e a prévia mostram a conta');
const GAME = U.ler('game.js');
const t = tradutor('pt');
const formula = U.executar(GAME, ['_diceFormula'], { t }).api._diceFormula;
check('fórmula do dado termina em "contra CA"',
  formula({ value: 12, modifier: 6, total: 18, ca: 15 }, 'd20') === 'd20 12 + 6 = 18 contra CA 15');
check('dado sem CA fica como antes', formula({ value: 12, modifier: 6, total: 18 }, 'd20') === 'd20 12 + 6 = 18');
const meta = U.executar(GAME, ['_diceRollMeta', '_diceFormula'], { t, GS }).api._diceRollMeta;
GS.setTranslator(tradutor('pt'));
check('o metadado do dado leva a linha das parcelas',
  meta({ value: 12, modifier: 6, total: 18, ...msg }, 'd20', 'Ataque', {}).conta === 'base +4 · costas +2 · Canção +1 · fome/sede −1');
check('dado sem conta não leva linha', meta({ value: 3 }, 'd6', 'Dano', {}).conta === '');
check('o dado 2D e o 3D desenham a linha',
  U.chamadas(U.funcao(GAME, '_drawDie2D')).includes('_desenharContaDado')
  && /_desenharContaDado/.test(GAME.slice(GAME.indexOf('const context = obj.meta?.context'))));
const previa = U.executar(GAME, ['_htmlContaPrevisao'], { t, GS, _esc: s => String(s) }).api._htmlContaPrevisao;
const html = previa(msg);
check('a prévia mostra o d20 com o modificador somado e a CA', html.includes('🎲 d20 +6 contra CA 15'));
check('e as parcelas e a CA detalhada', html.includes('costas +2') && html.includes('CA 15 (13 · cobertura +2)'));
check('prévia sem conta fica igual', previa({ chance: 50 }) === '');
check('a linha de prévia do tooltip chama a conta',
  U.chamadas(U.funcao(GAME, '_htmlPrevisaoAtaque')).includes('_htmlContaPrevisao'));

console.log(`\n${PASS} ok, ${FAIL} falha(s)`);
process.exit(FAIL ? 1 : 0);
