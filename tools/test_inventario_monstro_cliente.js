// Mestre: inventário do monstro organizado em slots como o do herói (GS.inventarioMonstro, função pura).
// Roda da raiz: node tools/test_inventario_monstro_cliente.js
'use strict';
const fs = require('fs');
const path = require('path');
let PASS = 0, FAIL = 0;
const check = (n, c) => { if (c) { PASS++; console.log('  ✅ ' + n); } else { FAIL++; console.log('  ❌ ' + n); } };
global.WebSocket = class { constructor() { this.readyState = 1; } send() {} close() {} };
global.window = {};
global.localStorage = { getItem: () => null, setItem: () => {}, removeItem: () => {} };
global.location = { search: '', protocol: 'http:', host: 'x' };
global.setTimeout = () => 0; global.clearTimeout = () => {};
const GS = eval(fs.readFileSync(path.join(__dirname, '..', 'src', 'gameState.js'), 'utf8') + '; GS');
const slot = (inv, id) => inv.slots.find(s => s.id === id);

console.log('[1] sem equipamento nem munição');
{
  check('monstro sem nada: null', GS.inventarioMonstro({ id: 'g', type: 'goblin' }) === null);
  check('sem monstro: null', GS.inventarioMonstro(null) === null);
}
console.log('[2] equipamento cai no slot do herói');
{
  const m = { id: 'o', type: 'orc', equipped_weapon: { id: 'espada2m', name: 'Espada de 2 Mãos', die: '2d6' },
    equipment_items: [
      { id: 'espada2m', name: 'Espada de 2 Mãos', die: '2d6' },
      { id: 'escudo_g', name: 'Escudo Grande', item_slot: 'shield', ac_bonus: 2 },
      { id: 'chainmail', name: 'Cota de Malha', item_slot: 'armor', ac_bonus: 4 },
      { id: 'helm_iron', name: 'Elmo de Ferro', item_slot: 'head', ac_bonus: 1 },
    ] };
  const inv = GS.inventarioMonstro(m);
  check('mão principal = a arma', slot(inv, 'weapon').item.id === 'espada2m');
  check('mão secundária = o escudo', slot(inv, 'off_hand').item.id === 'escudo_g');
  check('armadura = a cota', slot(inv, 'armor').item.id === 'chainmail');
  check('cabeça = o elmo', slot(inv, 'head').item.id === 'helm_iron');
  check('botas existe e está vazio', slot(inv, 'boots') && !slot(inv, 'boots').item);
  check('a arma não se repete em outro slot', inv.slots.filter(s => s.item && s.item.id === 'espada2m').length === 1);
}
console.log('[3] segunda arma vai para a mão secundária se ela está livre');
{
  const m = { id: 'b', type: 'bandido', equipment_items: [
    { id: 'adaga', name: 'Adaga', die: '1d4' }, { id: 'adaga2', name: 'Adaga', die: '1d4' }] };
  const inv = GS.inventarioMonstro(m);
  check('duas armas: principal e secundária', slot(inv, 'weapon').item.id === 'adaga' && slot(inv, 'off_hand').item.id === 'adaga2');
}
console.log('[4] consumíveis vão para a bolsa');
{
  const m = { id: 'k', type: 'kobold', equipment_consumables: [
    { id: 'health_potion_small', name: 'Poção', effect: 'heal' }, { id: 'frasco_oleo', name: 'Óleo', effect: 'throwable' }] };
  const inv = GS.inventarioMonstro(m);
  check('dois itens na bolsa', inv.bolsa.length === 2 && inv.bolsa[0].id === 'health_potion_small');
}
console.log('[5] munição em pilhas de até 20 (como a do herói)');
{
  const m = { id: 'b', type: 'bandido', virotes: 20, virotes_especiais_tipo: 'virotes_prata', virotes_especiais_count: 6,
    equipment_items: [{ id: 'besta', name: 'Besta', die: '1d8' }] };
  const inv = GS.inventarioMonstro(m);
  check('pilha comum 14 + especial 6', inv.municao.length === 2 && inv.municao[0].count === 14 && inv.municao[1].count === 6);
  check('a pilha especial é marcada', inv.municao[1].especial === true && inv.municao[0].especial === false);
  const grande = GS.inventarioMonstro({ id: 'x', type: 'k', virotes: 45 });
  check('45 virotes viram 20+20+5', grande.municao.map(p => p.count).join() === '20,20,5');
  check('teto de pilha = 20', grande.municao.every(p => p.max === 20 && p.count <= 20));
  const arq = GS.inventarioMonstro({ id: 'a', type: 'goblin_arqueiro', flechas: 17,
    municao_arqueiro: { id: 'flechas_prata', name: 'Flechas de Prata', ammo_count: 17 } });
  check('arqueiro: uma pilha de 17 com o nome da munição', arq.municao.length === 1 && arq.municao[0].count === 17 && /prata/i.test(arq.municao[0].nome));
  check('munição esgotada não aparece', GS.inventarioMonstro({ id: 'z', type: 'k', virotes: 0, equipment_items: [{ id: 'sw', name: 'Espada', die: '1d6' }] }).municao.length === 0);
}
console.log('[6] o desenho: slots, bolsa clicável e munição com contagem');
{
  const U = require('./js_teste_util');
  const SRC = U.ler('game.js');
  const R = U.executar(SRC, ['_inventarioMonstroHTML', '_invMonCelula'], { GS, t: k => k, _esc: x => String(x), itemIconHTML: (i, e) => e || '?',
    _INV_MON_ROTULO: U.constante(SRC, '_INV_MON_ROTULO') });
  const m = { id: 'b', type: 'bandido', virotes: 20, virotes_especiais_tipo: 'virotes_prata', virotes_especiais_count: 6,
    equipment_items: [{ id: 'besta', name: 'Besta', die: '1d8' }],
    equipment_consumables: [{ id: 'pocao', name: 'Poção', effect: 'heal', emoji: '🧪' }, { id: 'oleo', name: 'Óleo', effect: 'throwable' }] };
  const html = R.api._inventarioMonstroHTML(m, { pocao: { id: 'pocao', pode: true, _n: 1 }, oleo: { id: 'oleo', pode: false } });
  check('mostra os slots do herói', /ui\.mestre\.inv\.mao_principal/.test(html) && /ui\.mestre\.inv\.botas/.test(html));
  check('a bolsa utilizável é clicável e numerada', /data-usar="pocao"/.test(html) && /inv-mon-n">1</.test(html));
  check('item indisponível não é clicável', !/data-usar="oleo"/.test(html));
  check('munição aparece como 14/20 e 6/20', /14\/20/.test(html) && /6\/20/.test(html));
  check('monstro sem inventário não desenha nada', R.api._inventarioMonstroHTML({ id: 'g', type: 'goblin' }) === '');
}
console.log('[7] Gilo: 30 incendiários em 20+10 e 10 alquímicos (contadores gilo_virotes_*)');
{
  const g = GS.inventarioMonstro({ id: 'g', type: 'gilo_dedos_sujos', gilo_virotes_incendiarios: 30, gilo_virotes_alquimicos: 10,
    equipment_items: [{ id: 'hand_crossbow', name: 'Besta de Mão', die: '1d4' }, { id: 'hand_crossbow', name: 'Besta de Mão', die: '1d4' }] });
  check('três pilhas: 20 + 10 incendiários e 10 alquímicos', g.municao.map(p => p.count).join() === '20,10,10');
  check('as pilhas incendiárias vêm antes das alquímicas', g.municao[0].tipo === 'virote_incendiario' && g.municao[2].tipo === 'virote_alquimico');
  check('duas bestas: mão principal e secundária', g.slots.find(s => s.id === 'weapon').item && g.slots.find(s => s.id === 'off_hand').item);
  const depois = GS.inventarioMonstro({ id: 'g', type: 'gilo_dedos_sujos', gilo_virotes_incendiarios: 14, gilo_virotes_alquimicos: 10 });
  check('ao gastar virotes a pilha acompanha o contador', depois.municao[0].count === 14);
}
console.log('[8] instrumento do Bardo/Xamã aparece na mão secundária'); {
  const inst = { id: 'inst_1', name: 'Harpa Velha', emoji: '🪕', tipo_item: 'instrumento', base: 'harpa', item_slot: 'instrumento' };
  const inv = GS.inventarioMonstro({ id: 'x', type: 'goblin_xama', bardo_instrumento: inst });
  check('o instrumento ocupa a mão secundária', inv && slot(inv, 'off_hand').item === inst);
  const com = GS.inventarioMonstro({ id: 'b', type: 'bardo', bardo_instrumento: inst, equipment_items: [{ id: 'hand_crossbow', name: 'Besta', die: '1d4' }] });
  check('arma na mão principal e instrumento na secundária', slot(com, 'weapon').item.id === 'hand_crossbow' && slot(com, 'off_hand').item === inst);
  check('sem instrumento (objeto vazio) não cria slot', GS.inventarioMonstro({ id: 'x', bardo_instrumento: {} }) === null);
}
console.log('[9] gestos do inventário do monstro: direito e duplo clique usam; esquerdo só seleciona');
{
  const U = require('./js_teste_util');
  const GAME = U.ler('game.js');
  const ligar = U.executar(GAME, ['_ligarGestosItemMonstro'], {}).api._ligarGestosItemMonstro;
  const el = { h: {}, classList: { add() {} }, addEventListener(ev, fn) { this.h[ev] = fn; } };
  let usos = 0, prevenido = false;
  ligar(el, () => { usos++; });
  el.h.click({}); check('clique esquerdo não usa', usos === 0);
  el.h.contextmenu({ preventDefault() { prevenido = true; } }); check('clique direito usa e bloqueia o menu do navegador', usos === 1 && prevenido);
  el.h.dblclick({}); check('duplo clique usa', usos === 2);
}
console.log('[10] equipar/desequipar: equipamento da bolsa e flags por célula');
{
  const m = { id: 'g', type: 'goblin', equipment_items: [{ id: 'escudo_p', name: 'Escudo Pequeno', kind: 'shield', item_slot: 'shield', _do_mestre: true }],
    equipment_bag_gear: [{ id: 'sword', name: 'Espada Curta', die: '1d6' }],
    equipment_consumables: [{ id: 'health_potion_small', name: 'Poção', effect: 'heal' }] };
  const inv = GS.inventarioMonstro(m);
  const eq = inv.bolsa.find(i => i.id === 'sword');
  check('equipamento da bolsa aparece como equipável', !!eq && eq.equipavel === true);
  check('consumível não é equipável', !inv.bolsa.find(i => i.id === 'health_potion_small').equipavel);
  check('item vestido tem slot desequipável', slot(inv, 'off_hand').desequipavel === true);
  check('slot vazio não é desequipável', !slot(inv, 'weapon').desequipavel);
  const fonte = fs.readFileSync(path.join(__dirname, '..', 'src', 'gameState.js'), 'utf8');
  const servidor = fs.readFileSync(path.join(__dirname, '..', 'server.py'), 'utf8');
  for (const t of ['mestre_equipar_item', 'mestre_desequipar_item']) {
    check('cliente e servidor falam ' + t, fonte.includes("type: '" + t + "'") && servidor.includes('t == "' + t + '"'));
  }
}
console.log(`\n${FAIL ? '❌ FALHOU' : '✅ OK'} (${PASS} ok, ${FAIL} falha)`);
process.exit(FAIL ? 1 : 0);
