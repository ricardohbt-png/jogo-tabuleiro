// Painel de status completo: as condições vêm do registro (GS.condicoesDe) e o painel conserva
// as linhas e a ordem de sempre. Roda da raiz: node tools/test_status_painel_registro.js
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
const GSreal = eval(fs.readFileSync(path.join(__dirname, '..', 'src', 'gameState.js'), 'utf8') + '; GS');
const game = U.ler('game.js');
const t = (k, p) => 'T:' + k + (p ? JSON.stringify(p) : '');

function painel(p, state = { round: 3, zonas_especiais: [], monsters: [] }, condicoesDe = GSreal.condicoesDe) {
  const GS = { condicoesDe, gameState: state, cityState: null, getWarriorSelected: () => [], armaBaseId: GSreal.armaBaseId };
  const { api } = U.executar(game, ['_modificadoresTemporariosStatus'], {
    t, GS, _esc: value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
  });
  return api._modificadoresTemporariosStatus(p);
}
const nomes = linhas => linhas.map(l => l.nome);
const heroi = (extra = {}) => Object.assign({ class_id: 'warrior', pos: [5, 5], fome: 50, sede: 50 }, extra);

console.log('\n[1] Condições do registro: mesmas linhas, mesmo texto e mesma ordem de sempre');
let l = painel(heroi({ em_chamas_rodadas: 2, sangramento_nivel: 5, sangramento_rodadas: 3, ferida_aberta: true, hemorragia: true }));
check('chamas, sangramento (nível limitado a 3), ferida aberta e hemorragia, nessa ordem',
  nomes(l).join('|') === ['T:ui.status.em_chamas', '🩸 T:ui.status.sangramento{"n":3}', '🩹 T:ui.status.ferida_aberta', '⚠️ T:ui.status.hemorragia'].join('|'));
check('chamas leva as rodadas no texto e na coluna', l[0].efeito === 'T:ui.status.em_chamas_ef{"n":2}' && l[0].rodadas === 2);
check('sangramento: PV por rodada e rodadas restantes', l[1].efeito === 'T:ui.status.sangramento_ef{"n":3,"r":3}' && l[1].rodadas === 3);
check('ferida aberta e hemorragia não têm duração', l[2].rodadas === null && l[3].rodadas === null);
l = painel(heroi({ dormindo: true, dormindo_rodadas: 2, paralisado: true, paralisado_rodadas: 1, cego: true, cego_rodadas: 3, com_medo: true, medo_rodadas: 2, lento: true, lento_rodadas: 4, acido_residual: 3, perde_turno: true }));
check('sono, imobilizado, paralisia, cegueira, medo, lentidão e ácido, na ordem do painel',
  nomes(l).join('|') === ['sono', 'imobilizado', 'paralisado', 'cego', 'medo', 'lentidao', 'acido_residual'].map(x => 'T:ui.status.' + x).join('|'));
check('imobilizado dura no mínimo 1 rodada; ácido não tem duração', l[1].rodadas === 1 && l[6].rodadas === null && l[6].efeito === 'T:ui.status.acido_dano_proximo_turno{"n":3}');
check('flag sem rodadas (estado real do servidor) ainda aparece no painel', painel(heroi({ dormindo: true })).some(x => x.nome === 'T:ui.status.sono' && x.rodadas === null));
check('herói sem condições: nenhuma linha de condição', painel(heroi()).length === 0);

console.log('\n[2] Veneno e petrificação mantêm as linhas próprias (sem duplicar)');
l = painel(heroi({ efeitos_veneno: [{ nome: 'Aranha', operacao: 'dano', dano: '1d4', duracao: 3 }, { nome: 'Fungo', operacao: 'cegar', duracao: 2 }] }));
check('um veneno por linha, com o nome de cada um (nenhuma linha genérica extra)', l.length === 2 && l[0].nome === '☠️ Aranha' && l[1].nome === '☠️ Fungo');
l = painel(heroi({ petrificacao_marcas: 2 }));
check('petrificação: uma linha só (a do painel, com as marcas)', l.length === 1 && l[0].nome === 'T:ui.status.petrificacao_2');

