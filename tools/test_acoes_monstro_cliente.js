// Mestre: lista de ações do monstro (GS.acoesDoMonstro, função pura) e fila de iniciativa da mesa do editor.
// Prova de equivalência contra a regra antiga de game.js (_mpAtivavel/_mpCustoDe/_mpRecargaRestante).
// Roda da raiz: node tools/test_acoes_monstro_cliente.js
'use strict';
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const U = require('./js_teste_util');
let PASS = 0, FAIL = 0;
const check = (n, c) => { if (c) { PASS++; console.log('  ✅ ' + n); } else { FAIL++; console.log('  ❌ ' + n); } };

global.WebSocket = class { constructor() { this.readyState = 1; } send() {} close() {} };
global.window = {};
global.localStorage = { getItem: () => null, setItem: () => {}, removeItem: () => {} };
global.location = { search: '', protocol: 'http:', host: 'x' };
global.setTimeout = () => 0; global.clearTimeout = () => {};
const GS = eval(fs.readFileSync(path.join(__dirname, '..', 'src', 'gameState.js'), 'utf8') + '; GS');

// ── Regra antiga, executada do próprio game.js ──────────────────────────────
const SRC = U.ler('game.js');
const TABELAS = ['_MP_HAB_EXTRAIDAS', '_MP_HAB_SEM_MIRA', '_MP_HAB_GIGANTE_TESTE', '_MP_ESMAGAR_PRESO',
  '_MP_SACUDIDA_PRESA', '_MP_TIRANO_TYPES', '_MP_NAO_IMPLEMENTADAS'];
const ctxAntigo = { GS: { gameState: { test_mode: false } } };
for (const n of TABELAS) ctxAntigo[n] = U.constante(SRC, n);
const antigo = U.executar(SRC, ['_mpAtivavel', '_mpCustoDe', '_mpRecargaRestante'], ctxAntigo).api;
const modoTeste = v => { ctxAntigo.GS.gameState.test_mode = v; };

// ── Corpus: bestiário real + casos sintéticos ───────────────────────────────
const bestiario = JSON.parse(execFileSync('python', ['-X', 'utf8', path.join(__dirname, 'dump_monstros_json.py')],
  { encoding: 'utf8', cwd: path.join(__dirname, '..'), maxBuffer: 64 * 1024 * 1024 }));
const sinteticas = [
  { id: 's_magia', action_type: 'magia' }, { id: 's_bonus', action_type: 'acao_bonus', source: 'heroi' },
  { id: 's_livre', action_type: 'acao_livre' }, { id: 's_passiva', action_type: 'passiva' },
  { id: 's_save', action_type: 'acao', save: 'reflexos', dc: 12 }, { id: 's_heroi', action_type: 'acao', source: 'heroi' },
  { id: 's_guilda', action_type: 'acao', source: 'guilda' }, { id: 's_nada', action_type: 'acao' },
  { id: 'golpe_devastador', action_type: 'acao', source: 'heroi', source_id: 'golpe_devastador' },
  ...TABELAS.filter(n => Array.isArray(ctxAntigo[n])).flatMap(n => ctxAntigo[n].map(id => ({ id, action_type: 'passiva' }))),
  ...[...ctxAntigo._MP_HAB_GIGANTE_TESTE, ...ctxAntigo._MP_SACUDIDA_PRESA].map(id => ({ id, action_type: 'acao' })),
];
const tiposComRegra = ['gigante_guerra', 'ciclope', 'tiranossauro_rex', 'tirano_da_mata', 'tirano_ancestral', 'goblin'];
const corpus = [];
for (const b of bestiario) for (const a of b.special_abilities) corpus.push([b.type, a]);
for (const t of tiposComRegra) for (const a of sinteticas) corpus.push([t, a]);

