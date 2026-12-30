// EDITOR (tools/editor.html e tools/*.js) — rótulos, botões e mensagens do editor.
//
// Separado do interface.js porque o editor é outra aplicação, carregada por outra
// página. Mantido À MÃO, como o interface.js/erros.js. Convenção de chave:
// ui.editor.<aba>.<slug>; a moldura (topo, abas, rodapé) usa ui.editor.topo.*.
// O servidor também funde este arquivo (_load_lang lê todo src/lang/*.js).
//
// REGRAS: JSON estrito DENTRO do objeto (aspas duplas, sem vírgula sobrando,
// sem comentário lá dentro). Parâmetros {nome}, iguais nos dois idiomas.
window.LANG_EDITOR = {
  "ui.editor.masmorra.ferramenta.portao": {"pt":"portão", "en":"portcullis"},
  "ui.editor.masmorra.barra.portao_largura": {"pt":"Largura do portão em quadrados", "en":"Portcullis width in squares"},
  "ui.editor.masmorra.barra.portao_horizontal": {"pt":"Horizontal", "en":"Horizontal"},
  "ui.editor.masmorra.barra.portao_vertical": {"pt":"Vertical", "en":"Vertical"},
  "ui.editor.masmorra.barra.portao_colocacao_invalida": {"pt":"Não foi possível colocar o portão: confira os limites do mapa, portões existentes e condições ou salas diferentes no trecho.", "en":"Cannot place the portcullis: check map boundaries, existing gates, and differing rooms or conditions along the span."},
  "ui.editor.cinto.bolso": {"pt": "Bolso {n}", "en": "Pocket {n}"},
  "ui.editor.cinto.item": {"pt": "Item do bolso {n}", "en": "Pocket {n} item"},
  "ui.editor.cinto.quantidade": {"pt": "Quantidade do bolso {n}", "en": "Pocket {n} quantity"},
  "ui.editor.cinto.vazio": {"pt": "Vazio", "en": "Empty"},
  "ui.editor.masmorra.licao.escolher_direcao": {
    "en": "Choose a facing when ending the turn",
    "pt": "Escolher a direção ao encerrar o turno"
  },
  "ui.editor.masmorra.licao.desativar_armadilha": {
    "en": "Switch off a trap with a mechanism",
    "pt": "Desligar uma armadilha com um mecanismo"
  },
  "ui.editor.masmorra.licao.inspecionar_monstro": {
    "en": "Open an enemy's full sheet (right-click)",
    "pt": "Abrir a ficha completa de um inimigo (clique direito)"
  },
  "ui.editor.masmorra.licao.explodir_gas": {
    "en": "Set off the gas with fire",
    "pt": "Detonar o gás com fogo"
  },
  "ui.editor.masmorra.licao.incendiar_piche": {
    "en": "Set the pitch on fire",
    "pt": "Acender o piche"
  },
  "ui.editor.masmorra.licao.libertar_refem": {
    "en": "Free the hostage",
    "pt": "Libertar o refém"
  },
  "ui.editor.masmorra.licao.proteger": {
    "en": "Share damage with an ally",
    "pt": "Compartilhar dano com um aliado"
  },
  "ui.editor.masmorra.licao.regenerar": {
    "en": "Recover HP by regeneration",
    "pt": "Recuperar vida pela regeneração"
  },
  "ui.editor.masmorra.licao.ataque_extra": {
    "en": "Use an extra attack",
    "pt": "Usar o ataque extra"
  },
  "ui.editor.masmorra.licao.manter_cancao": {
    "en": "Maintain the song",
    "pt": "Manter a canção"
  },
  "ui.editor.masmorra.licao.encerrar_cancao": {
    "en": "Stop the song",
    "pt": "Encerrar a canção"
  },
  "ui.editor.masmorra.licao.guiar_refem": {
    "en": "Guide the hostage to a square",
    "pt": "Guiar o refém até uma casa"
  },
  "ui.editor.masmorra.licao.comandar_servo": {
    "en": "Command a servant",
    "pt": "Comandar um servo"
  },
  "ui.editor.masmorra.licao.configurar_atalho": {
    "en": "Assign an ability shortcut",
    "pt": "Configurar um atalho de habilidade"
  },
  "ui.editor.masmorra.painel.heroi_permitido": { "en": "Allowed hero", "pt": "Herói permitido" },
  "ui.editor.topo.titulo": {
    "en": "Dungeon Editor — Legends for Hire",
    "pt": "Editor de Masmorras — Legends for Hire"
  },
  "ui.editor.topo.idioma": {
    "en": "Language",
    "pt": "Idioma"
  },
  "ui.editor.topo.aba.masmorra": {
    "en": "Dungeon",
    "pt": "Masmorra"
  },
  "ui.editor.topo.aba.bestiario": {
    "en": "Bestiary",
    "pt": "Bestiário"
  },
  "ui.editor.topo.aba.editor_monstros": {
    "en": "Creature editor",
    "pt": "Editor de criaturas"
  },
  "ui.editor.topo.aba.editor_itens": {
    "en": "Item editor",
    "pt": "Editor de itens"
  },
  "ui.editor.topo.aba.cidade": {
    "en": "City",
    "pt": "Cidade"
  },
  "ui.editor.topo.aba.mapa_mundi": {
    "en": "World Map",
    "pt": "Mapa do Mundo"
  },
  "ui.editor.topo.aba.campanha": {
    "en": "Campaign",
    "pt": "Campanha"
  },
  "ui.editor.topo.aba.cenas": {
    "en": "Scenes",
    "pt": "Cenas"
  },
  "ui.editor.topo.frentes_modelos": {
    "en": "🧭 3D Fronts",
    "pt": "🧭 Frentes 3D"
  },
  "ui.editor.topo.frentes_modelos_dica": {
    "en": "Opens the tool that aligns the front of each 3D model with its movement",
    "pt": "Abre a ferramenta que alinha a frente de cada modelo 3D ao movimento"
  },
  "ui.editor.topo.nome": {
    "en": "name",
    "pt": "nome"
  },
  "ui.editor.topo.ambiente": {
    "en": "environment",
    "pt": "ambiente"
  },
  "ui.editor.topo.ambiente.masmorra": {
    "en": "Dungeon",
    "pt": "Masmorra"
  },
  "ui.editor.topo.ambiente.penumbra": {
    "en": "Dim (dark)",
    "pt": "Penumbra (escuro)"
  },
  "ui.editor.topo.ambiente.ar_livre": {
    "en": "Open air (bright)",
    "pt": "Ar livre (claro)"
  },
  "ui.editor.topo.ambiente.bruma_tenebrosa": {
    "en": "Haunted mist",
    "pt": "Bruma tenebrosa"
  },
  "ui.editor.topo.saida_escada": {
    "en": "🚪 exit by the stairs",
    "pt": "🚪 saída pela escada"
  },
  "ui.editor.topo.marcador": {
    "en": "entrance",
    "pt": "entrada"
  },
  "ui.editor.topo.marcador_dica": {
    "en": "How the dungeon entrance is marked on the ground (stairs, or a post for swamps and forests)",
    "pt": "Como a entrada da masmorra é marcada no chão (escada, ou poste para pântanos e florestas)"
  },
  "ui.editor.topo.marcador.escada": {
    "en": "Stairs",
    "pt": "Escada"
  },
  "ui.editor.topo.marcador.poste": {
    "en": "Post",
    "pt": "Poste"
  },
  "ui.editor.topo.saida_escada_dica": {
    "en": "If unchecked, heroes cannot leave the dungeon through the entrance stairs",
    "pt": "Se desmarcado, os heróis não podem deixar a masmorra pela escada de entrada"
  },
  "ui.editor.topo.aplicar_grid": {
    "en": "Apply grid",
    "pt": "Aplicar grid"
  },
  "ui.editor.topo.carregar": {
    "en": "Load",
    "pt": "Carregar"
  },
  "ui.editor.topo.salvar": {
    "en": "Save",
    "pt": "Salvar"
  },
  "ui.editor.topo.visualizar_3d": {
    "en": "◈ Preview in 3D",
    "pt": "◈ Visualizar em 3D"
  },
  "ui.editor.topo.visualizar_3d_dica": {
    "en": "Previews the current dungeon without saving",
    "pt": "Visualiza a masmorra atual sem salvar"
  },
  "ui.editor.topo.testar_mestre": {
    "en": "🧪 Test as Game Master",
    "pt": "🧪 Testar como Mestre"
  },
  "ui.editor.topo.abrindo_teste": {
    "en": "🧪 Opening test…",
    "pt": "🧪 Abrindo teste…"
  },
  "ui.editor.topo.testar_mestre_dica": {
    "en": "Opens a temporary session to test monsters and abilities",
    "pt": "Abre uma sessão temporária para testar monstros e habilidades"
  },
  "ui.editor.topo.painel_vazio": {
    "en": "Select a tool and draw.",
    "pt": "Selecione uma ferramenta e desenhe."
  },
  "ui.editor.topo.coordenadas_dica": {
    "en": "Square under the cursor: (x = column, y = row), counting from 0 at the top-left corner",
    "pt": "Casa sob o cursor: (x = coluna, y = linha), contando de 0 no canto superior esquerdo"
  },
  "ui.editor.masmorra.nome_padrao": {
    "en": "New Dungeon",
    "pt": "Nova Masmorra"
  },
  "ui.editor.masmorra.grupo.tiles": {
    "en": "tiles",
    "pt": "tiles"
  },
  "ui.editor.masmorra.grupo.entidades": {
    "en": "entities",
    "pt": "entidades"
  },
  "ui.editor.masmorra.grupo.acoes": {
    "en": "actions",
    "pt": "ações"
  },
  "ui.editor.masmorra.ferramenta.wall": {
    "en": "wall",
    "pt": "parede"
  },
  "ui.editor.masmorra.ferramenta.floor": {
    "en": "floor",
    "pt": "chão"
  },
  "ui.editor.masmorra.ferramenta.door": {
    "en": "door",
    "pt": "porta"
  },
  "ui.editor.masmorra.ferramenta.altura": {
    "en": "height",
    "pt": "altura"
  },
  "ui.editor.masmorra.ferramenta.ponte": {
    "en": "bridge",
    "pt": "ponte"
  },
  "ui.editor.masmorra.ferramenta.entrance": {
    "en": "entrance",
    "pt": "entrada"
  },
  "ui.editor.masmorra.ferramenta.hero_spawn": {
    "en": "hero start",
    "pt": "início herói"
  },
  "ui.editor.masmorra.ferramenta.exit": {
    "en": "exit",
    "pt": "saída"
  },
  "ui.editor.masmorra.ferramenta.route_exit": { "en": "route exit", "pt": "saída de rota" },
  "ui.editor.masmorra.rotas.adicionar": { "en": "+ Add route", "pt": "+ Nova rota" },
  "ui.editor.masmorra.rotas.nome_prompt": { "en": "Route name", "pt": "Nome da rota" },
  "ui.editor.masmorra.rotas.persistir": { "en": "Keep defeats", "pt": "Manter derrotas" },
  "ui.editor.masmorra.rotas.reaparecer": { "en": "Respawn on return", "pt": "Monstros reaparecem" },
  "ui.editor.masmorra.rotas.saida_titulo": { "en": "Route discovery exit", "pt": "Saída de descoberta" },
  "ui.editor.masmorra.rotas.nome_saida": { "en": "Exit name", "pt": "Nome da saída" },
  "ui.editor.masmorra.rotas.rota": { "en": "Route", "pt": "Rota" },
  "ui.editor.masmorra.rotas.pertence_rota": { "en": "Route group", "pt": "Grupo de rota" },
  "ui.editor.masmorra.rotas.sem_rota": { "en": "Not assigned", "pt": "Sem rota" },
  "ui.editor.masmorra.rotas.trava_externa": { "en": "External progress requirement", "pt": "Requisito externo de progresso" },
  "ui.editor.masmorra.rotas.trava_hint": { "en": "Every filled field must be satisfied before this door opens.", "pt": "Todos os campos preenchidos precisam ser cumpridos para abrir esta porta." },
  "ui.editor.masmorra.rotas.requisito_renome": { "en": "Minimum renown", "pt": "Renome mínimo" },
  "ui.editor.masmorra.rotas.requisito_nivel": { "en": "Minimum party level", "pt": "Nível mínimo do grupo" },
  "ui.editor.masmorra.rotas.requisito_item": { "en": "Key item", "pt": "Item-chave" },
  "ui.editor.masmorra.rotas.requisito_fato": { "en": "Known fact or conversation ID", "pt": "Fato ou ID de conversa conhecido" },
  "ui.editor.masmorra.rotas.requisito_aventura": { "en": "Completed adventure ID", "pt": "ID de aventura concluída" },
  "ui.editor.masmorra.valid.etapa_id": { "en": "Invalid or duplicate mission step ID: {id}", "pt": "ID de etapa inválido ou repetido: {id}" },
  "ui.editor.masmorra.valid.etapa_condicao": { "en": "Invalid condition in mission step {n}", "pt": "Condição inválida na etapa {n}" },
  "ui.editor.masmorra.valid.etapa_texto": { "en": "Mission step {n} needs Portuguese and English instructions", "pt": "A etapa {n} precisa de instruções em português e inglês" },
  "ui.editor.masmorra.valid.etapa_final": { "en": "The final mission step must match the primary objective ({tipo})", "pt": "A etapa final precisa corresponder ao objetivo principal ({tipo})" },
  "ui.editor.masmorra.valid.rota_nome_invalido": { "en": "Route name is empty or too long: {id}", "pt": "Nome vazio ou longo demais na rota: {id}" },
  "ui.editor.masmorra.valid.rota_politica_invalida": { "en": "Invalid return policy for route {id}", "pt": "Política de retorno inválida na rota {id}" },
  "ui.editor.masmorra.valid.saida_rota_id_invalido": { "en": "Invalid or duplicate route exit ID: {id}", "pt": "ID de saída de rota inválido ou repetido: {id}" },
  "ui.editor.masmorra.valid.saida_rota_referencia_invalida": { "en": "Route exit references a missing route: {id}", "pt": "Saída aponta para rota inexistente: {id}" },
  "ui.editor.masmorra.valid.saida_rota_nome_invalido": { "en": "Route exit name is empty or too long: {id}", "pt": "Nome vazio ou longo demais na saída: {id}" },
  "ui.editor.masmorra.valid.saida_rota_em_chao": { "en": "Route exit must be on floor at {pos}", "pt": "Saída de rota precisa estar no chão em {pos}" },
  "ui.editor.masmorra.valid.saida_rota_colisao": { "en": "Route exit overlaps another start/exit at {pos}", "pt": "Saída de rota sobrepõe outra entrada/saída em {pos}" },
  "ui.editor.masmorra.valid.monstro_source_id_invalido": { "en": "Monster source ID is missing or duplicated at {pos}", "pt": "ID de origem de monstro ausente ou repetido em {pos}" },
  "ui.editor.masmorra.valid.monstro_rota_invalida": { "en": "Monster references a missing route at {pos}", "pt": "Monstro aponta para rota inexistente em {pos}" },
  "ui.editor.masmorra.ferramenta.monster": {
    "en": "monster",
    "pt": "monstro"
  },
  "ui.editor.masmorra.ferramenta.chest": {
    "en": "chest",
    "pt": "baú"
  },
  "ui.editor.masmorra.ferramenta.trap": {
    "en": "trap",
    "pt": "armadilha"
  },
  "ui.editor.masmorra.ferramenta.prisoner": {
    "en": "prisoner",
    "pt": "prisioneiro"
  },
  "ui.editor.masmorra.ferramenta.decor": {
    "en": "decoration",
    "pt": "decoração"
  },
  "ui.editor.masmorra.ferramenta.secret_mechanism": {
    "en": "secret passage",
    "pt": "passagem secreta"
  },
  "ui.editor.masmorra.ferramenta.illusion_wall": {
    "en": "illusory wall",
    "pt": "parede ilusória"
  },
  "ui.editor.masmorra.ferramenta.fala": {
    "en": "NPC line",
    "pt": "fala NPC"
  },
  "ui.editor.masmorra.ferramenta.room": {
    "en": "room",
    "pt": "sala"
  },
  "ui.editor.masmorra.ferramenta.select": {
    "en": "select",
    "pt": "selecionar"
  },
  "ui.editor.masmorra.ferramenta.erase": {
    "en": "erase",
    "pt": "apagar"
  },
  "ui.editor.masmorra.loot.armas": {
    "en": "Weapons",
    "pt": "Armas"
  },
  "ui.editor.masmorra.loot.armaduras": {
    "en": "Armor",
    "pt": "Armaduras"
  },
  "ui.editor.masmorra.loot.escudos": {
    "en": "Shields",
    "pt": "Escudos"
  },
  "ui.editor.masmorra.loot.venenos": {
    "en": "Poisons",
    "pt": "Venenos"
  },
  "ui.editor.masmorra.loot.arremessaveis": {
    "en": "Throwables",
    "pt": "Arremessáveis"
  },
  "ui.editor.masmorra.loot.instrumentos": {
    "en": "Instruments",
    "pt": "Instrumentos"
  },
  "ui.editor.masmorra.loot.municoes": {
    "en": "Ammunition",
    "pt": "Munições"
  },
  "ui.editor.masmorra.loot.pocoes": {
    "en": "Potions and consumables",
    "pt": "Poções e consumíveis"
  },
  "ui.editor.masmorra.loot.aneis": {
    "en": "Rings and accessories",
    "pt": "Anéis e acessórios"
  },
  "ui.editor.masmorra.loot.outros": {
    "en": "Other",
    "pt": "Outros"
  },
  "ui.editor.masmorra.licao.mover_ate": {
    "en": "reach a square",
    "pt": "chegar a uma casa"
  },
  "ui.editor.masmorra.licao.abrir_porta": {
    "en": "open a door",
    "pt": "abrir uma porta"
  },
  "ui.editor.masmorra.licao.atacar": {
    "en": "land an attack",
    "pt": "acertar um ataque"
  },
  "ui.editor.masmorra.licao.matar": {
    "en": "defeat a monster",
    "pt": "derrotar um monstro"
  },
  "ui.editor.masmorra.licao.pegar_item": {
    "en": "pick up an item",
    "pt": "pegar um item"
  },
  "ui.editor.masmorra.licao.equipar": {
    "en": "equip an item",
    "pt": "equipar um item"
  },
  "ui.editor.masmorra.licao.encerrar_turno": {
    "en": "end the turn",
    "pt": "encerrar o turno"
  },
  "ui.editor.masmorra.licao.usar_item": {
    "en": "use an item (eat, drink, potion)",
    "pt": "usar um item (comer, beber, poção)"
  },
  "ui.editor.masmorra.licao.usar_magia": {
    "en": "cast a spell",
    "pt": "lançar uma magia"
  },
  "ui.editor.masmorra.licao.usar_habilidade": {
    "en": "use a class ability",
    "pt": "usar uma habilidade de classe"
  },
  "ui.editor.masmorra.licao.usar_tecnica": {
    "en": "use a Guild technique",
    "pt": "usar uma técnica da Guilda"
  },
  "ui.editor.masmorra.licao.usar_instrumento": {
    "en": "play the instrument (bard)",
    "pt": "tocar o instrumento (bardo)"
  },
  "ui.editor.masmorra.licao.arremessar_item": {
    "en": "throw an item (oil, bomb)",
    "pt": "arremessar um item (óleo, bomba)"
  },
  "ui.editor.masmorra.licao.desarmar_armadilha": {
    "en": "disarm a trap",
    "pt": "desarmar uma armadilha"
  },
  "ui.editor.masmorra.visao.livre": {
    "en": "clear — does not block vision",
    "pt": "livre — não bloqueia a visão"
  },
  "ui.editor.masmorra.visao.baixo": {
    "en": "low — see and shoot over it, half cover (+2 AC)",
    "pt": "baixo — vê e atira por cima, meia cobertura (+2 CA)"
  },
  "ui.editor.masmorra.visao.alto": {
    "en": "tall — blocks vision and shots, casts a shadow",
    "pt": "alto — bloqueia visão e tiro, projeta sombra"
  },
  "ui.editor.masmorra.maldicao.leve": {
    "en": "Mild",
    "pt": "Leve"
  },
  "ui.editor.masmorra.maldicao.media": {
    "en": "Moderate",
    "pt": "Média"
  },
  "ui.editor.masmorra.maldicao.grave": {
    "en": "Severe",
    "pt": "Grave"
  },
  "ui.editor.masmorra.barra.hint_heroi": {
    "en": "Click the map to place or move this hero.",
    "pt": "Clique no mapa para posicionar ou mover este herói."
  },
  "ui.editor.masmorra.barra.decor_chao": {
    "en": "Floor decorations",
    "pt": "Decorações de chão"
  },
  "ui.editor.masmorra.barra.decor_parede": {
    "en": "Wall decorations",
    "pt": "Decorações de parede"
  },
  "ui.editor.masmorra.barra.girar_90": {
    "en": "rotate 90° (R)",
    "pt": "girar 90° (R)"
  },
  "ui.editor.masmorra.barra.pincel_ativo": {
    "en": "🖌️ area brush active",
    "pt": "🖌️ pincel de área ativo"
  },
  "ui.editor.masmorra.barra.pincel_usar": {
    "en": "🖌️ use copy as brush",
    "pt": "🖌️ usar cópia como pincel"
  },
  "ui.editor.masmorra.barra.pincel_title": {
    "en": "With the brush active, drag on the map to fill the area with copies.",
    "pt": "Com o pincel ativo, arraste no mapa para preencher a área com cópias."
  },
  "ui.editor.masmorra.barra.arraste_preencher": {
    "en": "Drag to fill; invalid squares are ignored.",
    "pt": "Arraste para preencher; casas inválidas são ignoradas."
  },
  "ui.editor.masmorra.barra.grade_esgoto_arraste": {
    "en": "Drag from one corner and release to size the walkable grate.",
    "pt": "Arraste entre dois cantos e solte para definir o tamanho da grade pisável."
  },
  "ui.editor.masmorra.barra.porta_girar": {
    "en": "↻ door 90° (R)",
    "pt": "↻ porta 90° (R)"
  },
  "ui.editor.masmorra.barra.porta_girar_title": {
    "en": "Rotate the selected door's image",
    "pt": "Girar a imagem da porta selecionada"
  },
  "ui.editor.masmorra.barra.movimento_penalidade": {
    "en": " (−{n} movement)",
    "pt": " (−{n} movimento)"
  },
  "ui.editor.masmorra.barra.balde_on": {
    "en": "bucket: ON",
    "pt": "balde: ON"
  },
  "ui.editor.masmorra.barra.balde_off": {
    "en": "bucket: OFF",
    "pt": "balde: OFF"
  },
  "ui.editor.masmorra.barra.balde_title": {
    "en": "Fills the contiguous region of the same structure",
    "pt": "Preenche a região contígua de mesma estrutura"
  },
  "ui.editor.masmorra.barra.nivel.depressao": {
    "en": "depression",
    "pt": "depressão"
  },
  "ui.editor.masmorra.barra.nivel.nivelar": {
    "en": "level out",
    "pt": "nivelar"
  },
  "ui.editor.masmorra.barra.nivel.elevado": {
    "en": "raised",
    "pt": "elevado"
  },
  "ui.editor.masmorra.barra.nivel.muito_elevado": {
    "en": "very raised",
    "pt": "muito elevado"
  },
  "ui.editor.masmorra.barra.nivel_generico": {
    "en": "level {n}",
    "pt": "nível {n}"
  },
  "ui.editor.masmorra.barra.altura_parede_dica": {
    "en": "On a wall: 0 to +10 sets its height; −1 returns it to automatic (follows the highest floor around it)",
    "pt": "Em parede: 0 a +10 fixa a altura; −1 volta ao automático (acompanha o chão mais alto ao redor)"
  },
  "ui.editor.masmorra.barra.transicao_title": {
    "en": "Chooses the appearance of transitions between different levels",
    "pt": "Escolhe a aparência das transições entre níveis diferentes"
  },
  "ui.editor.masmorra.barra.transicao_rampa": {
    "en": "transition: ramp",
    "pt": "transição: rampa"
  },
  "ui.editor.masmorra.barra.transicao_declive": {
    "en": "transition: slope",
    "pt": "transição: declive"
  },
  "ui.editor.masmorra.barra.altura_hint": {
    "en": "Drag to select a rectangular area and release to apply the chosen level.",
    "pt": "Arraste para selecionar uma área retangular e solte para aplicar o nível escolhido."
  },
  "ui.editor.masmorra.barra.ponte_largura_singular": {
    "en": "width: {n} square",
    "pt": "largura: {n} quadrado"
  },
  "ui.editor.masmorra.barra.ponte_largura_plural": {
    "en": "width: {n} squares",
    "pt": "largura: {n} quadrados"
  },
  "ui.editor.masmorra.barra.ponte_material_madeira": {
    "en": "material: wood",
    "pt": "material: madeira"
  },
  "ui.editor.masmorra.barra.ponte_material_pedra": {
    "en": "material: rough stone",
    "pt": "material: pedra rústica"
  },
  "ui.editor.masmorra.barra.ponte_hint": {
    "en": "Drag between points of the same height; the bridge doesn't change the terrain below.",
    "pt": "Arraste entre pontos da mesma altura; a ponte não altera o terreno abaixo."
  },
  "ui.editor.masmorra.painel.nenhuma_posicao_inicial": {
    "en": "No starting position defined yet.",
    "pt": "Nenhuma posição inicial definida."
  },
  "ui.editor.masmorra.painel.titulo": {
    "en": "Dungeon",
    "pt": "Masmorra"
  },
  "ui.editor.masmorra.painel.modo_inicio": {
    "en": "start mode",
    "pt": "modo de início"
  },
  "ui.editor.masmorra.painel.entrada_tradicional": {
    "en": "Traditional entrance",
    "pt": "Entrada tradicional"
  },
  "ui.editor.masmorra.painel.herois_separados": {
    "en": "Separate heroes",
    "pt": "Heróis separados"
  },
  "ui.editor.masmorra.painel.posicione_classe": {
    "en": "Position each class with the <b>hero start</b> tool. The dungeon won't have an entrance staircase.",
    "pt": "Posicione cada classe com a ferramenta <b>início herói</b>. A masmorra não terá escada de entrada."
  },
  "ui.editor.masmorra.painel.objetivo_principal": {
    "en": "primary objective",
    "pt": "objetivo principal"
  },
  "ui.editor.masmorra.painel.objetivos_secundarios": {
    "en": "secondary objectives",
    "pt": "objetivos secundários"
  },
  "ui.editor.masmorra.etapas.titulo": { "en": "Mission steps", "pt": "Etapas da missão" },
  "ui.editor.masmorra.etapas.etapa": { "en": "Step {n}", "pt": "Etapa {n}" },
  "ui.editor.masmorra.etapas.pt": { "en": "Portuguese instruction", "pt": "Instrução em português" },
  "ui.editor.masmorra.etapas.en": { "en": "English instruction", "pt": "Instrução em inglês" },
  "ui.editor.masmorra.etapas.adicionar": { "en": "Add mission step", "pt": "Adicionar etapa da missão" },
  "ui.editor.masmorra.painel.remover": {
    "en": "remove",
    "pt": "remover"
  },
  "ui.editor.masmorra.painel.secundario": {
    "en": "secondary",
    "pt": "secundário"
  },
  "ui.editor.masmorra.relogio.titulo": {
    "en": "campaign clock (rounds)",
    "pt": "relógio da campanha (rodadas)"
  },
  "ui.editor.masmorra.relogio.id": {
    "en": "clock id (shared between dungeons)",
    "pt": "id do relógio (igual nas masmorras que somam)"
  },
  "ui.editor.masmorra.relogio.limite": {
    "en": "limit: past this, the slow fact is set",
    "pt": "limite: acima dele grava o fato de lentidão"
  },
  "ui.editor.masmorra.relogio.fato": {
    "en": "fact set when the limit is passed",
    "pt": "fato gravado ao passar do limite"
  },
  "ui.editor.masmorra.relogio.avisos": {
    "en": "warnings (round and text)",
    "pt": "avisos (rodada e texto)"
  },
  "ui.editor.masmorra.relogio.aviso_em": {
    "en": "fires when the clock reaches this round",
    "pt": "dispara quando o relógio chega a esta rodada"
  },
  "ui.editor.masmorra.relogio.aviso_texto": {
    "en": "warning text",
    "pt": "texto do aviso"
  },
  "ui.editor.masmorra.relogio.adicionar_aviso": {
    "en": "add warning",
    "pt": "adicionar aviso"
  },
  "ui.editor.masmorra.relogio.desconto": {
    "en": "clock discount when opened (rounds)",
    "pt": "desconto no relógio ao abrir (rodadas)"
  },
  "ui.editor.masmorra.fuga.titulo": {
    "en": "flees when defeated (boss escape)",
    "pt": "foge ao ser derrotado (fuga do chefe)"
  },
  "ui.editor.masmorra.fuga.fato": {
    "en": "fact set when he escapes",
    "pt": "fato gravado quando ele foge"
  },
  "ui.editor.masmorra.fuga.texto": {
    "en": "narration when he escapes",
    "pt": "narração da fuga"
  },
  "ui.editor.masmorra.painel.reforcos_mestre": {
    "en": "master's reinforcements",
    "pt": "reforços do mestre"
  },
  "ui.editor.masmorra.painel.nenhum_reforco": {
    "en": "No reinforcement registered yet.",
    "pt": "Nenhum reforço cadastrado."
  },
  "ui.editor.masmorra.painel.grupo_esperado": {
    "en": "expected party",
    "pt": "grupo esperado"
  },
  "ui.editor.masmorra.painel.herois": {
    "en": "heroes",
    "pt": "heróis"
  },
  "ui.editor.masmorra.painel.nivel": {
    "en": "level",
    "pt": "nível"
  },
  "ui.editor.masmorra.objetivo.kill_target": {
    "en": "Defeat the target",
    "pt": "derrotar o alvo"
  },
  "ui.editor.masmorra.objetivo.kill_all": {
    "en": "Defeat every monster",
    "pt": "eliminar todos os monstros"
  },
  "ui.editor.masmorra.objetivo.reach_exit": {
    "en": "Reach the exit",
    "pt": "chegar à saída"
  },
  "ui.editor.masmorra.objetivo.all_heroes_at_exit": {
    "en": "All heroes at the exit",
    "pt": "todos os heróis na saída"
  },
  "ui.editor.masmorra.objetivo.open_key_chest": {
    "en": "Open the key chest",
    "pt": "abrir o baú-chave"
  },
  "ui.editor.masmorra.objetivo.rescue_prisoner": {
    "en": "Rescue the prisoner",
    "pt": "resgatar o prisioneiro"
  },
  "ui.editor.masmorra.objetivo.salas_obrigatorias": {
    "en": "Required rooms",
    "pt": "salas obrigatórias"
  },
  "ui.editor.masmorra.painel.ponte_titulo": {
    "en": "Bridge",
    "pt": "Ponte"
  },
  "ui.editor.masmorra.painel.ponte_info": {
    "en": "{casas} squares · width {largura} · height {altura}",
    "pt": "{casas} casas · largura {largura} · altura {altura}"
  },
  "ui.editor.masmorra.painel.material": {
    "en": "Material",
    "pt": "Material"
  },
  "ui.editor.masmorra.painel.madeira": {
    "en": "Wood",
    "pt": "Madeira"
  },
  "ui.editor.masmorra.painel.pedra_rustica": {
    "en": "Rough stone",
    "pt": "Pedra rústica"
  },
  "ui.editor.masmorra.painel.ponte_hint": {
    "en": "The bridge doesn't change the terrain below. Creatures can fall off the sides when pushed.",
    "pt": "A ponte não altera o terreno abaixo. Criaturas podem cair pelas laterais ao serem empurradas."
  },
  "ui.editor.masmorra.painel.deletar_ponte": {
    "en": "Delete bridge",
    "pt": "Deletar ponte"
  },
  "ui.editor.masmorra.painel.porta_titulo": {
    "en": "Door",
    "pt": "Porta"
  },
  "ui.editor.masmorra.painel.frente_imagem": {
    "en": "Image front: {frente}",
    "pt": "Frente da imagem: {frente}"
  },
  "ui.editor.masmorra.painel.giros_aplicados": {
    "en": "Rotations applied: {n} × 90°",
    "pt": "Giros aplicados: {n} × 90°"
  },
  "ui.editor.masmorra.painel.girar_90_r": {
    "en": "Rotate 90° (R)",
    "pt": "Girar 90° (R)"
  },
  "ui.editor.masmorra.painel.seta_dourada_hint": {
    "en": "The golden arrow on the map shows the front. The orientation is saved on this door.",
    "pt": "A seta dourada no mapa mostra a frente. A orientação é salva nesta porta."
  },
  "ui.editor.masmorra.painel.estilo_porta": {
    "en": "Door style",
    "pt": "Estilo da porta"
  },
  "ui.editor.masmorra.painel.porta_comum": {
    "en": "Ordinary door",
    "pt": "Porta comum"
  },
  "ui.editor.masmorra.painel.portao_levadico": {
    "en": "Portcullis",
    "pt": "Portão levadiço"
  },
  "ui.editor.masmorra.painel.portao_largura": {
    "en": "Width: {casas} tile(s)",
    "pt": "Largura: {casas} quadrado(s)"
  },
  "ui.editor.masmorra.painel.portao_ajustar_largura": {
    "en": "Adjust width by dragging",
    "pt": "Ajustar largura arrastando"
  },
  "ui.editor.masmorra.painel.portao_arraste_hint": {
    "en": "Drag from the first to the last contiguous door tile.",
    "pt": "Arraste da primeira até a última casa contígua da porta."
  },
  "ui.editor.masmorra.painel.portao_span_invalido": {
    "en": "Select a straight run of compatible native doors.",
    "pt": "Selecione um trecho reto de portas nativas compatíveis."
  },
  "ui.editor.masmorra.painel.condicao_abertura": {
    "en": "Optional opening condition",
    "pt": "Condição opcional de abertura"
  },
  "ui.editor.masmorra.painel.sem_condicao": {
    "en": "No condition",
    "pt": "Sem condição"
  },
  "ui.editor.masmorra.painel.item_chave": {
    "en": "Key item",
    "pt": "Item-chave"
  },
  "ui.editor.masmorra.painel.objeto_chave_ativado": {
    "en": "Activated key object",
    "pt": "Objeto-chave ativado"
  },
  "ui.editor.masmorra.painel.gas_consumido": {
    "en": "Gas consumed (training)",
    "pt": "Gás consumido (treinamento)"
  },
  "ui.editor.masmorra.painel.licao_cumprida": {
    "en": "Lesson completed",
    "pt": "Lição cumprida"
  },
  "ui.editor.masmorra.painel.crie_fala_tarefa": {
    "en": "Create a line with a task first.",
    "pt": "Crie primeiro uma fala com tarefa."
  },
  "ui.editor.masmorra.painel.licao_necessaria": {
    "en": "required lesson",
    "pt": "lição necessária"
  },
  "ui.editor.masmorra.painel.item_necessario": {
    "en": "required item",
    "pt": "item necessário"
  },
  "ui.editor.masmorra.painel.modo_ativacoes": {
    "en": "activation mode",
    "pt": "modo das ativações"
  },
  "ui.editor.masmorra.painel.qualquer_objeto": {
    "en": "any object",
    "pt": "qualquer objeto"
  },
  "ui.editor.masmorra.painel.todos_objetos": {
    "en": "all objects",
    "pt": "todos os objetos"
  },
  "ui.editor.masmorra.painel.objetos_chave": {
    "en": "key objects",
    "pt": "objetos-chave"
  },
  "ui.editor.masmorra.painel.marque_decor_chave": {
    "en": "Mark a decoration as a key object first.",
    "pt": "Marque primeiro uma decoração como objeto-chave."
  },
  "ui.editor.masmorra.painel.inicio_classe": {
    "en": "Start: {classe}",
    "pt": "Início: {classe}"
  },
  "ui.editor.masmorra.painel.trocar_heroi_hint": {
    "en": "To change the hero, select the \"hero start\" tool and choose another class.",
    "pt": "Para trocar de herói, selecione a ferramenta \"início herói\" e escolha outra classe."
  },
  "ui.editor.masmorra.painel.monstro_titulo": {
    "en": "Monster",
    "pt": "Monstro"
  },
  "ui.editor.masmorra.painel.tipo": {
    "en": "type",
    "pt": "tipo"
  },
  "ui.editor.masmorra.painel.chefe_boss": {
    "en": "boss",
    "pt": "chefe (boss)"
  },
  "ui.editor.masmorra.painel.alvo_objetivo": {
    "en": "objective target",
    "pt": "alvo do objetivo"
  },
  "ui.editor.masmorra.painel.voo_altitude": {
    "en": "Flight and altitude",
    "pt": "Voo e altitude"
  },
  "ui.editor.masmorra.painel.altura_escala_hint": {
    "en": "Height uses the 0–10 scale and affects weapon range.",
    "pt": "A altura usa a escala 0–10 e afeta o alcance das armas."
  },
  "ui.editor.masmorra.painel.altura_inicial": {
    "en": "starting height",
    "pt": "altura inicial"
  },
  "ui.editor.masmorra.painel.altura_maxima": {
    "en": "maximum height",
    "pt": "altura máxima"
  },
  "ui.editor.masmorra.painel.pode_subir_descer": {
    "en": "can go up/down",
    "pt": "pode subir/descer"
  },
  "ui.editor.masmorra.painel.custo_vertical": {
    "en": "vertical cost",
    "pt": "custo vertical"
  },
  "ui.editor.masmorra.painel.movimento_por_ponto": {
    "en": "movement per point",
    "pt": "movimento por ponto"
  },
  "ui.editor.masmorra.painel.ignora_obstaculos_voo": {
    "en": "ignores obstacles while flying",
    "pt": "ignora obstáculos no voo"
  },
  "ui.editor.masmorra.painel.sem_voo": {
    "en": "This type doesn't have the Flight ability.",
    "pt": "Este tipo não possui a habilidade Voo."
  },
  "ui.editor.masmorra.painel.tamanho_visual_sprite": {
    "en": "Sprite visual size",
    "pt": "Tamanho visual do sprite"
  },
  "ui.editor.masmorra.painel.tamanho_visual_hint": {
    "en": "doesn't change occupied squares or combat rules.",
    "pt": "não muda as casas ocupadas nem as regras de combate."
  },
  "ui.editor.masmorra.painel.escala_largura": {
    "en": "width scale",
    "pt": "escala largura"
  },
  "ui.editor.masmorra.painel.escala_altura": {
    "en": "height scale",
    "pt": "escala altura"
  },
  "ui.editor.masmorra.painel.bau_titulo": {
    "en": "Chest",
    "pt": "Baú"
  },
  "ui.editor.masmorra.painel.ouro": {
    "en": "gold",
    "pt": "ouro"
  },
  "ui.editor.masmorra.painel.bau_chave": {
    "en": "key chest",
    "pt": "baú-chave"
  },
  "ui.editor.masmorra.painel.itens": {
    "en": "items",
    "pt": "itens"
  },
  "ui.editor.masmorra.painel.item": {
    "en": "item",
    "pt": "item"
  },
  "ui.editor.masmorra.painel.armadilha_titulo": {
    "en": "Trap",
    "pt": "Armadilha"
  },
  "ui.editor.masmorra.painel.ajustes_armadilha": {
    "en": "Adjustments for this trap",
    "pt": "Ajustes desta armadilha"
  },
  "ui.editor.masmorra.painel.cd_teste": {
    "en": "Test DC",
    "pt": "CD do teste"
  },
  "ui.editor.masmorra.painel.area_efeito": {
    "en": "Area radius (tiles)",
    "pt": "Raio da área (casas)"
  },
  "ui.editor.masmorra.painel.duracao_sono": {
    "en": "Sleep duration",
    "pt": "Duração do sono"
  },
  "ui.editor.masmorra.painel.formato_duracao": {
    "en": "Enter a duration such as 1d4 or 2d6+1 rounds.",
    "pt": "Informe a duração, como 1d4 ou 2d6+1 rodadas."
  },
  "ui.editor.masmorra.painel.dano_principal": {
    "en": "primary damage",
    "pt": "dano principal"
  },
  "ui.editor.masmorra.painel.formato_dano": {
    "en": "Format: 1d6, 2d8+2, or 3.",
    "pt": "Formato: 1d6, 2d8+2 ou 3."
  },
  "ui.editor.masmorra.painel.sem_dano_configuravel": {
    "en": "This trap doesn't have configurable direct damage.",
    "pt": "Esta armadilha não possui dano direto configurável."
  },
  "ui.editor.masmorra.painel.apague_valor_padrao": {
    "en": "Clear the value to go back to the catalog default.",
    "pt": "Apague o valor para voltar ao padrão do catálogo."
  },
  "ui.editor.masmorra.painel.veneno": {
    "en": "poison",
    "pt": "veneno"
  },
  "ui.editor.masmorra.painel.opcional": {
    "en": "(optional)",
    "pt": "(opcional)"
  },
  "ui.editor.masmorra.painel.ponto_saida_xy": {
    "en": "exit point (x, y)",
    "pt": "ponto de saída (x, y)"
  },
  "ui.editor.masmorra.painel.selecionar_saida_mapa": {
    "en": "Select exit on the map",
    "pt": "Selecionar saída no mapa"
  },
  "ui.editor.masmorra.painel.casa_chao_hint": {
    "en": "Floor square; if occupied in-game, uses the nearest free adjacent one.",
    "pt": "Casa de chão; se ocupada no jogo, usa a adjacente livre mais próxima."
  },
  "ui.editor.masmorra.painel.imagem": {
    "en": "Image",
    "pt": "Imagem"
  },
  "ui.editor.masmorra.painel.imagem_hint_armadilha": {
    "en": "PNG from assets/objetos — only visible in-game once the trap is revealed.",
    "pt": "PNG de assets/objetos — visível no jogo só quando a armadilha for revelada."
  },
  "ui.editor.masmorra.painel.recarregar_lista": {
    "en": "reload list",
    "pt": "recarregar lista"
  },
  "ui.editor.masmorra.painel.clique_casa_chao": {
    "en": "Click a floor square on the map now to set the exit.",
    "pt": "Clique agora em uma casa de chão no mapa para definir a saída."
  },
  "ui.editor.masmorra.painel.nenhuma_icone_padrao": {
    "en": "(none — default icon)",
    "pt": "(nenhuma — ícone padrão)"
  },
  "ui.editor.masmorra.painel.atual_sufixo": {
    "en": "(current)",
    "pt": "(atual)"
  },
  "ui.editor.masmorra.painel.offline_lista_upload": {
    "en": "(offline: list/upload unavailable)",
    "pt": "(offline: lista/upload indisponível)"
  },
  "ui.editor.masmorra.painel.servidor_offline": {
    "en": "server offline",
    "pt": "servidor offline"
  },
  "ui.editor.masmorra.painel.enviando": {
    "en": "uploading…",
    "pt": "enviando…"
  },
  "ui.editor.masmorra.painel.enviada_ok": {
    "en": "uploaded ✓",
    "pt": "enviada ✓"
  },
  "ui.editor.masmorra.painel.falha_dois_pontos": {
    "en": "failed: ",
    "pt": "falha: "
  },
  "ui.editor.masmorra.painel.valor_invalido_dano": {
    "en": "Invalid value. Use 1d6, 2d8+2, or 3.",
    "pt": "Valor inválido. Use 1d6, 2d8+2 ou 3."
  },
  "ui.editor.masmorra.painel.fala_licao_titulo": {
    "en": "Line / lesson",
    "pt": "Fala / lição"
  },
  "ui.editor.masmorra.painel.emoji_falante": {
    "en": "speaker emoji",
    "pt": "emoji do falante"
  },
  "ui.editor.masmorra.painel.nome_falante": {
    "en": "speaker name",
    "pt": "nome do falante"
  },
  "ui.editor.masmorra.painel.retrato_falante": {
    "en": "speaker portrait asset path",
    "pt": "caminho da imagem do falante"
  },
  "ui.editor.masmorra.painel.cena_fala": {
    "en": "dialogue scene asset path",
    "pt": "caminho da cena do diálogo"
  },
  "ui.editor.masmorra.painel.texto": {
    "en": "text",
    "pt": "texto"
  },
  "ui.editor.masmorra.painel.gatilho": {
    "en": "trigger",
    "pt": "gatilho"
  },
  "ui.editor.masmorra.painel.gatilho_proximidade": {
    "en": "proximity (radius)",
    "pt": "proximidade (raio)"
  },
  "ui.editor.masmorra.painel.gatilho_sala": {
    "en": "enter the room",
    "pt": "entrar na sala"
  },
  "ui.editor.masmorra.painel.gatilho_manual": {
    "en": "manual (game master)",
    "pt": "manual (mestre)"
  },
  "ui.editor.masmorra.painel.raio_casas": {
    "en": "radius (squares)",
    "pt": "raio (casas)"
  },
  "ui.editor.masmorra.painel.licao_tutorial": {
    "en": "Tutorial lesson",
    "pt": "Lição de tutorial"
  },
  "ui.editor.masmorra.painel.para_a_classe": {
    "en": "for the class",
    "pt": "para a classe"
  },
  "ui.editor.masmorra.painel.todas_classes": {
    "en": "all classes",
    "pt": "todas as classes"
  },
  "ui.editor.masmorra.painel.ordem_na_trilha": {
    "en": "order in the track (empty = no order)",
    "pt": "ordem na trilha (vazio = sem ordem)"
  },
  "ui.editor.masmorra.painel.cobra_tarefa": {
    "en": "requires a task",
    "pt": "cobra uma tarefa"
  },
  "ui.editor.masmorra.painel.tarefa": {
    "en": "task",
    "pt": "tarefa"
  },
  "ui.editor.masmorra.painel.alvo": {
    "en": "target",
    "pt": "alvo"
  },
  "ui.editor.masmorra.painel.alvo_hint_casa": {
    "en": "(square x,y — empty = any)",
    "pt": "(casa x,y — vazio = qualquer)"
  },
  "ui.editor.masmorra.painel.alvo_hint_tipo": {
    "en": "(monster type or item id — empty = any)",
    "pt": "(tipo do monstro ou id do item — vazio = qualquer)"
  },
  "ui.editor.masmorra.painel.vezes": {
    "en": "times",
    "pt": "vezes"
  },
  "ui.editor.masmorra.painel.texto_curto_hud": {
    "en": "short text (shown in the HUD)",
    "pt": "texto curto (aparece no HUD)"
  },
  "ui.editor.masmorra.painel.exemplo_ataque_boneco": {
    "en": "Attack the training dummy",
    "pt": "Ataque o boneco de treino"
  },
  "ui.editor.masmorra.painel.licao_altera_fome_sede": {
    "en": "the lesson changes hunger/thirst when triggered",
    "pt": "a lição altera fome/sede ao disparar"
  },
  "ui.editor.masmorra.painel.sentir_regra_hint": {
    "en": "For the player to FEEL the rule: arrive starving at the provisions room.",
    "pt": "Para o jogador SENTIR a regra: chegar esfomeado à sala de provisões."
  },
  "ui.editor.masmorra.painel.fome_0_100": {
    "en": "hunger (0–100, empty = don't change)",
    "pt": "fome (0–100, vazio = não mexer)"
  },
  "ui.editor.masmorra.painel.sede_0_100": {
    "en": "thirst (0–100, empty = don't change)",
    "pt": "sede (0–100, vazio = não mexer)"
  },
  "ui.editor.masmorra.painel.dispara_uma_vez_hint": {
    "en": "Triggers once per hero. Lessons don't accept a manual trigger.",
    "pt": "Dispara uma vez por herói. Lição não aceita gatilho manual."
  },
  "ui.editor.masmorra.painel.sala_n": {
    "en": "Room #{n}",
    "pt": "Sala #{n}"
  },
  "ui.editor.masmorra.painel.role": {
    "en": "role",
    "pt": "role"
  },
  "ui.editor.masmorra.painel.trancada": {
    "en": "locked",
    "pt": "trancada"
  },
  "ui.editor.masmorra.painel.sala_obrigatoria": {
    "en": "required room",
    "pt": "sala obrigatória"
  },
  "ui.editor.masmorra.painel.modo": {
    "en": "mode",
    "pt": "modo"
  },
  "ui.editor.masmorra.painel.limpar_matar_monstros": {
    "en": "clear (kill monsters)",
    "pt": "limpar (matar monstros)"
  },
  "ui.editor.masmorra.painel.visitar_entrar": {
    "en": "visit (enter)",
    "pt": "visitar (entrar)"
  },
  "ui.editor.masmorra.painel.portas_n": {
    "en": "doors: {n}",
    "pt": "portas: {n}"
  },
  "ui.editor.masmorra.painel.deletar_sala": {
    "en": "Delete room",
    "pt": "Deletar sala"
  },
  "ui.editor.masmorra.painel.deletar_sala_confirmacao": {
    "en": "Delete room #{n}?",
    "pt": "Deletar a sala #{n}?"
  },
  "ui.editor.masmorra.painel.deletar_manter_chao": {
    "en": "Delete (keep floor)",
    "pt": "Deletar (manter chão)"
  },
  "ui.editor.masmorra.painel.deletar_limpar_chao": {
    "en": "Delete (clear floor)",
    "pt": "Deletar (limpar chão)"
  },
  "ui.editor.masmorra.painel.sem_imagem_2d_prisioneiro": {
    "en": "no 2D image — will use the default emoji in this view",
    "pt": "sem imagem 2D — usará o emoji padrão nessa visão"
  },
  "ui.editor.masmorra.painel.modelo_3d": {
    "en": "3D model: {nome}",
    "pt": "modelo 3D: {nome}"
  },
  "ui.editor.masmorra.painel.sem_modelo_3d_prisioneiro": {
    "en": "no 3D model — will use the 2D image on the 3D board",
    "pt": "sem modelo 3D — usará a imagem 2D no tabuleiro 3D"
  },
  "ui.editor.masmorra.painel.prisioneiro_nome": {
    "en": "Name (optional)",
    "pt": "Nome (opcional)"
  },
  "ui.editor.masmorra.resgate.titulo": {
    "en": "Rescue bands",
    "pt": "Resgate por faixas"
  },
  "ui.editor.masmorra.resgate.destino": {
    "en": "Where hostages are led",
    "pt": "Destino dos reféns"
  },
  "ui.editor.masmorra.resgate.destino_padrao": {
    "en": "map default",
    "pt": "padrão do mapa"
  },
  "ui.editor.masmorra.resgate.destino_saida": {
    "en": "exit",
    "pt": "saída"
  },
  "ui.editor.masmorra.resgate.destino_entrada": {
    "en": "entrance",
    "pt": "entrada"
  },
  "ui.editor.masmorra.resgate.meta": {
    "en": "Goal (hostages to save)",
    "pt": "Meta (reféns a salvar para cumprir)"
  },
  "ui.editor.masmorra.resgate.faixas": {
    "en": "Bands (how many saved → reward)",
    "pt": "Faixas (quantos salvos → recompensa)"
  },
  "ui.editor.masmorra.resgate.faixa_add": {
    "en": "Add band",
    "pt": "Adicionar faixa"
  },
  "ui.editor.masmorra.resgate.de": {
    "en": "from",
    "pt": "de"
  },
  "ui.editor.masmorra.resgate.ate": {
    "en": "to",
    "pt": "até"
  },
  "ui.editor.masmorra.resgate.xp": {
    "en": "XP",
    "pt": "XP"
  },
  "ui.editor.masmorra.resgate.ouro": {
    "en": "gold",
    "pt": "ouro"
  },
  "ui.editor.masmorra.resgate.renome": {
    "en": "renown",
    "pt": "renome"
  },
  "ui.editor.masmorra.resgate.fato": {
    "en": "fact",
    "pt": "fato"
  },
  "ui.editor.masmorra.valid.refens_limite": {
    "en": "at most {max} hostages per map",
    "pt": "máximo de {max} reféns por mapa"
  },
  "ui.editor.masmorra.valid.refens_objetivo": {
    "en": "more than one hostage requires the primary objective to be rescue the prisoner",
    "pt": "mais de um refém exige o objetivo principal resgatar o prisioneiro"
  },
  "ui.editor.masmorra.valid.refens_sem_faixas": {
    "en": "several hostages require rescue bands (0 to {total})",
    "pt": "vários reféns exigem faixas de resgate (de 0 a {total})"
  },
  "ui.editor.masmorra.valid.refens_meta": {
    "en": "rescue goal outside 1 to {total}",
    "pt": "meta do resgate fora de 1 a {total}"
  },
  "ui.editor.masmorra.valid.refens_faixa_invalida": {
    "en": "invalid rescue band: {faixa} (0 to {total})",
    "pt": "faixa do resgate inválida: {faixa} (0 a {total})"
  },
  "ui.editor.masmorra.valid.refens_faixa_sobrepoe": {
    "en": "rescue bands overlap",
    "pt": "faixas do resgate se sobrepõem"
  },
  "ui.editor.masmorra.valid.refens_faixa_buraco": {
    "en": "rescue bands have a gap: missing {faltam} (0 to {total})",
    "pt": "faixas do resgate com buraco: faltam {faltam} (de 0 a {total})"
  },
  "ui.editor.masmorra.valid.refens_destino_saida": {
    "en": "rescue to the exit requires an exit on the map",
    "pt": "resgate com destino saída exige uma saída no mapa"
  },
  "ui.editor.masmorra.valid.refens_sem_refens": {
    "en": "rescue bands with no hostage on the map",
    "pt": "resgate por faixas sem nenhum refém no mapa"
  },
  "ui.editor.masmorra.valid.refens_faixa_campo": {
    "en": "{campo} of band {faixa} outside the limit ({min} to {max})",
    "pt": "{campo} da faixa {faixa} fora do limite ({min} a {max})"
  },
  "ui.editor.masmorra.valid.refens_faixa_fato": {
    "en": "fact of band {faixa} exceeds {max} characters",
    "pt": "fato da faixa {faixa} passa de {max} caracteres"
  },
  "ui.editor.masmorra.painel.prisioneiro_titulo": {
    "en": "Prisoner",
    "pt": "Prisioneiro"
  },
  "ui.editor.masmorra.painel.imagem_2d_formatos": {
    "en": "2D image (PNG/JPG/WebP/GIF)",
    "pt": "imagem 2D (PNG/JPG/WebP/GIF)"
  },
  "ui.editor.masmorra.painel.miniatura_3d_glb": {
    "en": "3D miniature (GLB)",
    "pt": "miniatura 3D (GLB)"
  },
  "ui.editor.masmorra.painel.parede_ilusoria": {
    "en": "Illusory wall",
    "pt": "Parede ilusória"
  },
  "ui.editor.masmorra.painel.passagem_secreta": {
    "en": "Secret passage",
    "pt": "Passagem secreta"
  },
  "ui.editor.masmorra.painel.parede_ilusoria_hint": {
    "en": "Passable from the start; only the rogue can spot it while Finding Traps.",
    "pt": "Atravessável desde o início; somente o ladino a identifica durante Encontrar Armadilhas."
  },
  "ui.editor.masmorra.painel.passagem_secreta_hint": {
    "en": "Opens permanently when its key decorations are activated.",
    "pt": "Abre permanentemente quando suas decorações-chave forem ativadas."
  },
  "ui.editor.masmorra.painel.textura_parede": {
    "en": "wall texture",
    "pt": "textura da parede"
  },
  "ui.editor.masmorra.painel.ativacao": {
    "en": "activation",
    "pt": "ativação"
  },
  "ui.editor.masmorra.painel.qualquer_chave": {
    "en": "any key",
    "pt": "qualquer chave"
  },
  "ui.editor.masmorra.painel.todas_chaves": {
    "en": "all keys",
    "pt": "todas as chaves"
  },
  "ui.editor.masmorra.painel.decoracoes_chave": {
    "en": "key decorations",
    "pt": "decorações-chave"
  },
  "ui.editor.masmorra.painel.marque_decor_chave_primeiro": {
    "en": "Mark a decoration as a key object first.",
    "pt": "Marque uma decoração como objeto-chave primeiro."
  },
  "ui.editor.masmorra.painel.alto_oclui_visao": {
    "en": "tall (blocks sight)",
    "pt": "alto (oclui visão)"
  },
  "ui.editor.masmorra.painel.pisavel": {
    "en": "walkable",
    "pt": "pisável"
  },
  "ui.editor.masmorra.painel.decor_parede_hint": {
    "en": "Mounted on the wall. Rotating switches to a free face; at corners, it can switch to the neighboring wall. With only one available face, orientation is automatic.",
    "pt": "Presa à parede. Girar troca para uma face livre; em cantos, pode trocar para a parede vizinha. Com apenas uma face disponível, a orientação é automática."
  },
  "ui.editor.masmorra.painel.visao_label": {
    "en": "vision",
    "pt": "visão"
  },
  "ui.editor.masmorra.painel.padrao_do_tipo": {
    "en": "type default ({v})",
    "pt": "padrão do tipo ({v})"
  },
  "ui.editor.masmorra.painel.so_muda_visao": {
    "en": "Only changes vision:",
    "pt": "Só muda a visão:"
  },
  "ui.editor.masmorra.painel.objeto_continua_pisavel": {
    "en": "the object is still walkable.",
    "pt": "o objeto continua pisável."
  },
  "ui.editor.masmorra.painel.objeto_continua_barrando": {
    "en": "the object still blocks movement.",
    "pt": "o objeto continua barrando o passo."
  },
  "ui.editor.masmorra.painel.trocar_face": {
    "en": "swap face",
    "pt": "trocar face"
  },
  "ui.editor.masmorra.painel.girar_90": {
    "en": "rotate 90°",
    "pt": "girar 90°"
  },
  "ui.editor.masmorra.painel.duplicar_casa_adjacente": {
    "en": "Duplicate to adjacent square",
    "pt": "Duplicar em casa adjacente"
  },
  "ui.editor.masmorra.painel.copiar_preencher_area": {
    "en": "Copy and fill area",
    "pt": "Copiar e preencher área"
  },
  "ui.editor.masmorra.painel.depois_arraste_hint": {
    "en": "Then drag on the map. Esc disables the brush.",
    "pt": "Depois, arraste no mapa. Esc desativa o pincel."
  },
  "ui.editor.masmorra.painel.cargas": {
    "en": "charges",
    "pt": "cargas"
  },
  "ui.editor.masmorra.painel.intervalo_fumarola": {
    "en": "burst every N rounds",
    "pt": "rajada a cada N rodadas"
  },
  "ui.editor.masmorra.painel.mensagem_placa": {
    "en": "plaque message",
    "pt": "mensagem da placa"
  },
  "ui.editor.masmorra.painel.placa_placeholder": {
    "en": "Write the message the heroes will find...",
    "pt": "Escreva a mensagem que os heróis encontrarão..."
  },
  "ui.editor.masmorra.painel.placa_hint": {
    "en": "Up to 600 characters. The message appears when a hero interacts with the plaque.",
    "pt": "Até 600 caracteres. A mensagem aparece quando um herói interagir com a placa."
  },
  "ui.editor.masmorra.painel.contem_loot": {
    "en": "contains loot",
    "pt": "contém loot"
  },
  "ui.editor.masmorra.painel.bau_armadilha": {
    "en": "trap chest",
    "pt": "baú-armadilha"
  },
  "ui.editor.masmorra.painel.monstro_que_surge": {
    "en": "monster that appears",
    "pt": "monstro que surge"
  },
  "ui.editor.masmorra.painel.bau_armadilha_hint": {
    "en": "On the first click, Reflex DC 12; the loot only opens on the next click.",
    "pt": "No primeiro clique, Reflexos CD 12; o loot só abre no próximo clique."
  },
  "ui.editor.masmorra.painel.contem_armadilha": {
    "en": "contains a trap",
    "pt": "contém armadilha"
  },
  "ui.editor.masmorra.painel.armadilha": {
    "en": "trap",
    "pt": "armadilha"
  },
  "ui.editor.masmorra.painel.local_saida": {
    "en": "exit location",
    "pt": "local de saída"
  },
  "ui.editor.masmorra.painel.dispara_investigar_hint": {
    "en": "Triggers when investigated. Finding Traps reveals the object and allows disarming it.",
    "pt": "Dispara ao investigar. Encontrar Armadilhas revela o objeto e permite desarmá-lo."
  },
  "ui.editor.masmorra.painel.mecanismo_desativa_armadilhas": {
    "en": "mechanism disables traps on the map",
    "pt": "mecanismo desativa armadilhas do mapa"
  },
  "ui.editor.masmorra.painel.armadilhas_desligadas_objeto": {
    "en": "Traps disabled by this object",
    "pt": "Armadilhas desligadas por este objeto"
  },
  "ui.editor.masmorra.painel.crie_armadilha_mapa": {
    "en": "Create a trap on the map first.",
    "pt": "Crie primeiro uma armadilha no mapa."
  },
  "ui.editor.masmorra.painel.ativar_objeto_desativa_hint": {
    "en": "Activating this object in-game permanently disables the selected traps.",
    "pt": "Ao ativar este objeto no jogo, as armadilhas selecionadas são desativadas permanentemente."
  },
  "ui.editor.masmorra.painel.objeto_chave": {
    "en": "key object",
    "pt": "objeto-chave"
  },
  "ui.editor.masmorra.painel.objeto_chave_hint": {
    "en": "completes “Open the key chest” on interaction",
    "pt": "conclui “Abrir o baú-chave” ao interagir"
  },
  "ui.editor.masmorra.painel.esconderijo": {
    "en": "hidden cache (contents hidden)",
    "pt": "esconderijo (conteúdo escondido)"
  },
  "ui.editor.masmorra.painel.esconderijo_cd": {
    "en": "DC to find",
    "pt": "CD para encontrar"
  },
  "ui.editor.masmorra.painel.esconderijo_hint": {
    "en": "The object shows no 💰 and cannot be opened until a hero notices it: walking next to it, each hero rolls Perception (d20 + perception − 10, Rogue +2) against the DC, once per object.",
    "pt": "O objeto não mostra 💰 nem pode ser aberto até um herói o notar: ao passar ao lado, cada herói faz um teste de Percepção (d20 + percepção − 10, Ladino +2) contra a CD, uma vez por objeto."
  },
  "ui.editor.masmorra.painel.tamanho": {
    "en": "Size",
    "pt": "Tamanho"
  },
  "ui.editor.masmorra.painel.footprint_hint": {
    "en": "footprint in squares (occupied tiles)",
    "pt": "footprint em casas (quadrados ocupados)"
  },
  "ui.editor.masmorra.painel.largura": {
    "en": "width",
    "pt": "largura"
  },
  "ui.editor.masmorra.painel.altura": {
    "en": "height",
    "pt": "altura"
  },
  "ui.editor.masmorra.painel.tamanho_visual": {
    "en": "Visual size",
    "pt": "Tamanho visual"
  },
  "ui.editor.masmorra.painel.presa_face_parede_hint": {
    "en": "stays attached to a single wall face.",
    "pt": "fica presa a uma única face da parede."
  },
  "ui.editor.masmorra.painel.tamanho_visual_altura_hint": {
    "en": "visual size (doesn't change squares; height grows upward)",
    "pt": "tamanho visual (não muda casas; altura cresce p/ cima)"
  },
  "ui.editor.masmorra.painel.posicao_visual_hint": {
    "en": "visual position (doesn't change squares; use ±0.45 to touch the wall)",
    "pt": "posição visual (não muda casas; use ±0,45 para encostar na parede)"
  },
  "ui.editor.masmorra.painel.deslocamento_x": {
    "en": "X offset",
    "pt": "deslocamento X"
  },
  "ui.editor.masmorra.painel.deslocamento_y": {
    "en": "Y offset",
    "pt": "deslocamento Y"
  },
  "ui.editor.masmorra.painel.centralizar_objeto": {
    "en": "Center object",
    "pt": "Centralizar objeto"
  },
  "ui.editor.masmorra.painel.imagem_miniatura_3d": {
    "en": "Image (3D miniature)",
    "pt": "Imagem (miniatura 3D)"
  },
  "ui.editor.masmorra.painel.imagem_hint_decor": {
    "en": "PNG from assets/objetos — extruded silhouette in-game.",
    "pt": "PNG de assets/objetos — silhueta extrudada no jogo."
  },
  "ui.editor.masmorra.painel.offline_digite_upload": {
    "en": "(offline: type/upload unavailable)",
    "pt": "(offline: digite/upload indisponível)"
  },
  "ui.editor.masmorra.painel.sem_casa_adjacente_livre": {
    "en": "There's no free adjacent square for this copy.",
    "pt": "Não há uma casa adjacente livre para esta cópia."
  },
  "ui.editor.masmorra.painel.nao_cabe_revertido": {
    "en": "doesn't fit (wall/out of bounds/overlap) — reverted",
    "pt": "não cabe (parede/fora/sobreposição) — revertido"
  },
  "ui.editor.masmorra.painel.nenhuma_procedural": {
    "en": "(none — procedural)",
    "pt": "(nenhuma — procedural)"
  },
  "ui.editor.masmorra.painel.entrada": {
    "en": "Entrance",
    "pt": "Entrada"
  },
  "ui.editor.masmorra.painel.saida": {
    "en": "Exit",
    "pt": "Saída"
  },
  "ui.editor.masmorra.painel.saida_precisa_ser_chao": {
    "en": "The exit must be chosen on a floor square.",
    "pt": "A saída precisa ser escolhida em uma casa de chão."
  },
  "ui.editor.masmorra.painel.escolha_casa_chao": {
    "en": "Choose a floor square on the map.",
    "pt": "Escolha uma casa de chão no mapa."
  },
  "ui.editor.material.pedra_cinza": {
    "en": "Gray stone",
    "pt": "Pedra cinza"
  },
  "ui.editor.material.terra": {
    "en": "Dirt",
    "pt": "Terra"
  },
  "ui.editor.material.grama": {
    "en": "Grass",
    "pt": "Grama"
  },
  "ui.editor.material.agua": {
    "en": "Water",
    "pt": "Água"
  },
  "ui.editor.material.agua_profunda": {
    "en": "Deep water",
    "pt": "Água profunda"
  },
  "ui.editor.material.ceu_abismo": {
    "en": "Sky/Abyss",
    "pt": "Céu/Abismo"
  },
  "ui.editor.material.rodamoinho": {
    "en": "Whirlpool",
    "pt": "Rodamoinho"
  },
  "ui.editor.material.rodamoinho_profundo": {
    "en": "Deep whirlpool",
    "pt": "Rodamoinho profundo"
  },
  "ui.editor.material.piso_congelado": {
    "en": "Frozen floor",
    "pt": "Piso congelado"
  },
  "ui.editor.material.planicie_nevada": {
    "en": "Snowy plain",
    "pt": "Planície nevada"
  },
  "ui.editor.material.lava": {
    "en": "Lava",
    "pt": "Lava"
  },
  "ui.editor.material.pantano": {
    "en": "Swamp",
    "pt": "Pântano"
  },
  "ui.editor.material.piche": {
    "en": "Pitch",
    "pt": "Piche"
  },
  "ui.editor.material.lava_solidificada": {
    "en": "Solidified lava",
    "pt": "Lava solidificada"
  },
  "ui.editor.material.areia_deserto": {
    "en": "Desert sand",
    "pt": "Areia do deserto"
  },
  "ui.editor.material.duna_deserto": {
    "en": "Desert dune",
    "pt": "Duna do deserto"
  },
  "ui.editor.material.parede_terra": {
    "en": "Earth wall",
    "pt": "Parede de terra"
  },
  "ui.editor.material.caverna_congelada": {
    "en": "Frozen cave wall",
    "pt": "Parede de caverna congelada"
  },
  "ui.editor.material.duna_neve": {
    "en": "Snow dune",
    "pt": "Duna de neve"
  },
  "ui.editor.material.rocha": {
    "en": "Rock",
    "pt": "Rocha"
  },
  "ui.editor.material.rocha_marrom": {
    "en": "Brown rock",
    "pt": "Rocha marrom"
  },
  "ui.editor.material.pedra_negra": {
    "en": "Black stone",
    "pt": "Pedra negra"
  },
  "ui.editor.material.madeira_escura": {
    "en": "Dark plank floor",
    "pt": "Piso de tábuas escuras"
  },
  "ui.editor.material.entulho": {
    "en": "Rubble",
    "pt": "Entulho"
  },
  "ui.editor.material.pedra_normal": {
    "en": "Regular stone",
    "pt": "Pedra normal"
  },
  "ui.editor.material.enegrecida": {
    "en": "Blackened stone",
    "pt": "Pedra enegrecida"
  },
  "ui.editor.material.pedra_caverna": {
    "en": "Cave stone",
    "pt": "Pedra de caverna"
  },
  "ui.editor.material.desmoronada": {
    "en": "Crumbled wall",
    "pt": "Parede desmoronada"
  },
  "ui.editor.material.madeira": {
    "en": "Varnished wood wall",
    "pt": "Parede de madeira envernizada"
  },
  "ui.editor.masmorra.menu_copia.copiar": {
    "en": "Copy object",
    "pt": "Copiar objeto"
  },
  "ui.editor.masmorra.menu_copia.pincel": {
    "en": "Use as area brush",
    "pt": "Usar como pincel de área"
  },
  "ui.editor.masmorra.menu_copia.colar": {
    "en": "Paste object here",
    "pt": "Colar objeto aqui"
  },
  "ui.editor.masmorra.menu_copia.regiao_copiar": {
    "en": "Copy selected area",
    "pt": "Copiar área selecionada"
  },
  "ui.editor.masmorra.menu_copia.regiao_recortar": {
    "en": "Cut selected area",
    "pt": "Recortar área selecionada"
  },
  "ui.editor.masmorra.menu_copia.regiao_apagar": {
    "en": "Delete selected area",
    "pt": "Apagar área selecionada"
  },
  "ui.editor.masmorra.menu_copia.regiao_colar": {
    "en": "Paste area here",
    "pt": "Colar área aqui"
  },
  "ui.editor.masmorra.menu_copia.regiao_sala_parcial": {
    "en": "Select the whole room to copy or cut it.",
    "pt": "Selecione a sala inteira para copiá-la ou recortá-la."
  },
  "ui.editor.masmorra.menu_copia.regiao_objeto_parcial": {
    "en": "The selection cuts through an object. Expand it to include the whole object.",
    "pt": "A seleção atravessa um objeto. Amplie a área para incluí-lo por inteiro."
  },
  "ui.editor.masmorra.menu_copia.regiao_destino_invalido": {
    "en": "That destination overlaps existing objects or is outside the map.",
    "pt": "Esse destino sobrepõe objetos existentes ou fica fora do mapa."
  },
  "ui.editor.masmorra.ferramenta.select_hint": {
    "en": "Drag on an empty tile to select an area. Hold Shift to start over an object. Drag the selected area to move it; right-click for copy/cut/paste.",
    "pt": "Arraste sobre uma casa vazia para selecionar uma área. Segure Shift para começar sobre um objeto. Arraste a área selecionada para movê-la; clique com o botão direito para copiar, recortar ou colar."
  },
  "ui.editor.masmorra.canvas.frente": {
    "en": "FRONT",
    "pt": "FRENTE"
  },
  "ui.editor.masmorra.armadilha.efeito_rodada": {
    "en": " — round {n}",
    "pt": " — rodada {n}"
  },
  "ui.editor.masmorra.armadilha.efeito_dano": {
    "en": "{valor} damage{elemento}{rodada}{area}",
    "pt": "{valor} de dano{elemento}{rodada}{area}"
  },
  "ui.editor.masmorra.armadilha.em_area": {
    "en": " in an area",
    "pt": " em área"
  },
  "ui.editor.masmorra.armadilha.perde_movimento": {
    "en": "Loses movement",
    "pt": "Perde o movimento"
  },
  "ui.editor.masmorra.armadilha.perde_rodada": {
    "en": "Loses the turn",
    "pt": "Perde a rodada"
  },
  "ui.editor.masmorra.armadilha.aplica_veneno": {
    "en": "Applies the chosen poison",
    "pt": "Aplica o veneno escolhido"
  },
  "ui.editor.masmorra.armadilha.efeito_reduzir_con": {
    "en": "{valor} CON for {duracao} rounds{area}",
    "pt": "{valor} CON por {duracao} rodadas{area}"
  },
  "ui.editor.masmorra.armadilha.reducao": {
    "en": "reduction",
    "pt": "redução"
  },
  "ui.editor.masmorra.armadilha.algumas": {
    "en": "a few",
    "pt": "algumas"
  },
  "ui.editor.masmorra.armadilha.efeito_especial": {
    "en": "special effect",
    "pt": "efeito especial"
  },
  "ui.editor.masmorra.armadilha.sem_teste": {
    "en": "No standard save",
    "pt": "Sem teste padrão"
  },
  "ui.editor.masmorra.armadilha.sala_inteira": {
    "en": "Whole room",
    "pt": "Sala inteira"
  },
  "ui.editor.masmorra.armadilha.area_casa": {
    "en": "Area: {n} tile",
    "pt": "Área: {n} casa"
  },
  "ui.editor.masmorra.armadilha.area_casas": {
    "en": "Area: {n} tiles",
    "pt": "Área: {n} casas"
  },
  "ui.editor.masmorra.armadilha.alvo_casa": {
    "en": "Target on the tile",
    "pt": "Alvo na casa"
  },
  "ui.editor.masmorra.armadilha.duracao_rodadas": {
    "en": "{n} rounds",
    "pt": "{n} rodadas"
  },
  "ui.editor.masmorra.armadilha.duracao_sono": {
    "en": "Sleep: {n} rounds",
    "pt": "Sono: {n} rodadas"
  },
  "ui.editor.masmorra.armadilha.permanece": {
    "en": "Stays active",
    "pt": "Permanece ativa"
  },
  "ui.editor.masmorra.armadilha.uso_unico": {
    "en": "Single use",
    "pt": "Uso único"
  },
  "ui.editor.masmorra.armadilha.dano": {
    "en": "💥 Damage: {v}",
    "pt": "💥 Dano: {v}"
  },
  "ui.editor.masmorra.armadilha.custo": {
    "en": "🪙 Cost: {n} gold",
    "pt": "🪙 Custo: {n} ouro"
  },
  "ui.editor.masmorra.armadilha.sucesso_reduz": {
    "en": "🛡️ Success reduces the damage",
    "pt": "🛡️ Sucesso reduz o dano"
  },
  "ui.editor.masmorra.armadilha.exige_veneno": {
    "en": "☠️ Requires poison",
    "pt": "☠️ Exige veneno"
  },
  "ui.editor.masmorra.armadilha.veneno_opcional": {
    "en": "☠️ Optional poison",
    "pt": "☠️ Veneno opcional"
  },
  "ui.editor.masmorra.armadilha.revela": {
    "en": "👁️ Revealed after triggering",
    "pt": "👁️ Revela após ativar"
  },
  "ui.editor.masmorra.armadilha.escape": {
    "en": "↗️ Escape: {v}{cd}",
    "pt": "↗️ Escape: {v}{cd}"
  },
  "ui.editor.masmorra.armadilha.so_objeto": {
    "en": "📦 Only on an object/decoration",
    "pt": "📦 Só em objeto/decoração"
  },
  "ui.editor.masmorra.armadilha.efeitos": {
    "en": "Effects",
    "pt": "Efeitos"
  },
  "ui.editor.masmorra.maldicao.texto_carta": {
    "en": "Letter text...",
    "pt": "Texto da carta..."
  },
  "ui.editor.masmorra.maldicao.ao_ler": {
    "en": "curse when read",
    "pt": "maldição ao ler"
  },
  "ui.editor.masmorra.maldicao.sem": {
    "en": "No curse",
    "pt": "Sem maldição"
  },
  "ui.editor.masmorra.maldicao.escolhida": {
    "en": "Chosen curse",
    "pt": "Maldição escolhida"
  },
  "ui.editor.masmorra.maldicao.aleatoria_gravidade": {
    "en": "Random by severity",
    "pt": "Aleatória por gravidade"
  },
  "ui.editor.masmorra.maldicao.aplicada": {
    "en": "applied curse",
    "pt": "maldição aplicada"
  },
  "ui.editor.masmorra.maldicao.nao_progressiva": {
    "en": "Picks a non-progressive curse of this severity.",
    "pt": "Escolhe uma maldição não progressiva desta gravidade."
  },
  "ui.editor.masmorra.recompensa.xp": {
    "en": "XP (total, split among the living)",
    "pt": "XP (total, dividido entre os vivos)"
  },
  "ui.editor.masmorra.recompensa.renome": {
    "en": "renown (+/−)",
    "pt": "renome (+/−)"
  },
  "ui.editor.masmorra.recompensa.fatos": {
    "en": "extra markers (facts, comma-separated)",
    "pt": "marcadores extras (fatos, separados por vírgula)"
  },
  "ui.editor.masmorra.recompensa.fato": {
    "en": "marker (fact)",
    "pt": "marcador (fato)"
  },
  "ui.editor.masmorra.recompensa.se_falhar": {
    "en": "If the hostage dies: consequence",
    "pt": "Se o refém morrer: consequência"
  },
  "ui.editor.masmorra.recompensa.se_falhar_dica": {
    "en": "Applied once, immediately; the mission does not end.",
    "pt": "Aplicada uma vez, na hora; a missão não termina."
  },
  "ui.editor.masmorra.recompensa.alternativo": {
    "en": "Alternative objective (when the rescue fails)",
    "pt": "Objetivo alternativo (quando o resgate falha)"
  },
  "ui.editor.masmorra.recompensa.ouro": {
    "en": "gold (total, split)",
    "pt": "ouro (total, dividido)"
  },
  "ui.editor.masmorra.recompensa.itens": {
    "en": "reward items",
    "pt": "itens de recompensa"
  },
  "ui.editor.masmorra.recompensa.add_item": {
    "en": "+ item",
    "pt": "+ item"
  },
  "ui.editor.masmorra.design.sem_avisos": {
    "en": "No design warnings.",
    "pt": "Sem avisos de design."
  },
  "ui.editor.masmorra.design.avisos": {
    "en": "Design warnings ({n})",
    "pt": "Avisos de design ({n})"
  },
  "ui.editor.masmorra.termometro.titulo": {
    "en": "thermometer (power {poder})",
    "pt": "termômetro (poder {poder})"
  },
  "ui.editor.masmorra.termometro.total": {
    "en": "Total",
    "pt": "Total"
  },
  "ui.editor.masmorra.termometro.pior_sala": {
    "en": "Worst room",
    "pt": "Pior sala"
  },
  "ui.editor.masmorra.termometro.preview": {
    "en": "preview players:",
    "pt": "preview jogadores:"
  },
  "ui.editor.masmorra.canvas.fora_de_sala": {
    "en": "outside any room",
    "pt": "fora de sala"
  },
  "ui.editor.masmorra.canvas.sala_n": {
    "en": "room #{n}",
    "pt": "sala #{n}"
  },
  "ui.editor.masmorra.ponte.invalida": {
    "en": "The bridge must be straight, fit on the map, not overlap another bridge and connect points of the same height.",
    "pt": "A ponte precisa ser reta, caber no mapa, não sobrepor outra ponte e ligar pontos da mesma altura."
  },
  "ui.editor.masmorra.valid.carta_bau": {
    "en": "Chest card at {pos}",
    "pt": "Carta do baú em {pos}"
  },
  "ui.editor.masmorra.valid.carta_decor": {
    "en": "Decoration card at {pos}",
    "pt": "Carta da decoração em {pos}"
  },
  "ui.editor.masmorra.valid.carta_modo": {
    "en": "{rotulo}: invalid curse mode",
    "pt": "{rotulo}: modo de maldição inválido"
  },
  "ui.editor.masmorra.valid.carta_maldicao": {
    "en": "{rotulo}: invalid specific curse",
    "pt": "{rotulo}: maldição específica inválida"
  },
  "ui.editor.masmorra.valid.carta_gravidade": {
    "en": "{rotulo}: invalid curse severity",
    "pt": "{rotulo}: gravidade da maldição inválida"
  },
  "ui.editor.masmorra.valid.falta_entrada": {
    "en": "the entrance is missing",
    "pt": "falta a entrada"
  },
  "ui.editor.masmorra.valid.entrada_em_chao": {
    "en": "the entrance must be on floor",
    "pt": "entrada precisa estar em chão"
  },
  "ui.editor.masmorra.valid.entrada_abismo": {
    "en": "the entrance cannot be over an uncovered abyss: {pos}",
    "pt": "a entrada não pode ficar sobre um abismo sem ponte: {pos}"
  },
  "ui.editor.masmorra.valid.falta_spawn": {
    "en": "at least one hero starting position is missing",
    "pt": "falta ao menos uma posição inicial de herói"
  },
  "ui.editor.masmorra.valid.spawn_classe_invalida": {
    "en": "invalid starting class: {classe} at {pos}",
    "pt": "classe inicial inválida: {classe} em {pos}"
  },
  "ui.editor.masmorra.valid.spawn_classe_duplicada": {
    "en": "duplicate starting class: {classe}",
    "pt": "classe inicial duplicada: {classe}"
  },
  "ui.editor.masmorra.valid.spawn_em_parede": {
    "en": "starting position inside a wall: {pos}",
    "pt": "posição inicial em parede: {pos}"
  },
  "ui.editor.masmorra.valid.spawn_abismo": {
    "en": "starting position for {classe} is over an uncovered abyss: {pos}",
    "pt": "posição inicial de {classe} está sobre um abismo sem ponte: {pos}"
  },
  "ui.editor.masmorra.valid.sem_sala": {
    "en": "needs at least one room",
    "pt": "precisa de ao menos uma sala"
  },
  "ui.editor.masmorra.valid.sem_sala_entrada": {
    "en": "no room with role 'entrance'",
    "pt": "nenhuma sala com role 'entrance'"
  },
  "ui.editor.masmorra.valid.monstro_tipo_invalido": {
    "en": "invalid monster type: {tipo} at {pos}",
    "pt": "monstro tipo inválido: {tipo} em {pos}"
  },
  "ui.editor.masmorra.valid.monstro_em_parede": {
    "en": "monster inside a wall: {pos}",
    "pt": "monstro em parede: {pos}"
  },
  "ui.editor.masmorra.valid.monstro_abismo": {
    "en": "non-flying monster {tipo} starts over an uncovered abyss: {pos}",
    "pt": "monstro não voador {tipo} começa sobre um abismo sem ponte: {pos}"
  },
  "ui.editor.masmorra.valid.monstro_room_id": {
    "en": "monster at {pos} with nonexistent room_id: {room}",
    "pt": "monstro em {pos} com room_id inexistente: {room}"
  },
  "ui.editor.masmorra.valid.bau_em_parede": {
    "en": "chest inside a wall: {pos}",
    "pt": "baú em parede: {pos}"
  },
  "ui.editor.masmorra.valid.item_invalido_bau": {
    "en": "invalid item: {id} in the chest at {pos}",
    "pt": "item inválido: {id} no baú em {pos}"
  },
  "ui.editor.masmorra.valid.armadilha_tipo_invalido": {
    "en": "invalid trap type: {tipo} at {pos}",
    "pt": "armadilha tipo inválido: {tipo} em {pos}"
  },
  "ui.editor.masmorra.valid.armadilha_so_objeto": {
    "en": "{tipo} at {pos} can only be placed on a decoration/object",
    "pt": "{tipo} em {pos} só pode ser colocado em uma decoração/objeto"
  },
  "ui.editor.masmorra.valid.armadilha_em_parede": {
    "en": "trap inside a wall: {pos}",
    "pt": "armadilha em parede: {pos}"
  },
  "ui.editor.masmorra.valid.armadilha_cd": {
    "en": "{tipo} at {pos} with invalid DC: {cd}",
    "pt": "{tipo} em {pos} com CD inválida: {cd}"
  },
  "ui.editor.masmorra.valid.armadilha_area": {
    "en": "{tipo} at {pos} with invalid area radius",
    "pt": "{tipo} em {pos} com raio de área inválido"
  },
  "ui.editor.masmorra.valid.armadilha_duracao": {
    "en": "{tipo} at {pos} with invalid sleep duration",
    "pt": "{tipo} em {pos} com duração de sono inválida"
  },
  "ui.editor.masmorra.valid.armadilha_dano": {
    "en": "{tipo} at {pos} with invalid damage: {dano}",
    "pt": "{tipo} em {pos} com dano inválido: {dano}"
  },
  "ui.editor.masmorra.valid.armadilha_veneno": {
    "en": "{tipo} at {pos} without a valid poison",
    "pt": "{tipo} em {pos} sem veneno válido"
  },
  "ui.editor.masmorra.valid.armadilha_tp_saida": {
    "en": "teleport trap at {pos} without an exit on floor",
    "pt": "armadilha de teletransporte em {pos} sem saída em chão"
  },
  "ui.editor.masmorra.valid.maldicao_modo": {
    "en": "armadilha_maldicao at {pos} with invalid mode",
    "pt": "armadilha_maldicao em {pos} com modo inválido"
  },
  "ui.editor.masmorra.valid.maldicao_sem": {
    "en": "armadilha_maldicao at {pos} without a valid curse",
    "pt": "armadilha_maldicao em {pos} sem maldição válida"
  },
  "ui.editor.masmorra.valid.maldicao_gravidade": {
    "en": "armadilha_maldicao at {pos} with invalid severity",
    "pt": "armadilha_maldicao em {pos} com gravidade inválida"
  },
  "ui.editor.masmorra.valid.prisioneiro_em_parede": {
    "en": "prisoner inside a wall: {pos}",
    "pt": "prisioneiro em parede: {pos}"
  },
  "ui.editor.masmorra.valid.porta_nao_door": {
    "en": "declared door is not a DOOR tile: {porta}",
    "pt": "porta declarada não é tile DOOR: {porta}"
  },
  "ui.editor.masmorra.valid.poucas_casas": {
    "en": "fewer than 6 floor tiles reachable from the entrance",
    "pt": "menos de 6 casas de chão alcançáveis da entrada"
  },
  "ui.editor.masmorra.valid.spawn_inacessivel": {
    "en": "unreachable starting position: {classe} at {pos}",
    "pt": "posição inicial inacessível: {classe} em {pos}"
  },
  "ui.editor.masmorra.valid.objetivo_saida": {
    "en": "the all_heroes_at_exit objective requires an exit",
    "pt": "o objetivo all_heroes_at_exit exige uma saída"
  },
  "ui.editor.masmorra.valid.decor_tipo_invalido": {
    "en": "invalid decoration type: {tipo} at {pos}",
    "pt": "decoração tipo inválido: {tipo} em {pos}"
  },
  "ui.editor.masmorra.valid.placa_sem_mensagem": {
    "en": "plaque {id} at {pos} needs a message",
    "pt": "placa {id} em {pos} precisa de uma mensagem"
  },
  "ui.editor.masmorra.valid.placa_longa": {
    "en": "plaque {id} at {pos} exceeds 600 characters",
    "pt": "placa {id} em {pos} excede 600 caracteres"
  },
  "ui.editor.masmorra.valid.decor_parede_fora": {
    "en": "wall decoration {tipo} must be on a wall at {x},{y}",
    "pt": "decoração de parede {tipo} precisa estar em uma parede em {x},{y}"
  },
  "ui.editor.masmorra.valid.decor_parede_face": {
    "en": "wall decoration {tipo} must face an adjacent floor tile at {x},{y}",
    "pt": "decoração de parede {tipo} precisa apontar para um chão adjacente em {x},{y}"
  },
  "ui.editor.masmorra.valid.decor_parede_sobrepostas": {
    "en": "overlapping decorations on the same wall face at {x},{y}",
    "pt": "decorações sobrepostas na mesma face de parede em {x},{y}"
  },
  "ui.editor.masmorra.valid.loot_item_invalido": {
    "en": "invalid loot item: {id} in the decoration at {pos}",
    "pt": "item de loot inválido: {id} na decoração em {pos}"
  },
  "ui.editor.masmorra.valid.decor_fora_chao": {
    "en": "decoration {tipo} off the floor at {x},{y}",
    "pt": "decoração {tipo} fora do chão em {x},{y}"
  },
  "ui.editor.masmorra.valid.decor_sobrepostas": {
    "en": "overlapping decorations at {x},{y}",
    "pt": "decorações sobrepostas em {x},{y}"
  },
  "ui.editor.masmorra.valid.bau_armadilha_monstro": {
    "en": "trapped chest at {pos} with an invalid monster",
    "pt": "baú-armadilha em {pos} com monstro inválido"
  },
  "ui.editor.masmorra.valid.decor_trap_invalida": {
    "en": "invalid decoration trap at {pos}",
    "pt": "armadilha de decoração inválida em {pos}"
  },
  "ui.editor.masmorra.valid.decor_trap_cd": {
    "en": "{tipo} on the decoration at {pos} with invalid DC",
    "pt": "{tipo} na decoração em {pos} com CD inválida"
  },
  "ui.editor.masmorra.valid.decor_trap_area": {
    "en": "{tipo} on the decoration at {pos} with invalid area radius",
    "pt": "{tipo} na decoração em {pos} com raio de área inválido"
  },
  "ui.editor.masmorra.valid.decor_trap_duracao": {
    "en": "{tipo} on the decoration at {pos} with invalid sleep duration",
    "pt": "{tipo} na decoração em {pos} com duração de sono inválida"
  },
  "ui.editor.masmorra.valid.decor_trap_dano": {
    "en": "{tipo} on the decoration at {pos} with invalid damage",
    "pt": "{tipo} na decoração em {pos} com dano inválido"
  },
  "ui.editor.masmorra.valid.decor_trap_veneno": {
    "en": "{tipo} on the decoration at {pos} without a valid poison",
    "pt": "{tipo} na decoração em {pos} sem veneno válido"
  },
  "ui.editor.masmorra.valid.decor_trap_tp_saida": {
    "en": "teleport trap on the decoration at {pos} without an exit on floor",
    "pt": "armadilha de teletransporte na decoração em {pos} sem saída em chão"
  },
  "ui.editor.masmorra.valid.decor_maldicao_modo": {
    "en": "decoration trap at {pos} with invalid curse mode",
    "pt": "armadilha de decoração em {pos} com modo de maldição inválido"
  },
  "ui.editor.masmorra.valid.decor_maldicao_sem": {
    "en": "decoration trap at {pos} without a valid curse",
    "pt": "armadilha de decoração em {pos} sem maldição válida"
  },
  "ui.editor.masmorra.valid.decor_maldicao_gravidade": {
    "en": "decoration trap at {pos} with invalid severity",
    "pt": "armadilha de decoração em {pos} com gravidade inválida"
  },
  "ui.editor.masmorra.valid.porta_cond_invalida": {
    "en": "invalid door opening condition: {chave}",
    "pt": "condição de abertura em porta inválida: {chave}"
  },
  "ui.editor.masmorra.valid.porta_estilo_invalido": {
    "en": "invalid style on door {chave}",
    "pt": "estilo inválido na porta {chave}"
  },
  "ui.editor.masmorra.valid.porta_cond_tipo": {
    "en": "invalid door condition type at {chave}",
    "pt": "tipo de condição de porta inválido em {chave}"
  },
  "ui.editor.masmorra.valid.porta_item_chave": {
    "en": "invalid key item on door {chave}: {id}",
    "pt": "item-chave inválido na porta {chave}: {id}"
  },
  "ui.editor.masmorra.valid.porta_licao": {
    "en": "door {chave} points to a lesson that does not exist or has no task",
    "pt": "porta {chave} aponta para uma lição que não existe ou não tem tarefa"
  },
  "ui.editor.masmorra.valid.porta_sem_chaves": {
    "en": "door {chave} without valid key objects",
    "pt": "porta {chave} sem objetos-chave válidos"
  },
  "ui.editor.masmorra.valid.porta_chave_repetida": {
    "en": "door {chave} repeats a key object",
    "pt": "porta {chave} repete um objeto-chave"
  },
  "ui.editor.masmorra.valid.porta_modo_chaves": {
    "en": "invalid key-object mode on door {chave}",
    "pt": "modo de objetos-chave inválido na porta {chave}"
  },
  "ui.editor.masmorra.valid.porta_objeto_nao_chave": {
    "en": "object {id} at {pos} of door {chave} must be marked as a key object",
    "pt": "objeto {id} em {pos} da porta {chave} precisa estar marcado como objeto-chave"
  },
  "ui.editor.masmorra.valid.passagem_id": {
    "en": "duplicate or empty secret passage id",
    "pt": "id de passagem secreta duplicado ou vazio"
  },
  "ui.editor.masmorra.valid.passagem_parede": {
    "en": "secret passage {id} at {pos} must be on a wall",
    "pt": "passagem secreta {id} em {pos} deve ficar em uma parede"
  },
  "ui.editor.masmorra.valid.passagem_textura": {
    "en": "invalid secret passage texture at {pos}",
    "pt": "textura da passagem secreta em {pos} inválida"
  },
  "ui.editor.masmorra.valid.passagem_chave_invalida": {
    "en": "passage at {pos} with an invalid key decoration",
    "pt": "passagem em {pos} com decoração-chave inválida"
  },
  "ui.editor.masmorra.valid.passagem_sem_chave": {
    "en": "secret passage at {pos} without a key decoration",
    "pt": "passagem secreta em {pos} sem decoração-chave"
  },
  "ui.editor.masmorra.valid.fala_em_parede": {
    "en": "NPC line inside a wall: {pos}",
    "pt": "fala de NPC em parede: {pos}"
  },
  "ui.editor.masmorra.valid.fala_sem_texto": {
    "en": "NPC line at {pos} without text",
    "pt": "fala de NPC em {pos} sem texto"
  },
  "ui.editor.masmorra.valid.fala_gatilho": {
    "en": "NPC line at {pos} with invalid trigger: {tipo}",
    "pt": "fala de NPC em {pos} com gatilho inválido: {tipo}"
  },
  "ui.editor.masmorra.valid.licao_manual": {
    "en": "lesson {id} at {pos} cannot have a manual trigger",
    "pt": "lição {id} em {pos} não pode ter gatilho manual"
  },
  "ui.editor.masmorra.valid.licao_classe": {
    "en": "lesson {id} at {pos} with invalid class: {classe}",
    "pt": "lição {id} em {pos} com classe inválida: {classe}"
  },
  "ui.editor.masmorra.valid.todas_classes": {
    "en": "all classes",
    "pt": "todas as classes"
  },
  "ui.editor.masmorra.valid.licao_ordem_duplicada": {
    "en": "two lessons with the same order {ordem} for {classe}",
    "pt": "duas lições com a mesma ordem {ordem} para {classe}"
  },
  "ui.editor.masmorra.valid.licao_tarefa": {
    "en": "lesson {id} at {pos} with invalid task: {tipo}",
    "pt": "lição {id} em {pos} com tarefa inválida: {tipo}"
  },
  "ui.editor.masmorra.valid.licao_sem_texto_curto": {
    "en": "lesson {id} at {pos} without short text",
    "pt": "lição {id} em {pos} sem texto curto"
  },
  "ui.editor.masmorra.valid.licao_alvo": {
    "en": "lesson {id}: target should be an x,y tile",
    "pt": "lição {id}: alvo deveria ser uma casa x,y"
  },
  "ui.editor.masmorra.valid.guia_muitos": {
    "en": "lesson {id}: the guide accepts at most {max} steps",
    "pt": "lição {id}: o guia aceita no máximo {max} passos"
  },
  "ui.editor.masmorra.valid.guia_sem_texto": {
    "en": "lesson {id}: guide step {n} has no text",
    "pt": "lição {id}: o passo {n} do guia está sem texto"
  },
  "ui.editor.masmorra.valid.guia_ui_invalida": {
    "en": "lesson {id}: step {n} points to an invalid element ({ui})",
    "pt": "lição {id}: o passo {n} aponta para um elemento inválido ({ui})"
  },
  "ui.editor.masmorra.valid.guia_dicas": {
    "en": "lesson {id}: step {n} has more than {max} hints",
    "pt": "lição {id}: o passo {n} tem mais de {max} dicas"
  },
  "ui.editor.masmorra.valid.guia_conclui_invalido": {
    "en": "lesson {id}: step {n} completes on an unknown action ({tipo})",
    "pt": "lição {id}: o passo {n} conclui com uma ação desconhecida ({tipo})"
  },
  "ui.editor.masmorra.valid.guia_ultimo_conclui": {
    "en": "lesson {id}: the last step ({n}) should not complete on an action — the task ends the lesson",
    "pt": "lição {id}: o último passo ({n}) não deve concluir por ação — quem encerra a lição é a tarefa"
  },
  "ui.editor.masmorra.guia.titulo": { "en": "Guided steps", "pt": "Passos guiados" },
  "ui.editor.masmorra.guia.titulo_passo": { "en": "Step title (optional)", "pt": "Título do passo (opcional)" },
  "ui.editor.masmorra.guia.dica_secao": { "en": "Each step shows in the lesson window with a highlight on screen. The task ends the last step.", "pt": "Cada passo aparece na janela da lição, com um destaque na tela. O último passo é encerrado pela tarefa." },
  "ui.editor.masmorra.guia.passo_n": { "en": "Step {n}", "pt": "Passo {n}" },
  "ui.editor.masmorra.guia.texto": { "en": "Instruction (up to 15 words)", "pt": "Instrução (até 15 palavras)" },
  "ui.editor.masmorra.guia.porque": { "en": "Why (optional)", "pt": "Por quê (opcional)" },
  "ui.editor.masmorra.guia.destacar": { "en": "Highlight on screen", "pt": "Destacar na tela" },
  "ui.editor.masmorra.guia.destacar_nenhum": { "en": "Nothing", "pt": "Nada" },
  "ui.editor.masmorra.guia.valor_id": { "en": "id (e.g. mira_certeira)", "pt": "id (ex.: mira_certeira)" },
  "ui.editor.masmorra.guia.valor_casa": { "en": "x,y (e.g. 5,15)", "pt": "x,y (ex.: 5,15)" },
  "ui.editor.masmorra.guia.dica_n": { "en": "Hint {n} (shows if the player stalls)", "pt": "Dica {n} (aparece se o jogador demora)" },
  "ui.editor.masmorra.guia.conclui_com": { "en": "Advances by itself when the player…", "pt": "Avança sozinho quando o jogador…" },
  "ui.editor.masmorra.guia.conclui_nenhum": { "en": "(\"Got it\" button)", "pt": "(botão \"Entendi\")" },
  "ui.editor.masmorra.guia.alvo_opcional": { "en": "target (optional)", "pt": "alvo (opcional)" },
  "ui.editor.masmorra.guia.adicionar": { "en": "+ Step", "pt": "+ Passo" },
  "ui.editor.masmorra.guia.subir": { "en": "Move step up", "pt": "Subir passo" },
  "ui.editor.masmorra.guia.descer": { "en": "Move step down", "pt": "Descer passo" },
  "ui.editor.masmorra.guia.remover": { "en": "Remove step", "pt": "Remover passo" },
  "ui.editor.masmorra.guia.do_dicionario": { "en": "🔑 Text from the game dictionary (generated). To edit it, convert it to free text:", "pt": "🔑 Texto do dicionário do jogo (gerado). Para editar, converta em texto livre:" },
  "ui.editor.masmorra.guia.converter": { "en": "Convert to free text", "pt": "Converter em texto livre" },
  "ui.editor.masmorra.guia.limite": { "en": "Limit of {max} steps.", "pt": "Limite de {max} passos." },
  "ui.editor.masmorra.valid.material_invalido": {
    "en": "invalid material: {id}",
    "pt": "material inválido: {id}"
  },
  "ui.editor.masmorra.valid.material_parede_fora": {
    "en": "wall material {id} outside a wall at {chave}",
    "pt": "material de parede {id} fora de parede em {chave}"
  },
  "ui.editor.masmorra.valid.material_piso_fora": {
    "en": "floor material {id} outside floor at {chave}",
    "pt": "material de piso {id} fora de chão em {chave}"
  },
  "ui.editor.masmorra.valid.rodamoinho_2x2": {
    "en": "deep whirlpool must occupy at least one continuous 2x2 area",
    "pt": "rodamoinho profundo precisa ocupar no mínimo uma área contínua de 2x2 casas"
  },
  "ui.editor.masmorra.valid.ponte_id": {
    "en": "bridge with duplicate or empty id",
    "pt": "ponte com id duplicado ou vazio"
  },
  "ui.editor.masmorra.valid.ponte_reta": {
    "en": "bridge {id} must be straight and have distinct start/end",
    "pt": "ponte {id} precisa ser reta e ter início/fim distintos"
  },
  "ui.editor.masmorra.valid.ponte_fora": {
    "en": "bridge {id} ({inicio}→{fim}) outside the grid",
    "pt": "ponte {id} ({inicio}→{fim}) fora do grid"
  },
  "ui.editor.masmorra.valid.ponte_extremos": {
    "en": "bridge {id} ({inicio}→{fim}) must start and end on floor or a door",
    "pt": "ponte {id} ({inicio}→{fim}) precisa começar e terminar em chão ou porta"
  },
  "ui.editor.masmorra.valid.ponte_alturas": {
    "en": "bridge {id} ({inicio}→{fim}) connects different heights",
    "pt": "ponte {id} ({inicio}→{fim}) liga alturas diferentes"
  },
  "ui.editor.masmorra.valid.pontes_sobrepostas": {
    "en": "overlapping bridges at {chave}",
    "pt": "pontes sobrepostas em {chave}"
  },
  "ui.editor.masmorra.valid.elevacao_fora": {
    "en": "elevation outside the grid at {chave}",
    "pt": "elevação fora do grid em {chave}"
  },
  "ui.editor.masmorra.valid.elevacao_nao_chao": {
    "en": "elevation on a tile that is not floor: {chave}",
    "pt": "elevação em casa que não é chão: {chave}"
  },
  "ui.editor.masmorra.valid.elevacao_invalida": {
    "en": "invalid elevation at {chave}",
    "pt": "elevação inválida em {chave}"
  },
  "ui.editor.masmorra.valid.altura_parede_fora": {
    "en": "wall height outside the grid at {chave}",
    "pt": "altura de parede fora do grid em {chave}"
  },
  "ui.editor.masmorra.valid.altura_parede_nao_parede": {
    "en": "wall height on a tile that is not a wall: {chave}",
    "pt": "altura de parede em casa que não é parede: {chave}"
  },
  "ui.editor.masmorra.valid.altura_parede_invalida": {
    "en": "invalid wall height at {chave}",
    "pt": "altura de parede inválida em {chave}"
  },
  "ui.editor.masmorra.valid.transicao_invalida": {
    "en": "invalid height transition",
    "pt": "transição de altura inválida"
  },
  "ui.editor.masmorra.status.valida": {
    "en": "✓ valid — ready to save",
    "pt": "✓ válida — pronta para salvar"
  },
  "ui.editor.masmorra.status.problemas": {
    "en": "✗ {n} problem(s): {lista}{mais}",
    "pt": "✗ {n} problema(s): {lista}{mais}"
  },
  "ui.editor.masmorra.design.r4": {
    "en": "R4: room {sala} is cut off from the main map.",
    "pt": "R4: sala {sala} isolada do mapa principal."
  },
  "ui.editor.masmorra.design.r7": {
    "en": "R7: room {sala} is locked but has no door. The game will unlock it when the map loads.",
    "pt": "R7: sala {sala} está trancada, mas não tem porta. O jogo vai destrancá-la ao carregar o mapa."
  },
  "ui.editor.masmorra.design.r2r5_sem_boss": {
    "en": "R2/R5: no room with role 'boss' (rules skipped).",
    "pt": "R2/R5: sem sala com role 'boss' (regras puladas)."
  },
  "ui.editor.masmorra.design.r2": {
    "en": "R2: boss only {dist} room(s) from the spawn (min {min}).",
    "pt": "R2: boss a só {dist} sala(s) do spawn (mín {min})."
  },
  "ui.editor.masmorra.design.r5": {
    "en": "R5: no rest room (low CR) right before the boss.",
    "pt": "R5: sem sala de descanso (ND baixo) logo antes do boss."
  },
  "ui.editor.masmorra.design.r1": {
    "en": "R1: single route — no alternative path to the boss (bottleneck at {gargalos}).",
    "pt": "R1: rota única — sem caminho alternativo até o boss (gargalo em {gargalos})."
  },
  "ui.editor.masmorra.design.r3r6_sem_obrigatoria": {
    "en": "R3/R6: no room marked as required (critical route).",
    "pt": "R3/R6: nenhuma sala marcada como obrigatória (rota crítica)."
  },
  "ui.editor.masmorra.design.r6": {
    "en": "R6: heavy critical route (average CR {media} > cap {teto}).",
    "pt": "R6: rota crítica pesada (ND médio {media} > teto {teto})."
  },
  "ui.editor.masmorra.design.r3": {
    "en": "R3: CR spike between rooms {a} and {b} (Δ={delta}).",
    "pt": "R3: pico de ND entre salas {a} e {b} (Δ={delta})."
  },
  "ui.editor.masmorra.salvar.nome_padrao": {
    "en": "Dungeon",
    "pt": "Masmorra"
  },
  "ui.editor.masmorra.salvar.invalida": {
    "en": "Invalid dungeon:\n- {lista}",
    "pt": "Masmorra inválida:\n- {lista}"
  },
  "ui.editor.masmorra.salvar.salvando": {
    "en": "Saving to dungeons/…",
    "pt": "Salvando em dungeons/…"
  },
  "ui.editor.masmorra.salvar.salva": {
    "en": "✓ saved to dungeons/{arquivo} — available in the Campaign tab",
    "pt": "✓ salva em dungeons/{arquivo} — disponível na aba Campanha"
  },
  "ui.editor.masmorra.salvar.offline": {
    "en": "⚠ server offline ({erro}) — downloaded to Downloads",
    "pt": "⚠ servidor offline ({erro}) — baixada em Downloads"
  },
  "ui.editor.masmorra.salvar.teste_sem_servidor": {
    "en": "Start the server to test the dungeon.",
    "pt": "Inicie o servidor para testar a masmorra."
  },
  "ui.editor.masmorra.salvar.teste_invalida": {
    "en": "Fix the dungeon before testing:\n- {lista}",
    "pt": "Corrija a masmorra antes de testar:\n- {lista}"
  },
  "ui.editor.masmorra.salvar.teste_falhou": {
    "en": "Could not start the test: {erro}",
    "pt": "Não foi possível iniciar o teste: {erro}"
  },
  "ui.editor.masmorra.salvar.json_invalido": {
    "en": "Invalid JSON: {erro}",
    "pt": "JSON inválido: {erro}"
  },
  "ui.editor.masmorra.direcao.norte": {
    "en": "↑ north",
    "pt": "↑ norte"
  },
  "ui.editor.masmorra.direcao.leste": {
    "en": "→ east",
    "pt": "→ leste"
  },
  "ui.editor.masmorra.direcao.sul": {
    "en": "↓ south",
    "pt": "↓ sul"
  },
  "ui.editor.masmorra.direcao.oeste": {
    "en": "← west",
    "pt": "← oeste"
  },
  "ui.editor.masmorra.painel.tamanho_casas": {
    "en": "{w}×{h} squares",
    "pt": "{w}×{h} casas"
  },
  "ui.editor.masmorra.armadilha.so_ponte": {
    "en": "🌉 Bridge only, with a floor 1 level below",
    "pt": "🌉 Só em ponte com piso inferior 1 nível abaixo"
  },
  "ui.editor.masmorra.painel.armadilha_permanente": {
    "en": "permanent trap — can trigger again until disarmed",
    "pt": "armadilha permanente — pode disparar novamente até ser desarmada"
  },
  "ui.editor.masmorra.painel.armadilha_permanente_curta": {
    "en": "permanent trap — triggers again until disarmed",
    "pt": "armadilha permanente — dispara novamente até ser desarmada"
  },
  "ui.editor.masmorra.painel.permanente_xp": {
    "en": "Grants no XP when triggered; successfully disarming it grants double.",
    "pt": "Não concede XP ao disparar; desarmá-la com sucesso concede o dobro."
  },
  "ui.editor.masmorra.painel.bau_permanente_xp": {
    "en": "A permanent trap grants no XP when triggered; successfully disarming it grants double.",
    "pt": "Armadilha permanente não concede XP ao disparar; desarmá-la com sucesso concede o dobro."
  },
  "ui.editor.masmorra.valid.armadilha_permanente_invalido": {
    "en": "{tipo} at {pos} with invalid permanent flag",
    "pt": "{tipo} em {pos} com permanente inválido"
  },
  "ui.editor.masmorra.valid.chao_permanente": {
    "en": "chao_illusorio at {pos} cannot be permanent because the bridge collapses when triggered",
    "pt": "chao_illusorio em {pos} não pode ser permanente porque a ponte colapsa no disparo"
  },
  "ui.editor.masmorra.valid.chao_sem_ponte": {
    "en": "chao_illusorio at {pos} must be on a bridge",
    "pt": "chao_illusorio em {pos} precisa estar sobre uma ponte"
  },
  "ui.editor.masmorra.valid.chao_ponte_diferente": {
    "en": "chao_illusorio at {pos} is linked to a different bridge",
    "pt": "chao_illusorio em {pos} está vinculado a uma ponte diferente"
  },
  "ui.editor.masmorra.valid.chao_sem_piso": {
    "en": "chao_illusorio at {pos} needs FLOOR directly below",
    "pt": "chao_illusorio em {pos} precisa ter FLOOR diretamente abaixo"
  },
  "ui.editor.masmorra.valid.chao_sem_queda": {
    "en": "chao_illusorio at {pos} needs at least 1 level of drop",
    "pt": "chao_illusorio em {pos} precisa ter pelo menos 1 nível de queda"
  },
  "ui.editor.masmorra.valid.grade_esgoto_sem_ponte": {
    "en": "sewer grate at {pos} needs a walkable cover",
    "pt": "grade de esgoto em {pos} precisa ter uma cobertura pisável"
  },
  "ui.editor.masmorra.valid.grade_esgoto_sem_queda": {
    "en": "sewer grate at {pos} needs lower FLOOR beneath a higher surrounding floor",
    "pt": "grade de esgoto em {pos} precisa cobrir FLOOR mais baixo que o piso ao redor"
  },
  "ui.editor.masmorra.valid.grade_esgoto_abismo": {
    "en": "sewer grate at {pos} cannot open over the abyss",
    "pt": "grade de esgoto em {pos} não pode abrir sobre o abismo"
  },
  "ui.editor.masmorra.valid.bau_permanente_invalido": {
    "en": "trapped chest at {pos} with invalid permanent flag",
    "pt": "baú-armadilha em {pos} com permanente inválido"
  },
  "ui.editor.masmorra.valid.bau_permanente_sem_monstro": {
    "en": "trapped chest at {pos} without a monster type",
    "pt": "baú-armadilha em {pos} sem tipo de monstro"
  },
  "ui.editor.masmorra.valid.decor_trap_permanente_invalido": {
    "en": "{tipo} in the decoration at {pos} with invalid permanent flag",
    "pt": "{tipo} na decoração em {pos} com permanente inválido"
  },
  "ui.editor.masmorra.valid.decor_chao_permanente": {
    "en": "chao_illusorio in the decoration at {pos} cannot be permanent",
    "pt": "chao_illusorio na decoração em {pos} não pode ser permanente"
  },
  "ui.editor.masmorra.hostilidade.titulo": {
    "en": "Hostility for this placement",
    "pt": "Hostilidade desta colocação"
  },
  "ui.editor.masmorra.hostilidade.so_este": {
    "en": "This choice applies only to this monster on the map.",
    "pt": "Esta escolha vale só para este monstro no mapa."
  },
  "ui.editor.masmorra.hostilidade.bestiario": {
    "en": "Use the Bestiary default",
    "pt": "Usar padrão do Bestiário"
  },
  "ui.editor.masmorra.hostilidade.nenhuma": {
    "en": "No hostility",
    "pt": "Sem hostilidade"
  },
  "ui.editor.masmorra.hostilidade.escolher": {
    "en": "Choose hostility for this monster",
    "pt": "Escolher hostilidade para este monstro"
  },
  "ui.editor.masmorra.hostilidade.todos": {
    "en": "Hostile to all monsters",
    "pt": "Hostil a todos os monstros"
  },
  "ui.editor.masmorra.hostilidade.subtipos": {
    "en": "Subtypes ({n})",
    "pt": "Subtipos ({n})"
  },
  "ui.editor.masmorra.hostilidade.criaturas": {
    "en": "Specific creatures ({n})",
    "pt": "Criaturas específicas ({n})"
  },
  "ui.editor.masmorra.hostilidade.ou": {
    "en": "Filters are combined with OR.",
    "pt": "Os filtros são combinados por OU."
  },
  "ui.editor.subtipo.animal": {
    "en": "Animal",
    "pt": "Animal"
  },
  "ui.editor.subtipo.abissal": {
    "en": "Abyssal",
    "pt": "Abissal"
  },
  "ui.editor.subtipo.aberracao": {
    "en": "Aberration",
    "pt": "Aberração"
  },
  "ui.editor.subtipo.besta_magica": {
    "en": "Magical Beast",
    "pt": "Besta Mágica"
  },
  "ui.editor.subtipo.construto": {
    "en": "Construct",
    "pt": "Construto"
  },
  "ui.editor.subtipo.morto_vivo": {
    "en": "Undead",
    "pt": "Morto-Vivo"
  },
  "ui.editor.subtipo.vegetal": {
    "en": "Plant",
    "pt": "Vegetal"
  },
  "ui.editor.subtipo.raca_padrao": {
    "en": "Standard Race",
    "pt": "Raça Padrão"
  },
  "ui.editor.masmorra.integ.gas_fora_de_sala": {"en":"Gas Chamber {id} is outside any drawn room: the gas will fill the closed area around it (walls and doors limit it). Draw a room there if you want a different area.","pt":"A Câmara de Gás {id} está fora de qualquer sala desenhada: o gás vai encher a área fechada em volta dela (paredes e portas limitam). Desenhe uma sala ali se quiser outra área."},
  "ui.editor.masmorra.integ.teto_fora_de_sala": {"en":"Crushing Ceiling {id} is outside any drawn room and will do nothing. Draw a room around it.","pt":"O Teto Esmagador {id} está fora de qualquer sala desenhada e não vai fazer nada. Desenhe uma sala em volta dele."},
  "ui.editor.masmorra.integ.desliga_inexistente": {"en":"Object {id} disables trap {trap}, which does not exist on this map.","pt":"O objeto {id} desliga a armadilha {trap}, que não existe neste mapa."},
  "ui.editor.masmorra.integ.objetivo_sem_alvo": {"en":"An objective asks to kill the target, but no monster is marked as target.","pt":"Um objetivo pede para matar o alvo, mas nenhum monstro está marcado como alvo."},
  "ui.editor.masmorra.integ.objetivo_sem_bau_chave": {"en":"An objective asks to open the key chest, but no chest or object is marked as key.","pt":"Um objetivo pede para abrir o baú-chave, mas nenhum baú ou objeto está marcado como chave."},
  "ui.editor.masmorra.integ.objetivo_sem_refem": {"en":"An objective asks for a rescue, but there is no hostage on the map.","pt":"Um objetivo pede um resgate, mas não há refém no mapa."},
  "ui.editor.masmorra.integ.objetivo_sem_saida": {"en":"An objective asks to reach the exit, but the map has no exit.","pt":"Um objetivo pede para chegar à saída, mas o mapa não tem saída."},
  "ui.editor.masmorra.integ.inalcancavel": {"en":"{peca} cannot be reached from the entrance (walking over floor, doors and secret passages).","pt":"{peca} não pode ser alcançado(a) a partir da entrada (andando por chão, portas e passagens secretas)."},
  "ui.editor.masmorra.integ.peca_na_parede": {"en":"{peca} is on a wall or outside the map.","pt":"{peca} está em cima de uma parede ou fora do mapa."},
  "ui.editor.masmorra.integ.peca.saida": {"en":"The exit","pt":"A saída"},
  "ui.editor.masmorra.integ.peca.bau_chave": {"en":"The key chest","pt":"O baú-chave"},
  "ui.editor.masmorra.integ.peca.alvo": {"en":"The target monster","pt":"O monstro-alvo"},
  "ui.editor.masmorra.integ.peca.refem": {"en":"A hostage","pt":"Um refém"},
  "ui.editor.masmorra.integ.peca.objeto_chave": {"en":"A key object","pt":"Um objeto-chave"},
  "ui.editor.masmorra.integ.peca.monstro": {"en":"A monster","pt":"Um monstro"},
  "ui.editor.masmorra.integ.peca.bau": {"en":"A chest","pt":"Um baú"},
  "ui.editor.masmorra.integ.peca.armadilha": {"en":"A trap","pt":"Uma armadilha"},
  "ui.editor.masmorra.integ.botao": {"en":"🔍 Check integrity","pt":"🔍 Verificar integridade"},
  "ui.editor.masmorra.integ.titulo": {"en":"Integrity ({n})","pt":"Integridade ({n})"},
  "ui.editor.masmorra.integ.ok": {"en":"✅ Integrity: nothing wrong found.","pt":"✅ Integridade: nada de errado encontrado."},
  "ui.editor.masmorra.integ.verificando": {"en":"Checking…","pt":"Verificando…"},
  "ui.editor.masmorra.integ.sem_servidor": {"en":"Integrity check needs the editor opened through the game server.","pt":"A verificação de integridade precisa do editor aberto pelo servidor do jogo."},
  "ui.editor.masmorra.integ.erro": {"en":"Could not check: {erro}","pt":"Não foi possível verificar: {erro}"},
  "ui.editor.topo.aba.livro": {"en": "📖 Book", "pt": "📖 Livro"},
  "ui.editor.livro.sem_servidor": {"en": "The Book needs the editor opened through the game server.", "pt": "O Livro precisa do editor aberto pelo servidor do jogo."},
  "ui.editor.livro.erro": {"en": "It did not work: {erro}", "pt": "Não deu certo: {erro}"},
  "ui.editor.livro.carregando": {"en": "Reading the campaign…", "pt": "Lendo a campanha…"},
  "ui.editor.livro.nenhuma": {"en": "No campaign organised yet. Create the first one by choosing which destinations belong to it.", "pt": "Nenhuma campanha organizada ainda. Crie a primeira escolhendo quais destinos fazem parte dela."},
  "ui.editor.livro.vazia": {"en": "This campaign has no destinations.", "pt": "Esta campanha não tem destinos."},
  "ui.editor.livro.arquivo_ilegivel": {"en": "The file campanhas_mapa.json cannot be read. Nothing will be saved until it is fixed.", "pt": "O arquivo campanhas_mapa.json está ilegível. Nada será gravado até ele ser corrigido."},
  "ui.editor.livro.criar": {"en": "+ New campaign", "pt": "+ Nova campanha"},
  "ui.editor.livro.organizar": {"en": "Organise campaign", "pt": "Organizar campanha"},
  "ui.editor.livro.atualizar": {"en": "↻ Refresh", "pt": "↻ Atualizar"},
  "ui.editor.livro.visao.livro": {"en": "Book", "pt": "Livro"},
  "ui.editor.livro.visao.mapa": {"en": "Map", "pt": "Mapa"},
  "ui.editor.livro.visao.alertas": {"en": "Alerts", "pt": "Alertas"},
  "ui.editor.livro.abrir": {"en": "Open", "pt": "Abrir"},
  "ui.editor.livro.abrir_confirma": {"en": "Open {arquivo} in the Dungeon tab? It replaces the dungeon open there; unsaved work is lost.", "pt": "Abrir {arquivo} na aba Masmorra? Isso substitui a masmorra que está aberta lá; o que não foi salvo se perde."},
  "ui.editor.livro.abrir_sem_arquivo": {"en": "{arquivo} is not in the editor catalogue. Reload the page or open the file from the Dungeon tab.", "pt": "{arquivo} não está no catálogo do editor. Recarregue a página ou abra o arquivo pela aba Masmorra."},
  "ui.editor.livro.como_chega": {"en": "How you get here", "pt": "Como se chega aqui"},
  "ui.editor.livro.livre": {"en": "No condition: available from the start.", "pt": "Sem condição: disponível desde o começo."},
  "ui.editor.livro.libera": {"en": "What this unlocks", "pt": "O que isso libera"},
  "ui.editor.livro.nada": {"en": "Nothing after this chapter.", "pt": "Nada depois deste capítulo."},
  "ui.editor.livro.versao": {"en": "Version {n}", "pt": "Versão {n}"},
  "ui.editor.livro.opcional": {"en": "(optional)", "pt": "(opcional)"},
  "ui.editor.livro.slides": {"en": "{n} slide(s)", "pt": "{n} slide(s)"},
  "ui.editor.livro.cena_entrada": {"en": "Entry scene: {cena}", "pt": "Cena de entrada: {cena}"},
  "ui.editor.livro.mover_antes": {"en": "Move earlier", "pt": "Mover para antes"},
  "ui.editor.livro.mover_depois": {"en": "Move later", "pt": "Mover para depois"},
  "ui.editor.livro.bloco_cheio": {"en": "That block already has {n} slides.", "pt": "Esse bloco já tem {n} slides."},
  "ui.editor.livro.bib.botao": {"en": "🖼 Library", "pt": "🖼 Biblioteca"},
  "ui.editor.livro.bib.titulo": {"en": "Images and videos", "pt": "Imagens e vídeos"},
  "ui.editor.livro.bib.busca": {"en": "Search by name", "pt": "Buscar pelo nome"},
  "ui.editor.livro.bib.sem_uso": {"en": "Unused only", "pt": "Só os sem uso"},
  "ui.editor.livro.bib.enviar": {"en": "+ Upload file", "pt": "+ Enviar arquivo"},
  "ui.editor.livro.bib.nada": {"en": "No files.", "pt": "Nenhum arquivo."},
  "ui.editor.livro.bib.dica": {"en": "Drag onto a thumbnail to replace it, or between rows to create a slide.", "pt": "Arraste para cima de uma miniatura para trocar, ou entre linhas para criar um slide."},
  "ui.editor.livro.bib.antiga": {"en": "only in an older version", "pt": "só em versão antiga"},
  "ui.editor.livro.slide.nao_conferi": {"en": "Could not check whether a file named {nome} already exists. If it does, it will be replaced in every scene that uses it. Upload?", "pt": "Não consegui conferir se já existe um arquivo chamado {nome}. Se existir, será substituído em todas as cenas que o usam. Enviar?"},
  "ui.editor.livro.add_slide": {"en": "Add slide", "pt": "Adicionar slide"},
  "ui.editor.livro.descartar_confirma": {"en": "Discard the changes that have not been saved?", "pt": "Descartar as mudanças que ainda não foram salvas?"},
  "ui.editor.livro.barra.alterados": {"en": "{n} destination(s) changed", "pt": "{n} destino(s) alterado(s)"},
  "ui.editor.livro.barra.salvar": {"en": "Save", "pt": "Salvar"},
  "ui.editor.livro.barra.salvando": {"en": "Saving…", "pt": "Salvando…"},
  "ui.editor.livro.barra.descartar": {"en": "Discard", "pt": "Descartar"},
  "ui.editor.livro.barra.desfazer": {"en": "Undo", "pt": "Desfazer"},
  "ui.editor.livro.barra.ordem": {"en": "Dungeon order changed: a saved game halfway through this destination may repeat or skip a stage.", "pt": "A ordem das masmorras mudou: um jogo salvo no meio desse destino pode repetir ou pular uma etapa."},
  "ui.editor.livro.barra.conflito": {"en": "Also changed outside the Book: {destinos}. To avoid overwriting, discard and redo.", "pt": "Também mudou fora do Livro: {destinos}. Para não sobrescrever, descarte e refaça."},
  "ui.editor.livro.slide.titulo": {"en": "Slide {n}", "pt": "Slide {n}"},
  "ui.editor.livro.slide.texto": {"en": "Slide text", "pt": "Texto do slide"},
  "ui.editor.livro.slide.trocar": {"en": "Change image", "pt": "Trocar imagem"},
  "ui.editor.livro.slide.tirar": {"en": "Remove image", "pt": "Tirar imagem"},
  "ui.editor.livro.slide.escolher_video": {"en": "Choose video", "pt": "Escolher vídeo"},
  "ui.editor.livro.slide.trocar_video": {"en": "Change video", "pt": "Trocar vídeo"},
  "ui.editor.livro.slide.tirar_video": {"en": "Remove video", "pt": "Tirar vídeo"},
  "ui.editor.livro.slide.video_dica": {"en": "MP4 or WebM, up to 25 MB. The video plays once; the image, if any, shows while it loads.", "pt": "MP4 ou WebM, até 25 MB. O vídeo toca uma vez; a imagem, se houver, aparece enquanto ele carrega."},
  "ui.editor.livro.slide.cobrir": {"en": "Image covers the screen", "pt": "Imagem cobrindo a tela"},
  "ui.editor.livro.slide.inteira": {"en": "Whole image", "pt": "Imagem inteira"},
  "ui.editor.livro.slide.sempre": {"en": "Always show", "pt": "Mostrar sempre"},
  "ui.editor.livro.ese.botao": {"en": "Watch", "pt": "Assistir"},
  "ui.editor.livro.ese.titulo": {"en": "Watch: What if…?", "pt": "Assistir: E se…?"},
  "ui.editor.livro.ese.aconteceu": {"en": "Tick what happened before this moment:", "pt": "Marque o que aconteceu antes deste momento:"},
  "ui.editor.livro.ese.aparece": {"en": "Will show", "pt": "Vai aparecer"},
  "ui.editor.livro.ese.fora": {"en": "Left out", "pt": "Fica de fora"},
  "ui.editor.livro.ese.vazio": {"en": "empty or invalid slide", "pt": "slide vazio ou inválido"},
  "ui.editor.livro.ese.nada": {"en": "Nothing shows at this moment.", "pt": "Nada aparece neste momento."},
  "ui.editor.livro.slide.quando": {"en": "When does it show?", "pt": "Quando aparece?"},
  "ui.editor.livro.slide.se": {"en": "Only if…", "pt": "Só se…"},
  "ui.editor.livro.slide.se_nao": {"en": "Only if NOT…", "pt": "Só se NÃO…"},
  "ui.editor.livro.slide.escolha": {"en": "choose…", "pt": "escolha…"},
  "ui.editor.livro.slide.um_item": {"en": "the party has an item…", "pt": "o grupo tem um item…"},
  "ui.editor.livro.slide.falta": {"en": "Choose what to check; until then the scene always shows.", "pt": "Escolha o quê; até lá a cena aparece sempre."},
  "ui.editor.livro.slide.aparece_so": {"en": "This scene shows only when: {x}.", "pt": "Esta cena aparece só quando: {x}."},
  "ui.editor.livro.slide.aparece_sempre": {"en": "This scene always shows.", "pt": "Esta cena aparece sempre."},
  "ui.editor.livro.slide.item": {"en": "item id", "pt": "id do item"},
  "ui.editor.livro.slide.cond_outra": {"en": "This slide has a condition other than an item; it is kept as it is.", "pt": "Este slide tem uma condição que não é de item; ela é conservada como está."},
  "ui.editor.livro.slide.cinematica": {"en": "Cinematic: {id}", "pt": "Cinemática: {id}"},
  "ui.editor.livro.slide.duplicar": {"en": "Duplicate", "pt": "Duplicar"},
  "ui.editor.livro.slide.apagar": {"en": "Delete slide", "pt": "Apagar slide"},
  "ui.editor.livro.slide.mover_para": {"en": "Move to", "pt": "Mover para"},
  "ui.editor.livro.tesouro.botao": {"en": "Treasure", "pt": "Tesouro"},
  "ui.editor.livro.tesouro.tabuleiro": {"en": "On the board", "pt": "No tabuleiro"},
  "ui.editor.livro.tesouro.premio": {"en": "On completion", "pt": "Ao terminar"},
  "ui.editor.livro.tesouro.definir": {"en": "Define for this stage (replaces the map's)", "pt": "Definir nesta etapa (substitui o do mapa)"},
  "ui.editor.livro.tesouro.dar_premio": {"en": "Give a prize", "pt": "Dar um prêmio"},
  "ui.editor.livro.tesouro.do_mapa": {"en": "Using the map's: {achados} finds, {moedas} coins, {fixos} fixed items.", "pt": "Vale o do mapa: {achados} achados, {moedas} moedas, {fixos} itens fixos."},
  "ui.editor.livro.tesouro.mapa_sem": {"en": "The map defines no treasure.", "pt": "O mapa não define tesouro."},
  "ui.editor.livro.tesouro.total": {"en": "Campaign treasure (stages and prizes): {achados} finds · {moedas} coins · {fixos} fixed items", "pt": "Tesouro da campanha (etapas e prêmios): {achados} achados · {moedas} moedas · {fixos} itens fixos"},
  "ui.editor.livro.slide.fechar": {"en": "Close", "pt": "Fechar"},
  "ui.editor.livro.slide.enviando": {"en": "Uploading…", "pt": "Enviando…"},
  "ui.editor.livro.slide.substituir": {"en": "A file named {nome} already exists. Uploading replaces the file in every scene that uses it. Continue?", "pt": "Já existe um arquivo chamado {nome}. Enviar substitui o arquivo em todas as cenas que o usam. Continuar?"},
  "ui.editor.livro.versoes.botao": {"en": "🕘 Versions", "pt": "🕘 Versões"},
  "ui.editor.livro.versoes.titulo": {"en": "Previous versions", "pt": "Versões anteriores"},
  "ui.editor.livro.versoes.vazio": {"en": "No versions yet: one is kept each time you save.", "pt": "Ainda não há versões: uma é guardada a cada vez que você salva."},
  "ui.editor.livro.versoes.restaurar": {"en": "Restore", "pt": "Restaurar"},
  "ui.editor.livro.versoes.confirma": {"en": "Put this campaign's destinations back as they were in that version? Other campaigns do not change.", "pt": "Voltar os destinos desta campanha a como estavam nessa versão? As outras campanhas não mudam."},
  "ui.editor.livro.versoes.nada": {"en": "nothing from this campaign", "pt": "nada desta campanha"},
  "ui.editor.livro.versoes.outros": {"en": "(+{n} elsewhere)", "pt": "(+{n} de fora)"},
  "ui.editor.livro.versoes.origem.livro": {"en": "before saving in the Book", "pt": "antes de salvar no Livro"},
  "ui.editor.livro.versoes.origem.mapa": {"en": "before saving the World Map", "pt": "antes de salvar o Mapa do Mundo"},
  "ui.editor.livro.versoes.origem.restaurar": {"en": "before restoring", "pt": "antes de restaurar"},
  "ui.editor.livro.abertura": {"en": "Stage {n} opening", "pt": "Abertura da etapa {n}"},
  "ui.editor.livro.masmorra": {"en": "Dungeon {n}: {nome}", "pt": "Masmorra {n}: {nome}"},
  "ui.editor.livro.encerramento": {"en": "Stage {n} ending", "pt": "Encerramento da etapa {n}"},
  "ui.editor.livro.fim_rota": {"en": "Route ending", "pt": "Fim da rota"},
  "ui.editor.livro.etq.sempre": {"en": "always", "pt": "sempre"},
  "ui.editor.livro.etq.nao": {"en": "not: {nome}", "pt": "não: {nome}"},
  "ui.editor.livro.etq.exceto": {"en": "except when: {lista}", "pt": "exceto se: {lista}"},
  "ui.editor.livro.etq.heroi": {"en": "only with {nome}", "pt": "só com {nome}"},
  "ui.editor.livro.etq.sem_heroi": {"en": "only without {nome}", "pt": "só sem {nome}"},
  "ui.editor.livro.etq.item": {"en": "with the item {nome}", "pt": "com o item {nome}"},
  "ui.editor.livro.etq.sem_item": {"en": "without the item {nome}", "pt": "sem o item {nome}"},
  "ui.editor.livro.etq.destino": {"en": "after completing {nome}", "pt": "depois de concluir {nome}"},
  "ui.editor.livro.etq.sem_destino": {"en": "before completing {nome}", "pt": "antes de concluir {nome}"},
  "ui.editor.livro.porque.antes": {"en": "Before that ({n} steps)", "pt": "Antes disso ({n} passos)"},
  "ui.editor.livro.porque.tambem": {"en": "also needs: {lista}", "pt": "também pede: {lista}"},
  "ui.editor.livro.porque.botao": {"en": "Why does it appear?", "pt": "Por que aparece?"},
  "ui.editor.livro.porque.titulo": {"en": "Why does it appear? · {nome}", "pt": "Por que aparece? · {nome}"},
  "ui.editor.livro.porque.titulo_nao": {"en": "This must not have happened · {nome}", "pt": "Isto não pode ter acontecido · {nome}"},
  "ui.editor.livro.porque.um_destes": {"en": "Through any one of these:", "pt": "Por um destes:"},
  "ui.editor.livro.porque.sem_origem": {"en": "Nothing in the game grants this marker.", "pt": "Nada no jogo concede este marcador."},
  "ui.editor.livro.porque.exige": {"en": "requires: {lista}", "pt": "exige: {lista}"},
  "ui.editor.livro.porque.proibe": {"en": "cannot have: {lista}", "pt": "não pode ter: {lista}"},
  "ui.editor.livro.porque.nomes": {"en": "Name shown in the Book", "pt": "Nome que o Livro mostra"},
  "ui.editor.livro.porque.nome_sim": {"en": "When it happened", "pt": "Quando aconteceu"},
  "ui.editor.livro.porque.nome_nao": {"en": "When it did not happen", "pt": "Quando não aconteceu"},
  "ui.editor.livro.porque.salvar": {"en": "Save name", "pt": "Salvar nome"},
  "ui.editor.livro.porque.fechar": {"en": "Close", "pt": "Fechar"},
  "ui.editor.livro.cond.renome_min": {"en": "minimum renown {valor}", "pt": "renome mínimo {valor}"},
  "ui.editor.livro.cond.nivel_grupo_min": {"en": "minimum level {valor}", "pt": "nível mínimo {valor}"},
  "ui.editor.livro.evento.conversa": {"en": "Talk · {onde}: “{texto}” → {fato}", "pt": "Conversa · {onde}: “{texto}” → {fato}"},
  "ui.editor.livro.evento.objetivo": {"en": "Objective of {onde} → {fato}", "pt": "Objetivo de {onde} → {fato}"},
  "ui.editor.livro.evento.relogio": {"en": "Taking too long (clock in {onde}) → {fato}", "pt": "Demorar demais (relógio em {onde}) → {fato}"},
  "ui.editor.livro.evento.fuga": {"en": "Boss escape in {onde} → {fato}", "pt": "Fuga do chefe em {onde} → {fato}"},
  "ui.editor.livro.evento.cena": {"en": "Library scene → {fato}", "pt": "Cena da biblioteca → {fato}"},
  "ui.editor.livro.evento.destino": {"en": "Complete destination {onde}", "pt": "Concluir o destino {onde}"},
  "ui.editor.livro.mapa.ao_concluir": {"en": "on completion", "pt": "ao concluir"},
  "ui.editor.livro.mapa.versoes": {"en": "{n} versions", "pt": "{n} versões"},
  "ui.editor.livro.mapa.dica": {"en": "Click an arrow to see what causes the path, or a box to open the chapter.", "pt": "Clique numa seta para ver o que causa o caminho, ou numa caixa para abrir o capítulo."},
  "ui.editor.livro.mapa.bloqueado": {"en": "Does not happen if the party has: {fatos}", "pt": "Não acontece se o grupo tiver: {fatos}"},
  "ui.editor.livro.sem_alertas": {"en": "Nothing wrong found.", "pt": "Nada errado encontrado."},
  "ui.editor.livro.nivel.erro": {"en": "Errors", "pt": "Erros"},
  "ui.editor.livro.nivel.aviso": {"en": "Warnings", "pt": "Avisos"},
  "ui.editor.livro.nivel.info": {"en": "Information", "pt": "Informações"},
  "ui.editor.livro.alerta.masmorra_ausente": {"en": "{onde}: dungeon {arquivo} is missing or unreadable.", "pt": "{onde}: a masmorra {arquivo} não existe ou está ilegível."},
  "ui.editor.livro.alerta.arquivo_ausente": {"en": "{onde}: file {arquivo} does not exist.", "pt": "{onde}: o arquivo {arquivo} não existe."},
  "ui.editor.livro.alerta.cena_ausente": {"en": "{onde}: scene {cena} is not in the library.", "pt": "{onde}: a cena {cena} não existe na biblioteca."},
  "ui.editor.livro.alerta.fato_sem_origem": {"en": "{onde}: requires marker {fato}, which nothing in the game grants.", "pt": "{onde}: exige o marcador {fato}, que nada no jogo concede."},
  "ui.editor.livro.alerta.item_inexistente": {"en": "{onde}: requires item {item}, which does not exist.", "pt": "{onde}: exige o item {item}, que não existe."},
  "ui.editor.livro.alerta.destino_inexistente": {"en": "{onde}: requires destination {destino}, which does not exist.", "pt": "{onde}: exige o destino {destino}, que não existe."},
  "ui.editor.livro.alerta.inalcancavel": {"en": "{onde}: the conditions can never be met.", "pt": "{onde}: as condições nunca se cumprem."},
  "ui.editor.livro.alerta.sem_continuacao": {"en": "{onde}: leads nowhere and is not marked as final or optional.", "pt": "{onde}: não leva a lugar nenhum e não está marcado como final nem opcional."},
  "ui.editor.livro.alerta.integridade": {"en": "{onde}: {texto}", "pt": "{onde}: {texto}"},
  "ui.editor.livro.alerta.slide_sem_midia": {"en": "{onde}: slide {slide} has no image (“{texto}”).", "pt": "{onde}: slide {slide} sem imagem (“{texto}”)."},
  "ui.editor.livro.org.nome": {"en": "Campaign name", "pt": "Nome da campanha"},
  "ui.editor.livro.org.prefixo": {"en": "Id prefix (e.g. elara_)", "pt": "Começo do id (ex.: elara_)"},
  "ui.editor.livro.org.sugerir": {"en": "Tick the ones starting like this", "pt": "Marcar os que começam assim"},
  "ui.editor.livro.org.secoes": {"en": "Sections", "pt": "Seções"},
  "ui.editor.livro.org.secao_n": {"en": "Section {n}", "pt": "Seção {n}"},
  "ui.editor.livro.org.secao_add": {"en": "+ Section", "pt": "+ Seção"},
  "ui.editor.livro.org.destinos": {"en": "Campaign destinations", "pt": "Destinos da campanha"},
  "ui.editor.livro.org.final": {"en": "final", "pt": "final"},
  "ui.editor.livro.org.opcional": {"en": "optional", "pt": "opcional"},
  "ui.editor.livro.org.salvar": {"en": "Save", "pt": "Salvar"},
  "ui.editor.livro.org.cancelar": {"en": "Cancel", "pt": "Cancelar"},
  "ui.editor.livro.org.excluir": {"en": "Delete grouping", "pt": "Excluir agrupamento"},
  "ui.editor.livro.org.confirma_excluir": {"en": "Delete this grouping? Destinations and dungeons are not removed.", "pt": "Excluir este agrupamento? Os destinos e as masmorras não são apagados."},
  "ui.editor.livro.org.sem_nome": {"en": "Give the campaign a name.", "pt": "Dê um nome à campanha."},
  "ui.editor.masmorra.rotas.nome_automatico": {"en": "Exit {n}", "pt": "Saída {n}"},
  "ui.editor.masmorra.rotas.marcador": {"en": "marker on leaving", "pt": "marcador ao sair"},
  "ui.editor.masmorra.rotas.fala": {"en": "line on leaving", "pt": "fala ao sair"},
  "ui.editor.masmorra.rotas.marcador_dica": {"en": "With a marker, the hero who stands here can choose this way out, ending the mission. Require the marker in the next destination.", "pt": "Com marcador, o herói parado aqui pode escolher esta saída e encerrar a missão. Exija o marcador no destino seguinte."},
  "ui.editor.livro.evento.saida": {"en": "Leaving {onde} through “{texto}” → {fato}", "pt": "Sair de {onde} por “{texto}” → {fato}"},
  "ui.editor.livro.alerta.saida_sem_destino": {"en": "{onde}: the exit “{saida}” records marker {fato}, which nothing requires.", "pt": "{onde}: a saída “{saida}” grava o marcador {fato}, que nada exige."},
  "ui.editor.masmorra.integ.saidas_misturadas": {"en": "This dungeon has exits with a marker, but a destination requires its route exits: the marker will never be recorded.", "pt": "Esta masmorra tem saídas com marcador, mas um destino exige as saídas de rota dela: o marcador nunca será gravado."},
  "ui.editor.armadilhas.titulo": {"en": "Random traps", "pt": "Armadilhas sorteadas"},
  "ui.editor.armadilhas.ligar": {"en": "Spread traps when a group enters", "pt": "Distribuir armadilhas quando um grupo entrar"},
  "ui.editor.armadilhas.mantem": {"en": "Traps you placed by hand do not change. Most go on the floor, near doors and on the way to treasure.", "pt": "As que você colocou à mão não mudam. A maioria vai para o chão, perto de portas e no caminho dos tesouros."},
  "ui.editor.armadilhas.chao": {"en": "On the floor", "pt": "No chão"},
  "ui.editor.armadilhas.protecao": {"en": "Guarding treasure", "pt": "Protegendo tesouros"},
  "ui.editor.armadilhas.sortear": {"en": "Draw", "pt": "Sortear"},
  "ui.editor.armadilhas.modo_grupo": {"en": "once per group", "pt": "uma vez por grupo"},
  "ui.editor.armadilhas.modo_sempre": {"en": "every entry", "pt": "sempre que entrar"},
  "ui.editor.armadilhas.forca": {"en": "Strength", "pt": "Força"},
  "ui.editor.armadilhas.forca_fraca": {"en": "weaker", "pt": "mais fraca"},
  "ui.editor.armadilhas.forca_normal": {"en": "matching the level", "pt": "de acordo com o nível"},
  "ui.editor.armadilhas.forca_forte": {"en": "stronger", "pt": "mais forte"},
  "ui.editor.armadilhas.tipos": {"en": "Trap types (none marked = all)", "pt": "Tipos (nenhum marcado = todos)"},
  "ui.editor.armadilhas.ver": {"en": "See a draw", "pt": "Ver um sorteio"},
  "ui.editor.armadilhas.fixar": {"en": "Draw and fix on the map", "pt": "Sortear e fixar no mapa"},
  "ui.editor.armadilhas.confirmar": {"en": "Place {n} traps on the map as ordinary traps and turn the draw off?", "pt": "Colocar {n} armadilhas no mapa como armadilhas comuns e desligar o sorteio?"},
  "ui.editor.armadilhas.vazio": {"en": "Choose how many traps first.", "pt": "Escolha primeiro quantas armadilhas."},
  "ui.editor.armadilhas.resumo": {"en": "Floor: {chao} · Chests: {baus} · Objects: {objetos}", "pt": "No chão: {chao} · Em baús: {baus} · Em objetos: {objetos}"},
  "ui.editor.armadilhas.cat_porta": {"en": "door or room mouth", "pt": "porta ou entrada de sala"},
  "ui.editor.armadilhas.cat_bau": {"en": "before treasure", "pt": "antes de tesouro"},
  "ui.editor.armadilhas.cat_caminho": {"en": "chokepoint or path", "pt": "gargalo ou caminho"},
  "ui.editor.armadilhas.cat_solta": {"en": "loose", "pt": "solta"},
  "ui.editor.armadilhas.sobra": {"en": "{n} did not fit on this map.", "pt": "{n} não couberam neste mapa."},
  "ui.editor.armadilhas.remover_do_bau": {"en": "Remove trap", "pt": "Remover armadilha"},
  "ui.editor.tesouro.titulo": {"en": "Random treasure", "pt": "Tesouro sorteado"},
  "ui.editor.tesouro.ligar": {"en": "Spread treasure when a group enters", "pt": "Distribuir tesouro quando um grupo entrar"},
  "ui.editor.tesouro.mantem": {"en": "What is already on the map does not change; only empty chests and objects are filled.", "pt": "O que já está no mapa não muda; o sorteio usa só baús e objetos vazios."},
  "ui.editor.tesouro.sempre": {"en": "Always appears", "pt": "Sempre aparecem"},
  "ui.editor.tesouro.adicionar": {"en": "+ item", "pt": "+ item"},
  "ui.editor.tesouro.escondido": {"en": "hidden", "pt": "escondido"},
  "ui.editor.tesouro.remover": {"en": "Remove", "pt": "Remover"},
  "ui.editor.tesouro.sortear": {"en": "Also draw", "pt": "Completar sorteando"},
  "ui.editor.tesouro.achados": {"en": "finds", "pt": "achados"},
  "ui.editor.tesouro.moedas": {"en": "coins", "pt": "moedas"},
  "ui.editor.tesouro.generosidade": {"en": "generosity", "pt": "generosidade"},
  "ui.editor.tesouro.pouco": {"en": "Low", "pt": "Pouco"},
  "ui.editor.tesouro.normal": {"en": "Normal", "pt": "Normal"},
  "ui.editor.tesouro.generoso": {"en": "Generous", "pt": "Generoso"},
  "ui.editor.tesouro.cat_magicos": {"en": "magic items", "pt": "mágicos"},
  "ui.editor.tesouro.cat_pocoes": {"en": "potions and consumables", "pt": "poções e consumíveis"},
  "ui.editor.tesouro.cat_comida": {"en": "food", "pt": "comida"},
  "ui.editor.tesouro.cat_equipamento": {"en": "equipment", "pt": "equipamento"},
  "ui.editor.tesouro.ver": {"en": "See a sample draw", "pt": "Ver um sorteio"},
  "ui.editor.tesouro.resumo": {"en": "{achados} finds ({escondidos} hidden) · {moedas} coins · value ≈ {valor}", "pt": "{achados} achados ({escondidos} escondidos) · {moedas} moedas · valor ≈ {valor}"},
  "ui.editor.tesouro.capacidade": {"en": "This map has room for {n} finds.", "pt": "Este mapa comporta {n} achados."},
  "ui.editor.tesouro.sobra": {"en": "{n} do not fit and go to the final chest.", "pt": "{n} não cabem e vão para o baú do fim."},
  "ui.editor.tesouro.sem_servidor": {"en": "Start the server to see a sample.", "pt": "Ligue o servidor para ver um exemplo."},
  "ui.editor.tesouro.vazio": {"en": "Choose items, finds or coins.", "pt": "Escolha itens, achados ou moedas."}
};
Object.assign(window.LANG_STRINGS, window.LANG_EDITOR);
