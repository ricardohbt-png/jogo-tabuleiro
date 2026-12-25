// Graça Transbordante no cliente: prévia na mira, barra de vida e fiação do visual.
// Roda da raiz: node tools/test_graca_cliente.js
'use strict';
const { ler, executar, funcao } = require('./js_teste_util');

const jogo = ler('game.js');
const estado = ler('src/gameState.js');
let falhas = 0;
function check(nome, cond) {
  console.log(`  ${cond ? '✅' : '❌'} ${nome}`);
  if (!cond) falhas++;
}

const { previsaoGraca } = executar(estado, ['previsaoGraca'], {}).api;
const clerigo = { int_: 14, guild_owned: { especializacoes: ['clerigo_graca_transbordante'] } };
const igual = (a, b) => JSON.stringify(a) === JSON.stringify(b);

check('sem a compra não há prévia', previsaoGraca({ int_: 14 }, { hp: 5, max_hp: 30 }, 1) === null);
check('vida cheia: a cura inteira vira escudo', igual(previsaoGraca(clerigo, { hp: 40, max_hp: 40 }, 1), { min: 3, max: 10 }));
check('só a sobra conta', igual(previsaoGraca(clerigo, { hp: 36, max_hp: 40 }, 1), { min: 0, max: 6 }));
check('teto de metade da vida', igual(previsaoGraca(clerigo, { hp: 10, max_hp: 10 }, 3), { min: 5, max: 5 }));

const { renderHeroVitals } = executar(jogo, ['renderHeroVitals'], {
  renderBarrasSobrevivencia: () => '', t: k => k,
}).api;
const com = renderHeroVitals({ hp: 10, max_hp: 20, graca_escudo: 5 });
check('a barra mostra o escudo e o valor', com.includes('bar-graca') && com.includes('🛡️5') && com.includes('width:25%'));
check('sem escudo a barra é a de sempre', !renderHeroVitals({ hp: 10, max_hp: 20 }).includes('graca'));

check('o peão 3D recebe o escudo', funcao(jogo, 'renderMap3D').includes('_sincronizarGraca3D('));
check('o peão 2D desenha o escudo', jogo.includes('_desenharGracaPeao2D(ctx, cx,'));
check('o laço 3D anima a bolha', jogo.includes('_updateGracaFx3D(now);'));
check('o evento de golpe está ligado', /_receberAnimacaoGraca,\r?\n/.test(jogo));

process.exit(falhas ? 1 : 0);
