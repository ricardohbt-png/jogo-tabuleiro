'use strict';
// src/ui/inventoryModal.js — Legends for Hire
//
// Modal de Equipamento/Inventário estilo Diablo II/III. Renderer puro
// (DOM/CSS), ZERO lógica de jogo — lê GS.gameState/GS.cityState e chama
// GS.equipFromBag/GS.unequip/GS.reorderBag/GS.equipOffhand. Usado tanto na
// cidade quanto na masmorra (substitui os blocos de Equipamento+Inventário
// que existiam duplicados em renderMyPanel/renderFichaCidadeBody, em
// game.js). Ações/Habilidades/Encerrar Turno (masmorra) e Atributos/Guilda
// (cidade) continuam nos painéis antigos — este modal cuida de paperdoll,
// bolsa, ouro, estatísticas e atalhos.
//
// Carregado DEPOIS de game.js (ver index.html) — reaproveita funções
// globais de tooltip já existentes lá (gerarConteudoTooltip, corBordaPorPreco,
// esconderTooltip, _initItemTooltip) em vez de duplicá-las.

const InventoryModal = (() => {
  let _openPid  = null;   // pid cujo inventário está aberto (null = fechado)
  let _readOnly = false;
  let _storageCtx = null;
  let _selected = null;   // item selecionado (tap-to-select): {kind:'bag',index} | {kind:'gear',slotKey}
  let _arrowAutoExpanded = false;
  // Escolha exclusiva do controle para consumíveis: mantém o item selecionado
  // enquanto o jogador alterna entre Usar e Cancelar pelo analógico direito.
  let _gamepadAction = null; // {index, choice:'use'|'cancel'}
  let _lastBagPress = null;  // duplo clique/toque rápido para equipar ou usar
  const QUICK_EQUIP_PRESS_MS = 520;

  const PANEL_PREFS_KEY = 'lfh_inventory_panel_preferences_v1';
  let _panelPrefs = _loadPanelPrefs();

  function _loadPanelPrefs(){
    const defaults = { statsHidden:false, shortcutsHidden:false };
    try{
      const saved = JSON.parse(localStorage.getItem(PANEL_PREFS_KEY) || '{}');
      return {
        statsHidden: saved.statsHidden === true,
        shortcutsHidden: saved.shortcutsHidden === true,
      };
    }catch(_){ return defaults; }
  }

  function _savePanelPrefs(){
    try{ localStorage.setItem(PANEL_PREFS_KEY, JSON.stringify(_panelPrefs)); }catch(_){ /* storage indisponível */ }
  }

  function _setPanelHidden(panel, hidden){
    if(panel !== 'stats' && panel !== 'shortcuts') return;
    _panelPrefs[panel === 'stats' ? 'statsHidden' : 'shortcutsHidden'] = !!hidden;
    _savePanelPrefs();
    refresh();
  }

  // Layout do paperdoll (3×3): posição visual de cada um dos 9 slots.
  // O rótulo do slot vem de ui.inv.slot.<key>, resolvido no RENDER: um `label`
  // aqui congelaria o idioma do carregamento (este arquivo é avaliado uma vez).
  const GEAR_LAYOUT = [
    { key: 'item1',    small: true,  magic: true,  empty: '📦' },
    { key: 'head',     small: false, magic: false, empty: '🪖' },
    { key: 'item2',    small: true,  magic: true,  empty: '📦' },
    { key: 'weapon',   small: false, magic: false, empty: '✊' },
    { key: 'armor',    small: false, magic: false, empty: '👕' },
    { key: 'off_hand', small: false, magic: false, empty: '🤚' },
    { key: 'ring1',    small: true,  magic: false, empty: '💍' },
    { key: 'boots',    small: false, magic: false, empty: '👢' },
    { key: 'ring2',    small: true,  magic: false, empty: '💍' },
  ];
  const AUTO_ARROW_TYPES = [
    { id: 'flechas', key: 'ui.inv.auto_arrow.normal' },
    { id: 'flechas_incendiarias', key: 'ui.inv.auto_arrow.fire' },
    { id: 'flechas_prata', key: 'ui.inv.auto_arrow.silver' },
    { id: 'flechas_explosivas', key: 'ui.inv.auto_arrow.explosive' },
    { id: 'flechas_magicas', key: 'ui.inv.auto_arrow.magic' },
    { id: 'flechas_magicas_mais_2', key: 'ui.inv.auto_arrow.magic_2' },
    { id: 'flechas_cristal_actus', key: 'ui.inv.auto_arrow.actus' },
    { id: 'flechas_cristal_fragmentacao', key: 'ui.inv.auto_arrow.fragmentation' },
  ];
  // `t` e `_rotulo` são globais de game.js, carregado ANTES deste arquivo.
  const _slotLabel = key => _rotulo(key, 'ui.inv.slot', key);
  const _itemDisplayName = item => window._nomeItemExibido
    ? window._nomeItemExibido(item)
    : (item?.name || item?.nome || item?.id || 'Item');

  // Instrumentos do Bardo (Fase 1): o instrumento vive na MÃO DO ESCUDO (o slot
  // off_hand do GEAR_LAYOUT), não em um slot próprio — não há 10º slot.

  const EDGE_D =
    'M0,.5 8,0 16,1 24,.25 32,.75 40,0 48,1 56,.4 64,.9 72,.15 80,1.1 88,.3 96,.7 100,0 ' +
    '100,8 99.5,16 100,24 99.25,32 100,40 99.5,48 100,56 99,64 100,72 99.6,80 100,88 99.25,96 100,100 ' +
    '92,99.5 84,99.25 76,100 68,99.5 60,100 52,99.4 44,100 36,99.65 28,100 20,99.35 12,100 4,100 0,100 ' +
    '.5,92 0,84 .75,76 0,68 .5,60 0,52 .6,44 0,36 .4,28 0,20 .75,12 0,4 0,0 Z';

  const CSS_TEXT = `
#inv-modal-overlay{position:fixed;inset:0;z-index:1100;display:flex;align-items:center;justify-content:center;
  background:rgba(0,0,0,.55);opacity:0;pointer-events:none;transition:opacity .18s ease;}
#inv-modal-overlay.open{opacity:1;pointer-events:auto;}
.inv-frame{position:relative;width:min(620px,94vw);max-width:94vw;}
.inv-frame.inv-combined-frame{width:min(1120px,96vw);}
.inv-frame.inv-combined-frame.stats-hidden,.inv-frame.inv-combined-frame.shortcuts-hidden,
.inv-frame.inv-combined-frame.stats-hidden.shortcuts-hidden{width:max-content;max-width:96vw;}
.inv-modal{position:relative;padding:26px 26px 26px;
  background:
    repeating-linear-gradient(115deg, rgba(255,255,255,.05) 0 1px, transparent 1px 34px),
    repeating-linear-gradient(25deg, rgba(0,0,0,.18) 0 1px, transparent 1px 46px),
    radial-gradient(circle at 25% 15%, rgba(255,255,255,.06) 0%, transparent 35%),
    radial-gradient(circle at 80% 80%, rgba(0,0,0,.3) 0%, transparent 50%),
    linear-gradient(160deg, #4a4d52, #2c2e32 55%, #202226 100%);
  backdrop-filter:blur(6px) saturate(105%);-webkit-backdrop-filter:blur(6px) saturate(105%);
  box-shadow:0 20px 60px rgba(0,0,0,.8);
  clip-path:polygon(
    0% .5%, 8% 0%, 16% 1%, 24% .25%, 32% .75%, 40% 0%, 48% 1%, 56% .4%, 64% .9%, 72% .15%, 80% 1.1%, 88% .3%, 96% .7%, 100% 0%,
    100% 8%, 99.5% 16%, 100% 24%, 99.25% 32%, 100% 40%, 99.5% 48%, 100% 56%, 99% 64%, 100% 72%, 99.6% 80%, 100% 88%, 99.25% 96%, 100% 100%,
    92% 99.5%, 84% 99.25%, 76% 100%, 68% 99.5%, 60% 100%, 52% 99.4%, 44% 100%, 36% 99.65%, 28% 100%, 20% 99.35%, 12% 100%, 4% 100%, 0% 100%,
    .5% 92%, 0% 84%, .75% 76%, 0% 68%, .5% 60%, 0% 52%, .6% 44%, 0% 36%, .4% 28%, 0% 20%, .75% 12%, 0% 4%, 0% 0%
  );}
.inv-edge{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:2;}
.inv-edge .glow{fill:none;stroke:#ff9d3d;stroke-width:3.2;opacity:.55;filter:blur(2.5px);vector-effect:non-scaling-stroke;}
.inv-edge .char{fill:none;stroke:#1a0f05;stroke-width:1.8;opacity:.9;vector-effect:non-scaling-stroke;}
.inv-edge .gold{fill:none;stroke:#f4d78a;stroke-width:1.15;vector-effect:non-scaling-stroke;filter:drop-shadow(0 0 3px rgba(244,215,138,.9));}
.inv-logo-wrap{position:absolute;top:-70px;left:50%;transform:translateX(-50%);z-index:3;width:300px;pointer-events:none;}
.inv-logo-wrap img{width:100%;height:auto;display:block;filter:drop-shadow(0 6px 10px rgba(0,0,0,.7));}
.inv-body{position:relative;z-index:2;}
/* Janela com altura e largura limitadas: o que passar da tela rola por dentro (roda do mouse, barra,
   toque, setas), sem a moldura crescer. O cabeçalho e os painéis laterais ficam grudados no topo. */
@media(min-width:681px){
  .inv-modal{--inv-rolagem-max:calc(100vh - 170px);--inv-rolagem-max:calc(100dvh - 170px);}
  .inv-body{margin-top:40px;max-height:calc(var(--inv-rolagem-max) - 40px);overflow:auto;overscroll-behavior:contain;scrollbar-gutter:stable;
    scrollbar-width:thin;scrollbar-color:#b28556 #1a1209;}
  .inv-body::-webkit-scrollbar{width:10px;height:10px;}
  .inv-body::-webkit-scrollbar-track{background:#1a1209;border-radius:6px;}
  .inv-body::-webkit-scrollbar-thumb{background:#8d633b;border:2px solid #1a1209;border-radius:6px;}
  .inv-body::-webkit-scrollbar-thumb:hover{background:#b28556;}
  .inv-body .inv-header{position:sticky;top:0;z-index:5;margin-top:0;padding:6px 0;background:linear-gradient(#383a3f,#303238);}
  .inv-body .inv-stats-panel,.inv-body .inv-shortcuts{position:sticky;top:0;margin-top:0;max-height:calc(var(--inv-rolagem-max) - 40px);}
}
.inv-normal-body{display:grid;grid-template-columns:minmax(0,1fr) 96px;gap:12px;align-items:start;}
.inv-combined-body{display:grid;grid-template-columns:minmax(210px,250px) minmax(350px,1fr) 96px;gap:14px;align-items:start;}
.inv-combined-body.stats-hidden{grid-template-columns:max-content 96px;}
/* Com os atalhos ocultos o painel de Status mantém a largura fixa (max-content o alargava com a linha longa do veneno); o texto quebra em linhas. */
.inv-combined-body.shortcuts-hidden{grid-template-columns:minmax(210px,250px) max-content;}
.inv-stats-content .st-effect span,.inv-stats-content .st-row small{overflow-wrap:anywhere;}
.inv-combined-body.stats-hidden.shortcuts-hidden{grid-template-columns:max-content;}
.inv-combined-body.stats-hidden .inv-main,.inv-combined-body.shortcuts-hidden .inv-main,
.inv-combined-body.stats-hidden.shortcuts-hidden .inv-main{width:max-content;max-width:100%;}
.inv-stats-panel{min-width:0;max-height:calc(100vh - 90px);overflow-y:auto;margin-top:40px;padding:0;
  border:1px solid #c8a95188;border-radius:8px;background:linear-gradient(145deg,#15110a,#090806);
  box-shadow:0 12px 35px rgba(0,0,0,.72),0 0 14px rgba(200,169,81,.14);}
.inv-stats-toolbar{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:9px 10px;
  color:#f0d98a;font:700 9px/1 'Cinzel',serif;letter-spacing:1.5px;border-bottom:1px solid #c8a95155;}
.inv-stats-toolbar button,.inv-panel-toggle{border:1px solid #9c783a;border-radius:4px;background:#2a1a0d;color:#ffe5a4;
  cursor:pointer;font:700 12px/1 Georgia,serif;min-width:24px;height:22px;padding:2px 6px;}
.inv-stats-toolbar button:hover,.inv-panel-toggle:hover{background:#543516;color:#fff1bf;}
.inv-stats-content{padding:0 8px 8px;}
.inv-stats-content .menu-status{width:auto;max-width:none;max-height:none;overflow:visible;background:transparent;border:0;border-radius:0;box-shadow:none;}
.inv-stats-content .st-header{display:none;}
.inv-stats-content .st-body{padding:4px 2px 8px;}
.inv-header-actions{display:flex;align-items:center;gap:6px;}
.inv-header-actions .inv-panel-toggle{font-size:11px;}
.inv-main{min-width:0;}
.inv-shortcuts{min-width:0;max-height:calc(100vh - 90px);overflow-y:auto;margin-top:40px;padding:12px 8px 14px;
  border:1px solid #c8a95188;border-radius:8px;background:linear-gradient(145deg,#15110a,#090806);
  box-shadow:0 12px 35px rgba(0,0,0,.72),0 0 14px rgba(200,169,81,.14);font-family:'Cinzel',serif;}
.inv-shortcuts-heading{color:#f0d98a;font-size:9px;letter-spacing:1.5px;text-align:center;padding:0 0 8px;
  border-bottom:1px solid #c8a95155;margin-bottom:8px;display:flex;align-items:center;justify-content:space-between;gap:4px;}
.inv-shortcuts-heading span{flex:1;text-align:center;}
.inv-shortcuts-heading .inv-panel-toggle{flex:0 0 auto;}
.inv-header{display:flex;justify-content:space-between;align-items:center;margin:40px 0 16px;}
.inv-title{color:#f4ecd8;font-family:Georgia,serif;font-weight:bold;letter-spacing:1px;
  text-shadow:0 0 10px rgba(244,220,140,.4);font-size:.95rem;}
.inv-title-icon{width:20px;height:20px;object-fit:contain;vertical-align:middle;margin:-3px 5px 0 0;}
.inv-close{color:#e8cf7e;cursor:pointer;font-size:1.1rem;opacity:.8;}
.inv-close:hover{opacity:1;}
.inv-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;align-items:center;justify-items:center;
  margin:0 auto 20px;max-width:320px;}
.inv-slot{width:72px;height:96px;border-radius:8px;display:flex;align-items:center;justify-content:center;position:relative;
  font-size:1.8rem;cursor:pointer;background:linear-gradient(160deg,rgba(20,20,22,.55),rgba(6,6,8,.7));
  border:1px solid #d4b968;box-shadow:inset 0 2px 5px rgba(0,0,0,.7),0 1px 0 rgba(244,220,140,.16);}
.inv-slot.instrumento-slot{border-color:#4db8ff;}
.inv-slot.small{width:58px;height:77px;font-size:1.4rem;}
.inv-slot.magic{border-color:#c9a6ff;box-shadow:inset 0 2px 5px rgba(0,0,0,.7),0 0 12px #c9a6ff55;}
.inv-slot.empty{opacity:.55;}
.inv-slot.selected{outline:2px solid #ffe08a;outline-offset:2px;}
.inv-slot.drop-hover{outline:2px dashed #8fe08a;outline-offset:2px;}
.inv-slot.drop-invalid{outline:2px dashed #ff4136;outline-offset:2px;}
.inv-slot.blocked{opacity:.35;cursor:not-allowed;
  background:repeating-linear-gradient(45deg, rgba(255,65,54,.12) 0 6px, transparent 6px 12px);}
.inv-slot-blocked-x{color:#ff4136;font-size:1.6rem;}
.inv-slot-empty-icon{opacity:.35;}
.inv-slot-emoji,.inv-bagslot-emoji{display:flex;align-items:center;justify-content:center;width:100%;height:100%;}
.inv-slot-emoji img,.inv-bagslot-emoji img{width:90%;height:90%;object-fit:contain;display:block;}
.inv-slot-emoji img,.inv-bagslot-emoji img,.storage-slot-icon img{-webkit-touch-callout:none;-webkit-user-drag:none;user-select:none;pointer-events:none;}
.inv-slot[data-raridade],.inv-bagslot[data-raridade]{border-color:var(--rar);box-shadow:inset 0 0 6px var(--rar-glow),0 0 5px var(--rar-glow);}
[data-raridade="incomum"]{--rar:#2ecc40;--rar-glow:rgba(46,204,64,.45);}
[data-raridade="rara"]{--rar:#4a9eff;--rar-glow:rgba(74,158,255,.5);}
[data-raridade="muito_rara"]{--rar:#cc44ff;--rar-glow:rgba(204,68,255,.55);}
[data-raridade="lendaria"]{--rar:#ff9a2e;--rar-glow:rgba(255,154,46,.65);}
.inv-bagslot.item-novo::after{content:"";position:absolute;right:3px;top:3px;width:9px;height:9px;border-radius:50%;
  background:#ffd54a;box-shadow:0 0 6px #ffd54a;border:1px solid #6b4a00;pointer-events:none;
  animation:item-novo-pulso 1.4s ease-in-out infinite;}
@keyframes item-novo-pulso{0%,100%{transform:scale(1);opacity:1;}50%{transform:scale(1.25);opacity:.75;}}
.inv-fav-star{position:absolute;left:2px;top:1px;z-index:5;font-size:12px;line-height:1;pointer-events:none;
  filter:drop-shadow(0 0 2px #000);}
.inv-bagfav{flex:0 0 auto;padding:5px 8px;border:1px solid #9c783a;border-radius:5px;background:#2a1a0d;color:#ffe5a4;
  font:12px Georgia,serif;cursor:pointer;}
.inv-bagfav.on{background:#7a5a12;border-color:#ffe08a;box-shadow:0 0 8px rgba(255,224,138,.6);}
.inv-ammo-count{position:absolute;right:-5px;bottom:-5px;z-index:5;min-width:19px;height:19px;padding:0 4px;
  display:flex;align-items:center;justify-content:center;box-sizing:border-box;border:1px solid #ffe29a;border-radius:10px;
  background:#3b2410;color:#fff0bd;font:700 11px/1 Georgia,serif;box-shadow:0 1px 4px rgba(0,0,0,.9);pointer-events:none;}
.inv-arrow-auto{margin:0 auto 14px;max-width:420px;padding:9px 11px;border:1px solid #9c783a;border-radius:6px;
  background:linear-gradient(145deg,rgba(28,20,11,.95),rgba(10,9,8,.95));color:#ead8b0;font:12px/1.35 Georgia,serif;}
.inv-arrow-auto-toggle{width:100%;display:flex;align-items:center;gap:8px;padding:2px 0;border:0;background:none;color:#f0d98a;
  font:700 12px/1.35 Georgia,serif;text-align:left;cursor:pointer;}
.inv-arrow-auto-toggle>span:first-child{flex:1;}
.inv-arrow-auto-toggle:hover{color:#fff0b3;}
.inv-arrow-auto-state{color:#c9b991;font:10px/1.2 Arial,sans-serif;}
.inv-arrow-auto-chevron{color:#d7a94c;font:700 16px/1 Arial,sans-serif;transition:transform .15s ease;}
.inv-arrow-auto.expanded .inv-arrow-auto-chevron{transform:rotate(90deg);}
.inv-arrow-auto-options{padding-top:7px;}
.inv-arrow-auto-head{display:flex;align-items:center;justify-content:flex-end;gap:8px;color:#f0d98a;font-weight:bold;}
.inv-arrow-auto-head label{display:flex;align-items:center;gap:7px;cursor:pointer;}
.inv-arrow-auto-head input{accent-color:#d7a94c;}
.inv-arrow-auto-hint{display:block;margin:4px 0 7px;color:#bcae92;font-size:10px;}
.inv-arrow-order{display:flex;flex-direction:column;gap:4px;}
.inv-arrow-order-row{display:flex;align-items:center;gap:7px;min-height:24px;padding:2px 5px;border-radius:4px;background:#ffffff08;}
.inv-arrow-order-row .inv-arrow-rank{color:#d8b967;font-weight:bold;min-width:14px;}
.inv-arrow-order-row .inv-arrow-name{flex:1;}
.inv-arrow-order-row button{width:23px;height:22px;padding:0;border:1px solid #70572e;border-radius:4px;background:#2b1e11;color:#ffe5a4;cursor:pointer;}
.inv-arrow-order-row button:disabled{opacity:.35;cursor:default;}
.inv-hero-strip{display:none;gap:8px;justify-content:center;align-items:flex-start;margin:4px 0 6px;}
.inv-hero-strip.on{display:flex;}
.inv-hero-chip{width:56px;text-align:center;font-size:10px;color:#f4ecd8;cursor:pointer;border-radius:6px;padding:2px;border:2px solid transparent;}
.inv-hero-chip img{width:48px;height:64px;object-fit:cover;border-radius:4px;display:block;margin:0 auto 2px;border:1px solid #6a5a3a;}
.inv-hero-chip.drop-hover{border-color:#8fe08a;background:rgba(143,224,138,.18);}
.inv-hero-chip.far{opacity:.45;}
.inv-hero-chip.current{border-color:#d9b44a;cursor:default;}
/* Com o inventário aberto, a barra de heróis da cidade fica acima do modal e vira alvo de soltura. */
body.inv-open #city-hero-bar{z-index:1200;pointer-events:none;background:none;}
body.inv-open #city-hero-bar .city-hcard{pointer-events:auto;}
body.inv-open #city-hero-bar .city-hcard.drop-hover{border-color:#8fe08a;background:rgba(143,224,138,.25);}
.inv-gold{display:flex;align-items:center;justify-content:center;gap:6px;color:#ffcf7a;font-weight:bold;
  text-shadow:0 0 8px rgba(255,180,60,.6);font-family:Georgia,serif;margin-bottom:14px;}
.inv-bagbar{display:grid;grid-template-columns:repeat(var(--bag-cols,10),42px);gap:8px;justify-content:center;
  border-top:1px solid rgba(244,220,140,.3);padding:14px 6px 4px;
  /* Mais de 5 linhas (50 espaços): a bolsa rola sozinha, sem empurrar o resto do inventário. */
  max-height:calc(5*42px + 4*8px + 18px);overflow-y:auto;scrollbar-width:thin;}
.inv-bagtools{display:flex;gap:8px;justify-content:center;align-items:center;margin:0 0 8px;}
.inv-bagsearch{flex:0 1 220px;min-width:0;box-sizing:border-box;padding:5px 9px;border:1px solid #9c783a;border-radius:5px;
  background:rgba(6,6,8,.55);color:#f4ecd8;font:13px Georgia,serif;}
.inv-bagsearch:focus{outline:2px solid #ffe08a;outline-offset:1px;}
.inv-bagsort{flex:0 0 auto;padding:5px 10px;border:1px solid #9c783a;border-radius:5px;background:#2a1a0d;color:#ffe5a4;
  font:12px Georgia,serif;cursor:pointer;}
.inv-bagsort:hover{background:#543516;color:#fff1bf;}
.inv-bagbar.buscando .inv-bagslot{opacity:.28;}
.inv-bagbar.buscando .inv-bagslot.busca-achou{opacity:1;border-color:#ffe08a;box-shadow:0 0 8px rgba(255,224,138,.7);}
.inv-bagslot{position:relative;width:42px;height:42px;border-radius:6px;background:rgba(6,6,8,.55);
  border:1px solid rgba(244,220,140,.35);display:flex;align-items:center;justify-content:center;
  font-size:1.1rem;cursor:pointer;}
.inv-belt-sections{display:flex;flex-wrap:wrap;justify-content:center;gap:12px;margin:12px 0;}
.inv-belt-section{padding:8px;border:1px solid #8d633b;border-radius:6px;background:#302014;}
.inv-belt-heading{font:12px Georgia,serif;color:#ead8b0;margin-bottom:7px;}
.inv-belt-row{display:flex;flex-wrap:wrap;align-items:center;gap:8px 14px;}
.inv-belt-group{display:flex;align-items:center;gap:8px;}
.inv-group-icon{font-size:1.15rem;line-height:1;opacity:.9;cursor:help;user-select:none;}
.inv-belt-pocket{width:42px;height:42px;position:relative;background:linear-gradient(145deg,#69472b,#392519);border-color:#b28556;box-sizing:border-box;}
.inv-quiver-pocket{width:42px;height:42px;position:relative;background:linear-gradient(145deg,#69472b,#392519);border-color:#b28556;box-sizing:border-box;}
.inv-belt-pocket .inv-bagslot-emoji{font-size:.8rem;}
.inv-belt-pocket .inv-bagslot-emoji img{width:65%;height:65%;}
.inv-belt-count{position:absolute;bottom:1px;right:2px;background:#26170d;color:#ffe7b2;border-radius:3px;padding:1px 3px;font:700 11px Georgia,serif;pointer-events:none;}
.inv-belt-pocket:focus-visible{outline:2px solid #ffe08a;outline-offset:2px;}
.inv-bagslot.selected{outline:2px solid #ffe08a;outline-offset:2px;}
.inv-bagslot.usable{border-color:#2ecc40;box-shadow:inset 0 0 4px rgba(46,204,64,.4),0 0 6px rgba(46,204,64,.35);}
.inv-bagslot.drop-hover{outline:2px dashed #8fe08a;outline-offset:2px;}
.inv-gamepad-action{margin:12px auto 0;padding:8px 10px;border:1px solid #5ebce8;border-radius:6px;
  background:linear-gradient(145deg,rgba(8,26,37,.96),rgba(9,12,17,.96));box-shadow:0 0 14px rgba(84,201,255,.28);text-align:center;font-family:Georgia,serif;}
.inv-gamepad-action small{display:block;color:#9ee8ff;font-size:10px;letter-spacing:.4px;margin-bottom:7px;}
.inv-gamepad-action-options{display:flex;gap:7px;justify-content:center;}.inv-gamepad-action-options span{min-width:82px;padding:5px 8px;border:1px solid #655f55;border-radius:4px;color:#a99f91;font-size:11px;}
.inv-gamepad-action-options span.selected{border-color:#7ee9ff;background:rgba(51,171,218,.28);color:#ecfbff;box-shadow:0 0 10px rgba(102,220,255,.45);}
.poison-charge-drops{position:absolute;z-index:4;top:4px;left:4px;display:flex;flex-wrap:wrap;gap:2px;
  width:30px;pointer-events:none;filter:drop-shadow(0 1px 2px rgba(0,0,0,.9));}
.poison-charge-drop{width:8px;height:11px;display:block;background:linear-gradient(135deg,#d38cff,#7134c7);
  clip-path:polygon(50% 0,92% 43%,80% 84%,50% 100%,20% 84%,8% 43%);border:1px solid #edc6ff;box-sizing:border-box;}
`;

  // Ícone do item: delega ao helper global de game.js (assets/itens/<id>.png,
  // com fallback pro emoji se o PNG não existir).
  // Baú do Refúgio: duas metades lado a lado — herói à ESQUERDA, baú à DIREITA.
  const STORAGE_CSS = `
.storage-modal{width:min(1080px,96vw)!important;max-width:96vw!important;}
.storage-modal .inv-modal{box-sizing:border-box;max-width:100%;}
.storage-modal .inv-header{margin-top:0;}
.storage-modal .storage-main{box-sizing:border-box;max-height:calc(100vh - 100px);max-height:calc(100dvh - 100px);
  overflow-y:auto;overscroll-behavior:contain;scrollbar-gutter:stable;padding:8px;}
.storage-modal .storage-grid{max-height:none;overflow:visible;}
.storage-modal .storage-body{display:block;min-width:0;}
.storage-columns{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:20px;align-items:start;}
.storage-column{min-width:0;display:flex;flex-direction:column;}
.storage-column h3{color:#f4ecd8;font-family:Georgia,serif;font-size:.85rem;letter-spacing:1px;text-align:center;margin:0 0 10px;}
.storage-column .inv-grid{width:100%;max-width:100%;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin-bottom:14px;}
.storage-column .inv-slot{width:100%;max-width:72px;box-sizing:border-box;}
.storage-column .inv-bagbar{max-width:100%;justify-content:center;}
.storage-hint{color:#9c8a68;font-size:10px;text-align:center;margin:12px 0 0;line-height:1.4;}
.storage-room-link{margin-left:auto;margin-right:14px;padding:4px 10px;font-size:11px;cursor:pointer;
  color:#ffe5a4;background:#2a1a0d;border:1px solid #9c783a;border-radius:4px;font-family:Georgia,serif;}
.storage-room-link:hover{background:#543516;}
.storage-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;padding:10px;
  background:#110d0acc;border:1px solid #9c783a;border-radius:8px;max-height:52vh;overflow-y:auto;}
.storage-slot{position:relative;box-sizing:border-box;min-height:74px;padding:4px;border-radius:6px;
  border:1px solid #74572e;background:#291b0e;color:#f4ecd8;cursor:pointer;overflow:hidden;
  display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;}
.storage-slot.empty{opacity:.5;}
.storage-slot:hover{border-color:#ffe08a;background:#4a3218;}
.storage-slot.selected{outline:2px solid #ffe08a;outline-offset:2px;}
.storage-slot.drop-hover{outline:2px dashed #8fe08a;outline-offset:2px;}
.storage-slot small{font-size:9px;line-height:1.1;text-align:center;overflow-wrap:anywhere;opacity:.85;}
.storage-slot-icon{display:flex;align-items:center;justify-content:center;width:30px;height:30px;font-size:1.3rem;}
.storage-slot-icon img{width:100%;height:100%;object-fit:contain;display:block;}
.storage-slot-plus{font-size:1.1rem;opacity:.45;}
.storage-gold{display:flex;align-items:center;justify-content:center;gap:6px;flex-wrap:wrap;margin-top:12px;
  color:#ffcf7a;font-family:Georgia,serif;}
.storage-gold input{width:76px;padding:3px 6px;background:#1a1208;color:#ffe5a4;
  border:1px solid #9c783a;border-radius:4px;}
.storage-gold button{padding:4px 9px;font-size:11px;cursor:pointer;color:#ffe5a4;
  background:#2a1a0d;border:1px solid #9c783a;border-radius:4px;}
.storage-gold button:hover{background:#543516;}
@media(max-width:760px){.storage-columns{grid-template-columns:minmax(0,1fr);}}
@media(max-width:900px){.inv-combined-body{grid-template-columns:minmax(190px,240px) minmax(270px,1fr) 82px;gap:9px;}.inv-combined-body.shortcuts-hidden{grid-template-columns:minmax(190px,240px) minmax(270px,1fr);}.inv-shortcuts{padding-left:4px;padding-right:4px;}}
@media(max-width:680px){#inv-modal-overlay{align-items:flex-end;overflow:hidden;padding:0;box-sizing:border-box;}#inv-modal-overlay .inv-frame{flex:0 1 auto;width:100%;max-width:100%;max-height:92dvh;overflow-y:auto;overscroll-behavior:contain;border-radius:16px 16px 0 0;transform:translateY(100%);transition:transform .22s ease;}#inv-modal-overlay.open .inv-frame{transform:translateY(0);}#inv-modal-overlay .inv-frame.inv-combined-frame{width:100%;}#inv-modal-overlay .inv-modal{box-sizing:border-box;max-height:none;padding:14px 12px calc(16px + env(safe-area-inset-bottom));clip-path:none;border-radius:16px 16px 0 0;}#inv-modal-overlay .inv-logo-wrap{display:none;}#inv-modal-overlay .inv-combined-body,#inv-modal-overlay .inv-combined-body.stats-hidden,#inv-modal-overlay .inv-combined-body.shortcuts-hidden,#inv-modal-overlay .inv-combined-body.stats-hidden.shortcuts-hidden{display:flex;flex-direction:column;align-items:stretch;}#inv-modal-overlay .inv-stats-panel{order:0;margin-top:0;max-height:none;}#inv-modal-overlay .inv-main{order:1;min-width:0;}#inv-modal-overlay .inv-shortcuts{order:2;margin-top:0;max-height:none;}#inv-modal-overlay .inv-header{margin:4px 0 12px;gap:8px;}#inv-modal-overlay .inv-title{font-size:14px;line-height:1.3;}#inv-modal-overlay .inv-header-actions{gap:4px;}#inv-modal-overlay .inv-header-actions button,#inv-modal-overlay .inv-close{display:grid;place-items:center;box-sizing:border-box;min-width:44px;min-height:44px;padding:6px;font-size:16px;touch-action:manipulation;}#inv-modal-overlay .inv-combined-body.stats-hidden .inv-main{order:0;}#inv-modal-overlay .inv-combined-body.shortcuts-hidden .inv-main{order:1;}#inv-modal-overlay .storage-modal{width:100%!important;max-width:100%!important;}#inv-modal-overlay .storage-modal .inv-modal{max-width:100%;}#inv-modal-overlay .storage-modal .storage-main{max-height:none;}}
`;
  function _itemIconHTML(item, fallbackEmoji){
    const html = (typeof itemIconHTML === 'function') ? itemIconHTML(item, fallbackEmoji)
         : (item && item.emoji) || fallbackEmoji || '';
    // A miniatura não pode virar o objeto do gesto nativo do navegador no
    // celular; o slot pai é que participa do arrastar-e-soltar.
    return typeof html === 'string' ? html.replace(/<img\b/gi, '<img draggable="false"') : html;
  }

  // Favorito: a estrela no canto do espaço; o item não pode ser vendido nem largado.
  function _estrelaHTML(item){
    return item && item.favorito ? '<span class="inv-fav-star" aria-hidden="true">⭐</span>' : '';
  }
  // Raridade: cor da borda (data-raridade); "novo": ponto dourado até o mouse passar.
  function _raridadeAttr(slot, item){
    const r = item && typeof GS !== 'undefined' && GS.raridadeDoItem ? GS.raridadeDoItem(item) : null;
    if(r && r !== 'comum') slot.dataset.raridade = r;
  }
  const _vistosPedidos = new Set();   // índices já avisados ao servidor (evita repetir)
  function _marcarNovo(slot, item, index){
    if(!item || !item.novo) return;
    slot.classList.add('item-novo');
    if(_readOnly) return;
    slot.addEventListener('mouseenter', () => {
      const chave = index + ':' + (item.id || '');
      if(_vistosPedidos.has(chave)) return;
      _vistosPedidos.add(chave);
      if(typeof GS !== 'undefined' && GS.itemVisto) GS.itemVisto(index);
      slot.classList.remove('item-novo');
      setTimeout(() => _vistosPedidos.delete(chave), 1500);
    }, { once: true });
  }
  let _modoFavorito = false;
  function _alternarFavoritoNoSlot(origem, ref){
    if(_readOnly || typeof GS === 'undefined' || !GS.alternarFavorito) return;
    GS.alternarFavorito(origem, ref);
  }

  function _ammoCountBadgeHTML(item){
    if(!item || (item.effect !== 'ammo' && item.effect !== 'counter_blades' && item.ammo_count == null)) return '';
    const count = Math.max(0, Number(item.effect === 'counter_blades'
      ? item.counter_blade_count : item.ammo_count) || 0);
    return `<span class="inv-ammo-count" aria-label="${t(item.effect === 'counter_blades' ? 'ui.inv.pilha_aria' : 'ui.inv.municao_aria', {n:count})}">${count}</span>`;
  }

  function _injectStyles(){
    if(document.getElementById('inventory-modal-styles')) return;
    const style = document.createElement('style');
    style.id = 'inventory-modal-styles';
    style.textContent = CSS_TEXT + STORAGE_CSS + `
@media(orientation:landscape) and (max-height:560px) and (pointer:coarse){
  .inv-body{max-height:none;overflow:visible;}
  .inv-body{margin-top:0;}
  .inv-body .inv-header{position:static;}
  .inv-body .inv-stats-panel,.inv-body .inv-shortcuts{position:static;}
  #inv-modal-overlay{align-items:stretch;justify-content:flex-end;overflow:hidden;padding:0;}
  #inv-modal-overlay .inv-frame{width:min(72vw,780px);max-width:84vw;height:100dvh;max-height:100dvh;overflow-y:auto;overscroll-behavior:contain;
    border-radius:14px 0 0 14px;transform:translateX(100%);transition:transform .22s ease;}
  #inv-modal-overlay.open .inv-frame{transform:translateX(0);}
  #inv-modal-overlay .inv-frame.inv-combined-frame{width:min(72vw,780px);max-width:84vw;}
  #inv-modal-overlay .inv-modal{box-sizing:border-box;min-height:100dvh;padding:10px 10px calc(12px + env(safe-area-inset-bottom));clip-path:none;border-radius:14px 0 0 14px;}
  #inv-modal-overlay .inv-logo-wrap{display:none;}
  #inv-modal-overlay .inv-combined-body,#inv-modal-overlay .inv-combined-body.stats-hidden,#inv-modal-overlay .inv-combined-body.shortcuts-hidden,#inv-modal-overlay .inv-combined-body.stats-hidden.shortcuts-hidden{
    display:flex;flex-direction:column;align-items:stretch;}
  #inv-modal-overlay .inv-stats-panel{order:0;margin-top:0;max-height:none;}
  #inv-modal-overlay .inv-main{order:1;min-width:0;}
  #inv-modal-overlay .inv-shortcuts{order:2;margin-top:0;max-height:none;}
  #inv-modal-overlay .inv-header{position:sticky;top:0;z-index:4;margin:0 0 8px;padding:4px 0;background:#303238;}
  #inv-modal-overlay .inv-header-actions button,#inv-modal-overlay .inv-close{min-width:44px;min-height:44px;touch-action:manipulation;}
  #inv-modal-overlay .storage-columns{grid-template-columns:minmax(0,1fr);gap:10px;}
  #inv-modal-overlay .storage-modal .storage-main{max-height:none;}
}`;
    document.head.appendChild(style);
  }

  function _ensureDom(){
    if(document.getElementById('inv-modal-overlay')) return;
    const overlay = document.createElement('div');
    overlay.id = 'inv-modal-overlay';
    overlay.addEventListener('click', (e) => { if(e.target === overlay) close(); });
    // Largar no chão: arrastar um item e soltar FORA do frame do modal (no backdrop),
    // durante a masmorra, larga o item na casa adjacente (servidor escolhe).
    overlay.addEventListener('dragover', (e) => { if(_selected && e.target === overlay) e.preventDefault(); });
    overlay.addEventListener('drop', (e) => {
      if(!_selected || e.target !== overlay) return;   // só quando solto no backdrop
      e.preventDefault();
      const sel = _selected; _selected = null;
      const gsNow = (typeof GS !== 'undefined') ? GS.gameState : null;
      if(_readOnly || !gsNow || gsNow.phase !== 'playing'){ refresh(); return; }  // só na masmorra, não em só-leitura
      if(sel.kind === 'bag') GS.dropItem('bag', sel.index);
      else if(sel.kind === 'gear') GS.dropItem('gear', sel.slotKey);
      // O descarte é uma ação do inventário: mantenha o painel aberto para que
      // o jogador possa continuar organizando os itens sem reabri-lo.
      refresh();
    });
    document.body.appendChild(overlay);
  }

  // O inventário continua sendo uma interface contextual: Esc/voltar fecha o
  // modal antes que o atalho global de configuração possa abrir outro painel.
  document.addEventListener('keydown', (e) => {
    if(!isOpen()) return;
    if((e.key === 'Enter' || e.key === ' ') && document.activeElement?.dataset.inventorySlot === 'bag'){
      e.preventDefault(); document.activeElement.click(); return;
    }
    if(e.key !== 'Escape') return;
    const alvo = document.activeElement;
    if(alvo && alvo.classList && alvo.classList.contains('inv-bagsearch') && alvo.value){
      alvo.value = ''; _bagQuery = '';
      _applyBagSearch(document.getElementById('inv-modal-overlay'));
      e.preventDefault(); e.stopImmediatePropagation();
      return;
    }
    close();
    e.preventDefault();
    e.stopImmediatePropagation();
  }, true);

  // Posição de rolagem das áreas do inventário: o redesenho troca o HTML inteiro, então sem isto cada
  // clique (equipar, usar, selecionar) devolvia a janela ao topo.
  const _AREAS_ROLAGEM = ['.inv-body', '.inv-stats-panel', '.inv-shortcuts', '.inv-bagbar'];
  let _primeiraRender = true;
  function _lerRolagem(overlay){
    return _AREAS_ROLAGEM.map(sel => {
      const el = overlay.querySelector(sel);
      return el ? {sel, top: el.scrollTop, left: el.scrollLeft} : null;
    }).filter(Boolean);
  }
  function _restaurarRolagem(overlay, salva){
    (salva || []).forEach(({sel, top, left}) => {
      const el = overlay.querySelector(sel);
      if(el){ el.scrollTop = top; el.scrollLeft = left; }
    });
  }

  function open(pid, opts){
    opts = opts || {};
    _primeiraRender = true;
    if(typeof window.fecharMenuHabilidades === 'function') window.fecharMenuHabilidades();
    if(typeof window.fecharMenuMagias === 'function') window.fecharMenuMagias();
    if(typeof window.fecharMenuStatus === 'function') window.fecharMenuStatus();
    _openPid  = pid;
    document.body.classList.add('inv-open');
    _readOnly = !!opts.readOnly;
    _selected = null;
    _gamepadAction = null;
    _lastBagPress = null;
    _arrowAutoExpanded = false;
    _injectStyles();
    _ensureDom();
    _render();
    requestAnimationFrame(() => {
      const overlay = document.getElementById('inv-modal-overlay');
      if(overlay) overlay.classList.add('open');
    });
  }

  function close(){
    document.body.classList.remove('inv-open');
    _openPid  = null;
    _storageCtx = null;
    _selected = null;
    _gamepadAction = null;
    _lastBagPress = null;
    _arrowAutoExpanded = false;
    if(typeof window._ocultarAtalhosNoMenu === 'function') window._ocultarAtalhosNoMenu();
    const overlay = document.getElementById('inv-modal-overlay');
    if(overlay) overlay.classList.remove('open');
  }

  function toggle(pid, opts){
    if(isOpen()) close(); else open(pid, opts);
  }

  function isOpen(){ return _openPid != null || !!_storageCtx; }

  function refresh(){
    // Vale nos dois modos. No modo baú o conteúdo do baú vem SEMPRE de
    // `_storageCtx.payload` (só `updateStorage` o troca), então um `city_state`
    // que chegue no meio repinta a metade do herói sem poder ressuscitar uma
    // cópia velha do baú.
    if(_openPid != null || _storageCtx) _render();
  }

  function _currentPlayer(){
    if(_openPid == null) return null;
    const gs = (typeof GS !== 'undefined') ? GS.gameState : null;
    if(gs && gs.players){
      const p = gs.players.find(pl => pl.id === _openPid);
      if(p) return p;
    }
    const cs = (typeof GS !== 'undefined') ? GS.cityState : null;
    if(cs && cs.players) return cs.players.find(pl => pl.id === _openPid) || null;
    return null;
  }

  function _focusSelectedSlot(){
    const selected = _selected;
    if(!selected) return;
    requestAnimationFrame(() => {
      const selector = selected.kind === 'bag'
        ? `.inv-bagslot[data-bag-index="${selected.index}"]`
        : selected.kind === 'belt' ? `.inv-belt-pocket[data-gear-slot="${selected.gearSlot}"][data-pocket-index="${selected.pocketIndex}"]`
        : selected.kind === 'quiver' ? `.inv-quiver-pocket[data-gear-slot="${selected.gearSlot}"][data-pocket-index="${selected.pocketIndex}"]`
        : selected.kind === 'gear' ? `.inv-slot[data-slot-key="${selected.slotKey}"]` : '';
      const slot = selector && document.querySelector(`#inv-modal-overlay ${selector}`);
      if(slot) slot.focus({ preventScroll:true });
    });
  }

  function _captureGamepadFocus(){
    const slot = document.activeElement?.closest?.('#inv-modal-overlay [data-inventory-slot]');
    if(!slot) return null;
    if(slot.dataset.inventorySlot === 'bag'){
      const index = Number(slot.dataset.bagIndex);
      return Number.isInteger(index) ? { kind:'bag', index } : null;
    }
    if(slot.dataset.inventorySlot === 'belt') return {kind:'belt', gearSlot:slot.dataset.gearSlot, pocketIndex:Number(slot.dataset.pocketIndex)};
    if(slot.dataset.inventorySlot === 'quiver') return {kind:'quiver', gearSlot:slot.dataset.gearSlot, pocketIndex:Number(slot.dataset.pocketIndex)};
    if(slot.dataset.inventorySlot === 'gear' && slot.dataset.slotKey)
      return { kind:'gear', slotKey:slot.dataset.slotKey };
    return null;
  }

  function _restoreGamepadFocus(focus){
    if(!focus) return;
    requestAnimationFrame(() => {
      const selector = focus.kind === 'bag'
        ? `.inv-bagslot[data-bag-index="${focus.index}"]`
        : focus.kind === 'belt' ? `.inv-belt-pocket[data-gear-slot="${focus.gearSlot}"][data-pocket-index="${focus.pocketIndex}"]`
        : focus.kind === 'quiver' ? `.inv-quiver-pocket[data-gear-slot="${focus.gearSlot}"][data-pocket-index="${focus.pocketIndex}"]`
        : focus.kind === 'gear'
          ? `.inv-slot[data-slot-key="${focus.slotKey}"]` : '';
      const slot = selector && document.querySelector(`#inv-modal-overlay ${selector}`);
      if(!slot) return;
      if(typeof window._gamepadSetUiFocus === 'function')
        window._gamepadSetUiFocus(slot);
      else
        slot.focus({ preventScroll:true });
    });
  }

  function _isCarta(item){
    return !!item && (item.id === 'carta' || item.effect === 'letter' || item.tipo === 'carta');
  }

  // Estado de ativação de um item da bolsa. Clique direito/touch e o botão
  // secundário do controle compartilham esta regra para não criar economias de
  // ação diferentes entre mouse e joystick.
  function _bagActionState(item, player){
    const isCarta = _isCarta(item);
    const isScroll = !!item && item.effect === 'scroll';
    const isConsumable = !!item && !isCarta && !item.die
      && item.effect !== 'counter_blades'
      && (item.item_slot === 'bag' || item.effect === 'heal' || item.effect === 'atk_bonus');
    const ehCaster = player?.class_id === 'mage' || player?.class_id === 'cleric';
    const gsNow = (typeof GS !== 'undefined') ? GS.gameState : null;
    const isMyOwnDungeonTurn = !_readOnly && player?.id === GS.myPid && gsNow && gsNow.phase === 'playing'
      && GS.isMyTurn && player.alive;
    // A ação principal e a bônus são recursos independentes. Não bloquear uma
    // poção só porque o herói já atacou; bloquear apenas se a própria ação
    // bônus já foi consumida. Pergaminhos e arremessáveis continuam principais.
    const isBonusAction = !!item && typeof BONUS_ACTION_EFFECTS !== 'undefined'
      && BONUS_ACTION_EFFECTS.has(item.effect);
    const bonusBloqueado = isBonusAction && !!player.bonus_action_used;
    // Na cidade também é possível consumir provisões para recuperar fome/sede.
    const podeCurarNaCidade = !_readOnly && !gsNow && !!GS.cityState && player?.id === GS.myPid
      && !!player.alive && ['heal', 'coat_poison'].includes(item?.effect);
    const podeConsumirNaCidade = !_readOnly && !gsNow && !!GS.cityState && player?.id === GS.myPid
      && !!player.alive && ['food', 'meal_survival', 'ration', 'ale', 'ale_ac',
        'wine', 'rum', 'hidromel', 'absinto'].includes(item?.effect);
    const catDef = (typeof GS !== 'undefined' && GS.CATALOGO_ITENS)
      ? GS.CATALOGO_ITENS[item && item.id] : null;
    const isArremessavel = !!(catDef?.arremessavel || item?.arremessavel);
    return {
      isCarta, isScroll, isConsumable, isArremessavel,
      podeLer: isCarta,
      podeUsar: (isMyOwnDungeonTurn && isConsumable && !isScroll && !isArremessavel
        && !bonusBloqueado) || podeCurarNaCidade || (podeConsumirNaCidade && isConsumable),
      podeConjurar: isMyOwnDungeonTurn && isScroll && ehCaster && !player.action_done,
      podeArremessar: isMyOwnDungeonTurn && isArremessavel
        && (typeof GS.canThrowItem !== 'function' || GS.canThrowItem(player)),
    };
  }

  function _activateBagItem(index){
    const player = _currentPlayer();
    const item = player?.bag?.[index];
    if(!item) return false;
    if(_isCarta(item)){
      // A leitura passa pelo servidor para que uma maldição vinculada à
      // instância da Carta seja aplicada de forma autoritativa. Em fichas
      // somente-leitura/cidade, continua sendo possível apenas visualizar o
      // texto localmente.
      const ownDungeon = !_readOnly && player?.id === GS.myPid && GS.gameState;
      if(ownDungeon && typeof GS.readItem === 'function') GS.readItem(item.id, index);
      else if(typeof window.abrirCarta === 'function') window.abrirCarta(item);
      return true;
    }
    if(_readOnly) return false;
    const action = _bagActionState(item, player);
    if(action.podeArremessar && typeof window._iniciarMiraArremesso === 'function'){
      close(); window._iniciarMiraArremesso(item, player); return true;
    }
    if(action.podeConjurar){ close(); castarPergaminho(item); return true; }
    if(action.podeUsar){ useItem(item.id); return true; }
    return false;
  }

  function _quickEquipOrUseBagItem(index){
    if(_readOnly || _storageCtx) return false;
    const player = _currentPlayer();
    const item = player?.bag?.[index];
    if(!item) return false;
    // Poções, pergaminhos e outros consumíveis mantêm o duplo toque como uso.
    if(GS.slotCategoryForItem?.(item) === 'bag') return _activateBagItem(index);
    const trocaBotaEmVoo = GS.slotCategoryForItem?.(item) === 'boots'
      && _botaAladaEmVoo(player, 'boots')
      && !(item.id === 'bota_alada' || item.effect === 'voo');
    const equipar = () => {
      _selected = null;
      _gamepadAction = null;
      GS.quickEquipFromBag(index);
      refresh();
    };
    if(trocaBotaEmVoo){
      _confirmarDesequiparBota(player, 'boots', equipar, () => { refresh(); });
      return true;
    }
    equipar();
    return true;
  }

  function _canOfferGamepadAction(index, sourceInfo){
    if(_readOnly || _storageCtx) return false;
    const player = _currentPlayer();
    const item = sourceInfo ? _beltEntry(player, sourceInfo.gearSlot, sourceInfo.pocketIndex)?.item : player?.bag?.[index];
    if(!item) return false;
    const action = _bagActionState(item, player);
    return action.podeLer || action.podeUsar || action.podeConjurar || action.podeArremessar;
  }

  function _renderGamepadAction(overlay){
    const action = _gamepadAction;
    if(!action || !_selected || !_canOfferGamepadAction(action.index, action.sourceInfo)) return;
    const matches = action.sourceInfo
      ? _selected.kind === 'belt' && _selected.gearSlot === action.sourceInfo.gearSlot && _selected.pocketIndex === action.sourceInfo.pocketIndex
      : _selected.kind === 'bag' && _selected.index === action.index;
    if(!matches) return;
    const host = overlay.querySelector('.inv-main');
    if(!host) return;
    const panel = document.createElement('div');
    panel.className = 'inv-gamepad-action';
    panel.setAttribute('aria-live', 'polite');
    panel.innerHTML = `
      <small>${t('ui.inv.gamepad_acao_hint')}</small>
      <div class="inv-gamepad-action-options">
        <span class="${action.choice === 'use' ? 'selected' : ''}">${_isCarta(_currentPlayer()?.bag?.[action.index]) ? '📖 Ler' : `✓ ${t('ui.inv.gamepad_usar')}`}</span>
        <span class="${action.choice === 'cancel' ? 'selected' : ''}">✕ ${t('ui.geral.cancelar')}</span>
      </div>`;
    host.appendChild(panel);
  }

  function _renderGear(overlay, player){
    const grid = overlay.querySelector('.inv-grid');
    grid.innerHTML = '';
    const gear = player.gear || {};
    const twoHanded = GS.offHandBlockedByTwoHanded(gear);
    for(const cfg of GEAR_LAYOUT){
      const item = gear[cfg.key];
      const blocked = cfg.key === 'off_hand' && twoHanded && !item;
      const slot = document.createElement('div');
      slot.className = 'inv-slot'
        + (cfg.small ? ' small' : '')
        + (cfg.magic ? ' magic' : '')
        + (item && item.tipo_item === 'instrumento' ? ' instrumento-slot' : '')
        + (item ? ' filled' : ' empty')
        + (blocked ? ' blocked' : '');
      slot.dataset.slotKey = cfg.key;
      if(item && !blocked) _raridadeAttr(slot, item);
      if(!_readOnly && !blocked){
        slot.tabIndex = 0;
        slot.dataset.inventorySlot = 'gear';
        slot.setAttribute('role', 'button');
        slot.setAttribute('aria-label', item ? `${_slotLabel(cfg.key)}: ${_itemDisplayName(item)}` : _slotLabel(cfg.key));
      }
      slot.title = blocked ? t('ui.inv.bloqueado_duas_maos')
                 : item ? _itemDisplayName(item) : _slotLabel(cfg.key);
      slot.innerHTML = blocked
        ? `<span class="inv-slot-blocked-x">✕</span>`
        : item ? `<span class="inv-slot-emoji">${_itemIconHTML(item, cfg.empty)}</span>${_ammoCountBadgeHTML(item)}${_estrelaHTML(item)}`
               : `<span class="inv-slot-emoji inv-slot-empty-icon">${cfg.empty}</span>`;
      if(item && cfg.key === 'weapon' && typeof _poisonChargeDropsHTML === 'function')
        slot.insertAdjacentHTML('beforeend', _poisonChargeDropsHTML(player));
      if(item && !blocked){
        if(item.tipo_item === 'instrumento' && typeof aplicarTooltipInstrumento === 'function')
          aplicarTooltipInstrumento(slot, item);   // quadro próprio (não está em CATALOGO_ITENS)
        else
          _wireTooltip(slot, item.id, null, item);
      }
      if(_selected && _selected.kind === 'gear' && _selected.slotKey === cfg.key) slot.classList.add('selected');
      if(!_readOnly) slot.onclick = (e) => {
        if(item && !blocked && (e?.altKey || _modoFavorito)){ _alternarFavoritoNoSlot('gear', cfg.key); return; }
        _onGearSlotClick(cfg.key, blocked);
      };
      if(!_readOnly && !blocked){
        if(item){
          slot.draggable = true;
          slot.addEventListener('dragstart', (e) => {
            _selected = { kind: 'gear', slotKey: cfg.key };
            e.dataTransfer.setData('text/plain', JSON.stringify({kind:'gear',slotKey:cfg.key}));
            e.dataTransfer.effectAllowed = 'move';
          });
        }
        slot.addEventListener('dragover', (e) => {
          if(!_selected) return;
          e.preventDefault();
          slot.classList.add('drop-hover');
          _updateDropFeedback(slot, cfg.key);
        });
        slot.addEventListener('dragleave', () => slot.classList.remove('drop-hover', 'drop-invalid'));
        slot.addEventListener('drop', (e) => {
          e.preventDefault();
          slot.classList.remove('drop-hover', 'drop-invalid');
          _attemptMoveToGear(cfg.key);
        });
      }
      grid.appendChild(slot);
    }
  }

  function _renderArrowAutoEquip(overlay, player){
    if(_readOnly) return;
    const host = overlay.querySelector('.inv-arrow-auto-host');
    if(!host) return;
    const allowed = new Set(AUTO_ARROW_TYPES.map(entry => entry.id));
    const rawOrder = Array.isArray(player.auto_equip_arrows_order) ? player.auto_equip_arrows_order : [];
    const order = rawOrder.filter((id, i) => allowed.has(id) && rawOrder.indexOf(id) === i);
    for(const entry of AUTO_ARROW_TYPES) if(!order.includes(entry.id)) order.push(entry.id);
    const panel = document.createElement('section');
    panel.className = 'inv-arrow-auto';
    panel.innerHTML = `
      <button type="button" class="inv-arrow-auto-toggle" aria-expanded="false">
        <span>${t('ui.inv.auto_arrow.title')}</span>
        <span class="inv-arrow-auto-state"></span>
        <span class="inv-arrow-auto-chevron" aria-hidden="true">›</span>
      </button>
      <div class="inv-arrow-auto-options" hidden>
        <div class="inv-arrow-auto-head">
          <label><input type="checkbox" class="inv-arrow-auto-enabled" ${player.auto_equip_arrows_enabled ? 'checked' : ''}>${t('ui.inv.auto_arrow.enabled')}</label>
        </div>
        <small class="inv-arrow-auto-hint">${t('ui.inv.auto_arrow.hint')}</small>
        <div class="inv-arrow-order"></div>
      </div>`;
    const toggle = panel.querySelector('.inv-arrow-auto-toggle');
    const options = panel.querySelector('.inv-arrow-auto-options');
    const status = panel.querySelector('.inv-arrow-auto-state');
    const enabledInput = panel.querySelector('.inv-arrow-auto-enabled');
    const updateStatus = enabled => {
      status.textContent = t(enabled ? 'ui.inv.auto_arrow.status_enabled' : 'ui.inv.auto_arrow.status_disabled');
    };
    const setExpanded = expanded => {
      _arrowAutoExpanded = !!expanded;
      panel.classList.toggle('expanded', _arrowAutoExpanded);
      toggle.setAttribute('aria-expanded', String(_arrowAutoExpanded));
      options.hidden = !_arrowAutoExpanded;
    };
    updateStatus(!!player.auto_equip_arrows_enabled);
    setExpanded(_arrowAutoExpanded);
    toggle.onclick = () => setExpanded(!_arrowAutoExpanded);
    enabledInput.onchange = event => {
      updateStatus(event.target.checked);
      GS.setAutoEquipArrows(event.target.checked, order);
    };
    const list = panel.querySelector('.inv-arrow-order');
    order.forEach((id, index) => {
      const entry = AUTO_ARROW_TYPES.find(item => item.id === id);
      const row = document.createElement('div');
      row.className = 'inv-arrow-order-row';
      row.innerHTML = `<span class="inv-arrow-rank">${index + 1}.</span><span class="inv-arrow-name"></span>`;
      row.querySelector('.inv-arrow-name').textContent = t(entry.key);
      const up = document.createElement('button');
      up.type = 'button'; up.textContent = '↑'; up.disabled = index === 0;
      up.title = t('ui.inv.auto_arrow.up'); up.setAttribute('aria-label', up.title);
      up.onclick = () => {
        const next = order.slice(); [next[index - 1], next[index]] = [next[index], next[index - 1]];
        GS.setAutoEquipArrows(!!panel.querySelector('.inv-arrow-auto-enabled').checked, next);
      };
      const down = document.createElement('button');
      down.type = 'button'; down.textContent = '↓'; down.disabled = index === order.length - 1;
      down.title = t('ui.inv.auto_arrow.down'); down.setAttribute('aria-label', down.title);
      down.onclick = () => {
        const next = order.slice(); [next[index], next[index + 1]] = [next[index + 1], next[index]];
        GS.setAutoEquipArrows(!!panel.querySelector('.inv-arrow-auto-enabled').checked, next);
      };
      row.append(up, down);
      list.appendChild(row);
    });
    host.appendChild(panel);
  }

  const BELT_CAPACITIES = { cinto_utilidades:4, cinto_com_bolsos:2, cinto_utilidades_aprimorado:4, cinto_arsenal_encantado:4, alforge_explorador:1, alforge_explorador_aprimorado:2, alforge_explorador_superior:3, maravilha_aventureiro_menor:4, maravilha_aventureiro_maior:4 };
  const BELT_STACK_CAPACITIES = { cinto_utilidades:4, cinto_com_bolsos:4, cinto_utilidades_aprimorado:8, cinto_arsenal_encantado:8, alforge_explorador:4, alforge_explorador_aprimorado:4, alforge_explorador_superior:4, maravilha_aventureiro_menor:4, maravilha_aventureiro_maior:8 };
  const QUIVER_CAPACITIES = { mini_aljava:1, aljava_pequena:2, aljava_grande:3, cinto_arsenal_encantado:1, mochila_aljava_dimensional:1, maravilha_aventureiro_menor:1, maravilha_aventureiro_maior:2 };

  function _onQuiverSlotClick(gearSlot, pocketIndex){
    if(_readOnly) return;
    if(_frascoVenenoArrastado(_currentPlayer())){
      if(typeof toast === 'function') toast(t('ui.veneno.arrastar_aljava'), 'var(--orange)');
      _selected = null; refresh(); return;
    }
    if(_selected?.kind === 'bag'){
      GS.moveQuiverAmmo('to_quiver', gearSlot, pocketIndex, _selected.index, _currentPlayer()?.gear?.[gearSlot]?.quiver_token);
      _selected = null; _gamepadAction = null; return;
    }
    const item = _currentPlayer()?.gear?.[gearSlot]?.quiver_slots?.[pocketIndex];
    _selected = _selected?.kind === 'quiver' && _selected.gearSlot === gearSlot && _selected.pocketIndex === pocketIndex
      ? null : item ? {kind:'quiver', gearSlot, pocketIndex, quiverToken:_currentPlayer()?.gear?.[gearSlot]?.quiver_token} : null;
    _gamepadAction = null; refresh(); _focusSelectedSlot();
  }

  // Ícone na frente de cada grupo de slots, para dizer o que ele guarda.
  function _groupIcon(icone, titulo){
    const el = document.createElement('span'); el.className = 'inv-group-icon';
    el.textContent = icone; el.title = titulo; el.setAttribute('aria-label', titulo);
    return el;
  }

  // Uma só caixa por equipamento: o cinto/maravilha já criou a sua (em `secoes`);
  // a aljava entra na mesma linha, depois de um espaço, com o ícone de flechas.
  function _renderQuivers(host, player, secoes = {}){
    for(const gearSlot of ['off_hand', 'item1', 'item2']){
      const quiver = player.gear?.[gearSlot], capacity = QUIVER_CAPACITIES[quiver?.id];
      if(!capacity) continue;
      let section = secoes[gearSlot]?.section, row = secoes[gearSlot]?.row, junto = !!section;
      if(!section){
        section = document.createElement('section'); section.className = 'inv-belt-section';
        const heading = document.createElement('div'); heading.className = 'inv-belt-heading';
        heading.textContent = `${quiver.name} — ${_slotLabel(gearSlot)}`; section.appendChild(heading);
        row = document.createElement('div'); row.className = 'inv-belt-row'; section.appendChild(row);
      }
      const grupo = document.createElement('div');
      grupo.className = 'inv-belt-group inv-quiver-group' + (junto ? ' apos-bolsos' : '');
      grupo.appendChild(_groupIcon('🏹', t('ui.inv.grupo_aljava')));
      row.appendChild(grupo);
      for(let i = 0; i < capacity; i++){
        const item = quiver.quiver_slots?.[i];
        const slot = document.createElement('div');
        slot.className = 'inv-bagslot inv-quiver-pocket' + (item ? ' filled' : ' empty');
        slot.dataset.gearSlot = gearSlot; slot.dataset.pocketIndex = String(i);
        slot.title = item ? `${_itemDisplayName(item)} ×${item.ammo_count}` : t('ui.inv.aljava_slot_vazio', {n:i + 1});
        slot.setAttribute('aria-label', slot.title);
        if(item){
          slot.innerHTML = `<span class="inv-bagslot-emoji">${_itemIconHTML(item, '🏹')}</span>${_ammoCountBadgeHTML(item)}`;
          _wireTooltip(slot, item.id, null, item);
        }
        if(_selected?.kind === 'quiver' && _selected.gearSlot === gearSlot && _selected.pocketIndex === i) slot.classList.add('selected');
        if(!_readOnly){
          slot.tabIndex = 0; slot.dataset.inventorySlot = 'quiver'; slot.setAttribute('role', 'button');
          slot.onclick = () => _onQuiverSlotClick(gearSlot, i);
          slot.addEventListener('keydown', e => {if(e.key === 'Enter' || e.key === ' '){e.preventDefault(); slot.click();}});
          if(item){ slot.draggable = true; slot.addEventListener('dragstart', e => {
            _selected = {kind:'quiver', gearSlot, pocketIndex:i, quiverToken:quiver.quiver_token};
            e.dataTransfer.setData('text/plain', JSON.stringify(_selected)); e.dataTransfer.effectAllowed = 'move';
          }); }
          slot.addEventListener('dragover', e => {if(_selected?.kind === 'bag'){e.preventDefault(); slot.classList.add('drop-hover');}});
          slot.addEventListener('dragleave', () => slot.classList.remove('drop-hover'));
          slot.addEventListener('drop', e => {e.preventDefault(); e.stopPropagation(); slot.classList.remove('drop-hover'); _onQuiverSlotClick(gearSlot, i);});
        }
        grupo.appendChild(slot);
      }
      if(!junto) host.appendChild(section);
    }
  }

  function _beltEntry(player, gearSlot, pocketIndex){
    const belt = player?.gear?.[gearSlot];
    if(!BELT_CAPACITIES[belt?.id] || pocketIndex < 0 || pocketIndex >= BELT_CAPACITIES[belt.id]) return null;
    const entry = belt.utility_belt_slots?.[pocketIndex];
    return entry?.item && Number.isInteger(entry.quantity) && entry.quantity >= 1
      && entry.quantity <= BELT_STACK_CAPACITIES[belt.id] ? entry : null;
  }

  function _activateBeltItem(gearSlot, pocketIndex){
    if(_readOnly) return false;
    const player = _currentPlayer(), entry = _beltEntry(player, gearSlot, pocketIndex);
    if(!entry) return false;
    const item = entry.item, action = _bagActionState(item, player);
    const sourceInfo = {source:'utility_belt', gearSlot, pocketIndex, beltToken:player.gear[gearSlot].utility_belt_token};
    if(action.podeArremessar && typeof window._iniciarMiraArremesso === 'function'){
      close(); window._iniciarMiraArremesso(item, player, sourceInfo); return true;
    }
    if(action.podeUsar){ useItem(item.id, undefined, sourceInfo); return true; }
    return false;
  }

  function _onBeltSlotClick(gearSlot, pocketIndex){
    if(_readOnly) return;
    const sel = _selected;
    _gamepadAction = null;
    if(sel?.kind === 'bag'){
      GS.moveUtilityBeltItem('to_belt', gearSlot, pocketIndex, sel.index);
      _selected = null; return;
    }
    if(sel?.kind === 'belt' && sel.gearSlot === gearSlot && sel.pocketIndex === pocketIndex){
      _selected = null;
    } else if(_beltEntry(_currentPlayer(), gearSlot, pocketIndex)){
      _selected = {kind:'belt', gearSlot, pocketIndex};
    }
    refresh(); _focusSelectedSlot();
  }

  function _renderBelts(overlay, player){
    const host = overlay.querySelector('.inv-belt-sections');
    if(!host) return;
    host.innerHTML = '';
    const secoes = {};
    for(const gearSlot of ['item1', 'item2']){
      const belt = player.gear?.[gearSlot];
      const capacity = BELT_CAPACITIES[belt?.id];
      if(!capacity) continue;
      const section = document.createElement('section');
      section.className = 'inv-belt-section';
      const heading = document.createElement('div'); heading.className = 'inv-belt-heading';
      heading.textContent = `${belt.name || t('ui.inv.cinto')} — ${_slotLabel(gearSlot)}`; section.appendChild(heading);
      const row = document.createElement('div'); row.className = 'inv-belt-row'; section.appendChild(row);
      secoes[gearSlot] = {section, row};
      const grupoBolsos = document.createElement('div'); grupoBolsos.className = 'inv-belt-group';
      grupoBolsos.appendChild(_groupIcon('🧪', t('ui.inv.grupo_bolsos')));
      row.appendChild(grupoBolsos);
      for(let pocketIndex = 0; pocketIndex < capacity; pocketIndex++){
        const entry = _beltEntry(player, gearSlot, pocketIndex), item = entry?.item;
        const slot = document.createElement('div');
        slot.className = 'inv-bagslot inv-belt-pocket' + (item ? ' filled' : ' empty');
        slot.dataset.gearSlot = gearSlot; slot.dataset.pocketIndex = String(pocketIndex);
        slot.title = item ? `${_itemDisplayName(item)} ×${entry.quantity}` : t('ui.inv.cinto_bolso_vazio', {n:pocketIndex + 1});
        slot.setAttribute('aria-label', slot.title);
        if(item){
          slot.innerHTML = `<span class="inv-bagslot-emoji">${_itemIconHTML(item, '🧪')}</span><span class="inv-belt-count">${entry.quantity}</span>`;
          _wireTooltip(slot, item.id, null, item);
          const action = _bagActionState(item, player);
          if(action.podeUsar || action.podeArremessar) slot.classList.add('usable');
        }
        if(_selected?.kind === 'belt' && _selected.gearSlot === gearSlot && _selected.pocketIndex === pocketIndex) slot.classList.add('selected');
        if(!_readOnly){
          slot.tabIndex = 0; slot.dataset.inventorySlot = 'belt'; slot.setAttribute('role', 'button');
          slot.onclick = () => {
            const key = `${gearSlot}:${pocketIndex}`, now = performance.now();
            if(item && _lastBagPress?.beltKey === key && now - _lastBagPress.at <= QUICK_EQUIP_PRESS_MS){
              _lastBagPress = null; _activateBeltItem(gearSlot, pocketIndex); return;
            }
            _lastBagPress = item ? {beltKey:key, at:now} : null;
            _onBeltSlotClick(gearSlot, pocketIndex);
          };
          slot.addEventListener('keydown', e => {
            if(e.key === 'Enter' || e.key === ' '){e.preventDefault(); slot.click();}
          });
          slot.addEventListener('contextmenu', e => {
            e.preventDefault();
            if(window.matchMedia?.('(pointer: coarse)').matches) return;
            _activateBeltItem(gearSlot, pocketIndex);
          });
          if(item){
            slot.draggable = true;
            slot.addEventListener('dragstart', e => {
              _selected = {kind:'belt', gearSlot, pocketIndex};
              e.dataTransfer.setData('text/plain', JSON.stringify(_selected)); e.dataTransfer.effectAllowed = 'move';
            });
          }
          slot.addEventListener('dragover', e => {if(_selected?.kind === 'bag'){e.preventDefault(); slot.classList.add('drop-hover');}});
          slot.addEventListener('dragleave', () => slot.classList.remove('drop-hover'));
          slot.addEventListener('drop', e => {e.preventDefault(); e.stopPropagation(); slot.classList.remove('drop-hover'); _onBeltSlotClick(gearSlot, pocketIndex);});
        }
        grupoBolsos.appendChild(slot);
      }
      host.appendChild(section);
    }
    _renderQuivers(host, player, secoes);
  }

  // Busca na bolsa: só realça/esmaece no cliente (nada vai ao servidor).
  let _bagQuery = '';
  function _norm(s){
    return String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
  }
  function _bagToolsMarkup(){
    if(_readOnly) return '';
    return `<div class="inv-bagtools">
      <input class="inv-bagsearch" type="search" autocomplete="off" spellcheck="false" placeholder="${t('ui.inv.buscar_bolsa')}" aria-label="${t('ui.inv.buscar_bolsa')}" value="${_esc(_bagQuery)}">
      <button type="button" class="inv-bagsort" title="${t('ui.inv.ordenar_bolsa_dica')}">${t('ui.inv.ordenar_bolsa')}</button>
      <button type="button" class="inv-bagfav${_modoFavorito ? ' on' : ''}" title="${t('ui.inv.favorito_dica')}" aria-pressed="${_modoFavorito}">⭐</button>
    </div>`;
  }
  function _esc(s){
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function _applyBagSearch(overlay){
    const bar = overlay.querySelector('.inv-bagbar');
    if(!bar) return;
    const q = _norm(_bagQuery);
    bar.classList.toggle('buscando', !!q);
    bar.querySelectorAll('.inv-bagslot').forEach(slot => {
      const nome = _norm(slot.dataset.nome);
      slot.classList.toggle('busca-achou', !!q && !!nome && nome.includes(q));
    });
  }
  function _capturarFocoBusca(){
    const el = document.activeElement;
    return el && el.classList && el.classList.contains('inv-bagsearch')
      ? { ini: el.selectionStart, fim: el.selectionEnd } : null;
  }
  function _restaurarFocoBusca(overlay, foco){
    if(!foco) return;
    const input = overlay.querySelector('.inv-bagsearch');
    if(!input) return;
    input.focus();
    try{ input.setSelectionRange(foco.ini, foco.fim); }catch(_){}
  }
  function _wireBagTools(overlay){
    const tools = overlay.querySelector('.inv-bagtools');
    if(!tools) return;
    const input = tools.querySelector('.inv-bagsearch');
    input.addEventListener('input', () => { _bagQuery = input.value; _applyBagSearch(overlay); });
    tools.querySelector('.inv-bagfav').addEventListener('click', () => {
      _modoFavorito = !_modoFavorito;
      refresh();
    });
    tools.querySelector('.inv-bagsort').addEventListener('click', () => {
      if(typeof GS !== 'undefined' && GS.ordenarBolsa) GS.ordenarBolsa();
    });
  }

  function _renderBag(overlay, player){
    const bar = overlay.querySelector('.inv-bagbar');
    bar.innerHTML = '';
    const bag = player.bag || [];
    const bagSize = player.bag_size || 6;
    // No máximo 10 espaços por linha; o excedente desce para a linha de baixo.
    bar.style.setProperty('--bag-cols', String(Math.max(1, Math.min(10, bagSize))));
    for(let i = 0; i < bagSize; i++){
      const item = bag[i];
      const slot = document.createElement('div');
      slot.className = 'inv-bagslot' + (item ? ' filled' : ' empty');
      slot.dataset.bagIndex = String(i);
      if(item && item.id) slot.dataset.itemId = String(item.id);
      if(!_readOnly){
        slot.tabIndex = 0;
        slot.dataset.inventorySlot = 'bag';
        slot.setAttribute('role', 'button');
        slot.setAttribute('aria-label', item ? _itemDisplayName(item) : t('ui.inv.espaco_vazio'));
      }
      slot.title = item ? _itemDisplayName(item) : t('ui.inv.espaco_vazio');
      if(item) slot.dataset.nome = _itemDisplayName(item);   // a busca lê daqui (o tooltip limpa o title)
      _raridadeAttr(slot, item);
      _marcarNovo(slot, item, i);
      slot.innerHTML = item ? `<span class="inv-bagslot-emoji">${_itemIconHTML(item, '📦')}</span>${_ammoCountBadgeHTML(item)}${_estrelaHTML(item)}` : '';
      const action = _bagActionState(item, player);
      const { isScroll, isConsumable, isArremessavel, podeUsar, podeConjurar, podeArremessar } = action;
      // Arremessáveis de bolsa (frasco_oleo/fogo_grego): clique direito abre a mira.
      const isShortcutItem = !!item && (isConsumable || isScroll || isArremessavel);
      if(isShortcutItem){
        slot.dataset.shortcutKind = 'item';
        slot.dataset.shortcutId = item.id;
      }
      if(item){
        if(podeUsar || podeConjurar || podeArremessar) slot.classList.add('usable');
        if(item.tipo_item === 'instrumento' && typeof aplicarTooltipInstrumento === 'function'){
          aplicarTooltipInstrumento(slot, item);   // quadro próprio (instrumento não está em CATALOGO_ITENS)
        } else if(isScroll && typeof aplicarTooltipPergaminho === 'function'){
          aplicarTooltipPergaminho(slot, item);   // tooltip específico de pergaminho — substitui o genérico abaixo
        } else {
          _wireTooltip(slot, item.id, _comparacoes(player, item), item);
        }
      }
      if(_selected && _selected.kind === 'bag' && _selected.index === i) slot.classList.add('selected');
      if(!_readOnly){
        // Dois cliques/toques rápidos equipam automaticamente (ou usam um
        // consumível). Um toque isolado preserva a seleção/movimentação.
        slot.onclick = (e) => {
          // Alt+clique (ou o modo ⭐ da barra da bolsa) marca/desmarca favorito.
          if(item && (e?.altKey || _modoFavorito)){ _alternarFavoritoNoSlot('bag', i); return; }
          if(item && _isCarta(item)){
            _lastBagPress = null;
            _activateBagItem(i);
            return;
          }
          const now = performance.now();
          if(item && _lastBagPress?.index === i && now - _lastBagPress.at <= QUICK_EQUIP_PRESS_MS){
            _lastBagPress = null;
            _quickEquipOrUseBagItem(i);
            return;
          }
          _lastBagPress = item ? {index:i, at:now} : null;
          _onBagSlotClick(i);
        };
        // Direito: usar/ativar (regra única) e, se o item não é de uso, equipar na
        // hora (o mesmo equipar rápido do duplo clique). preventDefault tira o menu do browser.
        slot.addEventListener('contextmenu', (e) => {
          e.preventDefault();
          // Toque longo em celular deve deixar o slot iniciar o arrasto; no
          // computador, o botão direito continua sendo o atalho de ativação.
          if(window.matchMedia?.('(pointer: coarse)').matches) return;
          if(!_activateBagItem(i)) _quickEquipOrUseBagItem(i);
        });
      }
      if(!_readOnly){
        if(item){
          slot.draggable = true;
          slot.addEventListener('dragstart', (e) => {
            _selected = { kind: 'bag', index: i };
            e.dataTransfer.setData('text/plain', JSON.stringify({kind:'bag',index:i}));
            e.dataTransfer.effectAllowed = 'move';
          });
        }
        slot.addEventListener('dragover', (e) => { if(_selected){ e.preventDefault(); slot.classList.add('drop-hover'); } });
        slot.addEventListener('dragleave', () => slot.classList.remove('drop-hover'));
        slot.addEventListener('drop', (e) => {
          e.preventDefault();
          slot.classList.remove('drop-hover');
          _attemptMoveToBag(i);
        });
      }
      bar.appendChild(slot);
    }
    _wireBagTools(overlay);
    _applyBagSearch(overlay);
  }

  function _statusPanelMarkup(player){
    if(typeof window._renderStatusPanelHTML === 'function')
      return window._renderStatusPanelHTML(player);
    return `<p class="st-empty">${t('ui.inv.estatisticas_indisponiveis')}</p>`;
  }

  function _shortcutPanelMarkup(){
    return `<aside class="inv-shortcuts" data-panel="shortcuts" aria-label="${t('ui.inv.atalhos')}">
      <div class="inv-shortcuts-heading"><span>${t('ui.inv.atalhos_titulo')}</span><button type="button" class="inv-panel-toggle" data-inv-toggle="shortcuts" aria-label="${t('ui.inv.ocultar_atalhos')}">▶</button></div>
      <div id="shortcut-bar" aria-label="${t('ui.inv.slots_atalho')}" hidden></div>
    </aside>`;
  }

  function _statsPanelMarkup(player){
    return `<aside class="inv-stats-panel" data-panel="stats" aria-label="${t('ui.inv.estatisticas')}">
      <div class="inv-stats-toolbar"><span>${t('ui.status.titulo')}</span><button type="button" data-inv-toggle="stats" aria-label="${t('ui.inv.ocultar_estatisticas')}">◀</button></div>
      <div class="inv-stats-content">${_statusPanelMarkup(player)}</div>
    </aside>`;
  }

  function _wirePanelToggles(overlay){
    overlay.querySelectorAll('[data-inv-toggle]').forEach(btn => {
      btn.onclick = e => {
        e.preventDefault();
        e.stopPropagation();
        const panel = btn.dataset.invToggle;
        const hidden = panel === 'stats' ? _panelPrefs.statsHidden : _panelPrefs.shortcutsHidden;
        _setPanelHidden(panel, !hidden);
      };
    });
  }

  function _applyPanelPrefs(overlay){
    const body = overlay.querySelector('.inv-combined-body');
    if(!body) return;
    const frame = overlay.querySelector('.inv-combined-frame');
    body.classList.toggle('stats-hidden', _panelPrefs.statsHidden);
    body.classList.toggle('shortcuts-hidden', _panelPrefs.shortcutsHidden);
    if(frame){
      frame.classList.toggle('stats-hidden', _panelPrefs.statsHidden);
      frame.classList.toggle('shortcuts-hidden', _panelPrefs.shortcutsHidden);
    }
    const stats = overlay.querySelector('[data-panel="stats"]');
    const shortcuts = overlay.querySelector('[data-panel="shortcuts"]');
    if(stats) stats.hidden = _panelPrefs.statsHidden;
    if(shortcuts) shortcuts.hidden = _panelPrefs.shortcutsHidden;
    overlay.querySelectorAll('[data-inv-toggle="stats"]').forEach(btn => {
      btn.textContent = _panelPrefs.statsHidden ? '▶' : '◀';
      btn.title = t(_panelPrefs.statsHidden ? 'ui.inv.mostrar_estatisticas' : 'ui.inv.ocultar_estatisticas');
      btn.setAttribute('aria-label', btn.title);
    });
    overlay.querySelectorAll('[data-inv-toggle="shortcuts"]').forEach(btn => {
      btn.textContent = _panelPrefs.shortcutsHidden ? '◀' : '▶';
      btn.title = t(_panelPrefs.shortcutsHidden ? 'ui.inv.mostrar_atalhos' : 'ui.inv.ocultar_atalhos');
      btn.setAttribute('aria-label', btn.title);
    });
  }

  function _render(){
    const overlay = document.getElementById('inv-modal-overlay');
    if(!overlay) return;
    // Guardar antes de trocar innerHTML é essencial: depois do redesenho o
    // elemento antigo já não pode ser usado pelo navegador nem pelo controle.
    const focusBeforeRender = _captureGamepadFocus();
    const buscaFoco = _capturarFocoBusca();
    const player = _currentPlayer();
    if(!player){ close(); return; }
    if(_storageCtx){
      _renderStorage(overlay, player);
      _restoreGamepadFocus(focusBeforeRender);
      return;
    }
    // Reabrir começa do topo; redesenhos da janela já aberta mantêm onde o jogador deixou a rolagem.
    const rolagemSalva = _primeiraRender ? null : _lerRolagem(overlay);
    _primeiraRender = false;
    overlay.innerHTML = `
      <div class="inv-frame inv-combined-frame">
        <div class="inv-modal">
          <svg class="inv-edge" viewBox="0 0 100 100" preserveAspectRatio="none">
            <path class="glow" d="${EDGE_D}"/>
            <path class="char" d="${EDGE_D}"/>
            <path class="gold" d="${EDGE_D}"/>
          </svg>
          <div class="inv-body inv-normal-body inv-combined-body">
            ${_statsPanelMarkup(player)}
            <div class="inv-main">
              <div class="inv-header">
                <div class="inv-title"><img class="inv-title-icon" src="${window._assetURL('assets/inventario.png')}" alt="" aria-hidden="true"> ${t('ui.inv.titulo')} — ${player.name || ''}${_readOnly ? ' ' + t('ui.inv.somente_leitura') : ''}</div>
                <div class="inv-header-actions"><button type="button" class="inv-panel-toggle" data-inv-toggle="stats" title="${t('ui.inv.estatisticas')}">◀</button><button type="button" class="inv-panel-toggle" data-inv-toggle="shortcuts" title="${t('ui.inv.atalhos')}">▶</button><div class="inv-close" title="${t('ui.geral.fechar')}" role="button" tabindex="0">✕</div></div>
              </div>
              ${typeof window._renderAcoesExplicacaoHTML === 'function' ? window._renderAcoesExplicacaoHTML() : ''}
              <div class="inv-hero-strip"></div>
              <div class="inv-grid"></div>
              <div class="inv-arrow-auto-host"></div>
              <div class="inv-gold">🪙 <span></span></div>
              <div class="inv-belt-sections"></div>
              ${_bagToolsMarkup()}<div class="inv-bagbar"></div>
            </div>
            ${_shortcutPanelMarkup()}
          </div>
        </div>
        <div class="inv-logo-wrap"><img src="${window._assetURL('assets/logotipo.png')}" alt="Legends for Hire"></div>
      </div>`;
    overlay.querySelector('.inv-close').onclick = close;
    overlay.querySelector('.inv-gold span').textContent = player.gold ?? 0;
    _renderHeroStrip(overlay, player);
    _renderGear(overlay, player);
    _renderArrowAutoEquip(overlay, player);
    _renderBelts(overlay, player);
    _renderBag(overlay, player);
    _renderGamepadAction(overlay);
    if(typeof window._mostrarAtalhosNoMenu === 'function') window._mostrarAtalhosNoMenu();
    _wirePanelToggles(overlay);
    _applyPanelPrefs(overlay);
    _restoreGamepadFocus(focusBeforeRender);
    _restaurarFocoBusca(overlay, buscaFoco);
    _restaurarRolagem(overlay, rolagemSalva);
  }

  // Faixa com os retratos dos OUTROS heróis do jogador: soltar um item aqui o
  // passa para a bolsa dele (o servidor valida adjacência e espaço livre).
  function _renderHeroStrip(overlay, player){
    const strip = overlay.querySelector('.inv-hero-strip');
    if(!strip || typeof GS === 'undefined') return;
    strip.innerHTML = '';
    strip.classList.remove('on');
    if(_readOnly || !GS.temGrupo || !GS.ehMeuHeroi(player.id)) return;
    const gs = GS.gameState, estado = gs || GS.cityState;
    const meus = (estado?.players || []).filter(q => GS.ehMeuHeroi(q.id) && q.class_id);
    if(meus.length < 2) return;
    const portraits = (typeof HERO_PORTRAIT_PATHS !== 'undefined') ? HERO_PORTRAIT_PATHS : {};
    meus.forEach(q => {
      const atual = q.id === player.id;
      const longe = !atual && !!(gs && gs.phase === 'playing' && !q.fora_masmorra && !player.fora_masmorra
        && Array.isArray(q.pos) && Array.isArray(player.pos)
        && Math.max(Math.abs(q.pos[0] - player.pos[0]), Math.abs(q.pos[1] - player.pos[1])) > 1);
      const chip = document.createElement('div');
      chip.className = 'inv-hero-chip' + (longe ? ' far' : '') + (atual ? ' current' : '');
      chip.dataset.heroId = q.id;
      chip.title = atual ? (q.name || '') : t('ui.inv.passar_item_para', {nome: q.name || ''});
      chip.innerHTML = `<img src="${portraits[q.class_id] || ''}" alt=""><span></span>`;
      chip.querySelector('span').textContent = q.name || '';
      chip.addEventListener('dragover', (e) => {
        if(atual || !q.alive) return;
        if(!_selected || (_selected.kind !== 'bag' && _selected.kind !== 'gear')) return;
        e.preventDefault(); chip.classList.add('drop-hover');
      });
      chip.addEventListener('dragleave', () => chip.classList.remove('drop-hover'));
      chip.addEventListener('drop', (e) => {
        e.preventDefault(); e.stopPropagation(); chip.classList.remove('drop-hover');
        if(!atual && q.alive) _transferSelectedTo(q.id);
      });
      // Sem item selecionado, o retrato leva ao inventário daquele herói.
      chip.addEventListener('click', () => {
        if(atual) return;
        if(_selected){ if(q.alive) _transferSelectedTo(q.id); } else _irParaHeroi(q.id);
      });
      strip.appendChild(chip);
    });
    strip.classList.add('on');
  }

  // Troca o inventário aberto para outro herói meu (o foco do jogo vai junto,
  // pois as ações do inventário valem para o herói em foco).
  function _irParaHeroi(pid){
    if(_readOnly || typeof GS === 'undefined' || !GS.ehMeuHeroi(pid)) return false;
    // focarHeroi fecha o inventário (o que estava aberto era do herói anterior): reabre no novo.
    if(GS.temGrupo && GS.myPid !== pid) GS.focarHeroi(pid);
    open(pid);
    return true;
  }

  // Alvo de soltura externo (retratos da barra da cidade): passa o item
  // selecionado para o herói `pid`. Devolve true se havia um item arrastado.
  function soltarNoHeroi(pid){
    if(!_openPid || _readOnly || !_selected || (_selected.kind !== 'bag' && _selected.kind !== 'gear')) return false;
    if(pid === _openPid || !GS.ehMeuHeroi(pid)) return false;
    _transferSelectedTo(pid);
    return true;
  }
  function temItemSelecionado(){ return !!(_openPid && !_readOnly && _selected
    && (_selected.kind === 'bag' || _selected.kind === 'gear')); }

  function _transferSelectedTo(toPid){
    const sel = _selected, player = _currentPlayer();
    if(!sel || !player || (sel.kind !== 'bag' && sel.kind !== 'gear')){ _selected = null; refresh(); return; }
    const enviar = () => {
      _selected = null; _gamepadAction = null;
      GS.transferItem(sel.kind, sel.kind === 'bag' ? sel.index : sel.slotKey, toPid, player.id);
    };
    if(sel.kind === 'gear' && _botaAladaEmVoo(player, sel.slotKey)){
      _confirmarDesequiparBota(player, sel.slotKey, enviar, () => { _gamepadAction = null; refresh(); });
      return;
    }
    enviar();
  }

  function _onGearSlotClick(slotKey, blocked){
    if(_readOnly || blocked) return;
    _gamepadAction = null;
    if(_selected == null){
      const player = _currentPlayer();
      if(player && player.gear && player.gear[slotKey]){
        _selected = { kind: 'gear', slotKey };
      }
      refresh();
      _focusSelectedSlot();
      return;
    }
    if(_selected.kind === 'gear' && _selected.slotKey === slotKey){ _selected = null; refresh(); return; }
    _attemptMoveToGear(slotKey);
  }

  function _onBagSlotClick(index){
    if(_readOnly) return;
    _gamepadAction = null;
    if(_selected == null){
      const player = _currentPlayer();
      if(player && player.bag && player.bag[index]){
        _selected = { kind: 'bag', index };
      }
      refresh();
      _focusSelectedSlot();
      return;
    }
    if(_selected.kind === 'bag' && _selected.index === index){ _selected = null; refresh(); return; }
    _attemptMoveToBag(index);
  }

  function _attemptMoveToGear(slotKey){
    const sel = _selected;
    _gamepadAction = null;
    // Frasco de veneno solto sobre a arma ou a munição equipada: confirma o envenenamento.
    const frascoNoSlot = _frascoVenenoArrastado(_currentPlayer());
    if(frascoNoSlot && (slotKey === 'weapon' || slotKey === 'off_hand')){
      const jogador = _currentPlayer();
      const alvoSlot = _alvoVenenoDoSlot(jogador, slotKey);
      if(alvoSlot){ _soltarVenenoSobre(jogador, frascoNoSlot, alvoSlot); return; }
    }
    if(!sel || sel.kind === 'gear' || sel.kind === 'belt' || sel.kind === 'quiver'){ refresh(); return; }   // gear→gear: sem suporte, ignora
    // Soltar um item do baú no paperdoll é a mesma retirada de sempre: quem escolhe
    // o encaixe é o servidor, que já manda o item para o slot livre compatível.
    // (Cuidado: `sel.index` é índice DO BAÚ — tratá-lo como índice da bolsa
    // equiparia outro item.)
    if(sel.kind === 'stash'){ GS.refugioTake(_storageCtx.scope, sel.index); return; }
    const player = _currentPlayer();
    const item = player && player.bag ? player.bag[sel.index] : null;
    // Munição solta sobre a pilha igual equipada: junta em vez de trocar.
    if(sel.kind === 'bag' && slotKey === 'off_hand'
        && GS.mesmaPilhaMunicao(item, (player.gear || {}).off_hand)){
      _selected = null;
      GS.juntarMunicao({ bolsa: sel.index }, { equip: 'off_hand' });
      return;
    }
    if(!item || !GS.canPlaceItem(item, slotKey, player.gear || {})){ refresh(); return; }
    const ehOffhand = slotKey === 'off_hand' && GS.isOffhandWeapon(item);
    const trocaBotaEmVoo = slotKey === 'boots'
      && _botaAladaEmVoo(player, slotKey)
      && !(item.id === 'bota_alada' || item.effect === 'voo');
    const equipar = () => {
      _selected = null;
      if(ehOffhand) GS.equipOffhand(sel.index);
      else          GS.equipFromBag(sel.index);
    };
    if(trocaBotaEmVoo){
      _confirmarDesequiparBota(player, slotKey, equipar, () => { refresh(); });
      return;
    }
    equipar();
  }

  // Frasco de veneno que está sendo arrastado (da bolsa ou de um bolso do cinto)?
  // Devolve {itemId, sourceInfo} ou null. Só vale na própria ficha e fora do baú.
  function _frascoVenenoArrastado(player){
    const sel = _selected;
    if(_readOnly || _storageCtx || !sel || !player) return null;
    if(sel.kind === 'bag'){
      const it = (player.bag || [])[sel.index];
      return it && it.effect === 'coat_poison' ? {itemId: it.veneno_id || it.id, sourceInfo: undefined} : null;
    }
    if(sel.kind === 'belt'){
      const entry = _beltEntry(player, sel.gearSlot, sel.pocketIndex);
      const it = entry && entry.item;
      return it && it.effect === 'coat_poison'
        ? {itemId: it.veneno_id || it.id,
           sourceInfo: {source:'utility_belt', gearSlot: sel.gearSlot, pocketIndex: sel.pocketIndex,
                        beltToken: player.gear[sel.gearSlot].utility_belt_token}}
        : null;
    }
    return null;
  }

  // Alvo de veneno de um slot do paperdoll ('weapon' | 'off_hand'); null se não há o que envenenar ali.
  function _alvoVenenoDoSlot(player, slotKey){
    const item = (player.gear || {})[slotKey];
    if(!item) return null;
    if(item.effect === 'ammo' || item.ammo_type) return slotKey === 'off_hand' ? {tipo:'municao', source:'off_hand', index:0} : null;
    if(item.die) return {tipo:'arma', slot: slotKey};
    return null;
  }

  // Abre a confirmação rápida do painel "Envenenar" com o alvo já escolhido.
  function _soltarVenenoSobre(player, frasco, alvoFixo){
    _selected = null; _gamepadAction = null;
    if(typeof window.abrirPainelEnvenenarArrastado === 'function')
      window.abrirPainelEnvenenarArrastado(frasco.itemId, frasco.sourceInfo, alvoFixo);
    refresh();
  }

  function _attemptMoveToBag(toIndex){
    const sel = _selected;
    if(!sel){ refresh(); return; }
    if(sel.kind === 'stash'){ GS.refugioTake(_storageCtx.scope, sel.index); return; }
    if(sel.kind === 'belt'){
      GS.moveUtilityBeltItem('to_bag', sel.gearSlot, sel.pocketIndex, Math.min(toIndex, _currentPlayer()?.bag?.length || 0));
      _selected = null; _gamepadAction = null; return;
    }
    if(sel.kind === 'quiver'){
      GS.moveQuiverAmmo('to_bag', sel.gearSlot, sel.pocketIndex, Math.min(toIndex, _currentPlayer()?.bag?.length || 0), sel.quiverToken);
      _selected = null; _gamepadAction = null; return;
    }
    const player = _currentPlayer();
    const alvo = player && player.bag ? player.bag[toIndex] : null;
    // Frasco de veneno solto sobre uma pilha de flechas/virotes da bolsa: confirma o envenenamento.
    const frascoNaBolsa = _frascoVenenoArrastado(player);
    if(frascoNaBolsa && alvo && alvo.effect === 'ammo' && !(sel.kind === 'bag' && sel.index === toIndex)){
      _soltarVenenoSobre(player, frascoNaBolsa, {tipo:'municao', source:'bag', index:toIndex});
      return;
    }
    if(sel.kind === 'bag'){
      if(sel.index === toIndex){ refresh(); return; }
      // Pilha de munição solta sobre outra igual: junta (até o limite da pilha).
      if(GS.mesmaPilhaLaminas?.(player && player.bag ? player.bag[sel.index] : null, alvo)){
        _selected = null;
        GS.juntarLaminas({ bolsa: sel.index }, { bolsa: toIndex });
      } else if(GS.mesmaPilhaMunicao(player && player.bag ? player.bag[sel.index] : null, alvo)){
        _selected = null;
        GS.juntarMunicao({ bolsa: sel.index }, { bolsa: toIndex });
      } else GS.reorderBag(sel.index, toIndex);
      return;
    }
    if(sel.kind === 'gear' && sel.slotKey === 'off_hand'
        && GS.mesmaPilhaMunicao((player.gear || {}).off_hand, alvo)){
      _selected = null; _gamepadAction = null;
      GS.juntarMunicao({ equip: 'off_hand' }, { bolsa: toIndex });
      return;
    }
    if(sel.kind === 'gear' && _botaAladaEmVoo(player, sel.slotKey)){
      _confirmarDesequiparBota(player, sel.slotKey, () => {
        _selected = null; _gamepadAction = null; GS.unequip(sel.slotKey);
      }, () => { _gamepadAction = null; refresh(); });
      return;
    }
    _selected = null; _gamepadAction = null;
    GS.unequip(sel.slotKey);   // sel.kind === 'gear'
  }

  function _updateDropFeedback(slot, slotKey){
    const player = _currentPlayer();
    if(!player || !_selected){ slot.classList.add('drop-invalid'); return; }
    if(_selected.kind === 'stash'){
      const doBau = _storageStash().items[_selected.index];
      slot.classList.toggle('drop-invalid', !doBau || !GS.canPlaceItem(doBau, slotKey, player.gear || {}));
      return;
    }
    const frascoSobre = _frascoVenenoArrastado(player);
    if(frascoSobre && (slotKey === 'weapon' || slotKey === 'off_hand')){
      slot.classList.toggle('drop-invalid', !((player.gear || {})[slotKey] || {}).die && !_alvoVenenoDoSlot(player, slotKey));
      return;
    }
    if(_selected.kind !== 'bag'){ slot.classList.add('drop-invalid'); return; }
    const item = (player.bag || [])[_selected.index];
    const ok = !!item && GS.canPlaceItem(item, slotKey, player.gear || {});
    slot.classList.toggle('drop-invalid', !ok);
  }

  // Acha, entre os 9 slots do paperdoll, qual (se algum) aceitaria este item —
  // usado pra saber contra qual item equipado comparar no tooltip.
  // Todos os itens equipados contra os quais vale comparar (até 2: dois anéis,
  // dois acessórios). O da arma vem completo (o `gear.weapon` é reduzido). Sem
  // nenhum, compara com o espaço vazio se houver slot livre que aceite o item.
  function _comparacoes(player, bagItem){
    const gear = player.gear || {};
    const out = [];
    let vazio = false;
    for(const cfg of GEAR_LAYOUT){
      if(!GS.canPlaceItem(bagItem, cfg.key, gear)) continue;
      let atual = gear[cfg.key];
      if(!atual){ vazio = true; continue; }
      if(cfg.key === 'weapon' && player.weapon && player.weapon.id === atual.id) atual = { ...player.weapon, ...atual };
      out.push({ item: atual, nome: _itemDisplayName(atual) });
    }
    if(!out.length && vazio) out.push({ item: null, nome: t('ui.inv.slot_vazio') });
    return out.slice(0, 2);
  }

  function _equippedCounterpart(player, bagItem){
    const gear = player.gear || {};
    for(const cfg of GEAR_LAYOUT){
      if(gear[cfg.key] && GS.canPlaceItem(bagItem, cfg.key, gear)) return gear[cfg.key];
    }
    return null;
  }

  function _showInventoryTooltip(itemId, comparacoes, touchPos, itemInstance){
    if(typeof GS === 'undefined' || !GS.CATALOGO_ITENS) return;
    const player = _currentPlayer();
    const arma = player?.weapon;
    const equipada = player?.gear?.weapon;
    const bruto = itemInstance && itemInstance === equipada && arma?.id === itemInstance.id
      ? { ...arma, ...itemInstance } : (itemInstance || GS.CATALOGO_ITENS[itemId]);
    const item = (typeof normalizarItemTooltip === 'function')
      ? normalizarItemTooltip(bruto) : bruto;
    if(!item || typeof _initItemTooltip !== 'function' || typeof gerarConteudoTooltip !== 'function') return;
    _initItemTooltip();
    const tooltipEl = document.getElementById('item-tooltip');
    if(!tooltipEl) return;
    // O catálogo do cliente não guarda o número de doses da instância na
    // mochila. Para itens multiuso, o quadro usa a cópia enviada pelo servidor.
    const atual = itemInstance || item;
    const maxUses = Number(atual.max_uses || 1);
    const usesLeft = Number(atual.uses_left == null ? maxUses : atual.uses_left);
    const doses = maxUses > 1
      ? renderLinhaTooltip(atual.effect === 'rum' ? '🍾' : (atual.effect === 'hidromel' ? '🍯' : (atual.effect === 'absinto' ? '🍸' : '🧪')), t('ui.inv.doses_restantes'), `${usesLeft}/${maxUses}`)
      : '';
    let html;
    if(atual.effect === 'heal' || atual.effect === 'regeneration'){
      const regeneracao = atual.effect === 'regeneration';
      html = `
        <div style="padding:10px 14px 8px; border-bottom:1px solid #c8a95133;">
          <div style="font-family:'Cinzel Decorative',serif; color:#2ecc40; font-size:13px; margin-bottom:2px;">${atual.name || item.name}</div>
          <div style="color:#2ecc4088; font-size:9px; letter-spacing:3px;">${t('ui.item.tipo_label.consumivel')}</div>
        </div>
        <div style="padding:10px 14px;">
          ${regeneracao
            ? renderLinhaTooltip('🌿', t('ui.inv.reserva'), t('ui.inv.reserva_regen', {hp: atual.value || 0}))
            : renderLinhaTooltip('❤️', t('ui.tooltip.cura_por_uso'), `+${atual.value ?? atual.valor ?? 0} HP`)}
          ${Number(atual.fome || 0)
            ? renderLinhaTooltip('🍖', t('ui.tooltip.fome'), `+${Number(atual.fome || 0)}`)
            : ''}
          ${Number(atual.sede || 0)
            ? renderLinhaTooltip('💧', t('ui.tooltip.sede'), `+${Number(atual.sede || 0)}`)
            : ''}
          ${renderLinhaTooltip('⚡', t('ui.acoes.uso'), t('ui.acoes.tipo_bonus'))}
          ${doses}
        </div>`;
    } else {
      html = gerarConteudoTooltip(item);
      if(doses) html += `<div style="padding:0 14px 10px;">${doses}</div>`;
    }
    // Compara a INSTÂNCIA real (bônus, material e encantamento contam) com o que
    // está equipado; mostra só o que muda, em verde (melhor) ou vermelho (pior).
    for(const comp of (Array.isArray(comparacoes) ? comparacoes : [])){
      const rows = GS.compararEquipamento(atual, comp.item);
      if(!rows.length) continue;
      html += `<div style="padding:8px 14px;border-top:1px solid #c8a95133;">
        <div style="color:#8a7a5a;font-size:9px;letter-spacing:2px;margin-bottom:6px;">${t('ui.inv.comparado_com', { nome: _esc(comp.nome) })}</div>
        ${rows.map(r => `
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">
            <span style="color:#8a7a5a;font-size:10px;">${r.label}</span>
            <span style="font-size:10px;">
              <span style="color:#666;">${r.oldDisplay}</span> →
              <span style="color:${r.arrow === 'up' ? '#2ecc40' : '#ff4136'};">${r.newDisplay}</span>
              ${r.arrow === 'up' ? ' <span style="color:#2ecc40;">▲</span>' : ' <span style="color:#ff4136;">▼</span>'}
            </span>
          </div>`).join('')}
      </div>`;
    }
    // Item da bolsa que cabe em algum espaço: lembra o atalho de equipar.
    if(Array.isArray(comparacoes) && comparacoes.length && !_readOnly && !_storageCtx){
      html += `<div style="padding:6px 14px;border-top:1px solid #c8a95133;color:#8a7a5a;font-size:10px;">${t('ui.inv.dica_equipar_direito')}<br>${t('ui.inv.dica_favorito')}</div>`;
    }
    tooltipEl.innerHTML = html;
    const _cores = { incomum:'#2ecc40', rara:'#4a9eff', muito_rara:'#cc44ff', lendaria:'#ff9a2e' };
    const _rar = GS.raridadeDoItem ? GS.raridadeDoItem(atual) : null;
    tooltipEl.style.borderColor = _cores[_rar]
      || ((typeof corBordaPorPreco === 'function') ? corBordaPorPreco(item.preco) : '#c8a951');
    tooltipEl.style.opacity = '1';
    if(touchPos){
      const margin = 16;
      const rect = tooltipEl.getBoundingClientRect();
      let x = touchPos.x + margin;
      if(x + rect.width > window.innerWidth) x = touchPos.x - rect.width - margin;
      let y = touchPos.y - rect.height - margin;   // acima do dedo, não cobre o item tocado
      if(y < 0) y = touchPos.y + margin;
      tooltipEl.style.left = x + 'px';
      tooltipEl.style.top  = y + 'px';
    }
  }

  function _wireTooltip(el, itemId, comparacoes, itemInstance){
    if(!itemId) return;
    let pressTimer = null;
    const item = itemInstance || GS.CATALOGO_ITENS[itemId] || {};
    _ligarTooltipItem(el, _itemDisplayName(item), () => {
      _showInventoryTooltip(itemId, comparacoes, null, itemInstance);
    });
    el.addEventListener('touchstart', (e) => {
      const touch = e.touches[0];
      pressTimer = setTimeout(() => _showInventoryTooltip(itemId, comparacoes, { x: touch.clientX, y: touch.clientY }, itemInstance), 350);
    }, { passive: true });
    el.addEventListener('touchmove', () => clearTimeout(pressTimer), { passive: true });
    el.addEventListener('touchend', () => {
      clearTimeout(pressTimer);
      if(typeof esconderTooltip === 'function') esconderTooltip();
    });
  }

  // ─────────────────────────────────────────────────────────────────────────
  // Baú do Refúgio dos Heróis (compartilhado ou do quarto privado).
  //
  // Mesma janela do inventário, em duas metades: à ESQUERDA o inventário do
  // herói (o MESMO paperdoll + bolsa do modo normal, via _renderGear/_renderBag)
  // e à DIREITA os espaços do baú. Transferir é o gesto principal — clicar num
  // item do baú manda pra bolsa; selecionar um item da bolsa/paperdoll e clicar
  // num espaço do baú guarda. Arrastar faz o mesmo nos dois sentidos.
  //
  // O renderer é PURO: quem move item é o servidor (refugio_store/refugio_take),
  // e a janela só se redesenha quando o novo estado do baú volta em
  // `updateStorage`. Por isso `_openPid` é preenchido com o próprio jogador —
  // `_currentPlayer()`, os cliques e o `refresh()` da metade esquerda dependem
  // dele (com `_openPid = null` a metade do herói fica inerte).

  function _storageStash(){
    const scope = _storageCtx.scope, payload = _storageCtx.payload || {};
    const s = (scope === 'shared') ? (payload.shared || {}) : payload;
    return {
      items: s.items || [],
      gold : Number(s.gold || 0),
      limit: Math.max(1, Number(s.slot_limit) || (scope === 'shared' ? 10 : 3)),
    };
  }

  function _storageStore(sel){
    if(!sel || !_storageCtx) return;
    if(sel.kind === 'bag') GS.refugioStore(_storageCtx.scope, 'bag',  sel.index);
    else if(sel.kind === 'gear') GS.refugioStore(_storageCtx.scope, 'gear', sel.slotKey);
  }

  function _renderStashGrid(overlay){
    const grid  = overlay.querySelector('[data-storage="stash"]');
    const stash = _storageStash();
    grid.innerHTML = '';
    for(let i = 0; i < stash.limit; i++){
      const item = stash.items[i];
      const slot = document.createElement('div');
      slot.className = 'storage-slot' + (item ? ' filled' : ' empty');
      slot.dataset.index = String(i);
      // Os espaços do baú também participam da navegação do joystick. Um
      // espaço vazio é um destino válido quando há item selecionado no herói;
      // um espaço ocupado continua acessível para retirar o item.
      slot.dataset.storageSlot = 'true';
      slot.tabIndex = 0;
      slot.setAttribute('role', 'button');
      slot.setAttribute('data-gamepad-action', 'activate');
      slot.setAttribute('aria-label', item
        ? `${_itemDisplayName(item)} — ${t('ui.refugio.retirar')}`
        : `${t('ui.inv.espaco_vazio')} — ${t('ui.refugio.guardar')}`);
      slot.title = item ? _itemDisplayName(item) : t('ui.inv.espaco_vazio');
      slot.innerHTML = item
        ? `<span class="storage-slot-icon">${_itemIconHTML(item, '📦')}</span>${_ammoCountBadgeHTML(item)}<small></small>`
        : '<span class="storage-slot-plus">+</span>';
      if(item){
        slot.querySelector('small').textContent = _itemDisplayName(item);
        _wireTooltip(slot, item.id, null, item);
        slot.draggable = true;
        slot.addEventListener('dragstart', (e) => {
          _selected = { kind: 'stash', index: i };
          e.dataTransfer.setData('text/plain', JSON.stringify({kind:'stash',index:i}));
          e.dataTransfer.effectAllowed = 'move';
        });
      }
      if(_selected && _selected.kind === 'stash' && _selected.index === i) slot.classList.add('selected');
      slot.onclick = () => {
        const sel = _selected;
        if(sel && sel.kind !== 'stash'){ _selected = null; _storageStore(sel); return; }
        if(sel && sel.kind === 'stash'){ _selected = null; refresh(); return; }
        if(item) GS.refugioTake(_storageCtx.scope, i);
      };
      // Espaço vazio TAMBÉM é alvo de drop (é o caso comum: baú vazio). Por isso
      // o slot é uma div e não um <button disabled>, que não dispara drag.
      slot.addEventListener('dragover', (e) => {
        if(!_selected || _selected.kind === 'stash') return;
        e.preventDefault();
        slot.classList.add('drop-hover');
      });
      slot.addEventListener('dragleave', () => slot.classList.remove('drop-hover'));
      slot.addEventListener('drop', (e) => {
        e.preventDefault();
        slot.classList.remove('drop-hover');
        const sel = _selected; _selected = null;
        if(!sel || sel.kind === 'stash'){ refresh(); return; }
        _storageStore(sel);
      });
      grid.appendChild(slot);
    }
  }

  function _renderStorage(overlay, player){
    const scope  = _storageCtx.scope;
    const shared = scope === 'shared';
    const stash  = _storageStash();
    const scrollTop = overlay.querySelector('.storage-main')?.scrollTop || 0;
    const buscaFoco = _capturarFocoBusca();
    overlay.innerHTML = `
      <div class="inv-frame storage-modal">
        <div class="inv-modal">
          <svg class="inv-edge" viewBox="0 0 100 100" preserveAspectRatio="none">
            <path class="glow" d="${EDGE_D}"/>
            <path class="char" d="${EDGE_D}"/>
            <path class="gold" d="${EDGE_D}"/>
          </svg>
          <div class="inv-body storage-body">
            <div class="inv-main storage-main">
              <div class="inv-header">
                <div class="inv-title">🧰 ${t(shared ? 'ui.inv.bau_compartilhado_caixa' : 'ui.inv.bau_heroi_caixa')}</div>
                <div class="inv-header-actions"><button type="button" class="inv-panel-toggle" data-inv-toggle="stats" title="${t('ui.inv.estatisticas')}">◀</button><button type="button" class="inv-panel-toggle" data-inv-toggle="shortcuts" title="${t('ui.inv.atalhos')}">▶</button>${shared ? '' : `<button type="button" class="storage-room-link">${t('ui.inv.decorar_quarto')}</button>`}<div class="inv-close" title="${t('ui.geral.fechar')}">✕</div></div>
              </div>
              <div class="storage-columns">
              <section class="storage-column storage-stash">
                <h3>${t(shared ? 'ui.refugio.bau_compartilhado' : 'ui.inv.bau_heroi')} (${stash.items.length}/${stash.limit})</h3>
                <div class="storage-grid" data-storage="stash"></div>
                <div class="storage-gold">
                  🪙 <b class="storage-gold-total"></b>
                  <input class="storage-gold-input" type="number" min="0" step="1" value="0" aria-label="${t('ui.inv.quantidade_ouro')}">
                  <button type="button" data-gold="deposit">${t('ui.inv.depositar')}</button>
                  <button type="button" data-gold="withdraw">${t('ui.refugio.retirar')}</button>
                </div>
                <p class="storage-hint">${t('ui.inv.dica_do_bau')}</p>
              </section>
              <section class="storage-column storage-hero">
                <h3>${t('ui.inv.inventario')} — <span class="storage-hero-name"></span></h3>
                <div class="inv-grid"></div>
                <div class="inv-gold">🪙 <span></span></div>
                <div class="inv-belt-sections"></div>
                ${_bagToolsMarkup()}<div class="inv-bagbar"></div>
                <p class="storage-hint">${t('ui.inv.dica_para_o_bau')}</p>
              </section>
              </div>
            </div>
          </div>
        </div>
      </div>`;
    overlay.querySelector('.storage-hero-name').textContent = player.name || '';
    overlay.querySelector('.inv-gold span').textContent     = player.gold ?? 0;
    overlay.querySelector('.storage-gold-total').textContent = stash.gold;
    overlay.querySelector('.inv-close').onclick = close;
    // Troféus e fundo do quarto seguem no painel próprio. Fechar ANTES de pedir
    // é o que faz o estado voltar como painel em vez de repintar este baú.
    const linkQuarto = overlay.querySelector('.storage-room-link');
    if(linkQuarto) linkQuarto.onclick = () => { close(); GS.openQuarto(); };
    _renderGear(overlay, player);
    _renderBelts(overlay, player);
    _renderBag(overlay, player);
    _renderStashGrid(overlay);
    overlay.querySelector('.storage-main').scrollTop = scrollTop;
    _restaurarFocoBusca(overlay, buscaFoco);
    // Soltar em qualquer ponto vazio da metade do herói também retira do baú.
    // Os slots da bolsa já tratam o próprio drop (e zeram `_selected`), então
    // o evento que borbulha até aqui não repete a retirada.
    const hero = overlay.querySelector('.storage-hero');
    hero.addEventListener('dragover', (e) => { if(_selected && _selected.kind === 'stash') e.preventDefault(); });
    hero.addEventListener('drop', (e) => {
      const sel = _selected;
      if(!sel || sel.kind !== 'stash') return;
      e.preventDefault();
      _selected = null;
      GS.refugioTake(scope, sel.index);
    });
    overlay.querySelectorAll('[data-gold]').forEach(btn => btn.onclick = () => {
      const n = Math.max(0, Number(overlay.querySelector('.storage-gold-input').value) || 0);
      if(n > 0) GS.refugioGold(scope, btn.dataset.gold, n);
    });
  }

  function openStorage(scope, payload){
    if(typeof window.fecharMenuStatus === 'function') window.fecharMenuStatus();
    _injectStyles();
    _ensureDom();
    _storageCtx = { scope, payload: payload || {} };
    _openPid  = (typeof GS !== 'undefined') ? GS.myPid : null;
    _readOnly = false;
    _selected = null;
    _gamepadAction = null;
    _lastBagPress = null;
    _render();
    requestAnimationFrame(() => {
      const overlay = document.getElementById('inv-modal-overlay');
      if(overlay) overlay.classList.add('open');
    });
  }

  // Só o estado do MESMO baú que está aberto repinta a janela — um
  // `quarto_state` que chegue com o baú compartilhado aberto (ou vice-versa)
  // trocaria o baú debaixo da mão do jogador.
  function updateStorage(scope, payload){
    if(!_storageCtx || _storageCtx.scope !== scope) return;
    _storageCtx = { scope, payload: payload || {} };
    _selected = null;
    _gamepadAction = null;
    _lastBagPress = null;
    _render();
  }

  function storageScope(){ return _storageCtx ? _storageCtx.scope : null; }

  // Chamado por game.js quando o botão secundário do controle é pressionado
  // sobre uma casa da bolsa. A seleção/equipamento continua no botão Confirmar.
  function gamepadUseFocused(){
    const focused = document.activeElement?.closest?.('[data-inventory-slot="bag"], [data-inventory-slot="belt"]');
    if(!focused) return false;
    if(focused.dataset.inventorySlot === 'belt') return _activateBeltItem(focused.dataset.gearSlot, Number(focused.dataset.pocketIndex));
    return _activateBagItem(Number(focused.dataset.bagIndex));
  }

  function _gamepadFocusedSlot(){
    const active = document.activeElement?.closest?.('[data-inventory-slot]');
    return active || document.querySelector('#inv-modal-overlay .gamepad-focus[data-inventory-slot]');
  }

  function _gamepadRefreshSelected(){
    refresh();
    _focusSelectedSlot();
  }

  function _botaAladaEmVoo(player, slotKey){
    if(slotKey !== 'boots') return false;
    const item = player?.gear?.[slotKey];
    const altura = Math.max(0, Math.trunc(Number(player?.altura) || 0));
    return (item?.id === 'bota_alada' || item?.effect === 'voo') && altura > 0;
  }

  function _confirmarDesequiparBota(player, slotKey, onConfirm, onCancel){
    if(!_botaAladaEmVoo(player, slotKey)){
      onConfirm();
      return;
    }
    if(document.getElementById('inv-unequip-flight-confirm')) return;
    const altura = Math.max(0, Math.trunc(Number(player?.altura) || 0));
    const faixa = typeof GS.faixaAlturaQueda === 'function' ? GS.faixaAlturaQueda(altura) : null;
    const expressao = typeof GS.expressaoDanoQueda === 'function'
      ? GS.expressaoDanoQueda(altura) : (faixa === 'alto' ? '6d6' : faixa === 'medio' ? '4d6' : '2d6');
    const ov = document.createElement('div');
    ov.id = 'inv-unequip-flight-confirm';
    ov.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,.72);display:flex;'
      + 'align-items:center;justify-content:center;z-index:1250;padding:16px;';
    ov.innerHTML = '<div style="background:rgba(28,20,6,.98);border:1px solid #ff8b5c;'
      + 'border-radius:12px;padding:22px 24px;max-width:360px;text-align:center;'
      + 'box-shadow:0 8px 30px #000b;">'
      + `<div style="color:#ffb36b;font-weight:700;font-size:1rem;margin-bottom:8px;">⚠️ ${t('ui.inv.desequipar_bota_alada_titulo')}</div>`
      + `<div style="color:#e8dcc0;font-size:.82rem;line-height:1.45;margin-bottom:16px;">${t('ui.inv.desequipar_bota_alada_aviso', {altura, expressao})}</div>`
      + '<div style="display:flex;gap:10px;">'
      + `<button data-flight-cancel data-gamepad-cancel style="flex:1;padding:8px;border-radius:8px;border:1px solid #6a5a3a;background:rgba(40,32,16,.9);color:#cbbe9c;font-weight:700;cursor:pointer;">${t('ui.geral.cancelar')}</button>`
      + `<button data-flight-confirm style="flex:1;padding:8px;border-radius:8px;border:1px solid #ff8b5c;background:rgba(100,42,20,.96);color:#ffd0aa;font-weight:700;cursor:pointer;">${t('ui.geral.confirmar')}</button>`
      + '</div></div>';
    let closed = false;
    const close = () => {
      if(closed) return false;
      closed = true;
      document.removeEventListener('keydown', onKey);
      if(ov.parentNode) ov.parentNode.removeChild(ov);
      return true;
    };
    const cancel = () => { if(close()) onCancel?.(); };
    const confirm = () => { if(close()) onConfirm(); };
    const onKey = e => {
      if(e.key === 'Escape'){
        e.preventDefault();
        cancel();
      }
    };
    ov.addEventListener('click', e => { if(e.target === ov) cancel(); });
    document.body.appendChild(ov);
    ov.querySelector('[data-flight-cancel]').onclick = cancel;
    ov.querySelector('[data-flight-confirm]').onclick = confirm;
    document.addEventListener('keydown', onKey);
    if(typeof _gamepadFocusMapPoint === 'function')
      _gamepadFocusMapPoint('#inv-unequip-flight-confirm [data-flight-confirm]', '#inv-unequip-flight-confirm [data-flight-cancel]');
  }

  // Confirmar no controle preserva o gesto de organizar inventário: primeiro
  // toque seleciona, outro slot move/troca. No mesmo consumível, o segundo
  // toque confirma a opção escolhida (por padrão, Usar).
  function gamepadConfirmFocused(){
    if(_readOnly || _storageCtx) return false;
    const focused = _gamepadFocusedSlot();
    if(!focused) return false;
    const kind = focused.dataset.inventorySlot;
    if(kind === 'quiver'){
      _onQuiverSlotClick(focused.dataset.gearSlot, Number(focused.dataset.pocketIndex));
      return true;
    }
    if(kind === 'belt'){
      const gearSlot = focused.dataset.gearSlot, pocketIndex = Number(focused.dataset.pocketIndex);
      if(_selected?.kind === 'belt' && _selected.gearSlot === gearSlot && _selected.pocketIndex === pocketIndex){
        if(_gamepadAction?.choice === 'cancel'){_gamepadAction = null; _gamepadRefreshSelected(); return true;}
        if(_activateBeltItem(gearSlot, pocketIndex)){ _selected = null; _gamepadAction = null; if(isOpen()) refresh(); }
        return true;
      }
      if(_selected?.kind === 'bag'){_onBeltSlotClick(gearSlot, pocketIndex); return true;}
      _selected = _beltEntry(_currentPlayer(), gearSlot, pocketIndex) ? {kind:'belt', gearSlot, pocketIndex} : null;
      const sourceInfo = {source:'utility_belt', gearSlot, pocketIndex, beltToken:_currentPlayer()?.gear?.[gearSlot]?.utility_belt_token};
      _gamepadAction = _selected && _canOfferGamepadAction(null, sourceInfo) ? {sourceInfo, choice:'use'} : null;
      _gamepadRefreshSelected(); return true;
    }
    if(kind === 'bag'){
      const index = Number(focused.dataset.bagIndex);
      const player = _currentPlayer();
      const item = player?.bag?.[index];
      if(!_selected){
        if(!item) return true;
        _selected = {kind:'bag', index, gamepadSelectedAt: performance.now()};
        _gamepadAction = _canOfferGamepadAction(index) ? {index, choice:'use'} : null;
        _gamepadRefreshSelected();
        return true;
      }
      if(_selected.kind === 'bag' && _selected.index === index){
        if(_gamepadAction){
          if(_gamepadAction.choice === 'cancel'){
            _gamepadAction = null;
            _gamepadRefreshSelected();
            return true;
          }
          const used = _activateBagItem(index);
          if(used){
            _selected = null;
            _gamepadAction = null;
            if(isOpen()) refresh();
          }
          return true;
        }
        if(GS.slotCategoryForItem?.(item) !== 'bag'
          && performance.now() - Number(_selected.gamepadSelectedAt || 0) <= QUICK_EQUIP_PRESS_MS){
          _quickEquipOrUseBagItem(index);
          return true;
        }
        _selected = null;
        refresh();
        return true;
      }
      _attemptMoveToBag(index);
      return true;
    }
    if(kind === 'gear'){
      const slotKey = focused.dataset.slotKey;
      const player = _currentPlayer();
      if(!_selected){
        if(player?.gear?.[slotKey]) _selected = {kind:'gear', slotKey};
        _gamepadAction = null;
        _gamepadRefreshSelected();
        return true;
      }
      if(_selected.kind === 'gear' && _selected.slotKey === slotKey){
        _selected = null;
        _gamepadAction = null;
        refresh();
        return true;
      }
      _attemptMoveToGear(slotKey);
      return true;
    }
    return false;
  }

  // Qualquer direção do segundo analógico alterna as duas escolhas; isso evita
  // exigir precisão horizontal/vertical e funciona igual em todos os layouts.
  function gamepadCycleAction(){
    if(!_gamepadAction) return false;
    _gamepadAction.choice = _gamepadAction.choice === 'use' ? 'cancel' : 'use';
    _gamepadRefreshSelected();
    return true;
  }

  function gamepadActionOpen(){ return !!_gamepadAction; }

  // Voltar é uma escada: primeiro fecha Usar/Cancelar, depois solta o item.
  // Sem uma seleção ativa devolve false para que game.js feche o inventário.
  function gamepadCancelSelection(){
    if(!_selected) return false;
    if(_gamepadAction){
      _gamepadAction = null;
      _gamepadRefreshSelected();
      return true;
    }
    _selected = null;
    refresh();
    return true;
  }

  // Largar pelo controle exige que o item já esteja selecionado pelo botão
  // Confirmar; assim um toque acidental no botão frontal superior não descarta
  // o conteúdo da bolsa. O servidor continua escolhendo a casa adjacente livre.
  function gamepadDropSelected(){
    const sel = _selected;
    const gsNow = (typeof GS !== 'undefined') ? GS.gameState : null;
    if(_readOnly || !sel || !gsNow || gsNow.phase !== 'playing') return false;
    const player = _currentPlayer();
    if(!player) return false;
    if(sel.kind === 'bag'){
      if(!player.bag?.[sel.index]) return false;
      GS.dropItem('bag', sel.index);
    } else if(sel.kind === 'gear'){
      if(!player.gear?.[sel.slotKey]) return false;
      if(_botaAladaEmVoo(player, sel.slotKey)){
        _confirmarDesequiparBota(player, sel.slotKey, () => {
          _selected = null;
          GS.dropItem('gear', sel.slotKey);
          refresh();
        }, () => {});
        return true;
      }
      GS.dropItem('gear', sel.slotKey);
    } else return false;
    _selected = null;
    refresh();
    return true;
  }

  return { open, close, toggle, isOpen, refresh, soltarNoHeroi, temItemSelecionado, irParaHeroi: _irParaHeroi, openStorage, updateStorage, storageScope,
    gamepadUseFocused, gamepadConfirmFocused, gamepadCycleAction, gamepadActionOpen, gamepadCancelSelection, gamepadDropSelected };
})();
