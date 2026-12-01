// Coluna de iniciativa com ícones de condição (até 3 + "+N"), do registro GS.condicoesDe.
// Roda da raiz: node tools/test_iniciativa_condicoes.js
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
const GSreal = eval(fs.readFileSync(path.join(raiz, 'src', 'gameState.js'), 'utf8') + '; GS');
const game = U.ler('game.js');

// DOM mínimo: o suficiente para a função montar a coluna e o teste ler o resultado.
function el(tag) {
  return { tag, children: [], dataset: {}, className: '', attrs: {}, hidden: false, textContent: '', title: '', tabIndex: -1,
    classList: { add() {}, remove() {} }, setAttribute(k, v) { this.attrs[k] = v; },
    append(...n) { this.children.push(...n); }, appendChild(n) { this.children.push(n); return n; },
    replaceChildren(...n) { this.children = n; }, addEventListener() {}, contains() { return false; }, focus() {}, remove() {} };
}
const nos = { 'initiative-track': el('div'), 'initiative-track-actors': el('div') };
const t = (k, p) => 'T:' + k + (p ? JSON.stringify(p) : '');

function montar(extraCtx = {}) {
  const ctx = Object.assign({
    t, $: id => nos[id], document: { createElement: el, activeElement: null },
    GS: Object.assign({}, GSreal, { isMaster: () => false, myPid: 'p1', gameState: null }),
    _initiativeTrackKey: '', _esperarPreviaAtiva: () => false,
    computeVisionSet: () => new Set(['6,5', '5,5']), _monstroOcultadoParaJogador: () => false,
    _retratoDoAtor: () => null, _assetURL: x => x, _centerInitiativeActor: () => {},
    _INICIATIVA_CONDS_MAX: U.constante(game, '_INICIATIVA_CONDS_MAX'),   // a constante REAL do game.js
    encodeURIComponent, JSON,
  }, extraCtx);
  const { api } = U.executar(game, ['updateInitiativeTrack', '_initiativeActorKey', '_condsIniciativaEl', '_chipCondIniciativa', '_condsTraduzidas'], ctx);
  return { api, ctx };
}
const estado = (heroi, monstros) => ({
  phase: 'playing', round: 2, explored: true,
  initiative_order: [{ kind: 'player', id: 'p1' }].concat(monstros.map(m => ({ kind: 'monster', id: m.id }))),
  current_actor: { kind: 'player', id: 'p1' },
  players: [Object.assign({ id: 'p1', class_id: 'warrior', name: 'Ana', pos: [5, 5], hp: 10, alive: true }, heroi)],
  monsters: monstros,
});
const monstro = (id, extra = {}) => Object.assign({ id, name: 'Goblin ' + id, type: 'goblin', hp: 5, pos: [6, 5], initiative_engaged: true }, extra);
const itens = () => nos['initiative-track-actors'].children;
const conds = item => item.children.find(c => c.className === 'initiative-conds');
const decod = chip => JSON.parse(decodeURIComponent(chip.dataset.cond));

console.log('\n[1] Ícones sobre o retrato');
check('o limite de chips visíveis por ator é 3, contando o "+N" (a coluna é estreita)', U.constante(game, '_INICIATIVA_CONDS_MAX') === 3);
let m = montar();
m.api.updateInitiativeTrack(estado({ em_chamas_rodadas: 2, sangramento_nivel: 1, ferida_aberta: true, hemorragia: true, acido_residual: 3, dormindo: true, dormindo_rodadas: 1 }, [monstro('m1', { em_chamas_rodadas: 1 })]));
let heroi = itens()[0], caixa = conds(heroi);
check('herói com 6 condições: 2 ícones e um "+4" (3 chips no máximo)', caixa && caixa.children.length === 3 && caixa.children[2].textContent === '+4');
check('os ícones seguem a ordem do registro (sangramento, ferida aberta)', caixa.children.slice(0, 2).map(c => decod(c).id).join() === 'sangramento,ferida_aberta');
check('cada ícone traz os dados do tooltip padrão (nome traduzido, efeito e como remover)', (() => { const d = decod(caixa.children[0]); return d.nome === 'T:ui.condicao.sangramento' && !!d.efeito && 'rodadas' in d; })());
check('ícones focáveis e com aria-label', caixa.children.every(c => c.tabIndex === 0 && c.attrs['aria-label']));
check('o "+N" leva a lista das condições que não couberam', (() => { const l = JSON.parse(decodeURIComponent(caixa.children[2].dataset.condLista)); return l.length === 4 && l.map(x => x.nome).join().includes('ui.hud.resumo_chamas'); })());
m = montar();
m.api.updateInitiativeTrack(estado({ sangramento_nivel: 1, ferida_aberta: true, hemorragia: true }, []));
check('exatamente 3 condições: 3 ícones e nenhum "+N" (não esconde uma para mostrar "+1")', (() => { const c = conds(itens()[0]); return c.children.length === 3 && c.children.every(x => !x.dataset.condLista); })());
m = montar();
m.api.updateInitiativeTrack(estado({ em_chamas_rodadas: 2, sangramento_nivel: 1, ferida_aberta: true, hemorragia: true, acido_residual: 3, dormindo: true, dormindo_rodadas: 1 }, [monstro('m1', { em_chamas_rodadas: 1 })]));
heroi = itens()[0]; caixa = conds(heroi);
let mons = itens()[1];
check('monstro visível com 1 condição: 1 ícone e sem "+N"', conds(mons).children.length === 1 && !conds(mons).children[0].dataset.condLista);
check('ícones ficam fora do botão de foco (clicar no ícone não centraliza a câmera)', heroi.children[0].tag === 'button' && conds(heroi) !== heroi.children[0]);

