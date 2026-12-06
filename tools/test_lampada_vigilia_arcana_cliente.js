// Gating de monstros revelados pela Lâmpada da Vigília Arcana.
'use strict';
const fs = require('fs');
const path = require('path');
const game = fs.readFileSync(path.join(__dirname, '..', 'game.js'), 'utf8');
const U = require('./js_teste_util');
const { api } = U.executar(U.ler('src/gameState.js'), ['monstroOcultoParaHeroi']);
let pass = 0, fail = 0;
function check(label, ok) {
  if (ok) { pass++; console.log('  ✅ ' + label); }
  else { fail++; console.log('  ❌ ' + label); }
}

const start = game.indexOf('function _monstroOcultadoParaJogador(');
const end = game.indexOf('\n}', start);
let ocultado = null;
const GS = { isMaster: () => false, monstroOcultoParaHeroi: api.monstroOcultoParaHeroi };
if (start >= 0 && end > start) {
  ocultado = new Function('GS', `${game.slice(start, end + 2)}; return _monstroOcultadoParaJogador;`)(GS);
}
check('há uma regra pura para ocultação do monstro no cliente', typeof ocultado === 'function');
if (ocultado) {
  check('sem lâmpada, um monstro nas sombras segue oculto',
    ocultado({ invisivel_sombras: true, revealed_by_arcane_vigilance: false }));
  check('a lâmpada permite ver e selecionar o monstro sem remover seu estado',
    !ocultado({ invisivel_sombras: true, revealed_by_arcane_vigilance: true }));
  check('o mestre conserva a visualização normal',
    (GS.isMaster = () => true, !ocultado({ invisivel_sombras: true })));
  GS.isMaster = () => false;
}

check('ataque por clique e gamepad respeita a revelação',
  game.includes('_monstroOcultadoParaJogador(target)')
    && game.includes('!_monstroOcultadoParaJogador(monster)'));
check('realce de ataque e renderização 2D/3D respeitam a revelação',
  (game.match(/_monstroOcultadoParaJogador\(m\)/g) || []).length >= 7);
const monstro = { id: 'm1', invisivel_magico: true };
GS.gameState = { visao_do_oculto: { pedro: ['m1'] } };
GS.myPid = 'pedro';
check('Pedro vê o monstro invisível pela Visão do Oculto', !ocultado(monstro));
GS.myPid = 'richard';
check('trocar para Richard oculta o monstro com o mesmo estado recebido', ocultado(monstro));
GS.myPid = 'pedro';
GS.gameState = { visao_do_oculto: {} };
check('perder a linha de visão remove a revelação sem apagar a invisibilidade', ocultado(monstro));

console.log(`\n=== ${pass} passaram, ${fail} falharam ===`);
process.exit(fail ? 1 : 0);
