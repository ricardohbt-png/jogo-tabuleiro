// Herói-bot da mesa do editor — cliente: interruptor, botões e relatório (comportamento, não forma).
// Roda da raiz: node tools/test_heroi_bot_cliente.js
'use strict';
const fs = require('fs');
const path = require('path');
const U = require('./js_teste_util');
let PASS = 0, FAIL = 0;
const check = (n, c) => { if (c) { PASS++; console.log('  ✅ ' + n); } else { FAIL++; console.log('  ❌ ' + n); } };

const enviados = [];
global.WebSocket = class {
  constructor() { this.readyState = 1; setTimeout(() => this.onopen && this.onopen(), 0); }
  send(m) { enviados.push(JSON.parse(m)); }
  close() {}
};
global.window = {};
global.localStorage = { getItem: () => null, setItem: () => {}, removeItem: () => {} };
global.location = { search: '', protocol: 'http:', host: 'x' };
const GS = eval(fs.readFileSync(path.join(__dirname, '..', 'src', 'gameState.js'), 'utf8') + '; GS');
const SRC = U.ler('game.js');

// ── [1] mensagens ───────────────────────────────────────────────────────────
console.log('[1] interruptor, rodar e parar enviam as mensagens');
GS.connect('ws://x', 'Mestre', 'test', 'tok');
setTimeout(() => {
  enviados.length = 0;
  GS.testeBotLigar('test_hero_warrior', true);
  GS.testeBotLigar('test_hero_warrior', false);
  GS.testeBotRodar();
  GS.testeBotParar();
  GS.testeBotGrupo(true);
  GS.testeBotGrupo(false);
  GS.testeMesaParar();
  const tipos = enviados.map(m => m.type);
  check('o interruptor liga com o herói e o valor', enviados[0] && enviados[0].type === 'teste_bot_ligar' && enviados[0].hero_id === 'test_hero_warrior' && enviados[0].ligado === true);
  check('o interruptor desliga', enviados[1] && enviados[1].ligado === false);
  check('"Rodar tudo" envia teste_bot_rodar', tipos.includes('teste_bot_rodar'));
  check('"Parar" envia teste_bot_parar', tipos.includes('teste_bot_parar'));
  const grupos = enviados.filter(m => m.type === 'teste_bot_grupo');
  check('"Grupo todo" envia teste_bot_grupo com o valor', grupos.length === 2 && grupos[0].ligado === true && grupos[1].ligado === false);
  check('"Parar" da mesa envia teste_mesa_parar', tipos.includes('teste_mesa_parar'));
  resto();
}, 20);

