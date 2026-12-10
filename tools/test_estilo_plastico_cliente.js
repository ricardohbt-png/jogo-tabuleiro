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


// ── [4] Caixa chanfrada das paredes ─────────────────────────────────────────────
class Attr { constructor(a, n) { this.array = a; this.itemSize = n; } }
class Geo { constructor() { this.attrs = {}; } setAttribute(k, v) { this.attrs[k] = v; } }
const TG = { BufferGeometry: Geo, Float32BufferAttribute: Attr };
const { api: apiG } = U.executar(SRC, ['_caixaChanfrada'], {});
const W = 0.97, H = 1.75, D = 0.97, C = 0.05;
const geo = apiG._caixaChanfrada(TG, W, H, D, C);
const P = geo.attrs.position.array, N = geo.attrs.normal.array, UV = geo.attrs.uv.array;
const ntri = P.length / 9;
check('44 triângulos: 6 faces, 12 tiras de aresta e 8 cantos', ntri === 44);
check('uma normal e um UV por vértice', N.length === P.length && UV.length / 2 === P.length / 3);
let mn = [1e9, 1e9, 1e9], mx = [-1e9, -1e9, -1e9];
for (let i = 0; i < P.length; i += 3) for (let k = 0; k < 3; k++) { mn[k] = Math.min(mn[k], P[i + k]); mx[k] = Math.max(mx[k], P[i + k]); }
check('mesmas dimensões da caixa original', Math.abs(mx[0] - mn[0] - W) < 1e-6 && Math.abs(mx[1] - mn[1] - H) < 1e-6 && Math.abs(mx[2] - mn[2] - D) < 1e-6);
let todasPraFora = true, unit = true;
for (let t = 0; t < ntri; t++) {
  const i = t * 9; const cx = (P[i] + P[i + 3] + P[i + 6]) / 3, cy = (P[i + 1] + P[i + 4] + P[i + 7]) / 3, cz = (P[i + 2] + P[i + 5] + P[i + 8]) / 3;
  if (N[i] * cx + N[i + 1] * cy + N[i + 2] * cz <= 0) todasPraFora = false;
  if (Math.abs(Math.hypot(N[i], N[i + 1], N[i + 2]) - 1) > 1e-6) unit = false;
}
check('todas as faces apontam para fora (centro da face na direção da normal)', todasPraFora);
check('normais unitárias', unit);
// A normal armazenada concorda com a orientação dos vértices (sentido anti-horário visto de fora).
let ordemOk = true;
for (let t = 0; t < ntri; t++) {
  const i = t * 9; const ab = [P[i + 3] - P[i], P[i + 4] - P[i + 1], P[i + 5] - P[i + 2]], ac = [P[i + 6] - P[i], P[i + 7] - P[i + 1], P[i + 8] - P[i + 2]];
  const n = [ab[1] * ac[2] - ab[2] * ac[1], ab[2] * ac[0] - ab[0] * ac[2], ab[0] * ac[1] - ab[1] * ac[0]];
  if (n[0] * N[i] + n[1] * N[i + 1] + n[2] * N[i + 2] <= 0) ordemOk = false;
}
check('ordem dos vértices coerente com a normal (face visível de fora)', ordemOk);
check('topo plano continua com normal +Y e UV no intervalo 0 a 1', (() => {
  let achou = false;
  for (let t = 0; t < ntri; t++) { const i = t * 9; if (N[i + 1] > 0.999) { achou = true; for (let k = 0; k < 3; k++) { const u = UV[t * 6 + k * 2], v = UV[t * 6 + k * 2 + 1]; if (u < -1e-6 || u > 1 + 1e-6 || v < -1e-6 || v > 1 + 1e-6) return false; } } }
  return achou;
})());
check('o chanfro tem 45° (normal da tira de aresta com duas componentes iguais)', (() => {
  for (let t = 0; t < ntri; t++) { const i = t * 9; const a = Math.abs(N[i]), b = Math.abs(N[i + 1]), c = Math.abs(N[i + 2]); const q = [a, b, c].filter(x => x > 0.69 && x < 0.72).length; if (q === 2) return true; }
  return false;
})());
check('só o estilo plástico usa a caixa chanfrada', /const wallGeo\s*=\s*_ESTILO_PLASTICO\s*\?\s*_caixaChanfrada/.test(SRC) && /: new T\.BoxGeometry\(TW, WH, TW\)/.test(SRC));


