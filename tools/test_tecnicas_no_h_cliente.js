// Menu H: espaços de técnica, equipar pelo clique/arrasto; ficha só mostra.
// Roda da raiz: node tools/test_tecnicas_no_h_cliente.js
'use strict';
const fs = require('fs'), path = require('path');
const A = require(path.join(__dirname, '..', 'src', 'arvoreHabilidades.js'));
const { executar, funcao } = require(path.join(__dirname, 'js_teste_util.js'));
const src = fs.readFileSync(path.join(__dirname, '..', 'game.js'), 'utf8');
let pass = 0, fail = 0;
function check(label, ok) { if (ok) { pass++; console.log('  ✅ ' + label); } else { fail++; console.log('  ❌ ' + label); } }

const catalogo = ['a', 'b', 'c'].map(n => ({ id: 't_' + n, categoria: 'tecnica', classe: null, nome: n.toUpperCase(), recarga_rodadas: 5 }));

function menu({ cidade = true, combate = false, nivel = 5, equip = ['t_a', null] } = {}) {
  const overlay = { innerHTML: '', classList: { contains: () => true, add(){} }, querySelector: () => null };
  const enviados = [], avisos = [];
  const ctx = {
    window: { ArvoreHabilidades: A }, _menuHabAba: 'usar', _menuHabSel: null, _atalhosAbertos: false, _atalhosMenuAtual: null,
    document: { activeElement: null, getElementById: id => id === 'menu-habilidades-overlay' ? overlay : { classList: { contains: () => !cidade } } },
    _playerMenuMagias: () => ({ id: 'p1', class_id: 'warrior', level: nivel, gear: {}, skills: [] }),
    _weaponThrowSkillEntries: () => [], _custoFomeSedeVisivel: (p, f, s) => ({ fome: f, sede: s }),
    _testeHeroiPodeAgir: () => false, _testeHeroiBuffs: () => [], _modificadorMagiaAtivo: () => false,
    _habilidadeSustentadaAtiva: () => false, _MP_TESTE_WARRIOR_SKILLS: new Set(), _MP_TESTE_HERO_SKILLS: new Set(),
    _autoTurnCombatActive: () => combate, toast: m => avisos.push(m),
    t: (k, p) => k + (p ? JSON.stringify(p) : ''), _rotulo: id => id, _esc: String, abilityIconHtml: () => '', _assetURL: x => x,
    _acaoEtiquetaHTML: () => '', _renderAcoesExplicacaoHTML: () => '', _renderAtalhos(){}, _guiaMenuTutorialAberto(){},
    fecharMenuMagias(){}, requestAnimationFrame(){}, InventoryModal: { close(){} },
    GS: { myPid: 'p1', me: null, CATALOGO_ITENS: {},
      cityState: cidade ? {} : null, gameState: cidade ? null : { phase: 'playing' },
      guildOwnedOf: () => ({ especializacoes: [], tecnicas: ['t_a', 't_b', 't_c'] }),
      guildEquipOf: () => ({ tecnicas: equip }), guildCatalogFor: () => catalogo,
      guildEquip: (s, i) => enviados.push([s, i]), tecnicaRestante: () => 0, tecnicaPendente: () => false },
  };
  const api = executar(src, ['abrirMenuHabilidades', '_mhEspacos', '_mhPodeTrocarTecnicas', '_mhEspacosHtml',
    '_mhChave', '_mhEquiparTecnica', '_mhTirarTecnica', '_mhSoltarTecnica', '_mhAssinatura'], ctx).api;
  api.abrirMenuHabilidades('p1');
  return { api, html: overlay.innerHTML, enviados, avisos };
}
const tag = (h, id) => (h.match(new RegExp(`<div class="mh-card[^"]*" data-skill-id="${id}"[^>]*>`)) || [''])[0];
const solta = (m, id) => m.api._mhSoltarTecnica({ preventDefault(){}, currentTarget: { classList: { remove(){} } },
  dataTransfer: { getData: () => JSON.stringify({ kind: 'skill', source: 'technique', id }) } }, 1);

console.log('\n[1] Espaços na cidade');
let m = menu();
check('um espaço por nível (5 = 2) e o próximo trancado no nível 10',
  (m.html.match(/class="mh-espaco /g) || []).length === 3 && m.html.includes('ui.habilidade.espaco_trancado{"nivel":10}'));
check('espaço cheio tem o botão de retirar; o vazio aceita soltar',
  m.html.includes('_mhTirarTecnica(0)') && m.html.includes('_mhSoltarTecnica(event,1)'));
check('técnica solta é clicável para equipar', tag(m.html, 't_b').includes("_mhEquiparTecnica('t_b')"));
check('técnica já equipada não reequipa', !tag(m.html, 't_a').includes('_mhEquiparTecnica'));
m.api._mhEquiparTecnica('t_b'); m.api._mhTirarTecnica(0); solta(m, 't_c'); solta(m, 'nao_e_minha');
check('clique vai ao 1º livre, ✕ retira, arrastar escolhe o espaço',
  JSON.stringify(m.enviados) === '[["tecnica_1","t_b"],["tecnica",null],["tecnica_1","t_c"]]');

check('a solta não ganha a borda de "usar agora"', tag(menu().html, 't_b').includes('mh-equipavel') && !tag(menu().html, 't_b').includes('mh-acionavel'));

console.log('\n[2] Espaços cheios');
m = menu({ equip: ['t_a', 't_b'] }); m.api._mhEquiparTecnica('t_c');
check('com vários cheios só avisa', !m.enviados.length && m.avisos[0].startsWith('ui.habilidade.espacos_cheios'));
m = menu({ nivel: 1, equip: ['t_a'] }); m.api._mhEquiparTecnica('t_c');
check('com um só espaço, troca', JSON.stringify(m.enviados) === '[["tecnica","t_c"]]');

console.log('\n[3] Masmorra');
m = menu({ cidade: false });
check('fora de combate dá para trocar', m.html.includes('_mhTirarTecnica(0)') && tag(m.html, 't_b').includes('_mhEquiparTecnica'));
check('a equipada continua sendo usada no clique', tag(m.html, 't_a').includes("ativarTecnicaGuildaDoMenu('t_a')"));
m = menu({ cidade: false, combate: true });
check('em combate os espaços só mostram', !m.html.includes('_mhTirarTecnica') && !m.html.includes('_mhSoltarTecnica')
  && !m.html.includes('_mhEquiparTecnica') && m.html.includes('ui.habilidade.espacos_em_combate'));

console.log('\n[4] Ficha (C) e atualização');
const ficha = funcao(src, 'renderFichaCidadeBody');
check('a ficha não troca mais técnica', !ficha.includes('guildEquip(') && !ficha.includes('guild-equip-sel') && ficha.includes('guildEquipOf'));
check('o menu aberto se atualiza com a cidade e com a masmorra',
  (src.match(/_mhSincronizarMenu\b/g) || []).length >= 3);

console.log(`\n=== ${pass} passaram, ${fail} falharam ===`);
process.exit(fail ? 1 : 0);