console.log('\n[2] Quem não aparece na coluna não vaza condição');
m = montar({ computeVisionSet: () => new Set(['5,5']) });
m.api.updateInitiativeTrack(estado({}, [monstro('m1', { pos: [9, 9], em_chamas_rodadas: 2 })]));
check('monstro fora da visão some da coluna (e com ele os ícones)', itens().length === 1);
m = montar();
m.api.updateInitiativeTrack(estado({}, [monstro('m1', { em_chamas_rodadas: 2, initiative_engaged: false })]));
check('monstro que não entrou em combate também não aparece', itens().length === 1);
m = montar({ _monstroOcultadoParaJogador: () => true });
m.api.updateInitiativeTrack(estado({}, [monstro('m1', { em_chamas_rodadas: 2 })]));
check('monstro escondido do jogador não aparece', itens().length === 1);

console.log('\n[3] Sem condição, sem ícones; e a coluna acompanha a mudança');
m = montar();
m.api.updateInitiativeTrack(estado({}, [monstro('m1')]));
check('ator sem condições: nenhuma caixa de ícones', itens().every(i => !conds(i)));
m.api.updateInitiativeTrack(estado({ em_chamas_rodadas: 2 }, [monstro('m1')]));
check('a condição que surge aparece sem recarregar', conds(itens()[0]) && conds(itens()[0]).children.length === 1 && decod(conds(itens()[0]).children[0]).rodadas === 2);
m.api.updateInitiativeTrack(estado({ em_chamas_rodadas: 1 }, [monstro('m1')]));
check('a duração que muda redesenha o ícone', decod(conds(itens()[0]).children[0]).rodadas === 1);
m.api.updateInitiativeTrack(estado({}, [monstro('m1')]));
check('a condição que acaba some', !conds(itens()[0]));

console.log('\n[4] Quadro do "+N" e idioma');
const lista = U.executar(game, ['_esc', '_condTooltipListaHTML'], { t }).api;
const html = lista._condTooltipListaHTML([{ icone: '🔥', nome: 'Em chamas', valor: '', rodadas: 2 }, { icone: '<b>', nome: '<i>x</i>', valor: '', rodadas: 0 }]);
check('quadro lista cada condição com ícone, nome e duração', html.includes('🔥') && html.includes('Em chamas') && html.includes('ui.status.card.rodadas') && html.includes('2'));
check('condição sem duração não mostra rodadas', html.split('ui.status.card.rodadas').length === 2);
check('quadro escapa HTML', html.includes('&lt;i&gt;x&lt;/i&gt;') && !html.includes('<i>x</i>'));
for (const f of ['strings', 'catalogo', 'composto', 'interface', 'erros', 'narracao', 'tutorial']) eval(fs.readFileSync(path.join(raiz, 'src', 'lang', f + '.js'), 'utf8'));
const e = global.window.LANG_STRINGS['ui.condicao.tip.mais'];
check('"Mais {n} condição(ões)" em pt e en, com o mesmo parâmetro', !!(e && e.pt && e.en && e.pt.includes('{n}') && e.en.includes('{n}')));

console.log(`\n${PASS} ok, ${FAIL} falhas`);
process.exit(FAIL ? 1 : 0);