console.log('\n[1] equivalência com a regra antiga de game.js');
{
  let difAtiv = 0, difCusto = 0, total = 0;
  for (const teste of [false, true]) {
    modoTeste(teste);
    for (const [tipo, a] of corpus) {
      const m = { id: 'm1', type: tipo, special_abilities: [a] };
      const mm = { mid: 'm1', acao: null, bonus: false, attack_charges: {} };
      const novo = GS.acoesDoMonstro(m, mm, { test_mode: teste, round: 1 });
      const todas = [...novo.habilidades, ...novo.indisponiveis, ...(novo.magias || [])].filter(x => x.tipo === 'habilidade');
      const entrada = todas.find(x => x.id === a.id);
      const listada = (['atq_mandibula', 'esmagar'].includes(a.id) || (a.action_type && a.action_type !== 'passiva'));
      if (!listada) { if (entrada) difAtiv++; continue; }
      total++;
      if (!entrada || entrada.ativavel !== !!antigo._mpAtivavel(a, m)) difAtiv++;
      if (!entrada || entrada.custo !== antigo._mpCustoDe(a)) difCusto++;
    }
  }
  check(`ativável novo == _mpAtivavel (${total} casos, 0 divergências)`, total > 300 && difAtiv === 0);
  check('custo novo == _mpCustoDe', difCusto === 0);
  modoTeste(false);

  const casosRec = [
    [{ ability_cooldowns: { x: 3 } }, 'x', 1, 3],
    [{ monster_ability_cooldowns: { x: 2 } }, 'x', 1, 2],
    [{ spell_cooldowns: { x: 6 } }, 'x', 4, 2],
    [{ spell_cooldowns: { x: 2 } }, 'x', 4, 0],
    [{}, 'x', 1, 0],
  ];
  let difRec = 0;
  for (const [campos, id, rodada, esperado] of casosRec) {
    const m = { id: 'm1', type: 'goblin', special_abilities: [{ id, action_type: 'acao', source: 'heroi' }], ...campos };
    const mm = { mid: 'm1', acao: null, bonus: false, attack_charges: {} };
    const h = GS.acoesDoMonstro(m, mm, { round: rodada }).habilidades.find(x => x.id === id);
    if (antigo._mpRecargaRestante(m, id, { round: rodada }) !== esperado || !h || h.recarga !== esperado) difRec++;
  }
  check('recarga novo == _mpRecargaRestante (ability, monster_ability, spell_cooldowns)', difRec === 0);
}

console.log('\n[1b] Sacudida Brutal no Mestre Manual fora do test_mode');
{
  const m = { id: 'mata', type: 'tirano_da_mata', special_abilities: [
    { id: 'sacudida_brutal', action_type: 'acao', cooldown_turns: 5, damage: '4d6' },
  ] };
  const ab = m.special_abilities[0];
  const mm = { mid: 'mata', acao: null, bonus: false, attack_charges: {} };
  const r = GS.acoesDoMonstro(m, mm, { test_mode: false, round: 1 });
  const entrada = r.habilidades.find(a => a.id === 'sacudida_brutal');
  check('Sacudida Brutal fica habilitada na janela Manual da partida', !!entrada && entrada.pode);
  check('espelho legado de game.js também a habilita', antigo._mpAtivavel(ab, m) === true);
}

console.log('\n[1c] Esconder-se (Assassino Goblin, Bandido) e Veneno Rápido (Assassino da Serra) e Provocação (Bardo) clicáveis');
{
  for (const [tipo, aid] of [['goblin_assassino', 'hero_rogue_esconder_sombras'], ['bandido', 'bandido_esconder_se'], ['assassino_da_caravana', 'assassino_veneno_rapido'], ['bardo', 'bardo_provocacao']]) {
    const ab = { id: aid, action_type: aid === 'assassino_veneno_rapido' ? 'acao_livre' : 'acao_bonus', source: aid === 'assassino_veneno_rapido' ? 'monstro' : undefined };
    const r = GS.acoesDoMonstro({ id: 'x', type: tipo, special_abilities: [ab] }, { mid: 'x', acao: 'ataque', bonus: false, attack_charges: {} }, { test_mode: false, round: 1 });
    const e = r.habilidades.find(a => a.id === aid);
    check(tipo + ': aparece em Ações e pode usar mesmo com a ação principal gasta', !!e && e.pode && e.custo === (aid === 'assassino_veneno_rapido' ? 'livre' : 'bonus'));
    check(tipo + ': o espelho legado de game.js concorda', antigo._mpAtivavel(ab, { type: tipo }) === true);
  }
}

