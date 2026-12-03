// tools/test_camera_vez_monstro.js — node tools/test_camera_vez_monstro.js
//
// POR QUE ESTE TESTE EXISTE
//   A câmera acompanhava o herói, mas na vez dos monstros ficava parada (só ia
//   ao monstro no início de um ataque), então o jogador não via o que acontecia.
//   Agora ela vai ao monstro da vez, o segue a cada passo e volta ao herói meu
//   quando a vez retorna — sem nunca revelar monstro escondido/na névoa e sem
//   brigar com quem controla o monstro (janela Manual, Comando, Dominar).
//
// O QUE ELE COBRA (funções reais do game.js, com ambiente simulado)
const U = require('./js_teste_util');
const GAME = U.ler('game.js');
let PASS = 0, FAIL = 0;
const check = (n, c, extra) => {
  if (c) { PASS++; console.log('  ✅ ' + n); }
  else { FAIL++; console.log('  ❌ ' + n + (extra ? '\n     ' + extra : '')); }
};

const NOMES = ['_camVisaoDe', '_camMonstroSeguivel', '_camVeCasa', '_camAcompanharVez', '_camSeguirPassoMonstro'];
const LETS = 'let _camMonstroVez = ""; let _camLevadaAoMonstro = false; let _camVisaoCache = {state:null,chave:"",set:null};';

function montar({ visivel = ['5,5', '6,5', '7,5'], mestre = false, meusHerois = ['h1'], preview = false } = {}) {
  const irPara = [];
  const ctx = {
    GS: { isMaster: () => mestre, myPid: 'h1', isPreview: preview, ehMeuHeroi: id => meusHerois.includes(String(id)), gameState: null },
    computeVisionSet: () => new Set(visivel),
    _monsterVisualCenterOffset: () => [0, 0],
    _monstroOcultadoParaJogador: m => !!m.oculto,
    _camIrPara: pos => irPara.push(pos),
    console,
  };
  const { api } = U.executar(GAME, NOMES, ctx, LETS);
  return { api, irPara, ctx };
}
const estado = (extra = {}) => ({
  phase: 'playing', round: 3, explored: [[5, 5]],
  players: [{ id: 'h1', pos: [4, 5], alive: true }],
  monsters: [{ id: 'm1', hp: 5, pos: [6, 5], initiative_engaged: true }],
  current_actor: { kind: 'monster', id: 'm1' },
  ...extra,
});

console.log('[1] vez de monstro visível: câmera vai até ele, uma vez só');
{
  const { api, irPara } = montar();
  const s = estado();
  api._camAcompanharVez(s);
  check('enquadra o monstro', irPara.length === 1 && irPara[0].join() === '6,5', JSON.stringify(irPara));
  api._camAcompanharVez(s);
  check('2º estado da mesma vez não reenquadra', irPara.length === 1);
}

console.log('[2] monstro na névoa / escondido / de combate não engajado: câmera NÃO vai');
{
  let t = montar({ visivel: ['1,1'] });
  t.api._camAcompanharVez(estado());
  check('na névoa (fora da visão)', t.irPara.length === 0);
  t = montar();
  const s = estado(); s.monsters[0].oculto = true;
  t.api._camAcompanharVez(s);
  check('escondido para o jogador', t.irPara.length === 0);
  t = montar();
  const s2 = estado(); s2.monsters[0].initiative_engaged = false;
  t.api._camAcompanharVez(s2);
  check('não engajado na iniciativa', t.irPara.length === 0);
  t = montar();
  t.api._camAcompanharVez(estado({ test_mode: true }));
  check('mesa do editor (test_mode) não é seguida', t.irPara.length === 0);
  t = montar({ preview: true });
  t.api._camAcompanharVez(estado());
  check('prévia do editor não é seguida', t.irPara.length === 0);
}

console.log('[3] controle humano do monstro: a câmera é de quem controla');
{
  const { api, irPara } = montar();
  api._camAcompanharVez(estado({ master_manual_mid: 'm1' }));
  check('janela Manual/Comando/Dominar não move a câmera', irPara.length === 0);
}

console.log('[4] Mestre enxerga tudo: segue mesmo sem explorar a casa');
{
  const { api, irPara } = montar({ mestre: true, visivel: [] });
  api._camAcompanharVez(estado());
  check('mestre segue o monstro', irPara.length === 1);
}

