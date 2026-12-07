// Avisos de condição: janela completa só na 1ª vez de cada tipo (GS.chaveAvisoCondicao/decidirAviso e a fila).
// Roda da raiz: node tools/test_avisos_condicao.js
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

console.log('\n[1] Quais avisos entram (e quais NUNCA são abreviados)');
const k = GS.chaveAvisoCondicao;
check('silêncio, agarrado, derrubado e presença aterradora', ['silencio', 'agarrado', 'derrubado', 'presenca_aterradora'].every(t => k({ tipo: t }) === t));
check('prisões de teia, cola e piche, cada uma com a sua chave', k({ tipo: 'prisao', prisao_id: 'teia' }) === 'prisao:teia' && k({ tipo: 'prisao', prisao_id: 'cola' }) === 'prisao:cola' && k({ tipo: 'prisao', prisao_id: 'piche' }) === 'prisao:piche');
check('prisão de outra origem não entra', k({ tipo: 'prisao', prisao_id: 'rede' }) === null);
check('sangramento e hemorragia', k({ _condition: true, condition_id: 'sangramento' }) === 'condicao:sangramento' && k({ _condition: true, condition_id: 'hemorragia' }) === 'condicao:hemorragia');
check('petrificação (progressiva) nunca é abreviada', k({ _condition: true, condition_id: 'petrificacao' }) === null);
const semprejanela = [{ tipo_id: 'armadilha_urso' }, { tipo: 'maldicao' }, { tipo: 'atordoado' }, { tipo: 'sono' }, { tipo: 'morte' }, { tipo: 'veneno' },
  { tipo: 'queda' }, { tipo: 'sobrevivencia' }, { tipo: 'afogamento' }, { tipo: 'enfeiticado' }, { tipo_id: 'engolido' }, {}, null];
check('armadilha, maldição, atordoamento, sono, morte, veneno, queda, fome/sede, afogamento, engolido: sempre janela', semprejanela.every(m => k(m) === null));

console.log('\n[2] Decisão por modo');
const vistas = new Set(['silencio']);
check('1ª vez: janela', GS.decidirAviso('agarrado', 'primeira', vistas) === 'janela');
check('já vista: aviso curto', GS.decidirAviso('silencio', 'primeira', vistas) === 'toast');
check('"sempre": janela mesmo já vista', GS.decidirAviso('silencio', 'sempre', vistas) === 'janela');
check('"curto": aviso curto mesmo na 1ª vez', GS.decidirAviso('agarrado', 'curto', vistas) === 'toast');
check('tipo fora da lista: janela em qualquer modo', ['primeira', 'sempre', 'curto'].every(m => GS.decidirAviso(null, m, vistas) === 'janela'));
check('sem conjunto de vistas não quebra', GS.decidirAviso('silencio', 'primeira', undefined) === 'janela');

console.log('\n[3] A fila de avisos (game.js real)');
const game = U.ler('game.js');
function montar(modo, vistasIniciais = []) {
  const armazenado = { lfh_condicoes_vistas: JSON.stringify(vistasIniciais) };
  const janelas = [], toasts = [], agenda = [];
  const ctx = {
    GS, _avisosCondModo: modo, _AVISOS_COND_VISTAS_KEY: 'lfh_condicoes_vistas', _trapQueue: [], _trapShowTimer: null,
    localStorage: { getItem: k2 => (k2 in armazenado ? armazenado[k2] : null), setItem: (k2, v) => { armazenado[k2] = v; } },
    setTimeout: (fn, ms) => { agenda.push(ms); return agenda.length; },
    toast: m => toasts.push(m),
    _showTrapResult: (msg, opts) => { janelas.push({ msg, opts: opts || {} }); return opts && opts.semAbrir ? { titulo: 'Silêncio', resumo: 'Dura até sair da área' } : undefined; },
  };
  const { api } = U.executar(game, ['_advanceTrapQueue', '_avisosCondVistas', '_avisosCondMarcar'], ctx);
  return { api, ctx, janelas, toasts, agenda, armazenado };
}
let m = montar('primeira');
m.ctx._trapQueue.push({ tipo: 'silencio' });
m.api._advanceTrapQueue();
check('1ª vez: abre a janela completa e marca o tipo como visto', m.janelas.length === 1 && !m.janelas[0].opts.semAbrir && m.toasts.length === 0
  && JSON.parse(m.armazenado.lfh_condicoes_vistas).includes('silencio'));
m.ctx._trapQueue.push({ tipo: 'silencio' });
m.api._advanceTrapQueue();
check('2ª vez: não abre janela, mostra o título e o resumo', m.janelas.length === 2 && m.janelas[1].opts.semAbrir === true && m.toasts.join() === 'Silêncio — Dura até sair da área');
m.ctx._trapQueue.push({ tipo: 'derrubado' });
m.api._advanceTrapQueue();
check('outro tipo ainda não visto: janela', m.janelas[2] && !m.janelas[2].opts.semAbrir);
m = montar('primeira', ['silencio']);
m.ctx._trapQueue.push({ tipo_id: 'armadilha_urso' });
m.api._advanceTrapQueue();
check('armadilha: sempre janela, nada é gravado como visto', m.janelas.length === 1 && !m.janelas[0].opts.semAbrir && m.toasts.length === 0
  && JSON.parse(m.armazenado.lfh_condicoes_vistas).join() === 'silencio');
m = montar('sempre', ['silencio']);
m.ctx._trapQueue.push({ tipo: 'silencio' });
m.api._advanceTrapQueue();
check('modo "sempre": janela mesmo com o tipo já visto', m.janelas.length === 1 && !m.janelas[0].opts.semAbrir);
m = montar('curto');
m.ctx._trapQueue.push({ tipo: 'agarrado' });
m.api._advanceTrapQueue();
check('modo "curto": nunca abre janela de condição', m.janelas.length === 1 && m.janelas[0].opts.semAbrir === true && m.toasts.length === 1);
m = montar('curto');
m.ctx._trapQueue.push({ tipo: 'agarrado' }, { tipo: 'silencio' });
m.api._advanceTrapQueue();
check('dois avisos curtos seguidos: o seguinte espera para o primeiro dar tempo de ler', m.agenda.length === 1 && m.agenda[0] >= 1500);
m = montar('primeira');
m.ctx._trapQueue.push({ tipo: 'silencio' });
m.ctx.localStorage.getItem = () => { throw new Error('storage bloqueado'); };
let ok = true; try { m.api._advanceTrapQueue(); } catch (e) { ok = false; }
check('sem localStorage (navegação privada) a fila continua funcionando', ok && m.janelas.length === 1);

console.log('\n[4] Idioma do seletor do ⚙️');
for (const f of ['strings', 'catalogo', 'composto', 'interface', 'erros', 'narracao', 'tutorial']) eval(fs.readFileSync(path.join(raiz, 'src', 'lang', f + '.js'), 'utf8'));
const DICT = global.window.LANG_STRINGS;
for (const key of ['ui.menu.avisos_cond', 'ui.menu.avisos_cond.primeira', 'ui.menu.avisos_cond.sempre', 'ui.menu.avisos_cond.curto', 'ui.menu.avisos_cond_dica'])
  check(`${key} com pt e en`, !!(DICT[key] && DICT[key].pt && DICT[key].en));

console.log(`\n${PASS} ok, ${FAIL} falhas`);
process.exit(FAIL ? 1 : 0);
