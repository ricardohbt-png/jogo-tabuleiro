// Marcas de pista no cliente. Roda da raiz: node tools/test_marcas_de_pista_cliente.js
'use strict';
const U = require('./js_teste_util');
const src = U.ler('game.js');
let falhas = 0;
const check = (nome, ok) => { console.log((ok ? '  ✅ ' : '  ❌ ') + nome); if (!ok) falhas++; };

function el() {
  const filhos = [], attrs = {};
  return {
    filhos, attrs,
    querySelector: () => filhos[0] || null,
    appendChild(f) { f.remove = () => filhos.splice(filhos.indexOf(f), 1); filhos.push(f); },
    setAttribute(k, v) { attrs[k] = v; }, removeAttribute(k) { delete attrs[k]; },
  };
}
const ctx = { t: k => k, document: { createElement: () => ({ setAttribute() {} }) } };
const { api } = U.executar(src, ['_marcaDePista', '_cenaTemPista'], ctx);

const b = el();
api._marcaDePista(b, true); api._marcaDePista(b, true);
check('acende uma marca só', b.filhos.length === 1 && b.filhos[0].textContent === '❗');
check('o botão anuncia a pista a leitores de tela', b.attrs['aria-description'] === 'ui.pista.aqui');
api._marcaDePista(b, false);
check('apaga a marca', b.filhos.length === 0 && !('aria-description' in b.attrs));

const dentro = el(), botao = el();
api._marcaDePista(botao, true, dentro);
check('desenha no alvo pedido', dentro.filhos.length === 1 && botao.filhos.length === 0);

check('cena com personagem marcado', api._cenaTemPista({ slots: [{}, { tem_pista: true }] }));
check('personagem removido não conta', !api._cenaTemPista({ slots: [{ tem_pista: true, removed: true }] }));
check('cena ausente', !api._cenaTemPista(undefined));

for (const nome of ['_refreshCityLocation', '_renderCenaConversas', '_showCenaDialogo', 'showWorldMap'])
  check(nome + ' desenha a marca', U.chamadas(U.funcao(src, nome)).includes('_marcaDePista'));

console.log(falhas ? `\n${falhas} falharam` : '\nTudo passou');
process.exit(falhas ? 1 : 0);
