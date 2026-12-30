// Árvore de habilidades da Guilda: lógica pura (colunas, linhas, estados, caminho).
// Roda da raiz: node tools/test_arvore_habilidades_cliente.js
'use strict';
const path = require('path');
const A = require(path.join(__dirname, '..', 'src', 'arvoreHabilidades.js'));
let pass = 0, fail = 0;
function check(label, ok) { if (ok) { pass++; console.log('  ✅ ' + label); } else { fail++; console.log('  ❌ ' + label); } }

const esp = (id, classe, requer, extra) => Object.assign(
  { id, classe, categoria: 'especializacao', requer: requer || null, preco: 100 }, extra || {});
const catalogo = [
  esp('paladino_luz_2', 'paladin'), esp('paladino_ataque_sagrado_2', 'paladin'),
  esp('paladino_juizo_solar', 'paladin', 'paladino_luz_2', { requer_tambem: 'paladino_ataque_sagrado_2', preco: 300 }),
  esp('paladino_luz_3', 'paladin', 'paladino_luz_2', { preco: 200 }),
  esp('paladino_esplendor', 'paladin', 'paladino_luz_3', { preco: 300 }),
  esp('paladino_novidade', 'paladin'),
  esp('segundo_folego', null), esp('segundo_folego_2', null, 'segundo_folego'),
  esp('disparo_duplo', null),
];

console.log('\n[1] Montagem');
const m = A.montar(catalogo, 'paladin');
const linha = id => { for (const c of m.colunas) for (const n of c.nos) if (n.id === id) return n.linha; return null; };
check('a linha vem da cadeia de pré-requisitos', linha('paladino_luz_2') === 1 && linha('paladino_luz_3') === 2 && linha('paladino_esplendor') === 3);
check('habilidade sem coluna cai em "fora", sem sumir', m.fora.map(i => i.id).join() === 'paladino_novidade');
check('as gerais não entram na árvore da classe', linha('segundo_folego') === null && linha('disparo_duplo') === null);
check('colunas sem nada no catálogo não aparecem', m.colunas.every(c => c.nos.length > 0));
const g = A.montar(catalogo, null);
check('a árvore geral traz o fôlego e as passivas, cada uma na sua coluna',
  g.colunas.flatMap(c => c.nos.map(n => n.id)).join() === 'segundo_folego,segundo_folego_2,disparo_duplo' && g.fora.length === 0);

console.log('\n[2] Estado e motivo');
const por = A.indice(catalogo);
const est = (id, tem, nivel) => A.estado(por[id], tem, nivel);
check('comprada', est('paladino_luz_2', ['paladino_luz_2'], 1) === 'comprada');
check('disponível quando não falta nada', est('paladino_luz_2', [], 1) === 'disponivel');
check('bloqueada se falta um dos dois requisitos', est('paladino_juizo_solar', ['paladino_luz_2'], 9) === 'bloqueada');
check('bloqueada por nível', A.estado({ id: 'x', nivel_min: 5 }, [], 4) === 'bloqueada' && A.estado({ id: 'x', nivel_min: 5 }, [], 5) === 'disponivel');

console.log('\n[3] Caminho, abre e cadeia');
const c = A.caminho(por, 'paladino_juizo_solar', []);
check('caminho lista o que falta, requisitos antes', c.ids.join() === 'paladino_luz_2,paladino_ataque_sagrado_2,paladino_juizo_solar' && c.total === 500);
check('o que já foi comprado sai do caminho', A.caminho(por, 'paladino_juizo_solar', ['paladino_luz_2']).total === 400);
check('abre lista quem exige', A.abre(catalogo, 'paladino_luz_2').map(i => i.id).join() === 'paladino_juizo_solar,paladino_luz_3');
check('cadeia inclui o que já foi comprado', A.cadeia(por, 'paladino_esplendor').join() === 'paladino_luz_2,paladino_luz_3,paladino_esplendor');
check('requisito circular não trava', A.cadeia({ a: { id: 'a', requer: 'b' }, b: { id: 'b', requer: 'a' } }, 'a').length === 2);