console.log('\n[2] tabelas do módulo == tabelas de game.js (não divergem)');
{
  // O módulo carrega as tabelas por conta própria; o teste as lê da função pura variando o id.
  const m = { id: 'm1', type: 'goblin' };
  const mm = { mid: 'm1', acao: null, bonus: false, attack_charges: {} };
  let ok = true;
  for (const id of [...ctxAntigo._MP_HAB_EXTRAIDAS, ...ctxAntigo._MP_ESMAGAR_PRESO, ...ctxAntigo._MP_NAO_IMPLEMENTADAS]) {
    m.special_abilities = [{ id, action_type: 'acao' }];
    const r = GS.acoesDoMonstro(m, mm, { round: 1 });
    const nova = [...r.habilidades, ...r.indisponiveis, ...(r.magias || [])].find(x => x.id === id);
    if (!nova || nova.ativavel !== !!antigo._mpAtivavel(m.special_abilities[0], m)) ok = false;
  }
  check('toda habilidade das tabelas antigas tem o mesmo ativável', ok);
}

console.log('\n[3] distribuição e ordem');
{
  const mm = { mid: 'm1', moves_left: 4, moves_max: 6, acao: null, bonus: false, attack_charges: { 0: 0, 1: 2 } };
  const m = { id: 'm1', type: 'goblin', attacks: [{ name: 'Sem carga', num_attacks: 1, atk_bonus: 3 }, { name: 'Com carga', num_attacks: 2, atk_bonus: 4, range: 4 }],
    special_abilities: [
      { id: 'em_recarga', name: 'Rec', action_type: 'acao', source: 'heroi', descricao: 'd1' },
      { id: 'livre_ok', name: 'Livre', action_type: 'acao_livre', source: 'heroi' },
      { id: 'passiva_x', name: 'P', action_type: 'passiva' },
      { id: 'encantar_vampirico', name: 'Enc', action_type: 'acao' },
      { id: 'so_ia', name: 'SoIA', action_type: 'acao' },
    ],
    ability_cooldowns: { em_recarga: 2 },
    equipment_consumables: [{ id: 'b', name: 'Bolsa', effect: 'throwable' }, { id: 'c', name: 'Pao', effect: 'food' }, { id: 'd', name: 'Cura', effect: 'heal' }] };
  const r = GS.acoesDoMonstro(m, mm, { round: 1 });
  check('ataques: o com carga vem antes do sem carga', r.ataques.map(a => a.nome).join() === 'Com carga,Sem carga');
  check('ataque com carga: cargas=2, pode, alcance 4', r.ataques[0].cargas === 2 && r.ataques[0].pode && r.ataques[0].alcance === 4);
  check('ataque sem carga: pode=false', r.ataques[1].cargas === 0 && !r.ataques[1].pode);
  check('habilidades: as usáveis antes da em recarga', r.habilidades.map(a => a.id).join() === 'livre_ok,encantar_vampirico,em_recarga');
  const emRecarga = r.habilidades.find(a => a.id === 'em_recarga');
  check('habilidade em recarga: motivo e parâmetros', emRecarga.motivo === 'ui.mestre.recarga_n_rodadas' && emRecarga.motivoParams.n === 2);
  check('passiva não é listada em lugar nenhum', ![...r.habilidades, ...r.indisponiveis].some(a => a.id === 'passiva_x'));
  check('encanto vampírico disponível no Mestre Manual', r.habilidades.find(a => a.id === 'encantar_vampirico')?.pode);
  check('indisponíveis: só IA, com motivo', r.indisponiveis.find(a => a.id === 'so_ia')?.motivo === 'ui.mestre.ia_apenas');
  check('itens: arremessável usável; comida em indisponíveis',
    r.itens.map(a => a.id).join() === 'b,d' && r.indisponiveis.find(a => a.id === 'c')?.motivo === 'ui.mestre.sem_efeito_em_monstros');
  check('custo do arremessável é principal; da poção, bônus', r.itens[0].custo === 'principal' && r.itens[1].custo === 'bonus');
}

