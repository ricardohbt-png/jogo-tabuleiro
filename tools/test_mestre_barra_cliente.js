// Mestre: barra de ações e cartão do monstro da vez (modelo, atalhos, acionamento) — comportamento, não forma.
// Roda da raiz: node tools/test_mestre_barra_cliente.js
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
const GS = eval(fs.readFileSync(path.join(__dirname, '..', 'src', 'gameState.js'), 'utf8') + '; GS');
const SRC = U.ler('game.js');

const goblin = (extra = {}) => Object.assign({
  id: 'g1', type: 'goblin', hp: 7, max_hp: 7, control_mode: 'manual',
  attacks: [{ name: 'Espada', atk_bonus: 4, range: 0 }, { name: 'Arco', atk_bonus: 3, range: 4 }],
  special_abilities: [
    { id: 'mira_certeira', name: 'Mira Certeira', action_type: 'acao', source: 'heroi', source_id: 'mira_certeira' },
    { id: 'passiva_x', name: 'Passiva', action_type: 'passiva' },
  ],
  equipment_consumables: [{ id: 'health_potion_small', name: 'Poção', effect: 'heal' }],
}, extra);
const mmBase = (extra = {}) => Object.assign({ mid: 'g1', moves_left: 6, moves_max: 6, acao: null, bonus: false, restante: 50, attack_charges: { 0: 1, 1: 1 } }, extra);
const estadoDe = (m, mm, extra = {}) => Object.assign({ test_mode: true, round: 1, monsters: [m], master_manual: mm }, extra);

// ── [1] monstroDaBarraMestre ────────────────────────────────────────────────
console.log('[1] quem a barra mostra');
const comMestre = (st) => { GS.injectPreviewState(Object.assign({ type: 'game_state', master_pid: 'M', tiles: [[0]], players: [], monsters: [] }, st)); return GS.gameState; };
{
  let st = comMestre(estadoDe(goblin(), mmBase(), { master_pid: 'M' }));
  check('mestre + janela → o monstro', GS.monstroDaBarraMestre(st)?.id === 'g1');
  st = comMestre(estadoDe(goblin(), null, { master_pid: 'M' }));
  check('sem janela → null', GS.monstroDaBarraMestre(st) === null);
  st = comMestre(estadoDe(goblin({ hp: 0 }), mmBase(), { master_pid: 'M' }));
  check('monstro morto → null', GS.monstroDaBarraMestre(st) === null);
  st = comMestre(estadoDe(goblin(), mmBase(), { master_pid: 'M', command_control: mmBase() }));
  delete st.master_manual;
  check('só Comando (command_control) → null', GS.monstroDaBarraMestre(st) === null);
  st = comMestre(estadoDe(goblin(), mmBase(), { master_pid: null }));
  check('não sou o mestre → null', GS.monstroDaBarraMestre(st) === null);
}

// ── [2] modelo dos menus ────────────────────────────────────────────────────
console.log('[2] modelo: pode primeiro, indisponíveis no fim com o motivo');
const ctx = { GS, _esc: s => s, t: (k, p) => k + (p ? JSON.stringify(p) : ''), toast: () => {}, window: {}, document: {},
  GRIMORIO_CLIENT: { relampago: { tipo: 'linha_reflexiva', nome: 'Relâmpago' } }, GRIMORIO_IMPLEMENTADAS_CLIENT: new Set(['relampago']) };
const R = U.executar(SRC, ['_barraMestreModelo', '_barraMestreNome', '_barraMestreMotivo', '_barraMestreAcionar', '_barraMestreAtalho'], ctx);
const api = R.api;
{
  const m = goblin(), mm = mmBase();
  const mod = api._barraMestreModelo(estadoDe(m, mm), m, mm);
  check('Ações: ataques e habilidade ativável habilitados', mod.acoes.pode.map(e => e.id).join() === 'ataque:0,ataque:1,mira_certeira');
  check('Itens: poção habilitada', mod.itens.pode.length === 1 && mod.itens.pode[0].id === 'health_potion_small');
  const gasto = api._barraMestreModelo(estadoDe(m, mmBase({ acao: 'ataque' })), m, mmBase({ acao: 'ataque' }));
  check('ação principal gasta: habilidade vai a indisponíveis com o motivo', gasto.acoes.ind.some(e => e.id === 'mira_certeira' && e.motivo === 'ui.mestre.acao_gasta'));
  check('indisponível nunca precede o habilitado', gasto.acoes.pode.every(e => e.pode) && gasto.acoes.ind.every(e => !e.pode));
  const semNada = goblin({ attacks: [], atk_bonus: null, special_abilities: [{ id: 'p', action_type: 'passiva' }], equipment_consumables: [] });
  const vazio = api._barraMestreModelo(estadoDe(semNada, mm), semNada, mm);
  check('monstro sem nada usável: os dois menus ficam sem entradas habilitadas', vazio.acoes.pode.length === 0 && vazio.itens.pode.length === 0);
}

