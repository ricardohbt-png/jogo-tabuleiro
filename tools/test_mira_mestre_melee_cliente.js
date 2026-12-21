// Mira e clique do Mestre num golpe corpo a corpo: a mira pinta exatamente as casas
// que o clique (`_monsterAttackInRangeClient`) e o servidor (`_monster_attack_in_range`)
// aceitam. Antes: 1×1 pintava as 8 casas em volta (e a própria), embora só as 4 ortogonais
// valessem; e criatura 1×2 em linha só contava a âncora (Vela de Fogo, Grotão customizado).
// Roda da raiz: node tools/test_mira_mestre_melee_cliente.js
'use strict';
const U = require('./js_teste_util');
const SRC = U.ler('game.js');
let ok = 0, bad = 0;
const check = (n, c) => { if (c) { ok++; console.log('  ✅ ' + n); } else { bad++; console.log('  ❌ ' + n); } };

const W = 30, H = 30;
const tiles = Array.from({ length: H }, () => Array.from({ length: W }, () => 1));
// monsterTiles: espelho do GS (bloco w×h; orientado em linha para trás da frente).
function monsterTiles(m) {
  const [mx, my] = m.pos;
  if (m.oriented) {
    const f = m.facing || [-1, 0]; const [w, h] = m.size || [2, 1];
    const [width, length] = h === 1 ? [1, w] : [w, h]; const [px, py] = [-f[1], f[0]], out = [];
    for (let d = 0; d < length; d++) for (let l = 0; l < width; l++) out.push([mx - f[0]*d + px*l, my - f[1]*d + py*l]);
    return out;
  }
  const [w, h] = m.size || [1, 1]; const out = [];
  for (let dx = 0; dx < w; dx++) for (let dy = 0; dy < h; dy++) out.push([mx + dx, my + dy]);
  return out;
}
const GS = { gameState: { tiles, players: [], monsters: [] }, monsterTiles, TILE_FLOOR: 1, TILE_DOOR: 2,
  custoVerticalTerreno: () => 0 };
const NOMES = ['_alcanceMiraMestre', '_monsterAttackInRangeClient', '_monsterIs2x2Client', '_isEnemyMonster2x2Client',
  '_monsterHasFrontRowClient', '_monsterOrientedDimensionsClient', '_monsterFrontAttackTilesClient',
  '_monster2x2MeleeAttackTilesClient', '_monsterOrthogonalAttackTilesClient', '_monsterRearAttackTilesClient',
  '_masterMonsterAttackPreviewClient'];
const ctx = { GS, TILE_FLOOR: 1, TILE_DOOR: 2, _alturaEntidadeCli: () => 0,
  _alcanceComAlturaCli: (m, r) => r, _addCheb: () => {}, _mestreLinhaRangeTiles: () => new Set() };
const { api } = U.executar(SRC, NOMES, ctx);

const mira = (m, atk) => [...api._alcanceMiraMestre({ kind: 'attack', caster: m, attackIndex: 0, attackDef: atk, range: atk.reach || 1 }).alcance].sort();
const aceitas = (m, atk) => { const r = []; for (let x = 8; x <= 16; x++) for (let y = 8; y <= 16; y++)
  if (!monsterTiles(m).some(([a, b]) => a === x && b === y) && api._monsterAttackInRangeClient(m, [x, y], atk)) r.push(x + ',' + y); return r.sort(); };

console.log('\n[1] criatura 1×1: a mira pinta as 4 ortogonais, não as 8 em volta');
{
  const g = { id: 'g', type: 'goblin_combatente', pos: [12, 12], size: [1, 1], hp: 10, altura: 0, attacks: [{ name: 'x', reach: 1 }] };
  const m = mira(g, g.attacks[0]);
  check('4 casas', m.length === 4);
  check('sem diagonais e sem a própria casa', !m.includes('11,11') && !m.includes('12,12'));
  check('igual ao que o clique aceita', JSON.stringify(m) === JSON.stringify(aceitas(g, g.attacks[0])));
}

console.log('\n[2] criatura 1×2 em linha (Vela de Fogo): vale o corpo todo');
{
  const v = { id: 'v', type: 'vela_de_fogo', pos: [12, 12], size: [1, 2], oriented: true, facing: [0, 1], hp: 10, altura: 0,
    attacks: [{ name: 'mordida', reach: null }] };
  const c = aceitas(v, v.attacks[0]);
  check('6 casas ortogonais ao redor dos dois quadrados', c.length === 6);
  check('inclui as vizinhas do quadrado de trás (11,11) (13,11) (12,10)',
    ['11,11', '13,11', '12,10'].every(k => c.includes(k)));
  check('a mira pinta o mesmo', JSON.stringify(mira(v, v.attacks[0])) === JSON.stringify(c));
}

console.log('\n[3] criatura 2×2 continua com o perímetro todo');
{
  const ci = { id: 'c', type: 'ciclope', pos: [12, 12], size: [2, 2], hp: 10, altura: 0, attacks: [{ name: 'clava', reach: 2 }] };
  check('32 casas (alcance 2)', mira(ci, ci.attacks[0]).length === 32);
  check('igual ao clique', JSON.stringify(mira(ci, ci.attacks[0])) === JSON.stringify(aceitas(ci, ci.attacks[0])));
}

console.log('\n[4] a zona de ameaça do Mestre (prévia) acompanha o corpo');
{
  const v = { id: 'v', pos: [12, 12], size: [1, 2], oriented: true, facing: [0, 1], hp: 10, attacks: [{ reach: 1 }] };
  const z = api._masterMonsterAttackPreviewClient({ tiles }, v).zone;
  check('6 casas, sem o corpo', z.size === 6 && !z.has('12,12') && !z.has('12,11'));
  check('inclui a vizinha do quadrado de trás', z.has('11,11') && z.has('12,10'));
}

console.log(`\n${ok} ok, ${bad} falhas`);
process.exit(bad ? 1 : 0);
