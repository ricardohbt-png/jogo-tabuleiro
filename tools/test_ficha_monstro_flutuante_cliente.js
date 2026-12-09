// Ficha do monstro flutuante (tecla C): textos dos efeitos dos itens, origem do bônus e escolha do monstro.
'use strict';
const U = require('./js_teste_util');
let FAIL = 0;
const check = (n, c) => { console.log((c ? '  ✅ ' : '  ❌ ') + n); if (!c) FAIL++; };
const SRC = U.ler('game.js');

const t = (k, p) => k + (p ? JSON.stringify(p) : '');
const rotulo = (id, pref, pad) => pad;
const { api } = U.executar(SRC, ['_fmEfeitoItemTexto', '_fmOrigemBonus', '_fmMonstroAlvo'], {
  t, _rotulo: rotulo, _fmFmt: n => (Number(n) > 0 ? '+' : '') + Number(n),
  _monstroSelecionadoTeste: () => window_.sel, _mpMonstroAtivo: s => (s.monsters || []).find(m => m.id === 'foco') || null,
});
const window_ = { sel: null };

check('efeito numérico vira texto com sinal', api._fmEfeitoItemTexto({ k: 'ca', n: 2 }) === 'ui.ficha.ef.ca{"n":"+2"}');
check('dano extra mostra dado e tipo', api._fmEfeitoItemTexto({ k: 'extra', die: '1d4', tipo: 'fire' }) === '+1d4 fire');
check('resistência com redução usa redução', api._fmEfeitoItemTexto({ k: 'resist', n: 3, tipo: 'fire' }).startsWith('ui.ficha.ef.resist_n'));
check('resistência sem valor é metade do dano', api._fmEfeitoItemTexto({ k: 'resist', n: 0, tipo: 'fire' }).startsWith('ui.ficha.ef.resist_metade'));
const partes = api._fmOrigemBonus({ equip: 2, pocao: 3, pocaoRodadas: 4, veneno: 1 });
check('origem do bônus: equipamento, poção com rodadas e veneno', partes.length === 3 && partes[0] === '+2🎒' && partes[1].startsWith('+3🧪·') && partes[2] === '-1☠️');
check('sem bônus → sem partes', api._fmOrigemBonus({ equip: 0, pocao: 0, veneno: 0 }).length === 0);
window_.sel = { id: 'sel' };
check('na mesa do editor vale o monstro selecionado', api._fmMonstroAlvo({ test_mode: true, monsters: [] }).id === 'sel');
check('em partida real vale o monstro em foco do Mestre', api._fmMonstroAlvo({ monsters: [{ id: 'foco' }] }).id === 'foco');
check('sem estado → null', api._fmMonstroAlvo(null) === null);

// Comportamento do atalho: C alterna aberto/fechado e vale também em partida real.
const trecho = SRC.slice(SRC.indexOf("// Atalho C: abre/fecha a ficha"), SRC.indexOf("// Atalho C: abre/fecha a ficha") + 1400);
check('atalho C alterna a ficha flutuante para o Mestre (mesa e partida real)', /GS\.isMaster\(\)\)\{\s*if\(_fichaMonstroAberta\(\)\) fecharFichaMonstro\(\);\s*else abrirFichaMonstro\(_fmMonstroAlvo/.test(trecho) && !/test_mode && GS\.isMaster/.test(trecho));
check('a ficha se atualiza a cada estado do painel do Mestre', U.chamaAntes(U.funcao(SRC, 'renderMasterPanel'), '_mpGarantirJanela', '_fmAtualizar'));
console.log(FAIL ? `\n${FAIL} falha(s)` : '\nok');
process.exit(FAIL ? 1 : 0);