// ── [3] acionar chama os mesmos caminhos do painel ──────────────────────────
console.log('[3] clique: mesmos caminhos');
{
  const m = goblin(), mm = mmBase();
  const mod = api._barraMestreModelo(estadoDe(m, mm), m, mm);
  R.chamadas.length = 0;
  api._barraMestreAcionar(mod.acoes.pode[1], m);
  const mira = R.chamadas.find(c => c.nome === '_iniciarMiraMestre');
  check('ataque arma a mira (kind attack, ataque certo)', !!mira && mira.args[0].kind === 'attack' && mira.args[0].attackIndex === 1 && mira.args[0].caster === m);
  R.chamadas.length = 0;
  api._barraMestreAcionar(mod.acoes.pode[2], m);
  const hab = R.chamadas.find(c => c.nome === '_mestreAtivarHabilidade');
  check('habilidade chama _mestreAtivarHabilidade(m, id)', !!hab && hab.args[0] === m && hab.args[1] === 'mira_certeira');
  R.chamadas.length = 0;
  api._barraMestreAcionar(mod.itens.pode[0], m);
  const it = R.chamadas.find(c => c.nome === '_mestreUsarItemFicha');
  check('item chama _mestreUsarItemFicha(m, id)', !!it && it.args[0] === m && it.args[1] === 'health_potion_small');
}

// Sacudida Brutal deve estar disponível também na janela Manual da partida;
// o servidor resolve a presa agarrada e não precisa de mira.
{
  const m = goblin({ id: 'mata', type: 'tirano_da_mata', special_abilities: [
    { id: 'sacudida_brutal', name: 'Sacudida Brutal', action_type: 'acao', cooldown_turns: 5, damage: '4d6' },
  ] });
  const mm = mmBase({ mid: 'mata' });
  const st = estadoDe(m, mm, { test_mode: false });
  const mod = api._barraMestreModelo(st, m, mm);
  const sacudida = mod.acoes.pode.find(e => e.id === 'sacudida_brutal');
  check('barra habilita Sacudida Brutal no Mestre Manual da partida', !!sacudida);
  if (sacudida) {
    R.chamadas.length = 0;
    api._barraMestreAcionar(sacudida, m);
    const hab = R.chamadas.find(c => c.nome === '_mestreAtivarHabilidade');
    check('clique envia Sacudida Brutal sem abrir mira', !!hab && hab.args[0] === m && hab.args[1] === 'sacudida_brutal');
  } else check('clique envia Sacudida Brutal sem abrir mira', false);
}

// ── [4] atalhos ─────────────────────────────────────────────────────────────
console.log('[4] atalhos 1–9');
{
  const m = goblin({ attacks: [{ name: 'Golpe', atk_bonus: 2, range: 0 }, { name: 'Golpe', atk_bonus: 2, range: 0 }] }), mm = mmBase();
  const mod = api._barraMestreModelo(estadoDe(m, mm), m, mm);
  R.chamadas.length = 0;
  const ok = api._barraMestreAtalho(2, 'acoes', mod, m);
  const mira = R.chamadas.find(c => c.nome === '_iniciarMiraMestre');
  check('nomes repetidos não se confundem: 2 aponta o 2º ataque', ok && mira && mira.args[0].attackIndex === 1);
  check('número além das entradas habilitadas não faz nada', api._barraMestreAtalho(9, 'acoes', mod, m) === false);
  const gasto = api._barraMestreModelo(estadoDe(m, mmBase({ acao: 'ataque' })), m, mmBase({ acao: 'ataque' }));
  R.chamadas.length = 0;
  check('entrada indisponível não é atingida pelo atalho', api._barraMestreAtalho(3, 'acoes', gasto, m) === false || !R.chamadas.some(c => c.nome === '_mestreAtivarHabilidade'));
}

