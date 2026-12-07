// Loja da taverna no cliente: refeições sem "1× por visita" na descrição e
// sem botão travado depois de um pedido.
// Roda da raiz: node tools/test_taverna_sem_limite_cliente.js
const { ler, executar, funcao } = require('./js_teste_util');

let falhas = 0;
const check = (cond, msg) => { console.log((cond ? '✅ ' : '❌ ') + msg); if (!cond) falhas++; };

const src = ler('game.js');
const dic = {};
for (const f of ['strings', 'interface', 'catalogo']) {
  const txt = ler(`src/lang/${f}.js`);
  const ini = txt.search(/^window\.LANG_\w+\s*=\s*\{/m);
  const obj = JSON.parse(txt.slice(txt.indexOf('{', ini), txt.lastIndexOf('}') + 1));
  Object.assign(dic, obj);
}
const t = (k, p = {}) => (dic[k]?.pt || k).replace(/\{(\w+)\}/g, (_, n) => p[n] ?? '');

console.log('[1] Descrição das refeições de balcão não fala em limite');
const { api } = executar(src, ['_itemDesc'], { t, GRIMORIO_CLIENT: {} });
for (const item of [
  { id: 'refeicao_simples', effect: 'meal_survival', fome: 25, sede: 25 },
  { id: 'banquete', effect: 'meal_survival', fome: 50, sede: 50 },
  { id: 'banquete_comemoracao', effect: 'meal_survival', refeicao_grupo: true },
]) {
  const d = String(api._itemDesc(item));
  check(!/visita/i.test(d), `${item.id}: "${d}"`);
}

console.log('[2] A lista da loja não marca refeição como "já usada"');
const render = funcao(src, '_renderShopItems');
check(!/taverna_refeicoes/.test(render), 'a loja não lê mais as refeições pedidas');
check(!/ui\.loja\.(ja_usada|usada|title_ja_usada)/.test(src), 'sem os textos de "já usada"');

console.log(`\n${falhas ? `❌ ${falhas} falha(s)` : '✅ OK'}`);
process.exit(falhas ? 1 : 0);
