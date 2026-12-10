// Estilo visual "tabuleiro de plástico" (opcional): a escolha, o padrão e a troca de materiais do GLB.
'use strict';
const U = require('./js_teste_util');
let FAIL = 0;
const check = (n, c) => { console.log((c ? '  ✅ ' : '  ❌ ') + n); if (!c) FAIL++; };
const SRC = U.ler('game.js');

// ── [1] A escolha: padrão original; ?estilo= da URL vence e fica salvo ──────────
const ini = SRC.indexOf('const _ESTILO_PLASTICO = (() => {');
const fim = SRC.indexOf('})();', ini) + 5;
const trecho = SRC.slice(ini, fim);
function escolha(search, salvo) {
  const mem = salvo == null ? {} : { lfh_estilo_visual: salvo };
  const ctx = {
    _ESTILO_KEY: 'lfh_estilo_visual',
    location: { search },
    localStorage: { getItem: k => (k in mem ? mem[k] : null), setItem: (k, v) => { mem[k] = v; } },
    URLSearchParams,
  };
  const valor = new Function(...Object.keys(ctx), trecho + '\nreturn _ESTILO_PLASTICO;')(...Object.values(ctx));
  return { valor, mem };
}
check('sem parâmetro e sem escolha salva: estilo original', escolha('', null).valor === false);
check('escolha salva "plastico" liga o estilo', escolha('', 'plastico').valor === true);
check('?estilo=plastico liga e salva a escolha', (r => r.valor === true && r.mem.lfh_estilo_visual === 'plastico')(escolha('?estilo=plastico', null)));
check('?estilo=original vence a escolha salva e a regrava', (r => r.valor === false && r.mem.lfh_estilo_visual === 'original')(escolha('?estilo=original', 'plastico')));
check('valor estranho no parâmetro é ignorado', escolha('?estilo=xyz', null).valor === false);
check('localStorage indisponível cai no original (sem erro)', (() => {
  const ctx = { _ESTILO_KEY: 'k', location: { search: '' }, localStorage: { getItem() { throw new Error('x'); } }, URLSearchParams };
  return new Function(...Object.keys(ctx), trecho + '\nreturn _ESTILO_PLASTICO;')(...Object.values(ctx)) === false;
})());

// ── [2] O seletor do ⚙️ grava a escolha e tira o parâmetro da URL ─────────────────
check('o menu ⚙️ tem o seletor de estilo', SRC.includes('id="cfg-estilo-sel"'));
check('trocar o estilo apaga ?estilo= da URL (senão ele vence a escolha)', /searchParams\.delete\('estilo'\)/.test(SRC));

// ── [3] Troca de materiais do GLB ───────────────────────────────────────────────
class Cor { constructor(r = 1, g = 1, b = 1) { this.r = r; this.g = g; this.b = b; } clone() { return new Cor(this.r, this.g, this.b); } }
class Std {
  constructor(o = {}) { Object.assign(this, { color: new Cor(), roughness: 1, metalness: 0, emissive: new Cor(0, 0, 0), emissiveIntensity: 1, transparent: false, isMeshStandardMaterial: true }, o); }
}
const T = { MeshStandardMaterial: Std };
const { api } = U.executar(SRC, ['_plastificarGLB'], {});
const mk = (m) => ({ isMesh: true, material: m });
function rodar(...mats) {
  const meshes = mats.map(mk);
  api._plastificarGLB(T, { traverse: f => meshes.forEach(f) });
  return meshes.map(x => x.material);
}
const orig = new Std({ roughness: 0.9, metalness: 0.9 });
const [plast] = rodar(orig);
check('material comum vira plástico: mais liso e quase sem metal', plast !== orig && plast.roughness < 0.5 && plast.metalness <= 0.1);
check('a cor original é preservada', plast.color.r === 1);
const chama = new Std({ emissive: new Cor(1, 0.4, 0), emissiveIntensity: 2 });
check('material emissivo (chama/luz) fica intacto', rodar(chama)[0] === chama);
const vidro = new Std({ transparent: true });
check('material transparente fica intacto', rodar(vidro)[0] === vidro);
check('lista de materiais é convertida item a item', (() => { const r = rodar(new Std(), new Std()); return r.length === 2 && r.every(m => m.roughness < 0.5); })());
const dois = (() => { const m = { isMesh: true, material: [new Std(), new Std({ transparent: true })] }; api._plastificarGLB(T, { traverse: f => f(m) }); return m.material; })();
check('mesh com vários materiais converte só os elegíveis', dois[0].roughness < 0.5 && dois[1].transparent === true);
check('objeto que não é mesh é ignorado', (() => { let ok = true; try { api._plastificarGLB(T, { traverse: f => f({ isMesh: false }) }); } catch (e) { ok = false; } return ok; })());

console.log(FAIL ? `\n❌ ${FAIL} falha(s)` : '\n✅ tudo certo');
process.exit(FAIL ? 1 : 0);
