// Registro único de condições (GS.condicoesDe): comportamento, resumo x card e idioma.
// Roda da raiz: node tools/test_condicoes_registro.js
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
const ids = lista => lista.map(c => c.id).join(',');

console.log('\n[1] Detecção e dados de cada condição');
check('ator nulo, vazio ou sem condições: lista vazia',
  GS.condicoesDe(null).length === 0 && GS.condicoesDe({}).length === 0 && GS.condicoesDe({ sangramento_nivel: 0, em_chamas_rodadas: 0, efeitos_veneno: [] }).length === 0);
let c = GS.condicoesDe({ sangramento_nivel: 2, sangramento_rodadas: 3, em_chamas_rodadas: 1.2, efeitos_veneno: [{ duracao: 4 }, { duracao: 1 }] });
check('ordem do registro (sangramento, chamas, veneno)', ids(c) === 'sangramento,em_chamas,veneno');
check('sangramento: nível no valor e duração', c[0].valor === 'N2' && c[0].rodadas === 3);
check('duração fracionária sobe para a próxima rodada', c[1].rodadas === 2);
check('veneno: contagem no valor e a maior duração', c[2].valor === '×2' && c[2].rodadas === 4);
check('um veneno só não mostra contagem', GS.condicoesDe({ efeitos_veneno: [{ duracao: 2 }] })[0].valor === '');
c = GS.condicoesDe({ ferida_aberta: true, hemorragia: true, acido_residual: 3, petrificacao_marcas: 2 });
check('ferida/hemorragia sem duração; ácido e petrificação com valor',
  ids(c) === 'ferida_aberta,hemorragia,acido_residual,petrificacao' && c[0].rodadas === 0 && c[2].valor === '3' && c[3].valor === '2');
c = GS.condicoesDe({ com_medo: true, medo_rodadas: 2, lento: true, lento_rodadas: 1 });
check('medo e lentidão levam a duração', ids(c) === 'medo,lento' && c[0].rodadas === 2 && c[1].rodadas === 1);
check('veneno com duração inválida não quebra', GS.condicoesDe({ efeitos_veneno: [null, {}] })[0].rodadas === 0);

console.log('\n[2] Resumo antes do turno: só as condições marcadas');
const tudo = { sangramento_nivel: 1, ferida_aberta: true, hemorragia: true, em_chamas_rodadas: 1, acido_residual: 1,
  efeitos_veneno: [{ duracao: 1 }], dormindo_rodadas: 1, paralisado_rodadas: 1, cego_rodadas: 1, petrificacao_marcas: 1,
  com_medo: true, lento: true };
check('o card mostra as 12', GS.condicoesDe(tudo).length === 12);
check('o resumo deixa medo e lentidão de fora', ids(GS.condicoesDe(tudo, true)) === ids(GS.condicoesDe(tudo)).replace(',medo,lento', ''));

console.log('\n[3] Cada condição tem ícone e nome nos dois idiomas');
const LANG_FILES = ['strings', 'catalogo', 'composto', 'interface', 'erros', 'narracao', 'tutorial'];
for (const f of LANG_FILES) eval(fs.readFileSync(path.join(raiz, 'src', 'lang', f + '.js'), 'utf8'));
const DICT = global.window.LANG_STRINGS;
for (const cond of GS.condicoesDe(tudo)) {
  const entrada = DICT[cond.nome];
  check(`${cond.id}: ícone e chave "${cond.nome}" com pt e en`, !!cond.icone && !!(entrada && entrada.pt && entrada.en));
}

console.log('\n[4] game.js usa o registro (comportamento, sem procurar texto)');
const game = U.ler('game.js');
const log = [];
const ctx = { t: k => 'T:' + k, GS: { condicoesDe: (a, so) => { log.push([a, so]); return GS.condicoesDe(a, so); } } };
const fn = U.executar(game, ['_condicoesDoCard', '_turnBriefConditionLabels'], ctx).api;
const card = fn._condicoesDoCard({ em_chamas_rodadas: 2, com_medo: true });
check('card traduz o nome e mantém ícone, valor e duração',
  card.length === 2 && card[0].nome === 'T:ui.hud.resumo_chamas' && card[0].rodadas === 2 && card[0].icone === '🔥');
const resumo = fn._turnBriefConditionLabels({ em_chamas_rodadas: 2, com_medo: true });
check('resumo usa só as condições do resumo, com ícone + nome', resumo.length === 1 && resumo[0] === '🔥 T:ui.hud.resumo_chamas');
check('os dois desenhos consultam o registro', log.length === 2 && log[0][1] === undefined && log[1][1] === true);

console.log(`\n${PASS} ok, ${FAIL} falhas`);
process.exit(FAIL ? 1 : 0);
