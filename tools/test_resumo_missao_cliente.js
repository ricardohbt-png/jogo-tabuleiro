// Resumo da missão no cliente: linhas do quadro, espera pelos slides de
// história e textos em pt/en. Roda da raiz: node tools/test_resumo_missao_cliente.js
'use strict';
const fs = require('fs');
const path = require('path');
const U = require('./js_teste_util');
let PASS = 0, FAIL = 0;
const check = (n, c) => { if (c) { PASS++; console.log('  ✅ ' + n); } else { FAIL++; console.log('  ❌ ' + n); } };

global.WebSocket = class { constructor() { this.readyState = 1; } send() {} close() {} };
global.window = {};
global.localStorage = { getItem: () => null, setItem: () => {}, removeItem: () => {} };
global.location = { search: '', protocol: 'http:', host: 'x' };
global.setTimeout = () => 0; global.clearTimeout = () => {};
const raiz = path.join(__dirname, '..');
const GS = eval(fs.readFileSync(path.join(raiz, 'src', 'gameState.js'), 'utf8') + '; GS');
global.window = { LANG_STRINGS: {} };
eval(fs.readFileSync(path.join(raiz, 'src', 'lang', 'interface.js'), 'utf8'));
const DIC = global.window.LANG_STRINGS;

const resumo = { resultado: 'vitoria', herois: [
  { pid: 'h0', nome: 'Victor', class_id: 'warrior', xp: 150, ouro: 12, itens: 0, dano: 60, maior_golpe: 20, abates: 3, cura: 0, titulo: 'maior_golpe' },
  { pid: 'h1', nome: 'Lewis', class_id: 'cleric', xp: 150, ouro: -5, itens: 2, dano: 0, maior_golpe: 0, abates: 0, cura: 31, titulo: 'cura' },
  { pid: 'h2', nome: 'Pedro', class_id: 'mage', xp: 0, ouro: 0, itens: 0, dano: 0, maior_golpe: 0, abates: 0, cura: 0, titulo: null },
  { pid: 'h3', nome: 'Henrique', class_id: 'bard', xp: 10, ouro: 0, itens: 0, dano: 9, maior_golpe: 5, abates: 0, cura: 0, titulo: 'dano', titulo_tipo: 'pessoal' },
] };

console.log('\n[1] GS.linhasResumoMissao');
const linhas = GS.linhasResumoMissao(resumo);
check('uma linha por herói, na ordem recebida', linhas.map(l => l.pid).join() === 'h0,h1,h2,h3');
check('tipo do título: líder (padrão) ou marca pessoal', linhas[0].tituloTipo === 'lider' && linhas[3].tituloTipo === 'pessoal' && linhas[2].tituloTipo === null);
check('título e o valor que o justifica', linhas[0].titulo === 'maior_golpe' && linhas[0].tituloValor === 20);
check('só números diferentes de zero, na ordem fixa',
  linhas[0].numeros.map(n => n.id).join() === 'xp,ouro,dano,maior_golpe,abates');
check('ouro negativo aparece (gastou mais do que ganhou)', linhas[1].numeros.some(n => n.id === 'ouro' && n.valor === -5));
check('o XP aparece mesmo zerado', linhas[2].numeros.map(n => n.id).join() === 'xp' && linhas[2].titulo === null);
check('resumo vazio ou ausente: nenhuma linha', GS.linhasResumoMissao(null).length === 0 && GS.linhasResumoMissao({}).length === 0);