// ── [5] aba IA ──────────────────────────────────────────────────────────────
console.log('[5] aba IA');
{
  const m = goblin();
  const sem = GS.opcoesIa(m, null);
  check('sem janela: as duas opções desabilitadas', !sem.jogaEste.habilitado && !sem.depoisAuto.habilitado);
  const livre = GS.opcoesIa(m, mmBase());
  check('janela sem toque: joga este turno habilitado; depois-auto também joga agora', livre.jogaEste.habilitado && livre.depoisAuto.habilitado && livre.depoisAuto.tambemJogaAgora);
  const tocado = GS.opcoesIa(m, mmBase({ tocou: true }));
  check('janela com toque: joga este turno desabilitado com o motivo', !tocado.jogaEste.habilitado && tocado.jogaEste.motivo === 'ui.mestre.ia.ja_agiu');
  check('janela com toque: depois-auto vale, mas só a partir do próximo turno', tocado.depoisAuto.habilitado && !tocado.depoisAuto.tambemJogaAgora);
  const outro = GS.opcoesIa(goblin({ id: 'g2' }), mmBase());
  check('monstro diferente do da janela: tudo desabilitado', !outro.jogaEste.habilitado && !outro.depoisAuto.habilitado);
}
{
  const enviados = [];
  const GS2 = Object.assign({}, GS, { mestreIaJoga: (id, o) => enviados.push([id, o && o.auto]) });
  const fakeDoc = { createElement: () => { const e = { className: '', dataset: {}, set innerHTML(v) { e._html = v; }, get innerHTML() { return e._html; } }; return e; } };
  const R2 = U.executar(SRC, ['_barraMestrePopIa'], { GS: GS2, _esc: s => s, t: k => k, toast: () => {}, document: fakeDoc, _barraFechar: () => {} });
  const pop = { filhos: null, replaceChildren(...f) { this.filhos = f; } };
  const m = goblin();
  R2.api._barraMestrePopIa(pop, m, mmBase());
  pop.filhos[0].onclick();
  pop.filhos[1].onclick();
  check('"A IA joga este turno" envia sem auto', enviados[0] && enviados[0][0] === 'g1' && !enviados[0][1]);
  check('"Deixar com a IA daqui para frente" envia auto:true', enviados[1] && enviados[1][1] === true);
  check('sem toque a segunda mostra "joga este turno e os próximos"', /depois_auto_agora/.test(pop.filhos[1].innerHTML));
  R2.api._barraMestrePopIa(pop, m, mmBase({ tocou: true }));
  check('com toque a segunda mostra "a partir do próximo"', /depois_auto_depois/.test(pop.filhos[1].innerHTML));
  check('com toque a primeira mostra o motivo e fica desabilitada', /ja_agiu/.test(pop.filhos[0].innerHTML) && /is-off/.test(pop.filhos[0].className));
  enviados.length = 0; pop.filhos[0].onclick();
  check('clicar na primeira desabilitada não envia nada', enviados.length === 0);
}

// ── [6] aba Magias ──────────────────────────────────────────────────────────
console.log('[6] aba Magias');
{
  const mago = goblin({ monster_spells: [{ id: 'relampago', limit_mode: 'cooldown', cooldown_turns: 6 }] });
  const mm = mmBase();
  const mod = api._barraMestreModelo(estadoDe(mago, mm), mago, mm);
  check('o modelo tem o menu magias com a magia da ficha', mod.magias && mod.magias.pode.map(e => e.id).join() === 'relampago');
  R.chamadas.length = 0;
  api._barraMestreAcionar(mod.magias.pode[0], mago);
  const mg = R.chamadas.find(c => c.nome === '_mestreAtivarMagia');
  check('magia chama _mestreAtivarMagia(m, id) (mesma mira da janela de magias)', !!mg && mg.args[0] === mago && mg.args[1] === 'relampago');
  R.chamadas.length = 0;
  check('atalho 1 no menu magias lança a magia', api._barraMestreAtalho(1, 'magias', mod, mago) && R.chamadas.some(c => c.nome === '_mestreAtivarMagia'));
  const semMagia = api._barraMestreModelo(estadoDe(goblin(), mm), goblin(), mm);
  check('monstro sem magias: menu magias vazio', semMagia.magias.pode.length === 0 && semMagia.magias.ind.length === 0);

  const desenha = (m) => {
    const bar = { dataset: {}, hidden: true, innerHTML: '', querySelectorAll: () => [], querySelector: () => ({}) };
    const R3 = U.executar(SRC, ['_renderBarraMestre', '_barraMestreModelo'], Object.assign({}, ctx, {
      document: { getElementById: id => id === 'turn-actions-bar' ? bar : null }, _barraMenuAberto: null }));
    R3.api._renderBarraMestre(estadoDe(m, mm), m);
    return bar.innerHTML;
  };
  check('monstro com magias: a barra tem a aba Magias', /data-menu="magias"/.test(desenha(mago)));
  check('monstro sem magias: a barra não mostra a aba', !/data-menu="magias"/.test(desenha(goblin())));
}

