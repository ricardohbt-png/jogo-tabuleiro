// Resumo puro da ficha do monstro: bônus de atributo por origem, CA efetiva e efeitos dos itens equipados.
const fs = require('fs'), path = require('path');
global.WebSocket = class { constructor() { this.readyState = 1; } send() {} close() {} };
global.window = {};
global.localStorage = { getItem: () => null, setItem: () => {}, removeItem: () => {} };
global.location = { search: '', protocol: 'http:', host: 'x' };
global.setTimeout = () => 0; global.clearTimeout = () => {};
const GS = eval(fs.readFileSync(path.join(__dirname, '..', 'src', 'gameState.js'), 'utf8') + '; GS');
let falhas = 0; const check = (n, ok) => { console.log((ok ? '✅ ' : '❌ ') + n); if (!ok) falhas++; };

const anel = { id: 'anel_aguia', name: 'Anel da Águia', item_slot: 'ring', effect: 'dex', value: 2, bonuses: [{ effect: 'vision', value: 2 }] };
const manto = { id: 'cloak', name: 'Manto', item_slot: 'armor', ac_bonus: 1 };
const espada = { id: 'espada_magica', name: 'Espada Mágica', item_slot: 'weapon', die: '1d6', atk_bonus: 1, damage_bonus: 1, extra_damages: [{ die: '1d4', type: 'fire' }] };
const base = { id: 'm1', name: 'Goblin', ac: 14, str_: 10, dex: 12, con_: 10, int_: 8, equipment_items: [anel, manto, espada],
  equipment_ac_bonus: 1, _equip_aplicado: { ac: 1, attrs: { str_: 0, dex: 2, con_: 0, int_: 0 } } };

let r = GS.fichaMonstroResumo(base, 3);
const dex = r.atributos.find(a => a.k === 'dex');
check('bônus de DES do anel aparece como equipamento', dex.equip === 2 && dex.pocao === 0 && dex.bonus === 2);
check('CA efetiva soma o ganho de modificador (DES 12→14: +1) ao m.ac', r.ca.total === 15 && r.ca.desEquip === 1 && r.ca.equip === 1 && r.ca.base === 13);

const comPocao = Object.assign({}, base, { bote_serpente_rodadas: 4, bote_serpente_bonus: 3 });
r = GS.fichaMonstroResumo(comPocao, 3);
const d2 = r.atributos.find(a => a.k === 'dex');
check('poção de DES soma ao bônus e guarda as rodadas', d2.pocao === 3 && d2.pocaoRodadas === 4 && d2.bonus === 5);
check('CA com anel+poção: DES 12→17 = +2 no modificador', r.ca.total === 16 && r.ca.desPocao === 1);
const forca = GS.fichaMonstroResumo(Object.assign({}, base, { gole_gigante_rodadas: 2, gole_gigante_bonus: 3 }), 3).atributos.find(a => a.k === 'str_');
check('poção de FOR aparece só em FOR', forca.pocao === 3 && forca.pocaoRodadas === 2);

const expirada = GS.fichaMonstroResumo(Object.assign({}, base, { bote_serpente_rodadas: 0, bote_serpente_bonus: 3 }), 3);
check('poção expirada não conta', expirada.atributos.find(a => a.k === 'dex').pocao === 0);

const veneno = GS.fichaMonstroResumo(Object.assign({}, base, { efeitos_veneno: [{ operacao: 'reduzir', attr_mon: 'dex', valor: 4 }] }), 3);
check('veneno em DES reduz o bônus e a CA', veneno.atributos.find(a => a.k === 'dex').veneno === 4 && veneno.ca.desVeneno >= 1 && veneno.ca.total < 15);

check('sem equipamento a CA é a da ficha', GS.fichaMonstroResumo({ id: 'x', ac: 12, dex: 10 }, 1).ca.total === 12);
check('monstro nulo → null', GS.fichaMonstroResumo(null, 1) === null);

const ef = GS.efeitosDoItem(anel).map(e => e.k + ':' + e.n);
check('anel: DES +2 e visão +2', ef.includes('dex:2') && ef.includes('visao:2'));
check('armadura: +1 CA', GS.efeitosDoItem(manto).some(e => e.k === 'ca' && e.n === 1));
const ew = GS.efeitosDoItem(espada);
check('arma: ataque, dano e dano extra de fogo', ew.some(e => e.k === 'atq' && e.n === 1) && ew.some(e => e.k === 'dano' && e.n === 1) && ew.some(e => e.k === 'extra' && e.die === '1d4' && e.tipo === 'fire'));
check('resistência de item', GS.efeitosDoItem({ bonuses: [{ effect: 'resist', value: 3, type: 'fire' }] })[0].tipo === 'fire');
check('item sem efeito numérico → lista vazia', GS.efeitosDoItem({ id: 'x', name: 'Pedra' }).length === 0);
check('equipados lista cada peça vestida com seus efeitos', GS.fichaMonstroResumo(base, 1).equipados.some(e => e.item.id === 'anel_aguia' && e.efeitos.length === 2));
check('efeitos ativos trazem a duração da poção', GS.fichaMonstroResumo(comPocao, 1).efeitos.some(e => e.id === 'bote_serpente' && e.rodadas === 4));
console.log(falhas ? `\n${falhas} falha(s)` : '\nok');
process.exit(falhas ? 1 : 0);
