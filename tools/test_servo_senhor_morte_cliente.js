// Servo do Senhor da Morte no cliente: alcance dos ataques e lista de habilidades.
// Roda da raiz: node tools/test_servo_senhor_morte_cliente.js
'use strict';
const fs = require('fs');
const vm = require('vm');

const src = fs.readFileSync('src/gameState.js', 'utf8');
const sandbox = {
  window: {}, console,
  WebSocket: function () {},
  localStorage: { getItem: () => null, setItem: () => {}, removeItem: () => {} },
  setTimeout, clearTimeout, setInterval, clearInterval,
};
sandbox.globalThis = sandbox;
vm.createContext(sandbox);
vm.runInContext(src + '\n;globalThis.__GS = GS;', sandbox);
const GS = sandbox.__GS;

let PASS = 0, FAIL = 0;
function check(nome, cond, extra) {
  if (cond) { PASS++; console.log('  ✅ ' + nome); }
  else { FAIL++; console.log('  ❌ ' + nome + (extra ? '\n     ' + extra : '')); }
}

GS.injectPreviewState({
  type: 'game_state', phase: 'playing', master_pid: 'm', current_turn: 'm',
  tiles: Array.from({ length: 8 }, () => Array(8).fill(1)), explored: [], chests: [], players: [],
  monsters: [{ id: 'longe', hp: 5, pos: [4, 1] }, { id: 'perto', hp: 5, pos: [1, 2] },
             { id: 'diagonal', hp: 5, pos: [2, 2] }],
});
const atacaveis = a => GS.animadoAttackTargetTiles({ pos: [1, 1], vida_atual: 8, ...a })
  .map(t => t.targetId).sort().join(',');
const ficha = [{ name: 'Garra' }, { name: 'Arco', range: 6 }];

console.log('\n[1] Alcance');
check('Senhor da Morte usa qualquer ataque da ficha',
  atacaveis({ senhor_da_morte: true, attacks: ficha }) === 'diagonal,longe,perto',
  atacaveis({ senhor_da_morte: true, attacks: ficha }));
check('Animar Mortos básico usa só o primeiro', atacaveis({ attacks: ficha }) === 'perto',
  atacaveis({ attacks: ficha }));

console.log('\n[2] Habilidades');
const grimorio = { relampago: { tipo: 'linha_reflexiva' }, maldicao_corpo_pesado: { tipo: 'alvo_jogador' },
                   barreira_arcana: { tipo: 'buff_self' } };
const impl = new Set(Object.keys(grimorio));
const lista = GS.habilidadesDoServo({
  special_abilities: [
    { id: 'derrubar', action_type: 'passiva', save: 'reflexos', dc: 11 },
    { id: 'bardo_provocacao', action_type: 'acao_bonus' },
    { id: 'arremesso', action_type: 'acao_bonus' },
    { id: 'mestre_dos_mortos', action_type: 'acao' },
    { id: 'disparo_teia', action_type: 'acao', save: 'reflexos', dc: 12 },
    { id: 'x', action_type: 'acao', source: 'heroi' },
  ],
  monster_spells: [{ id: 'relampago' }, { id: 'maldicao_corpo_pesado' }, { id: 'barreira_arcana' }],
}, grimorio, impl);
check('só o que funciona para o dono',
  lista.map(a => a.id).join(',') === 'arremesso,disparo_teia,x,relampago,barreira_arcana',
  lista.map(a => a.id).join(','));
check('magia de si mesmo não pede alvo',
  GS.habilidadeServoPedeAlvo({ id: 'barreira_arcana' }, grimorio) === false);
check('Relâmpago pede alvo', GS.habilidadeServoPedeAlvo({ id: 'relampago' }, grimorio) === true);
check('Mira Certeira não pede alvo', GS.habilidadeServoPedeAlvo({ id: 'mira_certeira' }, grimorio) === false);

console.log(`\n${PASS} passaram, ${FAIL} falharam`);
process.exit(FAIL ? 1 : 0);