console.log('\n[4] Desenho na janela (funções reais do game.js)');
const { executar, funcao } = require(path.join(__dirname, 'js_teste_util.js'));
const fs = require('fs');
const src = fs.readFileSync(path.join(__dirname, '..', 'game.js'), 'utf8');
const desenhar = (sel, tem, ouro) => executar(src, ['_guildAcao', '_guildArvoreHtml', '_guildRodape', '_guildDetalheHtml'], {
  window: { ArvoreHabilidades: A },
  _GUILD_COL: 104, _GUILD_LIN: 124, _GUILD_TOPO: 46, _guildSel: sel,
  t: (k, p) => k + (p ? JSON.stringify(p) : ''), _rotulo: (id) => id, _esc: String,
  abilityIconHtml: () => '', _ouroDisponivelCidade: () => ouro,
  GS: { guildCatalogFor: () => catalogo },
}).api;
const me = { class_id: 'paladin', level: 5 };
let r = desenhar('paladino_juizo_solar', [], 1000);
const arvore = A.montar(catalogo, 'paladin');
const html = r._guildArvoreHtml(arvore, catalogo, { especializacoes: ['paladino_luz_2'] }, me);
check('um nó por especialização, com o estado', /is-comprada[^>]*data-guild-no="paladino_luz_2"/.test(html)
  && /is-disponivel[^>]*data-guild-no="paladino_luz_3"/.test(html) && /is-bloqueada is-sel[^>]*data-guild-no="paladino_juizo_solar"/.test(html));
check('o requisito cruzado vira linha, acesa só se comprado', /is-aceso" data-de="paladino_luz_2" data-para="paladino_juizo_solar"/.test(html)
  && /class="guild-fio " data-de="paladino_ataque_sagrado_2"/.test(html));
let det = r._guildDetalheHtml(catalogo, { especializacoes: [] }, me);
check('detalhe mostra o caminho e o que falta, sem botão', det.includes('ui.arvore.caminho{"ouro":500}') && det.includes('✗') && !det.includes('guild-buy'));
r = desenhar('paladino_luz_3', [], 1000);
det = r._guildDetalheHtml(catalogo, { especializacoes: ['paladino_luz_2'] }, me);
check('disponível com ouro tem botão que compra', det.includes("GS.guildBuy('paladino_luz_3')") && !det.includes('disabled'));
r = desenhar('paladino_luz_3', [], 10);
check('sem ouro o botão fica desativado', r._guildDetalheHtml(catalogo, { especializacoes: ['paladino_luz_2'] }, me).includes('disabled'));

console.log('\n[5] Famílias: que compras penduram em cada habilidade');
const fam = A.familias(catalogo, 'paladin', ['paladino_luz_3', 'paladino_luz_2', 'paladino_juizo_solar', 'segundo_folego']);
check('melhorias e derivadas ficam na habilidade, na ordem da cadeia',
  fam.get('guerreiro_luz').map(i => i.id).join() === 'paladino_luz_2,paladino_luz_3,paladino_juizo_solar');
check('gerais não entram em família', [...fam.values()].flat().every(i => i.id !== 'segundo_folego'));

