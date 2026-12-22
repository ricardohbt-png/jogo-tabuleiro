// Inspeção de monstros por toque prolongado, equivalente ao clique direito.
// Roda da raiz: node tools/test_toque_prolongado_inspecao.js
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const game = fs.readFileSync(path.join(root, 'game.js'), 'utf8');
const lang = fs.readFileSync(path.join(root, 'src', 'lang', 'interface.js'), 'utf8');
let pass = 0, fail = 0;
function check(name, ok){
  if(ok){ pass++; console.log('  ✅ ' + name); }
  else { fail++; console.log('  ❌ ' + name); }
}

const start2d = game.indexOf('function _setup2DTouch(){');
const end2d = game.indexOf("$('dungeon-canvas').addEventListener('mousemove'", start2d);
const touch2d = game.slice(start2d, end2d);
const start3d = game.indexOf('// ── Toque no 3D:');
const end3d = game.indexOf('// generateTexture(type)', start3d);
const touch3d = game.slice(start3d, end3d);

check('2D abre inspeção após 550 ms sem deslocar o dedo', /setTimeout\([\s\S]{0,260}550\)/.test(touch2d)
  && /_abrirInspecaoMonstro\(tx, ty\)/.test(touch2d));
check('movimento e cancelamento de toque interrompem o gesto no 2D', /if\(moved >= 14\) cancelHold\(\)/.test(touch2d)
  && /touchcancel[\s\S]{0,130}cancelHold\(\)/.test(touch2d));
check('toque prolongado não dispara o clique curto de movimento no 2D', /!longPressed && moved < 14/.test(touch2d));
check('3D abre inspeção usando a posição do toque prolongado', /_inspecionarMonstroNoPonteiro3D\(\{ clientX: _t3x, clientY: _t3y \}\)/.test(touch3d));
check('3D cancela com movimento e suprime clique sintético ao soltar', /_t3moved >= 14/.test(touch3d)
  && /if\(_t3LongPressed\) e\.preventDefault\(\)/.test(touch3d)
  && /!_t3LongPressed && _t3moved < 14/.test(touch3d));
check('texto do Bardo e dica de inspeção explicam toque prolongado', /touch and hold an enemy/.test(lang)
  && /toque e segure um inimigo/.test(lang));

console.log(`\nTotal: ${pass} ok, ${fail} falhas`);
process.exit(fail ? 1 : 0);