console.log('\n[3] Agarrado, silêncio e as condições que o painel não mostrava');
const est = (extra = {}) => Object.assign({ round: 3, zonas_especiais: [], monsters: [{ id: 'm7', name: 'Crocodilo' }] }, extra);
l = painel(heroi({ preso: true, preso_por: 'm7', preso_rodadas: 2 }), est());
check('agarrado substitui o "Preso" genérico e traz a fonte', l.length === 1 && l[0].nome === '🐊 T:ui.condicao.tip.agarrado.nome' && l[0].efeito.endsWith('— Crocodilo'));
l = painel(heroi({ preso: true, preso_rodadas: 2 }), est());
check('preso por outra causa continua como "Preso: movimento impedido"', l.length === 1 && l[0].nome === 'T:ui.status.preso' && l[0].rodadas === 2);
const zona = { tipo: 'silencio', ativa: true, cx: 5, cy: 5, lado: 4, duracao: 2 };
l = painel(heroi(), est({ zonas_especiais: [zona] }));
check('silêncio: linha do painel, com a duração da ÁREA', l.length === 1 && l[0].nome === 'T:ui.status.silencio' && l[0].rodadas === 2);
check('silêncio: quem tem imunidade não é listado (o servidor não o silencia)', painel(heroi({ imune_silencio_ate: 3 }), est({ zonas_especiais: [zona] })).length === 0);
l = painel(heroi(), est({ zonas_especiais: [{ tipo: 'escuridao', ativa: true, cx: 5, cy: 5, lado: 4, duracao: 2 }] }));
check('escuridão (zona) continua com a linha própria do painel', l.length === 1 && l[0].nome === 'T:ui.status.escuridao');
l = painel(heroi({ vinculos_malditos_dor: [
  { target_id: 'm7', expira_em: 5, duracao: 4 },
  { target_id: 'm8', expira_em: 3, duracao: 2 },
  { target_id: 'm9', expira_em: 7, duracao: 4 },
] }), est({ monsters: [
  { id: 'm7', name: 'Kobold <script>' },
  { id: 'm8', name: 'Orc' },
]}));
check('vínculo lista alvos vivos, omite vencido e sem monstro', l.length === 1
  && l[0].nome === 'T:ui.status.vinculo_maldito_da_dor — Kobold &lt;script&gt;');
check('vínculo mostra efeito e rodadas restantes pela rodada atual', l.length === 1
  && l[0].efeito === 'T:ui.status.vinculo_maldito_da_dor_ef' && l[0].rodadas === 2);
l = painel(heroi({ derrubado_sem_movimento: true, cola_sem_movimento: true, mov_reduzido_rodadas: 2 }), est());
check('derrubado e cola, que o painel não mostrava, aparecem no fim com ícone e texto do tooltip',
  l.length === 2 && l[0].nome === '💥 T:ui.condicao.tip.derrubado.nome' && l[1].nome === '🍯 T:ui.condicao.tip.cola.nome' && l[1].rodadas === 2);

console.log('\n[4] Condição nova no registro aparece sozinha no painel');
const comNova = (a, so, estado) => GSreal.condicoesDe(a, so, estado).concat([{ id: 'nova', icone: '✨', nome: 'ui.k.nova', efeito: 'ui.k.nova_ef', rodadas: 2, fonte: null, painel: null }]);
l = painel(heroi({ em_chamas_rodadas: 1 }), est(), comNova);
check('a nova entra no fim, com ícone, nome, efeito e duração, sem mexer na função do painel',
  l.length === 2 && l[1].nome === '✨ T:ui.k.nova' && l[1].efeito === 'T:ui.k.nova_ef' && l[1].rodadas === 2);

console.log(`\n${PASS} ok, ${FAIL} falhas`);
process.exit(FAIL ? 1 : 0);
