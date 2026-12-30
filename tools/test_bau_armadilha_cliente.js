// Marca ⚠ no baú com armadilha percebida — node tools/test_bau_armadilha_cliente.js
'use strict';
const assert = require('assert');
const { ler, funcao, executar } = require('./js_teste_util');
const src = ler('game.js');

const textos = [];
const ctx = { save() {}, restore() {}, fillText: (t) => textos.push(t) };
const { api: a2 } = executar(src, ['_desenharMarcaBau2D'], {});
a2._desenharMarcaBau2D(ctx, { id: 'c1' }, 0, 0, 40);
assert.deepStrictEqual(textos, [], 'sem trap_revealed não marca');
a2._desenharMarcaBau2D(ctx, { id: 'c1', trap_revealed: true }, 0, 0, 40);
assert.deepStrictEqual(textos, ['⚠']);

let criadas = 0;
const { api: a3 } = executar(src, ['_sincronizarMarcaBau3D'], {
  _decorTrapBadge3D: () => { criadas++; return { visible: false, position: { set() {} } }; },
});
const mesh = { visible: true, userData: {}, add() {} };
a3._sincronizarMarcaBau3D(mesh, { id: 'c1' });
assert.strictEqual(criadas, 0);
a3._sincronizarMarcaBau3D(mesh, { id: 'c1', trap_revealed: true });
a3._sincronizarMarcaBau3D(mesh, { id: 'c1', trap_revealed: true });
assert.strictEqual(criadas, 1, 'a marca é criada uma vez');
assert.strictEqual(mesh.userData._trapBadge.visible, true);
a3._sincronizarMarcaBau3D(mesh, { id: 'c1' });
assert.strictEqual(mesh.userData._trapBadge.visible, false, 'desarmada: some');
mesh.visible = false;
a3._sincronizarMarcaBau3D(mesh, { id: 'c1', trap_revealed: true });
assert.strictEqual(mesh.userData._trapBadge.visible, false, 'fora do explorado não aparece');

// As duas funções são chamadas pelo desenho dos baús.
assert.ok(src.includes('_desenharMarcaBau2D(ctx, chest, X, Y, CELL);'));
assert.ok(src.includes('_sincronizarMarcaBau3D(g3.chestMeshes[chest.id], chest);'));
console.log('OK');