// ── [7] altura do monstro voador ────────────────────────────────────────────
console.log('[7] altura do monstro voador');
{
  const harpia = (extra = {}) => goblin(Object.assign({ type: 'harpia', voo: true, altura: 3, altura_max: 10, custo_mov_altura: 1 }, extra));
  const mm = mmBase();
  check('monstro sem voo: sem controle de altura', GS.opcoesAlturaMonstro(goblin(), mm) === null);
  check('fora da janela do monstro: sem controle', GS.opcoesAlturaMonstro(harpia(), mmBase({ mid: 'outro' })) === null);
  let o = GS.opcoesAlturaMonstro(harpia(), mm);
  check('voando no meio: sobe e desce, com altura, limite e custo', o && o.podeSubir && o.podeDescer && o.altura === 3 && o.max === 10 && o.custo === 1);
  check('risco de queda da altura atual', o.risco && o.risco.faixa === 'baixo' && o.risco.expressao === '2d6');
  o = GS.opcoesAlturaMonstro(harpia({ altura: 0 }), mm);
  check('no chão não desce', o.podeSubir && !o.podeDescer && o.motivoDescer === 'ui.mestre.altura_no_chao' && o.risco === null);
  o = GS.opcoesAlturaMonstro(harpia({ altura: 6, altura_max: 6 }), mm);
  check('no limite não sobe', !o.podeSubir && o.podeDescer && o.motivoSubir === 'ui.mestre.altura_no_teto');
  o = GS.opcoesAlturaMonstro(harpia({ custo_mov_altura: 2 }), mmBase({ moves_left: 1 }));
  check('sem movimento para o custo: nem sobe nem desce', !o.podeSubir && !o.podeDescer && o.motivoSubir === 'ui.mestre.altura_sem_movimento');
  o = GS.opcoesAlturaMonstro(harpia({ pode_alterar_altura: false }), mm);
  check('altura fixa: travado, com o motivo', o.fixa && !o.podeSubir && !o.podeDescer && o.motivoSubir === 'ui.mestre.a_altura_desta_criatura_e_fixa');
  o = GS.opcoesAlturaMonstro(harpia({ perde_turno: true }), mm);
  check('imobilizado: travado', !o.podeSubir && o.motivoSubir === 'ui.mestre.altura_imobilizado');

  const enviados = [], avisos = [];
  const GS3 = Object.assign({}, GS, { alterarAltura: (d, id) => enviados.push([d, id]) });
  const botoes = [];
  const fazBar = () => ({ dataset: {}, hidden: true, innerHTML: '',
    querySelectorAll: sel => sel === '.tam-altura-btn' ? botoes : [], querySelector: () => ({}) });
  const desenha = (m, mmx) => {
    const bar = fazBar();
    botoes.length = 0;
    const R4 = U.executar(SRC, ['_renderBarraMestre', '_barraMestreModelo', '_barraMestreAltura'], Object.assign({}, ctx, {
      GS: Object.assign({}, GS3, { gameState: estadoDe(m, mmx), monstroDaBarraMestre: () => m }),
      toast: (msg) => avisos.push(msg), _barraLigarTip: () => {},
      document: { getElementById: id => id === 'turn-actions-bar' ? bar : null }, _barraMenuAberto: null }));
    R4.api._renderBarraMestre(estadoDe(m, mmx), m);
    const html = bar.innerHTML;
    for (const d of (html.match(/data-altura="(-?1)"/g) || [])) botoes.push({ dataset: { altura: d.match(/-?1/)[0] } });
    R4.api._renderBarraMestre(estadoDe(m, mmx), m);
    return { html, R4 };
  };
  let { html } = desenha(harpia(), mm);
  check('monstro voador: a barra tem o controle de altura com a altura atual', /tam-altura/.test(html) && /3\/10|>3</.test(html));
  check('o controle traz subir e descer', /data-altura="1"/.test(html) && /data-altura="-1"/.test(html));
  check('monstro sem voo: sem controle de altura', !/tam-altura/.test(desenha(goblin(), mm).html));
  desenha(harpia(), mm);
  enviados.length = 0;
  botoes.find(b => b.dataset.altura === '1').onclick();
  check('clicar em subir manda alterar_altura +1 deste monstro', enviados.length === 1 && enviados[0][0] === 1 && enviados[0][1] === 'g1');
  desenha(harpia({ altura: 0 }), mm);
  enviados.length = 0; avisos.length = 0;
  botoes.find(b => b.dataset.altura === '-1').onclick();
  check('descer no chão não envia e avisa o motivo', enviados.length === 0 && avisos.some(a => /altura_no_chao/.test(a)));

  const R5 = U.executar(SRC, ['_barraMestreTecla', '_barraMestreAltura'], Object.assign({}, ctx, {
    GS: Object.assign({}, GS3, { gameState: estadoDe(harpia(), mm), monstroDaBarraMestre: () => harpia() }),
    toast: () => {}, _barraMenuAberto: null, _barraMestreUltimo: null }));
  enviados.length = 0;
  let prevenido = 0;
  R5.api._barraMestreTecla({ key: 'PageUp', target: {}, preventDefault: () => prevenido++ });
  R5.api._barraMestreTecla({ key: 'PageDown', target: {}, preventDefault: () => prevenido++ });
  check('PageUp sobe e PageDown desce o monstro da vez', enviados.length === 2 && enviados[0][0] === 1 && enviados[1][0] === -1 && prevenido === 2);
  enviados.length = 0;
  R5.api._barraMestreTecla({ key: 'PageUp', target: { tagName: 'INPUT' }, preventDefault: () => {} });
  check('digitando num campo, PageUp não mexe na altura', enviados.length === 0);

  const R6 = U.executar(SRC, ['_handleAltitudeWheel', '_barraMestreAltura'], Object.assign({}, ctx, {
    GS: Object.assign({}, GS3, { isMyTurn: true, gameState: estadoDe(harpia(), mm), monstroDaBarraMestre: () => harpia() }),
    toast: () => {}, mode3D: true, _mouseRightHeld: true, _localFlightPlayer: () => null,
    _mouseAltitudeWheelAt: 0, performance: { now: () => 1000 } }));
  enviados.length = 0;
  R6.api._handleAltitudeWheel({ deltaY: -100, buttons: 2, preventDefault() {}, stopImmediatePropagation() {} });
  check('botão direito + rodinha para cima sobe o monstro voador da vez', enviados.length === 1 && enviados[0][0] === 1 && enviados[0][1] === 'g1');
}

