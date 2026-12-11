// Dicionário único do jogo — lido pelo CLIENTE via <script> (window.LANG_STRINGS)
// e pelo SERVIDOR via json.loads do objeto abaixo (server.py, _load_lang).
//
// REGRAS DO ARQUIVO:
//   • É JSON estrito dentro das chaves: aspas duplas, sem vírgula sobrando,
//     sem comentários DENTRO do objeto. Fora dele, comentários são livres —
//     o servidor ancora o recorte na LINHA "window.LANG_STRINGS =" (início
//     de linha, nunca dentro de comentário), não na primeira chave do arquivo.
//   • Parâmetros são {nome} e são substituídos por nome, nunca por posição.
//   • Falta a chave "en"? Cai no "pt". É isso que permite traduzir em lotes.
//   • As chaves "lista.separador" e "lista.ultimo" são do MOTOR, não de
//     conteúdo: um parâmetro pode ser uma LISTA de fragmentos, e o t() a junta
//     com elas (" e " × " and "). NÃO dê parâmetros a essas duas — o _valor()
//     do cliente chama t() para lê-las, e um parâmetro criaria recursão.
window.LANG_STRINGS = {
  "dado.dano_queda": {
    "pt": "💥 Dano de queda",
    "en": "💥 Fall damage"
  },
  "ui.voo.queda_titulo": {
    "pt": "Queda",
    "en": "Fall"
  },
  "ui.voo.faixa_baixo": {
    "pt": "Voo baixo",
    "en": "Low flight"
  },
  "ui.voo.faixa_medio": {
    "pt": "Voo médio",
    "en": "Medium flight"
  },
  "ui.voo.faixa_alto": {
    "pt": "Voo alto",
    "en": "High flight"
  },
  "ui.voo.queda_descricao": {
    "pt": "A criatura caiu de altura {altura} ({faixa}) e sofreu {dano} de dano.",
    "en": "The creature fell from height {altura} ({faixa}) and took {dano} damage."
  },
  "ui.voo.queda_altura": {
    "pt": "↕ Altura da queda: {altura} ({faixa})",
    "en": "↕ Fall height: {altura} ({faixa})"
  },
  "ui.voo.queda_dano": {
    "pt": "🎲 {expressao} = {dano} de dano físico",
    "en": "🎲 {expressao} = {dano} physical damage"
  },
  "ui.terreno.queda_titulo": {
    "pt": "Queda no desnível",
    "en": "Terrain fall"
  },
  "ui.terreno.queda_descricao": {
    "pt": "{nome} caiu do nível {origem} para o nível {destino} ({faixa}) e sofreu {dano} de dano.",
    "en": "{nome} fell from level {origem} to level {destino} ({faixa}) and took {dano} damage."
  },
  "ui.terreno.queda_desnivel": {
    "pt": "↕ Desnível: nível {origem} → nível {destino} ({faixa})",
    "en": "↕ Drop: level {origem} → level {destino} ({faixa})"
  },
  "ui.voo.risco_queda": {
    "pt": "⚠️ Queda: {faixa} ({expressao})",
    "en": "⚠️ Fall: {faixa} ({expressao})"
  },
  "narracao.abre_porta": {
    "pt": "🚪 **{nome}** abre uma porta!",
    "en": "🚪 **{nome}** opens a door!"
  },
  "erro.porta_longe": {
    "pt": "Aproxime-se da porta para abri-la.",
    "en": "Get closer to the door to open it."
  },
  "ui.menu.audio_title": { "pt": "Áudio, idioma e opções", "en": "Audio, language and options" },
  "ui.menu.audio":       { "pt": "🔊 Áudio", "en": "🔊 Audio" },
  "ui.menu.config_jogo": { "pt": "🎲 Configurações de jogo", "en": "🎲 Game settings" },
  "ui.menu.como_jogar": { "pt": "📖 Como jogar", "en": "📖 How to play" },
  "ui.menu.dano_cores_titulo": { "pt": "🎨 Cores do dano", "en": "🎨 Damage colors" },
  "ui.menu.damage.status.resisted": { "pt": "RESISTIDO", "en": "RESISTED" },
  "ui.menu.damage.status.vulnerable": { "pt": "VULNERÁVEL", "en": "VULNERABLE" },
  "ui.menu.dano_cores": {
    "pt": "<table><thead><tr><th>Tipo / reação</th><th>Cor e significado</th></tr></thead><tbody><tr><td>Físico</td><td><span style='color:#f4eee2'>■</span> Marfim (criaturas); dano físico recebido por heróis mantém o tom rosado habitual.</td></tr><tr><td>Fogo</td><td><span style='color:#ff8a32'>■</span> Laranja</td></tr><tr><td>Frio</td><td><span style='color:#75d7ff'>■</span> Azul-claro</td></tr><tr><td>Eletricidade</td><td><span style='color:#ffe36a'>■</span> Amarelo</td></tr><tr><td>Ácido</td><td><span style='color:#76e05a'>■</span> Verde</td></tr><tr><td>Veneno</td><td><span style='color:#d18aff'>■</span> Roxo</td></tr><tr><td>Sagrado</td><td><span style='color:#ffdf78'>■</span> Dourado</td></tr><tr><td>Mágico</td><td><span style='color:#c59aff'>■</span> Lilás</td></tr><tr><td>Água</td><td><span style='color:#65bfff'>■</span> Ciano</td></tr><tr><td><b style='color:#62c8ff'>RESISTIDO</b></td><td>Azul: a resistência reduziu o dano; esta cor substitui a do tipo.</td></tr><tr><td><b style='color:#ff4f64'>VULNERÁVEL</b></td><td>Vermelho: uma fraqueza aumentou o dano; esta cor substitui a do tipo.</td></tr></tbody></table>",
    "en": "<table><thead><tr><th>Type / reaction</th><th>Color and meaning</th></tr></thead><tbody><tr><td>Physical</td><td><span style='color:#f4eee2'>■</span> Ivory (creatures); physical damage to heroes keeps its usual pink tint.</td></tr><tr><td>Fire</td><td><span style='color:#ff8a32'>■</span> Orange</td></tr><tr><td>Cold</td><td><span style='color:#75d7ff'>■</span> Light blue</td></tr><tr><td>Lightning</td><td><span style='color:#ffe36a'>■</span> Yellow</td></tr><tr><td>Acid</td><td><span style='color:#76e05a'>■</span> Green</td></tr><tr><td>Poison</td><td><span style='color:#d18aff'>■</span> Purple</td></tr><tr><td>Holy</td><td><span style='color:#ffdf78'>■</span> Gold</td></tr><tr><td>Magic</td><td><span style='color:#c59aff'>■</span> Lilac</td></tr><tr><td>Water</td><td><span style='color:#65bfff'>■</span> Cyan</td></tr><tr><td><b style='color:#62c8ff'>RESISTED</b></td><td>Blue: resistance reduced the damage; this color overrides the type.</td></tr><tr><td><b style='color:#ff4f64'>VULNERABLE</b></td><td>Red: a weakness increased the damage; this color overrides the type.</td></tr></tbody></table>"
  },
  "ui.menu.musica":      { "pt": "🎵 Música", "en": "🎵 Music" },
  "ui.menu.sons":        { "pt": "🔊 Sons", "en": "🔊 Sounds" },
  "ui.menu.idioma":      { "pt": "🌐 Idioma", "en": "🌐 Language" },
  "ui.menu.desempenho":  { "pt": "🖥️ Desempenho", "en": "🖥️ Performance" },
  "ui.menu.qualidade":   { "pt": "⚙ Qualidade", "en": "⚙ Quality" },
  "ui.menu.qual_alta":   { "pt": "Alta", "en": "High" },
  "ui.menu.qual_media":  { "pt": "Média", "en": "Medium" },
  "ui.menu.qual_baixa":  { "pt": "Baixa", "en": "Low" },
  "ui.menu.qual_movel":  { "pt": "Leve móvel", "en": "Mobile light" },
  "ui.menu.qual_dica":   { "pt": "Leve móvel reduz sombras e efeitos nas cenas 3D e limita a renderização a 1×; o tamanho da interface é ajustável à parte, sem usar o servidor.", "en": "Mobile light reduces shadows and effects in 3D scenes and caps rendering at 1×; interface size is adjusted separately without using the server." },
  "ui.menu.mostrar_fps": { "pt": "Mostrar FPS", "en": "Show FPS" },
  "ui.menu.joystick": { "pt": "🎮 Joystick", "en": "🎮 Controller" },
  "ui.menu.joystick_map": { "pt": "Mapa de controles e atalhos", "en": "Controls and shortcuts map" },
  "ui.menu.joystick_map_main": { "pt": "Controles principais", "en": "Main controls" },
  "ui.menu.joystick_map_move": { "pt": "Movimento e câmera", "en": "Movement and camera" },
  "ui.menu.joystick_map_shortcuts": { "pt": "Atalhos", "en": "Shortcuts" },
  "ui.menu.joystick_map_slot": { "pt": "Atalho {n}", "en": "Shortcut {n}" },
  "ui.menu.joystick_map_pause": { "pt": "Abrir pausa", "en": "Open pause" },
  "ui.menu.joystick_map_choose_tile": { "pt": "Escolher casa (A confirma)", "en": "Choose tile (Confirm activates)" },
  "ui.menu.joystick_map_right_stick": { "pt": "Cursor de alvo / câmera 3D", "en": "Target cursor / 3D camera" },
  "ui.menu.joystick_map_zoom": { "pt": "Aproximar câmera", "en": "Zoom camera in" },
  "ui.menu.joystick_map_altitude": { "pt": "Alterar altura de voo", "en": "Change flight altitude" },
  "ui.menu.joystick_map_direct_move": { "pt": "Movimento direto opcional nas configurações", "en": "Optional direct movement in settings" },
  "ui.menu.joystick_bind": { "pt": "Remapear botões", "en": "Remap buttons" },
  "ui.menu.joystick_camera": { "pt": "Alternar câmera 3D", "en": "Toggle 3D camera" },
  "ui.menu.joystick_camera_reset": { "pt": "Restaurar câmera 3D", "en": "Reset 3D camera" },
  "ui.menu.joystick_cancel": { "pt": "Cancelar / Voltar", "en": "Cancel / Back" },
  "ui.menu.joystick_confirm": { "pt": "Confirmar / Selecionar", "en": "Confirm / Select" },
  "ui.menu.joystick_deadzone": { "pt": "Zona morta", "en": "Dead zone" },
  "ui.menu.joystick_end_turn": { "pt": "Encerrar turno", "en": "End turn" },
  "ui.menu.joystick_character_menu": { "pt": "Abrir menus do herói", "en": "Open hero menus" },
  "ui.menu.joystick_invert_y": { "pt": "Inverter câmera vertical", "en": "Invert vertical camera" },
  "ui.menu.joystick_reset": { "pt": "Restaurar padrão", "en": "Restore defaults" },
  "ui.menu.voltar_inicio": { "pt": "⌂ Voltar ao menu inicial", "en": "⌂ Back to main menu" },
  "ui.menu.sair":        { "pt": "⏻ Sair do jogo", "en": "⏻ Quit game" },
  "ui.menu.timer_ativo":   { "pt": "⏳ Limite de turno: ATIVO — desativar",
                             "en": "⏳ Turn limit: ON — turn off" },
  "ui.menu.timer_inativo": { "pt": "⏳ Limite de turno: DESATIVADO — ativar",
                             "en": "⏳ Turn limit: OFF — turn on" },
  "ui.menu.timer_nota_host":  { "pt": "Vale para toda a partida.",
                                "en": "Applies to the whole game." },
  "ui.menu.timer_nota_outro": { "pt": "Apenas o anfitrião pode alterar esta opção.",
                                "en": "Only the host can change this option." },
  "ui.menu.timer_so_host":    { "pt": "Somente o anfitrião pode alterar o limite de turno.",
                                "en": "Only the host can change the turn limit." },
  "ui.menu.timer_indisponivel": { "pt": "⏳ Limite de turno — entrar em uma partida",
                                   "en": "⏳ Turn limit — join a game" },
  "ui.menu.timer_nota_partida": { "pt": "Disponível quando uma partida estiver aberta.",
                                   "en": "Available when a game is open." },
  "ui.tooltip.tipo_dano": { "pt": "Tipo de dano", "en": "Damage type" },
  "ui.tooltip.categoria": { "pt": "Categoria", "en": "Category" },
  "ui.tooltip.area": { "pt": "Área", "en": "Area" },
  "ui.tooltip.area_uma_casa": { "pt": "1 quadrado", "en": "1 square" },
  "ui.tooltip.materiais": { "pt": "Materiais", "en": "Materials" },
  "ui.tooltip.cone": { "pt": "Cone", "en": "Cone" },
  "ui.tooltip.medo": { "pt": "Medo", "en": "Fear" },
  "ui.tooltip.empurrao": { "pt": "Empurrão", "en": "Push" },
  "ui.tooltip.dano_repetido": { "pt": "Dano repetido", "en": "Repeated damage" },
  "ui.tooltip.falha_parcial": { "pt": "Falha parcial", "en": "Partial failure" },
  "ui.tooltip.resistente_corrosao": { "pt": "Resistente à corrosão", "en": "Corrosion resistant" },
  "ui.tooltip.runico": { "pt": "Rúnico", "en": "Runic" },
  "ui.connect.cover_hint":  { "pt": "Clique para começar", "en": "Click to start" },
  "ui.connect.subtitulo":   { "pt": "RPG de Tabuleiro Online — até 6 jogadores",
                              "en": "Online Tabletop RPG — up to 6 players" },
  "ui.connect.titulo":      { "pt": "Entrar na Aventura", "en": "Join the Adventure" },
  "ui.connect.nome_label":  { "pt": "Seu apelido", "en": "Your nickname" },
  "ui.connect.nome_ph":     { "pt": "Ex: Thorin", "en": "e.g. Thorin" },
  "ui.connect.servidor_label": { "pt": "Endereço do servidor", "en": "Server address" },
  "ui.connect.senha_label": { "pt": "Senha", "en": "Password" },
  "ui.connect.btn_conta":   { "pt": "Acessar minha conta", "en": "Access my account" },
  "ui.connect.ajuda_conta": { "pt": "Primeira vez? O apelido acima vira sua conta. Os dados ficam criptografados neste navegador; use aqui o mesmo apelido e senha para continuar.",
                              "en": "First time? The nickname above becomes your account. Your data is encrypted in this browser; use the same nickname and password here to continue." },
  "ui.connect.btn_reconectar": { "pt": "🔌 Reconectar à última partida",
                                 "en": "🔌 Reconnect to last game" },
  "ui.selecao.entrada_tardia": { "pt": "O grupo já está jogando. Escolha seu herói para entrar na aventura.",
                                 "en": "The group is already playing. Choose your hero to join the adventure." },
  "ui.savegames.titulo":    { "pt": "Meus Jogos", "en": "My Games" },
  "ui.savegames.conta_titulo": { "pt": "Minha conta", "en": "My account" },
  "ui.savegames.div_amigo": { "pt": "entrar no jogo de um amigo", "en": "join a friend's game" },
  "ui.savegames.codigo_label": { "pt": "Código da sala do amigo", "en": "Friend's room code" },
  "ui.savegames.btn_entrar": { "pt": "Entrar", "en": "Join" },
  "ui.savegames.ajuda":     { "pt": "Primeira vez no jogo de um amigo? Peça o código que aparece no topo do lobby dele; você escolhe seu personagem lá e ele fica vinculado à sua conta. Depois disso, o jogo aparece na sua lista: é só clicar em Continuar, mesmo que um amigo já o tenha aberto.",
                              "en": "First time in a friend's game? Ask for the code shown at the top of their lobby; you pick your character there and it gets linked to your account. After that, the game shows up in your list: just click Continue, even if a friend has already opened it." },
  "ui.savegames.div_criar": { "pt": "criar novo", "en": "create new" },
  "ui.savegames.nome_label": { "pt": "Nome do jogo", "en": "Game name" },
  "ui.savegames.nome_ph":   { "pt": "Ex: A Sociedade do Anel", "en": "e.g. The Fellowship of the Ring" },
  "ui.savegames.campanha_label": { "pt": "Campanha", "en": "Campaign" },
  "ui.savegames.mestre_label": { "pt": "Este jogo terá um Mestre humano",
                                 "en": "This game will have a human Game Master" },
  "ui.savegames.btn_criar": { "pt": "➕ Criar jogo", "en": "➕ Create game" },
  "ui.savegames.btn_voltar": { "pt": "← Voltar", "en": "← Back" },
  "ui.item.alabarda_vendaval_habilidade": { "pt": "Rajada do Vendaval", "en": "Gale Burst" },
  "ui.item.alabarda_vendaval_desc": { "pt": "Linha de até 4 casas: 2d6 de dano mágico; Reflexos CD 13 reduz à metade. Se o alvo escolhido falhar, é empurrado 1 casa. Recarga: 10 rodadas.", "en": "Straight line up to 4 squares: 2d6 magical damage; Reflex halves it. If the chosen target fails, it is pushed back 1 square. Recharge: 10 rounds." },
  "ui.item.alabarda_vendaval_mira": { "pt": "Escolha um inimigo alinhado a até 4 casas.", "en": "Choose an aligned enemy within 4 squares." },
  "ui.item.alabarda_vendaval_cancelada": { "pt": "Rajada cancelada", "en": "Gale burst cancelled" },
  "ui.item.alabarda_vendaval_fora_alcance": { "pt": "O alvo precisa estar alinhado a até 4 casas.", "en": "The target must be aligned within 4 squares." },
  "ui.item.alabarda_vendaval_parede": { "pt": "Uma parede bloqueia a rajada.", "en": "A wall blocks the gust." },
  "ui.item.horizonte_ruptura_habilidade": { "pt": "Ruptura do Horizonte", "en": "Horizon Break" },
  "ui.item.horizonte_ruptura_desc": { "pt": "Linha de até {alcance} casas: {dano} de dano mágico a todas as criaturas no caminho, inclusive aliados (Reflexos CD {cd} reduz à metade). Quem falhar é empurrado {empurrao} casas. Recarga: 10 rodadas.", "en": "Line up to {alcance} squares: {dano} magical damage to all creatures in its path, including allies (Reflex halves it, DC {cd}). Those who fail are pushed back {empurrao} squares. Recharge: 10 rounds." },
  "ui.item.horizonte_ruptura_mira": { "pt": "Escolha um inimigo alinhado a até {alcance} casas.", "en": "Choose an aligned enemy within {alcance} squares." },
  "ui.item.horizonte_ruptura_cancelada": { "pt": "Ruptura cancelada", "en": "Horizon break cancelled" },
  "ui.item.horizonte_ruptura_fora_alcance": { "pt": "O alvo precisa estar alinhado a até {alcance} casas.", "en": "The target must be aligned within {alcance} squares." },
  "ui.item.horizonte_ruptura_parede": { "pt": "Uma parede bloqueia a onda de ruptura.", "en": "A wall blocks the rupture wave." },
  "lista.separador": { "pt": ", ",  "en": ", " },
  "lista.ultimo":    { "pt": " e ", "en": " and " }
};
