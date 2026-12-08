// Frente dos modelos 3D no cliente: a tabela window.FRENTES_MODELOS manda no
// giro do jogo, e a ferramenta tools/frentes.html usa o MESMO giro.
// Roda da raiz: node tools/test_frentes_modelos_cliente.js
const fs = require('fs');
const path = require('path');
const U = require('./js_teste_util.js');
const L = require('./frentes_logic.js');

let ok = 0, falha = 0;
const check = (nome, cond, det = '') => {
  if (cond) { ok++; console.log('  ✅ ' + nome); } else { falha++; console.log('  ❌ ' + nome + ' ' + det); }
};
const quase = (a, b) => Math.abs(a - b) < 1e-9;
const raiz = path.join(__dirname, '..');
const game = fs.readFileSync(path.join(raiz, 'game.js'), 'utf8');

// Funções reais do game.js, com uma tabela de teste.
function cliente(tabela) {
  const code = ['_facingToRotY', '_chaveFrenteModelo', '_frenteModeloGraus', '_monsterFacingToRotY']
    .map(n => U.funcao(game, n)).join('\n') + '\nreturn {_monsterFacingToRotY,_frenteModeloGraus,_facingToRotY};';
  return new Function('window', 'FRENTE_PADRAO_GRAUS', code)({ FRENTES_MODELOS: tabela }, 90);
}

console.log('[1] o jogo lê a frente da tabela, pelo arquivo');
const C = cliente({ 'assets/models3d/monstros/a.glb': 0, 'assets/models3d/monstros/b.glb': 270 });
check('modelo com 0° usa só a direção', quase(C._monsterFacingToRotY([0, 1], 'x', 'y', 'assets/models3d/monstros/a.glb'), 0));
check('modelo com 270° soma 270°', quase(C._monsterFacingToRotY([0, 1], 'x', 'y', 'assets/models3d/monstros/b.glb'), 270 * Math.PI / 180));
check('imagem e tipo não mudam mais o giro (só o arquivo)',
  quase(C._monsterFacingToRotY([1, 0], 'orc', 'orc', 'assets/models3d/monstros/a.glb'),
        C._monsterFacingToRotY([1, 0], 'vaca', 'vaca', 'assets/models3d/monstros/a.glb')));
check('arquivo sem entrada usa o padrão de 90°', C._frenteModeloGraus('assets/models3d/monstros/novo.glb') === 90);
check('o caminho com ?v= e barra inicial acha a entrada', C._frenteModeloGraus('/assets/models3d/monstros/b.glb?v=3') === 270);
check('o caminho com barra invertida acha a entrada', C._frenteModeloGraus('assets\\models3d\\monstros\\b.glb') === 270);

console.log('[2] a ferramenta gira igual ao jogo');
for (const f of [[0, 1], [0, -1], [1, 0], [-1, 0]]) {
  for (const g of L.GRAUS) {
    const tabela = { 'assets/m.glb': g };
    check(`direção ${f} com ${g}°`, quase(L.rotY(f, g), cliente(tabela)._monsterFacingToRotY(f, '', '', 'assets/m.glb')));
  }
}
check('o padrão da ferramenta é o mesmo do jogo',
  L.FRENTE_PADRAO_GRAUS === Number((game.match(/const FRENTE_PADRAO_GRAUS = (\d+);/) || [])[1]));

console.log('[3] lógica da ferramenta');
check('girar 90 a partir de 270 volta a 0', L.girar(270, 90) === 0);
check('girar -90 a partir de 0 vai a 270', L.girar(0, -90) === 270);
check('girar 180', L.girar(90, 180) === 270);
check('grausEfetivos usa o salvo', L.grausEfetivos({ graus: 180 }) === 180);
check('grausEfetivos sem salvo usa o padrão', L.grausEfetivos({ graus: null }) === 90);
const lista = [
  { arquivo: 'assets/models3d/monstros/orc.glb', graus: 0, usado_por: ['Orc Guerreiro'] },
  { arquivo: 'assets/models3d/monstros/kobold_ninja.glb', graus: null, usado_por: [] },
];
check('filtro por arquivo', L.filtrar(lista, 'ninja').length === 1);
check('filtro por monstro, sem acento e sem caixa', L.filtrar(lista, 'GUERREIRO').length === 1);
check('só pendentes', L.filtrar(lista, '', true).map(m => m.arquivo).join() === 'assets/models3d/monstros/kobold_ninja.glb');
check('servidor pela origem da página', L.servidorUrl({ protocol: 'http:', host: 'localhost:8793' }) === 'ws://localhost:8793');
check('servidor seguro em https', L.servidorUrl({ protocol: 'https:', host: 'x.com' }) === 'wss://x.com');
check('arquivo local cai na 8765', L.servidorUrl({ protocol: 'file:', host: '' }) === 'ws://localhost:8765');

