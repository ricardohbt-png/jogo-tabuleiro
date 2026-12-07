// Mesa "Testar como Mestre": contraste, selo da vez, câmera na janela do Mestre e histórico.
// Roda da raiz: node tools/test_mesa_mestre_cliente.js
'use strict';
const { ler, executar } = require('./js_teste_util');
const src = ler('game.js');
const css = ler('game.css');
let falhas = 0;
function ok(cond, msg) { if (cond) console.log('  ok  ' + msg); else { falhas++; console.log('  FALHA ' + msg); } }

console.log('[1] botões .mp-linha têm cor de texto clara (não herdam o preto do botão)');
{
  const regra = /\.mp-linha\s*\{[^}]*\}/.exec(css)?.[0] || '';
  ok(/(^|[;{\s])color\s*:/.test(regra), '.mp-linha declara color');
  const off = /\.mp-linha\.off\s*\{[^}]*\}/.exec(css)?.[0] || '';
  const op = Number((/opacity\s*:\s*([\d.]+)/.exec(off) || [])[1] || 1);
  ok(op >= 0.6, '.mp-linha.off não apaga o texto abaixo de 0.6 (' + op + ')');
}

console.log('[2] cartão da vez e barra ficam opacos no modo Mestre');
{
  const card = /body\.modo-mestre\s+#turn-hero-hud\s*\{[^}]*\}/.exec(css)?.[0] || '';
  const alfas = [...card.matchAll(/#[0-9a-f]{6}([0-9a-f]{2})/gi)].map(m => parseInt(m[1], 16) / 255);
  ok(card && alfas.length && Math.min(...alfas) >= 0.85, 'fundo do cartão com alfa >= 0.85');
  ok(/body\.modo-mestre\s+#turn-hero-hud\s+\.bar-(label|val)/.test(css), 'HP do cartão com cor clara');
  ok(/body\.modo-mestre\s+\.tam-tab/.test(css), 'abas da barra opacas');
}

console.log('[3] selo da vez na mesa diz de quem é a vez');
{
  const ctx = { t: (k, p) => k + (p ? JSON.stringify(p) : '') };
  const { api } = executar(src, ['_rotuloVezMesa'], ctx);
  const base = { test_mode: true, monsters: [{ id: 'm1', name: 'Medusa', emoji: '🐍' }],
                 players: [{ id: 'h1', name: 'Guerreiro', emoji: '⚔️' }] };
  ok(api._rotuloVezMesa({ ...base, test_combat: { active: false } }).chave === 'ui.hud.badge_teste_livre', 'sem combate: teste livre');
  const r1 = api._rotuloVezMesa({ ...base, test_combat: { active: true, index: 0, queue: [{ kind: 'monster', id: 'm1' }] } });
  ok(r1.chave === 'ui.hud.badge_mesa_vez' && r1.params.nome === 'Medusa', 'vez do monstro mostra o nome');
  const r2 = api._rotuloVezMesa({ ...base, test_combat: { active: true, index: 0, queue: [{ kind: 'hero', id: 'h1' }] } });
  ok(r2.params && r2.params.nome === 'Guerreiro', 'vez do herói mostra o nome');
  const r3 = api._rotuloVezMesa({ ...base, test_combat: { active: false, ended_reason: 'monstros_eliminados' } });
  ok(r3.chave === 'ui.hud.badge_mesa_encerrado', 'combate encerrado');
}

console.log('[4] câmera vai ao monstro quando a janela do Mestre abre (uma vez por janela)');
{
  const idas = [];
  const ctx = { _camJanelaMestreChave: '', GS: { isMaster: () => true }, _camIrPara: p => idas.push(p),
                _monsterVisualCenterOffset: () => [0, 0] };
  const { api } = executar(src, ['_camJanelaMestre'], ctx);
  const st = { phase: 'playing', round: 1, master_manual_mid: 'm1', test_combat: { round: 1, index: 3 },
               monsters: [{ id: 'm1', pos: [40, 9], hp: 5 }] };
  api._camJanelaMestre(st); api._camJanelaMestre(st);
  ok(idas.length === 1 && idas[0][0] === 40, 'centralizou uma vez no monstro');
  api._camJanelaMestre({ ...st, test_combat: { round: 1, index: 4 } });
  ok(idas.length === 2, 'nova janela centraliza de novo');
  ctx.GS.isMaster = () => false;
  api._camJanelaMestre({ ...st, master_manual_mid: 'm2', monsters: [{ id: 'm2', pos: [1, 1], hp: 5 }] });
  ok(idas.length === 2, 'jogador comum não é afetado');
}

console.log('[5] histórico do Mestre formata **negrito**');
{
  const ctx = { _masterActionHistory: [], t: k => k,
                _esc: s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])) };
  const { api } = executar(src, ['_mpHistoricoAcoes', 'formatGMText'], ctx);
  const html = api._mpHistoricoAcoes({ gm_log: ['💢 **Goblin** ataca <script>'] });
  ok(html.includes('<strong>Goblin</strong>') && !html.includes('**'), 'negrito vira <strong>');
  ok(!html.includes('<script>'), 'continua escapando HTML');
}

if (falhas) { console.log(`\n${falhas} falha(s)`); process.exit(1); }
console.log('\nTudo certo.');
