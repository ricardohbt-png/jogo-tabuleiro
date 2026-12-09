// Painel do Mestre: redesenhar não pode jogar a rolagem de volta ao topo.
// Executa a função REAL (_mpGuardarRolagem) do game.js com elementos de mentira.
const { ler, executar } = require('./js_teste_util');
const src = ler('game.js');
let bad = 0, ok = 0;
const check = (nome, c) => { if (c) { ok++; console.log('  ✅', nome); } else { bad++; console.log('  ❌', nome); } };

function criarHost(topo, selects, aba, cat) {
  const corpo = { scrollTop: topo };
  const sels = Object.entries(selects).map(([k, v]) => ({ dataset: { cena: k, cat: cat || 'arma' }, scrollTop: v }));
  return {
    dataset: aba ? { abaVista: aba } : {}, corpo, sels,
    querySelector: s => (s === '.mp-corpo' ? corpo : null),
    querySelectorAll: s => (s === 'select[data-cena]' ? sels : []),
  };
}
const { api } = executar(src, ['_mpGuardarRolagem'], {});
const guardar = api._mpGuardarRolagem;

console.log('[1] mesma aba: devolve a rolagem do painel e a da lista');
{
  const host = criarHost(340, { item_id: 120 }, 'itens');
  const devolver = guardar(host);
  // o redesenho troca os elementos: tudo volta a 0
  host.corpo.scrollTop = 0; host.sels[0].scrollTop = 0;
  devolver('itens');
  check('rolagem do painel volta onde estava', host.corpo.scrollTop === 340);
  check('rolagem da lista de itens volta onde estava', host.sels[0].scrollTop === 120);
  check('aba atual fica registrada', host.dataset.abaVista === 'itens');
}

console.log('[1b] trocar de categoria: a lista nova começa do topo');
{
  const host = criarHost(340, { item_id: 120 }, 'itens', 'arma');
  const devolver = guardar(host);
  host.corpo.scrollTop = 0; host.sels[0].scrollTop = 0; host.sels[0].dataset.cat = 'escudo';
  devolver('itens');
  check('lista de outra categoria não herda a rolagem', host.sels[0].scrollTop === 0);
  check('o painel continua onde estava', host.corpo.scrollTop === 340);
}

console.log('[2] outra aba: começa do topo');
{
  const host = criarHost(340, { item_id: 120 }, 'itens');
  const devolver = guardar(host);
  host.corpo.scrollTop = 0; host.sels[0].scrollTop = 0;
  devolver('monstros');
  check('trocar de aba não herda a rolagem da anterior', host.corpo.scrollTop === 0);
  check('aba atual fica registrada', host.dataset.abaVista === 'monstros');
}

console.log('[3] primeira vez e painel sem corpo');
{
  const host = criarHost(0, {}, null);
  const devolver = guardar(host);
  devolver('monstros');
  check('primeiro desenho não quebra', host.corpo.scrollTop === 0 && host.dataset.abaVista === 'monstros');
  const semCorpo = { dataset: { abaVista: 'x' }, querySelector: () => null, querySelectorAll: () => [] };
  let erro = null; try { guardar(semCorpo)('x'); } catch (e) { erro = e; }
  check('sem elemento de corpo não quebra', !erro);
}

console.log('[4] ligado ao renderMasterPanel');
{
  const corpoFn = src.slice(src.indexOf('function renderMasterPanel'), src.indexOf('function renderMasterPanel') + 9000);
  check('guarda antes de reescrever e devolve depois', /_mpGuardarRolagem\(host\)/.test(corpoFn) && /devolverRolagem\(aba\)/.test(corpoFn)
    && corpoFn.indexOf('_mpGuardarRolagem(host)') < corpoFn.indexOf('_mpConteudo(host).innerHTML')
    && corpoFn.indexOf('_mpConteudo(host).innerHTML') < corpoFn.indexOf('devolverRolagem(aba)'));
}
console.log(bad ? `❌ ${bad} falha(s)` : `✅ OK (${ok} ok, 0 falha)`);
process.exit(bad ? 1 : 0);
