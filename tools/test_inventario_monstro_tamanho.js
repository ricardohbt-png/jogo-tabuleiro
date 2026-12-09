// Inventário do monstro (ficha e menu 🎒 Itens do Mestre): tamanho que dá para ler.
const { ler } = require('./js_teste_util');
const css = ler('game.css'), js = ler('game.js');
let bad = 0, ok = 0;
const check = (nome, c) => { if (c) { ok++; console.log('  ✅', nome); } else { bad++; console.log('  ❌', nome); } };
const regra = sel => { const i = css.indexOf(sel + ' {'); return i < 0 ? '' : css.slice(i, css.indexOf('}', i)); };
const rem = (txt, prop) => { const m = new RegExp(prop + String.raw`\s*:\s*([\d.]+)rem`).exec(txt); return m ? parseFloat(m[1]) : 0; };
const px = (txt, prop) => { const m = new RegExp(prop + String.raw`\s*:\s*([\d.]+)px`).exec(txt); return m ? parseFloat(m[1]) : 0; };

console.log('[1] células e textos');
const grupo = regra('.inv-mon-grupo');
const minCel = /minmax\((\d+)px/.exec(grupo);
check('célula com no mínimo 104 px de largura', !!minCel && Number(minCel[1]) >= 104);
check('altura mínima da célula >= 88 px', px(regra('.inv-mon-cel'), 'min-height') >= 88);
check('ícone de item >= 40 px', px(regra('.inv-mon-ico img'), 'width') >= 40 && px(regra('.inv-mon-ico img'), 'height') >= 40);
check('emoji do item >= 1,8rem', rem(regra('.inv-mon-ico'), 'font-size') >= 1.8);
check('nome do item >= .78rem', rem(regra('.inv-mon-nome'), 'font-size') >= 0.78);
check('rótulo do espaço >= .66rem', rem(regra('.inv-mon-rot'), 'font-size') >= 0.66);
check('quantidade/atalho >= .74rem', rem(regra('.inv-mon-qtd'), 'font-size') >= 0.74 && rem(regra('.inv-mon-n'), 'font-size') >= 0.74);
check('título das seções >= .78rem', rem(regra('.inv-mon-sub'), 'font-size') >= 0.78);

console.log('[2] o menu Itens abre mais largo');
check('menu Itens marca o pop como inventário', /classList\.toggle\('tam-pop-inv'/.test(js));
const pop = regra('.tam-pop-mestre.tam-pop-inv');
check('pop do inventário com largura >= 420 px', px(pop, 'min-width') >= 420);
check('pop do inventário com mais altura', /max-height\s*:\s*(7\d|8\d)vh/.test(pop));

console.log(bad ? `❌ ${bad} falha(s)` : `✅ OK (${ok} ok, 0 falha)`);
process.exit(bad ? 1 : 0);