console.log('[3b] abrir já no modelo da criatura (link do Bestiário)');
const ms = [
  { arquivo: 'assets/models3d/monstros/lobo.glb', tipos: ['lobo_cinzento'] },
  { arquivo: 'assets/models3d/monstros/goblinCombatente_maca_sem_escudo.glb', tipos: [] },
  { arquivo: 'assets/models3d/monstros/goblin_combatente.glb', tipos: ['goblin', 'goblin_combatente'] },
];
check('?tipo= abre o modelo principal da criatura', (L.escolherInicial(ms, '?tipo=goblin_combatente') || {}).arquivo === 'assets/models3d/monstros/goblin_combatente.glb');
check('?modelo= abre aquele arquivo', (L.escolherInicial(ms, '?modelo=assets/models3d/monstros/lobo.glb') || {}).arquivo === 'assets/models3d/monstros/lobo.glb');
check('?modelo= aceita caminho relativo do editor', (L.escolherInicial(ms, '?modelo=../assets/models3d/monstros/lobo.glb') || {}).arquivo === 'assets/models3d/monstros/lobo.glb');
check('?modelo= vence ?tipo=', (L.escolherInicial(ms, '?tipo=lobo_cinzento&modelo=assets/models3d/monstros/goblin_combatente.glb') || {}).arquivo === 'assets/models3d/monstros/goblin_combatente.glb');
check('criatura sem modelo próprio não abre nada', L.escolherInicial(ms, '?tipo=dragao') === null);
check('sem parâmetros não escolhe', L.escolherInicial(ms, '') === null);
const best = fs.readFileSync(path.join(raiz, 'tools/editor_bestiary.js'), 'utf8');
check('a miniatura do Bestiário é um link para a ferramenta com o tipo',
  /class="best-mini-link" href="frentes\.html\?tipo=\$\{encodeURIComponent\(m\.type\)\}"/.test(best));
check('o Bestiário tem o botão "Ajustar frente 3D"', best.includes('class="best-frente-3d"') && best.includes('Ajustar frente 3D'));

console.log('[4] fiação');
const index = fs.readFileSync(path.join(raiz, 'index.html'), 'utf8');
const iTab = index.indexOf('src/frentesModelos.js'), iGame = index.indexOf("game.js?v=");
check('index.html carrega a tabela antes do game.js', iTab > 0 && iTab < iGame);
const tab = { window: {} };
new Function('window', fs.readFileSync(path.join(raiz, 'src/frentesModelos.js'), 'utf8'))(tab.window);
check('src/frentesModelos.js define window.FRENTES_MODELOS', Object.keys(tab.window.FRENTES_MODELOS || {}).length > 50);
const html = fs.readFileSync(path.join(raiz, 'tools/frentes.html'), 'utf8');
check('a ferramenta carrega a lógica antes da tela', html.indexOf('frentes_logic.js') < html.indexOf('src="frentes.js"'));
check('o editor tem o atalho para a ferramenta',
  fs.readFileSync(path.join(raiz, 'tools/editor.html'), 'utf8').includes('href="frentes.html"'));
check('não sobraram as listas antigas de calibração',
  !/movementFront|leftQuarterTurn|extraQuarterTurn|legacyFront/.test(game));

console.log(`\n=== ${ok} passaram, ${falha} falharam ===`);
process.exit(falha ? 1 : 0);
