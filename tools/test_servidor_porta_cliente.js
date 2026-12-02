// O editor e o jogo falam com o servidor que SERVIU a página, não com a porta 8765 fixa.
// Defeito de 2026-12-02: servidor subido em outra porta (LFH_PORT) e o "Testar como Mestre" criava a
// sala e abria o jogo no servidor da 8765 (código antigo): o teste parecia ignorar todas as mudanças.
// Roda da raiz: node tools/test_servidor_porta_cliente.js
'use strict';
const fs = require('fs');
const path = require('path');
const U = require('./js_teste_util');
let PASS = 0, FAIL = 0;
const check = (n, c) => { if (c) { PASS++; console.log('  ✅ ' + n); } else { FAIL++; console.log('  ❌ ' + n); } };
const loc = (protocol, hostname, host) => ({ protocol, hostname, host: host === undefined ? hostname : host });

console.log('[1] jogo: defaultServerUrl');
const SRC = U.ler('game.js');
const jogo = (l) => U.executar(SRC, ['defaultServerUrl'], { window: { location: l } }).api.defaultServerUrl();
check('localhost:8765 continua em ws://localhost:8765', jogo(loc('http:', 'localhost', 'localhost:8765')) === 'ws://localhost:8765');
check('localhost em OUTRA porta usa essa porta (LFH_PORT)', jogo(loc('http:', 'localhost', 'localhost:8791')) === 'ws://localhost:8791');
check('127.0.0.1 com porta própria também', jogo(loc('http:', '127.0.0.1', '127.0.0.1:9000')) === 'ws://127.0.0.1:9000');
check('arquivo local cai no padrão 8765', jogo(loc('file:', '', '')) === 'ws://localhost:8765');
check('domínio de túnel https usa wss no mesmo domínio', jogo(loc('https:', 'x.trycloudflare.com', 'x.trycloudflare.com')) === 'wss://x.trycloudflare.com');

console.log('[2] editor: servidor do upload/teste');
function editor(l) {
  const w = { location: l };
  const src = fs.readFileSync(path.join(__dirname, 'story_upload.js'), 'utf8');
  new Function('window', 'location', 'document', 'WebSocket', src)(w, l, { readyState: 'complete', body: null, addEventListener() {} }, class {});
  return w;
}
check('editor pelo servidor da 8765 → ws://localhost:8765', editor(loc('http:', 'localhost', 'localhost:8765')).EDITOR_CLIENTE.servidor() === 'ws://localhost:8765');
check('editor pelo servidor da 8791 → ws://localhost:8791 (não a 8765)', editor(loc('http:', 'localhost', 'localhost:8791')).EDITOR_CLIENTE.servidor() === 'ws://localhost:8791');
check('editor por https usa wss no mesmo host', editor(loc('https:', 'x.exemplo.net', 'x.exemplo.net')).EDITOR_CLIENTE.servidor() === 'wss://x.exemplo.net');
check('editor como arquivo local (file://) usa a 8765', editor(loc('file:', '', '')).EDITOR_CLIENTE.servidor() === 'ws://localhost:8765');
check('o jogo do teste abre na mesma origem do editor (caminho relativo)', editor(loc('http:', 'localhost', 'localhost:8791')).EDITOR_CLIENTE.url('?teste_masmorra=t') === '../index.html?teste_masmorra=t');

console.log(`\n${FAIL ? '❌ FALHOU' : '✅ OK'} (${PASS} ok, ${FAIL} falha)`);
process.exit(FAIL ? 1 : 0);
