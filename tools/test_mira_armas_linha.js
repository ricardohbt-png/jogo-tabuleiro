// As miras das habilidades de arma têm de achar o inimigo com o estado que o servidor
// realmente manda: só `tiles`, sem `map_w`/`map_h`.
// Roda da raiz: node tools/test_mira_armas_linha.js
'use strict';
const { ler, executar } = require('./js_teste_util');

const src = ler('game.js');
let falhas = 0;
function check(nome, cond) {
  console.log(`  ${cond ? '✅' : '❌'} ${nome}`);
  if (!cond) falhas++;
}

const CASOS = [
  ['beginLightningLineWeapon', { id: 'relampago_de_mao', lightning_line: true }],
  ['beginHorizonShockWeapon', { id: 'bordao_horizonte_partido', horizon_shock: true }],
  ['beginWindLineWeapon', { id: 'alabarda_vendaval', wind_line: true }],
  ['beginTempestadeStaff', { id: 'cajado_tempestade', tempestade_staff: true }],
];

for (const [nome, campos] of CASOS) {
  const arma = { ...campos };
  const me = { id: 'a', pos: [2, 2], gear: { weapon: arma }, weapon: arma };
  const state = {
    tiles: Array.from({ length: 8 }, () => Array(10).fill(1)),
    monsters: [{ id: 'm', hp: 10, pos: [4, 2] }],
  };
  let mira = null;
  const ctx = {
    GS: { me, gameState: state, monsterTiles: m => [m.pos], hasLineOfSight: () => true },
    window: {},
    t: k => k,
    _aimStart: opts => { mira = opts; },
  };
  executar(src, [nome], ctx).api[nome]('weapon');
  const alvos = mira && (mira.area || mira.targets);
  check(`${nome}: abre a mira`, !!mira);
  check(`${nome}: marca o inimigo`, !!alvos && alvos.has('4,2'));
}

console.log(falhas ? `\n${falhas} falha(s)` : '\nOK');
process.exit(falhas ? 1 : 0);
