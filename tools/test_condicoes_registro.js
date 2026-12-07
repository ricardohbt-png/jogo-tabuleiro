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

console.log('\n[1b] Como remover depende de quem é o ator');
const rem = (ator, id) => (GS.condicoesDe(ator).find(c => c.id === id) || {}).remover;
check('chamas de herói: água ou ação', rem({ class_id: 'mage', em_chamas_rodadas: 2 }, 'em_chamas') === 'ui.condicao.tip.em_chamas.remover');
check('Fogo Grego: só a ação (a água não apaga)', rem({ class_id: 'mage', em_chamas_rodadas: 2, chamas_agua_apaga: false }, 'em_chamas') === 'ui.condicao.tip.em_chamas.remover_acao');
check('chamas de monstro: só a água é citada (monstro não gasta "ação principal")', rem({ em_chamas_rodadas: 2 }, 'em_chamas') === 'ui.condicao.tip.em_chamas.remover_agua');
check('Estancar Sangramento só para herói', rem({ class_id: 'rogue', sangramento_nivel: 1 }, 'sangramento') === 'ui.condicao.tip.sangramento.remover' && rem({ sangramento_nivel: 1 }, 'sangramento') === null);
check('medo/lentidão/cegueira: "termina ao fim" só quando há duração',
  rem({ com_medo: true, medo_rodadas: 2 }, 'medo') === 'ui.condicao.tip.remover_fim' && rem({ com_medo: true }, 'medo') === null);
check('sem duração conhecida, a condição diz até quando vale',
  GS.condicoesDe({ ferida_aberta: true })[0].semDuracao === 'ui.condicao.tip.ferida_aberta.sem_duracao');

console.log('\n[1c] Condições que dependem do estado do jogo (silêncio, agarrado) e campos do herói');
const heroi = (extra = {}) => Object.assign({ class_id: 'mage', pos: [5, 5] }, extra);
const zona = (extra = {}) => Object.assign({ tipo: 'silencio', ativa: true, cx: 5, cy: 5, lado: 4 }, extra);
const est = (zonas, extra = {}) => Object.assign({ round: 3, zonas_especiais: zonas, monsters: [{ id: 'm7', name: 'Crocodilo' }] }, extra);
const tem = (a, e, id) => GS.condicoesDe(a, false, e).some(c => c.id === id);
check('silêncio: herói dentro da zona quadrada (lado 4 cobre cx-1..cx+2)', tem(heroi(), est([zona()]), 'silencio') && tem(heroi({ pos: [7, 7] }), est([zona()]), 'silencio'));
check('silêncio: fora da zona, zona inativa ou de outro tipo não conta', !tem(heroi({ pos: [8, 5] }), est([zona()]), 'silencio') && !tem(heroi(), est([zona({ ativa: false })]), 'silencio') && !tem(heroi(), est([zona({ tipo: 'escuridao' })]), 'silencio'));
check('silêncio: imunidade até a rodada atual protege; expirada não', !tem(heroi({ imune_silencio_ate: 3 }), est([zona()]), 'silencio') && tem(heroi({ imune_silencio_ate: 2 }), est([zona()]), 'silencio'));
check('silêncio: zona sem "lado" usa o padrão do servidor (4, cobre até cx+2)', tem(heroi({ pos: [7, 7] }), est([{ tipo: 'silencio', ativa: true, cx: 5, cy: 5 }]), 'silencio') && !tem(heroi({ pos: [8, 7] }), est([{ tipo: 'silencio', ativa: true, cx: 5, cy: 5 }]), 'silencio'));
check('silêncio: sem estado, ou num monstro, não aparece', !tem(heroi(), undefined, 'silencio') && !tem({ pos: [5, 5] }, est([zona()]), 'silencio'));
let ag = GS.condicoesDe(heroi({ preso: true, preso_por: 'm7' }), false, est([])).find(c => c.id === 'agarrado');
check('agarrado: aparece com a fonte (nome do monstro que agarra)', !!ag && ag.fonte === 'Crocodilo');
check('agarrado: sem o monstro na lista, aparece sem fonte', GS.condicoesDe(heroi({ preso: true, preso_por: 'zz' }), false, est([])).find(c => c.id === 'agarrado').fonte === null);
check('agarrado: preso sem captor, engolido ou monstro não contam', !tem(heroi({ preso: true }), est([]), 'agarrado') && !tem(heroi({ preso: true, preso_por: 'm7', engolido: true }), est([]), 'agarrado') && !tem({ preso: true, preso_por: 'm7' }, est([]), 'agarrado'));
check('derrubado e cola só em herói; cola leva a duração', tem(heroi({ derrubado_sem_movimento: true }), undefined, 'derrubado') && !tem({ derrubado_sem_movimento: true }, undefined, 'derrubado')
  && GS.condicoesDe(heroi({ cola_sem_movimento: true, mov_reduzido_rodadas: 2 })).find(c => c.id === 'cola').rodadas === 2);
