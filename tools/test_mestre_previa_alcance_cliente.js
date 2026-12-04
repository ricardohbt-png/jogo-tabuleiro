// Prévia de alcance dos ataques no menu do Mestre. node tools/test_mestre_previa_alcance_cliente.js
'use strict';
const U = require('./js_teste_util');
const SRC = U.ler('game.js');
let ok = 0, bad = 0;
const check = (n, c) => { if (c) ok++; else { bad++; console.log('❌', n); } };

function montar(sessao) {
  const ctx = {
    _aimSessionState: { current: sessao },
    window: { _spellHL: { range: new Set(), area: new Set() } },
    _previaAlcanceAtiva: false,
    _alcanceMiraMestre: spec => ({ alcance: new Set([`${spec.caster.pos[0] + 1},${spec.caster.pos[1]}`]), range: 1 }),
    _aplicarSpellHL: () => { ctx.aplicou = (ctx.aplicou || 0) + 1; },
    console,
  };
  return { ctx, api: U.executar(SRC, ['_previaAlcanceMestre', '_previaAlcanceLimpar'], ctx).api };
}
const m = { pos: [3, 3], attacks: [{ name: 'Mordida', range: 1 }] };
let r = montar(null);
r.api._previaAlcanceMestre({ tipo: 'ataque', indice: 0 }, m);
check('mostra o alcance do ataque', r.ctx.window._spellHL.range.has('4,3'));
check('aplicou os realces', r.ctx.aplicou === 1);
r.api._previaAlcanceLimpar();
check('limpa ao sair', r.ctx.window._spellHL.range.size === 0);
r = montar({ kind: 'mestre' });
r.api._previaAlcanceMestre({ tipo: 'ataque', indice: 0 }, m);
check('com mira armada não mexe nos realces', r.ctx.window._spellHL.range.size === 0 && !r.ctx.aplicou);
r = montar(null);
r.api._previaAlcanceMestre({ tipo: 'ataque', indice: 0 }, { attacks: [] });
check('sem posição, nada', r.ctx.window._spellHL.range.size === 0);
console.log(bad ? `❌ ${bad} falha(s)` : `✅ OK (${ok} ok, 0 falha)`);
process.exit(bad ? 1 : 0);
