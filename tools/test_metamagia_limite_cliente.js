// Cliente: clicar numa 2ª metamagia sem Tecelagem não a arma. node tools/test_metamagia_limite_cliente.js
const fs = require('fs');
const path = require('path');
const assert = require('assert');
const { executar, constante } = require('./js_teste_util');
const src = fs.readFileSync(path.join(__dirname, '..', 'game.js'), 'utf8').replace(/\r\n/g, '\n');

function cenario(cap, flags) {
  const me = { id: 'm', class_id: 'mage', alive: true, ...flags };
  const enviados = [], avisos = [];
  const ctx = {
    GS: { myPid: 'm', isMyTurn: true, magoTecelagemCap: () => cap,
          gameState: { phase: 'playing', players: [me] } },
    window: {}, document: { getElementById: () => null },
    send: m => enviados.push(m.type), toast: m => avisos.push(m), t: k => k,
    MODIFICADORES_METAMAGIA: ['aprimorar_magia', 'estender_magia', 'fortalecer_magia'],
  };
  const api = executar(src, ['ativarHabilidadeDoMenu', '_flagModificadorMagia',
    '_modificadorMagiaAtivo', '_armarMetamagiasDoMenu'], ctx).api;
  return { me, enviados, avisos, api };
}

let c = cenario(1, { aprimorar_ativo: true });
c.api.ativarHabilidadeDoMenu('estender_magia');
assert.ok(!c.me.estender_ativo, 'sem Tecelagem não arma a 2ª');
assert.deepStrictEqual(c.enviados, []);
assert.strictEqual(c.avisos.length, 1);

c.api.ativarHabilidadeDoMenu('aprimorar_magia');
assert.ok(!c.me.aprimorar_ativo, 'desarmar continua permitido');

c = cenario(2, { aprimorar_ativo: true });
c.api.ativarHabilidadeDoMenu('estender_magia');
assert.ok(c.me.estender_ativo, 'Tecelagem II arma a 2ª');

// troca de seleção: o servidor precisa receber o desarme antes do novo arme
c = cenario(1, { fortalecer_ativo: true });
c.api._armarMetamagiasDoMenu(c.me, ['aprimorar_magia']);
assert.deepStrictEqual(c.enviados, ['fortalecer_magia', 'aprimorar_magia']);
console.log('ok');
