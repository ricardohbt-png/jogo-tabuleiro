// Janela do caderno de pistas. Roda da raiz: node tools/test_caderno_de_pistas_cliente.js
'use strict';
const U = require('./js_teste_util');
const src = U.ler('game.js');
let falhas = 0;
const check = (nome, ok) => { console.log((ok ? '  ✅ ' : '  ❌ ') + nome); if (!ok) falhas++; };
const ctx = { t: k => k, _esc: s => String(s).replace(/</g, '&lt;') };
const { api } = U.executar(src, ['_cadernoHTML'], ctx);

const html = api._cadernoHTML({
  a_seguir: [{ cidade: 'Alva', local: 'Taverna', personagem: 'Bardo' }],
  destinos: ['Vau'],
  ouvido: [{ cidade: 'Alva', personagem: 'Taverneiro', texto: '<b>x', feito: true },
           { cidade: 'Graciero', personagem: 'Elfo', texto: 'mapa', feito: false },
           { cidade: 'Alva', personagem: 'Mercador', texto: 'sal', feito: false }],
});
check('lista o próximo passo e o destino', html.includes('Alva · Taverna · Bardo') && html.includes('Vau'));
check('escapa o texto', html.includes('&lt;b>x') && !html.includes('<b>x'));
check('agrupa por cidade', html.split('<h4>Alva</h4>').length === 2 && html.indexOf('sal') < html.indexOf('<h4>Graciero</h4>'));
check('marca o que já foi resolvido', html.split('caderno-feito').length === 2);
const vazio = api._cadernoHTML({ a_seguir: [], destinos: [], ouvido: [] });
check('caderno vazio explica', vazio.includes('ui.caderno.nada_a_seguir') && vazio.includes('ui.caderno.nada_ouvido'));
check('o botão da cidade é criado', U.funcao(src, '_refreshCityLocation').includes('city-caderno'));

console.log(falhas ? `\n${falhas} falharam` : '\nTudo passou');
process.exit(falhas ? 1 : 0);
