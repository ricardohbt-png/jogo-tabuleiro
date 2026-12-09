// Mestre: status temporários do monstro (GS.statusTemporariosMonstro, função pura).
// Roda da raiz: node tools/test_status_temporarios_monstro_cliente.js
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
const por = (lista, id) => lista.find(s => s.id === id);

console.log('[1] monstro limpo não tem status');
check('sem campos = lista vazia', GS.statusTemporariosMonstro({ id: 'g' }, 3).length === 0);
check('sem monstro não quebra', GS.statusTemporariosMonstro(null, 3).length === 0);

console.log('[2] cada campo vira um status');
const m = {
  id: 'g', invisivel_magico_rodadas: 4, barreira_arcana_rodadas: 3, barreira_arcana_reducao: 5,
  protecao_pocoes_elementais: { fogo: { rodadas: 5, max: 10, restante: 7 } },
  visao_escuro_rodadas: 2, potion_regen_pool: 6, oculto_vela: true, oculto_item_expira_em: 7,
  equipment_attack_bonus: 3, _equip_aplicado: { atk: 1 },
  attacks: [{ name: 'Besta', poison_slots: [{ id: 'v' }, { id: 'v' }, { id: 'v' }] }, { name: 'Soco' }],
};
const st = GS.statusTemporariosMonstro(m, 5);
check('invisível com 4 rodadas', por(st, 'invisivel') && por(st, 'invisivel').rodadas === 4);
check('barreira com redução 5', por(st, 'barreira') && por(st, 'barreira').params.n === 5 && por(st, 'barreira').rodadas === 3);
check('resistência elemental de fogo', por(st, 'resistencia_fogo') && por(st, 'resistencia_fogo').rodadas === 5);
check('visão no escuro', por(st, 'visao_escuro') && por(st, 'visao_escuro').rodadas === 2);
check('regeneração com reserva 6', por(st, 'regeneracao') && por(st, 'regeneracao').params.n === 6);
check('vela: faltam 2 rodadas', por(st, 'oculto_vela') && por(st, 'oculto_vela').rodadas === 2);
check('bônus de poção é o que passa do equipamento (+2)', por(st, 'bonus_pocao') && por(st, 'bonus_pocao').params.n === 2);
check('veneno na Besta com 3 cargas', por(st, 'veneno_0') && por(st, 'veneno_0').params.n === 3 && por(st, 'veneno_0').params.ataque === 'Besta');
check('ataque sem veneno não gera status', !por(st, 'veneno_1'));
check('todo status tem ícone e chave de idioma', st.every(s => s.icone && /^ui\.mestre\.status\./.test(s.nomeChave)));
check('bônus só do equipamento não é "de poção"', !por(GS.statusTemporariosMonstro({ equipment_attack_bonus: 1, _equip_aplicado: { atk: 1 } }, 1), 'bonus_pocao'));
console.log('[2b] poções de atributo viram status com o bônus e as rodadas');
{
  const st2 = GS.statusTemporariosMonstro({ id: 'g', gole_gigante_rodadas: 4, gole_gigante_bonus: 3, bote_serpente_rodadas: 2, bote_serpente_bonus: 5,
    elixir_cavalo_ferro_rodadas: 6, elixir_cavalo_ferro_bonus: 2, sabedoria_liquida_rodadas: 1, sabedoria_liquida_bonus: 4 }, 5);
  check('Gole do Gigante +3 por 4 rodadas', por(st2, 'gole_gigante') && por(st2, 'gole_gigante').params.n === 3 && por(st2, 'gole_gigante').rodadas === 4);
  check('Bote da Serpente', por(st2, 'bote_serpente') && por(st2, 'bote_serpente').params.n === 5);
  check('Elixir do Cavalo de Ferro', por(st2, 'elixir_cavalo_ferro') && por(st2, 'elixir_cavalo_ferro').rodadas === 6);
  check('Sabedoria Líquida', por(st2, 'sabedoria_liquida') && por(st2, 'sabedoria_liquida').rodadas === 1);
  check('poção acabada (0 rodadas) não aparece', !por(GS.statusTemporariosMonstro({ id: 'g', gole_gigante_rodadas: 0, gole_gigante_bonus: 3 }, 5), 'gole_gigante'));
  const L = (() => { const w = global.window; w.LANG_STRINGS = {}; eval(fs.readFileSync(path.join(__dirname, '..', 'src', 'lang', 'interface.js'), 'utf8')); return w.LANG_STRINGS; })();
  check('cada status tem texto pt e en', ['gole_gigante', 'bote_serpente', 'elixir_cavalo_ferro', 'sabedoria_liquida'].every(k => L['ui.mestre.status.' + k] && L['ui.mestre.status.' + k].pt && L['ui.mestre.status.' + k].en));
}

console.log('[3] toda chave de idioma existe (pt e en)');
{
  global.window.LANG_STRINGS = {};
  eval(fs.readFileSync(path.join(__dirname, '..', 'src', 'lang', 'interface.js'), 'utf8'));
  const L = global.window.LANG_STRINGS;
  for (const s of st) check(s.nomeChave + ' traduzida', L[s.nomeChave] && L[s.nomeChave].pt && L[s.nomeChave].en);
  check('rodadas e título', L['ui.mestre.status.rodadas'] && L['ui.mestre.status.titulo']);
}
console.log(`\n${PASS} passaram, ${FAIL} falharam`);
process.exit(FAIL ? 1 : 0);
