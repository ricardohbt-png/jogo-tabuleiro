"use strict";
(function () {
  const WALL = 0, FLOOR = 1, DOOR = 2, CELL = 28;
  // Espelha ELEVACAO_TERRENO_MIN/MAX do server.py — validar_dungeon recusa fora
  // deste intervalo, então subir o teto aqui sem subir lá derruba o salvamento.
  const ELEVACAO_MIN = -1, ELEVACAO_MAX = 40;
  const MAX_REFENS = 12;   // espelha o teto de validar_dungeon (server.py)
  const BASE_CAT = window.EDITOR_CATALOG || { monsters: [], items: [], traps: [], venoms: [], curses: [], decorations: [], materiais: [] };
  // Itens customizados (arma/armadura/escudo/…) marcados disponibilidade.baus=true
  // entram no seletor de baús/recompensas ao lado dos itens base. Forma mínima
  // genérica (id/name/emoji/item_type) — o seletor só usa id/name/emoji.
  const customBaus = (window.EDITOR_CUSTOM_ITEMS || [])
    .filter(function (i) { return i && i.disponibilidade && i.disponibilidade.baus; })
    .map(function (i) { return { id: i.id, name: i.name, emoji: i.emoji, item_type: i.item_type, custom: true }; });
  const CAT = Object.assign({}, BASE_CAT, {
    monsters: (BASE_CAT.monsters || []).concat(window.EDITOR_CUSTOM_MONSTERS || []),
    items: (BASE_CAT.items || []).concat(customBaus),
  });
  // Compatibilidade com uma cópia antiga do editor_catalog.js em cache: a
  // Fonte de parede continua aparecendo na lista mesmo antes de o navegador
  // recarregar o catálogo gerado pelo servidor.
  if (!(CAT.decorations || []).some(d => d && d.type === "fonte_de_parede")) {
    CAT.decorations = (CAT.decorations || []).concat({
      type: "fonte_de_parede", nome: nomeCat("decor", "fonte_de_parede", "fonte_de_parede"), emoji: "⛲",
      size: [1, 1], gira: true, alto: true, pisavel: false,
      loot_capaz: false, special: null, image: "fonte_de_parede.png",
    });
  }
  if (!(CAT.decorations || []).some(d => d && d.type === "armadura")) {
    CAT.decorations = (CAT.decorations || []).concat({
      type: "armadura", nome: nomeCat("decor", "armadura", "armadura"), emoji: "🛡️",
      size: [1, 1], gira: true, alto: true, pisavel: false,
      loot_capaz: false, special: null, image: "armadura.png",
    });
  }
  // Compatibilidade com uma cópia antiga do catálogo: a Chama Viva precisa
  // continuar disponível nas decorações de chão mesmo antes do recarregamento.
  if (!(CAT.decorations || []).some(d => d && d.type === "chama_viva")) {
    CAT.decorations = (CAT.decorations || []).concat({
      type: "chama_viva", nome: nomeCat("decor", "chama_viva", "chama_viva"), emoji: "🔥",
      size: [1, 1], gira: false, alto: false, pisavel: true,
      loot_capaz: false, special: "living_flame", image: null,
    });
  }
  if (!(CAT.decorations || []).some(d => d && d.type === "placa")) {
    CAT.decorations = (CAT.decorations || []).concat({
      type: "placa", nome: nomeCat("decor", "placa", "placa"), emoji: "🪧",
      size: [1, 1], gira: false, alto: false, pisavel: true,
      loot_capaz: false, special: "plaque", image: null,
    });
  }
  if (!(CAT.decorations || []).some(d => d && d.type === "poco_balde")) {
    CAT.decorations = (CAT.decorations || []).concat({
      type: "poco_balde", nome: nomeCat("decor", "poco_balde", "Poço com balde"), emoji: "🪣",
      size: [2, 2], gira: false, alto: true, pisavel: false,
      loot_capaz: false, special: "fountain", charges: 10, image: "poco_balde.png",
    });
  }
  if (!(CAT.decorations || []).some(d => d && d.type === "tocha_parede")) {
    CAT.decorations = (CAT.decorations || []).concat({
      type: "tocha_parede", nome: nomeCat("decor", "tocha_parede", "Tocha de parede"), emoji: "🔥",
      size: [1, 1], gira: true, alto: false, pisavel: true,
      loot_capaz: false, special: "wall", image: "tocha_parede.png",
    });
  }
  if (!(CAT.decorations || []).some(d => d && d.type === "braseiro_parede")) {
    CAT.decorations = (CAT.decorations || []).concat({
      type: "braseiro_parede", nome: nomeCat("decor", "braseiro_parede", "Braseiro de parede"), emoji: "🔥",
      size: [1, 1], gira: true, alto: false, pisavel: true,
      loot_capaz: false, special: "wall", image: "braseiro_parede.png",
    });
  }
  if (!(CAT.decorations || []).some(d => d && d.type === "pira_chamas")) {
    CAT.decorations = (CAT.decorations || []).concat({
      type: "pira_chamas", nome: nomeCat("decor", "pira_chamas", "Pira de chamas"), emoji: "🔥",
      size: [1, 1], gira: true, alto: true, pisavel: false,
      loot_capaz: false, special: null, image: "pira_chamas.png",
    });
  }
  if (!(CAT.decorations || []).some(d => d && d.type === "vitral_templo")) {
    CAT.decorations = (CAT.decorations || []).concat({
      type: "vitral_templo", nome: nomeCat("decor", "vitral_templo", "Vitral de templo"), emoji: "🪟",
      size: [1, 1], gira: true, alto: false, pisavel: true,
      loot_capaz: false, special: "wall", image: "vitral_templo.png",
    });
  }
  if (!(CAT.decorations || []).some(d => d && d.type === "gruta_parede")) {
    CAT.decorations = (CAT.decorations || []).concat({
      type: "gruta_parede", nome: nomeCat("decor", "gruta_parede", "Gruta na parede"), emoji: "🪨",
      size: [1, 1], gira: true, alto: false, pisavel: true,
      loot_capaz: false, special: "wall", image: "gruta_parede.png",
    });
  }
  if (!(CAT.decorations || []).some(d => d && d.type === "gargula_pedra")) {
    CAT.decorations = (CAT.decorations || []).concat({
      type: "gargula_pedra", nome: nomeCat("decor", "gargula_pedra", "Gárgula de pedra"), emoji: "👹",
      size: [1, 1], gira: true, alto: false, pisavel: true,
      loot_capaz: false, special: "wall", image: "gargula_pedra.png",
    });
  }
  if (!(CAT.decorations || []).some(d => d && d.type === "sino_ritualistico")) {
    CAT.decorations = (CAT.decorations || []).concat({
      type: "sino_ritualistico", nome: nomeCat("decor", "sino_ritualistico", "Sino ritualístico"), emoji: "🔔",
      size: [1, 1], gira: true, alto: false, pisavel: false,
      loot_capaz: false, special: null, image: "sino_ritualistico.png",
    });
  }
  if (!(CAT.decorations || []).some(d => d && d.type === "sino_anuncio")) {
    CAT.decorations = (CAT.decorations || []).concat({
      type: "sino_anuncio", nome: nomeCat("decor", "sino_anuncio", "Sino de anúncio"), emoji: "🔔",
      size: [1, 1], gira: true, alto: true, pisavel: false,
      loot_capaz: false, special: null, image: "sino_anuncio.png",
    });
  }
  if (!(CAT.decorations || []).some(d => d && d.type === "igreja_corvin")) {
    CAT.decorations = (CAT.decorations || []).concat({
      type: "igreja_corvin", nome: nomeCat("decor", "igreja_corvin", "Igreja de Corvin"), emoji: "⛪",
      size: [3, 3], gira: true, alto: true, pisavel: false,
      loot_capaz: false, special: null, image: "igreja_corvin.png",
    });
  }
  if (!(CAT.decorations || []).some(d => d && d.type === "quartel_medieval")) {
    CAT.decorations = (CAT.decorations || []).concat({
      type: "quartel_medieval", nome: nomeCat("decor", "quartel_medieval", "Quartel medieval"), emoji: "🏰",
      size: [3, 3], gira: true, alto: true, pisavel: false,
      loot_capaz: false, special: null, image: "quartel_medieval.png",
    });
  }
  if (!(CAT.decorations || []).some(d => d && d.type === "torre_alva_e_luz")) {
    CAT.decorations = (CAT.decorations || []).concat({
      type: "torre_alva_e_luz", nome: nomeCat("decor", "torre_alva_e_luz", "Torre de Alva e Luz"), emoji: "🗼",
      size: [2, 2], gira: true, alto: true, pisavel: false,
      loot_capaz: false, special: null, image: "torre_alva_e_luz.png",
    });
  }
  if (!(CAT.decorations || []).some(d => d && d.type === "estatua_divindade")) {
    CAT.decorations = (CAT.decorations || []).concat({
      type: "estatua_divindade", nome: nomeCat("decor", "estatua_divindade", "Estátua de divindade"), emoji: "🛐",
      size: [1, 1], gira: true, alto: true, pisavel: false,
      loot_capaz: false, special: null, image: "estatua_divindade.png",
    });
  }
  if (!(CAT.decorations || []).some(d => d && d.type === "monte_ossos")) {
    CAT.decorations = (CAT.decorations || []).concat({
      type: "monte_ossos", nome: nomeCat("decor", "monte_ossos", "Monte de ossos"), emoji: "🦴",
      size: [1, 1], gira: true, alto: false, pisavel: true,
      loot_capaz: false, special: null, image: "monte_ossos.png",
    });
  }
  if (!(CAT.decorations || []).some(d => d && d.type === "monte_feno")) {
    CAT.decorations = (CAT.decorations || []).concat({
      type: "monte_feno", nome: nomeCat("decor", "monte_feno", "Monte de feno"), emoji: "🌾",
      size: [1, 1], gira: true, alto: false, pisavel: false,
      loot_capaz: false, special: null, image: null,
    });
  }
  if (!(CAT.decorations || []).some(d => d && d.type === "chao_palha")) {
    CAT.decorations = (CAT.decorations || []).concat({
      type: "chao_palha", nome: nomeCat("decor", "chao_palha", "Chão de Palha"), emoji: "🌾",
      size: [1, 1], gira: false, alto: false, pisavel: true,
      loot_capaz: false, special: null, image: "chao_palha.png",
    });
  }
  if (!(CAT.decorations || []).some(d => d && d.type === "caldeirao")) {
    CAT.decorations = (CAT.decorations || []).concat({
      type: "caldeirao", nome: nomeCat("decor", "caldeirao", "Caldeirão"), emoji: "⚗️",
      size: [1, 1], gira: true, alto: false, pisavel: false,
      loot_capaz: false, special: null, image: null,
    });
  }
  if (!(CAT.decorations || []).some(d => d && d.type === "bola_corrente")) {
    CAT.decorations = (CAT.decorations || []).concat({
      type: "bola_corrente", nome: nomeCat("decor", "bola_corrente", "Bola de ferro com corrente"), emoji: "⛓️",
      size: [1, 1], gira: true, alto: false, pisavel: false,
      loot_capaz: false, special: null, image: "bola_corrente.png",
    });
  }
  if (!(CAT.decorations || []).some(d => d && d.type === "grilhoes_parede")) {
    CAT.decorations = (CAT.decorations || []).concat({
      type: "grilhoes_parede", nome: nomeCat("decor", "grilhoes_parede", "Grilhões de parede"), emoji: "⛓️",
      size: [1, 1], gira: true, alto: false, pisavel: true,
      loot_capaz: false, special: "wall", image: "grilhoes_parede.png",
    });
  }
  if (!(CAT.decorations || []).some(d => d && d.type === "espelho_dourado")) {
    CAT.decorations = (CAT.decorations || []).concat({
      type: "espelho_dourado", nome: nomeCat("decor", "espelho_dourado", "Espelho dourado"), emoji: "🪞",
      size: [1, 1], gira: true, alto: false, pisavel: true,
      loot_capaz: false, special: "wall", image: "espelho_dourado.png",
    });
  }
  if (!(CAT.decorations || []).some(d => d && d.type === "sofa_luxo")) {
    CAT.decorations = (CAT.decorations || []).concat({
      type: "sofa_luxo", nome: nomeCat("decor", "sofa_luxo", "Sofá de luxo"), emoji: "🛋️",
      size: [1, 2], gira: true, alto: true, pisavel: false,
      loot_capaz: false, special: null, image: "sofa_luxo.png",
    });
  }
  if (!(CAT.decorations || []).some(d => d && d.type === "poltrona_luxo")) {
    CAT.decorations = (CAT.decorations || []).concat({
      type: "poltrona_luxo", nome: nomeCat("decor", "poltrona_luxo", "Poltrona estofada"), emoji: "🪑",
      size: [1, 2], gira: true, alto: true, pisavel: false,
      loot_capaz: false, special: null, image: "poltrona_luxo.png",
    });
  }
  if (!(CAT.decorations || []).some(d => d && d.type === "poste_iluminacao")) {
    CAT.decorations = (CAT.decorations || []).concat({
      type: "poste_iluminacao", nome: nomeCat("decor", "poste_iluminacao", "Poste de iluminação"), emoji: "🏮",
      size: [1, 1], gira: true, alto: true, pisavel: false,
      loot_capaz: false, special: null, image: "poste_iluminacao.png",
    });
  }
  if (!(CAT.decorations || []).some(d => d && d.type === "banca_flores")) {
    CAT.decorations = (CAT.decorations || []).concat({
      type: "banca_flores", nome: nomeCat("decor", "banca_flores", "Banca de flores"), emoji: "💐",
      size: [1, 1], gira: true, alto: true, pisavel: false,
      loot_capaz: false, special: null, image: "banca_flores.png",
    });
  }
  if (!(CAT.decorations || []).some(d => d && d.type === "carrinho_entregas")) {
    CAT.decorations = (CAT.decorations || []).concat({
      type: "carrinho_entregas", nome: nomeCat("decor", "carrinho_entregas", "Carrinho de entregas"), emoji: "🛒",
      size: [1, 2], gira: true, alto: true, pisavel: false,
      loot_capaz: false, special: null, image: "carrinho_entregas.png",
    });
  }
  if (!(CAT.decorations || []).some(d => d && d.type === "tronco_musgo")) {
    CAT.decorations = (CAT.decorations || []).concat({
      type: "tronco_musgo", nome: nomeCat("decor", "tronco_musgo", "Tronco caído com musgo"), emoji: "🪵",
      size: [2, 1], gira: true, alto: false, pisavel: false,
      loot_capaz: false, special: null, image: "tronco_musgo.png",
    });
  }
  if (!(CAT.decorations || []).some(d => d && d.type === "moita_espinhosa")) {
    CAT.decorations = (CAT.decorations || []).concat({
      type: "moita_espinhosa", nome: nomeCat("decor", "moita_espinhosa", "Moita espinhosa"), emoji: "🌵",
      size: [1, 1], gira: true, alto: false, pisavel: true,
      loot_capaz: false, special: null, image: "moita_espinhosa.png",
    });
  }
  if (!(CAT.decorations || []).some(d => d && d.type === "capim_alto")) {
    CAT.decorations = (CAT.decorations || []).concat({
      type: "capim_alto", nome: nomeCat("decor", "capim_alto", "Capim alto"), emoji: "🌾",
      size: [1, 1], gira: true, alto: false, pisavel: true,
      loot_capaz: false, special: null, image: "capim_alto.png",
    });
  }
  if (!(CAT.decorations || []).some(d => d && d.type === "capim_seco")) {
    CAT.decorations = (CAT.decorations || []).concat({
      type: "capim_seco", nome: nomeCat("decor", "capim_seco", "Capim seco"), emoji: "🌾",
      size: [1, 1], gira: true, alto: false, pisavel: true,
      loot_capaz: false, special: null, image: "capim_seco.png",
    });
  }
  if (!(CAT.decorations || []).some(d => d && d.type === "tronco_podre_fungos")) {
    CAT.decorations = (CAT.decorations || []).concat({
      type: "tronco_podre_fungos", nome: nomeCat("decor", "tronco_podre_fungos", "Tronco podre com fungos"), emoji: "🍄",
      size: [2, 1], gira: true, alto: false, pisavel: false,
      loot_capaz: false, special: null, image: "tronco_podre_fungos.png",
    });
  }
  if (!(CAT.decorations || []).some(d => d && d.type === "tocos_alagados")) {
    CAT.decorations = (CAT.decorations || []).concat({
      type: "tocos_alagados", nome: nomeCat("decor", "tocos_alagados", "Tocos alagados"), emoji: "🌳",
      size: [1, 1], gira: true, alto: false, pisavel: false,
      loot_capaz: false, special: null, image: "tocos_alagados.png",
    });
  }
  if (!(CAT.decorations || []).some(d => d && d.type === "juncos")) {
    CAT.decorations = (CAT.decorations || []).concat({
      type: "juncos", nome: nomeCat("decor", "juncos", "Juncos"), emoji: "🌾",
      size: [1, 1], gira: true, alto: false, pisavel: true,
      loot_capaz: false, special: null, image: "juncos.png",
    });
  }
  if (!(CAT.decorations || []).some(d => d && d.type === "raizes_torcidas")) {
    CAT.decorations = (CAT.decorations || []).concat({
      type: "raizes_torcidas", nome: nomeCat("decor", "raizes_torcidas", "Raízes retorcidas"), emoji: "🌱",
      size: [2, 1], gira: true, alto: false, pisavel: false,
      loot_capaz: false, special: null, image: "raizes_torcidas.png",
    });
  }
  if (!(CAT.decorations || []).some(d => d && d.type === "estalactites_estalagmites")) {
    CAT.decorations = (CAT.decorations || []).concat({
      type: "estalactites_estalagmites", nome: nomeCat("decor", "estalactites_estalagmites", "Estalactites e estalagmites"), emoji: "🪨",
      size: [1, 1], gira: true, alto: true, pisavel: false,
      loot_capaz: false, special: null, image: "estalactites_estalagmites.png",
    });
  }
  if (!(CAT.decorations || []).some(d => d && d.type === "fenda_fumegante")) {
    CAT.decorations = (CAT.decorations || []).concat({
      type: "fenda_fumegante", nome: nomeCat("decor", "fenda_fumegante", "Fenda fumegante"), emoji: "♨️",
      size: [1, 1], gira: true, alto: false, pisavel: true,
      loot_capaz: false, special: null, image: "fenda_fumegante.png",
    });
  }
  if (!(CAT.decorations || []).some(d => d && d.type === "cacto_deserto")) {
    CAT.decorations = (CAT.decorations || []).concat({
      type: "cacto_deserto", nome: nomeCat("decor", "cacto_deserto", "Cacto do deserto"), emoji: "🌵",
      size: [1, 1], gira: true, alto: true, pisavel: false,
      loot_capaz: false, special: null, image: "cacto_deserto.png",
    });
  }
  if (!(CAT.decorations || []).some(d => d && d.type === "ossos_semi_enterrados")) {
    CAT.decorations = (CAT.decorations || []).concat({
      type: "ossos_semi_enterrados", nome: nomeCat("decor", "ossos_semi_enterrados", "Ossos semienterrados"), emoji: "🦴",
      size: [1, 1], gira: true, alto: false, pisavel: true,
      loot_capaz: false, special: null, image: "ossos_semi_enterrados.png",
    });
  }
  if (!(CAT.decorations || []).some(d => d && d.type === "arbusto_seco")) {
    CAT.decorations = (CAT.decorations || []).concat({
      type: "arbusto_seco", nome: nomeCat("decor", "arbusto_seco", "Arbusto seco"), emoji: "🌿",
      size: [1, 1], gira: true, alto: false, pisavel: false,
      loot_capaz: false, special: null, image: "arbusto_seco.png",
    });
  }
  if (!(CAT.decorations || []).some(d => d && d.type === "capim_amarelado")) {
    CAT.decorations = (CAT.decorations || []).concat({
      type: "capim_amarelado", nome: nomeCat("decor", "capim_amarelado", "Capim amarelado"), emoji: "🌾",
      size: [1, 1], gira: true, alto: false, pisavel: true,
      loot_capaz: false, special: null, image: "capim_amarelado.png",
    });
  }
  if (!(CAT.decorations || []).some(d => d && d.type === "estatua_soterrada")) {
    CAT.decorations = (CAT.decorations || []).concat({
      type: "estatua_soterrada", nome: nomeCat("decor", "estatua_soterrada", "Estátua soterrada"), emoji: "🗿",
      size: [1, 1], gira: true, alto: false, pisavel: false,
      loot_capaz: false, special: null, image: "estatua_soterrada.png",
    });
  }
  if (!(CAT.decorations || []).some(d => d && d.type === "rochas_rachadas")) {
    CAT.decorations = (CAT.decorations || []).concat({
      type: "rochas_rachadas", nome: nomeCat("decor", "rochas_rachadas", "Rochas rachadas"), emoji: "🪨",
      size: [1, 1], gira: true, alto: false, pisavel: true,
      loot_capaz: false, special: null, image: "rochas_rachadas.png",
    });
  }
  if (!(CAT.decorations || []).some(d => d && d.type === "rocha_grande")) {
    CAT.decorations = (CAT.decorations || []).concat({
      type: "rocha_grande", nome: nomeCat("decor", "rocha_grande", "Rocha grande"), emoji: "🪨",
      size: [2, 2], gira: true, alto: true, pisavel: false,
      loot_capaz: false, special: null, image: "rocha_grande.png",
    });
  }
  if (!(CAT.decorations || []).some(d => d && d.type === "ninho_abutres")) {
    CAT.decorations = (CAT.decorations || []).concat({
      type: "ninho_abutres", nome: nomeCat("decor", "ninho_abutres", "Ninho de abutres"), emoji: "🪶",
      size: [1, 1], gira: true, alto: false, pisavel: true,
      loot_capaz: false, special: null, image: "ninho_abutres.png",
    });
  }
  if (!(CAT.decorations || []).some(d => d && d.type === "arco_pedra_deserto")) {
    CAT.decorations = (CAT.decorations || []).concat({
      type: "arco_pedra_deserto", nome: nomeCat("decor", "arco_pedra_deserto", "Arco de pedra do deserto"), emoji: "⛰️",
      size: [3, 3], gira: true, alto: true, pisavel: true,
      loot_capaz: false, special: null, image: "arco_pedra_deserto.png",
    });
  }
  if (!(CAT.decorations || []).some(d => d && d.type === "pedra_sacrificio")) {
    CAT.decorations = (CAT.decorations || []).concat({
      type: "pedra_sacrificio", nome: nomeCat("decor", "pedra_sacrificio", "Pedra de sacrifício"), emoji: "🪨",
      size: [2, 2], gira: true, alto: true, pisavel: false,
      loot_capaz: false, special: null, image: "pedra_sacrificio.png",
    });
  }
  if (!(CAT.decorations || []).some(d => d && d.type === "oasis_pequeno")) {
    CAT.decorations = (CAT.decorations || []).concat({
      type: "oasis_pequeno", nome: nomeCat("decor", "oasis_pequeno", "Oásis pequeno"), emoji: "🏝️",
      size: [4, 4], gira: true, alto: true, pisavel: false,
      loot_capaz: false, special: null, image: "oasis_pequeno.png",
    });
  }
  if (!(CAT.decorations || []).some(d => d && d.type === "acampamento_abandonado")) {
    CAT.decorations = (CAT.decorations || []).concat({
      type: "acampamento_abandonado", nome: nomeCat("decor", "acampamento_abandonado", "Acampamento abandonado"), emoji: "⛺",
      size: [2, 2], gira: true, alto: true, pisavel: false,
      loot_capaz: true, special: null, image: "acampamento_abandonado.png",
    });
  }
  if (!(CAT.decorations || []).some(d => d && d.type === "ruinas_pedra")) {
    CAT.decorations = (CAT.decorations || []).concat({
      type: "ruinas_pedra", nome: nomeCat("decor", "ruinas_pedra", "Ruínas de pedra"), emoji: "🏛️",
      size: [2, 2], gira: true, alto: true, pisavel: false,
      loot_capaz: false, special: null, image: "ruinas_pedra.png",
    });
  }
  if (!(CAT.decorations || []).some(d => d && d.type === "esqueleto_tiranossauro")) {
    CAT.decorations = (CAT.decorations || []).concat({
      type: "esqueleto_tiranossauro", nome: nomeCat("decor", "esqueleto_tiranossauro", "Esqueleto de tiranossauro"), emoji: "🦴",
      size: [4, 2], gira: true, alto: false, pisavel: false,
      loot_capaz: false, special: null, image: "esqueleto_tiranossauro.png",
    });
  }
  if (!(CAT.decorations || []).some(d => d && d.type === "choupana_palha_escura")) {
    CAT.decorations = (CAT.decorations || []).concat({
      type: "choupana_palha_escura", nome: nomeCat("decor", "choupana_palha_escura", "Choupana de palha escura"), emoji: "🛖",
      size: [3, 3], gira: true, alto: true, pisavel: false,
      loot_capaz: false, special: null, image: "choupana_palha_escura.png",
    });
  }
  if (!(CAT.decorations || []).some(d => d && d.type === "cabana_palha_velha")) {
    CAT.decorations = (CAT.decorations || []).concat({
      type: "cabana_palha_velha", nome: nomeCat("decor", "cabana_palha_velha", "Cabana de palha velha"), emoji: "🛖",
      size: [3, 3], gira: true, alto: true, pisavel: false,
      loot_capaz: false, special: null, image: "cabana_palha_velha.png",
    });
  }
  const MAT = (CAT.materiais || []);
  // Descrição de catálogo traduzida pelo id (cat.<família>.<id>.desc); sem chave
  // (conteúdo do autor) fica o texto original.
  function descCat(familia, id, padrao) {
    const k = "cat." + familia + "." + id + ".desc";
    return window.I18N && window.I18N.tem(k) ? t(k) : padrao;
  }
  function nomeMaterial(m) { const k = "ui.editor.material." + m.id; return window.I18N && window.I18N.tem(k) ? t(k) : m.nome; }
  const matMeta = (id) => MAT.find(m => m.id === id) || null;
  const WALL_MATERIALS = MAT.filter(m => m && m.categoria === "parede");
  const WALL_MATERIAL_IDS = new Set(WALL_MATERIALS.map(m => m.id));
  function secretPassageAt(x, y) {
    return S.secretPassages.find(p => p.pos[0] === x && p.pos[1] === y) || null;
  }
  function wallMaterialAt(x, y) {
    const passage = secretPassageAt(x, y);
    return (passage && WALL_MATERIAL_IDS.has(passage.wall_material))
      ? passage.wall_material : S.materiais[x + "," + y];
  }
  // Default por categoria: pintar o default limpa a casa (mantém JSON esparso e
  // serve de borracha de material). Espelha MATERIAIS_*_DEFAULT do servidor.
  const MAT_DEFAULT = { piso: "pedra_cinza", parede: "pedra_normal" };
  const FLOOR_STONE_ROAD = "__floor_decor:caminho_pedras_terra";
  const FLOOR_STONE_ROAD_TYPE = "caminho_pedras_terra";
  const ROAD_CONNECTIONS = [[0, -1, 1], [1, 0, 2], [0, 1, 4], [-1, 0, 8]];
  const ROAD_FACING_BY_TURN = [[0, 1], [1, 0], [0, -1], [-1, 0]];
  const HERO_SPAWN_META = [
    { id: "warrior", emoji: "⚔️", mark: "G" },
    { id: "mage", emoji: "🔮", mark: "M" },
    { id: "rogue", emoji: "🗡️", mark: "L" },
    { id: "cleric", emoji: "✚", mark: "C" },
    { id: "bard", emoji: "🎻", mark: "B" },
    { id: "paladin", emoji: "🛡️", mark: "P" },
  ];
  // Tutorial: verbos que uma tarefa de lição pode cobrar. Espelha
  // LICAO_VERBOS no server.py — mudar um exige mudar o outro.
  const LICAO_VERBOS = [
    { v: "mover_ate" },
    { v: "abrir_porta" },
    { v: "atacar" },
    { v: "matar" },
    { v: "pegar_item" },
    { v: "equipar" },
    { v: "encerrar_turno" },
    { v: "usar_item" },
    { v: "usar_magia" },
    { v: "usar_habilidade" },
    { v: "usar_tecnica" },
    { v: "usar_instrumento" },
    { v: "arremessar_item" },
    { v: "desarmar_armadilha" },
    ...["libertar_refem", "proteger", "regenerar", "ataque_extra", "manter_cancao", "encerrar_cancao", "comandar_servo", "guiar_refem", "configurar_atalho", "explodir_gas", "incendiar_piche", "inspecionar_monstro"].map(v => ({v})),
  ];
  const LICAO_VERBOS_CASA = new Set(["mover_ate", "abrir_porta", "guiar_refem"]);
  const heroSpawnMeta = (id) => HERO_SPAWN_META.find(h => h.id === id) || { id, emoji: "⚔️", mark: "H" };

  const S = {
    meta: { schema_version: 1, id: "nova_masmorra", name: t("ui.editor.masmorra.nome_padrao"), ambiente: "masmorra", saida_permitida: true, marcador_entrada: "escada" },
    grid: { w: 16, h: 12 },
    tiles: [],
    rooms: [], nextRoomId: 0,
    startMode: "entrance", entrance: null, heroSpawns: [], exit: null, prisoners: [],
    heroSpawnClass: "warrior",
    monsters: [], routes: [], routeExits: [], nextRouteExitId: 0, nextRouteId: 0,
    chests: [], traps: [], decorations: [], secretPassages: [], doorConditions: {}, falas: [], nextDecorId: 0, nextTrapId: 0, nextPassageId: 0, nextFalaId: 0,
    routeExitRouteId: "",
    masterReinforcements: [],
    relogio: null,
    expectedParty: { heroes: 4, level: 1 },
    tesouro: null,          // receita do tesouro sorteado (null = desligado)
    armadilhas: null,       // receita das armadilhas sorteadas (null = desligado)
    objectives: { primary: { type: "kill_all" }, secondary: [], steps: [] },
    tool: "wall", sel: null,
    trapType: ((CAT.traps.find(tr => !tr.apenas_objeto) || CAT.traps[0]) || {}).tipo || "fosso_estacas",
    teleportExitPick: null,      // referência da armadilha aguardando clique no mapa
    decorType: (CAT.decorations[0] || {}).type || "cama",
    decorFacing: [0, 1],
    pontes: [],
    nextPonteId: 0,
    ponteLargura: 1,
    ponteMaterial: "madeira",
    ponteDrag: null,
    portaoLargura: 1,
    portaoDirecao: "horizontal",
    materiais: {},                 // {"x,y": id}
    elevacoes: {},                 // {"x,y": nível visual (-1..40)}
    alturasParede: {},             // {"x,y": nível manual da parede (0..40); ausente = automático}
    transicaoAltura: "rampa",      // transição visual entre níveis diferentes
    elevacaoValor: 1,              // nível aplicado pela ferramenta de altura
    doorRotations: {},              // {"x,y": giros de 90° relativos à orientação da parede}
    doorStyles: {},                 // {"x,y": "portao_levadico"}, keyed by group anchor
    portcullisGroups: {},           // {"anchorX,anchorY": [[x,y], ...]}
    matFloor: "pedra_cinza",       // material atual da ferramenta "chão"
    stoneRoadWidth: 1,
    matWall: "pedra_normal",       // material atual da ferramenta "parede"
    matFill: false,                // false = pincel; true = balde (preenchimento)
  };
  // Área de transferência exclusiva de objetos decorativos. Guarda uma cópia
  // profunda para que loot, escala, imagem e demais ajustes nunca sejam
  // compartilhados acidentalmente com o objeto de origem.
  let decorClipboard = null;
  // O pincel só é ativado explicitamente: copiar (Ctrl+C) continua servindo
  // para colar uma peça isolada sem transformar todo clique em preenchimento.
  let decorBrushActive = false;
  let decorAreaPaint = null;
  let elevationAreaPaint = null;
  let gradeEsgotoDrag = null;
  let lastPointerCell = null;
  let regionSelection = null, regionClipboard = null;
  let regionDrag = null, regionMoveDrag = null;
  let portcullisSpanPick = false, portcullisSpanDrag = null, portcullisSpanMessage = "", portcullisSpanSource = null;

  function initGrid(w, h) {
    S.grid = { w, h };
    S.tiles = [];
    S.doorRotations = {};
    S.doorStyles = {};
    S.portcullisGroups = {};
    portcullisSpanPick = false; portcullisSpanDrag = null; portcullisSpanMessage = ""; portcullisSpanSource = null;
    S.elevacoes = {};
    S.alturasParede = {};
    for (let y = 0; y < h; y++) S.tiles.push(new Array(w).fill(WALL));
  }

  function decorMeta(type) { return CAT.decorations.find(d => d.type === type) || null; }
  function decorEffSize(type, facing) {
    const m = decorMeta(type); if (!m) return [1, 1];
    const [w, h] = m.size;
    return (facing && facing[0] !== 0) ? [h, w] : [w, h];
  }
  function decorTilesAt(type, ax, ay, facing) {
    const [ew, eh] = decorEffSize(type, facing);
    const out = [];
    for (let i = 0; i < ew; i++) for (let j = 0; j < eh; j++) out.push([ax + i, ay + j]);
    return out;
  }
  // Tamanho "natural" (pré-facing) de uma decoração: usa o override por-objeto
  // d.size se presente, senão o tamanho do catálogo do tipo.
  function decorBaseSize(d) {
    if (d && Array.isArray(d.size) && d.size.length === 2) return [d.size[0], d.size[1]];
    const m = decorMeta(d && d.type ? d.type : d);
    return m ? m.size.slice() : [1, 1];
  }
  // Tamanho efetivo (já com a troca por facing) de uma decoração específica.
  function decorEffSizeOf(d) {
    const [w, h] = decorBaseSize(d);
    return (d.facing && d.facing[0] !== 0) ? [h, w] : [w, h];
  }
  // Casas ocupadas a partir de pos/size(natural)/facing explícitos.
  function tilesFor(pos, size, facing) {
    const [w, h] = size;
    const [ew, eh] = (facing && facing[0] !== 0) ? [h, w] : [w, h];
    const out = [];
    for (let i = 0; i < ew; i++) for (let j = 0; j < eh; j++) out.push([pos[0] + i, pos[1] + j]);
    return out;
  }
  function monsterMeta(monsterOrType) {
    const type = typeof monsterOrType === "string" ? monsterOrType : monsterOrType && monsterOrType.type;
    return CAT.monsters.find(m => m.type === type) || null;
  }
  function monsterFlightMeta(monsterOrType) {
    const meta = monsterMeta(monsterOrType);
    return meta && (meta.voo || (meta.special_abilities || []).some(a => a && a.id === "voo")) ? meta : null;
  }
  function monsterCanFly(monsterOrType) {
    const meta = monsterFlightMeta(monsterOrType);
    return !!(meta || (monsterOrType && typeof monsterOrType !== "string" && monsterOrType.voo));
  }
  function altitudeClamp(value, fallback) {
    const n = Number(value);
    const base = Number.isFinite(n) ? Math.trunc(n) : fallback;
    return Math.max(0, Math.min(10, base));
  }
  function monsterSize(monster) {
    const meta = monsterMeta(monster);
    const raw = monster && Array.isArray(monster.size) ? monster.size : meta && meta.size;
    const w = Math.max(1, Math.min(4, Number(raw && raw[0]) || 1));
    const h = Math.max(1, Math.min(4, Number(raw && raw[1]) || 1));
    return [w, h];
  }
  function monsterOriented(monster) {
    const meta = monsterMeta(monster);
    return !!(monster && monster.oriented != null ? monster.oriented : meta && meta.oriented);
  }
  function monsterTiles(monster, pos) {
    const p = pos || (monster && monster.pos) || [0, 0];
    const size = monsterSize(monster);
    if (monsterOriented(monster)) {
      const f = monster.facing || [0, 1];
      const [w, h] = size;
      const [width, length] = h === 1 ? [1, w] : [w, h];
      const [px, py] = [-f[1], f[0]], out = [];
      // A âncora é a fileira frontal; o corpo cresce para trás, como no jogo.
      for (let depth = 0; depth < length; depth++) {
        for (let lane = 0; lane < width; lane++) {
          out.push([p[0] - f[0] * depth + px * lane,
                    p[1] - f[1] * depth + py * lane]);
        }
      }
      return out;
    }
    return tilesFor(p, size, null);
  }
  function monsterImageName(monster) {
    const meta = monsterMeta(monster);
    return (monster && monster.image) || (meta && meta.image) || (monster && monster.type) || "";
  }
  function decorTiles(d) {
    const [ew, eh] = decorEffSizeOf(d);
    const out = [];
    for (let i = 0; i < ew; i++) for (let j = 0; j < eh; j++) out.push([d.pos[0] + i, d.pos[1] + j]);
    return out;
  }

  function rotateRoadMask(mask, turns) {
    for (let i = 0; i < turns; i++) mask = ((mask << 1) & 15) | ((mask >> 3) & 1);
    return mask;
  }
  function _refreshStoneRoadConnections() {
    const roads = S.decorations.filter(d => d.type === FLOOR_STONE_ROAD_TYPE);
    if (!roads.length) return;
    const occupied = new Set(roads.map(d => d.pos[0] + "," + d.pos[1]));
    for (const d of roads) {
      const [x, y] = d.pos;
      let mask = 0;
      for (const [dx, dy, bit] of ROAD_CONNECTIONS)
        if (occupied.has((x + dx) + "," + (y + dy))) mask |= bit;
      const degree = ((mask & 1) ? 1 : 0) + ((mask & 2) ? 1 : 0)
        + ((mask & 4) ? 1 : 0) + ((mask & 8) ? 1 : 0);
      let image = "caminho_pedras_terra.png", canonical = 5;
      if (degree === 0) { image = "caminho_pedras_terra_isolado.png"; canonical = 0; }
      else if (degree === 1) { image = "caminho_pedras_terra_ponta.png"; canonical = 1; }
      else if (degree === 2 && mask !== 5 && mask !== 10) { image = "caminho_pedras_terra_curva.png"; canonical = 3; }
      else if (degree === 3) { image = "caminho_pedras_terra_t.png"; canonical = 11; }
      else if (degree === 4) { image = "caminho_pedras_terra_cruzamento.png"; canonical = 15; }
      let turns = 0;
      while (turns < 4 && rotateRoadMask(canonical, turns) !== mask) turns++;
      d.image = image;
      d.facing = ROAD_FACING_BY_TURN[turns % 4].slice();
    }
  }

  function rotateFacing(f) {
    // A sequência acompanha facingAngle2D: cada passo equivale a ctx.rotate(+90°),
    // isto é, um giro visual HORÁRIO no canvas.
    const order = [[0, 1], [1, 0], [0, -1], [-1, 0]];
    const i = order.findIndex(o => o[0] === f[0] && o[1] === f[1]);
    return order[(i < 0 ? 0 : i + 1) % 4];
  }
  function doorKey(x, y) { return x + "," + y; }
  function portcullisGroupAt(x, y) {
    const key = doorKey(x, y);
    for (const [anchor, cells] of Object.entries(S.portcullisGroups || {})) {
      if (Array.isArray(cells) && cells.some(p => Array.isArray(p) && p[0] === x && p[1] === y))
        return { anchor, cells: cells.map(p => p.slice()) };
    }
    if (S.doorStyles[key] === "portao_levadico") return { anchor: key, cells: [[x, y]] };
    return null;
  }
  function removePortcullisGroup(anchor) {
    const cells = S.portcullisGroups[anchor] || [anchor.split(",").map(Number)];
    for (const [x, y] of cells) delete S.doorStyles[doorKey(x, y)];
    delete S.doorStyles[anchor];
    delete S.portcullisGroups[anchor];
  }
  function doorOwnersAt(x, y) {
    return S.rooms.filter(r => (r.doors || []).some(p => p[0] === x && p[1] === y))
      .map(r => String(r.id)).sort();
  }
  function doorFinalQuarter(x, y) {
    return ((Math.round((doorBaseAngle(x, y) + doorRotationAt(x, y) * Math.PI / 2) / (Math.PI / 2)) % 4) + 4) % 4;
  }
  function portcullisSpanCells(start, end) {
    const [sx, sy] = start, [ex, ey] = end;
    if (sx !== ex && sy !== ey) return null;
    const dx = Math.sign(ex - sx), dy = Math.sign(ey - sy);
    const length = Math.max(Math.abs(ex - sx), Math.abs(ey - sy)) + 1;
    const cells = Array.from({ length }, (_, i) => [sx + dx * i, sy + dy * i]);
    cells.sort((a, b) => a[1] - b[1] || a[0] - b[0]);
    return cells;
  }
  function validPortcullisSpan(cells, sourceAnchor = null) {
    if (!Array.isArray(cells) || !cells.length
        || !cells.every(p => Array.isArray(p) && p.length === 2 && Number.isInteger(p[0]) && Number.isInteger(p[1]))
        || cells.some(([x, y]) => S.tiles[y]?.[x] !== DOOR)) return false;
    const sorted = cells.slice().sort((a, b) => a[1] - b[1] || a[0] - b[0]);
    if (new Set(cells.map(([x, y]) => doorKey(x, y))).size !== cells.length
        || sorted.some((p, i) => p[0] !== cells[i][0] || p[1] !== cells[i][1])) return false;
    const horizontal = cells.every(p => p[1] === cells[0][1]);
    const vertical = cells.every(p => p[0] === cells[0][0]);
    if (!horizontal && !vertical) return false;
    const direction = horizontal ? 0 : 1;
    if (cells.length > 1 && doorFinalQuarter(...cells[0]) % 2 !== direction) return false;
    const quarter = doorFinalQuarter(...cells[0]);
    const owners = JSON.stringify(doorOwnersAt(...cells[0]));
    const condition = JSON.stringify(S.doorConditions[doorKey(...cells[0])] || null);
    for (const [x, y] of cells) {
      if (doorFinalQuarter(x, y) !== quarter
          || JSON.stringify(doorOwnersAt(x, y)) !== owners
          || JSON.stringify(S.doorConditions[doorKey(x, y)] || null) !== condition) return false;
    }
    const selected = new Set(cells.map(([x, y]) => doorKey(x, y)));
    for (const [anchor, group] of Object.entries(S.portcullisGroups || {})) {
      if (!group.some(([x, y]) => selected.has(doorKey(x, y)))) continue;
      if (anchor !== sourceAnchor && !group.every(([x, y]) => selected.has(doorKey(x, y)))) return false;
    }
    if (sourceAnchor) {
      const sourceCells = S.portcullisGroups[sourceAnchor] || [sourceAnchor.split(",").map(Number)];
      if (!sourceCells.some(([x, y]) => selected.has(doorKey(x, y)))) return false;
    }
    return true;
  }
  function setPortcullisSpan(cells, sourceAnchor = null) {
    if (!validPortcullisSpan(cells, sourceAnchor)) return false;
    const normalized = cells.map(p => p.slice()).sort((a, b) => a[1] - b[1] || a[0] - b[0]);
    const anchor = doorKey(...normalized[0]);
    const selected = new Set(normalized.map(([x, y]) => doorKey(x, y)));
    for (const [oldAnchor, group] of Object.entries(S.portcullisGroups || {})) {
      if (group.some(([x, y]) => selected.has(doorKey(x, y)))) removePortcullisGroup(oldAnchor);
    }
    for (const key of selected) delete S.doorStyles[key];
    S.doorStyles[anchor] = "portao_levadico";
    if (normalized.length > 1) S.portcullisGroups[anchor] = normalized;
    return true;
  }
  function portcullisPlacementCells(x, y, width, direction) {
    if (!Number.isInteger(width) || width < 1 || !["horizontal", "vertical"].includes(direction)) return null;
    const cells = Array.from({length: width}, (_, i) => [x + (direction === "horizontal" ? i : 0), y + (direction === "vertical" ? i : 0)]);
    if (cells.some(([cx, cy]) => cx < 0 || cy < 0 || cx >= S.grid.w || cy >= S.grid.h || portcullisGroupAt(cx, cy))) return null;
    const owners = ([cx, cy]) => JSON.stringify(S.rooms.filter(r => roomBorderTouches(r, cx, cy)).map(r => String(r.id)).sort());
    const condition = ([cx, cy]) => JSON.stringify(S.doorConditions[cx + "," + cy] || null);
    if (cells.some(cell => owners(cell) !== owners(cells[0]) || condition(cell) !== condition(cells[0]))) return null;
    return cells;
  }
  function placePortcullis(x, y, width, direction) {
    const cells = portcullisPlacementCells(x, y, width, direction);
    if (!cells) return false;
    const previous = {
      tiles: cells.map(([cx, cy]) => S.tiles[cy][cx]),
      rotations: {...S.doorRotations}, styles: {...S.doorStyles}, groups: {...S.portcullisGroups},
      rooms: S.rooms.map(r => r.doors.map(p => p.slice())),
    };
    for (const [cx, cy] of cells) { S.tiles[cy][cx] = DOOR; doorLink(cx, cy); }
    const quarter = direction === "horizontal" ? 0 : 1;
    for (const [cx, cy] of cells) {
      const base = Math.round(doorBaseAngle(cx, cy) / (Math.PI / 2));
      S.doorRotations[cx + "," + cy] = (quarter - base + 4) % 4;
    }
    if (!setPortcullisSpan(cells)) {
      cells.forEach(([cx, cy], i) => { S.tiles[cy][cx] = previous.tiles[i]; });
      S.doorRotations = previous.rotations; S.doorStyles = previous.styles; S.portcullisGroups = previous.groups;
      S.rooms.forEach((r, i) => { r.doors = previous.rooms[i]; });
      return false;
    }
    for (const [cx, cy] of cells) {
      const key = cx + "," + cy;
      if (S.alturasParede) delete S.alturasParede[key];
      if (S.materiais && S.materiais[key] && !matCompat(S.materiais[key], cx, cy)) delete S.materiais[key];
    }
    return true;
  }
  function doorRotationAt(x, y) {
    const n = Number(S.doorRotations[doorKey(x, y)]);
    return Number.isFinite(n) ? ((Math.round(n) % 4) + 4) % 4 : 0;
  }
  // Giro zero preserva o alinhamento automático existente. Assim, mapas
  // antigos continuam iguais e o editor só grava a diferença escolhida.
  function doorBaseAngle(x, y) {
    const isWall = (tx, ty) => ty < 0 || tx < 0 || ty >= S.grid.h || tx >= S.grid.w || S.tiles[ty][tx] === WALL;
    return isWall(x - 1, y) && isWall(x + 1, y) ? 0 : Math.PI / 2;
  }
  function doorFrontLabel(x, y) {
    const quarter = ((Math.round((doorBaseAngle(x, y) + doorRotationAt(x, y) * Math.PI / 2) / (Math.PI / 2)) % 4) + 4) % 4;
    return t("ui.editor.masmorra.direcao." + ["norte", "leste", "sul", "oeste"][quarter]);
  }
  function rotateDoorAt(x, y) {
    const group = portcullisGroupAt(x, y);
    const cells = group ? group.cells : [[x, y]];
    const next = (doorRotationAt(x, y) + 1) % 4;
    for (const [tx, ty] of cells) S.doorRotations[doorKey(tx, ty)] = next;
    renderPanel(); render();
  }
  function rotateDoorSelected() {
    if (S.sel && S.sel.kind === "door" && S.sel.ref) rotateDoorAt(S.sel.ref.x, S.sel.ref.y);
  }
  // Para paredes, algumas faces não são válidas. Ainda assim, procura a próxima
  // face disponível seguindo a mesma ordem horária, nunca a ordem acidental da lista.
  function nextWallFaceClockwise(current, validFaces) {
    for (let turns = 1, face = rotateFacing(current); turns <= 4; turns++, face = rotateFacing(face)) {
      if (validFaces.some(f => sameFace(f, face))) return face;
    }
    return validFaces[0] || current;
  }
  // facing → ângulo (rad) p/ o giro 90° da imagem no preview 2D. Espelha game.js.
  function facingAngle2D(f, type, imageName) {
    let angle = 0;
    if (f && f[0] === 1 && f[1] === 0) angle = Math.PI / 2;
    else if (f && f[0] === 0 && f[1] === -1) angle = Math.PI;
    else if (f && f[0] === -1 && f[1] === 0) angle = -Math.PI / 2;
    // Estes modelos foram exportados com a frente no eixo oposto ao facing
    // padrão do editor. Corrige a arte e o marcador sem alterar o facing salvo.
    if (type === "prisao" || type === "estante_livros" || type === "fonte_de_parede"
        || imageName === "fonte_de_parede.png" || imageName === "fontedecanto.png") {
      angle += Math.PI;
    }
    return angle;
  }
  function rotateDecorPending() {
    if (S.sel && S.sel.kind === "decor") {
      const m = decorMeta(S.sel.ref.type);
      if (m && m.gira) {
        if (m.special === "wall") {
          const ref = S.sel.ref, current = ref.facing || [0, 1];
          const [wx, wy] = ref.pos;
          const faces = wallFacesAt(wx, wy).filter(face => decorFits(ref.type, wx, wy, face, ref));
          const next = nextWallFaceClockwise(current, faces);
          if (!sameFace(next, current)) ref.facing = next.slice();
          else {
            // Em um canto, trocar de direção pode exigir a parede vizinha
            // da mesma casa de chão, em vez de outra face da parede atual.
            const floorX = wx + current[0], floorY = wy + current[1];
            for (let turns = 1, face = rotateFacing(current); turns < 4; turns++, face = rotateFacing(face)) {
              const nx = floorX - face[0], ny = floorY - face[1];
              if (!decorFits(ref.type, nx, ny, face, ref)) continue;
              ref.pos = [nx, ny];
              ref.facing = face.slice();
              break;
            }
          }
        } else S.sel.ref.facing = rotateFacing(S.sel.ref.facing);
        render();
      }
    } else {
      const m = decorMeta(S.decorType);
      if (m && m.gira) S.decorFacing = rotateFacing(S.decorFacing);
    }
  }
  function editingText(ev) {
    return /^(INPUT|TEXTAREA|SELECT)$/.test((ev.target && ev.target.tagName) || "");
  }
  window.addEventListener("keydown", (ev) => {
    if (editingText(ev)) return;
    if (ev.key === "Escape" && stoneRoadStroke) {
      stoneRoadStroke = null; painting = false;
      render(); ev.preventDefault(); return;
    }
    if (ev.key === "Escape" && elevationAreaPaint) {
      elevationAreaPaint = null;
      render(); ev.preventDefault(); return;
    }
    if (ev.key === "Delete") {
      if (deleteSelectedEntity()) ev.preventDefault();
      return;
    }
    const modifier = ev.ctrlKey || ev.metaKey;
    if (modifier && ev.key.toLowerCase() === "c") {
      if (regionSelection) { regionClipboard = captureRegion(regionSelection); if (regionClipboard) ev.preventDefault(); }
      else if (copySelectedDecor()) ev.preventDefault();
      return;
    }
    if (modifier && ev.key.toLowerCase() === "x") {
      const clip = captureRegion(regionSelection);
      if (clip) { regionClipboard = clip; removeRegion(clip); regionSelection = null; render(); ev.preventDefault(); }
      return;
    }
    if (modifier && ev.key.toLowerCase() === "v") {
      if (regionClipboard && lastPointerCell && pasteRegion(regionClipboard, lastPointerCell)) {
        regionSelection = null; regionClipboard = null;
        render(); ev.preventDefault();
      } else if (!regionClipboard && lastPointerCell && pasteDecorAt(lastPointerCell[0], lastPointerCell[1])) ev.preventDefault();
      return;
    }
    if (ev.key === "Escape" && (regionDrag || regionMoveDrag || regionSelection || decorBrushActive || portcullisSpanPick || portcullisSpanDrag)) {
      regionDrag = null; regionMoveDrag = null; regionSelection = null;
      if (decorBrushActive) { decorBrushActive = false; decorAreaPaint = null; buildToolbar(); }
      portcullisSpanPick = false; portcullisSpanDrag = null; portcullisSpanMessage = ""; portcullisSpanSource = null;
      renderPanel(); render(); ev.preventDefault(); return;
    }
    if (ev.key === "r" || ev.key === "R") {
      if (S.sel && S.sel.kind === "door") rotateDoorSelected();
      else rotateDecorPending();
    }
  });

  // Chão (special:floor) é camada de PISO: sobrepõe qualquer objeto e é ignorado
  // como ocupação quando se posiciona outro objeto. Dois objetos não-piso ainda
  // não podem se sobrepor.
  function isFloorDecor(d) { const m = decorMeta(d && d.type ? d.type : d); return !!(m && m.special === "floor"); }
  function isWallDecor(d) { const m = decorMeta(d && d.type ? d.type : d); return !!(m && m.special === "wall"); }
  const CARDINAL_FACES = [[0,1],[1,0],[0,-1],[-1,0]];
  function wallFacesAt(x, y) {
    return CARDINAL_FACES.filter(([dx,dy]) => {
      const nx=x+dx, ny=y+dy;
      // Uma decoração de parede sempre olha para uma casa de chão. Não a
      // colocamos voltada para o exterior, outra parede ou uma porta.
      return nx>=0 && ny>=0 && nx<S.grid.w && ny<S.grid.h && S.tiles[ny][nx] === FLOOR;
    });
  }
  function sameFace(a,b) { return a && b && a[0] === b[0] && a[1] === b[1]; }
  // Aceita o clique diretamente na parede ou no chão que toca essa parede.
  // O JSON continua armazenando a posição da PAREDE e a face voltada ao chão.
  function wallPlacementAt(x, y, preferredFacing) {
    if (x < 0 || y < 0 || x >= S.grid.w || y >= S.grid.h) return null;
    if (S.tiles[y][x] === WALL) {
      const faces = wallFacesAt(x, y);
      const facing = faces.find(f => sameFace(f, preferredFacing)) || faces[0];
      return facing ? { pos: [x, y], facing: facing.slice() } : null;
    }
    if (S.tiles[y][x] !== FLOOR) return null;
    const candidates = CARDINAL_FACES.map(f => ({
      pos: [x - f[0], y - f[1]], facing: f,
    })).filter(c => c.pos[0] >= 0 && c.pos[1] >= 0
      && c.pos[0] < S.grid.w && c.pos[1] < S.grid.h
      && S.tiles[c.pos[1]][c.pos[0]] === WALL
      && wallFacesAt(c.pos[0], c.pos[1]).some(face => sameFace(face, c.facing)));
    const chosen = candidates.find(c => sameFace(c.facing, preferredFacing)) || candidates[0];
    return chosen ? { pos: chosen.pos, facing: chosen.facing.slice() } : null;
  }
  function decorFits(type, ax, ay, facing, ignore) {
    if (isWallDecor(type)) {
      if (ax < 0 || ay < 0 || ax >= S.grid.w || ay >= S.grid.h || S.tiles[ay][ax] !== WALL) return false;
      const faces = wallFacesAt(ax, ay);
      if (!faces.some(f => sameFace(f, facing))) return false;
      return !S.decorations.some(d => d !== ignore && isWallDecor(d)
        && d.pos[0] === ax && d.pos[1] === ay && sameFace(d.facing, facing));
    }
    if (isFloorDecor(type)) {  // piso cabe em qualquer chão livre, sobre outros objetos
      for (const [tx, ty] of decorTilesAt(type, ax, ay, facing)) {
        if (tx < 0 || ty < 0 || tx >= S.grid.w || ty >= S.grid.h) return false;
        if (S.tiles[ty][tx] !== FLOOR) return false;
      }
      return true;
    }
    for (const [tx, ty] of decorTilesAt(type, ax, ay, facing)) {
      if (tx < 0 || ty < 0 || tx >= S.grid.w || ty >= S.grid.h) return false;
      if (S.tiles[ty][tx] !== FLOOR) return false;
      for (const d of S.decorations) {
        if (d === ignore || isFloorDecor(d)) continue;
        if (decorTiles(d).some(c => c[0] === tx && c[1] === ty)) return false;
      }
    }
    return true;
  }
  // Encaixe genérico para arrasto/redimensionamento: a decoração `ignore` (a que
  // está sendo movida/redimensionada) é desconsiderada na checagem de sobreposição.
  function decorWouldFit(ignore, pos, size, facing) {
    if (isWallDecor(ignore)) return decorFits(ignore.type, pos[0], pos[1], facing, ignore);
    const movingFloor = isFloorDecor(ignore);
    for (const [tx, ty] of tilesFor(pos, size, facing)) {
      if (tx < 0 || ty < 0 || tx >= S.grid.w || ty >= S.grid.h) return false;
      if (S.tiles[ty][tx] !== FLOOR) return false;
      if (movingFloor) continue;   // piso sobrepõe qualquer coisa
      for (const d of S.decorations) {
        if (d === ignore || isFloorDecor(d)) continue;
        if (decorTiles(d).some(c => c[0] === tx && c[1] === ty)) return false;
      }
    }
    return true;
  }
  function placeDecor(x, y) {
    const m = decorMeta(S.decorType);
    const wallPlacement = m && m.special === "wall" ? wallPlacementAt(x, y, S.decorFacing) : null;
    const pos = wallPlacement ? wallPlacement.pos : [x, y];
    const facing = wallPlacement ? wallPlacement.facing : S.decorFacing.slice();
    if (!wallPlacement && m && m.special === "wall") return;
    if (!decorFits(S.decorType, pos[0], pos[1], facing)) return;
    const d = { id: nextDecorId(), type: S.decorType, pos, facing,
                loot: (m && m.loot_capaz && S.decorType === "arca_tesouros") ? { gold: 0, items: [] } : null,
                key_objective: false };
    if (m && m.special === "fountain") d.charges = (m.charges ?? 3);
    if (m && m.intervalo_rodadas != null)
      d.intervalo_rodadas = m.intervalo_rodadas;
    if (m && m.special === "plaque") d.texto = "";
    if (m && m.special === "floor") d.image = "chaograma1.png";   // grama por padrão (trocável no picker)
    if (m && m.image) d.image = m.image;
    S.decorations.push(d);
    S.sel = { kind: "decor", ref: d, pos: pos.slice() };
  }

  function cloneDecor(source) { return JSON.parse(JSON.stringify(source)); }

  // Nível de visão por objeto (espelho de DECOR_VISAO_NIVEIS/decor_visao do
  // servidor): livre não bloqueia; baixo deixa ver e atirar por cima e dá meia
  // cobertura (+2 CA); alto tapa visão e tiro. Só a visão muda — o objeto sólido
  // continua barrando o passo. Sem `visao` no objeto, vale o padrão do tipo.
  const VISAO_NIVEIS = ["livre", "baixo", "alto"];
  function visaoRotulo(nivel) { return t("ui.editor.masmorra.visao." + nivel); }
  function decorVisaoPadrao(m) { return m && m.alto ? "alto" : (m && m.pisavel ? "livre" : "baixo"); }
  function nextDecorId() {
    const used = new Set(S.decorations.map(d => d.id));
    while (used.has("decor_" + S.nextDecorId)) S.nextDecorId++;
    return "decor_" + S.nextDecorId++;
  }
  function copySelectedDecor() {
    if (!S.sel || S.sel.kind !== "decor" || !S.sel.ref) return false;
    decorClipboard = cloneDecor(S.sel.ref);
    render();
    return true;
  }
  function activateDecorBrush() {
    // Se há uma decoração selecionada, ela sempre é a fonte mais recente do
    // pincel; uma cópia antiga só é usada quando nada está selecionado.
    if (S.sel && S.sel.kind === "decor") copySelectedDecor();
    if (!decorClipboard) return false;
    decorBrushActive = true;
    S.tool = "decor";
    S.decorType = decorClipboard.type;
    S.decorFacing = Array.isArray(decorClipboard.facing) ? decorClipboard.facing.slice() : [0, 1];
    buildToolbar(); renderPanel(); render();
    return true;
  }
  function pasteDecorAt(x, y, selectCopy = true) {
    if (!decorClipboard) return false;
    const d = cloneDecor(decorClipboard);
    d.facing = Array.isArray(d.facing) ? d.facing.slice() : [0, 1];
    if (isWallDecor(d)) {
      const placement = wallPlacementAt(x, y, d.facing);
      if (!placement) return false;
      d.pos = placement.pos;
      d.facing = placement.facing;
    } else d.pos = [x, y];
    const size = decorBaseSize(d);
    if (!decorWouldFit(d, d.pos, size, d.facing)) return false;
    if (d.type === "grade_esgoto" && !gradeEsgotoValida(d, d.pos, size)) return false;
    d.id = nextDecorId();
    S.decorations.push(d);
    if (selectCopy) S.sel = { kind: "decor", ref: d, pos: d.pos.slice() };
    if (selectCopy) { renderPanel(); render(); }
    return true;
  }
  function pasteDecorArea(area) {
    if (!decorClipboard || !area) return 0;
    const d = decorClipboard;
    const [ew, eh] = decorEffSizeOf(d);
    const minX = Math.min(area.x0, area.x1), maxX = Math.max(area.x0, area.x1);
    const minY = Math.min(area.y0, area.y1), maxY = Math.max(area.y0, area.y1);
    if (minX === maxX && minY === maxY) {
      return pasteDecorAt(minX, minY, true) ? 1 : 0;
    }
    let placed = 0, last = null;
    // Objetos maiores avançam pelo próprio footprint: uma caverna 2×2, por
    // exemplo, preenche a área sem sobrepor suas cópias nem ultrapassar a seleção.
    const dx = isWallDecor(d) ? 1 : ew, dy = isWallDecor(d) ? 1 : eh;
    for (let y = minY; y + (isWallDecor(d) ? 0 : eh - 1) <= maxY; y += dy) {
      for (let x = minX; x + (isWallDecor(d) ? 0 : ew - 1) <= maxX; x += dx) {
        if (pasteDecorAt(x, y, false)) { placed++; last = S.decorations[S.decorations.length - 1]; }
      }
    }
    if (last) S.sel = { kind: "decor", ref: last, pos: last.pos.slice() };
    return placed;
  }
  function duplicateDecorAdjacent(source) {
    if (!source) return false;
    const [ew, eh] = decorEffSizeOf(source);
    // Primeiro as quatro faces; diagonais são alternativas para objetos grandes
    // ou quando a parede/um objeto bloqueia todos os lados imediatos.
    const offsets = [[ew, 0], [-ew, 0], [0, eh], [0, -eh], [ew, eh], [ew, -eh], [-ew, eh], [-ew, -eh]];
    for (const [dx, dy] of offsets) {
      const d = cloneDecor(source);
      d.pos = [source.pos[0] + dx, source.pos[1] + dy];
      d.facing = Array.isArray(d.facing) ? d.facing.slice() : [0, 1];
      if (!decorWouldFit(d, d.pos, decorBaseSize(d), d.facing)) continue;
      d.id = nextDecorId();
      S.decorations.push(d);
      S.sel = { kind: "decor", ref: d, pos: d.pos.slice() };
      return true;
    }
    return false;
  }

  const board = document.getElementById("board");
  const ctx = board.getContext("2d");
  const K_CM = "ui.editor.masmorra.menu_copia.";
  const copyMenu = document.createElement("div");
  copyMenu.id = "editor-copy-menu";
  copyMenu.innerHTML = `<button type="button" data-action="region-copy"><span data-i18n="${K_CM}regiao_copiar">${t(K_CM + "regiao_copiar")}</span> <kbd>Ctrl+C</kbd></button><button type="button" data-action="region-cut"><span data-i18n="${K_CM}regiao_recortar">${t(K_CM + "regiao_recortar")}</span> <kbd>Ctrl+X</kbd></button><button type="button" data-action="region-delete"><span data-i18n="${K_CM}regiao_apagar">${t(K_CM + "regiao_apagar")}</span></button><button type="button" data-action="region-paste"><span data-i18n="${K_CM}regiao_colar">${t(K_CM + "regiao_colar")}</span> <kbd>Ctrl+V</kbd></button><hr><button type="button" data-action="copy"><span data-i18n="${K_CM}copiar">${t(K_CM + "copiar")}</span> <kbd>Ctrl+C</kbd></button><button type="button" data-action="brush"><span data-i18n="${K_CM}pincel">${t(K_CM + "pincel")}</span></button><button type="button" data-action="paste"><span data-i18n="${K_CM}colar">${t(K_CM + "colar")}</span> <kbd>Ctrl+V</kbd></button>`;
  document.body.appendChild(copyMenu);
  function hideCopyMenu() { copyMenu.classList.remove("open"); }
  function showCopyMenu(ev, cell) {
    const inRegion = regionSelection && cell[0] >= regionSelection.x && cell[0] < regionSelection.x + regionSelection.w
      && cell[1] >= regionSelection.y && cell[1] < regionSelection.y + regionSelection.h;
    const selected = inRegion ? null : entityAt(cell[0], cell[1]);
    if (selected) { S.sel = selected; renderPanel(); render(); }
    const regionButtons = [...copyMenu.querySelectorAll('[data-action^="region-"]')];
    for (const b of regionButtons) b.hidden = false;
    copyMenu.querySelector('[data-action="region-copy"]').disabled = !inRegion;
    copyMenu.querySelector('[data-action="region-cut"]').disabled = !inRegion;
    copyMenu.querySelector('[data-action="region-delete"]').disabled = !inRegion;
    copyMenu.querySelector('[data-action="region-paste"]').disabled = !regionClipboard || !!inRegion;
    const copyButton = copyMenu.querySelector('[data-action="copy"]');
    const brushButton = copyMenu.querySelector('[data-action="brush"]');
    const pasteButton = copyMenu.querySelector('[data-action="paste"]');
    copyButton.disabled = !(S.sel && S.sel.kind === "decor") || inRegion;
    brushButton.disabled = !(S.sel && S.sel.kind === "decor") && !decorClipboard;
    pasteButton.disabled = !decorClipboard || inRegion;
    copyMenu.dataset.x = String(cell[0]); copyMenu.dataset.y = String(cell[1]);
    copyMenu.style.left = `${Math.min(ev.clientX, window.innerWidth - 190)}px`;
    copyMenu.style.top = `${Math.max(4, Math.min(ev.clientY, window.innerHeight - 280))}px`;
    copyMenu.classList.add("open");
  }
  copyMenu.addEventListener("click", ev => {
    const button = ev.target.closest("button[data-action]"); if (!button || button.disabled) return;
    const x = Number(copyMenu.dataset.x), y = Number(copyMenu.dataset.y);
    if (button.dataset.action === "region-copy") { regionClipboard = captureRegion(regionSelection); render(); }
    else if (button.dataset.action === "region-cut") {
      const clip = captureRegion(regionSelection);
      if (clip) { regionClipboard = clip; removeRegion(clip); regionSelection = null; render(); }
    }
    else if (button.dataset.action === "region-delete") {
      const clip = captureRegion(regionSelection);
      if (clip) { removeRegion(clip); regionSelection = null; render(); }
    }
    else if (button.dataset.action === "region-paste") {
      if (pasteRegion(regionClipboard, [x, y])) { regionSelection = null; regionClipboard = null; render(); }
    }
    else if (button.dataset.action === "copy") copySelectedDecor();
    else if (button.dataset.action === "brush") activateDecorBrush();
    else pasteDecorAt(x, y);
    hideCopyMenu();
  });
  document.addEventListener("mousedown", ev => { if (!copyMenu.contains(ev.target)) hideCopyMenu(); });
  window.addEventListener("keydown", ev => { if (ev.key === "Escape") hideCopyMenu(); });

  // Cache de imagens de objetos para o preview 2D do editor.
  const _objImgCache = {};
  function objImg(name) {
    if (!name) return null;
    let im = _objImgCache[name];
    if (im === undefined) {
      im = new Image();
      im.onload = () => render();
      im.src = "../assets/objetos/" + name;
      _objImgCache[name] = im;
    }
    return (im.complete && im.naturalWidth) ? im : null;
  }

  // Miniaturas dos monstros no preview do editor. A mesma imagem PNG usada
  // pelo mapa 2D é centralizada no footprint real da criatura.
  const _monsterImgCache = {};
  function monsterImg(name) {
    if (!name) return null;
    let im = _monsterImgCache[name];
    if (im === undefined) {
      im = new Image();
      im.onload = () => render();
      im.onerror = () => render();
      im.src = "../assets/pawns/monstros/" + name + "/" + name + ".png";
      _monsterImgCache[name] = im;
    }
    return (im.complete && im.naturalWidth) ? im : null;
  }

  // As artes de parede recebidas podem vir com fundo preto opaco. Mantemos o
  // PNG original e apenas tratamos os pixels quase pretos como transparentes
  // no preview, tal como o renderer 3D faz no jogo.
  const _wallImgCache = {};
  function wallImg(name) {
    const source = objImg(name);
    if (!source) return null;
    if (_wallImgCache[name]) return _wallImgCache[name];
    const canvas = document.createElement("canvas");
    canvas.width = source.naturalWidth;
    canvas.height = source.naturalHeight;
    const c = canvas.getContext("2d");
    c.drawImage(source, 0, 0);
    const pixels = c.getImageData(0, 0, canvas.width, canvas.height);
    for (let i = 0; i < pixels.data.length; i += 4) {
      const high = Math.max(pixels.data[i], pixels.data[i + 1], pixels.data[i + 2]);
      if (high <= 10) pixels.data[i + 3] = 0;
      else if (high < 32) pixels.data[i + 3] = Math.round(pixels.data[i + 3] * (high - 10) / 22);
    }
    c.putImageData(pixels, 0, 0);
    _wallImgCache[name] = canvas;
    return canvas;
  }

  function emojiForCell(x, y) {
    const at = (arr) => arr.find(e => e.pos && e.pos[0] === x && e.pos[1] === y);
    if (S.entrance && S.entrance.x === x && S.entrance.y === y) return "🚪";
    const hs = S.heroSpawns.find(e => e.pos && e.pos[0] === x && e.pos[1] === y);
    if (hs) return heroSpawnMeta(hs.class_id).emoji;
    if (S.exit && S.exit.x === x && S.exit.y === y) return "🏁";
    if (S.prisoners.some(r => r.pos[0] === x && r.pos[1] === y)) return "🧍";
    const mo = at(S.monsters);
    if (mo) {
      // Monstros são desenhados no passe próprio abaixo, onde o centro e o
      // tamanho do footprint podem ser respeitados (inclusive 2×2).
      return null;
    }
    if (at(S.chests)) return "🧰";
    const tr = at(S.traps);
    if (tr) {
      // Com imagem carregada, o PNG cobre a casa (desenhado à parte) — suprime o emoji.
      if (tr.image && objImg(tr.image)) return null;
      const d = CAT.traps.find(c => c.tipo === tr.tipo); return d ? d.icone : "⚠️";
    }
    // Empilhamento: o chão (piso) fica embaixo — mostra o emoji do objeto de CIMA.
    const _decsAt = S.decorations.filter(e => e.pos[0] === x && e.pos[1] === y);
    const dec = _decsAt.find(e => !isFloorDecor(e)) || _decsAt[0];
    if (dec) {
      // Se a decoração tem imagem e ela já carregou, não retorna emoji (a imagem cobre o footprint).
      if (dec.image && (isWallDecor(dec) ? wallImg(dec.image) : objImg(dec.image))) return null;
      // Decorações com escala visual são desenhadas à parte (ancoradas/escaladas).
      const vs = dec.vscale;
      if (Array.isArray(vs) && (vs[0] !== 1 || vs[1] !== 1)) return null;
      const m = decorMeta(dec.type); return m ? m.emoji : "🪑";
    }
    return null;
  }

  // Marcadores de edição: não dependem de emoji, PNG, GLB ou do catálogo. Eles
  // ficam por cima da arte e garantem que cada entidade colocada seja visível.
  function drawEntityMarkers() {
    const byCell = new Map();
    const add = (x, y, label, color) => {
      const key = x + "," + y;
      if (!byCell.has(key)) byCell.set(key, []);
      byCell.get(key).push({ label, color });
    };
    if (S.entrance) add(S.entrance.x, S.entrance.y, "↑", "#468fc6");
    for (const hs of S.heroSpawns) {
      const meta = heroSpawnMeta(hs.class_id);
      add(hs.pos[0], hs.pos[1], meta.mark, "#7c65c9");
    }
    if (S.exit) add(S.exit.x, S.exit.y, "↓", "#c99a3c");
    for (const routeExit of S.routeExits) add(routeExit.pos[0], routeExit.pos[1], "↗", "#42b6a4");
    for (const m of S.monsters) add(m.pos[0], m.pos[1], "M", "#bc4a5a");
    for (const c of S.chests) add(c.pos[0], c.pos[1], "$", "#bd9130");
    for (const trap of S.traps) add(trap.pos[0], trap.pos[1], "!", "#cf6c3b");
    for (const d of S.decorations) add(d.pos[0], d.pos[1], "D", "#348d72");
    for (const r of S.prisoners) add(r.pos[0], r.pos[1], "P", "#5c88c7");
    for (const f of S.falas) add(f.pos[0], f.pos[1], "…", "#8065ac");
    for (const p of S.secretPassages) add(p.pos[0], p.pos[1], "S", "#5b9fbe");
    for (const [key, markers] of byCell) {
      const [x, y] = key.split(",").map(Number);
      markers.forEach((marker, i) => {
        const col = i % 2, row = Math.floor(i / 2);
        const cx = x * CELL + CELL - 6 - col * 11;
        const cy = y * CELL + 6 + row * 11;
        ctx.save();
        ctx.fillStyle = marker.color;
        ctx.strokeStyle = "#16120d";
        ctx.lineWidth = 1.25;
        ctx.beginPath(); ctx.arc(cx, cy, 5.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#fff"; ctx.font = "bold 7px sans-serif";
        ctx.textAlign = "center"; ctx.textBaseline = "middle";
        ctx.fillText(marker.label, cx, cy + .2);
        ctx.restore();
      });
    }
  }

  // Marcador explícito de orientação: aparece somente na decoração selecionada
  // para não poluir o mapa. A ponta e o texto indicam exatamente a sua frente.
  function drawDecorFrontMarker(d) {
    if (!d || !d.facing) return;
    const tiles = decorTiles(d);
    if (!tiles.length) return;
    const minX = Math.min(...tiles.map(p => p[0])), maxX = Math.max(...tiles.map(p => p[0]));
    const minY = Math.min(...tiles.map(p => p[1])), maxY = Math.max(...tiles.map(p => p[1]));
    const vo = Array.isArray(d.voffset) ? d.voffset : [0, 0];
    const cx = (minX + maxX + 1) * CELL / 2 + Math.max(-.45, Math.min(.45, Number(vo[0]) || 0)) * CELL;
    const cy = (minY + maxY + 1) * CELL / 2 + Math.max(-.45, Math.min(.45, Number(vo[1]) || 0)) * CELL;
    // A seta usa exatamente a mesma transformação aplicada ao sprite: começa
    // apontando para cima e gira no sentido horário a cada clique.
    // A arte da lareira foi modelada com a frente invertida em relação às demais.
    const angle = facingAngle2D(d.facing, d.type, d.image) + (d.type === "lareira" ? Math.PI : 0);
    const dx = Math.sin(angle), dy = -Math.cos(angle);
    const reach = Math.max((maxX - minX + 1) * CELL, (maxY - minY + 1) * CELL) * .42;
    const tipX = cx + dx * reach, tipY = cy + dy * reach;
    const sideX = -dy, sideY = dx;
    ctx.save();
    ctx.fillStyle = "#ffd45a"; ctx.strokeStyle = "#3a2405"; ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(tipX + dx * 8, tipY + dy * 8);
    ctx.lineTo(tipX - dx * 7 + sideX * 6, tipY - dy * 7 + sideY * 6);
    ctx.lineTo(tipX - dx * 7 - sideX * 6, tipY - dy * 7 - sideY * 6);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.font = "bold 9px sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillStyle = "#ffe9a3"; ctx.strokeStyle = "#271600"; ctx.lineWidth = 3;
    const tx = cx + dx * (reach + 14), ty = cy + dy * (reach + 14);
    const rotFrente = t("ui.editor.masmorra.canvas.frente");
    ctx.strokeText(rotFrente, tx, ty); ctx.fillText(rotFrente, tx, ty);
    ctx.restore();
  }

  // Escadas do editor são desenhadas no canvas, sem depender de fonte/emoji.
  // Assim a entrada e a saída permanecem reconhecíveis até em navegadores que
  // não renderizam corretamente os símbolos usados no mapa.
  function drawStairs(x, y, color, sobe) {
    const px = x * CELL, py = y * CELL;
    ctx.save();
    ctx.fillStyle = color;
    ctx.strokeStyle = "#17120e";
    ctx.lineWidth = 1;
    for (let i = 0; i < 4; i++) {
      const step = sobe ? i : 3 - i;
      const w = 8 + step * 3;
      const sx = px + (CELL - w) / 2;
      const sy = py + 20 - i * 4;
      ctx.fillRect(sx, sy, w, 4);
      ctx.strokeRect(sx, sy, w, 4);
    }
    ctx.restore();
  }

  function drawDunePreview(x, y) {
    const px = x * CELL, py = y * CELL, s = CELL - 1;
    ctx.fillStyle = "#5f3a1d";
    ctx.fillRect(px, py, s, s);
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(px + s * .5, py + s * .53, s * .55, s * .57, 0, 0, Math.PI * 2);
    ctx.clip();
    const g = ctx.createLinearGradient(px, py, px + s, py + s);
    g.addColorStop(0, "#d7b66f"); g.addColorStop(.55, "#c39a55"); g.addColorStop(1, "#9f6e32");
    ctx.fillStyle = g; ctx.fillRect(px, py, s, s);
    ctx.strokeStyle = "rgba(255,226,154,.55)"; ctx.lineWidth = 1;
    for (let row = 0; row < 3; row++) {
      const yy = py + s * (.28 + row * .22);
      ctx.beginPath(); ctx.moveTo(px - 2, yy);
      ctx.quadraticCurveTo(px + s * .45, yy - 2, px + s + 2, yy + 1); ctx.stroke();
    }
    ctx.restore();
  }

  function drawEarthWallPreview(x, y) {
    const px = x * CELL, py = y * CELL, s = CELL - 1;
    let seed = ((x * 29) ^ (y * 71) ^ 3) >>> 0;
    const rand = () => { seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0; return seed / 4294967296; };
    ctx.fillStyle = "#6b4a2e";
    ctx.fillRect(px, py, s, s);
    for (let i = 0; i < Math.max(7, Math.round(s * .47)); i++) {
      const rx = s * (.06 + rand() * .18), ry = rx * .8;
      ctx.fillStyle = rand() < .5 ? "rgba(60,40,24,.50)" : "rgba(120,88,54,.45)";
      ctx.beginPath();
      ctx.ellipse(px + rand() * s, py + rand() * s, rx, ry, rand() * 3, 0, Math.PI * 2);
      ctx.fill();
    }
    for (let i = 0; i < Math.max(4, Math.round(s * .2)); i++) {
      const cx = px + rand() * s, cy = py + rand() * s, r = s * (.012 + rand() * .025);
      const tone = 80 + rand() * 60;
      ctx.fillStyle = `rgb(${tone | 0},${tone * .85 | 0},${tone * .7 | 0})`;
      ctx.beginPath(); ctx.ellipse(cx, cy, r, r * .8, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(0,0,0,.3)";
      ctx.beginPath(); ctx.ellipse(cx + r * .4, cy + r * .4, r, r * .7, 0, 0, Math.PI * 2); ctx.fill();
    }
    ctx.strokeStyle = "rgba(37,23,13,.88)";
    ctx.lineWidth = 1;
    ctx.strokeRect(px + .5, py + .5, s - 1, s - 1);
  }

  // Parede com altura manual: selo no canto com o nível fixado. Sem selo, a
  // parede sobe sozinha com o chão mais alto ao redor (ver nivelParede3D).
  function drawWallHeightEditor(x, y) {
    const n = Number(S.alturasParede[x + "," + y]);
    if (!Number.isInteger(n)) return;
    const X = x * CELL, Y = y * CELL;
    const texto = "▮" + n;
    ctx.save();
    ctx.font = "bold 10px sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
    const larg = Math.max(15, ctx.measureText(texto).width + 6);
    ctx.fillStyle = "rgba(12, 10, 18, .86)";
    ctx.fillRect(X + CELL - larg - 3, Y + CELL - 15, larg, 12);
    ctx.fillStyle = "#c9b3ff";
    ctx.fillText(texto, X + CELL - 3 - larg / 2, Y + CELL - 9);
    ctx.restore();
  }

  function drawElevationEditor(x, y) {
    const level = elevationAt(x, y);
    if (!level) return;
    const X = x * CELL, Y = y * CELL;
    // A espessura da borda cresce com o nível, mas com teto: em +10 a fórmula
    // antiga dava 32px numa casa de 28 e a "sombra" cobria o quadrado inteiro,
    // apagando o material do piso. O teto não muda nada de −1 a +3.
    const depth = Math.min(CELL * 0.4, 2 + Math.abs(level) * 3);
    const neighborLevel = (nx, ny) =>
      nx >= 0 && ny >= 0 && nx < S.grid.w && ny < S.grid.h
        ? elevationAt(nx, ny) : 0;
    ctx.save();
    if (level > 0) {
      ctx.fillStyle = "rgba(8, 7, 12, .42)";
      if (neighborLevel(x + 1, y) < level) ctx.fillRect(X + CELL - depth, Y + 1, depth, CELL - 1);
      if (neighborLevel(x, y + 1) < level) ctx.fillRect(X + 1, Y + CELL - depth, CELL - 1, depth);
      ctx.fillStyle = "rgba(255, 255, 255, .22)";
      ctx.fillRect(X + 1, Y + 1, CELL - 2, 2);
      ctx.fillRect(X + 1, Y + 1, 2, CELL - 2);
      if (S.transicaoAltura === "rampa") {
        ctx.fillStyle = "rgba(235, 211, 137, .18)";
        if (neighborLevel(x + 1, y) < level) {
          ctx.beginPath(); ctx.moveTo(X + CELL - depth, Y + 2);
          ctx.lineTo(X + CELL - 2, Y + CELL - 2); ctx.lineTo(X + CELL - 2, Y + 2);
          ctx.closePath(); ctx.fill();
        }
        if (neighborLevel(x, y + 1) < level) {
          ctx.beginPath(); ctx.moveTo(X + 2, Y + CELL - depth);
          ctx.lineTo(X + CELL - 2, Y + CELL - 2); ctx.lineTo(X + 2, Y + CELL - 2);
          ctx.closePath(); ctx.fill();
        }
      }
    } else {
      ctx.fillStyle = "rgba(0, 0, 0, .32)";
      ctx.fillRect(X + 2, Y + 2, CELL - 4, CELL - 4);
      ctx.strokeStyle = "rgba(90, 210, 255, .45)"; ctx.lineWidth = 1;
      ctx.strokeRect(X + 2, Y + 2, CELL - 4, CELL - 4);
    }
    if (S.tool === "altura") {
      // A etiqueta acompanha o texto: "+10" não cabia na caixa fixa de 15px e
      // saía cortada. Mede primeiro, desenha a caixa depois.
      const texto = (level > 0 ? "+" : "") + level;
      ctx.font = "bold 10px sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
      const larg = Math.max(15, ctx.measureText(texto).width + 6);
      ctx.fillStyle = "rgba(12, 10, 18, .86)";
      ctx.fillRect(X + 3, Y + 3, larg, 12);
      ctx.fillStyle = level > 0 ? "#ffe18b" : "#87dfff";
      ctx.fillText(texto, X + 3 + larg / 2, Y + 9);
    }
    ctx.restore();
  }

  function drawBridgeEditor(bridge, preview = false) {
    const tiles = bridgeTilesOf(bridge, bridge?.inicio, bridge?.fim, bridge?.largura);
    if (!tiles.length) return;
    const horizontal = bridge.inicio[1] === bridge.fim[1];
    const minX = Math.min(...tiles.map(p => p[0])), maxX = Math.max(...tiles.map(p => p[0]));
    const minY = Math.min(...tiles.map(p => p[1])), maxY = Math.max(...tiles.map(p => p[1]));
    ctx.save();
    const pedraRustica = String(bridge.material || "madeira").toLowerCase() === "pedra_rustica";
    const base = preview
      ? (pedraRustica ? "rgba(72,68,62,.72)" : "rgba(65,32,12,.72)")
      : (pedraRustica ? "#4b4844" : "#4a270f");
    const deck = preview
      ? (pedraRustica ? "rgba(166,154,138,.68)" : "rgba(194,130,58,.60)")
      : (pedraRustica ? "#7b7165" : "#9a5b28");
    // Duas longarinas contínuas abaixo do tabuleiro.
    ctx.fillStyle = base;
    if (horizontal) {
      for (const yy of [minY * CELL + CELL * .18, (maxY + 1) * CELL - CELL * .28])
        ctx.fillRect(minX * CELL + 2, yy, (maxX - minX + 1) * CELL - 4, Math.max(3, CELL * .10));
    } else {
      for (const xx of [minX * CELL + CELL * .18, (maxX + 1) * CELL - CELL * .28])
        ctx.fillRect(xx, minY * CELL + 2, Math.max(3, CELL * .10), (maxY - minY + 1) * CELL - 4);
    }
    // Tábuas transversais, separadas por uma pequena fresta.
    const first = horizontal ? minX : minY, last = horizontal ? maxX : maxY;
    for (let step = first; step <= last; step++) {
      const pad = 2, gap = Math.max(2, CELL * .055);
      ctx.fillStyle = deck;
      if (horizontal) ctx.fillRect(step * CELL + pad, minY * CELL + pad, CELL - 2 * pad, (maxY - minY + 1) * CELL - 2 * pad);
      else ctx.fillRect(minX * CELL + pad, step * CELL + pad, (maxX - minX + 1) * CELL - 2 * pad, CELL - 2 * pad);
      ctx.strokeStyle = pedraRustica ? "rgba(42,39,36,.94)" : "rgba(62,31,12,.92)";
      ctx.lineWidth = 1;
      ctx.strokeRect(
        horizontal ? step * CELL + gap : minX * CELL + gap,
        horizontal ? minY * CELL + gap : step * CELL + gap,
        horizontal ? CELL - 2 * gap : (maxX - minX + 1) * CELL - 2 * gap,
        horizontal ? (maxY - minY + 1) * CELL - 2 * gap : CELL - 2 * gap
      );
    }
    ctx.strokeStyle = preview ? "#ffe08a" : (pedraRustica ? "#302d2a" : "#4c2b14"); ctx.lineWidth = 2;
    ctx.strokeRect(minX * CELL + 1, minY * CELL + 1, (maxX - minX + 1) * CELL - 2, (maxY - minY + 1) * CELL - 2);
    ctx.restore();
  }

  function drawPortcullisEditor(cells, preview = false, valid = true) {
    if (!Array.isArray(cells) || !cells.length) return;
    const xs = cells.map(p => p[0]), ys = cells.map(p => p[1]);
    const minX = Math.min(...xs), maxX = Math.max(...xs), minY = Math.min(...ys), maxY = Math.max(...ys);
    const x = minX * CELL + CELL * .12, y = minY * CELL + CELL * .12;
    const w = (maxX - minX + 1) * CELL - CELL * .24, h = (maxY - minY + 1) * CELL - CELL * .24;
    const tint = preview ? (valid ? "#ffe08a" : "#ff6767") : "#b9a35d";
    ctx.save();
    ctx.fillStyle = preview ? "rgba(29,32,36,.82)" : "rgba(29,32,36,.90)";
    ctx.fillRect(x, y, w, h);
    ctx.strokeStyle = tint; ctx.lineWidth = Math.max(2, CELL * .055); ctx.strokeRect(x, y, w, h);
    ctx.strokeStyle = preview ? "rgba(215,220,225,.92)" : "#c3c7ca";
    ctx.lineWidth = Math.max(1, CELL * .035);
    if (maxX > minX) {
      for (let i = 1; i < maxX - minX + 1; i++) {
        const bx = minX * CELL + i * CELL;
        ctx.beginPath(); ctx.moveTo(bx, y + 1); ctx.lineTo(bx, y + h - 1); ctx.stroke();
      }
      for (let i = 0; i <= maxX - minX; i++) {
        const bx = minX * CELL + (i + .5) * CELL;
        ctx.beginPath(); ctx.moveTo(bx, y + 2); ctx.lineTo(bx, y + h - 2); ctx.stroke();
      }
    } else {
      for (let i = 0; i <= maxY - minY; i++) {
        const by = minY * CELL + (i + .5) * CELL;
        ctx.beginPath(); ctx.moveTo(x + 2, by); ctx.lineTo(x + w - 2, by); ctx.stroke();
      }
    }
    ctx.restore();
  }

  function render() {
    _refreshStoneRoadConnections();
    board.width = S.grid.w * CELL;
    board.height = S.grid.h * CELL;
    for (let y = 0; y < S.grid.h; y++) {
      for (let x = 0; x < S.grid.w; x++) {
        const tile = S.tiles[y][x];
        const mid = wallMaterialAt(x, y);
        const mm = mid ? matMeta(mid) : null;
        if (mm && mm.id === "duna_deserto") drawDunePreview(x, y);
        else if (mm && mm.id === "parede_terra") drawEarthWallPreview(x, y);
        else {
          ctx.fillStyle = mm ? mm.cor : (tile === WALL ? "#1d1812" : (tile === DOOR ? "#c8841f" : "#5a4a32"));
          ctx.fillRect(x * CELL, y * CELL, CELL - 1, CELL - 1);
        }
        if (tile === DOOR) {
          // A folha e a seta dourada giram sobre o centro. A seta indica a
          // frente da imagem e continua clara nas quatro orientações.
          const px = x * CELL, py = y * CELL, s = CELL - 1;
          const angle = doorBaseAngle(x, y) + doorRotationAt(x, y) * Math.PI / 2;
          ctx.save();
          ctx.translate(px + s / 2, py + s / 2); ctx.rotate(angle);
          const dw = s * .68, dh = s * .88;
          ctx.fillStyle = "#5c3319"; ctx.fillRect(-dw / 2, -dh / 2, dw, dh);
          ctx.strokeStyle = "#d7a34b"; ctx.lineWidth = Math.max(1, s * .055);
          ctx.strokeRect(-dw / 2, -dh / 2, dw, dh);
          ctx.beginPath(); ctx.moveTo(-dw / 2, -dh * .18); ctx.lineTo(dw / 2, -dh * .18); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(-dw / 2, dh * .18); ctx.lineTo(dw / 2, dh * .18); ctx.stroke();
          ctx.fillStyle = "#f0c867"; ctx.beginPath(); ctx.arc(dw * .24, 0, Math.max(1, s * .055), 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = "#ffe27a"; ctx.strokeStyle = "#3a2405"; ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(0, -s * .43); ctx.lineTo(-s * .12, -s * .25); ctx.lineTo(s * .12, -s * .25); ctx.closePath(); ctx.fill(); ctx.stroke();
          ctx.restore();
        }
        if (mid === "entulho") {            // marca de obstáculo
          ctx.fillStyle = "rgba(0,0,0,0.45)";
          ctx.fillRect(x * CELL + CELL * 0.3, y * CELL + CELL * 0.3, CELL * 0.4, CELL * 0.4);
        }
      }
    }
    for (const [anchor, cells] of Object.entries(S.portcullisGroups || {}))
      drawPortcullisEditor(cells);
    for (const [anchor, style] of Object.entries(S.doorStyles || {})) {
      if (style !== "portao_levadico" || S.portcullisGroups[anchor]) continue;
      drawPortcullisEditor([anchor.split(",").map(Number)]);
    }
    if (portcullisSpanDrag) {
      const cells = portcullisSpanCells(portcullisSpanDrag.start, portcullisSpanDrag.end);
      if (cells) drawPortcullisEditor(cells, true, validPortcullisSpan(cells, portcullisSpanSource));
    }
    for (let y = 0; y < S.grid.h; y++)
      for (let x = 0; x < S.grid.w; x++)
        if (S.tiles[y][x] === FLOOR || S.tiles[y][x] === DOOR) drawElevationEditor(x, y);
        else if (S.tiles[y][x] === WALL) drawWallHeightEditor(x, y);
    for (const bridge of S.pontes) drawBridgeEditor(bridge);
    if (S.ponteDrag) drawBridgeEditor({ inicio: S.ponteDrag.start, fim: S.ponteDrag.end,
      largura: S.ponteDrag.width, material: S.ponteDrag.material }, true);
    for (const r of S.rooms) {
      ctx.strokeStyle = r.locked ? "#e0683c" : "#8fb0e0";
      ctx.lineWidth = 2;
      ctx.strokeRect(r.x * CELL + 1, r.y * CELL + 1, r.w * CELL - 2, r.h * CELL - 2);
      ctx.fillStyle = "#9fb8d8"; ctx.font = "10px sans-serif"; ctx.textBaseline = "top";
      ctx.fillText((r.locked ? "🔒" : "") + r.role + "#" + r.id, r.x * CELL + 3, r.y * CELL + 3);
    }
    // Passagens ficam deliberadamente explícitas no editor (nunca no jogo normal).
    for (const sp of S.secretPassages) {
      const [sx, sy] = sp.pos;
      ctx.fillStyle = sp.type === "illusion" ? "rgba(80,210,255,.42)" : "rgba(185,100,255,.42)";
      ctx.fillRect(sx * CELL + 2, sy * CELL + 2, CELL - 4, CELL - 4);
      ctx.fillStyle = "#fff"; ctx.font = "15px sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.fillText(sp.type === "illusion" ? "◌" : "⚙", sx * CELL + CELL / 2, sy * CELL + CELL / 2);
    }
    for (const d of S.decorations) {
      ctx.strokeStyle = "#6ad0a0"; ctx.lineWidth = 1;
      for (const [tx, ty] of decorTiles(d)) ctx.strokeRect(tx * CELL + 2, ty * CELL + 2, CELL - 5, CELL - 5);
    }
    // Preview 2D: desenha o PNG da decoração cobrindo o footprint (se d.image disponível).
    // Chão (piso) primeiro → fica EMBAIXO; objetos empilhados desenham por cima.
    const _decorDrawOrder = [...S.decorations].sort((a, b) => (isFloorDecor(a) ? 0 : 1) - (isFloorDecor(b) ? 0 : 1));
    const roadOccupied = new Set(S.decorations.filter(d => d.type === FLOOR_STONE_ROAD_TYPE).map(d => d.pos.join(',')));
    for (const d of _decorDrawOrder) {
      if (!d.image) continue;
      const im = isWallDecor(d) ? wallImg(d.image) : objImg(d.image);
      if (!im) continue;
      const tiles = decorTiles(d);
      const _dm = decorMeta(d.type);
      if (_dm && _dm.special === "floor") {
        if (d.type === FLOOR_STONE_ROAD_TYPE && d.road_wide) {
          const source = objImg('caminho_pedras_terra_cruzamento.png');
          const tile = StoneRoad.wideTile(source, StoneRoad.neighborMask(roadOccupied, d.pos[0], d.pos[1]));
          if (tile) ctx.drawImage(tile, d.pos[0]*CELL, d.pos[1]*CELL, CELL, CELL);
          continue;
        }
        // Chão: preenche cada casa borda-a-borda (sem manter proporção).
        const roadAngle = d.type === FLOOR_STONE_ROAD_TYPE
          ? facingAngle2D(d.facing, d.type, d.image) : 0;
        for (const [tx, ty] of tiles) {
          if (!roadAngle) ctx.drawImage(im, tx * CELL, ty * CELL, CELL, CELL);
          else {
            ctx.save(); ctx.translate((tx + .5) * CELL, (ty + .5) * CELL); ctx.rotate(roadAngle);
            ctx.drawImage(im, -CELL / 2, -CELL / 2, CELL, CELL); ctx.restore();
          }
        }
        continue;
      }
      const minX = Math.min(...tiles.map(p => p[0])), maxX = Math.max(...tiles.map(p => p[0]));
      const minY = Math.min(...tiles.map(p => p[1])), maxY = Math.max(...tiles.map(p => p[1]));
      const px = minX * CELL + 2, py = minY * CELL + 2;
      const pw = (maxX - minX + 1) * CELL - 4, ph = (maxY - minY + 1) * CELL - 4;
      const vs = Array.isArray(d.vscale) ? d.vscale : [1, 1];
      const vo = Array.isArray(d.voffset) ? d.voffset : [0, 0];
      const ox = Math.max(-.45, Math.min(.45, Number(vo[0]) || 0)) * CELL;
      const oy = Math.max(-.45, Math.min(.45, Number(vo[1]) || 0)) * CELL;
      const ang = facingAngle2D(d.facing, d.type, d.image);
      if (ang === 0) {
        // Escala visual: altura cresce para cima (âncora na base), largura centralizada.
        const dw = pw * vs[0], dh = ph * vs[1];
        ctx.drawImage(im, px + ox + pw / 2 - dw / 2, py + oy + ph - dh, dw, dh);
      } else {
        // Girado: encaixa no frame local (caixa trocada p/ 90°/270°), proporção do PNG,
        // e gira sobre o centro do footprint.
        const rot90 = (ang === Math.PI / 2 || ang === -Math.PI / 2);
        const boxW = rot90 ? ph : pw, boxH = rot90 ? pw : ph;
        const ar = im.naturalWidth / im.naturalHeight;
        let dw = boxW, dh = boxW / ar;
        if (dh > boxH) { dh = boxH; dw = boxH * ar; }
        dw *= vs[0]; dh *= vs[1];
        ctx.save();
        ctx.translate(px + ox + pw / 2, py + oy + ph / 2);
        ctx.rotate(ang);
        ctx.drawImage(im, -dw / 2, -dh / 2, dw, dh);
        ctx.restore();
      }
      if (d.type === "tocha_parede" || d.type === "braseiro_parede") {
        ctx.save(); ctx.font = `${Math.floor(CELL * .34)}px serif`;
        ctx.textAlign = "center"; ctx.textBaseline = "middle";
        ctx.fillText("🔥", (d.pos[0] + .5) * CELL, (d.pos[1] + .20) * CELL);
        ctx.restore();
      }
    }
    // Preview 2D: PNG da armadilha (se houver) cobrindo a casa, proporção preservada.
    for (const trap of S.traps) {
      if (!trap.image) continue;
      const im = objImg(trap.image);
      if (!im) continue;
      const px = trap.pos[0] * CELL + 2, py = trap.pos[1] * CELL + 2, sz = CELL - 4;
      const ar = im.naturalWidth / im.naturalHeight;
      let dw = sz, dh = sz / ar;
      if (dh > sz) { dh = sz; dw = sz * ar; }
      ctx.drawImage(im, px + (sz - dw) / 2, py + (sz - dh) / 2, dw, dh);
    }
    ctx.font = "16px sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
    for (let y = 0; y < S.grid.h; y++) {
      for (let x = 0; x < S.grid.w; x++) {
        const e = emojiForCell(x, y);
        if (e) ctx.fillText(e, x * CELL + CELL / 2, y * CELL + CELL / 2);
      }
    }
    // Saídas das armadilhas de teletransporte: visíveis apenas no editor para
    // facilitar conferir o ponto configurado antes de salvar a masmorra.
    ctx.fillStyle = "#78d9ff"; ctx.font = "bold 15px sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
    for (const trap of S.traps) {
      if (trap.tipo !== "armadilha_teletransporte" || !Array.isArray(trap.saida)) continue;
      ctx.fillText("⇱", trap.saida[0] * CELL + CELL / 2, trap.saida[1] * CELL + CELL / 2);
    }
    for (const d of S.decorations) {
      const trap = d.trap;
      if (!trap || trap.tipo !== "armadilha_teletransporte" || !Array.isArray(trap.saida)) continue;
      ctx.fillText("⇱", trap.saida[0] * CELL + CELL / 2, trap.saida[1] * CELL + CELL / 2);
    }
    ctx.textAlign = "start";
    // Marcadores de fala de NPC: pequeno 💬 no canto superior-esquerdo da casa
    // (não conflita com o emoji central de monstro/baú que possa dividir a casa).
    ctx.font = "11px sans-serif"; ctx.textAlign = "left"; ctx.textBaseline = "top";
    for (const f of S.falas) {
      ctx.fillText("💬", f.pos[0] * CELL + 2, f.pos[1] * CELL + 1);
    }
    // Selo 🔎 nos objetos com esconderijo (conteúdo que só aparece depois de notado):
    // canto superior-esquerdo do objeto, num disco escuro para ler sobre qualquer arte.
    for (const d of S.decorations) {
      if (!d.loot || !d.escondido) continue;
      const tiles = decorTiles(d);
      if (!tiles.length) continue;
      const minX = Math.min(...tiles.map(p => p[0])), minY = Math.min(...tiles.map(p => p[1]));
      const bx = minX * CELL + 9, by = minY * CELL + 9;
      ctx.save();
      ctx.fillStyle = "rgba(20,14,8,.82)"; ctx.strokeStyle = "#ffd86a"; ctx.lineWidth = 1.25;
      ctx.beginPath(); ctx.arc(bx, by, 8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.font = "10px sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.fillText("🔎", bx, by + .5);
      ctx.restore();
    }
    ctx.textAlign = "start"; ctx.textBaseline = "middle";
    // Emojis de decorações com escala visual: desenhados à parte, ancorados na
    // base-centro do footprint e crescendo para cima.
    for (const d of S.decorations) {
      const vs = Array.isArray(d.vscale) ? d.vscale : null;
      if (!vs || (vs[0] === 1 && vs[1] === 1)) continue;
      if (d.image && (isWallDecor(d) ? wallImg(d.image) : objImg(d.image))) continue;
      const m = decorMeta(d.type); const emoji = m ? m.emoji : "🪑";
      const tiles = decorTiles(d);
      const minX = Math.min(...tiles.map(p => p[0])), maxX = Math.max(...tiles.map(p => p[0]));
      const maxY = Math.max(...tiles.map(p => p[1]));
      const vo = Array.isArray(d.voffset) ? d.voffset : [0, 0];
      const cx = (minX + (maxX - minX + 1) / 2) * CELL + Math.max(-.45, Math.min(.45, Number(vo[0]) || 0)) * CELL;
      const baseY = (maxY + 1) * CELL - 4 + Math.max(-.45, Math.min(.45, Number(vo[1]) || 0)) * CELL;
      ctx.save();
      ctx.font = (16 * Math.max(vs[0], vs[1])) + "px sans-serif";
      ctx.textAlign = "center"; ctx.textBaseline = "alphabetic";
      ctx.fillText(emoji, cx, baseY);
      ctx.restore();
    }
    // Preview da miniatura e do footprint dos monstros. A posição salva é a
    // âncora do monstro; a imagem fica no centro geométrico das casas ocupadas.
    for (const m of S.monsters) {
      const tiles = monsterTiles(m);
      if (!tiles.length) continue;
      const minX = Math.min(...tiles.map(p => p[0])), maxX = Math.max(...tiles.map(p => p[0]));
      const minY = Math.min(...tiles.map(p => p[1])), maxY = Math.max(...tiles.map(p => p[1]));
      const fw = maxX - minX + 1, fh = maxY - minY + 1;
      const cx = (minX + fw / 2) * CELL, cy = (minY + fh / 2) * CELL;
      const vs = Array.isArray(m.vscale) ? m.vscale : null;
      const sx = Math.max(.2, Math.min(4, Number(vs && vs[0]) || 1));
      const sy = Math.max(.2, Math.min(4, Number(vs && vs[1]) || 1));
      if (fw > 1 || fh > 1) {
        ctx.save();
        ctx.fillStyle = "rgba(188,74,90,.14)";
        ctx.strokeStyle = "rgba(255,166,132,.82)";
        ctx.lineWidth = 1.5;
        for (const [tx, ty] of tiles) {
          ctx.fillRect(tx * CELL + 2, ty * CELL + 2, CELL - 4, CELL - 4);
          ctx.strokeRect(tx * CELL + 2, ty * CELL + 2, CELL - 4, CELL - 4);
        }
        ctx.restore();
      }
      const im = monsterImg(monsterImageName(m));
      ctx.save();
      if (im) {
        const ar = im.naturalWidth / im.naturalHeight;
        const maxW = fw * CELL * .90 * sx, maxH = fh * CELL * .90 * sy;
        let dw = maxW, dh = dw / ar;
        if (dh > maxH) { dh = maxH; dw = dh * ar; }
        const baseY = (minY + fh) * CELL - 4;
        ctx.drawImage(im, cx - dw / 2, baseY - dh, dw, dh);
      } else {
        const meta = monsterMeta(m);
        const emoji = meta ? meta.emoji : "👹";
        ctx.translate(cx, (minY + fh) * CELL - 5);
        ctx.scale(sx, sy); ctx.font = `${Math.min(30, 16 * Math.max(fw, fh))}px sans-serif`;
        ctx.textAlign = "center"; ctx.textBaseline = "alphabetic";
        ctx.fillText(emoji, 0, 0);
      }
      ctx.restore();
      if (monsterCanFly(m)) {
        const meta = monsterFlightMeta(m) || {};
        const altitude = altitudeClamp(m.altura, altitudeClamp(meta.altura_inicial, 2));
        ctx.save();
        ctx.fillStyle = "#8ed8ff"; ctx.font = "bold 11px sans-serif";
        ctx.textAlign = "center"; ctx.textBaseline = "bottom";
        ctx.fillText("↑" + altitude, cx, (minY + fh) * CELL - 6 - Math.max(0, sy - 1) * CELL * .25);
        ctx.restore();
      }
    }
    drawEntityMarkers();
    if (S.entrance) drawStairs(S.entrance.x, S.entrance.y, "#69bde9", true);
    if (S.exit) drawStairs(S.exit.x, S.exit.y, "#e5b653", false);
    if (S.sel && S.sel.kind === "monster" && S.sel.ref) {
      const tiles = monsterTiles(S.sel.ref);
      const minX = Math.min(...tiles.map(p => p[0])), maxX = Math.max(...tiles.map(p => p[0]));
      const minY = Math.min(...tiles.map(p => p[1])), maxY = Math.max(...tiles.map(p => p[1]));
      ctx.strokeStyle = "#ffd86a"; ctx.lineWidth = 2;
      ctx.strokeRect(minX * CELL + 1.5, minY * CELL + 1.5, (maxX - minX + 1) * CELL - 3, (maxY - minY + 1) * CELL - 3);
      const label = (maxX - minX + 1) + "×" + (maxY - minY + 1);
      ctx.font = "11px sans-serif"; ctx.textAlign = "left"; ctx.textBaseline = "top";
      ctx.fillStyle = "rgba(0,0,0,0.6)"; ctx.fillRect(minX * CELL + 2, minY * CELL + 2, ctx.measureText(label).width + 5, 13);
      ctx.fillStyle = "#ffd86a"; ctx.fillText(label, minX * CELL + 4, minY * CELL + 3);
      ctx.textAlign = "start";
    } else if (S.sel && S.sel.kind === "bridge" && S.sel.ref) {
      const tiles = bridgeTilesOf(S.sel.ref);
      if (tiles.length) {
        const minX = Math.min(...tiles.map(p => p[0])), maxX = Math.max(...tiles.map(p => p[0]));
        const minY = Math.min(...tiles.map(p => p[1])), maxY = Math.max(...tiles.map(p => p[1]));
        ctx.strokeStyle = "#ffd86a"; ctx.lineWidth = 2; ctx.setLineDash([4, 2]);
        ctx.strokeRect(minX * CELL + 1.5, minY * CELL + 1.5, (maxX - minX + 1) * CELL - 3, (maxY - minY + 1) * CELL - 3);
        ctx.setLineDash([]);
      }
    } else if (S.sel && S.sel.kind === "decor" && S.sel.ref) {
      // Referência: contorno do footprint realçado + rótulo W×H (casas efetivas).
      const tiles = decorTiles(S.sel.ref);
      const minX = Math.min(...tiles.map(p => p[0])), maxX = Math.max(...tiles.map(p => p[0]));
      const minY = Math.min(...tiles.map(p => p[1])), maxY = Math.max(...tiles.map(p => p[1]));
      ctx.strokeStyle = "#ffd86a"; ctx.lineWidth = 2;
      ctx.strokeRect(minX * CELL + 1.5, minY * CELL + 1.5, (maxX - minX + 1) * CELL - 3, (maxY - minY + 1) * CELL - 3);
      const [ew, eh] = decorEffSizeOf(S.sel.ref);
      const label = ew + "×" + eh;
      ctx.font = "11px sans-serif"; ctx.textAlign = "left"; ctx.textBaseline = "top";
      const lx = minX * CELL + 3, ly = minY * CELL + 3;
      const tw = ctx.measureText(label).width;
      ctx.fillStyle = "rgba(0,0,0,0.6)"; ctx.fillRect(lx - 1, ly - 1, tw + 4, 13);
      ctx.fillStyle = "#ffd86a"; ctx.fillText(label, lx + 1, ly);
      ctx.textAlign = "start";
      drawDecorFrontMarker(S.sel.ref);
    } else if (S.sel && S.sel.pos) {
      ctx.strokeStyle = "#ffd86a"; ctx.lineWidth = 2;
      ctx.strokeRect(S.sel.pos[0] * CELL + 1, S.sel.pos[1] * CELL + 1, CELL - 3, CELL - 3);
    }
    const drawRegionOutline = (area, color, fill) => {
      if (!area) return;
      ctx.save(); ctx.setLineDash([5, 3]); ctx.lineWidth = 2;
      ctx.fillStyle = fill; ctx.strokeStyle = color;
      ctx.fillRect(area.x * CELL + 1, area.y * CELL + 1, area.w * CELL - 2, area.h * CELL - 2);
      ctx.strokeRect(area.x * CELL + 1, area.y * CELL + 1, area.w * CELL - 2, area.h * CELL - 2);
      ctx.setLineDash([]); ctx.restore();
    };
    if (regionSelection) drawRegionOutline(regionSelection, "#ffd86a", "rgba(255,216,106,.10)");
    if (regionDrag) {
      const x = Math.min(regionDrag.x0, regionDrag.x1), y = Math.min(regionDrag.y0, regionDrag.y1);
      drawRegionOutline({ x, y, w: Math.abs(regionDrag.x1 - regionDrag.x0) + 1, h: Math.abs(regionDrag.y1 - regionDrag.y0) + 1 }, "#79d6ff", "rgba(75,180,230,.12)");
    }
    if (regionMoveDrag?.target && regionMoveDrag.clip) {
      drawRegionOutline({ x: regionMoveDrag.target[0], y: regionMoveDrag.target[1],
        w: regionMoveDrag.selection.w, h: regionMoveDrag.selection.h },
        regionMoveDrag.valid ? "#72e6a1" : "#ed7777",
        regionMoveDrag.valid ? "rgba(67,180,111,.15)" : "rgba(210,75,75,.15)");
    } else if (regionClipboard && lastPointerCell && (!regionSelection
        || lastPointerCell[0] < regionSelection.x || lastPointerCell[0] >= regionSelection.x + regionSelection.w
        || lastPointerCell[1] < regionSelection.y || lastPointerCell[1] >= regionSelection.y + regionSelection.h)) {
      const valid = _regionCanPaste(regionClipboard, lastPointerCell);
      drawRegionOutline({ x: lastPointerCell[0], y: lastPointerCell[1], w: regionClipboard.w, h: regionClipboard.h },
        valid ? "#72e6a1" : "#ed7777", valid ? "rgba(67,180,111,.13)" : "rgba(210,75,75,.13)");
    }
    if (decorClipboard && lastPointerCell && !_drag && !regionClipboard) drawClipboardPreview();
    if (S.tool === "portao" && lastPointerCell) {
      const [x, y] = lastPointerCell, horizontal = S.portaoDirecao === "horizontal";
      const w = horizontal ? S.portaoLargura : 1, h = horizontal ? 1 : S.portaoLargura;
      const valid = !!portcullisPlacementCells(x, y, S.portaoLargura, S.portaoDirecao);
      drawRegionOutline({x, y, w, h}, valid ? "#72e6a1" : "#ed7777", valid ? "rgba(67,180,111,.15)" : "rgba(210,75,75,.15)");
    }
    if (decorAreaPaint) drawDecorAreaPreview(decorAreaPaint);
    if (elevationAreaPaint) drawElevationAreaPreview(elevationAreaPaint);
    if (gradeEsgotoDrag) drawGradeEsgotoPreview(gradeEsgotoDrag);
    if (stoneRoadStroke) {
      ctx.save(); ctx.fillStyle = "rgba(75,180,230,.32)";
      ctx.strokeStyle = "#79d6ff"; ctx.lineWidth = 2;
      for (const [x, y] of stoneRoadStrokeCells()) {
        ctx.fillRect(x * CELL + 1, y * CELL + 1, CELL - 2, CELL - 2);
        ctx.strokeRect(x * CELL + 1, y * CELL + 1, CELL - 2, CELL - 2);
      }
      ctx.restore();
    }
    if (_drag && _drag.candidate) drawDragPreview();
    if (document.getElementById("status")) updateStatus();
  }

  function drawClipboardPreview() {
    const d = cloneDecor(decorClipboard);
    d.pos = lastPointerCell.slice();
    const valid = decorWouldFit(d, d.pos, decorBaseSize(d), d.facing || [0, 1]);
    ctx.save();
    ctx.setLineDash([4, 3]); ctx.lineWidth = 2;
    ctx.strokeStyle = valid ? "#72e6a1" : "#ed7777";
    ctx.fillStyle = valid ? "rgba(67,180,111,0.16)" : "rgba(210,75,75,0.16)";
    for (const [tx, ty] of decorTiles(d)) {
      if (tx < 0 || ty < 0 || tx >= S.grid.w || ty >= S.grid.h) continue;
      ctx.fillRect(tx * CELL + 2, ty * CELL + 2, CELL - 4, CELL - 4);
      ctx.strokeRect(tx * CELL + 2, ty * CELL + 2, CELL - 4, CELL - 4);
    }
    ctx.setLineDash([]); ctx.restore();
  }

  function drawDecorAreaPreview(area) {
    if (!area || !decorClipboard) return;
    const minX = Math.min(area.x0, area.x1), minY = Math.min(area.y0, area.y1);
    const w = Math.abs(area.x1 - area.x0) + 1, h = Math.abs(area.y1 - area.y0) + 1;
    ctx.save();
    ctx.setLineDash([5, 3]); ctx.lineWidth = 2; ctx.strokeStyle = "#72e6a1";
    ctx.fillStyle = "rgba(67,180,111,.10)";
    ctx.fillRect(minX * CELL + 1, minY * CELL + 1, w * CELL - 2, h * CELL - 2);
    ctx.strokeRect(minX * CELL + 1, minY * CELL + 1, w * CELL - 2, h * CELL - 2);
    ctx.setLineDash([]); ctx.restore();
  }

  function drawGradeEsgotoPreview(area) {
    if (!area) return;
    const x = Math.min(area.start[0], area.end[0]), y = Math.min(area.start[1], area.end[1]);
    const w = Math.abs(area.end[0] - area.start[0]) + 1;
    const h = Math.abs(area.end[1] - area.start[1]) + 1;
    const sample = { type: "grade_esgoto", pos: [x, y], size: [w, h], facing: [0, 1] };
    const valid = gradeEsgotoValida(sample);
    ctx.save(); ctx.lineWidth = 2;
    ctx.strokeStyle = valid ? "#72e6a1" : "#ed7777";
    ctx.fillStyle = valid ? "rgba(67,180,111,.22)" : "rgba(210,75,75,.22)";
    ctx.fillRect(x * CELL + 1, y * CELL + 1, w * CELL - 2, h * CELL - 2);
    ctx.strokeRect(x * CELL + 1, y * CELL + 1, w * CELL - 2, h * CELL - 2);
    ctx.restore();
  }

  // Preview do destino durante o arrasto: contorno verde (válido) / vermelho.
  function drawDragPreview() {
    if (!_drag || !_drag.candidate) return;
    const [ax, ay] = _drag.candidate;
    const tiles = _drag.sel.kind === "decor"
      ? tilesFor([ax, ay], decorBaseSize(_drag.sel.ref), _drag.sel.ref.facing)
      : _drag.sel.kind === "monster"
        ? monsterTiles(_drag.sel.ref, [ax, ay])
        : [[ax, ay]];
    ctx.strokeStyle = _drag.valid ? "#6ad06a" : "#d05a5a"; ctx.lineWidth = 2;
    for (const [tx, ty] of tiles) {
      if (tx < 0 || ty < 0 || tx >= S.grid.w || ty >= S.grid.h) continue;
      ctx.strokeRect(tx * CELL + 1, ty * CELL + 1, CELL - 2, CELL - 2);
    }
  }

  const TOOLS = [
    { id: "wall", group: "tiles" },
    { id: "floor", group: "tiles" },
    { id: "door", group: "tiles" },
    { id: "portao", group: "tiles" },
    { id: "altura", group: "tiles" },
    { id: "ponte", group: "tiles" },
    { id: "entrance", group: "entidades" },
    { id: "hero_spawn", group: "entidades" },
    { id: "exit", group: "entidades" },
    { id: "route_exit", group: "entidades" },
    { id: "monster", group: "entidades" },
    { id: "chest", group: "entidades" },
    { id: "trap", group: "entidades" },
    { id: "prisoner", group: "entidades" },
    { id: "decor", group: "entidades" },
    { id: "secret_mechanism", group: "entidades" },
    { id: "illusion_wall", group: "entidades" },
    { id: "fala", group: "entidades" },
    { id: "room", group: "acoes" },
    { id: "select", group: "acoes" },
    { id: "erase", group: "acoes" },
  ];

  function buildToolbar() {
    const tb = document.getElementById("toolbar");
    tb.innerHTML = "";
    let lastGroup = null;
    const visibleTools = TOOLS.filter(tool => !(S.startMode === "hero_spawns" && tool.id === "entrance"));
    for (const tool of visibleTools) {
      if (tool.group !== lastGroup) {
        if (lastGroup) { const s = document.createElement("span"); s.className = "sep"; tb.appendChild(s); }
        const g = document.createElement("span"); g.className = "group-label"; g.textContent = t("ui.editor.masmorra.grupo." + tool.group); tb.appendChild(g);
        lastGroup = tool.group;
      }
      const b = document.createElement("button");
      b.textContent = t("ui.editor.masmorra.ferramenta." + tool.id); b.dataset.tool = tool.id;
      if (tool.id === "select") b.title = t("ui.editor.masmorra.ferramenta.select_hint");
      if (tool.id === S.tool) b.classList.add("active");
      b.onclick = () => {
        S.tool = tool.id;
        if (tool.id !== "select") regionSelection = null;
        if (tool.id === "hero_spawn") { S.startMode = "hero_spawns"; S.entrance = null; }
        if (tool.id === "entrance") S.startMode = "entrance";
        buildToolbar(); renderPanel(); render(); updateStatus();
      };
      tb.appendChild(b);
    }
    if (S.tool === "hero_spawn") {
      const sel = document.createElement("select");
      sel.id = "hero-spawn-class";
      sel.innerHTML = HERO_SPAWN_META.map(h =>
        `<option value="${h.id}"${h.id === S.heroSpawnClass ? " selected" : ""}>${h.emoji} ${nomeCat("classe", h.id, h.id)}</option>`).join("");
      sel.onchange = e => { S.heroSpawnClass = e.target.value; renderPanel(); };
      tb.appendChild(sel);
      const hint = document.createElement("small");
      hint.textContent = t("ui.editor.masmorra.barra.hint_heroi");
      hint.style.color = "#b9a87f";
      hint.style.marginLeft = "6px";
      tb.appendChild(hint);
    }
    if (S.tool === "route_exit") {
      if (!S.routeExitRouteId && S.routes.length) S.routeExitRouteId = S.routes[0].id;
      const routeSelect = document.createElement("select");
      routeSelect.id = "route-exit-route";
      routeSelect.innerHTML = S.routes.map(r => `<option value="${r.id}"${r.id === S.routeExitRouteId ? " selected" : ""}>${r.name}</option>`).join("");
      routeSelect.onchange = e => { S.routeExitRouteId = e.target.value; buildToolbar(); };
      tb.appendChild(routeSelect);
      const addRoute = document.createElement("button");
      addRoute.type = "button"; addRoute.textContent = t("ui.editor.masmorra.rotas.adicionar");
      addRoute.onclick = () => {
        const name = window.prompt(t("ui.editor.masmorra.rotas.nome_prompt"));
        if (!name || !name.trim()) return;
        const id = "rota_" + S.nextRouteId++;
        S.routes.push({ id, name: name.trim().slice(0, 80), monster_policy: "persistir_derrotas" });
        S.routeExitRouteId = id; buildToolbar(); renderPanel(); updateStatus();
      };
      tb.appendChild(addRoute);
      const policy = document.createElement("select"); policy.id = "route-exit-policy";
      policy.innerHTML = `<option value="persistir_derrotas">${t("ui.editor.masmorra.rotas.persistir")}</option><option value="reaparecer">${t("ui.editor.masmorra.rotas.reaparecer")}</option>`;
      const activeRoute = S.routes.find(r => r.id === S.routeExitRouteId);
      if (activeRoute) policy.value = activeRoute.monster_policy;
      policy.onchange = e => { const r = S.routes.find(x => x.id === S.routeExitRouteId); if (r) r.monster_policy = e.target.value; };
      policy.disabled = !activeRoute; tb.appendChild(policy);
    }
    if (S.tool === "trap") {
      const trapSelect = document.createElement("select");
      trapSelect.id = "trap-type-tool";
      trapSelect.innerHTML = CAT.traps.filter(tr => !tr.apenas_objeto).map(tr =>
        `<option value="${tr.tipo}"${tr.tipo === S.trapType ? " selected" : ""}>${tr.icone || "⚠️"} ${nomeCat("armadilha", tr.tipo, tr.nome)}</option>`).join("");
      trapSelect.onchange = e => {
        S.trapType = e.target.value;
        const info = document.getElementById("trap-tool-info");
        if (info) info.innerHTML = trapCharacteristicsHTML(CAT.traps.find(tr => tr.tipo === S.trapType), true);
      };
      tb.appendChild(trapSelect);
      const info = document.createElement("div");
      info.id = "trap-tool-info";
      info.innerHTML = trapCharacteristicsHTML(CAT.traps.find(tr => tr.tipo === S.trapType), true);
      tb.appendChild(info);
    }
    if (S.tool === "decor") {
      const sel = document.createElement("select");
      sel.id = "decor-type";
      const floor = CAT.decorations.filter(d => d.special !== "wall");
      const walls = CAT.decorations.filter(d => d.special === "wall");
      sel.innerHTML = `<optgroup label="${t("ui.editor.masmorra.barra.decor_chao")}">${floor.map(d =>
        `<option value="${d.type}"${d.type === S.decorType ? " selected" : ""}>${d.emoji} ${nomeCat("decor", d.type, d.nome)}</option>`).join("")}</optgroup><optgroup label="${t("ui.editor.masmorra.barra.decor_parede")}">${walls.map(d =>
        `<option value="${d.type}"${d.type === S.decorType ? " selected" : ""}>${d.emoji} ${nomeCat("decor", d.type, d.nome)}</option>`).join("")}</optgroup>`;
      sel.onchange = e => { S.decorType = e.target.value; S.decorFacing = [0, 1]; buildToolbar(); render(); };
      tb.appendChild(sel);
      if (S.decorType === "grade_esgoto") {
        const hint = document.createElement("small");
        hint.textContent = t("ui.editor.masmorra.barra.grade_esgoto_arraste");
        hint.style.color = "#b9a87f";
        tb.appendChild(hint);
      }
      const rot = document.createElement("button");
      rot.textContent = t("ui.editor.masmorra.barra.girar_90");
      rot.onclick = () => { rotateDecorPending(); };
      tb.appendChild(rot);
      const brush = document.createElement("button");
      brush.textContent = decorBrushActive ? t("ui.editor.masmorra.barra.pincel_ativo") : t("ui.editor.masmorra.barra.pincel_usar");
      brush.disabled = !decorClipboard && !(S.sel && S.sel.kind === "decor");
      brush.title = t("ui.editor.masmorra.barra.pincel_title");
      brush.onclick = () => { activateDecorBrush(); };
      tb.appendChild(brush);
      if (decorBrushActive) {
        const hint = document.createElement("small");
        hint.textContent = t("ui.editor.masmorra.barra.arraste_preencher");
        hint.style.color = "#b9a87f";
        tb.appendChild(hint);
      }
    }
    if (S.sel && S.sel.kind === "door") {
      const rot = document.createElement("button");
      rot.textContent = t("ui.editor.masmorra.barra.porta_girar");
      rot.title = t("ui.editor.masmorra.barra.porta_girar_title");
      rot.onclick = rotateDoorSelected;
      tb.appendChild(rot);
    }
    if (S.tool === "floor" || S.tool === "wall") {
      const isWall = S.tool === "wall";
      const opts = MAT.filter(m => isWall
        ? (m.categoria === "parede" || m.id === "entulho")
        : (m.categoria === "piso" && m.id !== "entulho"));
      const cur = isWall ? S.matWall : S.matFloor;
      const sel = document.createElement("select");
      sel.id = "mat-id";
      sel.innerHTML = opts.map(m =>
        `<option value="${m.id}"${m.id === cur ? " selected" : ""}>${m.categoria === "parede" ? "🧱" : (m.id === "entulho" ? "⛰️" : "▦")} ${nomeMaterial(m)}${Number(m.custo_mov) > 1 ? t("ui.editor.masmorra.barra.movimento_penalidade", { n: Number(m.custo_mov) - 1 }) : ""}</option>`).join("")
        + (!isWall ? `<option value="${FLOOR_STONE_ROAD}"${cur === FLOOR_STONE_ROAD ? " selected" : ""}>🪨 ${nomeCat("decor", FLOOR_STONE_ROAD_TYPE, "Caminho de pedra na terra")}</option>` : "");
      sel.onchange = e => { if (isWall) S.matWall = e.target.value; else S.matFloor = e.target.value; buildToolbar(); };
      tb.appendChild(sel);
      if (!isWall && cur === FLOOR_STONE_ROAD) {
        const label = document.createElement("label"); label.textContent = t("ui.editor.masmorra.barra.largura_caminho");
        const width = document.createElement("select"); width.id = "stone-road-width";
        for (let n = 1; n <= 5; n++) {
          const option = document.createElement("option"); option.value = String(n);
          option.textContent = String(n); option.selected = n === S.stoneRoadWidth; width.appendChild(option);
        }
        width.onchange = e => { S.stoneRoadWidth = Number(e.target.value); };
        label.appendChild(width); tb.appendChild(label);
      }
      const fill = document.createElement("button");
      fill.textContent = S.matFill ? t("ui.editor.masmorra.barra.balde_on") : t("ui.editor.masmorra.barra.balde_off");
      fill.title = t("ui.editor.masmorra.barra.balde_title");
      fill.onclick = () => { S.matFill = !S.matFill; buildToolbar(); };
      tb.appendChild(fill);
    }
    if (S.tool === "altura") {
      const level = document.createElement("select");
      level.id = "terrain-height-value";
      // Gerado a partir do intervalo, não escrito à mão: mexer em ELEVACAO_MIN/MAX
      // passa a bastar. Os rótulos nomeiam só os degraus baixos, que são os que
      // o autor distingue de olho; daí para cima o número já diz tudo.
      const NOME_NIVEL_CHAVE = { "-1": "depressao", 0: "nivelar", 1: "elevado", 2: "muito_elevado" };
      const niveis = [];
      for (let n = ELEVACAO_MAX; n >= ELEVACAO_MIN; n--) niveis.push(n);
      level.innerHTML = niveis.map(n => {
        const sinal = n > 0 ? "+" + n : (n < 0 ? "−" + Math.abs(n) : "0");
        const chaveNivel = NOME_NIVEL_CHAVE[n];
        const nome = chaveNivel ? t("ui.editor.masmorra.barra.nivel." + chaveNivel) : "";
        return `<option value="${n}"${n === Number(S.elevacaoValor) ? " selected" : ""}>${sinal} · ${nome || t("ui.editor.masmorra.barra.nivel_generico", { n })}</option>`;
      }).join("");
      level.onchange = e => { S.elevacaoValor = Number(e.target.value); render(); };
      tb.appendChild(level);
      const dicaParede = document.createElement("span");
      dicaParede.style.cssText = "font-size:11px;opacity:.75;margin-left:6px;max-width:260px;line-height:1.2";
      dicaParede.textContent = t("ui.editor.masmorra.barra.altura_parede_dica");
      tb.appendChild(dicaParede);
      const transition = document.createElement("select");
      transition.id = "terrain-height-transition";
      transition.title = t("ui.editor.masmorra.barra.transicao_title");
      transition.innerHTML = `<option value="rampa"${S.transicaoAltura === "rampa" ? " selected" : ""}>${t("ui.editor.masmorra.barra.transicao_rampa")}</option><option value="declive"${S.transicaoAltura === "declive" ? " selected" : ""}>${t("ui.editor.masmorra.barra.transicao_declive")}</option>`;
      transition.onchange = e => { S.transicaoAltura = e.target.value === "declive" ? "declive" : "rampa"; render(); };
      tb.appendChild(transition);
      const hint = document.createElement("small");
      hint.textContent = t("ui.editor.masmorra.barra.altura_hint");
      hint.style.color = "#b9a87f"; hint.style.marginLeft = "6px";
      tb.appendChild(hint);
    }
    if (S.tool === "ponte") {
      const width = document.createElement("select");
      width.id = "bridge-width";
      width.innerHTML = [1, 2, 3].map(n => `<option value="${n}"${n === S.ponteLargura ? " selected" : ""}>${t(n > 1 ? "ui.editor.masmorra.barra.ponte_largura_plural" : "ui.editor.masmorra.barra.ponte_largura_singular", { n })}</option>`).join("");
      width.onchange = e => { S.ponteLargura = Math.max(1, Math.min(3, Number(e.target.value) | 0)); render(); };
      tb.appendChild(width);
      const material = document.createElement("select");
      material.id = "bridge-material";
      material.innerHTML = `<option value="madeira"${S.ponteMaterial === "madeira" ? " selected" : ""}>${t("ui.editor.masmorra.barra.ponte_material_madeira")}</option><option value="pedra_rustica"${S.ponteMaterial === "pedra_rustica" ? " selected" : ""}>${t("ui.editor.masmorra.barra.ponte_material_pedra")}</option>`;
      material.onchange = e => { S.ponteMaterial = e.target.value === "pedra_rustica" ? "pedra_rustica" : "madeira"; render(); };
      tb.appendChild(material);
      const hint = document.createElement("small");
      hint.textContent = t("ui.editor.masmorra.barra.ponte_hint");
      hint.style.color = "#b9a87f"; hint.style.marginLeft = "6px";
      tb.appendChild(hint);
    }
    if (S.tool === "portao") {
      const width = document.createElement("input"); width.type = "number"; width.id = "portcullis-width";
      width.min = "1"; width.max = String(Math.max(S.grid.w, S.grid.h)); width.value = String(S.portaoLargura);
      width.title = t("ui.editor.masmorra.barra.portao_largura"); width.setAttribute("aria-label", width.title);
      width.onchange = e => { S.portaoLargura = Math.max(1, Math.min(Math.max(S.grid.w,S.grid.h), Number(e.target.value) | 0)); e.target.value = S.portaoLargura; render(); };
      const widthLabel = document.createElement("label"); widthLabel.textContent = t("ui.editor.masmorra.barra.portao_largura") + ": ";
      widthLabel.appendChild(width); tb.appendChild(widthLabel);
      const direction = document.createElement("select"); direction.id = "portcullis-direction";
      direction.innerHTML = `<option value="horizontal">${t("ui.editor.masmorra.barra.portao_horizontal")}</option><option value="vertical">${t("ui.editor.masmorra.barra.portao_vertical")}</option>`;
      direction.value = S.portaoDirecao; direction.onchange = e => { S.portaoDirecao = e.target.value; render(); };
      tb.appendChild(direction);
    }
  }

  function cellFromEvent(ev) {
    const r = board.getBoundingClientRect();
    const x = Math.floor((ev.clientX - r.left) / (r.width / S.grid.w));
    const y = Math.floor((ev.clientY - r.top) / (r.height / S.grid.h));
    if (x < 0 || y < 0 || x >= S.grid.w || y >= S.grid.h) return null;
    return [x, y];
  }

  function roomBorderTouches(r, x, y) {
    // (x,y) é casa de porta válida para a sala r se for adjacente (ortogonal) a
    // uma casa da borda do retângulo da sala, ou estiver na própria borda.
    for (const [dx, dy] of [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const bx = x + dx, by = y + dy;
      const onEdge = (bx === r.x || bx === r.x + r.w - 1 || by === r.y || by === r.y + r.h - 1);
      const inside = bx >= r.x && bx < r.x + r.w && by >= r.y && by < r.y + r.h;
      if (inside && onEdge) return true;
    }
    return false;
  }
  function doorLink(x, y) {
    for (const r of S.rooms) {
      if (roomBorderTouches(r, x, y) && !r.doors.some(d => d[0] === x && d[1] === y))
        r.doors.push([x, y]);
    }
  }
  function doorConditionAt(x, y) {
    return S.doorConditions[doorKey(x, y)] || null;
  }
  function setDoorConditionGroup(x, y, condition) {
    const group = portcullisGroupAt(x, y);
    const cells = group ? group.cells : [[x, y]];
    for (const [tx, ty] of cells) {
      const key = doorKey(tx, ty);
      if (condition == null) delete S.doorConditions[key];
      else S.doorConditions[key] = condition;
    }
  }
  function doorUnlink(x, y) {
    const group = portcullisGroupAt(x, y);
    if (group) removePortcullisGroup(group.anchor);
    for (const r of S.rooms) r.doors = r.doors.filter(d => !(d[0] === x && d[1] === y));
    delete S.doorRotations[doorKey(x, y)];
    delete S.doorConditions[doorKey(x, y)];
    delete S.doorStyles[doorKey(x, y)];
  }

  function paintTile(x, y) {
    _paintTile(x, y);
    // Altura manual só existe em parede: virar chão/porta/entulho a descarta.
    if (S.tiles[y][x] !== WALL) delete S.alturasParede[x + "," + y];
  }
  function updateStoneRoadStroke(x, y) {
    const dx = x - stoneRoadStroke.anchor[0], dy = y - stoneRoadStroke.anchor[1];
    stoneRoadStroke.axis = Math.abs(dx) >= Math.abs(dy) ? "x" : "y";
    stoneRoadStroke.end = stoneRoadStroke.axis === "x"
      ? [x, stoneRoadStroke.anchor[1]] : [stoneRoadStroke.anchor[0], y];
  }
  function stoneRoadStrokeCells() {
    const { anchor, end, axis, width } = stoneRoadStroke;
    return StoneRoad.strokeCells(anchor, end, axis, width, S.grid.w, S.grid.h);
  }
  function _paintTile(x, y) {
    const floorRoadAt = S.decorations.some(d => d.type === FLOOR_STONE_ROAD_TYPE
      && d.pos?.[0] === x && d.pos?.[1] === y);
    if (S.tool === "wall") {
      if (floorRoadAt) S.decorations = S.decorations.filter(d => !(d.type === FLOOR_STONE_ROAD_TYPE
        && d.pos?.[0] === x && d.pos?.[1] === y));
      if (S.tiles[y][x] === DOOR) doorUnlink(x, y);
      delete S.elevacoes[x + "," + y];
      if (S.matWall === "entulho") { S.tiles[y][x] = FLOOR; S.materiais[x + "," + y] = "entulho"; return; }
      S.tiles[y][x] = WALL;
      _applyMat(x, y, S.matWall, "parede");
    } else if (S.tool === "floor") {
      if (S.tiles[y][x] === DOOR) doorUnlink(x, y);
      S.tiles[y][x] = FLOOR;
      if (S.matFloor === FLOOR_STONE_ROAD) {
        S.materiais[x + "," + y] = "terra";
        S.decorations = S.decorations.filter(d => !(d.type === FLOOR_STONE_ROAD_TYPE
          && d.pos?.[0] === x && d.pos?.[1] === y));
        S.decorations.push({ id: nextDecorId(), type: FLOOR_STONE_ROAD_TYPE,
          pos: [x, y], facing: [0, 1], loot: null, key_objective: false,
          image: decorMeta(FLOOR_STONE_ROAD_TYPE)?.image });
      } else {
        if (floorRoadAt) S.decorations = S.decorations.filter(d => !(d.type === FLOOR_STONE_ROAD_TYPE
          && d.pos?.[0] === x && d.pos?.[1] === y));
        _applyMat(x, y, S.matFloor, "piso");
      }
    } else if (S.tool === "door") {
      S.tiles[y][x] = DOOR; doorLink(x, y);
      const mid = S.materiais[x + "," + y];
      if (mid && !matCompat(mid, x, y)) delete S.materiais[x + "," + y];
    }
  }

  // Categoria do material compatível com a estrutura do tile?
  function matCompat(id, x, y) {
    const meta = matMeta(id); if (!meta) return false;
    const tile = S.tiles[y][x];
    if (meta.categoria === "parede") return tile === WALL;
    return tile === FLOOR || tile === DOOR;   // piso (inclui entulho)
  }
  // Estrutura "pintável junta" p/ balde: parede vs. não-parede.
  function _structKind(x, y) { return S.tiles[y][x] === WALL ? "wall" : "floor"; }
  // Aplica material M na casa (limpa se for o default da categoria → JSON esparso).
  function _applyMat(x, y, M, cat) {
    if (M === MAT_DEFAULT[cat]) delete S.materiais[x + "," + y];
    else S.materiais[x + "," + y] = M;
  }
  // Balde: preenche a região 4-conexa de mesma estrutura aplicando o tool atual.
  function paintMaterial(x, y) {
    if (!S.matFill) { paintTile(x, y); return; }
    const kind = _structKind(x, y);
    const seen = new Set([x + "," + y]); const st = [[x, y]];
    while (st.length) {
      const [cx, cy] = st.pop();
      if (_structKind(cx, cy) === kind) paintTile(cx, cy);
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const nx = cx + dx, ny = cy + dy, k = nx + "," + ny;
        if (nx >= 0 && ny >= 0 && nx < S.grid.w && ny < S.grid.h && !seen.has(k)
            && _structKind(nx, ny) === kind) { seen.add(k); st.push([nx, ny]); }
      }
    }
  }

  function elevationAt(x, y) {
    const n = Number(S.elevacoes[x + "," + y]);
    return Number.isInteger(n) ? Math.max(ELEVACAO_MIN, Math.min(ELEVACAO_MAX, n)) : 0;
  }

  function bridgeTilesOf(bridge, start, end, width) {
    const a = start || bridge?.inicio, b = end || bridge?.fim;
    const largura = Math.max(1, Math.min(3, Number(width ?? bridge?.largura ?? 1) | 0));
    if (!Array.isArray(a) || !Array.isArray(b) || a.length < 2 || b.length < 2
        || (a[0] !== b[0] && a[1] !== b[1]) || (a[0] === b[0] && a[1] === b[1])) return [];
    const out = [];
    if (a[1] === b[1]) {
      const x0 = Math.min(a[0], b[0]), x1 = Math.max(a[0], b[0]);
      const y0 = a[1] - Math.floor(largura / 2);
      for (let y = y0; y < y0 + largura; y++) for (let x = x0; x <= x1; x++) out.push([x, y]);
    } else {
      const y0 = Math.min(a[1], b[1]), y1 = Math.max(a[1], b[1]);
      const x0 = a[0] - Math.floor(largura / 2);
      for (let x = x0; x < x0 + largura; x++) for (let y = y0; y <= y1; y++) out.push([x, y]);
    }
    return out;
  }

  // Altura da superfície da ponte: a MAIS BAIXA das duas pontas, derivada na
  // hora. O campo `altura` deixou de ser fonte de verdade — gravá-lo na
  // criação e nunca atualizar era o que deixava a ponte no fundo do vão
  // quando o autor pintava a elevação depois de traçá-la.
  function bridgeAltura(bridge) {
    const a = bridge?.inicio, b = bridge?.fim || a;
    if (!Array.isArray(a) || !Array.isArray(b)) return 0;
    return Math.min(elevationAt(a[0], a[1]), elevationAt(b[0], b[1]));
  }

  function bridgeAt(x, y) {
    return S.pontes.find(p => bridgeTilesOf(p).some(([tx, ty]) => tx === x && ty === y)) || null;
  }

  function gradeEsgotoAltura(pos, size) {
    const covered = new Set(tilesFor(pos, size, [0, 1]).map(([x, y]) => `${x},${y}`));
    const borda = new Set();
    for (const [x, y] of tilesFor(pos, size, [0, 1])) {
      for (const [nx, ny] of [[x - 1, y], [x + 1, y], [x, y - 1], [x, y + 1]]) {
        const key = `${nx},${ny}`;
        if (covered.has(key) || nx < 0 || ny < 0 || nx >= S.grid.w || ny >= S.grid.h
            || ![FLOOR, DOOR].includes(S.tiles[ny]?.[nx])) continue;
        const ponte = bridgeAt(nx, ny);
        borda.add(ponte ? bridgeAltura(ponte) : elevationAt(nx, ny));
      }
    }
    return borda.size ? Math.max(...borda) : null;
  }

  function gradeEsgotoPonteLegada(d) {
    const tiles = decorTiles(d);
    const pontes = tiles.map(([x, y]) => bridgeAt(x, y));
    if (!pontes.length || !pontes[0] || pontes.some(p => p !== pontes[0])) return null;
    const covered = new Set(bridgeTilesOf(pontes[0]).map(p => `${p[0]},${p[1]}`));
    return tiles.every(([x, y]) => covered.has(`${x},${y}`)) ? pontes[0] : null;
  }

  function gradeEsgotoValida(d, posOverride=null, sizeOverride=null) {
    const candidato = { ...d, pos: posOverride || d.pos, size: sizeOverride || decorBaseSize(d) };
    const size = decorBaseSize(candidato);
    if (!decorWouldFit(d, candidato.pos, size, [0, 1])) return false;
    const ponteLegada = gradeEsgotoPonteLegada(candidato);
    if (decorTiles(candidato).some(([x, y]) => bridgeAt(x, y)) && !ponteLegada) return false;
    const altura = ponteLegada ? bridgeAltura(ponteLegada) : gradeEsgotoAltura(candidato.pos, size);
    if (!Number.isInteger(altura)) return false;
    return decorTiles(candidato).every(([x, y]) =>
      S.materiais[`${x},${y}`] !== "ceu_abismo" && elevationAt(x, y) < altura);
  }

  function placeGradeEsgotoArea(start, end) {
    const pos = [Math.min(start[0], end[0]), Math.min(start[1], end[1])];
    const size = [Math.abs(end[0] - start[0]) + 1, Math.abs(end[1] - start[1]) + 1];
    const d = { id: nextDecorId(), type: "grade_esgoto", pos, size, facing: [0, 1],
      image: "grade_esgoto.png", key_objective: false, loot: null };
    if (!gradeEsgotoValida(d)) return false;
    S.decorations.push(d);
    S.sel = { kind: "decor", ref: d, pos: pos.slice() };
    return true;
  }

  function removeBridge(bridge) {
    if (!bridge) return false;
    const before = S.pontes.length;
    S.pontes = S.pontes.filter(p => p !== bridge);
    if (S.pontes.length === before) return false;
    // Chão Ilusório guarda o ID da ponte; não deixe uma referência órfã que
    // invalide a masmorra depois de apagar a estrutura.
    if (bridge.id) S.traps = S.traps.filter(trap => trap.ponte_id !== bridge.id);
    return true;
  }

  function bridgeDragValid(drag) {
    if (!drag) return false;
    const tiles = bridgeTilesOf(null, drag.start, drag.end, drag.width);
    if (!tiles.length || tiles.some(([x, y]) => x < 0 || y < 0 || x >= S.grid.w || y >= S.grid.h)) return false;
    if (![FLOOR, DOOR].includes(S.tiles[drag.start[1]]?.[drag.start[0]])
        || ![FLOOR, DOOR].includes(S.tiles[drag.end[1]]?.[drag.end[0]])) return false;
    if (elevationAt(drag.start[0], drag.start[1]) !== elevationAt(drag.end[0], drag.end[1])) return false;
    return !tiles.some(([x, y]) => bridgeAt(x, y));
  }

  function placeBridge(start, end, width, material) {
    const drag = { start: start.slice(), end: end.slice(), width: Math.max(1, Math.min(3, Number(width) | 0)) };
    if (!bridgeDragValid(drag)) return false;
    const materialId = material === "pedra_rustica" ? "pedra_rustica" : "madeira";
    S.pontes.push({ id: "ponte_" + S.nextPonteId++, inicio: drag.start, fim: drag.end,
      largura: drag.width, altura: bridgeAltura({ inicio: drag.start, fim: drag.end }), material: materialId });
    return true;
  }

  function paintElevation(x, y) {
    if (!S.tiles[y]) return;
    const value = Math.max(ELEVACAO_MIN, Math.min(ELEVACAO_MAX, Number(S.elevacaoValor) || 0));
    const key = x + "," + y;
    if (S.tiles[y][x] === WALL) {
      // Em parede, 0..10 fixa a altura; o nível negativo devolve ao automático.
      if (value < 0) delete S.alturasParede[key];
      else S.alturasParede[key] = value;
      return;
    }
    if (![FLOOR, DOOR].includes(S.tiles[y][x])) return;
    if (value === 0) delete S.elevacoes[key];
    else S.elevacoes[key] = value;
  }

  let painting = false;
  let stoneRoadStroke = null;
  let materialAreaPaint = null;
  let roomDrag = null;
  let _drag = null;  // arrasto na ferramenta "selecionar"

  // Casa de destino válida para soltar a entidade `sel` ancorada em (ax,ay).
  function dropValid(sel, ax, ay) {
    if (sel.kind === "decor" && isWallDecor(sel.ref)) {
      const placement = wallPlacementAt(ax, ay, sel.ref.facing);
      return !!placement && decorFits(sel.ref.type, placement.pos[0], placement.pos[1], placement.facing, sel.ref);
    }
    if (sel.kind === "decor" && sel.ref.type === "grade_esgoto")
      return gradeEsgotoValida(sel.ref, [ax, ay]);
    if (sel.kind === "decor")
      return decorWouldFit(sel.ref, [ax, ay], decorBaseSize(sel.ref), sel.ref.facing);
    if (sel.kind === "monster")
      return monsterTiles(sel.ref, [ax, ay]).every(([tx, ty]) =>
        tx >= 0 && ty >= 0 && tx < S.grid.w && ty < S.grid.h && S.tiles[ty][tx] !== WALL);
    if (sel.kind === "route_exit")
      return ax >= 0 && ay >= 0 && ax < S.grid.w && ay < S.grid.h && S.tiles[ay][ax] === FLOOR;
    return ax >= 0 && ay >= 0 && ax < S.grid.w && ay < S.grid.h && S.tiles[ay][ax] !== WALL;
  }
  // Move a entidade selecionada para (nx,ny), conforme o tipo.
  function moveSelTo(sel, nx, ny) {
    const k = sel.kind;
    if (k === "entrance") { S.entrance.x = nx; S.entrance.y = ny; }
    else if (k === "hero_spawn" && sel.ref) { sel.ref.pos = [nx, ny]; sel.ref.room_id = roomIdAt(nx, ny); }
    else if (k === "exit") { S.exit.x = nx; S.exit.y = ny; }
    else if (sel.ref) {
      if (k === "decor" && isWallDecor(sel.ref)) {
        const placement = wallPlacementAt(nx, ny, sel.ref.facing);
        if (!placement) return;
        sel.ref.pos = placement.pos;
        sel.ref.facing = placement.facing;
      } else sel.ref.pos = [nx, ny];  // prisoner/monster/chest/trap/decor
    }
    sel.pos = sel.ref && sel.ref.pos ? sel.ref.pos.slice() : [nx, ny];
  }

  function legacyEntityAt(x, y) {
    if (S.tiles[y]?.[x] === DOOR) return { kind: "door", ref: { x, y }, pos: [x, y] };
    if (S.entrance && S.entrance.x === x && S.entrance.y === y) return { kind: "entrance", pos: [x, y] };
    const hs = S.heroSpawns.find(e => e.pos[0] === x && e.pos[1] === y);
    if (hs) return { kind: "hero_spawn", ref: hs, pos: hs.pos.slice() };
    if (S.exit && S.exit.x === x && S.exit.y === y) return { kind: "exit", pos: [x, y] };
    const routeExit = S.routeExits.find(e => e.pos[0] === x && e.pos[1] === y);
    if (routeExit) return { kind: "route_exit", ref: routeExit, pos: routeExit.pos.slice() };
    const refem = S.prisoners.find(r => r.pos[0] === x && r.pos[1] === y);
    if (refem) return { kind: "prisoner", ref: refem, pos: [x, y] };
    const secret = S.secretPassages.find(p => p.pos[0] === x && p.pos[1] === y);
    if (secret) return { kind: "secret_passage", ref: secret, pos: [x, y] };
    const find = (arr, kind) => { const r = arr.find(e => e.pos[0] === x && e.pos[1] === y); return r ? { kind, ref: r, pos: [x, y] } : null; };
    // Empilhamento: seleciona o objeto de CIMA (não-piso) antes do chão.
    const _decsHere = S.decorations.filter(d => decorTiles(d).some(c => c[0] === x && c[1] === y));
    const dec = _decsHere.find(d => !isFloorDecor(d)) || _decsHere[0];
    if (dec) return { kind: "decor", ref: dec, pos: dec.pos.slice() };
    const mon = S.monsters.find(e => monsterTiles(e).some(c => c[0] === x && c[1] === y));
    return (mon ? { kind: "monster", ref: mon, pos: mon.pos.slice() } : null)
      || find(S.chests, "chest") || find(S.traps, "trap") || find(S.falas, "fala") || null;
  }

  // Lista todas as entidades em uma casa. A versão antiga retornava apenas a
  // primeira e escondia as demais quando havia sobreposição.
  function entitiesAt(x, y) {
    const found = [];
    if (S.tiles[y]?.[x] === DOOR) found.push({ kind: "door", ref: { x, y }, pos: [x, y] });
    if (S.entrance && S.entrance.x === x && S.entrance.y === y) found.push({ kind: "entrance", pos: [x, y] });
    for (const hs of S.heroSpawns) if (hs.pos[0] === x && hs.pos[1] === y)
      found.push({ kind: "hero_spawn", ref: hs, pos: hs.pos.slice() });
    if (S.exit && S.exit.x === x && S.exit.y === y) found.push({ kind: "exit", pos: [x, y] });
    for (const routeExit of S.routeExits) if (routeExit.pos[0] === x && routeExit.pos[1] === y)
      found.push({ kind: "route_exit", ref: routeExit, pos: routeExit.pos.slice() });
    for (const r of S.prisoners) if (r.pos[0] === x && r.pos[1] === y) found.push({ kind: "prisoner", ref: r, pos: r.pos.slice() });
    for (const p of S.secretPassages) if (p.pos[0] === x && p.pos[1] === y)
      found.push({ kind: "secret_passage", ref: p, pos: p.pos.slice() });
    const bridge = bridgeAt(x, y);
    if (bridge) found.push({ kind: "bridge", ref: bridge, pos: bridge.inicio.slice() });
    const decs = S.decorations.filter(d => decorTiles(d).some(c => c[0] === x && c[1] === y));
    for (const d of decs.filter(d => !isFloorDecor(d)).concat(decs.filter(isFloorDecor)))
      found.push({ kind: "decor", ref: d, pos: d.pos.slice() });
    for (const m of S.monsters) if (monsterTiles(m).some(c => c[0] === x && c[1] === y))
      found.push({ kind: "monster", ref: m, pos: m.pos.slice() });
    for (const c of S.chests) if (c.pos[0] === x && c.pos[1] === y)
      found.push({ kind: "chest", ref: c, pos: c.pos.slice() });
    for (const trap of S.traps) if (trap.pos[0] === x && trap.pos[1] === y)
      found.push({ kind: "trap", ref: trap, pos: trap.pos.slice() });
    for (const f of S.falas) if (f.pos[0] === x && f.pos[1] === y)
      found.push({ kind: "fala", ref: f, pos: f.pos.slice() });
    return found;
  }

  let _selectionCycle = { key: null, index: 0 };
  function entityAt(x, y, cycle) {
    const found = entitiesAt(x, y);
    if (!found.length) { _selectionCycle = { key: null, index: 0 }; return null; }
    if (!cycle) return found[0];
    const key = x + "," + y;
    if (_selectionCycle.key !== key) _selectionCycle = { key, index: 0 };
    else _selectionCycle.index = (_selectionCycle.index + 1) % found.length;
    return found[_selectionCycle.index];
  }

  function roomIdAt(x, y) {
    const r = S.rooms.find(r => x >= r.x && x < r.x + r.w && y >= r.y && y < r.y + r.h);
    return r ? r.id : null;
  }

  function placeEntity(x, y) {
    const rid = roomIdAt(x, y);
    switch (S.tool) {
      case "entrance": S.entrance = { x, y }; break;
      case "hero_spawn": {
        const existing = S.heroSpawns.find(s => s.class_id === S.heroSpawnClass);
        if (existing) { existing.pos = [x, y]; existing.room_id = rid; }
        else S.heroSpawns.push({ class_id: S.heroSpawnClass, pos: [x, y], room_id: rid });
        break;
      }
      case "exit": S.exit = { x, y }; break;
      case "route_exit": {
        if (S.tiles[y]?.[x] !== FLOOR) break;
        const semRota = !S.routes.length;
        const route = rotaDaSaida();
        if (semRota) buildToolbar();
        const existing = S.routeExits.find(e => e.route_id === route.id);
        const exit = existing || { id: "route_exit_" + S.nextRouteExitId++, name: route.name, route_id: route.id, pos: [x, y] };
        exit.pos = [x, y];
        if (!existing) S.routeExits.push(exit);
        break;
      }
      case "prisoner": {
        if (S.prisoners.some(r => r.pos[0] === x && r.pos[1] === y)) break;
        if (S.prisoners.length >= MAX_REFENS) { alert(t("ui.editor.masmorra.valid.refens_limite", { max: MAX_REFENS })); break; }
        S.prisoners.push({ pos: [x, y], room_id: rid });
        break;
      }
      case "monster": {
        const type = (CAT.monsters[0] || {}).type || "goblin";
        let sourceSeq = 0;
        while (S.monsters.some(m => m.source_id === "mob_" + sourceSeq)) sourceSeq++;
        const monster = { type, pos: [x, y], room_id: rid, boss: false, target: false, source_id: "mob_" + sourceSeq };
        if (dropValid({ kind: "monster", ref: monster }, x, y)) S.monsters.push(monster);
        break;
      }
      case "chest": S.chests.push({ pos: [x, y], gold: 0, items: [], key_objective: false }); break;
      case "trap": {
        const tipo = S.trapType || ((CAT.traps.find(tr => !tr.apenas_objeto) || CAT.traps[0]) || {}).tipo || "fosso_estacas";
        const trap = { id: "trap_" + S.nextTrapId++, tipo, pos: [x, y] };
        if (tipo === "chao_illusorio") trap.ponte_id = bridgeAt(x, y)?.id || null;
        S.traps.push(trap);
        break;
      }
      case "fala": S.falas.push({ id: "fala_" + S.nextFalaId++, pos: [x, y], falante: { nome: "", emoji: "🧙" }, texto: "", trigger: { tipo: "proximidade", raio: 2 }, classe: null, ordem: null, tarefa: null, guia: [] }); break;
      case "decor": placeDecor(x, y); break;
      case "secret_mechanism":
        if (S.tiles[y][x] === WALL && !S.secretPassages.some(p => p.pos[0] === x && p.pos[1] === y))
          S.secretPassages.push({ id: "passage_" + S.nextPassageId++, pos: [x, y], type: "mechanism", wall_material: wallMaterialAt(x, y) || MAT_DEFAULT.parede, key_decor_ids: [], keys_mode: "any" });
        break;
      case "illusion_wall":
        if (S.tiles[y][x] === WALL && !S.secretPassages.some(p => p.pos[0] === x && p.pos[1] === y))
          S.secretPassages.push({ id: "passage_" + S.nextPassageId++, pos: [x, y], type: "illusion", wall_material: wallMaterialAt(x, y) || MAT_DEFAULT.parede, key_decor_ids: [], keys_mode: "any" });
        break;
    }
  }

  function eraseAt(x, y) {
    if (S.tiles[y][x] === DOOR) doorUnlink(x, y);
    removeBridge(bridgeAt(x, y));
    if (S.entrance && S.entrance.x === x && S.entrance.y === y) S.entrance = null;
    S.heroSpawns = S.heroSpawns.filter(s => !(s.pos[0] === x && s.pos[1] === y));
    if (S.exit && S.exit.x === x && S.exit.y === y) S.exit = null;
    S.routeExits = S.routeExits.filter(e => !(e.pos[0] === x && e.pos[1] === y));
    S.prisoners = S.prisoners.filter(r => !(r.pos[0] === x && r.pos[1] === y));
    S.monsters = S.monsters.filter(e => !monsterTiles(e).some(c => c[0] === x && c[1] === y));
    S.chests = S.chests.filter(e => !(e.pos[0] === x && e.pos[1] === y));
    S.traps = S.traps.filter(e => !(e.pos[0] === x && e.pos[1] === y));
    S.decorations = S.decorations.filter(d => !decorTiles(d).some(c => c[0] === x && c[1] === y));
    S.secretPassages = S.secretPassages.filter(p => !(p.pos[0] === x && p.pos[1] === y));
    S.falas = S.falas.filter(f => !(f.pos[0] === x && f.pos[1] === y));
    delete S.materiais[x + "," + y];
    delete S.elevacoes[x + "," + y];
    delete S.alturasParede[x + "," + y];   // apagar devolve a parede ao automático
    S.tiles[y][x] = WALL;
  }

  // Remove somente a entidade selecionada. Diferente da ferramenta "apagar",
  // isto nunca altera o tile nem o material de chão sob o objeto.
  function deleteSelectedEntity() {
    if (!S.sel || !S.sel.ref) return false;
    const { kind, ref } = S.sel;
    if (kind === "monster") {
      const before = S.monsters.length;
      S.monsters = S.monsters.filter(m => m !== ref);
      if (S.monsters.length === before) return false;
    } else if (kind === "route_exit") {
      const before = S.routeExits.length;
      S.routeExits = S.routeExits.filter(e => e !== ref);
      if (S.routeExits.length === before) return false;
    } else if (kind === "decor") {
      const before = S.decorations.length;
      S.decorations = S.decorations.filter(d => d !== ref);
      if (S.decorations.length === before) return false;
    } else if (kind === "chest") {
      const before = S.chests.length;
      S.chests = S.chests.filter(c => c !== ref);
      if (S.chests.length === before) return false;
    } else if (kind === "bridge") {
      if (!removeBridge(ref)) return false;
    } else {
      return false;
    }
    S.sel = null;
    renderPanel(); render(); updateStatus();
    return true;
  }

  function deleteRoom(room, clearFloor) {
    const idx = S.rooms.indexOf(room);
    if (idx >= 0) S.rooms.splice(idx, 1);
    for (const d of (room.doors || [])) {
      if (!S.rooms.some(r => (r.doors || []).some(other => other[0] === d[0] && other[1] === d[1])))
        delete S.doorRotations[doorKey(d[0], d[1])];
    }
    if (clearFloor) {
      for (let j = room.y; j < room.y + room.h; j++) {
        for (let i = room.x; i < room.x + room.w; i++) {
          if (S.tiles[j] && S.tiles[j][i] !== undefined) {
            if (S.tiles[j][i] === DOOR) doorUnlink(i, j);
            delete S.elevacoes[i + "," + j];
            S.tiles[j][i] = WALL;
          }
        }
      }
    }
    // Entidades que apontavam para esta sala ficam sem sala (não são apagadas).
    for (const m of S.monsters) if (m.room_id === room.id) m.room_id = null;
    for (const r of S.prisoners) if (r.room_id === room.id) r.room_id = null;
    for (const s of S.heroSpawns) if (s.room_id === room.id) s.room_id = null;
    S.sel = null; renderPanel(); render();
  }

  const panel = document.getElementById("panel");
  function opt(list, val, fmt) { return list.map(o => `<option value="${o.v}"${o.v === val ? " selected" : ""}>${fmt(o)}</option>`).join(""); }

  function trapText(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
  }

  const K_ARM = "ui.editor.masmorra.armadilha.";
  function trapEffectLabel(effect) {
    if (!effect) return "";
    const tipo = effect.tipo;
    if (tipo === "dano") {
      const elemento = effect.elemento && effect.elemento !== "fisico" ? ` (${trapText(effect.elemento)})` : "";
      const rodada = effect.rodada ? t(K_ARM + "efeito_rodada", { n: effect.rodada }) : "";
      return t(K_ARM + "efeito_dano", { valor: trapText(effect.valor || "dano"), elemento, rodada, area: effect.area ? t(K_ARM + "em_area") : "" });
    }
    if (tipo === "perder_movimento") return t(K_ARM + "perde_movimento");
    if (tipo === "perder_rodada") return t(K_ARM + "perde_rodada");
    if (tipo === "veneno") return t(K_ARM + "aplica_veneno");
    if (tipo === "reduzir_con") return t(K_ARM + "efeito_reduzir_con", { valor: trapText(effect.valor || t(K_ARM + "reducao")), duracao: trapText(effect.duracao || t(K_ARM + "algumas")), area: effect.area ? t(K_ARM + "em_area") : "" });
    return trapText(tipo || t(K_ARM + "efeito_especial"));
  }

  function trapPrimaryDamage(meta) {
    if (!meta) return "";
    if (meta.dano != null) return meta.dano;
    const effect = (meta.efeitos || []).find(e => e && e.tipo === "dano");
    return effect ? (effect.valor || "") : "";
  }

  function validTrapDamage(value) {
    return /^(?:\d*d\d+|\d+)(?:[+-](?:\d*d\d+|\d+))*$/i.test(String(value || "").replace(/\s/g, ""));
  }

  function trapCharacteristicsHTML(meta, compact, instance) {
    if (!meta || !meta.nome) return "";
    const difficulty = instance && instance.dificuldade != null ? instance.dificuldade : meta.dificuldade;
    const area = instance && instance.area != null ? instance.area : meta.area;
    const damage = instance && instance.dano != null ? instance.dano : trapPrimaryDamage(meta);
    const save = meta.save ? `${trapText(meta.save).replace(/^./, c => c.toUpperCase())}${difficulty ? ` CD ${difficulty}` : ""}` : t(K_ARM + "sem_teste");
    const scope = meta.area_sala ? t(K_ARM + "sala_inteira") : area ? t(K_ARM + (area === 1 ? "area_casa" : "area_casas"), { n: area }) : t(K_ARM + "alvo_casa");
    const duration = meta.duracao_rodadas ? t(K_ARM + "duracao_rodadas", { n: meta.duracao_rodadas }) : (meta.persiste ? t(K_ARM + "permanece") : t(K_ARM + "uso_unico"));
    const sleepDuration = instance && instance.duracao_sono != null ? instance.duracao_sono : meta.duracao_sono;
    const flags = [
      `🎲 ${save}`, `🎯 ${scope}`, `⏱️ ${duration}`,
      sleepDuration != null ? t(K_ARM + "duracao_sono", { n: trapText(sleepDuration) }) : "",
      damage ? t(K_ARM + "dano", { v: trapText(damage) }) : "",
      meta.custo_ouro != null ? t(K_ARM + "custo", { n: meta.custo_ouro }) : "",
      meta.save_reduz ? t(K_ARM + "sucesso_reduz") : "",
      meta.precisa_veneno ? t(K_ARM + "exige_veneno") : (meta.permite_veneno ? t(K_ARM + "veneno_opcional") : ""),
      meta.visivel_apos ? t(K_ARM + "revela") : "",
      meta.special === "chao_illusorio" ? t(K_ARM + "so_ponte") : "",
      meta.escape_save ? t(K_ARM + "escape", { v: trapText(meta.escape_save), cd: meta.escape_dificuldade ? ` CD ${meta.escape_dificuldade}` : "" }) : "",
      meta.apenas_objeto ? t(K_ARM + "so_objeto") : "",
    ].filter(Boolean);
    const effects = (meta.efeitos || []).map((effect, index) => {
      if (damage && index === (meta.efeitos || []).findIndex(e => e && e.tipo === "dano")) return { ...effect, valor: damage };
      return effect;
    }).map(trapEffectLabel).filter(Boolean);
    return `<div class="trap-characteristics${compact ? " compact" : ""}">
      <div class="trap-characteristics-title">${trapText(meta.icone || "⚠️")} ${trapText(nomeCat("armadilha", meta.tipo, meta.nome))}</div>
      <div class="trap-characteristics-flags">${flags.map(flag => `<span>${flag}</span>`).join("")}</div>
      ${effects.length ? `<div class="trap-characteristics-effects"><b>${t(K_ARM + "efeitos")}</b>${effects.map(effect => `<div>• ${effect}</div>`).join("")}</div>` : ""}
      ${meta.descricao ? `<div class="trap-characteristics-desc">${trapText(descCat("armadilha", meta.tipo, meta.descricao))}</div>` : ""}
    </div>`;
  }

  // Organização visual exclusiva dos seletores de loot de baús e decorações.
  // O item continua sendo salvo pelo mesmo ID; esta camada só agrupa e ordena
  // as opções para facilitar a busca no editor.
  const LOOT_ITEM_GROUPS = [
    "armas", "armaduras", "escudos", "venenos", "arremessaveis",
    "instrumentos", "municoes", "pocoes", "aneis", "outros",
  ];
  // Normaliza acento fora — assim uma única grafia (sem acento) na lista de
  // comparação cobre também a variante acentuada gravada em save antigo.
  function semAcento(s) { return s.normalize("NFD").replace(/[̀-ͯ]/g, ""); }
  function lootItemCategory(item) {
    const id = String(item.id || "").toLowerCase();
    const type = semAcento(String(item.tipo_item || item.item_type || item.type || "").toLowerCase());
    const slot = semAcento(String(item.item_slot || "").toLowerCase());
    const effect = String(item.effect || "").toLowerCase();
    if (item.kind === "armor" || ["armor", "armadura", "helmet", "head", "body"].includes(type) || ["armor", "head"].includes(slot)) return "armaduras";
    if (item.kind === "shield" || ["shield", "escudo"].includes(type) || slot === "shield") return "escudos";
    if (type === "poison" || type === "veneno" || item.veneno_id || effect === "coat_poison" || id.startsWith("veneno_")) return "venenos";
    if (effect === "throwable" || ["throwable", "arremessavel"].includes(type)) return "arremessaveis";
    if (type === "instrumento" || slot === "instrumento" || id.startsWith("instrumento_")) return "instrumentos";
    if (item.ammo_type || item.ammo_count != null || ["ammo", "municao"].includes(type)) return "municoes";
    if (item.die || item.range != null || item.reach || item.throw_range != null || item.categoria || ["weapon", "arma"].includes(type)) return "armas";
    if (item.kind === "accessory" || ["ring", "anel", "accessory", "acessorio"].includes(type) || ["ring", "item", "accessory", "acessorio"].includes(slot)) return "aneis";
    if (slot === "bag" || effect || type === "consumable" || type === "consumivel") return "pocoes";
    return "outros";
  }
  function lootItemSelectHTML(id) {
    const groups = new Map(LOOT_ITEM_GROUPS.map(name => [name, []]));
    for (const item of CAT.items) groups.get(lootItemCategory(item)).push(item);
    return `<select id="${id}">${LOOT_ITEM_GROUPS.map(group => {
      const items = groups.get(group).slice().sort((a, b) => String(a.name || a.id).localeCompare(String(b.name || b.id), "pt-BR"));
      return items.length ? `<optgroup label="${t("ui.editor.masmorra.loot." + group)}">${items.map(item => `<option value="${item.id}">${item.emoji ? item.emoji + " " : ""}${nomeCat("item", item.id, item.name || item.id)}</option>`).join("")}</optgroup>` : "";
    }).join("")}</select>`;
  }
  function editorEscapeText(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }
  function utilityBeltCapacity(item) {
    if (!item || typeof item.id !== "string") return 0;
    return item.id === "cinto_utilidades" || item.id === "cinto_utilidades_aprimorado" || item.id === "cinto_arsenal_encantado" || item.id === "maravilha_aventureiro_menor" || item.id === "maravilha_aventureiro_maior" ? 4 : item.id === "cinto_com_bolsos" || item.id === "alforge_explorador_aprimorado" ? 2 : item.id === "alforge_explorador_superior" ? 3 : item.id === "alforge_explorador" ? 1 : 0;
  }
  function utilityBeltStackCapacity(item) {
    return item && (item.id === "cinto_utilidades_aprimorado" || item.id === "cinto_arsenal_encantado" || item.id === "maravilha_aventureiro_maior") ? 8 : 4;
  }
  function utilityBeltConsumables() {
    // Keep full custom definitions: the regular loot selector has reduced metadata.
    const catalog = new Map(CAT.items.map(item => [item.id, item]));
    const custom = (window.EDITOR_CUSTOM_ITEMS || []).filter(item => item && item.disponibilidade
      && (item.disponibilidade.baus || item.disponibilidade.loot_monstro));
    custom.forEach(item => catalog.set(item.id, item.item_type === "poison"
      ? Object.assign({}, item, {veneno_id: item.id}) : item));
    const poisonIds = new Set((CAT.venoms || []).map(venom => venom.id));
    custom.filter(item => item.item_type === "poison").forEach(item => poisonIds.add(item.id));
    const potionIds = new Set(["health_potion", "health_potion_small", "health_potion_concentrated",
      "health_potion_improved", "regeneration_potion", "elixir", "antidote", "oleo_dissolvente", "elixir_depurativo"]);
    return Array.from(catalog.values()).filter(item => typeof item.id === "string" && item.item_slot === "bag"
      && (item.effect === "throwable" || (item.effect === "coat_poison" && typeof item.veneno_id === "string"
        && poisonIds.has(item.veneno_id))
        || item.item_type === "potion" || potionIds.has(item.id)));
  }
  function utilityBeltSlots(item) {
    const raw = Array.isArray(item.utility_belt_slots) ? item.utility_belt_slots : [];
    const eligible = new Set(utilityBeltConsumables().map(item => item.id));
    const seen = new Set();
    return Array.from({length: utilityBeltCapacity(item)}, (_, index) => {
      const entry = raw[index], id = entry && entry.item && entry.item.id;
      if (!entry || typeof id !== "string" || !eligible.has(id) || seen.has(id)
        || !Number.isInteger(entry.quantity) || entry.quantity < 1
        || entry.quantity > utilityBeltStackCapacity(item)) return null;
      seen.add(id);
      return {item: {id}, quantity: entry.quantity};
    });
  }
  function utilityBeltFieldsHTML(item, index) {
    if (!utilityBeltCapacity(item)) return "";
    const slots = utilityBeltSlots(item), choices = utilityBeltConsumables();
    return `<div style="margin-top:6px"><img src="../assets/itens/cinto_e_bolsos.png" alt="" width="40" height="40">${slots.map((entry, pocket) =>
      `<label style="display:block">${t('ui.editor.cinto.bolso', {n:pocket + 1})}
        <select data-belt-item data-i="${index}" data-pocket="${pocket}" aria-label="${t('ui.editor.cinto.item', {n:pocket + 1})}">
          <option value="">${t('ui.editor.cinto.vazio')}</option>${choices.map(choice => `<option value="${editorEscapeText(choice.id)}"${entry && entry.item.id === choice.id ? " selected" : ""}>${editorEscapeText(nomeCat("item", choice.id, choice.name || choice.id))}</option>`).join("")}
        </select>
        <input data-belt-quantity data-i="${index}" data-pocket="${pocket}" aria-label="${t('ui.editor.cinto.quantidade', {n:pocket + 1})}" type="number" min="1" max="${utilityBeltStackCapacity(item)}" step="1" value="${entry ? entry.quantity : 1}"${entry ? "" : " disabled"}>
      </label>`).join("")}</div>`;
  }
  function wireUtilityBeltFields(root, items, rerender) {
    root.querySelectorAll("[data-belt-item], [data-belt-quantity]").forEach(field => {
      field.onchange = e => {
        const item = items[Number(e.target.dataset.i)], pocket = Number(e.target.dataset.pocket);
        if (!utilityBeltCapacity(item) || !Number.isInteger(pocket) || pocket < 0 || pocket >= utilityBeltCapacity(item)) return;
        const slots = utilityBeltSlots(item);
        if (e.target.hasAttribute("data-belt-item")) {
          slots[pocket] = e.target.value ? {item: {id: e.target.value}, quantity: slots[pocket] ? slots[pocket].quantity : 1} : null;
        } else if (slots[pocket]) slots[pocket].quantity = Number(e.target.value);
        item.utility_belt_slots = utilityBeltSlots({id: item.id, utility_belt_slots: slots});
        if (rerender) rerender();
      };
    });
  }
  const K_CURSE = "ui.editor.masmorra.maldicao.";
  function lootItemRowHTML(item, index, removeClass) {
    const def = CAT.items.find(x => x.id === item.id) || {};
    const label = `${def.emoji || "📦"} ${nomeCat("item", item.id, def.name || item.id)}`;
    const carta = item.id === "carta";
    const curseMode = carta ? (item.curse_mode || "") : "";
    const curses = curseCatalog();
    const curseId = item.curse_id || (curses[0] && curses[0].id) || "";
    return `<div style="margin:4px 0;padding:4px;border:1px solid ${carta ? "#9c783a" : "transparent"};border-radius:4px;">
      <span>${editorEscapeText(label)}</span> <button data-i="${index}" class="${removeClass}">×</button>
      ${utilityBeltFieldsHTML(item, index)}
      ${carta ? `<textarea data-carta-text data-i="${index}" rows="3" maxlength="2000" placeholder="${t(K_CURSE + "texto_carta")}">${editorEscapeText(item.texto || "")}</textarea>
        <label style="display:block;margin-top:5px">${t(K_CURSE + "ao_ler")}
          <select data-carta-curse-mode data-i="${index}">
            <option value=""${!curseMode ? " selected" : ""}>${t(K_CURSE + "sem")}</option>
            <option value="especifica"${curseMode === "especifica" ? " selected" : ""}>${t(K_CURSE + "escolhida")}</option>
            <option value="aleatoria"${curseMode === "aleatoria" ? " selected" : ""}>${t(K_CURSE + "aleatoria_gravidade")}</option>
          </select>
        </label>
        ${curseMode === "especifica" ? `<select data-carta-curse-id data-i="${index}">${opt(curses.map(c => ({ v: c.id, name: c.name || c.nome || c.id })), curseId, o => o.name)}</select>` : ""}
        ${curseMode === "aleatoria" ? `<select data-carta-curse-category data-i="${index}">${opt(CURSE_CATEGORIES, item.curse_category || "leve", o => t("ui.editor.masmorra.maldicao." + o.v))}</select>` : ""}` : ""}
    </div>`;
  }
  function wireCartaTextFields(root, items, rerender) {
    root.querySelectorAll("[data-carta-text]").forEach(field => {
      field.oninput = e => {
        const item = items[Number(e.target.dataset.i)];
        if (item) item.texto = e.target.value.slice(0, 2000);
      };
    });
    root.querySelectorAll("[data-carta-curse-mode]").forEach(field => {
      field.onchange = e => {
        const item = items[Number(e.target.dataset.i)];
        if (!item) return;
        const mode = e.target.value;
        if (!mode) {
          delete item.curse_mode; delete item.curse_id; delete item.curse_category;
        } else if (mode === "especifica") {
          item.curse_mode = mode; delete item.curse_category;
          if (!item.curse_id) item.curse_id = (curseCatalog()[0] && curseCatalog()[0].id) || "maos_tremulas";
        } else {
          item.curse_mode = "aleatoria"; delete item.curse_id;
          if (!item.curse_category) item.curse_category = "leve";
        }
        if (rerender) rerender();
      };
    });
    root.querySelectorAll("[data-carta-curse-id]").forEach(field => {
      field.onchange = e => {
        const item = items[Number(e.target.dataset.i)];
        if (item) item.curse_id = e.target.value;
        if (rerender) rerender();
      };
    });
    root.querySelectorAll("[data-carta-curse-category]").forEach(field => {
      field.onchange = e => {
        const item = items[Number(e.target.dataset.i)];
        if (item) item.curse_category = e.target.value;
        if (rerender) rerender();
      };
    });
  }
  function exportLootItem(item) {
    const out = { id: item.id };
    if (utilityBeltCapacity(item)) out.utility_belt_slots = utilityBeltSlots(item);
    if (typeof item.tutorial_class === "string") out.tutorial_class = item.tutorial_class;
    for (const marker of ["tutorial_provision", "tutorial_banquete", "tutorial_loan"])
      if (item[marker] === true) out[marker] = true;
    if (item.id === "carta") {
      if (String(item.texto || "").trim()) out.texto = item.texto.trim().slice(0, 2000);
      if (item.curse_mode === "especifica" && item.curse_id) {
        out.curse_mode = "especifica"; out.curse_id = item.curse_id;
      } else if (item.curse_mode === "aleatoria") {
        out.curse_mode = "aleatoria"; out.curse_category = item.curse_category || "leve";
      }
    }
    return out;
  }

  const CURSE_CATEGORIES = [
    { v: "leve" },
    { v: "media" },
    { v: "grave" },
  ];
  function curseCatalog() { return CAT.curses || []; }
  function curseFieldsHTML(trap, prefix) {
    if (!trap || trap.tipo !== "armadilha_maldicao") return "";
    const curses = curseCatalog();
    const mode = trap.curse_mode || "aleatoria";
    const firstId = (curses[0] && curses[0].id) || "maos_tremulas";
    const curseId = trap.curse_id || firstId;
    const selected = curses.find(c => c.id === curseId);
    return `<div style="margin-top:8px;border-top:1px solid #4a3a2a;padding-top:8px">
      <label>${t(K_CURSE + "aplicada")}</label>
      <select id="${prefix}-curse-mode">
        <option value="especifica"${mode === "especifica" ? " selected" : ""}>${t(K_CURSE + "escolhida")}</option>
        <option value="aleatoria"${mode !== "especifica" ? " selected" : ""}>${t(K_CURSE + "aleatoria_gravidade")}</option>
      </select>
      ${mode === "especifica"
        ? `<select id="${prefix}-curse-id">${opt(curses.map(c => ({ v: c.id, name: c.name })), curseId, o => o.name)}</select>
           <small id="${prefix}-curse-desc" style="display:block;color:#b9a87f">${selected ? (selected.description || "") : ""}</small>`
        : `<select id="${prefix}-curse-category">${opt(CURSE_CATEGORIES, trap.curse_category || "leve", o => t("ui.editor.masmorra.maldicao." + o.v))}</select>
           <small style="display:block;color:#b9a87f">${t(K_CURSE + "nao_progressiva")}</small>`}
    </div>`;
  }
  function prepareCurseTrap(trap, fresh) {
    if (!trap || trap.tipo !== "armadilha_maldicao") {
      if (trap) { delete trap.curse_mode; delete trap.curse_id; delete trap.curse_category; }
      return;
    }
    if (fresh) {
      trap.curse_mode = "especifica";
      trap.curse_id = (curseCatalog()[0] && curseCatalog()[0].id) || "maos_tremulas";
      trap.curse_category = "leve";
    }
  }
  function wireCurseFields(trap, prefix, rerender) {
    if (!trap || trap.tipo !== "armadilha_maldicao") return;
    const mode = document.getElementById(`${prefix}-curse-mode`);
    if (mode) mode.onchange = e => {
      trap.curse_mode = e.target.value;
      if (trap.curse_mode === "especifica" && !trap.curse_id)
        trap.curse_id = (curseCatalog()[0] && curseCatalog()[0].id) || "maos_tremulas";
      rerender();
    };
    const id = document.getElementById(`${prefix}-curse-id`);
    if (id) id.onchange = e => { trap.curse_id = e.target.value; rerender(); };
    const category = document.getElementById(`${prefix}-curse-category`);
    if (category) category.onchange = e => { trap.curse_category = e.target.value; };
  }

  // Espelha _validar_faixas_resgate (server.py): vários reféns exigem resgate por faixas.
  function validarResgate(e, V) {
    const total = S.prisoners.length, prim = S.objectives.primary || {};
    if (total > MAX_REFENS) e.push(V("refens_limite", { max: MAX_REFENS }));
    const resgate = prim.type === "rescue_prisoner";
    const faixas = resgate && Array.isArray(prim.faixas) && prim.faixas.length ? prim.faixas : null;
    if (total > 1 && !resgate) e.push(V("refens_objetivo"));
    else if (total > 1 && !faixas) e.push(V("refens_sem_faixas", { total }));
    if (resgate && prim.destino === "saida" && !S.exit) e.push(V("refens_destino_saida"));
    if (faixas && total < 1) { e.push(V("refens_sem_refens")); return; }
    if (!faixas) return;
    if (prim.meta != null && !(Number.isInteger(prim.meta) && prim.meta >= 1 && prim.meta <= total)) e.push(V("refens_meta", { total }));
    const cobertas = [];
    for (const fx of faixas) {
      if (!(Number.isInteger(fx.de) && Number.isInteger(fx.ate) && fx.de >= 0 && fx.de <= fx.ate && fx.ate <= total)) {
        e.push(V("refens_faixa_invalida", { faixa: fx.de + ".." + fx.ate, total })); continue;
      }
      for (let n = fx.de; n <= fx.ate; n++) cobertas.push(n);
      const nome = fx.de + ".." + fx.ate;
      for (const [campo, min, max] of [["xp", 0, 999999], ["gold", 0, 999999], ["renome", -9999, 9999]]) {
        const v = fx[campo];
        if (v != null && !(Number.isInteger(v) && v >= min && v <= max)) e.push(V("refens_faixa_campo", { campo, faixa: nome, min, max }));
      }
      if (fx.fato != null && (typeof fx.fato !== "string" || fx.fato.length > 100)) e.push(V("refens_faixa_fato", { faixa: nome, max: 100 }));
    }
    if (cobertas.length !== new Set(cobertas).size) e.push(V("refens_faixa_sobrepoe"));
    const faltam = [];
    for (let n = 0; n <= total; n++) if (!cobertas.includes(n)) faltam.push(n);
    if (faltam.length) e.push(V("refens_faixa_buraco", { total, faltam: faltam.join(", ") }));
  }

  function objDefaults(isPrimary) {
    return { xp: isPrimary ? 0 : 50, reward: { gold: isPrimary ? 0 : 25, items: [] } };
  }
  function normalizeObjective(obj, isPrimary) {
    const d = objDefaults(isPrimary);
    if (typeof obj.xp !== "number") obj.xp = d.xp;
    if (!obj.reward || typeof obj.reward !== "object") obj.reward = { gold: d.reward.gold, items: [] };
    if (typeof obj.reward.gold !== "number") obj.reward.gold = d.reward.gold;
    if (!Array.isArray(obj.reward.items)) obj.reward.items = [];
    return obj;
  }
  // Campos opcionais de um objetivo que o buildJSON precisa conservar: renome (delta com sinal)
  // e fato (marcador). `se_falhar` e `alternativo` são objetos do mesmo molde.
  function objExtras(obj) {
    const x = {};
    if (Number.isInteger(obj.renome) && obj.renome) x.renome = obj.renome;
    if (typeof obj.fato === "string" && obj.fato.trim()) x.fato = obj.fato.trim();
    if (Array.isArray(obj.fatos)) { const f = obj.fatos.filter(v => typeof v === "string" && v.trim()).map(v => v.trim()); if (f.length) x.fatos = f; }
    return x;
  }
  function objSerializar(obj) {
    return { type: obj.type, xp: obj.xp | 0,
             reward: { gold: (obj.reward.gold | 0), items: obj.reward.items.map(i => ({ id: i.id })) },
             ...objExtras(obj), ...resgateExtras(obj) };
  }
  function refemSerializar(r) {
    return { pos: r.pos.slice(), room_id: r.room_id, ...(r.image ? { image: r.image } : {}), ...(r.model3d ? { model3d: r.model3d } : {}), ...(r.nome ? { nome: r.nome } : {}) };
  }
  // Resgate por faixas (objetivo principal rescue_prisoner): só entra no JSON o que foi definido.
  function faixaSerializar(fx) {
    const o = { de: fx.de | 0, ate: fx.ate | 0 };
    if (Number.isInteger(fx.xp)) o.xp = fx.xp;
    if (Number.isInteger(fx.gold)) o.gold = fx.gold;
    if (Number.isInteger(fx.renome)) o.renome = fx.renome;
    if (typeof fx.fato === "string" && fx.fato.trim()) o.fato = fx.fato.trim();
    return o;
  }
  function resgateExtras(obj) {
    const x = {};
    if (obj.type !== "rescue_prisoner") return x;
    if (obj.destino === "saida" || obj.destino === "entrada") x.destino = obj.destino;
    if (Number.isInteger(obj.meta)) x.meta = obj.meta;
    if (Array.isArray(obj.faixas) && obj.faixas.length) x.faixas = obj.faixas.map(faixaSerializar);
    return x;
  }
  function seFalharSerializar(sf) {
    const x = sf ? objExtras(sf) : {};
    return Object.keys(x).length ? x : null;
  }
  // HTML dos campos de recompensa de um objetivo. `pfx` é um prefixo único de ids.
  const K_REC = "ui.editor.masmorra.recompensa.";
  function rewardFieldsHTML(obj, pfx) {
    return `<label>${t(K_REC + "xp")} <input id="${pfx}-xp" type="number" min="0" value="${obj.xp}"></label>
      <label>${t(K_REC + "ouro")} <input id="${pfx}-gold" type="number" min="0" value="${obj.reward.gold}"></label>
      <label>${t(K_REC + "renome")} <input id="${pfx}-renome" type="number" value="${obj.renome | 0}"></label>
      <label>${t(K_REC + "fato")} <input id="${pfx}-fato" value="${(obj.fato || "").replace(/"/g, "&quot;")}"></label>
      <label>${t(K_REC + "fatos")} <input id="${pfx}-fatos" value="${(Array.isArray(obj.fatos) ? obj.fatos.join(", ") : "").replace(/"/g, "&quot;")}"></label>
      <label>${t(K_REC + "itens")}</label>
      <div id="${pfx}-items">${obj.reward.items.map((it, i) => `<div>${it.id} <button data-i="${i}" class="${pfx}-rm">×</button></div>`).join("")}</div>
      <select id="${pfx}-add">${opt(CAT.items.map(it => ({ v: it.id, name: nomeCat("item", it.id, it.name) })), "", o => o.v + " — " + o.name)}</select>
      <button id="${pfx}-additem">${t(K_REC + "add_item")}</button>`;
  }
  function wireRewardFields(obj, pfx) {
    document.getElementById(`${pfx}-xp`).onchange = e => { obj.xp = Math.max(0, Number(e.target.value) | 0); };
    document.getElementById(`${pfx}-gold`).onchange = e => { obj.reward.gold = Math.max(0, Number(e.target.value) | 0); };
    document.getElementById(`${pfx}-renome`).onchange = e => { const n = Math.trunc(Number(e.target.value)) || 0; if (n) obj.renome = n; else delete obj.renome; };
    document.getElementById(`${pfx}-fato`).onchange = e => { const v = e.target.value.trim(); if (v) obj.fato = v; else delete obj.fato; };
    document.getElementById(`${pfx}-fatos`).onchange = e => { const v = e.target.value.split(",").map(x => x.trim()).filter(Boolean); if (v.length) obj.fatos = v; else delete obj.fatos; };
    document.getElementById(`${pfx}-additem`).onclick = () => { const id = document.getElementById(`${pfx}-add`).value; if (id) obj.reward.items.push({ id }); renderPanel(); };
    panel.querySelectorAll(`.${pfx}-rm`).forEach(b => b.onclick = () => { obj.reward.items.splice(Number(b.dataset.i), 1); renderPanel(); });
  }

  // Resgate por faixas (objetivo principal rescue_prisoner): destino, meta e tabela de faixas.
  const K_RES = "ui.editor.masmorra.resgate.";
  const FAIXA_CAMPOS = [["de", "de"], ["ate", "ate"], ["xp", "xp"], ["gold", "ouro"], ["renome", "renome"]];
  function resgateFieldsHTML(obj) {
    if (obj.type !== "rescue_prisoner") return "";
    const faixas = Array.isArray(obj.faixas) ? obj.faixas : [];
    const opt = (v, k) => `<option value="${v}"${(obj.destino || "") === v ? " selected" : ""}>${t(K_RES + k)}</option>`;
    return `<div id="o-res-box" style="border-top:1px solid #3a3022;margin-top:6px;padding-top:6px">
      <b>${t(K_RES + "titulo")}</b>
      <label>${t(K_RES + "destino")} <select id="o-res-destino">${opt("", "destino_padrao")}${opt("saida", "destino_saida")}${opt("entrada", "destino_entrada")}</select></label>
      <label>${t(K_RES + "meta")} <input id="o-res-meta" type="number" min="1" value="${Number.isInteger(obj.meta) ? obj.meta : ""}"></label>
      <label>${t(K_RES + "faixas")}</label>
      ${faixas.map((fx, i) => `<div class="o-res-faixa" style="display:flex;flex-wrap:wrap;gap:3px;align-items:center;margin-top:4px">
        ${FAIXA_CAMPOS.map(([campo, chave]) => `<input class="o-res-f" data-i="${i}" data-c="${campo}" type="number" ${campo === "renome" ? "" : 'min="0" '}value="${Number.isInteger(fx[campo]) ? fx[campo] : ""}" title="${t(K_RES + chave)}" placeholder="${t(K_RES + chave)}" style="width:52px">`).join("")}
        <input class="o-res-f" data-i="${i}" data-c="fato" value="${editorEscapeText(fx.fato || "")}" title="${t(K_RES + "fato")}" placeholder="${t(K_RES + "fato")}" style="width:90px">
        <button type="button" class="o-res-rm" data-i="${i}">×</button></div>`).join("")}
      <button type="button" id="o-res-add">+ ${t(K_RES + "faixa_add")}</button></div>`;
  }
  function wireResgateFields(obj) {
    const box = document.getElementById("o-res-box");
    if (!box) return;
    document.getElementById("o-res-destino").onchange = e => { if (e.target.value) obj.destino = e.target.value; else delete obj.destino; updateStatus(); };
    document.getElementById("o-res-meta").onchange = e => { const n = parseInt(e.target.value, 10); if (n >= 1) obj.meta = n; else delete obj.meta; updateStatus(); };
    panel.querySelectorAll(".o-res-f").forEach(inp => inp.onchange = e => {
      const fx = obj.faixas[Number(e.target.dataset.i)], c = e.target.dataset.c;
      if (c === "fato") { const v = e.target.value.trim(); if (v) fx.fato = v; else delete fx.fato; }
      else if (e.target.value === "" && c !== "de" && c !== "ate") delete fx[c];
      else fx[c] = Math.trunc(Number(e.target.value)) || 0;
      updateStatus();
    });
    panel.querySelectorAll(".o-res-rm").forEach(b => b.onclick = () => {
      obj.faixas.splice(Number(b.dataset.i), 1); if (!obj.faixas.length) delete obj.faixas; renderPanel(); updateStatus();
    });
    document.getElementById("o-res-add").onclick = () => {
      if (!Array.isArray(obj.faixas)) obj.faixas = [];
      const prox = obj.faixas.reduce((m, fx) => Math.max(m, (fx.ate | 0) + 1), 0);
      obj.faixas.push({ de: prox, ate: prox, xp: 0, gold: 0 });
      renderPanel(); updateStatus();
    };
  }

  var _ndPreviewHeroes = null;   // null = usa S.expectedParty.heroes; 2/4/6 = preview

  function _ndPorSala() {
    // Soma de cr por room_id (null vira grupo "sem sala"). Retorna {total, pior}.
    var porSala = {}, total = 0;
    (S.monsters || []).forEach(function (m) {
      var entry = (CAT.monsters || []).find(function (c) { return c.type === m.type; });
      var cr = window.Difficulty ? window.Difficulty.crFromEntry(entry) : 0;
      total += cr;
      var key = (m.room_id == null) ? "__none__" : m.room_id;
      porSala[key] = (porSala[key] || 0) + cr;
    });
    // Armadilhas autoradas: cr do catálogo; agrupadas pela sala que contém a pos, ou
    // (corredor) pela sala mais próxima (centro).
    (S.traps || []).forEach(function (trap) {
      var meta = (CAT.traps || []).find(function (c) { return c.tipo === trap.tipo; });
      var cr = meta ? (meta.cr || 0) : 0;
      if (!cr || !trap.pos) return;
      total += cr;
      var dentro = (S.rooms || []).find(function (rm) {
        return trap.pos[0] >= rm.x && trap.pos[0] < rm.x + rm.w && trap.pos[1] >= rm.y && trap.pos[1] < rm.y + rm.h;
      });
      var r = dentro;
      if (!r && (S.rooms || []).length) {
        var bestD = Infinity;
        S.rooms.forEach(function (rm) {
          var d = Math.abs(trap.pos[0] - (rm.x + rm.w / 2)) + Math.abs(trap.pos[1] - (rm.y + rm.h / 2));
          if (d < bestD) { bestD = d; r = rm; }
        });
      }
      var key = r ? r.id : "__none__";
      porSala[key] = (porSala[key] || 0) + cr;
    });
    var pior = 0;
    Object.keys(porSala).forEach(function (k) { if (porSala[k] > pior) pior = porSala[k]; });
    return { total: total, pior: pior };
  }

  // ── Validador de design (Camada C): grafo de salas + 5 regras (só avisa) ──
  var VALID_MIN_SALAS = 3;      // R2: distância mín. spawn→boss (nº de salas)
  var VALID_REST_FATOR = 0.3;   // R5: ND "baixo" = poder × fator
  var VALID_R6_FATOR = 0.9;     // R6: teto do ND médio da rota crítica = poder × fator
  var VALID_MAX_PICO = 1.0;     // R3: Δ máx. de ND entre salas obrigatórias consecutivas

  function _tileRoom(x, y) {
    return (S.rooms || []).find(function (r) { return x >= r.x && x < r.x + r.w && y >= r.y && y < r.y + r.h; }) || null;
  }

  function _ndSalaMap() {
    var m = {};
    (S.rooms || []).forEach(function (r) { m[r.id] = 0; });
    (S.monsters || []).forEach(function (mo) {
      var e = (CAT.monsters || []).find(function (c) { return c.type === mo.type; });
      var cr = window.Difficulty ? window.Difficulty.crFromEntry(e) : 0;
      if (mo.room_id != null && m[mo.room_id] != null) m[mo.room_id] += cr;
    });
    (S.traps || []).forEach(function (trap) {
      var meta = (CAT.traps || []).find(function (c) { return c.tipo === trap.tipo; });
      var cr = meta ? (meta.cr || 0) : 0; if (!cr || !trap.pos) return;
      var r = _tileRoom(trap.pos[0], trap.pos[1]);
      if (!r && (S.rooms || []).length) {
        var bestD = Infinity;
        S.rooms.forEach(function (rm) { var d = Math.abs(trap.pos[0]-(rm.x+rm.w/2))+Math.abs(trap.pos[1]-(rm.y+rm.h/2)); if (d < bestD) { bestD = d; r = rm; } });
      }
      if (r && m[r.id] != null) m[r.id] += cr;
    });
    return m;
  }

  function _grafoSalas() {
    var W = S.grid.w, H = S.grid.h;
    var floor = function (x, y) { return x >= 0 && y >= 0 && x < W && y < H && S.tiles[y][x] !== WALL; };
    var entradaSala = (S.rooms || []).find(function (r) { return r.role === "entrance"; });
    if (!entradaSala && S.startMode === "hero_spawns" && S.heroSpawns.length) {
      var firstSpawn = S.heroSpawns[0];
      entradaSala = (S.rooms || []).find(function (r) { return r.id === firstSpawn.room_id; }) ||
        (S.rooms || []).find(function (r) {
          return firstSpawn.pos[0] >= r.x && firstSpawn.pos[0] < r.x + r.w &&
                 firstSpawn.pos[1] >= r.y && firstSpawn.pos[1] < r.y + r.h;
        });
    }
    var bossSala = (S.rooms || []).find(function (r) { return r.role === "boss"; });
    var adj = {};
    (S.rooms || []).forEach(function (r) {
      adj[r.id] = new Set();
      var seen = {}, q = [];
      for (var yy = r.y; yy < r.y + r.h; yy++) for (var xx = r.x; xx < r.x + r.w; xx++) { seen[xx + "," + yy] = 1; q.push([xx, yy]); }
      while (q.length) {
        var c = q.shift();
        [[1,0],[-1,0],[0,1],[0,-1]].forEach(function (d) {
          var nx = c[0]+d[0], ny = c[1]+d[1], k = nx+","+ny;
          if (seen[k] || !floor(nx, ny)) return;
          var other = _tileRoom(nx, ny);
          if (other && other.id !== r.id) { adj[r.id].add(other.id); return; }   // vizinha; não atravessa outra sala
          seen[k] = 1; q.push([nx, ny]);
        });
      }
    });
    var reach = new Set();
    if (entradaSala) {
      var st = [entradaSala.id]; reach.add(entradaSala.id);
      while (st.length) { var id = st.pop(); adj[id].forEach(function (n) { if (!reach.has(n)) { reach.add(n); st.push(n); } }); }
    }
    return { adj: adj, reach: reach, entradaId: entradaSala && entradaSala.id, bossId: bossSala && bossSala.id };
  }

  function _distSalas(adj, fromId, toId) {
    if (fromId == null || toId == null) return Infinity;
    var dist = {}; dist[fromId] = 0; var q = [fromId];
    while (q.length) { var id = q.shift(); if (id === toId) return dist[id]; (adj[id] || new Set()).forEach(function (n) { if (dist[n] == null) { dist[n] = dist[id] + 1; q.push(n); } }); }
    return Infinity;
  }

  function _alcancaSemSala(adj, fromId, toId, excluirId) {
    // toId é alcançável de fromId no grafo IGNORANDO a sala excluirId?
    if (fromId == null || toId == null) return false;
    var seen = {}; seen[fromId] = 1; var q = [fromId];
    while (q.length) {
      var id = q.shift();
      var vizinhos = adj[id] || new Set();
      var achou = false;
      vizinhos.forEach(function (n) {
        if (n === excluirId || seen[n]) return;
        if (n === toId) achou = true;
        seen[n] = 1; q.push(n);
      });
      if (achou) return true;
    }
    return !!seen[toId];
  }

  function _validarDesign() {
    var avisos = [];
    if (!S.rooms || !S.rooms.length) return avisos;
    var g = _grafoSalas(), nd = _ndSalaMap();
    var pod = window.Difficulty ? window.Difficulty.poder(S.expectedParty.heroes, S.expectedParty.level) : Math.max(1, S.expectedParty.heroes * S.expectedParty.level);
    S.rooms.forEach(function (r) { if (!g.reach.has(r.id)) avisos.push(t("ui.editor.masmorra.design.r4", { sala: _salaRef(r.id) })); });
    S.rooms.forEach(function (r) { if (r.locked && !(r.doors || []).length) avisos.push(t("ui.editor.masmorra.design.r7", { sala: _salaRef(r.id) })); });
    if (g.bossId == null) { avisos.push(t("ui.editor.masmorra.design.r2r5_sem_boss")); }
    else {
      var dist = _distSalas(g.adj, g.entradaId, g.bossId);
      if (dist !== Infinity && dist < VALID_MIN_SALAS) avisos.push(t("ui.editor.masmorra.design.r2", { dist: dist, min: VALID_MIN_SALAS }));
      var viz = Array.from(g.adj[g.bossId] || []);
      var temDescanso = viz.some(function (id) { var rm = S.rooms.find(function (x) { return x.id === id; }); return rm && (rm.role === "empty" || (nd[id] || 0) <= pod * VALID_REST_FATOR); });
      if (viz.length && !temDescanso) avisos.push(t("ui.editor.masmorra.design.r5"));
      // R1: gargalos (cut vertices) — salas cuja remoção isola o boss do spawn.
      if (dist !== Infinity) {
        var gargalos = S.rooms.filter(function (r) {
          return r.id !== g.entradaId && r.id !== g.bossId && g.reach.has(r.id) &&
                 !_alcancaSemSala(g.adj, g.entradaId, g.bossId, r.id);
        }).map(function (r) { return _salaRef(r.id); });
        if (gargalos.length) avisos.push(t("ui.editor.masmorra.design.r1", { gargalos: gargalos.join(", ") }));
      }
    }
    var req = S.rooms.filter(function (r) { return r.required; });
    if (!req.length) { avisos.push(t("ui.editor.masmorra.design.r3r6_sem_obrigatoria")); }
    else {
      var media = req.reduce(function (a, r) { return a + (nd[r.id] || 0); }, 0) / req.length;
      var teto = pod * VALID_R6_FATOR;
      if (media > teto) avisos.push(t("ui.editor.masmorra.design.r6", { media: media.toFixed(2), teto: teto.toFixed(2) }));
      var ord = req.slice().sort(function (a, b) { return _distSalas(g.adj, g.entradaId, a.id) - _distSalas(g.adj, g.entradaId, b.id); });
      for (var i = 1; i < ord.length; i++) {
        var delta = Math.abs((nd[ord[i-1].id] || 0) - (nd[ord[i].id] || 0));
        if (delta > VALID_MAX_PICO) avisos.push(t("ui.editor.masmorra.design.r3", { a: _salaRef(ord[i-1].id), b: _salaRef(ord[i].id), delta: delta.toFixed(2) }));
      }
    }
    return avisos;
  }

  // ── Verificação de integridade (servidor: avisos_integridade_masmorra) ──────
  // Fica no botão (não ao vivo): manda o mapa aberto ao servidor e lista o que
  // não vai funcionar em jogo. null = ainda não verificado.
  var _integResultado = null;
  function _escInteg(s) {
    return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }
  function verificarIntegridade() {
    if (!window.EDITOR_SAVE || !window.EDITOR_SAVE.verificarIntegridade || location.protocol === "file:") {
      _integResultado = { erro: t("ui.editor.masmorra.integ.sem_servidor") };
      renderPanel();
      return;
    }
    _integResultado = { carregando: true };
    renderPanel();
    var lang = (window.I18N && window.I18N.lang) || "pt";
    window.EDITOR_SAVE.verificarIntegridade(buildJSON(), lang)
      .then(function (avisos) { _integResultado = { avisos: avisos || [] }; renderPanel(); })
      .catch(function (e) { _integResultado = { erro: t("ui.editor.masmorra.integ.erro", { erro: (e && e.message) || e }) }; renderPanel(); });
  }
  function _integridadeHTML() {
    var h = '<div style="margin-top:8px"><button id="btn-integ" type="button">' + t("ui.editor.masmorra.integ.botao") + '</button></div>';
    var r = _integResultado;
    if (!r) return h;
    if (r.carregando) return h + '<div style="color:#9fb8d4;font-size:11px;margin-top:4px">' + t("ui.editor.masmorra.integ.verificando") + '</div>';
    if (r.erro) return h + '<div style="color:#ff9a9a;font-size:11px;margin-top:4px">' + _escInteg(r.erro) + '</div>';
    if (!r.avisos.length) return h + '<div style="color:#7ea87e;font-size:12px;margin-top:4px">' + t("ui.editor.masmorra.integ.ok") + '</div>';
    return h + '<label style="display:block;margin-top:6px">🔍 ' + t("ui.editor.masmorra.integ.titulo", { n: r.avisos.length }) + '</label>' +
      r.avisos.map(function (a) {
        var onde = Array.isArray(a.pos) ? ' <span style="opacity:.7">(' + a.pos[0] + ',' + a.pos[1] + ')</span>' : '';
        return '<div style="color:#ffb27a;font-size:11px;margin-top:2px">• ' + _escInteg(a.texto) + onde + '</div>';
      }).join("");
  }

  function _avisosDesignHTML() {
    var av = _validarDesign();
    if (!av.length) return '<hr style="border-color:#3a3022;margin:10px 0"><div style="color:#7ea87e;font-size:12px">✅ ' + t("ui.editor.masmorra.design.sem_avisos") + '</div>' + _integridadeHTML();
    return '<hr style="border-color:#3a3022;margin:10px 0"><label>⚠️ ' + t("ui.editor.masmorra.design.avisos", { n: av.length }) + '</label>' +
      av.map(function (a) { return '<div style="color:#d8b06a;font-size:11px;margin-top:2px">• ' + a + '</div>'; }).join("") + _integridadeHTML();
  }

  function _termometroHTML() {
    if (!window.Difficulty) return "";
    var heroes = (_ndPreviewHeroes != null) ? _ndPreviewHeroes : S.expectedParty.heroes;
    var pod = window.Difficulty.poder(heroes, S.expectedParty.level);
    var nd = _ndPorSala();
    function linha(rot, valor) {
      var f = window.Difficulty.faixa(valor, pod);
      var pct = Math.max(4, Math.min(100, (valor / (pod * 1.5)) * 100));
      return '<div style="margin-top:4px"><span>' + rot + ': <b>' + valor.toFixed(2) + '</b> — ' +
        '<span style="color:' + f.color + '">' + t("ui.dificuldade." + f.key) + '</span></span>' +
        '<div style="height:8px;background:#241d14;border-radius:4px;overflow:hidden;margin-top:2px">' +
        '<div style="height:100%;width:' + pct + '%;background:' + f.color + '"></div></div></div>';
    }
    var atual = (_ndPreviewHeroes != null ? _ndPreviewHeroes : S.expectedParty.heroes);
    var sel = [2, 4, 6].map(function (n) {
      return '<button data-ndprev="' + n + '" class="ndprev' + (atual === n ? ' on' : '') + '">' + n + '</button>';
    }).join("");
    return '<hr style="border-color:#3a3022;margin:10px 0"><label>🌡️ ' + t("ui.editor.masmorra.termometro.titulo", { poder: pod }) + '</label>' +
      linha(t("ui.editor.masmorra.termometro.total"), nd.total) + linha(t("ui.editor.masmorra.termometro.pior_sala"), nd.pior) +
      '<div style="margin-top:6px;display:flex;gap:4px;align-items:center"><span>' + t("ui.editor.masmorra.termometro.preview") + '</span>' + sel + '</div>';
  }

  // ── Coordenadas nas descrições ────────────────────────────────────────────
  // Toda entidade selecionada mostra onde está no grid (x = coluna, y = linha,
  // contando a partir de 0 no canto superior esquerdo) — a mesma convenção dos
  // avisos de validação e do indicador de cursor na barra de status.
  function _xy(p) { return "(" + p[0] + "," + p[1] + ")"; }
  function _faixaXY(tiles) {
    if (!tiles || !tiles.length) return "";
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    for (const [x, y] of tiles) { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); }
    return x0 === x1 && y0 === y1 ? _xy([x0, y0]) : _xy([x0, y0]) + " → " + _xy([x1, y1]);
  }
  function _salaDe(p) {
    const rid = p ? roomIdAt(p[0], p[1]) : null;
    return rid == null ? t("ui.editor.masmorra.canvas.fora_de_sala") : t("ui.editor.masmorra.canvas.sala_n", { n: rid });
  }
  // Referência curta de uma sala: "#3 (4,2)→(9,7)".
  function _salaRef(id) {
    const r = S.rooms.find(r => r.id === id);
    return r ? "#" + id + " " + _xy([r.x, r.y]) + "→" + _xy([r.x + r.w - 1, r.y + r.h - 1]) : "#" + id;
  }
  function _coordsSelecao(sel) {
    const k = sel.kind, ref = sel.ref;
    if (k === "room") return _xy([ref.x, ref.y]) + " → " + _xy([ref.x + ref.w - 1, ref.y + ref.h - 1]) + " · " + t("ui.editor.masmorra.painel.tamanho_casas", { w: ref.w, h: ref.h });
    if (k === "door") return _xy([ref.x, ref.y]) + " · " + _salaDe([ref.x, ref.y]);
    if (k === "bridge") return _xy(ref.inicio) + " → " + _xy(ref.fim);
    if (k === "monster") return _faixaXY(monsterTiles(ref)) + " · " + _salaDe(ref.pos);
    if (k === "decor") {
      const base = isWallDecor(ref) ? _xy(ref.pos) + " (parede)" : _faixaXY(decorTiles(ref));
      return base + " · " + _salaDe(ref.pos);
    }
    const pos = ref && ref.pos ? ref.pos : sel.pos;
    return pos ? _xy(pos) + " · " + _salaDe(pos) : "";
  }

  function _mostrarCoordsCursor(c) {
    const el = document.getElementById("cursor-coords");
    if (!el) return;
    el.textContent = c ? "📍 " + _xy(c) + " · " + _salaDe(c) : "";
  }
  board.addEventListener("mouseleave", () => _mostrarCoordsCursor(null));

  function _hostilityHtml(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, c =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" })[c]);
  }

  function _hostilitySubtypeLabel(id) {
    const k = "ui.editor.subtipo." + id;
    return window.I18N && window.I18N.tem(k) ? t(k) : id.replace(/_/g, " ");
  }

  function _monsterHostilityPanelHTML(ref) {
    const override = ref.hostility_override && typeof ref.hostility_override === "object"
      ? ref.hostility_override : null;
    const mode = override ? override.mode : "bestiary";
    const rules = mode === "custom" && override.rules && typeof override.rules === "object"
      ? override.rules : {};
    const selectedSubtypes = new Set(Array.isArray(rules.subtypes) ? rules.subtypes : []);
    const selectedTypes = new Set(Array.isArray(rules.types) ? rules.types : []);
    const subtypeIds = [...new Set(CAT.monsters.map(m => m.subtipo || (m.undead ? "morto_vivo" : "raca_padrao")))].sort();
    const monsters = [...new Map(CAT.monsters.filter(m => m && m.type).map(m => [m.type, m])).values()]
      .sort((a, b) => String(a.name).localeCompare(String(b.name), "pt-BR"));
    return `<div class="monster-hostility-override">
      <b>⚔️ ${t("ui.editor.masmorra.hostilidade.titulo")}</b>
      <small>${t("ui.editor.masmorra.hostilidade.so_este")}</small>
      <select id="p-hostility-mode">
        <option value="bestiary"${mode === "bestiary" ? " selected" : ""}>${t("ui.editor.masmorra.hostilidade.bestiario")}</option>
        <option value="none"${mode === "none" ? " selected" : ""}>${t("ui.editor.masmorra.hostilidade.nenhuma")}</option>
        <option value="custom"${mode === "custom" ? " selected" : ""}>${t("ui.editor.masmorra.hostilidade.escolher")}</option>
      </select>
      ${mode === "custom" ? `<div class="monster-hostility-options">
        <label><input type="checkbox" id="p-hostility-all"${rules.all_monsters ? " checked" : ""}> ${t("ui.editor.masmorra.hostilidade.todos")}</label>
        <details><summary>${t("ui.editor.masmorra.hostilidade.subtipos", { n: selectedSubtypes.size })}</summary><div>${subtypeIds.map(id =>
          `<label><input type="checkbox" data-hostility-subtype="${_hostilityHtml(id)}"${selectedSubtypes.has(id) ? " checked" : ""}> ${_hostilityHtml(_hostilitySubtypeLabel(id))}</label>`).join("")}</div></details>
        <details><summary>${t("ui.editor.masmorra.hostilidade.criaturas", { n: selectedTypes.size })}</summary><div>${monsters.map(m =>
          `<label><input type="checkbox" data-hostility-type="${_hostilityHtml(m.type)}"${selectedTypes.has(m.type) ? " checked" : ""}> ${_hostilityHtml(nomeCat("monstro", m.type, m.name))}</label>`).join("")}</div></details>
        <small>${t("ui.editor.masmorra.hostilidade.ou")}</small>
      </div>` : ""}
    </div>`;
  }

  function _monsterFugaPanelHTML(ref) {
    const f = ref.fuga_chefe && typeof ref.fuga_chefe === "object" ? ref.fuga_chefe : { fato: "", texto: "" };
    return `<div style="margin-top:8px"><b>🏃 ${t("ui.editor.masmorra.fuga.titulo")}</b>
      <input id="p-fuga-fato" value="${_hostilityHtml(f.fato)}" placeholder="${t("ui.editor.masmorra.fuga.fato")}" style="width:100%;margin-top:4px">
      <textarea id="p-fuga-texto" placeholder="${t("ui.editor.masmorra.fuga.texto")}" style="width:100%;margin-top:4px">${_hostilityHtml(f.texto)}</textarea></div>`;
  }

  function _bindMonsterFugaPanel(ref) {
    const fatoEl = document.getElementById("p-fuga-fato"), textoEl = document.getElementById("p-fuga-texto");
    if (!fatoEl || !textoEl) return;
    const salvar = () => {
      const fato = fatoEl.value.trim(), texto = textoEl.value.trim();
      if (fato && texto) ref.fuga_chefe = { fato, texto }; else delete ref.fuga_chefe;
    };
    fatoEl.onchange = salvar; textoEl.onchange = salvar;
  }

  function _bindMonsterHostilityPanel(ref) {
    const modeEl = document.getElementById("p-hostility-mode");
    if (!modeEl) return;
    modeEl.onchange = e => {
      const mode = e.target.value;
      if (mode === "bestiary") delete ref.hostility_override;
      else if (mode === "none") ref.hostility_override = { mode: "none" };
      else {
        const previous = ref.hostility_override && ref.hostility_override.mode === "custom"
          ? ref.hostility_override.rules : null;
        ref.hostility_override = { mode: "custom", rules: {
          all_monsters: !!(previous && previous.all_monsters),
          subtypes: previous && Array.isArray(previous.subtypes) ? previous.subtypes.slice() : [],
          types: previous && Array.isArray(previous.types) ? previous.types.slice() : [],
        } };
      }
      renderPanel();
    };
    const saveRules = () => {
      if (!ref.hostility_override || ref.hostility_override.mode !== "custom") return;
      ref.hostility_override.rules = {
        all_monsters: !!document.getElementById("p-hostility-all").checked,
        subtypes: [...panel.querySelectorAll("[data-hostility-subtype]:checked")].map(x => x.dataset.hostilitySubtype),
        types: [...panel.querySelectorAll("[data-hostility-type]:checked")].map(x => x.dataset.hostilityType),
      };
    };
    const all = document.getElementById("p-hostility-all");
    if (all) all.onchange = saveRules;
    panel.querySelectorAll("[data-hostility-subtype], [data-hostility-type]")
      .forEach(input => input.onchange = saveRules);
  }

  function renderPanel() {
    _renderPanelCorpo();
    if (!S.sel) return;
    const txt = _coordsSelecao(S.sel);
    if (!txt) return;
    const head = panel.querySelector("b");
    const html = `<div class="sel-coords" style="margin-top:4px;color:#f0c867;font-size:12px">📍 ${txt}</div>`;
    if (head) head.insertAdjacentHTML("afterend", html);
    else panel.insertAdjacentHTML("afterbegin", html);
  }

  function _renderPanelCorpo() {
    if (!S.sel) {
      const OBJ = ["kill_target", "kill_all", "reach_exit", "all_heroes_at_exit", "open_key_chest", "rescue_prisoner", "salas_obrigatorias"];
      const o = S.objectives;
      if (!Array.isArray(o.steps)) o.steps = [];
      const escStep = value => String(value == null ? "" : value).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
      normalizeObjective(o.primary, true);
      o.secondary.forEach(s => normalizeObjective(s, false));
      const spawnList = S.heroSpawns.map((s, i) => {
        const h = heroSpawnMeta(s.class_id);
        return `<div style="display:flex;justify-content:space-between;align-items:center;margin-top:4px">
          <span>${h.emoji} ${nomeCat("classe", h.id, h.id)} <small>(${s.pos[0]},${s.pos[1]})</small></span>
          <button class="hero-spawn-rm" data-i="${i}">×</button>
        </div>`;
      }).join("") || `<small style="color:#8a7a5a">${t("ui.editor.masmorra.painel.nenhuma_posicao_inicial")}</small>`;
      panel.innerHTML = `<b>🗺️ ${t("ui.editor.masmorra.painel.titulo")}</b>
        <label>${t("ui.editor.masmorra.painel.modo_inicio")}</label>
        <select id="start-mode">
          <option value="entrance"${S.startMode === "entrance" ? " selected" : ""}>${t("ui.editor.masmorra.painel.entrada_tradicional")}</option>
          <option value="hero_spawns"${S.startMode === "hero_spawns" ? " selected" : ""}>${t("ui.editor.masmorra.painel.herois_separados")}</option>
        </select>
        ${S.startMode === "hero_spawns" ? `<div style="margin-top:6px;color:#b9a87f;font-size:11px">${t("ui.editor.masmorra.painel.posicione_classe")}</div><div id="hero-spawn-list">${spawnList}</div>` : ""}
        <hr style="border-color:#3a3022;margin:10px 0">
        <label>${t("ui.editor.masmorra.painel.objetivo_principal")}</label>
        <select id="o-prim">${OBJ.map(objId => `<option value="${objId}"${o.primary.type === objId ? " selected" : ""}>${t("ui.editor.masmorra.objetivo." + objId)}</option>`).join("")}</select>
        ${rewardFieldsHTML(o.primary, "o-prim-rw")}
        ${resgateFieldsHTML(o.primary)}
        <label title="${t("ui.editor.masmorra.recompensa.se_falhar_dica")}">${t("ui.editor.masmorra.recompensa.se_falhar")}</label>
        <label>${t("ui.editor.masmorra.recompensa.renome")} <input id="o-sf-renome" type="number" value="${(o.primary.se_falhar && o.primary.se_falhar.renome) | 0}"></label>
        <label>${t("ui.editor.masmorra.recompensa.fato")} <input id="o-sf-fato" value="${((o.primary.se_falhar && o.primary.se_falhar.fato) || "").replace(/"/g, "&quot;")}"></label>
        <label><input type="checkbox" id="o-alt-on"${o.alternativo ? " checked" : ""}> ${t("ui.editor.masmorra.recompensa.alternativo")}</label>
        ${o.alternativo ? `<select id="o-alt-type">${OBJ.map(objId => `<option value="${objId}"${o.alternativo.type === objId ? " selected" : ""}>${t("ui.editor.masmorra.objetivo." + objId)}</option>`).join("")}</select>${rewardFieldsHTML(o.alternativo, "o-alt-rw")}` : ""}
        <hr style="border-color:#3a3022;margin:10px 0">
        <label>${t("ui.editor.masmorra.painel.objetivos_secundarios")}</label>
        <div id="o-sec">${o.secondary.map((s, i) => `<div class="o-sec-item" style="border-top:1px solid #3a3022;padding-top:6px;margin-top:6px">
          <select data-i="${i}" class="o-secsel">${OBJ.map(objId => `<option value="${objId}"${s.type === objId ? " selected" : ""}>${t("ui.editor.masmorra.objetivo." + objId)}</option>`).join("")}</select>
          <button data-i="${i}" class="o-rm">× ${t("ui.editor.masmorra.painel.remover")}</button>
          ${rewardFieldsHTML(s, "o-sec" + i + "-rw")}
        </div>`).join("")}</div>
        <button id="o-add">+ ${t("ui.editor.masmorra.painel.secundario")}</button>
        <hr style="border-color:#3a3022;margin:10px 0">
        <label>🧭 ${t("ui.editor.masmorra.etapas.titulo")}</label>
        <div id="mission-steps">${o.steps.map((step, i) => `<div class="mission-step" data-i="${i}" style="border-top:1px solid #3a3022;padding:7px 0;margin-top:5px">
          <div style="display:flex;gap:4px;align-items:center"><b style="flex:1">${t("ui.editor.masmorra.etapas.etapa", { n: i + 1 })}</b>
            <button type="button" data-step-up="${i}" ${i === 0 ? "disabled" : ""}>↑</button>
            <button type="button" data-step-down="${i}" ${i === o.steps.length - 1 ? "disabled" : ""}>↓</button>
            <button type="button" data-step-remove="${i}">×</button></div>
          <input data-step-id="${i}" value="${escStep(step.id)}" aria-label="ID" placeholder="id_etapa" style="width:100%;margin-top:4px">
          <select data-step-condition="${i}" style="width:100%;margin-top:4px">${OBJ.map(type => `<option value="${type}"${step.condition?.type === type ? " selected" : ""}>${t("ui.editor.masmorra.objetivo." + type)}</option>`).join("")}</select>
          <input data-step-text="pt" data-i="${i}" value="${escStep(step.text?.pt)}" placeholder="${t("ui.editor.masmorra.etapas.pt")}" style="width:100%;margin-top:4px">
          <input data-step-text="en" data-i="${i}" value="${escStep(step.text?.en)}" placeholder="${t("ui.editor.masmorra.etapas.en")}" style="width:100%;margin-top:4px">
        </div>`).join("")}</div>
        <button type="button" id="o-step-add">+ ${t("ui.editor.masmorra.etapas.adicionar")}</button>
        <hr style="border-color:#3a3022;margin:10px 0">
        <label>⏳ ${t("ui.editor.masmorra.relogio.titulo")}</label>
        <div id="rel-box" style="font-size:12px">
          <input id="rel-id" value="${escStep(S.relogio ? S.relogio.id : "")}" placeholder="${t("ui.editor.masmorra.relogio.id")}" style="width:100%;margin-top:4px">
          <input id="rel-limite" type="number" min="1" value="${S.relogio ? S.relogio.limite : 10}" title="${t("ui.editor.masmorra.relogio.limite")}" style="width:100%;margin-top:4px">
          <input id="rel-fato" value="${escStep(S.relogio ? S.relogio.fato_ao_passar : "")}" placeholder="${t("ui.editor.masmorra.relogio.fato")}" style="width:100%;margin-top:4px">
          <small>${t("ui.editor.masmorra.relogio.avisos")}</small>
          ${(S.relogio ? S.relogio.avisos : []).map((a, i) => `<div style="display:flex;gap:4px;margin-top:4px">
            <input class="rel-aviso-em" data-i="${i}" type="number" min="1" value="${a.em}" title="${t("ui.editor.masmorra.relogio.aviso_em")}" style="width:52px">
            <input class="rel-aviso-texto" data-i="${i}" value="${escStep(a.texto)}" placeholder="${t("ui.editor.masmorra.relogio.aviso_texto")}" style="flex:1">
            <button type="button" class="rel-aviso-rm" data-i="${i}">×</button></div>`).join("")}
          <button type="button" id="rel-aviso-add">+ ${t("ui.editor.masmorra.relogio.adicionar_aviso")}</button>
        </div>
        <hr style="border-color:#3a3022;margin:10px 0">
        <label>⚠️ ${t("ui.editor.masmorra.painel.reforcos_mestre")}</label>
        <div id="reinforce-list">${S.masterReinforcements.map((r, i) => {
          const meta = CAT.monsters.find(m => m.type === r.type) || {};
          return `<div style="display:flex;justify-content:space-between;align-items:center;margin-top:4px">
            <span>${meta.emoji || "👾"} ${nomeCat("monstro", r.type, meta.name || r.type)} ×${r.count}</span>
            <button data-i="${i}" class="reinforce-rm">×</button>
          </div>`;
        }).join("") || `<small style="color:#8a7a5a">${t("ui.editor.masmorra.painel.nenhum_reforco")}</small>`}</div>
        <div style="display:flex;gap:4px;align-items:flex-end;margin-top:6px">
          <select id="reinforce-type" style="flex:1">${opt(CAT.monsters.map(m => ({ v: m.type, name: nomeCat("monstro", m.type, m.name) })), "", o => o.v + " — " + o.name)}</select>
          <input id="reinforce-count" type="number" min="1" value="1" style="width:56px">
          <button id="reinforce-add-btn">+</button>
        </div>
        <hr style="border-color:#3a3022;margin:10px 0">
        <label>👥 ${t("ui.editor.masmorra.painel.grupo_esperado")}</label>
        <div style="display:flex;gap:6px;align-items:center;margin-top:4px">
          <span>${t("ui.editor.masmorra.painel.herois")}</span><input id="ep-heroes" type="number" min="1" max="6" value="${S.expectedParty.heroes}" style="width:48px">
          <span>${t("ui.editor.masmorra.painel.nivel")}</span><input id="ep-level" type="number" min="1" value="${S.expectedParty.level}" style="width:48px">
        </div>
        ${_termometroHTML()}
        ${_avisosDesignHTML()}
        <hr style="border-color:#3a3022;margin:10px 0">
        <label>💰 ${t("ui.editor.tesouro.titulo")}</label>
        <div id="map-tesouro">${EDITOR_TESOURO.html("mt", S.tesouro, CAT.items)}</div>
        <hr style="border-color:#3a3022;margin:10px 0">
        <label>🪤 ${t("ui.editor.armadilhas.titulo")}</label>
        <div id="map-armadilhas">${EDITOR_ARMADILHAS.html("ma", S.armadilhas)}</div>`;
      const temServidor = window.EDITOR_SAVE && window.EDITOR_SAVE.previewArmadilhas && location.protocol !== "file:";
      EDITOR_ARMADILHAS.ligar(document.getElementById("map-armadilhas"), "ma", S.armadilhas, {
        aoMudar: (r, redesenhar) => { S.armadilhas = r; if (redesenhar !== false) renderPanel(); },
        sortear: temServidor ? r => window.EDITOR_SAVE.previewArmadilhas({ defn: buildJSON(), receita: r }) : null,
        confirmar: texto => window.confirm(texto),
        fixar: plano => { EDITOR_ARMADILHAS.fixar(S, plano); renderPanel(); render(); updateStatus(); },
      });
      EDITOR_TESOURO.ligar(document.getElementById("map-tesouro"), "mt", S.tesouro, {
        itens: CAT.items,
        aoMudar: (r, redesenhar) => { S.tesouro = r; if (redesenhar !== false) renderPanel(); },
        ver: (window.EDITOR_SAVE && window.EDITOR_SAVE.previewTesouro && location.protocol !== "file:")
          ? r => window.EDITOR_SAVE.previewTesouro({ defn: buildJSON(), receita: r, tipo: "tabuleiro" }) : null,
      });
      document.getElementById("start-mode").onchange = e => {
        S.startMode = e.target.value;
        if (S.startMode === "hero_spawns") { S.entrance = null; S.meta.saida_permitida = false; }
        else if (S.tool === "hero_spawn") S.tool = "select";
        buildToolbar(); renderPanel(); render(); updateStatus();
      };
      const exitToggle = document.getElementById("m-saida");
      if (exitToggle) {
        exitToggle.disabled = S.startMode === "hero_spawns";
        exitToggle.checked = S.startMode === "hero_spawns" ? false : S.meta.saida_permitida !== false;
      }
      panel.querySelectorAll(".hero-spawn-rm").forEach(b => b.onclick = () => {
        S.heroSpawns.splice(Number(b.dataset.i), 1); renderPanel(); render(); updateStatus();
      });
      document.getElementById("o-prim").onchange = e => {
        o.primary.type = e.target.value;
        if (o.steps.length) o.steps[o.steps.length - 1].condition = { type: o.primary.type };
        renderPanel();
      };
      wireRewardFields(o.primary, "o-prim-rw");
      wireResgateFields(o.primary);
      const sfSet = (k, v) => {
        const sf = o.primary.se_falhar = o.primary.se_falhar || {};
        if (v) sf[k] = v; else delete sf[k];
        if (!Object.keys(sf).length) delete o.primary.se_falhar;
      };
      document.getElementById("o-sf-renome").onchange = e => sfSet("renome", Math.trunc(Number(e.target.value)) || 0);
      document.getElementById("o-sf-fato").onchange = e => sfSet("fato", e.target.value.trim());
      document.getElementById("o-alt-on").onchange = e => {
        if (e.target.checked) o.alternativo = normalizeObjective({ type: "kill_target", xp: 0 }, true);
        else delete o.alternativo;
        renderPanel();
      };
      if (o.alternativo) {
        document.getElementById("o-alt-type").onchange = e => { o.alternativo.type = e.target.value; };
        wireRewardFields(o.alternativo, "o-alt-rw");
      }
      document.getElementById("o-add").onclick = () => { o.secondary.push({ type: "rescue_prisoner", ...objDefaults(false) }); renderPanel(); };
      panel.querySelectorAll(".o-secsel").forEach(sel => sel.onchange = e => { o.secondary[Number(e.target.dataset.i)].type = e.target.value; });
      panel.querySelectorAll(".o-rm").forEach(b => b.onclick = () => { o.secondary.splice(Number(b.dataset.i), 1); renderPanel(); });
      document.getElementById("o-step-add").onclick = () => {
        const n = Date.now().toString(36);
        o.steps.push({ id: "etapa_" + n, condition: { type: o.primary.type }, text: { pt: "", en: "" } });
        renderPanel();
      };
      panel.querySelectorAll("[data-step-id]").forEach(input => input.onchange = e => { o.steps[Number(e.target.dataset.stepId)].id = e.target.value.trim(); updateStatus(); });
      panel.querySelectorAll("[data-step-condition]").forEach(select => select.onchange = e => { o.steps[Number(e.target.dataset.stepCondition)].condition = { type: e.target.value }; renderPanel(); });
      panel.querySelectorAll("[data-step-text]").forEach(input => input.onchange = e => { o.steps[Number(e.target.dataset.i)].text[e.target.dataset.stepText] = e.target.value; updateStatus(); });
      panel.querySelectorAll("[data-step-remove]").forEach(button => button.onclick = e => {
        o.steps.splice(Number(e.currentTarget.dataset.stepRemove), 1);
        if (o.steps.length) o.steps[o.steps.length - 1].condition = { type: o.primary.type };
        renderPanel();
      });
      panel.querySelectorAll("[data-step-up], [data-step-down]").forEach(button => button.onclick = e => {
        const from = Number(e.currentTarget.dataset.stepUp ?? e.currentTarget.dataset.stepDown);
        const to = from + (e.currentTarget.hasAttribute("data-step-up") ? -1 : 1);
        if (to < 0 || to >= o.steps.length) return;
        [o.steps[from], o.steps[to]] = [o.steps[to], o.steps[from]];
        o.steps[o.steps.length - 1].condition = { type: o.primary.type };
        renderPanel();
      });
      o.secondary.forEach((s, i) => wireRewardFields(s, "o-sec" + i + "-rw"));
      const relLer = () => {
        const id = document.getElementById("rel-id").value.trim().toLowerCase().replace(/[^a-z0-9_]/g, "_");
        if (!id) { S.relogio = null; return; }
        S.relogio = S.relogio || { id, limite: 10, fato_ao_passar: "", avisos: [] };
        S.relogio.id = id;
        S.relogio.limite = Math.max(1, parseInt(document.getElementById("rel-limite").value, 10) || 1);
        S.relogio.fato_ao_passar = document.getElementById("rel-fato").value.trim();
      };
      for (const el of ["rel-id", "rel-limite", "rel-fato"]) document.getElementById(el).onchange = () => { relLer(); renderPanel(); };
      document.getElementById("rel-aviso-add").onclick = () => {
        relLer();
        if (!S.relogio) return;
        S.relogio.avisos.push({ em: 1, texto: "" }); renderPanel();
      };
      panel.querySelectorAll(".rel-aviso-rm").forEach(b => b.onclick = () => { S.relogio.avisos.splice(Number(b.dataset.i), 1); renderPanel(); });
      panel.querySelectorAll(".rel-aviso-em").forEach(el => el.onchange = () => { S.relogio.avisos[Number(el.dataset.i)].em = Math.max(1, parseInt(el.value, 10) || 1); });
      panel.querySelectorAll(".rel-aviso-texto").forEach(el => el.onchange = () => { S.relogio.avisos[Number(el.dataset.i)].texto = el.value; });
      document.getElementById("reinforce-add-btn").onclick = () => {
        const type = document.getElementById("reinforce-type").value;
        const count = Math.max(1, Number(document.getElementById("reinforce-count").value) | 0);
        if (!type) return;
        const existing = S.masterReinforcements.find(r => r.type === type);
        if (existing) existing.count += count; else S.masterReinforcements.push({ type, count });
        renderPanel();
      };
      panel.querySelectorAll(".reinforce-rm").forEach(b => b.onclick = () => { S.masterReinforcements.splice(Number(b.dataset.i), 1); renderPanel(); });
      var epH = document.getElementById("ep-heroes");
      var epL = document.getElementById("ep-level");
      if (epH) epH.onchange = e => { S.expectedParty.heroes = Math.max(1, Math.min(6, parseInt(e.target.value, 10) || 4)); renderPanel(); };
      if (epL) epL.onchange = e => { S.expectedParty.level = Math.max(1, parseInt(e.target.value, 10) || 1); renderPanel(); };
      var btnInteg = document.getElementById("btn-integ");
      if (btnInteg) btnInteg.onclick = verificarIntegridade;
      panel.querySelectorAll(".ndprev").forEach(function (b) {
        b.onclick = function () {
          var n = parseInt(b.dataset.ndprev, 10);
          _ndPreviewHeroes = (_ndPreviewHeroes === n) ? null : n;
          renderPanel();
        };
      });
      return;
    }
    const k = S.sel.kind, ref = S.sel.ref;
    if (k === "bridge") {
      const tiles = bridgeTilesOf(ref);
      panel.innerHTML = `<b>🌉 ${t("ui.editor.masmorra.painel.ponte_titulo")}</b>
        <div style="color:#a89773;font-size:11px;line-height:1.5;margin-top:6px">${t("ui.editor.masmorra.painel.ponte_info", { casas: tiles.length, largura: ref.largura, altura: ref.altura })}</div>
        <label style="display:block;margin-top:8px;font-size:11px;color:#b9a87f">${t("ui.editor.masmorra.painel.material")}
          <select id="bridge-selected-material"><option value="madeira"${ref.material !== "pedra_rustica" ? " selected" : ""}>${t("ui.editor.masmorra.painel.madeira")}</option><option value="pedra_rustica"${ref.material === "pedra_rustica" ? " selected" : ""}>${t("ui.editor.masmorra.painel.pedra_rustica")}</option></select>
        </label>
        <div style="color:#8a7a5a;font-size:11px;margin-top:6px">${t("ui.editor.masmorra.painel.ponte_hint")}</div>
        <button id="bridge-delete" style="margin-top:10px">🗑 ${t("ui.editor.masmorra.painel.deletar_ponte")}</button>`;
      document.getElementById("bridge-selected-material").onchange = e => {
        ref.material = e.target.value === "pedra_rustica" ? "pedra_rustica" : "madeira";
        renderPanel(); render();
      };
      document.getElementById("bridge-delete").onclick = () => deleteSelectedEntity();
      return;
    }
    if (k === "door") {
      const rot = doorRotationAt(ref.x, ref.y);
      const group = portcullisGroupAt(ref.x, ref.y);
      const conditionKey = group ? group.anchor : doorKey(ref.x, ref.y);
      const [conditionX, conditionY] = conditionKey.split(",").map(Number);
      const condition = doorConditionAt(conditionX, conditionY);
      if (group && condition) for (const [x, y] of group.cells) S.doorConditions[doorKey(x, y)] = condition;
      const keyItems = CAT.items.map(it => ({ v: it.id, name: nomeCat("item", it.id, it.name) }));
      const keyDecors = S.decorations.filter(d => d.key_objective);
      const selectedDecorKeys = new Set(condition?.key_decor_ids || []);
      panel.innerHTML = `<b>🚪 ${t("ui.editor.masmorra.painel.porta_titulo")}</b>
        <div style="margin-top:6px;color:#f0c867"><b>${t("ui.editor.masmorra.painel.frente_imagem", { frente: doorFrontLabel(ref.x, ref.y) })}</b></div>
        <div style="font-size:11px;color:#8a7a5a;margin-top:4px">${t("ui.editor.masmorra.painel.giros_aplicados", { n: rot })}</div>
        <button id="door-rotate" style="margin-top:8px">↻ ${t("ui.editor.masmorra.painel.girar_90_r")}</button>
        <small style="display:block;color:#8a7a5a;margin-top:6px">${t("ui.editor.masmorra.painel.seta_dourada_hint")}</small>
        <label style="margin-top:10px;display:block">${t("ui.editor.masmorra.painel.estilo_porta")}</label>
        <select id="door-style">
          <option value=""${!group ? " selected" : ""}>${t("ui.editor.masmorra.painel.porta_comum")}</option>
          <option value="portao_levadico"${group ? " selected" : ""}>${t("ui.editor.masmorra.painel.portao_levadico")}</option>
        </select>
        ${group ? `<div style="font-size:11px;color:#b9a87f;margin-top:5px">${t("ui.editor.masmorra.painel.portao_largura", { casas: group.cells.length })}</div>
          <button id="door-span-pick" style="margin-top:6px">↔ ${t("ui.editor.masmorra.painel.portao_ajustar_largura")}</button>
          ${portcullisSpanPick ? `<small style="display:block;color:#f0c867;margin-top:5px">${t("ui.editor.masmorra.painel.portao_arraste_hint")}</small>` : ""}
          ${portcullisSpanMessage ? `<small style="display:block;color:#e07868;margin-top:5px">${portcullisSpanMessage}</small>` : ""}` : ""}
        <div style="margin-top:10px;border-top:1px solid #4a3a2a;padding-top:8px">
          <b>🔐 ${t("ui.editor.masmorra.painel.condicao_abertura")}</b>
          <select id="door-condition-type">
            <option value="none"${!condition ? " selected" : ""}>${t("ui.editor.masmorra.painel.sem_condicao")}</option>
            <option value="item"${condition?.type === "item" ? " selected" : ""}>${t("ui.editor.masmorra.painel.item_chave")}</option>
            <option value="decor"${condition?.type === "decor" ? " selected" : ""}>${t("ui.editor.masmorra.painel.objeto_chave_ativado")}</option>
            <option value="licao"${condition?.type === "licao" ? " selected" : ""}>${t("ui.editor.masmorra.painel.licao_cumprida")}</option>
            <option value="requirement"${condition?.type === "requirement" ? " selected" : ""}>${t("ui.editor.masmorra.rotas.trava_externa")}</option>
            ${condition?.type === "gas" ? `<option value="gas" selected disabled>☠️ ${t("ui.editor.masmorra.painel.gas_consumido")}</option>` : ""}
          </select>
          ${condition?.type === "licao" ? (() => {
            const licoes = S.falas.filter(f => f.tarefa && f.tarefa.tipo);
            if (!licoes.length) return `<small style="color:#d8a0a0">${t("ui.editor.masmorra.painel.crie_fala_tarefa")}</small>`;
            return `<label>${t("ui.editor.masmorra.painel.licao_necessaria")}</label><select id="door-condition-licao">${licoes.map(l => `<option value="${l.id}"${condition.licao_id === l.id ? " selected" : ""}>${l.id} ${_xy(l.pos)} — ${(l.tarefa.texto_curto || "").slice(0, 30)}</option>`).join("")}</select>`;
          })() : ""}
          ${condition?.type === "item" ? `<label>${t("ui.editor.masmorra.painel.item_necessario")}</label><select id="door-condition-item">${opt(keyItems, condition.item_id || "", o => o.v + " — " + o.name)}</select>` : ""}
          ${condition?.type === "requirement" ? `<small>${t("ui.editor.masmorra.rotas.trava_hint")}</small>
            <label>${t("ui.editor.masmorra.rotas.requisito_renome")} <input id="door-req-renome" type="number" min="0" value="${Number(condition.requirement?.renome_min || 0)}"></label>
            <label>${t("ui.editor.masmorra.rotas.requisito_nivel")} <input id="door-req-level" type="number" min="0" value="${Number(condition.requirement?.nivel_grupo_min || 0)}"></label>
            <label>${t("ui.editor.masmorra.rotas.requisito_item")} <select id="door-req-item"><option value="">—</option>${opt(keyItems, condition.requirement?.item_id || "", o => o.v + " — " + o.name)}</select></label>
            <label>${t("ui.editor.masmorra.rotas.requisito_fato")} <input id="door-req-fact" value="${String(condition.requirement?.fato || "").replace(/[&<>\"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]))}"></label>
            <label>${t("ui.editor.masmorra.rotas.requisito_aventura")} <input id="door-req-adventure" value="${String(condition.requirement?.aventura_id || "").replace(/[&<>\"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]))}"></label>` : ""}
          ${condition?.type === "decor" ? `<label>${t("ui.editor.masmorra.painel.modo_ativacoes")}</label><select id="door-condition-mode">
              <option value="any"${condition.keys_mode !== "all" ? " selected" : ""}>${t("ui.editor.masmorra.painel.qualquer_objeto")}</option>
              <option value="all"${condition.keys_mode === "all" ? " selected" : ""}>${t("ui.editor.masmorra.painel.todos_objetos")}</option>
            </select>
            <label>${t("ui.editor.masmorra.painel.objetos_chave")}</label>
            ${keyDecors.length ? keyDecors.map(d => `<label style="display:block"><input type="checkbox" class="door-condition-key" data-id="${d.id}"${selectedDecorKeys.has(d.id) ? " checked" : ""}> ${nomeCat("decor", d.type, decorMeta(d.type)?.nome || d.type)} ${_xy(d.pos)}</label>`).join("") : `<small style="color:#d8a0a0">${t("ui.editor.masmorra.painel.marque_decor_chave")}</small>`}` : ""}
        </div>`;
      document.getElementById("door-rotate").onclick = rotateDoorSelected;
      document.getElementById("door-style").onchange = e => {
        const current = portcullisGroupAt(ref.x, ref.y);
        if (current) removePortcullisGroup(current.anchor);
        if (e.target.value === "portao_levadico") S.doorStyles[doorKey(ref.x, ref.y)] = e.target.value;
        portcullisSpanPick = false; portcullisSpanDrag = null; portcullisSpanSource = null;
        renderPanel(); render();
      };
      const spanButton = document.getElementById("door-span-pick");
      if (spanButton) spanButton.onclick = () => {
        portcullisSpanPick = true; portcullisSpanDrag = null; portcullisSpanMessage = "";
        portcullisSpanSource = group.anchor;
        S.tool = "select"; regionSelection = null;
        renderPanel(); render();
      };
      document.getElementById("door-condition-type").onchange = e => {
        if (e.target.value === "none") setDoorConditionGroup(ref.x, ref.y, null);
        else if (e.target.value === "item") setDoorConditionGroup(ref.x, ref.y, { type: "item", item_id: keyItems[0]?.v || "" });
        else if (e.target.value === "licao") setDoorConditionGroup(ref.x, ref.y, { type: "licao", licao_id: (S.falas.find(f => f.tarefa && f.tarefa.tipo) || {}).id || "" });
        else if (e.target.value === "requirement") setDoorConditionGroup(ref.x, ref.y, { type: "requirement", requirement: { renome_min: 0, nivel_grupo_min: 0, item_id: "", fato: "", aventura_id: "" } });
        else setDoorConditionGroup(ref.x, ref.y, { type: "decor", key_decor_ids: [], keys_mode: "any" });
        renderPanel(); render();
      };
      const conditionLicao = document.getElementById("door-condition-licao");
      if (conditionLicao) conditionLicao.onchange = e => { S.doorConditions[conditionKey].licao_id = e.target.value; };
      const conditionItem = document.getElementById("door-condition-item");
      if (conditionItem) conditionItem.onchange = e => { S.doorConditions[conditionKey].item_id = e.target.value; };
      const syncDoorRequirement = () => {
        const req = S.doorConditions[conditionKey]?.requirement;
        if (!req) return;
        req.renome_min = Math.max(0, Number(document.getElementById("door-req-renome")?.value) || 0);
        req.nivel_grupo_min = Math.max(0, Number(document.getElementById("door-req-level")?.value) || 0);
        req.item_id = document.getElementById("door-req-item")?.value || "";
        req.fato = document.getElementById("door-req-fact")?.value || "";
        req.aventura_id = document.getElementById("door-req-adventure")?.value || "";
        updateStatus();
      };
      ["door-req-renome", "door-req-level", "door-req-item", "door-req-fact", "door-req-adventure"].forEach(id => {
        const input = document.getElementById(id); if (input) input.onchange = syncDoorRequirement;
      });
      const conditionMode = document.getElementById("door-condition-mode");
      if (conditionMode) conditionMode.onchange = e => { S.doorConditions[conditionKey].keys_mode = e.target.value === "all" ? "all" : "any"; };
      panel.querySelectorAll(".door-condition-key").forEach(box => box.onchange = e => {
        const ids = S.doorConditions[conditionKey].key_decor_ids || (S.doorConditions[conditionKey].key_decor_ids = []);
        if (e.target.checked) { if (!ids.includes(e.target.dataset.id)) ids.push(e.target.dataset.id); }
        else S.doorConditions[conditionKey].key_decor_ids = ids.filter(id => id !== e.target.dataset.id);
      });
    } else if (k === "hero_spawn") {
      const h = heroSpawnMeta(ref.class_id);
      panel.innerHTML = `<b>${h.emoji} ${t("ui.editor.masmorra.painel.inicio_classe", { classe: nomeCat("classe", h.id, h.id) })}</b>
        <small>${t("ui.editor.masmorra.painel.trocar_heroi_hint")}</small>`;
    } else if (k === "route_exit") {
      const route = S.routes.find(r => r.id === ref.route_id);
      panel.innerHTML = `<b>↗ ${t("ui.editor.masmorra.rotas.saida_titulo")}</b>
        <label>${t("ui.editor.masmorra.rotas.nome_saida")} <input id="route-exit-name" maxlength="80" value="${String(ref.name || "").replace(/[&<>\"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]))}"></label>
        <small>${t("ui.editor.masmorra.rotas.rota")}: ${route ? route.name : ref.route_id}</small>
        <label>${t("ui.editor.masmorra.rotas.marcador")} <input id="route-exit-marcador" maxlength="100" value="${editorEscapeText(ref.marcador || "")}"></label>
        <label>${t("ui.editor.masmorra.rotas.fala")} <input id="route-exit-fala" maxlength="300" value="${editorEscapeText(ref.fala || "")}"></label>
        <small>${t("ui.editor.masmorra.rotas.marcador_dica")}</small>
        <button id="route-exit-delete" type="button">× ${t("ui.editor.masmorra.painel.remover")}</button>`;
      document.getElementById("route-exit-name").onchange = e => { ref.name = e.target.value.trim().slice(0, 80); updateStatus(); };
      document.getElementById("route-exit-delete").onclick = () => deleteSelectedEntity();
      for (const campo of ["marcador", "fala"]) {
        document.getElementById("route-exit-" + campo).onchange = e => { gravarCampoSaida(ref, campo, e.target.value); updateStatus(); };
      }
    } else if (k === "monster") {
      const vs = Array.isArray(ref.vscale) ? ref.vscale : [1, 1];
      const flightMeta = monsterFlightMeta(ref);
      const isFlying = monsterCanFly(ref);
      const defaultAltitude = altitudeClamp(flightMeta && flightMeta.altura_inicial, 2);
      const defaultMaxAltitude = altitudeClamp(flightMeta && flightMeta.altura_max, 10);
      const defaultCanChangeAltitude = flightMeta && flightMeta.pode_alterar_altura !== undefined
        ? !!flightMeta.pode_alterar_altura : true;
      const defaultAltitudeMoveCost = Math.max(1, Math.min(10, Number(flightMeta && flightMeta.custo_mov_altura) || 1));
      const defaultIgnoreFlightObstacles = !!(flightMeta && flightMeta.ignora_obstaculos_voo);
      const altitude = altitudeClamp(ref.altura, defaultAltitude);
      const maxAltitude = Math.max(altitude, altitudeClamp(ref.altura_max, defaultMaxAltitude));
      panel.innerHTML = `<b>👹 ${t("ui.editor.masmorra.painel.monstro_titulo")}</b>
        <label>${t("ui.editor.masmorra.painel.tipo")}</label><select id="p-type">${opt(CAT.monsters.map(m => ({ v: m.type, name: nomeCat("monstro", m.type, m.name) })), ref.type, o => o.v + " — " + o.name)}</select>
        <label>room_id <input id="p-room" value="${ref.room_id ?? ""}"></label>
        ${S.routes.length ? `<label>${t("ui.editor.masmorra.rotas.pertence_rota")} <select id="p-route"><option value="">${t("ui.editor.masmorra.rotas.sem_rota")}</option>${S.routes.map(r => `<option value="${r.id}"${ref.route_id === r.id ? " selected" : ""}>${r.name}</option>`).join("")}</select></label>` : ""}
        <label><input type="checkbox" id="p-boss" ${ref.boss ? "checked" : ""}> ${t("ui.editor.masmorra.painel.chefe_boss")}</label>
        <label><input type="checkbox" id="p-target" ${ref.target ? "checked" : ""}> ${t("ui.editor.masmorra.painel.alvo_objetivo")}</label>
        ${_monsterHostilityPanelHTML(ref)}
        ${_monsterFugaPanelHTML(ref)}
        ${isFlying ? `<div style="margin-top:10px;border-top:1px solid #4a3a2a;padding-top:8px">
          <b>🪽 ${t("ui.editor.masmorra.painel.voo_altitude")}</b>
          <div style="font-size:11px;color:#8a7a5a">${t("ui.editor.masmorra.painel.altura_escala_hint")}</div>
          <label>${t("ui.editor.masmorra.painel.altura_inicial")} <input id="p-altitude" type="number" min="0" max="10" step="1" value="${altitude}"></label>
          <label>${t("ui.editor.masmorra.painel.altura_maxima")} <input id="p-altitude-max" type="number" min="0" max="10" step="1" value="${maxAltitude}"></label>
          <label><input type="checkbox" id="p-altitude-change"${(ref.pode_alterar_altura ?? defaultCanChangeAltitude) ? " checked" : ""}> ${t("ui.editor.masmorra.painel.pode_subir_descer")}</label>
          <label>${t("ui.editor.masmorra.painel.custo_vertical")} <input id="p-altitude-cost" type="number" min="1" max="10" step="1" value="${Math.max(1, Math.min(10, Number(ref.custo_mov_altura) || defaultAltitudeMoveCost))}"> ${t("ui.editor.masmorra.painel.movimento_por_ponto")}</label>
          <label><input type="checkbox" id="p-flight-obstacles"${(ref.ignora_obstaculos_voo ?? defaultIgnoreFlightObstacles) ? " checked" : ""}> ${t("ui.editor.masmorra.painel.ignora_obstaculos_voo")}</label>
        </div>` : `<small style="display:block;margin-top:8px;color:#8a7a5a">${t("ui.editor.masmorra.painel.sem_voo")}</small>`}
        <div style="margin-top:10px;border-top:1px solid #4a3a2a;padding-top:8px">
          <b>${t("ui.editor.masmorra.painel.tamanho_visual_sprite")}</b>
          <div style="font-size:11px;color:#8a7a5a">${t("ui.editor.masmorra.painel.tamanho_visual_hint")}</div>
          <label>${t("ui.editor.masmorra.painel.escala_largura")} <input id="p-vsx" type="number" min="0.2" max="4" step="0.1" value="${vs[0]}"></label>
          <label>${t("ui.editor.masmorra.painel.escala_altura")} <input id="p-vsy" type="number" min="0.2" max="4" step="0.1" value="${vs[1]}"></label>
        </div>`;
      document.getElementById("p-type").onchange = e => {
        ref.type = e.target.value;
        if (!monsterCanFly(ref)) {
          delete ref.altura; delete ref.altura_max;
          delete ref.pode_alterar_altura; delete ref.custo_mov_altura;
          delete ref.ignora_obstaculos_voo;
        }
        renderPanel(); render();
      };
      document.getElementById("p-room").onchange = e => { ref.room_id = e.target.value === "" ? null : Number(e.target.value); };
      const routeInput = document.getElementById("p-route");
      if (routeInput) routeInput.onchange = e => { if (e.target.value) ref.route_id = e.target.value; else delete ref.route_id; updateStatus(); };
      document.getElementById("p-boss").onchange = e => { ref.boss = e.target.checked; };
      document.getElementById("p-target").onchange = e => { ref.target = e.target.checked; };
      _bindMonsterHostilityPanel(ref);
      _bindMonsterFugaPanel(ref);
      const applyMonsterScale = () => {
        const sx = Math.max(0.2, Math.min(4, Number(document.getElementById("p-vsx").value) || 1));
        const sy = Math.max(0.2, Math.min(4, Number(document.getElementById("p-vsy").value) || 1));
        if (sx === 1 && sy === 1) delete ref.vscale; else ref.vscale = [sx, sy];
        render();
      };
      document.getElementById("p-vsx").onchange = applyMonsterScale;
      document.getElementById("p-vsy").onchange = applyMonsterScale;
      if (isFlying) {
        const applyAltitude = () => {
          const n = altitudeClamp(document.getElementById("p-altitude").value, defaultAltitude);
          if (n === defaultAltitude) delete ref.altura; else ref.altura = n;
          const maxEl = document.getElementById("p-altitude-max");
          const max = Math.max(n, altitudeClamp(maxEl.value, defaultMaxAltitude));
          maxEl.value = max;
          if (max === defaultMaxAltitude) delete ref.altura_max; else ref.altura_max = max;
          render();
        };
        const applyAltitudeMax = () => {
          const n = altitudeClamp(document.getElementById("p-altitude").value, defaultAltitude);
          const max = Math.max(n, altitudeClamp(document.getElementById("p-altitude-max").value, defaultMaxAltitude));
          document.getElementById("p-altitude-max").value = max;
          if (max === defaultMaxAltitude) delete ref.altura_max; else ref.altura_max = max;
          if (altitudeClamp(ref.altura, defaultAltitude) > max) ref.altura = max === defaultAltitude ? undefined : max;
          if (ref.altura === undefined) delete ref.altura;
          render();
        };
        const altitudeChange = document.getElementById("p-altitude-change");
        const altitudeCost = document.getElementById("p-altitude-cost");
        const flightObstacles = document.getElementById("p-flight-obstacles");
        document.getElementById("p-altitude").onchange = applyAltitude;
        document.getElementById("p-altitude-max").onchange = applyAltitudeMax;
        altitudeChange.onchange = e => {
          if (e.target.checked === defaultCanChangeAltitude) delete ref.pode_alterar_altura;
          else ref.pode_alterar_altura = e.target.checked;
        };
        altitudeCost.onchange = e => {
          const n = Math.max(1, Math.min(10, Number(e.target.value) | 0));
          e.target.value = n;
          if (n === defaultAltitudeMoveCost) delete ref.custo_mov_altura; else ref.custo_mov_altura = n;
        };
        flightObstacles.onchange = e => {
          if (e.target.checked === defaultIgnoreFlightObstacles) delete ref.ignora_obstaculos_voo;
          else ref.ignora_obstaculos_voo = e.target.checked;
        };
      }
    } else if (k === "chest") {
      panel.innerHTML = `<b>🧰 ${t("ui.editor.masmorra.painel.bau_titulo")}</b>
        <label>${t("ui.editor.masmorra.painel.ouro")} <input id="p-gold" type="number" value="${ref.gold}"></label>
        <label><input type="checkbox" id="p-key" ${ref.key_objective ? "checked" : ""}> ${t("ui.editor.masmorra.painel.bau_chave")}</label>
        <label>${t("ui.editor.masmorra.painel.itens")}</label>
        <div id="p-items">${ref.items.map((it, i) => lootItemRowHTML(it, i, "rm-item")).join("")}</div>
        ${lootItemSelectHTML("p-add")}
        <button id="p-additem">+ ${t("ui.editor.masmorra.painel.item")}</button>
        ${ref.trap ? `<div>🪤 ${nomeCat("armadilha", ref.trap.tipo, ref.trap.tipo)}
          <button type="button" id="p-trap-rm">${t("ui.editor.armadilhas.remover_do_bau")}</button></div>` : ""}`;
      if (ref.trap) document.getElementById("p-trap-rm").onclick = () => { delete ref.trap; renderPanel(); };
      document.getElementById("p-gold").onchange = e => { ref.gold = Math.max(0, Number(e.target.value) | 0); };
      document.getElementById("p-key").onchange = e => { ref.key_objective = e.target.checked; };
      document.getElementById("p-additem").onclick = () => { const id = document.getElementById("p-add").value; if (id) ref.items.push({ id }); renderPanel(); };
      wireCartaTextFields(panel, ref.items, renderPanel);
      wireUtilityBeltFields(panel, ref.items, renderPanel);
      panel.querySelectorAll(".rm-item").forEach(b => b.onclick = () => { ref.items.splice(Number(b.dataset.i), 1); renderPanel(); });
    } else if (k === "trap") {
      const meta = CAT.traps.find(tr => tr.tipo === ref.tipo) || {};
      const defaultDamage = trapPrimaryDamage(meta);
      const defaultDifficulty = meta.dificuldade || "";
      panel.innerHTML = `<b>⚠️ ${t("ui.editor.masmorra.painel.armadilha_titulo")}</b>
        <label>${t("ui.editor.masmorra.painel.tipo")}</label><select id="p-tt">${opt(CAT.traps.filter(tr => !tr.apenas_objeto).map(tr => ({ v: tr.tipo, name: nomeCat("armadilha", tr.tipo, tr.nome) })), ref.tipo, o => o.v + " — " + o.name)}</select>
        ${trapCharacteristicsHTML(meta, false, ref)}
        <div class="trap-overrides">
          <b>⚙️ ${t("ui.editor.masmorra.painel.ajustes_armadilha")}</b>
          ${ref.tipo !== "chao_illusorio" ? `<label style="display:block"><input type="checkbox" id="p-trap-permanent" ${ref.permanente ? "checked" : ""}> ${t("ui.editor.masmorra.painel.armadilha_permanente")}</label><small>${t("ui.editor.masmorra.painel.permanente_xp")}</small>` : ""}
          <label>${t("ui.editor.masmorra.painel.cd_teste")} <input id="p-trap-cd" type="number" min="1" max="40" value="${ref.dificuldade ?? defaultDifficulty}"></label>
          ${ref.tipo === "armadilha_sono" ? `<label>${t("ui.editor.masmorra.painel.area_efeito")} <input id="p-trap-area" type="number" min="0" max="40" value="${ref.area ?? meta.area ?? 1}"></label>
          <label>${t("ui.editor.masmorra.painel.duracao_sono")} <input id="p-trap-sleep-duration" value="${trapText(ref.duracao_sono ?? meta.duracao_sono ?? "1d4")}" placeholder="1d4"></label><small>${t("ui.editor.masmorra.painel.formato_duracao")}</small>` : ""}
          ${defaultDamage ? `<label>${t("ui.editor.masmorra.painel.dano_principal")} <input id="p-trap-damage" value="${trapText(ref.dano ?? defaultDamage)}" placeholder="ex.: 2d6"></label><small id="p-trap-damage-help">${t("ui.editor.masmorra.painel.formato_dano")}</small>` : `<small>${t("ui.editor.masmorra.painel.sem_dano_configuravel")}</small>`}
          <small>${t("ui.editor.masmorra.painel.apague_valor_padrao")}</small>
        </div>
        ${meta.precisa_veneno || meta.permite_veneno ? `<label>${t("ui.editor.masmorra.painel.veneno")}${meta.permite_veneno && !meta.precisa_veneno ? ` ${t("ui.editor.masmorra.painel.opcional")}` : ""}</label><select id="p-ven">${opt(CAT.venoms.map(v => ({ v: v.id, name: nomeCat("item", v.id, v.name) })), ref.veneno_id || "", o => o.v + " — " + o.name)}</select>` : ""}
        ${curseFieldsHTML(ref, "p")}
        ${ref.tipo === "armadilha_teletransporte" ? `<label>${t("ui.editor.masmorra.painel.ponto_saida_xy")}</label><div style="display:flex;gap:4px"><input id="p-out-x" type="number" min="0" max="${S.grid.w - 1}" value="${ref.saida ? ref.saida[0] : ref.pos[0]}"><input id="p-out-y" type="number" min="0" max="${S.grid.h - 1}" value="${ref.saida ? ref.saida[1] : ref.pos[1]}"></div><button id="p-pick-out" style="margin-top:5px">📍 ${t("ui.editor.masmorra.painel.selecionar_saida_mapa")}</button><small id="p-out-help" style="color:#8a7a5a">${t("ui.editor.masmorra.painel.casa_chao_hint")}</small>` : ""}
        <div style="margin-top:10px;border-top:1px solid #4a3a2a;padding-top:8px">
          <b>${t("ui.editor.masmorra.painel.imagem")}</b>
          <div style="font-size:11px;color:#8a7a5a">${t("ui.editor.masmorra.painel.imagem_hint_armadilha")}</div>
          <div style="margin-top:4px">
            <select id="t-img-sel"></select>
            <button id="t-img-refresh" title="${t("ui.editor.masmorra.painel.recarregar_lista")}">↻</button>
          </div>
          <div style="margin-top:4px">
            <input id="t-img-file" type="file" accept="image/png" style="font-size:11px">
            <span id="t-img-st" style="font-size:11px;color:#8a7a5a"></span>
          </div>
        </div>`;
      document.getElementById("p-tt").onchange = e => {
        ref.tipo = e.target.value;
        if (ref.tipo === "chao_illusorio") ref.ponte_id = bridgeAt(ref.pos[0], ref.pos[1])?.id || null;
        else delete ref.ponte_id;
        if (ref.tipo === "chao_illusorio") delete ref.permanente;
        delete ref.dificuldade;
        delete ref.dano;
        delete ref.area;
        delete ref.duracao_sono;
        const nextMeta = CAT.traps.find(tr => tr.tipo === ref.tipo) || {};
        if (!(nextMeta.precisa_veneno || nextMeta.permite_veneno)) delete ref.veneno_id;
        if (ref.tipo !== "armadilha_teletransporte") delete ref.saida;
        prepareCurseTrap(ref, true);
        renderPanel(); render();
      };
      const trapCdInput = document.getElementById("p-trap-cd");
      const permanentTrapInput = document.getElementById("p-trap-permanent");
      if (permanentTrapInput) permanentTrapInput.onchange = e => {
        if (e.target.checked) ref.permanente = true;
        else delete ref.permanente;
        updateStatus();
      };
      if (trapCdInput) trapCdInput.onchange = e => {
        const raw = e.target.value.trim();
        if (!raw) delete ref.dificuldade;
        else ref.dificuldade = Math.max(1, Math.min(40, Number(raw) | 0));
        renderPanel(); render(); updateStatus();
      };
      const trapAreaInput = document.getElementById("p-trap-area");
      if (trapAreaInput) trapAreaInput.onchange = e => {
        const raw = e.target.value.trim();
        if (!raw) delete ref.area;
        else ref.area = Math.max(0, Math.min(40, Number(raw) | 0));
        renderPanel(); render(); updateStatus();
      };
      const trapSleepDurationInput = document.getElementById("p-trap-sleep-duration");
      if (trapSleepDurationInput) trapSleepDurationInput.onchange = e => {
        const raw = e.target.value.trim().replace(/\s/g, "");
        if (!raw) { delete ref.duracao_sono; renderPanel(); render(); updateStatus(); return; }
        if (!validTrapDamage(raw)) { e.target.focus(); return; }
        ref.duracao_sono = raw; renderPanel(); render(); updateStatus();
      };
      const trapDamageInput = document.getElementById("p-trap-damage");
      if (trapDamageInput) trapDamageInput.onchange = e => {
        const raw = e.target.value.trim().replace(/\s/g, "");
        const help = document.getElementById("p-trap-damage-help");
        if (!raw) { delete ref.dano; renderPanel(); render(); updateStatus(); return; }
        if (!validTrapDamage(raw)) { if (help) help.textContent = t("ui.editor.masmorra.painel.valor_invalido_dano"); e.target.focus(); return; }
        ref.dano = raw; renderPanel(); render(); updateStatus();
      };
      if (meta.precisa_veneno || meta.permite_veneno) document.getElementById("p-ven").onchange = e => { ref.veneno_id = e.target.value || null; };
      wireCurseFields(ref, "p", () => { renderPanel(); render(); });
      if (ref.tipo === "armadilha_teletransporte") {
        const setSaida = () => { ref.saida = [Number(document.getElementById("p-out-x").value) | 0, Number(document.getElementById("p-out-y").value) | 0]; render(); };
        document.getElementById("p-out-x").onchange = setSaida;
        document.getElementById("p-out-y").onchange = setSaida;
        document.getElementById("p-pick-out").onclick = () => {
          S.teleportExitPick = ref;
          document.getElementById("p-out-help").textContent = t("ui.editor.masmorra.painel.clique_casa_chao");
        };
      }
      // Seletor de imagem (espelha o das decorações — pasta assets/objetos via OBJETO_UPLOAD).
      const tImgSel = document.getElementById("t-img-sel");
      const tImgSt = document.getElementById("t-img-st");
      function fillTrapImg(list) {
        const opts = [`<option value="">${t("ui.editor.masmorra.painel.nenhuma_icone_padrao")}</option>`]
          .concat(list.map(n => `<option value="${n}" ${ref.image === n ? "selected" : ""}>${n}</option>`));
        if (ref.image && list.indexOf(ref.image) < 0)
          opts.push(`<option value="${ref.image}" selected>${ref.image} ${t("ui.editor.masmorra.painel.atual_sufixo")}</option>`);
        tImgSel.innerHTML = opts.join("");
      }
      fillTrapImg([]);
      function loadTrapImgList() {
        if (!window.OBJETO_UPLOAD) { tImgSt.textContent = t("ui.editor.masmorra.painel.offline_lista_upload"); return; }
        window.OBJETO_UPLOAD.list()
          .then(list => fillTrapImg(list))
          .catch(() => { tImgSt.textContent = t("ui.editor.masmorra.painel.servidor_offline"); });
      }
      loadTrapImgList();
      tImgSel.onchange = e => { ref.image = e.target.value || null; render(); };
      document.getElementById("t-img-refresh").onclick = loadTrapImgList;
      document.getElementById("t-img-file").onchange = async e => {
        const file = e.target.files[0]; if (!file) return;
        if (!window.OBJETO_UPLOAD) { tImgSt.textContent = t("ui.editor.masmorra.painel.servidor_offline"); return; }
        tImgSt.textContent = t("ui.editor.masmorra.painel.enviando");
        try {
          const name = await window.OBJETO_UPLOAD.upload(file);
          ref.image = name;
          tImgSt.textContent = t("ui.editor.masmorra.painel.enviada_ok");
          loadTrapImgList(); render();
        } catch (err) { tImgSt.textContent = t("ui.editor.masmorra.painel.falha_dois_pontos") + err.message; }
      };
    } else if (k === "fala") {
      const tg = ref.trigger || (ref.trigger = { tipo: "proximidade", raio: 2 });
      const fal = ref.falante || (ref.falante = { nome: "", emoji: "🧙" });
      const tar = ref.tarefa || null;
      const ehCasa = tar && LICAO_VERBOS_CASA.has(tar.tipo);
      // Passos guiados (`guia`): lógica pura em editor_guia_logic.js. Passo com chave
      // de dicionário (ui.tutorial.*) é somente leitura até "Converter em texto livre".
      const escGuia = (s) => String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
      const renderGuiaPassos = () => {
        const passos = ref.guia || (ref.guia = []);
        const cartoes = passos.map((p, i) => {
          const ui = EDITOR_GUIA.lerUi(p.ui);
          if (!ui.tipo && p._uiTipo) ui.tipo = p._uiTipo;     // tipo escolhido, valor ainda vazio
          const cc = p.conclui_com || { tipo: "" };
          const dicas = p.dica || [];
          const dica = [dicas[0] || "", dicas[1] || ""];
          const doDicionario = EDITOR_GUIA.ehChave(p.texto);
          const topo = `<div style="display:flex;gap:4px;align-items:center"><b style="flex:1">${t("ui.editor.masmorra.guia.passo_n", { n: i + 1 })}</b>
              <button data-g="sobe" data-i="${i}" title="${t("ui.editor.masmorra.guia.subir")}"${i === 0 ? " disabled" : ""}>↑</button>
              <button data-g="desce" data-i="${i}" title="${t("ui.editor.masmorra.guia.descer")}"${i === passos.length - 1 ? " disabled" : ""}>↓</button>
              <button data-g="remove" data-i="${i}" title="${t("ui.editor.masmorra.guia.remover")}">✕</button></div>`;
          if (doDicionario) {
            return `<div class="guia-passo" style="border:1px solid #4a3a2a;padding:6px;margin:6px 0">${topo}
              <small style="color:#8a7a5a">${t("ui.editor.masmorra.guia.do_dicionario")}</small>
              ${p.titulo ? `<div style="margin:4px 0;color:#eac978;font-weight:bold">${escGuia(t(p.titulo))}</div>` : ""}
              <div style="margin:4px 0;color:#d8d0b8">${escGuia(t(p.texto))}</div>
              <button data-g="converte" data-i="${i}">${t("ui.editor.masmorra.guia.converter")}</button></div>`;
          }
          const opcoesUi = ["", ...EDITOR_GUIA.TIPOS_UI].map(tp =>
            `<option value="${tp}"${ui.tipo === tp ? " selected" : ""}>${tp === "" ? t("ui.editor.masmorra.guia.destacar_nenhum") : tp}</option>`).join("");
          const opcoesCc = [""].concat(EDITOR_GUIA.VERBOS).map(v =>
            `<option value="${v}"${cc.tipo === v ? " selected" : ""}>${v === "" ? t("ui.editor.masmorra.guia.conclui_nenhum") : t("ui.editor.masmorra.licao." + v)}</option>`).join("");
          const ehCasaUi = EDITOR_GUIA.TIPOS_CASA.includes(ui.tipo);
          const alvoCc = cc.alvo == null ? "" : (Array.isArray(cc.alvo) ? cc.alvo.join(",") : cc.alvo);
          return `<div class="guia-passo" style="border:1px solid #4a3a2a;padding:6px;margin:6px 0">${topo}
            <label>${t("ui.editor.masmorra.guia.titulo_passo")}</label><input data-g="titulo" data-i="${i}" value="${escGuia(p.titulo)}" style="width:100%">
            <label>${t("ui.editor.masmorra.guia.texto")}</label><textarea data-g="texto" data-i="${i}" rows="2" style="width:100%">${escGuia(p.texto)}</textarea>
            <label>${t("ui.editor.masmorra.guia.porque")}</label><input data-g="porque" data-i="${i}" value="${escGuia(p.porque)}" style="width:100%">
            <label>${t("ui.editor.masmorra.guia.destacar")}</label>
            <select data-g="ui_tipo" data-i="${i}">${opcoesUi}</select>
            ${ui.tipo ? `<input data-g="ui_valor" data-i="${i}" value="${escGuia(ui.valor)}" placeholder="${ehCasaUi ? t("ui.editor.masmorra.guia.valor_casa") : t("ui.editor.masmorra.guia.valor_id")}" style="width:55%">` : ""}
            <label>${t("ui.editor.masmorra.guia.dica_n", { n: 1 })}</label><input data-g="dica0" data-i="${i}" value="${escGuia(dica[0])}" style="width:100%">
            <label>${t("ui.editor.masmorra.guia.dica_n", { n: 2 })}</label><input data-g="dica1" data-i="${i}" value="${escGuia(dica[1])}" style="width:100%">
            <label>${t("ui.editor.masmorra.guia.conclui_com")}</label>
            <select data-g="cc_tipo" data-i="${i}">${opcoesCc}</select>
            ${cc.tipo ? `<input data-g="cc_alvo" data-i="${i}" value="${escGuia(alvoCc)}" placeholder="${t("ui.editor.masmorra.guia.alvo_opcional")}" style="width:55%">` : ""}
          </div>`;
        }).join("");
        const podeMais = passos.length < EDITOR_GUIA.MAX_PASSOS;
        return `<div id="guia-secao" style="margin-top:10px;border-top:1px solid #4a3a2a;padding-top:8px">
          <b>🧭 ${t("ui.editor.masmorra.guia.titulo")}</b>
          <small style="display:block;color:#8a7a5a">${t("ui.editor.masmorra.guia.dica_secao")}</small>
          ${cartoes}
          ${podeMais ? `<button data-g="novo">${t("ui.editor.masmorra.guia.adicionar")}</button>` : `<small style="color:#d8a0a0">${t("ui.editor.masmorra.guia.limite", { max: EDITOR_GUIA.MAX_PASSOS })}</small>`}
        </div>`;
      };
      panel.innerHTML = `<b>💬 ${t("ui.editor.masmorra.painel.fala_licao_titulo")}</b>
        <label>${t("ui.editor.masmorra.painel.emoji_falante")}</label><input id="f-emoji" value="${(fal.emoji || "").replace(/"/g, "&quot;")}" maxlength="4" style="width:60px">
        <label>${t("ui.editor.masmorra.painel.nome_falante")}</label><input id="f-nome" value="${(fal.nome || "").replace(/"/g, "&quot;")}" placeholder="${t("ui.editor.masmorra.painel.opcional")}">
        <label>${t("ui.editor.masmorra.painel.retrato_falante")}</label><input id="f-retrato" value="${escGuia(fal.retrato)}" placeholder="assets/portraits/nome.png" style="width:100%">
        <label>${t("ui.editor.masmorra.painel.cena_fala")}</label><input id="f-cena" value="${escGuia(fal.cena)}" placeholder="assets/tela de transi&ccedil;&atilde;o/tutorial/nome.png" style="width:100%">
        <label>${t("ui.editor.masmorra.painel.texto")}</label><textarea id="f-texto" rows="3" style="width:100%">${(ref.texto || "").replace(/</g, "&lt;")}</textarea>
        <label>${t("ui.editor.masmorra.painel.gatilho")}</label><select id="f-tipo">
          <option value="proximidade"${tg.tipo === "proximidade" ? " selected" : ""}>${t("ui.editor.masmorra.painel.gatilho_proximidade")}</option>
          <option value="sala"${tg.tipo === "sala" ? " selected" : ""}>${t("ui.editor.masmorra.painel.gatilho_sala")}</option>
          <option value="manual"${tg.tipo === "manual" ? " selected" : ""}>${t("ui.editor.masmorra.painel.gatilho_manual")}</option>
        </select>
        ${tg.tipo === "proximidade" ? `<label>${t("ui.editor.masmorra.painel.raio_casas")}</label><input id="f-raio" type="number" min="1" max="20" value="${tg.raio || 2}" style="width:60px">` : ""}
        <div style="margin-top:10px;border-top:1px solid #4a3a2a;padding-top:8px">
          <b>🎓 ${t("ui.editor.masmorra.painel.licao_tutorial")}</b>
          <label>${t("ui.editor.masmorra.painel.para_a_classe")}</label>
          <select id="f-classe">
            <option value=""${!ref.classe ? " selected" : ""}>${t("ui.editor.masmorra.painel.todas_classes")}</option>
            ${HERO_SPAWN_META.map(h => `<option value="${h.id}"${ref.classe === h.id ? " selected" : ""}>${h.emoji} ${nomeCat("classe", h.id, h.id)}</option>`).join("")}
          </select>
          <label>${t("ui.editor.masmorra.painel.ordem_na_trilha")}</label>
          <input id="f-ordem" type="number" min="1" value="${ref.ordem ?? ""}" style="width:70px">
          <label><input type="checkbox" id="f-tem-tarefa"${tar ? " checked" : ""}> ${t("ui.editor.masmorra.painel.cobra_tarefa")}</label>
          ${tar ? `
            <label>${t("ui.editor.masmorra.painel.tarefa")}</label>
            <select id="f-tarefa-tipo">${LICAO_VERBOS.map(o => `<option value="${o.v}"${tar.tipo === o.v ? " selected" : ""}>${t("ui.editor.masmorra.licao." + o.v)}</option>`).join("")}</select>
            <label>${t("ui.editor.masmorra.painel.alvo")} ${ehCasa ? t("ui.editor.masmorra.painel.alvo_hint_casa") : t("ui.editor.masmorra.painel.alvo_hint_tipo")}</label>
            <input id="f-tarefa-alvo" value="${ehCasa ? (Array.isArray(tar.alvo) ? tar.alvo.join(",") : "") : (typeof tar.alvo === "string" ? tar.alvo : "")}" placeholder="${ehCasa ? "12,5" : "goblin"}">
            <label>${t("ui.editor.masmorra.painel.vezes")}</label><input id="f-tarefa-vezes" type="number" min="1" value="${tar.vezes || 1}" style="width:70px">
            <label>${t("ui.editor.masmorra.painel.texto_curto_hud")}</label>
            <input id="f-tarefa-curto" value="${(tar.texto_curto || "").replace(/"/g, "&quot;")}" placeholder="${t("ui.editor.masmorra.painel.exemplo_ataque_boneco")}">
          ` : ""}
          <label style="display:block;margin-top:8px"><input type="checkbox" id="f-tem-efeito"${ref.efeito ? " checked" : ""}> ${t("ui.editor.masmorra.painel.licao_altera_fome_sede")}</label>
          ${ref.efeito ? `
            <small style="display:block;color:#8a7a5a">${t("ui.editor.masmorra.painel.sentir_regra_hint")}</small>
            <label>${t("ui.editor.masmorra.painel.fome_0_100")}</label>
            <input id="f-ef-fome" type="number" min="0" max="100" value="${ref.efeito.fome ?? ""}" style="width:80px">
            <label>${t("ui.editor.masmorra.painel.sede_0_100")}</label>
            <input id="f-ef-sede" type="number" min="0" max="100" value="${ref.efeito.sede ?? ""}" style="width:80px">
          ` : ""}
        </div>
        ${renderGuiaPassos()}
        <div style="margin-top:8px;color:#8a7a5a;font-size:11px">${t("ui.editor.masmorra.painel.dispara_uma_vez_hint")}</div>`;
      document.getElementById("f-emoji").onchange = e => { fal.emoji = e.target.value; render(); };
      document.getElementById("f-nome").onchange = e => { fal.nome = e.target.value; };
      document.getElementById("f-retrato").onchange = e => { fal.retrato = e.target.value.trim(); };
      document.getElementById("f-cena").onchange = e => { fal.cena = e.target.value.trim(); };
      document.getElementById("f-texto").onchange = e => { ref.texto = e.target.value; };
      document.getElementById("f-tipo").onchange = e => { tg.tipo = e.target.value; if (tg.tipo === "proximidade" && !tg.raio) tg.raio = 2; renderPanel(); };
      const fr = document.getElementById("f-raio");
      if (fr) fr.onchange = e => { tg.raio = Math.max(1, parseInt(e.target.value, 10) || 2); };
      document.getElementById("f-classe").onchange = e => { ref.classe = e.target.value || null; renderPanel(); };
      document.getElementById("f-ordem").onchange = e => {
        const n = parseInt(e.target.value, 10);
        ref.ordem = Number.isFinite(n) && n >= 1 ? n : null;
      };
      document.getElementById("f-tem-tarefa").onchange = e => {
        ref.tarefa = e.target.checked
          ? { tipo: "encerrar_turno", alvo: null, vezes: 1, texto_curto: "" }
          : null;
        renderPanel();
      };
      const tt = document.getElementById("f-tarefa-tipo");
      if (tt) tt.onchange = e => { ref.tarefa.tipo = e.target.value; ref.tarefa.alvo = null; renderPanel(); };
      const ta = document.getElementById("f-tarefa-alvo");
      if (ta) ta.onchange = e => {
        const v = e.target.value.trim();
        if (!v) { ref.tarefa.alvo = null; return; }
        ref.tarefa.alvo = LICAO_VERBOS_CASA.has(ref.tarefa.tipo)
          ? v.split(",").map(n => parseInt(n, 10) || 0).slice(0, 2)
          : v;
      };
      const tv = document.getElementById("f-tarefa-vezes");
      if (tv) tv.onchange = e => { ref.tarefa.vezes = Math.max(1, parseInt(e.target.value, 10) || 1); };
      document.getElementById("f-tem-efeito").onchange = e => {
        ref.efeito = e.target.checked ? { fome: 0, sede: 0 } : null;
        renderPanel();
      };
      for (const k of ["fome", "sede"]) {
        const el = document.getElementById("f-ef-" + k);
        if (el) el.onchange = e => {
          const v = e.target.value.trim();
          if (v === "") delete ref.efeito[k];
          else ref.efeito[k] = Math.max(0, Math.min(100, parseInt(v, 10) || 0));
        };
      }
      const tc = document.getElementById("f-tarefa-curto");
      if (tc) tc.onchange = e => { ref.tarefa.texto_curto = e.target.value; };
      // Um manipulador delegado: só redesenha quando a estrutura muda (nunca a cada
      // tecla, senão o campo perde o foco).
      const secaoGuia = document.getElementById("guia-secao");
      if (secaoGuia) {
        const passoDe = (el) => ref.guia[Number(el.dataset.i)];
        secaoGuia.onchange = (ev) => {
          const el = ev.target, g = el.dataset.g;
          if (!g || g === "novo") return;
          const p = passoDe(el); if (!p) return;
          if (g === "texto") p.texto = el.value;
          else if (g === "titulo") p.titulo = el.value;
          else if (g === "porque") p.porque = el.value;
          else if (g === "dica0" || g === "dica1") {
            const d = [(p.dica || [])[0] || "", (p.dica || [])[1] || ""]; d[g === "dica0" ? 0 : 1] = el.value;
            p.dica = d.filter(x => x.trim() !== "");
          } else if (g === "ui_tipo") { p._uiTipo = el.value; p.ui = EDITOR_GUIA.montarUi(el.value, EDITOR_GUIA.lerUi(p.ui).valor); renderPanel(); }
          else if (g === "ui_valor") { p.ui = EDITOR_GUIA.montarUi(p._uiTipo || EDITOR_GUIA.lerUi(p.ui).tipo, el.value); }
          else if (g === "cc_tipo") { p.conclui_com = el.value ? { tipo: el.value } : null; renderPanel(); }
          else if (g === "cc_alvo") {
            if (p.conclui_com) {
              const v = el.value.trim();
              if (!v) delete p.conclui_com.alvo;
              else p.conclui_com.alvo = /^\d+\s*,\s*\d+$/.test(v) ? v.split(",").map(n => parseInt(n, 10)) : v;
            }
          }
        };
        secaoGuia.onclick = (ev) => {
          const el = ev.target.closest("button[data-g]"); if (!el) return;
          const g = el.dataset.g, i = Number(el.dataset.i);
          const l = ref.guia;
          if (g === "novo" && l.length < EDITOR_GUIA.MAX_PASSOS) l.push({ texto: "", porque: "", ui: null, dica: [], conclui_com: null });
          else if (g === "remove") l.splice(i, 1);
          else if (g === "sobe" && i > 0) [l[i - 1], l[i]] = [l[i], l[i - 1]];
          else if (g === "desce" && i < l.length - 1) [l[i + 1], l[i]] = [l[i], l[i + 1]];
          else if (g === "converte") {
            const p = l[i];
            p.texto = t(p.texto);
            if (p.porque && EDITOR_GUIA.ehChave(p.porque)) p.porque = t(p.porque);
            p.dica = (p.dica || []).map(d => EDITOR_GUIA.ehChave(d) ? t(d) : d);
          }
          else return;
          renderPanel();
        };
      }
    } else if (k === "room") {
      panel.innerHTML = `<b>▦ ${t("ui.editor.masmorra.painel.sala_n", { n: ref.id })}</b>
        <label>${t("ui.editor.masmorra.painel.role")}</label><select id="p-role">${opt(["entrance", "monster", "chest", "trap", "boss", "empty"].map(r => ({ v: r })), ref.role, o => o.v)}</select>
        <label>${t("ui.editor.masmorra.painel.heroi_permitido")}</label>
        <select id="p-allowed-class"><option value="">${t("ui.editor.masmorra.painel.todas_classes")}</option>${HERO_SPAWN_META.map(h => `<option value="${h.id}"${ref.allowed_class === h.id ? " selected" : ""}>${h.emoji} ${nomeCat("classe", h.id, h.id)}</option>`).join("")}</select>
        <label><input type="checkbox" id="p-locked" ${ref.locked ? "checked" : ""}> ${t("ui.editor.masmorra.painel.trancada")}</label>
        <label style="display:block;margin-top:6px"><input type="checkbox" id="p-required" ${ref.required ? "checked" : ""}> ${t("ui.editor.masmorra.painel.sala_obrigatoria")}</label>
        ${ref.required ? `<label>${t("ui.editor.masmorra.painel.modo")}</label><select id="p-reqmode"><option value="clear"${(ref.required_mode||"clear")==="clear"?" selected":""}>${t("ui.editor.masmorra.painel.limpar_matar_monstros")}</option><option value="visit"${ref.required_mode==="visit"?" selected":""}>${t("ui.editor.masmorra.painel.visitar_entrar")}</option></select>` : ""}
        <div style="margin-top:8px;color:#8a7a5a;font-size:11px">${t("ui.editor.masmorra.painel.portas_n", { n: ref.doors.length })}</div>
        <button id="p-del-room" style="margin-top:10px">🗑 ${t("ui.editor.masmorra.painel.deletar_sala")}</button>
        <div id="p-del-confirm" style="display:none;margin-top:6px">
          <div style="font-size:11px;color:#d8a0a0;margin-bottom:4px">${t("ui.editor.masmorra.painel.deletar_sala_confirmacao", { n: ref.id })}</div>
          <button id="p-del-keep">${t("ui.editor.masmorra.painel.deletar_manter_chao")}</button>
          <button id="p-del-clear">${t("ui.editor.masmorra.painel.deletar_limpar_chao")}</button>
        </div>`;
      document.getElementById("p-allowed-class").onchange = e => { if (e.target.value) ref.allowed_class = e.target.value; else delete ref.allowed_class; render(); updateStatus(); };
      document.getElementById("p-role").onchange = e => { ref.role = e.target.value; render(); };
      document.getElementById("p-locked").onchange = e => { ref.locked = e.target.checked; render(); };
      document.getElementById("p-required").onchange = e => { if (e.target.checked) { ref.required = true; if (!ref.required_mode) ref.required_mode = "clear"; } else { delete ref.required; delete ref.required_mode; } renderPanel(); };
      if (ref.required) { const _rm = document.getElementById("p-reqmode"); if (_rm) _rm.onchange = e => { ref.required_mode = e.target.value; }; }
      document.getElementById("p-del-room").onclick = () => {
        document.getElementById("p-del-confirm").style.display = "";
      };
      document.getElementById("p-del-keep").onclick = () => deleteRoom(ref, false);
      document.getElementById("p-del-clear").onclick = () => deleteRoom(ref, true);
    } else if (k === "prisoner") {
      const img = ref.image
        ? `<img src="../assets/pawns/prisioneiros/${ref.image}" style="max-width:64px;max-height:64px;display:block;margin:6px 0;border:1px solid #5a4a2a">`
        : `<div style="color:#8a7a5a;font-size:11px;margin:6px 0">${t("ui.editor.masmorra.painel.sem_imagem_2d_prisioneiro")}</div>`;
      const model = ref.model3d
        ? `<div style="color:#9fc9e8;font-size:11px;margin:6px 0">${t("ui.editor.masmorra.painel.modelo_3d", { nome: ref.model3d })}</div>`
        : `<div style="color:#8a7a5a;font-size:11px;margin:6px 0">${t("ui.editor.masmorra.painel.sem_modelo_3d_prisioneiro")}</div>`;
      panel.innerHTML = `<b>🧍 ${t("ui.editor.masmorra.painel.prisioneiro_titulo")}</b>
        ${img}
        ${model}
        <label>${t("ui.editor.masmorra.painel.imagem_2d_formatos")}</label>
        <input type="file" id="p-pris-img" accept="image/png,image/jpeg,image/webp,image/gif">
        <label>${t("ui.editor.masmorra.painel.miniatura_3d_glb")}</label>
        <input type="file" id="p-pris-glb" accept="model/gltf-binary,.glb">
        <label>${t("ui.editor.masmorra.painel.prisioneiro_nome")}</label>
        <input type="text" id="p-pris-nome" maxlength="60" value="${editorEscapeText(ref.nome || "")}">
        <div id="p-pris-status" style="color:#8a7a5a;font-size:11px;margin-top:4px"></div>`;
      const inp = document.getElementById("p-pris-img");
      const glbInp = document.getElementById("p-pris-glb");
      const st = document.getElementById("p-pris-status");
      const enviarMiniatura = async (e, campo) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        st.textContent = t("ui.editor.masmorra.painel.enviando");
        try {
          const name = await window.PRISONER_UPLOAD.upload(file);
          ref[campo] = name;
          st.textContent = t("ui.editor.masmorra.painel.enviada_ok");
          renderPanel(); render();
        } catch (err) {
          st.textContent = t("ui.editor.masmorra.painel.falha_dois_pontos") + err.message;
        }
      };
      document.getElementById("p-pris-nome").onchange = e => { const v = e.target.value.trim(); if (v) ref.nome = v; else delete ref.nome; };
      inp.onchange = e => enviarMiniatura(e, "image");
      glbInp.onchange = e => enviarMiniatura(e, "model3d");
    } else if (k === "secret_passage") {
      const keys = S.decorations.filter(d => d.key_objective);
      const wallMaterial = WALL_MATERIAL_IDS.has(ref.wall_material)
        ? ref.wall_material : (S.materiais[ref.pos[0] + "," + ref.pos[1]] || MAT_DEFAULT.parede);
      const wallMaterialOptions = WALL_MATERIALS.map(m =>
        `<option value="${m.id}"${m.id === wallMaterial ? " selected" : ""}>🧱 ${nomeMaterial(m)}</option>`).join("");
      panel.innerHTML = `<b>${ref.type === "illusion" ? t("ui.editor.masmorra.painel.parede_ilusoria") : t("ui.editor.masmorra.painel.passagem_secreta")}</b>
        <div style="font-size:11px;color:#8a7a5a;margin:6px 0">${ref.type === "illusion" ? t("ui.editor.masmorra.painel.parede_ilusoria_hint") : t("ui.editor.masmorra.painel.passagem_secreta_hint")}</div>
        <label>${t("ui.editor.masmorra.painel.textura_parede")}<select id="sp-wall-material">${wallMaterialOptions}</select></label>
        <label>${t("ui.editor.masmorra.relogio.desconto")}<input id="sp-relogio" type="number" min="0" value="${ref.relogio_desconto || 0}"></label>
        ${ref.type === "mechanism" ? `<label>${t("ui.editor.masmorra.painel.ativacao")}</label><select id="sp-mode"><option value="any"${ref.keys_mode === "any" ? " selected" : ""}>${t("ui.editor.masmorra.painel.qualquer_chave")}</option><option value="all"${ref.keys_mode === "all" ? " selected" : ""}>${t("ui.editor.masmorra.painel.todas_chaves")}</option></select><label>${t("ui.editor.masmorra.painel.decoracoes_chave")}</label><div id="sp-keys">${keys.length ? keys.map(d => `<label style="display:block"><input type="checkbox" value="${d.id}"${ref.key_decor_ids.includes(d.id) ? " checked" : ""}> ${nomeCat("decor", d.type, decorMeta(d.type)?.nome || d.type)} (${d.pos[0]},${d.pos[1]})</label>`).join("") : `<small>${t("ui.editor.masmorra.painel.marque_decor_chave_primeiro")}</small>`}</div>` : ""}`;
      document.getElementById("sp-wall-material").onchange = e => { ref.wall_material = e.target.value; render(); };
      document.getElementById("sp-relogio").onchange = e => { ref.relogio_desconto = Math.max(0, parseInt(e.target.value, 10) || 0); };
      if (ref.type === "mechanism") {
        document.getElementById("sp-mode").onchange = e => { ref.keys_mode = e.target.value; };
        panel.querySelectorAll("#sp-keys input").forEach(el => el.onchange = () => {
          ref.key_decor_ids = [...panel.querySelectorAll("#sp-keys input:checked")].map(i => i.value); render();
        });
      }
    } else if (k === "decor") {
      const m = decorMeta(ref.type) || {};
      const isWall = m.special === "wall";
      const hasLoot = !!ref.loot;
      const decorTrap = ref.trap || null;
      const trapOptions = (CAT.traps || []).map(tr => ({ v: tr.tipo, name: `${tr.icone || '🪤'} ${nomeCat("armadilha", tr.tipo, tr.nome || tr.tipo)}` }));
      const remoteTrapIds = new Set(Array.isArray(ref.disable_trap_ids) ? ref.disable_trap_ids : []);
      const remoteTrapChoices = S.traps.map(trap => {
        const meta = CAT.traps.find(c => c.tipo === trap.tipo) || {};
        return { id: trap.id, label: `${meta.icone || '⚠️'} ${nomeCat("armadilha", trap.tipo, meta.nome || trap.tipo)} (${trap.pos[0]}, ${trap.pos[1]})` };
      });
      const decorTrapMeta = decorTrap ? (CAT.traps.find(tr => tr.tipo === decorTrap.tipo) || {}) : null;
      const decorTrapDefaultDamage = trapPrimaryDamage(decorTrapMeta);
      const decorTrapDefaultDifficulty = decorTrapMeta?.dificuldade || "";
      const venomOptions = (CAT.venoms || []).map(v => ({ v: v.id, name: nomeCat("item", v.id, v.name || v.nome || v.id) }));
      const [bw, bh] = decorBaseSize(ref);
      const vs0 = Array.isArray(ref.vscale) ? ref.vscale : [1, 1];
      const vo0 = Array.isArray(ref.voffset) ? ref.voffset : [0, 0];
      const placaTexto = String(ref.texto || "")
        .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
      panel.innerHTML = `<b>${m.emoji || "🪑"} ${nomeCat("decor", ref.type, m.nome || ref.type)}</b>
        <div style="color:#8a7a5a;font-size:11px">${m.size ? m.size[0] + "×" + m.size[1] : ""} ${m.alto ? `· ${t("ui.editor.masmorra.painel.alto_oclui_visao")}` : ""} ${m.pisavel ? `· ${t("ui.editor.masmorra.painel.pisavel")}` : ""}</div>
        ${isWall ? `<div style="color:#8a7a5a;font-size:11px;margin-top:6px">${t("ui.editor.masmorra.painel.decor_parede_hint")}</div>` : ""}
        ${!isWall ? `<label style="display:block;margin-top:8px">👁️ ${t("ui.editor.masmorra.painel.visao_label")}
          <select id="d-visao">
            <option value=""${!VISAO_NIVEIS.includes(ref.visao) ? " selected" : ""}>${t("ui.editor.masmorra.painel.padrao_do_tipo", { v: visaoRotulo(decorVisaoPadrao(m)) })}</option>
            ${VISAO_NIVEIS.map(v => `<option value="${v}"${ref.visao === v ? " selected" : ""}>${visaoRotulo(v)}</option>`).join("")}
          </select></label>
          <small style="display:block;color:#8a7a5a">${t("ui.editor.masmorra.painel.so_muda_visao")} ${m.pisavel ? t("ui.editor.masmorra.painel.objeto_continua_pisavel") : t("ui.editor.masmorra.painel.objeto_continua_barrando")}</small>` : ""}
        ${m.gira ? `<button id="d-rot">${isWall ? t("ui.editor.masmorra.painel.trocar_face") : t("ui.editor.masmorra.painel.girar_90")}</button>` : ""}
        ${!isWall ? `<button id="d-duplicate" style="margin-top:7px">⧉ ${t("ui.editor.masmorra.painel.duplicar_casa_adjacente")}</button>` : ""}
        <button id="d-brush" style="margin-top:7px">🖌️ ${t("ui.editor.masmorra.painel.copiar_preencher_area")}</button>
        <small style="display:block;color:#8a7a5a;margin-top:3px">${t("ui.editor.masmorra.painel.depois_arraste_hint")}</small>
        <div id="d-duplicate-msg" style="font-size:11px;min-height:14px;color:#d8a0a0"></div>
        ${m.special === "fountain" ? `<label>${t("ui.editor.masmorra.painel.cargas")} <input id="d-charges" type="number" min="0" value="${ref.charges ?? 0}"></label>` : ""}
        ${m.intervalo_rodadas != null ? `<label>${t("ui.editor.masmorra.painel.intervalo_fumarola")} <input id="d-fumarola-intervalo" type="number" min="1" max="12" value="${ref.intervalo_rodadas ?? m.intervalo_rodadas}"></label>` : ""}
        ${m.special === "plaque" ? `<label style="display:block;margin-top:8px">${t("ui.editor.masmorra.painel.mensagem_placa")}<textarea id="d-texto" rows="5" maxlength="600" placeholder="${t("ui.editor.masmorra.painel.placa_placeholder")}">${placaTexto}</textarea></label><small style="color:#8a7a5a">${t("ui.editor.masmorra.painel.placa_hint")}</small>` : ""}
        ${m.loot_capaz ? `<label style="display:block;margin-top:8px"><input type="checkbox" id="d-haslook" ${hasLoot ? "checked" : ""}> ${t("ui.editor.masmorra.painel.contem_loot")}</label>` : ""}
        <label style="display:block;margin-top:8px"><input type="checkbox" id="d-chest-trap" ${ref.chest_trap_monster_type ? "checked" : ""}> ${t("ui.editor.masmorra.painel.bau_armadilha")}</label>
        ${ref.chest_trap_monster_type ? `<label>${t("ui.editor.masmorra.painel.monstro_que_surge")}</label><select id="d-chest-monster">${opt(CAT.monsters.map(x => ({v:x.type,name:nomeCat("monstro", x.type, x.name)})), ref.chest_trap_monster_type, o => o.v + " — " + o.name)}</select><label style="display:block"><input type="checkbox" id="d-chest-trap-permanent" ${ref.chest_trap_permanente ? "checked" : ""}> ${t("ui.editor.masmorra.painel.armadilha_permanente_curta")}</label><small style="color:#8a7a5a">${t("ui.editor.masmorra.painel.bau_armadilha_hint")} ${t("ui.editor.masmorra.painel.bau_permanente_xp")}</small>` : ""}
        <label style="display:block;margin-top:8px"><input type="checkbox" id="d-trap" ${decorTrap ? "checked" : ""}> ${t("ui.editor.masmorra.painel.contem_armadilha")}</label>
        ${decorTrap ? `<label>${t("ui.editor.masmorra.painel.armadilha")}</label><select id="d-trap-type">${opt(trapOptions, decorTrap.tipo, o => o.name)}</select>
          ${trapCharacteristicsHTML(decorTrapMeta, true, decorTrap)}
          <div class="trap-overrides compact">
            <b>⚙️ ${t("ui.editor.masmorra.painel.ajustes_armadilha")}</b>
            ${decorTrap.tipo !== "chao_illusorio" ? `<label style="display:block"><input type="checkbox" id="d-trap-permanent" ${decorTrap.permanente ? "checked" : ""}> ${t("ui.editor.masmorra.painel.armadilha_permanente_curta")}</label><small>${t("ui.editor.masmorra.painel.permanente_xp")}</small>` : ""}
            <label>${t("ui.editor.masmorra.painel.cd_teste")} <input id="d-trap-cd" type="number" min="1" max="40" value="${decorTrap.dificuldade ?? decorTrapDefaultDifficulty}"></label>
            ${decorTrap.tipo === "armadilha_sono" ? `<label>${t("ui.editor.masmorra.painel.area_efeito")} <input id="d-trap-area" type="number" min="0" max="40" value="${decorTrap.area ?? decorTrapMeta.area ?? 1}"></label>
            <label>${t("ui.editor.masmorra.painel.duracao_sono")} <input id="d-trap-sleep-duration" value="${trapText(decorTrap.duracao_sono ?? decorTrapMeta.duracao_sono ?? "1d4")}" placeholder="1d4"></label><small>${t("ui.editor.masmorra.painel.formato_duracao")}</small>` : ""}
            ${decorTrapDefaultDamage ? `<label>${t("ui.editor.masmorra.painel.dano_principal")} <input id="d-trap-damage" value="${trapText(decorTrap.dano ?? decorTrapDefaultDamage)}" placeholder="ex.: 2d6"></label><small id="d-trap-damage-help">${t("ui.editor.masmorra.painel.formato_dano")}</small>` : `<small>${t("ui.editor.masmorra.painel.sem_dano_configuravel")}</small>`}
            <small>${t("ui.editor.masmorra.painel.apague_valor_padrao")}</small>
          </div>
          ${((CAT.traps.find(tr => tr.tipo === decorTrap.tipo) || {}).precisa_veneno || (CAT.traps.find(tr => tr.tipo === decorTrap.tipo) || {}).permite_veneno) ? `<label>${t("ui.editor.masmorra.painel.veneno")}${(CAT.traps.find(tr => tr.tipo === decorTrap.tipo) || {}).permite_veneno && !(CAT.traps.find(tr => tr.tipo === decorTrap.tipo) || {}).precisa_veneno ? ` ${t("ui.editor.masmorra.painel.opcional")}` : ""}</label><select id="d-trap-venom">${opt(venomOptions, decorTrap.veneno_id || "", o => o.name)}</select>` : ""}
          ${curseFieldsHTML(decorTrap, "d")}
          ${decorTrap.tipo === "armadilha_teletransporte" ? `<label>${t("ui.editor.masmorra.painel.local_saida")}</label><div style="display:flex;gap:4px"><input id="d-trap-exit-x" type="number" min="0" max="${S.grid.w-1}" value="${decorTrap.saida?.[0] ?? ref.pos[0]}"><input id="d-trap-exit-y" type="number" min="0" max="${S.grid.h-1}" value="${decorTrap.saida?.[1] ?? ref.pos[1]}"></div><button id="d-pick-trap-out" style="margin-top:5px">📍 ${t("ui.editor.masmorra.painel.selecionar_saida_mapa")}</button><small id="d-trap-out-help" style="color:#8a7a5a">${t("ui.editor.masmorra.painel.escolha_casa_chao")}</small>` : ""}
          <small style="color:#8a7a5a">${t("ui.editor.masmorra.painel.dispara_investigar_hint")}</small>` : ""}
        <label style="display:block;margin-top:8px"><input type="checkbox" id="d-disable-traps" ${Array.isArray(ref.disable_trap_ids) ? "checked" : ""}> ${t("ui.editor.masmorra.painel.mecanismo_desativa_armadilhas")}</label>
        ${Array.isArray(ref.disable_trap_ids) ? `<div class="trap-overrides compact"><b>⚙️ ${t("ui.editor.masmorra.painel.armadilhas_desligadas_objeto")}</b>${remoteTrapChoices.length ? remoteTrapChoices.map(trap => `<label style="display:block"><input type="checkbox" class="d-disable-trap" data-id="${trap.id}"${remoteTrapIds.has(trap.id) ? " checked" : ""}> ${trap.label}</label>`).join("") : `<small>${t("ui.editor.masmorra.painel.crie_armadilha_mapa")}</small>`}<small>${t("ui.editor.masmorra.painel.ativar_objeto_desativa_hint")}</small></div>` : ""}
        <label style="display:block;margin-top:8px"><input type="checkbox" id="d-key" ${ref.key_objective ? "checked" : ""}> ${t("ui.editor.masmorra.painel.objeto_chave")} <small>(${t("ui.editor.masmorra.painel.objeto_chave_hint")})</small></label>
        <div id="d-loot" style="${hasLoot ? "" : "display:none"}">
          <label style="display:block"><input type="checkbox" id="d-escondido" ${ref.escondido ? "checked" : ""}> 🔎 ${t("ui.editor.masmorra.painel.esconderijo")}</label>
          ${ref.escondido ? `<label>${t("ui.editor.masmorra.painel.esconderijo_cd")} <input id="d-cd-busca" type="number" min="5" max="30" value="${ref.cd_busca || 13}"></label>` : ""}
          <small style="display:block;color:#8a7a5a">${t("ui.editor.masmorra.painel.esconderijo_hint")}</small>
          <label>${t("ui.editor.masmorra.painel.ouro")} <input id="d-gold" type="number" min="0" value="${hasLoot ? (ref.loot.gold | 0) : 0}"></label>
          <label>${t("ui.editor.masmorra.painel.itens")}</label>
        <div id="d-items">${hasLoot ? ref.loot.items.map((it, i) => lootItemRowHTML(it, i, "d-rm")).join("") : ""}</div>
          ${lootItemSelectHTML("d-add")}
          <button id="d-additem">+ ${t("ui.editor.masmorra.painel.item")}</button>
        </div>
        <div style="margin-top:10px;border-top:1px solid #4a3a2a;padding-top:8px">
          ${!isWall ? `<b>${t("ui.editor.masmorra.painel.tamanho")}</b>
          <div style="font-size:11px;color:#8a7a5a">${t("ui.editor.masmorra.painel.footprint_hint")}</div>
          <label>${t("ui.editor.masmorra.painel.largura")} <input id="d-fw" type="number" min="1" max="${S.grid.w}" value="${bw}"></label>
          <label>${t("ui.editor.masmorra.painel.altura")} <input id="d-fh" type="number" min="1" max="${S.grid.h}" value="${bh}"></label>
          <div id="d-size-msg" style="font-size:11px;color:#d8a0a0;min-height:14px"></div>` : `<b>${t("ui.editor.masmorra.painel.tamanho_visual")}</b>
          <div style="font-size:11px;color:#8a7a5a">${t("ui.editor.masmorra.painel.presa_face_parede_hint")}</div>`}
          <div style="font-size:11px;color:#8a7a5a;margin-top:4px">${t("ui.editor.masmorra.painel.tamanho_visual_altura_hint")}</div>
          <label>${t("ui.editor.masmorra.painel.escala_largura")} <input id="d-vsx" type="number" min="0.2" max="4" step="0.1" value="${vs0[0]}"></label>
          <label>${t("ui.editor.masmorra.painel.escala_altura")} <input id="d-vsy" type="number" min="0.2" max="4" step="0.1" value="${vs0[1]}"></label>
          <div style="font-size:11px;color:#8a7a5a;margin-top:8px">${t("ui.editor.masmorra.painel.posicao_visual_hint")}</div>
          <label>${t("ui.editor.masmorra.painel.deslocamento_x")} <input id="d-vox" type="number" min="-0.45" max="0.45" step="0.05" value="${vo0[0]}"></label>
          <label>${t("ui.editor.masmorra.painel.deslocamento_y")} <input id="d-voy" type="number" min="-0.45" max="0.45" step="0.05" value="${vo0[1]}"></label>
          <button id="d-voreset" type="button" style="margin-top:5px">${t("ui.editor.masmorra.painel.centralizar_objeto")}</button>
        </div>
        <div style="margin-top:10px;border-top:1px solid #4a3a2a;padding-top:8px">
          <b>${t("ui.editor.masmorra.painel.imagem_miniatura_3d")}</b>
          <div style="font-size:11px;color:#8a7a5a">${t("ui.editor.masmorra.painel.imagem_hint_decor")}</div>
          <div style="margin-top:4px">
            <select id="d-img-sel"></select>
            <button id="d-img-refresh" title="${t("ui.editor.masmorra.painel.recarregar_lista")}">↻</button>
          </div>
          <div style="margin-top:4px">
            <input id="d-img-file" type="file" accept="image/png" style="font-size:11px">
            <span id="d-img-st" style="font-size:11px;color:#8a7a5a"></span>
          </div>
        </div>`;
      const visaoSel = document.getElementById("d-visao");
      if (visaoSel) visaoSel.onchange = e => {
        if (VISAO_NIVEIS.includes(e.target.value)) ref.visao = e.target.value; else delete ref.visao;
        render();
      };
      if (m.gira) document.getElementById("d-rot").onclick = () => { rotateDecorPending(); renderPanel(); };
      const duplicate = document.getElementById("d-duplicate"); if (duplicate) duplicate.onclick = () => {
        if (duplicateDecorAdjacent(ref)) { renderPanel(); render(); }
        else document.getElementById("d-duplicate-msg").textContent = t("ui.editor.masmorra.painel.sem_casa_adjacente_livre");
      };
      document.getElementById("d-brush").onclick = () => { copySelectedDecor(); activateDecorBrush(); };
      if (m.special === "fountain") document.getElementById("d-charges").onchange = e => { ref.charges = Math.max(0, Number(e.target.value) | 0); };
      if (m.intervalo_rodadas != null) document.getElementById("d-fumarola-intervalo").onchange = e => {
        ref.intervalo_rodadas = Math.max(1, Math.min(12, Number(e.target.value) | 0));
        e.target.value = ref.intervalo_rodadas;
      };
      if (m.special === "plaque") document.getElementById("d-texto").oninput = e => { ref.texto = e.target.value.slice(0, 600); updateStatus(); };
      document.getElementById("d-key").onchange = e => { ref.key_objective = e.target.checked; };
      document.getElementById("d-chest-trap").onchange = e => { if (e.target.checked) ref.chest_trap_monster_type = (CAT.monsters[0] || {}).type; else { delete ref.chest_trap_monster_type; delete ref.chest_trap_permanente; } renderPanel(); };
      if (ref.chest_trap_monster_type) document.getElementById("d-chest-monster").onchange = e => { ref.chest_trap_monster_type = e.target.value; };
      const chestPermanentInput = document.getElementById("d-chest-trap-permanent");
      if (chestPermanentInput) chestPermanentInput.onchange = e => {
        if (e.target.checked) ref.chest_trap_permanente = true;
        else delete ref.chest_trap_permanente;
        updateStatus();
      };
      document.getElementById("d-disable-traps").onchange = e => {
        if (e.target.checked) ref.disable_trap_ids = [];
        else delete ref.disable_trap_ids;
        renderPanel();
      };
      panel.querySelectorAll(".d-disable-trap").forEach(box => box.onchange = e => {
        const ids = ref.disable_trap_ids || (ref.disable_trap_ids = []);
        if (e.target.checked) { if (!ids.includes(e.target.dataset.id)) ids.push(e.target.dataset.id); }
        else ref.disable_trap_ids = ids.filter(id => id !== e.target.dataset.id);
      });
      document.getElementById("d-trap").onchange = e => {
        if (e.target.checked) ref.trap = { tipo: (CAT.traps[0] || {}).tipo || "buraco" };
        else delete ref.trap;
        renderPanel();
      };
      if (decorTrap) {
        document.getElementById("d-trap-type").onchange = e => {
          ref.trap = { tipo: e.target.value };
          prepareCurseTrap(ref.trap, true);
          renderPanel();
        };
        const decorPermanentInput = document.getElementById("d-trap-permanent");
        if (decorPermanentInput) decorPermanentInput.onchange = e => {
          if (e.target.checked) ref.trap.permanente = true;
          else delete ref.trap.permanente;
          updateStatus();
        };
        const decorTrapCdInput = document.getElementById("d-trap-cd");
        if (decorTrapCdInput) decorTrapCdInput.onchange = e => {
          const raw = e.target.value.trim();
          if (!raw) delete ref.trap.dificuldade;
          else ref.trap.dificuldade = Math.max(1, Math.min(40, Number(raw) | 0));
          renderPanel(); render(); updateStatus();
        };
        const decorTrapAreaInput = document.getElementById("d-trap-area");
        if (decorTrapAreaInput) decorTrapAreaInput.onchange = e => {
          const raw = e.target.value.trim();
          if (!raw) delete ref.trap.area;
          else ref.trap.area = Math.max(0, Math.min(40, Number(raw) | 0));
          renderPanel(); render(); updateStatus();
        };
        const decorTrapSleepDurationInput = document.getElementById("d-trap-sleep-duration");
        if (decorTrapSleepDurationInput) decorTrapSleepDurationInput.onchange = e => {
          const raw = e.target.value.trim().replace(/\s/g, "");
          if (!raw) { delete ref.trap.duracao_sono; renderPanel(); render(); updateStatus(); return; }
          if (!validTrapDamage(raw)) { e.target.focus(); return; }
          ref.trap.duracao_sono = raw; renderPanel(); render(); updateStatus();
        };
        const decorTrapDamageInput = document.getElementById("d-trap-damage");
        if (decorTrapDamageInput) decorTrapDamageInput.onchange = e => {
          const raw = e.target.value.trim().replace(/\s/g, "");
          const help = document.getElementById("d-trap-damage-help");
          if (!raw) { delete ref.trap.dano; renderPanel(); render(); updateStatus(); return; }
          if (!validTrapDamage(raw)) { if (help) help.textContent = t("ui.editor.masmorra.painel.valor_invalido_dano"); e.target.focus(); return; }
          ref.trap.dano = raw; renderPanel(); render(); updateStatus();
        };
        const venom = document.getElementById("d-trap-venom"); if (venom) venom.onchange = e => { ref.trap.veneno_id = e.target.value; };
        wireCurseFields(ref.trap, "d", () => { renderPanel(); render(); });
        const exitX = document.getElementById("d-trap-exit-x"), exitY = document.getElementById("d-trap-exit-y");
        const updateExit = () => { ref.trap.saida = [Math.max(0, Number(exitX.value) | 0), Math.max(0, Number(exitY.value) | 0)]; };
        if (exitX && exitY) { exitX.onchange = updateExit; exitY.onchange = updateExit; }
        const pickTrapExit = document.getElementById("d-pick-trap-out");
        if (pickTrapExit) pickTrapExit.onclick = () => {
          S.teleportExitPick = ref.trap;
          const help = document.getElementById("d-trap-out-help");
          if (help) help.textContent = t("ui.editor.masmorra.painel.clique_casa_chao");
        };
      }
      if (m.loot_capaz) document.getElementById("d-haslook").onchange = e => {
        ref.loot = e.target.checked ? { gold: 0, items: [] } : null;
        if (!ref.loot) { delete ref.escondido; delete ref.cd_busca; }
        renderPanel();
      };
      if (hasLoot) {
        document.getElementById("d-escondido").onchange = e => {
          if (e.target.checked) ref.escondido = true; else { delete ref.escondido; delete ref.cd_busca; }
          renderPanel();
        };
        const cdBusca = document.getElementById("d-cd-busca");
        if (cdBusca) cdBusca.onchange = e => { ref.cd_busca = Math.max(5, Math.min(30, Number(e.target.value) | 0 || 13)); };
        document.getElementById("d-gold").onchange = e => { ref.loot.gold = Math.max(0, Number(e.target.value) | 0); };
        document.getElementById("d-additem").onclick = () => { const id = document.getElementById("d-add").value; if (id) ref.loot.items.push({ id }); renderPanel(); };
        wireCartaTextFields(panel, ref.loot.items, renderPanel);
        wireUtilityBeltFields(panel, ref.loot.items, renderPanel);
        panel.querySelectorAll(".d-rm").forEach(b => b.onclick = () => { ref.loot.items.splice(Number(b.dataset.i), 1); renderPanel(); });
      }
      // Footprint (casas): aplica com bloqueio — reverte se não couber.
      function applyFootprint() {
        const nw = Math.max(1, Number(document.getElementById("d-fw").value) | 0);
        const nh = Math.max(1, Number(document.getElementById("d-fh").value) | 0);
        const msg = document.getElementById("d-size-msg");
        const sizeValida = decorWouldFit(ref, ref.pos, [nw, nh], ref.facing)
          && (ref.type !== "grade_esgoto" || gradeEsgotoValida(ref, ref.pos, [nw, nh]));
        if (sizeValida) {
          const def = decorMeta(ref.type);
          if (def && def.size[0] === nw && def.size[1] === nh) delete ref.size;
          else ref.size = [nw, nh];
          msg.textContent = ""; render();
        } else {
          msg.textContent = t("ui.editor.masmorra.painel.nao_cabe_revertido");
          const [cw, ch] = decorBaseSize(ref);
          document.getElementById("d-fw").value = cw;
          document.getElementById("d-fh").value = ch;
        }
      }
      const footprintWidth = document.getElementById("d-fw");
      const footprintHeight = document.getElementById("d-fh");
      if (footprintWidth && footprintHeight) {
        footprintWidth.onchange = applyFootprint;
        footprintHeight.onchange = applyFootprint;
      }
      // Escala visual: sem bloqueio (não ocupa casas).
      function applyVScale() {
        const sx = Math.max(0.2, Math.min(4, Number(document.getElementById("d-vsx").value) || 1));
        const sy = Math.max(0.2, Math.min(4, Number(document.getElementById("d-vsy").value) || 1));
        if (sx === 1 && sy === 1) delete ref.vscale; else ref.vscale = [sx, sy];
        render();
      }
      document.getElementById("d-vsx").onchange = applyVScale;
      document.getElementById("d-vsy").onchange = applyVScale;
      function applyVOffset() {
        const ox = Math.max(-.45, Math.min(.45, Number(document.getElementById("d-vox").value) || 0));
        const oy = Math.max(-.45, Math.min(.45, Number(document.getElementById("d-voy").value) || 0));
        if (ox === 0 && oy === 0) delete ref.voffset; else ref.voffset = [ox, oy];
        render();
      }
      document.getElementById("d-vox").onchange = applyVOffset;
      document.getElementById("d-voy").onchange = applyVOffset;
      document.getElementById("d-voreset").onclick = () => { delete ref.voffset; renderPanel(); render(); };
      const imgSel = document.getElementById("d-img-sel");
      const imgSt = document.getElementById("d-img-st");
      function fillImgOptions(list) {
        // O catálogo já conhece as artes nativas das decorações. Mesclá-las
        // aqui garante que a imagem continue disponível mesmo se a consulta
        // de PNGs do servidor estiver atrasada ou indisponível.
        const catalogImages = (CAT.decorations || [])
          .map(d => d && d.image).filter(Boolean);
        list = [...new Set([...(list || []), ...catalogImages])].sort();
        const opts = [`<option value="">${t("ui.editor.masmorra.painel.nenhuma_procedural")}</option>`]
          .concat(list.map(n => `<option value="${n}" ${ref.image === n ? "selected" : ""}>${n}</option>`));
        // garante a imagem atual visível mesmo se a lista falhar
        if (ref.image && list.indexOf(ref.image) < 0)
          opts.push(`<option value="${ref.image}" selected>${ref.image} ${t("ui.editor.masmorra.painel.atual_sufixo")}</option>`);
        imgSel.innerHTML = opts.join("");
      }
      fillImgOptions([]);
      function loadImgList() {
        if (!window.OBJETO_UPLOAD) { imgSt.textContent = t("ui.editor.masmorra.painel.offline_digite_upload"); return; }
        window.OBJETO_UPLOAD.list()
          .then(list => fillImgOptions(list))
          .catch(() => { imgSt.textContent = t("ui.editor.masmorra.painel.servidor_offline"); });
      }
      loadImgList();
      imgSel.onchange = e => { ref.image = e.target.value || null; render(); };
      document.getElementById("d-img-refresh").onclick = loadImgList;
      document.getElementById("d-img-file").onchange = async e => {
        const file = e.target.files[0]; if (!file) return;
        if (!window.OBJETO_UPLOAD) { imgSt.textContent = t("ui.editor.masmorra.painel.servidor_offline"); return; }
        imgSt.textContent = t("ui.editor.masmorra.painel.enviando");
        try {
          const name = await window.OBJETO_UPLOAD.upload(file);
          ref.image = name;
          imgSt.textContent = t("ui.editor.masmorra.painel.enviada_ok");
          loadImgList(); render();
        } catch (err) { imgSt.textContent = t("ui.editor.masmorra.painel.falha_dois_pontos") + err.message; }
      };
    } else {
      panel.innerHTML = `<b>${k === "entrance" ? `🪜 ${t("ui.editor.masmorra.painel.entrada")}` : k === "exit" ? `🚩 ${t("ui.editor.masmorra.painel.saida")}` : k}</b>`;
    }
  }

  board.addEventListener("mousedown", (ev) => {
    if (ev.button !== 0) return;
    const c = cellFromEvent(ev); if (!c) return;
    lastPointerCell = c;
    const [x, y] = c;
    if (portcullisSpanPick) {
      if (S.tiles[y]?.[x] !== DOOR) {
        portcullisSpanMessage = t("ui.editor.masmorra.painel.portao_span_invalido");
        renderPanel(); return;
      }
      portcullisSpanMessage = "";
      portcullisSpanDrag = { start: c.slice(), end: c.slice() };
      render(); return;
    }
    if (S.teleportExitPick) {
      if (S.tiles[y][x] !== FLOOR) {
        const help = document.getElementById("p-out-help") || document.getElementById("d-trap-out-help");
        if (help) help.textContent = t("ui.editor.masmorra.painel.saida_precisa_ser_chao");
        return;
      }
      S.teleportExitPick.saida = [x, y];
      S.teleportExitPick = null;
      renderPanel(); render(); updateStatus();
      return;
    }
    if (S.tool === "portao") {
      if (!placePortcullis(x, y, S.portaoLargura, S.portaoDirecao)) alert(t("ui.editor.masmorra.barra.portao_colocacao_invalida"));
      else S.sel = entityAt(x, y);
      renderPanel(); render(); updateStatus();
    }
    else if (S.tool === "ponte") {
      S.ponteDrag = { start: c.slice(), end: c.slice(), width: S.ponteLargura, material: S.ponteMaterial };
      render(); updateStatus();
    }
    else if (S.tool === "decor" && S.decorType === "grade_esgoto") {
      gradeEsgotoDrag = { start: c.slice(), end: c.slice() };
      render();
    }
    else if (S.tool === "decor" && decorBrushActive && decorClipboard) {
      decorAreaPaint = { x0: x, y0: y, x1: x, y1: y };
      render();
    }
    else if (S.tool === "altura") {
      elevationAreaPaint = { x0: x, y0: y, x1: x, y1: y };
      render();
    }
    else if (["wall", "floor", "door"].includes(S.tool)) {
      const areaMat = S.tool === "floor" ? S.matFloor : S.matWall;
      if (S.tool === "floor" && areaMat === FLOOR_STONE_ROAD) {
        stoneRoadStroke = { anchor: [x, y], end: [x, y], axis: "x", width: S.stoneRoadWidth };
        render();
      } else if (S.tool === "floor"
          && (areaMat === "rodamoinho" || areaMat === "rodamoinho_profundo")) {
        materialAreaPaint = { x0: x, y0: y, x1: x, y1: y, mat: areaMat };
        render(); drawMaterialAreaPreview(materialAreaPaint);
      } else {
        painting = true;
        (S.matFill && S.tool !== "door" ? paintMaterial : paintTile)(x, y);
        render(); updateStatus();
      }
    }
    else if (S.tool === "room") { roomDrag = { x0: x, y0: y, x1: x, y1: y }; }
    else if (["entrance", "hero_spawn", "exit", "route_exit", "prisoner", "monster", "chest", "trap", "decor", "secret_mechanism", "illusion_wall", "fala"].includes(S.tool)) { placeEntity(x, y); if (S.tool !== "decor") S.sel = entityAt(x, y); renderPanel(); render(); updateStatus(); }
    else if (S.tool === "erase") { eraseAt(x, y); S.sel = null; renderPanel(); render(); }
    else if (S.tool === "select") {
      const insideSelection = regionSelection && x >= regionSelection.x && x < regionSelection.x + regionSelection.w
        && y >= regionSelection.y && y < regionSelection.y + regionSelection.h;
      if (!ev.shiftKey && regionSelection && x >= regionSelection.x && x < regionSelection.x + regionSelection.w
          && y >= regionSelection.y && y < regionSelection.y + regionSelection.h) {
        const clip = captureRegion(regionSelection);
        if (!clip) return;
        regionMoveDrag = { start: c.slice(), offX: x - regionSelection.x, offY: y - regionSelection.y,
          target: [regionSelection.x, regionSelection.y], valid: true, selection: { ...regionSelection }, clip };
        return;
      }
      if (!insideSelection || ev.shiftKey) regionSelection = null;
      // Clique repetido na mesma casa alterna entre as entidades empilhadas.
      const picked = ev.shiftKey ? null : entityAt(x, y, true);
      S.sel = picked || roomSel(x, y);
      // Entidades pontuais/decorações entram em modo arrasto (sala não).
       if (picked && S.sel.kind !== "door" && S.sel.kind !== "bridge" && S.sel.pos) {
        const anchor = S.sel.pos;
        _drag = { sel: S.sel, offX: x - anchor[0], offY: y - anchor[1],
                  origin: anchor.slice(), candidate: null, valid: true, moved: false };
      } else {
        _drag = null;
        regionDrag = { x0: x, y0: y, x1: x, y1: y, room: !ev.shiftKey && S.sel?.kind === "room" ? S.sel : null };
      }
      buildToolbar(); renderPanel(); render();
    }
  });

  function roomSel(x, y) {
    const r = S.rooms.find(r => x >= r.x && x < r.x + r.w && y >= r.y && y < r.y + r.h);
    return r ? { kind: "room", ref: r } : null;
  }

  // Clipboard retangular do mapa. A captura guarda JSON independente e as
  // referências vivas só para um recorte/movimento dentro desta sessão.
  const _cloneRegionValue = value => value == null ? value : JSON.parse(JSON.stringify(value));
  function _regionBounds(rect) {
    if (!rect || !Number.isInteger(rect.x) || !Number.isInteger(rect.y)
        || !Number.isInteger(rect.w) || !Number.isInteger(rect.h) || rect.w < 1 || rect.h < 1) return null;
    return { x: rect.x, y: rect.y, w: rect.w, h: rect.h,
      x2: rect.x + rect.w - 1, y2: rect.y + rect.h - 1 };
  }
  function _insideRegion(pos, b) {
    return Array.isArray(pos) && pos[0] >= b.x && pos[0] <= b.x2 && pos[1] >= b.y && pos[1] <= b.y2;
  }
  function _regionContainsCells(cells, b) {
    const overlaps = cells.some(([x, y]) => x >= b.x && x <= b.x2 && y >= b.y && y <= b.y2);
    return !overlaps ? 0 : (cells.every(([x, y]) => x >= b.x && x <= b.x2 && y >= b.y && y <= b.y2) ? 1 : -1);
  }
  function captureRegion(rect) {
    const b = _regionBounds(rect); if (!b) return null;
    const data = { tiles: [], rooms: [], heroSpawns: [], monsters: [], chests: [], traps: [], decorations: [],
      secretPassages: [], falas: [], pontes: [], prisoners: [], entrance: null, exit: null,
      materials: {}, elevations: {}, wallHeights: {}, doorRotations: {}, doorConditions: {}, doorStyles: {}, portcullisGroups: {} };
    const refs = { rooms: [], heroSpawns: [], monsters: [], chests: [], traps: [], decorations: [],
      secretPassages: [], falas: [], pontes: [], prisoners: [], entrance: null, exit: null };
    for (let y = b.y; y <= b.y2; y++) data.tiles.push(S.tiles[y].slice(b.x, b.x2 + 1));
    for (const room of S.rooms) {
      const cells = [];
      for (let y = room.y; y < room.y + room.h; y++) for (let x = room.x; x < room.x + room.w; x++) cells.push([x, y]);
      const relation = _regionContainsCells(cells, b);
      if (relation < 0) { alert(t(K_CM + "regiao_sala_parcial")); return null; }
      if (relation && !(room.doors || []).every(pos => _insideRegion(pos, b))) {
        alert(t(K_CM + "regiao_objeto_parcial")); return null;
      }
      if (relation) { data.rooms.push(_cloneRegionValue(room)); refs.rooms.push(room); }
    }
    const addPoints = (source, target, refTarget) => {
      for (const item of source) {
        const pos = item.pos || [item.x, item.y];
        const relation = _regionContainsCells([pos], b);
        if (relation < 0) { alert(t(K_CM + "regiao_objeto_parcial")); return false; }
        if (relation) { target.push(_cloneRegionValue(item)); refTarget.push(item); }
      }
      return true;
    };
    if (!addPoints(S.heroSpawns, data.heroSpawns, refs.heroSpawns)
        || !addPoints(S.monsters, data.monsters, refs.monsters)
        || !addPoints(S.chests, data.chests, refs.chests)
        || !addPoints(S.traps, data.traps, refs.traps)
        || !addPoints(S.decorations, data.decorations, refs.decorations)
        || !addPoints(S.secretPassages, data.secretPassages, refs.secretPassages)
        || !addPoints(S.falas, data.falas, refs.falas)
        || !addPoints(S.prisoners, data.prisoners, refs.prisoners)) return null;
    // Monstros, decorações e pontes têm footprints que precisam caber inteiros.
    for (const [source, key, cellsOf] of [
      [S.monsters, "monsters", m => monsterTiles(m)],
      [S.decorations, "decorations", d => decorTiles(d)],
      [S.pontes, "pontes", p => bridgeTilesOf(p)],
    ]) {
      for (const item of source) {
        const relation = _regionContainsCells(cellsOf(item), b);
        if (relation < 0) { alert(t(K_CM + "regiao_objeto_parcial")); return null; }
        if (relation && !refs[key].includes(item)) { data[key].push(_cloneRegionValue(item)); refs[key].push(item); }
      }
    }
    for (const key of ["entrance", "exit"]) {
      const item = S[key]; if (!item) continue;
      const pos = item.pos || [item.x, item.y];
      if (_insideRegion(pos, b)) { data[key] = _cloneRegionValue(item); refs[key] = item; }
    }
    for (let y = b.y; y <= b.y2; y++) for (let x = b.x; x <= b.x2; x++) {
      const key = doorKey(x, y), local = doorKey(x - b.x, y - b.y);
      if (S.doorRotations[key] != null) data.doorRotations[local] = S.doorRotations[key];
      if (S.doorConditions[key]) data.doorConditions[local] = _cloneRegionValue(S.doorConditions[key]);
      if (S.doorStyles[key]) data.doorStyles[local] = S.doorStyles[key];
      if (S.materiais[key] != null) data.materials[local] = S.materiais[key];
      if (S.elevacoes[key] != null) data.elevations[local] = S.elevacoes[key];
      if (S.alturasParede[key] != null) data.wallHeights[local] = S.alturasParede[key];
    }
    for (const [anchor, cells] of Object.entries(S.portcullisGroups || {})) {
      const relation = _regionContainsCells(cells, b);
      if (relation < 0) { alert(t(K_CM + "regiao_objeto_parcial")); return null; }
      if (relation) {
        const [ax, ay] = anchor.split(",").map(Number);
        data.portcullisGroups[doorKey(ax - b.x, ay - b.y)] = cells.map(([x, y]) => [x - b.x, y - b.y]);
      }
    }
    return { x: b.x, y: b.y, w: b.w, h: b.h, data, refs };
  }
  function _regionTouchingEntities(b, refs) {
    const found = [];
    const check = (items, cellsOf) => { for (const item of items) if (!refs.includes(item)
      && cellsOf(item).some(([x, y]) => x >= b.x && x <= b.x2 && y >= b.y && y <= b.y2)) found.push(item); };
    check(S.heroSpawns, o => [o.pos]); check(S.monsters, o => monsterTiles(o));
    check(S.chests, o => [o.pos]); check(S.traps, o => [o.pos]); check(S.decorations, o => decorTiles(o));
    check(S.secretPassages, o => [o.pos]); check(S.falas, o => [o.pos]); check(S.pontes, o => bridgeTilesOf(o));
    check(S.prisoners, o => [o.pos]);
    for (const key of ["entrance", "exit"]) if (S[key] && !refs.includes(S[key])) {
      const p = S[key].pos || [S[key].x, S[key].y];
      if (p[0] >= b.x && p[0] <= b.x2 && p[1] >= b.y && p[1] <= b.y2) found.push(S[key]);
    }
    for (const room of S.rooms) if (!refs.includes(room)
      && room.x <= b.x2 && room.x + room.w - 1 >= b.x && room.y <= b.y2 && room.y + room.h - 1 >= b.y) found.push(room);
    return found;
  }
  function _regionCanPaste(clip, target, moving = false) {
    const x = target[0] | 0, y = target[1] | 0, b = _regionBounds({ x, y, w: clip.w, h: clip.h });
    if (!b || x < 0 || y < 0 || b.x2 >= S.grid.w || b.y2 >= S.grid.h) return false;
    const allowed = moving ? Object.values(clip.refs).flatMap(v => Array.isArray(v) ? v : v ? [v] : []) : [];
    if (_regionTouchingEntities(b, allowed).length) return false;
    const includes = key => !!clip.data[key];
    if (includes("entrance") && S.entrance && !allowed.includes(S.entrance)) return false;
    if (includes("exit") && S.exit && !allowed.includes(S.exit)) return false;
    return true;
  }
  function _shiftRegionPoint(pos, dx, dy, origin, clip) {
    if (Array.isArray(pos) && pos[0] >= origin[0] && pos[0] < origin[0] + clip.w
        && pos[1] >= origin[1] && pos[1] < origin[1] + clip.h) { pos[0] += dx; pos[1] += dy; }
  }
  function _prepareRegionPaste(clip, target, preserveIds) {
    const d = _cloneRegionValue(clip.data), dx = target[0] - clip.x, dy = target[1] - clip.y;
    const roomIds = new Map(), trapIds = new Map(), decorIds = new Map(), bridgeIds = new Map(), passageIds = new Map(), falaIds = new Map();
    if (!preserveIds) {
      const used = {
        trap_: new Set(S.traps.map(o => o.id)), decor_: new Set(S.decorations.map(o => o.id)),
        ponte_: new Set(S.pontes.map(o => o.id)), passage_: new Set(S.secretPassages.map(o => o.id)), fala_: new Set(S.falas.map(o => o.id)),
      };
      const alloc = prefix => { let n = 0; while (used[prefix].has(`${prefix}${n}`)) n++;
        const id = `${prefix}${n}`; used[prefix].add(id); return id; };
      d.rooms.forEach(r => roomIds.set(r.id, S.nextRoomId++));
      d.traps.forEach(o => trapIds.set(o.id, alloc("trap_")));
      d.decorations.forEach(o => decorIds.set(o.id, alloc("decor_")));
      d.pontes.forEach(o => bridgeIds.set(o.id, alloc("ponte_")));
      d.secretPassages.forEach(o => passageIds.set(o.id, alloc("passage_")));
      d.falas.forEach(o => falaIds.set(o.id, alloc("fala_")));
    }
    const shift = p => _shiftRegionPoint(p, dx, dy, [clip.x, clip.y], clip);
    d.rooms.forEach(r => { r.x += dx; r.y += dy; r.doors = (r.doors || []).map(p => { shift(p); return p; }); if (roomIds.has(r.id)) r.id = roomIds.get(r.id); });
    for (const list of [d.heroSpawns, d.monsters, d.chests, d.traps, d.decorations, d.secretPassages, d.falas, d.prisoners])
      list.forEach(o => shift(o.pos));
    d.traps.forEach(o => { if (trapIds.has(o.id)) o.id = trapIds.get(o.id); if (o.ponte_id && bridgeIds.has(o.ponte_id)) o.ponte_id = bridgeIds.get(o.ponte_id); shift(o.saida); });
    d.decorations.forEach(o => {
      if (decorIds.has(o.id)) o.id = decorIds.get(o.id);
      if (o.disable_trap_ids) o.disable_trap_ids = o.disable_trap_ids.map(id => trapIds.get(id) || id);
      if (o.trap) { if (o.trap.ponte_id && bridgeIds.has(o.trap.ponte_id)) o.trap.ponte_id = bridgeIds.get(o.trap.ponte_id); shift(o.trap.saida); }
    });
    d.secretPassages.forEach(o => { if (passageIds.has(o.id)) o.id = passageIds.get(o.id); o.key_decor_ids = (o.key_decor_ids || []).map(id => decorIds.get(id) || id); });
    d.falas.forEach(o => { if (falaIds.has(o.id)) o.id = falaIds.get(o.id); });
    d.pontes.forEach(o => { if (bridgeIds.has(o.id)) o.id = bridgeIds.get(o.id); shift(o.inicio); shift(o.fim); });
    d.monsters.forEach(o => { if (roomIds.has(o.room_id)) o.room_id = roomIds.get(o.room_id); });
    d.heroSpawns.forEach(o => { if (roomIds.has(o.room_id)) o.room_id = roomIds.get(o.room_id); });
    d.prisoners.forEach(o => { if (roomIds.has(o.room_id)) o.room_id = roomIds.get(o.room_id); });
    ["entrance", "exit"].forEach(k => { if (d[k]) { d[k].x += dx; d[k].y += dy; } });
    // As chaves vieram relativas ao canto da cópia (captureRegion); o destino é absoluto.
    const remapKeys = obj => Object.fromEntries(Object.entries(obj).map(([key, value]) => {
      const [x, y] = key.split(",").map(Number); return [doorKey(x + target[0], y + target[1]), value];
    }));
    d.doorRotations = remapKeys(d.doorRotations); d.doorConditions = remapKeys(d.doorConditions);
    d.doorStyles = remapKeys(d.doorStyles || {});
    d.portcullisGroups = Object.fromEntries(Object.entries(d.portcullisGroups || {}).map(([key, cells]) => {
      const [x, y] = key.split(",").map(Number);
      return [doorKey(x + target[0], y + target[1]), cells.map(([cx, cy]) => [cx + target[0], cy + target[1]])];
    }));
    d.materials = remapKeys(d.materials); d.elevations = remapKeys(d.elevations);
    d.wallHeights = remapKeys(d.wallHeights || {});
    d.doorConditions = Object.fromEntries(Object.entries(d.doorConditions).map(([key, c]) => [key,
      c.type === "decor" ? { ...c, key_decor_ids: (c.key_decor_ids || []).map(id => decorIds.get(id) || id) } : c]));
    d.tiles = d.tiles.map(row => row.slice());
    return { d, dx, dy };
  }
  function pasteRegion(clip, target, preserveIds = false, moving = false) {
    if (!clip || !_regionCanPaste(clip, target, moving)) { alert(t(K_CM + "regiao_destino_invalido")); return false; }
    const { d, dx, dy } = _prepareRegionPaste(clip, target, preserveIds);
    for (let y = 0; y < clip.h; y++) for (let x = 0; x < clip.w; x++) {
      S.tiles[target[1] + y][target[0] + x] = d.tiles[y][x];
      delete S.alturasParede[doorKey(target[0] + x, target[1] + y)];   // vale a altura que veio na cópia
    }
    S.rooms.push(...d.rooms); S.heroSpawns.push(...d.heroSpawns); S.monsters.push(...d.monsters);
    S.chests.push(...d.chests); S.traps.push(...d.traps); S.decorations.push(...d.decorations);
    S.secretPassages.push(...d.secretPassages); S.falas.push(...d.falas); S.pontes.push(...d.pontes);
    Object.assign(S.doorStyles, d.doorStyles);
    Object.assign(S.portcullisGroups, d.portcullisGroups);
    if (d.entrance) S.entrance = d.entrance;
    if (d.exit) S.exit = d.exit;
    S.prisoners.push(...d.prisoners);
    Object.assign(S.doorRotations, d.doorRotations); Object.assign(S.doorConditions, d.doorConditions);
    Object.assign(S.materiais, d.materials); Object.assign(S.elevacoes, d.elevations);
    Object.assign(S.alturasParede, d.wallHeights);
    renderPanel(); render(); updateStatus();
    return true;
  }
  function removeRegion(clip) {
    const b = _regionBounds(clip); if (!b) return false;
    for (const cells of Object.values(S.portcullisGroups || {})) {
      if (_regionContainsCells(cells, b) < 0) { alert(t(K_CM + "regiao_objeto_parcial")); return false; }
    }
    for (let y = b.y; y <= b.y2; y++) for (let x = b.x; x <= b.x2; x++) S.tiles[y][x] = WALL;
    for (const key of ["materials", "elevations", "wallHeights", "doorRotations", "doorConditions", "doorStyles", "portcullisGroups"]) {
      const target = key === "materials" ? S.materiais : key === "elevations" ? S.elevacoes
        : key === "wallHeights" ? S.alturasParede : key === "doorRotations" ? S.doorRotations
        : key === "doorStyles" ? S.doorStyles : key === "portcullisGroups" ? S.portcullisGroups : S.doorConditions;
      for (let y = b.y; y <= b.y2; y++) for (let x = b.x; x <= b.x2; x++) delete target[doorKey(x, y)];
    }
    for (const key of ["rooms", "heroSpawns", "monsters", "chests", "traps", "decorations", "secretPassages", "falas", "pontes", "prisoners"])
      S[key] = S[key].filter(item => !clip.refs[key].includes(item));
    const removedRooms = new Set(clip.refs.rooms.map(r => r.id));
    for (const m of S.monsters) if (removedRooms.has(m.room_id)) m.room_id = null;
    for (const h of S.heroSpawns) if (removedRooms.has(h.room_id)) h.room_id = null;
    for (const key of ["entrance", "exit"]) if (clip.refs[key] && S[key] === clip.refs[key]) S[key] = null;
    const removedDecors = new Set(clip.refs.decorations.map(d => d.id));
    const removedTraps = new Set(clip.refs.traps.map(tr => tr.id));
    for (const d of S.decorations) d.disable_trap_ids = (d.disable_trap_ids || []).filter(id => !removedTraps.has(id));
    for (const p of S.secretPassages) p.key_decor_ids = (p.key_decor_ids || []).filter(id => !removedDecors.has(id));
    for (const c of Object.values(S.doorConditions)) if (c.type === "decor")
      c.key_decor_ids = (c.key_decor_ids || []).filter(id => !removedDecors.has(id));
    S.sel = null; renderPanel(); render(); updateStatus();
    return true;
  }
  function moveRegion(clip, target) {
    if (!clip || !_regionCanPaste(clip, target, true)) { alert(t(K_CM + "regiao_destino_invalido")); return false; }
    removeRegion(clip);
    return pasteRegion(clip, target, true, true);
  }

  function drawMaterialAreaPreview(area) {
    const x0 = Math.min(area.x0, area.x1), y0 = Math.min(area.y0, area.y1);
    const x1 = Math.max(area.x0, area.x1), y1 = Math.max(area.y0, area.y1);
    ctx.save();
    ctx.fillStyle = area.mat === "rodamoinho_profundo"
      ? "rgba(35, 100, 210, .30)" : "rgba(40, 190, 235, .30)";
    ctx.strokeStyle = area.mat === "rodamoinho_profundo"
      ? "#6fa8ed" : "#b8f5ff";
    ctx.lineWidth = 2;
    ctx.fillRect(x0 * CELL + 1, y0 * CELL + 1,
      (x1 - x0 + 1) * CELL - 2, (y1 - y0 + 1) * CELL - 2);
    ctx.strokeRect(x0 * CELL + 1, y0 * CELL + 1,
      (x1 - x0 + 1) * CELL - 2, (y1 - y0 + 1) * CELL - 2);
    ctx.restore();
  }

  function drawElevationAreaPreview(area) {
    const x0 = Math.min(area.x0, area.x1), y0 = Math.min(area.y0, area.y1);
    const x1 = Math.max(area.x0, area.x1), y1 = Math.max(area.y0, area.y1);
    const nivel = Number(S.elevacaoValor) || 0;
    const rotulo = nivel > 0 ? `+${nivel}` : (nivel < 0 ? `−${Math.abs(nivel)}` : "0");
    const label = t("ui.editor.masmorra.barra.nivel_generico", { n: rotulo });
    ctx.save(); ctx.setLineDash([5, 3]); ctx.lineWidth = 2;
    ctx.fillStyle = "rgba(110,175,245,.20)"; ctx.strokeStyle = "#93ceff";
    ctx.fillRect(x0 * CELL + 1, y0 * CELL + 1, (x1 - x0 + 1) * CELL - 2, (y1 - y0 + 1) * CELL - 2);
    ctx.strokeRect(x0 * CELL + 1, y0 * CELL + 1, (x1 - x0 + 1) * CELL - 2, (y1 - y0 + 1) * CELL - 2);
    ctx.setLineDash([]); ctx.font = "11px sans-serif"; ctx.textAlign = "left"; ctx.textBaseline = "top";
    ctx.fillStyle = "rgba(0,0,0,.72)"; ctx.fillRect(x0 * CELL + 3, y0 * CELL + 3, ctx.measureText(label).width + 7, 15);
    ctx.fillStyle = "#d8edff"; ctx.fillText(label, x0 * CELL + 6, y0 * CELL + 4);
    ctx.restore();
  }

  board.addEventListener("mousemove", (ev) => {
    const c = cellFromEvent(ev); if (!c) return;
    lastPointerCell = c;
    _mostrarCoordsCursor(c);
    if (stoneRoadStroke) { updateStoneRoadStroke(c[0], c[1]); render(); return; }
    if (portcullisSpanDrag) {
      portcullisSpanDrag.end = c.slice(); render(); return;
    }
    if (S.ponteDrag) {
      S.ponteDrag.end = c.slice(); render(); return;
    }
    if (gradeEsgotoDrag) {
      gradeEsgotoDrag.end = c.slice(); render(); return;
    }
    if (elevationAreaPaint) {
      elevationAreaPaint.x1 = c[0]; elevationAreaPaint.y1 = c[1];
      render(); return;
    }
    if (decorAreaPaint) {
      decorAreaPaint.x1 = c[0]; decorAreaPaint.y1 = c[1]; render(); return;
    }
    if (materialAreaPaint) {
      materialAreaPaint.x1 = c[0]; materialAreaPaint.y1 = c[1];
      render(); drawMaterialAreaPreview(materialAreaPaint); return;
    }
    if (regionDrag) { regionDrag.x1 = c[0]; regionDrag.y1 = c[1]; render(); return; }
    if (regionMoveDrag) {
      const target = [c[0] - regionMoveDrag.offX, c[1] - regionMoveDrag.offY];
      regionMoveDrag.target = target;
      regionMoveDrag.valid = _regionCanPaste(regionMoveDrag.clip, target, true);
      render(); return;
    }
    if (_drag) {
      const ax = c[0] - _drag.offX, ay = c[1] - _drag.offY;
      _drag.candidate = [ax, ay];
      if (ax !== _drag.origin[0] || ay !== _drag.origin[1]) _drag.moved = true;
      _drag.valid = dropValid(_drag.sel, ax, ay);
      render();  // render() já desenha o preview via drawDragPreview()
      return;
    }
    if (painting) {
      if ((S.tool === "floor" || S.tool === "wall") && S.matFill) { paintMaterial(c[0], c[1]); updateStatus(); }
      else { paintTile(c[0], c[1]); updateStatus(); }
      render(); return;
    }
    if (roomDrag) {
      roomDrag.x1 = c[0]; roomDrag.y1 = c[1];
      render();
      const x = Math.min(roomDrag.x0, roomDrag.x1), y = Math.min(roomDrag.y0, roomDrag.y1);
      const w = Math.abs(roomDrag.x1 - roomDrag.x0) + 1, h = Math.abs(roomDrag.y1 - roomDrag.y0) + 1;
      ctx.strokeStyle = "#ffd86a"; ctx.lineWidth = 1;
      ctx.strokeRect(x * CELL + 1, y * CELL + 1, w * CELL - 2, h * CELL - 2);
      return;
    }
    if (decorClipboard || regionClipboard || S.tool === "portao") render();
  });
  board.addEventListener("contextmenu", ev => {
    ev.preventDefault();
    if (stoneRoadStroke) { stoneRoadStroke = null; painting = false; render(); return; }
    const c = cellFromEvent(ev); if (!c) return;
    lastPointerCell = c;
    render();
    showCopyMenu(ev, c);
  });
  window.addEventListener("mouseup", (ev) => {
    if (stoneRoadStroke) {
      if (ev.button !== 0) return;
      const c = cellFromEvent(ev);
      if (c) updateStoneRoadStroke(c[0], c[1]);
      const cells = stoneRoadStrokeCells(), wide = stoneRoadStroke.width > 1;
      stoneRoadStroke = null;
      if (c && S.tool === "floor" && S.matFloor === FLOOR_STONE_ROAD)
        for (const [x, y] of cells) {
          paintTile(x, y);
          if (wide) S.decorations[S.decorations.length - 1].road_wide = true;
        }
      render(); updateStatus(); return;
    }
    if (gradeEsgotoDrag) {
      const drag = gradeEsgotoDrag;
      const c = cellFromEvent(ev);
      if (c) drag.end = c.slice();
      gradeEsgotoDrag = null;
      if (ev.button === 0 && !placeGradeEsgotoArea(drag.start, drag.end))
        alert(t("ui.editor.masmorra.valid.grade_esgoto_sem_queda", { pos: `${drag.start[0]},${drag.start[1]}` }));
      renderPanel(); render(); updateStatus();
      return;
    }
    if (elevationAreaPaint) {
      const area = elevationAreaPaint;
      const c = cellFromEvent(ev);
      if (c) { area.x1 = c[0]; area.y1 = c[1]; }
      elevationAreaPaint = null;
      if (ev.button === 0) {
        const x0 = Math.max(0, Math.min(area.x0, area.x1));
        const y0 = Math.max(0, Math.min(area.y0, area.y1));
        const x1 = Math.min(S.grid.w - 1, Math.max(area.x0, area.x1));
        const y1 = Math.min(S.grid.h - 1, Math.max(area.y0, area.y1));
        for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++)
          paintElevation(x, y);
      }
      render(); updateStatus();
      return;
    }
    painting = false;
    stoneRoadStroke = null;
    if (portcullisSpanDrag) {
      const drag = portcullisSpanDrag;
      portcullisSpanDrag = null;
      const cells = portcullisSpanCells(drag.start, drag.end);
      if (cells && setPortcullisSpan(cells, portcullisSpanSource)) {
        portcullisSpanPick = false; portcullisSpanMessage = ""; portcullisSpanSource = null;
        const [x, y] = cells[0]; S.sel = entityAt(x, y);
      } else portcullisSpanMessage = t("ui.editor.masmorra.painel.portao_span_invalido");
      renderPanel(); render(); updateStatus();
      return;
    }
    if (regionDrag) {
      const d = regionDrag; regionDrag = null;
      const x = Math.min(d.x0, d.x1), y = Math.min(d.y0, d.y1);
      if (d.room && d.x0 === d.x1 && d.y0 === d.y1) {
        regionSelection = null; S.sel = d.room;
      } else {
        regionSelection = { x, y, w: Math.abs(d.x1 - d.x0) + 1, h: Math.abs(d.y1 - d.y0) + 1 };
        S.sel = null;
      }
      renderPanel(); render();
    }
    if (regionMoveDrag) {
      const d = regionMoveDrag; regionMoveDrag = null;
      if (d.valid && d.clip && (d.target[0] !== d.selection.x || d.target[1] !== d.selection.y)
          && moveRegion(d.clip, d.target)) regionSelection = { x: d.target[0], y: d.target[1], w: d.selection.w, h: d.selection.h };
      render();
    }
    if (materialAreaPaint) {
      const area = materialAreaPaint;
      materialAreaPaint = null;
      const x0 = Math.max(0, Math.min(area.x0, area.x1));
      const y0 = Math.max(0, Math.min(area.y0, area.y1));
      const x1 = Math.min(S.grid.w - 1, Math.max(area.x0, area.x1));
      const y1 = Math.min(S.grid.h - 1, Math.max(area.y0, area.y1));
      for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++)
        paintTile(x, y);
      renderPanel(); render(); updateStatus();
    }
    if (decorAreaPaint) {
      const area = decorAreaPaint;
      decorAreaPaint = null;
      pasteDecorArea(area);
      renderPanel(); render(); updateStatus();
    }
    if (S.ponteDrag) {
      const drag = S.ponteDrag; S.ponteDrag = null;
      if (drag.start[0] !== drag.end[0] || drag.start[1] !== drag.end[1]) {
        if (!placeBridge(drag.start, drag.end, drag.width, drag.material)) {
          alert(t("ui.editor.masmorra.ponte.invalida"));
        }
      }
      renderPanel(); render(); updateStatus();
    }
    if (_drag) {
      if (_drag.moved && _drag.valid && _drag.candidate)
        moveSelTo(_drag.sel, _drag.candidate[0], _drag.candidate[1]);
      _drag = null; renderPanel(); render();
    }
    if (roomDrag) {
      const x = Math.min(roomDrag.x0, roomDrag.x1), y = Math.min(roomDrag.y0, roomDrag.y1);
      const w = Math.abs(roomDrag.x1 - roomDrag.x0) + 1, h = Math.abs(roomDrag.y1 - roomDrag.y0) + 1;
      if (w >= 2 && h >= 2) {
        for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) S.tiles[j][i] = FLOOR;
        const role = S.rooms.length === 0 ? "entrance" : "monster";
        S.rooms.push({ id: S.nextRoomId++, x, y, w, h, role, locked: role !== "entrance", doors: [] });
      }
      roomDrag = null; render();
    }
  });

  function buildJSON() {
    _refreshStoneRoadConnections();
    if (!S.objectives.primary) S.objectives.primary = { type: "kill_all" };
    if (!Array.isArray(S.objectives.secondary)) S.objectives.secondary = [];
    normalizeObjective(S.objectives.primary, true);
    S.objectives.secondary.forEach(s => normalizeObjective(s, false));
    if (S.objectives.alternativo) normalizeObjective(S.objectives.alternativo, false);
    return {
      schema_version: 1, id: S.meta.id, name: S.meta.name, ambiente: S.meta.ambiente || "masmorra",
      saida_permitida: S.startMode !== "hero_spawns" && S.meta.saida_permitida !== false,
      // Só grava quando é poste: masmorras antigas continuam idênticas (ausente = escada).
      ...((document.getElementById("m-marcador") ? document.getElementById("m-marcador").value : S.meta.marcador_entrada) === "poste" ? { marcador_entrada: "poste" } : {}),
      start_mode: S.startMode,
      ...(S.trainingMode ? { tutorial_training: true } : {}),
      grid: { w: S.grid.w, h: S.grid.h },
      tiles: S.tiles.map(row => row.slice()),
      rooms: S.rooms.map(r => {
        const out = Object.assign({ id: r.id, x: r.x, y: r.y, w: r.w, h: r.h, role: r.role, locked: r.locked, doors: r.doors.map(d => d.slice()) }, r.required ? { required: true, required_mode: r.required_mode || "clear" } : {});
        if (r.allowed_class) out.allowed_class = r.allowed_class;
        const orientations = {};
        for (const d of r.doors) {
          const rot = doorRotationAt(d[0], d[1]);
          if (rot) orientations[doorKey(d[0], d[1])] = rot;
        }
        if (Object.keys(orientations).length) out.door_orientations = orientations;
        else delete out.door_orientations;
        return out;
      }),
      door_conditions: Object.fromEntries(Object.entries(S.doorConditions).map(([key, c]) => [key,
        c.type === "item" ? { type: "item", item_id: c.item_id || "" }
        : c.type === "licao" ? { type: "licao", licao_id: c.licao_id || "" }
        : c.type === "requirement" ? { type: "requirement", requirement: Object.assign({}, c.requirement || {}) }
        : c.type === "gas" ? { type: "gas", zona_id: c.zona_id || "" }
        : { type: "decor", key_decor_ids: (c.key_decor_ids || []).slice(), keys_mode: c.keys_mode === "all" ? "all" : "any" }])),
      ...(Object.keys(S.doorStyles).length ? { door_styles: Object.fromEntries(Object.entries(S.doorStyles).filter(([key, style]) => {
        const [x, y] = key.split(",").map(Number);
        return style === "portao_levadico" && S.tiles[y]?.[x] === DOOR;
      })) } : {}),
      ...(Object.keys(S.portcullisGroups).length ? { portcullis_groups: Object.fromEntries(Object.entries(S.portcullisGroups).filter(([anchor, cells]) => {
        const [x, y] = anchor.split(",").map(Number);
        return Array.isArray(cells) && cells.length > 1 && cells.every(p => Array.isArray(p) && p.length === 2 && Number.isInteger(p[0]) && Number.isInteger(p[1]))
          && S.doorStyles[anchor] === "portao_levadico"
          && doorKey(...cells[0]) === anchor && validPortcullisSpan(cells)
          && cells.some(p => p[0] === x && p[1] === y);
      }).map(([anchor, cells]) => [anchor, cells.map(p => p.slice())])) } : {}),
      entrance: S.startMode === "entrance" && S.entrance ? { x: S.entrance.x, y: S.entrance.y } : null,
      hero_spawns: S.heroSpawns.map(s => ({ class_id: s.class_id, pos: s.pos.slice(), room_id: s.room_id ?? null })),
      exit: S.exit ? { x: S.exit.x, y: S.exit.y } : null,
      routes: S.routes.map(r => ({ id: r.id, name: r.name, monster_policy: r.monster_policy === "reaparecer" ? "reaparecer" : "persistir_derrotas" })),
      route_exits: S.routeExits.map(serializarSaida),
      monsters: S.monsters.map(m => {
        const o = { type: m.type, pos: m.pos.slice(), room_id: m.room_id, boss: !!m.boss, target: !!m.target,
          source_id: m.source_id, ...(m.route_id ? { route_id: m.route_id } : {}) };
        if (m.hostility_override && typeof m.hostility_override === "object")
          o.hostility_override = JSON.parse(JSON.stringify(m.hostility_override));
        if (m.autonomous_hostility === true) o.autonomous_hostility = true;
        if (Number.isInteger(m.hp) && m.hp > 0) o.hp = m.hp;
        if (m.fuga_chefe && m.fuga_chefe.fato && m.fuga_chefe.texto)
          o.fuga_chefe = { fato: m.fuga_chefe.fato, texto: m.fuga_chefe.texto };
        if (Array.isArray(m.vscale) && (m.vscale[0] !== 1 || m.vscale[1] !== 1)) o.vscale = [m.vscale[0], m.vscale[1]];
        if (monsterCanFly(m)) {
          const meta = monsterFlightMeta(m) || {};
          const defaultAltitude = altitudeClamp(meta.altura_inicial, 2);
          const defaultMaxAltitude = altitudeClamp(meta.altura_max, 10);
          const defaultCanChangeAltitude = meta.pode_alterar_altura !== undefined ? !!meta.pode_alterar_altura : true;
          const defaultAltitudeMoveCost = Math.max(1, Math.min(10, Number(meta.custo_mov_altura) || 1));
          const defaultIgnoreFlightObstacles = !!meta.ignora_obstaculos_voo;
          const altitude = altitudeClamp(m.altura, defaultAltitude);
          const maxAltitude = Math.max(altitude, altitudeClamp(m.altura_max, defaultMaxAltitude));
          if (altitude !== defaultAltitude) o.altura = altitude;
          if (maxAltitude !== defaultMaxAltitude) o.altura_max = maxAltitude;
          if (m.pode_alterar_altura !== undefined && !!m.pode_alterar_altura !== defaultCanChangeAltitude)
            o.pode_alterar_altura = !!m.pode_alterar_altura;
          if (m.custo_mov_altura !== undefined && Number(m.custo_mov_altura) !== defaultAltitudeMoveCost)
            o.custo_mov_altura = Math.max(1, Math.min(10, Number(m.custo_mov_altura) | 0));
          if (m.ignora_obstaculos_voo !== undefined && !!m.ignora_obstaculos_voo !== defaultIgnoreFlightObstacles)
            o.ignora_obstaculos_voo = !!m.ignora_obstaculos_voo;
        }
        return o;
      }),
      chests: S.chests.map(c => ({ pos: c.pos.slice(), gold: c.gold | 0, items: c.items.map(exportLootItem), key_objective: !!c.key_objective,
        ...(c.trap ? { trap: { ...c.trap } } : {}) })),
      traps: S.traps.map(trap => {
        const o = { id: trap.id, tipo: trap.tipo, pos: trap.pos.slice() };
        if (trap.tipo === "chao_illusorio" && trap.ponte_id) o.ponte_id = trap.ponte_id;
        if (trap.permanente && trap.tipo !== "chao_illusorio") o.permanente = true;
        if (trap.dificuldade != null) o.dificuldade = Math.max(1, Math.min(40, trap.dificuldade | 0));
        if (trap.area != null) o.area = Math.max(0, Math.min(40, Number(trap.area) | 0));
        if (trap.duracao_sono != null && validTrapDamage(trap.duracao_sono)) o.duracao_sono = String(trap.duracao_sono).replace(/\s/g, "");
        if (trap.dano != null && validTrapDamage(trap.dano)) o.dano = String(trap.dano).replace(/\s/g, "");
        if (trap.veneno_id) o.veneno_id = trap.veneno_id;
        if (trap.saida) o.saida = trap.saida.slice();
        if (trap.tipo === "armadilha_maldicao") {
          o.curse_mode = trap.curse_mode || "aleatoria";
          if (o.curse_mode === "especifica" && trap.curse_id) o.curse_id = trap.curse_id;
          if (o.curse_mode === "aleatoria") o.curse_category = trap.curse_category || "leve";
        }
        if (trap.image) o.image = trap.image;
        return o;
      }),
      decorations: S.decorations.map(d => {
        const o = { id: d.id, type: d.type, pos: d.pos.slice(), facing: d.facing.slice() };
        o.loot = d.loot ? { gold: d.loot.gold | 0, items: d.loot.items.map(exportLootItem) } : null;
        o.key_objective = !!d.key_objective;
        if (d.loot && d.escondido) { o.escondido = true; o.cd_busca = Math.max(5, Math.min(30, d.cd_busca | 0 || 13)); }
        if (d.chest_trap_monster_type) o.chest_trap_monster_type = d.chest_trap_monster_type;
        if (d.chest_trap_monster_type && d.chest_trap_permanente) o.chest_trap_permanente = true;
        if (d.trap?.tipo) {
          o.trap = { tipo: d.trap.tipo };
          if (d.trap.permanente && d.trap.tipo !== "chao_illusorio") o.trap.permanente = true;
          if (d.trap.dificuldade != null) o.trap.dificuldade = Math.max(1, Math.min(40, d.trap.dificuldade | 0));
          if (d.trap.area != null) o.trap.area = Math.max(0, Math.min(40, Number(d.trap.area) | 0));
          if (d.trap.duracao_sono != null && validTrapDamage(d.trap.duracao_sono)) o.trap.duracao_sono = String(d.trap.duracao_sono).replace(/\s/g, "");
          if (d.trap.dano != null && validTrapDamage(d.trap.dano)) o.trap.dano = String(d.trap.dano).replace(/\s/g, "");
          if (d.trap.veneno_id) o.trap.veneno_id = d.trap.veneno_id;
          if (Array.isArray(d.trap.saida)) o.trap.saida = d.trap.saida.slice();
          if (d.trap.tipo === "armadilha_maldicao") {
            o.trap.curse_mode = d.trap.curse_mode || "aleatoria";
            if (o.trap.curse_mode === "especifica" && d.trap.curse_id) o.trap.curse_id = d.trap.curse_id;
            if (o.trap.curse_mode === "aleatoria") o.trap.curse_category = d.trap.curse_category || "leve";
          }
        }
        if (Array.isArray(d.disable_trap_ids) && d.disable_trap_ids.length)
          o.disable_trap_ids = d.disable_trap_ids.slice();
        const m = decorMeta(d.type);
        if (m && m.special === "plaque" && d.texto?.trim()) o.texto = d.texto.trim();
        if (m && m.special === "fountain") o.charges = d.charges | 0;
        if (m && m.intervalo_rodadas != null)
          o.intervalo_rodadas = Math.max(1, Math.min(12,
            Number(d.intervalo_rodadas ?? m.intervalo_rodadas) | 0));
        if (d.image) o.image = d.image;
        if (d.type === FLOOR_STONE_ROAD_TYPE && d.road_wide === true) o.road_wide = true;
        // Override de tamanho por-objeto (editor-only; o servidor ignora estes campos).
        if (Array.isArray(d.size) && d.size.length === 2) o.size = [d.size[0] | 0, d.size[1] | 0];
        if (Array.isArray(d.vscale) && (d.vscale[0] !== 1 || d.vscale[1] !== 1)) o.vscale = [d.vscale[0], d.vscale[1]];
        if (Array.isArray(d.voffset) && (d.voffset[0] !== 0 || d.voffset[1] !== 0)) o.voffset = [d.voffset[0], d.voffset[1]];
        if (VISAO_NIVEIS.includes(d.visao)) o.visao = d.visao;
        return o;
      }),
      secret_passages: S.secretPassages.map(p => ({
        id: p.id, type: p.type, pos: p.pos.slice(),
        ...(WALL_MATERIAL_IDS.has(p.wall_material) ? { wall_material: p.wall_material } : {}),
        key_decor_ids: p.key_decor_ids.slice(), keys_mode: p.keys_mode,
        ...(p.relogio_desconto > 0 ? { relogio_desconto: p.relogio_desconto } : {}),
      })),
      falas: S.falas.map(f => {
        const tg = f.trigger || {};
        const trig = { tipo: tg.tipo || "proximidade" };
        if (trig.tipo === "proximidade") trig.raio = tg.raio || 2;
        const speaker = f.falante || {};
        const falante = { nome: speaker.nome || "", emoji: speaker.emoji || "" };
        for (const key of ["retrato", "cena"]) if (typeof speaker[key] === "string" && speaker[key].trim()) falante[key] = speaker[key].trim();
        const out = { id: f.id, pos: f.pos.slice(), falante, texto: f.texto || "", trigger: trig };
        if (f.classe) out.classe = f.classe;
        for (const key of ["requisitos", "sala_exclusiva"]) if (f[key]) out[key] = JSON.parse(JSON.stringify(f[key]));
        if (f.requisito) out.requisito = JSON.parse(JSON.stringify(f.requisito));
        if (Array.isArray(f.continua_sem) && f.continua_sem.length)
          out.continua_sem = f.continua_sem.filter(id => typeof id === "string" && id.trim());
        if (Array.isArray(f.continua_sem_ativas) && f.continua_sem_ativas.length)
          out.continua_sem_ativas = f.continua_sem_ativas.filter(id => typeof id === "string" && id.trim());
        if (f.ordem != null) out.ordem = f.ordem;
        if (f.tarefa && f.tarefa.tipo) out.tarefa = {
          ...JSON.parse(JSON.stringify(f.tarefa)),
          tipo: f.tarefa.tipo,
          ...(f.tarefa.alvo != null && f.tarefa.alvo !== "" ? { alvo: f.tarefa.alvo } : {}),
          vezes: Math.max(1, parseInt(f.tarefa.vezes, 10) || 1),
          texto_curto: f.tarefa.texto_curto || "",
          ...(f.tarefa.alvo_id ? { alvo_id: f.tarefa.alvo_id } : {}),
          ...(f.tarefa.cura_efetiva ? { cura_efetiva: true } : {}),
          ...(f.tarefa.requer_veneno ? { requer_veneno: true } : {}),
          ...(f.tarefa.requer_sagrado ? { requer_sagrado: true } : {}),
        };
        const ef = {};
        for (const k of ["fome", "sede"])
          if (f.efeito && f.efeito[k] != null && f.efeito[k] !== "")
            ef[k] = Math.max(0, Math.min(100, parseInt(f.efeito[k], 10) || 0));
        if (Object.keys(ef).length) out.efeito = ef;
        const guia = EDITOR_GUIA.serializar(f.guia);
        if (guia) out.guia = guia;
        return out;
      }),
      master_reinforcements: S.masterReinforcements.map(r => ({ type: r.type, count: r.count })),
      ...(S.relogio && S.relogio.id ? { relogio: { id: S.relogio.id, limite: S.relogio.limite, ...(S.relogio.fato_ao_passar ? { fato_ao_passar: S.relogio.fato_ao_passar } : {}),
        avisos: S.relogio.avisos.filter(a => a.texto && a.texto.trim()).map(a => ({ em: a.em, texto: a.texto.trim() })) } } : {}),
      expected_party: { heroes: S.expectedParty.heroes, level: S.expectedParty.level },
      ...EDITOR_TESOURO.campo(S.tesouro),
      ...EDITOR_ARMADILHAS.campo(S.armadilhas),
      ...(S.prisoners.length > 1 ? { prisoners: S.prisoners.map(refemSerializar) }
        : { prisoner: S.prisoners.length ? refemSerializar(S.prisoners[0]) : null }),
      materiais: { ...S.materiais },
      pontes: [
        ...S.pontes.map(p => ({ id: p.id, inicio: p.inicio.slice(), fim: p.fim.slice(), largura: p.largura | 0, altura: bridgeAltura(p), material: p.material === "pedra_rustica" ? "pedra_rustica" : "madeira" })),
        ...S.decorations.filter(d => d.type === "grade_esgoto" && !gradeEsgotoPonteLegada(d)).map(d => ({
          id: `cobertura_${d.id}`, tipo: "grade_esgoto", decor_id: d.id,
          inicio: d.pos.slice(), fim: [d.pos[0] + Math.max(0, decorBaseSize(d)[0] - 1), d.pos[1]], largura: 1,
          ...(decorBaseSize(d)[1] > decorBaseSize(d)[0]
            ? { fim: [d.pos[0], d.pos[1] + decorBaseSize(d)[1] - 1] } : {}),
          altura: gradeEsgotoAltura(d.pos, decorBaseSize(d)), material: "pedra_rustica",
          tiles: decorTiles(d).map(p => p.slice()),
        })),
      ],
      elevacoes: Object.fromEntries(Object.entries(S.elevacoes)
        .filter(([key, value]) => value && Number.isInteger(value))
        .map(([key, value]) => [key, Math.max(ELEVACAO_MIN, Math.min(ELEVACAO_MAX, value))])),
      alturas_parede: Object.fromEntries(Object.entries(S.alturasParede)
        .filter(([key, value]) => Number.isInteger(value))
        .map(([key, value]) => [key, Math.max(0, Math.min(ELEVACAO_MAX, value))])),
      transicao_altura: S.transicaoAltura === "declive" ? "declive" : "rampa",
      objectives: {
        primary: { ...objSerializar(S.objectives.primary),
                   ...(seFalharSerializar(S.objectives.primary.se_falhar) ? { se_falhar: seFalharSerializar(S.objectives.primary.se_falhar) } : {}) },
        secondary: S.objectives.secondary.map(objSerializar),
        ...(S.objectives.alternativo ? { alternativo: objSerializar(S.objectives.alternativo) } : {}),
        ...(S.objectives.steps?.length ? { steps: S.objectives.steps.map(step => ({
          id: String(step.id || ""), condition: { type: step.condition?.type || "" },
          text: { pt: String(step.text?.pt || "").trim(), en: String(step.text?.en || "").trim() },
        })) } : {}),
      },
    };
  }

  function reachableFloors(limit, start) {
    const origin = start || (S.entrance && [S.entrance.x, S.entrance.y]);
    if (!origin) return 0;
    const [x, y] = origin;
    if (S.tiles[y][x] === WALL && !bridgeAt(x, y)) return 0;
    const seen = new Set([x + "," + y]); const st = [[x, y]]; let n = 0;
    while (st.length) {
      const [cx, cy] = st.pop(); n++; if (n >= limit) return n;
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const nx = cx + dx, ny = cy + dy, k = nx + "," + ny;
        if (nx >= 0 && ny >= 0 && nx < S.grid.w && ny < S.grid.h && !seen.has(k)
            && (S.tiles[ny][nx] !== WALL || bridgeAt(nx, ny))) { seen.add(k); st.push([nx, ny]); }
      }
    }
    return n;
  }

  function validarEditor() {
    const e = [];
    const V = (slug, params) => t("ui.editor.masmorra.valid." + slug, params);
    const P = (p) => String(p);
    const types = new Set(CAT.monsters.map(m => m.type));
    const items = new Set(CAT.items.map(i => i.id));
    const traps = new Set(CAT.traps.map(tr => tr.tipo));
    const curses = new Set((CAT.curses || []).map(c => c.id));
    const venoms = new Set(CAT.venoms.map(v => v.id));
    const roomIds = new Set(S.rooms.map(r => r.id));
    const objectiveTypes = new Set(["kill_target", "kill_all", "reach_exit", "all_heroes_at_exit", "open_key_chest", "rescue_prisoner", "salas_obrigatorias"]);
    const stepIds = new Set();
    const steps = Array.isArray(S.objectives.steps) ? S.objectives.steps : [];
    for (const [i, step] of steps.entries()) {
      const sid = String(step?.id || "");
      if (!/^[a-z0-9_-]{1,48}$/.test(sid) || stepIds.has(sid)) e.push(V("etapa_id", { id: sid || i + 1 }));
      stepIds.add(sid);
      if (!objectiveTypes.has(step?.condition?.type)) e.push(V("etapa_condicao", { n: i + 1 }));
      if (!String(step?.text?.pt || "").trim() || !String(step?.text?.en || "").trim()) e.push(V("etapa_texto", { n: i + 1 }));
    }
    if (steps.length && steps[steps.length - 1]?.condition?.type !== S.objectives.primary.type)
      e.push(V("etapa_final", { tipo: S.objectives.primary.type }));
    const routeIds = new Set();
    for (const route of S.routes) {
      if (!/^[a-z0-9_-]{1,48}$/.test(route.id) || routeIds.has(route.id)) e.push(V("rota_id_invalido", { id: route.id }));
      routeIds.add(route.id);
      if (!String(route.name || "").trim() || route.name.length > 80) e.push(V("rota_nome_invalido", { id: route.id }));
      if (!["reaparecer", "persistir_derrotas"].includes(route.monster_policy)) e.push(V("rota_politica_invalida", { id: route.id }));
    }
    const isWall = (p) => !p || S.tiles[p[1]]?.[p[0]] === WALL || S.tiles[p[1]]?.[p[0]] === undefined;
    const routeExitIds = new Set(), routeExitCoords = new Set();
    for (const routeExit of S.routeExits) {
      const key = Array.isArray(routeExit.pos) ? routeExit.pos.join(",") : "";
      if (!/^[a-z0-9_-]{1,48}$/.test(routeExit.id) || routeExitIds.has(routeExit.id)) e.push(V("saida_rota_id_invalido", { id: routeExit.id }));
      routeExitIds.add(routeExit.id);
      if (!routeIds.has(routeExit.route_id)) e.push(V("saida_rota_referencia_invalida", { id: routeExit.id }));
      if (!String(routeExit.name || "").trim() || routeExit.name.length > 80) e.push(V("saida_rota_nome_invalido", { id: routeExit.id }));
      if (isWall(routeExit.pos) || S.tiles[routeExit.pos?.[1]]?.[routeExit.pos?.[0]] !== FLOOR) e.push(V("saida_rota_em_chao", { pos: P(routeExit.pos) }));
      if (routeExitCoords.has(key) || (S.exit && S.exit.x === routeExit.pos[0] && S.exit.y === routeExit.pos[1])
          || (S.entrance && S.entrance.x === routeExit.pos[0] && S.entrance.y === routeExit.pos[1])
          || S.heroSpawns.some(s => s.pos[0] === routeExit.pos[0] && s.pos[1] === routeExit.pos[1]))
        e.push(V("saida_rota_colisao", { pos: P(routeExit.pos) }));
      routeExitCoords.add(key);
    }
    const monsterSourceIds = new Set();
    const isAbyss = (p) => Array.isArray(p) && S.materiais[`${p[0]},${p[1]}`] === "ceu_abismo"
      && !bridgeAt(p[0], p[1]);
    const validateCarta = (it, rotulo) => {
      if (it?.id !== "carta" || !it.curse_mode) return;
      if (!["especifica", "aleatoria"].includes(it.curse_mode)) {
        e.push(V("carta_modo", { rotulo })); return;
      }
      if (it.curse_mode === "especifica" && !curses.has(it.curse_id))
        e.push(V("carta_maldicao", { rotulo }));
      if (it.curse_mode === "aleatoria" && !["leve", "media", "grave"].includes(it.curse_category || "leve"))
        e.push(V("carta_gravidade", { rotulo }));
    };
    if (S.startMode === "entrance") {
      if (!S.entrance) e.push(V("falta_entrada"));
      else if (S.tiles[S.entrance.y][S.entrance.x] !== FLOOR) e.push(V("entrada_em_chao"));
      else if (isAbyss([S.entrance.x, S.entrance.y])) e.push(V("entrada_abismo", { pos: P([S.entrance.x, S.entrance.y]) }));
    } else {
      if (!S.heroSpawns.length) e.push(V("falta_spawn"));
      const classes = new Set();
      for (const s of S.heroSpawns) {
        if (!HERO_SPAWN_META.some(h => h.id === s.class_id)) e.push(V("spawn_classe_invalida", { classe: s.class_id, pos: P(s.pos) }));
        if (classes.has(s.class_id)) e.push(V("spawn_classe_duplicada", { classe: s.class_id }));
        classes.add(s.class_id);
        if (isWall(s.pos)) e.push(V("spawn_em_parede", { pos: P(s.pos) }));
        if (isAbyss(s.pos)) e.push(V("spawn_abismo", { classe: s.class_id, pos: P(s.pos) }));
      }
    }
    if (S.rooms.length === 0) e.push(V("sem_sala"));
    if (S.startMode === "entrance" && !S.rooms.some(r => r.role === "entrance")) e.push(V("sem_sala_entrada"));
    for (const m of S.monsters) {
      if (!/^[a-z0-9_-]{1,48}$/.test(m.source_id || "") || monsterSourceIds.has(m.source_id)) e.push(V("monstro_source_id_invalido", { pos: P(m.pos) }));
      monsterSourceIds.add(m.source_id);
      if (m.route_id && !routeIds.has(m.route_id)) e.push(V("monstro_rota_invalida", { pos: P(m.pos), rota: m.route_id }));
      if (!types.has(m.type)) e.push(V("monstro_tipo_invalido", { tipo: m.type, pos: P(m.pos) }));
      if (isWall(m.pos)) e.push(V("monstro_em_parede", { pos: P(m.pos) }));
      const def = CAT.monsters.find(entry => entry.type === m.type);
      const alturaInicial = Number(m.altura ?? def?.altura_inicial ?? 0);
      const voaNoInicio = !!def?.voo && alturaInicial > 0;
      if (!voaNoInicio && monsterTiles(m).some(isAbyss))
        e.push(V("monstro_abismo", { tipo: m.type, pos: P(m.pos) }));
      if (m.room_id != null && !roomIds.has(m.room_id)) e.push(V("monstro_room_id", { pos: P(m.pos), room: m.room_id }));
    }
    for (const c of S.chests) {
      if (isWall(c.pos)) e.push(V("bau_em_parede", { pos: P(c.pos) }));
      for (const it of c.items) {
        if (!items.has(it.id)) e.push(V("item_invalido_bau", { id: it.id, pos: P(c.pos) }));
        validateCarta(it, V("carta_bau", { pos: P(c.pos) }));
      }
    }
    for (const trap of S.traps) {
      const tp = { tipo: trap.tipo, pos: P(trap.pos) };
      if (!traps.has(trap.tipo)) e.push(V("armadilha_tipo_invalido", tp));
      if (trap.permanente != null && typeof trap.permanente !== "boolean") e.push(V("armadilha_permanente_invalido", tp));
      if (trap.tipo === "chao_illusorio" && trap.permanente) e.push(V("chao_permanente", { pos: P(trap.pos) }));
      if (CAT.traps.find(c => c.tipo === trap.tipo)?.apenas_objeto) e.push(V("armadilha_so_objeto", tp));
      if (trap.tipo === "chao_illusorio") {
        const ponte = bridgeAt(trap.pos?.[0], trap.pos?.[1]);
        if (!ponte) e.push(V("chao_sem_ponte", { pos: P(trap.pos) }));
        else if (ponte.id !== trap.ponte_id) e.push(V("chao_ponte_diferente", { pos: P(trap.pos) }));
        if (S.tiles[trap.pos?.[1]]?.[trap.pos?.[0]] !== FLOOR) e.push(V("chao_sem_piso", { pos: P(trap.pos) }));
        if (ponte && elevationAt(trap.pos[0], trap.pos[1]) >= bridgeAltura(ponte))
          e.push(V("chao_sem_queda", { pos: P(trap.pos) }));
      } else if (isWall(trap.pos)) e.push(V("armadilha_em_parede", { pos: P(trap.pos) }));
      if (trap.dificuldade != null && (!Number.isInteger(trap.dificuldade) || trap.dificuldade < 1 || trap.dificuldade > 40)) e.push(V("armadilha_cd", { ...tp, cd: trap.dificuldade }));
      if (trap.area != null && (!Number.isInteger(trap.area) || trap.area < 0 || trap.area > 40)) e.push(V("armadilha_area", tp));
      if (trap.duracao_sono != null && (trap.tipo !== "armadilha_sono" || !validTrapDamage(trap.duracao_sono))) e.push(V("armadilha_duracao", tp));
      if (trap.dano != null && !validTrapDamage(trap.dano)) e.push(V("armadilha_dano", { ...tp, dano: trap.dano }));
      if ((trap.tipo === "fosso_envenenado" || trap.tipo === "armadilha_dardos_envenenados") && !venoms.has(trap.veneno_id)) e.push(V("armadilha_veneno", tp));
      if (trap.tipo === "armadilha_teletransporte" && (!Array.isArray(trap.saida) || S.tiles[trap.saida[1]]?.[trap.saida[0]] !== FLOOR)) e.push(V("armadilha_tp_saida", { pos: P(trap.pos) }));
      if (trap.tipo === "armadilha_maldicao") {
        const mode = trap.curse_mode || "aleatoria";
        if (!["especifica", "aleatoria"].includes(mode)) e.push(V("maldicao_modo", { pos: P(trap.pos) }));
        if (mode === "especifica" && !curses.has(trap.curse_id)) e.push(V("maldicao_sem", { pos: P(trap.pos) }));
        if (mode === "aleatoria" && !["leve", "media", "grave"].includes(trap.curse_category || "leve")) e.push(V("maldicao_gravidade", { pos: P(trap.pos) }));
      }
    }
    for (const r of S.prisoners) if (isWall(r.pos)) e.push(V("prisioneiro_em_parede", { pos: P(r.pos) }));
    validarResgate(e, V);
    for (const r of S.rooms) for (const d of r.doors) if (S.tiles[d[1]]?.[d[0]] !== DOOR) e.push(V("porta_nao_door", { porta: P(d) }));
    if (S.startMode === "entrance") {
      if (reachableFloors(6) < 6) e.push(V("poucas_casas"));
    } else {
      for (const s of S.heroSpawns) if (reachableFloors(1, s.pos) < 1) e.push(V("spawn_inacessivel", { classe: s.class_id, pos: P(s.pos) }));
    }
    if (S.objectives.primary.type === "all_heroes_at_exit" && !S.exit)
      e.push(V("objetivo_saida"));
    const decTypes = new Set(CAT.decorations.map(d => d.type));
    const decOcc = new Set();
    const wallDecOcc = new Set();
    for (const d of S.decorations) {
      if (!decTypes.has(d.type)) { e.push(V("decor_tipo_invalido", { tipo: d.type, pos: P(d.pos) })); continue; }
      const decorCat = decorMeta(d.type);
      if (decorCat?.special === "plaque" && !String(d.texto || "").trim())
        e.push(V("placa_sem_mensagem", { id: d.id, pos: P(d.pos) }));
      if (decorCat?.special === "plaque" && String(d.texto || "").length > 600)
        e.push(V("placa_longa", { id: d.id, pos: P(d.pos) }));
      if (decorCat?.special === "sewer_hatch") {
        if (decorTiles(d).some(([x, y]) => S.materiais[`${x},${y}`] === "ceu_abismo"))
          e.push(V("grade_esgoto_abismo", { pos: P(d.pos) }));
        else if (!gradeEsgotoValida(d))
          e.push(V("grade_esgoto_sem_queda", { pos: P(d.pos) }));
      }
      if (isWallDecor(d)) {
        const [wx, wy] = d.pos;
        const validFace = wallFacesAt(wx, wy).some(face => sameFace(face, d.facing));
        if (S.tiles[wy]?.[wx] !== WALL) e.push(V("decor_parede_fora", { tipo: d.type, x: wx, y: wy }));
        else if (!validFace) e.push(V("decor_parede_face", { tipo: d.type, x: wx, y: wy }));
        const wallKey = `${wx},${wy}:${(d.facing || []).join(",")}`;
        if (wallDecOcc.has(wallKey)) e.push(V("decor_parede_sobrepostas", { x: wx, y: wy }));
        wallDecOcc.add(wallKey);
        if (d.loot) for (const it of d.loot.items) {
          if (!items.has(it.id)) e.push(V("loot_item_invalido", { id: it.id, pos: P(d.pos) }));
          validateCarta(it, V("carta_decor", { pos: P(d.pos) }));
        }
        continue;
      }
      for (const [tx, ty] of decorTiles(d)) {
        if (tx < 0 || ty < 0 || tx >= S.grid.w || ty >= S.grid.h || S.tiles[ty]?.[tx] !== FLOOR)
          e.push(V("decor_fora_chao", { tipo: d.type, x: tx, y: ty }));
        const key = tx + "," + ty;
        if (decOcc.has(key)) e.push(V("decor_sobrepostas", { x: tx, y: ty }));
        decOcc.add(key);
      }
      if (d.loot) for (const it of d.loot.items) {
        if (!items.has(it.id)) e.push(V("loot_item_invalido", { id: it.id, pos: P(d.pos) }));
        validateCarta(it, V("carta_decor", { pos: P(d.pos) }));
      }
      if (d.chest_trap_monster_type && !types.has(d.chest_trap_monster_type)) e.push(V("bau_armadilha_monstro", { pos: P(d.pos) }));
      if (d.chest_trap_permanente != null && typeof d.chest_trap_permanente !== "boolean") e.push(V("bau_permanente_invalido", { pos: P(d.pos) }));
      if (d.chest_trap_permanente && !d.chest_trap_monster_type) e.push(V("bau_permanente_sem_monstro", { pos: P(d.pos) }));
      if (d.trap) {
        const dp = { tipo: d.trap.tipo, pos: P(d.pos) };
        if (!traps.has(d.trap.tipo)) e.push(V("decor_trap_invalida", { pos: P(d.pos) }));
        if (d.trap.permanente != null && typeof d.trap.permanente !== "boolean") e.push(V("decor_trap_permanente_invalido", dp));
        if (d.trap.tipo === "chao_illusorio" && d.trap.permanente) e.push(V("decor_chao_permanente", { pos: P(d.pos) }));
        if (d.trap.dificuldade != null && (!Number.isInteger(d.trap.dificuldade) || d.trap.dificuldade < 1 || d.trap.dificuldade > 40)) e.push(V("decor_trap_cd", dp));
        if (d.trap.area != null && (!Number.isInteger(d.trap.area) || d.trap.area < 0 || d.trap.area > 40)) e.push(V("decor_trap_area", dp));
        if (d.trap.duracao_sono != null && (d.trap.tipo !== "armadilha_sono" || !validTrapDamage(d.trap.duracao_sono))) e.push(V("decor_trap_duracao", dp));
        if (d.trap.dano != null && !validTrapDamage(d.trap.dano)) e.push(V("decor_trap_dano", dp));
        if (["fosso_envenenado", "armadilha_dardos_envenenados"].includes(d.trap.tipo) && !venoms.has(d.trap.veneno_id)) e.push(V("decor_trap_veneno", dp));
        if (d.trap.tipo === "armadilha_teletransporte" && (!Array.isArray(d.trap.saida) || S.tiles[d.trap.saida[1]]?.[d.trap.saida[0]] !== FLOOR)) e.push(V("decor_trap_tp_saida", { pos: P(d.pos) }));
        if (d.trap.tipo === "armadilha_maldicao") {
          const mode = d.trap.curse_mode || "aleatoria";
          if (!["especifica", "aleatoria"].includes(mode)) e.push(V("decor_maldicao_modo", { pos: P(d.pos) }));
          if (mode === "especifica" && !curses.has(d.trap.curse_id)) e.push(V("decor_maldicao_sem", { pos: P(d.pos) }));
          if (mode === "aleatoria" && !["leve", "media", "grave"].includes(d.trap.curse_category || "leve")) e.push(V("decor_maldicao_gravidade", { pos: P(d.pos) }));
        }
      }
    }
    for (const [key, style] of Object.entries(S.doorStyles || {})) {
      const pos = key.split(",").map(Number);
      if (pos.length !== 2 || !Number.isInteger(pos[0]) || !Number.isInteger(pos[1])
          || S.tiles[pos[1]]?.[pos[0]] !== DOOR || style !== "portao_levadico")
        e.push(V("porta_estilo_invalido", { chave: key }));
    }
    const portcullisMembers = new Set();
    for (const [anchor, cells] of Object.entries(S.portcullisGroups || {})) {
      const parsedAnchor = anchor.split(",").map(Number);
      const valid = /^\d+,\d+$/.test(anchor) && Array.isArray(cells) && cells.length > 1
        && cells.every(p => Array.isArray(p) && p.length === 2 && Number.isInteger(p[0]) && Number.isInteger(p[1]))
        && doorKey(...cells[0]) === anchor && S.doorStyles[anchor] === "portao_levadico"
        && validPortcullisSpan(cells)
        && cells.every(([x, y]) => {
          const key = doorKey(x, y);
          if (portcullisMembers.has(key)) return false;
          portcullisMembers.add(key); return true;
        });
      if (!valid || parsedAnchor.length !== 2) e.push(V("porta_estilo_invalido", { chave: anchor }));
    }
    const decorIds = new Set(S.decorations.map(d => d.id));
    for (const [key, c] of Object.entries(S.doorConditions || {})) {
      const pos = key.split(",").map(Number);
      if (pos.length !== 2 || !Number.isInteger(pos[0]) || !Number.isInteger(pos[1]) || S.tiles[pos[1]]?.[pos[0]] !== DOOR) {
        e.push(V("porta_cond_invalida", { chave: key })); continue;
      }
      if (!c || !["item", "decor", "licao", "requirement", "gas"].includes(c.type)) { e.push(V("porta_cond_tipo", { chave: key })); continue; }
      if (c.type === "item" && !items.has(c.item_id)) e.push(V("porta_item_chave", { chave: key, id: c.item_id }));
      if (c.type === "licao" && !S.falas.some(f => f.id === c.licao_id && f.tarefa && f.tarefa.tipo))
        e.push(V("porta_licao", { chave: key }));
      if (c.type === "decor") {
        if (!Array.isArray(c.key_decor_ids) || !c.key_decor_ids.length || c.key_decor_ids.some(id => !decorIds.has(id)))
          e.push(V("porta_sem_chaves", { chave: key }));
        if (Array.isArray(c.key_decor_ids) && new Set(c.key_decor_ids).size !== c.key_decor_ids.length)
          e.push(V("porta_chave_repetida", { chave: key }));
        if (!["any", "all"].includes(c.keys_mode || "any")) e.push(V("porta_modo_chaves", { chave: key }));
        if (Array.isArray(c.key_decor_ids)) for (const id of c.key_decor_ids) {
          const d = S.decorations.find(x => x.id === id);
          if (d && !d.key_objective) e.push(V("porta_objeto_nao_chave", { id, pos: P(d.pos), chave: key }));
        }
      }
    }
    const passageIds = new Set();
    for (const p of S.secretPassages) {
      if (!p.id || passageIds.has(p.id)) e.push(V("passagem_id"));
      passageIds.add(p.id);
      if (!p.pos || S.tiles[p.pos[1]]?.[p.pos[0]] !== WALL) e.push(V("passagem_parede", { id: p.id, pos: P(p.pos) }));
      if (p.wall_material != null && !WALL_MATERIAL_IDS.has(p.wall_material)) e.push(V("passagem_textura", { pos: P(p.pos) }));
      if (!Array.isArray(p.key_decor_ids) || p.key_decor_ids.some(id => !decorIds.has(id))) e.push(V("passagem_chave_invalida", { pos: P(p.pos) }));
      if (p.type === "mechanism" && !p.key_decor_ids.length) e.push(V("passagem_sem_chave", { pos: P(p.pos) }));
    }
    const ordensLicao = new Set();
    for (const f of S.falas) {
      if (isWall(f.pos)) e.push(V("fala_em_parede", { pos: P(f.pos) }));
      if (!(f.texto || "").trim()) e.push(V("fala_sem_texto", { pos: P(f.pos) }));
      const tipo = (f.trigger || {}).tipo;
      if (!["proximidade", "sala", "manual"].includes(tipo)) e.push(V("fala_gatilho", { pos: P(f.pos), tipo }));
      const ehLicao = !!(f.classe || f.tarefa || f.efeito || f.ordem != null);
      if (!ehLicao) continue;
      if (tipo === "manual") e.push(V("licao_manual", { id: f.id, pos: P(f.pos) }));
      if (f.classe && !HERO_SPAWN_META.some(h => h.id === f.classe)) e.push(V("licao_classe", { id: f.id, pos: P(f.pos), classe: f.classe }));
      if (f.ordem != null) {
        const chave = `${f.classe || ""}#${f.ordem}`;
        if (ordensLicao.has(chave)) e.push(V("licao_ordem_duplicada", { ordem: f.ordem, classe: f.classe || V("todas_classes") }));
        ordensLicao.add(chave);
      }
      if (f.tarefa) {
        if (!LICAO_VERBOS.some(o => o.v === f.tarefa.tipo)) e.push(V("licao_tarefa", { id: f.id, pos: P(f.pos), tipo: f.tarefa.tipo }));
        if (!(f.tarefa.texto_curto || "").trim()) e.push(V("licao_sem_texto_curto", { id: f.id, pos: P(f.pos) }));
        if (LICAO_VERBOS_CASA.has(f.tarefa.tipo) && f.tarefa.alvo && !Array.isArray(f.tarefa.alvo)) e.push(V("licao_alvo", { id: f.id }));
      }
      for (const er of EDITOR_GUIA.validar(f.guia)) e.push(V(er.codigo, { id: f.id, ...er.params }));
    }
    const matIds = new Set(MAT.map(m => m.id));
    for (const [key, mid] of Object.entries(S.materiais)) {
      if (!matIds.has(mid)) { e.push(V("material_invalido", { id: mid })); continue; }
      const p = key.split(",").map(Number);
      const tile = S.tiles[p[1]]?.[p[0]];
      const cat = matMeta(mid).categoria;
      if (cat === "parede" && tile !== WALL) e.push(V("material_parede_fora", { id: mid, chave: key }));
      if (cat === "piso" && !(tile === FLOOR || tile === DOOR)) e.push(V("material_piso_fora", { id: mid, chave: key }));
    }
    const profundo = new Set(Object.entries(S.materiais)
      .filter(([, mid]) => mid === "rodamoinho_profundo")
      .map(([key]) => key));
    if (profundo.size && ![...profundo].some(key => {
      const [x, y] = key.split(",").map(Number);
      return profundo.has(`${x + 1},${y}`)
        && profundo.has(`${x},${y + 1}`)
        && profundo.has(`${x + 1},${y + 1}`);
    })) e.push(V("rodamoinho_2x2"));
    const bridgeIds = new Set(), bridgeOccupied = new Set();
    for (const bridge of S.pontes) {
      if (!bridge || !bridge.id || bridgeIds.has(bridge.id)) { e.push(V("ponte_id")); continue; }
      bridgeIds.add(bridge.id);
      const tiles = bridgeTilesOf(bridge);
      if (!tiles.length) { e.push(V("ponte_reta", { id: bridge.id })); continue; }
      const bp = { id: bridge.id, inicio: P(bridge.inicio), fim: P(bridge.fim) };
      if (tiles.some(([x, y]) => x < 0 || y < 0 || x >= S.grid.w || y >= S.grid.h)) e.push(V("ponte_fora", bp));
      if (![FLOOR, DOOR].includes(S.tiles[bridge.inicio?.[1]]?.[bridge.inicio?.[0]])
          || ![FLOOR, DOOR].includes(S.tiles[bridge.fim?.[1]]?.[bridge.fim?.[0]])) e.push(V("ponte_extremos", bp));
      if (elevationAt(bridge.inicio[0], bridge.inicio[1]) !== elevationAt(bridge.fim[0], bridge.fim[1])) e.push(V("ponte_alturas", bp));
      for (const [x, y] of tiles) {
        const key = `${x},${y}`;
        if (bridgeOccupied.has(key)) e.push(V("pontes_sobrepostas", { chave: key }));
        bridgeOccupied.add(key);
      }
    }
    for (const d of S.decorations.filter(decor => decor.type === "grade_esgoto")) {
      if (gradeEsgotoPonteLegada(d)) continue;
      for (const [x, y] of decorTiles(d)) {
        const key = `${x},${y}`;
        if (bridgeOccupied.has(key)) e.push(V("pontes_sobrepostas", { chave: key }));
      }
    }
    for (const [key, value] of Object.entries(S.elevacoes)) {
      const p = key.split(",").map(Number);
      if (p.length !== 2 || !Number.isInteger(p[0]) || !Number.isInteger(p[1])
          || p[0] < 0 || p[1] < 0 || p[0] >= S.grid.w || p[1] >= S.grid.h) {
        e.push(V("elevacao_fora", { chave: key })); continue;
      }
      if (![FLOOR, DOOR].includes(S.tiles[p[1]]?.[p[0]]))
        e.push(V("elevacao_nao_chao", { chave: key }));
      if (!Number.isInteger(value) || value < ELEVACAO_MIN || value > ELEVACAO_MAX)
        e.push(V("elevacao_invalida", { chave: key }));
    }
    for (const [key, value] of Object.entries(S.alturasParede)) {
      const p = key.split(",").map(Number);
      if (p.length !== 2 || !Number.isInteger(p[0]) || !Number.isInteger(p[1])
          || p[0] < 0 || p[1] < 0 || p[0] >= S.grid.w || p[1] >= S.grid.h) {
        e.push(V("altura_parede_fora", { chave: key })); continue;
      }
      if (S.tiles[p[1]]?.[p[0]] !== WALL)
        e.push(V("altura_parede_nao_parede", { chave: key }));
      if (!Number.isInteger(value) || value < 0 || value > ELEVACAO_MAX)
        e.push(V("altura_parede_invalida", { chave: key }));
    }
    if (!["rampa", "declive"].includes(S.transicaoAltura))
      e.push(V("transicao_invalida"));
    return { ok: e.length === 0, erros: e };
  }

  function updateStatus() {
    const v = validarEditor();
    const el = document.getElementById("status");
    if (v.ok) { el.className = "status-ok"; el.textContent = t("ui.editor.masmorra.status.valida"); }
    else { el.className = "status-err"; el.textContent = t("ui.editor.masmorra.status.problemas", { n: v.erros.length, lista: v.erros.slice(0, 4).join("; "), mais: v.erros.length > 4 ? " …" : "" }); }
    return v;
  }

  // ── Saídas de rota: marcador próprio e fala ao sair ───────────────────────
  function extrasDaSaida(e) {
    const extras = {};
    for (const campo of ["marcador", "fala"]) if (e && e[campo]) extras[campo] = String(e[campo]);
    return extras;
  }
  function serializarSaida(e) {
    return { id: e.id, name: e.name, pos: e.pos.slice(), route_id: e.route_id, ...extrasDaSaida(e) };
  }
  function gravarCampoSaida(ref, campo, valor) {
    const texto = String(valor || "").trim();
    if (texto) ref[campo] = texto; else delete ref[campo];
  }
  // A rota escolhida na barra; sem nenhuma, cria a primeira para o autor não ter de fazê-lo antes.
  function rotaDaSaida() {
    let rota = S.routes.find(r => r.id === S.routeExitRouteId) || S.routes[0];
    if (!rota) {
      const id = "rota_" + S.nextRouteId++;
      rota = { id, name: t("ui.editor.masmorra.rotas.nome_automatico", { n: S.routes.length + 1 }), monster_policy: "persistir_derrotas" };
      S.routes.push(rota);
    }
    S.routeExitRouteId = rota.id;
    return rota;
  }

  function loadJSON(obj) {
    portcullisSpanPick = false; portcullisSpanDrag = null; portcullisSpanMessage = ""; portcullisSpanSource = null;
    S.meta = { schema_version: 1, id: obj.id || "masmorra", name: obj.name || t("ui.editor.masmorra.salvar.nome_padrao"),
               ambiente: ["penumbra", "masmorra", "ar_livre", "bruma_tenebrosa"].includes(obj.ambiente) ? obj.ambiente : "masmorra",
               // Ausente = permitida: masmorras salvas antes deste campo não mudam de comportamento.
               saida_permitida: obj.saida_permitida !== false,
               marcador_entrada: obj.marcador_entrada === "poste" ? "poste" : "escada" };
    S.trainingMode = obj.tutorial_training === true;
    S.grid = { w: obj.grid.w, h: obj.grid.h };
    S.tiles = obj.tiles.map(row => row.slice());
    S.rooms = (obj.rooms || []).map(r => Object.assign({ id: r.id, x: r.x, y: r.y, w: r.w, h: r.h, role: r.role, locked: !!r.locked, doors: (r.doors || []).map(d => d.slice()) }, r.required ? { required: true, required_mode: r.required_mode === "visit" ? "visit" : "clear" } : {}));
    S.rooms.forEach((r, i) => { if (obj.rooms[i].allowed_class) r.allowed_class = obj.rooms[i].allowed_class; });
    S.doorConditions = {};
    for (const [key, c] of Object.entries(obj.door_conditions || {})) {
      if (!/^\d+,\d+$/.test(key) || !c || typeof c !== "object") continue;
      if (c.type === "item" && typeof c.item_id === "string") S.doorConditions[key] = { type: "item", item_id: c.item_id };
      else if (c.type === "licao" && typeof c.licao_id === "string") S.doorConditions[key] = { type: "licao", licao_id: c.licao_id };
      else if (c.type === "requirement" && c.requirement && typeof c.requirement === "object") S.doorConditions[key] = { type: "requirement", requirement: Object.assign({}, c.requirement) };
      else if (c.type === "gas" && typeof c.zona_id === "string") S.doorConditions[key] = { type: "gas", zona_id: c.zona_id };
      else if (c.type === "decor") S.doorConditions[key] = { type: "decor", key_decor_ids: Array.isArray(c.key_decor_ids) ? c.key_decor_ids.slice() : [], keys_mode: c.keys_mode === "all" ? "all" : "any" };
    }
    S.doorRotations = {};
    const loadDoorRotations = (source) => {
      if (!source || typeof source !== "object") return;
      for (const [key, value] of Object.entries(source)) {
        const n = Number(value);
        if (/^\d+,\d+$/.test(key) && Number.isFinite(n)) S.doorRotations[key] = ((Math.round(n) % 4) + 4) % 4;
      }
    };
    loadDoorRotations(obj.door_orientations);
    for (const r of (obj.rooms || [])) loadDoorRotations(r.door_orientations);
    S.doorStyles = {};
    for (const [key, style] of Object.entries(obj.door_styles || {})) {
      if (!/^\d+,\d+$/.test(key) || style !== "portao_levadico") continue;
      const [x, y] = key.split(",").map(Number);
      if (S.tiles[y]?.[x] === DOOR) S.doorStyles[key] = style;
    }
    S.portcullisGroups = {};
    for (const [anchor, cells] of Object.entries(obj.portcullis_groups || {})) {
      if (!/^\d+,\d+$/.test(anchor) || !Array.isArray(cells) || cells.length < 2
          || S.doorStyles[anchor] !== "portao_levadico") continue;
      const parsed = cells.filter(p => Array.isArray(p) && p.length === 2
        && Number.isInteger(p[0]) && Number.isInteger(p[1])).map(p => p.slice());
      const sorted = parsed.slice().sort((a, b) => a[1] - b[1] || a[0] - b[0]);
      const members = new Set(parsed.map(([x, y]) => doorKey(x, y)));
      const overlaps = Object.values(S.portcullisGroups).some(old => old.some(([x, y]) => members.has(doorKey(x, y))));
      const otherStyle = parsed.some(([x, y]) => doorKey(x, y) !== anchor && S.doorStyles[doorKey(x, y)]);
      if (parsed.length === cells.length && sorted.every((p, i) => p[0] === parsed[i][0] && p[1] === parsed[i][1])
          && !overlaps && !otherStyle && doorKey(...parsed[0]) === anchor && validPortcullisSpan(parsed))
        S.portcullisGroups[anchor] = parsed;
    }
    S.nextRoomId = S.rooms.reduce((m, r) => Math.max(m, r.id + 1), 0);
    S.startMode = obj.start_mode === "hero_spawns" || (!obj.entrance && Array.isArray(obj.hero_spawns) && obj.hero_spawns.length)
      ? "hero_spawns" : "entrance";
    S.entrance = obj.entrance || null;
    S.heroSpawns = (obj.hero_spawns || []).map(s => ({
      class_id: s.class_id, pos: Array.isArray(s.pos) ? s.pos.slice() : [0, 0], room_id: s.room_id ?? null,
    }));
    if (S.startMode === "hero_spawns") S.entrance = null;
    S.exit = obj.exit || null;
    S.routes = (obj.routes || []).map((r, i) => ({
      id: typeof r.id === "string" ? r.id : "rota_" + i,
      name: String(r.name || (t("ui.editor.masmorra.rotas.rota") + " " + (i + 1))).slice(0, 80),
      monster_policy: r.monster_policy === "reaparecer" ? "reaparecer" : "persistir_derrotas",
    }));
    S.nextRouteId = S.routes.reduce((n, r) => { const m = /^rota_(\d+)$/.exec(r.id); return m ? Math.max(n, Number(m[1]) + 1) : n; }, 0);
    const usedRouteExitIds = new Set(); let routeExitSeq = 0;
    S.routeExits = (obj.route_exits || []).map((e, i) => {
      let id = typeof e.id === "string" && e.id && !usedRouteExitIds.has(e.id) ? e.id : "route_exit_" + routeExitSeq++;
      while (usedRouteExitIds.has(id)) id = "route_exit_" + routeExitSeq++;
      usedRouteExitIds.add(id);
      return { id, name: String(e.name || (t("ui.editor.masmorra.painel.saida") + " " + (i + 1))).slice(0, 80), route_id: String(e.route_id || ""), pos: Array.isArray(e.pos) ? e.pos.slice() : [0, 0], ...extrasDaSaida(e) };
    });
    S.nextRouteExitId = S.routeExits.reduce((n, e) => { const m = /^route_exit_(\d+)$/.exec(e.id); return m ? Math.max(n, Number(m[1]) + 1) : n; }, routeExitSeq);
    S.routeExitRouteId = S.routes[0]?.id || "";
    S.prisoners = Array.isArray(obj.prisoners) ? obj.prisoners.filter(r => r && Array.isArray(r.pos)) : (obj.prisoner ? [obj.prisoner] : []);
    const loadedSourceIds = new Set(); let sourceSeq = 0;
    S.monsters = (obj.monsters || []).map(m => {
      let sourceId = typeof m.source_id === "string" && m.source_id && !loadedSourceIds.has(m.source_id) ? m.source_id : "mob_" + sourceSeq++;
      while (loadedSourceIds.has(sourceId)) sourceId = "mob_" + sourceSeq++;
      loadedSourceIds.add(sourceId);
      return ({
      source_id: sourceId, ...(typeof m.route_id === "string" && m.route_id ? { route_id: m.route_id } : {}),
      type: m.type, pos: m.pos.slice(), room_id: m.room_id ?? null, boss: !!m.boss, target: !!m.target,
      ...(m.hostility_override && typeof m.hostility_override === "object"
        ? { hostility_override: JSON.parse(JSON.stringify(m.hostility_override)) } : {}),
      ...(m.autonomous_hostility === true ? { autonomous_hostility: true } : {}),
      ...(Number.isInteger(m.hp) && m.hp > 0 ? { hp: m.hp } : {}),
      ...(m.fuga_chefe && m.fuga_chefe.fato && m.fuga_chefe.texto ? { fuga_chefe: { fato: String(m.fuga_chefe.fato), texto: String(m.fuga_chefe.texto) } } : {}),
      ...(Array.isArray(m.vscale) && m.vscale.length === 2 ? { vscale: [Number(m.vscale[0]), Number(m.vscale[1])] } : {}),
      ...(m.altura !== undefined ? { altura: altitudeClamp(m.altura, 2) } : {}),
      ...(m.altura_max !== undefined ? { altura_max: altitudeClamp(m.altura_max, 10) } : {}),
      ...(m.pode_alterar_altura !== undefined ? { pode_alterar_altura: !!m.pode_alterar_altura } : {}),
      ...(m.custo_mov_altura !== undefined ? { custo_mov_altura: Math.max(1, Math.min(10, Number(m.custo_mov_altura) | 0)) } : {}),
      ...(m.ignora_obstaculos_voo !== undefined ? { ignora_obstaculos_voo: !!m.ignora_obstaculos_voo } : {}),
      });
    });
    S.chests = (obj.chests || []).map(c => ({ pos: c.pos.slice(), gold: c.gold | 0, items: (c.items || []).map(exportLootItem), key_objective: !!c.key_objective,
      ...(c.trap ? { trap: { ...c.trap } } : {}) }));
    const rawTraps = obj.traps || [];
    const usedTrapIds = new Set();
    let loadNextTrapId = rawTraps.reduce((next, trap) => {
      const m = /^trap_(\d+)$/.exec((trap && trap.id) || "");
      return m ? Math.max(next, Number(m[1]) + 1) : next;
    }, 0);
    const uniqueLoadedTrapId = id => {
      if (typeof id === "string" && id && !usedTrapIds.has(id)) {
        usedTrapIds.add(id); return id;
      }
      while (usedTrapIds.has("trap_" + loadNextTrapId)) loadNextTrapId++;
      const generated = "trap_" + loadNextTrapId++;
      usedTrapIds.add(generated); return generated;
    };
    S.traps = rawTraps.map((trap, i) => {
      const o = { id: uniqueLoadedTrapId(trap.id || ("trap_" + i)), tipo: trap.tipo, pos: trap.pos.slice() };
      if (trap.tipo === "chao_illusorio" && trap.ponte_id) o.ponte_id = trap.ponte_id;
      if (trap.permanente === true && trap.tipo !== "chao_illusorio") o.permanente = true;
      if (trap.dificuldade != null) o.dificuldade = Number(trap.dificuldade) | 0;
      if (trap.area != null) o.area = Number(trap.area) | 0;
      if (trap.duracao_sono != null && validTrapDamage(trap.duracao_sono)) o.duracao_sono = String(trap.duracao_sono).replace(/\s/g, "");
      if (trap.dano != null && validTrapDamage(trap.dano)) o.dano = String(trap.dano).replace(/\s/g, "");
      if (trap.veneno_id) o.veneno_id = trap.veneno_id;
      if (trap.saida) o.saida = trap.saida.slice();
      if (trap.tipo === "armadilha_maldicao") {
        o.curse_mode = trap.curse_mode || "aleatoria";
        if (trap.curse_id) o.curse_id = trap.curse_id;
        if (trap.curse_category) o.curse_category = trap.curse_category;
      }
      if (trap.image) o.image = trap.image;
      return o;
    });
    S.nextTrapId = S.traps.reduce((next, trap) => {
      const m = /^trap_(\d+)$/.exec(trap.id || "");
      return m ? Math.max(next, Number(m[1]) + 1) : next;
    }, 0);
    // Mapas criados por versões anteriores podiam ter IDs repetidos após
    // apagar/colar objetos. Repara somente a identidade interna ao abrir —
    // posição, tipo e todas as configurações da decoração são preservados.
    const rawDecors = obj.decorations || [];
    const usedDecorIds = new Set();
    let loadNextDecorId = rawDecors.reduce((next, d) => {
      const m = /^decor_(\d+)$/.exec((d && d.id) || "");
      return m ? Math.max(next, Number(m[1]) + 1) : next;
    }, 0);
    const uniqueLoadedDecorId = (id) => {
      if (typeof id === "string" && id && !usedDecorIds.has(id)) {
        usedDecorIds.add(id); return id;
      }
      while (usedDecorIds.has("decor_" + loadNextDecorId)) loadNextDecorId++;
      const generated = "decor_" + loadNextDecorId++;
      usedDecorIds.add(generated); return generated;
    };
    S.decorations = rawDecors.map((d, i) => ({
      id: uniqueLoadedDecorId(d.id || ("decor_" + i)),
      type: d.type, pos: d.pos.slice(), facing: (d.facing || [0, 1]).slice(),
      loot: d.loot ? { gold: d.loot.gold | 0, items: (d.loot.items || []).map(exportLootItem) } : null,
      key_objective: !!d.key_objective,
      ...(d.loot && d.escondido === true ? { escondido: true, cd_busca: Number(d.cd_busca) | 0 || 13 } : {}),
      ...(typeof d.texto === "string" ? { texto: d.texto.slice(0, 600) } : {}),
      ...(d.chest_trap_monster_type ? { chest_trap_monster_type: d.chest_trap_monster_type } : {}),
      ...(d.chest_trap_permanente === true && d.chest_trap_monster_type ? { chest_trap_permanente: true } : {}),
      ...(Array.isArray(d.disable_trap_ids) ? { disable_trap_ids: d.disable_trap_ids.filter(id => typeof id === "string") } : {}),
      ...(d.trap?.tipo ? { trap: {
        tipo: d.trap.tipo,
        ...(d.trap.permanente === true && d.trap.tipo !== "chao_illusorio" ? { permanente: true } : {}),
        ...(d.trap.dificuldade != null ? { dificuldade: Number(d.trap.dificuldade) | 0 } : {}),
        ...(d.trap.area != null ? { area: Number(d.trap.area) | 0 } : {}),
        ...(d.trap.duracao_sono != null && validTrapDamage(d.trap.duracao_sono) ? { duracao_sono: String(d.trap.duracao_sono).replace(/\s/g, "") } : {}),
        ...(d.trap.dano != null && validTrapDamage(d.trap.dano) ? { dano: String(d.trap.dano).replace(/\s/g, "") } : {}),
        ...(d.trap.veneno_id ? { veneno_id: d.trap.veneno_id } : {}),
        ...(Array.isArray(d.trap.saida) ? { saida: d.trap.saida.slice() } : {}),
        ...(d.trap.tipo === "armadilha_maldicao" ? {
          curse_mode: d.trap.curse_mode || "aleatoria",
          ...(d.trap.curse_id ? { curse_id: d.trap.curse_id } : {}),
          ...(d.trap.curse_category ? { curse_category: d.trap.curse_category } : {}),
        } : {}),
      } } : {}),
      ...(d.charges !== undefined ? { charges: d.charges | 0 } : {}),
      ...(decorMeta(d.type)?.intervalo_rodadas != null
        ? { intervalo_rodadas: Math.max(1, Math.min(12,
            Number(d.intervalo_rodadas ?? decorMeta(d.type).intervalo_rodadas) | 0)) }
        : {}),
      // Decorações catalogadas de parede sempre recuperam sua arte padrão,
      // inclusive em arquivos antigos que ainda não guardavam `image`.
      ...((d.image || decorMeta(d.type)?.image) ? { image: d.image || decorMeta(d.type).image } : {}),
      ...(d.type === FLOOR_STONE_ROAD_TYPE && d.road_wide === true ? { road_wide: true } : {}),
      ...(Array.isArray(d.size) && d.size.length === 2 ? { size: [d.size[0] | 0, d.size[1] | 0] } : {}),
      ...(Array.isArray(d.vscale) && d.vscale.length === 2 ? { vscale: [Number(d.vscale[0]), Number(d.vscale[1])] } : {}),
      ...(Array.isArray(d.voffset) && d.voffset.length === 2 ? { voffset: [Number(d.voffset[0]), Number(d.voffset[1])] } : {}),
      ...(VISAO_NIVEIS.includes(d.visao) ? { visao: d.visao } : {}),
    }));
    // O maior sufixo existente, e não o tamanho da lista, define o próximo ID.
    // Depois de apagar ou colar em um mapa antigo, os dois valores podem divergir.
    S.nextDecorId = S.decorations.reduce((next, d) => {
      const m = /^decor_(\d+)$/.exec(d.id || "");
      return m ? Math.max(next, Number(m[1]) + 1) : next;
    }, 0);
    S.secretPassages = (obj.secret_passages || []).map((p, i) => ({
      id: p.id || ("passage_" + i),
      type: p.type === "illusion" ? "illusion" : "mechanism",
      pos: p.pos.slice(),
      ...(WALL_MATERIAL_IDS.has(p.wall_material) ? { wall_material: p.wall_material } : {}),
      key_decor_ids: (p.key_decor_ids || []).slice(),
      keys_mode: p.keys_mode === "all" ? "all" : "any",
      relogio_desconto: Math.max(0, parseInt(p.relogio_desconto, 10) || 0),
    }));
    S.nextPassageId = S.secretPassages.length;
    S.falas = (obj.falas || []).map((f, i) => {
      const tg = f.trigger || {};
      const tipo = ["proximidade", "sala", "manual"].includes(tg.tipo) ? tg.tipo : "proximidade";
      const trigger = { tipo };
      if (tipo === "proximidade") trigger.raio = Math.max(1, parseInt(tg.raio, 10) || 2);
      const tar = f.tarefa && f.tarefa.tipo ? {
        ...JSON.parse(JSON.stringify(f.tarefa)),
        tipo: f.tarefa.tipo,
        alvo: f.tarefa.alvo ?? null,
        ...Object.fromEntries(["alvo_id", "cura_efetiva", "requer_veneno", "requer_sagrado"].filter(k => f.tarefa[k]).map(k => [k, f.tarefa[k]])),
        vezes: Math.max(1, parseInt(f.tarefa.vezes, 10) || 1),
        texto_curto: f.tarefa.texto_curto || "",
      } : null;
      const speaker = f.falante || {};
      const falante = { nome: speaker.nome || "", emoji: speaker.emoji || "🧙" };
      for (const key of ["retrato", "cena"]) if (typeof speaker[key] === "string") falante[key] = speaker[key];
      return { id: f.id || ("fala_" + i), pos: f.pos.slice(), falante, texto: f.texto || "", trigger,
               classe: f.classe || null, ordem: f.ordem ?? null, tarefa: tar,
               continua_sem: Array.isArray(f.continua_sem) ? f.continua_sem.filter(id => typeof id === "string") : [],
               continua_sem_ativas: Array.isArray(f.continua_sem_ativas) ? f.continua_sem_ativas.filter(id => typeof id === "string") : [],
               requisitos: f.requisitos ? JSON.parse(JSON.stringify(f.requisitos)) : null, sala_exclusiva: !!f.sala_exclusiva,
               requisito: f.requisito ? JSON.parse(JSON.stringify(f.requisito)) : null,
               efeito: (f.efeito && typeof f.efeito === "object") ? { ...f.efeito } : null,
               guia: EDITOR_GUIA.carregar(f.guia) };
    });
    S.nextFalaId = S.falas.length;
    S.relogio = obj.relogio && typeof obj.relogio === "object" && obj.relogio.id ? {
      id: String(obj.relogio.id), limite: Math.max(1, parseInt(obj.relogio.limite, 10) || 1),
      fato_ao_passar: String(obj.relogio.fato_ao_passar || ""),
      avisos: (obj.relogio.avisos || []).map(a => ({ em: Math.max(1, parseInt(a.em, 10) || 1), texto: String(a.texto || "") })),
    } : null;
    S.masterReinforcements = (obj.master_reinforcements || [])
      .filter(r => r && r.type)
      .map(r => ({ type: r.type, count: Math.max(1, parseInt(r.count, 10) || 1) }));
    S.tesouro = EDITOR_TESOURO.normalizar(obj.tesouro);
    S.armadilhas = EDITOR_ARMADILHAS.normalizar(obj.armadilhas_sorteadas);
    S.expectedParty = (function (ep) {
      ep = ep || {};
      return { heroes: Math.max(1, Math.min(6, parseInt(ep.heroes, 10) || 4)),
               level:  Math.max(1, parseInt(ep.level, 10) || 1) };
    })(obj.expected_party);
    S.materiais = (obj.materiais && typeof obj.materiais === "object") ? { ...obj.materiais } : {};
    S.elevacoes = {};
    for (const [key, value] of Object.entries((obj.elevacoes && typeof obj.elevacoes === "object") ? obj.elevacoes : {})) {
      const p = key.split(",").map(Number), n = Number(value);
      if (p.length === 2 && p.every(Number.isInteger) && p[0] >= 0 && p[1] >= 0
          && p[0] < S.grid.w && p[1] < S.grid.h && [FLOOR, DOOR].includes(S.tiles[p[1]]?.[p[0]])
          && Number.isInteger(n) && n >= ELEVACAO_MIN && n <= ELEVACAO_MAX && n !== 0)
        S.elevacoes[key] = n;
    }
    S.alturasParede = {};
    for (const [key, value] of Object.entries((obj.alturas_parede && typeof obj.alturas_parede === "object") ? obj.alturas_parede : {})) {
      const p = key.split(",").map(Number), n = Number(value);
      if (p.length === 2 && p.every(Number.isInteger) && p[0] >= 0 && p[1] >= 0
          && p[0] < S.grid.w && p[1] < S.grid.h && S.tiles[p[1]]?.[p[0]] === WALL
          && Number.isInteger(n) && n >= 0 && n <= ELEVACAO_MAX)
        S.alturasParede[key] = n;
    }
    S.pontes = (Array.isArray(obj.pontes) ? obj.pontes : []).filter(p => p?.tipo !== "grade_esgoto").map((p, i) => {
      const inicio = Array.isArray(p.inicio || p.start) ? (p.inicio || p.start).slice(0, 2).map(Number) : [0, 0];
      const fim = Array.isArray(p.fim || p.end) ? (p.fim || p.end).slice(0, 2).map(Number) : inicio.slice();
      return { id: p.id || `ponte_${i}`, inicio, fim,
        largura: Math.max(1, Math.min(3, Number(p.largura ?? p.width ?? 1) | 0)),
        altura: Number.isInteger(Number(p.altura ?? p.height)) ? Number(p.altura ?? p.height) : elevationAt(inicio[0], inicio[1]),
        material: p.material === "pedra_rustica" ? "pedra_rustica" : "madeira" };
    });
    S.nextPonteId = S.pontes.reduce((next, p) => {
      const m = /^ponte_(\d+)$/.exec(p.id || "");
      return m ? Math.max(next, Number(m[1]) + 1) : next;
    }, S.pontes.length);
    S.transicaoAltura = obj.transicao_altura === "declive" ? "declive" : "rampa";
    S.objectives = obj.objectives || { primary: { type: "kill_all" }, secondary: [] };
    if (!S.objectives.primary) S.objectives.primary = { type: "kill_all" };
    if (!Array.isArray(S.objectives.secondary)) S.objectives.secondary = [];
    S.objectives.steps = Array.isArray(S.objectives.steps) ? S.objectives.steps.map((step, i) => ({
      id: typeof step?.id === "string" ? step.id : `etapa_${i + 1}`,
      condition: { type: step?.condition?.type || "" },
      text: { pt: typeof step?.text?.pt === "string" ? step.text.pt : "",
              en: typeof step?.text?.en === "string" ? step.text.en : "" },
    })) : [];
    normalizeObjective(S.objectives.primary, true);
    S.objectives.secondary.forEach(s => normalizeObjective(s, false));
    if (S.objectives.alternativo) normalizeObjective(S.objectives.alternativo, false);
    S.sel = null;
    document.getElementById("m-id").value = S.meta.id;
    document.getElementById("m-name").value = S.meta.name;
    document.getElementById("m-ambiente").value = S.meta.ambiente || "masmorra";
    document.getElementById("m-saida").checked = S.meta.saida_permitida !== false;
    document.getElementById("m-marcador").value = S.meta.marcador_entrada;
    document.getElementById("g-w").value = S.grid.w;
    document.getElementById("g-h").value = S.grid.h;
    render(); renderPanel();
  }

  function setSaveMsg(cls, msg) {
    const el = document.getElementById("status");
    if (el) { el.className = cls; el.textContent = msg; }
  }

  function baixarMasmorra(defn) {
    const blob = new Blob([JSON.stringify(defn, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob); a.download = S.meta.id + ".json";
    document.body.appendChild(a); a.click(); a.remove();
  }

  // Injeta/atualiza a masmorra no catálogo em memória para que a aba de campanha
  // a enxergue imediatamente (mutação in-place: editor_campaign.js guarda a mesma
  // referência do array). NÃO reatribuir window.EDITOR_DUNGEONS.
  function injetarNoCatalogo(entry) {
    const arr = window.EDITOR_DUNGEONS;
    if (!Array.isArray(arr) || !entry) return;
    const i = arr.findIndex(d => d.file === entry.file);
    if (i >= 0) arr[i] = entry; else arr.push(entry);
  }

  function save() {
    S.meta.id = document.getElementById("m-id").value.trim() || "masmorra";
    S.meta.name = document.getElementById("m-name").value.trim() || t("ui.editor.masmorra.salvar.nome_padrao");
    S.meta.ambiente = document.getElementById("m-ambiente").value || "masmorra";
    S.meta.saida_permitida = document.getElementById("m-saida").checked;
    S.meta.marcador_entrada = document.getElementById("m-marcador").value === "poste" ? "poste" : "escada";
    const v = updateStatus();
    if (!v.ok) { alert(t("ui.editor.masmorra.salvar.invalida", { lista: v.erros.join("\n- ") })); return; }
    const defn = buildJSON();
    if (window.EDITOR_SAVE && window.EDITOR_SAVE.saveDungeon) {
      setSaveMsg("status-ok", t("ui.editor.masmorra.salvar.salvando"));
      window.EDITOR_SAVE.saveDungeon(defn).then((res) => {
        injetarNoCatalogo(res.entry);
        setSaveMsg("status-ok", t("ui.editor.masmorra.salvar.salva", { arquivo: res.file }));
      }).catch((err) => {
        baixarMasmorra(defn);
        setSaveMsg("status-err", t("ui.editor.masmorra.salvar.offline", { erro: err.message }));
      });
    } else {
      baixarMasmorra(defn);
    }
  }

  document.getElementById("btn-save").onclick = save;
  document.getElementById("btn-test-dungeon").onclick = async () => {
    if (!window.EDITOR_SAVE || !window.EDITOR_SAVE.createTestDungeon) {
      alert(t("ui.editor.masmorra.salvar.teste_sem_servidor")); return;
    }
    const valid = updateStatus();
    if (!valid.ok) { alert(t("ui.editor.masmorra.salvar.teste_invalida", { lista: valid.erros.join("\n- ") })); return; }
    // Abre durante o gesto de clique; abrir só depois do await é bloqueado como
    // popup pela maioria dos navegadores.
    const abaTeste = window.open("about:blank", "_blank");
    const btn = document.getElementById("btn-test-dungeon"); btn.disabled = true; btn.textContent = t("ui.editor.topo.abrindo_teste");
    try {
      const test = await window.EDITOR_SAVE.createTestDungeon(buildJSON());
      // Mesmo motivo da prévia: em file:// o cliente não consegue baixar .glb
      // (XHR bloqueado) e todo monstro vira peão genérico.
      const query = "?teste_masmorra=" + encodeURIComponent(test.token);
      const destino = window.EDITOR_CLIENTE ? window.EDITOR_CLIENTE.url(query)
                                            : "../index.html" + query;
      if (abaTeste) abaTeste.location.href = destino;
      else window.location.assign(destino);
    } catch (err) {
      if (abaTeste) abaTeste.close();
      alert(t("ui.editor.masmorra.salvar.teste_falhou", { erro: err.message }));
    }
    finally { btn.disabled = false; btn.textContent = t("ui.editor.topo.testar_mestre"); }
  };
  document.getElementById("btn-load").onclick = () => document.getElementById("file-input").click();
  document.getElementById("file-input").onchange = (ev) => {
    const f = ev.target.files[0]; if (!f) return;
    const fr = new FileReader();
    fr.onload = () => { try { loadJSON(JSON.parse(fr.result)); } catch (e) { alert(t("ui.editor.masmorra.salvar.json_invalido", { erro: e.message })); } };
    fr.readAsText(f); ev.target.value = "";
  };
  document.getElementById("btn-resize").onclick = () => {
    const w = Math.max(1, Math.min(60, Number(document.getElementById("g-w").value) | 0));
    const h = Math.max(1, Math.min(60, Number(document.getElementById("g-h").value) | 0));
    const old = S.tiles, ow = S.grid.w, oh = S.grid.h;
    const oldElevacoes = { ...S.elevacoes };
    const oldAlturasParede = { ...S.alturasParede };
    const oldPontes = S.pontes.slice();
    initGrid(w, h);
    for (let y = 0; y < Math.min(h, oh); y++) for (let x = 0; x < Math.min(w, ow); x++) S.tiles[y][x] = old[y][x];
    for (const [key, value] of Object.entries(oldElevacoes)) {
      const [x, y] = key.split(",").map(Number);
      if (x >= 0 && y >= 0 && x < w && y < h && [FLOOR, DOOR].includes(S.tiles[y][x])) S.elevacoes[key] = value;
    }
    for (const [key, value] of Object.entries(oldAlturasParede)) {
      const [x, y] = key.split(",").map(Number);
      if (x >= 0 && y >= 0 && x < w && y < h && S.tiles[y][x] === WALL) S.alturasParede[key] = value;
    }
    S.pontes = oldPontes.filter(p => bridgeTilesOf(p).every(([x, y]) => x >= 0 && y >= 0 && x < w && y < h));
    render();
  };

  function setTab(tab, soRedesenhar) {
    window._abaAtualEditor = tab;   // trocarIdioma (editor_i18n.js) redesenha esta aba
    const dung = tab === "masmorra";
    const bestiary = tab === "bestiario";
    const monsterEditor = tab === "editor_monstros";
    const itemsEditor = tab === "editor_itens";
    const cityEditor = tab === "cidade";
    const worldEditor = tab === "mapa_mundi";
    const scenesEditor = tab === "cenas";
    const livroEditor = tab === "livro";
    document.getElementById("dungeon-controls").style.display = dung ? "" : "none";
    document.getElementById("toolbar").style.display = dung ? "" : "none";
    document.getElementById("workspace").style.display = dung ? "" : "none";
    document.getElementById("campaign-controls").style.display = tab === "campanha" ? "" : "none";
    document.getElementById("campaign-view").style.display = tab === "campanha" ? "" : "none";
    document.getElementById("bestiary-view").style.display = bestiary ? "" : "none";
    document.getElementById("monster-editor-view").style.display = monsterEditor ? "" : "none";
    document.getElementById("items-editor-view").style.display = itemsEditor ? "" : "none";
    document.getElementById("city-editor-view").style.display = cityEditor ? "" : "none";
    document.getElementById("world-editor-view").style.display = worldEditor ? "" : "none";
    document.getElementById("scenes-editor-view").style.display = scenesEditor ? "" : "none";
    document.getElementById("livro-editor-view").style.display = livroEditor ? "" : "none";
    document.getElementById("tab-masmorra").classList.toggle("active", dung);
    document.getElementById("tab-bestiario").classList.toggle("active", bestiary);
    document.getElementById("tab-editor-monstros").classList.toggle("active", monsterEditor);
    document.getElementById("tab-editor-itens").classList.toggle("active", itemsEditor);
    document.getElementById("tab-cidade").classList.toggle("active", cityEditor);
    document.getElementById("tab-mapa-mundi").classList.toggle("active", worldEditor);
    document.getElementById("tab-campanha").classList.toggle("active", tab === "campanha");
    document.getElementById("tab-cenas").classList.toggle("active", scenesEditor);
    document.getElementById("tab-livro").classList.toggle("active", livroEditor);
    if (dung) { if (soRedesenhar) buildToolbar(); render(); renderPanel(); }
    else if (bestiary && window.EDITOR_BESTIARY) window.EDITOR_BESTIARY.render();
    else if (monsterEditor && window.EDITOR_MONSTER_EDITOR) {
      // soRedesenhar (troca de idioma) NÃO pode descartar rascunho não
      // sincronizado: render() reconstrói o form via innerHTML a partir de
      // `draft`, então texto digitado e ainda não sincronizado sumiria. Um
      // sincronizar() com defeito não pode derrubar a troca de idioma —
      // isola o erro e segue para o render() mesmo assim.
      if (soRedesenhar && window.EDITOR_MONSTER_EDITOR.sincronizar) {
        try { window.EDITOR_MONSTER_EDITOR.sincronizar(); }
        catch (e) { console.error("[editor-idioma] sincronizar falhou:", e); }
      }
      window.EDITOR_MONSTER_EDITOR.render();
    }
    else if (itemsEditor && window.EDITOR_ITEMS_EDITOR) {
      if (soRedesenhar && window.EDITOR_ITEMS_EDITOR.sincronizar) {
        try { window.EDITOR_ITEMS_EDITOR.sincronizar(); }
        catch (e) { console.error("[editor-idioma] sincronizar falhou:", e); }
      }
      window.EDITOR_ITEMS_EDITOR.render();
    }
    else if (cityEditor && window.EDITOR_CITY) window.EDITOR_CITY.render();
    else if (worldEditor && window.EDITOR_WORLD) window.EDITOR_WORLD.render();
    else if (livroEditor && window.EDITOR_BOOK) window.EDITOR_BOOK.render();
    else if (tab === "campanha" && window.EDITOR_CAMPAIGN) window.EDITOR_CAMPAIGN.renderCampaign();
    else if (scenesEditor && window.EDITOR_SCENES) {
      if (soRedesenhar) window.EDITOR_SCENES.render();
      else window.EDITOR_SCENES.load();
    }
  }
  window.setTab = setTab;
  window._abaAtualEditor = window._abaAtualEditor || "masmorra";
  document.getElementById("tab-masmorra").onclick = () => setTab("masmorra");
  document.getElementById("tab-bestiario").onclick = () => setTab("bestiario");
  document.getElementById("tab-editor-monstros").onclick = () => setTab("editor_monstros");
  document.getElementById("tab-editor-itens").onclick = () => setTab("editor_itens");
  document.getElementById("tab-cidade").onclick = () => setTab("cidade");
  document.getElementById("tab-mapa-mundi").onclick = () => setTab("mapa_mundi");
  document.getElementById("tab-campanha").onclick = () => setTab("campanha");
  document.getElementById("tab-cenas").onclick = () => setTab("cenas");
  document.getElementById("tab-livro").onclick = () => setTab("livro");

  // Expor para verificação no console / tasks seguintes.
  window.EDITOR = { S, catalog: CAT, itensTesouro: () => CAT.items, initGrid, render, renderPanel, buildToolbar, cellFromEvent, paintTile, placeEntity, eraseAt, deleteRoom, entityAt, doorLink, doorUnlink, validarEditor, buildJSON, loadJSON, save, updateStatus, WALL, FLOOR, DOOR, decorMeta, decorEffSize, decorTilesAt, decorTiles, bridgeTilesOf, placeBridge, rotateFacing, rotateDecorPending, doorRotationAt, rotateDoorAt, rotateDoorSelected, decorFits, placeDecor, decorBaseSize, decorEffSizeOf, decorWouldFit, tilesFor, dropValid, moveSelTo, copySelectedDecor, pasteDecorAt, duplicateDecorAdjacent, captureRegion, pasteRegion, removeRegion, moveRegion };

  initGrid(S.grid.w, S.grid.h);
  buildToolbar();
  render();
  renderPanel();
})();