check('imobilizado: perde o turno, no mínimo 1 rodada', GS.condicoesDe({ perde_turno: true }).find(c => c.id === 'imobilizado').rodadas === 1 && GS.condicoesDe({ perde_turno: true, perde_turno_rodadas: 2 })[0].rodadas === 2);
check('as novas entram no resumo antes do turno', ids(GS.condicoesDe(heroi({ preso: true, preso_por: 'm7', derrubado_sem_movimento: true }), true, est([zona()]))) === 'silencio,agarrado,derrubado');

console.log('\n[1d] Detecção por flag (estado real do servidor: o flag pode existir sem as rodadas)');
check('sono, paralisia e cegueira só com o flag aparecem, sem duração', ['dormindo:sono', 'paralisado:paralisia', 'cego:cegueira'].every(par => {
  const [flag, id] = par.split(':'); const c = GS.condicoesDe({ [flag]: true }).find(x => x.id === id); return !!c && c.rodadas === 0; }));
check('medo e lentidão só com as rodadas (sem o flag) também aparecem', tem({ medo_rodadas: 2 }, undefined, 'medo') && tem({ lento_rodadas: 1 }, undefined, 'lento'));
check('flag desligado e sem rodadas: nada', GS.condicoesDe({ dormindo: false, paralisado: false, cego: false, com_medo: false, lento: false }).length === 0);
check('cada condição com painel devolve as chaves da linha do painel', GS.condicoesDe({ em_chamas_rodadas: 2 })[0].painel.efeito[0] === 'ui.status.em_chamas_ef');

console.log('\n[2] Resumo antes do turno: só as condições marcadas');
const tudo = { class_id: 'mage', pos: [5, 5], preso: true, preso_por: 'm7', derrubado_sem_movimento: true, cola_sem_movimento: true, mov_reduzido_rodadas: 2, perde_turno: true, sangramento_nivel: 1, ferida_aberta: true, hemorragia: true, em_chamas_rodadas: 1, acido_residual: 1,
  efeitos_veneno: [{ duracao: 1 }], dormindo_rodadas: 1, paralisado_rodadas: 1, cego_rodadas: 1, petrificacao_marcas: 1,
  com_medo: true, lento: true };
const estadoTudo = { round: 3, zonas_especiais: [{ tipo: 'silencio', ativa: true, cx: 5, cy: 5, lado: 4 }], monsters: [{ id: 'm7', name: 'Crocodilo' }] };
check('o card mostra as 17 (12 antigas + silêncio, agarrado, derrubado, cola, imobilizado)', GS.condicoesDe(tudo, false, estadoTudo).length === 17);
check('o resumo deixa medo e lentidão de fora', ids(GS.condicoesDe(tudo, true, estadoTudo)) === ids(GS.condicoesDe(tudo, false, estadoTudo)).replace(',medo,lento', ''));

console.log('\n[3] Cada condição tem ícone e nome nos dois idiomas');
const LANG_FILES = ['strings', 'catalogo', 'composto', 'interface', 'erros', 'narracao', 'tutorial'];
for (const f of LANG_FILES) eval(fs.readFileSync(path.join(raiz, 'src', 'lang', f + '.js'), 'utf8'));
const DICT = global.window.LANG_STRINGS;
const temTexto = k => { const e = DICT[k]; return !!(e && e.pt && e.en); };
const params = txt => (String(txt).match(/\{[a-z_]+\}/g) || []).sort().join();
for (const cond of GS.condicoesDe(tudo, false, estadoTudo)) {
  check(`${cond.id}: ícone e chave "${cond.nome}" com pt e en`, !!cond.icone && temTexto(cond.nome));
  check(`${cond.id}: "o que faz" tem texto pt e en`, temTexto(cond.efeito));
}
// toda variação de "como remover" e de "sem duração" (herói, monstro, fogo grego) tem texto nos dois idiomas
const variantes = [{}, { class_id: 'mage' }, { class_id: 'mage', chamas_agua_apaga: false }, { chamas_agua_apaga: false }];
const chaves = new Set();
for (const v of variantes) for (const cond of GS.condicoesDe(Object.assign({}, tudo, v, { medo_rodadas: 0 }), false, estadoTudo)) {
  if (cond.remover) chaves.add(cond.remover);
  if (cond.semDuracao) chaves.add(cond.semDuracao);
}
for (const k of ['ui.condicao.tip.rotulo_efeito', 'ui.condicao.tip.rotulo_duracao', 'ui.condicao.tip.rotulo_remover',
  'ui.condicao.tip.duracao_n', 'ui.condicao.tip.duracao_indef']) chaves.add(k);
