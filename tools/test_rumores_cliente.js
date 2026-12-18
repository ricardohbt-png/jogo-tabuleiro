// Aviso de rumor. Roda da raiz: node tools/test_rumores_cliente.js
'use strict';
const U = require('./js_teste_util');
const src = U.ler('game.js');
let falhas = 0;
const check = (nome, ok) => { console.log((ok ? '  ✅ ' : '  ❌ ') + nome); if (!ok) falhas++; };
const ctx = { t: k => k, _esc: s => String(s).replace(/</g, '&lt;') };
const { api } = U.executar(src, ['_cadernoHTML', '_rumorHTML'], ctx);

check('o aviso escapa o texto', api._rumorHTML('<b>x').includes('&lt;b>x'));
const base = { a_seguir: [], destinos: [], ouvido: [] };
const com = api._cadernoHTML({ ...base, rumores: ['crianças somem'] });
check('o caderno lista os rumores', com.includes('ui.rumor.titulo') && com.includes('crianças somem'));
check('sem rumor, sem seção', !api._cadernoHTML({ ...base, rumores: [] }).includes('ui.rumor.titulo'));

console.log(falhas ? `\n${falhas} falharam` : '\nTudo passou');
process.exit(falhas ? 1 : 0);