console.log('\n[6] Menu H (função real do game.js)');
const conhecidas = ['paladino_luz_2', 'segundo_folego'];
const menu = (aba, sel) => {
  const overlay = { innerHTML: '', classList: { contains: () => true, add(){} }, querySelector: () => null };
  const ctx = {
    window: { ArvoreHabilidades: A }, _menuHabAba: aba, _menuHabSel: sel || null, _atalhosAbertos: false, _atalhosMenuAtual: null,
    _GUILD_COL: 104, _GUILD_LIN: 124, _GUILD_TOPO: 46,
    document: { activeElement: null, getElementById: id => id === 'menu-habilidades-overlay' ? overlay
      : { classList: { contains: () => true } } },
    _playerMenuMagias: () => ({ id: 'p1', class_id: 'paladin', level: 5, name: 'R', gear: {},
      skills: [{ id: 'guerreiro_luz', name: 'Guerreiro da Luz' }, { id: 'protetor', name: 'Protetor' }] }),
    _weaponThrowSkillEntries: () => [], _custoFomeSedeVisivel: (p, f, s) => ({ fome: f, sede: s }),
    _testeHeroiPodeAgir: () => false, _testeHeroiBuffs: () => [], _modificadorMagiaAtivo: () => false,
    _habilidadeSustentadaAtiva: () => false, _MP_TESTE_WARRIOR_SKILLS: new Set(), _MP_TESTE_HERO_SKILLS: new Set(),
    t: k => k, _rotulo: id => id, _esc: String, abilityIconHtml: () => '', _assetURL: x => x,
    _acaoEtiquetaHTML: () => '', _renderAcoesExplicacaoHTML: () => '', _renderAtalhos(){}, _guiaMenuTutorialAberto(){},
    fecharMenuMagias(){}, requestAnimationFrame(){}, InventoryModal: { close(){} }, _ouroDisponivelCidade: () => 999,
    GS: { myPid: 'p1', gameState: {}, CATALOGO_ITENS: {},
      guildOwnedOf: () => ({ especializacoes: conhecidas, tecnicas: ['t_equipada', 't_solta'] }),
      guildEquipOf: () => ({ tecnicas: ['t_equipada'] }),
      guildCatalogFor: () => catalogo.concat([
        { id: 't_equipada', categoria: 'tecnica', classe: null, nome: 'Equipada', recarga_rodadas: 5 },
        { id: 't_solta', categoria: 'tecnica', classe: null, nome: 'Solta', recarga_rodadas: 5 }]),
      tecnicaRestante: (p, id) => id === 't_equipada' ? 0 : 3, tecnicaPendente: () => false },
  };
  executar(src, ['abrirMenuHabilidades', '_guildArvoreHtml', '_guildRodape', '_guildDetalheHtml', '_guildAcao'], ctx).api.abrirMenuHabilidades('p1');
  return overlay.innerHTML;
};
let h = menu('usar');
const tag = id => (h.match(new RegExp(`<div class="mh-card[^"]*" data-skill-id="${id}"[^>]*>`)) || [''])[0];
check('habilidade usável continua clicável e com atalho arrastável',
  tag('guerreiro_luz').includes("ativarHabilidadeDoMenu('guerreiro_luz')") && tag('guerreiro_luz').includes('data-shortcut-id="guerreiro_luz"'));
