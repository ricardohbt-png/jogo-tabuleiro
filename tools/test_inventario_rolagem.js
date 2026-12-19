// A janela do inventário tem altura limitada no computador: o que passar rola por dentro,
// com cabeçalho e painéis laterais grudados no topo; o celular mantém a gaveta de antes.
const fs = require('fs'), assert = require('assert');
const src = fs.readFileSync(__dirname + '/../src/ui/inventoryModal.js', 'utf8').replace(/\r\n/g, '\n');
const bloco = (src.match(/@media\(min-width:681px\)\{[\s\S]*?\n\}\n/) || [''])[0];
assert(bloco, 'regra de rolagem do computador ausente');
assert(/\.inv-body\{[^}]*max-height:calc\(var\(--inv-rolagem-max\) - 40px\)[^}]*overflow:auto/.test(bloco), 'corpo precisa de altura máxima e rolagem');
assert(/\.inv-body \.inv-header\{[^}]*position:sticky/.test(bloco), 'cabeçalho grudado');
assert(/\.inv-stats-panel,\.inv-body \.inv-shortcuts\{[^}]*position:sticky/.test(bloco), 'painéis laterais grudados');
assert(/--inv-rolagem-max:calc\(100dvh - 170px\)/.test(bloco), 'altura segue a janela (dvh)');
const tato = src.slice(src.indexOf('@media(orientation:landscape) and (max-height:560px) and (pointer:coarse)'));
assert(/\.inv-body\{margin-top:0;max-height:none;overflow:visible;\}/.test(tato.replace(/\s*\n\s*/g, '')) || /\.inv-body\{max-height:none;overflow:visible;\}[\s\S]*\.inv-body\{margin-top:0;\}/.test(tato), 'celular em paisagem não ganha rolagem dupla');
console.log('OK inventário rolagem');

// O painel de Status não alarga com a linha longa do veneno quando os atalhos estão ocultos.
const ocultos = (src.match(/\.inv-combined-body\.shortcuts-hidden\{grid-template-columns:([^;]*);\}/) || [])[1] || '';
assert(/^minmax\(210px,250px\)/.test(ocultos), 'coluna do Status com largura limitada (não max-content): ' + ocultos);
assert(/\.inv-stats-content \.st-effect span[^{]*\{[^}]*overflow-wrap:anywhere/.test(src), 'texto do efeito quebra em linhas');
console.log('OK painel de status sem alargar');

// Cada redesenho do inventário (equipar, usar, selecionar) mantém a rolagem; reabrir volta ao topo.
const render = (src.match(/function _render\(\)\{[\s\S]*?\n  \}\n/) || [''])[0];
assert(/const rolagemSalva = _primeiraRender \? null : _lerRolagem\(overlay\)/.test(render), 'lê a rolagem antes de trocar o HTML');
assert(render.indexOf('_lerRolagem(overlay)') < render.indexOf('overlay.innerHTML'), 'lê ANTES de redesenhar');
assert(render.indexOf('_restaurarRolagem(overlay, rolagemSalva)') > render.indexOf('_renderBag(overlay, player)'), 'restaura DEPOIS de montar tudo');
assert(/function open\(pid, opts\)\{[^]*?_primeiraRender = true;/.test(src), 'reabrir começa do topo');
['.inv-body', '.inv-stats-panel', '.inv-shortcuts', '.inv-bagbar'].forEach(sel => assert(src.includes(`'${sel}'`), 'área de rolagem ' + sel));
console.log('OK rolagem preservada no redesenho');
