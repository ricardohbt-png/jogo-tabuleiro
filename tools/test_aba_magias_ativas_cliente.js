// Aba "Magias ativas" da barra de ações. Roda da raiz: node tools/test_aba_magias_ativas_cliente.js
'use strict';
const U = require('./js_teste_util');
const src = U.ler('game.js');
let falhas = 0;
const check = (nome, ok) => { console.log((ok ? '  ✅ ' : '  ❌ ') + nome); if (!ok) falhas++; };
const ctx = { t: (k, p) => k + (p ? JSON.stringify(p) : ''), _esc: s => String(s).replace(/</g, '&lt;'),
  _magiasEncerraveisInfo: { prisao_chamas: { nome: 'n.prisao', icone: '🔥' } } };
const { api } = U.executar(src, ['_barraAtivasHTML'], ctx);

const html = api._barraAtivasHTML([{ id: 'z1', tipo: 'prisao_chamas', expira_em: 7 }, { id: 'z2', tipo: 'prisao_chamas', expira_em: 5 }], 4);
check('um cartão por magia', html.split('tam-ativa"').length === 3);
check('mostra as rodadas restantes', html.includes('{"restante":3}') && html.includes('{"restante":1}'));
check('o botão leva o id da zona', html.includes('data-zona="z1"') && html.includes('data-zona="z2"'));
check('rodada passada do prazo não fica negativa', api._barraAtivasHTML([{ id: 'z', tipo: 'prisao_chamas', expira_em: 2 }], 4).includes('{"restante":0}'));

const barra = U.funcao(src, '_renderBarraAcoes');
check('a barra tem a aba e a recria quando as magias mudam', barra.includes('data-menu="ativas"') && barra.includes('dataset.ativas'));
check('a barra consulta as magias encerráveis', U.chamadas(barra).includes('_zonasMagicasQuePossoEncerrar'));
check('o menu aberto fecha com a última magia', U.chamadas(barra).includes('_barraFechar'));
check('o menu é preenchido na sincronização', U.chamadas(U.funcao(src, '_barraSincronizar')).includes('_barraPopAtivas'));

console.log(falhas ? `\n${falhas} falharam` : '\nTudo passou');
process.exit(falhas ? 1 : 0);