// ── [5] Reflexos (mapa de ambiente) e sombras de contato ─────────────────────────
{
  // _envPlastico é variável de módulo: executa a função real com ela definida no mesmo escopo.
  const rodar = (envExiste, mats) => {
    const meshes = mats.map(m => ({ isMesh: true, material: m }));
    const raiz = { traverse: fn => meshes.forEach(fn) };
    const corpo = 'let _envPlastico = ' + (envExiste ? '{ id: "env" }' : 'null') + ';\n'
      + U.funcao(SRC, '_envPlasticoAplicar') + '\n_envPlasticoAplicar(raiz);';
    new Function('_ENV_INTENSIDADE', 'raiz', corpo)(0.5, raiz);
    return mats;
  };
  const mp = { _plastico: true, envMap: null }, mo = { envMap: null };
  rodar(true, [mp, mo]);
  check('o mapa de ambiente vai só para material plastificado', !!mp.envMap && mp.envMap.id === 'env' && mp.envMapIntensity === 0.5 && mp.needsUpdate === true && mo.envMap === null);
  const mq = { _plastico: true, envMap: null };
  rodar(false, [mq]);
  check('sem mapa de ambiente (sem PMREM) o material fica como está', mq.envMap === null);
}
check('as paredes plásticas recebem o mapa de ambiente', /MeshStandardMaterial\(\{ roughness:0\.42, metalness:0, envMap:_envPlastico/.test(SRC));
check('o reflexo é por material (envMap explícito), não scene.environment', !/scene\.environment\s*=/.test(SRC));
check('o ambiente só nasce no estilo plástico e é reaplicado aos GLB em cache', /if\(_ESTILO_PLASTICO\)\{ try\{ _envPlastico = _criarEnvPlastico/.test(SRC) && /_envPlasticoAplicar\(t\)/.test(SRC));

{
  class V3 { set(x, y, z) { this.v = [x, y, z]; return this; } }
  class Mat4 { compose(P, Q, S) { this.p = P.v; this.s = S.v; return this; } }
  class Inst {
    constructor(geo, mat, cap) { this.geometry = geo; this.material = mat; this.cap = cap; this.mats = []; this.count = 0; this.instanceMatrix = { count: cap, setUsage() {}, needsUpdate: false }; this.userData = {}; }
    setMatrixAt(i, m) { this.mats[i] = { p: m.p, s: m.s }; }
  }
  const T = {
    InstancedMesh: Inst, Matrix4: Mat4, Vector3: V3, Quaternion: class {}, DynamicDrawUsage: 1,
    PlaneGeometry: class { rotateX() {} dispose() {} }, MeshBasicMaterial: class { constructor(o) { Object.assign(this, o); } dispose() {} },
  };
  const cena = { removes: [], add() {}, remove(o) { this.removes.push(o); } };
  const g3 = { T, scene: cena };
  const { api } = U.executar(SRC, ['_aoAtualizar'], { g3, _aoTextura: () => ({ tex: 1 }) });
  api._aoAtualizar('aoX', [{ x: 1, y: 0.2, z: 2, w: 1, h: 1 }, { x: 5, y: 0.2, z: 6, w: 2, h: 3 }]);
  const inst = g3.aoX;
  check('cria uma instância por peça, com o halo 0,64 maior que o footprint', !!inst && inst.count === 2 && inst.mats[1].s[0] === 2.64 && inst.mats[1].s[2] === 3.64);
  check('a sombra de contato é transparente, sem escrever profundidade', inst.material.transparent === true && inst.material.depthWrite === false);
  check('o halo fica na posição da peça', inst.mats[0].p[0] === 1 && inst.mats[0].p[2] === 2);
  api._aoAtualizar('aoX', []);
  check('lista vazia zera a contagem sem desenhar nada', g3.aoX.count === 0);
  const antes = g3.aoX;
  api._aoAtualizar('aoX', new Array(200).fill(0).map((_, i) => ({ x: i, y: 0, z: 0, w: 1, h: 1 })));
  check('lista maior que a capacidade recria a instância e remove a antiga da cena', g3.aoX !== antes && cena.removes.includes(antes) && g3.aoX.count === 200);
  check('sem g3 não faz nada (3D ainda não iniciado)', (() => { const { api: a2 } = U.executar(SRC, ['_aoAtualizar'], { g3: null }); try { a2._aoAtualizar('aoX', [{ x: 0, y: 0, z: 0, w: 1, h: 1 }]); return true; } catch (e) { return false; } })());
}
check('as sombras de contato só são montadas no estilo plástico', (() => { const f = U.funcao(SRC, '_rebuildTileInstances'); const i = f.indexOf("_aoAtualizar('aoParedes'"); return i > 0 && f.lastIndexOf('if(_ESTILO_PLASTICO)', i) > 0; })() && /if\(_ESTILO_PLASTICO\) _aoAtualizar\('aoDecor', _aoDec\)/.test(SRC));
check('decoração pisável, de chão e de parede não projeta sombra de contato', /!d\.pisavel && d\.special !== 'floor' && d\.special !== 'wall'/.test(SRC));


// ── [6] Borda de papelão nas peças de piso (atlas: arte em cima, borda embaixo) ─────────
{
  const ATLAS = 0.2;
  const { api: apiA } = U.executar(SRC, ['_caixaChanfrada'], { ATLAS_BORDA: ATLAS });
  const g = apiA._caixaChanfrada(TG, 0.97, 0.22, 0.97, 0.03, true);
  const P2 = g.attrs.position.array, N2 = g.attrs.normal.array, UV2 = g.attrs.uv.array;
  const nt = P2.length / 9;
  check('piso: 44 triângulos e UV sempre dentro de 0 a 1', nt === 44 && Array.from(UV2).every(v => v >= -1e-6 && v <= 1 + 1e-6));
  let topoOk = true, ladoOk = true, topos = 0, lados = 0;
  for (let t = 0; t < nt; t++) {
    const ny = Math.abs(N2[t * 9 + 1]);
    for (let k = 0; k < 3; k++) {
      const v = UV2[t * 6 + k * 2 + 1];
      if (ny > 0.95) { topos++; if (v < ATLAS - 1e-6) topoOk = false; }
      else { lados++; if (v > ATLAS + 1e-6) ladoOk = false; }
    }
  }
  check('topo e fundo leem a arte impressa (v de 0,2 a 1)', topos > 0 && topoOk);
  check('laterais e chanfros leem a borda do papelão (v de 0 a 0,2)', lados > 0 && ladoOk);
  const sem = apiA._caixaChanfrada(TG, 0.97, 0.22, 0.97, 0.03, false);
  check('sem atlas o UV continua o planar de antes (parede)', Array.from(sem.attrs.uv.array).some(v => v > ATLAS + 0.1));

  // a faixa da borda é pintada só dentro da própria faixa
  const chamadas = [];
  const ctx2 = { fillStyle: '', fillRect: (x, y, w, h) => chamadas.push([x, y, w, h]) };
  const { api: apiB } = U.executar(SRC, ['_pintarBordaPapelao'], {});
  apiB._pintarBordaPapelao(ctx2, 512, 512, 128);
  check('a borda é desenhada só na faixa de baixo do atlas', chamadas.length > 10 && chamadas.every(([x, y, w, h]) => y >= 512 && y + h <= 640 + 1e-6 && x >= 0 && x + w <= 512 + 1e-6));
}
check('o piso de papelão usa a geometria chanfrada só quando a textura é do atlas', /floorGeoPapel\s*&&\s*mat\.map\s*&&\s*mat\.map\._atlas/.test(SRC));
check('as texturas de papelão se marcam como atlas (r128 não tem userData em Texture)', /tex\._atlas = true/.test(SRC) && /out\._atlas = true/.test(SRC) && !/\.userData\.atlas/.test(SRC));
check('a geometria de piso chanfrada só existe no estilo plástico', /const floorGeoPapel = _ESTILO_PLASTICO \? _caixaChanfrada\(T, TW, TH, TW, 0\.03, true\) : null/.test(SRC));

console.log(FAIL ? `\n❌ ${FAIL} falha(s)` : '\n✅ tudo certo');
process.exit(FAIL ? 1 : 0);