// ── [8] espaços de magia no cartão do Mestre e detalhe vivo na ficha ─────────
console.log('[8] espaços de magia do monstro: cartão e ficha');
{
  const ctx8 = { GS, _esc: s => s, t: (k, p) => k + (p ? JSON.stringify(p) : ''),
    GRIMORIO_CLIENT: { relampago: { nome: 'Relâmpago' }, sono: { nome: 'Sono' } } };
  const A = U.executar(SRC, ['_espacosMagiaMonstroCartao', '_chipsEspacosMagiaMonstro', '_nomeMagiaMonstro',
    '_textoChapeuArquimagoMonstro', '_detalheVivoMagiaMonstro'], ctx8).api;
  const cfg = (id, extra) => Object.assign({ id, limit_mode: 'encounter', uses_per_combat: 3 }, extra);

  check('monstro sem magia: cartão sem bloco de espaços', A._espacosMagiaMonstroCartao(goblin(), { round: 1 }) === '');
  const trevas = goblin({ type: 'dark_mage', spell_slots_per_combat: 3, spell_slots_remaining: 2,
    monster_spells: [cfg('relampago'), cfg('sono')] });
  let html = A._espacosMagiaMonstroCartao(trevas, { round: 1 });
  check('com reserva: título e restantes/total', /ui\.magia\.slots_titulo/.test(html) && /<b>2\/3<\/b>/.test(html));
  check('com reserva: não repete a lista por magia', !/Relâmpago|Sono/.test(html));
  check('reserva cheia não sai marcada como vazia', !/is-vazio/.test(html));
  html = A._espacosMagiaMonstroCartao({ ...trevas, spell_slots_remaining: 0 }, { round: 1 });
  check('reserva zerada: marcada como vazia', /is-vazio/.test(html) && /<b>0\/3<\/b>/.test(html));

  const kobold = { ...trevas, equipped_items: ['chapeu_arquimago'], spell_slots_remaining: 0, kobold_mago_slot_arquimago_pronto_em: 12 };
  html = A._espacosMagiaMonstroCartao(kobold, { round: 5 });
  check('Chapéu do Arquimago em recarga mostra quando volta', /chapeu_volta/.test(html) && /"n":7/.test(html));
  html = A._espacosMagiaMonstroCartao(kobold, { round: 12 });
  check('Chapéu do Arquimago pronto', /chapeu_pronto/.test(html) && !/chapeu_volta/.test(html));
  check('a rodada vem do estado do jogo', /chapeu_volta/.test(A._espacosMagiaMonstroCartao(kobold, { round: 11 })));

  const xama = goblin({ type: 'goblin_xama', spell_uses: { sono: 1 }, spell_cooldowns: { relampago: 9 },
    monster_spells: [cfg('sono', { uses_per_combat: 2 }), cfg('relampago', { limit_mode: 'cooldown', cooldown_turns: 6 })] });
  html = A._espacosMagiaMonstroCartao(xama, { round: 6 });
  check('sem reserva: uma ficha por magia, com o nome', /Sono <b>1\/2<\/b>/.test(html) && /Relâmpago <b>⏳ 3<\/b>/.test(html));
  html = A._espacosMagiaMonstroCartao(xama, { round: 9 });
  check('recarga vencida mostra "pronta"', /Relâmpago <b>ui\.mestre\.espacos\.pronta<\/b>/.test(html));
  html = A._espacosMagiaMonstroCartao({ ...xama, spell_uses: { sono: 0 } }, { round: 9 });
  check('magia sem usos fica marcada como vazia', /is-vazio">Sono <b>0\/2/.test(html));
  check('magia desconhecida do grimório cai no id', /desconhecida/.test(A._espacosMagiaMonstroCartao(goblin({ monster_spells: [cfg('desconhecida')] }), { round: 1 })));

  const r = GS.espacosMagiaMonstro(xama, 6);
  const por = id => r.magias.find(x => x.id === id);
  check('ficha: magia por usos mostra o que resta', /restam_usos/.test(A._detalheVivoMagiaMonstro(por('sono'))) && /"n":1,"max":2/.test(A._detalheVivoMagiaMonstro(por('sono'))));
  check('ficha: magia em recarga mostra as rodadas que faltam', /recarga_n_rodadas.*"n":3/.test(A._detalheVivoMagiaMonstro(por('relampago'))));
  check('ficha: magia pronta', /pronta/.test(A._detalheVivoMagiaMonstro(GS.espacosMagiaMonstro(xama, 9).magias.find(x => x.id === 'relampago'))));
  check('ficha: pergaminho e magia ausente não ganham detalhe', A._detalheVivoMagiaMonstro({ modo: 'pergaminho' }) === '' && A._detalheVivoMagiaMonstro(undefined) === '');
}

// O cartão do Mestre de fato desenha o resumo (não só o helper isolado).
{
  const hud = { hidden: true, innerHTML: '', classList: { add() {}, remove() {} }, setAttribute() {}, querySelector: () => null };
  const ctx9 = { GS, _esc: s => s, _escAttr: s => s, t: (k, p) => k + (p ? JSON.stringify(p) : ''), _assetURL: s => s,
    _retratoDoAtor: () => '', _statusCardHTML: () => '', abrirFichaMonstro: () => {},
    GRIMORIO_CLIENT: { sono: { nome: 'Sono' } } };
  const B = U.executar(SRC, ['_renderCartaoMestre', '_espacosMagiaMonstroCartao', '_chipsEspacosMagiaMonstro', '_nomeMagiaMonstro', '_textoChapeuArquimagoMonstro'], ctx9).api;
  const conj = goblin({ spell_slots_per_combat: 3, spell_slots_remaining: 1, monster_spells: [{ id: 'sono', limit_mode: 'encounter', uses_per_combat: 3 }] });
  B._renderCartaoMestre(hud, conj, mmBase(), { round: 2 });
  check('cartão do Mestre mostra os espaços do conjurador', /turn-mon-slots/.test(hud.innerHTML) && /<b>1\/3<\/b>/.test(hud.innerHTML));
  B._renderCartaoMestre(hud, goblin(), mmBase(), { round: 2 });
  check('cartão de monstro que não conjura não ganha o bloco', !/turn-mon-slots/.test(hud.innerHTML));
}

console.log(`\n${FAIL ? '❌ FALHOU' : '✅ OK'} (${PASS} ok, ${FAIL} falha)`);
process.exit(FAIL ? 1 : 0);