console.log('\n[4] ações gastas e fora da janela');
{
  const m = { id: 'm1', type: 'goblin', attacks: [{ name: 'A', num_attacks: 1 }],
    special_abilities: [{ id: 'hp', name: 'HP', action_type: 'acao', source: 'heroi' }, { id: 'hb', name: 'HB', action_type: 'acao_bonus', source: 'heroi' }],
    equipment_consumables: [{ id: 'g', name: 'Granada', effect: 'throwable' }, { id: 'p', name: 'Pocao', effect: 'heal' }] };
  const base = { mid: 'm1', acao: 'habilidade', bonus: false, attack_charges: { 0: 1 } };
  const r = GS.acoesDoMonstro(m, base, { round: 1 });
  const por = id => [...r.habilidades, ...r.itens].find(a => a.id === id);
  check('ação principal gasta bloqueia habilidade principal e item principal',
    !por('hp').pode && por('hp').motivo === 'ui.mestre.acao_gasta' && !por('g').pode);
  check('ação principal gasta não bloqueia bônus', por('hb').pode && por('p').pode);
  check('principal comprometida com ataque ainda deixa atacar', GS.acoesDoMonstro(m, { ...base, acao: 'ataque' }, { round: 1 }).ataques[0].pode);
  check('principal gasta em habilidade bloqueia o ataque', !r.ataques[0].pode);
  const fora = GS.acoesDoMonstro(m, null, { round: 1 });
  check('fora da janela manual: nada com pode',
    [...fora.ataques, ...fora.habilidades, ...fora.itens].every(a => !a.pode));
  const outro = GS.acoesDoMonstro(m, { ...base, mid: 'outro' }, { round: 1 });
  check('janela de outro monstro: nada com pode', [...outro.ataques, ...outro.habilidades, ...outro.itens].every(a => !a.pode));
}

console.log('\n[5] ataque legado e monstro sem nada');
{
  const mm = { mid: 'm1', acao: null, bonus: false, attack_charges: {} };
  const l = GS.acoesDoMonstro({ id: 'm1', type: 'x', atk_bonus: 5, damage: '1d6' }, mm, { round: 1 });
  check('sem attacks e com atk_bonus: um ataque com nome por chave', l.ataques.length === 1 && l.ataques[0].nomeChave === 'ui.mestre.ataque');
  const v = GS.acoesDoMonstro({ id: 'm1', type: 'x' }, mm, { round: 1 });
  check('monstro sem nada: listas vazias', !v.ataques.length && !v.habilidades.length && !v.itens.length && !v.indisponiveis.length);
}