console.log('\n[2] O quadro espera os slides de encerramento');
const GAME = U.ler('game.js');
function montar(pendente) {
  const corpo = [];
  const doc = {
    getElementById: () => null,
    createElement: () => {
      const el = { innerHTML: '', className: '', id: '', remove() {}, querySelector: () => ({}) };
      return el;
    },
    body: { appendChild: el => corpo.push(el) },
  };
  const r = U.executar(GAME, ['_mostrarResumoMissao', '_resumoAposHistoria'], {
    document: doc, t: k => k, _esc: s => String(s), _imgURL: p => p,
    HERO_PORTRAIT_PATHS: { warrior: 'w.png', cleric: 'c.png', mage: 'm.png' },
    _RESUMO_ICONE: {}, _resumoPendente: null,
    GS: { ...GS, pendingStory: () => pendente.valor },
  });
  return { api: r.api, corpo };
}
const pend = { valor: { key: 'fim:x:0', slides: [{}] } };
let m = montar(pend);
m.api._mostrarResumoMissao(resumo);
check('com slides pendentes, o quadro não abre ainda', m.corpo.length === 0);
pend.valor = null;
m.api._resumoAposHistoria();
check('quando a história fecha, o quadro abre', m.corpo.length === 1);
check('o quadro lista os heróis e os títulos',
  m.corpo[0].innerHTML.includes('Victor') && m.corpo[0].innerHTML.includes('ui.resumo.titulo_heroi.cura')
  && m.corpo[0].innerHTML.includes('ui.resumo.sem_destaque'));
check('a marca pessoal usa o rótulo próprio, não o de líder',
  m.corpo[0].innerHTML.includes('ui.resumo.pessoal') && !m.corpo[0].innerHTML.includes('ui.resumo.titulo_heroi.dano'));
m = montar({ valor: null });
m.api._mostrarResumoMissao(resumo);
check('sem história pendente, abre na hora', m.corpo.length === 1 && m.corpo[0].className === 'is-vitoria');
m = montar({ valor: null });
m.api._mostrarResumoMissao({ ...resumo, resultado: 'derrota' });
check('derrota tem o próprio estilo', m.corpo[0].className === 'is-derrota');
m.api._mostrarResumoMissao({ resultado: 'vitoria', herois: [] });
check('resumo sem heróis não abre quadro', m.corpo.length === 1);

console.log('\n[3] Fiação');
check('mensagem de resumo chega como evento', /case 'mission_summary'/.test(fs.readFileSync(path.join(raiz, 'src', 'gameState.js'), 'utf8')));
check('a vitória abre o quadro pelo evento', /GS\.on\('missionSummary'/.test(GAME));
check('a derrota abre o quadro pelo fim de jogo', U.chamadas(U.funcao(GAME, 'handleGameOver')).includes('_mostrarResumoMissao'));
check('fechar a história pelo botão ou pelo anfitrião libera o quadro',
  U.chamadas(U.funcao(GAME, '_storyComplete')).includes('_resumoAposHistoria')
  && U.chamadas(U.funcao(GAME, 'renderStory')).includes('_resumoAposHistoria'));

console.log('\n[4] Textos em pt e en');
const ids = ['titulo', 'vitoria', 'derrota', 'fechar', 'sem_destaque', 'pessoal',
  ...['maior_golpe', 'dano', 'abates', 'cura', 'itens'].map(k => 'marca.' + k),
  ...['xp', 'ouro', 'itens', 'dano', 'maior_golpe', 'abates', 'cura'].map(k => 'stat.' + k),
  ...['maior_golpe', 'dano', 'abates', 'cura', 'itens'].map(k => 'titulo_heroi.' + k)];
const faltam = ids.filter(k => !(DIC['ui.resumo.' + k] && DIC['ui.resumo.' + k].pt && DIC['ui.resumo.' + k].en));
check('todas as chaves do quadro' + (faltam.length ? ': faltam ' + faltam.join(', ') : ''), faltam.length === 0);
const srv = fs.readFileSync(path.join(raiz, 'server.py'), 'utf8');
const titulosSrv = (srv.match(/MISSAO_TITULOS = \(([^)]*)\)/) || [])[1] || '';
check('todo título do servidor tem texto', titulosSrv.split(',').map(s => s.trim().replace(/"/g, ''))
  .filter(Boolean).every(k => DIC['ui.resumo.titulo_heroi.' + k]));

console.log(`\n${PASS} ok, ${FAIL} falha(s)`);
process.exit(FAIL ? 1 : 0);
