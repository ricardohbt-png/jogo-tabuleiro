'use strict';
// gameState.js — Legends for Hire
//
// Pure game-logic module: ZERO DOM / canvas / pixel references.
// All mutable state, WebSocket layer, BFS helpers and action senders live here.
//
// The renderer (index.html) reads from GS.* and registers event callbacks via
// GS.on(eventName, fn).  It never touches WebSocket directly and never sets
// state variables except through GS setters or GS action methods.

const GS = (() => {
  'use strict';

  // ── Internal constants ─────────────────────────────────────────────────────
  const TILE_WALL  = 0;
  const TILE_FLOOR = 1;
  const TILE_DOOR  = 2;   // porta de sala (transponível só quando aberta)

  // Espelha server.MATERIAIS (campos solido/oclui). Mantido mínimo de propósito:
  // só ids com efeito precisam constar. Atualize junto com o catálogo do servidor.
  const MATERIAIS_SOLIDOS = new Set(['entulho']);
  const MATERIAIS_OPACOS  = new Set(['entulho']);

  // Prévia do editor (index.html?preview=1): a página roda dentro de um iframe,
  // sem servidor e sem lobby — o estado chega por postMessage e nada sai daqui.
  const PREVIEW = typeof location !== 'undefined' && /[?&]preview=1/.test(location.search);

  // ── Internal state ─────────────────────────────────────────────────────────
  let ws              = null;
  let smokeReaction   = null;
  function _clearSmokeReaction() {
    if (!smokeReaction) return;
    const request_id = smokeReaction.request_id;
    smokeReaction = null;
    _emit('smokeReactionClosed', {request_id, reason:'cancelled'});
  }
  function responderReacaoFumaca(requestId, heroId, usar, itemId='bomba_fumaca') {
    if (!smokeReaction || smokeReaction.request_id !== requestId) return false;
    if (usar && !smokeReaction.candidates.some(c => c.hero_id === heroId
        && (c.item_id || 'bomba_fumaca') === itemId)) return false;
    return send({type:'smoke_reaction_choice', request_id:requestId,
      heroi:usar ? heroId : null, usar:!!usar, item_id:usar ? itemId : null});
  }
  let myPid           = null;
  // Solo com grupo: `connPid` é a CONEXÃO; `myPid` passa a ser o herói EM FOCO
  // (todo leitor de myPid quer dizer "o herói que estou vendo"). `meusHerois`
  // são os pids que esta conexão controla. Com 1 herói, myPid === connPid.
  let connPid         = null;
  let meusHerois      = [];
  let _focoTurno      = null;   // último herói meu que recebeu a vez
  // Aviso que pediu resposta a outro herói meu roubou o foco: {de, para,
  // respondido}. Respondido o aviso, o próximo game_state devolve o foco a `de`.
  let _voltaFoco      = null;
  let myName          = '';
  let account   = null;   // apelido logado (ou null)
  let pendingLocalAuth = null;
  let savegames = [];     // último savegames_list recebido
  let campaignsCache = []; // último campaigns recebido junto do savegames_list
  let gameState       = null;   // latest game_state message from server
  let lobbyState      = null;   // latest lobby_state message from server
  let cityState       = null;   // latest city_state message from server
  let pendingAction   = null;   // reserved for future use
  let pendingMove     = null;   // movimento selecionado, ainda não confirmado
  let pendingSkill    = null;   // skill waiting for map-click target
  let pendingThrow    = null;   // arremessável aguardando alvo no mapa: {id, alcance}
  let warriorSelected = [];     // warrior: ids de habilidades ARMADAS (toggle) —
                                // custo de fome/sede cobrado só na ação (ataque)
  let warriorFuriaAttacks = 2;  // ataques totais da Fúria (2 normal, 3 com Fúria II)
  let isMyTurn        = false;
  let activeShop      = null;   // id of the shop currently open in city UI
  let activeScene     = null;   // id da cena aberta no modal (null = nenhuma)
  let shopTabIdx      = 0;      // active tab index inside shop modal
  let pendingShopOpen = null;   // shop to open once city_state first arrives
  let cintoElegiveis = new Set();   // ids que cabem nos bolsos do cinto (vem no game_state)
  let guildCatalogCache = [];   // catálogo da Guilda (vem em city_state; cacheado p/ uso na masmorra)
  let instrumentoBaseCache = null;   // INSTRUMENTOS_BASE, cacheado no game_start

  // ── Event callbacks (set by renderer) ─────────────────────────────────────
  const _handlers = {};
  function on(ev, fn)           { _handlers[ev] = fn; }
  function _emit(ev, ...args)   { const h = _handlers[ev]; if (h) h(...args); }

  // Turno dos inimigos: monstro agindo (anel), os que ainda vão agir (tracejado)
  // e o resumo do último ataque (faixa). Efêmero: some ao sair da masmorra.
  let _turnoInimigo = { agindo: null, proximos: [], resumo: null };
  function _limparTurnoInimigo() {
    _turnoInimigo = { agindo: null, proximos: [], resumo: null };
  }
  function _ritmoDoEstado(campo, padrao) {
    const st = gameState || cityState;
    return (st && st[campo] != null) ? st[campo] : padrao;
  }

  // adicionarLog — wrapper DOM-free: emite evento para o renderer logar.
  function adicionarLog(text) { _emit('survivalLog', text); }

  // ═══════════════════════════════════════════════════════════════════════════
  // EQUIPAMENTO INICIAL DOS HERÓIS + CATÁLOGO
  // ───────────────────────────────────────────────────────────────────────────
  // Base client-side dos heróis (HERO_DATA) e catálogo de itens. As três lojas da cidade (Ferreiro/Taverna/Mercado)
  // JÁ EXISTEM e são autoritativas no servidor (server.py: SHOP_WEAPONS,
  // SHOP_ARMORS, SHOP_MERCHANT, SHOP_TAVERN, SHOP_TEMPLE + handle_shop_buy);
  // o renderer já as abre via openShop(). Este bloco NÃO duplica a UI de loja —
  // apenas fornece dados de apoio à interface.
  //
  // PORTADO PARA O SERVIDOR (autoritativo): server.py adota este modelo —
  // armas iniciais por classe (machado_basico/cajado_madeira/instrumento),
  // dual-wield via gear.off_hand (= secundario), finesse e ataque de mão
  // secundária. Mapeamento de slots: arma→weapon, armadura→armor, cabeca→head,
  // secundario→off_hand, magico1/2→item1/2. Este catálogo client-side é o
  // ESPELHO do equipamento inicial do servidor (ver VISUAL_CONTRACT.md →
  // "Lojas e Equipamento Inicial"). Identificadores de herói seguem aquele doc.
  // ═══════════════════════════════════════════════════════════════════════════

  // Base de cada herói (nome canônico + classe no tabuleiro/seleção).
  const HERO_DATA = {
    victorCoiceBravo: { key: 'victorCoiceBravo', nome: 'Victor Coice Bravo', classeTabuleiro: 'ranger',  classeSelecao: 'warrior' },
    richardCavaleiro: { key: 'richardCavaleiro', nome: 'Richard, o Cavaleiro', classeTabuleiro: 'paladin', classeSelecao: 'paladin' },
    lewis:            { key: 'lewis',            nome: 'Frade Lewis',        classeTabuleiro: 'cleric',  classeSelecao: 'cleric'  },
    luccas:           { key: 'luccas',           nome: 'Luccas, o Astuto',   classeTabuleiro: 'rogue',   classeSelecao: 'rogue'   },
    henrique:         { key: 'henrique',         nome: 'Henrique, o Bardo',  classeTabuleiro: 'bard',    classeSelecao: 'bard'    },
    pedro:            {
      key: 'pedro', nome: 'Pedro, o Tímido', classeTabuleiro: 'mage', classeSelecao: 'mage',

      // ── Sincronizado com HERO_DATA.pedro de game.js (habilidade de classe + magias) ──
      // NOTA: calcularSlots usa getBonusAtributo, definido em game.js (escopo
      // global). Resolvido em runtime via cadeia de escopo — ambos os scripts já
      // carregaram antes de qualquer chamada. Mantido assim para espelhar a spec.
      // nome/alcance/descricao saíram das DUAS cópias: não tinham leitor nenhum
      // (ver a nota gêmea em game.js).
      habilidadeClasse: {
        id:        'animar_mortos',
        tipo:      'habilidade_classe',
        icone:     '💀',
        acao:      'principal',
        custo:     { fome: 20, sede: 20 },

        calcularSlots(nivelPedro, inteligencia) {
          const bonus      = getBonusAtributo(inteligencia)
          const bonusNivel = Math.floor(nivelPedro / 2)
          return Math.max(1, bonus + bonusNivel) + magoReviverSlotsExtra()
        },

        // Chance de sucesso: tabela da Guilda "Reviver os Mortos" (Nível I/II/III),
        // dependente só do ND (nivelMonstro aqui já é o ND real/fracionário).
        calcularChance(nivelPedro, nivelMonstro) {
          return magoReviverChance(nivelMonstro)
        },

        // Zona hostil: falha catastrófica só existe acima do teto "seguro" para o
        // nível de Pedro — inalterada pelos Níveis da Guilda (ver CLAUDE.md).
        calcularZonaHostil(nivelPedro, nivelMonstro) {
          const nivelMax  = nivelPedro <= 2 ? 2 : nivelPedro <= 4 ? 4 : 5
          const diferenca = nivelMonstro - nivelMax
          return diferenca > 0 ? diferenca * 10 : 0
        },

        calcularSlotsOcupados(nivelMonstro) {
          return magoReviverSlotCusto(nivelMonstro)
        },

        interpretarResultado(rolagem, chance, zonaHostil) {
          if (rolagem <= zonaHostil) return 'hostil'
          if (rolagem <= chance)     return 'sucesso'
          return 'falha'
        }
      },

      animados:          [],
      magiasConhecidas:  [],
      magiasUsadasHoje:  { primeiro: 0, segundo: 0, terceiro: 0 }
    },
  };

  /*
   * LEGENDS FOR HIRE — LOCAIS DE VENDA
   *
   * FERREIRO:
   *   Armas corpo a corpo: adaga(5), chicote(10), martelo(10),
   *     cajado(10), espada curta(15), lança curta(20),
   *     espada longa(25), machado(35), lança longa(40),
   *     espada bastarda(50), instrumento(60), alabarda(80),
   *     espada duas mãos(90), machado grande(90)
   *   Armas à distância: besta de mão(20), arco curto(30),
   *     besta leve(40), arco longo(50)
   *   Armaduras: robes(10), couro leve(20), armadura couro(25),
   *     cota de malha(35), placas pesadas(50), armadura batalha(100)
   *   Escudos: escudo leve(10), escudo pesado(25)
   *   Acessórios: tocha(5)
   *   Munição: flechas(5), virotes(5),
   *     flechas incendiárias(20), virotes incendiários(20)
   *
   * TAVERNA:
   *   Comida: pão duro(2), ração viagem(5), carne seca(8),
   *     refeição completa(12), iguaria élfica(20)
   *   Bebida: cantil água(2), água fresca(5),
   *     suco fruta(4), cerveja anã(6), poção hidratante(15)
   *   Mistos: kit sobrevivência(15), banquete em frasco(30)
   *
   * MERCADO:
   *   Varinhas: simples(100), poder(300), arcana(600)
   *   Mochilas: encantada(30), viajante(80), dimensão(150)
   */
  // ═══════════════════════════════════════════════════════════════════════════
  // CATÁLOGO ÚNICO DE ITENS (CATALOGO_ITENS)
  // REGRA: todos os itens do jogo estão aqui. Nunca criar itens fora deste objeto.
  // ═══════════════════════════════════════════════════════════════════════════
  const CATALOGO_ITENS = {

    // ── FERREIRO — Armas corpo a corpo ──
    adaga:           { id:'adaga',           nome:'Adaga',                tipo:'arma', loja:'ferreiro', preco:5,  dano:'1d4', atributo:'destreza', bonusAtaque:'destreza', bonusDano:'destreza', escudo:true,  arremesso:true,  alcanceArremesso:3, duasMaos:false, permitidoPara:['todos'] },
    adaga_secundaria:{ id:'adaga_secundaria',nome:'Adaga Secundária',     tipo:'secundario', loja:'ferreiro', preco:5,  dano:'1d4', atributo:'destreza', bonusAtaque:'destreza', bonusDano:'destreza', arremesso:true,  alcanceArremesso:3, usoAcaoBonus:true, permitidoPara:['victorCoiceBravo','luccas','henrique'] },
    chicote:         { id:'chicote',         nome:'Chicote',              tipo:'arma', loja:'ferreiro', preco:10, dano:'1d4', atributo:'destreza', escudo:false, arremesso:false, duasMaos:false, alcanceEspecial:{ adjacente:2, diagonal:1, descricao:'2 quadrados adjacentes + 1 diagonal adjacente' }, permitidoPara:['luccas','pedro','henrique'] },
    martelo:         { id:'martelo',         nome:'Martelo',              tipo:'arma', loja:'ferreiro', preco:10, dano:'1d6', atributo:'forca', escudo:true,  arremesso:false, duasMaos:false, permitidoPara:['victorCoiceBravo','richardCavaleiro','lewis'] },
    bordao:          { id:'bordao',          nome:'Bordão',               tipo:'arma', loja:'ferreiro', preco:8, dano:'1d6', atributo:'forcaOuDestreza', finesse:true, escudo:true, arremesso:false, duasMaos:false, critNat20Atordoa:true, permitidoPara:['todos'] },
    cajado:          { id:'cajado',          nome:'Cajado',               tipo:'arma', loja:'ferreiro', preco:10, dano:'1d6', atributo:'inteligencia', escudo:false, arremesso:false, duasMaos:false, permitidoPara:['lewis','pedro'] },
    staff:           { id:'staff',           nome:'Cajado Arcano',         tipo:'arma', loja:'mercado', preco:10, dano:'1d6', atributo:'forca', finesse:true, escudo:false, arremesso:false, duasMaos:false, staffSpellDamageBonus:2, staffAreaDimensionBonus:1, staffExtraSpellCircle:'primeiro', staffExtraSpellCooldown:20, permitidoPara:['pedro','lewis'] },
    espada_curta:    { id:'espada_curta',    nome:'Espada Curta',         tipo:'arma', loja:'ferreiro', preco:15, dano:'1d6', atributo:'forca', escudo:true,  arremesso:false, duasMaos:false, permitidoPara:['victorCoiceBravo','richardCavaleiro','lewis','luccas','henrique'] },
    machado_basico:  { id:'machado_basico',  nome:'Machado de Ferro',      tipo:'arma', loja:'ferreiro', preco:0,  dano:'1d6', atributo:'forca', escudo:true,  arremesso:true,  alcanceArremesso:2, duasMaos:false, permitidoPara:['victorCoiceBravo'] },
    machadinha_arremesso_ana: {
      id:'machadinha_arremesso_ana', nome:'Machadinha de Arremesso Anã',
      emoji:'🪓', icon:'assets/itens/machadinha_arremesso_ana.png',
      tipo:'arma', item_slot:'weapon', loja:'ferreiro', preco:35,
      dano:'1d6', atributo:'forca', bonusAtaque:'forca', bonusDano:'forca',
      categoria:'cortante', escudo:true, duasMaos:false,
      off_hand_weapon:true, off_hand_stat:'str_', arremesso:true, alcanceArremesso:3,
      granted_ability:'arremesso_bruto', throw_nat1_damage_levels:2, corrosion_max:3,
      allowed_classes:['warrior'], permitidoPara:['victorCoiceBravo'],
      descricao:'Exclusiva do Guerreiro Anão. 1d6 cortante + Força. Arremesso Bruto até 3 casas usa Força no acerto e no dano. Na mão do escudo, faz um ataque automático contra o mesmo alvo vivo e adjacente após o ataque principal, usando Força e a ação bônus (1 fome e 1 sede), uma vez por turno. Não combina com arma de duas mãos. Arremessar usa a ação principal ou, depois dela, a ação bônus disponível e retira a arma da mão. Possui 3 de vitalidade; cada nível de dano reduz acerto e dano em 1. Um 1 natural no arremesso causa 2 níveis: cai recuperável se sobreviver, é destruída no 3º nível. O desgaste permanece até o reparo no ferreiro. Crítico normal no 20; sem dano mágico ou retorno automático.',
    },
    machadinha_runica_vai_e_volta: {
      id:'machadinha_runica_vai_e_volta', nome:'Machadinha Rúnica Vai-e-Volta',
      emoji:'🪓', icon:'assets/itens magicos/vai_e_volta.png',
      tipo:'arma', item_slot:'weapon', loja:'ferreiro', preco:1500,
      dano:'1d6', atributo:'forca', bonusAtaque:'forca', bonusDano:'forca',
      categoria:'cortante', escudo:true, duasMaos:false,
      off_hand_weapon:true, off_hand_forca:true, off_hand_stat:'str_',
      arremesso:true, alcanceArremesso:5, throw_range:5,
      granted_ability:'arremesso_bruto', throw_nat1_damage_levels:2, corrosion_max:3,
      return_on_throw:true, magical:true, atk_bonus:1, damage_bonus:1,
      allowed_classes:['warrior'], permitidoPara:['victorCoiceBravo'],
      descricao:'Machadinha mágica Rara de 1d6 cortante + Força, com +1 no acerto e no dano. Mantém o ataque extra da mão secundária usando Força. Arremesso Bruto até 5 casas e retorno automático à mão de quem arremessou, mesmo se errar.',
    },
    machadinha_runica_vai_e_volta_maior: {
      id:'machadinha_runica_vai_e_volta_maior', nome:'Machadinha Rúnica Vai-e-Volta Maior',
      emoji:'🪓', icon:'assets/itens magicos/vai_e_volta.png',
      tipo:'arma', item_slot:'weapon', loja:'ferreiro', preco:3000,
      dano:'1d6', atributo:'forca', bonusAtaque:'forca', bonusDano:'forca',
      categoria:'cortante', escudo:true, duasMaos:false,
      off_hand_weapon:true, off_hand_forca:true, off_hand_stat:'str_',
      arremesso:true, alcanceArremesso:5, throw_range:5,
      granted_ability:'arremesso_bruto', throw_nat1_damage_levels:2, corrosion_max:3,
      return_on_throw:true, magical:true, atk_bonus:2, damage_bonus:2,
      allowed_classes:['warrior'], permitidoPara:['victorCoiceBravo'],
      descricao:'Machadinha mágica Muito Rara de 1d6 cortante + Força, com +2 no acerto e no dano. Mantém o ataque extra da mão secundária usando Força. Arremesso Bruto até 5 casas e retorno automático à mão de quem arremessou, mesmo se errar.',
    },
    lamina_de_kriswoo: {
      id:'lamina_de_kriswoo', nome:'Lâmina de Kriswoo', emoji:'🪓',
      icon:'assets/itens magicos/lamina_de_kriswoo.png', tipo:'arma', item_slot:'weapon',
      loja:'ferreiro', preco:5000, dano:'1d12', atributo:'forca', categoria:'cortante',
      duasMaos:true, magical:true, atk_bonus:2, damage_bonus:2,
      crit_nat20_multiplier:3, crit_min_nat_roll:19,
      granted_ability:'guild_tecnica_ataque_giratorio', allowed_classes:['warrior'],
      permitidoPara:['todos'],
      descricao:'Machado de guerra mágico de duas mãos: 1d12 cortante + Força, +2 no acerto e no dano. Crítico natural com 19–20, multiplicador ×3. Concede Ataque Giratório com recarga de 10 rodadas. Uso exclusivo de Guerreiro.',
    },
    lanca_curta:     { id:'lanca_curta',     nome:'Lança Curta',          tipo:'arma', loja:'ferreiro', preco:20, dano:'1d6', atributo:'forca', escudo:true,  arremesso:true,  alcanceArremesso:4, duasMaos:false, alcanceEspecial:{ descricao:'Todos os 8 quadrados adjacentes' }, permitidoPara:['victorCoiceBravo','richardCavaleiro','lewis','luccas','henrique'] },
    lanca:           { id:'lanca',           nome:'Lança',                tipo:'arma', loja:'ferreiro', preco:14, dano:'1d8', atributo:'forca', escudo:true,  arremesso:true,  alcanceArremesso:4, duasMaos:false, alcanceEspecial:{ descricao:'2 casas adjacentes + 1 diagonal adjacente' }, permitidoPara:['victorCoiceBravo','richardCavaleiro'] },
    besta_mao:       { id:'besta_mao',       nome:'Besta de Mão',         tipo:'armaDistancia', loja:'ferreiro', preco:20, dano:'1d4', atributo:'destreza', bonusDano:'destreza', alcance:4, linhaVisao:true, slotSecundario:'livre',   duasMaos:false, permitidoPara:['todos'] },
    besta_duelista:  { id:'besta_duelista',  nome:'Besta do Duelista',    emoji:'🏹', icon:'assets/itens/besta_do_duelista.png', tipo:'armaDistancia', loja:'ferreiro', preco:30, dano:'1d6', atributo:'destreza', bonusDano:'destreza', alcance:4, range:4, linhaVisao:true, slotSecundario:'livre', duasMaos:false, two_handed:false, permitidoPara:['todos'] },
    gancho_corrente: { id:'gancho_corrente', nome:'Gancho de Corrente', emoji:'🪝', icon:'assets/itens/get_over_here.png', tipo:'armaDistancia', loja:'ferreiro', preco:80, dano:'1d6', atributo:'destreza', alcance:3, range:3, chain_hook_range:3, chain_pull_distance:2, chain_pull_cooldown:10, chain_pull_save_dc:13, linhaVisao:true, allowed_classes:['bard','rogue','paladin','warrior'], permitidoPara:['todos'] },
    gancho_escorpiao_superior: { id:'gancho_escorpiao_superior', nome:'Gancho do Escorpião Superior', emoji:'🪝', icon:'assets/itens/get_over_here.png', tipo:'armaDistancia', loja:'ferreiro', preco:180, dano:'1d6', atributo:'destreza', alcance:5, range:5, chain_hook_range:5, chain_pull_distance:3, chain_pull_cooldown:10, chain_pull_save_dc:13, linhaVisao:true, allowed_classes:['bard','rogue','paladin','warrior'], permitidoPara:['todos'] },
    espada_longa:    { id:'espada_longa',    nome:'Espada Longa',         tipo:'arma', loja:'ferreiro', preco:25, dano:'1d8', atributo:'forca', escudo:true,  arremesso:false, duasMaos:false, permitidoPara:['victorCoiceBravo','richardCavaleiro'] },
    arco_curto:      { id:'arco_curto',      nome:'Arco Curto',           tipo:'armaDistancia', loja:'ferreiro', preco:30, dano:'1d6', atributo:'destreza', bonusDano:'destreza', alcance:6, linhaVisao:true, slotSecundario:'flechas', duasMaos:true,  permitidoPara:['victorCoiceBravo','richardCavaleiro','luccas'] },
    arco_composto_curto: { id:'arco_composto_curto', nome:'Arco Composto Curto', emoji:'🏹', icon:'assets/itens/arco_composto_curto.png', tipo:'armaDistancia', loja:'ferreiro', preco:35, dano:'1d8', atributo:'destreza', bonusDano:'destreza', alcance:6, range:6, range_all_directions:true, linhaVisao:true, slotSecundario:'flechas', duasMaos:true, allowed_classes:['bard','rogue','paladin','warrior'], permitidoPara:['victorCoiceBravo','richardCavaleiro','luccas'] },
    machado:         { id:'machado',         nome:'Machado',              tipo:'arma', loja:'ferreiro', preco:35, dano:'1d10', atributo:'forca', escudo:true,  arremesso:false, duasMaos:false, permitidoPara:['victorCoiceBravo','richardCavaleiro'] },
    besta_leve:      { id:'besta_leve',      nome:'Besta Leve',           tipo:'armaDistancia', loja:'ferreiro', preco:40, dano:'1d8', atributo:'destreza', bonusDano:'destreza', alcance:8, linhaVisao:true, slotSecundario:'livre',   duasMaos:true,  permitidoPara:['victorCoiceBravo','richardCavaleiro','luccas','henrique'] },
    besta_pesada:    { id:'besta_pesada',    nome:'Besta Pesada',         emoji:'🏹', icon:'assets/itens/besta_pesada.png', tipo:'armaDistancia', loja:'ferreiro', preco:100, dano:'1d10', atributo:'destreza', bonusDano:'destreza', alcance:12, range:12, linhaVisao:true, slotSecundario:'livre', duasMaos:true, two_handed:true, allowed_classes:['warrior','paladin','cleric','rogue'], permitidoPara:['victorCoiceBravo','richardCavaleiro','lewis','luccas'] },
    besta_repetidora_patrulha: { id:'besta_repetidora_patrulha', nome:'Besta Repetidora de Patrulha', emoji:'🏹', icon:'assets/itens/besta_repetidora_media.png', tipo:'armaDistancia', loja:'ferreiro', preco:70, dano:'1d6', atributo:'destreza', bonusDano:'destreza', alcance:6, range:6, linhaVisao:true, slotSecundario:'livre', duasMaos:true, two_handed:true, allowed_classes:['warrior','paladin','bard','rogue'], repeating_crossbow:true, repeating_crossbow_cooldown:10, permitidoPara:['todos'] },
    besta_repetidora_guerra: { id:'besta_repetidora_guerra', nome:'Besta Repetidora de Guerra', emoji:'🏹', icon:'assets/itens/besta_repetidora_poderosa.png', tipo:'armaDistancia', loja:'ferreiro', preco:120, dano:'1d8', atributo:'destreza', bonusDano:'destreza', alcance:8, range:8, linhaVisao:true, slotSecundario:'livre', duasMaos:true, two_handed:true, allowed_classes:['warrior','paladin','bard','rogue'], repeating_crossbow:true, repeating_crossbow_cooldown:10, permitidoPara:['todos'] },
    lanca_longa:     { id:'lanca_longa',     nome:'Lança Longa',          tipo:'arma', loja:'ferreiro', preco:40, dano:'1d8', atributo:'forca', escudo:false, arremesso:false, duasMaos:true,  alcanceEspecial:{ descricao:'2 casas adjacentes + 1 diagonal adjacente' }, permitidoPara:['victorCoiceBravo','richardCavaleiro'] },
    arco_longo:      { id:'arco_longo',      nome:'Arco Longo',           tipo:'armaDistancia', loja:'ferreiro', preco:50, dano:'1d8', atributo:'destreza', bonusDano:'destreza', alcance:10, linhaVisao:true, slotSecundario:'flechas', duasMaos:true,  permitidoPara:['victorCoiceBravo','richardCavaleiro','luccas'] },
    arco_composto_longo: { id:'arco_composto_longo', nome:'Arco Composto Longo', emoji:'🏹', icon:'assets/itens/arco_composto_longo.png', tipo:'armaDistancia', loja:'ferreiro', preco:60, dano:'1d10', atributo:'destreza', bonusDano:'destreza', alcance:10, range:10, range_all_directions:true, linhaVisao:true, slotSecundario:'flechas', duasMaos:true, allowed_classes:['paladin','warrior'], permitidoPara:['victorCoiceBravo','richardCavaleiro','luccas'] },
    arco_bruto_combatente: { id:'arco_bruto_combatente', nome:'Arco Bruto do Combatente', emoji:'🏹', icon:'assets/itens/arco_bruto_do_combatente.png', tipo:'armaDistancia', loja:'ferreiro', preco:120, dano:'1d10', atributo:'destreza', bonusDano:'destreza', bonusDanoForca:true, alcance:10, range:10, range_all_directions:true, linhaVisao:true, slotSecundario:'flechas', duasMaos:true, allowed_classes:['paladin','warrior'], permitidoPara:['victorCoiceBravo','richardCavaleiro','luccas'] },
    espada_bastarda: { id:'espada_bastarda', nome:'Espada Bastarda',      tipo:'arma', loja:'ferreiro', preco:50, danoUmaMao:'1d10', danoDuasMaos:'3d4', atributo:'forca', escudo:true, arremesso:false, duasMaos:false, modosDuasMaos:true, permitidoPara:['richardCavaleiro'] },
    instrumento:     { id:'instrumento',     nome:'Instrumento Musical',  tipo:'arma', loja:'ferreiro', preco:60, dano:'—', atributo:'carisma', escudo:false, arremesso:false, duasMaos:false, permitidoPara:['henrique'] },
    alabarda:        { id:'alabarda',        nome:'Alabarda',             tipo:'arma', loja:'ferreiro', preco:80, dano:'1d10', atributo:'forca', escudo:false, arremesso:false, duasMaos:true,  alcanceEspecial:{ descricao:'2 casas adjacentes + 1 diagonal adjacente' }, permitidoPara:['victorCoiceBravo','richardCavaleiro'] },
    espada_duas_maos:{ id:'espada_duas_maos',nome:'Espada de Duas Mãos',  tipo:'arma', loja:'ferreiro', preco:90, dano:'1d12', atributo:'forca', escudo:false, arremesso:false, duasMaos:true,  permitidoPara:['victorCoiceBravo','richardCavaleiro'] },
    machado_grande:  { id:'machado_grande',  nome:'Machado Grande',       tipo:'arma', loja:'ferreiro', preco:90, dano:'2d6', atributo:'forca', escudo:false, arremesso:false, duasMaos:true,  permitidoPara:['victorCoiceBravo'] },

    // ── FERREIRO — Armaduras ──
    robes:           { id:'robes',           nome:'Robes',                tipo:'armadura', loja:'ferreiro', preco:10,  bonusCA:1, permitidoPara:['todos'] },
    couro_leve:      { id:'couro_leve',      nome:'Couro Leve',           tipo:'armadura', loja:'ferreiro', preco:20,  bonusCA:2, permitidoPara:['todos'] },
    armadura_couro:  { id:'armadura_couro',  nome:'Armadura de Couro',    tipo:'armadura', loja:'ferreiro', preco:25,  bonusCA:3, permitidoPara:['victorCoiceBravo','richardCavaleiro','lewis','luccas','henrique'] },
    cota_malha:      { id:'cota_malha',      nome:'Cota de Malha',        tipo:'armadura', loja:'ferreiro', preco:35,  bonusCA:4, permitidoPara:['victorCoiceBravo','richardCavaleiro','lewis'] },
    placas_pesadas:  { id:'placas_pesadas',  nome:'Placas Pesadas',       tipo:'armadura', loja:'ferreiro', preco:50,  bonusCA:6, permitidoPara:['victorCoiceBravo','richardCavaleiro'] },
    armadura_batalha:{ id:'armadura_batalha',nome:'Armadura de Batalha',  tipo:'armadura', loja:'ferreiro', preco:100, bonusCA:8, permitidoPara:['victorCoiceBravo','richardCavaleiro'] },

    // ── FERREIRO — Escudos e acessórios ──
    escudo_leve:     { id:'escudo_leve',     nome:'Escudo Leve',          tipo:'escudo', loja:'ferreiro', preco:10, bonusCA:1, permitidoPara:['victorCoiceBravo','richardCavaleiro','lewis','luccas'] },
    escudo_pesado:   { id:'escudo_pesado',   nome:'Escudo Pesado',        tipo:'escudo', loja:'ferreiro', preco:25, bonusCA:2, permitidoPara:['victorCoiceBravo','richardCavaleiro'] },
    tocha:           { id:'tocha',           nome:'Tocha',                tipo:'secundario', loja:'ferreiro', preco:5, bonusVisao:1, duracao:10, permitidoPara:['todos'] },
    vela_escuridao:  { id:'vela_escuridao',  nome:'Vela da Escuridão',     tipo:'consumivel', loja:'mercado', preco:50, effect:'veil_shadow', value:0, descricao:'Ação bônus. Fica oculto até o fim do turno; o próximo ataque tem vantagem. Para o Ladino, o próximo ataque ativa automaticamente o Ataque Furtivo.', permitidoPara:['todos'] },
    solucao_mecanismo:{ id:'solucao_mecanismo', nome:'Solução do Mecanismo', tipo:'consumivel', loja:'mercado', preco:250, icon:'assets/itens/solucao_mecanismo.png', item_slot:'bag', effect:'disarm_traps_area', value:3, descricao:'Ação bônus. Antes de confirmar, mostra o raio de 3 casas ao redor do herói. Desarma sem teste todas as armadilhas ativas na área, inclusive ocultas e as embutidas em baús e objetos. Concede XP por armadilha desarmada, em dobro para as permanentes; não recupera ouro.', permitidoPara:['todos'] },

    // ── FERREIRO — Munição ──
    flechas:               { id:'flechas',               nome:'Flechas (10)',                tipo:'municao', loja:'ferreiro', preco:5,  quantidade:10, danoExtra:null,  paraArmas:['arco_curto','arco_longo','arco_composto_curto','arco_composto_longo','arco_bruto_combatente'], permitidoPara:['victorCoiceBravo','richardCavaleiro','luccas'] },
    virotes:               { id:'virotes',               nome:'Virotes (10)',                tipo:'municao', loja:'ferreiro', preco:5,  quantidade:10, danoExtra:null,  paraArmas:['besta_mao','besta_duelista','besta_leve','besta_pesada','besta_repetidora_patrulha','besta_repetidora_guerra'], permitidoPara:['todos'] },
    flechas_prata:         { id:'flechas_prata',         nome:'Flechas de Prata (10)',       tipo:'municao', loja:'ferreiro', preco:30, quantidade:10, danoExtra:1, prata:true, paraArmas:['arco_curto','arco_longo','arco_composto_curto','arco_composto_longo','arco_bruto_combatente'], permitidoPara:['victorCoiceBravo','richardCavaleiro','luccas'] },
    virotes_prata:         { id:'virotes_prata',         nome:'Virotes de Prata (10)',       tipo:'municao', loja:'ferreiro', preco:30, quantidade:10, danoExtra:1, prata:true, paraArmas:['besta_mao','besta_duelista','besta_leve','besta_pesada','besta_repetidora_patrulha','besta_repetidora_guerra'], permitidoPara:['todos'] },
    flechas_incendiarias:  { id:'flechas_incendiarias',  nome:'Flechas Incendiárias (5)',    tipo:'municao', loja:'ferreiro', preco:20, quantidade:5, danoExtra:'1d4', tipoDano:'fogo', paraArmas:['arco_curto','arco_longo','arco_composto_curto','arco_composto_longo','arco_bruto_combatente'], permitidoPara:['victorCoiceBravo','richardCavaleiro','luccas'] },
    virotes_incendiarios:  { id:'virotes_incendiarios',  nome:'Virotes Incendiários (5)',    tipo:'municao', loja:'ferreiro', preco:20, quantidade:5, danoExtra:'1d4', tipoDano:'fogo', paraArmas:['besta_mao','besta_duelista','besta_leve','besta_pesada','besta_repetidora_patrulha','besta_repetidora_guerra'], permitidoPara:['todos'] },
    flechas_explosivas:    { id:'flechas_explosivas',    nome:'Flechas Explosivas (5)',      tipo:'municao', loja:'ferreiro', preco:60, quantidade:5, icon:'assets/itens magicos/municao_explosiva.png', danoExtra:'1d6', danoArea:'1d6', areaRaio:1, saveTipo:'reflexos', saveCD:12, paraArmas:['arco_curto','arco_longo','arco_composto_curto','arco_composto_longo','arco_bruto_combatente'], permitidoPara:['victorCoiceBravo','richardCavaleiro','luccas'] },
    virotes_explosivos:    { id:'virotes_explosivos',    nome:'Virotes Explosivos (5)',      tipo:'municao', loja:'ferreiro', preco:60, quantidade:5, icon:'assets/itens magicos/municao_explosiva.png', danoExtra:'1d6', danoArea:'1d6', areaRaio:1, saveTipo:'reflexos', saveCD:12, paraArmas:['besta_mao','besta_duelista','besta_leve','besta_pesada','besta_repetidora_patrulha','besta_repetidora_guerra'], permitidoPara:['todos'] },
    flechas_magicas:       { id:'flechas_magicas',       nome:'Flechas Mágicas (10)',         tipo:'municao', loja:'ferreiro', preco:50, quantidade:10, icon:'assets/itens magicos/flechas_magicas.png', atk_bonus:1, danoExtra:1, damage_bonus:1, magical:true, paraArmas:['arco_curto','arco_longo','arco_composto_curto','arco_composto_longo','arco_bruto_combatente'], permitidoPara:['victorCoiceBravo','richardCavaleiro','luccas'] },
    flechas_magicas_mais_2:{ id:'flechas_magicas_mais_2',nome:'Flechas Mágicas +2 (10)',      tipo:'municao', loja:'ferreiro', preco:120,quantidade:10, icon:'assets/itens magicos/flechas_magicas.png', atk_bonus:2, danoExtra:2, damage_bonus:2, magical:true, paraArmas:['arco_curto','arco_longo','arco_composto_curto','arco_composto_longo','arco_bruto_combatente'], permitidoPara:['victorCoiceBravo','richardCavaleiro','luccas'] },
    flechas_cristal_actus: { id:'flechas_cristal_actus', nome:'Flechas de Cristal Actus (10)', tipo:'municao', loja:'ferreiro', preco:60, quantidade:10, icon:'assets/itens/flechas_cristal_actus.png', crit_min_nat_roll:19, paraArmas:['arco_curto','arco_longo','arco_composto_curto','arco_composto_longo','arco_bruto_combatente'], permitidoPara:['victorCoiceBravo','richardCavaleiro','luccas'] },
    flechas_cristal_fragmentacao: { id:'flechas_cristal_fragmentacao', nome:'Flechas de Cristal de Fragmentação (10)', tipo:'municao', loja:'ferreiro', preco:100, quantidade:10, icon:'assets/itens/flechas_cristal_fragmentacao.png', crit_damage_multiplier:3, paraArmas:['arco_curto','arco_longo','arco_composto_curto','arco_composto_longo','arco_bruto_combatente'], permitidoPara:['victorCoiceBravo','richardCavaleiro','luccas'] },
    virotes_magicos:       { id:'virotes_magicos',       nome:'Virotes Mágicos (10)',         tipo:'municao', loja:'ferreiro', preco:50, quantidade:10, icon:'assets/itens magicos/virotes_magicos.png', atk_bonus:1, danoExtra:1, damage_bonus:1, magical:true, paraArmas:['besta_mao','besta_duelista','besta_leve','besta_pesada','besta_repetidora_patrulha','besta_repetidora_guerra'], permitidoPara:['todos'] },
    virotes_magicos_mais_2:{ id:'virotes_magicos_mais_2',nome:'Virotes Mágicos +2 (10)',      tipo:'municao', loja:'ferreiro', preco:120,quantidade:10, icon:'assets/itens magicos/virotes_magicos.png', atk_bonus:2, danoExtra:2, damage_bonus:2, magical:true, paraArmas:['besta_mao','besta_duelista','besta_leve','besta_pesada','besta_repetidora_patrulha','besta_repetidora_guerra'], permitidoPara:['todos'] },
    virotes_cristal_actus: { id:'virotes_cristal_actus', nome:'Virotes de Cristal Actus (10)', tipo:'municao', loja:'ferreiro', preco:60, quantidade:10, icon:'assets/itens/virotes_cristal_actus.png', crit_min_nat_roll:19, paraArmas:['besta_mao','besta_duelista','besta_leve','besta_pesada','besta_repetidora_patrulha','besta_repetidora_guerra'], permitidoPara:['todos'] },
    virotes_cristal_fragmentacao: { id:'virotes_cristal_fragmentacao', nome:'Virotes de Cristal de Fragmentação (10)', tipo:'municao', loja:'ferreiro', preco:100, quantidade:10, icon:'assets/itens/virotes_cristal_fragmentacao.png', crit_damage_multiplier:3, paraArmas:['besta_mao','besta_duelista','besta_leve','besta_pesada','besta_repetidora_patrulha','besta_repetidora_guerra'], permitidoPara:['todos'] },

    // ── TAVERNA — Itens de sobrevivência ──
    carta:             { id:'carta',             nome:'Carta',               tipo:'carta',      loja:'masmorra', preco:0, item_slot:'bag', effect:'letter', value:0, texto:'Esta carta não contém nenhuma mensagem.', descricao:'Ao ler, abre a mensagem escrita sem consumir a carta.', permitidoPara:['todos'] },
    pao_duro:          { id:'pao_duro',          nome:'Pão Duro',            tipo:'consumivel', loja:'taverna', preco:2,  fome:10, sede:0,  permitidoPara:['todos'] },
    racao_viagem:      { id:'racao_viagem',      nome:'Ração de Viagem',     tipo:'consumivel', loja:'taverna', preco:5,  fome:20, sede:0,  permitidoPara:['todos'] },
    carne_seca:        { id:'carne_seca',        nome:'Carne Seca',          tipo:'consumivel', loja:'taverna', preco:8,  fome:30, sede:0,  permitidoPara:['todos'] },
    refeicao_completa: { id:'refeicao_completa', nome:'Refeição Completa',   tipo:'consumivel', loja:'taverna', preco:12, fome:50, sede:0,  permitidoPara:['todos'] },
    iguaria_elfica:    { id:'iguaria_elfica',    nome:'Iguaria Élfica',      tipo:'consumivel', loja:'taverna', preco:20, fome:70, sede:0,  permitidoPara:['todos'] },
    cantil_agua:       { id:'cantil_agua',       nome:'Cantil de Água',      tipo:'consumivel', loja:'taverna', preco:2,  fome:0,  sede:15, permitidoPara:['todos'] },
    agua_fresca:       { id:'agua_fresca',       nome:'Água Fresca',         tipo:'consumivel', loja:'taverna', preco:5,  fome:0,  sede:25, permitidoPara:['todos'] },
    suco_fruta:        { id:'suco_fruta',        nome:'Suco de Fruta',       tipo:'consumivel', loja:'taverna', preco:4,  fome:5,  sede:10, permitidoPara:['todos'] },
    cerveja_ana:       { id:'cerveja_ana',       nome:'Cerveja Anã',         tipo:'consumivel', loja:'taverna', preco:6,  fome:10, sede:10, permitidoPara:['todos'] },
    pocao_hidratante:  { id:'pocao_hidratante',  nome:'Poção Hidratante',    tipo:'consumivel', loja:'taverna', preco:15, fome:0,  sede:60, permitidoPara:['todos'] },
    kit_sobrevivencia: { id:'kit_sobrevivencia', nome:'Kit de Sobrevivência',tipo:'consumivel', loja:'taverna', preco:15, fome:25, sede:25, permitidoPara:['todos'] },
    banquete_frasco:   { id:'banquete_frasco',   nome:'Banquete em Frasco',  tipo:'consumivel', loja:'taverna', preco:30, fome:40, sede:40, permitidoPara:['todos'] },

    // ── MERCADO — Varinhas e itens mágicos ──
    varinha_simples:   { id:'varinha_simples',   nome:'Varinha Simples',     tipo:'varinha', loja:'mercado', preco:100, dano:'1d4', atributo:'inteligencia', slotsMagia:1, magias:[null],            descricao:'Armazena 1 magia. Usar magia = ação bônus.', permitidoPara:['lewis','pedro'] },
    varinha_poder:     { id:'varinha_poder',     nome:'Varinha de Poder',    tipo:'varinha', loja:'mercado', preco:300, dano:'1d4', atributo:'inteligencia', slotsMagia:2, magias:[null,null],       descricao:'Armazena 2 magias. Usar magia = ação bônus.', permitidoPara:['lewis','pedro'] },
    varinha_arcana:    { id:'varinha_arcana',    nome:'Varinha Arcana',      tipo:'varinha', loja:'mercado', preco:600, dano:'1d4', atributo:'inteligencia', slotsMagia:3, magias:[null,null,null], descricao:'Armazena 3 magias. Usar magia = ação bônus.', permitidoPara:['lewis','pedro'] },
    mochila_encantada: { id:'mochila_encantada', nome:'Mochila de Couro Encantada', tipo:'itemMagico', loja:'mercado', preco:30,  slotsExtras:2, descricao:'+2 slots de inventário livre.', slot:'magico', permitidoPara:['todos'] },
    mochila_viajante:  { id:'mochila_viajante',  nome:'Mochila do Viajante',        tipo:'itemMagico', loja:'mercado', preco:80,  slotsExtras:4, descricao:'+4 slots de inventário livre.', slot:'magico', permitidoPara:['todos'] },
    bolsa_dimensao:    { id:'bolsa_dimensao',    nome:'Bolsa de Dimensão',          tipo:'itemMagico', loja:'mercado', preco:150, slotsExtras:6, descricao:'+6 slots de inventário livre.', slot:'magico', permitidoPara:['todos'] },
    cinto_utilidades:  { id:'cinto_utilidades', nome:'Cinto de Utilidades', tipo:'itemMagico', loja:'mercado', preco:250, item_slot:'item', slot:'magico', icon:'assets/itens/cinto_e_bolsos.png', descricao:'Equipado, oferece 4 bolsos para arremessáveis, frascos de efeito, poções, venenos, rações, água engarrafada, cervejas e bebidas selecionadas. Cada bolso guarda até 4 unidades iguais. Os itens permanecem no cinto ao desequipar e ficam inacessíveis até equipá-lo novamente.', permitidoPara:['todos'] },
    cinto_utilidades_aprimorado: { id:'cinto_utilidades_aprimorado', nome:'Cinto de Utilidades Aprimorado', tipo:'itemMagico', loja:'mercado', preco:750, item_slot:'item', slot:'magico', icon:'assets/itens/cinto_e_bolsos.png', descricao:'Equipado, oferece 4 bolsos para arremessáveis, frascos de efeito, poções e venenos. Cada bolso guarda até 8 unidades iguais. Os itens permanecem no cinto quando ele é desequipado e ficam inacessíveis até ser equipado novamente.', permitidoPara:['todos'] },
    cinto_arsenal_encantado: { id:'cinto_arsenal_encantado', nome:'Cinto-Arsenal Encantado', tipo:'itemMagico', loja:'mercado', preco:2000, item_slot:'item', slot:'magico', icon:'assets/itens magicos/cinto_arsenal_encantado.png', effect:'utility_belt', quiver_slots_capacity:1, descricao:'Equipado, oferece 4 bolsos para arremessáveis, frascos de efeito, poções e venenos, cada um com até 8 unidades iguais, e 1 espaço de aljava para até 40 flechas ou virotes. Os conteúdos permanecem guardados ao desequipá-lo.', permitidoPara:['todos'] },
    mochila_aljava_dimensional: { id:'mochila_aljava_dimensional', nome:'Mochila-Aljava Dimensional', tipo:'itemMagico', loja:'mercado', preco:1200, item_slot:'item', slot:'magico', icon:'assets/itens magicos/mochila_aljava_dimensional.png', effect:'bagslots', value:9, quiver_slots_capacity:1, descricao:'Equipado, aumenta em 9 espaços a capacidade da mochila e oferece 1 espaço de aljava para até 40 flechas ou virotes. O conteúdo da aljava permanece guardado ao desequipá-la.', permitidoPara:['todos'] },
    alforge_explorador: { id:'alforge_explorador', nome:'Alforje de Explorador', tipo:'itemMagico', loja:'mercado', preco:220, item_slot:'item', slot:'magico', icon:'assets/itens/alforge2.png', effect:'bagslots', value:2, descricao:'Equipado, aumenta em 2 espaços a capacidade da mochila e oferece 1 bolso para arremessáveis, frascos de efeito, poções e venenos, com capacidade para até 4 unidades iguais. O conteúdo permanece guardado ao desequipá-lo.', permitidoPara:['todos'] },
    alforge_explorador_aprimorado: { id:'alforge_explorador_aprimorado', nome:'Alforje de Explorador Aprimorado', tipo:'itemMagico', loja:'mercado', preco:500, item_slot:'item', slot:'magico', icon:'assets/itens/alforje1.png', effect:'bagslots', value:4, descricao:'Equipado, aumenta em 4 espaços a capacidade da mochila e oferece 2 bolsos para arremessáveis, frascos de efeito, poções e venenos, cada um com capacidade para até 4 unidades iguais. O conteúdo permanece guardado ao desequipá-lo.', permitidoPara:['todos'] },
    alforge_explorador_superior: { id:'alforge_explorador_superior', nome:'Alforje de Explorador Superior', tipo:'itemMagico', loja:'mercado', preco:800, item_slot:'item', slot:'magico', icon:'assets/itens/alforje1.png', effect:'bagslots', value:6, descricao:'Equipado, aumenta em 6 espaços a capacidade da mochila e oferece 3 bolsos para arremessáveis, frascos de efeito, poções e venenos, cada um com capacidade para até 4 unidades iguais. O conteúdo permanece guardado ao desequipá-lo.', permitidoPara:['todos'] },
    maravilha_aventureiro_menor: { id:'maravilha_aventureiro_menor', nome:'Maravilha do Aventureiro Menor Simples', tipo:'itemMagico', loja:'mercado', preco:2500, item_slot:'item', slot:'magico', icon:'assets/itens/maravilha_do_aventureiro.png', effect:'bagslots', value:9, quiver_slots_capacity:1, descricao:'Equipado, aumenta em 9 espaços a capacidade da mochila, oferece 4 bolsos para até 4 unidades iguais cada e 1 slot de aljava para até 40 flechas ou virotes. Os conteúdos permanecem guardados ao desequipá-lo.', permitidoPara:['todos'] },
    maravilha_aventureiro_maior: { id:'maravilha_aventureiro_maior', nome:'Maravilha do Aventureiro Maior', tipo:'itemMagico', loja:'mercado', preco:6000, item_slot:'item', slot:'magico', icon:'assets/itens/maravilha_do_aventureiro.png', effect:'bagslots', value:12, quiver_slots_capacity:2, descricao:'Equipado, aumenta em 12 espaços a capacidade da mochila, oferece 4 bolsos para até 8 unidades iguais cada e 2 slots de aljava para até 40 flechas ou virotes cada. Os conteúdos permanecem guardados ao desequipá-lo.', permitidoPara:['todos'] },
    cinto_com_bolsos:  { id:'cinto_com_bolsos', nome:'Cinto com Bolsos', tipo:'itemMagico', loja:'mercado', preco:120, item_slot:'item', slot:'magico', icon:'assets/itens/cinto_e_bolsos.png', descricao:'Equipado, oferece 2 bolsos para arremessáveis, frascos de efeito, poções, venenos, rações, água engarrafada, cervejas e bebidas selecionadas. Cada bolso guarda até 4 unidades iguais. Os itens permanecem no cinto ao desequipar e ficam inacessíveis até equipá-lo novamente.', permitidoPara:['todos'] },
    bota_alada:        { id:'bota_alada',        nome:'Bota Alada',                 tipo:'itemMagico', loja:'mercado', preco:0, item_slot:'boots', kind:'boots', effect:'voo', descricao:'Enquanto equipada, permite Voo por tempo indeterminado, com altura máxima 10.', permitidoPara:['todos'] },

    // ── MERCADO — Venenos (consumíveis aplicados na arma) ──
    // 1 slot de inventário cada. Usar = unta a arma equipada (ação bônus); o
    // próximo golpe certeiro transfere o veneno ao alvo (save Fortitude p/ resistir).
    veneno_aranha_sombria: {
      id:'veneno_aranha_sombria', nome:'Veneno da Aranha Sombria', tipo:'veneno', loja:'mercado', preco:8, icone:'🕷️',
      permitidoPara:['todos'],
      efeito:{ atributo:'forca', valor:'1d4', operacao:'reduzir', duracao:'1d6', save:'fortitude', dificuldade:10, anula:true },
      descricao:'Reduz 1d4 de Força por 1d6 rodadas. Fortitude dif. 10 anula.'
    },
    veneno_escorpiao_pedra: {
      id:'veneno_escorpiao_pedra', nome:'Veneno do Escorpião Pedra', tipo:'veneno', loja:'mercado', preco:12, icone:'🦂',
      permitidoPara:['todos'],
      efeito:{ atributo:['ataque','movimento'], valor:[-1,-1], operacao:'penalidade', duracao:'1d6', save:'fortitude', dificuldade:11, anula:true },
      descricao:'-1 em ataques e -1 quadrado de movimento por 1d6 rodadas. Fortitude dif. 11 anula.'
    },
    veneno_cobra_cuspidora: {
      id:'veneno_cobra_cuspidora', nome:'Veneno de Cobra Cuspidora', tipo:'veneno', loja:'mercado', preco:16, icone:'🐍',
      permitidoPara:['todos'],
      efeito:{ atributo:'constituicao', valor:'1d4', operacao:'reduzir', duracao:'1d6', save:'fortitude', dificuldade:10, anula:true, recalcularHP:true },
      descricao:'-1d4 de Constituição por 1d6 rodadas. Recalcula HP. Fortitude dif. 10 anula.'
    },
    veneno_basilisco: {
      id:'veneno_basilisco', nome:'Peçonha do Basilisco', tipo:'veneno', loja:'mercado', preco:20, icone:'🦎',
      permitidoPara:['todos'],
      efeito:{ atributo:'petrificado', valor:1, operacao:'status', duracao:1, duracaoFalha:'1d4', atributoFalha:'movimento', valorFalha:-1, save:'fortitude', dificuldade:12, anula:false },
      descricao:'Petrifica por 1 rodada (Fort. dif. 12). Falha parcial: -1 movimento por 1d4 rodadas.'
    },
    veneno_polvo_abissal: {
      id:'veneno_polvo_abissal', nome:'Tinta do Polvo Abissal', tipo:'veneno', loja:'mercado', preco:15, icone:'🐙',
      permitidoPara:['todos'],
      efeito:{ atributo:'cego', valor:'1d4', operacao:'status', penalidadeAtaque:-4, bloqueiaDistancia:true, duracaoFalha:'1d4', penalidadeFalha:-2, atributoFalha:'percepcao', save:'fortitude', dificuldade:11, anula:false },
      descricao:'Falha em Fortitude CD 11: cego por 1d4 rodadas, visão 1 quadrado, -5 percepção, -4 em ataques e sem ataques à distância. Sucesso: -2 percepção por 1d4 rodadas.'
    },
    veneno_fungo_acre: {
      id:'veneno_fungo_acre', nome:'Fungo Acre', tipo:'veneno', loja:'mercado', preco:10, icone:'🍄',
      permitidoPara:['todos'],
      efeito:{ operacao:'dano', dano:1, duracao:'1d4', save:'fortitude', dificuldade:10, anula:true, saveAplicacao:true },
      descricao:'Fortitude CD 10 anula. Se falhar, sofre 1 ponto de dano por rodada durante 1d4 rodadas.'
    },
    veneno_dor_escarlate: {
      id:'veneno_dor_escarlate', nome:'Dor Escarlate', tipo:'veneno', loja:'mercado', preco:20, icone:'🩸',
      permitidoPara:['todos'],
      efeito:{ operacao:'dano', dano:1, duracao:'1d6', save:'fortitude', dificuldade:12, anula:true, saveAplicacao:true },
      descricao:'Fortitude CD 12 anula. Se falhar, sofre 1 ponto de dano por rodada durante 1d6 rodadas.'
    },
    veneno_ardonia_negra: {
      id:'veneno_ardonia_negra', nome:'Ardonia Negra', tipo:'veneno', loja:'mercado', preco:50, icone:'🕷️',
      permitidoPara:['todos'],
      efeito:{ operacao:'dano', dano:1, duracao:'2d4', save:'fortitude', dificuldade:14, anula:true, saveAplicacao:true },
      descricao:'Fortitude CD 14 anula. Se falhar, sofre 1 ponto de dano por rodada durante 2d4 rodadas.'
    },
    veneno_agonia_sufocante: {
      id:'veneno_agonia_sufocante', nome:'Agonia Sufocante', tipo:'veneno', loja:'mercado', preco:40, icone:'💀',
      permitidoPara:['todos'],
      efeito:{ operacao:'dano', dano:'1d4', duracao:'1d4', save:'fortitude', dificuldade:14 },
      descricao:'LENDÁRIO. Untado na arma: 1d4 de dano por rodada por até 1d4 rodadas. A cada rodada, Fortitude CD 14 neutraliza o veneno.'
    },

    // ── MERCADO — Arremessáveis de fogo (consumíveis de bolsa; ver ARREMESSAVEIS no server) ──
    // Usados por clique direito → mira de alvo/área → throw_item.
    agua_benta: {
      id: 'agua_benta', nome: 'Água Benta', emoji: '💧✝️',
      tipo: 'consumivel', slot: 'bag', arremessavel: true, alcance: 4, dano:'2d6', tipoDano:'sagrado',
      duracao: 2, permitidoPara:['todos'],
      descricao: 'Arremesse (4 quad., ataque por DES). Causa 2d6 de dano sagrado e cria uma zona sagrada por 2 rodadas.',
    },
    frasco_oleo: {
      id: 'frasco_oleo', nome: 'Frasco de Óleo Incendiário', emoji: '🔥',
      tipo: 'consumivel', slot: 'bag', arremessavel: true, alvo: 'area',
      alcance: 4, areaRaio: 0, dano:'1d6', tipoDano:'fogo',
      duracao: '1d4', permitidoPara:['todos'],
      descricao: 'Atinge somente a casa escolhida (alcance 4). Causa 1d6 de fogo e ' +
                 'incendeia o piche a partir dessa casa. Quem for atingido pega fogo por ' +
                 '1d4 rodadas; apaga com Água ou ação.',
    },
    fogo_grego: {
      id: 'fogo_grego', nome: 'Fogo Grego', emoji: '🟢',
      tipo: 'consumivel', slot: 'bag', arremessavel: true, alcance: 4, dano:'2d6', tipoDano:'fogo',
      duracao: '1d4', permitidoPara:['todos'],
      descricao: 'Arremesse (4 quad., ataque por DES). 2d6 de fogo e o alvo pega ' +
                 'fogo (1/rodada por 1d4 rodadas). Só a ação apaga — água não funciona.',
    },
    // ── MERCADO — Arremessáveis de ÁREA (Sub-projeto B; ver ARREMESSAVEIS no server) ──
    // Miram uma CASA (não um monstro): alcance vermelho + prévia de área verde.
    bomba_incendiaria: {
      id: 'bomba_incendiaria', nome: 'Bomba Incendiária', emoji: '💣',
      tipo: 'consumivel', slot: 'bag', arremessavel: true, alvo: 'area',
      alcance: 4, areaRaio: 1, dano:'2d6', tipoDano:'fogo', saveTipo:'reflexos', saveCD:12,
      duracao: '1d4', permitidoPara:['todos'],
      descricao: 'Área (raio 1, alcance 4). 2d6 de fogo, Reflexos CD 12 (metade). ' +
                 'Todos os atingidos pegam fogo. ACERTA ALIADOS — cuidado com o posicionamento.',
    },
    granada: {
      id: 'granada', nome: 'Granada Explosiva', emoji: '💣',
      tipo: 'consumivel', slot: 'bag', arremessavel: true, alvo: 'area',
      alcance: 4, areaRaio: 1, dano:'2d6', tipoDano:'explosao', saveTipo:'reflexos', saveCD:12,
      permitidoPara:['todos'],
      descricao: 'Área (raio 1, alcance 4). 2d6 de explosão, Reflexos CD 12 (metade). ' +
                 'ACERTA ALIADOS.',
    },
    granada_superior: {
      id: 'granada_superior', nome: 'Granada Superior', emoji: '💥',
      tipo: 'consumivel', slot: 'bag', arremessavel: true, alvo: 'area',
      alcance: 4, areaRaio: 1, dano:'3d6', tipoDano:'explosao', saveTipo:'reflexos', saveCD:15,
      permitidoPara:['todos'],
      descricao: 'Área (raio 1, alcance 4). 3d6 de explosão, Reflexos CD 15 (metade). ' +
                 'ACERTA ALIADOS.',
    },
    bomba_fumaca: {
      id: 'bomba_fumaca', nome: 'Bomba de Fumaça', emoji: '💨',
      tipo: 'consumivel', slot: 'bag', arremessavel: true, alvo: 'area',
      alcance: 4, areaRaio: 1, duracao: 2, permitidoPara:['todos'],
      descricao: 'Área (raio 1, alcance 4). Cria escuridão por 2 rodadas — bloqueia ' +
                 'a visão e cobre o recuo. Sem dano.',
    },
    bomba_flash: {
      id: 'bomba_flash', nome: 'Bomba de Flash', emoji: '✨',
      icon: 'assets/itens/bomba_flash.png',
      tipo: 'consumivel', slot: 'bag', arremessavel: true, alvo: 'ataque_alvo',
      alcance: 5, permitidoPara:['todos'],
      descricao: 'Arremesso de alvo único (alcance 5, ataque por DES). Ao acertar, ' +
        'o próximo ataque do alvo sofre −2 e desvantagem.',
    },
    frasco_piche: {
      id: 'frasco_piche', nome: 'Frasco de Piche', emoji: '🛢️',
      icon: 'assets/itens/frasco_piche.png',
      tipo: 'consumivel', slot: 'bag', arremessavel: true, alvo: 'area',
      alcance: 4, areaRaio: 1, duracao: 4, permitidoPara:['todos'],
      descricao: 'Área (raio 1, alcance 4). Espalha piche em 3×3 casas por 4 rodadas; ' +
                 'atravessar custa 2 pontos de movimento e o chão fica INFLAMÁVEL. Sem dano.',
    },
    // ── MERCADO — Arremessáveis de ÁCIDO (Sub-projeto C; ver ARREMESSAVEIS no server) ──
    frasco_acido: {
      id: 'frasco_acido', nome: 'Frasco de Ácido', emoji: '🧪',
      tipo: 'consumivel', slot: 'bag', arremessavel: true, alcance: 4, dano:'1d6', tipoDano:'acido',
      permitidoPara:['todos'],
      descricao: 'Arremesse (4 quad., ataque por DES). 1d6 de ácido + metade na ' +
                 'rodada seguinte. Corrói a defesa do alvo (−1 CA por acerto).',
    },
    vidro_acido_grande: {
      id: 'vidro_acido_grande', nome: 'Vidro de Ácido Grande', emoji: '🫙',
      tipo: 'consumivel', slot: 'bag', arremessavel: true, alcance: 4, dano:'2d6', tipoDano:'acido',
      permitidoPara:['todos'],
      descricao: 'Arremesse (4 quad., ataque por DES). 2d6 de ácido + metade na ' +
                 'rodada seguinte. Corrói a defesa do alvo (−2 CA por acerto).',
    },
    // ── MERCADO — Arremessáveis TÁTICOS (Sub-projeto D; ver ARREMESSAVEIS no server) ──
    cola_alquimica: {
      id: 'cola_alquimica', nome: 'Cola Alquímica', emoji: '🍯',
      tipo: 'consumivel', slot: 'bag', arremessavel: true, alcance: 4, saveTipo:'reflexos', saveCD:15,
      duracao: 2, permitidoPara:['todos'],
      descricao: 'Arremesse (4 quad., ataque por DES). O alvo testa Reflexos CD 15; ' +
                 'se falhar, perde todo o movimento por 2 rodadas.',
    },
    cola_alquimica_superior: {
      id: 'cola_alquimica_superior', nome: 'Cola Alquímica Superior', emoji: '🍯',
      icon: 'assets/itens/cola_alquimica.png', tipo: 'consumivel', loja: 'mercado', preco: 30,
      slot: 'bag', item_slot: 'bag', effect: 'throwable', value: 0,
      arremessavel: true, alcance: 4, saveTipo: 'reflexos', saveCD: 18,
      duracao: 2, permitidoPara: ['todos'],
      descricao: 'Arremesse (4 quad., ataque por DES). O alvo testa Reflexos CD 18; ' +
                 'se falhar, perde todo o movimento por 2 rodadas.',
    },
    rede_arremesso: {
      id: 'rede_arremesso', nome: 'Rede', emoji: '🕸️',
      tipo: 'consumivel', slot: 'bag', arremessavel: true, alcance: 4, saveTipo:'fortitude', saveCD:12,
      permitidoPara:['todos'],
      descricao: 'Arremesse (4 quad., ataque por DES). O alvo fica preso; para ' +
                 'escapar gasta o turno num teste de Fortitude CD 12.',
    },
    rede_corrosiva: {
      id: 'rede_corrosiva', nome: 'Rede Corrosiva', emoji: '🧪',
      icon: 'assets/itens magicos/rede_corrosiva.png', tipo: 'consumivel', loja: 'mercado', preco: 100,
      slot: 'bag', arremessavel: true, alcance: 4, saveTipo: 'fortitude', saveCD: 13,
      permitidoPara: ['todos'],
      descricao: 'Arremesso de alcance 4, ataque por DES. Ao acertar, prende o alvo. No início de cada turno, Fortitude CD 13: sucesso encerra o efeito e permite agir; falha consome o turno, causa 1 de dano ácido e corrói um equipamento na ordem armadura, escudo, cabeça, arma e botas. Após destruir todos os equipamentos, cada falha reduz a CA em 1 (mínimo 5). Consumível.',
    },
  };

  // ── Portas: conjuntos abertas/fechadas a partir das salas ──────────────────
  // Cada sala traz `doors` (tiles DOOR) e `locked`. Uma porta é abierta só
  // quando a sala está destrancada; se uma porta serve duas salas e qualquer
  // uma segue trancada, a porta conta como FECHADA.
  function doorSets(state) {
    const open = new Set(), closed = new Set();
    const rooms = state && state.rooms ? state.rooms : [];
    const locked = new Set();
    const tiles = state && state.tiles ? state.tiles : [];
    for (let y = 0; y < tiles.length; y++) for (let x = 0; x < tiles[y].length; x++) {
      if (tiles[y][x] === 2) closed.add(`${x},${y}`);
    }
    for (const r of rooms) {
      const roomLocked = !!r.locked;
      for (const d of (r.doors || [])) {
        const k = `${d[0]},${d[1]}`;
        if (roomLocked) locked.add(k); else open.add(k);
      }
    }
    for (const k of open) if (!locked.has(k)) closed.delete(k);
    for (const k of locked) { closed.add(k); open.delete(k); }
    for (const d of ((state && state.opened_doors) || [])) {
      const k = `${d[0]},${d[1]}`;
      if (!locked.has(k)) { closed.delete(k); open.add(k); }
    }
    // Uma porta configurada com condição continua fisicamente fechada até
    // ser aberta, mesmo quando a sala foi salva como destrancada. O servidor
    // envia o estado de satisfação para impedir bypass no pathfinding cliente.
    for (const [k, condition] of Object.entries((state && state.door_conditions) || {})) {
      if (!condition || !condition.opened) { closed.add(k); open.delete(k); }
    }
    const raisedGates = new Set(((state && state.portcullis_raised) || []).map(pos =>
      Array.isArray(pos) ? `${pos[0]},${pos[1]}` : String(pos)));
    for (const [key, style] of Object.entries((state && state.door_styles) || {})) {
      if (style !== 'portao_levadico') continue;
      const tiles = (state.portcullis_groups && state.portcullis_groups[key]) || [key.split(',').map(Number)];
      for (const tile of tiles) {
        const tileKey = Array.isArray(tile) ? `${tile[0]},${tile[1]}` : String(tile);
        if (raisedGates.has(key)) { closed.delete(tileKey); open.add(tileKey); }
        else { closed.add(tileKey); open.delete(tileKey); }
      }
    }
    return { open, closed };
  }

  function doorStyle(state, x, y) {
    return portcullisGroupAt(state, x, y) ? 'portao_levadico' : null;
  }

  function portcullisGroupAt(state, x, y) {
    const key = `${x},${y}`;
    const styles = (state && state.door_styles) || {};
    const groups = (state && state.portcullis_groups) || {};
    if (styles[key] === 'portao_levadico')
      return { anchor: key, tiles: groups[key] || [[x, y]] };
    for (const [anchor, tiles] of Object.entries(groups)) {
      if (styles[anchor] === 'portao_levadico'
          && Array.isArray(tiles) && tiles.some(p => Array.isArray(p) && p[0] === x && p[1] === y))
        return { anchor, tiles };
    }
    return null;
  }

  // Retorna os giros de 90° gravados pelo editor. O valor é relativo à
  // orientação inferida pelas paredes; null significa mapa antigo/procedural,
  // para que o renderer preserve seu fallback geométrico.
  function doorOrientation(state, x, y) {
    const key = `${x},${y}`;
    const top = state && state.door_orientations;
    if (top && Object.prototype.hasOwnProperty.call(top, key)) {
      const n = Number(top[key]);
      return Number.isFinite(n) ? ((Math.round(n) % 4) + 4) % 4 : null;
    }
    for (const room of (state && state.rooms) || []) {
      if (!(room.doors || []).some(d => d[0] === x && d[1] === y)) continue;
      const map = room.door_orientations;
      if (map && Object.prototype.hasOwnProperty.call(map, key)) {
        const n = Number(map[key]);
        return Number.isFinite(n) ? ((Math.round(n) % 4) + 4) % 4 : null;
      }
    }
    return null;
  }

  // Tile transponível por pathfinding: chão, ou porta de sala ABERTA.
  // Material sólido/opaco na casa (x,y), lido do game_state mais recente.
  function _matSolido(x, y) {
    const m = gameState && gameState.materiais;
    return !!(m && MATERIAIS_SOLIDOS.has(m[`${x},${y}`]));
  }
  function _matOpaco(x, y) {
    const m = gameState && gameState.materiais;
    return !!(m && MATERIAIS_OPACOS.has(m[`${x},${y}`]));
  }
  function _casaAbismo(x, y, moveCtx=null) {
    const state = moveCtx?.state || gameState;
    const materiais = moveCtx?.materiais || state?.materiais || {};
    return !_ponteEm(x, y, state) && materiais[`${x},${y}`] === 'ceu_abismo';
  }

  function _ponteTiles(state, ponte) {
    if (Array.isArray(ponte?.tiles)) return ponte.tiles
      .filter(p => Array.isArray(p) && p.length >= 2)
      .map(p => [Number(p[0]), Number(p[1])]);
    const inicio = ponte?.inicio || ponte?.start;
    const fim = ponte?.fim || ponte?.end;
    const largura = Math.max(1, Math.min(3, Number(ponte?.largura ?? ponte?.width ?? 1) | 0));
    if (!Array.isArray(inicio) || !Array.isArray(fim) || inicio.length < 2 || fim.length < 2) return [];
    const out = [];
    if (inicio[1] === fim[1] && inicio[0] !== fim[0]) {
      const x0 = Math.min(inicio[0], fim[0]), x1 = Math.max(inicio[0], fim[0]);
      const y0 = inicio[1] - Math.floor(largura / 2);
      for (let y = y0; y < y0 + largura; y++) for (let x = x0; x <= x1; x++) out.push([x, y]);
    } else if (inicio[0] === fim[0] && inicio[1] !== fim[1]) {
      const y0 = Math.min(inicio[1], fim[1]), y1 = Math.max(inicio[1], fim[1]);
      const x0 = inicio[0] - Math.floor(largura / 2);
      for (let x = x0; x < x0 + largura; x++) for (let y = y0; y <= y1; y++) out.push([x, y]);
    }
    const buracos = new Set((ponte?.buracos || []).map(p => `${p[0]},${p[1]}`));
    return out.filter(([x, y]) => !buracos.has(`${x},${y}`));
  }
  function _ponteEm(x, y, state=gameState) {
    return (state?.pontes || []).some(p => _ponteTiles(state, p).some(([tx, ty]) => tx === x && ty === y));
  }
  // Decorações sólidas ocupam as casas do seu footprint e bloqueiam rota,
  // exatamente como o renderer e o servidor. Decorações pisáveis (chão,
  // fogueira etc.) continuam permitindo passagem.
  function _decorSolida(x, y) {
    return (gameState?.decorations || []).some(d => !d.pisavel &&
      decorTilesOf(d).some(([dx, dy]) => dx === x && dy === y));
  }

  // Espelha `_voo_sobre_objeto` do servidor: voando alto o bastante, o ator
  // fica por cima do objeto sólido (baixo conta como médio, alto como grande).
  function _vooSobreObjeto(actor, x, y) {
    if (!actor?.voo) return false;
    const alt = alturaDe(actor);
    if (alt <= 0) return false;
    const alto = (gameState?.decorations || []).some(d => !d.pisavel && d.alto &&
      decorTilesOf(d).some(([dx, dy]) => dx === x && dy === y));
    return alt >= alturaParaSobrepor(alto ? 'grande' : 'medio');
  }

  // Espelha ELEVACAO_TERRENO_MIN/MAX do server.py.
  const ELEVACAO_TERRENO_MIN = -1, ELEVACAO_TERRENO_MAX = 40;

  function _elevacaoTerreno(x, y, moveCtx=null) {
    const mapa = moveCtx?.elevacoes || gameState?.elevacoes || {};
    const estado = moveCtx?.state || gameState;
    const ponte = (estado?.pontes || []).find(p => _ponteTiles(estado, p).some(([tx, ty]) => tx === x && ty === y));
    if (ponte) {
      const altura = Number(ponte.altura ?? ponte.height);
      if (Number.isInteger(altura)) return Math.max(ELEVACAO_TERRENO_MIN, Math.min(ELEVACAO_TERRENO_MAX, altura));
    }
    const n = Number(mapa[`${x},${y}`]);
    return Number.isInteger(n)
      ? Math.max(ELEVACAO_TERRENO_MIN, Math.min(ELEVACAO_TERRENO_MAX, n)) : 0;
  }

  function _custoElevacao(moveCtx, fromX, fromY, x, y) {
    const actor = moveCtx?.actor || {};
    if (actor.voo && alturaDe(actor) > 0) return 0;
    const state = moveCtx?.state || gameState;
    const hatch = (state?.decorations || []).some(d => d?.special === 'sewer_hatch'
      && d.opened && decorTilesOf(d).some(([hx, hy]) => hx === x && hy === y));
    if (hatch && _ponteEm(fromX, fromY, state)
        && _elevacaoTerreno(fromX, fromY, moveCtx) > _elevacaoTerreno(x, y, moveCtx)) return 1;
    const diferenca = Math.abs(_elevacaoTerreno(x, y, moveCtx) -
      _elevacaoTerreno(fromX, fromY, moveCtx));
    return diferenca > 1 ? 9999 : diferenca;
  }

  // Espelho de `_queda_no_passo` do server.py. Existe para o azul não oferecer
  // casa que o servidor recusaria: o jogador clicaria e nada aconteceria, sem
  // explicação — pior que o defeito original. Movimento voluntário nunca cai,
  // salvo a entrada explícita por grade de esgoto aberta.
  function _quedaNoPasso(moveCtx, fromX, fromY, x, y) {
    const actor = moveCtx?.actor || {};
    if (actor.voo && alturaDe(actor) > 0) return false;
    const queda = _elevacaoTerreno(fromX, fromY, moveCtx)
                - _elevacaoTerreno(x, y, moveCtx);
    if (queda <= 0) return false;
    const estado = moveCtx?.state || gameState;
    const hatch = (estado?.decorations || []).some(d => d?.special === 'sewer_hatch'
      && d.opened && decorTilesOf(d).some(([hx, hy]) => hx === x && hy === y));
    if (hatch && _ponteEm(fromX, fromY, estado)) return false;
    // A ponte não tem rampa lateral: sair dela é queda mesmo com desnível 1.
    const saiuDaPonte = _ponteEm(fromX, fromY, estado) && !_ponteEm(x, y, estado);
    const modo = estado?.transicao_altura || 'rampa';
    if (modo === 'rampa' && queda <= 1 && !saiuDaPonte) return false;
    return true;
  }

  function _walkable(tiles, x, y, openDoors, occupied, moveCtx=null, fromX=null, fromY=null) {
    const t = tiles[y]?.[x];
    const illusion = (gameState?.secret_passages || []).some(p => p.type === 'illusion' && p.pos[0] === x && p.pos[1] === y);
    const vooLivre = !!(moveCtx?.actor?.voo && moveCtx.actor.ignora_obstaculos_voo);
    const onFloor = vooLivre ? t !== undefined
      : _ponteEm(x, y) || t === TILE_FLOOR || (t === TILE_DOOR && openDoors.has(`${x},${y}`)) || illusion;
    if (!onFloor) return false;
    const state = moveCtx?.state || gameState;
    let actor = moveCtx?.actor;
    if (actor?.owner) actor = state?.players?.find(p => p.id === actor.owner);
    const vooNoAr = !!(actor?.voo && alturaDe(actor) > 0);
    if (!vooNoAr && _casaAbismo(x, y, moveCtx)) return false;
    // Só herói tem classe: o refém do exercício (ator `{}`, sem class_id) vive na
    // sala exclusiva e antes era barrado em toda casa dela (o clique não achava
    // caminho e nada ia ao servidor). A trava dele é do servidor (room_id).
    if (actor?.class_id && (state?.rooms || []).some(r => r.allowed_class && r.allowed_class !== actor.class_id
        && ((x >= r.x && x < r.x + r.w && y >= r.y && y < r.y + r.h)
            || (r.doors || []).some(d => d[0] === x && d[1] === y)))) return false;
    if (fromX != null && fromY != null
        && (_custoElevacao(moveCtx, fromX, fromY, x, y) > 1
            || _quedaNoPasso(moveCtx, fromX, fromY, x, y))) return false;
    if (!vooLivre && !_ponteEm(x, y) && _matSolido(x, y)) return false;   // entulho sob ponte não bloqueia a superfície
    if (!vooLivre && _decorSolida(x, y) && !_vooSobreObjeto(moveCtx?.actor, x, y))
      return false; // objeto sólido: contorna pelo menor caminho (ou voa por cima)
    // Casa ocupada por outra entidade viva é intransponível (espelha o servidor).
    return !(occupied && occupied.has(`${x},${y}`));
  }

  // ── Prévia de quem a área atinge (spec 2026-11-26) ──────────────────────────
  // Quem cada efeito de área atinge NO SERVIDOR: 'todos' (aliados também) ou
  // 'aliados' (só beneficia o grupo). Efeito fora da tabela não marca ninguém
  // (terreno, escuridão, silêncio). tools/test_previa_area_atingidos.py roda cada
  // efeito no servidor e confere esta tabela: mudou um executor, mude aqui.
  const AREA_ALCANCE = {
    bola_fogo: 'todos', sono: 'todos', medo: 'todos', amaldicoar: 'todos', definhar: 'todos',
    ira_rocha_ardente: 'todos', jato_ar: 'todos', lentidao: 'todos', relampago: 'todos',
    prisao_chamas: 'todos', tempestade_ciclones: 'todos',
    abencoar: 'aliados',
    granada: 'todos', granada_superior: 'todos', bomba_incendiaria: 'todos', frasco_oleo: 'todos',
  };

  // Criaturas dentro de `casas` (Set ou lista de "x,y") que o efeito atinge.
  // `visivel(x,y)` (opcional) filtra monstros que o jogador não enxerga.
  // Devolve { alcance, inimigos:[{id,nome,tiles}], aliados:[...], beneficiados:[...] }.
  function monstroOcultoParaHeroi(state, monstro, heroiId) {
    const oculto = monstro?.invisivel_sombras || monstro?.invisivel_magico
      || monstro?.oculto_vela || monstro?.oculto_item;
    return !!(oculto && !monstro.revealed_by_arcane_vigilance
      && !state?.visao_do_oculto?.[heroiId]?.includes(monstro.id));
  }

  function atingidosNaArea(state, casas, efeitoId, euId, visivel) {
    const alcance = AREA_ALCANCE[efeitoId] || null;
    const out = { alcance, inimigos: [], aliados: [], beneficiados: [] };
    if (!state || !alcance || !casas) return out;
    const dentro = casas instanceof Set ? casas : new Set(casas);
    if (!dentro.size) return out;
    const toca = (tiles) => tiles.some(t => dentro.has(`${t[0]},${t[1]}`));
    const grupo = [];
    for (const p of (state.players || [])) {
      if (p && p.alive && Array.isArray(p.pos) && p.pos[0] >= 0 && !p.fora_masmorra && toca([p.pos]))
        grupo.push({ id: p.id, nome: p.name, tiles: [p.pos] });
      for (const a of ((p && p.animados) || [])) {
        if (a && (a.vida_atual ?? 1) > 0 && Array.isArray(a.pos) && toca([a.pos]))
          grupo.push({ id: a.id, nome: a.nome || a.name || '', tiles: [a.pos] });
      }
    }
    for (const pr of (state.prisoners || [])) {
      if (pr && pr.freed && !pr.salvo && Array.isArray(pr.pos) && toca([pr.pos]))
        grupo.push({ id: pr.id, nome: pr.nome || pr.name || '', tiles: [pr.pos] });
    }
    if (alcance === 'aliados') { out.beneficiados = grupo; return out; }
    out.aliados = grupo;
    for (const m of (state.monsters || [])) {
      if (!m || !(m.hp > 0) || !Array.isArray(m.pos) || monstroOcultoParaHeroi(state, m, euId)) continue;
      const tiles = monsterTiles(m).filter(t => !visivel || visivel(t[0], t[1]));
      if (toca(tiles)) out.inimigos.push({ id: m.id, nome: m.name, tiles: monsterTiles(m) });
    }
    return out;
  }

  // Casas ocupadas por um monstro. Os orientados legados 2×1 continuam em linha;
  // os retangulares usam comprimento para trás e largura perpendicular ao facing.
  function monsterTiles(m) {
    const [mx, my] = m.pos;
    if (m.oriented) {
      const f = m.facing || [-1, 0];
      const [w, h] = m.size || [2, 1];
      const [width, length] = h === 1 ? [1, w] : [w, h];
      const [px, py] = [-f[1], f[0]], out = [];
      for (let depth=0; depth<length; depth++)
        for (let lane=0; lane<width; lane++) out.push([mx - f[0]*depth + px*lane, my - f[1]*depth + py*lane]);
      return out;
    }
    const [w, h] = m.size || [1, 1];
    const out = [];
    for (let dx = 0; dx < w; dx++)
      for (let dy = 0; dy < h; dy++) out.push([mx + dx, my + dy]);
    return out;
  }

  const ALTURA_POR_QUADRADO_ALCANCE = 2;
  const ALTURA_OLHO_NIVEIS = 1;   // espelho do server.py
  // Espelha ALTURA_SOBREPOR_POR_PORTE do servidor: altura (em pontos) acima de
  // quem está embaixo para voar por cima dele. Herói/porte ausente = médio.
  const ALTURA_SOBREPOR_POR_PORTE = {
    minusculo: 1 * ALTURA_POR_QUADRADO_ALCANCE,
    pequeno:   1 * ALTURA_POR_QUADRADO_ALCANCE,
    medio:     1 * ALTURA_POR_QUADRADO_ALCANCE,
    grande:    2 * ALTURA_POR_QUADRADO_ALCANCE,
    enorme:    3 * ALTURA_POR_QUADRADO_ALCANCE,
  };
  function alturaParaSobrepor(porte) {
    return ALTURA_SOBREPOR_POR_PORTE[porte] ?? ALTURA_SOBREPOR_POR_PORTE.medio;
  }
  function _podeCompartilharCasaVoando(a, b) {
    if (!a || !b) return false;
    const alturaA = alturaDe(a), alturaB = alturaDe(b);
    return (!!a.voo && alturaA > 0 && alturaA - alturaB >= alturaParaSobrepor(b.porte))
      || (!!b.voo && alturaB > 0 && alturaB - alturaA >= alturaParaSobrepor(a.porte));
  }

  // Casas de entidades vivas que realmente bloqueiam este ator. Voando alto o
  // bastante sobre o porte de quem está embaixo, divide o tile com ele.
  // Com "atravessar aliados" ligado pelo anfitrião, as casas de heróis, servos
  // e do prisioneiro liberto saem do conjunto (o caminho passa por elas) e vão
  // para `occ.aliados`: dá para cruzá-las, nunca terminar nelas.
  function atravessaInimigos(actor) {
    return !!(actor && actor.owner && (actor.special_abilities || [])
      .some(ab => ab.id === 'corpo_energetico' || ab.id === 'velocidade_vento'));
  }
  function alterarAlturaServo(animadoId, delta) {
    send({ type: 'alterar_altura', animado_id: animadoId, delta: Number(delta) });
  }
  function _occupiedSet(exX, exY, actor=null) {
    const occ = new Set();
    occ.aliados = new Set();
    const atravessar = gameState?.atravessar_aliados === true;
    const ocupaAliado = (x, y) => (atravessar ? occ.aliados : occ).add(`${x},${y}`);
    for (const m of (gameState.monsters || [])) {
      if (!m || m.hp <= 0) continue;
      if (actor?.cavalo_montado_id && String(m.id) === String(actor.cavalo_montado_id)
          && String(m.cavaleiro_id) === String(actor.id)) continue;
      if (_podeCompartilharCasaVoando(actor, m)) continue;
      // Servo com Corpo Energético / Velocidade do Vento passa por inimigos, sem parar.
      const passa = atravessaInimigos(actor);
      for (const [tx, ty] of monsterTiles(m)) (passa ? occ.aliados : occ).add(`${tx},${ty}`);
    }
    for (const p of (gameState.players || [])) {
      if (!p || p.alive === false) continue;
      const isActor = p === actor || (p.id && actor?.id && p.id === actor.id)
        || (!actor?.id && p.pos[0] === exX && p.pos[1] === exY);
      if (!isActor && !_podeCompartilharCasaVoando(actor, p))
        ocupaAliado(p.pos[0], p.pos[1]);
      for (const a of (p.animados || [])) {
        if (a && (a.vida_atual ?? 1) > 0 && !_podeCompartilharCasaVoando(actor, a))
          ocupaAliado(a.pos[0], a.pos[1]);
      }
    }
    // Cada refém também ocupa a casa; só o liberto é aliado atravessável.
    for (const pr of refensNoMapa(gameState)) {
      if (pr === actor || (actor?.id != null && pr.id === actor.id)) continue;
      if (pr.freed) ocupaAliado(pr.pos[0], pr.pos[1]);
      else occ.add(`${pr.pos[0]},${pr.pos[1]}`);
    }
    return occ;
  }

  // ── Linha de visão (espelha _tem_linha_de_visao do servidor) ───────────────
  // Supercover de Bresenham: paredes E portas fechadas barram ataques/magias à
  // distância. Os extremos (origem/alvo) não bloqueiam. Usado para impedir mira
  // através de paredes no cliente (o servidor já recusa, isto evita oferecer).
  function _losBlocks(tiles, closed, x, y, state, vooLivre=false, ignorarObjetos=false) {
    if (y < 0 || x < 0 || y >= tiles.length || x >= tiles[0].length) return true;
    const key = `${x},${y}`;
    // Espelha `ignorar_objetos` de `_tem_linha_de_visao` (servidor): só parede
    // e porta fechada contam; decorações e materiais opacos são ignorados.
    if (ignorarObjetos && !vooLivre)
      return !_ponteEm(x, y, state) && (tiles[y][x] === TILE_WALL || closed.has(key));
    const decoracoes = (state?.decorations || []);
    // Só o objeto ALTO tapa a visão (espelho de `_tem_linha_de_visao`). O baixo
    // e sólido (barril, mesa, baú…) barra o passo, mas se vê e se atira por
    // cima — e dá meia cobertura a quem está atrás (`coberturaBaixa`).
    const alto = decoracoes.some(d => d.alto && decorTilesOf(d).some(([dx, dy]) => dx === x && dy === y));
    const materialOpaco = MATERIAIS_OPACOS.has(state?.materiais?.[key]);
    if (vooLivre) return alto || materialOpaco;
    return (!_ponteEm(x, y, state) && (tiles[y][x] === TILE_WALL || closed.has(key) || alto || materialOpaco));
  }
  // ── Cura do Clérigo mirada no tabuleiro ─────────────────────
  // Nível do alcance = fome extra (0: 1 casa, 1: 4 casas, 2: 7 casas), como em handle_cura.
  // Espelho de `_custo_fome_sede_efetivo` (server.py): Corpo Exausto, Grande Encore, Corpo Pesado e Encore Menor.
  function custoEfetivo(state, me, fome, sede) {
    const rodada = Number(state?.round ?? 0);
    if ((fome || sede) && (me.maldicoes || []).some(m => (m?.id || m) === 'corpo_exausto')) { fome += 1; sede += 1; }
    if (Number(me.grande_encore_ate ?? -1) >= rodada) return { fome: 0, sede: 0 };
    if (Number(me.maldicao_corpo_pesado_rodadas || 0) > 0 && (fome || sede)) { fome *= 2; sede *= 2; }
    if (Number(me.encore_menor_ate ?? -1) >= rodada) return { fome: Math.max(0, fome - 1), sede: Math.max(0, sede - 1) };
    return { fome, sede };
  }

  function custoCura(state, me, dados, nivel) {
    return custoEfetivo(state, me, nivel, dados);
  }

  const _alturaDe = e => Math.max(0, Math.min(10, Math.trunc(Number(e?.altura) || 0)));
  const _distancia = (a, b) => Math.max(Math.abs(a[0] - b[0]), Math.abs(a[1] - b[1]));

  // Alvos de uma habilidade de contato (Imposição, Purificação, Ressurreição): mesma regra de `_no_raio`
  // no servidor (distância com o custo do desnível, SEM linha de visão).
  function planoAliado(state, me, { raio = 1, semSelf = false, mortos = false, refens = false, semAprendizes = false, soHerois = false } = {}) {
    const res = { casas: [], alvos: [] };
    if (!state?.tiles || !me?.pos) return res;
    const semLimite = !Number.isFinite(raio);   // qualquer distância: só as casas dos alvos são pintadas
    const alcanca = (pos, altura) => semLimite ||
      _distancia(pos, me.pos) <= raio - (custoVerticalTerreno(me.pos, _alturaDe(me), pos, altura, state) || 0);
    const casas = new Set();
    for (let y = me.pos[1] - raio; !semLimite && y <= me.pos[1] + raio; y++) {
      for (let x = me.pos[0] - raio; x <= me.pos[0] + raio; x++) {
        const casa = state.tiles[y]?.[x];
        if (casa === undefined || casa === 0) continue;
        if (semSelf && x === me.pos[0] && y === me.pos[1]) continue;
        if (alcanca([x, y], 0)) casas.add(`${x},${y}`);
      }
    }
    const candidatos = (state.players || []).filter(a => a && (mortos ? a.alive === false : a.alive)
      && !(semAprendizes && a.training_ally)
      && !(soHerois && !(a.class_id && !a.is_master && !a.test_hero && !a.training_ally)));
    if (refens) candidatos.push(...refensNoMapa(state).filter(pr => pr.freed && pr.alive !== false));
    for (const a of candidatos) {
      if (!a.pos || a.pos[0] < 0) continue;
      if ((semSelf || mortos) && a.id === me.id) continue;
      if (!alcanca(a.pos, _alturaDe(a))) continue;
      const casa = `${a.pos[0]},${a.pos[1]}`;
      casas.add(casa);
      res.alvos.push({ id: a.id, name: a.name, emoji: a.emoji, hp: a.hp, max_hp: a.max_hp, casa });
    }
    res.casas = [...casas];
    return res;
  }

  // Inimigos ao alcance (Provocação e técnicas). Como no servidor, a distância vai até a casa de referência
  // (`pos`) da criatura, sem linha de visão; `visivel` é o filtro do que o jogador pode ver. `altura: false`
  // para quem o servidor mede sem o desnível (Pressão Constante).
  // Vínculos da Dor ainda válidos (espelho de `_vinculos_malditos_dor_ativos`).
  function vinculosAtivos(state, me) {
    const rodada = Number(state?.round || 0);
    return (me?.vinculos_malditos_dor || []).filter(v => Number(v.expira_em || 0) > rodada
      && (state.monsters || []).some(m => m.id === v.target_id && m.hp > 0)).slice(0, 4);
  }

  function planoInimigo(state, me, { raio = 3, visivel = () => true, altura = true, semProvocados = false,
                                     los = false, semLigados = false } = {}) {
    const res = { casas: [], alvos: [] };
    if (!state?.tiles || !me?.pos) return res;
    if (Number.isFinite(raio)) res.casas = planoAliado(state, { ...me, id: null }, { raio, semSelf: true }).casas;
    const vinculos = semLigados ? vinculosAtivos(state, me) : [];
    if (vinculos.length >= 4) return res;   // teto do servidor
    const ligados = new Set(vinculos.map(v => v.target_id));
    for (const m of state.monsters || []) {
      if (!m || !(m.hp > 0) || !m.pos || m.fosso_oculto || ligados.has(m.id)) continue;
      if (los && !hasLineOfSight(state, me.pos[0], me.pos[1], m.pos[0], m.pos[1])) continue;
      if (semProvocados && m.provocado && (m.provocado_turnos || 0) > 0) continue;
      const custo = altura ? (custoVerticalTerreno(me.pos, _alturaDe(me), m.pos, _alturaDe(m), state) || 0) : 0;
      if (_distancia(m.pos, me.pos) > raio - custo || !visivel(m)) continue;
      const corpo = monsterTiles(m).map(([x, y]) => `${x},${y}`);
      res.alvos.push({ id: m.id, name: m.name, emoji: m.emoji, hp: m.hp, max_hp: m.max_hp,
        casa: `${m.pos[0]},${m.pos[1]}`, corpo });
    }
    return res;
  }

  // O que a Purificação pode tirar de `alvo`, com o custo real de cada tipo (espelho de `handle_purificacao`).
  const PURIFICACAO_CUSTOS = { veneno: [1, 0], doenca: [2, 1], maldicao: [3, 2], petrificacao: [5, 5] };
  function purificacaoTipos(state, me, alvo, permitidos) {
    if (!alvo) return [];
    const maldicoes = alvo.maldicoes || [];
    const aflito = {
      veneno: !!((alvo.efeitos_veneno || []).length || alvo.cego),
      doenca: !!alvo.doente,
      maldicao: !!(maldicoes.length || alvo.amaldicoado),
      petrificacao: !!(alvo.petrificado || alvo.petrificacao_marcas || alvo.petrificacao_dex_penalidade
        || alvo.penalidades?.movimento_petrificacao),
    };
    return Object.keys(PURIFICACAO_CUSTOS).filter(id => permitidos.includes(id) && aflito[id]).map(id => {
      let [fome, sede] = PURIFICACAO_CUSTOS[id];
      if (id === 'maldicao' && maldicoes.length) {
        const mid = maldicoes[0].id;
        const presa = Object.values(alvo.gear || {}).some(i => i && i.maldicao_id === mid && i.maldicao_prende);
        if (presa) { fome += 5; sede += 5; }
        const estagio = Math.min(5, 1 + Math.floor(Math.max(0, Number(maldicoes[0].aventuras) || 0) / 2));
        if (mid === 'licantropia' && estagio >= 4) { fome *= 2; sede *= 2; }
      }
      const c = custoEfetivo(state, me, fome, sede);
      return { id, fome: c.fome, sede: c.sede, paga: Number(me.fome || 0) >= c.fome && Number(me.sede || 0) >= c.sede };
    });
  }

  function planoCura(state, me, dados) {
    const vazio = { faixas: [[], [], []], bloqueadas: [], alvos: [], custos: [] };
    if (!state?.tiles || !me?.pos) return vazio;
    const custos = [0, 1, 2].map(n => custoCura(state, me, dados, n));
    const paga = custos.map(c => Number(me.fome || 0) >= c.fome && Number(me.sede || 0) >= c.sede);
    const altura = e => Math.max(0, Math.min(10, Math.trunc(Number(e?.altura) || 0)));
    const nivelDe = (pos, alturaAlvo) => {
      const d = Math.max(Math.abs(pos[0] - me.pos[0]), Math.abs(pos[1] - me.pos[1]));
      const vertical = custoVerticalTerreno(me.pos, altura(me), pos, alturaAlvo, state) || 0;
      const nivel = [0, 1, 2].find(n => d <= 1 + n * 3 - vertical);
      if (nivel === undefined) return null;
      if (d > 0 && !hasLineOfSight(state, me.pos[0], me.pos[1], pos[0], pos[1])) return null;
      return nivel;
    };
    const res = { faixas: [[], [], []], bloqueadas: [], alvos: [], custos };
    for (let y = me.pos[1] - 7; y <= me.pos[1] + 7; y++) {
      for (let x = me.pos[0] - 7; x <= me.pos[0] + 7; x++) {
        const casa = state.tiles[y]?.[x];
        if (casa === undefined || casa === 0) continue;   // parede
        const nivel = nivelDe([x, y], 0);
        if (nivel === null) continue;
        (paga[nivel] ? res.faixas[nivel] : res.bloqueadas).push(`${x},${y}`);
      }
    }
    for (const a of state.players || []) {
      if (!a?.alive || !a.pos || a.pos[0] < 0) continue;
      if (a.id === me.id && me.ultimo_esforco_ativo) continue;
      const nivel = nivelDe(a.pos, altura(a));
      if (nivel === null) continue;
      res.alvos.push({ id: a.id, name: a.name, hp: a.hp, max_hp: a.max_hp, casa: `${a.pos[0]},${a.pos[1]}`,
        nivel, paga: paga[nivel], ferido: Number(a.hp) < Number(a.max_hp) });
    }
    return res;
  }

  function hasLineOfSight(state, ax, ay, bx, by, observer=null, ignorarObjetos=false) {
    const tiles = state && state.tiles;
    if (!tiles) return true;
    const closed = doorSets(state).closed;
    const origem = observer || [...(state.players || []), ...(state.monsters || [])]
      .find(entidade => entidade && entidade.pos?.[0] === (ax | 0) && entidade.pos?.[1] === (ay | 0));
    const alvo = [...(state.players || []), ...(state.monsters || [])]
      .find(entidade => entidade && entidade.pos?.[0] === (bx | 0) && entidade.pos?.[1] === (by | 0));
    const vooLivre = !!(origem?.voo && origem.ignora_obstaculos_voo && alturaDe(origem) > 0);
    // Espelho de `_tem_linha_de_visao`: em níveis, do olho de quem olha ao
    // corpo do alvo (1 nível acima de cada piso); voo vale 2 pontos por nível.
    const z0 = _elevacaoTerreno(ax | 0, ay | 0, state) + ALTURA_OLHO_NIVEIS
      + (origem ? alturaDe(origem) / ALTURA_POR_QUADRADO_ALCANCE : 0);
    const z1 = _elevacaoTerreno(bx | 0, by | 0, state) + ALTURA_OLHO_NIVEIS
      + (alvo ? alturaDe(alvo) / ALTURA_POR_QUADRADO_ALCANCE : 0);
    const dxAbs = Math.abs((bx | 0) - (ax | 0));
    const dyAbs = Math.abs((by | 0) - (ay | 0));
    const dz2 = dxAbs * dxAbs + dyAbs * dyAbs;
    const bloqueiaPorElevacao = (x, y) => {
      if ((x === (ax | 0) && y === (ay | 0)) || (x === (bx | 0) && y === (by | 0))) return false;
      if (origem && alturaDe(origem) > 0) return false;
      if (!dz2) return false;
      const t = (((x - (ax | 0)) * ((bx | 0) - (ax | 0))) +
        ((y - (ay | 0)) * ((by | 0) - (ay | 0)))) / dz2;
      const raioZ = z0 + (z1 - z0) * Math.max(0, Math.min(1, t));
      return _elevacaoTerreno(x, y, state) > raioZ + 1e-6;
    };
    const bloqueia = (x, y) => bloqueiaPorElevacao(x, y) ||
      _losBlocks(tiles, closed, x, y, state, vooLivre, ignorarObjetos);
    const x1 = bx | 0, y1 = by | 0;
    let x = ax | 0, y = ay | 0, ix = 0, iy = 0;
    const dx = Math.abs(x1 - x), dy = Math.abs(y1 - y);
    const sx = x1 > x ? 1 : -1, sy = y1 > y ? 1 : -1;
    while (x !== x1 || y !== y1) {
      const tX = (2 * ix + 1) * dy, tY = (2 * iy + 1) * dx;
      if (tX < tY) { x += sx; ix++; }
      else if (tX > tY) { y += sy; iy++; }
      else {
        if (bloqueia(x + sx, y) || bloqueia(x, y + sy)) return false;
        x += sx; ix++; y += sy; iy++;
      }
      if (x === x1 && y === y1) break;
      if (y < 0 || x < 0 || y >= tiles.length || x >= tiles[0].length) return false;
      if (bloqueia(x, y)) return false;
    }
    return true;
  }

  // ── Sombra dos objetos (penumbra) ──────────────────────────────────────────
  // O servidor não revela uma casa quando um objeto (decoração sólida/alta ou
  // material opaco) tapa a linha de visão do herói (`_reveal_around` →
  // `_tem_linha_de_visao` + `_tall_oclui_caminho`). Sem isso destacado, o
  // jogador não distinguia "atrás da estante" de "ainda não explorado". Esta
  // função devolve as casas que o herói VERIA se não fosse um objeto — dentro
  // do raio, com visão livre considerando só paredes/portas — e qual objeto
  // tapa cada uma. Pura: o renderer decide como desenhar.
  function _pyRound(v) {
    // round() do Python arredonda .5 para o PAR (banker's rounding); o traçado
    // de `_tall_oclui_caminho` depende disso e tem de bater casa a casa.
    const f = Math.floor(v), d = v - f;
    if (Math.abs(d - 0.5) < 1e-9) return (f % 2 === 0) ? f : f + 1;
    return Math.round(v);
  }
  function _objetoOcluiEm(state, x, y) {
    const key = `${x},${y}`;
    for (const d of (state.decorations || [])) {
      if (!d || d.special === 'wall' || !d.alto) continue;   // objeto baixo não tapa a visão
      if (decorTilesOf(d).some(([dx, dy]) => dx === x && dy === y)) return { tipo: 'decor', id: d.type };
    }
    const mat = state.materiais?.[key];
    if (MATERIAIS_OPACOS.has(mat)) return { tipo: 'material', id: mat };
    return null;
  }
  // Espelho de `_tall_oclui_caminho`: só decoração ALTA e material opaco.
  function _altoEm(state, x, y) {
    if (MATERIAIS_OPACOS.has(state.materiais?.[`${x},${y}`])) return true;
    return (state.decorations || []).some(d => d && d.alto && d.special !== 'wall'
      && decorTilesOf(d).some(([a, b]) => a === x && b === y));
  }
  function _altoOcluiCaminho(state, x0, y0, x1, y1) {
    const dx = x1 - x0, dy = y1 - y0, passos = Math.max(Math.abs(dx), Math.abs(dy));
    for (let s = 1; s < passos; s++)
      if (_altoEm(state, _pyRound(x0 + dx * s / passos), _pyRound(y0 + dy * s / passos))) return true;
    return false;
  }
  // Mesmo traçado supercover de hasLineOfSight, para achar o objeto que
  // de fato cortou a linha; a linha arredondada do objeto alto vem depois.
  function _primeiroObjetoNoCaminho(state, x0, y0, x1, y1) {
    let x = x0, y = y0, ix = 0, iy = 0;
    const dx = Math.abs(x1 - x0), dy = Math.abs(y1 - y0);
    const sx = x1 > x0 ? 1 : -1, sy = y1 > y0 ? 1 : -1;
    while (x !== x1 || y !== y1) {
      const tX = (2 * ix + 1) * dy, tY = (2 * iy + 1) * dx;
      if (tX < tY) { x += sx; ix++; }
      else if (tX > tY) { y += sy; iy++; }
      else {
        const o = _objetoOcluiEm(state, x + sx, y) || _objetoOcluiEm(state, x, y + sy);
        if (o) return o;
        x += sx; ix++; y += sy; iy++;
      }
      if (x === x1 && y === y1) break;
      const o = _objetoOcluiEm(state, x, y);
      if (o) return o;
    }
    const passos = Math.max(dx, dy);
    for (let s = 1; s < passos; s++) {
      const o = _objetoOcluiEm(state, _pyRound(x0 + (x1 - x0) * s / passos), _pyRound(y0 + (y1 - y0) * s / passos));
      if (o) return o;
    }
    return null;
  }
  // Posição do atacante (espelho de `_setor_ataque`/`_bonus_posicional` do servidor,
  // spec 2026-11-25): costas +2, flanco +1, altura +1/nível (máx +2), soma ≤ 4.
  const BONUS_COSTAS = 2, BONUS_FLANCO = 1, BONUS_ALTURA_MAX = 2, BONUS_POSICIONAL_MAX = 4;
  function facingDe(ent) {
    const f = ent?.facing;
    if (Array.isArray(f) && f.length === 2) {
      const [x, y] = f;
      if ((Math.abs(x) + Math.abs(y) === 1) && Number.isInteger(x) && Number.isInteger(y)) return [x, y];
    }
    return ent?.oriented ? [-1, 0] : [0, 1];
  }
  // Gira uma direção cardinal no anel N → L → S → O (sentido horário no mapa).
  // Usada pela roda do mouse na bússola; direção inválida parte do sul.
  const _ANEL_DIRECOES = [[0, -1], [1, 0], [0, 1], [-1, 0]];
  function girarDirecao(f, passo = 0) {
    const base = facingDe({ facing: f });
    const i = _ANEL_DIRECOES.findIndex(d => d[0] === base[0] && d[1] === base[1]);
    const n = (((i + Math.trunc(Number(passo) || 0)) % 4) + 4) % 4;
    return _ANEL_DIRECOES[n].slice();
  }
  function alvoIncapaz(a) {
    if (!a) return false;
    for (const k of ['paralisado', 'petrificado', 'enredado', 'perde_turno', 'bordao_atordoado'])
      if (a[k]) return true;
    if (a.dormindo && (a.dormindo_rodadas === undefined || a.dormindo_rodadas > 0)) return true;
    return a.type !== undefined && a.initiative_engaged === false;   // monstro fora de combate
  }
  function _centroFootprint(ent) {
    const casas = (ent && ent.type !== undefined && ent.hp !== undefined && ent.class_id === undefined)
      ? monsterTiles(ent) : [ent.pos];
    const n = casas.length || 1;
    return [casas.reduce((s, c) => s + c[0], 0) / n, casas.reduce((s, c) => s + c[1], 0) / n];
  }
  function setorAtaque(state, atacante, alvo) {
    if (!atacante?.pos || !alvo?.pos) return 'frente';
    if (alvoIncapaz(alvo)) return 'costas';
    const [ax, ay] = _centroFootprint(atacante), [tx, ty] = _centroFootprint(alvo);
    const rx = ax - tx, ry = ay - ty;
    const [fx, fy] = facingDe(alvo);
    const dot = rx * fx + ry * fy, cruz = Math.abs(rx * fy - ry * fx);
    if (dot < 0 && -dot >= cruz) return 'costas';
    if (cruz > Math.abs(dot)) return 'flanco';
    return 'frente';
  }
  function bonusPosicional(state, atacante, alvo) {
    const zero = { setor: 'frente', costas: 0, flanco: 0, altura: 0, total: 0 };
    if (!state || !atacante?.pos || !alvo?.pos) return zero;
    const setor = setorAtaque(state, atacante, alvo);
    const costas = setor === 'costas' ? BONUS_COSTAS : 0;
    const flanco = setor === 'flanco' ? BONUS_FLANCO : 0;
    const ctx = { state, elevacoes: state.elevacoes };
    const dif = _elevacaoTerreno(atacante.pos[0], atacante.pos[1], ctx) - _elevacaoTerreno(alvo.pos[0], alvo.pos[1], ctx);
    const altura = Math.max(0, Math.min(BONUS_ALTURA_MAX, dif));
    return { setor, costas, flanco, altura, total: Math.min(BONUS_POSICIONAL_MAX, costas + flanco + altura) };
  }
  // Meia cobertura (espelho de `_cobertura_baixa_bonus` do servidor): +2 de CA
  // quando a linha do ataque passa por cima de um objeto baixo e sólido numa
  // casa INTERMEDIÁRIA. Quem está no ar não dá nem recebe cobertura.
  const COBERTURA_BAIXA_CA = 2;
  function coberturaBaixa(state, atacante, alvo, alvoTile = null) {
    if (!state || !atacante || !alvo) return 0;
    if (alturaDe(atacante) > 0 || alturaDe(alvo) > 0) return 0;
    const baixos = new Set();
    for (const d of (state.decorations || [])) {
      if (!d || d.special === 'wall') continue;
      // `visao` vem do servidor (sobreposição por objeto); sem ele, o padrão do tipo.
      const nivel = d.visao || (d.alto ? 'alto' : d.pisavel ? 'livre' : 'baixo');
      if (nivel !== 'baixo') continue;
      for (const [x, y] of decorTilesOf(d)) baixos.add(`${x},${y}`);
    }
    if (!baixos.size) return 0;
    const dest = alvoTile || alvo.pos;
    if (!Array.isArray(dest) || !Array.isArray(atacante.pos)) return 0;
    const [x0, y0] = atacante.pos, [x1, y1] = dest;
    const dx = Math.abs(x1 - x0), dy = Math.abs(y1 - y0);
    const sx = x1 > x0 ? 1 : -1, sy = y1 > y0 ? 1 : -1;
    const fim = `${x1},${y1}`;
    let x = x0, y = y0, ix = 0, iy = 0;
    while (x !== x1 || y !== y1) {
      const tX = (2 * ix + 1) * dy, tY = (2 * iy + 1) * dx;
      if (tX < tY) { x += sx; ix++; }
      else if (tX > tY) { y += sy; iy++; }
      else {
        const a = `${x + sx},${y}`, b = `${x},${y + sy}`;
        if ((baixos.has(a) && a !== fim) || (baixos.has(b) && b !== fim)) return COBERTURA_BAIXA_CA;
        x += sx; ix++; y += sy; iy++;
      }
      if (x === x1 && y === y1) break;
      if (baixos.has(`${x},${y}`)) return COBERTURA_BAIXA_CA;
    }
    return 0;
  }

  function sombraDeObjetos(state, hero, raio) {
    const out = new Map();
    const tiles = state && state.tiles;
    if (!tiles || !hero || !Array.isArray(hero.pos) || !(raio > 0)) return out;
    const [px, py] = hero.pos;
    const H = tiles.length, W = tiles[0].length;
    const revelado = new Set((state.revealed || []).map(([x, y]) => `${x},${y}`));
    const trancadas = (state.rooms || []).filter(r => r && r.locked);
    for (let y = Math.max(0, py - raio); y <= Math.min(H - 1, py + raio); y++) {
      for (let x = Math.max(0, px - raio); x <= Math.min(W - 1, px + raio); x++) {
        if (x === px && y === py) continue;
        if (tiles[y][x] === TILE_WALL) continue;   // só o chão desenha a silhueta
        const key = `${x},${y}`;
        if (revelado.has(key)) continue;
        if (_objetoOcluiEm(state, x, y)) continue;   // o próprio objeto continua à vista
        if (trancadas.some(r => x >= r.x && x < r.x + r.w && y >= r.y && y < r.y + r.h)) continue;
        if (!hasLineOfSight(state, px, py, x, y, hero, true)) continue;   // parede/porta: névoa normal
        if (hasLineOfSight(state, px, py, x, y, hero) && !_altoOcluiCaminho(state, px, py, x, y)) continue;
        out.set(key, { x, y, objeto: _primeiroObjetoNoCaminho(state, px, py, x, y) });
      }
    }
    return out;
  }

  // ── Pure logic: BFS — all reachable floor tiles within maxSteps ────────────
  function terrainMoveCost(moveCtx, x, y, fromX=null, fromY=null) {
    const actor = moveCtx?.actor || {};
    if (actor.rodamoinho_preso || actor.rodamoinho_profundo_preso) return 9999;
    const vooNoAr = !!(actor.voo && alturaDe(actor) > 0);
    const custoElevacao = (fromX == null || fromY == null || vooNoAr) ? 0
      : _custoElevacao(moveCtx, fromX, fromY, x, y);
    if (custoElevacao > 1) return 9999;
    // Vento da Tempestade de Ciclones (espelha `_water_step_cost` do servidor):
    // entrar numa casa da tempestade custa 2, vale também para quem voa, e uma
    // prévia ainda sem ciclones não conta. Sem isto as casas azuis mostravam o
    // dobro do alcance real e o caminho parava no meio com erro do servidor.
    const vento = _custoVentoTempestade(moveCtx?.state || gameState, x, y, custoElevacao);
    if (vooNoAr) return Math.max(1, vento);
    // A ponte é a superfície efetivamente ocupada: o material que está
    // abaixo dela não aumenta o custo de movimento nem aplica penalidades.
    if (_ponteEm(x, y, moveCtx?.state || gameState)) return Math.max(1 + custoElevacao, vento);
    const kind = moveCtx?.materiais?.[`${x},${y}`];
    if (kind === 'piso_congelado') return Math.max(1 + custoElevacao, vento);
    const botasVauSeguro = actor.gear?.boots?.id === 'botas_vau_seguro';
    if (kind === 'areia_deserto' && botasVauSeguro) return Math.max(1 + custoElevacao, vento);
    if (kind === 'areia_deserto' || kind === 'lava' || kind === 'piche') return Math.max(2 + custoElevacao, vento);
    if (kind !== 'agua' && kind !== 'agua_profunda' && kind !== 'rodamoinho'
        && kind !== 'rodamoinho_profundo') return Math.max(1 + custoElevacao, vento);
    const tipoCriatura = String(actor.type || '').toLowerCase();
    const ignoraAguaSemRedemoinho = (kind === 'agua' || kind === 'agua_profunda')
      && (actor.special_abilities || []).some(h => h && h.ignora_penalidade_agua === true);
    if (tipoCriatura === 'elemental_agua' || tipoCriatura === 'elemental_água'
        || ignoraAguaSemRedemoinho
        || (actor.special_abilities || []).some(h => h &&
        ['movimento_erratico', 'movimento_aquatico', 'nadar', 'natacao', 'natação'].includes(h.id))) return Math.max(1, vento);
    let cost = botasVauSeguro && (kind === 'agua' || kind === 'agua_profunda')
      ? 1 : ((kind === 'agua_profunda' || kind === 'rodamoinho_profundo') ? 3 : 2);
    const armor = actor.gear?.armor || {};
    const category = armor.armor_category;
    if (category === 'media') cost += 1;
    else if (category === 'pesada') cost += 2;
    else if (actor.natural_armor > 0) cost += 1;
    return Math.max(1, cost + custoElevacao, vento);
  }

  function _ignoraPenalidadePantano(moveCtx) {
    const actor = moveCtx?.actor || {};
    return !!(actor.voo && alturaDe(actor) > 0)
      || actor.gear?.boots?.id === 'botas_vau_seguro'
      || (actor.special_abilities || []).some(h => h && h.ignora_pantano === true);
  }

  // Custo de vento de uma casa de destino: 2 (+ elevação) se ela cai numa
  // Tempestade de Ciclones ativa e já confirmada; a prévia inicial ainda
  // aguarda pelo menos uma colocação, mas levas restantes não a desativam.
  function _custoVentoTempestade(state, x, y, custoElevacao=0) {
    const zonas = state?.zonas_especiais;
    if (!Array.isArray(zonas) || !zonas.length) return 0;
    const tx = Number(x), ty = Number(y);
    for (const z of zonas) {
      if (!z || !z.ativa || z.tipo !== 'tempestade_ciclones'
          || (z.ciclones_pendentes && !z.ativada_em)) continue;
      if ((z.tiles || []).some(t => Array.isArray(t) && Number(t[0]) === tx && Number(t[1]) === ty))
        return 2 + custoElevacao;
    }
    return 0;
  }

  function bfsReachable(tiles, exploredSet, sx, sy, maxSteps, result, moveCtx=null) {
    if (!moveCtx && gameState) moveCtx = { materiais: gameState.materiais,
      actor: (gameState.players || []).find(p => p.pos?.[0] === sx && p.pos?.[1] === sy) || {} };
    if (moveCtx?.actor?.rodamoinho_preso || moveCtx?.actor?.rodamoinho_profundo_preso) { result.add(`${sx},${sy}`); return; }
    const openDoors = doorSets(gameState).open;
    const occupied  = _occupiedSet(sx, sy, moveCtx?.actor);
    const ignoraPantano = _ignoraPenalidadePantano(moveCtx);
    const swampStart = !ignoraPantano && !_ponteEm(sx, sy, moveCtx?.state || gameState)
      && moveCtx?.materiais?.[`${sx},${sy}`] === 'pantano';
    const snowStart = _neveJaCobrada(moveCtx, sx, sy);
    const thornStart = _espinhosJaCobrados(moveCtx, sx, sy);
    const picheStart = _picheLimitaPasso(moveCtx, sx, sy);
    // Cada nó carrega o TETO efetivo do caminho: entrar na neve divide pela
    // metade o movimento restante (espelha `_apply_snow_entry_penalty`), então
    // o teto passa a depender de quando a neve foi pisada. Por isso o melhor
    // por casa é medido em movimento RESTANTE, não em custo gasto.
    const q   = [[sx, sy, 0, swampStart, snowStart, maxSteps, thornStart]];
    const best = new Map([[`${sx},${sy},${swampStart ? 1 : 0},${snowStart ? 1 : 0},${thornStart ? 1 : 0}`, maxSteps]]);
    while (q.length) {
      q.sort((a,b) => a[2]-b[2]);
      const [x, y, s, swampUsed, snowUsed, cap, thornUsed] = q.shift();
      if ((x === sx && y === sy) || !occupied.aliados?.has(`${x},${y}`)) result.add(`${x},${y}`);
      if (s > 0 && (picheStart || _picheLimitaPasso(moveCtx, x, y))) continue;
      if (s >= cap) continue;
      for (const [dx, dy] of [[0,-1],[0,1],[-1,0],[1,0]]) {
        const nx = x+dx, ny = y+dy, k = `${nx},${ny}`;
        const rawCost = terrainMoveCost(moveCtx, nx, ny, x, y);
        const vooNoAr = !!(moveCtx?.actor?.voo && alturaDe(moveCtx.actor) > 0);
        const entersSwamp = !_ponteEm(nx, ny, moveCtx?.state || gameState)
          && moveCtx?.materiais?.[k] === 'pantano' && !swampUsed && !ignoraPantano;
        const entersSnow = !vooNoAr && !snowUsed && _entraNaNeve(moveCtx, nx, ny);
        const entersThorn = !thornUsed && _casaDeEspinhos(nx, ny, moveCtx?.state || gameState);
        // Garantia de uma casa: no primeiro passo, água cara ainda pode ser
        // atravessada mesmo se o orçamento não cobrir o custo inteiro.
        // O -1 do pântano é cobrado DEPOIS do passo (`_apply_swamp_entry_penalty`,
        // com piso em zero): a casa de pântano no limite do movimento continua
        // alcançável e a taxa só tira o que sobraria para seguir adiante.
        const nextCost = (s === 0 && rawCost > cap) ? cap : s + rawCost;
        const gasto = Math.min(cap, nextCost + (entersSwamp ? 1 : 0) + (entersThorn ? 1 : 0));
        const nextCap = entersSnow ? gasto + Math.floor((cap - gasto) / 2) : cap;
        const nextSwampUsed = swampUsed || entersSwamp;
        const nextSnowUsed = snowUsed || entersSnow;
        const nextThornUsed = thornUsed || entersThorn;
        const bestKey = `${k},${nextSwampUsed ? 1 : 0},${nextSnowUsed ? 1 : 0},${nextThornUsed ? 1 : 0}`;
        const restante = nextCap - gasto;
        if (exploredSet.has(k) && nextCost <= cap && _walkable(tiles, nx, ny, openDoors, occupied, moveCtx, x, y)
            && (best.get(bestKey) === undefined || restante > best.get(bestKey))) {
          best.set(bestKey, restante);
          q.push([nx, ny, gasto, nextSwampUsed, nextSnowUsed, nextCap, nextThornUsed]);
        }
      }
    }
  }

  // Neve (Planície Nevada): o servidor divide pela metade o movimento restante
  // ao entrar nela UMA vez por turno; quem começa o turno na neve já recebeu o
  // orçamento reduzido (`_snow_movement_reduced`), e o `moves_left` que chega
  // do servidor reflete isso — não se divide de novo.
  function _entraNaNeve(moveCtx, x, y) {
    return !_ponteEm(x, y, moveCtx?.state || gameState)
      && moveCtx?.materiais?.[`${x},${y}`] === 'planicie_nevada';
  }
  function _neveJaCobrada(moveCtx, sx, sy) {
    return !!(moveCtx?.actor?._snow_movement_reduced) || _entraNaNeve(moveCtx, sx, sy);
  }
  // Moita espinhosa (decoração 1×1 atravessável): o primeiro contato do turno tira 1
  // do movimento DEPOIS do passo, como o pântano (`_apply_thorn_bush_entry_penalty`,
  // piso em zero). Voo acima do chão é imune; quem começa o turno sobre espinhos já
  // recebeu o orçamento reduzido e a marca `_thorn_bush_penalty_applied`.
  function _casaDeEspinhos(x, y, state) {
    return (state?.decorations || []).some(d => d && d.type === 'moita_espinhosa'
      && decorTilesOf(d).some(([dx, dy]) => dx === x && dy === y));
  }
  function _imuneEspinhos(moveCtx) {
    const actor = moveCtx?.actor || {};
    return !!(actor.voo && alturaDe(actor) > 0);
  }
  function _espinhosJaCobrados(moveCtx, x, y) {
    if (_imuneEspinhos(moveCtx)) return true;
    return !!(moveCtx?.actor?._thorn_bush_penalty_applied)
      || _casaDeEspinhos(x, y, moveCtx?.state || gameState);
  }
  function _picheLimitaPasso(moveCtx, x, y) {
    const actor = moveCtx?.actor || {};
    return !(actor.voo && alturaDe(actor) > 0)
      && !_ponteEm(x, y, moveCtx?.state || gameState)
      && moveCtx?.materiais?.[`${x},${y}`] === 'piche';
  }

  // ── Pure logic: BFS pathfinding — returns [[dx,dy],...] or null ────────────
  // Quando partial=true, se o alvo estiver além do orçamento ou separado por
  // uma porta fechada, retorna o trecho acessível que termina mais perto dele.
  function findPath(tiles, exploredSet, fx, fy, tx, ty, maxSteps, partial=false, moveCtx=null) {
    if (!moveCtx && gameState) moveCtx = { materiais: gameState.materiais,
      actor: (gameState.players || []).find(p => p.pos?.[0] === fx && p.pos?.[1] === fy) || {} };
    if (moveCtx?.actor?.rodamoinho_preso || moveCtx?.actor?.rodamoinho_profundo_preso) return null;
    const openDoors = doorSets(gameState).open;
    const occupied  = _occupiedSet(fx, fy, moveCtx?.actor);
    if (!exploredSet.has(`${tx},${ty}`)) return null;
    // O destino pode estar dois ou mais níveis acima, mas ainda ser alcançável
    // por uma sequência de degraus de 1 nível; a restrição é avaliada em cada
    // aresta do BFS, não em linha reta entre origem e destino.
    const targetWalkable = _walkable(tiles, tx, ty, openDoors, occupied, moveCtx)
      && !occupied.aliados?.has(`${tx},${ty}`);
    if (!partial && !targetWalkable) return null;
    if (fx === tx && fy === ty) return [];
    const ignoraPantano = _ignoraPenalidadePantano(moveCtx);
    const swampStart = !ignoraPantano && moveCtx?.materiais?.[`${fx},${fy}`] === 'pantano';
    const snowStart = _neveJaCobrada(moveCtx, fx, fy);
    const thornStart = _espinhosJaCobrados(moveCtx, fx, fy);
    const picheStart = _picheLimitaPasso(moveCtx, fx, fy);
    // Mesmo teto efetivo por caminho do bfsReachable (neve divide o restante):
    // é este algoritmo que dirige a caminhada, e um caminho que o servidor
    // interrompe no meio vale menos que nenhum.
    const q   = [[fx, fy, [], 0, swampStart, snowStart, maxSteps, thornStart]];
    const bestRest = new Map([[`${fx},${fy},${swampStart ? 1 : 0},${snowStart ? 1 : 0},${thornStart ? 1 : 0}`, maxSteps]]);
    let best = { path: [], dist: Math.abs(fx-tx) + Math.abs(fy-ty) };
    while (q.length) {
      q.sort((a,b) => a[3]-b[3]);
      const [x, y, path, spent, swampUsed, snowUsed, cap, thornUsed] = q.shift();
      if (path.length > 0 && (picheStart || _picheLimitaPasso(moveCtx, x, y))) continue;
      if (spent >= cap) continue;
      for (const [dx, dy] of [[0,-1],[0,1],[-1,0],[1,0]]) {
        const nx = x+dx, ny = y+dy, k = `${nx},${ny}`;
        const rawCost = terrainMoveCost(moveCtx, nx, ny, x, y);
        const vooNoAr = !!(moveCtx?.actor?.voo && alturaDe(moveCtx.actor) > 0);
        const entersSwamp = !_ponteEm(nx, ny, moveCtx?.state || gameState)
          && moveCtx?.materiais?.[k] === 'pantano' && !swampUsed && !ignoraPantano;
        const entersSnow = !vooNoAr && !snowUsed && _entraNaNeve(moveCtx, nx, ny);
        const entersThorn = !thornUsed && _casaDeEspinhos(nx, ny, moveCtx?.state || gameState);
        const nextCost = (spent === 0 && rawCost > cap) ? cap : spent + rawCost;
        // O -1 do pântano e o dos espinhos vêm depois do passo.
        const gasto = Math.min(cap, nextCost + (entersSwamp ? 1 : 0) + (entersThorn ? 1 : 0));
        const nextCap = entersSnow ? gasto + Math.floor((cap - gasto) / 2) : cap;
        const nextSwampUsed = swampUsed || entersSwamp;
        const nextSnowUsed = snowUsed || entersSnow;
        const nextThornUsed = thornUsed || entersThorn;
        const bestKey = `${k},${nextSwampUsed ? 1 : 0},${nextSnowUsed ? 1 : 0},${nextThornUsed ? 1 : 0}`;
        const restante = nextCap - gasto;
        if (!exploredSet.has(k) || nextCost > cap || !_walkable(tiles, nx, ny, openDoors, occupied, moveCtx, x, y)
            || (bestRest.get(bestKey) !== undefined && bestRest.get(bestKey) >= restante)) continue;
        const np = [...path, [dx, dy]];
        const sobreAliado = occupied.aliados?.has(k);
        if (nx === tx && ny === ty && !sobreAliado) return np;
        const dist = Math.abs(nx-tx) + Math.abs(ny-ty);
        if (dist < best.dist && !sobreAliado) best = { path: np, dist };
        bestRest.set(bestKey, restante);
        q.push([nx, ny, np, gasto, nextSwampUsed, nextSnowUsed, nextCap, nextThornUsed]);
      }
    }
    return partial && best.path.length ? best.path : null;
  }

  // ── WebSocket helpers ──────────────────────────────────────────────────────
  function send(obj) {
    if (PREVIEW) return false;   // prévia é só leitura: nenhuma ação sai daqui
    if (!ws || ws.readyState !== 1) return false;
    // Solo com grupo: a ação é do herói em foco. O servidor ignora `heroi` nas
    // mensagens da conexão (lobby, conta, Mestre…).
    if ((meusHerois.length > 1 || (connPid && myPid && myPid !== connPid))
        && myPid && obj && obj.heroi === undefined)
      obj = Object.assign({}, obj, { heroi: myPid });
    if (_voltaFoco && obj && _voltaFoco.para === myPid && _RESPOSTAS_DE_AVISO.has(obj.type))
      _voltaFoco.respondido = true;
    ws.send(JSON.stringify(obj));
    return true;
  }

  // ── Prévia de ataque (tooltip "chance de acerto") ──────────────────────────
  // O servidor calcula com os MESMOS modificadores do ataque real
  // (_modificadores_ataque_heroi) e responde só a quem pediu. Aqui fica o
  // cache: uma resposta vale até o próximo game_state (qualquer mudança de
  // estado pode mexer na chance) e cada combinação alvo+casa+habilidades
  // armadas é pedida uma única vez nesse intervalo.
  let _previsoes = {};
  let _previsoesPedidas = {};
  function _previsaoChave(targetId, targetPos) {
    const pos = Array.isArray(targetPos) ? targetPos.join(',') : '';
    return `${myPid}|${targetId}|${pos}|${warriorSelected.join(',')}`;
  }
  function previsaoAtaque(targetId, targetPos) {
    return _previsoes[_previsaoChave(targetId, targetPos)] || null;
  }
  function pedirPrevisaoAtaque(targetId, targetPos) {
    const chave = _previsaoChave(targetId, targetPos);
    if (_previsoes[chave] || _previsoesPedidas[chave]) return;
    if (send({ type: 'prever_ataque', target_id: targetId,
               target_pos: Array.isArray(targetPos) ? targetPos : null,
               buffs: warriorSelected.slice(), chave })) {
      _previsoesPedidas[chave] = true;
    }
  }
  // Campos do game_state que o servidor só reenvia quando mudam (ESTADO_DIFERIVEL
  // em server.py): omitidos = iguais ao que já recebemos nesta conexão.
  // O servidor lista em `diferidos` as chaves que omitiu e em `deltas` as listas de
  // entidades que mandou só com o que mudou (+ a ordem) e as casas novas de `explored`.
  // Sem essas chaves, nada muda. Devolve false se faltar a cópia anterior.
  function _completarDiferidos(msg, anterior) {
    if (Array.isArray(msg.diferidos)) {
      for (const k of msg.diferidos) {
        if (!anterior || !(k in anterior)) return false;
        msg[k] = anterior[k];
      }
    }
    const deltas = msg.deltas;
    if (deltas && typeof deltas === 'object') {
      for (const k of Object.keys(deltas)) {
        const ant = anterior && anterior[k];
        if (!Array.isArray(ant)) return false;
        const d = deltas[k];
        if (k === 'explored') { msg.explored = ant.concat(d.add || []); continue; }
        const velhas = new Map(ant.map(e => [e.id, e]));
        const novas = new Map((d.mudou || []).map(e => [e.id, e]));
        const lista = [];
        for (const id of d.orden || []) {
          // Entrada igual à anterior vira cópia rasa: o estado antigo não é compartilhado.
          const e = novas.get(id) || (velhas.has(id) ? Object.assign({}, velhas.get(id)) : null);
          if (!e) return false;
          lista.push(e);
        }
        msg[k] = lista;
      }
      delete msg.deltas;
    }
    return true;
  }
  function _limparPrevisoes() { _previsoes = {}; _previsoesPedidas = {}; }

  // Intenção dos monstros: o servidor responde a prever_intencoes só a quem
  // pediu. A resposta vale para a RODADA e a VEZ (`vez` = current_turn) em
  // que foi pedida: na fase dos monstros (current_turn nulo) ou na vez de
  // outro herói, intencoes() devolve vazio. Mesma regra de
  // IntencaoMonstros.valida (módulo puro do renderer; aqui não há window).
  let _intencoes = { rodada: null, vez: null, itens: [] };
  function _intencoesValem(r, st) {
    return !!(r && st && Number.isFinite(r.rodada) && r.rodada === st.round
              && r.vez != null && r.vez === st.current_turn && Array.isArray(r.itens));
  }
  function intencoes() {
    return _intencoesValem(_intencoes, gameState) ? _intencoes.itens : [];
  }
  function pedirIntencoes() { return send({ type: 'prever_intencoes' }); }

  // Catálogo da Metamorfose: não viaja mais em todo game_state (era ~80% do
  // pacote). A janela de formas pede ao abrir; o servidor responde só a quem
  // pediu. Guardamos a última resposta para desenhar sem esperar a rede.
  let metamorfoseCatalog = null;
  function pedirMetamorfoseCatalog() { send({ type: 'pedir_metamorfose_catalog' }); }
  // Média de uma expressão "NdX" (ou de um número puro, no ataque desarmado).
  function _mediaDado(expr) {
    const m = /^(\d+)d(\d+)$/.exec(String(expr || '').trim());
    if (m) return Number(m[1]) * (Number(m[2]) + 1) / 2;
    const n = Number(expr);
    return Number.isFinite(n) ? n : 0;
  }
  // Dano médio de um ACERTO comum, antes de resistências/fraquezas do alvo
  // (que o servidor só resolve ao aplicar o golpe). Mesmo piso de 1 do servidor.
  function danoMedioPrevisao(prev) {
    if (!prev) return 0;
    const dado = _mediaDado(prev.dano_dado) * (Number(prev.golpe_mult) || 1);
    const furtivo = (Number(prev.furtivo_d4) || 0) * 2.5;
    return Math.max(1, Math.round(dado + (Number(prev.dano_fixo) || 0) + furtivo));
  }

  // A conta do dado: o servidor manda o acerto e a CA do ataque separados em
  // parcelas nomeadas (`partes`, `ca_base`, `partes_ca`, `ca`), na prévia
  // (previsao_ataque) e no dado do ataque (dice_roll). Aqui só se monta o texto:
  //   acerto → "base +4 · costas +2 · Canção +1"
  //   ca     → "CA 15 (13 · cobertura +2)"   ou "CA 13" sem parcelas
  // Devolve null quando a mensagem não traz a conta (ataques que ainda não a enviam).
  function _parcelaTexto(item) {
    const v = Number(item && item.valor) || 0;
    const nome = _t('ui.conta.' + item.id, String(item.id));
    return `${nome} ${v >= 0 ? '+' : '−'}${Math.abs(v)}`;
  }
  function contaAtaque(msg) {
    if (!msg || !Array.isArray(msg.partes) || msg.ca == null) return null;
    const ca = Number(msg.ca);
    const partesCa = Array.isArray(msg.partes_ca) ? msg.partes_ca.filter(p => Number(p.valor)) : [];
    const rotuloCa = _t('ui.conta.ca', 'CA');
    const caTexto = partesCa.length
      ? `${rotuloCa} ${ca} (${Number(msg.ca_base)} · ${partesCa.map(_parcelaTexto).join(' · ')})`
      : `${rotuloCa} ${ca}`;
    return {
      acerto: msg.partes.filter(p => Number(p.valor)).map(_parcelaTexto).join(' · '),
      ca: caTexto,
      caValor: ca,
    };
  }

  // Resumo da missão (mission_summary / game_over.resumo): uma linha por herói,
  // com o título de destaque e só os números que não são zero, na ordem fixa
  // abaixo. O XP sempre aparece. Puro: o desenho fica no game.js.
  const RESUMO_NUMEROS = ['xp', 'ouro', 'itens', 'dano', 'maior_golpe', 'abates', 'cura'];
  function linhasResumoMissao(resumo) {
    const herois = (resumo && Array.isArray(resumo.herois)) ? resumo.herois : [];
    return herois.map(h => ({
      pid: h.pid, nome: String(h.nome || ''), classId: h.class_id || null,
      titulo: h.titulo || null,
      tituloTipo: h.titulo ? (h.titulo_tipo === 'pessoal' ? 'pessoal' : 'lider') : null,
      tituloValor: h.titulo ? (Number(h[h.titulo]) || 0) : 0,
      numeros: RESUMO_NUMEROS
        .filter(k => k === 'xp' || Number(h[k]))
        .map(k => ({ id: k, valor: Number(h[k]) || 0 })),
    }));
  }

  // Faixa de dano de um ACERTO comum (mínimo e máximo), antes de resistências.
  // Mesma base de danoMedioPrevisao: dado × multiplicador + fixo + d4 do furtivo; piso de 1.
  function faixaDanoPrevisao(prev) {
    if (!prev) return {min: 0, max: 0};
    const m = /^(\d+)d(\d+)$/.exec(String(prev.dano_dado || '').trim());
    const dMin = m ? Number(m[1]) : (Number(prev.dano_dado) || 0);
    const dMax = m ? Number(m[1]) * Number(m[2]) : (Number(prev.dano_dado) || 0);
    const mult = Number(prev.golpe_mult) || 1;
    const fixo = Number(prev.dano_fixo) || 0;
    const f4 = Number(prev.furtivo_d4) || 0;
    return {
      min: Math.max(1, Math.floor(dMin * mult) + fixo + f4),
      max: Math.max(1, Math.floor(dMax * mult) + fixo + f4 * 4),
    };
  }

  // ── Idioma ────────────────────────────────────────────────────────────────
  // O servidor traduz narração e erros no idioma de cada conexão; esta é a
  // única coisa que ele precisa saber. Guardado aqui para ser reenviado em toda
  // (re)conexão — inclusive no rejoin automático depois de uma queda.
  let myLang = 'pt';
  function setLang(code) {
    myLang = code;
    send({ type: 'set_lang', lang: code });
  }

  // ── Filtro de mensagens ───────────────────────────────────────────────────
  // O renderer registra aqui uma função aplicada a TODA mensagem que chega,
  // antes do despacho — hoje é a tradução dos nomes de catálogo. Este módulo
  // não conhece o I18N nem o dicionário (regra do CLAUDE.md: nada de window
  // aqui); ele só chama o que recebeu.
  let _messageFilter = null;
  function setMessageFilter(fn) {
    _messageFilter = (typeof fn === 'function') ? fn : null;
  }

  // ── Tradutor injetado ─────────────────────────────────────────────────────
  // Mesmo contrato do filtro acima, e pela mesma razão: o `t` global mora em
  // window.I18N, e este módulo não pode tocar em window (regra do CLAUDE.md).
  // Quem conhece o I18N é o game.js, que injeta a função no boot. Sem injeção
  // — ou se o tradutor lançar — cai no texto em português recebido, que é o
  // mesmo contrato de fallback do resto da etapa 5.
  let _traduz = null;
  function setTranslator(fn) {
    _traduz = (typeof fn === 'function') ? fn : null;
  }
  function _t(chave, pt, params) {
    if (!_traduz) return pt;
    try {
      const s = _traduz(chave, params);
      // Chave ausente: o I18N devolve a própria chave. Preferimos o português a
      // mostrar `ui.algo.assim` na tela.
      return (typeof s === 'string' && s && s !== chave) ? s : pt;
    } catch (e) { return pt; }
  }

  // ── Sessão para reconexão ────────────────────────────────────────────────
  // Guardada quando o lobby confirma a sala; persiste em localStorage para o
  // jogador voltar à partida mesmo após F5/queda (mensagem `rejoin` no servidor).
  let _sessUrl  = null;
  let _sessCode = null;
  let _rejoinTries = 0;
  let _rejoinTimer = null;
  const REJOIN_MAX = 8, REJOIN_DELAY_MS = 2500;

  function _saveSession() {
    if (!_sessUrl || !_sessCode || !myName) return;
    try {
      // pid é gravado para o Mestre: ele não aparece em players[] durante
      // city/dungeon (só master_pid identifica), então myPid nunca seria
      // reencontrado por nome após um F5/reconexão sem persistir o pid aqui.
      localStorage.setItem('lfh_session',
        JSON.stringify({ url: _sessUrl, code: _sessCode, name: myName, pid: connPid || myPid }));
    } catch (e) {}
  }
  function savedSession() {
    try { return JSON.parse(localStorage.getItem('lfh_session') || 'null'); }
    catch (e) { return null; }
  }
  function clearSession() {
    _sessCode = null;
    try { localStorage.removeItem('lfh_session'); } catch (e) {}
  }

  // Saída voluntária: interrompe a reconexão automática e descarta o estado
  // local antes de fechar o socket. A tela/DOM permanecem responsabilidade do
  // renderer (game.js).
  function leaveSession() {
    _clearSmokeReaction();
    clearTimeout(_rejoinTimer);
    _rejoinTimer = null;
    _rejoinTries = REJOIN_MAX;
    clearSession();
    _sessUrl = null;
    const socket = ws;
    ws = null;
    myPid = null;
    connPid = null; meusHerois = []; _focoTurno = null; _voltaFoco = null;
    gameState = null;
    lobbyState = null;
    cityState = null;
    isMyTurn = false;
    pendingMove = null;
    pendingSkill = null;
    pendingAction = null;
    pendingThrow = null;
    activeShop = null;
    activeScene = null;
    pendingShopOpen = null;
    if (socket && socket.readyState < 2) { try { socket.close(); } catch (e) {} }
  }

  // Liga os callbacks comuns a connect() e rejoin().
  function _wireWs() {
    ws.onmessage = e => {
      try {
        _rejoinTries = 0;   // qualquer mensagem válida = conexão saudável
        let msg = JSON.parse(e.data);
        if (_messageFilter) {
          // Um filtro com defeito não pode derrubar a partida: se ele estourar,
          // a mensagem segue crua (em português) em vez de se perder.
          try { msg = _messageFilter(msg) || msg; }
          catch (err) { console.error('filtro de mensagem falhou:', err); }
        }
        _handle(msg);
      }
      catch (err) { console.error('WS parse/handle error:', err, e.data?.slice?.(0, 200)); }
    };
    ws.onerror = () => _emit('wsError');
    ws.onclose = () => {
      _clearSmokeReaction();
      _emit('wsClosed', gameState, cityState);
      _scheduleRejoin();
    };
  }

  // Tenta religar sozinho após queda — só quando há uma partida em andamento.
  function _scheduleRejoin() {
    const fimDeJogo = gameState && gameState.phase === 'ended';
    if (!_sessCode || !myName || fimDeJogo) return;
    if (_rejoinTries >= REJOIN_MAX) { _emit('reconnectFailed'); return; }
    _rejoinTries++;
    _emit('reconnecting', _rejoinTries, REJOIN_MAX);
    clearTimeout(_rejoinTimer);
    _rejoinTimer = setTimeout(() => rejoin(), REJOIN_DELAY_MS);
  }

  // Reconecta usando a sessão atual (ou a salva em localStorage após F5).
  // Retorna false se não houver sessão para retomar.
  function rejoin() {
    const s = (_sessUrl && _sessCode && myName)
      ? { url: _sessUrl, code: _sessCode, name: myName }
      : savedSession();
    if (!s || !s.url || !s.code || !s.name) return false;
    if (ws && ws.readyState < 2) { try { ws.close(); } catch (e) {} }
    myName    = s.name;
    _sessUrl  = s.url;
    _sessCode = s.code;
    // Restaura o pid salvo — essencial para o Mestre: como ele não está em
    // players[] durante city/dungeon, o lookup por nome em lobby_state/
    // city_state/game_state (`if (!myPid) ...`) nunca o encontraria sozinho.
    if (s.pid) { myPid = s.pid; connPid = s.pid; }
    // Só reconecta em ws:/wss: (a sessão vem do localStorage, que o usuário controla).
    if (!/^wss?:\/\//i.test(String(s.url || ''))) return false;
    ws = new WebSocket(s.url);
    ws.onopen = () => {
      _coopVisionPreferenceSent = null;
      send({ type: 'set_lang', lang: myLang });   // antes do rejoin: erros já chegam traduzidos
      send({ type: 'rejoin', code: s.code, name: s.name });
    };
    _wireWs();
    return true;
  }

  // connect(url, playerName, mode, code?)
  //   mode = 'create' → sends {type:'create_room', name}
  //   mode = 'join'   → sends {type:'join_room', name, code}
  function connect(url, name, mode, code) {
    if (ws && ws.readyState < 2) { try { ws.close(); } catch (e) {} }
    myName          = name;
    myPid           = null;
    connPid = null; meusHerois = []; _focoTurno = null; _voltaFoco = null;
    gameState       = null;
    lobbyState      = null;
    cityState       = null;
    isMyTurn        = false;
    pendingShopOpen = null;
    _sessUrl        = url;
    _sessCode       = null;   // confirmado quando lobby_state chegar
    _rejoinTries    = 0;

    ws = new WebSocket(url);

    ws.onopen = () => {
      _coopVisionPreferenceSent = null;
      send({ type: 'set_lang', lang: myLang });   // antes de entrar: erros já chegam traduzidos
      if      (mode === 'create') send({ type: 'create_room', name });
      else if (mode === 'join')   send({ type: 'join_room',   name, code });
      else if (mode === 'test')   send({ type: 'join_test_dungeon', token: code });
      // mode 'login': não cria/entra em sala aqui; a UI dispara login/create_account.
    };

    _wireWs();
  }

  // ── Message handler (updates state, then fires renderer callback) ──────────
  // ── Solo com grupo: herói em foco ──────────────────────────────────────────
  function _aprenderConexao(players) {
    if (!connPid && myPid) connPid = myPid;
    meusHerois = connPid ? (players || [])
      .filter(p => p && (p.id === connPid || p.controlador === connPid)).map(p => p.id) : [];
    if (myPid && connPid && meusHerois.length && !meusHerois.includes(myPid)) myPid = connPid;
  }
  // A vez de um herói meu puxa o foco para ele UMA vez por turno: depois disso
  // o jogador pode olhar outro herói sem ter o foco roubado a cada game_state.
  // Trocar o foco descarta o que estava armado para o herói anterior.
  function _limparPendentesDeFoco() {
    pendingMove = null; pendingSkill = null; pendingAction = null;
    pendingThrow = null;
    clearWarriorSelected();
  }
  function _focarVez(msg) {
    // A janela de Comando/Dominar Mente é a vez do herói que lançou: o foco vai
    // para ele, senão a ficha de controle do monstro não aparece.
    const vez = [msg.current_turn, msg.last_stand_pid, msg.animados_turn,
                 msg.command_control ? msg.command_control_pid : null,
                 msg.mind_control ? msg.mind_control_pid : null]
      .find(id => id && meusHerois.includes(id)) || null;
    if (vez && vez !== _focoTurno) {
      if (vez !== myPid) _limparPendentesDeFoco();
      _voltaFoco = null;   // a vez nova manda mais que a volta do aviso
      myPid = vez; _emit('focoHeroi', { pid: vez, auto: true });
    } else if (!vez && msg.test_mode && connPid && myPid !== connPid) {
      // Mesa do editor: na vez de um monstro (ou de um herói em IA) o foco volta ao Mestre,
      // dono da conexão, para a barra e a ficha do monstro.
      _limparPendentesDeFoco();
      myPid = connPid; _emit('focoHeroi', { pid: connPid, auto: true });
    }
    _focoTurno = vez;
  }
  function _calcIsMyTurn(msg) {
    // Mesa do editor: a vez é do Mestre (foco nele) ou do herói de teste em foco que está agindo.
    if (msg.test_mode) return msg.master_pid === myPid || (myPid != null
      && (msg.current_turn === myPid || msg.last_stand_pid === myPid || msg.animados_turn === myPid));
    // Subiu de nível e ainda escolhe a magia nova: o jogo espera (o servidor recusa
    // as ações) — a tela também não oferece nenhuma.
    const me = (msg.players || []).find(p => p && p.id === myPid);
    if (me && Array.isArray(me.pending_spell_pick) && me.pending_spell_pick.length) return false;
    return msg.current_turn === myPid || msg.last_stand_pid === myPid || msg.animados_turn === myPid;
  }
  // Respondido o aviso, o foco volta ao herói em que o jogador estava — a menos
  // que ele tenha trocado de herói à mão no meio (aí a escolha dele vale).
  function _devolverFocoAposAviso() {
    const v = _voltaFoco;
    if (!v || !v.respondido) return;
    _voltaFoco = null;
    if (myPid !== v.para || v.de === myPid || !meusHerois.includes(v.de)) return;
    _limparPendentesDeFoco();
    myPid = v.de;
    _emit('focoHeroi', { pid: v.de, auto: true, volta: true });
  }
  function focarHeroi(pid) {
    _voltaFoco = null;   // troca à mão: o jogador decidiu onde quer estar
    return _trocarFoco(pid);
  }
  // Com a sala na masmorra, o herói meu que está na cidade e ainda não clicou em
  // "Voltar à masmorra" (o que fez a saída, antes de quem ele ressuscitou). Null
  // com a sala inteira na cidade.
  function _heroiFazendoCompras() {
    if (!cityState || cityState.phase !== 'playing') return null;
    const meus = (cityState.players || []).filter(p => p && p.fora_masmorra
      && p.fora_masmorra.fase === 'cidade' && (p.id === myPid || meusHerois.includes(p.id)));
    return meus.find(p => !p.fora_masmorra.acompanha) || meus[0] || null;
  }
  function _trocarFoco(pid) {
    if (!meusHerois.includes(pid) || pid === myPid) return false;
    // Na cidade com o grupo na masmorra, o foco não sai de quem está comprando:
    // os outros estão lá dentro e a ação seria recusada (o cartão ainda abre a ficha).
    if (_heroiFazendoCompras()) return false;
    _limparPendentesDeFoco();
    myPid = pid;
    if (gameState) isMyTurn = _calcIsMyTurn(gameState);
    _emit('focoHeroi', { pid, auto: false });
    return true;
  }
  // Condições NOVAS dos monstros acordados desde o estado anterior (aviso ao Mestre).
  // `vistas` é um Map id→Set que o chamador guarda; null = 1º estado, que só registra.
  function novasCondicoesMonstros(vistas, state) {
    const atual = new Map(), novas = [];
    for (const m of (state && state.monsters) || []) {
      if (!(m.hp > 0) || !m.initiative_engaged) continue;
      const conds = condicoesDe(m, false, state);
      atual.set(m.id, new Set(conds.map(c => c.id)));
      if (!vistas) continue;
      const antes = vistas.get(m.id);
      for (const c of conds) if (!antes || !antes.has(c.id)) novas.push({ monstro: m, cond: c });
    }
    return { vistas: atual, novas };
  }
  function ehMeuHeroi(pid) {
    return meusHerois.length ? meusHerois.includes(pid) : pid === myPid;
  }
  function cascaDaClasse(cls) {
    const p = ((lobbyState && lobbyState.players) || [])
      .find(q => q && q.class_id === cls && meusHerois.includes(q.id));
    return p ? p.id : undefined;
  }
  function selectParty(classes) { send({ type: 'select_party', classes }); }

  // Avisos que ESPERAM RESPOSTA do jogador. Chegam com `heroi` quando o alvo é um
  // herói extra do grupo; o foco vai para ele para o painel abrir e a resposta
  // sair com o `heroi` certo. Mensagem informativa NÃO entra aqui (não rouba foco).
  const _AVISOS_COM_RESPOSTA = new Set([
    'spell_pick_prompt',            // escolha de magias ao subir de nível
    'sorte_reacao',                 // oferta de re-rolagem (Sorte)
    'fire_prompt',                  // escolha do fogo/direção
    'teleporte_destino_prompt',     // escolher o destino do teletransporte
    'teleporte_save_prompt',        // consentir/resistir ao teletransporte
    'metamorfose_save_prompt',      // consentir/resistir à metamorfose
    'tempestade_ciclones_prompt',   // posicionar ciclones
    'ira_rocha_ardente_prompt',     // posicionar a Ira da Rocha Ardente
    'veredito_radiante_prompt',     // ativar o dano sagrado da espada bastarda
  ]);
  // As mensagens que RESPONDEM a esses avisos (enviá-las marca a volta do foco).
  const _RESPOSTAS_DE_AVISO = new Set([
    'escolher_magia_nivel', 'sorte_reacao', 'fire_choice', 'teleporte_destino',
    'teleporte_consent', 'metamorfose_consent', 'tempestade_ciclones_posicoes',
    'ira_rocha_ardente_chamas', 'veredito_radiante_choice',
  ]);
  function souAnfitriao(host) {
    return host != null && host === (connPid || myPid);
  }

  function _handle(msg) {
    if (msg.heroi && meusHerois.includes(msg.heroi) && _AVISOS_COM_RESPOSTA.has(msg.type)) {
      if (msg.heroi !== myPid) {
        // Avisos em fila (do mesmo herói, ou o do próximo herói chegando antes
        // de o foco voltar) guardam o herói de ORIGEM.
        const de = _voltaFoco && (_voltaFoco.para === msg.heroi || _voltaFoco.respondido)
          ? _voltaFoco.de : myPid;
        _trocarFoco(msg.heroi);
        _voltaFoco = { de, para: msg.heroi, respondido: false };
      } else if (_voltaFoco && _voltaFoco.para === msg.heroi) {
        _voltaFoco.respondido = false;   // próximo aviso da fila: espera de novo
      }
    }
    switch (msg.type) {

      case 'lobby_state':
        lobbyState = msg;
        if (!myPid) {
          const me = msg.players.find(p => p.name === myName);
          if (me) myPid = me.id;
        }
        _aprenderConexao(msg.players);
        // Sala confirmada → grava a sessão para reconexão (queda ou F5)
        if (msg.code) { _sessCode = msg.code; _saveSession(); }
        _emit('lobbyState', msg);
        break;

      case 'game_start':
        // O Mestre (re)chegado com a partida em andamento não está em players[]:
        // o servidor diz o pid dele aqui, e a sessão de reconexão passa a tê-lo.
        if (msg.pid) { myPid = msg.pid; connPid = msg.pid; _saveSession(); }
        cityState = null;
        pendingMove = null;
        if (msg.instrumentos_base) instrumentoBaseCache = msg.instrumentos_base;
        _emit('gameStart');
        break;

      case 'city_state':
        _limparTurnoInimigo();
        _clearSmokeReaction();
        cityState = msg;
        pendingMove = null;
        // Descarta o estado da masmorra ANTERIOR (simétrico ao enter_dungeon, que
        // limpa cityState). Sem isto, os leitores que preferem gameState — como o
        // modal de inventário (_currentPlayer) — mostram o paperdoll/bolsa
        // congelados da última masmorra na cidade: a armadura recém-comprada entra
        // em cityState.gear mas o modal continua lendo o gameState velho (o item
        // aparece ao vender, que lê cityState, mas não no boneco). Cidade e masmorra
        // são fases mutuamente exclusivas no cliente.
        gameState = null;
        if (msg.guild && Array.isArray(msg.guild.catalog)) guildCatalogCache = msg.guild.catalog;
        _captarStory(msg);
        if (msg.active_scene) _emit('sceneStart', msg.active_scene);
        if (!myPid) {
          const me = msg.players.find(p => p.name === myName);
          if (me) myPid = me.id;
        }
        _aprenderConexao(msg.players);
        // Aviso respondido na cidade (ex.: escolha de magia): o foco volta à
        // origem, como no game_state da masmorra.
        _devolverFocoAposAviso();
        // Grupo na masmorra e um herói meu na cidade (saiu pela escada): compras,
        // templo e "Voltar à masmorra" são dele — o foco fica nele.
        { const h = _heroiFazendoCompras();
          if (h && h.id !== myPid) { myPid = h.id; _emit('focoHeroi', { pid: h.id, auto: true }); } }
        // Quem entra num jogo salvo já em andamento cai direto na cidade, sem
        // lobby_state: a sessão de reconexão (F5/queda) é gravada daqui.
        if (msg.code && msg.code !== _sessCode) { _sessCode = msg.code; _saveSession(); }
        _emit('cityState', msg);
        break;

      case 'shop_result':
        _emit('shopResult', msg);
        break;

      case 'refugio_state':
        _emit('refugioState', msg);
        break;

      case 'rumor':
        _emit('rumor', msg);
        break;

      case 'caderno_estado':
        _emit('cadernoEstado', msg);
        break;

      case 'adventurer_diary_state':
        _emit('adventurerDiaryState', msg);
        break;

      case 'monster_knowledge_state':
        _emit('monsterKnowledgeState', msg);
        break;

      case 'quarto_state':
        _emit('quartoState', msg);
        break;

      case 'enter_dungeon':
        _limparTurnoInimigo();
        _clearSmokeReaction();
        cityState = null;
        // Descarta o estado da masmorra ANTERIOR. Sem isso, o renderer 3D
        // reconstrói a cena (init3D) a partir do mapa antigo — causando "tela
        // preta"/mapa errado na 2ª+ entrada. O game_state fresco (enviado pelo
        // servidor logo após este enter_dungeon) reconstrói com o mapa correto.
        gameState = null;
        pendingMove = null;
        _intencoes = { rodada: null, vez: null, itens: [] };
        _emit('enterDungeon', msg);
        break;

      case 'game_state':
        // A penalidade é autoritativa no jogador. Só avisamos quando ela
        // começa, não a cada push_state (movimento, turno ou dano).
        const escuridaoAnterior = (gameState?.players || []).find(p => p.id === myPid)
          ?.escuridao_desvantagem === true;
        // O servidor omite os campos grandes que já enviou nesta conexão
        // (ESTADO_DIFERIVEL): reaproveita o que já temos. Sem cópia anterior,
        // pede o estado completo em vez de renderizar um mapa vazio.
        if (!_completarDiferidos(msg, gameState)) { send({ type: 'pedir_estado_completo' }); break; }
        gameState = msg;
        // O catálogo da Guilda também chega com o game_state (quem não passou pela cidade).
        if (Array.isArray(msg.guild_catalog) && msg.guild_catalog.length) guildCatalogCache = msg.guild_catalog;
        if (Array.isArray(msg.cinto_elegiveis) && msg.cinto_elegiveis.length) cintoElegiveis = new Set(msg.cinto_elegiveis);
        _limparPrevisoes();
        _captarStory(msg);
        if (msg.active_scene) _emit('sceneStart', msg.active_scene);
        // A sessão de teste não passa pelo lobby, onde normalmente o Mestre
        // aprende seu pid. Sem isto ele era tratado como espectador: aguardava
        // jogadores e o render ocultava os monstros pela névoa.
        if (!myPid && msg.test_mode && msg.master_pid) myPid = msg.master_pid;
        if (!myPid) {
          const me = msg.players.find(p => p.name === myName);
          if (me) myPid = me.id;
        }
        _aprenderConexao(msg.players);
        _devolverFocoAposAviso();
        _focarVez(msg);
        isMyTurn = _calcIsMyTurn(msg);
        // A prévia só permanece válida enquanto o herói continua na mesma
        // casa, com o mesmo orçamento de movimento e ainda no turno. Isso
        // evita confirmar uma rota velha depois de uma atualização autoritativa.
        if (pendingMove && myPid) {
          const testPreview = pendingMove.testHeroId != null && msg.test_mode;
          const pme = testPreview
            ? msg.players.find(p => String(p.id) === String(pendingMove.testHeroId))
            : msg.players.find(p => p.id === myPid);
          const mesmaOrigem = pme && Array.isArray(pendingMove.origin)
            && pme.pos?.[0] === pendingMove.origin[0]
            && pme.pos?.[1] === pendingMove.origin[1];
          const mesmoOrcamento = pme && Number(pme.moves_left) === Number(pendingMove.moves_left);
          const atorTeste = msg.test_mode && msg.test_combat?.active
            ? msg.test_combat.queue?.[msg.test_combat.index] : null;
          const turnoTesteValido = !testPreview ||
            (atorTeste?.kind === 'hero' && String(atorTeste.id) === String(pendingMove.testHeroId));
          if ((!testPreview && !isMyTurn) || !mesmaOrigem || !mesmoOrcamento || !turnoTesteValido)
            pendingMove = null;
        }
        // (Sobrevivência cliente 0–100 desativada — fome/sede são autoritativos do
        // servidor, escala 0–100. Sem consumo/colapso fantasma no cliente.)
        // Auto-clear pending skill when turn ends or action was processed
        if (pendingSkill && myPid) {
          const sme = msg.players.find(p => p.id === myPid);
          if (!isMyTurn || (sme && sme.action_done)) pendingSkill = null;
        }
        // Warrior: ao deixar de ser meu turno, descarta habilidades armadas
        // (no próximo turno ficam selecionáveis de novo).
        if (warriorSelected.length && !isMyTurn) warriorSelected = [];
        if (!isMyTurn) warriorFuriaAttacks = 2;
        _emit('gameState', msg);
        const meEscuridao = msg.players.find(p => p.id === myPid && !p.is_master);
        if (msg.phase === 'playing' && meEscuridao?.alive !== false
            && meEscuridao?.escuridao_desvantagem === true && !escuridaoAnterior) {
          _emit('darknessEntered', { rounds: meEscuridao.escuridao_rodadas || 0 });
        }
        break;

      case 'scene_start':
        _emit('sceneStart', { scene: msg.scene, session: msg.session, paused: msg.paused });
        break;
      case 'scene_branch': _emit('sceneBranch', msg); break;
      case 'scene_test_result': _emit('sceneTestResult', msg); break;
      case 'scene_end_warning': _emit('sceneEndWarning', msg); break;
      case 'scene_end': _emit('sceneEnd', msg); break;
      case 'story_complete':
        if (msg.key) _storyShown.add(msg.key);
        _emit('storyComplete', msg);
        break;

      case 'caravan_sponsorship_request':
        _emit('caravanSponsorshipRequest', msg);
        break;
      case 'caravan_sponsorship_failed':
        _emit('caravanSponsorshipFailed', msg);
        break;
      case 'caravan_sponsorship_started':
        _emit('caravanSponsorshipStarted', msg);
        break;
      case 'caravan_sponsorship_closed':
        _emit('caravanSponsorshipClosed', msg);
        break;
      case 'world_adventure_encounter_choice':
        _emit('worldAdventureEncounterChoice', msg);
        break;
      case 'world_adventure_encounter_choice_closed':
        _emit('worldAdventureEncounterChoiceClosed', msg);
        break;

      case 'gm_narration':
        _emit('gmNarration', msg.text);
        break;

      case 'bot_relatorio':
        _emit('botRelatorio', msg.relatorio);   // relatório do "rodar tudo" da mesa do editor
        break;

      case 'esconderijo_achado':
        _emit('esconderijoAchado', msg);   // {decor_id, pos, heroi_id, texto}
        break;

      case 'ability_activation':
        _emit('abilityActivation', msg);
        break;

      case 'fala':
        _emit('fala', msg);   // {falante:{nome,emoji}, texto, pos}
        break;

      case 'licao_passo':
        _emit('licaoPasso', msg);   // {licao_id, passo:{i,n,titulo,texto,porque,ui,dica,informativo}}
        break;

      case 'licao_passo_ok':
        _emit('licaoPassoOk', msg);     // {licao_id, passo, total}
        break;

      case 'licao_concluida':
        _emit('licaoConcluida', msg);   // {licao_id, recompensa:{ouro,xp,trilha}}
        break;

      case 'licao_pulada':
        _emit('licaoPulada', msg);      // {licao_id} — o jogador seguiu adiante sem terminar a lição
        break;

      case 'licao_dica':
        _emit('licaoDica', msg);        // {licao_id, motivo}
        break;

      case 'licao_resultado':
        _emit('licaoResultado', msg);   // {licao_id, chave, roll, bonus, total, ca}
        break;

      case 'metamorfose_catalog':
        metamorfoseCatalog = Array.isArray(msg.formas) ? msg.formas : [];
        _emit('metamorfoseCatalog', metamorfoseCatalog);
        break;

      case 'previsao_ataque':
        if (msg.chave) {
          _previsoes[msg.chave] = msg;
          delete _previsoesPedidas[msg.chave];
        }
        _emit('previsaoAtaque', msg);
        break;

      case 'reacao_elemental':
        _emit('reacaoElemental', msg);
        break;

      case 'intencoes_monstros':
        {
          const r = { rodada: msg.rodada, vez: msg.vez == null ? null : msg.vez,
                      itens: Array.isArray(msg.itens) ? msg.itens : [] };
          // Resposta velha (outra rodada/vez) não substitui nada.
          if (_intencoesValem(r, gameState)) _intencoes = r;
          _emit('intencoesMonstros', r);
        }
        break;

      case 'mission_summary':
        _emit('missionSummary', msg);
        break;

      case 'game_over':
        _limparTurnoInimigo();
        _clearSmokeReaction();
        clearSession();   // aventura encerrada — não tentar reconectar depois
        _captarStory(msg);
        _emit('gameOver', msg);
        break;

      case 'dice_roll':
        _emit('diceRoll', msg);
        break;

      case 'attack_feedback':
        // Evento exclusivamente visual: o servidor já resolveu o ataque.
        _emit('attackFeedback', msg);
        break;

      case 'spell_animation':
        // Evento visual autoritativo (o caminho já foi resolvido pelo servidor).
        // O módulo de estado só roteia a mensagem; a animação pertence ao
        // renderer em game.js.
        _emit('spellAnimation', msg);
        break;

      case 'ira_rocha_ardente_prompt':
        _emit('iraRochaArdentePrompt', msg);
        break;

      case 'tempestade_ciclones_prompt':
        _emit('tempestadeCiclonesPrompt', msg);
        break;

      case 'teleporte_save_prompt':
        _emit('teleporteSavePrompt', msg);
        break;

      case 'teleporte_destino_prompt':
        _emit('teleporteDestinoPrompt', msg);
        break;

      case 'teleporte_result':
        _emit('teleporteResult', msg);
        break;

      case 'sorte_reacao':
        _emit('sorteReacao', msg);
        break;

      case 'smoke_reaction_prompt':
        smokeReaction = msg;
        _emit('smokeReactionPrompt', msg);
        break;

      case 'smoke_reaction_closed':
        if (smokeReaction && smokeReaction.request_id === msg.request_id) {
          smokeReaction = null;
          _emit('smokeReactionClosed', msg);
        }
        break;

      case 'trap_result':
        _emit('trapResult', msg);
        break;

      case 'training_rockfall':
        _emit('trainingRockfall', msg);
        break;

      case 'armadilha_disparo':   // público: armadilha de área disparou (som)
        _emit('armadilhaDisparo', msg);
        break;

      case 'armadilha_impacto':   // resultado público para animações condicionadas ao save
        _emit('armadilhaImpacto', msg);
        break;

      case 'armadilha_veneno_impacto':
        _emit('armadilhaVenenoImpacto', msg);
        break;

      case 'armadilha_teleporte':     // o servidor manda este nome (não o do tipo da armadilha)
        _emit('armadilhaTeleporte', msg);
        break;

      case 'item_impacto':        // público: item de área de monstro caiu (som)
        _emit('itemImpacto', msg);
        break;

      case 'survival_result':
        _emit('survivalResult', msg);
        break;

      case 'fall_result':
        // A queda já foi resolvida pelo servidor; o renderer só apresenta o
        // resultado junto dos demais eventos de combate.
        _emit('fallResult', msg);
        break;

      case 'fire_prompt':
        _emit('firePrompt', msg);
        break;

      case 'condition_result':
        _emit('conditionResult', msg);
        break;

      case 'disease_result':
        _emit('diseaseResult', msg);
        break;

      case 'curse_result':
        _emit('curseResult', msg);
        break;

      case 'poison_result':
        _emit('poisonResult', msg);
        break;

      case 'equipment_damage_result':
        _emit('equipmentDamageResult', msg);
        break;

      case 'petrify_result':
        _emit('petrifyResult', msg);
        break;

      case 'metamorfose_save_prompt':
        _emit('metamorfoseSavePrompt', msg);
        break;

      case 'metamorfose_result':
        _emit('metamorfoseResult', msg);
        break;
      case 'metamorfose_forma_desbloqueada':
        _emit('metamorfoseFormaDesbloqueada', msg);
        break;

      case 'mental_control_result':
        _emit('mentalControlResult', msg);
        break;

      case 'acid_spit_result':
        _emit('acidSpitResult', msg);
        break;

      case 'magic_damage_failure_result':
        _emit('magicDamageFailureResult', msg);
        break;

      case 'freezing_result':
        _emit('freezingResult', msg);
        break;

      case 'stun_result':
        _emit('stunResult', msg);
        break;

      case 'death_result':
        _emit('deathResult', msg);
        break;

      case 'sleep_result':
        _emit('sleepResult', msg);
        break;

      case 'animar_result':
        // Resultado autoritativo de Animar Mortos: sincroniza a lista de
        // animados do Pedro (modelo client-side) e repassa ao renderer, que
        // dispara a animação D100 e atualiza a ficha.
        if (HERO_DATA.pedro && Array.isArray(msg.animados)) {
          HERO_DATA.pedro.animados = msg.animados;
        }
        _emit('animarResult', msg);
        break;

      case 'entity_step':
        // Deslize fiel de 1 casa (monstro inimigo / servo auto-comandado).
        // O renderer interpola from→to; o game_state seguinte reconcilia.
        _emit('entityStep', msg);
        break;

      case 'flaming_boots_hit':
        _emit('flamingBootsHit', msg);
        break;

      case 'servos_viram_po':
        _emit('servosViramPo', msg);
        break;
      case 'explosion_area':
        _emit('explosionArea', msg);
        break;
      case 'barrel_fire_explosion':
        _emit('barrelFireExplosion', msg);
        break;

      case 'spell_pick_prompt':
        _emit('spellPickPrompt', msg);   // {circulo, count, opcoes}
        break;

      case 'mestre_heroi_teste_opcoes':
        _emit('mestreHeroiTesteOpcoes', msg);
        break;

      case 'decor_loot':
        _emit('decor_loot', msg);
        break;

      case 'decor_message':
        _emit('decor_message', msg);
        break;

      case 'item_message':
        _emit('item_message', msg);
        break;

      case 'decor_mechanism':
        _emit('decor_mechanism', msg);
        break;

      case 'improviso_resultado':
        // Cascata 2d6 da Gaita (Fase 5) — quadro de resultado + fila de mira
        // dos passos que precisam de alvo (ver renderImprovisoQuadro em game.js).
        _emit('improvisoResultado', msg);
        break;
      case 'improviso_proximo':
        _emit('improvisoProximo', msg);
        break;

      case 'improviso_encore_choice':
        _emit('improvisoEncoreChoice', msg);
        break;

      case 'voto_guardiao_prompt':
        _emit('votoGuardiaoPrompt', msg);
        break;

      case 'veredito_radiante_prompt':
        _emit('vereditoRadiantePrompt', msg);
        break;

      case 'login_result':
        if (msg.ok) {
          account = msg.username;
          // O servidor normaliza o apelido (minúsculas) e o usa como nome do
          // jogador na sala do jogo salvo. Alinhar myName evita que a resolução
          // de myPid (por nome, em lobby/city/game_state) falhe por caixa.
          myName = msg.username;
        }
        _emit('loginResult', msg);   // {ok, username, error}
        break;

      case 'local_restore_result':
        if (pendingLocalAuth) {
          const auth = pendingLocalAuth;
          pendingLocalAuth = null;
          if (!msg.ok) _emit('loginResult', { ok: false, error: msg.error || 'Não foi possível restaurar o salvamento local.' });
          else send({ type: auth.create ? 'create_account' : 'login', username: auth.name, password: auth.password });
        }
        break;

      case 'local_snapshot':
        if (msg.bundle && account) LFHLocalDocs.applySnapshot(account, msg.bundle)
          .catch(error => _emit('localSaveError', error));
        break;

      case 'local_document':
        if (account) LFHLocalDocs.applyDocument(account, msg)
          .catch(error => _emit('localSaveError', error));
        break;

      case 'savegames_list':
        savegames = msg.savegames || [];
        // Cache "grudento": só substitui se a mensagem trouxer campaigns. Assim um
        // savegames_list parcial (ex.: resposta de apagar) não zera as campanhas já
        // conhecidas — o que esvaziava o seletor de campanha da tela "Meus Jogos".
        if (msg.campaigns) campaignsCache = msg.campaigns;
        _emit('savegamesList', savegames);
        break;

      case 'salvo_para_sair':
        // Resposta ao "💾 Salvar e sair": o progresso está gravado; o renderer
        // fecha a sessão e volta para "Meus Jogos".
        _emit('salvoParaSair', msg);
        break;

      case 'turno_inimigo_agindo':
        _turnoInimigo = { ..._turnoInimigo, agindo: msg.monstro_id || null,
                          proximos: Array.isArray(msg.proximos) ? msg.proximos : [] };
        _emit('turnoInimigo', msg);
        break;

      case 'resumo_ataque_inimigo':
        _turnoInimigo = { ..._turnoInimigo, resumo: msg };
        _emit('resumoInimigo', msg);
        break;

      case 'resumo_inimigo_fechado':
        _turnoInimigo = { ..._turnoInimigo, resumo: null };
        _emit('resumoInimigo', null);
        break;

      case 'premio_catalogo':
        _emit('premioCatalogo', msg);
      case 'rolagem_mestre':
        _emit('rolagemMestre', msg);   // rolagem secreta: só o Mestre recebe o total
        break;

      case 'saved':
        // O jogo salvo foi gravado (checkpoint na cidade ou 1ª foto da
        // masmorra); o renderer mostra o aviso discreto.
        _emit('saved', msg);
        break;

      case 'savegame_created':
        _emit('savegameCreated', msg.savegame);
        break;

      case 'ponto_salvo':
        // Resposta ao "💾 Salvar agora": o renderer confirma com um aviso.
        _emit('pontoSalvo', msg.ponto);
        break;

      case 'campaign_vote_opened':
      case 'campaign_vote_updated':
        _emit('campaignVote', msg);
        break;

      case 'bestiary_milestone':
        _emit('bestiaryMilestone', msg);
        break;

      case 'error':
        // Resposta recusada: o aviso continua aberto, o foco fica onde está.
        if (_voltaFoco) _voltaFoco.respondido = false;
        _emit('serverError', msg.msg);
        break;
    }
  }

  // ── Action senders (thin wrappers over send) ───────────────────────────────
  function move(dx, dy)    { send({ type: 'move', dx, dy }); }
  // Caminho inteiro numa mensagem: o servidor valida casa a casa, anima o peão
  // para os outros (entity_step) e manda UM game_state no fim, em vez de um
  // estado completo por casa para todos os jogadores.
  function movePath(path) {
    if (!Array.isArray(path) || !path.length) return;
    if (path.length === 1) { move(path[0][0], path[0][1]); return; }
    send({ type: 'move_path', path: path.map(([dx, dy]) => [dx, dy]) });
  }
  function alterarAltura(delta, monsterId = null) {
    const msg = { type: 'alterar_altura', delta: Number(delta) };
    if (monsterId != null) msg.monster_id = monsterId;
    send(msg);
  }
  // ── Janela pós-turno do mago: a fila de servos ─────────────────────────────
  // O servidor é quem manda: `animados_atual` no game_state diz quem eu controlo
  // agora (id do servo, id do refém `refem_N`, ou null). Estes dois helpers são a única
  // fonte da decisão "encerrar servo vs. encerrar turno" no cliente.
  function encerrarAnimado(animadoId) {
    return send({ type: 'encerrar_animado', animado_id: animadoId });
  }

  function animadoAtual() {
    // DICT POR PID, não escalar: o game_state é montado UMA vez para a sala
    // inteira (_game_state_payload não recebe pid), então cada jogador lê a
    // própria entrada.
    return gameState?.animados_atual?.[myPid] ?? null;
  }

  // Devolve a peça cuja vez o botão de encerrar deve fechar, ou null quando o
  // botão significa "encerrar o turno do herói". A fila é ESTRITA (ordem de
  // iniciativa): só a peça da vez pode agir ou encerrar, seja qual for a
  // seleção visual. `selId` fica na assinatura para os chamadores existentes.
  function animadoPendenteParaEncerrar(selId) {
    if (!gameState || gameState.animados_turn !== myPid) return null;
    return animadoAtual();
  }

  // Uma peca da janela pos-turno ja gastou a vez? Autoritativo: vem do servidor.
  function animadoJaEncerrou(id) {
    if (id == null) return false;
    return (gameState?.animados_done || []).some(d => String(d) === String(id));
  }

  // A selecao visual ainda aponta para uma peca que pode agir? O renderer usa
  // isto para voltar sozinho a peca da vez depois de encerrar uma escolhida
  // fora de ordem -- sem isso o clique e o joystick agiriam com a peca gasta.
  function animadoSelecaoValida(selId) {
    if (!gameState || gameState.animados_turn !== myPid || selId == null) return false;
    if (animadoJaEncerrou(selId)) return false;
    // Ordem estrita: só a peça da vez é seleção válida.
    if (String(selId) !== String(animadoAtual())) return false;
    if (ehRefemId(selId)) {
      const pr = refemPorId(selId);
      return !!(pr && pr.freed && pr.rescuer_pid === myPid);
    }
    const me = (gameState.players || []).find(p => p.id === myPid);
    return (me?.animados || []).some(
      a => a && a.id === selId && a.vida_atual > 0 && !a.dominado_por_monstro);
  }

  // Quem o controle dirige AGORA: a peça da vez na janela pós-turno, ou o herói
  // fora dela. Devolve { kind, id, pos, moves_left, ref } ou null.
  // `kind` é 'hero' | 'animado' | 'prisoner'.
  function pecaControlada() {
    if (!gameState || !isMyTurn) return null;
    const me = (gameState.players || []).find(p => p.id === myPid && p.alive);
    if (gameState.animados_turn === myPid) {
      const atual = animadoAtual();
      if (ehRefemId(atual)) {
        const pr = refemPorId(atual);
        if (!pr) return null;
        return { kind: 'prisoner', id: pr.id, pos: pr.pos,
                 moves_left: pr.moves_left || 0, ref: pr };
      }
      const a = (me?.animados || []).find(x => x && x.id === atual);
      if (!a) return null;
      return { kind: 'animado', id: a.id, pos: a.pos,
               moves_left: a.moves_left || 0, ref: a };
    }
    if (!me) return null;
    return { kind: 'hero', id: me.id, pos: me.pos,
             moves_left: me.moves_left || 0, ref: me };
  }

  function endTurn(facing = null)       {
    // Consumo de fome/sede é 100% autoritativo do servidor (escala 0–100).
    // O antigo consumo cliente foi desativado.
    // Habilidades do guerreiro só valem para o ataque que as envia. Encerrar o
    // turno sem atacar as descarta localmente, sem custo e sem gastar a
    // especialização de combinação da Guilda.
    clearWarriorSelected();
    // `facing` (opcional): direção escolhida pelo jogador ao encerrar o turno.
    const msg = { type: 'end_turn' };
    if (Array.isArray(facing) && facing.length === 2) msg.facing = [facing[0], facing[1]];
    return send(msg);
  }
  // Desfazer o último movimento e Esperar (adiar a vez); o servidor decide se vale
  // (`pode_desfazer`/`pode_esperar` no jogador) e responde erro se não.
  function desfazerMovimento() { return send({ type: 'desfazer_movimento' }); }
  function esperarVez()        { return send({ type: 'esperar_vez' }); }

  // ── Condições de um ator (puro) ───────────────────────────────────────────
  // REGISTRO ÚNICO das condições negativas que o jogo mostra como ícone (card da vez e resumo
  // antes do turno). Cada entrada diz como detectar a condição num ator (herói ou monstro) e
  // devolve {valor, rodadas}: `valor` é o texto curto ao lado do ícone (nível, contagem) e
  // `rodadas` a duração (0 = sem duração conhecida). `nome`, `efeito`, `remover` e `semDuracao`
  // são CHAVES de idioma, nunca texto: este módulo não conhece o I18N, quem desenha traduz.
  // `efeito` = o que a condição faz; `remover(ator, r)` = chave de como acabar (null = não mostrar:
  // ação de herói não vale para monstro); `semDuracao` = o que dizer quando não há rodadas.
  // `resumo:false` deixa a condição fora do resumo antes do turno (medo e lentidão só aparecem
  // no card, como sempre). Condição nova = uma entrada aqui; todos os desenhos passam a mostrá-la.
  // Só escreva em `efeito`/`remover` regra que o servidor realmente aplica.
  const _numCond = v => { const n = Number(v); return Number.isFinite(n) && n > 0 ? Math.ceil(n) : 0; };
  const _TIP = 'ui.condicao.tip.';
  const _fimDaDuracao = (a, r) => (r.rodadas ? _TIP + 'remover_fim' : null);
  const _soHeroi = chave => a => (a.class_id ? _TIP + chave : null);
  // `painel(ator, r)` (opcional) diz como a linha aparece no PAINEL DE STATUS completo: chaves e
  // parâmetros do nome e do efeito (mais um prefixo de ícone), reproduzindo o texto que o painel já
  // tinha. Sem `painel`, a linha usa ícone + `nome` e o `efeito` do tooltip. `rodadasArea` é a
  // duração da ÁREA (silêncio), que o painel mostra mas o tooltip não (o efeito acaba ao sair).
  const CONDICOES = [
    { id: 'sangramento', icone: '🩸', nome: 'ui.condicao.sangramento', resumo: true,
      efeito: _TIP + 'sangramento.efeito', remover: _soHeroi('sangramento.remover'), semDuracao: _TIP + 'sangramento.sem_duracao',
      painel: (a, r) => { const n = Math.max(0, Math.min(3, Number(a.sangramento_nivel) || 0));
        return { prefixo: '🩸 ', nome: ['ui.status.sangramento', { n }], efeito: ['ui.status.sangramento_ef', { n, r: Number(a.sangramento_rodadas) || 0 }] }; },
      detecta: a => { const n = _numCond(a.sangramento_nivel); return n ? { valor: `N${n}`, rodadas: _numCond(a.sangramento_rodadas) } : null; } },
    { id: 'ferida_aberta', icone: '🩹', nome: 'ui.condicao.ferida_aberta_titulo', resumo: true,
      efeito: 'ui.status.ferida_aberta_ef', remover: () => _TIP + 'ferida_aberta.remover', semDuracao: _TIP + 'ferida_aberta.sem_duracao',
      painel: () => ({ prefixo: '🩹 ', nome: ['ui.status.ferida_aberta'], efeito: ['ui.status.ferida_aberta_ef'] }),
      detecta: a => a.ferida_aberta ? { valor: '', rodadas: 0 } : null },
    { id: 'hemorragia', icone: '🩸', nome: 'ui.condicao.hemorragia', resumo: true,
      efeito: 'ui.condicao.hemorragia_desc', remover: _soHeroi('hemorragia.remover'), semDuracao: _TIP + 'hemorragia.sem_duracao',
      painel: () => ({ prefixo: '⚠️ ', nome: ['ui.status.hemorragia'], efeito: ['ui.status.hemorragia_ef'] }),
      detecta: a => a.hemorragia ? { valor: '', rodadas: 0 } : null },
    { id: 'em_chamas', icone: '🔥', nome: 'ui.hud.resumo_chamas', resumo: true,
      efeito: _TIP + 'em_chamas.efeito',
      // chamas_agua_apaga só é false no Fogo Grego (o servidor grava true nas demais fontes)
      remover: a => _TIP + (a.chamas_agua_apaga === false ? 'em_chamas.remover_acao' : (a.class_id ? 'em_chamas.remover' : 'em_chamas.remover_agua')),
      painel: (a, r) => ({ nome: ['ui.status.em_chamas'], efeito: ['ui.status.em_chamas_ef', { n: r.rodadas }] }),
      detecta: a => { const n = _numCond(a.em_chamas_rodadas); return n ? { valor: '', rodadas: n } : null; } },
    { id: 'acido_residual', icone: '🧪', nome: 'ui.hud.resumo_acido', resumo: true,
      efeito: _TIP + 'acido_residual.efeito', remover: () => _TIP + 'acido_residual.remover', semDuracao: _TIP + 'acido_residual.sem_duracao',
      painel: (a) => ({ nome: ['ui.status.acido_residual'], efeito: ['ui.status.acido_dano_proximo_turno', { n: a.acido_residual }] }),
      detecta: a => { const n = _numCond(a.acido_residual); return n ? { valor: String(n), rodadas: 0 } : null; } },
    // Veneno e petrificação têm linhas próprias e mais ricas no painel (um veneno por linha, marcas):
    // o painel as consome do registro sem desenhá-las.
    { id: 'veneno', icone: '☠️', nome: 'ui.hud.resumo_veneno', resumo: true,
      efeito: _TIP + 'veneno.efeito',
      remover: a => _TIP + (a.class_id ? 'veneno.remover' : 'remover_fim'),
      detecta: a => {
        if (!Array.isArray(a.efeitos_veneno) || !a.efeitos_veneno.length) return null;
        const maior = Math.max(0, ...a.efeitos_veneno.map(e => _numCond(e && e.duracao)));
        return { valor: a.efeitos_veneno.length > 1 ? `×${a.efeitos_veneno.length}` : '', rodadas: maior };
      } },
    { id: 'sono', icone: '💤', nome: 'ui.hud.resumo_sono', resumo: true,
      efeito: _TIP + 'sono.efeito', remover: () => _TIP + 'sono.remover',
      painel: (a) => ({ nome: ['ui.status.sono'], efeito: ['ui.status.perde_o_turno_acorda_ao_sofrer_dano'], rodadas: a.dormindo_rodadas }),
      detecta: a => { const n = _numCond(a.dormindo_rodadas); return (n || a.dormindo) ? { valor: '', rodadas: n } : null; } },
    { id: 'paralisia', icone: '🧊', nome: 'ui.hud.resumo_paralisia', resumo: true,
      efeito: 'ui.status.paralisado_ef', remover: () => _TIP + 'paralisia.remover',
      painel: (a) => ({ nome: ['ui.status.paralisado'], efeito: ['ui.status.paralisado_ef'], rodadas: a.paralisado_rodadas }),
      detecta: a => { const n = _numCond(a.paralisado_rodadas); return (n || a.paralisado) ? { valor: '', rodadas: n } : null; } },
    { id: 'cegueira', icone: '🙈', nome: 'ui.hud.resumo_cegueira', resumo: true,
      efeito: _TIP + 'cegueira.efeito', remover: _fimDaDuracao,
      painel: (a) => ({ nome: ['ui.status.cego'], efeito: ['ui.status.cego_ef'], rodadas: a.cego_rodadas }),
      detecta: a => { const n = _numCond(a.cego_rodadas); return (n || a.cego) ? { valor: '', rodadas: n } : null; } },
    { id: 'petrificacao', icone: '🪨', nome: 'ui.condicao.petrificacao', resumo: true,
      efeito: _TIP + 'petrificacao.efeito', remover: () => 'ui.condicao.petrificacao_purificacao', semDuracao: _TIP + 'petrificacao.sem_duracao',
      detecta: a => { const n = _numCond(a.petrificacao_marcas); return n ? { valor: String(n), rodadas: 0 } : null; } },
    { id: 'medo', icone: '😨', nome: 'ui.status.card.medo', resumo: false,
      efeito: 'ui.status.medo_ef', remover: _fimDaDuracao,
      painel: (a) => ({ nome: ['ui.status.medo'], efeito: ['ui.status.medo_ef'], rodadas: a.medo_rodadas }),
      detecta: a => (a.com_medo || _numCond(a.medo_rodadas)) ? { valor: '', rodadas: _numCond(a.medo_rodadas) } : null },
    { id: 'lento', icone: '🐌', nome: 'ui.status.card.lento', resumo: false,
      efeito: 'ui.status.lentidao_ef', remover: _fimDaDuracao,
      painel: (a) => ({ nome: ['ui.status.lentidao'], efeito: ['ui.status.lentidao_ef'], rodadas: a.lento_rodadas }),
      detecta: a => (a.lento || _numCond(a.lento_rodadas)) ? { valor: '', rodadas: _numCond(a.lento_rodadas) } : null },
    // Condições que dependem do estado do jogo ou de campos do herói (só heróis têm class_id).
    // Silêncio: o servidor (_em_silencio) olha a zona `silencio` ativa, quadrada (lado padrão 4,
    // canto central cx,cy) que contém a casa do herói, salvo imunidade até a rodada atual.
    { id: 'silencio', icone: '🔇', nome: _TIP + 'silencio.nome', resumo: true,
      efeito: _TIP + 'silencio.efeito', remover: () => 'ui.silencio.sair', semDuracao: 'ui.silencio.duracao',
      painel: (a, r) => ({ nome: ['ui.status.silencio'], efeito: ['ui.status.nao_pode_lancar_magias_bonus_musicais_sao'], rodadas: r.rodadasArea }),
      detecta: (a, estado) => {
        if (!a.class_id || !estado || !Array.isArray(a.pos)) return null;
        const rodada = Number(estado.round != null ? estado.round : estado.round_num) || 0;
        if (Number(a.imune_silencio_ate || 0) >= rodada && a.imune_silencio_ate != null) return null;
        const dentro = z => {
          if (!z || !z.ativa || z.tipo !== 'silencio') return false;
          const h = Math.floor((Number(z.lado) || 4) / 2);
          return a.pos[0] >= z.cx - h + 1 && a.pos[0] <= z.cx + h && a.pos[1] >= z.cy - h + 1 && a.pos[1] <= z.cy + h;
        };
        const zonas = (estado.zonas_especiais || []).filter(dentro);
        return zonas.length ? { valor: '', rodadas: 0, rodadasArea: Math.max(...zonas.map(z => Number(z.duracao) || 0)) } : null;
      } },
    // Agarrado: `preso` + `preso_por` (o servidor solta quem estiver preso quando o captor morre).
    // A fonte é o nome do monstro que segura, quando ele está na lista do estado.
    { id: 'agarrado', icone: '🐊', nome: _TIP + 'agarrado.nome', resumo: true,
      efeito: _TIP + 'agarrado.efeito', remover: () => _TIP + 'agarrado.remover', semDuracao: 'ui.agarrado.duracao',
      detecta: (a, estado) => {
        if (!a.class_id || !a.preso || a.preso_por == null || a.engolido || a.bau_engolido) return null;
        const captor = estado && (estado.monsters || []).find(m => String(m.id) === String(a.preso_por));
        return { valor: '', rodadas: 0, fonte: captor ? (captor.name || captor.nome || null) : null };
      } },
    // Derrubado: o aviso diz "sem movimento no próximo turno" enquanto o campo existir.
    { id: 'derrubado', icone: '💥', nome: _TIP + 'derrubado.nome', resumo: true,
      efeito: _TIP + 'derrubado.efeito', remover: () => _TIP + 'derrubado.remover', semDuracao: 'ui.derrubado.duracao_proximo',
      detecta: a => (a.class_id && a.derrubado_sem_movimento) ? { valor: '', rodadas: 0 } : null },
    { id: 'cola', icone: '🍯', nome: _TIP + 'cola.nome', resumo: true,
      efeito: _TIP + 'cola.efeito', remover: _fimDaDuracao,
      detecta: a => (a.class_id && a.cola_sem_movimento) ? { valor: '', rodadas: _numCond(a.mov_reduzido_rodadas) } : null },
    // Perde o turno (teia, rede, atordoamento): o servidor consome a marca ao encerrar o turno perdido.
    { id: 'imobilizado', icone: '🕸️', nome: _TIP + 'imobilizado.nome', resumo: true,
      efeito: _TIP + 'imobilizado.efeito', remover: () => _TIP + 'imobilizado.remover',
      painel: (a, r) => ({ nome: ['ui.status.imobilizado'], efeito: ['ui.status.perde_o_turno_e_nao_pode_agir'], rodadas: a.perde_turno_rodadas || 1 }),
      detecta: a => a.perde_turno ? { valor: '', rodadas: _numCond(a.perde_turno_rodadas) || 1 } : null },
    { id: 'presa_marcada', icone: '🎯', nome: _TIP + 'presa_marcada.nome', resumo: false,
      efeito: _TIP + 'presa_marcada.efeito', remover: () => _TIP + 'presa_marcada.remover',
      detecta: a => a.presa_marcada > 0 ? { valor: '', rodadas: a.presa_marcada } : null },
  ];
  // ── Avisos de condição: janela completa só na 1ª vez (puro) ───────────────
  // Os avisos de condição repetem a mesma janela a cada ocorrência. Aqui se decide, por TIPO de
  // aviso, se vale a janela completa ou só um aviso curto. `chaveAvisoCondicao` devolve a chave do
  // tipo ou null: null = SEMPRE janela (armadilhas, dano, morte, sobrevivência, petrificação,
  // maldição, atordoamento... — o que muda uma decisão ou pode matar não é abreviado).
  const _PRISOES_AVISO = ['teia', 'cola', 'piche'];
  function chaveAvisoCondicao(msg) {
    if (!msg) return null;
    if (msg._condition) {
      return msg.condition_id === 'sangramento' || msg.condition_id === 'hemorragia' ? 'condicao:' + msg.condition_id : null;
    }
    if (msg.tipo === 'silencio' || msg.tipo === 'agarrado' || msg.tipo === 'derrubado' || msg.tipo === 'presenca_aterradora') return msg.tipo;
    if (msg.tipo === 'prisao' && _PRISOES_AVISO.includes(msg.prisao_id)) return 'prisao:' + msg.prisao_id;
    return null;
  }
  // modo: 'primeira' (padrão) | 'sempre' | 'curto'. `vistas` = Set das chaves já explicadas.
  // Devolve 'janela' ou 'toast'.
  function decidirAviso(chave, modo, vistas) {
    if (!chave || modo === 'sempre') return 'janela';
    if (modo === 'curto') return 'toast';
    return vistas && vistas.has(chave) ? 'toast' : 'janela';
  }

  // Condições ativas do ator, na ordem do registro:
  // [{id, icone, nome, valor, rodadas, efeito, remover, semDuracao, fonte}] (chaves de idioma; `fonte` é
  // o NOME de quem causou, quando se sabe). `soResumo` mantém só as que entram no resumo antes do turno.
  // `estado` (o game_state) é opcional: só as condições que dependem dele (silêncio, fonte do agarrão) o usam.
  function condicoesDe(ator, soResumo, estado) {
    const out = [];
    if (!ator) return out;
    for (const c of CONDICOES) {
      if (soResumo && !c.resumo) continue;
      const r = c.detecta(ator, estado);
      if (r) out.push({ id: c.id, icone: c.icone, nome: c.nome, valor: r.valor, rodadas: r.rodadas,
        efeito: c.efeito, remover: c.remover ? c.remover(ator, r) : null, semDuracao: c.semDuracao || null,
        fonte: r.fonte || null, rodadasArea: r.rodadasArea == null ? null : r.rodadasArea,
        painel: c.painel ? c.painel(ator, r) : null });
    }
    return out;
  }

  // ── Fichas dos servos (puro) ─────────────────────────────────────────────────
  // Quem aparece na fileira junto ao painel do herói `owner`: os servos na ordem em
  // que agem (servos_ordem, a mesma do servidor ao abrir a vez deles) e, depois, os
  // reféns que ele GUIA (Seguir anda sozinho e não abre vez). Cada entrada:
  // {kind:'servo'|'refem', id, ent, atual, feito}. `atual`/`feito` só valem na vez
  // dos servos DESTE herói.
  function fichasDosServos(state, owner) {
    if (!state || owner == null) return [];
    const heroi = (state.players || []).find(p => String(p.id) === String(owner));
    const vivos = ((heroi && heroi.animados) || [])
      .filter(a => a && (a.vida_atual || 0) > 0 && !a.dominado_por_monstro);
    const ordem = state.servos_ordem && state.servos_ordem[owner];
    const porId = new Map(vivos.map(a => [String(a.id), a]));
    const servos = Array.isArray(ordem)
      ? ordem.map(id => porId.get(String(id))).filter(Boolean)
      : vivos;
    const refens = (state.prisoners || []).filter(pr => pr && pr.freed && pr.alive !== false && !pr.salvo
      && String(pr.rescuer_pid) === String(owner) && (pr.modo || 'guiar') === 'guiar');
    const naVez = String(state.animados_turn) === String(owner);
    const atual = naVez ? (state.animados_atual || {})[owner] : null;
    const feitos = new Set(naVez ? (state.animados_done || []).map(String) : []);
    return [...servos.map(a => ({ kind: 'servo', ent: a })), ...refens.map(pr => ({ kind: 'refem', ent: pr }))]
      .map(x => ({ ...x, id: x.ent.id,
                   atual: atual != null && String(atual) === String(x.ent.id),
                   feito: feitos.has(String(x.ent.id)) }));
  }

  // Ataques que o servo pode usar, como o servidor resolve (handle_atacar_animado):
  // Animar Mortos básico faz UM golpe com o primeiro ataque (bônus do ataque ou o nível
  // do servo; dano do ataque ou o do servo); Senhor da Morte e elementais usam o motor
  // completo da criatura (todos os ataques, com o número de golpes). Refém não ataca.
  function ataquesDoServo(ent, kind) {
    if (!ent || kind === 'refem') return [];
    const atks = Array.isArray(ent.attacks) ? ent.attacks : [];
    const completo = !!ent.senhor_da_morte || (ent.tipo === 'elemental' && !!ent.tipo_elemental);
    const extra = Number(ent.comando?.acerto) || 0;   // aura do Comandante dos Mortos
    if (completo) {
      return atks.map(a => ({ nome: a.name || ent.nome, bonus: (Number(a.atk_bonus) || 0) + extra,
                              dano: a.damage || ent.dano || '1d4', vezes: Math.max(1, Number(a.num_attacks) || 1) }));
    }
    const a = atks[0] || {};
    return [{ nome: a.name || ent.nome, bonus: (a.atk_bonus != null ? Number(a.atk_bonus) : Number(ent.nivel || 1)) + extra,
              dano: a.damage || ent.dano || '1d4', vezes: 1 }];
  }
  // Prévia do Esperar (puro): espelho de handle_esperar_vez, que tira a entrada da
  // vez e a põe no FIM da fila da rodada. Devolve o que resta da rodada a partir de
  // quem agiria a seguir, com quem esperou por último. Não muda `order`.
  function filaAposEsperar(order, currentIndex) {
    if (!Array.isArray(order) || !(currentIndex >= 0) || currentIndex >= order.length) return [];
    return [...order.slice(currentIndex + 1), order[currentIndex]];
  }
  function sceneChoice(sceneId, eventId, optionId) { send({ type:'scene_choice', scene_id:sceneId, event_id:eventId, option_id:optionId }); }
  function sceneTest(sceneId, eventId) { send({ type:'scene_test', scene_id:sceneId, event_id:eventId }); }
  function sceneEnd(force) { send({ type:'scene_end', force:!!force }); }
  function sceneVisit(sceneId, eventId) { send({ type:'scene_visit', scene_id:sceneId, event_id:eventId }); }
  function setTurnTimer(enabled) { send({ type:'set_turn_timer', enabled:!!enabled }); }
  function setVisaoCompartilhada(enabled) { send({ type:'set_visao_compartilhada', enabled:!!enabled }); }
  // Marcadores são temporários; esta preferência só espelha ao servidor a
  // visão compartilhada local para filtrar a entrega dos marcadores.
  let _coopVisionPreferenceSent = null;
  function setCooperativeVisionPreference(enabled) {
    const value = !!enabled;
    if (_coopVisionPreferenceSent === value) return false;
    _coopVisionPreferenceSent = value;
    return send({ type: 'cooperative_vision_preference', enabled: value });
  }
  function createCooperativeMarker(category, targetType, target) {
    const categories = new Set(['attack', 'danger', 'investigate', 'move']);
    if (!categories.has(category)) return false;
    if (targetType === 'tile') {
      if (!Array.isArray(target) || target.length !== 2 || !target.every(Number.isInteger)) return false;
      return send({ type: 'cooperative_marker', category, target_type: 'tile', pos: target.slice() });
    }
    if (targetType === 'enemy' && typeof target === 'string' && target.length > 0)
      return send({ type: 'cooperative_marker', category, target_type: 'enemy', target_id: target });
    return false;
  }
  function setAtravessarAliados(enabled) { send({ type:'set_atravessar_aliados', enabled:!!enabled }); }
  // Ritmo do turno dos inimigos (só o anfitrião; "passo" só no Solo — o servidor decide).
  function setVelocidadeInimigos(nivel, autoSegundos) {
    send({ type:'set_velocidade_inimigos', nivel, auto_segundos: autoSegundos || 0 });
  }
  function continuarTurnoInimigo() {
    _turnoInimigo = { ..._turnoInimigo, resumo: null };   // a faixa some já; o servidor confirma
    _emit('resumoInimigo', null);
    send({ type:'continuar_turno_inimigo' });
  }
  function salvarESair() { send({ type:'salvar_e_sair' }); }
  // Visão compartilhada: heróis cuja visão SOMA à do jogador. `ativa` = escolha
  // local do jogador E permissão do anfitrião (decidida por quem chama). Fica de
  // fora: o próprio herói, quem morreu, quem saiu da masmorra e — se o próprio
  // herói está cego — todo mundo (cegueira suspende até a Clarividência).
  function heroisVisaoCompartilhada(state, myPid, ativa) {
    if (!ativa || !state || !Array.isArray(state.players)) return [];
    const me = state.players.find(p => p && p.id === myPid);
    if (!me || me.cego) return [];
    return state.players.filter(p => p && p.id !== myPid && p.alive && !p.fora_masmorra
      && Array.isArray(p.pos) && p.pos[0] >= 0 && p.pos[1] >= 0);
  }
  // Cura Completa do Templo para o grupo (ESPELHO de GameRoom._plano_cura_grupo_templo; o servidor
  // recalcula ao comprar). Puro: recebe o city_state. Custo = PV que faltam aos heróis vivos e
  // presentes / 3 (mínimo 1 moeda); sem ouro suficiente a cura é parcial (3 PV por moeda),
  // começando por quem tem mais PV faltando. `itens`: só quem muda, com hp antes/depois.
  const PV_POR_MOEDA_TEMPLO = 3;
  function planoCuraGrupoTemplo(state, myPid) {
    const jogadores = (state && Array.isArray(state.players)) ? state.players : [];
    const herois = jogadores.filter(p => p && p.class_id && !p.is_master && !p.test_hero
      && p.alive && p.connected !== false);
    const falta = h => Math.max(0, Number(h.max_hp || 0) - Number(h.hp || 0));
    const faltando = herois.reduce((n, h) => n + falta(h), 0);
    const custo = faltando ? Math.max(1, Math.floor(faltando / PV_POR_MOEDA_TEMPLO)) : 0;
    const ouro = h => Math.max(0, Number(h && h.gold) || 0);
    const eu = jogadores.find(p => p && p.id === myPid);
    const saldo = (state && state.solo_grupo && state.ouro_compartilhado)
      ? jogadores.filter(p => p && p.class_id && !p.is_master && !p.test_hero).reduce((n, h) => n + ouro(h), 0)
      : ouro(eu);
    const moedas = Math.min(custo, saldo);
    const parcial = moedas < custo;
    let verba = moedas * PV_POR_MOEDA_TEMPLO;
    const ordem = herois.filter(h => falta(h)).sort((a, b) =>
      falta(b) - falta(a) || (Number(a.slot) || 0) - (Number(b.slot) || 0) || String(a.id).localeCompare(String(b.id)));
    const itens = [];
    for (const h of ordem) {
      let cura = falta(h);
      if (parcial) { cura = Math.min(cura, verba); verba -= cura; }
      if (cura > 0) itens.push({ id: h.id, nome: h.name, max_hp: Number(h.max_hp), antes: Number(h.hp), depois: Number(h.hp) + cura });
    }
    return { faltando, custo, saldo, moedas, parcial, itens };
  }
  function setShortcut(slot, entry) { send({ type:'shortcut_set', slot, entry:entry || null }); }
  function shortcutActivated(entry, slot = null) {
    if (!entry || entry.kind !== 'skill' || !entry.id) return;
    const msg = { type:'shortcut_activate', entry: { kind:'skill', id:String(entry.id), source:entry.source || 'skill' } };
    if (Number.isInteger(slot) && slot >= 0 && slot < 10) msg.slot = slot;
    send(msg);
  }
  function _itemSourceFields(sourceInfo) {
    return sourceInfo?.source === 'utility_belt'
      ? { source: 'utility_belt', gear_slot: sourceInfo.gearSlot, pocket_index: sourceInfo.pocketIndex, belt_token: sourceInfo.beltToken }
      : {};
  }
  function moveUtilityBeltItem(direction, gearSlot, pocketIndex, bagIndex) {
    send({ type:'move_utility_belt_item', direction, gear_slot:gearSlot, pocket_index:pocketIndex, bag_index:bagIndex });
  }
  function useItem(id, sourceInfo) { send({ type: 'use_item', item_id: id, ..._itemSourceFields(sourceInfo) }); }
  function useCrystalBall(tx, ty) { send({ type: 'use_crystal_ball', tx: Number(tx), ty: Number(ty) }); }
  function readItem(id, bagIndex = null) {
    const msg = { type: 'read_item', item_id: id };
    if (Number.isInteger(bagIndex) && bagIndex >= 0) msg.bag_index = bagIndex;
    send(msg);
  }
  function respondFireChoice(choice) {
    const value = ['water', 'action', 'none'].includes(choice) ? choice : 'none';
    send({ type: 'fire_choice', choice: value });
  }
  function throwItem(id, targetId, targetPos, sourceInfo) { send({ type: 'throw_item', item_id: id, target_id: targetId, target_pos: targetPos, ..._itemSourceFields(sourceInfo) }); }
  function throwItemArea(id, tx, ty, sourceInfo) { send({ type: 'throw_item', item_id: id, tx, ty, ..._itemSourceFields(sourceInfo) }); }
  // Arremesso de arma equipada. O slot é parte da ação para que o servidor
  // não precise adivinhar entre uma arma principal e uma segunda arma.
  function throwWeapon(slot, targetId) { send({ type: 'throw', slot, target_id: targetId }); }
  function useLightningLineWeapon(slot, targetId, targetPos) {
    send({ type: 'lightning_line_weapon', slot, target_id: targetId, target_pos: targetPos });
  }
  function useWindLineWeapon(slot, targetId, targetPos) {
    send({ type: 'wind_line_weapon', slot, target_id: targetId, target_pos: targetPos });
  }
  function useTempestadeStaff(slot, targetId, targetPos) {
    send({ type: 'cajado_tempestade_weapon', slot, target_id: targetId, target_pos: targetPos });
  }
  function useHorizonShockWeapon(targetId, targetPos) {
    send({ type: 'horizon_shock_weapon', target_id: targetId, target_pos: targetPos });
  }
  function useThunderPulseWeapon() { send({ type: 'thunder_pulse_weapon' }); }
  function useSolarFlareWeapon() { send({ type: 'solar_flare_weapon' }); }
  function useRepeatingCrossbow(targetId, targetPos) { send({ type: 'repeating_crossbow_weapon', target_id: targetId, target_pos: targetPos }); }
  function apagarChamas()          { send({ type: 'apagar_chamas' }); }
  function estancarSangramento()   { send({ type: 'estancar_sangramento' }); }
  function escaparEstomago()       { send({ type: 'escapar_estomago' }); }
  function escaparBau()             { send({ type: 'escapar_bau' }); }
  function equipFromBag(i) { send({ type: 'equip_from_bag', slot_index: i }); }
  function setAutoEquipArrows(enabled, order) {
    send({ type: 'set_auto_equip_arrows', enabled: !!enabled, order: Array.isArray(order) ? order : [] });
  }
  function quickEquipFromBag(i) { send({ type: 'quick_equip_from_bag', slot_index: i }); }
  function unequip(key)    { send({ type: 'unequip',        slot_key: key }); }
  function repairItem(slot, bagIndex = null) {
    send({ type: 'repair_item', slot, bag_index: bagIndex });
  }
  // Largar/pegar itens no chão (masmorra). Largar: source 'bag' → ref = index;
  // 'gear' → ref = slotKey. Pegar: id do item no chão.
  function dropItem(source, ref) {
    if (source === 'bag') send({ type: 'drop_item', source: 'bag',  index: ref });
    else                  send({ type: 'drop_item', source: 'gear', slot_key: ref });
  }
  // Passa um item (bolsa ou equipado) de um herói meu para a bolsa de outro herói meu.
  function transferItem(source, ref, toHero, fromHero) {
    const m = { type: 'transfer_item', source, to_hero: toHero, heroi: fromHero };
    if (source === 'bag') m.index = ref; else m.slot_key = ref;
    send(m);
  }
  function pickupItem(id) { send({ type: 'pickup_item', ground_id: id }); }
  // Resolver puro: item do chão é pegável por `player`? (adjacência Chebyshev ≤1)
  // Espelho de `_utility_belt_stack_capacity` (server.py): unidades iguais por bolso.
  function _capacidadePilhaBolso(belt) {
    return ['cinto_utilidades_aprimorado', 'cinto_arsenal_encantado', 'maravilha_aventureiro_maior']
      .includes(belt && belt.id) ? 8 : 4;
  }
  // O item ainda cabe num bolso de cinto que já guarda unidades iguais? Então dá para pegá-lo mesmo com
  // a bolsa cheia: o servidor (`_route_acquired_item`) o manda direto para esse bolso.
  // Espelho do roteamento de `_route_acquired_item_impl`: primeiro um bolso do mesmo item com espaço; senão,
  // um bolso vazio num cinto que ainda não tem esse item (o servidor decide a elegibilidade: `cintoElegiveis`).
  function cabeNoBolso(player, item) {
    if (!player || !item || typeof item.id !== 'string') return false;
    const cintos = ['item1', 'item2'].map(key => player.gear && player.gear[key])
      .filter(belt => belt && Array.isArray(belt.utility_belt_slots));
    const igual = entry => entry && entry.item && entry.item.id === item.id;
    if (cintos.some(belt => belt.utility_belt_slots.some(e => igual(e) && Number(e.quantity) < _capacidadePilhaBolso(belt)))) return true;
    if (!cintoElegiveis.has(item.id)) return false;
    return cintos.some(belt => !belt.utility_belt_slots.some(igual) && belt.utility_belt_slots.some(e => !e));
  }
  function groundItemPickable(gi, player) {
    if (!gi || !player || !player.pos) return false;
    return Math.max(Math.abs(player.pos[0] - gi.pos[0]),
                    Math.abs(player.pos[1] - gi.pos[1])) <= 1;
  }
  function reorderBag(fromIndex, toIndex) { send({ type: 'reorder_bag', from_index: fromIndex, to_index: toIndex }); }
  function ordenarBolsa() { send({ type: 'ordenar_bolsa' }); }
  function itemVisto(index) { send({ type: 'item_visto', index }); }
  // Favorito: source 'bag' → ref = índice; 'gear' → ref = slotKey.
  function alternarFavorito(source, ref) {
    if (source === 'bag') send({ type: 'alternar_favorito', source: 'bag', index: ref });
    else                  send({ type: 'alternar_favorito', source: 'gear', slot_key: ref });
  }
  function juntarLaminas(origem, destino) { send({type:'juntar_laminas', origem, destino}); }
  function mesmaPilhaLaminas(a, b) {
    if (!a || !b || a.id !== 'laminas_riposta' || b.id !== 'laminas_riposta'
        || a.effect !== 'counter_blades' || b.effect !== 'counter_blades') return false;
    const venom = it => JSON.stringify([...new Set(it.poison_ids || [])].sort());
    return venom(a) === venom(b);
  }
  // Juntar pilhas de munição: origem/destino = {bolsa: i} ou {equip: 'off_hand'}.
  function juntarMunicao(origem, destino) { send({ type: 'juntar_municao', origem, destino }); }
  // Espelho de `_ammo_stack_key` do servidor: mesmo item, tipo, propriedades do
  // disparo e a mesma combinação de venenos. Mudou lá, mude aqui.
  const _CAMPOS_PILHA_MUNICAO = ['ammo_type', 'atk_bonus', 'damage_bonus', 'magical', 'silver', 'crit_min_nat_roll', 'crit_damage_multiplier',
    'extra_damage', 'extra_damage_types', 'damage_type', 'ammo_bonus', 'special_effect'];
  const _TIPOS_FLECHA = new Set(['flechas', 'flechas_prata', 'flechas_incendiarias', 'flechas_explosivas', 'flechas_magicas', 'flechas_magicas_mais_2', 'flechas_cristal_actus', 'flechas_cristal_fragmentacao']);
  const _TIPOS_VIROTE = new Set(['virotes', 'virotes_prata', 'virotes_incendiarios', 'virotes_explosivos', 'virotes_magicos', 'virotes_magicos_mais_2', 'virotes_cristal_actus', 'virotes_cristal_fragmentacao']);
  function _ehMunicao(it) { return !!it && (it.effect === 'ammo' || it.item_slot === 'ammo'); }
  function mesmaPilhaMunicao(a, b) {
    if (!_ehMunicao(a) || !_ehMunicao(b) || a.id !== b.id) return false;
    const venenos = it => JSON.stringify([...new Set(it.poison_ids || [])].sort());
    if (venenos(a) !== venenos(b)) return false;
    return _CAMPOS_PILHA_MUNICAO.every(c => (c in a) === (c in b)
      && JSON.stringify(a[c]) === JSON.stringify(b[c]));
  }
  function maxAmmoStackFor(player, item) {
    if (['flechas','flechas_prata','flechas_incendiarias','flechas_explosivas','flechas_magicas','flechas_magicas_mais_2','flechas_cristal_actus','flechas_cristal_fragmentacao',
         'virotes','virotes_prata','virotes_incendiarios','virotes_explosivos','virotes_magicos','virotes_magicos_mais_2','virotes_cristal_actus','virotes_cristal_fragmentacao'].includes(item?.ammo_type)) return 20;
    return 10;
  }
  function moveQuiverAmmo(direction, gearSlot, slotIndex, bagIndex, token) {
    send({type:'move_quiver_ammo', direction, gear_slot:gearSlot, slot_index:slotIndex, bag_index:bagIndex, quiver_token:token});
  }
  function equipOffhand(i)                { send({ type: 'equip_offhand',   slot_index: i }); }
  // Magias conhecidas (Pedro/Lewis): escolha de 2 magias de 1º círculo no lobby.
  function setKnownSpells(ids, heroi) {
    send(heroi ? { type: 'set_known_spells', ids, heroi } : { type: 'set_known_spells', ids });
  }
  // Escolha da nova magia ao subir de nível (responde ao spell_pick_prompt).
  // `heroi` = o herói do AVISO, não o do foco: a vez pode trocar o foco com o
  // painel aberto, e a escolha iria para outro herói do grupo.
  function escolherMagiaNivel(id, heroi) {
    // Mesa de teste do editor: o herói-teste não tem conexão; o Mestre escolhe
    // por ele numa mensagem própria (o `heroi` comum recusaria herói alheio).
    if (heroi && !meusHerois.includes(heroi) && gameState && gameState.test_mode
        && gameState.master_pid === (connPid || myPid)) {
      send({ type: 'teste_escolher_magia_nivel', hero_id: heroi, magia_id: id });
      return;
    }
    send(heroi && meusHerois.includes(heroi)
      ? { type: 'escolher_magia_nivel', magia_id: id, heroi }
      : { type: 'escolher_magia_nivel', magia_id: id });
  }
  // Senhor das Águas: ação livre única para criar os redemoinhos da zona ativa.
  function senhorDasAguasCriar(tiles) { send({ type: 'senhor_das_aguas_rodamoinhos', tiles }); }
  function iraRochaArdenteConfirmarChamas(zoneId, tiles) {
    send({ type: 'ira_rocha_ardente_chamas', zone_id: zoneId, tiles });
  }
  function tempestadeCiclonesMover(zoneId, cicloneId, pos) {
    send({ type: 'tempestade_ciclones_mover', zone_id: zoneId, ciclone_id: cicloneId, pos });
  }
  function tempestadeCiclonesConfirmarPosicoes(zoneId, tiles) {
    send({ type: 'tempestade_ciclones_posicoes', zone_id: zoneId, tiles });
  }
  function chamadoInvernoCongelar(zoneId, targets) {
    send({ type: 'chamado_inverno_congelar', zone_id: zoneId, targets });
  }
  function encerrarMagiaZona(zoneId) {
    send({ type: 'encerrar_magia_zona', zone_id: zoneId });
  }
  function encerrarPrisaoChamas() { send({ type: 'encerrar_prisao_chamas' }); }
  function responderTeleporte(requestId, falhaVoluntaria = false) {
    send({ type: 'teleporte_consent', request_id: requestId,
           falha_voluntaria: !!falhaVoluntaria });
  }
  function confirmarTeleporte(requestId, tx, ty) {
    send({ type: 'teleporte_destino', request_id: requestId, tx, ty });
  }
  // Animar Mortos (Pedro): anima o cadáver selecionado a até 3 casas.
  function animarMortos(cadaverId, versao) {
    const msg = { type: 'animar_mortos', cadaver_id: cadaverId };
    if (versao) msg.versao = versao;
    send(msg);
  }
  // Comanda os animados (ação bônus do Pedro): cada um move+ataca o monstro mais próximo.
  function comandarAnimados() { send({ type: 'comandar_animados' }); }
  // Controle manual de UM animado (no turno do Pedro).
  function moverAnimado(animadoId, dx, dy) { send({ type: 'mover_animado', animado_id: animadoId, dx, dy }); }
  // Caminho inteiro do servo/prisioneiro numa mensagem (como o movePath do
  // herói): é o que permite atravessar aliados sem parar em cima deles.
  function moverAnimadoCaminho(animadoId, path) { send({ type: 'mover_animado_caminho', animado_id: animadoId, path }); }
  function moverPrisioneiroCaminho(path, refemId) {
    send(_comRefem({ type: 'mover_prisioneiro_caminho', path }, refemId));
  }
  function dispensarAnimado(animadoId, heroi) {
    send({ type: 'dispensar_animado', animado_id: animadoId, heroi });
  }
  function tornarPermanente(animadoId, heroi) {
    send({ type: 'tornar_permanente', animado_id: animadoId, heroi });
  }
  function banqueteOssos(animadoId) {
    send({ type: 'banquete_ossos', animado_id: animadoId });
  }
  function atacarAnimado(animadoId, targetId, targetPos) {
    const msg = { type: 'atacar_animado', animado_id: animadoId, target_id: targetId };
    if (Array.isArray(targetPos)) msg.target_pos = targetPos.slice(0, 2);
    send(msg);
  }
  function usarHabilidadeAnimado(animadoId, abilityId, targetId) {
    send({ type: 'usar_habilidade_animado', animado_id: animadoId, ability_id: abilityId, target_id: targetId });
  }
  // Controle manual do refém liberto (janela pós-turno do resgatador) — 1 passo.
  function moverPrisioneiro(dx, dy, refemId) {
    send(_comRefem({ type: 'mover_prisioneiro', dx, dy }, refemId));
  }
  // ── Armadilhas (Passo 2) — Luccas cria/desarma armadilhas colocáveis ───────
  // tipo: id em ARMADILHAS (servidor). tx/ty opcionais (default = casa do Luccas).
  // venenoId só para 'fosso_envenenado' (consome 1 frasco da bolsa).
  function criarArmadilha(tipo, tx, ty, venenoId) {
    const msg = { type: 'criar_armadilha', tipo };
    if (tx !== undefined && tx !== null) { msg.tx = tx; msg.ty = ty; }
    if (venenoId) msg.veneno_id = venenoId;
    send(msg);
  }
  function desarmarArmadilha(tx, ty) {
    const msg = { type: 'desarmar_armadilha' };
    if (tx !== undefined && ty !== undefined) { msg.tx = tx; msg.ty = ty; }
    send(msg);
  }

  // ── Modo Mestre Jogador (Fase A) ────────────────────────────────────────
  // Assento no lobby: role = 'master' | 'hero'.
  function claimRole(role) { send({ type: 'claim_role', role }); }
  // Seleção em lote — troca o modo de controle de 1+ monstros.
  function mestreSetModo(monsterIds, modo) { send({ type: 'mestre_set_modo', monster_ids: monsterIds, modo }); }
  // Atribui alvo (herói) a monstros em modo Semi.
  function mestreSetAlvo(monsterIds, targetId) { send({ type: 'mestre_set_alvo', monster_ids: monsterIds, target_id: targetId }); }
  // Janela Manual: move o monstro 1 passo ortogonal.
  function mestreMoverMonstroPara(monsterId, tx, ty) { send({ type: 'mestre_mover_monstro_para', monster_id: monsterId, tx, ty }); }
  function mestreUsarHabilidade(monsterId, abilityId, targetId, tipoEsqueleto, atributos) {
    const msg = { type: 'mestre_usar_habilidade', monster_id: monsterId, ability_id: abilityId, target_id: targetId };
    if (tipoEsqueleto) msg.tipo_esqueleto = tipoEsqueleto;
    if (Array.isArray(atributos)) msg.atributos = atributos;
    send(msg);
  }
  function mestreUsarMagia(monsterId, spellId, targetId, tx, ty, dir) {
    const msg = { type: 'mestre_usar_magia', monster_id: monsterId, spell_id: spellId, target_id: targetId };
    if (tx !== undefined && ty !== undefined) { msg.tx = tx; msg.ty = ty; }
    if (Array.isArray(dir)) msg.dir = dir;
    send(msg);
  }
  // ── Montar cena na mesa (test_mode): catálogo e filtros puros, senders ─────
  function _semAcento(s) { return String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(); }
  function cenaMonstros(state, filtro) {
    const cat = state && state.cena_catalogo; if (!cat) return [];
    const q = _semAcento(filtro);
    return (cat.monstros || []).filter(m => !q || _semAcento(m.name).includes(q) || _semAcento(m.type).includes(q));
  }
  // Categorias da aba Cena, na ordem em que aparecem. "magico" não é uma categoria do item:
  // junta, de todas as categorias de equipamento, os itens marcados `m` pelo servidor.
  const CENA_CATEGORIAS = ['arma', 'escudo', 'armadura', 'elmo', 'anel', 'botas', 'magico', 'consumivel'];
  const cenaCategoriaEquipa = (c) => c !== 'consumivel';
  // `cat` aceita ainda 'e'/'c' (equipamento/consumível), o formato antigo.
  function cenaItens(state, filtro, cat) {
    const cata = state && state.cena_catalogo; if (!cata) return [];
    const q = _semAcento(filtro);
    const naCategoria = i => !cat || (cat === 'e' ? i.t === 'e' : cat === 'c' ? i.t === 'c'
      : cat === 'magico' ? (i.t === 'e' && i.m) : i.c === cat);
    return (cata.itens || []).filter(i => naCategoria(i) && (!q || _semAcento(i.name).includes(q) || _semAcento(i.id).includes(q)));
  }
  function mestreCenaCriarMonstro(type, tx, ty) { send({ type: 'mestre_cena_criar_monstro', monster_type: type, tx, ty }); }
  function mestrePremioCatalogo() { return send({ type: 'mestre_premio_catalogo' }); }
  function mestrePremio(alvo, xp, ouro, itemId) { return send({ type: 'mestre_premio', alvo, xp: Number(xp) || 0, ouro: Number(ouro) || 0, item_id: itemId || null }); }
  // Filtro puro do seletor de item do prêmio (sem acento, sem caixa).
  function premioItens(itens, q) {
    const n = x => String(x || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
    const f = n(q);
    return (itens || []).filter(i => !f || n(i.name).includes(f));
  }
  function mestreRolar(expr, rotulo, secreto) { return send({ type: 'mestre_rolar', expr, rotulo, secreto: !!secreto }); }
  // Filtro puro da lista de monstros do Mestre: texto (nome/tipo, sem acento), modo de controle e "só acordados".
  function filtrarMonstros(monstros, f) {
    const n = x => String(x || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
    const q = n(f && f.q).trim(), modo = (f && f.modo) || '', so = !!(f && f.acordados);
    return (monstros || []).filter(m => {
      if (so && !m.alertado) return false;
      if (modo && (m.control_mode || 'auto') !== modo) return false;
      return !q || n(m.name).includes(q) || n(m.type).includes(q);
    });
  }
  // Agrupa a lista de monstros por sala, na ordem das salas do mapa. Sala sem monstro some;
  // monstro de sala desconhecida vem depois e quem não tem sala vem por último (room_id null).
  function agruparMonstros(monstros, salas) {
    const ordem = new Map(); (salas || []).forEach((r, i) => ordem.set(r.id, { i, role: r.role || null }));
    const grupos = new Map();
    for (const m of (monstros || [])) {
      const id = m.room_id == null ? null : m.room_id;
      if (!grupos.has(id)) grupos.set(id, { room_id: id, role: (ordem.get(id) || {}).role || null, monstros: [], acordados: 0 });
      const g = grupos.get(id); g.monstros.push(m); if (m.alertado) g.acordados++;
    }
    const pos = g => g.room_id === null ? 2e9 : (ordem.has(g.room_id) ? ordem.get(g.room_id).i : 1e9 + Number(g.room_id));
    return [...grupos.values()].sort((a, b) => pos(a) - pos(b));
  }
  function mestreDesfazerMovimento(monsterId) { return send({ type: 'mestre_desfazer_movimento', monster_id: monsterId }); }
  // Fila de iniciativa conduzida pelo Mestre (acao: adiar | pular | agrupar | esconder).
  function mestreFila(acao, monsterId, ligado) { send({ type: 'mestre_fila', acao, monster_id: monsterId, ligado }); }
  // Monstros do mesmo tipo em sequência na coluna: devolve, para cada entrada, o tamanho do grupo na
  // primeira do trecho (>= 2) e 0 nas demais. Entradas: [{monster:boolean, tipo:string}].
  function filaAgrupada(entradas) {
    const out = entradas.map(() => 0);
    let i = 0;
    while (i < entradas.length) {
      let j = i + 1;
      if (entradas[i].monster) while (j < entradas.length && entradas[j].monster && entradas[j].tipo === entradas[i].tipo) j++;
      if (j - i >= 2) out[i] = j - i;
      i = j;
    }
    return out;
  }
  function mestreCenaRemoverMonstro(id) { send({ type: 'mestre_cena_remover_monstro', monster_id: id }); }
  function mestreCenaMoverMonstro(id, tx, ty) { send({ type: 'mestre_cena_mover_monstro', monster_id: id, tx, ty }); }
  function mestreCenaSetPv(id, hp) { send({ type: 'mestre_cena_set_pv', monster_id: id, hp }); }
  function mestreCenaDarItem(id, itemId, onde) { send({ type: 'mestre_cena_dar_item', monster_id: id, item_id: itemId, onde }); }
  function mestreCenaLargarItem(itemId, tx, ty) { send({ type: 'mestre_cena_largar_item', item_id: itemId, tx, ty }); }
  function mestrePegarItem(monsterId, groundId) { send({ type: 'mestre_pegar_item', monster_id: monsterId, ground_id: groundId }); }
  // Item (não ouro) numa casa adjacente à pegada do monstro; null se não há ou está longe. Espelha handle_mestre_pegar_item.
  function itemDoChaoAoAlcanceDoMonstro(state, m, tx, ty) {
    if (!state || !m || !m.pos) return null;
    const gi = (state.ground_items || []).find(g => g.pos && g.pos[0] === tx && g.pos[1] === ty && g.item && g.kind !== 'gold');
    if (!gi) return null;
    return monsterTiles(m).some(([x, y]) => Math.max(Math.abs(x - tx), Math.abs(y - ty)) <= 1) ? gi : null;
  }
  function mestreEquiparItem(monsterId, itemId) { send({ type: 'mestre_equipar_item', monster_id: monsterId, item_id: itemId }); }
  function mestreDesequiparItem(monsterId, itemId) { send({ type: 'mestre_desequipar_item', monster_id: monsterId, item_id: itemId }); }
  function mestreUsarItem(monsterId, itemId, targetId, tx, ty, attackIndex) { send({ type: 'mestre_usar_item', monster_id: monsterId, item_id: itemId, target_id: targetId, tx, ty, attack_index: attackIndex }); }
  // Janela Manual: o monstro ataca um herói.
  function mestreAtacarMonstro(monsterId, targetId, attackIndex) {
    send({ type: 'mestre_atacar_monstro', monster_id: monsterId, target_id: targetId,
           attack_index: (attackIndex == null ? 0 : attackIndex) });
  }
  // Janela Manual: encerra a vez do monstro.
  function mestreEncerrarMonstro(monsterId) { send({ type: 'mestre_encerrar_monstro', monster_id: monsterId }); }
  function mestreIaJoga(monsterId, opts) { send({ type: 'mestre_ia_joga', monster_id: monsterId, auto: !!(opts && opts.auto) }); }
  function mestreSelecionarTeste(monsterId) { send({ type: 'mestre_selecionar_teste', monster_id: monsterId }); }
  // Mesa livre do editor: posiciona um herói temporário, controlado pelo Mestre.
  function mestrePedirOpcoesHeroiTeste(classId) {
    send({ type: 'mestre_opcoes_heroi_teste', class_id: classId });
  }
  function mestreAdicionarHeroiTeste(classId, tx, ty, config) {
    send({ type: 'mestre_adicionar_heroi_teste', class_id: classId, tx, ty, config });
  }
  // Simulador descartável do editor. Estas mensagens são recusadas pelo
  // servidor fora de uma sala test_mode comandada pelo próprio Mestre.
  function testeIniciarCombate() { send({ type: 'teste_iniciar_combate' }); }
  function testeBotLigar(heroId, ligado) { send({ type: 'teste_bot_ligar', hero_id: heroId, ligado: !!ligado }); }
  // Bloco da IA dos heróis da mesa do editor ({herois, velocidade, rodando, relatorio}); vazio fora dela.
  function bot() { return (gameState && gameState.bot) || { herois: [], velocidade: 'normal', rodando: false, relatorio: null }; }
  function testeBotRodar() { send({ type: 'teste_bot_rodar' }); }
  function testeBotParar() { send({ type: 'teste_bot_parar' }); }
  function testeBotGrupo(ligado) { send({ type: 'teste_bot_grupo', ligado: !!ligado }); }
  function testeMesaParar() { send({ type: 'teste_mesa_parar' }); }
  // Linhas do relatório do "rodar tudo" ({chave, params}, sem texto fixo; o game.js traduz). Puro.
  const BOT_ACOES = ['atacou', 'curou', 'moveu', 'recuou', 'abriu', 'invalida', 'erro'];
  function linhasRelatorioBot(rel) {
    if (!rel || typeof rel !== 'object' || !rel.resultado) return [];
    const out = [{ chave: 'ui.bot.resultado.' + rel.resultado, params: {} }];
    out.push({ chave: 'ui.bot.linha.rodadas', params: { n: Number(rel.rodadas) || 0 } });
    out.push({ chave: 'ui.bot.linha.pv_final', params: { n: Number(rel.pv_final) || 0 } });
    out.push({ chave: 'ui.bot.linha.mortes', params: { n: Number(rel.mortes) || 0 } });
    for (const h of (Array.isArray(rel.herois) ? rel.herois : [])) {
      if (h && h.vivo) out.push({ chave: 'ui.bot.linha.heroi_vivo', params: { nome: h.nome, pv: Number(h.pv_final) || 0 } });
      else if (h) out.push({ chave: 'ui.bot.linha.heroi_caiu', params: { nome: h.nome } });
    }
    for (const o of (Array.isArray(rel.objetivos) ? rel.objetivos : [])) {
      const m = /^secundario_(\d+)$/.exec(String(o.id));
      out.push({ chave: 'ui.bot.linha.objetivo_' + (m ? 'secundario' : 'principal') + (o.feito ? '_feito' : '_pendente'),
                 params: m ? { n: Number(m[1]) } : {} });
    }
    if (rel.travou_em) {
      const [x, y] = Array.isArray(rel.travou_em.onde) ? rel.travou_em.onde : [];
      out.push({ chave: 'ui.bot.linha.travou_em', params: { x, y } });
      if (rel.travou_em.causa) out.push({ chave: 'ui.bot.causa.' + rel.travou_em.causa, params: {} });
    }
    const acoes = rel.acoes || {};
    for (const k of BOT_ACOES) if (Number(acoes[k]) > 0) out.push({ chave: 'ui.bot.acao.' + k, params: { n: Number(acoes[k]) } });
    return out;
  }
  function testeEncerrarVez() { send({ type: 'teste_encerrar_vez' }); }
  function testeEncerrarCombate() { send({ type: 'teste_encerrar_combate' }); }
  function testeAcaoHeroi(heroId, action, data = {}) {
    send({ type: 'teste_acao_heroi', hero_id: heroId, action, data });
  }
  // Camada B: implanta um reforço da reserva do mestre numa casa livre.
  function mestreImplantarReforco(monsterType, tx, ty) { send({ type: 'mestre_implantar_reforco', monster_type: monsterType, tx, ty }); }
  // Falas de NPC: o mestre dispara uma fala com gatilho manual.
  function dispararFala(falaId) { send({ type: 'disparar_fala', fala_id: falaId }); }
  // true se o jogador local é o mestre (checa lobby/city/game — o mestre não
  // aparece em players[] durante city/dungeon, só master_pid identifica).
  function isMaster() {
    const st = lobbyState || cityState || gameState;
    // Pela CONEXÃO: na mesa do editor o foco (myPid) vai ao herói de teste da vez e o Mestre
    // continua Mestre. Sem connPid ainda (prévia, 1º estado), vale o myPid.
    return !!(st && st.master_pid && st.master_pid === (connPid || myPid));
  }
  // O controle é do herói que lançou; no Solo com grupo vale para a conexão
  // inteira (o servidor aceita as ordens mestre_* vindas dela).
  function isCommandController() {
    return !!(gameState && (
      (gameState.command_control && ehMeuHeroi(gameState.command_control_pid)) ||
      (gameState.mind_control && ehMeuHeroi(gameState.mind_control_pid))
    ));
  }
  // Herói que o Mestre joga agora (Comando sobre herói); null se não há.
  function heroiSobMeuControle(state) {
    if (!state || !isMaster()) return null;
    return (state.players || []).find(p => p && p.alive && p.controle_inimigo
      && p.controle_inimigo.ativo && p.controle_inimigo.modo === 'mestre') || null;
  }
  // O dono deste herói está sob comando nesta vez (faixa "sob comando").
  function heroiSobComando(state, pid) {
    const p = state && (state.players || []).find(q => q && q.id === pid);
    return !!(p && p.alive && p.controle_inimigo && p.controle_inimigo.ativo);
  }
  function canControlMonster() { return isMaster() || isCommandController(); }
  // Prévia do editor: injeta um game_state pelo MESMO caminho de um estado
  // vindo do servidor, sem socket e sem duplicar normalização. Adotar o
  // master_pid do payload liga isMaster() → mapa inteiro à vista, sem névoa.
  function injectPreviewState(msg) {
    myPid  = msg.master_pid;
    myName = 'Prévia';
    _handle(msg);
  }
  // Id do monstro atualmente na janela Manual (ou null) — só existe em gameState.
  function masterManualMid() { return (gameState && gameState.master_manual_mid) || null; }
  // Bloco da janela Manual (null fora dela). Ver _master_manual_payload no servidor.
  function masterManual() {
    return (gameState && (gameState.master_manual || gameState.command_control || gameState.mind_control)) || null;
  }
  // Rotas autoritativas para a prévia de movimento do monstro controlado
  // (Mestre Manual, Comando ou Dominar Mente): 1º clique arma, 2º confirma.
  function masterManualMovePaths() {
    const mm = masterManual();
    return (mm && mm.move_paths) || {};
  }
  // Cargas restantes de um golpe pelo índice em attacks[]. O payload vem com
  // chaves string (JSON não tem chave inteira), por isso o String(idx).
  function masterAttackCharges(idx) {
    const mm = masterManual();
    if (!mm) return 0;
    return (mm.attack_charges || {})[String(idx)] || 0;
  }
  // true se a ação principal ainda pode virar ataque neste turno: ou está livre,
  // ou já foi comprometida com ataques e ainda restam cargas.
  function masterPodeAtacar() {
    const mm = masterManual();
    if (!mm) return false;
    return mm.acao == null || mm.acao === 'ataque' || !!mm.acao_extra;
  }

  // ── Ações do monstro na janela do Mestre (barra de ações) ──────────────────
  // Decide, SEM tocar em DOM, o que o Mestre pode usar agora: ataques, habilidades e itens, com custo,
  // recarga, cargas e o motivo de não poder. É o espelho do cliente de `_habilidade_ativavel_manual`
  // (servidor, a autoridade): só decide o que fica clicável. As tabelas abaixo são as mesmas de
  // `_MP_*` em game.js (a aba Ativo antiga) — `tools/test_acoes_monstro_cliente.js` prova que
  // decidem igual; regra nova de ação do Mestre entra nas DUAS pontas (aqui e no servidor).
  const _AM_HAB_EXTRAIDAS = ['mestre_dos_mortos', 'sopro_dragao', 'amaldicoar_monstro',
    'golpe_brutal', 'desaparecer_nas_sombras', 'soltar_presa',
    'golpe_devastador_troll', 'pressao_constante_troll',
    'investida_brutal_troll', 'arremesso', 'dominar_morto_vivo', 'kobold_disparo_duplo',
    'bardo_habilidade_instrumento',
    'encantar_vampirico', 'encantar_area_vampirico', 'encantar_supremo_vampirico',
    'hero_rogue_esconder_sombras', 'bandido_esconder_se', 'assassino_veneno_rapido', 'bardo_provocacao', 'comandante_dos_mortos', 'comandante_dos_mortos_2', 'comandante_dos_mortos_3'];
  const _AM_HAB_GIGANTE_TESTE = ['mira_certeira', 'investida_heroica', 'furia_berserker', 'arremesso_colossal'];
  const _AM_ESMAGAR_PRESO = ['atq_mandibula', 'esmagar'];
  const _AM_SACUDIDA_PRESA = ['sacudida_brutal'];
  const _AM_TIRANO_TYPES = ['tiranossauro_rex', 'tirano_da_mata', 'tirano_ancestral'];
  const _AM_NAO_IMPLEMENTADAS = [];

  function _amCusto(a) {
    if (a && a.source === 'heroi' && a.source_id === 'golpe_devastador') return 'bonus';
    if (a && a.id === 'investida_brutal_troll') return 'livre';
    const at = a && a.action_type;
    if (at === 'acao_bonus') return 'bonus';
    if (at === 'acao_livre') return 'livre';
    return 'principal';
  }
  function _amAtivavel(a, monster, testMode) {
    if (!a) return false;
    if (_AM_NAO_IMPLEMENTADAS.includes(a.id)) return false;
    if ((monster?.type === 'gigante_guerra' || monster?.type === 'ciclope')
        && testMode && _AM_HAB_GIGANTE_TESTE.includes(a.id)) return true;
    if (_AM_TIRANO_TYPES.includes(monster?.type)
        && _AM_SACUDIDA_PRESA.includes(a.id)) return true;
    if (_AM_HAB_EXTRAIDAS.includes(a.id) || _AM_ESMAGAR_PRESO.includes(a.id)) return true;
    if (a.action_type === 'passiva') return false;
    if (a.action_type === 'magia') return true;
    if (a.save != null && a.dc != null) return true;
    return a.source === 'heroi' || a.source === 'guilda';
  }
  function _amRecarga(monstro, id, estado) {
    if (!monstro || !id) return 0;
    const direto = Number(monstro.ability_cooldowns?.[id] || monstro.monster_ability_cooldowns?.[id] || 0);
    if (direto > 0) return direto;
    const prontoEm = Number(monstro.spell_cooldowns?.[id] || 0);
    return prontoEm > 0 ? Math.max(0, prontoEm - Number(estado?.round || 0)) : 0;
  }
  // Estável: quem pode vem antes de quem não pode, sem reordenar o resto.
  function _amOrdenar(lista) {
    return lista.map((x, i) => [x, i]).sort((a, b) => (Number(b[0].pode) - Number(a[0].pode)) || (a[1] - b[1])).map(p => p[0]);
  }
  // m: monstro de state.monsters; mm: GS.masterManual() ou null; estado: game_state (lê test_mode e round).
  // opcoes (opcional): {grimorio: {id: {tipo, nome, desc}}, implementadas: Set} — o catálogo de magias
  // que o renderer conhece; sem ele as magias aparecem pelo id e nenhuma é recusada por "não implementada".
  function acoesDoMonstro(m, mm, estado, opcoes) {
    const testMode = !!estado?.test_mode;
    const manual = !!(mm && mm.mid === m.id);
    const principalGasta = !!(mm && mm.acao && !mm.acao_extra), bonusGasto = !!(mm && mm.bonus);
    const out = { ataques: [], habilidades: [], itens: [], indisponiveis: [], magias: [] };
    const cfgsMagia = Array.isArray(m.monster_spells) ? m.monster_spells.filter(c => c && c.id) : [];
    const idsMagia = new Set(cfgsMagia.map(c => c.id));

    const ataques = (m.attacks && m.attacks.length) ? m.attacks
      : (m.atk_bonus != null ? [{ name: null, atk_bonus: m.atk_bonus, damage: m.damage, num_attacks: 1 }] : []);
    ataques.forEach((a, i) => {
      const total = Number(a.num_attacks || 1);
      const cargas = manual ? ((mm.attack_charges || {})[String(i)] || 0) : total;
      out.ataques.push({
        id: 'ataque:' + i, indice: i, tipo: 'ataque', nome: a.name || '', nomeChave: a.name ? null : 'ui.mestre.ataque',
        custo: 'principal', cargas, totalCargas: Math.max(cargas, total), recarga: 0, ativavel: true,
        pode: manual && (cargas > 0 || !!mm.acao_extra) && (mm.acao == null || mm.acao === 'ataque' || !!mm.acao_extra), motivo: null, motivoParams: null,
        descricao: '', alcance: a.range ?? null, areaRaio: null, emoji: a.range ? '🎯' : '⚔️', atkBonus: a.atk_bonus ?? null,
      });
    });

    (m.special_abilities || []).forEach(a => {
      if (!(_AM_ESMAGAR_PRESO.includes(a.id) || (a.action_type && a.action_type !== 'passiva'))) return;
      // Magia como habilidade (Necromante): vai para a aba Magias; repetida na ficha de magias
      // (Gigante Rúnico), fica só a entrada da ficha de magias.
      const ehMagia = a.action_type === 'magia';
      if (ehMagia && idsMagia.has(a.id)) return;
      const naoImpl = _AM_NAO_IMPLEMENTADAS.includes(a.id);
      const ativavel = _amAtivavel(a, m, testMode);
      const custo = _amCusto(a);
      const bloqueado = custo === 'principal' ? principalGasta : custo === 'bonus' ? bonusGasto : false;
      const recarga = _amRecarga(m, a.id, estado);
      const pode = manual && ativavel && !bloqueado && recarga <= 0;
      const motivo = naoImpl ? 'ui.mestre.nao_implementada' : !ativavel ? 'ui.mestre.ia_apenas'
        : recarga > 0 ? 'ui.mestre.recarga_n_rodadas' : bloqueado ? 'ui.mestre.acao_gasta' : null;
      const e = {
        id: a.id, tipo: 'habilidade', nome: a.name || a.id, nomeChave: null, custo, cargas: null, totalCargas: null,
        recarga, ativavel, pode, motivo, motivoParams: motivo === 'ui.mestre.recarga_n_rodadas' ? { n: recarga } : null,
        descricao: a.descricao || a.desc || '', alcance: a.range ?? null, areaRaio: a.area_raio ?? null, emoji: '✦',
      };
      if (ehMagia) { e.emoji = '✨'; out.magias.push(e); return; }
      (naoImpl || !ativavel ? out.indisponiveis : out.habilidades).push(e);
    });

    // Magias da ficha (monster_spells): mesmos limites de _magia_monstro_disponivel e de
    // handle_mestre_usar_magia no servidor (ação principal, recarga, usos, espaço de magia).
    const grim = (opcoes && opcoes.grimorio) || {};
    const impl = opcoes && opcoes.implementadas && typeof opcoes.implementadas.has === 'function' ? opcoes.implementadas : null;
    const rodada = Number(estado?.round) || 0;
    const espacoOk = m.spell_slots_per_combat == null || Number(m.spell_slots_remaining || 0) > 0
      || ((m.equipped_items || []).includes('chapeu_arquimago') && rodada >= Number(m.kobold_mago_slot_arquimago_pronto_em || 0));
    const magiasFicha = cfgsMagia.map(cfg => {
      const g = grim[cfg.id] || {};
      const naoImpl = !!(impl && !impl.has(cfg.id));
      const semUso = ['utilidade', 'reacao'].includes(g.tipo);
      const cooldown = cfg.limit_mode === 'cooldown';
      const recarga = cooldown ? Math.max(0, Number((m.spell_cooldowns || {})[cfg.id] || 0) - rodada) : 0;
      const usosMax = Math.max(1, Number(cfg.uses_per_combat || 1));
      const usos = cooldown ? null : ((m.spell_uses || {})[cfg.id] ?? usosMax);
      const semEspaco = cfg.source !== 'scroll' && !espacoOk;
      const motivo = naoImpl ? 'ui.mestre.nao_implementada' : semUso ? 'ui.mestre.magia_sem_uso_manual'
        : recarga > 0 ? 'ui.mestre.recarga_n_rodadas' : (usos != null && usos <= 0) ? 'ui.mestre.magia_sem_usos'
        : semEspaco ? 'ui.mestre.magia_sem_espaco' : principalGasta ? 'ui.mestre.acao_gasta' : null;
      return {
        id: cfg.id, tipo: 'magia', nome: g.nome || cfg.id, nomeChave: null, custo: 'principal',
        cargas: usos, totalCargas: usos == null ? null : usosMax, recarga, ativavel: !naoImpl && !semUso,
        pode: manual && motivo == null, motivo, motivoParams: motivo === 'ui.mestre.recarga_n_rodadas' ? { n: recarga } : null,
        descricao: g.desc || g.descricao || '', alcance: null, areaRaio: null, emoji: g.icone || '✨',
      };
    });
    out.magias = [...magiasFicha, ...out.magias];

    (m.equipment_consumables || []).forEach(it => {
      const principal = it.effect === 'throwable' || it.effect === 'scroll';
      const inutil = !efeitoItemMonstroUsavel(it.effect);
      const venenoLivre = it.effect === 'coat_poison' && (m.special_abilities || []).some(a => a.id === 'envenenar_arma');
      const bloqueado = principal ? principalGasta : (bonusGasto && !venenoLivre);
      const e = {
        id: it.id, tipo: 'item', nome: it.name || it.id, nomeChave: null,
        custo: principal ? 'principal' : venenoLivre ? 'livre' : 'bonus', cargas: null, totalCargas: null, recarga: 0,
        ativavel: !inutil, pode: manual && !inutil && !bloqueado,
        motivo: inutil ? 'ui.mestre.sem_efeito_em_monstros' : (bloqueado ? 'ui.mestre.acao_gasta' : null), motivoParams: null,
        descricao: it.descricao || it.desc || '', alcance: null, areaRaio: null, emoji: it.emoji || '🎒',
      };
      (inutil ? out.indisponiveis : out.itens).push(e);
    });

    out.ataques = _amOrdenar(out.ataques);
    out.habilidades = _amOrdenar(out.habilidades);
    out.itens = _amOrdenar(out.itens);
    return out;
  }

  // Espelho de GameRoom.MONSTRO_EFEITOS_ITEM (server.py): o que o monstro do Mestre sabe aplicar.
  // Mudou a tabela no servidor, mude aqui.
  const _EFEITOS_ITEM_MONSTRO = new Set(['heal', 'regeneration', 'atk_bonus', 'antidote', 'coat_poison',
    'veil_shadow', 'invisibility', 'darkness_mantle', 'arcane_barrier_potion', 'elemental_resistance_potion',
    'strength_potion', 'dexterity_potion', 'constitution_potion', 'intelligence_potion',
    'archery_potion', 'ranged_range_potion', 'flight_potion', 'speed',
    'throwable', 'scroll']);
  // Cartões do painel "Envenenar" do monstro: um por ataque com dado; quem já tem veneno fica bloqueado.
  function venenoAlvosMonstro(m) {
    return ((m && m.attacks) || []).map((a, attackIndex) => ({ a, attackIndex }))
      .filter(({ a }) => a && (a.damage || a.damage_dice))
      .map(({ a, attackIndex }) => {
        const cargas = Array.isArray(a.poison_slots) ? a.poison_slots.length : 0;
        return { attackIndex, nome: a.name || '', cargas, bloqueado: cargas > 0, motivo: cargas > 0 ? 'ui.mestre.veneno_ativo' : null };
      });
  }
  function efeitoItemMonstroUsavel(effect) { return _EFEITOS_ITEM_MONSTRO.has(effect); }

  // Monstro que a barra do Mestre mostra: o da janela Manual do Mestre (master_manual). Comando e
  // Dominar Mente chegam em outras chaves (command_control/mind_control) e não entram aqui.
  function monstroDaBarraMestre(state) {
    if (!state || !isMaster()) return null;
    const mm = state.master_manual;
    if (!mm || !mm.mid) return null;
    const m = (state.monsters || []).find(x => x.id === mm.mid);
    return m && m.hp > 0 ? m : null;
  }

  // Opções da aba IA da barra do Mestre. m: monstro; mm: master_manual (ou null).
  //  jogaEste: "A IA joga este turno" (só antes de o Mestre agir no monstro);
  //  depoisAuto: "Deixar com a IA daqui para frente" (vale a qualquer momento da janela;
  //  tambemJogaAgora diz se a IA já joga este turno ou só a partir do próximo).
  function opcoesIa(m, mm) {
    const daJanela = !!(mm && m && mm.mid === m.id);
    return {
      jogaEste: { habilitado: daJanela && !mm.tocou, motivo: daJanela && mm.tocou ? 'ui.mestre.ia.ja_agiu' : null },
      depoisAuto: { habilitado: daJanela, tambemJogaAgora: daJanela && !mm.tocou },
    };
  }

  // Inventário do monstro em slots, como o do herói (ficha e menu Itens do Mestre). Só organiza o que o
  // monstro já carrega: equipamento (equipment_items/equipped_weapon) nos slots do herói, consumíveis
  // na bolsa e munição em pilhas de até 20, como a mão do escudo do herói. null = nada a mostrar.
  const MUNICAO_PILHA_MAX_MONSTRO = 20;
  // Status temporários do monstro (poções, magias de item, venenos nas armas): uma entrada por efeito.
  // `bonus_pocao` = o que o bônus de ataque tem além do que o equipamento concede (_equip_aplicado).
  function statusTemporariosMonstro(m, rodada) {
    if (!m) return [];
    const out = [];
    const add = (id, icone, rodadas, params) => out.push({ id, icone, nomeChave: 'ui.mestre.status.' + ((params && params.chave) || id), rodadas: rodadas == null ? null : rodadas, params: params || {} });
    if (Number(m.invisivel_magico_rodadas) > 0) add('invisivel', '🫥', Number(m.invisivel_magico_rodadas));
    if (m.oculto_vela) add('oculto_vela', '🕯️', m.oculto_item_expira_em != null ? Math.max(0, Number(m.oculto_item_expira_em) - Number(rodada || 0)) : null);
    if (Number(m.barreira_arcana_rodadas) > 0) add('barreira', '🛡️', Number(m.barreira_arcana_rodadas), { n: Number(m.barreira_arcana_reducao) || 0 });
    const prot = m.protecao_pocoes_elementais || {};
    Object.keys(prot).forEach(el => { const p = prot[el] || {}; if (Number(p.rodadas) > 0) add('resistencia_' + el, '🧪', Number(p.rodadas), { chave: 'resistencia', elemento: el, restante: p.restante, max: p.max }); });
    if (Number(m.visao_escuro_rodadas) > 0) add('visao_escuro', '👁️', Number(m.visao_escuro_rodadas));
    if (Number(m.potion_regen_pool) > 0) add('regeneracao', '🌿', null, { n: Number(m.potion_regen_pool) });
    // Poções de atributo (Gole do Gigante etc.): as chaves são as do herói; o servidor deriva o efeito ao vivo.
    [['gole_gigante', '💪'], ['bote_serpente', '🐍'], ['elixir_cavalo_ferro', '🐴'], ['sabedoria_liquida', '📖']].forEach(([id, icone]) => {
      if (Number(m[id + '_rodadas']) > 0) add(id, icone, Number(m[id + '_rodadas']), { n: Number(m[id + '_bonus']) || 0 });
    });
    // Mira do Falcão, Essência do Vento, Voo e Velocidade: chaves do herói.
    if (Number(m.mira_falcao_rodadas) > 0) add('mira_falcao', '🦅', Number(m.mira_falcao_rodadas));
    if (Number(m.essencia_vento_rodadas) > 0) add('essencia_vento', '🍃', Number(m.essencia_vento_rodadas));
    if (Number(m.voo_pocao_rodadas) > 0) add('voo_pocao', '🪽', Number(m.voo_pocao_rodadas));
    if (Number(m.velocidade_rodadas) > 0) add('velocidade', '⚡', Number(m.velocidade_rodadas));
    const extraAtk = Number(m.equipment_attack_bonus || 0) - Number((m._equip_aplicado || {}).atk || 0);
    if (extraAtk > 0) add('bonus_pocao', '🍷', null, { n: extraAtk });
    (m.attacks || []).forEach((a, i) => { const n = Array.isArray(a && a.poison_slots) ? a.poison_slots.length : 0; if (n > 0) add('veneno_' + i, '☠️', null, { chave: 'veneno', ataque: a.name || '', n }); });
    return out;
  }

  // ── Resumo da ficha do monstro (ficha flutuante, tecla C) ───────────────────────────────────────
  // Efeitos curtos de um item equipado, lidos dos mesmos campos que o servidor soma em
  // `_contribuicao_equipamento_monstro` (ac_bonus, effect/value no item e em `bonuses`, bônus da arma).
  const _EFEITO_ITEM_CHAVE = {
    def_: 'ca', atk: 'atq', damage_bonus: 'dano', maxhp: 'pv', spd: 'mov', vision: 'visao', initiative: 'iniciativa',
    str_: 'str_', dex: 'dex', con_: 'con_', int_: 'int_', spell_dc: 'cd_magia', spell_area: 'area_magia',
    save_bonus: 'salvar', reflex_save_bonus: 'ref', will_save_bonus: 'von', melee_damage_bonus: 'dano_corpo',
    perception_bonus: 'percepcao', perception: 'percepcao', reviver_slots: 'reviver_slots',
    undead_upkeep_discount: 'manutencao_mortos',
  };
  function efeitosDoItem(item) {
    const efs = [];
    if (!item) return efs;
    const add = (k, n, extra) => efs.push(Object.assign({ k, n }, extra || {}));
    const ac = Number(item.ac_bonus) || 0;
    if (ac) add('ca', ac);
    [item].concat(Array.isArray(item.bonuses) ? item.bonuses : []).forEach(b => {
      if (!b || !b.effect) return;
      const v = Number(b.value) || 0;
      if (b.effect === 'resist') { efs.push({ k: 'resist', n: v, tipo: b.type || '' }); return; }
      const k = _EFEITO_ITEM_CHAVE[b.effect];
      if (k && v) add(k, v);
    });
    if (item.die) {
      const atk = Number(item.atk_bonus) || 0, dmg = (Number(item.damage_bonus) || 0) + (Number(item.dmg_bonus) || 0);
      if (atk) add('atq', atk);
      if (dmg) add('dano', dmg);
    }
    (Array.isArray(item.extra_damages) ? item.extra_damages : []).forEach(e => { if (e && e.die) efs.push({ k: 'extra', n: 0, die: e.die, tipo: e.type || '' }); });
    return efs;
  }
  const _modScore = s => Math.floor((Number(s) - 10) / 2);
  const _POCAO_ATRIBUTO = { str_: 'gole_gigante', dex: 'bote_serpente', con_: 'elixir_cavalo_ferro', int_: 'sabedoria_liquida' };
  // Resumo puro da ficha: bônus de atributo por origem (equipamento, poção, veneno), CA efetiva com a
  // origem de cada parte e equipamento com o efeito de cada peça. Espelha _bonus_atributo_pocao e
  // _ca_veneno_atributo do servidor: o score bruto não muda; o modificador de DES sobe/desce ao vivo.
  function fichaMonstroResumo(m, rodada) {
    if (!m) return null;
    const eq = (m._equip_aplicado && m._equip_aplicado.attrs) || {};
    const atributos = ['str_', 'dex', 'con_', 'int_'].map(k => {
      const pref = _POCAO_ATRIBUTO[k];
      const rod = Number(m[pref + '_rodadas']) > 0 ? Number(m[pref + '_rodadas']) : 0;
      const pocao = rod ? (Number(m[pref + '_bonus']) || 0) : 0;
      const equip = Number(eq[k]) || 0;
      const veneno = (m.efeitos_veneno || []).reduce((s, e) => s + (e && e.operacao === 'reduzir' && e.attr_mon === k && !e.revertido ? (Number(e.valor) || 0) : 0), 0);
      return { k, base: m[k], equip, pocao, pocaoRodadas: rod, veneno, bonus: equip + pocao - veneno };
    });
    const dex = atributos.find(a => a.k === 'dex');
    const baseDex = Number(m.dex);
    let desEquip = 0, desPocao = 0, desVeneno = 0;
    if (Number.isFinite(baseDex)) {
      desEquip = dex.equip > 0 ? _modScore(baseDex + dex.equip) - _modScore(baseDex) : 0;
      const ganho = (dex.equip + dex.pocao) > 0 ? _modScore(baseDex + dex.equip + dex.pocao) - _modScore(baseDex) : 0;
      desPocao = ganho - desEquip;
      desVeneno = dex.veneno > 0 ? Math.max(0, _modScore(baseDex) - _modScore(Math.max(0, baseDex - dex.veneno))) : 0;
    }
    const caEquip = Number(m.equipment_ac_bonus) || 0;
    const ca = {
      total: m.ac == null ? null : Number(m.ac) + desEquip + desPocao - desVeneno,
      base: m.ac == null ? null : Number(m.ac) - caEquip,
      equip: caEquip, desEquip, desPocao, desVeneno,
    };
    const inv = inventarioMonstro(m);
    const equipados = inv ? inv.slots.filter(s => s.item).map(s => ({ slot: s.id, item: s.item, efeitos: efeitosDoItem(s.item) })) : [];
    return { atributos, ca, equipados, efeitos: statusTemporariosMonstro(m, rodada) };
  }

  const _SLOTS_VESTIVEIS_MONSTRO = new Set(['weapon', 'off_hand', 'armor', 'head', 'boots', 'ring']);
  function inventarioMonstro(m) {
    if (!m) return null;
    const equip = Array.isArray(m.equipment_items) ? m.equipment_items.filter(Boolean) : [];
    if (m.equipped_weapon && !equip.some(i => i.id === m.equipped_weapon.id)) equip.unshift(m.equipped_weapon);
    // Instrumento do Bardo/Xamã: vive na mão do escudo, como o do herói.
    if (m.bardo_instrumento && m.bardo_instrumento.base && !equip.some(i => i.id === m.bardo_instrumento.id)) equip.push(m.bardo_instrumento);
    const bolsa = Array.isArray(m.equipment_consumables) ? m.equipment_consumables.filter(Boolean) : [];
    // Equipamento carregado e não vestido (o Mestre veste pelo gesto; ver mestre_equipar_item).
    if (Array.isArray(m.equipment_bag_gear)) m.equipment_bag_gear.filter(Boolean).forEach(it => bolsa.push({ ...it, equipavel: true }));
    const municao = [];
    const empilhar = (nome, emoji, total, especial, tipo, nomeChave) => {
      let resta = Math.max(0, Math.trunc(Number(total)) || 0);
      while (resta > 0) {
        const n = Math.min(MUNICAO_PILHA_MAX_MONSTRO, resta);
        municao.push({ tipo, nome, nomeChave, emoji, count: n, max: MUNICAO_PILHA_MAX_MONSTRO, especial });
        resta -= n;
      }
    };
    if (m.municao_arqueiro && Number(m.flechas) > 0) {
      empilhar(m.municao_arqueiro.name || m.municao_arqueiro.id, m.municao_arqueiro.emoji || '🏹', m.flechas,
        m.municao_arqueiro.id !== 'flechas', m.municao_arqueiro.ammo_type || m.municao_arqueiro.id);
    } else if (Number(m.flechas) > 0) {
      empilhar('flechas', '🏹', m.flechas, false, 'flechas', 'ui.mestre.inv.mun.flechas');
    }
    // Gilo guarda a munição em contadores próprios (30 incendiários e 10 alquímicos no começo).
    empilhar('Virotes Incendiários', '🔥', m.gilo_virotes_incendiarios, true, 'virote_incendiario', 'ui.mestre.inv.mun.incendiarios');
    empilhar('Virotes Alquímicos', '🧪', m.gilo_virotes_alquimicos, true, 'virote_alquimico', 'ui.mestre.inv.mun.alquimicos');
    const virotes = Math.max(0, Math.trunc(Number(m.virotes)) || 0);
    if (virotes > 0) {
      const esp = Math.min(virotes, Math.max(0, Math.trunc(Number(m.virotes_especiais_count)) || 0));
      empilhar('virotes', '🏹', virotes - esp, false, 'virotes', 'ui.mestre.inv.mun.virotes');
      if (esp > 0) empilhar(String(m.virotes_especiais_tipo || 'virotes'), '✨', esp, true, m.virotes_especiais_tipo || 'virotes');
    }
    const slots = ['weapon', 'off_hand', 'armor', 'head', 'boots'].map(id => ({ id, item: null }));
    const extras = [];
    const porId = id => slots.find(s => s.id === id);
    for (const it of equip) {
      const cat = _slotCategoryForItem(it);
      const alvo = cat === 'weapon' && porId('weapon').item ? 'off_hand' : cat;
      const s = porId(alvo);
      if (s && !s.item) { s.item = it; if (_SLOTS_VESTIVEIS_MONSTRO.has(cat) && !it.tipo_item) s.desequipavel = true; } else extras.push(it);
    }
    if (!equip.length && !bolsa.length && !municao.length) return null;
    const mostrarExtras = extras.map((item, i) => ({ id: 'extra' + (i + 1), item }));
    return { slots: slots.concat(mostrarExtras), bolsa, municao, pilhaMax: MUNICAO_PILHA_MAX_MONSTRO };
  }

  // Resumo dos espaços de magia de um monstro conjurador (cartão e ficha do Mestre), como o cartão do
  // Mago/Clérigo mostra os slots. Espelha _debitar_magia_monstro / _monster_spell_slot_available:
  //  - reserva (spell_slots_per_combat): um conjunto de espaços do combate, dividido por todas as magias;
  //    o Chapéu do Arquimago dá um espaço extra que volta 20 rodadas depois de usado;
  //  - por magia: usos por combate (spell_uses) ou recarga (spell_cooldowns); pergaminho não gasta nada.
  // null = monstro sem magia e sem reserva. Puro: recebe a rodada de quem chama.
  function espacosMagiaMonstro(m, rodada) {
    if (!m) return null;
    const cfgs = Array.isArray(m.monster_spells) ? m.monster_spells.filter(c => c && c.id) : [];
    const temReserva = m.spell_slots_per_combat != null;
    if (!cfgs.length && !temReserva) return null;
    const agora = Number(rodada) || 0;
    let pool = null;
    if (temReserva) {
      const total = Math.max(0, Math.trunc(Number(m.spell_slots_per_combat)) || 0);
      const bruto = m.spell_slots_remaining == null ? total : Math.trunc(Number(m.spell_slots_remaining)) || 0;
      pool = { total, restantes: Math.max(0, Math.min(total, bruto)) };
    }
    let chapeu = null;
    if (Array.isArray(m.equipped_items) && m.equipped_items.includes('chapeu_arquimago')) {
      const prontoEm = Number(m.kobold_mago_slot_arquimago_pronto_em) || 0;
      chapeu = { pronto: agora >= prontoEm, voltaEm: Math.max(0, prontoEm - agora) };
    }
    const magias = cfgs.map(cfg => {
      if (cfg.source === 'scroll') return { id: cfg.id, modo: 'pergaminho', usos: null, usosMax: null, recarga: 0 };
      if (cfg.limit_mode === 'cooldown') {
        const ate = Number((m.spell_cooldowns || {})[cfg.id]) || 0;
        return { id: cfg.id, modo: 'recarga', usos: null, usosMax: null, recarga: Math.max(0, ate - agora) };
      }
      const usosMax = Math.max(1, Number(cfg.uses_per_combat) || 1);
      const restante = (m.spell_uses || {})[cfg.id];
      return { id: cfg.id, modo: 'usos', usos: restante == null ? usosMax : Math.max(0, Number(restante) || 0), usosMax, recarga: 0 };
    });
    return { pool, chapeu, magias };
  }

  // Controle de altura do monstro voador na barra do Mestre (espelho de handle_alterar_altura com
  // monster_id). null quando o monstro não voa ou não é o da janela Manual. Puro.
  function opcoesAlturaMonstro(m, mm) {
    if (!m || !m.voo || !mm || mm.mid !== m.id) return null;
    const lim = v => Math.max(0, Math.min(10, Math.trunc(Number(v) || 0)));
    const altura = lim(m.altura);
    const max = m.altura_max == null ? 10 : lim(m.altura_max);
    const custo = Math.max(1, Math.min(10, Math.trunc(Number(m.custo_mov_altura) || 1)));
    const fixa = m.pode_alterar_altura === false;
    const preso = !!(m.perde_turno || m.preso);
    const semMov = Math.max(0, Number(mm.moves_left) || 0) < custo;
    const motivo = (noLimite, chaveLimite) => fixa ? 'ui.mestre.a_altura_desta_criatura_e_fixa'
      : preso ? 'ui.mestre.altura_imobilizado' : noLimite ? chaveLimite : semMov ? 'ui.mestre.altura_sem_movimento' : null;
    const motivoSubir = motivo(altura >= max, 'ui.mestre.altura_no_teto');
    const motivoDescer = motivo(altura <= 0, 'ui.mestre.altura_no_chao');
    const faixa = faixaAlturaQueda(altura);
    return {
      altura, max, custo, fixa,
      podeSubir: motivoSubir == null, podeDescer: motivoDescer == null, motivoSubir, motivoDescer,
      risco: faixa ? { faixa, expressao: expressaoDanoQueda(altura, m) } : null,
    };
  }

  // Fila de iniciativa da MESA DO EDITOR ("Testar como Mestre"): o servidor mantém uma fila própria em
  // test_combat (heróis-teste e monstros, kind 'hero'|'monster'); a coluna de iniciativa lê o mesmo
  // formato da partida real ({kind:'player'|'monster', id}). null quando não há combate de teste ativo.
  function filaIniciativaMesa(state) {
    const tc = state && state.test_mode ? state.test_combat : null;
    if (!tc || !tc.active || !Array.isArray(tc.queue)) return null;
    const idx = Number(tc.index);
    if (!Number.isInteger(idx) || idx < 0 || idx >= tc.queue.length) return null;
    const conv = e => ({ kind: e.kind === 'hero' ? 'player' : e.kind, id: e.id });
    return { order: tc.queue.map(conv), current: conv(tc.queue[idx]) };
  }

  // ── Tutorial ── Lição pendente do MEU herói, ou null. Leitura pura: o bloco
  // vem chaveado por classe porque game_state é um broadcast único.
  function repetirTutorial() { send({ type: 'repetir_tutorial' }); }
  function avancarPasso() { send({ type: 'avancar_passo' }); }
  function podeRepetirTutorial() {
    const p = (gameState?.players || []).find(actor => actor.id === myPid);
    return !!(p && gameState?.tutorial?.training && (gameState.rooms || []).some(r =>
      r.allowed_class === p.class_id && p.pos[0] >= r.x && p.pos[0] < r.x+r.w
      && p.pos[1] >= r.y && p.pos[1] < r.y+r.h));
  }
  function licaoAtual() {
    if (!gameState || !gameState.tutorial) return null;
    const me = (gameState.players || []).find(p => p.id === myPid);
    if (!me || !me.class_id) return null;
    const lic = (gameState.tutorial.por_classe || {})[me.class_id];
    return (lic && lic.licao_id) ? lic : null;
  }

  // ── Guilda dos Heróis (Fase 0) ──────────────────────────────────────────
  // Elementais entre os quais é preciso escolher ao conjurar `tipo` (o teto de
  // dois da Guilda cheio e nenhum do mesmo tipo). Espelho do servidor.
  function elementaisParaDispensar(me, tipo) {
    const temEspec = ((me && me.guild_owned && me.guild_owned.especializacoes) || [])
      .includes('clerigo_elemental_2');
    if (!temEspec) return [];
    const vivos = (me.animados || []).filter(a => a && a.summoned_elemental && a.vida_atual > 0);
    if (vivos.length < 2 || vivos.some(a => a.tipo_elemental === tipo)) return [];
    return vivos;
  }

  function guildBuy(itemId)           { send({ type: 'guild_buy',   item_id: itemId }); }
  function worldTravel(destination, mode = 'road') {
    send({ type: 'world_travel', destination: destination, mode: mode });
  }
  function worldAdventure(adventureId) { send({ type: 'world_adventure', adventure_id: adventureId }); }
  function respondCaravanSponsorship(requestId, accept) {
    send({ type: 'caravan_sponsorship_response', request_id: requestId, accept: accept === true });
  }
  function cancelWorldTravel() { send({ type: 'world_travel_cancel' }); }
  function worldAdventureEncounterChoice(choice) {
    send({ type: 'world_adventure_encounter_choice', choice: choice });
  }
  function talkSceneNpc(sceneId, npcId, conversationId) {
    send({ type: 'scene_npc', scene_id: sceneId, npc_id: npcId, conversation_id: conversationId });
  }
  // Cenas de conversa da cidade atual, como vieram do servidor.
  function scenes() { return (cityState && cityState.scenes) || {}; }
  // Pontos do mapa da cidade atual.
  function cityPoints() {
    const loc = cityState && cityState.world && cityState.world.location;
    return ((cityState && cityState.city_map_points) || {})[loc] || {};
  }
  // Id da cena vinculada a um ponto (null se o ponto não abre cena nenhuma).
  function sceneIdOfPoint(pointId) { return (cityPoints()[pointId] || {}).scene || null; }
  // A cena em si, ou null.
  function sceneOfPoint(pointId) {
    const ref = sceneIdOfPoint(pointId);
    return ref ? (scenes()[ref] || null) : null;
  }
  function saveWorldMapPoints(points) { send({ type: 'world_map_points', points: points }); }
  function saveCityMapPoints(cityId, points) { send({ type: 'city_map_points', city_id: cityId, points: points }); }
  function openRefugio() { send({ type: 'open_refugio' }); }
  function abrirCaderno() { send({ type: 'abrir_caderno' }); }
  function openAdventurerDiary() { send({ type: 'open_adventurer_diary' }); }
  function inspectMonster(monsterId) { send({ type: 'inspect_monster', monster_id: String(monsterId) }); }
  function openQuarto(owner) { send({ type: 'open_quarto', owner: owner || null }); }
  function refugioStore(scope, source, ref) {
    const msg = { type:'refugio_store', scope, source };
    if(source === 'bag') msg.index = ref; else msg.slot_key = ref;
    send(msg);
  }
  function refugioTake(scope, index) { send({ type:'refugio_take', scope, index }); }
  function refugioGold(scope, action, amount) { send({ type:'refugio_gold', scope, action, amount }); }
  function quartoCustomize(background, trophies) { send({ type:'quarto_customize', background, trophies }); }
  function guildEquip(slot, itemId)   { send({ type: 'guild_equip', slot: slot, item_id: itemId }); }
  function calorEscolher(tid) { send({ type: 'calor_escolher', tecnica_id: tid }); }

  function usarTecnica(tid, targetId, ataques = 1) {
    send({ type: 'usar_tecnica', tecnica_id: tid,
      target_id: targetId != null ? targetId : null, ataques });
  }
  function responderSorteReacao(usar) { send({ type: 'sorte_reacao', usar: !!usar }); }
  function usarOportunidadeMovimento() { send({ type: 'usar_oportunidade_movimento' }); }
  function responderMetamorfose(requestId, aceitar) {
    send({ type:'metamorfose_consent', request_id:requestId, aceitar:!!aceitar });
  }
  function cancelarMetamorfose() { send({ type:'cancelar_metamorfose' }); }
  function tentarMetamorfosePermanente() { send({ type:'metamorfose_permanencia' }); }
  // Getters puros: catálogo filtrado por classe, itens possuídos e equipados
  // pelo jogador (lidos de cityState.guild), e recarga restante de uma técnica
  // (lida de game_state.players[].technique_cooldowns + gameState.round).
  // Catálogo: na cidade vem em cityState.guild; na masmorra usa o cache (cityState=null).
  function guildCatalogFor(classId) {
    const catalog = (cityState && cityState.guild && cityState.guild.catalog) || guildCatalogCache || [];
    return catalog.filter(i => i.classe == null || i.classe === classId
      || (Array.isArray(i.classe) && i.classe.includes(classId)));
  }
  // Owned/equip: na cidade vêm de cityState.guild.players[pid]; na masmorra caem
  // para o player do game_state (que carrega guild_owned/guild_equip inteiros).
  function guildOwnedOf(pid) {
    const g = (cityState && cityState.guild) || null;
    if (g && g.players && g.players[pid] && g.players[pid].owned) return g.players[pid].owned;
    const gp = (gameState && gameState.players || []).find(p => p.id === pid);
    return (gp && gp.guild_owned) || { especializacoes: [], tecnicas: [] };
  }
  function canThrowItem(player) {
    if (!player) return false;
    const hasTalent = (player.guild_owned?.especializacoes || []).includes('arremesso_rapido');
    const sameRound = Number(player.arremesso_rapido_rodada) === Number(gameState?.round);
    const used = hasTalent && sameRound ? Number(player.arremesso_rapido_usados) || 0 : 0;
    if (hasTalent && used >= 2) return false;
    if (!player.action_done) return true;
    return hasTalent && used === 1 && !player.bonus_action_used;
  }
  function guildEquipOf(pid) {
    const g = (cityState && cityState.guild) || null;
    const raw = (g && g.players && g.players[pid] && g.players[pid].equip)
      || ((gameState && gameState.players || []).find(p => p.id === pid) || {}).guild_equip;
    if (raw && Array.isArray(raw.tecnicas)) return { ...raw, tecnica: raw.tecnicas[0] || null };
    // Compatibilidade com estados/saves enviados antes dos slots genéricos.
    return { tecnicas: [raw && raw.tecnica || null] };
  }
  // Recarga restante (em rodadas) de uma técnica, lido do game_state.
  function tecnicaRestante(player, tid) {
    const cds = (player && player.technique_cooldowns) || {};
    const pronta = cds[tid];
    const round = (gameState && gameState.round) || 1;
    return pronta ? Math.max(0, pronta - round) : 0;
  }
  function tecnicaPendente(player, tid) {
    return !!(player && player.technique_pending && player.technique_pending[tid]);
  }
  // Fase I: técnicas concedidas por itens equipados (ids SEM o prefixo guild_).
  function tecnicasConcedidasPorItem(player) {
    const out = [];
    const gear = (player && player.gear) || {};
    Object.keys(gear).forEach(k => {
      const it = gear[k];
      const aid = it && it.granted_ability;
      if (aid && aid.indexOf('guild_') === 0) {
        const tid = aid.slice(6);
        if (out.indexOf(tid) < 0) out.push(tid);
      }
    });
    return out;
  }
  function sorrateiroAtivo() {
    const player = (gameState?.players || []).find(p => p?.id === myPid);
    return (guildOwnedOf(myPid).especializacoes || []).includes('sorrateiro')
      || tecnicasConcedidasPorItem(player).includes('sorrateiro');
  }

  // ── Instrumentos do Bardo (Fase 1/2) ─────────────────────────────────────
  // dir: [dx,dy] opcional — usado por Nota Cortante e Trompa (Chamado do
  // General), ambas selecionam uma direção no tabuleiro.
  function usarInstrumento(target, dir) {
    send({ type: 'usar_instrumento',
           target_id: (target && target.id != null) ? target.id : null,
           dir: dir || null });
  }
  function instrumentoBase(baseId) {
    return (instrumentoBaseCache && instrumentoBaseCache[baseId]) || null;
  }
  // O instrumento vive na mão do escudo (off_hand). Só conta se for de fato um
  // instrumento (o off_hand também pode ter escudo/2ª arma).
  function instrumentoEquipadoDe(pid) {
    const src = gameState || cityState;
    const gp = (src && src.players || []).find(p => p.id === pid);
    const inst = gp && gp.gear && gp.gear.off_hand;
    return (inst && inst.tipo_item === 'instrumento') ? inst : null;
  }
  // Porta leve de _instrumento_stats (só p/ rótulos; o servidor é autoritativo).
  function instrumentoStatsClient(inst) {
    const b = instrumentoBase(inst && inst.base);
    if (!b) return null;
    const q = inst.qualidade === 'refinado' ? 'padrao' : inst.qualidade;
    const st = Object.assign({}, b.stats[q]);
    st.custo_fome = b.custo_fome; st.custo_sede = b.custo_sede;
    const afixo = (bonus) => {
      if (bonus === 'fome') st.custo_fome -= 1;
      else if (bonus === 'sede') st.custo_sede -= 1;
      else if (bonus === 'fome_sede') { st.custo_fome -= 1; st.custo_sede -= 1; }
      else if (bonus === 'alcance') { if ('alcance' in st) st.alcance += 1; if ('raio' in st) st.raio += 1; if ('cone' in st) st.cone += 1; }
      else if (bonus === 'duracao') { if ('duracao' in st) st.duracao += 1; }
      else if (bonus === 'cd') st.cd_bonus = (st.cd_bonus || 0) + 1;
    };
    if (inst.qualidade === 'refinado') afixo(inst.refinado_bonus);
    if (inst.origem_bonus) afixo(inst.origem_bonus);
    if (inst.encantamento === 'runico' && b.runico) {   // camada Rúnica (Fase 4b)
      const r = b.runico;
      if ('dano_set' in r) st.dano = r.dano_set;
      if ('duracao_delta' in r && 'duracao' in st) st.duracao += r.duracao_delta;
      if ('medo_delta' in r && 'medo' in st) st.medo += r.medo_delta;
    }
    st.custo_fome = Math.max(0, st.custo_fome);
    st.custo_sede = Math.max(0, st.custo_sede);
    return st;
  }
  function instrumentoDisponivel(player) {
    const inst = player && player.gear && player.gear.off_hand;
    if (!inst || inst.tipo_item !== 'instrumento') return false;
    const b = instrumentoBase(inst.base);
    if (!b || b.modo !== 'ativada') return false;
    if (player.instrumento_usado) return false;
    if (b.maos === 2 && player.action_done) return false;
    return true;
  }
  // Fase 5 (Gaita/Improviso) — mira, em sequência, os passos pendentes da
  // cascata (res 7/9/11: Nota Cortante/Réquiem/Chamado do General
  // improvisados). O servidor resolve o 1º da fila (FIFO) a cada chamada.
  function improvisoAlvo(targetId, dir, skip = false) {
    send({ type: 'improviso_alvo',
           target_id: targetId != null ? targetId : null,
           dir: dir || null, skip });
  }
  function improvisoEncoreChoice(requestId, choice) {
    send({ type: 'improviso_encore_choice', request_id: requestId, choice });
  }
  function votoGuardiaoChoice(requestId, targetId) {
    send({ type: 'voto_guardiao_choice', request_id: requestId, target_id: targetId ?? null });
  }
  function vereditoRadianteChoice(requestId, choice) {
    send({ type: 'veredito_radiante_choice', request_id: requestId, choice });
  }

  // ── Editor de masmorras — seleção de dungeon ─────────────────────────────────
  // file: nome do arquivo da masmorra autoral, ou null para modo procedural.
  // Armadilha colocável na casa do herói local OU cardinalmente adjacente — ou null.
  // Decisor puro p/ o renderer habilitar o botão de desarmar.
  function armadilhaAdjacente() {
    if (!gameState) return null;
    const myP = gameState.players.find(p => p.id === myPid && p.alive);
    if (!myP) return null;
    const arms = gameState.armadilhas || [];
    return arms.find(a => {
      const dx = Math.abs(myP.pos[0] - a.pos[0]);
      const dy = Math.abs(myP.pos[1] - a.pos[1]);
      return (dx + dy) <= 1;   // mesma casa ou cardinal adjacente
    }) || null;
  }
  // Cadáver no alcance de Animar Mortos (Chebyshev ≤ 3) ao herói local — ou null.
  // usado pelo renderer para habilitar/disparar Animar Mortos.
  function cadaverAdjacente() {
    if (!gameState) return null;
    const myP = gameState.players.find(p => p.id === myPid && p.alive);
    if (!myP) return null;
    const corpses = gameState.corpses || [];
    return corpses.find(c => {
      const dx = Math.abs(myP.pos[0] - c.pos[0]);
      const dy = Math.abs(myP.pos[1] - c.pos[1]);
      return Math.max(dx, dy) <= 3;
    }) || null;
  }

  // ── Inventário estilo Diablo — helpers puros (paperdoll/bolsa) ─────────────
  // Espelha server._slot_category_for_item (server.py) — client-side, só p/
  // feedback visual instantâneo. O servidor continua autoritativo: qualquer
  // rejeição real chega via mensagem `error`, o preview client-side é só uma
  // previsão.
  function _slotCategoryForItem(item){
    const s   = (item.item_slot || '').toLowerCase();
    const k   = (item.kind || '').toLowerCase();
    const iid = (item.id || '').toLowerCase();
    const nm  = (item.name || '').toLowerCase();
    // Instrumento do Bardo (Fase 1) vive na mão do escudo (off_hand) — espelha
    // server._slot_category_for_item; checado antes das demais categorias.
    if(s === 'instrumento' || item.tipo_item === 'instrumento') return 'off_hand';
    if(s === 'weapon' || k === 'weapon') return 'weapon';
    if(s === 'shield' || s === 'off_hand' || k === 'shield' || iid.includes('shield') || nm.includes('escudo')) return 'off_hand';
    if(s === 'ammo' || item.effect === 'ammo') return 'off_hand';
    if(s === 'head' || k === 'head' || ['elmo','capuz','tiara','capacete'].some(w => nm.includes(w))) return 'head';
    // `boots` é o id histórico de Botas Velozes; saves antigos ainda podem
    // trazer item_slot="item", mas o destino correto é sempre o slot boots.
    if(iid === 'boots' || s === 'boots' || k === 'boots' || (!s && ['bota','botas','sapato'].some(w => nm.includes(w)))) return 'boots';
    if(s === 'ring' || k === 'ring' || nm.includes('anel')) return 'ring';
    if(['accessory','belt','gloves','backpack','item'].includes(s) ||
       ['accessory','belt','gloves','backpack'].includes(k) ||
       ['mochila','alforje','luva','cinto'].some(w => nm.includes(w))) return 'item';
    if(s === 'armor' || k === 'armor') return 'armor';
    if(item.die) return 'weapon';
    return 'bag';
  }

  // Adaga/chicote usáveis como 2ª arma (dual-wield) — mesma heurística já usada 2x em
  // game.js (_fcEhAdaga/ehAdaga), centralizada aqui p/ o modal novo não duplicar.
  function isDagger(item){
    if(!item) return false;
    const iid = (item.id || '').toLowerCase();
    const nm  = (item.name || '').toLowerCase();
    // Casa exatamente server._eh_adaga (server.py): startswith, não ===, p/
    // cobrir futuras variantes tipo "dagger_ferro".
    return (iid.startsWith('dagger') || nm.includes('adaga')) && !!(item.die || item.dano);
  }

  function hasDisparoDuplo(){
    return (guildOwnedOf(myPid).especializacoes || []).includes('disparo_duplo');
  }

  // Variantes de material (Aço Damasco, Freixo Negro, Prata...) seguem as regras da
  // arma-base: espelho de `_arma_base_id` do servidor.
  const MATERIAL_SUFIXOS_ARMA = ['_aco_damasco', '_obsidiana_ferro', '_liga_titanio', '_freixo_negro', '_cedro_rubro', '_cerne_tita', '_prata', '_cristal_actus', '_basalto_oxis'];
  function armaBaseId(id){
    let wid = String(id || '');
    if(wid === 'machadinha_ana_prata') return 'machadinha_arremesso_ana';
    if(wid.endsWith('_magica')) wid = wid.slice(0, -'_magica'.length);   // encantamento +1 (como o servidor)
    for(const suf of MATERIAL_SUFIXOS_ARMA){
      if(wid.endsWith(suf) && wid.length > suf.length) return wid.slice(0, -suf.length);
    }
    return wid;
  }
  const BESTAS_BASE_IDS = ['besta', 'besta_pesada', 'besta_repetidora_patrulha', 'besta_repetidora_guerra', 'hand_crossbow', 'besta_duelista'];
  const ARCOS_DIAGONAL_REDUZIDA_IDS = ['arco_curto', 'longbow', 'arco_composto_curto', 'arco_composto_longo', 'arco_bruto_combatente'];
  const BESTAS_DE_MAO_IDS = ['hand_crossbow', 'besta_duelista'];

  function isOffhandWeapon(item, gearSnapshot){
    if(!item || !(item.die || item.dano)) return false;
    const iid = (item.id || '').toLowerCase();
    const nm = (item.name || '').toLowerCase();
    if(BESTAS_DE_MAO_IDS.includes(armaBaseId(iid))){
      const gear = gearSnapshot || GS.me?.gear || {};
      return hasDisparoDuplo() && BESTAS_DE_MAO_IDS.includes(armaBaseId(gear.weapon?.id));
    }
    return !!item.off_hand_weapon || isDagger(item) || iid === 'chicote' || nm.includes('chicote');
  }

  // Fonte única: a mão secundária fica bloqueada quando a arma principal é de
  // duas mãos. Consultada tanto por canPlaceItem quanto pelo renderer do
  // paperdoll (inventoryModal.js) p/ não duplicar a regra em dois lugares.
  function offHandBlockedByTwoHanded(gearSnapshot){
    const weapon = (gearSnapshot || {}).weapon;
    return !!(weapon && weapon.two_handed);
  }

  // gearSnapshot = objeto gear atual (p/ checar conflito de arma de 2 mãos).
  function canPlaceItem(item, slotKey, gearSnapshot){
    if(!item || !slotKey) return false;
    const allowed = item.allowed_classes || CATALOGO_ITENS[item.id]?.allowed_classes;
    const cls = GS.me?.class_id;
    if(allowed && cls && !allowed.includes(cls)) return false;
    const cat = _slotCategoryForItem(item);
    if(cat === 'bag') return false;   // consumível não equipa em slot nenhum
    const gear = gearSnapshot || {};
    if(slotKey === 'weapon'){
      if(cat !== 'weapon') return false;
      if(BESTAS_DE_MAO_IDS.includes(armaBaseId(gear.off_hand?.id))
          && !BESTAS_DE_MAO_IDS.includes(armaBaseId(item.id))) return false;
      if(item.two_handed){
        const off = gear.off_hand;
        const offOcupaMao = !!off && (off.kind === 'shield' || off.item_slot === 'shield' || !!off.die);
        if(offOcupaMao) return false;
      }
      return true;
    }
    if(slotKey === 'off_hand'){
      const isOffhandCat = cat === 'off_hand';
      if(!isOffhandCat && !isOffhandWeapon(item, gear)) return false;
      if(offHandBlockedByTwoHanded(gear)) return false;
      return true;
    }
    if(slotKey === 'armor') return cat === 'armor';
    if(slotKey === 'head')  return cat === 'head';
    if(slotKey === 'boots') return cat === 'boots';
    if(slotKey === 'ring1' || slotKey === 'ring2') return cat === 'ring';
    if(slotKey === 'item1' || slotKey === 'item2') return cat === 'item';
    return false;
  }

  // Compara dois itens no formato de GS.CATALOGO_ITENS (bonusCA numérico,
  // dano em notação de dado tipo "1d8") pra tooltip com setas ↑/↓. Só compara
  // campos presentes em pelo menos um dos dois lados.
  function _diceAverage(diceStr){
    if(!diceStr) return null;
    const m = /^(\d+)d(\d+)$/.exec(String(diceStr).trim());
    if(!m) return null;
    const n = Number(m[1]), sides = Number(m[2]);
    return n * (sides + 1) / 2;
  }
  function compareItemStats(newItem, equippedItem){
    if(!newItem) return [];
    const fields = [
      { key: 'bonusCA', label: 'CA',   fmt: v => `+${v}` },
      { key: 'dano',    label: 'Dano', fmt: v => v, numeric: _diceAverage },
    ];
    const rows = [];
    for(const f of fields){
      const hasNew = newItem[f.key] != null;
      const hasOld = !!equippedItem && equippedItem[f.key] != null;
      if(!hasNew && !hasOld) continue;
      const newVal = hasNew ? (f.numeric ? f.numeric(newItem[f.key]) : newItem[f.key]) : null;
      const oldVal = hasOld ? (f.numeric ? f.numeric(equippedItem[f.key]) : equippedItem[f.key]) : null;
      let arrow = null;
      if(newVal != null && oldVal != null){
        if(newVal > oldVal) arrow = 'up';
        else if(newVal < oldVal) arrow = 'down';
      }
      rows.push({
        label: f.key === 'dano' ? _t('ui.comparar.dano', f.label) : f.label,
        newDisplay: hasNew ? f.fmt(newItem[f.key]) : '—',
        oldDisplay: hasOld ? f.fmt(equippedItem[f.key]) : '—',
        arrow,
      });
    }
    return rows;
  }

  // ── Raridade do item (cor da borda no inventário) ────────────────────────────
  // 1) O texto "Raridade: X" da descrição (autorado nos itens mágicos) manda;
  // 2) senão, o preço (o maior entre price/buy_price/preco) define a faixa.
  // Devolve 'comum' | 'incomum' | 'rara' | 'muito_rara' | 'lendaria' (ou null).
  const _RARIDADE_TEXTO = [
    [/(lend[aá]ri[ao]|legendary)/i, 'lendaria'],
    [/(muito\s+rar[ao]|very\s+rare)/i, 'muito_rara'],
    [/(rar[ao]|rare)/i, 'rara'],
    [/(incomum|uncommon)/i, 'incomum'],
    [/(comum|common)/i, 'comum'],
  ];
  function raridadeDoItem(item){
    if(!item) return null;
    const desc = String(item.descricao || item.description || item.desc || '');
    const m = /(?:Raridade|Rarity):\s*([A-Za-zÀ-ÿ ]+?)[.\n]/.exec(desc);
    if(m){
      for(const [re, id] of _RARIDADE_TEXTO) if(re.test(m[1])) return id;
    }
    const preco = Math.max(Number(item.price) || 0, Number(item.buy_price) || 0, Number(item.preco) || 0);
    if(!preco) return null;
    if(preco >= 2500) return 'lendaria';
    if(preco >= 600)  return 'muito_rara';
    if(preco >= 150)  return 'rara';
    if(preco >= 40)   return 'incomum';
    return 'comum';
  }

  // ── Comparar com o equipado (instâncias reais do servidor) ───────────────────
  // Soma o que o item dá em cada atributo comparável, lendo os campos da PRÓPRIA
  // instância (ac_bonus, die, dmg_bonus, atk_bonus, damage_reduction, effect/value e
  // bonuses[]), então material, encantamento e itens do editor entram na conta.
  const _STATS_COMPARAVEIS = [
    ['ca', 'CA'], ['dano', 'Dano'], ['dano_extra', 'Dano extra'], ['acerto', 'Acerto'],
    ['reducao', 'Redução de dano'], ['str_', 'Força'], ['dex', 'Destreza'],
    ['con_', 'Constituição'], ['int_', 'Inteligência'], ['maxhp', 'PV máximos'],
    ['spd', 'Movimento'], ['vision', 'Visão'], ['initiative', 'Iniciativa'],
    ['fome_max', 'Fome máx.'], ['sede_max', 'Sede máx.'], ['spell_dc', 'CD das magias'],
    ['save_bonus', 'Resistências'], ['reviver_slots', 'Slots de Controle'],
    ['undead_upkeep_discount', 'Manutenção dos mortos-vivos'],
  ];
  function statsDoItem(it){
    const s = {};
    if(!it) return s;
    const soma = (k, v) => { v = Number(v); if(v) s[k] = (s[k] || 0) + v; };
    soma('ca', it.ac_bonus != null ? it.ac_bonus : it.bonusCA);
    soma('reducao', it.damage_reduction != null ? it.damage_reduction : it.reducaoDano);
    soma('acerto', it.atk_bonus);
    const dado = it.die || it.dano;
    const media = _diceAverage(dado);
    if(media != null) s.dano = media + (Number(it.dmg_bonus) || 0) + (Number(it.damage_bonus) || 0);
    const efeitos = [];
    if(it.effect) efeitos.push({ effect: it.effect, value: it.value });
    if(Array.isArray(it.bonuses)) efeitos.push(...it.bonuses);
    for(const e of efeitos){
      if(!e) continue;
      if(e.effect === 'def_') soma('ca', e.value);
      else if(e.effect === 'atk_bonus') soma('acerto', e.value);
      else if(e.effect === 'damage_bonus') soma(media != null ? 'dano' : 'dano_extra', e.value);
      else if(_STATS_COMPARAVEIS.some(([k]) => k === e.effect)) soma(e.effect, e.value);
    }
    return s;
  }
  // Linhas só com o que DIFERE entre o item novo e o atual (atual pode ser nulo:
  // espaço vazio). delta > 0 = o novo é melhor naquele atributo.
  function compararEquipamento(novo, atual){
    const a = statsDoItem(novo), b = statsDoItem(atual);
    const fmt = (k, v) => v == null ? '—'
      : (k === 'dano' ? String(Math.round(v * 10) / 10)
        : (v > 0 ? `+${Math.round(v * 10) / 10}` : String(Math.round(v * 10) / 10)));
    const rows = [];
    for(const [k, pt] of _STATS_COMPARAVEIS){
      const nv = a[k], ov = b[k];
      if(nv == null && ov == null) continue;
      const delta = (nv || 0) - (ov || 0);
      if(!delta) continue;
      rows.push({
        key: k,
        label: _t('ui.comparar.stat.' + k, pt),
        oldDisplay: fmt(k, ov), newDisplay: fmt(k, nv),
        delta, arrow: delta > 0 ? 'up' : 'down',
      });
    }
    return rows;
  }

  // ── Decorações de masmorra ────────────────────────────────────────────────────
  // Helper puro: retorna a lista de tiles [[x,y],...] ocupados por uma decoração.
  // Espelha _decor_tiles_at do servidor: o servidor já envia d.tiles resolvido;
  // se faltar, recalcula pelo size/facing (facing horizontal troca w↔h).
  function decorTilesOf(d) {
    if (Array.isArray(d.tiles)) return d.tiles;
    const [w, h] = d.size || [1, 1];
    const [ew, eh] = (d.facing && d.facing[0] !== 0) ? [h, w] : [w, h];
    const out = [];
    for (let i = 0; i < ew; i++) for (let j = 0; j < eh; j++) out.push([d.pos[0] + i, d.pos[1] + j]);
    return out;
  }
  // Senders: interação com decoração (fonte/loot) e retirada de item de decoração.
  function interagirDecor(decorId) { send({ type: 'interagir_decor', decor_id: decorId }); }
  function takeFromDecor(decorId, kind, index) { send({ type: 'take_from_decor', decor_id: decorId, kind, index }); }
  function takeAllFromDecor(decorId) { send({ type: 'take_all_from_decor', decor_id: decorId }); }
  function activateDecorMechanism(decorId) { send({ type: 'activate_decor_mechanism', decor_id: decorId }); }

  // ── Fase 3 (editor de masmorras): objetivos / saída / prisioneiro ─────────────
  // Getters dos campos servidos no game_state (null no procedural).
  function getObjectives() { return (gameState && gameState.objectives) || null; }
  function getExitPos()    { return (gameState && gameState.exit_pos) || null; }
  function getRouteExitProgress() { return (gameState && gameState.route_exit_progress) || null; }
  function getSaidasEscolha() { return (gameState && gameState.saidas_escolha) || []; }
  // A saída marcada sob o herói em foco, quando ele já pode segui-la.
  function getSaidaEscolhida() {
    if (!gameState || !gameState.mission_complete_pending) return null;
    const eu = (gameState.players || []).find(p => p.id === myPid);
    if (!eu || !eu.alive || eu.fora_masmorra || !eu.pos) return null;
    return (gameState.saidas_escolha || []).find(
      s => s.pos && s.pos[0] === eu.pos[0] && s.pos[1] === eu.pos[1]) || null;
  }
  function seguirSaida(exitId) { send({ type: 'seguir_saida', exit_id: exitId }); }
  function getStartMode()  { return (gameState && gameState.start_mode) || 'entrance'; }
  function getHeroSpawns() { return (gameState && gameState.hero_spawns) || []; }
  // Reféns do mapa: vivos, ainda não salvos e com casa no tabuleiro. Quem chegou
  // à saída (`salvo`), morreu ou saiu do tabuleiro ([-1,-1]) não aparece.
  function refensNoMapa(state) {
    return ((state && state.prisoners) || []).filter(pr => pr && pr.alive && !pr.salvo
      && Array.isArray(pr.pos) && pr.pos[0] >= 0 && pr.pos[1] >= 0);
  }
  function getPrisoners()  { return refensNoMapa(gameState); }
  function getPrisoner()   { return getPrisoners()[0] || null; }
  // O id é de um refém deste mapa (salvo ou não)? Separa refém de servo nas peças
  // da janela pós-turno, que chegam como id simples.
  function ehRefemId(id) {
    if (id == null) return false;
    return ((gameState && gameState.prisoners) || []).some(pr => pr && String(pr.id) === String(id));
  }
  function refemPorId(id) {
    return getPrisoners().find(pr => String(pr.id) === String(id)) || null;
  }
  // Nome que o servidor dá a refém sem nome: é marcador, não nome (o servidor o
  // troca por T("narracao.refem_nome_padrao") na narração). Valor de dado, não
  // texto de interface: a interface mostra o rótulo traduzido no lugar.
  const REFEM_NOME_PADRAO = 'Prisioneiro';
  function nomeProprioRefem(pr) {
    const nome = pr && typeof pr.nome === 'string' ? pr.nome.trim() : '';
    return nome && nome !== REFEM_NOME_PADRAO ? nome : null;
  }
  // Rótulo de cada refém da lista (Map id -> texto). Sem nome próprio vale
  // `padrao` (já traduzido por quem chama); rótulos repetidos ganham número
  // por `numerar(nome, n)` para o jogador saber qual escolhe.
  function rotulosRefens(refens, padrao, numerar) {
    const base = (refens || []).map(pr => nomeProprioRefem(pr) || padrao);
    const total = new Map();
    for (const b of base) total.set(b, (total.get(b) || 0) + 1);
    const vistos = new Map();
    const out = new Map();
    (refens || []).forEach((pr, i) => {
      const b = base[i];
      if (total.get(b) > 1) {
        const n = (vistos.get(b) || 0) + 1;
        vistos.set(b, n);
        out.set(String(pr.id), numerar(b, n));
      } else out.set(String(pr.id), b);
    });
    return out;
  }
  function _comRefem(msg, refemId) {
    if (refemId != null) msg.refem_id = refemId;
    return msg;
  }
  // Decisor puro: reféns cativos (vivos, não libertados) adjacentes (Chebyshev ≤1)
  // ao herói local, na vez dele. O renderer mostra o botão e escolhe entre eles.
  function refensLibertaveis() {
    if (!gameState || gameState.current_turn !== myPid) return [];
    const me = (gameState.players || []).find(p => p.id === myPid && p.alive);
    if (!me || !Array.isArray(me.pos)) return [];
    return getPrisoners().filter(pr => !pr.freed
      && Math.max(Math.abs(me.pos[0] - pr.pos[0]), Math.abs(me.pos[1] - pr.pos[1])) <= 1);
  }
  function prisioneiroLibertavel() { return refensLibertaveis().length > 0; }
  // Reféns que o herói em foco libertou e ainda estão no mapa (os que ele guia ou
  // faz seguir). Com Solo com grupo, `myPid` é o herói em foco.
  function refensMeus() {
    return getPrisoners().filter(pr => pr.freed && pr.rescuer_pid === myPid);
  }
  // Sender: troca o modo do refém ("guiar" | "seguir"). Só quem o libertou pode.
  function setModoRefem(refemId, modo) {
    send({ type: 'set_modo_refem', refem_id: refemId, modo });
  }
  // Contagem de resgate da missão ({salvos, mortos, total, meta, destino}) ou null.
  function getResgate() { return (gameState && gameState.resgate) || null; }
  // Sender: herói adjacente liberta um refém (ação principal no servidor).
  // Sem id, o servidor escolhe o primeiro adjacente.
  function libertarPrisioneiro(refemId) {
    send(_comRefem({ type: 'libertar_prisioneiro' }, refemId));
  }

  // Há objetivo principal cumprido aguardando o encerramento manual da fase?
  function missionCompletePending() { return !!(gameState && gameState.mission_complete_pending); }
  // Sender: encerra a missão (servidor faz a transição cidade/vitória).
  function encerrarMissao() { send({ type: 'encerrar_missao' }); }

  // ── Saída individual pela escada (masmorra sequenciada) ────────────────────
  // O herói sai sozinho, vai para a cidade e volta N rodadas depois. Enquanto
  // está fora, o servidor manda city_state só para ele (nunca game_state), então
  // o estado do ausente é lido do cityState.
  // Fases: 'cidade' (comprando; a espera ainda não começou) e 'voltando' (clicou
  // em Voltar à masmorra e espera as rodadas). Estado antigo sem fase = 'voltando'.
  // A volta é pedida em nome do herói que está na cidade, não do herói em foco:
  // no Solo com grupo o jogador pode ter clicado no cartão de outro herói.
  function voltarMasmorra() {
    const h = _meNaCidade();
    send(h && h.fora_masmorra ? { type: 'voltar_masmorra', heroi: h.id } : { type: 'voltar_masmorra' });
  }
  function foraMasmorraDe(p) { return (p && p.fora_masmorra) || null; }
  function faseForaDe(p) {
    const fora = foraMasmorraDe(p);
    if (!fora) return null;
    return fora.fase === 'cidade' ? 'cidade' : 'voltando';
  }
  // O herói meu que está na cidade (com a sala na masmorra): o em foco, se for ele;
  // senão o primeiro herói meu que saiu (o que fez a saída, antes de quem ele
  // ressuscitou no templo). Sem ninguém fora, o herói em foco.
  function _meNaCidade() {
    if (!cityState) return null;
    const ps = cityState.players || [];
    const foco = ps.find(p => p.id === myPid);
    if (foco && foco.fora_masmorra && !foco.fora_masmorra.acompanha) return foco;
    const meus = ps.filter(p => p.fora_masmorra && (p.id === myPid || meusHerois.includes(p.id)));
    return meus.find(p => !p.fora_masmorra.acompanha) || meus[0] || foco || null;
  }
  function estouForaDaMasmorra() { return !!foraMasmorraDe(_meNaCidade()); }
  function minhaFaseFora() { return faseForaDe(_meNaCidade()); }
  function rodadasParaVoltar() {
    const fora = foraMasmorraDe(_meNaCidade());
    return fora ? (fora.rodadas_restantes | 0) : 0;
  }

  // ── Fase 4a (campanha): estado da campanha em curso + seleção no lobby ────────
  // Getter do payload {name, phase, total} servido no game_state/city_state (null
  // fora de campanha).
  function getCampaign()       { return (gameState && gameState.campaign) || null; }

  // ── Fase 4b (história): beat pendente + de-dup por key ───────────────────────
  // O servidor expõe um "beat" {key,slides} nos estados de campanha. Aberturas
  // pré-masmorra aguardam a confirmação do anfitrião para liberar a entrada.
  const _storyShown = new Set();
  let _lastStory = null;   // beat mais recente recebido (game_state/city_state/game_over)
  function _captarStory(msg) {
    const beat = (msg && msg.story) || (msg && msg.campaign && msg.campaign.story) || null;
    if (beat && beat.key) _lastStory = beat;
  }
  // Prévia do editor (Livro, "E se…?"): a cena chega pronta, já filtrada pelo servidor.
  function injectPreviewStory(beat) {
    if (!PREVIEW || !beat || !beat.key) return;
    _storyShown.delete(beat.key);
    _lastStory = beat;
  }
  function pendingStory() {
    return (_lastStory && !_storyShown.has(_lastStory.key)) ? _lastStory : null;
  }
  function marcarStoryVista(key) {
    if (!key) return;
    _storyShown.add(key);
    const host = (gameState && gameState.host) || (cityState && cityState.host);
    if (/^(aventura|encadeada|intro):/.test(String(key))
        && host && souAnfitriao(host))
      send({ type:'story_complete', key:String(key) });
  }

  // ── Attack resolver: pure decision, no DOM ─────────────────────────────────
  // Returns one of:
  //   {type:'none',   reason}          — no valid targets (show toast)
  //   {type:'direct', targetId}        — single target (send attack immediately)
  //   {type:'modal',  title, targets}  — multiple targets (open target modal)
  function alturaDe(entidade) {
    const valor = Number(entidade?.altura);
    return Number.isFinite(valor) ? Math.max(0, Math.min(10, Math.trunc(valor))) : 0;
  }

  function custoVerticalAlcance(alturaA, alturaB) {
    return Math.ceil(Math.abs(alturaDe({ altura: alturaA }) - alturaDe({ altura: alturaB }))
      / ALTURA_POR_QUADRADO_ALCANCE);
  }

  function custoVerticalTerreno(posA, alturaA, posB, alturaB, state=null) {
    const st = state || gameState;
    const pisoA = _elevacaoTerreno(posA?.[0] || 0, posA?.[1] || 0, st);
    const pisoB = _elevacaoTerreno(posB?.[0] || 0, posB?.[1] || 0, st);
    // Em pontos de altura: cada nível de terreno vale 1 quadrado (2 pontos),
    // como no servidor (`_altura_efetiva`).
    const zA = pisoA * ALTURA_POR_QUADRADO_ALCANCE + alturaDe({ altura: alturaA });
    const zB = pisoB * ALTURA_POR_QUADRADO_ALCANCE + alturaDe({ altura: alturaB });
    return Math.ceil(Math.abs(zA - zB) / ALTURA_POR_QUADRADO_ALCANCE);
  }

  function diferencaVerticalTerreno(posA, alturaA, posB, alturaB, state=null) {
    const st = state || gameState;
    const pisoA = _elevacaoTerreno(posA?.[0] || 0, posA?.[1] || 0, st);
    const pisoB = _elevacaoTerreno(posB?.[0] || 0, posB?.[1] || 0, st);
    return Math.abs((pisoA * ALTURA_POR_QUADRADO_ALCANCE + alturaDe({ altura: alturaA })) -
      (pisoB * ALTURA_POR_QUADRADO_ALCANCE + alturaDe({ altura: alturaB })));
  }

  // Quadrados de subida que um golpe corpo a corpo precisa vencer (espelho de
  // `_degraus_corpo_a_corpo`): 1 ponto de voo ainda é tolerado; acima disso
  // conta em meio-quadrados (1 nível de terreno = 1 quadrado).
  function degrausCorpoACorpo(posA, alturaA, posB, alturaB, state=null) {
    const d = diferencaVerticalTerreno(posA, alturaA, posB, alturaB, state);
    return d <= 1 ? 0 : d / ALTURA_POR_QUADRADO_ALCANCE;
  }

  function faixaAlturaQueda(altura) {
    const n = alturaDe({ altura });
    if (n <= 0) return null;
    if (n <= 3) return 'baixo';
    if (n <= 7) return 'medio';
    return 'alto';
  }

  // Corpo de pedra não amortece: quem cai petrificado se espatifa. Espelha
  // MULT_QUEDA_PETRIFICADO no server.py — é lá que o dano é autoritativo; aqui
  // o número só existe para a prévia de risco não mentir para o jogador.
  const MULT_QUEDA_PETRIFICADO = 3;

  function multiplicadorQueda(criatura) {
    return criatura && criatura.petrificado ? MULT_QUEDA_PETRIFICADO : 1;
  }

  function expressaoDanoQueda(altura, criatura) {
    const faixa = faixaAlturaQueda(altura);
    const base = faixa === 'baixo' ? '2d6' : faixa === 'medio' ? '4d6' : faixa === 'alto' ? '6d6' : null;
    if (!base) return null;
    const mult = multiplicadorQueda(criatura);
    return mult > 1 ? `${base} ×${mult}` : base;
  }

  // Âncora (`pos`) da criatura viva que ocupa a casa [x, y]; a própria casa se não houver.
  // Só importa em terreno com desnível: sem `elevacoes`, nem procura.
  function _ancoraDoCorpoEm(x, y) {
    const mapa = gameState?.elevacoes;
    if (!mapa || !Object.keys(mapa).length) return [x, y];
    const m = (gameState.monsters || []).find(q => q && q.hp > 0 && q.pos
      && monsterTiles(q).some(([bx, by]) => bx === x && by === y));
    return m ? m.pos : [x, y];
  }

  function weaponCanReachTile(myP, tx, ty, targetAltitude = 0) {
    const weapon = myP?.weapon || {};
    const range = weapon.range;
    const dx = Math.abs(myP.pos[0] - tx), dy = Math.abs(myP.pos[1] - ty);
    if (range != null) {
      const vento = weaponRangePotionBonus(myP, weapon);
      const alcance = Number(range) - custoVerticalTerreno(
        myP.pos, alturaDe(myP), [tx, ty], targetAltitude);
      const alcanceTotal = alcance + vento;
      if (alcanceTotal < 1) return false;
      const distancia = Math.max(dx, dy);
      if (BESTAS_BASE_IDS.includes(armaBaseId(weapon.id)))
        return (dx === 0 || dy === 0) && distancia <= alcanceTotal;
      if (weapon.chain_hook_range)
        return (dx === 0 || dy === 0 || dx === dy) && distancia <= alcanceTotal;
      if (ARCOS_DIAGONAL_REDUZIDA_IDS.includes(armaBaseId(weapon.id)) && !weapon.range_all_directions) {
        const limite = (dx === 0 || dy === 0) ? alcanceTotal : Math.ceil(alcanceTotal / 2);
        return distancia <= limite;
      }
      return distancia <= alcanceTotal;
    }
    // Corpo a corpo: o servidor mede o desnível até a ÂNCORA da criatura (a elevação
    // de `target["pos"]` vale para o corpo todo), não até cada quadrado dela.
    const degraus = degrausCorpoACorpo(myP.pos, alturaDe(myP), _ancoraDoCorpoEm(tx, ty), targetAltitude);
    // A subida soma à distância: só a lança (alcance 2) ainda alcança quem
    // está adjacente e 1 nível acima/abaixo (espelho de `_haste_vence_desnivel`).
    if (degraus) return degraus <= 1 && weapon.reach === 'lanca' && Math.max(dx, dy) === 1;
    if (weapon.reach === 'lanca')
      return Math.max(dx, dy) === 1 || (dx === 0 && dy === 2) || (dx === 2 && dy === 0);
    // Elo Astral: a corrente alcança até N casas em linha reta (8 direções), com
    // linha de visão (espelho de `_mangual_astral_no_alcance_jogador`).
    if (weapon.reach === 'mangual' && Number(weapon.astral_chain_reach) > 0) {
      const alcanceAstral = Math.max(1, Number(weapon.astral_chain_reach));
      return Math.max(dx, dy) <= alcanceAstral && (dx === 0 || dy === 0 || dx === dy)
        && hasLineOfSight(gameState, myP.pos[0], myP.pos[1], tx, ty);   // o servidor exige visão até na casa adjacente
    }
    if (armaBaseId(weapon.id) === 'lanca_curta' || weapon.reach === 'mangual' || weapon.reach === 'cajado')
      return Math.max(dx, dy) === 1;
    return (dx === 1 && dy === 0) || (dx === 0 && dy === 1);
  }

  function weaponReachInfo(myP, tx, ty, targetAltitude = 0) {
    const weapon = myP?.weapon || {};
    const ranged = weapon.range != null;
    const attackerAltitude = alturaDe(myP);
    const alvoAltitude = alturaDe({ altura: targetAltitude });
    const verticalCost = ranged ? custoVerticalTerreno(
      myP.pos, attackerAltitude, [tx, ty], alvoAltitude) : 0;
    const horizontalDistance = Math.max(Math.abs((myP?.pos?.[0] || 0) - tx), Math.abs((myP?.pos?.[1] || 0) - ty));
    const vento = ranged ? weaponRangePotionBonus(myP, weapon) : 0;
    const effectiveRange = ranged ? Number(weapon.range) + vento - verticalCost : null;
    return {
      attackerAltitude,
      targetAltitude: alvoAltitude,
      horizontalDistance,
      verticalCost,
      effectiveRange,
      inRange: weaponCanReachTile(myP, tx, ty, targetAltitude),
    };
  }

  function weaponRangePotionBonus(myP, weapon = myP?.weapon || {}) {
    const hasProjectile = [...ARCOS_DIAGONAL_REDUZIDA_IDS, ...BESTAS_BASE_IDS].includes(armaBaseId(weapon?.id))
      || ['arrow', 'bolt'].includes(weapon?.projectile)
      || ['flechas', 'virotes'].includes(weapon?.ammo);
    return hasProjectile && Number(myP?.essencia_vento_rodadas || 0) > 0 ? 2 : 0;
  }

  function resolveAttack() {
    if (!gameState) return null;
    const myP = gameState.players.find(p => p.id === myPid && p.alive);
    if (!myP) return null;
    const baseRange = myP.weapon?.range ?? null;
    const wRange = baseRange == null ? null : Number(baseRange) + weaponRangePotionBonus(myP);
    const adj = gameState.monsters.filter(m => {
      if (!m || m.hp <= 0) return false;
      if (myP.engolido && m.id === myP.engolido_por) return true;
      const tiles = monsterTiles(m);   // atacável em qualquer casa do corpo
      if (wRange != null) {
        // À distância: alguma casa do corpo no alcance E com linha de visão.
        return tiles.some(([tx, ty]) => weaponCanReachTile(myP, tx, ty, m.altura)
          && hasLineOfSight(gameState, myP.pos[0], myP.pos[1], tx, ty));
      }
      // Corpo a corpo: adjacente a alguma casa do corpo. A lança curta inclui
      // as diagonais; as demais armas mantêm a regra ortogonal.
      return tiles.some(([tx, ty]) => weaponCanReachTile(myP, tx, ty, m.altura));
    });
    if (!adj.length) {
      const reason = wRange != null
        ? _t('ui.ataque.sem_alvo_distancia', `Nenhum inimigo a até ${wRange} quadrados!`, { n: wRange })
        : _t('ui.ataque.sem_alvo_adjacente', 'Nenhum inimigo adjacente. Mova-se para ao lado de um inimigo!');
      return { type: 'none', reason };
    }
    if (adj.length === 1) return { type: 'direct', targetId: adj[0].id };
    const title = wRange != null
      ? _t('ui.ataque.titulo_distancia', `Atacar à distância — Escolha o Alvo (alcance ${wRange})`, { n: wRange })
      : _t('ui.ataque.titulo_adjacente', 'Atacar — Escolha o Inimigo Adjacente');
    return { type: 'modal', title, targets: adj };
  }

  // Casas de monstro que podem receber o ataque básico agora. O renderer usa
  // esta consulta pura para a mira do joystick; o servidor continua validando
  // o ataque quando a mensagem é recebida.
  // Casas que o servo animado/elemental selecionado pode atacar.
  //
  // Fonte UNICA da regra no cliente — consumida pelo render 2D, pelo render 3D,
  // pelo clique do tabuleiro e pelo joystick. Espelha os tres ramos que o
  // servidor valida em handle_atacar_animado:
  //   1. elemental com ficha completa  -> _animado_attack_in_range
  //   2. legado `especial: 'linha_3q'` -> _em_linha_cardinal(..., 3)
  //   3. o resto (corpo a corpo)       -> _cardinal_adjacent (so as 4 ortogonais)
  //
  // Antes esta regra estava escrita em tres lugares que ja divergiam: os renders
  // cravavam "cardinal, alcance 1 (ou 3)" e mentiam para elementais de alcance
  // maior, e o clique aceitava a diagonal no corpo a corpo, mandando um ataque
  // que o servidor recusa.
  //
  // Simplificacao conhecida e aceita: nao modela custo vertical de terreno nem
  // footprint 2x2 (o servidor modela). O realce pode oferecer uma casa que o
  // servidor recusa; a recusa chega como erro normal e nada fica inconsistente.
  function animadoAttackTargetTiles(animado) {
    if (!gameState || !animado || !animado.pos || animado.vida_atual <= 0) return [];
    const [ax, ay] = animado.pos;
    // Senhor da Morte usa todos os ataques da ficha; o resto, só o primeiro.
    const todos = animado.attacks || [];
    const ataques = animado.senhor_da_morte && todos.length ? todos : [todos[0] || {}];
    const out = [], seen = new Set();
    for (const atk of ataques) {
    const alcance = Number(atk.range || 0);
    const emLinha = !!atk.range_shape;
    for (const monster of gameState.monsters || []) {
      if (!monster || monster.hp <= 0) continue;
      for (const [tx, ty] of monsterTiles(monster)) {
        const dx = Math.abs(ax - tx), dy = Math.abs(ay - ty);
        const dist = Math.max(dx, dy);
        const cardinal = (dx === 0 || dy === 0);
        let ok;
        if (animado.especial === 'linha_3q' && !alcance) {
          ok = cardinal && dist >= 1 && dist <= 3;
        } else if (alcance) {
          ok = emLinha ? (cardinal && dist >= 1 && dist <= alcance)
                       : (dist >= 1 && dist <= alcance);
          if (ok) ok = hasLineOfSight(gameState, ax, ay, tx, ty);
        } else {
          ok = cardinal && dist === 1;
        }
        const key = tx + ',' + ty;
        if (ok && !seen.has(key)) { seen.add(key); out.push({ x: tx, y: ty, targetId: monster.id }); }
      }
    }
    }
    return out;
  }

  // Habilidades que o dono pode ativar no servo do Senhor da Morte — espelho de
  // GameRoom._habilidade_do_servo (mudou a lista no servidor, mude aqui).
  const SERVO_SEM_ALVO = ['golpe_brutal', 'desaparecer_nas_sombras', 'regeneracao_runica',
    'passo_fantasma_runico', 'provocacao_runica', 'sacudida_brutal', 'engolir', 'soltar_presa',
    'golpe_devastador_urso_pardo', 'mira_certeira', 'investida_heroica', 'vortice_das_mares'];
  const SERVO_PROPRIAS = new Set([...SERVO_SEM_ALVO, 'sopro_dragao', 'explosao_vapor', 'nuvem_acida',
    'cuspir_acido', 'cauda_varredora', 'turbilhao', 'vortice_das_mares', 'arremesso', 'arremesso_colossal', 'furia_berserker']);
  const SERVO_BLOQUEADAS = new Set(['mestre_dos_mortos', 'amaldicoar_monstro']);

  function habilidadesDoServo(animado, grimorio, implementadas) {
    if (!animado) return [];
    const magias = new Set((animado.monster_spells || []).map(s => s && s.id).filter(Boolean));
    const serve = ab => {
      if (magias.has(ab.id) || ab.action_type === 'magia') {
        const tipo = grimorio?.[ab.id]?.tipo;
        return !(implementadas && !implementadas.has(ab.id))
          && !['utilidade', 'reacao', 'alvo_jogador'].includes(tipo);
      }
      if (SERVO_BLOQUEADAS.has(ab.id)) return false;
      if (SERVO_PROPRIAS.has(ab.id) || ab.source === 'heroi' || ab.source === 'guilda') return true;
      return ab.action_type !== 'passiva' && ab.save != null && ab.dc != null;
    };
    const vistos = new Set(), lista = [];
    const junta = ab => {
      if (!ab || !ab.id || vistos.has(ab.id) || !serve(ab)) return;
      vistos.add(ab.id); lista.push(ab);
    };
    (animado.special_abilities || []).forEach(ab =>
      junta(ab && magias.has(ab.id) ? { ...ab, action_type: 'magia' } : ab));
    (animado.monster_spells || []).forEach(s =>
      s && junta({ ...s, action_type: 'magia', nome: s.nome || grimorio?.[s.id]?.nome || s.id,
                   icone: s.icone || grimorio?.[s.id]?.icone }));
    return lista;
  }

  function habilidadeServoPedeAlvo(ab, grimorio) {
    if (!ab) return true;
    if (SERVO_SEM_ALVO.includes(ab.id) || ab.target === 'self' || ab.alvo === 'self') return false;
    if (ab.id === 'abencoar') return false;
    return !['buff_self', 'area_centrada'].includes(grimorio?.[ab.id]?.tipo);
  }

  function animadoAttackRangeTiles(animado) {
    if (!gameState || !animado || !animado.pos || animado.vida_atual <= 0) return [];
    const atk = (animado.attacks || [])[0] || {};
    const eletrico = animado.tipo_elemental === 'eletrico'
      && String(atk.name || '').toLocaleLowerCase() === 'raio'
      && (atk.damage_types || []).some(t => ['lightning', 'eletricidade'].includes(String(t).toLowerCase()));
    if (!eletrico) return [];
    const alcance = Math.max(1, Number(atk.range) || 4);
    const [ax, ay] = animado.pos, tiles = gameState.tiles || [], portas = doorSets(gameState).open;
    const out = [];
    for (const [dx, dy] of [[1,0],[-1,0],[0,1],[0,-1]]) {
      for (let d = 1; d <= alcance; d++) {
        const x = ax + dx*d, y = ay + dy*d, tile = tiles[y]?.[x];
        if (tile == null) break;
        const key = `${x},${y}`;
        const piso = tile === TILE_FLOOR || (tile === TILE_DOOR && portas.has(key)) || _ponteEm(x, y, gameState);
        if (!piso || !hasLineOfSight(gameState, ax, ay, x, y, animado)) break;
        out.push({x, y});
      }
    }
    return out;
  }

  function animadoRayTargetAt(animado, x, y) {
    const [ax, ay] = animado?.pos || [];
    if (!Number.isFinite(ax) || !Number.isFinite(ay)
        || !animadoAttackRangeTiles(animado).some(p => p.x === x && p.y === y)) return null;
    const dx = Math.sign(x - ax), dy = Math.sign(y - ay);
    return animadoAttackTargetTiles(animado)
      .filter(p => (p.x-ax)*dy === (p.y-ay)*dx && (p.x-ax)*dx + (p.y-ay)*dy > 0)
      .sort((a,b) => Math.abs(a.x-ax)+Math.abs(a.y-ay) - (Math.abs(b.x-ax)+Math.abs(b.y-ay)))[0] || null;
  }

  function attackTargetTiles() {
    if (!gameState || gameState.phase !== 'playing' || !isMyTurn) return [];
    const myP = gameState.players.find(p => p.id === myPid && p.alive);
    if (!myP || myP.action_done) return [];
    const ranged = myP.weapon?.range != null;
    const result = [], seen = new Set();
    for (const monster of gameState.monsters || []) {
      if (!monster || monster.hp <= 0) continue;
      for (const [tx, ty] of monsterTiles(monster)) {
        const swallowedTarget = myP.engolido && monster.id === myP.engolido_por;
        const inRange = swallowedTarget || weaponCanReachTile(myP, tx, ty, monster.altura);
        const lineClear = !ranged || swallowedTarget
          || hasLineOfSight(gameState, myP.pos[0], myP.pos[1], tx, ty);
        const key = `${tx},${ty}`;
        if (inRange && lineClear && !seen.has(key)) {
          seen.add(key);
          result.push({ x: tx, y: ty, targetId: monster.id });
        }
      }
    }
    return result;
  }

  // ── Habilidades ARMADAS do warrior (toggle, custo cobrado na ação) ─────────
  // O custo de fome/sede NÃO é cobrado aqui — só quando o jogador ataca (o send
  // do ataque inclui os ids armados e o servidor cobra/aplica). Cumulativas.
  function isWarriorSkillSelected(id) { return warriorSelected.includes(id); }
  function toggleWarriorSkill(id) {
    const i = warriorSelected.indexOf(id);
    if (i >= 0) {
      warriorSelected.splice(i, 1);
      if (id === 'furia_berserker') warriorFuriaAttacks = 2;
    }
    else {
      warriorSelected.push(id);
      if (id === 'furia_berserker' && warriorFuriaAttacks !== 3) warriorFuriaAttacks = 2;
      const p = (gameState?.players || []).find(q => q.id === myPid);
      if (p?.pos) _emit('abilityActivation', {
        player_id: myPid, ability_id: id, kind: 'skill',
        class_id: p.class_id, pos: [...p.pos]
      });
    }
    return warriorSelected.slice();
  }
  function getWarriorSelected()  { return warriorSelected.slice(); }
  function getWarriorFuriaAttacks() { return warriorFuriaAttacks; }
  function setWarriorFuriaAttacks(n) {
    warriorFuriaAttacks = Number(n) === 3 ? 3 : 2;
    return warriorFuriaAttacks;
  }
  function clearWarriorSelected() { warriorSelected = []; warriorFuriaAttacks = 2; }
  // Teto de habilidades armadas do warrior pela posse de especializações da Guilda.
  function warriorComboCap() {
    const esp = (guildOwnedOf(myPid).especializacoes) || [];
    if (esp.includes('guerreiro_mestre_combate')) return 3;
    if (esp.includes('guerreiro_combinar_2'))     return 2;
    return 1;
  }

  // Níveis das especializações do Clérigo (Fase 1b) — lidos da posse; caem para o
  // player do game_state na masmorra (guildOwnedOf já trata cityState=null).
  function clericCuraTeto() {
    const e = (guildOwnedOf(myPid).especializacoes) || [];
    if (e.includes('clerigo_cura_3')) return 3;
    if (e.includes('clerigo_cura_2')) return 2;
    return 1;
  }
  // Graça Transbordante: faixa de escudo que a Cura daria a este alvo (espelha
  // _conceder_graca do servidor, sem a maldição Tocado pela Morte).
  function previsaoGraca(me, alvo, dados) {
    if (!(me?.guild_owned?.especializacoes || []).includes('clerigo_graca_transbordante')) return null;
    const bonus = Math.floor((Number(me.int_ ?? 10) - 10) / 2);
    const teto = Math.floor(Number(alvo?.max_hp || 0) / 2);
    const falta = Math.max(0, Number(alvo?.max_hp || 0) - Number(alvo?.hp || 0));
    const escudo = (soma) => Math.max(0, Math.min(teto, Math.max(1, soma + bonus) - falta));
    return { min: escudo(dados), max: escudo(dados * 8) };
  }

  function clericMassaNivel() {
    const e = (guildOwnedOf(myPid).especializacoes) || [];
    if (e.includes('clerigo_massa_3')) return 3;
    if (e.includes('clerigo_massa_2')) return 2;
    return 1;
  }
  function clericPurifTipos() {
    const e = (guildOwnedOf(myPid).especializacoes) || [];
    const t = ['veneno'];
    if (e.includes('clerigo_purif_2')) t.push('doenca');
    if (e.includes('clerigo_purif_3')) t.push('maldicao', 'petrificacao');
    return t;
  }
  function clericRessurNivel() {
    const e = (guildOwnedOf(myPid).especializacoes) || [];
    if (e.includes('clerigo_ressur_3')) return 3;
    if (e.includes('clerigo_ressur_2')) return 2;
    return 1;
  }

  // Níveis das especializações do Paladino (Fase 1c) — mesmo padrão dos getters
  // do Clérigo: lidos da posse; caem para o player do game_state na masmorra.
  function paladinCuraMaosDados() {
    return (guildOwnedOf(myPid).especializacoes || []).includes('paladino_cura_maos_2') ? 2 : 1;
  }
  function paladinCuraMaosExtra() {
    return (guildOwnedOf(myPid).especializacoes || []).includes('paladino_cura_maos_3');
  }
  function paladinAtaqueSagradoDados() {
    return (guildOwnedOf(myPid).especializacoes || []).includes('paladino_ataque_sagrado_2') ? 2 : 1;
  }
  function paladinAtaqueSagradoNivel() {
    const e = (guildOwnedOf(myPid).especializacoes) || [];
    if (e.includes('paladino_ataque_sagrado_3')) return 3;
    if (e.includes('paladino_ataque_sagrado_2')) return 2;
    return 1;
  }
  function paladinLuzMaxAtributos() {
    const e = (guildOwnedOf(myPid).especializacoes) || [];
    if (e.includes('paladino_luz_3')) return 4;
    if (e.includes('paladino_luz_2')) return 3;
    return 2;
  }
  function paladinDefensorRaio() {
    return (guildOwnedOf(myPid).especializacoes || []).includes('paladino_defensor_2') ? 5 : 4;
  }
  function paladinDefensorNivel() {
    const e = (guildOwnedOf(myPid).especializacoes) || [];
    if (e.includes('paladino_defensor_3')) return 3;
    if (e.includes('paladino_defensor_2')) return 2;
    return 1;
  }
  function paladinDefensorSplit() {
    return 50;
  }
  function paladinRegenRaio() {
    const e = (guildOwnedOf(myPid).especializacoes) || [];
    if (e.includes('paladino_regen_3')) return 2;
    if (e.includes('paladino_regen_2')) return 1;
    return 0;
  }

  // Níveis das especializações do Ladino (Fase 1d) — mesmo padrão dos getters
  // anteriores: lidos da posse; caem para o player do game_state na masmorra.
  function ladinoArmadilhasDesbloqueadas() {
    const e = (guildOwnedOf(myPid).especializacoes) || [];
    const mapa = {
      armadilha_urso: 'ladino_armadilha_urso', fosso_estacas: 'ladino_fosso_estacas',
      fosso_envenenado: 'ladino_fosso_envenenado', rede: 'ladino_rede',
      armadilha_incendiaria: 'ladino_armadilha_incendiaria', mina_terrestre: 'ladino_mina_terrestre',
      lamina_escondida: 'ladino_lamina_escondida', lamina_pendulo: 'ladino_lamina_pendulo',
      nuvem_gas: 'ladino_nuvem_gas',
    };
    const tipos = ['buraco'];
    for (const [tipo, gid] of Object.entries(mapa)) if (e.includes(gid)) tipos.push(tipo);
    return tipos;
  }
  function ladinoFurtivoNivel() {
    const e = (guildOwnedOf(myPid).especializacoes) || [];
    if (e.includes('ladino_furtivo_3')) return 3;
    if (e.includes('ladino_furtivo_2')) return 2;
    return 1;
  }
  function ladinoDesarmeBonus() {
    const e = (guildOwnedOf(myPid).especializacoes) || [];
    return (e.includes('ladino_desarme_2') || e.includes('ladino_desarme_3')) ? 2 : 0;
  }
  function ladinoDesarmeRecupera() {
    return (guildOwnedOf(myPid).especializacoes || []).includes('ladino_desarme_3');
  }
  function ladinoVenenoMaxHits() {
    return (guildOwnedOf(myPid).especializacoes || []).includes('ladino_veneno_2') ? 6 : 3;
  }
  function ladinoVeneno2Slots() {
    return (guildOwnedOf(myPid).especializacoes || []).includes('ladino_veneno_3');
  }
  // Alvos do painel único "Envenenar": armas que recebem o veneno direto e pilhas de
  // munição que o servidor aceita preparar. Puro (só lê `me` e `opts`); o servidor
  // continua sendo quem valida. opts: {metodo:'frasco'|'veneno_rapido', venenoId,
  // doisVenenos, maxPorFrasco}.
  // ── Abas do Mercador ────────────────────────────────────────────────────────
  // A ORDEM é índice de lógica (shopTabIdx): trocar a ordem aqui já reordena as abas na
  // tela e as comparações do render, que usam o id e não o número. "vender" é sempre a última.
  const ABAS_MERCADOR = ['elmos', 'aneis', 'botas', 'talismas_amuletos', 'mochila_carga',
    'grimorios', 'outros_equipamentos', 'consumiveis', 'instrumentos', 'arremessaveis', 'venenos',
    'pergaminhos', 'vender'];
  // Em qual aba do Mercador um item é vendido. Toda a lista cai em alguma aba (o que não
  // tem regra própria vai para "outros_equipamentos" se se equipa, ou "consumiveis" se não).
  function abaMercadorDoItem(item) {
    if (!item) return 'consumiveis';
    if (item.wand_spell) return 'varinhas';
    if (item.cetro) return 'cetros';
    if (item.tipo_item === 'instrumento') return 'instrumentos';
    if (item.effect === 'throwable') return 'arremessaveis';
    if (item.effect === 'coat_poison') return 'venenos';
    if (item.effect === 'scroll') return 'pergaminhos';
    const slot = item.item_slot;
    if (slot === 'head') return 'elmos';
    if (slot === 'ring') return 'aneis';
    if (slot === 'boots') return 'botas';
    if (slot === 'item') {
      if (item.effect === 'bagslots' || item.effect === 'utility_belt') return 'mochila_carga';
      const id = String(item.id || '');
      if (/^(talisma_|amulet|relicario_)/.test(id)) return 'talismas_amuletos';
      return 'outros_equipamentos';
    }
    // Grimórios (efeito grimoire) e a Bola de Cristal ocupam a mão do escudo e ficam juntos.
    if (item.effect === 'grimoire' || item.effect === 'crystal_ball_clairvoyance') return 'grimorios';
    if (slot && slot !== 'bag') return 'outros_equipamentos';
    return 'consumiveis';
  }

  function venenoAlvos(me, opts) {
    opts = opts || {};
    const metodo = opts.metodo || 'frasco';
    const maxFrasco = Number(opts.maxPorFrasco) || 10;
    const limiteDistintos = opts.doisVenenos ? 2 : 1;
    const MUNICAO = {
      arco_curto: ['flechas', 'flechas_incendiarias', 'flechas_prata', 'flechas_explosivas', 'flechas_magicas', 'flechas_magicas_mais_2', 'flechas_cristal_actus', 'flechas_cristal_fragmentacao'],
      arco_composto_curto: ['flechas', 'flechas_incendiarias', 'flechas_prata', 'flechas_explosivas', 'flechas_magicas', 'flechas_magicas_mais_2', 'flechas_cristal_actus', 'flechas_cristal_fragmentacao'],
      longbow: ['flechas', 'flechas_incendiarias', 'flechas_prata', 'flechas_explosivas', 'flechas_magicas', 'flechas_magicas_mais_2', 'flechas_cristal_actus', 'flechas_cristal_fragmentacao'],
      arco_composto_longo: ['flechas', 'flechas_incendiarias', 'flechas_prata', 'flechas_explosivas', 'flechas_magicas', 'flechas_magicas_mais_2', 'flechas_cristal_actus', 'flechas_cristal_fragmentacao'],
      arco_bruto_combatente: ['flechas', 'flechas_incendiarias', 'flechas_prata', 'flechas_explosivas', 'flechas_magicas', 'flechas_magicas_mais_2', 'flechas_cristal_actus', 'flechas_cristal_fragmentacao'],
      besta: ['virotes', 'virotes_incendiarios', 'virotes_prata', 'virotes_explosivos', 'virotes_magicos', 'virotes_magicos_mais_2', 'virotes_cristal_actus', 'virotes_cristal_fragmentacao'],
      besta_pesada: ['virotes', 'virotes_incendiarios', 'virotes_prata', 'virotes_explosivos', 'virotes_magicos', 'virotes_magicos_mais_2', 'virotes_cristal_actus', 'virotes_cristal_fragmentacao'],
      besta_repetidora_patrulha: ['virotes', 'virotes_incendiarios', 'virotes_prata', 'virotes_explosivos', 'virotes_magicos', 'virotes_magicos_mais_2', 'virotes_cristal_actus', 'virotes_cristal_fragmentacao'],
      besta_repetidora_guerra: ['virotes', 'virotes_incendiarios', 'virotes_prata', 'virotes_explosivos', 'virotes_magicos', 'virotes_magicos_mais_2', 'virotes_cristal_actus', 'virotes_cristal_fragmentacao'],
      hand_crossbow: ['virotes', 'virotes_incendiarios', 'virotes_prata', 'virotes_explosivos', 'virotes_magicos', 'virotes_magicos_mais_2', 'virotes_cristal_actus', 'virotes_cristal_fragmentacao'],
      besta_duelista: ['virotes', 'virotes_incendiarios', 'virotes_prata', 'virotes_explosivos', 'virotes_magicos', 'virotes_magicos_mais_2', 'virotes_cristal_actus', 'virotes_cristal_fragmentacao'],
    };
    const gear = (me && me.gear) || {};
    // O item inicial da mão principal pode vir reduzido em gear.weapon (sem dado de dano): completa
    // com a cópia de combate, mantendo nome e cargas de veneno do item equipado.
    const principal = (gear.weapon || (me && me.weapon))
      ? Object.assign({}, (me && me.weapon) || {}, gear.weapon || {}) : null;
    const slots = [
      { slot: 'weapon', item: principal },
      { slot: 'off_hand', item: gear.off_hand || null },
    ];
    const semVeneno = (it) => !Array.isArray(it && it.poison_ids) || it.poison_ids.length === 0;
    const assinatura = (it) => JSON.stringify([
      it && it.id, (it && (it.ammo_type || it.id)),
      ...['atk_bonus', 'damage_bonus', 'magical', 'silver', 'extra_damage', 'extra_damage_types', 'damage_type', 'ammo_bonus', 'special_effect']
        .filter(k => it && Object.prototype.hasOwnProperty.call(it, k)).map(k => [k, it[k]]),
    ]);

    const armas = [];
    for (const { slot, item } of slots) {
      if (!item || !item.die) continue;
      const ranged = Object.prototype.hasOwnProperty.call(MUNICAO, armaBaseId(item.id));
      // Arco e besta recebem veneno pela munição; só a besta de mão na mão secundária
      // aceita o veneno direto, e apenas pelo Veneno Rápido (o frasco exige munição).
      if (ranged && !(slot === 'off_hand' && BESTAS_DE_MAO_IDS.includes(armaBaseId(item.id)) && metodo === 'veneno_rapido')) continue;
      const ativos = Array.isArray(item.poison_slots) ? item.poison_slots : [];
      const cabe = !opts.venenoId || ativos.includes(opts.venenoId) || new Set(ativos).size < limiteDistintos;
      armas.push({ tipo: 'arma', slot, item, ativos, cabe, limite: limiteDistintos, ranged });
    }

    const municoes = [];
    const laminas = [];
    if (me?.class_id === 'rogue') {
      ((me && me.bag) || []).forEach((it, index) => {
        if (it?.id === 'laminas_riposta' && it.effect === 'counter_blades'
            && (!Array.isArray(it.poison_ids) || it.poison_ids.length === 0)) {
          laminas.push({tipo:'laminas',source:'bag',index,item:it,
            total:Math.max(0,Number(it.counter_blade_count)||0),qtd:Math.min(10,Math.max(0,Number(it.counter_blade_count)||0))});
        }
      });
    }
    for (const { slot, item } of slots) {
      if (!item || !Object.prototype.hasOwnProperty.call(MUNICAO, armaBaseId(item.id))) continue;
      const validos = MUNICAO[armaBaseId(item.id)];
      const legado = Array.isArray(item.poison_slots) && item.poison_slots.length > 0;
      const pilhas = [];
      const off = gear.off_hand;
      if (slot !== 'off_hand' && off && off.effect === 'ammo' && validos.includes(off.ammo_type)
          && semVeneno(off) && (off.ammo_count || 0) > 0) pilhas.push({ source: 'off_hand', index: 0, item: off });
      ((me && me.bag) || []).forEach((it, index) => {
        if (it && it.effect === 'ammo' && validos.includes(it.ammo_type) && semVeneno(it) && (it.ammo_count || 0) > 0)
          pilhas.push({ source: 'bag', index, item: it });
      });
      // Uma opção por pilha, para o jogador escolher entre a munição equipada e a da bolsa. O servidor
      // usa a pilha escolhida primeiro; só completa com pilhas iguais se a quantidade passar dela, o que
      // só acontece quando o frasco rende mais que uma pilha (Veneno Rápido II, 20 projéteis).
      const totalDoGrupo = new Map();
      for (const pilha of pilhas) {
        const chave = assinatura(pilha.item);
        totalDoGrupo.set(chave, (totalDoGrupo.get(chave) || 0) + Math.max(0, Number(pilha.item.ammo_count) || 0));
      }
      for (const pilha of pilhas) {
        const total = Math.max(0, Number(pilha.item.ammo_count) || 0);
        const grupo = totalDoGrupo.get(assinatura(pilha.item));
        const completa = maxFrasco > 10 && maxFrasco > total && grupo > total;
        const qtd = Math.min(maxFrasco, completa ? grupo : total);
        municoes.push({
          tipo: 'municao', weaponSlot: slot, arma: item, source: pilha.source, index: pilha.index,
          item: pilha.item, total, qtd, completa, parcial: qtd < maxFrasco, maxFrasco, legado,
        });
      }
    }
    return { armas, municoes, laminas };
  }
  function ladinoEsconderBonus() {
    const e = (guildOwnedOf(myPid).especializacoes) || [];
    const bonusEspecializacao = (e.includes('ladino_esconder_2') || e.includes('ladino_esconder_3')) ? 2 : 0;
    const hero = (gameState?.players || []).find(p => p?.id === myPid);
    const bonusBoina = hero?.gear?.head?.id === 'boina_gatuno'
      ? Number(hero.gear.head.hide_bonus) || 0 : 0;
    const armor = hero?.gear?.armor;
    const bonusManto = armor?.id === 'manto_das_sombras' ? Number(armor.hide_bonus) || 0 : 0;
    return bonusEspecializacao + bonusBoina + bonusManto;
  }
  function ladinoEsconderLivre() {
    return false;
  }
  function ladinoEsconderRevelaCA() {
    return (guildOwnedOf(myPid).especializacoes || []).includes('ladino_esconder_3');
  }

  // ── Bardo (Fase 1e) ────────────────────────────────────────────────────────
  function bardoCancaoNivel(attr) {   // 'acerto'|'dano'|'ca'|'movimento'|'resistencia'
    return (guildOwnedOf(myPid).especializacoes || []).includes('bardo_cancao_' + attr) ? 2 : 1;
  }
  function bardoCancaoSuprema() {
    return (guildOwnedOf(myPid).especializacoes || []).includes('bardo_cancao_suprema');
  }
  function bardoProvocacaoNivel() {
    const e = (guildOwnedOf(myPid).especializacoes) || [];
    if (e.includes('bardo_provocacao_3')) return 3;
    if (e.includes('bardo_provocacao_2')) return 2;
    return 1;
  }
  function bardoLendasSupremas() {
    return (guildOwnedOf(myPid).especializacoes || []).includes('bardo_lendas_supremas');
  }

  // ── Mago (Fase 1f) — Metamagia ─────────────────────────────────────────────
  function magoTecelagemCap() {
    const e = (guildOwnedOf(myPid).especializacoes) || [];
    if (e.includes('mago_tecelagem_3')) return 3;
    if (e.includes('mago_tecelagem_2')) return 2;
    return 1;
  }
  function magoFortalecerMult() {
    const e = (guildOwnedOf(myPid).especializacoes) || [];
    if (e.includes('mago_fortalecer_3')) return 2;
    if (e.includes('mago_fortalecer_2')) return 1.5;
    return 1.25;
  }
  function magoAprimorarBonus() {
    const e = (guildOwnedOf(myPid).especializacoes) || [];
    if (e.includes('mago_aprimorar_3')) return 3;
    if (e.includes('mago_aprimorar_2')) return 2;
    return 1;
  }
  function magoEstenderBonus() {
    const e = (guildOwnedOf(myPid).especializacoes) || [];
    if (e.includes('mago_estender_3')) return 3;
    if (e.includes('mago_estender_2')) return 2;
    return 1;
  }
  // Nível de Reviver os Mortos (1/2/3) — espelha server._reviver_nivel.
  // I: toda criatura ocupa 1 slot fixo, chance 100−ND×20%.
  // II/III: ocupa ND fracionário; chance 100−ND×15%/10%; III soma +2 Slots.
  function magoReviverNivel() {
    const e = (guildOwnedOf(myPid).especializacoes) || [];
    if (e.includes('mago_reviver_3')) return 3;
    if (e.includes('mago_reviver_2')) return 2;
    return 1;
  }
  function magoReviverSlotsExtra() {
    const e = (guildOwnedOf(myPid).especializacoes) || [];
    const legiao = 2 * ['mago_legiao_1', 'mago_legiao_2'].filter(id => e.includes(id)).length;
    return (magoReviverNivel() === 3 ? 2 : 0) + legiao;
  }
  // Penalidades do Senhor da Morte já aliviadas pelo Domínio da Morte.
  function magoSenhorMortePenalidade() {
    const e = (guildOwnedOf(myPid).especializacoes) || [];
    if (e.includes('mago_dominio_2')) return { sucesso: 0, hostil: 0 };
    return { sucesso: e.includes('mago_dominio_1') ? 10 : 20, hostil: 10 };
  }
  function magoReviverSlotCusto(nd) {
    return magoReviverNivel() === 1 ? 1 : Math.max(0.25, nd);
  }
  function magoReviverChance(nd) {
    const reducao = { 1: 20, 2: 15, 3: 10 }[magoReviverNivel()];
    const gp = (gameState && gameState.players || []).find(p => p.id === myPid);
    const bonusNivel = ((gp && gp.level) || 1) * 5;
    return Math.min(99, Math.max(1, Math.round(100 - nd * reducao + bonusNivel)));
  }

  // ── Tile-click resolver: pure decision, no DOM ─────────────────────────────
  // Called by the unified handleTileClick(tx, ty) in game.html.
  // Returns one of:
  //   null                                   — nothing to do / consume click silently
  //   {type:'skill_blocked', reason}         — desarme fora da adjacência (show toast)
  //   {type:'disarm_trap', tx, ty}           — desarmar armadilha na casa
  //   {type:'attack', targetId}              — execute attack send
  //   {type:'move',   path}                  — execute move sends
  function resolveTileClick(tx, ty) {
    if (!gameState || gameState.phase !== 'playing' || !isMyTurn) return null;
    // Na janela dos servos o herói não age (o servidor recusa): o clique é
    // dos servos. Sem isto, com a ação do herói livre, clicar num monstro
    // virava ataque do herói e o servo nunca atacava.
    if (gameState.animados_turn != null && gameState.animados_turn === myPid) return null;
    const myP = gameState.players.find(p => p.id === myPid && p.alive);
    if (!myP) return null;
    const monstroNaCasa = () => gameState.monsters.find(m => m.hp > 0
      && !monstroOcultoParaHeroi(gameState, m, myPid)
      && monsterTiles(m).some(([bx, by]) => bx === tx && by === ty));

    // Herói sob controle inimigo (Comando): clicar num aliado vivo ao alcance da arma é um ataque a ele.
    if (myP.controle_inimigo && myP.controle_inimigo.ativo && !myP.action_done
        && !pendingSkill && !pendingThrow) {
      const aliado = gameState.players.find(q => q.id !== myP.id && q.alive && q.pos
        && q.pos[0] === tx && q.pos[1] === ty);
      if (aliado) {
        const w = myP.weapon || {};
        const alcance = Number(w.range) || (w.reach === 'lanca' || w.reach === 'cajado' ? 2 : 1);
        const dist = Math.max(Math.abs(myP.pos[0] - tx), Math.abs(myP.pos[1] - ty));
        if (dist <= alcance && (dist <= 1 || hasLineOfSight(gameState, myP.pos[0], myP.pos[1], tx, ty)))
          return { type: 'attack', targetId: aliado.id, targetPos: [tx, ty] };
      }
    }

    // ── Pending-skill targeting ──────────────────────────────────────────────

    if (pendingSkill) {
      // Hoje só o desarme de armadilha (Luccas) usa a mira por pendingSkill.
      if (pendingSkill.id === 'desarmar_armadilha') {
        const dx = Math.abs(myP.pos[0] - tx), dy = Math.abs(myP.pos[1] - ty);
        if (Math.max(dx, dy) <= 1) return { type: 'disarm_trap', tx, ty };
        return { type: 'skill_blocked', reason: 'trap_adjacent' };
      }
      return null; // consume click, stay in pending mode (ESC to cancel)
    }

    // ── Pending-throw targeting (arremessável de bolsa) ──────────────────────
    if (pendingThrow) {
      const th   = pendingThrow;
      // Itens custom (Editor de Itens) não estão no CATALOGO_ITENS estático:
      // o alvo vem no próprio pendingThrow (carregado do item de bolsa).
      const alvo = (CATALOGO_ITENS[th.id] || {}).alvo || th.alvo || 'ataque_alvo';
      const ddx  = Math.abs(myP.pos[0] - tx);
      const ddy  = Math.abs(myP.pos[1] - ty);
      const alvoAltura = alvo === 'area' ? 0 : (() => {
        const alvoMonstro = monstroNaCasa();
        return alvoMonstro ? alturaDe(alvoMonstro) : 0;
      })();
      const alcance = Number(th.alcance || 0) - custoVerticalTerreno(
        myP.pos, alturaDe(myP), [tx, ty], alvoAltura);
      const inRange = alcance >= 1 && Math.max(ddx, ddy) <= alcance;
      const losOk   = hasLineOfSight(gameState, myP.pos[0], myP.pos[1], tx, ty);
      if (alvo === 'area') {
        // Área: mira numa CASA (não precisa de monstro), valida alcance + LOS ao centro.
        if (inRange && losOk) return { type: 'throw_area', itemId: th.id, tx, ty };
        return { type: 'throw_blocked' };
      }
      // ataque_alvo (Sub-projeto A): precisa de um monstro na casa.
      const m = monstroNaCasa();
      if (m) {
        if (inRange && losOk) return { type: 'throw', itemId: th.id, targetId: m.id, targetPos: [tx, ty] };
        return { type: 'throw_blocked' };   // fora de alcance / parede
      }
      return null; // consome o clique, permanece na mira (ESC cancela)
    }

    // ── Closed door: click to open (free action, must be adjacent) ────────────
    const { closed } = doorSets(gameState);
    if (doorStyle(gameState, tx, ty) === 'portao_levadico') {
      const ch = Math.max(Math.abs(myP.pos[0] - tx), Math.abs(myP.pos[1] - ty));
      if (ch <= 1) return { type: 'toggle_portcullis', x: tx, y: ty };
      if (closed.has(`${tx},${ty}`)) {
        const expSet = new Set(gameState.explored.map(([x, y]) => `${x},${y}`));
        const path = findPath(gameState.tiles, expSet, myP.pos[0], myP.pos[1], tx, ty,
          myP.moves_left, true, { state: gameState, materiais: gameState.materiais, actor: myP });
        if (path && path.length) return { type: 'move', path, stopAtDoor: true };
        return { type: 'door_far' };
      }
    }
    if (closed.has(`${tx},${ty}`)) {
      const ch = Math.max(Math.abs(myP.pos[0] - tx), Math.abs(myP.pos[1] - ty));
      if (ch <= 1) return { type: 'open_door', x: tx, y: ty };
      // Caminha somente até a melhor casa acessível antes da porta. A porta
      // permanece fechada e a decisão de abri-la continua sendo do jogador.
      const expSet = new Set(gameState.explored.map(([x, y]) => `${x},${y}`));
      const path = findPath(gameState.tiles, expSet, myP.pos[0], myP.pos[1], tx, ty,
        myP.moves_left, true, { state: gameState, materiais: gameState.materiais, actor: myP });
      if (path && path.length) {
        if (myP.petrificado) return { type: 'movement_blocked', reason: 'petrified' };
        return { type: 'move', path, stopAtDoor: true };
      }
      return { type: 'door_far' };
    }

    // ── Attack monster in range ──────────────────────────────────────────────
    const monster = monstroNaCasa();
    if (monster && !myP.action_done) {
      if (myP.engolido && monster.id === myP.engolido_por)
        return { type: 'attack', targetId: monster.id, targetPos: [tx, ty] };
      const wRng = myP.weapon?.range ?? null;
      if (wRng != null) {
        if (weaponCanReachTile(myP, tx, ty, monster.altura)) {
          // Paredes/portas fechadas barram a linha de tiro.
          if (hasLineOfSight(gameState, myP.pos[0], myP.pos[1], tx, ty))
            return { type: 'attack', targetId: monster.id, targetPos: [tx, ty] };
          return { type: 'attack_blocked_wall' };
        }
      } else if (weaponCanReachTile(myP, tx, ty, monster.altura)) {
        return { type: 'attack', targetId: monster.id, targetPos: [tx, ty] };
      }
    }

    // ── Pathfind and move ────────────────────────────────────────────────────
    if (myP.petrificado) return { type: 'movement_blocked', reason: 'petrified' };
    if (myP.moves_left <= 0) return null;
    if (tx === myP.pos[0] && ty === myP.pos[1]) return null;
    const expSet = new Set(gameState.explored.map(([x, y]) => `${x},${y}`));
    const path   = findPath(gameState.tiles, expSet, myP.pos[0], myP.pos[1], tx, ty,
      myP.moves_left, true, { state: gameState, materiais: gameState.materiais, actor: myP });
    if (path && path.length) return { type: 'move', path };
    return null;
  }

  // Resolver exclusivo do simulador do editor. Mantém o resolvedor normal
  // intacto: o Mestre apenas escolhe qual herói-teste é o ator da fila e o
  // mesmo contrato de alcance/LOS/caminho é reaproveitado para a decisão.
  function resolveTestHeroTileClick(heroId, tx, ty) {
    if (!gameState || !gameState.test_mode || gameState.phase !== 'playing') return null;
    const actor = gameState.test_combat?.active
      ? gameState.test_combat.queue?.[gameState.test_combat.index] : null;
    if (!actor || actor.kind !== 'hero' || String(actor.id) !== String(heroId)) return null;
    const hero = (gameState.players || []).find(p =>
      String(p.id) === String(heroId) && p.alive && p.test_hero);
    if (!hero) return null;

    const monster = (gameState.monsters || []).find(m => m && m.hp > 0 &&
      !monstroOcultoParaHeroi(gameState, m, heroId) &&
      monsterTiles(m).some(([bx, by]) => bx === tx && by === ty));
    if (monster && !hero.action_done) {
      if (hero.engolido && monster.id === hero.engolido_por)
        return { type: 'attack', targetId: monster.id, targetPos: [tx, ty] };
      const inRange = weaponCanReachTile(hero, tx, ty, monster.altura);
      if (inRange) {
        if (hero.weapon?.range == null || hasLineOfSight(gameState,
          hero.pos[0], hero.pos[1], tx, ty, hero))
          return { type: 'attack', targetId: monster.id, targetPos: [tx, ty] };
        return { type: 'attack_blocked_wall' };
      }
    }

    if (hero.petrificado) return { type: 'movement_blocked', reason: 'petrified' };
    if ((hero.moves_left || 0) <= 0 || (tx === hero.pos[0] && ty === hero.pos[1])) return null;
    const explored = new Set((gameState.explored || []).map(([x, y]) => `${x},${y}`));
    for (const [x, y] of (gameState.revealed || [])) explored.add(`${x},${y}`);
    const path = findPath(gameState.tiles, explored, hero.pos[0], hero.pos[1],
      tx, ty, hero.moves_left, true, {
        state: gameState, materiais: gameState.materiais, actor: hero
      });
    return path && path.length ? { type: 'move', path } : null;
  }

  // ── Contas / Jogos Salvos (Fase 3) ──────────────────────────────────────────
  function loginConta(url, name, password) {
    connect(url, name, 'login');
    _iniciarAutenticacaoLocal(name, password, false);
  }
  function criarConta(url, name, password) {
    connect(url, name, 'login');
    _iniciarAutenticacaoLocal(name, password, true);
  }
  function _iniciarAutenticacaoLocal(name, password, create) {
    let started = false;
    const trySend = async () => {
      if (started) return;
      if (!ws || ws.readyState !== 1) { setTimeout(trySend, 60); return; }
      started = true;
      try {
        const bundle = await LFHLocalDocs.unlock(name, password);
        if (bundle) {
          pendingLocalAuth = { name, password, create };
          send({ type: 'local_restore', username: name, password, bundle });
        } else send({ type: create ? 'create_account' : 'login', username: name, password });
      } catch (error) {
        _emit('loginResult', { ok: false, error: error?.message === 'backup_senha'
          ? 'Senha incorreta para o salvamento local deste navegador.'
          : 'Não foi possível abrir o salvamento local neste navegador.' });
      }
    };
    trySend();
  }
  function listSavegames()      { send({ type: 'list_savegames' }); }
  function createSavegame(opts) { send({ type: 'create_savegame', ...opts }); } // {name, mode, campaign_file, has_master}
  function campaignVote(voteId, approve) { send({ type: 'campaign_vote', vote_id: voteId, approve: !!approve }); }
  function abandonMasterCampaign(id) { send({ type: 'abandon_master_campaign', id }); }
  function loadSavegame(id)     { send({ type: 'load_savegame', id }); }
  function deleteSavegame(id)   { send({ type: 'delete_savegame', id }); }
  function salvarPonto(nome)              { send({ type: 'salvar_ponto', nome }); }
  function carregarPonto(id, ponto_id)    { send({ type: 'carregar_ponto', id, ponto_id }); }
  function apagarPonto(id, ponto_id)      { send({ type: 'apagar_ponto', id, ponto_id }); }
  function novoCapitulo(id, nome, campaign_file) { send({ type: 'novo_capitulo', id, nome, campaign_file }); }
  function arquivarJogo(id, arquivado)    { send({ type: 'arquivar_jogo', id, arquivado: !!arquivado }); }

  // "Meus Jogos": aba (solo/multiplayer) e grupo de cada jogo. Puro — o
  // renderer só desenha. Saves antigos sem play_mode: Mestre ou mais de um
  // membro = multiplayer (mesma regra do servidor).
  function agruparJogos(lista, conta) {
    const out = { solo: { ativos: [], arquivados: [], total: 0 },
                  multiplayer: { hospedo: [], participo: [], arquivados: [], total: 0 } };
    for (const sg of (lista || [])) {
      const membros = Object.keys(sg.members || {}).length;
      const tipo = (sg.play_mode === 'solo' || sg.play_mode === 'multiplayer') && !sg.has_master
        ? sg.play_mode
        : (sg.has_master || membros > 1 ? 'multiplayer' : 'solo');
      const g = out[tipo];
      if (sg.arquivado) { g.arquivados.push(sg); continue; }
      g.total++;
      if (tipo === 'solo') g.ativos.push(sg);
      else if (sg.anfitriao === conta) g.hospedo.push(sg);
      else g.participo.push(sg);
    }
    return out;
  }
  // Entra na sala de um amigo (jogo salvo dele) pela conexão JÁ LOGADA — sem
  // reconectar, para não perder a conta autenticada nesta conexão. O nome do
  // jogador é o próprio apelido (o servidor casa myPid por nome e vincula o
  // personagem à conta via account_by_pid). Só faz sentido após o login.
  function joinByCode(code) {
    if (!account) return false;
    connPid = null; meusHerois = []; _focoTurno = null; _voltaFoco = null;
    myPid = null;   // sala nova → myPid é resolvido pelo próximo lobby_state
    send({ type: 'join_room', name: account, code: (code || '').toUpperCase() });
    return true;
  }

  // ── Public API ─────────────────────────────────────────────────────────────
  return {
    // ── Constants ──
    TILE_WALL,
    TILE_FLOOR,
    TILE_DOOR,

    // ── Portas ──
    doorSets,
    doorStyle,
    portcullisGroupAt,
    doorOrientation,

    // ── Linha de visão (paredes/portas barram ataques/magias à distância) ──
    hasLineOfSight,
    planoCura,
    previsaoGraca,
    calorEscolher,
    custoEfetivo,
    planoAliado,
    planoInimigo,
    vinculosAtivos,
    purificacaoTipos,
    sombraDeObjetos,
    AREA_ALCANCE,
    atingidosNaArea, monstroOcultoParaHeroi,
    coberturaBaixa,
    setorAtaque,
    bonusPosicional,
    facingDe,
    girarDirecao,
    custoVerticalTerreno,
    diferencaVerticalTerreno,
    degrausCorpoACorpo,

    // ── Footprint de um monstro (1×1, bloco size, ou 2 casas orientadas) ──
    monsterTiles,

    // ── State getters (renderer reads these) ──
    get ws()              { return ws; },
    get myPid()           { return myPid; },
    get smokeReaction()   { return smokeReaction; },
    get connPid()         { return connPid; },
    get meusHerois()      { return meusHerois.slice(); },
    get temGrupo()        { return meusHerois.length > 1; },
    get myName()          { return myName; },
    get gameState()       { return gameState; },
    get decorations()     { return (gameState && gameState.decorations) || []; },
    get materiais()       { return (gameState && gameState.materiais) || {}; },
    get pontes()          { return (gameState && gameState.pontes) || []; },
    // Jogador local autoritativo (estado mais recente do servidor). Usado pela
    // ficha em jogo (abrirFichaEmJogo) para HP/atributos/CA reais; null se
    // ainda não há jogador.
    get me()              {
      const players = gameState?.players || cityState?.players || lobbyState?.players || [];
      return players.find(p => p.id === myPid) || null;
    },
    get lobbyState()      { return lobbyState; },
    // Fase 3: objetivos / saída / prisioneiro (property getters — acessados sem parênteses).
    get objectives()            { return getObjectives(); },
    get exitPos()               { return getExitPos(); },
    get routeExitProgress()     { return getRouteExitProgress(); },
    get saidasEscolha()         { return getSaidasEscolha(); },
    get saidaEscolhida()        { return getSaidaEscolhida(); },
    seguirSaida,
    get startMode()             { return getStartMode(); },
    get heroSpawns()            { return getHeroSpawns(); },
    get prisoner()              { return getPrisoner(); },
    get prisoners()             { return getPrisoners(); },
    refensNoMapa,
    refensLibertaveis,
    refensMeus,
    get resgate()               { return getResgate(); },
    ehRefemId,
    refemPorId,
    nomeProprioRefem,
    rotulosRefens,
    get prisioneiroLibertavel() { return prisioneiroLibertavel(); },
    get missionCompletePending() { return missionCompletePending(); },
    // Fase 4a: campanha em curso (property getter — acessado sem parênteses).
    get campaign()              { return getCampaign(); },
    get cityState()       { return cityState; },
    get groundItems()     { return (gameState && gameState.ground_items) || []; },
    get isMyTurn()        { return isMyTurn; },
    get pendingAction()   { return pendingAction; },
    get pendingMove()     { return pendingMove; },
    get pendingSkill()    { return pendingSkill; },
    get pendingThrow()    { return pendingThrow; },
    get activeShop()      { return activeShop; },
    get activeScene()     { return activeScene; },
    get shopTabIdx()      { return shopTabIdx; },
    get pendingShopOpen() { return pendingShopOpen; },

    // ── State setters (renderer may mutate these directly) ──
    set pendingSkill(v)    { pendingSkill    = v; },
    set pendingThrow(v)    { pendingThrow    = v; },
    set pendingAction(v)   { pendingAction   = v; },
    set pendingMove(v)     { pendingMove     = v; },
    set activeShop(v)      { activeShop      = v; },
    set activeScene(v)     { activeScene     = v; },
    set shopTabIdx(v)      { shopTabIdx      = v; },
    set pendingShopOpen(v) { pendingShopOpen = v; },

    // ── Callback registration ──
    on,

    // ── Pure logic ──
    bfsReachable,
    findPath,

    // ── Equipamento inicial / heróis ──
    HERO_DATA,

    // ── Catálogo de itens / loja ──
    CATALOGO_ITENS,
    adicionarLog,

    // ── Network ──
    connect,
    send,
    rejoin,                  // religa à partida (queda/F5) via mensagem `rejoin`
    savedSession,            // {url, code, name} persistidos — ou null
    clearSession,            // descarta a sessão salva (ex.: sair de propósito)
    leaveSession,            // encerra a conexão sem programar reconexão

    // ── Contas / Jogos Salvos (Fase 3) ──
    loginConta, criarConta, listSavegames, createSavegame, loadSavegame, deleteSavegame, salvarPonto, carregarPonto, apagarPonto, novoCapitulo, arquivarJogo, agruparJogos, joinByCode, campaignVote, abandonMasterCampaign,
    getAccount: () => account,
    getSavegames: () => savegames,
    getCampaigns: () => campaignsCache,

    // ── Actions ──
    move,
    movePath,
    alterarAltura,
    encerrarAnimado,
    animadoAttackTargetTiles,
    animadoAttackRangeTiles,
    animadoRayTargetAt,
    animadoJaEncerrou,
    animadoSelecaoValida,
    pecaControlada,
    animadoAtual,
    animadoPendenteParaEncerrar,
    endTurn,
    desfazerMovimento,
    esperarVez,
    fichasDosServos,
    ataquesDoServo,
    habilidadesDoServo,
    habilidadeServoPedeAlvo,
    condicoesDe,
    novasCondicoesMonstros,
    chaveAvisoCondicao,
    decidirAviso,
    filaAposEsperar,
    sceneChoice,
    sceneTest,
    sceneEnd,
    sceneVisit,
    setTurnTimer,
    setVisaoCompartilhada,
    createCooperativeMarker,
    setCooperativeVisionPreference,
    heroisVisaoCompartilhada,
    planoCuraGrupoTemplo,
    setShortcut,
    shortcutActivated,
    useItem,
    useCrystalBall,
    moveUtilityBeltItem,
    itemSourceFields: _itemSourceFields,
    readItem,
    respondFireChoice,
    throwItem,
    throwItemArea,
    throwWeapon,
    useLightningLineWeapon,
    useWindLineWeapon,
    useTempestadeStaff,
    useHorizonShockWeapon,
    useThunderPulseWeapon,
    useSolarFlareWeapon,
    useRepeatingCrossbow,
    apagarChamas,
    estancarSangramento,
    escaparEstomago,
    escaparBau,
    equipFromBag,
    setAutoEquipArrows,
    quickEquipFromBag,
    unequip,
    repairItem,
    reorderBag,
    ordenarBolsa,
    alternarFavorito,
    juntarLaminas,
    mesmaPilhaLaminas,
    juntarMunicao,         // sender: junta duas pilhas de munição iguais
    mesmaPilhaMunicao,     // puro: duas pilhas de munição podem se juntar?
    maxAmmoStackFor,       // puro: limite das pilhas comuns de munição
    moveQuiverAmmo,
    equipOffhand,
    dropItem,
    transferItem,
    interagirDecor,
    takeFromDecor,
    takeAllFromDecor,
    activateDecorMechanism,
    pickupItem,
    groundItemPickable,
    cabeNoBolso,
    canPlaceItem,
    slotCategoryForItem: _slotCategoryForItem,
    offHandBlockedByTwoHanded,
    compareItemStats,
    statsDoItem,
    raridadeDoItem,
    itemVisto,
    compararEquipamento,
    isDagger,
    isOffhandWeapon,
    armaBaseId,
    setKnownSpells,
    focarHeroi,
    souAnfitriao,
    ehMeuHeroi,
    cascaDaClasse,
    selectParty,
    escolherMagiaNivel,
    senhorDasAguasCriar,
    iraRochaArdenteConfirmarChamas,
    tempestadeCiclonesMover,
    tempestadeCiclonesConfirmarPosicoes,
    chamadoInvernoCongelar,
    encerrarMagiaZona,
    encerrarPrisaoChamas,
    responderTeleporte,
    confirmarTeleporte,
    animarMortos,
    comandarAnimados,
    moverAnimado,
    moverAnimadoCaminho,
    moverPrisioneiroCaminho,
    setAtravessarAliados,
    setVelocidadeInimigos,
    continuarTurnoInimigo,
    turnoInimigo: () => _turnoInimigo,
    get velocidadeInimigos() { return _ritmoDoEstado('velocidade_inimigos', 'atual'); },
    get ritmoAutoSegundos()  { return _ritmoDoEstado('ritmo_auto_segundos', 0); },
    salvarESair,
    atacarAnimado,
    dispensarAnimado,
    tornarPermanente,
    banqueteOssos,
    alterarAlturaServo,
    usarHabilidadeAnimado,
    moverPrisioneiro,
    criarArmadilha,
    desarmarArmadilha,
    armadilhaAdjacente,

    // ── Modo Mestre Jogador (Fase A) ──
    claimRole,
    mestreSetModo,
    mestreSetAlvo,
    mestreMoverMonstroPara,
    mestreUsarHabilidade,
    mestreUsarMagia,
    mestreUsarItem,
    mestreEquiparItem,
    heroiSobMeuControle,
    heroiSobComando,
    mestrePegarItem,
    cenaMonstros,
    cenaItens, CENA_CATEGORIAS, cenaCategoriaEquipa,
    agruparMonstros,
    mestreCenaCriarMonstro,
    mestrePremioCatalogo,
    mestrePremio,
    premioItens,
    mestreRolar,
    filtrarMonstros,
    mestreDesfazerMovimento,
    mestreFila,
    filaAgrupada,
    mestreCenaRemoverMonstro,
    mestreCenaMoverMonstro,
    mestreCenaSetPv,
    mestreCenaDarItem,
    mestreCenaLargarItem,
    itemDoChaoAoAlcanceDoMonstro,
    statusTemporariosMonstro, fichaMonstroResumo, efeitosDoItem,
    mestreDesequiparItem,
    mestreAtacarMonstro,
    mestreEncerrarMonstro,
    mestreIaJoga,
    mestreSelecionarTeste,
    mestrePedirOpcoesHeroiTeste,
    mestreAdicionarHeroiTeste,
    testeIniciarCombate,
    testeBotLigar,
    testeBotRodar,
    testeBotParar,
    testeBotGrupo,
    testeMesaParar,
    linhasRelatorioBot,
    bot,
    testeEncerrarVez,
    testeEncerrarCombate,
    testeAcaoHeroi,
    mestreImplantarReforco,
    dispararFala,
    isMaster,
    isCommandController,
    canControlMonster,
    masterManualMid,
    masterManual,
    monstroDaBarraMestre,
    opcoesIa,
    masterManualMovePaths,
    masterAttackCharges,
    masterPodeAtacar,
    acoesDoMonstro,
    efeitoItemMonstroUsavel,
    venenoAlvosMonstro,
    opcoesAlturaMonstro,
    espacosMagiaMonstro,
    inventarioMonstro,
    filaIniciativaMesa,
    licaoAtual, repetirTutorial, podeRepetirTutorial, avancarPasso,

    // ── Prévia do editor (index.html?preview=1) ──
    isPreview: PREVIEW,
    injectPreviewState,
    injectPreviewStory,
    setLang,
    setMessageFilter,
    setTranslator,

    // ── Guilda dos Heróis (Fase 0) ──
    guildBuy,
    elementaisParaDispensar,
    worldTravel,
    worldAdventure,
    respondCaravanSponsorship,
    cancelWorldTravel,
    worldAdventureEncounterChoice,
    talkSceneNpc,
    scenes,
    cityPoints,
    sceneIdOfPoint,
    sceneOfPoint,
    saveWorldMapPoints,
    saveCityMapPoints,
    openRefugio,
    abrirCaderno,
    openAdventurerDiary,
    inspectMonster,
    openQuarto,
    refugioStore,
    refugioTake,
    refugioGold,
    quartoCustomize,
    guildEquip,
    usarTecnica,
    responderSorteReacao,
    responderReacaoFumaca,
    usarOportunidadeMovimento,
    responderMetamorfose,
    cancelarMetamorfose,
    tentarMetamorfosePermanente,
    guildCatalogFor,
    guildOwnedOf,
    canThrowItem,
    guildEquipOf,
    sorrateiroAtivo,
    tecnicaRestante,
    tecnicaPendente,
    tecnicasConcedidasPorItem,

    // ── Instrumentos do Bardo (Fase 1) ──
    usarInstrumento,
    instrumentoBase,
    instrumentoEquipadoDe,
    instrumentoStatsClient,
    instrumentoDisponivel,
    improvisoAlvo,          // Fase 5 (Gaita/Improviso) — sender (chamado com parênteses)
    improvisoEncoreChoice,
    votoGuardiaoChoice,
    vereditoRadianteChoice,

    pendingStory,          // Fase 4b: beat de história pendente (ou null)
    marcarStoryVista,      // Fase 4b: marca um beat como já exibido (de-dup por key)
    libertarPrisioneiro,   // Fase 3: sender (chamado com parênteses)
    setModoRefem,          // sender: Guiar/Seguir de um refém (chamado com parênteses)
    encerrarMissao,        // encerramento manual da missão (chamado com parênteses)

    // ── Saída individual pela escada ──
    voltarMasmorra,        // sender (chamado com parênteses)
    foraMasmorraDe,        // {fase, rodadas_restantes} de um player, ou null
    faseForaDe,            // 'cidade' | 'voltando' | null
    minhaFaseFora,
    estouForaDaMasmorra,
    rodadasParaVoltar,

    // ── Habilidades armadas do warrior (toggle; custo cobrado na ação) ──
    isWarriorSkillSelected,
    toggleWarriorSkill,
    getWarriorSelected,
    previsaoAtaque,
    pedirMetamorfoseCatalog,
    get metamorfoseCatalog() { return metamorfoseCatalog; },
    pedirPrevisaoAtaque,
    pedirIntencoes,
    intencoes,
    danoMedioPrevisao,
    faixaDanoPrevisao,
    contaAtaque,
    linhasResumoMissao,
    getWarriorFuriaAttacks,
    setWarriorFuriaAttacks,
    clearWarriorSelected,
    warriorComboCap,
    clericCuraTeto,
    clericMassaNivel,
    clericPurifTipos,
    clericRessurNivel,
    paladinCuraMaosDados,
    paladinCuraMaosExtra,
    paladinAtaqueSagradoDados,
    paladinAtaqueSagradoNivel,
    paladinLuzMaxAtributos,
    paladinDefensorRaio,
    paladinDefensorNivel,
    paladinDefensorSplit,
    paladinRegenRaio,
    ladinoArmadilhasDesbloqueadas,
    ladinoFurtivoNivel,
    ladinoDesarmeBonus,
    ladinoDesarmeRecupera,
    ladinoVenenoMaxHits,
    ladinoVeneno2Slots,
    venenoAlvos,
    ABAS_MERCADOR,
    abaMercadorDoItem,
    ladinoEsconderBonus,
    ladinoEsconderLivre,
    ladinoEsconderRevelaCA,
    bardoCancaoNivel,
    bardoCancaoSuprema,
    bardoProvocacaoNivel,
    bardoLendasSupremas,
    magoTecelagemCap,
    magoFortalecerMult,
    magoAprimorarBonus,
    magoEstenderBonus,
    magoReviverNivel,
    magoReviverSlotsExtra,
    magoSenhorMortePenalidade,
    magoReviverSlotCusto,
    magoReviverChance,

    // ── Decorações de masmorra ──
    decorTilesOf,
    interagirDecor,
    takeFromDecor,
    activateDecorMechanism,

    // ── Resolvers (no DOM — return data; renderer executes UI work) ──
    alturaDe,
    custoVerticalAlcance,
    faixaAlturaQueda,
    expressaoDanoQueda,
    multiplicadorQueda,
    weaponCanReachTile,
    weaponReachInfo,
    resolveAttack,
    attackTargetTiles,
    resolveTileClick,
    resolveTestHeroTileClick,
    cadaverAdjacente,
  };
})();