function resto() {
  // ── [2] linhas do relatório ───────────────────────────────────────────────
  console.log('[2] linhasRelatorioBot');
  const rel = (extra) => Object.assign({
    resultado: 'venceu', rodadas: 4, objetivos: [{ id: 'principal', feito: true }, { id: 'secundario_1', feito: false }],
    pv_final: 17, mortes: 2, travou_em: null,
    acoes: { atacou: 5, curou: 0, moveu: 9, recuou: 0, abriu: 1, invalida: 0, erro: 0 },
  }, extra || {});
  const chaves = (r) => GS.linhasRelatorioBot(r).map(l => l.chave);
  let l = GS.linhasRelatorioBot(rel());
  check('a primeira linha é o resultado', l[0].chave === 'ui.bot.resultado.venceu');
  check('traz rodadas, PV final e mortes com os números', l.find(x => x.chave === 'ui.bot.linha.rodadas').params.n === 4
    && l.find(x => x.chave === 'ui.bot.linha.pv_final').params.n === 17 && l.find(x => x.chave === 'ui.bot.linha.mortes').params.n === 2);
  check('um objetivo por linha, feito ou pendente', chaves(rel()).includes('ui.bot.linha.objetivo_principal_feito') && chaves(rel()).includes('ui.bot.linha.objetivo_secundario_pendente'));
  check('só as ações que aconteceram', chaves(rel()).includes('ui.bot.acao.atacou') && !chaves(rel()).includes('ui.bot.acao.curou'));
  check('sem travamento não há linha de travou', !chaves(rel()).some(c => c.includes('travou_em') || c.includes('causa')));
  l = GS.linhasRelatorioBot(rel({ resultado: 'travou', travou_em: { onde: [6, 3], causa: 'porta_trancada' } }));
  const tr = l.find(x => x.chave === 'ui.bot.linha.travou_em');
  check('travou mostra a casa e a causa', tr && tr.params.x === 6 && tr.params.y === 3 && l.some(x => x.chave === 'ui.bot.causa.porta_trancada'));
  l = GS.linhasRelatorioBot(rel({ herois: [{ id: 'a', nome: 'Guerreiro', pv_final: 7, vivo: true, acoes: {} },
                                            { id: 'b', nome: 'Mago', pv_final: 0, vivo: false, acoes: {} }] }));
  const vivo = l.find(x => x.chave === 'ui.bot.linha.heroi_vivo');
  const caiu = l.find(x => x.chave === 'ui.bot.linha.heroi_caiu');
  check('uma linha por herói: vivo com PV, caído pelo nome', vivo && vivo.params.nome === 'Guerreiro' && vivo.params.pv === 7
        && caiu && caiu.params.nome === 'Mago');
  check('relatório vazio ou nulo não quebra', GS.linhasRelatorioBot(null).length === 0 && GS.linhasRelatorioBot({}).length === 0);

  // ── [3] tudo que o servidor devolve tem texto em pt e en ───────────────────
  console.log('[3] chaves de idioma');
  const lang = {};
  const dir = path.join(__dirname, '..', 'src', 'lang');
  for (const f of fs.readdirSync(dir).filter(n => n.endsWith('.js'))) {
    // Os arquivos de idioma são scripts de navegador: roda cada um com um `window` falso.
    const w = { LANG_STRINGS: lang };
    try { new Function('window', fs.readFileSync(path.join(dir, f), 'utf8'))(w); } catch (e) { /* arquivo fora do padrão */ }
  }
  const tem = (k) => lang[k] && lang[k].pt && lang[k].en;
  const py = fs.readFileSync(path.join(__dirname, '..', 'heroi_bot.py'), 'utf8').split('\r\n').join('\n');
  const corpo = (nome) => { const i = py.indexOf('def ' + nome); const f = py.slice(i + 5).search(/\n    (async )?def /); return f < 0 ? py.slice(i) : py.slice(i, i + 5 + f); };
  const resultados = [...new Set([...corpo('_bot_fim_do_tudo').matchAll(/return "([a-z]+)"/g)].map(m => m[1]).concat(['parado']))];
  const causas = [...new Set([...py.matchAll(/_bot_falhou\(([^\n]*)\)/g)].flatMap(m => [...m[1].matchAll(/"([a-z_]+)"/g)].map(x => x[1])))];
  const acoes = [...new Set([...corpo('_bot_relatorio').matchAll(/"([a-z]+)"/g)].map(m => m[1]).filter(a => ['atacou', 'curou', 'moveu', 'recuou', 'abriu', 'invalida', 'erro'].includes(a)))];
  check('o servidor tem resultados e causas para conferir', resultados.length >= 5 && causas.length >= 3 && acoes.length === 7);
  check('todo resultado tem chave pt e en', resultados.every(r => tem('ui.bot.resultado.' + r)));
  check('toda causa tem chave pt e en', causas.every(c => tem('ui.bot.causa.' + c)));
  check('toda ação do relatório tem chave pt e en', acoes.every(a => tem('ui.bot.acao.' + a)));
  const todas = new Set();
  for (const r of ['venceu', 'travou']) for (const x of GS.linhasRelatorioBot(rel({ resultado: r, travou_em: { onde: [1, 1], causa: 'sem_alvo' },
      herois: [{ id: 'a', nome: 'A', pv_final: 1, vivo: true }, { id: 'b', nome: 'B', pv_final: 0, vivo: false }] }))) todas.add(x.chave);
  check('as chaves novas da interface têm pt e en', ['ui.bot.grupo_ia', 'ui.bot.grupo_manual', 'ui.mesa.andando', 'ui.mesa.parar'].every(tem));
  check('toda linha que o cliente gera tem chave pt e en', [...todas].every(tem));
  check('o erro do servidor tem pt e en', tem('erro.rodar_tudo_sem_heroi'));

  // ── [4] o painel do Mestre ────────────────────────────────────────────────
  console.log('[4] painel do Mestre');
  const heroi = { id: 'test_hero_warrior', name: 'Guerreiro', class_id: 'warrior', test_hero: true, alive: true };
  const painel = (bot, players, extra) => {
    const R = U.executar(SRC, ['_esc', '_escAttr', '_mpSecaoBot'], { t: k => k, GS: { bot: () => bot }, window: {} });
    return R.api._mpSecaoBot(Object.assign({ test_mode: true, players: players || [heroi] }, extra || {}));
  };
  const mago = { id: 'test_hero_mage', name: 'Mago', class_id: 'mage', test_hero: true, alive: true };
  let h = painel({ herois: [], velocidade: 'normal', rodando: false, relatorio: null });
  check('há um interruptor por herói de teste', /mestre-bot-btn/.test(h) && /data-hero-id="test_hero_warrior"/.test(h));
  check('"Rodar tudo" aparece com herói de teste mesmo sem marcar (os manuais jogam pela IA na corrida)', /mestre-bot-rodar/.test(h) && !/mestre-bot-parar/.test(h));
  h = painel({ herois: ['test_hero_warrior', 'test_hero_mage'] }, [heroi, mago]);
  check('vários heróis marcados ao mesmo tempo', (h.match(/mestre-bot-btn mp-linha atk armado/g) || []).length === 2);
  check('há os botões de grupo todo em IA e todo manual', /mestre-bot-grupo[^>]*data-ligado="1"/.test(h) && /mestre-bot-grupo[^>]*data-ligado="0"/.test(h));
  h = painel({ herois: [] }, [heroi], { test_combat: { active: true, auto: true } });
  check('com a mesa andando sozinha aparece o "Parar" da mesa', /mestre-mesa-parar/.test(h));
  h = painel({ herois: [] }, [heroi], { test_combat: { active: true, auto: false } });
  check('sem a mesa andando não há o "Parar" da mesa', !/mestre-mesa-parar/.test(h));
  h = painel({ herois: ['test_hero_warrior'], velocidade: 'tudo', rodando: true, relatorio: null });
  check('rodando aparece "Parar" e some "Rodar tudo"', /mestre-bot-parar/.test(h) && !/mestre-bot-rodar/.test(h));
  check('rodando, o interruptor fica desabilitado (trocar o herói no meio estragaria a corrida)', /mestre-bot-btn[^>]*disabled/.test(h));
  h = painel({ herois: ['test_hero_warrior'], velocidade: 'normal', rodando: false, relatorio: null });
  check('parado, o interruptor está habilitado', !/mestre-bot-btn[^>]*disabled/.test(h));
  h = painel({ herois: [], velocidade: 'normal', rodando: false, relatorio: null }, []);
  check('sem herói de teste a seção explica o que fazer', /ui\.bot\.sem_heroi/.test(h) && !/mestre-bot-btn/.test(h));
  check('herói que não é de teste não ganha interruptor', !/mestre-bot-btn/.test(painel({ herois: [] }, [{ id: 'real', class_id: 'mage', alive: true }])));

  h = painel({ herois: [] }, [{ id: 'x" onmouseover="alert(1)', name: '<b>x</b>', class_id: 'mage', test_hero: true, alive: true }]);
  check('id com aspas não escapa do atributo (sem XSS)', !/onmouseover="/.test(h) && /data-hero-id="x&quot; onmouseover=&quot;alert\(1\)"/.test(h));
  check('o nome do herói é escapado', !/<b>x<\/b>/.test(h));
  check('a dica do botão é só a chave de idioma, sem texto montado', /data-i18n-title="ui\.bot\.automatico_dica"/.test(painel({ herois: [] })) && !/title="[^"]*"/.test(painel({ herois: [] }).replace(/data-i18n-title="[^"]*"/g, '')));

  // ── [5] ligação dos botões e relatório ────────────────────────────────────
  console.log('[5] ligação e relatório');
  const acionados = [];
  const GS2 = { bot: () => ({ herois: ['test_hero_warrior'] }), testeBotLigar: (id, v) => acionados.push(['ligar', id, v]), testeBotRodar: () => acionados.push(['rodar']), testeBotParar: () => acionados.push(['parar']),
                testeBotGrupo: (v) => acionados.push(['grupo', v]), testeMesaParar: () => acionados.push(['mesa_parar']) };
  const mkBtn = (cls, dataset) => ({ dataset: dataset || {}, cls });
  const botoes = { '.mestre-bot-btn': [mkBtn('lig', { heroId: 'test_hero_warrior' }), mkBtn('lig2', { heroId: 'test_hero_mage' })], '.mestre-bot-rodar': [mkBtn('rodar')], '.mestre-bot-parar': [mkBtn('parar')],
                   '.mestre-bot-grupo': [mkBtn('g1', { ligado: '1' }), mkBtn('g0', { ligado: '0' })], '.mestre-mesa-parar': [mkBtn('mp')] };
  const host = { querySelectorAll: s => botoes[s] || [], querySelector: s => (botoes[s] || [])[0] || null };
  const R = U.executar(SRC, ['_mpWireBot'], { GS: GS2, window: {}, renderMasterPanel: () => {} });
  R.api._mpWireBot(host);
  botoes['.mestre-bot-btn'][0].onclick(); botoes['.mestre-bot-rodar'][0].onclick(); botoes['.mestre-bot-parar'][0].onclick();
  check('clicar no herói marcado desliga', acionados[0] && acionados[0][0] === 'ligar' && acionados[0][1] === 'test_hero_warrior' && acionados[0][2] === false);
  check('os botões chamam rodar e parar', acionados[1][0] === 'rodar' && acionados[2][0] === 'parar');
  acionados.length = 0;
  botoes['.mestre-bot-btn'][1].onclick();
  check('clicar num herói não marcado liga (os outros ficam como estão)', acionados[0] && acionados[0][1] === 'test_hero_mage' && acionados[0][2] === true);
  botoes['.mestre-bot-grupo'][0].onclick(); botoes['.mestre-bot-grupo'][1].onclick(); botoes['.mestre-mesa-parar'][0].onclick();
  check('grupo todo em IA e todo manual chamam testeBotGrupo', acionados[1][0] === 'grupo' && acionados[1][1] === true && acionados[2][1] === false);
  check('o "Parar" da mesa chama testeMesaParar', acionados[3] && acionados[3][0] === 'mesa_parar');
  let ov = null;
  const cria = () => { const e = { children: [], id: '', className: '', style: {}, remove() { e.removido = true; }, querySelector: () => ({ set onclick(v) { e.fechar = v; } }) }; return e; };
  const docFalso = { getElementById: () => null, createElement: () => (ov = cria()), body: { appendChild: () => {} }, addEventListener: () => {} };
  const R3 = U.executar(SRC, ['_mostrarRelatorioBot'], { GS, document: docFalso, _esc: s => s, t: (k, p) => k + (p ? JSON.stringify(p) : ''), window: {} });
  R3.api._mostrarRelatorioBot(rel());
  check('o relatório abre um painel #bot-relatorio com o resultado', ov && ov.id === 'bot-relatorio' && /ui\.bot\.resultado\.venceu/.test(ov.innerHTML));
  ov = null; R3.api._mostrarRelatorioBot(null);
  check('relatório nulo não abre nada', ov === null);

  console.log(`\n${FAIL ? '❌ FALHOU' : '✅ OK'} (${PASS} ok, ${FAIL} falha)`);
  process.exit(FAIL ? 1 : 0);
}
