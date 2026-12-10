// Saneamento de HTML no cliente (alertas do CodeQL): _esc, _jsAspas, _textoDeHtml, ícone da barra e reconexão.
'use strict';
const U = require('./js_teste_util');
let FAIL = 0;
const check = (n, c) => { console.log((c ? '  ✅ ' : '  ❌ ') + n); if (!c) FAIL++; };
const SRC = U.ler('game.js');
const BS = String.fromCharCode(92);

// _esc e _jsAspas são de uma linha e têm literais de regex com aspas, que o recorte por chaves do util não entende.
const linha = (nome) => SRC.split(String.fromCharCode(10)).find(l => l.startsWith('function ' + nome + '('));
const { api: apiTxt } = U.executar(SRC, ['_textoDeHtml'], {});
const api = { _textoDeHtml: apiTxt._textoDeHtml,
  _esc: new Function(linha('_esc') + '; return _esc;')(),
  _jsAspas: new Function(linha('_jsAspas') + '; return _jsAspas;')() };

// _esc: as cinco entidades, por substituição de expressão regular (o que o CodeQL reconhece)
check('_esc escapa & < > " \'', api._esc('<a href="x" onclick=\'y\'>&</a>') === '&lt;a href=&quot;x&quot; onclick=&#39;y&#39;&gt;&amp;&lt;/a&gt;');
check('_esc devolve texto vazio para null e undefined', api._esc(null) === '' && api._esc(undefined) === '');
check('_esc escapa o & primeiro (sem escapar duas vezes)', api._esc('&lt;') === '&amp;lt;');
check('_esc não usa split/join (que o CodeQL não reconhece como sanitização)', !/function _esc\([^)]*\)\{[^\n]*\.split\(/.test(SRC));

// _jsAspas: aspa e barra escapadas para caber em '...' dentro de um JS inline
check('_jsAspas escapa a aspa simples', api._jsAspas("a'b") === 'a' + BS + "'b");
check('_jsAspas escapa a barra antes da aspa (a barra do atacante não anula o escape)', api._jsAspas(BS + "'") === BS + BS + BS + "'");
check('_jsAspas aceita número e null', api._jsAspas(12) === '12' && api._jsAspas(null) === '');
check('os onclick de seleção de posições usam _esc(_jsAspas(id))', (SRC.match(/_reabrirSelecaoPosicoesTempestade\('\$\{_esc\(_jsAspas\(/g) || []).length === 2);

// _textoDeHtml (sem DOM, nos testes): tira as tags até estabilizar
check('_textoDeHtml tira tags simples e apara', api._textoDeHtml('  <b>oi</b> <i>x</i> ') === 'oi x');
check('_textoDeHtml não deixa tag reconstruída por remoção', !/<[a-z]/i.test(api._textoDeHtml('<' + '<i>i>texto<' + '</i>/i>')));
check('_textoDeHtml aceita vazio e null', api._textoDeHtml('') === '' && api._textoDeHtml(null) === '');
{
  // Com DOM: usa <template> (documento inerte) e devolve o texto
  const tpl = { innerHTML: '', content: { get textContent() { return tpl.innerHTML.slice(tpl.innerHTML.lastIndexOf('>') + 1); } } };
  const { api: a2 } = U.executar(SRC, ['_textoDeHtml'], { document: { createElement: () => tpl } });
  check('com DOM o texto sai de um <template>', a2._textoDeHtml('<img src=x onerror=alert(1)>ok') === 'ok');
}

// Ícone da barra de ações: remontado do id da habilidade, nunca copiado com outerHTML do DOM
const fnHab = U.funcao(SRC, '_habilidadesEspelhadas');
check('o ícone da habilidade não copia o outerHTML do botão', !/\.outerHTML/.test(fnHab));
check('o emoji lido do texto sai escapado', /_esc\(emoji \|\| '✦'\)/.test(fnHab));

// Reconexão: só ws:/wss: (a sessão salva vem do localStorage)
const GS = U.ler('src/gameState.js');
check('a reconexão recusa URL que não seja ws: ou wss: antes de abrir o WebSocket', (() => {
  const v = GS.indexOf("if (!/^wss?:"), c = GS.indexOf('ws = new WebSocket(s.url);');
  return v > 0 && c > v;
})());

console.log(FAIL ? `\n❌ ${FAIL} falha(s)` : '\n✅ tudo certo');
process.exit(FAIL ? 1 : 0);