console.log('\n[7] magias do monstro (aba Magias da barra do Mestre)');
{
  const opc = {
    grimorio: { relampago: { tipo: 'linha_reflexiva', nome: 'Relâmpago', desc: 'raio' }, sono: { tipo: 'area', nome: 'Sono' },
                barreira_arcana: { tipo: 'buff_self', nome: 'Barreira' }, detectar: { tipo: 'utilidade', nome: 'Detectar' },
                x_nao_impl: { tipo: 'alvo', nome: 'X' }, medo: { tipo: 'alvo', nome: 'Medo' }, bola_fogo: { tipo: 'area', nome: 'Bola de Fogo' } },
    implementadas: new Set(['relampago', 'sono', 'barreira_arcana', 'detectar', 'medo', 'bola_fogo']),
  };
  const mm = { mid: 'm1', acao: null, bonus: false, attack_charges: {} };
  const m = { id: 'm1', type: 'dark_mage', monster_spells: [
      { id: 'relampago', limit_mode: 'cooldown', cooldown_turns: 6 }, { id: 'sono', limit_mode: 'encounter', uses_per_combat: 1 },
      { id: 'barreira_arcana', limit_mode: 'encounter', uses_per_combat: 2 }, { id: 'detectar', limit_mode: 'encounter' },
      { id: 'x_nao_impl', limit_mode: 'encounter' }],
    spell_cooldowns: { relampago: 3 }, spell_uses: { sono: 0, barreira_arcana: 1 } };
  const r = GS.acoesDoMonstro(m, mm, { round: 1 }, opc);
  const por = id => r.magias.find(e => e.id === id);
  check('uma entrada por magia da ficha, tipo magia, custo principal',
    r.magias.length === 5 && r.magias.every(e => e.tipo === 'magia' && e.custo === 'principal'));
  check('nome e descrição vêm do grimório', por('relampago').nome === 'Relâmpago' && por('relampago').descricao === 'raio');
  check('magia com uso e sem recarga: pode, com usos/total', por('barreira_arcana').pode && por('barreira_arcana').cargas === 1 && por('barreira_arcana').totalCargas === 2);
  check('recarga: rodadas restantes no motivo', !por('relampago').pode && por('relampago').motivo === 'ui.mestre.recarga_n_rodadas' && por('relampago').motivoParams.n === 2);
  check('sem usos no combate', !por('sono').pode && por('sono').motivo === 'ui.mestre.magia_sem_usos');
  check('magia de utilidade/reação não tem uso manual', !por('detectar').pode && por('detectar').motivo === 'ui.mestre.magia_sem_uso_manual');
  check('magia não implementada', !por('x_nao_impl').pode && por('x_nao_impl').motivo === 'ui.mestre.nao_implementada');
  const gasto = GS.acoesDoMonstro(m, { ...mm, acao: 'ataque' }, { round: 1 }, opc);
  check('ação principal gasta bloqueia a magia', gasto.magias.find(e => e.id === 'barreira_arcana').motivo === 'ui.mestre.acao_gasta');
  const fora = GS.acoesDoMonstro(m, null, { round: 1 }, opc);
  check('fora da janela Manual nenhuma magia pode', fora.magias.every(e => !e.pode));
  check('recarga vencida libera', GS.acoesDoMonstro(m, mm, { round: 3 }, opc).magias.find(e => e.id === 'relampago').pode);

  const kob = { id: 'm1', type: 'kobold_mago', monster_spells: [{ id: 'sono', limit_mode: 'encounter', uses_per_combat: 3 }],
    spell_slots_per_combat: 3, spell_slots_remaining: 0 };
  check('sem espaço de magia (Kobold Mago)', GS.acoesDoMonstro(kob, mm, { round: 5 }, opc).magias[0].motivo === 'ui.mestre.magia_sem_espaco');
  const kobChapeu = { ...kob, equipped_items: ['chapeu_arquimago'], kobold_mago_slot_arquimago_pronto_em: 5 };
  check('o espaço pronto do Chapéu do Arquimago libera', GS.acoesDoMonstro(kobChapeu, mm, { round: 5 }, opc).magias[0].pode);
  check('pergaminho não gasta espaço', GS.acoesDoMonstro({ ...kob, monster_spells: [{ id: 'sono', source: 'scroll', limit_mode: 'encounter' }] }, mm, { round: 5 }, opc).magias[0].pode);

  const nec = { id: 'm1', type: 'necromante', special_abilities: [{ id: 'bola_fogo', name: 'Bola de Fogo', action_type: 'magia' },
    { id: 'golpe_x', name: 'Golpe', action_type: 'acao', source: 'heroi' }] };
  const rn = GS.acoesDoMonstro(nec, mm, { round: 1 }, opc);
  check('habilidade marcada como magia (Necromante) vai para Magias, não para Ações',
    rn.magias.some(e => e.id === 'bola_fogo' && e.tipo === 'habilidade') && !rn.habilidades.some(e => e.id === 'bola_fogo')
    && !rn.indisponiveis.some(e => e.id === 'bola_fogo') && rn.habilidades.some(e => e.id === 'golpe_x'));
  const gig = { id: 'm1', type: 'gigante_runico', monster_spells: [{ id: 'medo', limit_mode: 'encounter', uses_per_combat: 1 }],
    special_abilities: [{ id: 'medo', name: 'Medo', action_type: 'magia' }] };
  const rg = GS.acoesDoMonstro(gig, mm, { round: 1 }, opc);
  check('magia repetida na ficha e nas habilidades (Gigante Rúnico) aparece uma vez, pela ficha de magias',
    rg.magias.filter(e => e.id === 'medo').length === 1 && rg.magias[0].tipo === 'magia' && !rg.habilidades.some(e => e.id === 'medo'));
  check('sem o grimório (opções ausentes) não quebra', GS.acoesDoMonstro(m, mm, { round: 1 }).magias.length === 5);
  check('monstro sem magias: lista vazia', GS.acoesDoMonstro({ id: 'm1', type: 'goblin' }, mm, { round: 1 }, opc).magias.length === 0);
}

