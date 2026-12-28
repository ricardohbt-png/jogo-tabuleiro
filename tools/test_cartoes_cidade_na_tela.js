// Cartões dos heróis no mapa da cidade: arrastáveis, mas nunca para fora da tela.
// Roda da raiz: node tools/test_cartoes_cidade_na_tela.js
'use strict';
const fs = require('fs'), path = require('path');
const { executar, funcao } = require(path.join(__dirname, 'js_teste_util.js'));
const src = fs.readFileSync(path.join(__dirname, '..', 'game.js'), 'utf8');
let pass = 0, fail = 0;
function check(label, ok) { if (ok) { pass++; console.log('  ✅ ' + label); } else { fail++; console.log('  ❌ ' + label); } }

const lim = executar(src, ['_limitarCartaoCidade'], {}).api._limitarCartaoCidade;
const base = { left: 20, top: 600, width: 200, height: 80 };
const area = { left: 0, top: 50, right: 1000, bottom: 700 };
const eq = (a, x, y) => a.x === x && a.y === y;
check('dentro da tela não mexe', eq(lim(base, { x: 100, y: -200 }, area), 100, -200));
check('para na esquerda e no alto', eq(lim(base, { x: -900, y: -9000 }, area), -20, -550));
check('para na direita e embaixo', eq(lim(base, { x: 5000, y: 5000 }, area), 780, 20));
check('cartão maior que a área fica preso no canto de início',
  eq(lim({ left: 0, top: 50, width: 1200, height: 900 }, { x: 300, y: 300 }, area), 0, 0));

console.log('\n[cartão com zoom]');
// Cartão com zoom 1.1: 1 px de translate anda 1,1 px na tela.
const cartao = { style: { transform: '' }, getBoundingClientRect() {
  const m = /translate\((-?[\d.]+)px, (-?[\d.]+)px\)/.exec(this.style.transform) || [0, 0, 0];
  return { left: 20 + m[1] * 1.1, top: 600 + m[2] * 1.1, width: 200, height: 80 }; } };
const quadro = { left: 0, top: 0, right: 1000, bottom: 700, width: 1000 };
const apl = executar(src, ['_limitarCartaoCidade', '_aplicarPosicaoCartaoCidade'], { window: { innerWidth: 1000, innerHeight: 700 },
  document: { getElementById: () => ({ parentElement: { getBoundingClientRect: () => quadro } }) } }).api._aplicarPosicaoCartaoCidade;
const p = apl(cartao, { x: 5000, y: -5000 }), fim = cartao.getBoundingClientRect();
check('termina dentro da tela apesar do zoom', Math.abs(fim.left + fim.width - 1000) < 0.5 && Math.abs(fim.top) < 0.5);
check('o que volta é o deslocamento na unidade do cartão', Math.abs(p.x - 780 / 1.1) < 0.5);
check('posição já dentro não muda', apl(cartao, { x: 100, y: -100 }).x === 100);

console.log('\n[fiação]');
const barra = funcao(src, '_updateCityHeroBar');
check('o arrasto e o desenho passam pelo limite', barra.includes('_aplicarPosicaoCartaoCidade(') && barra.includes('_ajustarCartoesCidade('));
check('a tela que muda de tamanho repõe os cartões', /ResizeObserver\([\s\S]{0,80}_ajustarCartoesCidade/.test(src));

console.log(`\n=== ${pass} passaram, ${fail} falharam ===`);
process.exit(fail ? 1 : 0);