for (const k of chaves) check(`chave "${k}" com pt e en e mesmos {parâmetros}`, temTexto(k) && params(DICT[k].pt) === params(DICT[k].en));

console.log('\n[4] game.js usa o registro (comportamento, sem procurar texto)');
const game = U.ler('game.js');
const log = [];
const ctx = { t: k => 'T:' + k, GS: { condicoesDe: (a, so) => { log.push([a, so]); return GS.condicoesDe(a, so); } } };
const fn = U.executar(game, ['_condicoesDoCard', '_condsTraduzidas', '_turnBriefConditionLabels'], ctx).api;
const card = fn._condicoesDoCard({ em_chamas_rodadas: 2, com_medo: true });
check('card traduz o nome e mantém ícone, valor e duração',
  card.length === 2 && card[0].nome === 'T:ui.hud.resumo_chamas' && card[0].rodadas === 2 && card[0].icone === '🔥');
const resumo = fn._turnBriefConditionLabels({ em_chamas_rodadas: 2, com_medo: true });
check('resumo usa só as condições do resumo, com ícone + nome', resumo.length === 1 && resumo[0] === '🔥 T:ui.hud.resumo_chamas');
check('os dois desenhos consultam o registro (card completo, resumo só com as do resumo)', log.length === 2 && !log[0][1] && log[1][1] === true);

console.log('\n[5] Quadro padrão da condição e chip do card');
const textos = { 'ui.condicao.tip.rotulo_efeito': 'O QUE FAZ', 'ui.condicao.tip.rotulo_duracao': 'DURAÇÃO', 'ui.condicao.tip.rotulo_remover': 'REMOVER' };
const tr = (k, p) => (textos[k] || DICT[k]?.pt || k).replace(/\{(\w+)\}/g, (_, n) => (p && p[n]) ?? '');
const api5 = U.executar(game, ['_esc', '_condTooltipHTML', '_statusCardHTML', '_condicoesDoCard', '_condsTraduzidas'], { t: tr, GS }).api;
const ator = { class_id: 'mage', em_chamas_rodadas: 2, ferida_aberta: true, sangramento_nivel: 2 };
const lista5 = api5._condicoesDoCard(ator);
const html = api5._condTooltipHTML(lista5.find(x => x.id === 'em_chamas'));
check('quadro: título com ícone e nome', html.includes('🔥') && html.includes('Em chamas'));
check('quadro: as três linhas (o que faz, duração, como remover)', ['O QUE FAZ', 'DURAÇÃO', 'REMOVER'].every(r => html.includes(r)));
check('quadro: duração em rodadas quando conhecida', html.includes('2 rodada(s)'));
check('quadro: sem rodadas usa o texto próprio da condição', api5._condTooltipHTML(lista5.find(x => x.id === 'ferida_aberta')).includes('Até ser curada'));
check('quadro: condição sem "como remover" não mostra a linha',
  !api5._condTooltipHTML({ icone: '🐌', nome: 'Lento', valor: '', rodadas: 0, efeito: 'ui.status.lentidao_ef', remover: null, semDuracao: null }).includes('REMOVER'));
check('quadro escapa HTML do texto', api5._condTooltipHTML({ icone: 'x', nome: '<b>x</b>', valor: '', rodadas: 1, efeito: 'ui.status.lentidao_ef', remover: null }).includes('&lt;b&gt;'));
const chips = api5._statusCardHTML(ator);
check('card: um chip focável por condição, sem balão nativo (title)', (chips.match(/class="turn-status-chip"/g) || []).length === 3 && (chips.match(/tabindex="0"/g) || []).length === 3 && !/ title=/.test(chips));
const dados = [...chips.matchAll(/data-cond="([^"]+)"/g)].map(m => JSON.parse(decodeURIComponent(m[1])));
check('card: os dados do quadro viajam no chip e voltam idênticos', dados.length === 3 && dados[0].id && dados[0].efeito && dados.every(d => d.nome && 'rodadas' in d));
const comFonte = api5._condTooltipHTML({ icone: '🐊', nome: 'Agarrado', valor: '', rodadas: 0, efeito: 'ui.condicao.tip.agarrado.efeito', remover: null, semDuracao: 'ui.agarrado.duracao', fonte: 'Crocodilo' });
check('quadro: a linha "Fonte" aparece quando se sabe quem causou, e só então', comFonte.includes('Fonte') && comFonte.includes('Crocodilo') && !api5._condTooltipHTML({ icone: 'x', nome: 'y', valor: '', rodadas: 1, efeito: 'ui.status.lentidao_ef', remover: null }).includes('Fonte'));
check('card sem condições não desenha nada', api5._statusCardHTML({}) === '');

console.log(`\n${PASS} ok, ${FAIL} falhas`);
process.exit(FAIL ? 1 : 0);