console.log('[5] passos do monstro da vez: a câmera anda junto');
{
  const { api, irPara, ctx } = montar();
  const s = estado();
  ctx.GS.gameState = s;
  api._camSeguirPassoMonstro({ id: 'm1', from: [6, 5], to: [7, 5], kind: 'monster' });
  check('passo visível é seguido', irPara.length === 1 && irPara[0].join() === '7,5', JSON.stringify(irPara));
  api._camSeguirPassoMonstro({ id: 'outro', from: [6, 5], to: [7, 5], kind: 'monster' });
  check('passo de monstro que NÃO é o da vez é ignorado', irPara.length === 1);
  api._camSeguirPassoMonstro({ id: 'm1', from: [20, 20], to: [21, 20], kind: 'monster' });
  check('passo todo na névoa não é seguido', irPara.length === 1);
  api._camSeguirPassoMonstro({ id: 'm1', from: [20, 20], to: [7, 5], kind: 'monster' });
  check('passo que termina em casa visível é seguido', irPara.length === 2);
  ctx.GS.gameState = estado({ current_actor: { kind: 'player', id: 'h1' } });
  api._camSeguirPassoMonstro({ id: 'm1', from: [6, 5], to: [7, 5], kind: 'monster' });
  check('fora da vez de monstro, passo não move a câmera', irPara.length === 2);
}

console.log('[6] vez volta ao herói meu: câmera retorna a ele (só se foi levada ao monstro)');
{
  const { api, irPara } = montar();
  api._camAcompanharVez(estado());
  api._camAcompanharVez(estado({ round: 4, current_actor: { kind: 'player', id: 'h1' } }));
  check('retorna ao herói', irPara.length === 2 && irPara[1].join() === '4,5', JSON.stringify(irPara));
  api._camAcompanharVez(estado({ round: 4, current_actor: { kind: 'player', id: 'h1' } }));
  check('só retorna uma vez', irPara.length === 2);
  const t = montar();
  t.api._camAcompanharVez(estado({ current_actor: { kind: 'player', id: 'h1' } }));
  check('sem ter ido ao monstro, não mexe na câmera do jogador', t.irPara.length === 0);
  const u = montar({ meusHerois: ['h1'] });
  u.api._camAcompanharVez(estado());
  u.api._camAcompanharVez(estado({ round: 4, current_actor: { kind: 'player', id: 'h9' } }));
  check('vez de herói de OUTRO jogador não puxa a câmera', u.irPara.length === 1);
}

console.log('[7] fiação no jogo real');
{
  const hg = U.funcao(GAME, 'handleGameState');
  check('handleGameState chama _camAcompanharVez', U.chamadas(hg).includes('_camAcompanharVez'));
  check('_onEntityStep chama _camSeguirPassoMonstro', U.chamadas(U.funcao(GAME, '_onEntityStep')).includes('_camSeguirPassoMonstro'));
  check('_camAcompanharVez roda DEPOIS de centerOnPlayer (a trava do 2D vale)', U.chamaAntes(hg, 'centerOnPlayer', '_camAcompanharVez'));
  // 2D: o centerOnPlayer reenquadra o herói a cada estado; _camIrPara tem de travá-lo.
  const ctx = { mode3D: false, g3: null, GS: { gameState: { round: 2 } }, _initiativeCameraTurn: '', _initiativeCameraRequest: 0,
    _initiativeTurnKey: s => 'k' + s.round, _scrollMapToTile: pos => { ctx.rolou = pos; } };
  const { api } = U.executar(GAME, ['_camIrPara'], ctx);
  api._camIrPara([3, 4]);
  check('2D: rola até a casa', ctx.rolou && ctx.rolou.join() === '3,4');
  check('2D: trava o centerOnPlayer', ctx._initiativeCameraTurn === 'k2' && ctx._initiativeCameraRequest === 1);
  ctx.rolou = null; api._camIrPara([-1, 2]); api._camIrPara(null);
  check('posição inválida (fora do mapa/nula) é ignorada', ctx.rolou === null);
}

console.log(`\n${PASS} passaram, ${FAIL} falharam`);
process.exit(FAIL ? 1 : 0);