console.log('\n[6] fila de iniciativa da mesa do editor');
{
  const fila = [{ kind: 'hero', id: 'h1' }, { kind: 'monster', id: 'm1' }, { kind: 'monster', id: 'm2' }];
  const est = { test_mode: true, test_combat: { active: true, round: 1, queue: fila, index: 1 } };
  const antes = JSON.stringify(est);
  const r = GS.filaIniciativaMesa(est);
  check('fila ativa: 3 entradas, hero vira player', r && r.order.length === 3 && r.order[0].kind === 'player' && r.order[1].kind === 'monster');
  check('current é a entrada do índice', r.current.kind === 'monster' && r.current.id === 'm1');
  check('não altera o estado', JSON.stringify(est) === antes);
  check('fora do test_mode: null', GS.filaIniciativaMesa({ ...est, test_mode: false }) === null);
  check('fila inativa: null', GS.filaIniciativaMesa({ ...est, test_combat: { ...est.test_combat, active: false } }) === null);
  check('índice fora da fila: null', GS.filaIniciativaMesa({ ...est, test_combat: { ...est.test_combat, index: 9 } }) === null);
  check('sem test_combat: null', GS.filaIniciativaMesa({ test_mode: true }) === null);
}

console.log('\n[8] espaços de magia do monstro (resumo no cartão e na ficha do Mestre)');
{
  const cfg = (id, extra) => Object.assign({ id, limit_mode: 'encounter', uses_per_combat: 3 }, extra);
  check('monstro sem magia e sem espaços: null', GS.espacosMagiaMonstro({ id: 'g', type: 'goblin' }, 1) === null);
  check('sem monstro: null', GS.espacosMagiaMonstro(null, 1) === null);

  const mago = { id: 'm', type: 'kobold_mago', spell_slots_per_combat: 3, spell_slots_remaining: 2,
    monster_spells: [cfg('sono'), cfg('relampago')] };
  let r = GS.espacosMagiaMonstro(mago, 4);
  check('com reserva: total e restantes vêm da ficha', r && r.pool && r.pool.total === 3 && r.pool.restantes === 2);
  check('sem chapéu: nada de slot extra', r.chapeu === null);
  check('uma entrada por magia da ficha', r.magias.length === 2 && r.magias.map(x => x.id).join() === 'sono,relampago');

  r = GS.espacosMagiaMonstro({ ...mago, spell_slots_remaining: 9 }, 1);
  check('restantes nunca passa do total', r.pool.restantes === 3);
  r = GS.espacosMagiaMonstro({ ...mago, spell_slots_remaining: undefined }, 1);
  check('reserva ainda sem contagem (monstro recém-montado): cheia', r.pool.restantes === 3);
  r = GS.espacosMagiaMonstro({ ...mago, spell_slots_remaining: 0 }, 1);
  check('reserva zerada: 0/3', r.pool.restantes === 0 && r.pool.total === 3);

  const arq = { ...mago, spell_slots_remaining: 0, equipped_items: ['chapeu_arquimago'], kobold_mago_slot_arquimago_pronto_em: 12 };
  r = GS.espacosMagiaMonstro(arq, 5);
  check('Chapéu do Arquimago em recarga: volta em N rodadas', r.chapeu && !r.chapeu.pronto && r.chapeu.voltaEm === 7);
  r = GS.espacosMagiaMonstro(arq, 12);
  check('Chapéu do Arquimago pronto na rodada marcada', r.chapeu.pronto && r.chapeu.voltaEm === 0);
  r = GS.espacosMagiaMonstro({ ...arq, kobold_mago_slot_arquimago_pronto_em: undefined }, 1);
  check('Chapéu sem marca de recarga: pronto', r.chapeu.pronto);

  // Sem reserva (Necromante, Xamã...): o limite é por magia, usos ou recarga.
  const xama = { id: 'x', type: 'goblin_xama', spell_cooldowns: { relampago: 9 }, spell_uses: { sono: 1 },
    monster_spells: [cfg('sono', { uses_per_combat: 2 }), cfg('relampago', { limit_mode: 'cooldown', cooldown_turns: 6 }), cfg('detectar', { source: 'scroll' })] };
  r = GS.espacosMagiaMonstro(xama, 6);
  check('sem reserva: pool nulo, magias listadas', r.pool === null && r.magias.length === 3);
  const por = id => r.magias.find(x => x.id === id);
  check('magia por usos: restantes/máximo', por('sono').modo === 'usos' && por('sono').usos === 1 && por('sono').usosMax === 2);
  check('magia por recarga: rodadas que faltam', por('relampago').modo === 'recarga' && por('relampago').recarga === 3);
  check('recarga vencida: pronta, sem rodadas', GS.espacosMagiaMonstro(xama, 9).magias.find(x => x.id === 'relampago').recarga === 0);
  check('usos nunca usados: cheios', GS.espacosMagiaMonstro({ ...xama, spell_uses: {} }, 1).magias.find(x => x.id === 'sono').usos === 2);
  check('pergaminho não gasta uso nem espaço', por('detectar').modo === 'pergaminho');
  check('magia esgotada: usos 0', GS.espacosMagiaMonstro({ ...xama, spell_uses: { sono: 0 } }, 1).magias.find(x => x.id === 'sono').usos === 0);

  const soReserva = { id: 'r', spell_slots_per_combat: 2, spell_slots_remaining: 1 };
  r = GS.espacosMagiaMonstro(soReserva, 1);
  check('reserva sem lista de magias ainda aparece', r && r.pool.restantes === 1 && r.magias.length === 0);
  check('lista vazia de magias sem reserva: null', GS.espacosMagiaMonstro({ id: 'v', monster_spells: [] }, 1) === null);
  check('entrada de magia inválida é ignorada', GS.espacosMagiaMonstro({ id: 'v', monster_spells: [null, {}, cfg('sono')] }, 1).magias.length === 1);

  // Coerência com a regra que decide se a magia pode ser lançada (espacoOk de acoesDoMonstro).
  const opc = { grimorio: { sono: { tipo: 'alvo', nome: 'Sono' } }, implementadas: new Set(['sono']) };
  const mm = { mid: 'm', acao: null, bonus: false };
  for (const [rest, chapeu, rodada] of [[0, false, 1], [1, false, 1], [0, true, 1], [0, true, 30]]) {
    const ficha = { id: 'm', type: 'kobold_mago', spell_slots_per_combat: 3, spell_slots_remaining: rest,
      equipped_items: chapeu ? ['chapeu_arquimago'] : [], kobold_mago_slot_arquimago_pronto_em: 20, monster_spells: [cfg('sono')] };
    const resumo = GS.espacosMagiaMonstro(ficha, rodada);
    const temEspaco = resumo.pool.restantes > 0 || !!(resumo.chapeu && resumo.chapeu.pronto);
    const pode = GS.acoesDoMonstro(ficha, mm, { round: rodada }, opc).magias[0].motivo !== 'ui.mestre.magia_sem_espaco';
    check(`resumo concorda com o lançamento (restam ${rest}, chapéu ${chapeu}, rodada ${rodada})`, temEspaco === pode);
  }
}

console.log(`\n${FAIL ? '❌ ' + FAIL + ' falha(s)' : '✅ OK'} (${PASS} ok)`);
process.exit(FAIL ? 1 : 0);
