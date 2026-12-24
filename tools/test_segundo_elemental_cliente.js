// Cliente do Segundo Elemental. Roda da raiz: node tools/test_segundo_elemental_cliente.js
const fs = require('fs'), assert = require('assert');
const { executar } = require('./js_teste_util');
const gs = fs.readFileSync('src/gameState.js', 'utf8');
const game = fs.readFileSync('game.js', 'utf8');

const { elementaisParaDispensar } = executar(gs, ["elementaisParaDispensar"], {}).api;
const fogo = { id: 'e1', summoned_elemental: true, tipo_elemental: 'fogo', vida_atual: 5 };
const agua = { id: 'e2', summoned_elemental: true, tipo_elemental: 'agua', vida_atual: 5 };
const morto = { id: 'e3', summoned_elemental: true, tipo_elemental: 'ar', vida_atual: 0 };
const ids = (me, tipo) => Array.from(elementaisParaDispensar(me, tipo), a => a.id);
const com = { animados: [fogo, agua], guild_owned: { especializacoes: ['clerigo_elemental_2'] } };
assert.deepStrictEqual(ids(com, 'gelo'), ['e1', 'e2']);
assert.deepStrictEqual(ids(com, 'fogo'), []);                       // mesmo tipo: renova
assert.deepStrictEqual(ids({ ...com, animados: [fogo, morto] }, 'gelo'), []);
assert.deepStrictEqual(ids({ animados: [fogo] }, 'agua'), []);      // sem a especialização
assert.deepStrictEqual(ids(null, 'gelo'), []);

// A conjuração pergunta antes de enviar e manda a escolha.
for (const nome of ['_conjurarElemental']) assert(game.includes(nome));
const enviados = [], perguntas = [];
const ctx = {
  send: m => enviados.push(m), toast: () => {}, t: k => k, _fecharPickerElemental: () => {},
  _pickerDispensarElemental: (lista, cb) => perguntas.push({ lista, cb }),
  _meVivoNaVez: () => com,
  GS: { elementaisParaDispensar },
};
const { _conjurarElemental } = executar(game, ['_conjurarElemental', '_enviarConjuracaoElemental'], ctx).api;
_conjurarElemental('gelo');
assert.strictEqual(enviados.length, 0);
assert.strictEqual(perguntas.length, 1);
perguntas[0].cb('e2');
assert.deepStrictEqual({ ...enviados[0] },
  { type: 'magia', magia_id: 'conjurar_elemental', tipo_elemental: 'gelo', dispensar_id: 'e2' });
_conjurarElemental('fogo');
assert.deepStrictEqual({ ...enviados[1] },
  { type: 'magia', magia_id: 'conjurar_elemental', tipo_elemental: 'fogo' });
console.log('OK');
