// Mestre: montar cena na mesa — filtros puros, senders e fiação do painel.
// Roda da raiz: node tools/test_mestre_cena_cliente.js
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const U = require('./js_teste_util');
let PASS = 0, FAIL = 0;
const check = (n, c, extra) => { if (c) { PASS++; console.log('  ✅ ' + n); } else { FAIL++; console.log('  ❌ ' + n + (extra ? '\n     ' + extra : '')); } };

const enviados = [];
const sandbox = { window: {}, console, setTimeout, clearTimeout, setInterval, clearInterval,
  localStorage: { getItem: () => null, setItem: () => {}, removeItem: () => {} },
  WebSocket: function () { this.readyState = 1; this.send = m => enviados.push(JSON.parse(m)); this.close = () => {}; } };
sandbox.globalThis = sandbox;
vm.createContext(sandbox);
vm.runInContext(fs.readFileSync('src/gameState.js', 'utf8') + '\n;globalThis.__GS = GS;', sandbox);
const GS = sandbox.__GS;

const estado = { cena_catalogo: {
  monstros: [{ type: 'goblin_combatente', name: 'Goblin Combatente' }, { type: 'orc', name: 'Orc' }, { type: 'jacare', name: 'Jacaré' }],
  itens: [{ id: 'escudo_g', name: 'Escudo Grande', t: 'e' }, { id: 'sword', name: 'Espada Curta', t: 'e' },
          { id: 'health_potion_small', name: 'Poção de Cura Pequena', t: 'c' }] } };

console.log('[1] filtros puros');
check('monstros sem filtro: todos', GS.cenaMonstros(estado, '').length === 3);
check('monstros por texto (sem acento, sem caixa)', GS.cenaMonstros(estado, 'jacare').map(m => m.type).join() === 'jacare');
check('itens equipáveis', GS.cenaItens(estado, '', 'e').length === 2);
check('itens consumíveis por texto', GS.cenaItens(estado, 'cura', 'c').map(i => i.id).join() === 'health_potion_small');
const est2 = { cena_catalogo: { monstros: [], itens: [
  { id: 'sword', name: 'Espada Curta', t: 'e', c: 'arma' },
  { id: 'espada_magica', name: 'Espada Mágica', t: 'e', c: 'arma', m: 1 },
  { id: 'escudo_g', name: 'Escudo Grande', t: 'e', c: 'escudo' },
  { id: 'couro_do_vigor', name: 'Couro do Vigor', t: 'e', c: 'armadura', m: 1 },
  { id: 'anel_x', name: 'Anel X', t: 'e', c: 'anel', m: 1 },
  { id: 'health_potion_small', name: 'Poção de Cura Pequena', t: 'c', c: 'consumivel' }] } };
check('categoria arma', GS.cenaItens(est2, '', 'arma').map(i => i.id).join() === 'sword,espada_magica');
check('categoria armadura', GS.cenaItens(est2, '', 'armadura').map(i => i.id).join() === 'couro_do_vigor');
check('aba Mágicos junta categorias, sem consumível', GS.cenaItens(est2, '', 'magico').map(i => i.id).join() === 'espada_magica,couro_do_vigor,anel_x');
check('busca dentro da categoria', GS.cenaItens(est2, 'mag', 'arma').map(i => i.id).join() === 'espada_magica');
check('categorias na ordem do painel', GS.CENA_CATEGORIAS.join() === 'arma,escudo,armadura,elmo,anel,botas,magico,consumivel');
check('só consumível não é equipável', GS.cenaCategoriaEquipa('consumivel') === false && GS.cenaCategoriaEquipa('magico') === true && GS.cenaCategoriaEquipa('anel') === true);
check('sem catálogo (fora da mesa) devolve lista vazia', GS.cenaMonstros({}, '').length === 0 && GS.cenaItens(null, '', 'e').length === 0);

console.log('[2] fiação servidor × cliente');
const servidor = fs.readFileSync('server.py', 'utf8');
const fonte = fs.readFileSync('src/gameState.js', 'utf8');
for (const t of ['criar_monstro', 'remover_monstro', 'mover_monstro', 'set_pv', 'dar_item', 'largar_item'])
  check('mestre_cena_' + t + ' nos dois lados', fonte.includes("type: 'mestre_cena_" + t + "'") && servidor.includes('t == "mestre_cena_' + t + '"'));
check('cena_catalogo é campo diferível', /ESTADO_DIFERIVEL = \([^)]*"cena_catalogo"/.test(servidor));

console.log('[3] painel só na mesa');
const GAME = U.ler('game.js');
check('aba Cena existe no painel do Mestre', /data-aba="cena"/.test(U.funcao(GAME, 'renderMasterPanel')));
check('handleTileClick trata o modo de clique da cena', /_modoCena/.test(U.funcao(GAME, 'handleTileClick')));
console.log(`\n${PASS} passaram, ${FAIL} falharam`);
process.exit(FAIL ? 1 : 0);
