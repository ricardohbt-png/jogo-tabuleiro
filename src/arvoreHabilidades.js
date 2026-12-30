// Árvore de habilidades da Guilda — lógica pura (sem DOM): em que coluna cada
// especialização fica, em que linha (pela cadeia de pré-requisitos), o estado de
// cada uma e o caminho até ela. O game.js só desenha.
//
// Habilidade nova: acrescente o id na coluna certa abaixo
// (tools/test_arvore_habilidades.py cobra). Rótulos: ui.arvore.col.<coluna>.
(function (raiz) {
  'use strict';

  // base: a coluna começa numa habilidade que o herói já tem.
  const col = (id, ids, base) => ({ id, ids, base: !!base });

  const GERAIS = [
    col('folego', ['segundo_folego', 'segundo_folego_2']),
    col('alcateia', ['espirito_alcateia', 'espirito_alfa']),
    col('percepcao', ['sorrateiro']),
    col('arremesso', ['arremesso_rapido']),
    col('atirador', ['disparo_duplo']),
  ];

  // Aba Técnicas: colunas por tema. O Golpe Decisivo junta três caminhos, por
  // isso ocupa a coluna do meio entre duas sem título.
  const TECNICAS = [
    col('movimento', ['tecnica_pressa', 'tecnica_investida']),
    // Passo Fantasma e Investida são ramos irmãos de Pressa, lado a lado.
    col('mobilidade', ['tecnica_passo_fantasma']),
    col('defesa', ['tecnica_defesa_impecavel', 'tecnica_contra_ataque']),
    col('aliados', ['tecnica_ataque_coordenado', 'tecnica_oportunidade']),
    // Oportunidade reúne os ramos de coordenação e proteção do grupo.
    col('tatica', ['tecnica_tatica_defensiva']),
    col('mente', ['tecnica_resistencia_absoluta', 'tecnica_espirito_indomavel']),
    // Sorte abre o ramo de sobrevivência; Instinto segue abaixo dela.
    col('sobrevivencia', ['tecnica_sorte', 'tecnica_instinto_sobrevivencia', 'tecnica_ultimo_esforco']),
    { ...col('golpe_mira', ['tecnica_mira_perfeita', 'tecnica_sangue_frio']), semTitulo: true },
    col('golpe_tecnica', ['brutalidade', 'tecnica_golpe_decisivo']),
    // Ataque Giratório é um ramo irmão de Golpe Decisivo, ambos partem de Brutalidade.
    col('giro', ['tecnica_ataque_giratorio']),
    { ...col('golpe_pressao', ['tecnica_pressao_constante']), semTitulo: true },
    // Coloque os gritos ao fim para preservar Mira Perfeita e os ramos de golpe
    // na região inicial visível da grade. O Comandante continua ligado aos três.
    col('grito_guerra', ['tecnica_grito_guerra', 'tecnica_grito_comandante']),
    col('grito_vanguarda', ['tecnica_grito_vanguarda']),
    col('grito_furia', ['tecnica_grito_furia']),
  ];

  // Cadeias entre as técnicas exclusivas de classe; as demais ficam avulsas.
  const EXCLUSIVAS = [
    col('canalizacao', ['tec_ex_canalizacao_perfeita', 'tec_ex_magia_geminada', 'tec_ex_magia_acelerada']),
  ];

  const CLASSES = {
    warrior: [
      col('combate', ['guerreiro_combinar_2', 'guerreiro_mestre_combate']),
      col('mira', ['guerreiro_mira_3'], true),
      col('golpe', ['guerreiro_golpe_3', 'guerreiro_impeto_carrasco'], true),
    col('furia', ['guerreiro_furia_3', 'tecnica_redemoinho_morte'], true),
      col('calor', ['guerreiro_calor_batalha', 'guerreiro_calor_batalha_2']),
      col('sede', ['guerreiro_sede_batalha', 'guerreiro_sede_batalha_2']),
      col('triunfo', ['guerreiro_triunfo']),
    ],
    mage: [
      col('tecelagem', ['mago_tecelagem_2', 'mago_tecelagem_3']),
      col('fortalecer', ['mago_fortalecer_2', 'mago_fortalecer_3']),
      col('aprimorar', ['mago_aprimorar_2', 'mago_aprimorar_3']),
      col('estender', ['mago_estender_2', 'mago_estender_3']),
      col('banquete', ['mago_banquete_ossos']),
      col('pacto', ['mago_pacto_1', 'mago_pacto_2']),
      col('reviver', ['mago_reviver_2', 'mago_reviver_3', 'mago_reviver_4'], true),
      col('legiao', ['mago_legiao_1', 'mago_legiao_2']),
      col('dominio', ['mago_dominio_1', 'mago_dominio_2']),
      col('comandante', ['mago_comandante', 'mago_comandante_2', 'mago_comandante_3']),
    ],
    cleric: [
      col('cura', ['clerigo_cura_2', 'clerigo_cura_3', 'clerigo_graca_transbordante'], true),
      col('massa', ['clerigo_massa_2', 'clerigo_massa_3'], true),
      col('aura', ['clerigo_aura_sagrada', 'clerigo_aura_sagrada_2']),
      col('purificacao', ['clerigo_purif_2', 'clerigo_purif_3'], true),
      col('ressurreicao', ['clerigo_ressur_2', 'clerigo_ressur_3'], true),
      col('elementais', ['clerigo_elemental_2', 'clerigo_comunhao_elemental']),
    ],
    paladin: [
      col('imposicao', ['paladino_cura_maos_2', 'paladino_cura_maos_3'], true),
      col('bravura', ['paladino_toque_bravura']),
      col('golpe_sagrado', ['paladino_ataque_sagrado_2', 'paladino_ataque_sagrado_3'], true),
      col('juizo', ['paladino_juizo_solar']),
      col('luz', ['paladino_luz_2', 'paladino_luz_3', 'paladino_esplendor'], true),
      col('partilha', ['paladino_luz_partilhada', 'paladino_luz_partilhada_2']),
      col('protetor', ['paladino_defensor_2', 'paladino_defensor_3'], true),
      col('juramento', ['paladino_juramento_vinganca']),
      col('regeneracao', ['paladino_regen_2', 'paladino_regen_3'], true),
      col('devocao', ['paladino_aura_devocao']),
    ],
    rogue: [
      col('furtivo', ['ladino_furtivo_2', 'ladino_furtivo_3'], true),
      col('veneno', ['ladino_veneno_2', 'ladino_veneno_3', 'ladino_beijo_vibora'], true),
      col('embusteiro', ['ladino_embusteiro']),
      col('esconder', ['ladino_esconder_2', 'ladino_esconder_3'], true),
      col('sumico', ['ladino_golpe_sumico']),
      col('desarme', ['ladino_desarme_2', 'ladino_desarme_3'], true),
      col('armador', ['ladino_armador', 'ladino_armador_2']),
      col('presa', ['ladino_presa_marcada']),
    ],
    bard: [
      col('cancao_acerto', ['bardo_cancao_acerto']),
      col('cancao_dano', ['bardo_cancao_dano']),
      col('cancao_ca', ['bardo_cancao_ca']),
      col('cancao_movimento', ['bardo_cancao_movimento']),
      col('cancao_resistencia', ['bardo_cancao_resistencia']),
      col('suprema', ['bardo_cancao_suprema', 'bardo_balada_herois']),
      col('verso', ['bardo_verso_ferino']),
      col('provocacao', ['bardo_provocacao_2', 'bardo_provocacao_3', 'bardo_desafino'], true),
      col('coro', ['bardo_coro_escarnio']),
      col('lendas_supremas', ['bardo_lendas_supremas']),
    ],
  };

  // Em qual habilidade-base cada coluna se pendura no menu H.
  const HABILIDADE_DA_COLUNA = {
    mira: 'mira_certeira', golpe: 'golpe_devastador', furia: 'furia_berserker',
    fortalecer: 'fortalecer_magia', aprimorar: 'aprimorar_magia', estender: 'estender_magia',
    reviver: 'animar_mortos', legiao: 'animar_mortos', dominio: 'animar_mortos', pacto: 'animar_mortos',
    banquete: 'animar_mortos',
    cura: 'cura', massa: 'cura_area', aura: 'cura_area', purificacao: 'purificacao', ressurreicao: 'ressurreicao',
    imposicao: 'imposicao_maos', bravura: 'imposicao_maos', golpe_sagrado: 'golpe_sagrado',
    luz: 'guerreiro_luz', juizo: 'guerreiro_luz', protetor: 'protetor', partilha: 'protetor',
    juramento: 'protetor', regeneracao: 'regeneracao_divina', devocao: 'regeneracao_divina',
    furtivo: 'ataque_furtivo', veneno: 'veneno_rapido', esconder: 'esconder_sombras', sumico: 'esconder_sombras',
    desarme: 'desarmar_armadilha', armador: 'criar_armadilha', presa: 'criar_armadilha',
    embusteiro: 'criar_armadilha',
    cancao_acerto: 'cancao_heroica', cancao_dano: 'cancao_heroica', cancao_ca: 'cancao_heroica',
    cancao_movimento: 'cancao_heroica', cancao_resistencia: 'cancao_heroica', suprema: 'cancao_heroica',
    provocacao: 'provocacao', verso: 'provocacao', coro: 'provocacao',
    lendas_supremas: 'conhecimento_lendas',
  };

  // Habilidade-base → compras dela que o herói já tem, na ordem da cadeia.
  function familias(catalogo, classe, tem) {
    const por = indice(catalogo), mapa = new Map();
    // Colunas da própria habilidade antes das derivadas (desempate na mesma linha).
    const colunas = [...(CLASSES[classe] || [])].sort((a, b) => Number(b.base) - Number(a.base));
    for (const c of colunas) {
      const habilidade = HABILIDADE_DA_COLUNA[c.id];
      if (!habilidade) continue;
      for (const id of c.ids) {
        if (!por[id] || por[id].categoria !== 'especializacao' || !tem.includes(id)) continue;
        if (!mapa.has(habilidade)) mapa.set(habilidade, []);
        mapa.get(habilidade).push(por[id]);
      }
    }
    for (const lista of mapa.values()) lista.sort((a, b) => profundidade(por, a.id) - profundidade(por, b.id));
    return mapa;
  }

  // Compras avulsas, sem cadeia: ganham aba própria em vez de entrar na árvore.
  function colecao(item) {
    if (String(item.id).startsWith('lenda_')) return 'lendas';
    if (item.linha === 'ladino_armadilhas') return 'formulas';
    return null;
  }

  const requisitos = item => [item.requer, item.requer_tambem].flat().filter(Boolean);

  function indice(catalogo) {
    const por = {};
    for (const i of catalogo) por[i.id] = i;
    return por;
  }

  // Todos os requisitos (diretos e indiretos) e o próprio id, raízes primeiro.
  function cadeia(por, id, vistos = new Set(), saida = []) {
    if (vistos.has(id) || !por[id]) return saida;
    vistos.add(id);
    for (const r of requisitos(por[id])) cadeia(por, r, vistos, saida);
    saida.push(id);
    return saida;
  }

  function profundidade(por, id, vistos = new Set()) {
    if (vistos.has(id) || !por[id]) return 0;
    vistos.add(id);
    const d = 1 + Math.max(0, ...requisitos(por[id]).map(r => profundidade(por, r, vistos)));
    vistos.delete(id);
    return d;
  }

  // classe = null monta a árvore geral. Colunas de classe também podem receber
  // uma técnica declarada ali para continuar um ramo de especialização.
  function montar(catalogo, classe) {
    const por = indice(catalogo);
    const fontes = classe ? CLASSES[classe] || [] : GERAIS;
    const idsDeclarados = new Set(fontes.flatMap(c => c.ids));
    const daArvore = catalogo.filter(i => {
      if (colecao(i)) return false;
      if (i.categoria === 'especializacao') return classe ? i.classe === classe : !i.classe;
      // Algumas técnicas de classe podem continuar uma especialização na mesma árvore.
      return !!classe && i.categoria === 'tecnica' && i.classe === classe && idsDeclarados.has(i.id);
    });
    const ids = new Set(daArvore.map(i => i.id));
    const postos = new Set();
    const colunas = [];
    for (const c of fontes) {
      const nos = c.ids.filter(id => ids.has(id)).map(id => {
        postos.add(id);
        return { id, linha: profundidade(por, id) };
      });
      if (nos.length) colunas.push({ id: c.id, base: c.base, nos });
    }
    return { colunas, fora: daArvore.filter(i => !postos.has(i.id)) };
  }

  // Técnicas sem classe: as que têm cadeia vão para as colunas, o resto é avulso.
  function montarTecnicas(catalogo) {
    const por = indice(catalogo);
    const todas = catalogo.filter(i => !i.classe && i.categoria === 'tecnica');
    const ids = new Set(todas.map(i => i.id));
    const postos = new Set();
    const colunas = [];
    for (const c of TECNICAS) {
      const nos = c.ids.filter(id => ids.has(id)).map(id => {
        postos.add(id);
        return { id, linha: profundidade(por, id) };
      });
      if (nos.length) colunas.push({ id: c.id, semTitulo: c.semTitulo, nos });
    }
    const fora = todas.filter(i => !postos.has(i.id))
      .sort((a, b) => (a.recarga_rodadas || 0) - (b.recarga_rodadas || 0)
        || String(a.nome).localeCompare(String(b.nome)));
    return { colunas, fora };
  }

  function montarExclusivas(catalogo, classe) {
    const por = indice(catalogo);
    const todas = exclusivas(catalogo, classe);
    const ids = new Set(todas.map(i => i.id));
    const postos = new Set();
    const colunas = [];
    for (const c of EXCLUSIVAS) {
      const nos = c.ids.filter(id => ids.has(id)).map(id => {
        postos.add(id);
        return { id, linha: profundidade(por, id) };
      });
      if (nos.length) colunas.push({ id: c.id, nos });
    }
    return { colunas, fora: todas.filter(i => !postos.has(i.id)) };
  }

  // Técnicas da classe que não foram colocadas numa ramificação principal.
  function exclusivas(catalogo, classe) {
    const idsNaArvorePrincipal = new Set((CLASSES[classe] || []).flatMap(c => c.ids));
    return catalogo.filter(i => i.categoria === 'tecnica' && i.classe
      && [].concat(i.classe).includes(classe) && !idsNaArvorePrincipal.has(i.id))
      .sort((a, b) => (a.recarga_rodadas || 0) - (b.recarga_rodadas || 0) || String(a.nome).localeCompare(String(b.nome)));
  }

  function estado(item, tem, nivel) {
    if (tem.includes(item.id)) return 'comprada';
    if (requisitos(item).some(r => !tem.includes(r)) || (nivel || 1) < (item.nivel_min || 0)) return 'bloqueada';
    return 'disponivel';
  }

  // O que falta comprar para chegar ao item (ele incluído) e quanto custa.
  function caminho(por, id, tem) {
    const ids = cadeia(por, id).filter(x => !tem.includes(x));
    return { ids, total: ids.reduce((s, x) => s + (por[x].preco || 0), 0) };
  }

  const abre = (catalogo, id) => catalogo.filter(i => requisitos(i).includes(id));

  const api = { montar, montarExclusivas, montarTecnicas, TECNICAS, exclusivas, familias, habilidadeDaColuna: id => HABILIDADE_DA_COLUNA[id], estado, caminho, cadeia, abre, indice, requisitos, colecao, CLASSES, GERAIS };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else raiz.ArvoreHabilidades = api;
})(typeof window !== 'undefined' ? window : this);