check('a melhoria comprada pendura na habilidade, menor', /mh-fam[\s\S]*data-skill-id="guerreiro_luz"[\s\S]*mh-chips[\s\S]*mh-chip[^"]*" data-skill-id="paladino_luz_2"/.test(h));
check('técnica equipada ativa; a solta não', tag('t_equipada').includes('ativarTecnicaGuildaDoMenu') && !tag('t_solta').includes('onclick'));
check('técnica em recarga mostra o número', /data-skill-id="t_solta"[\s\S]*?mh-cooldown-badge">3</.test(h));
check('tem as abas e o painel de detalhe', h.includes("_menuHabTrocar('arvore')") && h.includes('mh-detalhe'));
h = menu('arvore', 'paladino_luz_3');
check('aba Árvore mostra a árvore e o detalhe, sem comprar',
  h.includes('data-guild-no="paladino_luz_3"') && h.includes('_menuHabEscolher(') && !h.includes('guild-buy') && !h.includes('GS.guildBuy'));

console.log('\n[7] A habilidade inicial usa a arte dela');
const comArte = executar(src, ['_guildArvoreHtml', '_guildRodape'], { window: { ArvoreHabilidades: A }, _GUILD_COL: 104, _GUILD_LIN: 124,
  _GUILD_TOPO: 46, _guildSel: null, t: k => k, _rotulo: id => id, _esc: String,
  abilityIconHtml: (h, reserva) => h.id === 'guerreiro_luz' ? '<img data-arte="guerreiro_luz">' : reserva }).api
  ._guildArvoreHtml(A.montar(catalogo, 'paladin'), catalogo, { especializacoes: [] }, { skills: [] });
check('a raiz mostra o ícone da habilidade, sem a estrela', /is-raiz[\s\S]*?data-arte="guerreiro_luz"/.test(comArte) && !comArte.includes('★'));

console.log('\n[8] Fileira de técnicas exclusivas');
const tec = (id, classe, extra) => Object.assign({ id, classe, categoria: 'tecnica', nome: id, preco: 200, recarga_rodadas: 5 }, extra || {});
const comTec = catalogo.concat([tec('tecnica_giro', null), tec('tec_redemoinho', 'warrior', { requer: 'tecnica_giro', recarga_rodadas: 6 }),
  tec('tec_magia', ['mage', 'cleric']), tec('guarda', 'paladin', { recarga_rodadas: 0 })]);
const ids = c => A.exclusivas(comTec, c).map(i => i.id).join();
check('só as da classe, inclusive as de duas classes; as gerais ficam fora',
  ids('paladin') === 'guarda' && ids('mage') === 'tec_magia' && ids('cleric') === 'tec_magia' && ids('warrior') === 'tec_redemoinho' && ids('bard') === '');
const desenho = (sel, donas) => {
  const r = executar(src, ['_guildExclusivasHtml', '_guildSoltasHtml', '_guildRodape', '_guildArvoreHtml', '_guildDetalheHtml', '_guildAcao'], { window: { ArvoreHabilidades: A },
    _guildSel: sel, t: (k, p) => k + (p ? JSON.stringify(p) : ''), _esc: String, abilityIconHtml: () => '',
    _ouroDisponivelCidade: () => 999, GS: { guildCatalogFor: () => comTec } }).api;
  const owned = { especializacoes: [], tecnicas: donas }, me = { class_id: 'warrior', level: 5 };
  return { fila: r._guildExclusivasHtml(comTec, owned, me), det: r._guildDetalheHtml(comTec, owned, me) };
};
let e = desenho('tec_redemoinho', []);
check('a fileira mostra a exclusiva, bloqueada sem o requisito', /is-bloqueada is-sel[^>]*data-guild-no="tec_redemoinho"/.test(e.fila));
check('o detalhe cita a técnica exigida e o caminho', e.det.includes('tecnica_giro') && e.det.includes('ui.arvore.caminho{"ouro":400}') && e.det.includes('ui.arvore.ocupa_espaco'));
e = desenho('tec_redemoinho', ['tecnica_giro']);
check('com o requisito comprado dá para comprar', e.fila.includes('is-disponivel') && e.det.includes("GS.guildBuy('tec_redemoinho')"));
e = desenho('tec_redemoinho', ['tecnica_giro', 'tec_redemoinho']);
check('comprada aparece como possuída', e.fila.includes('is-comprada') && e.det.includes('ui.guilda.possuido'));
check('as duas árvores (Guilda e H) trazem a fileira', (src.match(/_guildExclusivasHtml\(/g) || []).length >= 3);

console.log('\n[8b] Redemoinho no ramo de Fúria e requisito externo');
const warriorCatalog = [
  { id: 'guerreiro_combinar_2', classe: 'warrior', categoria: 'especializacao', requer: null,
    preco: 150, nome: 'Combinar Duas', desc: 'Arma duas habilidades.' },
  { id: 'guerreiro_furia_3', classe: 'warrior', categoria: 'especializacao', requer: 'guerreiro_combinar_2',
    preco: 200, nome: 'Fúria Berserker II', desc: 'Aprimora Fúria Berserker.' },
  { id: 'brutalidade', classe: null, categoria: 'tecnica', requer: null,
    preco: 120, nome: 'Brutalidade', desc: '+2 dano.' },
  { id: 'tecnica_ataque_giratorio', classe: null, categoria: 'tecnica', requer: 'brutalidade',
    preco: 220, nome: 'Ataque Giratório', desc: 'Ataca ao redor.' },
  { id: 'tecnica_redemoinho_morte', classe: 'warrior', categoria: 'tecnica', requer: 'guerreiro_furia_3',
    requer_tambem: 'tecnica_ataque_giratorio', preco: 350, nome: 'Redemoinho da Morte', desc: 'Giros devastadores.' },
];
const warriorTree = A.montar(warriorCatalog, 'warrior');
const warriorFuryCol = warriorTree.colunas.find(c => c.nos.some(n => n.id === 'guerreiro_furia_3'));
const warriorLine = (id) => warriorFuryCol?.nos.find(n => n.id === id)?.linha;
check('Redemoinho é descendente de Fúria Berserker II na árvore do Guerreiro',
  warriorLine('guerreiro_furia_3') === 2 && warriorLine('tecnica_redemoinho_morte') === 3);
check('Redemoinho não duplica como cartão avulso de técnica exclusiva',
  !A.montarExclusivas(warriorCatalog, 'warrior').fora.some(i => i.id === 'tecnica_redemoinho_morte'));
const guerreiroDesenho = owned => {
  const api = executar(src, ['_guildAcao', '_guildArvoreHtml', '_guildRodape', '_guildDetalheHtml'], {
    window: { ArvoreHabilidades: A }, _GUILD_COL: 104, _GUILD_LIN: 124, _GUILD_TOPO: 46,
    _guildSel: 'tecnica_redemoinho_morte', t: (k, p) => k + (p ? JSON.stringify(p) : ''),
    _esc: String, _rotulo: id => id, abilityIconHtml: () => '', _ouroDisponivelCidade: () => 2000,
    GS: { guildCatalogFor: () => warriorCatalog },
  }).api;
  const me = { class_id: 'warrior', level: 5 };
  return { api, html: api._guildArvoreHtml(warriorTree, warriorCatalog, owned, me), me };
};
let warriorOwned = { especializacoes: ['guerreiro_combinar_2', 'guerreiro_furia_3'], tecnicas: ['brutalidade'] };
let warriorRender = guerreiroDesenho(warriorOwned);
let warriorHtml = warriorRender.html;
check('Ataque Giratório aparece como requisito externo bloqueado dentro do nó',
  /guild-no-extra-req[\s\S]*Ataque Giratório/.test(warriorHtml) && /data-guild-no="tecnica_redemoinho_morte"/.test(warriorHtml));
check('botão de compra considera Fúria II comprada em especializações',
  warriorRender.api._guildAcao(warriorCatalog[4], warriorOwned, warriorRender.me).includes('ui.guilda.requer'));
const warriorFuriaMissing = { especializacoes: ['guerreiro_combinar_2'], tecnicas: ['brutalidade', 'tecnica_ataque_giratorio'] };
const warriorFuriaMissingHtml = guerreiroDesenho(warriorFuriaMissing).html;
check('Redemoinho continua bloqueado quando falta Fúria II mesmo com Ataque Giratório',
  /is-bloqueada[^>]*data-guild-no="tecnica_redemoinho_morte"/.test(warriorFuriaMissingHtml));
warriorOwned.tecnicas.push('tecnica_ataque_giratorio');
warriorRender = guerreiroDesenho(warriorOwned);
warriorHtml = warriorRender.html;
check('o requisito externo muda para concluído depois da compra na aba Técnicas',
  /guild-no-extra-req is-comprado/.test(warriorHtml) && /✓ Ataque Giratório/.test(warriorHtml));
check('Redemoinho libera compra somente com Fúria II e Ataque Giratório',
  /is-disponivel[^>]*data-guild-no="tecnica_redemoinho_morte"/.test(warriorHtml));
check('botão libera compra quando os dois requisitos estão em categorias diferentes',
  warriorRender.api._guildAcao(warriorCatalog[4], warriorOwned, warriorRender.me).includes('class="guild-buy"'));
const redemoinhoDetalhe = warriorRender.api._guildDetalheHtml(warriorCatalog,
  { especializacoes: [], tecnicas: [] }, warriorRender.me,
  'tecnica_redemoinho_morte');
check('detalhe lista os dois requisitos e o caminho completo de compras',
  redemoinhoDetalhe.includes('Fúria Berserker II') && redemoinhoDetalhe.includes('Ataque Giratório')
  && redemoinhoDetalhe.includes('ui.arvore.caminho{"ouro":1040}'));
const warriorFuriaFamily = A.familias(warriorCatalog, 'warrior', ['guerreiro_furia_3', 'tecnica_redemoinho_morte']);
check('Redemoinho não aparece como melhoria equipada de Fúria Berserker no menu H',
  warriorFuriaFamily.get('furia_berserker').map(i => i.id).join() === 'guerreiro_furia_3');

console.log('\n[9] Sem repetir entre abas, e Guarda Máxima com arte');
const tecnicas = A.montarTecnicas(comTec);
const naAba = [...tecnicas.colunas.flatMap(c => c.nos.map(n => n.id)), ...tecnicas.fora.map(x => x.id)];
check('a aba Técnicas não repete as exclusivas, que já estão na árvore',
  A.exclusivas(comTec, me.class_id).every(x => !naAba.includes(x.id)));
check('Guarda Máxima tem ícone próprio e o arquivo existe',
  src.includes("guarda_maxima: 'assets/habilidades/guarda_maxima.png'")
  && fs.existsSync(path.join(__dirname, '..', 'assets', 'habilidades', 'guarda_maxima.png')));

console.log(`\n=== ${pass} passaram, ${fail} falharam ===`);
process.exit(fail ? 1 : 0);
