// INTERFACE do cliente (etapa 5) — rótulos, tooltips e mensagens de tela.
//
// Separado do strings.js porque este cresce muito (a etapa 5 traz ~636 chaves) e
// misturá-lo com as chaves de motor e das telas de conexão tornaria os dois
// difíceis de revisar. Mantido À MÃO, como o erros.js e o narracao.js.
//
// REGRAS DO ARQUIVO (as mesmas do strings.js):
//   • É JSON estrito dentro das chaves: aspas duplas, sem vírgula sobrando,
//     SEM COMENTÁRIO dentro do objeto. Fora dele, comentários são livres — o
//     servidor ancora o recorte na LINHA "window.LANG_INTERFACE =".
//   • Falta a chave "en"? Cai no "pt". É isso que permite traduzir em lotes.
//
// CONVENÇÃO: ui.<área>.<slug>, onde <área> é a TELA em que o texto aparece.
// A `ui.` tem PRIORIDADE sobre a `cat.` do servidor quando as duas existem —
// os catálogos do cliente guardam descrição mais rica (card HTML com alcance e
// efeito por rodada) que a frase curta do servidor. Ver aplicarCatalogo.
window.LANG_INTERFACE = {
  "ui.conta.bravura": {
    "en": "valor",
    "pt": "bravura"
  },
  "ui.paladino.luz_partilhada": {
    "en": "Shared Light",
    "pt": "Luz Compartilhada"
  },
  "ui.paladino.luz_partilhada_efeito": {
    "en": "+{ataque} to hit, +{dano} damage, +{ca} AC, +{visao} sight",
    "pt": "+{ataque} acerto, +{dano} dano, +{ca} CA, +{visao} visão"
  },
  "ui.paladino.devocao": {
    "en": "Aura of Devotion",
    "pt": "Aura de Devoção"
  },
  "ui.paladino.devocao_efeito": {
    "en": "+1 AC and saving throws",
    "pt": "+1 na CA e nos testes de resistência"
  },
  "ui.paladino.bravura": {
    "en": "Touch of Valor",
    "pt": "Toque da Bravura"
  },
  "ui.paladino.bravura_efeito": {
    "en": "+2 to hit and damage",
    "pt": "+2 no acerto e no dano"
  },
  "ui.paladino.juramento": {
    "en": "Oath of Vengeance",
    "pt": "Juramento de Vingança"
  },
  "ui.paladino.juramento_efeito": {
    "en": "Advantage and +1d8 holy on {alvo}",
    "pt": "Vantagem e +1d8 sagrado em {alvo}"
  },
  "dado.juramento": {
    "en": "Oath of Vengeance",
    "pt": "Juramento de Vingança"
  },
  "dado.aura_sagrada": {
    "en": "Sacred Aura",
    "pt": "Aura Sagrada"
  },
  "ui.ladino.modo_bonus": {
    "en": "1 trap · bonus action",
    "pt": "1 armadilha · ação bônus"
  },
  "ui.ladino.modo_principal": {
    "en": "2 traps · action",
    "pt": "2 armadilhas · ação"
  },
  "ui.ladino.segunda_gratis": {
    "en": "2nd trap free",
    "pt": "2ª armadilha grátis"
  },
  "ui.armadilha.selecione_casa_ate_3": {
    "en": "Choose a square up to 3 squares away",
    "pt": "Escolha uma casa a até 3 casas"
  },
  "ui.condicao.tip.presa_marcada.nome": {
    "en": "Marked prey",
    "pt": "Presa marcada"
  },
  "ui.condicao.tip.presa_marcada.efeito": {
    "en": "The rogue's next hit on it is a Sneak Attack",
    "pt": "O próximo acerto do ladino nela é um Ataque Furtivo"
  },
  "ui.condicao.tip.presa_marcada.remover": {
    "en": "Ends when the rogue hits it or time runs out",
    "pt": "Acaba quando o ladino a acerta ou o tempo termina"
  },
  "ui.comando.nome": {
    "en": "Commander of the Dead",
    "pt": "Comandante dos Mortos"
  },
  "ui.comando.rodadas": {
    "en": "{n} round(s)",
    "pt": "{n} rodada(s)"
  },
  "ui.comando.efeito": {
    "en": "Undead in the aura: +{acerto} to hit, +{ca} AC, +{dano} damage",
    "pt": "Mortos-vivos na aura: +{acerto} no acerto, +{ca} na CA, +{dano} no dano"
  },
  "ui.status.bebida_ataque_ef": {"pt": "−{n} ataque", "en": "−{n} attack"},
  "ui.status.bebida_ca_ef": {"pt": "−{n} CA", "en": "−{n} AC"},
  "ui.status.bebida_movimento_ef": {"pt": "−{n} movimento", "en": "−{n} movement"},
  "ui.status.hidromel_penalidade_ef": {"pt": "−{n} CA · −{n} Reflexos", "en": "−{n} AC · −{n} Reflex"},
  "ui.status.rum_penalidade_ef": {"pt": "−{n} ataque · −{n} Reflexos", "en": "−{n} attack · −{n} Reflex"},
  "ui.status.absinto_penalidade_ef": {"pt": "−{n} ataque · −{n} CA", "en": "−{n} attack · −{n} AC"},

  "ui.editor.masmorra.barra.largura_caminho": {"pt":"Largura do caminho: ","en":"Road width: "},
  "ui.reacao_fumaca.titulo": {"pt": "Reação: Itens Arremessáveis", "en": "Reaction: Throwable Items"},
  "ui.reacao_fumaca.ataque": {"pt": "{inimigo} vai atacar {alvo}. Escolha um item para reagir:", "en": "{inimigo} is about to attack {alvo}. Choose an item to react:"},
  "ui.reacao_fumaca.efeito_fumaca": {"pt": "A bomba de fumaça deixa o golpe anunciado com desvantagem e cria uma nuvem por 2 rodadas. Consome a bomba sem gastar ações.", "en": "The Smoke Bomb gives the announced attack disadvantage and creates a cloud for 2 rounds. It consumes the bomb without spending actions."},
  "ui.reacao_fumaca.efeito_flash": {"pt": "A bomba de flash exige uma jogada de ataque. Se acertar, o golpe anunciado recebe −2 e desvantagem. Consome a bomba sem gastar ações.", "en": "The Flash Bomb requires an attack roll. On a hit, the announced attack gets −2 and disadvantage. It consumes the bomb without spending actions."},
  "ui.reacao_fumaca.efeito_cola": {"pt": "Cola: exige acerto e o inimigo testa Reflexos (CD 15 ou 18 para a superior); se falhar, seu movimento fica em zero por 2 rodadas. O ataque anunciado continua. Consome a cola sem gastar ações.", "en": "Glue: requires a hit and the enemy makes a Reflex save (DC 15, or 18 for superior); on failure, its movement becomes zero for 2 rounds. The announced attack continues. The glue is consumed without spending actions."},
  "ui.reacao_fumaca.efeito_ambos": {"pt": "Fumaça: desvantagem no golpe anunciado e nuvem por 2 rodadas. Flash: exige acerto para impor −2 e desvantagem ao golpe anunciado. Itens consumidos sem gastar ações.", "en": "Smoke: disadvantage on the announced attack and a cloud for 2 rounds. Flash: must hit to give the announced attack −2 and disadvantage. Items are consumed without spending actions."},
  "ui.reacao_fumaca.lancar": {"pt": "{heroi}: {item} (estoque: {n})", "en": "{heroi}: {item} ({n} available)"},
  "ui.reacao_fumaca.recusar": {"pt": "Não reagir", "en": "Do not react"},
  "ui.reacao_fumaca.tempo": {"pt": "Tempo para reagir: {n}s", "en": "Time to react: {n}s"},
  "ui.reacao_fumaca.aguardando": {"pt": "Aguardando a resolução da reação…", "en": "Waiting for the reaction to resolve…"},
  "ui.reacao_laminas.titulo": {"pt": "Reação: Lâminas de Riposta", "en": "Reaction: Riposte Blades"},
  "ui.reacao_laminas.ataque": {"pt": "{inimigo} errou um ataque corpo a corpo contra você. Quer contra-atacar?", "en": "{inimigo} missed a melee attack against you. Counterattack?"},
  "ui.reacao_laminas.efeito": {"pt": "Gasta 1 lâmina para fazer um ataque corpo a corpo usando Destreza, causando 2 de dano. Alcance: 1 quadrado; uma vez por rodada.", "en": "Spend 1 blade to make a melee attack using Dexterity for 2 damage. Range: 1 square; once per round."},
  "ui.reacao_laminas.usar": {"pt": "{heroi}: ripostar com {item} (estoque: {n})", "en": "{heroi}: counterattack with {item} ({n} available)"},
  "ui.reacao_contra_ataque.titulo": {"pt": "Reação: Contra-Ataque", "en": "Reaction: Counterattack"},
  "ui.reacao_contra_ataque.ataque": {"pt": "{inimigo} errou um ataque contra você. Quer contra-atacar?", "en": "{inimigo} missed an attack against you. Counterattack?"},
  "ui.reacao_contra_ataque.efeito": {"pt": "Ao aceitar, você faz um ataque básico gratuito e paga 4 de fome e sede. Vale uma vez por rodada. Recusar não gasta recursos.", "en": "Accept to make a free basic attack and pay 4 hunger and thirst. Once per round. Declining costs nothing."},
  "ui.reacao_contra_ataque.usar": {"pt": "{heroi}: fazer contra-ataque", "en": "{heroi}: counterattack"},
  "ui.reacao_defesa_impecavel.titulo": {"pt": "Reação: Defesa Impecável", "en": "Reaction: Impeccable Defense"},
  "ui.reacao_defesa_impecavel.ataque": {"pt": "{inimigo} vai atacar {alvo}. Quer ativar a Defesa Impecável?", "en": "{inimigo} is about to attack {alvo}. Activate Impeccable Defense?"},
  "ui.reacao_defesa_impecavel.efeito": {"pt": "Ao aceitar, os ataques contra você ficam com desvantagem e você fica imune a Ataque Furtivo até seu próximo turno. Custa 4 de fome e sede e inicia a recarga de 5 rodadas.", "en": "Accept to impose disadvantage on attacks against you and become immune to Sneak Attack until your next turn. Costs 4 hunger and thirst and starts a 5-round cooldown."},
  "ui.reacao_defesa_impecavel.usar": {"pt": "{heroi}: ativar Defesa Impecável", "en": "{heroi}: activate Impeccable Defense"},
  "ui.reacao_defensiva.titulo": {"pt": "Reação: Proteção Defensiva", "en": "Reaction: Defensive Protection"},
  "ui.reacao_tatica_defensiva.titulo": {"pt": "Reação: Tática Defensiva", "en": "Reaction: Defensive Tactics"},
  "ui.reacao_tatica_defensiva.ataque": {"pt": "{inimigo} vai atacar {alvo}. Quer protegê-lo com a Tática Defensiva?", "en": "{inimigo} is about to attack {alvo}. Protect them with Defensive Tactics?"},
  "ui.reacao_tatica_defensiva.efeito": {"pt": "Ao aceitar, você recebe metade do dano que atingir o aliado por 1d4 rodadas. Custa 4 de fome e sede e inicia a recarga de 5 rodadas.", "en": "Accept to take half the damage dealt to the ally for 1d4 rounds. Costs 4 hunger and thirst and starts a 5-round cooldown."},
  "ui.reacao_tatica_defensiva.usar": {"pt": "{heroi}: proteger {alvo}", "en": "{heroi}: protect {alvo}"},
  "ui.inv.pilha_aria": {"pt": "{n} unidades", "en": "{n} units"},
  "ui.amaldicoar_xama.titulo": {"pt": "Amaldiçoado pelo xamã!", "en": "Cursed by the shaman!"},
  "ui.amaldicoar_xama.descricao": {"pt": "A magia de {monstro} enfraquece você temporariamente.", "en": "The magic of {monstro} temporarily weakens you."},
  "ui.amaldicoar_xama.penalidades": {"pt": "{ataque} em ataques, {dano} no dano, {ca} na CA e {resistencia} nos testes de resistência.", "en": "{ataque} to attack rolls, {dano} to damage, {ca} to AC and {resistencia} to saving throws."},
  "ui.amaldicoar_xama.duracao": {"pt": "Duração restante: {n} rodada(s)", "en": "Remaining duration: {n} round(s)"},
  "ui.amaldicoar_xama.termino": {"pt": "Estas penalidades terminam automaticamente quando a duração acabar.", "en": "These penalties end automatically when the duration expires."},
  "ui.presenca_aterradora.titulo": {"pt": "Presença Aterradora!", "en": "Frightful Presence!"},
  "ui.presenca_aterradora.fonte_padrao": {"pt": "o monstro", "en": "the monster"},
  "ui.presenca_aterradora.descricao": {"pt": "A presença de {monstro} abala sua coragem. Ao falhar no teste de Vontade, você sofre −1 nas jogadas de ataque durante a primeira rodada do combate.", "en": "The presence of {monstro} shakes your courage. Failing the Will save imposes −1 to your attack rolls during the first combat round."},
  "ui.presenca_aterradora.penalidade": {"pt": "−1 nas jogadas de ataque.", "en": "−1 to attack rolls."},
  "ui.presenca_aterradora.duracao": {"pt": "Duração: primeira rodada do combate.", "en": "Duration: first combat round."},
  "ui.presenca_aterradora.status": {"pt": "−1 no ataque · primeira rodada", "en": "−1 attack · first combat round"},
  "ui.silencio.titulo": {"pt": "Silenciado!", "en": "Silenced!"},
  "ui.silencio.descricao": {"pt": "Você está numa área de Silêncio. Não pode lançar magias e os bônus da Canção Heroica ficam suspensos. Ainda pode se mover, atacar e realizar outras ações disponíveis.", "en": "You are in an area of Silence. You cannot cast spells and Heroic Song bonuses are suppressed. You can still move, attack and take other available actions."},
  "ui.silencio.duracao": {"pt": "Enquanto permanecer na área de Silêncio", "en": "While you remain in the area of Silence"},
  "ui.silencio.rodadas": {"pt": "Duração restante da área: {n} rodada(s)", "en": "Area duration remaining: {n} round(s)"},
  "ui.silencio.sair": {"pt": "Sair da área encerra o efeito sobre você. Se houver áreas sobrepostas, é preciso sair de todas elas.", "en": "Leaving the area ends its effect on you. If areas overlap, you must leave all of them."},
  "ui.derrubado.titulo": {"pt": "Derrubado!", "en": "Knocked down!"},
  "ui.derrubado.descricao": {"pt": "O golpe de {monstro} derrubou você e impediu seu deslocamento. Você ainda pode atacar e realizar outras ações disponíveis. O movimento volta no turno seguinte ao afetado.", "en": "The blow from {monstro} knocked you down and prevented movement. You can still attack and take other available actions. Movement returns on the turn after the affected one."},
  "ui.derrubado.duracao_atual": {"pt": "Sem movimento pelo restante deste turno", "en": "No movement for the rest of this turn"},
  "ui.derrubado.duracao_proximo": {"pt": "Sem movimento durante seu próximo turno", "en": "No movement during your next turn"},
  "ui.agarrado.titulo": {"pt": "Agarrado!", "en": "Grappled!"},
  "ui.agarrado.descricao": {"pt": "Você está agarrado por {monstro}. Não pode se mover e sofre −2 nas rolagens de ataque. Ainda pode atacar e realizar outras ações disponíveis.", "en": "You are grappled by {monstro}. You cannot move and suffer −2 to attack rolls. You can still attack and take other available actions."},
  "ui.agarrado.duracao": {"pt": "Até escapar ou o monstro ser derrotado", "en": "Until you escape or the monster is defeated"},
  "ui.agarrado.escape": {"pt": "No início de cada turno, você tenta escapar automaticamente: {testes} CD {dc}. Basta passar em um dos testes para se libertar.", "en": "At the start of each turn, you automatically attempt to escape: {testes} DC {dc}. Passing any one of the checks frees you."},
  "ui.agarrado.ou": {"pt": " ou ", "en": " or "},
  "ui.agarrado.save.forca": {"pt": "Força", "en": "Strength"},
  "ui.agarrado.save.fortitude": {"pt": "Fortitude", "en": "Fortitude"},
  "ui.agarrado.save.reflexos": {"pt": "Reflexos", "en": "Reflexes"},
  "ui.agarrado.save.vontade": {"pt": "Vontade", "en": "Will"},
  "ui.prisao.teia.titulo": {"pt": "Preso pela teia!", "en": "Trapped in a web!"},
  "ui.prisao.teia.descricao": {"pt": "A teia prende seu corpo. Você não pode se mover nem agir durante seu próximo turno. Encerre esse turno para se libertar.", "en": "The web binds your body. You cannot move or act during your next turn. End that turn to break free."},
  "ui.prisao.teia.duracao": {"pt": "Duração: seu próximo turno", "en": "Duration: your next turn"},
  "ui.prisao.cola.titulo": {"pt": "Preso pela cola!", "en": "Stuck in glue!"},
  "ui.prisao.cola.descricao": {"pt": "A cola prende seus pés ao chão e impede seu deslocamento. A imobilização termina quando a duração do efeito acabar.", "en": "Glue sticks your feet to the floor and prevents movement. The restraint ends when the effect expires."},
  "ui.prisao.cola.duracao": {"pt": "Duração restante: {n} rodada(s)", "en": "Remaining duration: {n} round(s)"},
  "ui.prisao.piche.titulo": {"pt": "Preso no piche!", "en": "Stuck in tar!"},
  "ui.prisao.piche.descricao": {"pt": "O piche gruda nos seus pés. Entrar, sair ou andar nele encerra seu deslocamento após uma casa neste turno. Você ainda pode realizar suas ações. No próximo turno, poderá andar novamente.", "en": "Tar sticks to your feet. Entering, leaving or moving through it ends your movement after one tile this turn. You can still take your actions. You can move again next turn."},
  "ui.prisao.piche.duracao": {"pt": "Duração: enquanto atravessar o piche", "en": "Duration: while moving through tar"},
  "ui.hud.repetir_sala_tutorial": {"en": "Repeat my training room", "pt": "Repetir minha sala de treinamento"},
  "ui.marker.title": {"en": "Mark", "pt": "Marcar"},
  "ui.marker.attack": {"en": "⚔ Attack", "pt": "⚔ Atacar"},
  "ui.marker.danger": {"en": "⚠ Danger", "pt": "⚠ Perigo"},
  "ui.marker.investigate": {"en": "🔎 Investigate", "pt": "🔎 Investigar"},
  "ui.marker.move": {"en": "➤ Move", "pt": "➤ Mover"},
  "ui.marker.target_prompt": {"en": "Click a visible tile or enemy, or use arrows + Enter. Esc/B cancels. Marking: {category}.", "pt": "Clique numa casa ou inimigo visível, ou use as setas + Enter. Esc/B cancela. Marcador: {category}."},
  "ui.marker.invalid_target": {"en": "Choose a visible, valid tile.", "pt": "Escolha uma casa válida e visível."},
  "ui.marker.sent": {"en": "Tactical marker sent to the party.", "pt": "Marcador tático enviado ao grupo."},
  "ui.marker.send_failed": {"en": "The marker could not be sent.", "pt": "Não foi possível enviar o marcador."},
  "ui.monster.inspect.hint": {"en": "Right-click or touch and hold to inspect", "pt": "Clique com o botão direito ou toque e segure para examinar"},
  "ui.monster.inspect.close": {"en": "Close creature sheet", "pt": "Fechar ficha"},
  "ui.monster.inspect.attack_now": {"en": "Can attack from here", "pt": "Pode atacar daqui"},
  "ui.monster.inspect.move_attack": {"en": "Can reach and attack", "pt": "Pode alcançar e atacar"},
  "ui.bestiario.marco": {"en": "📖 Bestiary updated: {n} confirmed kills. New creature knowledge unlocked.", "pt": "📖 Bestiário atualizado: {n} abates confirmados. Novos conhecimentos sobre a criatura foram liberados."},
  "ui.diario.titulo": {"en": "Adventurers' Journal", "pt": "Diário dos Aventureiros"},
  "ui.diario.subtitulo": {"en": "The campaign's discoveries and your personal field notes", "pt": "Descobertas da campanha e suas anotações de campo"},
  "ui.diario.abrir": {"en": "📖 Open Adventurers' Journal", "pt": "📖 Abrir Diário dos Aventureiros"},
  "ui.diario.pagina_missoes": {"en": "Missions", "pt": "Missões"},
  "ui.diario.pagina_itens": {"en": "Important items", "pt": "Itens importantes"},
  "ui.diario.pagina_bestiario": {"en": "Bestiary", "pt": "Bestiário"},
  "ui.diario.fechar": {"en": "Close journal", "pt": "Fechar diário"},
  "ui.diario.etapa": {"en": "Stage {n}", "pt": "Etapa {n}"},
  "ui.diario.concluida": {"en": "Completed", "pt": "Concluída"},
  "ui.diario.em_andamento": {"en": "In progress", "pt": "Em andamento"},
  "ui.diario.saidas_descobertas": {"en": "Discovered exits: {n}", "pt": "Saídas descobertas: {n}"},
  "ui.diario.sem_missoes": {"en": "No missions have been recorded yet.", "pt": "Nenhuma missão foi registrada ainda."},
  "ui.diario.sem_itens": {"en": "No important items have been recorded yet.", "pt": "Nenhum item importante foi registrado ainda."},
  "ui.diario.sem_bestiario": {"en": "Defeat creatures to add field notes to your bestiary.", "pt": "Derrote criaturas para registrar observações no seu bestiário."},
  "ui.diario.abates": {"en": "Confirmed defeats: {n}", "pt": "Abates confirmados: {n}"},
  "ui.diario.aventura.destino_1": {"en": "Suspicious House", "pt": "Casa suspeita"},
  "ui.diario.aventura.destino_2": {"en": "Leonel's Hideout", "pt": "Esconderijo de Leonel"},
  "ui.diario.aventura.destino_3": {"en": "Ad’Hadal", "pt": "Ad´Hadal"},
  "ui.diario.aventura.destino_4": {"en": "Depths of Ad’Hadal", "pt": "Profundezas de Ad´Hadal"},
  "ui.diario.aventura.destino_5": {"en": "Cavern", "pt": "Caverna"},
  "ui.diario.aventura.destino_6": {"en": "Badlands", "pt": "Terrenos"},
  "ui.diario.aventura.destino_7": {"en": "Secret Chamber", "pt": "Sala Secreta"},
  "ui.diario.aventura.destino_8": {"en": "Desert", "pt": "Deserto"},
  "ui.diario.aventura.destino_9": {"en": "Dungeon of Death", "pt": "Calabouço da Morte"},
  "ui.diario.aventura.destino_10": {"en": "Dungeon of Death", "pt": "Calabouço da Morte"},
  "ui.diario.aventura.treinamento": {"en": "Training Field", "pt": "Campo de Treinamento"},
  "ui.diario.aventura.sombras_vau": {"en": "Ambush at the Ford", "pt": "Emboscada no Vau"},
  "ui.diario.aventura.sombras_minas": {"en": "Deepstone Mines", "pt": "Minas de Pedra-Funda"},
  "ui.diario.aventura.sombras_covil": {"en": "Blackclaw Lair", "pt": "Covil da Garra Negra"},
  "ui.diario.erro": {"en": "Could not open the journal. Try again from the Refuge.", "pt": "Não foi possível abrir o diário. Tente novamente pelo Refúgio."},
  "ui.diario.carregando": {"en": "Opening the journal…", "pt": "Abrindo o diário…"},
  "ui.diario.tentar_novamente": {"en": "Try again", "pt": "Tentar novamente"},
  "ui.inv.cinto": {"pt": "Cinto", "en": "Belt"},
  "ui.inv.cinto_bolso_vazio": {"pt": "Bolso {n} vazio", "en": "Empty pocket {n}"},
  "ui.inv.estatisticas_indisponiveis": {"pt": "Estatísticas indisponíveis.", "en": "Stats unavailable."},
  "ui.inv.atalhos": {"pt": "Atalhos", "en": "Shortcuts"},
  "ui.inv.atalhos_titulo": {"pt": "ATALHOS", "en": "SHORTCUTS"},
  "ui.inv.slots_atalho": {"pt": "Slots de atalho", "en": "Shortcut slots"},
  "ui.inv.estatisticas": {"pt": "Estatísticas", "en": "Stats"},
  "ui.inv.mostrar_estatisticas": {"pt": "Mostrar estatísticas", "en": "Show stats"},
  "ui.inv.ocultar_estatisticas": {"pt": "Ocultar estatísticas", "en": "Hide stats"},
  "ui.inv.mostrar_atalhos": {"pt": "Mostrar atalhos", "en": "Show shortcuts"},
  "ui.inv.ocultar_atalhos": {"pt": "Ocultar atalhos", "en": "Hide shortcuts"},
  "ui.inv.reserva": {"pt": "Reserva", "en": "Reserve"},
  "ui.inv.reserva_regen": {"pt": "{hp} HP; +1 HP por rodada", "en": "{hp} HP; +1 HP per round"},
  "ui.inv.aljava_slot_vazio": {"pt": "Munição {n} (até 40)", "en": "Ammunition {n} (up to 40)"},
  "dado.bomba_de_flash_de_gilo": {
    "en": "Gilo's Flash Bomb",
    "pt": "Bomba de Flash de Gilo"
  },
  "dado.bomba_flash_reacao_leonel": {
    "en": "Leonel's Flash Bomb",
    "pt": "Bomba de Flash de Leonel"
  },
  "cat.item.flecha_envenenada.nome": {
    "en": "Poisoned Arrow",
    "pt": "Flecha Envenenada"
  },
  "cat.item.flechas_incendiarias_envenenadas.nome": {
    "en": "Poisoned Incendiary Arrows",
    "pt": "Flechas Incendiárias Envenenadas"
  },
  "cat.item.flechas_prata_envenenadas.nome": {
    "en": "Poisoned Silver Arrows",
    "pt": "Flechas de Prata Envenenadas"
  },
  "cat.item.flechas_explosivas_envenenadas.nome": {
    "en": "Poisoned Explosive Arrows",
    "pt": "Flechas Explosivas Envenenadas"
  },
  "cat.item.flechas_magicas_envenenadas.nome": {
    "en": "Poisoned Magic Arrows",
    "pt": "Flechas Mágicas Envenenadas"
  },
  "cat.item.flechas_magicas_mais_2_envenenadas.nome": {
    "en": "Poisoned Magic Arrows +2",
    "pt": "Flechas Mágicas +2 Envenenadas"
  },
  "cat.item.flechas_cristal_actus_envenenadas.nome": {
    "en": "Poisoned Actus Crystal Arrows",
    "pt": "Flechas de Cristal Actus Envenenadas"
  },
  "cat.item.flechas_cristal_fragmentacao_envenenadas.nome": {
    "en": "Poisoned Fragmentation Crystal Arrows",
    "pt": "Flechas de Cristal de Fragmentação Envenenadas"
  },
  "cat.item.municao_envenenada": {
    "en": "{nome}",
    "pt": "{nome}"
  },
  "cat.item.virote_envenenado.nome": {
    "en": "Poisoned Bolt",
    "pt": "Virote Envenenado"
  },
  "cat.item.virotes_incendiarios_envenenados.nome": {
    "en": "Poisoned Incendiary Bolts",
    "pt": "Virotes Incendiários Envenenados"
  },
  "cat.item.virotes_prata_envenenados.nome": {
    "en": "Poisoned Silver Bolts",
    "pt": "Virotes de Prata Envenenados"
  },
  "cat.item.virotes_explosivos_envenenados.nome": {
    "en": "Poisoned Explosive Bolts",
    "pt": "Virotes Explosivos Envenenados"
  },
  "cat.item.virotes_magicos_envenenados.nome": {
    "en": "Poisoned Magic Bolts",
    "pt": "Virotes Mágicos Envenenados"
  },
  "cat.item.virotes_magicos_mais_2_envenenados.nome": {
    "en": "Poisoned Magic Bolts +2",
    "pt": "Virotes Mágicos +2 Envenenados"
  },
  "cat.item.virotes_cristal_actus_envenenados.nome": {
    "en": "Poisoned Actus Crystal Bolts",
    "pt": "Virotes de Cristal Actus Envenenados"
  },
  "cat.item.virotes_cristal_fragmentacao_envenenados.nome": {
    "en": "Poisoned Fragmentation Crystal Bolts",
    "pt": "Virotes de Cristal de Fragmentação Envenenados"
  },
  "dado.ataque": {"en":"Attack","pt":"Ataque"},
  "dado.ataque_da_lanca": {"en":"Spear attack","pt":"Ataque da lança"},
  "dado.dano_perfurante": {"en":"Piercing damage","pt":"Dano perfurante"},
  "dado.dano_eletrico": {"en":"Lightning damage","pt":"Dano elétrico"},
  "dado.acerto": {
    "en": "To-hit",
    "pt": "Acerto"
  },
  "dado.afogamento_rodamoinho": {
    "en": "🌊 Drowning — Deep whirlpool",
    "pt": "🌊 Afogamento — Rodamoinho profundo"
  },
  "dado.amaldicoar_de": {
    "en": "{nome} — Curse",
    "pt": "{nome} — Amaldiçoar"
  },
  "dado.armadura": {
    "en": "Armour",
    "pt": "Armadura"
  },
  "dado.arremesso": {
    "en": "Throw",
    "pt": "Arremesso"
  },
  "dado.arremesso_de": {
    "en": "{nome} — Throw",
    "pt": "{nome} — Arremesso"
  },
  "dado.arremesso_de_item": {
    "en": "Throw ({item})",
    "pt": "Arremesso ({item})"
  },
  "dado.ataque_das_sombras": {
    "en": "Shadow Strike",
    "pt": "Ataque das Sombras"
  },
  "dado.ataque_furtivo": {
    "en": "Sneak Attack",
    "pt": "Ataque Furtivo"
  },
  "dado.manto_de_raios": {
    "en": "Lightning Mantle",
    "pt": "Manto de Raios"
  },
  "dado.cota_ourico": {
    "en": "Hedgehog Chainmail Spikes",
    "pt": "Espinhos da Cota do Ouriço"
  },
  "dado.ataque_furtivo_reacao": {
    "en": "Sneak Attack (reaction)",
    "pt": "Ataque Furtivo (reação)"
  },
  "dado.ataque_mao_principal": {
    "en": "⚔️ Attack (Main Hand)",
    "pt": "⚔️ Ataque (Mão Principal)"
  },
  "dado.ataque_mao_secundaria": {
    "en": "🗡️ Attack (Off Hand)",
    "pt": "🗡️ Ataque (Mão Secundária)"
  },
  "dado.bordao_cd": {
    "en": "Staff — stun DC",
    "pt": "Bordão — CD do atordoamento"
  },
  "dado.brasa_no_chao": {
    "en": "Embers on the ground",
    "pt": "Brasa no chão"
  },
  "dado.carapaca_espinhosa": {
    "en": "Spiked Carapace",
    "pt": "Carapaça Espinhosa"
  },
  "dado.chama_viva": {
    "en": "Live flame",
    "pt": "Chama viva"
  },
  "dado.chamas_de_piche": {
    "en": "Pitch fire",
    "pt": "Chamas de piche"
  },
  "dado.barril_piche_explosao": {
    "en": "Pitch barrel explosion",
    "pt": "Explosão do barril de piche"
  },
  "dado.barril_destilado_explosao": {
    "en": "Liquor barrel explosion",
    "pt": "Explosão do barril de destilado"
  },
  "dado.barril_polvora_explosao": {
    "en": "Gunpowder barrel explosion",
    "pt": "Explosão do barril de pólvora"
  },
  "dado.mesa_quimica_explosao": {
    "en": "Alchemical table explosion",
    "pt": "Explosão da mesa de química"
  },
  "dado.chamas_vivas_ira_rocha": {
    "en": "🌋 Living Flames — Wrath of the Burning Rock",
    "pt": "🌋 Chamas Vivas — Ira da Rocha Ardente"
  },
  "dado.colisao_parede_de": {
    "en": "Collision with the wall - {nome}",
    "pt": "Colisao contra a parede - {nome}"
  },
  "dado.constricao_de": {
    "en": "Constriction — {nome}",
    "pt": "Constrição — {nome}"
  },
  "dado.corpo_eletrico": {
    "en": "⚡ Lightning Body",
    "pt": "⚡ Corpo Elétrico"
  },
  "dado.corpo_em_chamas": {
    "en": "🔥 Burning Body",
    "pt": "🔥 Corpo em Chamas"
  },
  "dado.corpo_energetico": {
    "en": "Energy Body",
    "pt": "Corpo Energético"
  },
  "dado.cura": {
    "en": "Heal",
    "pt": "Cura"
  },
  "dado.cura_em_area": {
    "en": "Mass Heal",
    "pt": "Cura em Área"
  },
  "dado.manto_misericordia_cura": {
    "en": "Celestial Mantle healing",
    "pt": "Cura do Manto Celestial"
  },
  "dado.manto_misericordia_area": {
    "en": "Celestial Mantle for {alvo}",
    "pt": "Manto Celestial para {alvo}"
  },
  "dado.cuspir_acido_de": {
    "en": "{nome} — Spit Acid",
    "pt": "{nome} — Cuspir Ácido"
  },
  "dado.dano": {
    "en": "Damage",
    "pt": "Dano"
  },
  "dado.dano_2a_mao": {
    "en": "Damage (off hand)",
    "pt": "Dano (2ª mão)"
  },
  "dado.dano_arremesso": {
    "en": "Damage (throw)",
    "pt": "Dano (arremesso)"
  },
  "dado.dano_de_item": {
    "en": "Damage ({item})",
    "pt": "Dano ({item})"
  },
  "dado.dano_reacao": {
    "en": "Damage (reaction)",
    "pt": "Dano (reação)"
  },
  "dado.dano_retaliacao": {
    "en": "Retaliation Damage",
    "pt": "Dano de Retaliação"
  },
  "dado.desarmar_de": {
    "en": "{nome} — Disarm",
    "pt": "{nome} — Desarmar"
  },
  "dado.descartado": {
    "en": "{label} — discarded",
    "pt": "{label} — descartado"
  },
  "dado.dominado": {
    "en": "{nome} (dominated)",
    "pt": "{nome} (dominado)"
  },
  "dado.explosao_6d6": {
    "en": "🔥 Blast 6d6",
    "pt": "🔥 Explosão 6d6"
  },
  "dado.fogo_da_arma_de": {
    "en": "Weapon fire - {nome}",
    "pt": "Fogo da arma - {nome}"
  },
  "dado.fogueira": {
    "en": "Campfire",
    "pt": "Fogueira"
  },
  "dado.forca_descomunal_de": {
    "en": "{nome} — Monstrous Strength",
    "pt": "{nome} — Força Descomunal"
  },
  "dado.furtividade_de": {
    "en": "{nome} — Stealth",
    "pt": "{nome} — Furtividade"
  },
  "dado.sangue_frio": {"en":"Cold Blood (discarded)","pt":"Sangue Frio (descartado)"},
  "dado.verso_ferino": {"en":"Barbed Verse","pt":"Verso Ferino"},
  "dado.juizo_solar": {"en":"Solar Judgement","pt":"Juízo Solar"},
  "dado.golpe_sagrado": {
    "en": "Holy Strike",
    "pt": "Golpe Sagrado"
  },
  "dado.golpe_sagrado_extra": {
    "en": "Holy Strike — chosen damage",
    "pt": "Golpe Sagrado — dano escolhido"
  },
  "dado.imposicao_das_maos": {
    "en": "Lay on Hands",
    "pt": "Imposição das Mãos"
  },
  "dado.investida_brutal_de": {
    "en": "Brutal Charge - {nome}",
    "pt": "Investida Brutal - {nome}"
  },
  "dado.investida_flamejante_de": {
    "en": "Flaming Charge - {nome}",
    "pt": "Investida Flamejante - {nome}"
  },
  "dado.lava": {
    "en": "🔥 Lava",
    "pt": "🔥 Lava"
  },
  "dado.geiser_lava": {
    "en": "🌋 Lava geyser",
    "pt": "🌋 Gêiser de lava"
  },
  "dado.fumarola": {
    "en": "🌫️ Fumarole burst",
    "pt": "🌫️ Rajada da fumarola"
  },
  "dado.licantropia": {
    "en": "Lycanthropy — {nome}",
    "pt": "Licantropia — {nome}"
  },
  "dado.licantropia_pos_combate": {
    "en": "Post-combat lycanthropy — {nome}",
    "pt": "Licantropia pós-combate — {nome}"
  },
  "dado.linha": {
    "en": "⚡ Line",
    "pt": "⚡ Linha"
  },
  "dado.mare_viva_de": {
    "en": "🌊 Living Tide — {nome}",
    "pt": "🌊 Maré Viva — {nome}"
  },
  "dado.modo.desvantagem": {
    "en": "disadvantage",
    "pt": "desvantagem"
  },
  "dado.modo.vantagem": {
    "en": "advantage",
    "pt": "vantagem"
  },
  "dado.morte_explosiva_de": {
    "en": "Explosive Death — {nome}",
    "pt": "Morte Explosiva — {nome}"
  },
  "dado.movimento": {
    "en": "Movement",
    "pt": "Movimento"
  },
  "dado.nome_descartado": {
    "en": "{nome} — discarded",
    "pt": "{nome} — descartado"
  },
  "dado.nome_habilidade": {
    "en": "{nome} — {habilidade}",
    "pt": "{nome} — {habilidade}"
  },
  "dado.nome_item": {
    "en": "{nome} — {item}",
    "pt": "{nome} — {item}"
  },
  "dado.nome_modo": {
    "en": "{nome} — {modo}",
    "pt": "{nome} — {modo}"
  },
  "dado.nome_save": {
    "en": "{nome} — {save}",
    "pt": "{nome} — {save}"
  },
  "dado.olhar_petrificante_alvo": {
    "en": "Petrifying Gaze — {alvo}",
    "pt": "Olhar Petrificante — {alvo}"
  },
  "dado.prisao_de_chamas": {
    "en": "🔥 Prison of Flames{motivo}",
    "pt": "🔥 Prisão de Chamas{motivo}"
  },
  "dado.prisao_de_chamas.contato": {
    "en": " — contact",
    "pt": " — contato"
  },
  "dado.prisao_de_chamas.calor": {
    "en": " — heat",
    "pt": " — calor"
  },
  "dado.prisao_de_chamas.entrada": {
    "en": " — entering",
    "pt": " — entrada"
  },
  "dado.prisao_de_chamas.inicio_turno": {
    "en": " — start of turn",
    "pt": " — início do turno"
  },
  "dado.prisao_de_chamas.calor_inicio_turno": {
    "en": " — heat at start of turn",
    "pt": " — calor no início do turno"
  },
  "dado.reacao_de": {
    "en": "{nome} — reaction",
    "pt": "{nome} — reação"
  },
  "dado.recuperar_de": {
    "en": "{nome} — Recover",
    "pt": "{nome} — Recuperar"
  },
  "dado.reflexos": {
    "en": "Reflex",
    "pt": "Reflexos"
  },
  "dado.reflexos_explosao_vapor": {
    "en": "Reflex — Steam Burst",
    "pt": "Reflexos — Explosão de Vapor"
  },
  "dado.reflexos_morte_explosiva": {
    "en": "Reflex — Explosive Death",
    "pt": "Reflexos — Morte Explosiva"
  },
  "dado.resistencia": {
    "en": "Save",
    "pt": "Resistência"
  },
  "dado.save.forca": {
    "en": "Strength",
    "pt": "Força"
  },
  "dado.save.fortitude": {
    "en": "Fortitude",
    "pt": "Fortitude"
  },
  "dado.save.reflexos": {
    "en": "Reflex",
    "pt": "Reflexos"
  },
  "dado.save.vontade": {
    "en": "Will",
    "pt": "Vontade"
  },
  "dado.sobrecarga": {
    "en": "Overload",
    "pt": "Sobrecarga"
  },
  "dado.sopro_de_dragao_de": {
    "en": "{nome} — Dragon Breath",
    "pt": "{nome} — Sopro de Dragão"
  },
  "dado.sorte_2_no_ataque": {
    "en": "🎲 Luck (+2 to the attack)",
    "pt": "🎲 Sorte (+2 no ataque)"
  },
  "dado.sorte_2_no_teste_de_resistencia": {
    "en": "🎲 Luck (+2 to the save)",
    "pt": "🎲 Sorte (+2 no teste de resistência)"
  },
  "dado.sorte_nova_rolagem": {
    "en": "🎲 Luck (reroll)",
    "pt": "🎲 Sorte (nova rolagem)"
  },
  "dado.sorte_rerrola": {
    "en": "🎲 Luck — {nome} rerolls (−2)",
    "pt": "🎲 Sorte — {nome} rerrola (−2)"
  },
  "dado.tempestade_ciclones_quantidade": {
    "en": "🌪️ Cyclone Storm — count",
    "pt": "🌪️ Tempestade de Ciclones — quantidade"
  },
  "dado.veneno_da_medusa": {
    "en": "Medusa's Venom",
    "pt": "Veneno da Medusa"
  },
  "dado.veneno_do_lacralion": {
    "en": "Lacralion Venom",
    "pt": "Veneno do Lacralion"
  },
  "ui.acao.arremessar_arma": {
    "en": "🎯 Throw {nome}",
    "pt": "🎯 Arremessar {nome}"
  },
  "ui.acoes.custo": {
    "en": "Cost",
    "pt": "Custo"
  },
  "ui.acoes.explicacao_bonus": {
    "en": "Bonus action: quick abilities and healing potions; once per turn.",
    "pt": "Ação bônus: habilidades rápidas e poções de cura; uma vez por rodada."
  },
  "ui.acoes.explicacao_livre": {
    "en": "Free action: small interactions that do not spend the main or bonus action.",
    "pt": "Ação livre: interações rápidas que não gastam a ação principal ou bônus."
  },
  "ui.acoes.explicacao_movimento": {
    "en": "Movement: spend blue squares to walk through the dungeon.",
    "pt": "Movimento: gaste os quadrados azuis para andar pela masmorra."
  },
  "ui.acoes.explicacao_passiva": {
    "en": "Passive: always active; no action is spent.",
    "pt": "Passiva: fica sempre ativa; não gasta ação."
  },
  "ui.acoes.explicacao_principal": {
    "en": "Main action: normally one attack, spell, item or technique each turn.",
    "pt": "Ação principal: normalmente um ataque, magia, item ou técnica por rodada."
  },
  "ui.acoes.explicacao_reacao": {
    "en": "Reaction: used in response to a specific event.",
    "pt": "Reação: usada em resposta a um evento específico."
  },
  "ui.acoes.explicacao_titulo": {
    "en": "How actions work",
    "pt": "Como funcionam as ações"
  },
  "ui.acoes.tipo_bonus": {
    "en": "Bonus action",
    "pt": "Ação bônus"
  },
  "ui.acoes.tipo_livre": {
    "en": "Free action",
    "pt": "Ação livre"
  },
  "ui.acoes.tipo_passiva": {
    "en": "Passive",
    "pt": "Passiva"
  },
  "ui.acoes.tipo_principal": {
    "en": "Main action",
    "pt": "Ação principal"
  },
  "ui.acoes.tipo_reacao": {
    "en": "Reaction",
    "pt": "Reação"
  },
  "ui.acoes.uso": {
    "en": "Use",
    "pt": "Uso"
  },
  "ui.afogamento.dano": {
    "en": "{dano} drowning damage",
    "pt": "{dano} de dano de afogamento"
  },
  "ui.afogamento.desc": {
    "en": "The character failed the Fortitude save against the deep whirlpool and is taking drowning damage.",
    "pt": "O personagem falhou no teste de Fortitude contra o redemoinho profundo e sofreu dano de afogamento."
  },
  "ui.afogamento.fome_sede": {
    "en": "-1 Hunger and -1 Thirst",
    "pt": "-1 de Fome e -1 de Sede"
  },
  "ui.afogamento.fortitude": {
    "en": "Fortitude DC {dc}: failed",
    "pt": "Fortitude CD {dc}: falhou"
  },
  "ui.afogamento.onda_desc": {
    "en": "The Enveloping Wave keeps the character trapped and causes continuous drowning damage.",
    "pt": "A Onda Envolvente mantém o personagem preso e causa dano contínuo de afogamento."
  },
  "ui.afogamento.onda_escape": {
    "en": "Escape at the start of the character's turn with Fortitude DC {dc}",
    "pt": "Escapa no início do próprio turno com Fortitude CD {dc}"
  },
  "ui.afogamento.onda_extra": {
    "en": "+{dano} extra damage for being on water",
    "pt": "+{dano} de dano adicional por estar na água"
  },
  "ui.afogamento.status": {
    "en": "DROWNING · {dano} DAMAGE",
    "pt": "AFOGAMENTO · {dano} DE DANO"
  },
  "ui.ajuda.camera": {
    "en": "<b>3D camera:</b> drag = orbit · right button = pan · scroll = zoom · with a flying hero, hold the right button and scroll up/down to change height · <b>R</b> or ⌂ = default view · 🎲 toggles 2D/3D.",
    "pt": "<b>Câmera 3D:</b> arrastar = orbitar · direito = pan · scroll = zoom · com um herói voando, mantenha o botão direito pressionado e use scroll up/down para alterar a altura · <b>R</b> ou ⌂ = vista padrão · 🎲 alterna 2D/3D."
  },
  "ui.ajuda.dados": {
    "en": "<b>Dice:</b> <span style=\"color:#FF5500\">■ d20</span> attack/checks · <span style=\"color:#FF1111\">■ d6</span> / <span style=\"color:#0055FF\">■ d8</span> damage · <span style=\"color:#2ecc71\">■ green</span> die kept · <span style=\"color:#e74c3c\">■ red</span> discarded.",
    "pt": "<b>Dados:</b> <span style=\"color:#FF5500\">■ d20</span> ataque/testes · <span style=\"color:#FF1111\">■ d6</span> / <span style=\"color:#0055FF\">■ d8</span> dano · <span style=\"color:#2ecc71\">■ verde</span> dado mantido · <span style=\"color:#e74c3c\">■ vermelho</span> descartado."
  },
  "ui.ajuda.fome_sede": {
    "en": "<b>Hunger 🍖 and Thirst 💧:</b> they drop over time and with abilities — at zero they cause penalties. Eat/drink in the city or with items.",
    "pt": "<b>Fome 🍖 e Sede 💧:</b> caem com o tempo e com habilidades — zeradas causam penalidades. Coma/beba na cidade ou com itens."
  },
  "ui.ajuda.joystick_camera": {
    "en": "<b>3D camera with controller:</b> the configured camera button switches the right stick between target cursor and camera · the triggers zoom · with a flying hero, hold L1+L2 to descend or L1+R2 to ascend · the configured reset button restores the view.",
    "pt": "<b>Câmera 3D com controle:</b> o botão configurado para câmera alterna o analógico direito entre cursor de alvo e câmera · os gatilhos controlam o zoom · com um herói voando, segure L1+L2 para descer ou L1+R2 para subir · o botão de restaurar volta à vista padrão."
  },
  "ui.ajuda.joystick_menu": {
    "en": "<b>Menus, city and world map:</b> D-pad or left stick navigates · right stick scrolls the world map up/down · the configured confirm button activates · the cancel button goes back. Menu opens pause; View opens the hero menus; the triggers change Items, Abilities, Magic and Stats. In the inventory, Confirm selects, equips or moves items; the secondary face button uses the focused consumable, scroll or throwable; and the upper face button drops a previously selected item during a dungeon. In a hero menu, focus an action and hold the left shoulder button + one of the face buttons to assign it to a shortcut. In text fields, Confirm opens the virtual keyboard.",
    "pt": "<b>Menus, cidade e mapa-múndi:</b> direcional ou analógico esquerdo navega · segundo direcional rola o mapa-múndi para cima/baixo · o botão de confirmar ativa · o de cancelar volta. Menu abre a pausa; View abre os menus do herói; os gatilhos alternam Itens, Habilidades, Magias e Estatísticas. No inventário, Confirmar seleciona, equipa ou move itens; o botão frontal secundário usa o consumível, pergaminho ou arremessável focalizado; e o botão frontal superior larga, na masmorra, um item já selecionado. Em um menu do herói, selecione uma ação e segure o botão superior esquerdo + um botão frontal para colocá-la em um atalho. Em campos de texto, Confirmar abre o teclado virtual."
  },
  "ui.ajuda.joystick_titulo": {
    "en": "🎮 Controller",
    "pt": "🎮 Joystick"
  },
  "ui.ajuda.joystick_turno": {
    "en": "<b>Dungeon:</b> D-pad or left stick chooses a tile · Confirm activates it · Cancel leaves target mode · Menu opens pause · R3 twice ends your turn · Y cycles useful targets · LB/RB + face buttons use shortcuts 1–8 · LT+X/Y use shortcuts 9–10 · LT+B undoes your last move · LT+A waits (acts after the others).",
    "pt": "<b>Masmorra:</b> direcional ou analógico esquerdo escolhe uma casa · Confirmar ativa a casa · Cancelar sai da mira · Menu abre a pausa · R3 duas vezes encerra o turno · Y alterna entre alvos úteis · LB/RB + botões frontais usam os atalhos 1–8 · LT+X/Y usam os atalhos 9–10 · LT+B desfaz o último movimento · LT+A espera (age depois dos outros)."
  },
  "ui.ajuda.objetivo": {
    "en": "<b>Goal:</b> explore the dungeon, defeat the boss 👹 and return to the stairs to the city (buy items, rest) before the next floor.",
    "pt": "<b>Objetivo:</b> explorar a masmorra, derrotar o chefe 👹 e voltar à escada para a cidade (comprar itens, descansar) antes do próximo andar."
  },
  "ui.ajuda.titulo": {
    "en": "❓ How to Play",
    "pt": "❓ Como Jogar"
  },
  "ui.ajuda.turno": {
    "en": "<b>Your turn:</b> move (click a blue square), take <b>1 action</b> (attack, spell, open a chest, item) and <b>1 bonus action</b> from your class. Finish with <b>End Turn</b>.",
    "pt": "<b>Seu turno:</b> mova (clique numa casa azul), faça <b>1 ação</b> (atacar, magia, abrir baú, item) e <b>1 ação bônus</b> da classe. Termine com <b>Encerrar Turno</b>."
  },
  "ui.animar.acao": {
    "en": "ACTION",
    "pt": "AÇÃO"
  },
  "ui.animar.alcance_ataque": {
    "en": "Attack range",
    "pt": "Alcance de ataque"
  },
  "ui.animar.alcance_valor": {
    "en": "Adjacent to the corpse",
    "pt": "Adjacente ao cadáver"
  },
  "ui.animar.animar_mortos": {
    "en": "💀 ANIMATE DEAD",
    "pt": "💀 ANIMAR MORTOS"
  },
  "ui.animar.animar_mortos_cancelado": {
    "en": "Animate Dead cancelled.",
    "pt": "Animar Mortos cancelado."
  },
  "ui.animar.ataque": {
    "en": "Attack",
    "pt": "Ataque"
  },
  "ui.animar.ataques": {
    "en": "Attacks",
    "pt": "Ataques"
  },
  "ui.animar.bonus": {
    "en": "BONUS",
    "pt": "BÔNUS"
  },
  "ui.animar.cadaver": {
    "en": "CORPSE",
    "pt": "CADÁVER"
  },
  "ui.animar.chance_titulo": {
    "en": "SUCCESS CHANCE",
    "pt": "CHANCE DE SUCESSO"
  },
  "ui.animar.classe_acao": {
    "en": "Class Ability • Main Action",
    "pt": "Habilidade de Classe • Ação Principal"
  },
  "ui.animar.classe_de_armadura": {
    "en": "Armor Class",
    "pt": "Classe de Armadura"
  },
  "ui.animar.clique_cadaver": {
    "en": "Click a highlighted corpse within range.",
    "pt": "Clique em um cadáver destacado dentro do alcance."
  },
  "ui.animar.clique_cadaver_3": {
    "en": "Click a corpse within 3 squares to create an undead servant.",
    "pt": "Clique em um cadáver a até 3 casas para criar um servo morto-vivo."
  },
  "ui.animar.clique_titulo": {
    "en": "Click to animate an adjacent corpse",
    "pt": "Clique para animar um cadáver adjacente"
  },
  "ui.animar.custo_fome": {
    "en": "Hunger Cost",
    "pt": "Custo Fome"
  },
  "ui.animar.custo_por_uso": {
    "en": "🍖 -{n} | 💧 -{n} per use",
    "pt": "🍖 -{n} | 💧 -{n} por uso"
  },
  "ui.animar.custo_sede": {
    "en": "Thirst Cost",
    "pt": "Custo Sede"
  },
  "ui.animar.do_monstro": {
    "en": "of the monster",
    "pt": "do monstro"
  },
  "ui.animar.esta_ficha_nao_possui_habilidades_ativas_d": {
    "en": "✦ This sheet has no active abilities available.",
    "pt": "✦ Esta ficha não possui habilidades ativas disponíveis."
  },
  "ui.animar.exercito": {
    "en": "💀 ANIMATED ARMY",
    "pt": "💀 EXÉRCITO ANIMADO"
  },
  "ui.animar.faixa_falha": {
    "en": "❌ Failure: {de}–99",
    "pt": "❌ Falha: {de}–99"
  },
  "ui.animar.faixa_hostil": {
    "en": "💀 Hostile: 1–{ate}",
    "pt": "💀 Hostil: 1–{ate}"
  },
  "ui.animar.faixa_sucesso": {
    "en": "✅ Success: {de}–{ate}",
    "pt": "✅ Sucesso: {de}–{ate}"
  },
  "ui.animar.falha": {
    "en": "❌ FAILURE — The corpse stays inert",
    "pt": "❌ FALHA — O cadáver permanece inerte"
  },
  "ui.animar.falha_catastrofica": {
    "en": "💀 CATASTROPHIC FAILURE — Hostile creature!",
    "pt": "💀 FALHA CATASTRÓFICA — Criatura hostil!"
  },
  "ui.animar.habilidade_da_ficha_original": {
    "en": "Ability from the original stat block.",
    "pt": "Habilidade da ficha original."
  },
  "ui.animar.habilidades_do_elemental": {
    "en": "🌪️ ELEMENTAL ABILITIES",
    "pt": "🌪️ HABILIDADES DO ELEMENTAL"
  },
  "ui.animar.habilidades_do_senhor_da_morte": {
    "en": "☠️ LORD OF DEATH ABILITIES",
    "pt": "☠️ HABILIDADES DO SENHOR DA MORTE"
  },
  "ui.animar.livre": {
    "en": "FREE",
    "pt": "LIVRE"
  },
  "ui.animar.lore": {
    "en": "Pedro focuses dark energy upon a corpse, tearing out its vital essence and binding it into a lifeless body to serve for eternity.",
    "pt": "Pedro concentra energia sombria sobre um cadáver, arrancando sua essência vital e aprisionando-a num corpo sem vida para servir eternamente."
  },
  "ui.animar.max_pct": {
    "en": "{n}% (max)",
    "pt": "{n}% (máx)"
  },
  "ui.animar.modo_legenda": {
    "en": "💀 ANIMATE DEAD — click a green corpse within 3 squares | ESC cancels",
    "pt": "💀 ANIMAR MORTOS — clique em um cadáver verde a até 3 casas | ESC cancela"
  },
  "ui.animar.n_casas": {
    "en": "{n} squares",
    "pt": "{n} casas"
  },
  "ui.animar.nenhuma": {
    "en": "None",
    "pt": "Nenhuma"
  },
  "ui.animar.nivel_abaixo": {
    "en": "{n} level below",
    "pt": "{n} nível abaixo"
  },
  "ui.animar.nivel_abaixo_mais": {
    "en": "2+ levels below",
    "pt": "2+ níveis abaixo"
  },
  "ui.animar.nivel_acima": {
    "en": "{n} levels above",
    "pt": "{n} níveis acima"
  },
  "ui.animar.nivel_igual": {
    "en": "Creature of your level",
    "pt": "Criatura do seu nível"
  },
  "ui.animar.nome": {
    "en": "💀 Animate Dead",
    "pt": "💀 Animar Mortos"
  },
  "ui.animar.nome_curto": {
    "en": "Animate Dead",
    "pt": "Animar Mortos"
  },
  "ui.animar.pct_hostil": {
    "en": "{p}% / hostile <{h}%",
    "pt": "{p}% / hostil <{h}%"
  },
  "ui.animar.por_uso": {
    "en": "-{n} per use",
    "pt": "-{n} por uso"
  },
  "ui.animar.regra.acao_bonus": {
    "en": "They act via Pedro's bonus action",
    "pt": "Agem via ação bônus de Pedro"
  },
  "ui.animar.regra.hostis": {
    "en": "Hostile ones attack the nearest — permanently",
    "pt": "Hostis atacam o mais próximo — permanente"
  },
  "ui.animar.regra.morte_pedro": {
    "en": "If Pedro dies they all turn to dust at once",
    "pt": "Se Pedro morrer todos viram pó imediatamente"
  },
  "ui.animar.regra.persistem": {
    "en": "They persist between adventures",
    "pt": "Persistem entre aventuras"
  },
  "ui.animar.regra.sem_cura": {
    "en": "They cannot be healed",
    "pt": "Não podem ser curados"
  },
  "ui.animar.regra.sem_reanimar": {
    "en": "Destroyed creatures cannot be reanimated",
    "pt": "Criaturas destruídas não podem ser reanimadas"
  },
  "ui.animar.regra.sem_recuperar": {
    "en": "They never recover hit points",
    "pt": "Nunca recuperam pontos de vida"
  },
  "ui.animar.regra.viram_po": {
    "en": "At 0 HP they turn to dust permanently",
    "pt": "A 0 de vida viram pó permanentemente"
  },
  "ui.animar.regras_titulo": {
    "en": "RULES OF THE ANIMATED",
    "pt": "REGRAS DOS ANIMADOS"
  },
  "ui.animar.selecione_um_monstro_para_usar_esta_habili": {
    "en": "Select a monster to use this ability.",
    "pt": "Selecione um monstro para usar esta habilidade."
  },
  "ui.animar.selecione_uma_habilidade_e_depois_clique_n": {
    "en": "Select an ability, then click the target monster.",
    "pt": "Selecione uma habilidade e depois clique no monstro-alvo."
  },
  "ui.animar.sem_cadaver": {
    "en": "No corpse within 3 squares to animate.",
    "pt": "Nenhum cadáver a até 3 casas para animar."
  },
  "ui.animar.sempre_disponivel": {
    "en": "CLASS ABILITY • ALWAYS AVAILABLE",
    "pt": "HABILIDADE DE CLASSE • SEMPRE DISPONÍVEL"
  },
  "ui.animar.senhor_da_morte": {
    "en": "Lord of Death",
    "pt": "Senhor da Morte"
  },
  "ui.animar.senhor_da_morte_penalidades": {
    "en": "−{sucesso}% success · +{hostil}% hostility · undead",
    "pt": "−{sucesso}% sucesso · +{hostil}% hostilidade · morto-vivo"
  },
  "ui.animar.servo_imune": {
    "en": "⚠️ Immune to healing • Does not recover HP",
    "pt": "⚠️ Imune a curas • Não recupera vida"
  },
  "ui.animar.servo_linha": {
    "en": "UNDEAD • LEVEL {nivel} • {slots} SLOT(S)",
    "pt": "MORTO-VIVO • NÍVEL {nivel} • {slots} SLOT(S)"
  },
  "ui.animar.servo_po": {
    "en": "At 0 HP it turns to dust permanently",
    "pt": "A 0 de vida vira pó permanentemente"
  },
  "ui.animar.nao_e_a_vez": {
    "en": "Not this minion's turn yet. Minions act in initiative order.",
    "pt": "Ainda não é a vez deste servo. Os servos agem na ordem de iniciativa."
  },
  "ui.animar.servo_selecionado": {
    "en": "— {nome} is selected.",
    "pt": "— {nome} está selecionado."
  },
  "ui.animar.slots_disponiveis": {
    "en": "Available Slots",
    "pt": "Slots Disponíveis"
  },
  "ui.animar.slots_nivel": {
    "en": "Slots = Level",
    "pt": "Slots = Nível"
  },
  "ui.animar.slots_x_y": {
    "en": "{usados}/{total} slots",
    "pt": "{usados}/{total} slots"
  },
  "ui.animar.tooltip_custo": {
    "en": "🍖 -20 &nbsp; 💧 -20 &nbsp; · &nbsp; Range: 3 squares",
    "pt": "🍖 -20 &nbsp; 💧 -20 &nbsp; · &nbsp; Alcance: 3 casas"
  },
  "ui.animar.tooltip_desc": {
    "en": "Animate a corpse within 3 squares to create an undead servant. The success chance rises with Pedro's level.",
    "pt": "Anime um cadáver a até 3 casas para criar um servo morto-vivo. A chance de sucesso aumenta conforme o nível do Pedro."
  },
  "ui.animar.turno_servos": {
    "en": "💀 Your servants' turn",
    "pt": "💀 Turno dos seus servos"
  },
  "ui.animar.uma_casa_4dir": {
    "en": "1 square (4 directions)",
    "pt": "1 casa (4 direções)"
  },
  "ui.animar.vida": {
    "en": "❤️ Health",
    "pt": "❤️ Vida"
  },
  "ui.armadilha.a_magia": {
    "en": "the spell",
    "pt": "a magia"
  },
  "ui.armadilha.acido_cheio": {
    "en": "❌ The acid hit you full on!",
    "pt": "❌ O ácido atingiu você em cheio!"
  },
  "ui.armadilha.acido_parcial": {
    "en": "🟡 You partly resisted the acid.",
    "pt": "🟡 Você resistiu parcialmente ao ácido."
  },
  "ui.armadilha.acido_tick": {
    "en": "🧪 The acid continues burning ({n} damage).",
    "pt": "🧪 O ácido continua corroendo ({n} de dano)."
  },
  "ui.armadilha.amaldicoado": {
    "en": "☠️ Cursed: {nome}",
    "pt": "☠️ Amaldiçoado: {nome}"
  },
  "ui.armadilha.arma_quebrada": {
    "en": "💥 {peca} broke and can no longer be used.",
    "pt": "💥 {peca} quebrou e não pode mais ser usada."
  },
  "ui.armadilha.armadilha_incendiaria.desc": {
    "en": "1d6+1d4+1 fire over 3 rounds. Vanishes once triggered.",
    "pt": "1d6+1d4+1 fogo em 3 rodadas. Some após ativar."
  },
  "ui.armadilha.armadilha_raio_congelante.desc": {
    "en": "3d4 cold damage. Fortitude DC 15 avoids the paralysis; escape with Strength DC 16.",
    "pt": "3d4 de dano de gelo. Fortitude CD 15 evita a paralisia; escape com Força CD 16."
  },
  "ui.armadilha.armadilha_urso.desc": {
    "en": "1d4 damage + lose your movement. Vanishes once triggered.",
    "pt": "1d4 dano + perde movimento. Some após ativar."
  },
  "ui.armadilha.armadura_quebrada": {
    "en": "🛡️ {peca} broke and its defensive bonuses are lost.",
    "pt": "🛡️ {peca} quebrou e seus bônus defensivos foram perdidos."
  },
  "ui.armadilha.atingido": {
    "en": "❌ You were hit!",
    "pt": "❌ Você foi atingido!"
  },
  "ui.armadilha.atordoado": {
    "en": "💫 Stunned — duration: {n}.",
    "pt": "💫 Atordoado — duração: {n}."
  },
  "ui.armadilha.bau_engolidor.desc": {
    "en": "Can only be placed on an object. Reflex DC 20 avoids; on a failure the target is trapped until it passes Strength DC 20.",
    "pt": "Só pode ser colocado em um objeto. Reflexos CD 20 evita; na falha, fica preso até passar em Força CD 20."
  },
  "ui.armadilha.buraco.desc": {
    "en": "Reflex DC 10 or lose your movement. Permanent.",
    "pt": "Reflexos dif 10 ou perde movimento. Permanente."
  },
  "ui.armadilha.camara_gas.desc": {
    "en": "When triggered, affects the entire room for 1d6+1 rounds. Fortitude DC 13 each turn; failure causes 1d6 damage.",
    "pt": "Ao ativar, afeta toda a sala por 1d6+1 rodadas. Fortitude CD 13 a cada turno; falha causa 1d6 de dano."
  },
  "ui.armadilha.casa": {
    "en": "SQUARE",
    "pt": "CASA"
  },
  "ui.armadilha.congelamento": {
    "en": "❄️ {nome} affected you.",
    "pt": "❄️ {nome} afetou você."
  },
  "ui.armadilha.congelamento_nome": {
    "en": "Freezing",
    "pt": "Congelamento"
  },
  "ui.armadilha.danificado": {
    "en": "damaged",
    "pt": "danificado"
  },
  "ui.armadilha.dano_continuo": {
    "en": "🔥 Ongoing damage: {n}",
    "pt": "🔥 Dano contínuo: {n}"
  },
  "ui.armadilha.doenca": {
    "en": "🦠 You caught a {sev} disease.",
    "pt": "🦠 Você contraiu uma doença {sev}."
  },
  "ui.armadilha.enfeiticado": {
    "en": "✨ Bewitched by {nome} — duration: {n} round(s).",
    "pt": "✨ Enfeitiçado por {nome} — duração: {n} rodada(s)."
  },
  "ui.armadilha.engolido.ataque": {
    "en": "⚔️ Can attack only the inside of the Tyrant.",
    "pt": "⚔️ Pode atacar somente o interior do Tirano."
  },
  "ui.armadilha.engolido.dano": {
    "en": "🧪 Suffers {dano} acid damage at the start of each turn.",
    "pt": "🧪 Sofre {dano} de dano ácido no início de cada turno."
  },
  "ui.armadilha.engolido.desc": {
    "en": "The {monstro} swallowed you. You are inside its stomach until you escape or break a path out.",
    "pt": "O {monstro} engoliu você. Você permanece dentro do estômago até escapar ou abrir caminho para fora."
  },
  "ui.armadilha.engolido.escape": {
    "en": "💪 Spend the action to attempt Strength DC {dc} and escape.",
    "pt": "💪 Gaste a ação para tentar Força CD {dc} e escapar."
  },
  "ui.armadilha.engolido.movimento": {
    "en": "🚫 Cannot move while swallowed.",
    "pt": "🚫 Não pode se mover enquanto estiver engolido."
  },
  "ui.armadilha.engolido.status": {
    "en": "🫀 SWALLOWED",
    "pt": "🫀 ENGOLIDO"
  },
  "ui.armadilha.engolido.titulo": {
    "en": "Swallowed",
    "pt": "Engolido"
  },
  "ui.armadilha.equip_danificado": {
    "en": "🛠️ {peca}: {estado}.",
    "pt": "🛠️ {peca}: {estado}."
  },
  "ui.armadilha.equipamento": {
    "en": "Equipment",
    "pt": "Equipamento"
  },
  "ui.armadilha.escapou": {
    "en": "✅ You escaped!",
    "pt": "✅ Você escapou!"
  },
  "ui.armadilha.escolha_o_veneno": {
    "en": "CHOOSE THE POISON:",
    "pt": "ESCOLHA O VENENO:"
  },
  "ui.armadilha.escolha_um_veneno_para_a_armadilha": {
    "en": "⚠️ Choose a poison for the trap",
    "pt": "⚠️ Escolha um veneno para a armadilha"
  },
  "ui.armadilha.estagio": {
    "en": " — stage {n}",
    "pt": " — estágio {n}"
  },
  "ui.armadilha.falha_magia": {
    "en": "💥 You failed the save against {nome} and took {dano} damage.",
    "pt": "💥 Você falhou no teste contra {nome} e sofreu {dano} de dano."
  },
  "ui.armadilha.fosso.desc": {
    "en": "Reflex DC 15 avoids. On a failure, takes 1d6, loses its movement and the next round; stays hidden and protected during that time.",
    "pt": "Reflexos CD 15 evita. Na falha, sofre 1d6, perde o movimento e a próxima rodada; fica oculto e protegido nesse período."
  },
  "ui.armadilha.fosso_envenenado.desc": {
    "en": "1d6 damage + the chosen poison. Becomes visible once triggered.",
    "pt": "1d6 dano + veneno escolhido. Fica visível após ativar."
  },
  "ui.armadilha.fosso_envenenado.nome": {
    "en": "Poisoned Pit",
    "pt": "Fosso Envenenado"
  },
  "ui.armadilha.fosso_estacas.desc": {
    "en": "1d6 damage + lose your movement. Becomes visible once triggered.",
    "pt": "1d6 dano + perde movimento. Fica visível após ativar."
  },
  "ui.armadilha.guilhotina.desc": {
    "en": "Reflex DC 14 avoids. On a failure, takes 3d6 damage.",
    "pt": "Reflexos CD 14 evita. Na falha, sofre 3d6 de dano."
  },
  "ui.armadilha.jato_acido.desc": {
    "en": "Reflex DC 18 avoids. On a failure, 2d6 acid + 1 corrosion level on equipment; half the damage on the next round.",
    "pt": "Reflexos CD 18 evita. Na falha, 2d6 ácido + 1 nível de corrosão em equipamento; metade do dano na rodada seguinte."
  },
  "ui.armadilha.lamina_escondida.desc": {
    "en": "Reflex DC 15 or take 1d8. Poison optional. Vanishes once triggered.",
    "pt": "Reflexos dif 15 ou sofre 1d8. Veneno opcional. Some após ativar."
  },
  "ui.armadilha.lamina_pendulo.desc": {
    "en": "Reflex DC 14 or take 2d6. Stays active for 3 rounds.",
    "pt": "Reflexos dif 14 ou sofre 2d6. Permanece ativa por 3 rodadas."
  },
  "ui.armadilha.magia": {
    "en": "a spell",
    "pt": "magia"
  },
  "ui.armadilha.maldicao": {
    "en": "curse",
    "pt": "maldição"
  },
  "ui.armadilha.mina_terrestre.desc": {
    "en": "2d6 in an area (1 sq). A save halves it. Vanishes once triggered.",
    "pt": "2d6 em área (1 quad). Save reduz à metade. Some após ativar."
  },
  "ui.armadilha.morte": {
    "en": "💀 Your character died. Hope your companions can rescue them.",
    "pt": "💀 Seu personagem morreu. Torça para que seus companheiros possam resgatá-lo."
  },
  "ui.armadilha.nuvem_gas.desc": {
    "en": "-1d6 CON for 3 rounds in an area. Fortitude save DC 13.",
    "pt": "-1d6 CON por 3 rodadas em área. Save Fortitude dif 13."
  },
  "ui.armadilha.objeto": {
    "en": "OBJECT",
    "pt": "OBJETO"
  },
  "ui.armadilha.parcial": {
    "en": "🟡 You partly resisted!",
    "pt": "🟡 Você resistiu parcialmente!"
  },
  "ui.armadilha.petrificado": {
    "en": "🗿 Petrified — duration: {n} round(s).",
    "pt": "🗿 Petrificado — duração: {n} rodada(s)."
  },
  "ui.armadilha.petrificado_permanente": {
    "en": "🗿 PERMANENTLY PETRIFIED",
    "pt": "🗿 PETRIFICADO PERMANENTEMENTE"
  },
  "ui.armadilha.posicionamento_de_armadilha_cancelado": {
    "en": "Trap placement cancelled.",
    "pt": "Posicionamento de armadilha cancelado."
  },
  "ui.armadilha.sem_veneno": {
    "en": "No poison",
    "pt": "Sem veneno"
  },
  "ui.armadilha.posicionar_armadilha": {
    "en": "PLACE TRAP",
    "pt": "POSICIONAR ARMADILHA"
  },
  "ui.armadilha.rede.desc": {
    "en": "Lose the whole round. Vanishes once triggered.",
    "pt": "Perde a rodada inteira. Some após ativar."
  },
  "ui.armadilha.selecione_a_sua_casa_ou_uma_casa_adjacente": {
    "en": "Select your own square or an adjacent one.",
    "pt": "Selecione a sua casa ou uma casa adjacente."
  },
  "ui.armadilha.selecione_um_objeto_ao_alcance": {
    "en": "Select an object within reach.",
    "pt": "Selecione um objeto ao alcance."
  },
  "ui.armadilha.selecione_um_objeto_solido_adjacente": {
    "en": "Select an adjacent solid object.",
    "pt": "Selecione um objeto sólido adjacente."
  },
  "ui.armadilha.sono": {
    "en": "🌙 Asleep — duration: {n} round(s).",
    "pt": "🌙 Adormecido — duração: {n} rodada(s)."
  },
  "ui.armadilha.sua_arma": {
    "en": "Your weapon",
    "pt": "Sua arma"
  },
  "ui.armadilha.sua_armadura": {
    "en": "Your armour",
    "pt": "Sua armadura"
  },
  "ui.armadilha.temporaria": {
    "en": "temporary",
    "pt": "temporária"
  },
  "ui.armadilha.teto_esmagador.desc": {
    "en": "When triggered, affects the entire room. Reflex DC 20 avoids; on a failure, takes 4d6 damage.",
    "pt": "Ao ativar, afeta toda a sala. Reflexos CD 20 evita; na falha, sofre 4d6 de dano."
  },
  "ui.armadilha.titulo_padrao": {
    "en": "Trap",
    "pt": "Armadilha"
  },
  "ui.armadilha.veneno": {
    "en": "☠️ Poisoned — duration: {n} round(s).",
    "pt": "☠️ Envenenado — duração: {n} rodada(s)."
  },
  "ui.armadilha.teste_resistencia": {
    "en": "Saving throw",
    "pt": "Teste de resistência"
  },
  "ui.armadilha.veneno_resistido_parcialmente": {
    "en": "Partial save — blindness avoided",
    "pt": "Sucesso parcial — cegueira completa evitada"
  },
  "ui.armadilha.veneno_teste_falhou": {
    "en": "Failed save — blinded",
    "pt": "Teste falhou — cego"
  },
  "ui.veneno.cegueira.visao_parcial": {
    "en": "Vision reduced by 2 squares; full blindness avoided.",
    "pt": "Visão reduzida em 2 quadrados; a cegueira completa foi evitada."
  },
  "ui.veneno.cegueira.reteste": {
    "en": "Repeat the Fortitude save at DC {dc} when this effect ends.",
    "pt": "Ao fim do efeito, faça novo teste de Fortitude CD {dc}."
  },
  "ui.veneno.cegueira.visao_total": {
    "en": "Vision limited to 1 square; the rest of the map is dark.",
    "pt": "Visão limitada a 1 quadrado; o restante do mapa fica escuro."
  },
  "ui.veneno.cegueira.sem_distancia": {
    "en": "Ranged attacks are disabled.",
    "pt": "Ataques à distância bloqueados."
  },
  "ui.arremesso.agora_nao": {
    "en": "You can't throw right now.",
    "pt": "Não é possível arremessar agora."
  },
  "ui.arremesso.alvo_fora_do_alcance": {
    "en": "Target out of range.",
    "pt": "Alvo fora do alcance."
  },
  "ui.arremesso.arremessar": {
    "en": "Throw",
    "pt": "Arremessar"
  },
  "ui.arremesso.arremesso_cancelado": {
    "en": "Throw cancelled.",
    "pt": "Arremesso cancelado."
  },
  "ui.arremesso.arremesso_de_arma_cancelado": {
    "en": "Weapon throw cancelled.",
    "pt": "Arremesso de arma cancelado."
  },
  "ui.arremesso.casa": {
    "en": "SQUARE",
    "pt": "CASA"
  },
  "ui.arremesso.corpo_a_corpo_exige_a_mesma_altura": {
    "en": "Melee requires the same height.",
    "pt": "Corpo a corpo exige a mesma altura."
  },
  "ui.arremesso.descricao_arma": {
    "en": "Throws {nome} up to {alcance} squares. Uses {atributo} for the attack roll and damage; the weapon leaves your hand.",
    "pt": "Arremessa {nome} até {alcance} casas. Usa {atributo} para acerto e dano; a arma deixa a mão."
  },
  "ui.item.relampago_de_mao_habilidade": {
    "en": "Line Discharge",
    "pt": "Descarga em Linha"
  },
  "ui.item.relampago_de_mao_descarga": {
    "en": "A straight line up to 4 squares deals 3d6 lightning damage (Reflex DC 13 halves) to every creature, including allies. The final target also takes a normal spear attack. Recharge: 10 rounds.",
    "pt": "Linha reta de até 4 casas causa 3d6 de eletricidade (Reflexos CD 13 reduz à metade) em todas as criaturas, inclusive aliados. O alvo final também recebe um ataque normal da lança. Recarga: 10 rodadas."
  },
  "ui.item.relampago_de_mao_mira": {
    "en": "Choose an enemy in a straight line up to 4 squares. Allies along the path are hit too.",
    "pt": "Escolha um inimigo em linha reta até 4 casas. Aliados na trajetória também serão atingidos."
  },
  "ui.item.cajado_tempestade_habilidade": {
    "en": "Ricocheting Lightning",
    "pt": "Relâmpago Ricocheteante"
  },
  "ui.item.cajado_tempestade_desc": {
    "en": "Once every 15 rounds, fire lightning along a 4-square path using the spell Lightning's ricochet rule. Each impact deals 2d8 lightning damage (Reflex DC 13 halves). A creature can be struck again if the path crosses it after a bounce. Water conducts the discharge to nearby creatures.",
    "pt": "Uma vez a cada 15 rodadas, dispare um raio por um percurso de até 4 casas usando o ricochete da magia Relâmpago. Cada impacto causa 2d8 de dano elétrico (Reflexos CD 13 reduz à metade). Uma criatura pode ser atingida novamente se o raio cruzar sua casa após ricochetear. A água conduz a descarga para criaturas próximas."
  },
  "ui.item.cajado_tempestade_mira": {
    "en": "Choose a visible enemy in a straight line up to 4 squares. The discharge may bounce and strike allies along its path.",
    "pt": "Escolha um inimigo visível em linha reta até 4 casas. A descarga pode ricochetear e atingir aliados no caminho."
  },
  "ui.item.cajado_tempestade_cancelada": {
    "en": "Lightning staff aiming cancelled.",
    "pt": "Mira do cajado cancelada."
  },
  "ui.item.cajado_tempestade_fora_alcance": {
    "en": "Choose an enemy within 4 squares in a straight line.",
    "pt": "Escolha um inimigo a até 4 casas em linha reta."
  },
  "ui.item.cajado_tempestade_parede": {
    "en": "A wall blocks the line to the chosen enemy.",
    "pt": "Uma parede bloqueia a linha até o inimigo escolhido."
  },
  "ui.item.bastao_inverno_habilidade": {
    "en": "Eternal Winter",
    "pt": "Inverno Eterno"
  },
  "ui.item.bastao_inverno_desc": {
    "en": "While equipped, cast Winter's Call or Freezing Ray once every 10 rounds each, using the normal spell slot. If you know that spell, you may empower this cast.",
    "pt": "Enquanto equipado, conjure Chamado do Inverno ou Raio Congelante uma vez a cada 10 rodadas cada, gastando o espaço de magia normal. Se conhecer a magia, você pode fortalecer essa conjuração."
  },
  "ui.item.bastao_inverno_pronto": {
    "en": "Ready",
    "pt": "Pronto"
  },
  "ui.item.bastao_inverno_recarga": {
    "en": "Recharge in {n} round(s)",
    "pt": "Recarga em {n} rodada(s)"
  },
  "ui.item.bastao_inverno_sem_slot": {
    "en": "No spell slot available",
    "pt": "Sem espaço de magia disponível"
  },
  "ui.item.bastao_inverno_pergunta_fortalecer": {
    "en": "Empower {magia} with the staff? {efeito}",
    "pt": "Fortalecer {magia} com o bastão? {efeito}"
  },
  "ui.item.bastao_inverno_bonus_raio": {
    "en": "It deals +2d8 cold damage.",
    "pt": "Ela causa +2d8 de dano de frio."
  },
  "ui.item.bastao_inverno_bonus_area": {
    "en": "Its area grows by 2 squares.",
    "pt": "A área aumenta em 2 casas."
  },
  "ui.item.varinha_vento_habilidade": {"en":"Captive Wind","pt":"Vento Cativo"},
  "ui.item.varinha_vento_desc": {
    "en":"While equipped, cast Gust of Wind once every 10 rounds using a normal second-circle spell slot. If you know the spell, it can push each target 2 additional squares.",
    "pt":"Enquanto equipada, conjure Jato de Ar uma vez a cada 10 rodadas, usando um espaço normal de magia de segundo círculo. Se conhecer a magia, ela pode empurrar cada alvo 2 casas adicionais."
  },
  "ui.item.varinha_vento_pergunta_fortalecer": {
    "en":"Strengthen Gust of Wind with the wand, pushing each target 2 additional squares?",
    "pt":"Fortalecer o Jato de Ar com a varinha, empurrando cada alvo 2 casas adicionais?"
  },
  "ui.item.varinha_vento_recarga": {"en":"Recharge in {n} round(s)","pt":"Recarga em {n} rodada(s)"},
  "ui.item.varinha_chamas_habilidade": {"en":"Wandering Flames","pt":"Chamas Errantes"},
  "ui.item.varinha_chamas_desc": {
    "en":"While equipped, cast Fireball once every 10 rounds using a normal first-circle spell slot. If you know the spell, it can keep its lingering flames burning 1 additional round.",
    "pt":"Enquanto equipada, conjure Bola de Fogo uma vez a cada 10 rodadas, usando um espaço normal de magia de primeiro círculo. Se conhecer a magia, as chamas residuais podem permanecer ativas por mais 1 rodada."
  },
  "ui.item.varinha_chamas_pergunta_fortalecer": {
    "en":"Strengthen Fireball with the wand, extending its lingering flames by 1 round?",
    "pt":"Fortalecer a Bola de Fogo com a varinha e prolongar as chamas residuais em 1 rodada?"
  },
  "ui.item.varinha_raio_habilidade": {"en":"Ricocheting Lightning","pt":"Raio Ricocheteante"},
  "ui.item.varinha_raio_desc": {
    "en":"While equipped, cast Lightning once every 12 rounds using a normal first-circle spell slot. If you know the spell, the first creature hit on its return after a bounce takes +1d6 electric damage before its Reflex save.",
    "pt":"Enquanto equipada, conjura Relâmpago uma vez a cada 12 rodadas usando um espaço normal de magia de primeiro círculo. Se você conhece a magia, a primeira criatura atingida no retorno após um ricochete sofre +1d6 de dano elétrico antes do teste de Reflexos."
  },
  "ui.item.varinha_raio_pergunta_fortalecer": {
    "en":"Empower Lightning with the wand, adding 1d6 electric damage to the first creature hit on the return after a bounce?",
    "pt":"Fortalecer Relâmpago com a varinha, causando +1d6 de dano elétrico à primeira criatura atingida no retorno após um ricochete?"
  },
  "ui.item.varinha_sono_habilidade": {"en":"Deep Sleep","pt":"Sono Profundo"},
  "ui.item.varinha_sono_desc": {
    "en":"While equipped, cast Sleep once every 10 rounds using a normal first-circle spell slot. If you know the spell, this casting gains +1 to its save DC.",
    "pt":"Enquanto equipada, conjura Sono uma vez a cada 10 rodadas usando um espaço normal de magia de primeiro círculo. Se já conhece a magia, este lançamento recebe +1 na CD dos testes de resistência."
  },
  "ui.item.varinha_egide_habilidade": {"en":"Arcane Aegis","pt":"Égide Arcana"},
  "ui.item.varinha_egide_desc": {
    "en":"While equipped, cast Arcane Barrier once every 10 rounds using a normal first-circle spell slot. If you know the spell, it reduces 7 damage per hit instead of 5.",
    "pt":"Enquanto equipada, conjura Barreira Arcana uma vez a cada 10 rodadas usando um espaço normal de magia de primeiro círculo. Se já conhece a magia, ela reduz 7 de dano por golpe em vez de 5."
  },
  "ui.item.varinha_pavor_habilidade": {"en":"Wand of Dread","pt":"Pavor"},
  "ui.item.varinha_pavor_desc": {
    "en":"While equipped, cast Fear once every 10 rounds using a normal first-circle spell slot. If you know the spell, this casting gains +1 to its save DC.",
    "pt":"Enquanto equipada, conjura Medo uma vez a cada 10 rodadas usando um espaço normal de magia de primeiro círculo. Se já conhece a magia, este lançamento recebe +1 na CD dos testes de resistência."
  },
  "ui.item.anel_invisibilidade_habilidade": {"en":"Ring of Invisibility","pt":"Poder do Anel"},
  "ui.item.anel_invisibilidade_desc": {
    "en":"As a bonus action, become invisible for 1d6+1 rounds without spending a spell slot. Attacking or casting another spell ends the effect. Recharges every 10 rounds.",
    "pt":"Como ação bônus, fica invisível por 1d6+1 rodadas sem gastar espaço de magia. Atacar ou conjurar outra magia encerra o efeito. Recarga de 10 rodadas."
  },
  "ui.item.anel_invisibilidade_pronto": {"en":"Ready · bonus action","pt":"Pronto · ação bônus"},
  "ui.item.anel_invisibilidade_acao_usada": {"en":"Bonus action already used","pt":"Ação bônus já utilizada"},
  "ui.item.anel_invisibilidade_aguarde_turno": {"en":"Available on your turn","pt":"Disponível no seu turno"},
  "ui.item.cetro_bencao_habilidade": {"en":"Blessing of the Scepter","pt":"Bênção do Cetro"},
  "ui.item.cetro_bencao_desc": {
    "en":"While equipped, cast Bless once every 10 rounds using a normal first-circle slot. If you know the spell, you may extend it by 1 round.",
    "pt":"Enquanto equipado, conjure Abençoar uma vez a cada 10 rodadas usando um espaço normal de primeiro círculo. Se conhecer a magia, pode prolongar o efeito em 1 rodada."
  },
  "ui.item.cetro_bencao_pergunta_fortalecer": {
    "en":"Strengthen Bless with the scepter, extending it by 1 round?",
    "pt":"Fortalecer Abençoar com o cetro e prolongar o efeito em 1 rodada?"
  },
  "ui.item.cetro_raio_habilidade": {"en":"Divine Lightning","pt":"Raio Divino"},
  "ui.item.cetro_raio_desc": {
    "en":"While equipped, cast Divine Lightning once every 15 rounds using a normal third-circle spell slot. If you know the spell, it deals +1d6 damage to the target hit.",
    "pt":"Enquanto equipado, conjura Raio Divino uma vez a cada 15 rodadas usando um espaço normal de magia de terceiro círculo. Se já conhece a magia, ela causa +1d6 de dano ao alvo atingido."
  },
  "ui.item.cetro_protecao_habilidade": {"en":"Elemental Protection","pt":"Proteção Elemental"},
  "ui.item.cetro_protecao_desc": {
    "en":"While equipped, cast Protection from Energy once every 10 rounds using a normal second-circle spell slot. If you know the spell, it absorbs up to 12 damage per round instead of 10.",
    "pt":"Enquanto equipado, conjura Proteção contra Energia uma vez a cada 10 rodadas usando um espaço normal de magia de segundo círculo. Se já conhece a magia, ela absorve até 12 de dano por rodada em vez de 10."
  },
  "ui.item.cetro_comando_habilidade": {"en":"Divine Command","pt":"Ordem Divina"},
  "ui.item.cetro_comando_desc": {
    "en":"While equipped, cast Command once every 10 rounds using a normal first-circle spell slot. If you know the spell, its save DC against the chosen monster gains +1.",
    "pt":"Enquanto equipado, conjura Comando uma vez a cada 10 rodadas usando um espaço normal de magia de primeiro círculo. Se já conhece a magia, a CD contra o monstro escolhido recebe +1."
  },
  "ui.item.choque_trovao_pulso": {
    "en": "Thunder Pulse",
    "pt": "Pulso do Trovão"
  },
  "ui.item.choque_trovao_pulso_desc": {
    "en": "Main action: all creatures in the eight adjacent squares, including allies but not you, take 2d6 lightning damage (Reflex DC 13 halves). Recharge: 10 rounds.",
    "pt": "Ação principal: todas as criaturas nas oito casas adjacentes, inclusive aliados, mas não você, sofrem 2d6 de eletricidade (Reflexos CD 13 reduz à metade). Recarga: 10 rodadas."
  },
  "ui.item.mangual_sol_cativo_clarao": {
    "en": "Solar Flash",
    "pt": "Clarão Solar"
  },
  "ui.item.mangual_sol_cativo_clarao_desc": {
    "en": "Main action: release a sacred flash that deals 2d6 holy damage to all creatures in the eight adjacent squares, including allies but not you (Reflex DC 13 halves). Recharge: 10 rounds.",
    "pt": "Ação principal: libere um clarão sagrado que causa 2d6 de dano sagrado a todas as criaturas nas oito casas adjacentes, inclusive aliados, mas não você (Reflexos CD 13 reduz à metade). Recarga: 10 rodadas."
  },
  "ui.item.besta_repetidora_disparo_duplo": {
    "en": "Double Shot",
    "pt": "Disparo Duplo"
  },
  "ui.item.besta_repetidora_disparo_duplo_desc": {
    "en": "Main action: make two separate attacks against the same target, each dealing {dano} and consuming one bolt. Requires two bolts. Recharge: {recarga} rounds.",
    "pt": "Ação principal: faça dois ataques separados contra o mesmo alvo, cada um causando {dano} e consumindo um virote. Requer dois virotes. Recarga: {recarga} rodadas."
  },
  "ui.item.besta_repetidora_dois_virotes": {
    "en": "Double Shot requires two bolts available.",
    "pt": "O Disparo Duplo requer dois virotes disponíveis."
  },
  "ui.item.besta_repetidora_mira": {
    "en": "Choose an enemy in a straight line, up to {alcance} squares away.",
    "pt": "Escolha um inimigo em linha reta, a até {alcance} quadrados."
  },
  "ui.item.besta_repetidora_cancelada": {
    "en": "Double Shot cancelled.",
    "pt": "Disparo Duplo cancelado."
  },
  "ui.arremesso.destreza": {
    "en": "Dexterity",
    "pt": "Destreza"
  },
  "ui.arremesso.direcao_inimigo": {
    "en": "⚠️ Throw towards an enemy",
    "pt": "⚠️ Arremesse em direção a um inimigo"
  },
  "ui.arremesso.escolha_alvo": {
    "en": "🎯 Throw {nome} — Choose the Target (range {alcance})",
    "pt": "🎯 Arremessar {nome} — Escolha o Alvo (alcance {alcance})"
  },
  "ui.arremesso.escolha_um_alvo_ou_casa_valida_sem_parede": {
    "en": "Choose a valid target or square, with no wall in the way.",
    "pt": "Escolha um alvo ou casa válida, sem parede no caminho."
  },
  "ui.arremesso.escolha_uma_casa_dentro_do_alcance_e_sem_p": {
    "en": "Choose a square within range with no wall in the way.",
    "pt": "Escolha uma casa dentro do alcance e sem parede no caminho."
  },
  "ui.arremesso.fora_do_alcance_de_arremesso": {
    "en": "⚠️ Out of throwing range",
    "pt": "⚠️ Fora do alcance de arremesso"
  },
  "ui.arremesso.fora_do_alcance_ou_parede_no_caminho": {
    "en": "Out of range or a wall is in the way.",
    "pt": "Fora do alcance ou parede no caminho."
  },
  "ui.arremesso.forca": {
    "en": "Strength",
    "pt": "Força"
  },
  "ui.arremesso.forca_ou_destreza": {
    "en": "Strength or Dexterity",
    "pt": "Força ou Destreza"
  },
  "ui.arremesso.inimigo": {
    "en": "ENEMY",
    "pt": "INIMIGO"
  },
  "ui.arremesso.inimigo_nao_encontrado": {
    "en": "⚠️ Enemy not found",
    "pt": "⚠️ Inimigo não encontrado"
  },
  "ui.arremesso.inimigo_valido_confirme_para_atacar": {
    "en": "Valid enemy — confirm to attack.",
    "pt": "Inimigo válido — confirme para atacar."
  },
  "ui.arremesso.linha_bloqueada_por_uma_parede_ou_obstacul": {
    "en": "Line blocked by a wall or a tall obstacle.",
    "pt": "Linha bloqueada por uma parede ou obstáculo alto."
  },
  "ui.arremesso.log_mira_alvo": {
    "en": "Throw aim — click a highlighted enemy (ESC cancels).",
    "pt": "Mira de arremesso — clique num inimigo destacado (ESC cancela)."
  },
  "ui.arremesso.log_mira_area": {
    "en": "Throw aim — click a square (the green area follows the cursor) (ESC cancels).",
    "pt": "Mira de arremesso — clique numa casa (área verde segue o cursor) (ESC cancela)."
  },
  "ui.arremesso.mira_alvo": {
    "en": "Click an ENEMY (range {alcance})",
    "pt": "Clique num INIMIGO (alcance {alcance})"
  },
  "ui.arremesso.mira_area": {
    "en": "Click a SQUARE (radius {raio} area, range {alcance})",
    "pt": "Clique numa CASA (área raio {raio}, alcance {alcance})"
  },
  "ui.arremesso.mira_area_uma_casa": {
    "en": "Click the impact square (range {alcance})",
    "pt": "Clique na casa de impacto (alcance {alcance})"
  },
  "ui.arremesso.mira_valida_confirme_para_arremessar": {
    "en": "Valid aim — confirm to throw.",
    "pt": "Mira válida — confirme para arremessar."
  },
  "ui.arremesso.nome_habilidade": {
    "en": "Throw {nome}",
    "pt": "Arremessar {nome}"
  },
  "ui.arremesso.selecione_um_inimigo_destacado_dentro_do_a": {
    "en": "Select a highlighted enemy within range.",
    "pt": "Selecione um inimigo destacado dentro do alcance."
  },
  "ui.arremesso.selecione_um_inimigo_vivo": {
    "en": "Select a living enemy.",
    "pt": "Selecione um inimigo vivo."
  },
  "ui.arremesso.selecione_um_inimigo_vivo_dentro_do_alcanc": {
    "en": "Select a living enemy within range.",
    "pt": "Selecione um inimigo vivo dentro do alcance."
  },
  "ui.arremesso.sem_arma_na_mao": {
    "en": "No throwing weapon in that hand.",
    "pt": "Nenhuma arma de arremesso nessa mão."
  },
  "ui.arremesso.sem_inimigo_a_vista": {
    "en": "No enemy in sight within {n} squares to throw at.",
    "pt": "Nenhum inimigo à vista a até {n} quadrados para arremessar."
  },
  "ui.arremesso.uma_parede_ou_porta_fechada_bloqueia_o_arr": {
    "en": "A wall or closed door blocks the throw.",
    "pt": "Uma parede ou porta fechada bloqueia o arremesso."
  },
  "ui.arte.monstros_n": {
    "en": "MONSTERS ({n})",
    "pt": "MONSTROS ({n})"
  },
  "ui.arte.objetos_n": {
    "en": "OBJECTS ({n})",
    "pt": "OBJETOS ({n})"
  },
  "ui.arte.resumo": {
    "en": "{n} items — {glb} GLB, {png} PNG, {proc} procedural, {erro} with errors",
    "pt": "{n} itens — {glb} GLB, {png} PNG, {proc} procedural, {erro} com erro"
  },
  "ui.atalhos.ajuda": {
    "en": "S to toggle · drag actions here",
    "pt": "S abre/fecha · arraste ações para cá"
  },
  "ui.atalhos.clique_ativar": {
    "en": "click or press its key to use",
    "pt": "clique ou pressione a tecla para usar"
  },
  "ui.atalhos.item_indisponivel": {
    "en": "That item is no longer in your bag.",
    "pt": "Esse item não está mais na sua bolsa."
  },
  "ui.atalhos.removido": {
    "en": "Shortcut removed",
    "pt": "Atalho removido"
  },
  "ui.atalhos.titulo": {
    "en": "SHORTCUTS",
    "pt": "ATALHOS"
  },
  "ui.atalhos.vazio": {
    "en": "Empty shortcut",
    "pt": "Atalho vazio"
  },
  "ui.ataque.sem_alvo_adjacente": {
    "en": "No adjacent enemy. Move next to one!",
    "pt": "Nenhum inimigo adjacente. Mova-se para ao lado de um inimigo!"
  },
  "ui.ataque.sem_alvo_distancia": {
    "en": "No enemy within {n} squares!",
    "pt": "Nenhum inimigo a até {n} quadrados!"
  },
  "ui.ataque.titulo_adjacente": {
    "en": "Attack — Choose the Adjacent Enemy",
    "pt": "Atacar — Escolha o Inimigo Adjacente"
  },
  "ui.ataque.titulo_distancia": {
    "en": "Ranged attack — Choose the Target (range {n})",
    "pt": "Atacar à distância — Escolha o Alvo (alcance {n})"
  },
  "ui.atributo.carisma": {
    "en": "Charisma",
    "pt": "Carisma"
  },
  "ui.atributo.constituicao": {
    "en": "Constitution",
    "pt": "Constituição"
  },
  "ui.atributo.destreza": {
    "en": "Dexterity",
    "pt": "Destreza"
  },
  "ui.atributo.forca": {
    "en": "Strength",
    "pt": "Força"
  },
  "ui.atributo.forcaOuDestreza": {
    "en": "Strength or Dexterity",
    "pt": "Força ou Destreza"
  },
  "ui.atributo.inteligencia": {
    "en": "Intelligence",
    "pt": "Inteligência"
  },
  "ui.atributo.sigla.con_": {
    "en": "CON",
    "pt": "CON"
  },
  "ui.atributo.sigla.dex": {
    "en": "DEX",
    "pt": "DES"
  },
  "ui.atributo.sigla.int_": {
    "en": "INT",
    "pt": "INT"
  },
  "ui.atributo.sigla.str_": {
    "en": "STR",
    "pt": "FOR"
  },
  "ui.atributo.visao": {
    "en": "Sight",
    "pt": "Visão"
  },
  "ui.audio.alto_contraste": {
    "en": "High contrast",
    "pt": "Alto contraste"
  },
  "ui.audio.ambiente": {
    "en": "🌫 Ambience",
    "pt": "🌫 Ambiente"
  },
  "ui.audio.dados": {
    "en": "🎲 Dice",
    "pt": "🎲 Dados"
  },
  "ui.somteste.abrir": {
    "en": "🎧 Sound test",
    "pt": "🎧 Teste de som"
  },
  "ui.somteste.titulo": {
    "en": "🎧 Sound test",
    "pt": "🎧 Teste de som"
  },
  "ui.somteste.dica": {
    "en": "Play each version to listen. Hover a button to see the file.",
    "pt": "Toque cada versão para ouvir. Passe o mouse no botão para ver o arquivo."
  },
  "ui.somteste.parar": {
    "en": "⏹ Stop",
    "pt": "⏹ Parar"
  },
  "ui.somteste.fechar": {
    "en": "Close",
    "pt": "Fechar"
  },
  "ui.somteste.tocar_versao": {
    "en": "Play version {n}",
    "pt": "Tocar versão {n}"
  },
  "ui.somteste.grupo.combate": {
    "en": "⚔️ Combat",
    "pt": "⚔️ Combate"
  },
  "ui.somteste.grupo.exploracao": {
    "en": "🗝️ Exploration and loot",
    "pt": "🗝️ Exploração e loot"
  },
  "ui.somteste.grupo.criaturas": {
    "en": "🐺 Creatures",
    "pt": "🐺 Criaturas"
  },
  "ui.somteste.grupo.interface": {
    "en": "🖱️ Interface and turn",
    "pt": "🖱️ Interface e turno"
  },
  "ui.somteste.grupo.ambiente": {
    "en": "🌫️ Ambience (loop)",
    "pt": "🌫️ Ambiente (loop)"
  },
  "ui.somteste.grupo.sintetizados": {
    "en": "🎛️ Generated by the game",
    "pt": "🎛️ Gerados pelo jogo"
  },
  "ui.somteste.ev.golpe_cortante": {
    "en": "Slashing hit",
    "pt": "Golpe cortante"
  },
  "ui.somteste.ev.golpe_perfurante": {
    "en": "Piercing hit",
    "pt": "Golpe perfurante"
  },
  "ui.somteste.ev.golpe_contundente": {
    "en": "Bludgeoning hit",
    "pt": "Golpe contundente"
  },
  "ui.somteste.ev.golpe_natural": {
    "en": "Natural hit (bite, claw)",
    "pt": "Golpe natural (mordida, garra)"
  },
  "ui.somteste.ev.golpe_critico": {
    "en": "Critical hit",
    "pt": "Golpe crítico"
  },
  "ui.somteste.ev.frasco_piche_impacto": {
    "en": "Pitch flask shattering",
    "pt": "Frasco de piche se quebrando"
  },
  "ui.somteste.ev.explosao": {
    "en": "Explosion (mine, grenade)",
    "pt": "Explosão (mina, granada)"
  },
  "ui.somteste.ev.congelar": {
    "en": "Freezing water (reaction)",
    "pt": "Água congelando (reação)"
  },
  "ui.somteste.ev.crosta": {
    "en": "Lava hardening into a crust (reaction)",
    "pt": "Lava endurecendo em crosta (reação)"
  },
  "ui.somteste.ev.teleporte": {
    "en": "Trap teleport",
    "pt": "Teleporte da armadilha"
  },
  "ui.somteste.ev.rede": {
    "en": "Net trap launch",
    "pt": "Disparo da armadilha de rede"
  },
  "ui.somteste.ev.teto_esmagador": {
    "en": "Crushing ceiling (rock fall and heavy impact)",
    "pt": "Teto esmagador (rochas e impacto pesado)"
  },
  "ui.somteste.ev.bau_engolir": {
    "en": "Swallowing chest (hungry bite and gulp)",
    "pt": "Baú engolidor (abocanhada e engolida)"
  },
  "ui.somteste.ev.fosso_estacas": {
    "en": "Spike pit mechanism",
    "pt": "Mecanismo do fosso de estacas"
  },
  "ui.somteste.ev.fosso_veneno": {
    "en": "Poison hiss",
    "pt": "Chiado do veneno"
  },
  "ui.somteste.ev.buraco_queda": {
    "en": "Falling into a pit",
    "pt": "Queda no buraco"
  },
  "ui.somteste.ev.relampago": {
    "en": "Lightning (elemental bolt)",
    "pt": "Relâmpago (raio do elemental)"
  },
  "ui.somteste.ev.golpe_erro": {
    "en": "Missed attack",
    "pt": "Ataque errado"
  },
  "ui.somteste.ev.escudo_bloqueio": {
    "en": "Shield block",
    "pt": "Bloqueio com escudo"
  },
  "ui.somteste.ev.dor_heroi": {
    "en": "Hero pain",
    "pt": "Dor do herói"
  },
  "ui.somteste.ev.dor_criatura": {
    "en": "Creature pain",
    "pt": "Dor de criatura"
  },
  "ui.somteste.ev.porta_abre": {
    "en": "Door opening",
    "pt": "Porta abrindo"
  },
  "ui.somteste.ev.bau_abre": {
    "en": "Chest opening",
    "pt": "Baú abrindo"
  },
  "ui.somteste.ev.moedas": {
    "en": "Coins",
    "pt": "Moedas"
  },
  "ui.somteste.ev.item_pegar": {
    "en": "Pick up item",
    "pt": "Pegar item"
  },
  "ui.somteste.ev.equipar": {
    "en": "Equip",
    "pt": "Equipar"
  },
  "ui.somteste.ev.beber": {
    "en": "Drink potion",
    "pt": "Beber poção"
  },
  "ui.somteste.ev.escada": {
    "en": "Stairs (enter/leave)",
    "pt": "Escada (entrar/sair)"
  },
  "ui.somteste.ev.sino_igreja": {
    "en": "Church bell (ritual bell)",
    "pt": "Sino de igreja (sino ritualístico)"
  },
  "ui.somteste.ev.alarme_emboscada": {
    "en": "Road ambush alarm",
    "pt": "Alarme de emboscada na estrada"
  },
  "ui.somteste.ev.sua_vez": {
    "en": "Your turn",
    "pt": "Sua vez"
  },
  "ui.somteste.ev.nivel": {
    "en": "Level up",
    "pt": "Subir de nível"
  },
  "ui.somteste.ev.objetivo": {
    "en": "Objective complete",
    "pt": "Objetivo cumprido"
  },
  "ui.somteste.ev.clique": {
    "en": "Button click",
    "pt": "Clique de botão"
  },
  "ui.somteste.ev.recusa": {
    "en": "Action refused",
    "pt": "Ação recusada"
  },
  "ui.somteste.ev.amb_masmorra": {
    "en": "Dungeon",
    "pt": "Masmorra"
  },
  "ui.somteste.ev.amb_penumbra": {
    "en": "Twilight",
    "pt": "Penumbra"
  },
  "ui.somteste.ev.amb_ar_livre": {
    "en": "Outdoors",
    "pt": "Ar livre"
  },
  "ui.somteste.ev.passo": {
    "en": "Pawn step",
    "pt": "Passo do peão"
  },
  "ui.somteste.ev.bau_arpejo": {
    "en": "Chest (old fallback)",
    "pt": "Baú (recuo antigo)"
  },
  "ui.somteste.ev.armadilha": {
    "en": "Trap — hit",
    "pt": "Armadilha — atingido"
  },
  "ui.somteste.acao.rugido": {
    "en": "Appearance",
    "pt": "Aparição"
  },
  "ui.somteste.acao.ataque": {
    "en": "Attack",
    "pt": "Ataque"
  },
  "ui.somteste.acao.dor": {
    "en": "Damage",
    "pt": "Dano"
  },
  "ui.somteste.acao.morte": {
    "en": "Death",
    "pt": "Morte"
  },
  "ui.somteste.familia.humanoide": {
    "en": "Humanoid",
    "pt": "Humanoide"
  },
  "ui.somteste.familia.fera": {
    "en": "Beast",
    "pt": "Fera"
  },
  "ui.somteste.familia.morto_vivo": {
    "en": "Undead",
    "pt": "Morto-vivo"
  },
  "ui.somteste.familia.reptil_inseto": {
    "en": "Reptile / insect",
    "pt": "Réptil / inseto"
  },
  "ui.somteste.familia.grande": {
    "en": "Large creature",
    "pt": "Criatura grande"
  },
  "ui.somteste.familia.elem_fogo": {
    "en": "Fire elemental",
    "pt": "Elemental de fogo"
  },
  "ui.somteste.familia.elem_ar": {
    "en": "Air elemental",
    "pt": "Elemental de ar"
  },
  "ui.somteste.familia.elem_agua": {
    "en": "Water elemental",
    "pt": "Elemental de água"
  },
  "ui.somteste.familia.elem_pedra": {
    "en": "Stone elemental",
    "pt": "Elemental de pedra"
  },
  "ui.somteste.familia.elem_eletrico": {
    "en": "Electric elemental",
    "pt": "Elemental elétrico"
  },
  "ui.somteste.familia.elem_gelo": {
    "en": "Ice elemental",
    "pt": "Elemental de gelo"
  },
  "ui.somteste.ev.fumaca_puff": {
    "en": "Smoke bomb — pop",
    "pt": "Bomba de fumaça — estouro"
  },
  "ui.somteste.ev.fumaca_chiado": {
    "en": "Smoke bomb — hiss",
    "pt": "Bomba de fumaça — chiado"
  },
  "ui.somteste.ev.incendio": {
    "en": "Incendiary (Greek fire, oil, incendiary bomb)",
    "pt": "Incendiário (fogo grego, óleo, bomba incendiária)"
  },
  "ui.somteste.ev.passo_agua": {
    "en": "Footstep in water / swamp (splashing through a puddle)",
    "pt": "Passo na água / pântano (pisar numa poça)"
  },
  "ui.somteste.ev.acido": {
    "en": "Acid corrosion (acid flask, Grotão's spit, corroded equipment)",
    "pt": "Corrosão por ácido (frasco de ácido, cuspe do Grotão, equipamento corroído)"
  },
  "ui.somteste.ev.armadilha_lamina": {
    "en": "Trap — hidden blade / guillotine",
    "pt": "Armadilha — lâmina escondida / guilhotina"
  },
  "ui.audio.passos": {
    "en": "👣 Pawn movement",
    "pt": "👣 Movimento dos peões"
  },
  "ui.audio.instantanea": {
    "en": "Instant",
    "pt": "Instantânea"
  },
  "ui.audio.normal": {
    "en": "Normal",
    "pt": "Normal"
  },
  "ui.audio.numeros": {
    "en": "🔠 Numbers",
    "pt": "🔠 Números"
  },
  "ui.audio.rapida": {
    "en": "Fast",
    "pt": "Rápida"
  },
  "ui.audio.velocidade": {
    "en": "🎞 Speed",
    "pt": "🎞 Velocidade"
  },
  "ui.bardo.buffs_para_aliados_em_5_quadrados": {
    "en": "Buffs for allies within 5 squares.",
    "pt": "Buffs para aliados em 5 quadrados."
  },
  "ui.bardo.provocacao_2": {
    "en": "II: the disadvantage lasts the whole taunt; Henrique gains +2 AC and attacks the target with advantage.",
    "pt": "II: a desvantagem dura toda a provocação; Henrique ganha +2 CA e ataca o alvo com vantagem."
  },
  "ui.bardo.provocacao_3": {
    "en": "II/III: disadvantage for the whole taunt, +2 AC and advantage — and every ally attacks the target with advantage for 1 round.",
    "pt": "II/III: desvantagem por toda a provocação, +2 CA e vantagem — e todos os aliados atacam o alvo com vantagem por 1 rodada."
  },
  "ui.bardo.provocacao_desc": {
    "en": "Forces the enemy to attack Henrique (radius 3).",
    "pt": "Força o inimigo a atacar Henrique (raio 3)."
  },
  "ui.bardo.provocar_custo": {
    "en": "Taunt requires 🍖3 and 💧3.",
    "pt": "Provocação requer 🍖3 e 💧3."
  },
  "ui.bardo.provocar_sem_alvo": {
    "en": "No tauntable enemy within 3 squares.",
    "pt": "Nenhum inimigo provocável a até 3 quadrados."
  },
  "ui.bardo.provocar_so_turno": {
    "en": "You can only taunt on your turn.",
    "pt": "Só é possível provocar no seu turno."
  },
  "ui.bardo.provocar_titulo": {
    "en": "😤 Taunt — Choose the target (radius 3)",
    "pt": "😤 Provocação — Escolha o alvo (raio 3)"
  },
  "ui.bau.ativar_mecanismo": {
    "en": "Activate mechanism",
    "pt": "Ativar mecanismo"
  },
  "ui.bau.abrir_o_bau": {
    "en": "Open the chest",
    "pt": "Abrir o baú"
  },
  "ui.bau.escolha_uma_acao": {
    "en": "Choose an action",
    "pt": "Escolha uma ação"
  },
  "ui.bau.inventario_cheio": {
    "en": "Inventory full!",
    "pt": "Inventário cheio!"
  },
  "ui.bau.item_deixado_no_chao": {
    "en": "item left on the ground",
    "pt": "item deixado no chão"
  },
  "ui.bau.nome": {
    "en": "Treasure Chest",
    "pt": "Baú de Tesouro"
  },
  "ui.bau.o_monstro_nao_esta_mais_disponivel_para_at": {
    "en": "The monster is no longer available to attack.",
    "pt": "O monstro não está mais disponível para ataque."
  },
  "ui.bau.objeto": {
    "en": "📦 Object",
    "pt": "📦 Objeto"
  },
  "ui.bau.objeto_vazio": {
    "en": "The object is empty.",
    "pt": "O objeto está vazio."
  },
  "ui.bau.ouros": {
    "en": "{n} Gold",
    "pt": "{n} Ouros"
  },
  "ui.bau.pegar": {
    "en": "⬆ Take",
    "pt": "⬆ Pegar"
  },
  "ui.bau.pegar_tudo": {
    "en": "⬆ Take all",
    "pt": "⬆ Pegar tudo"
  },
  "ui.bau.pegar_tudo_desc": {
    "en": "Collects the gold and every item that fits in the inventory.",
    "pt": "Coleta o ouro e todos os itens que couberem no inventário."
  },
  "ui.bau.slot.accessory": {
    "en": "📿 Accessory",
    "pt": "📿 Acessório"
  },
  "ui.bau.slot.arma_dado": {
    "en": "⚔ Weapon ({die})",
    "pt": "⚔ Arma ({die})"
  },
  "ui.bau.slot.armor": {
    "en": "🛡 Armour",
    "pt": "🛡 Armadura"
  },
  "ui.bau.slot.bag": {
    "en": "🧪 Consumable",
    "pt": "🧪 Consumível"
  },
  "ui.bau.slot.head": {
    "en": "⛑ Head",
    "pt": "⛑ Cabeça"
  },
  "ui.bau.slot.municao_x": {
    "en": "🏹 Ammo ×{n}",
    "pt": "🏹 Munição ×{n}"
  },
  "ui.bau.slot.padrao": {
    "en": "📦 Item",
    "pt": "📦 Item"
  },
  "ui.bau.slot.ring": {
    "en": "💍 Ring",
    "pt": "💍 Anel"
  },
  "ui.bau.slot.shield": {
    "en": "🛡 Shield",
    "pt": "🛡 Escudo"
  },
  "ui.bau.slot.weapon": {
    "en": "⚔ Weapon",
    "pt": "⚔ Arma"
  },
  "ui.bau.stat_atq": {
    "en": "Atk",
    "pt": "Atq"
  },
  "ui.bau.stat_ca": {
    "en": "AC",
    "pt": "CA"
  },
  "ui.bau.stat_hp": {
    "en": "HP",
    "pt": "HP"
  },
  "ui.bau.subtitulo": {
    "en": "Get close to the chest to collect",
    "pt": "Aproxime-se do baú para coletar"
  },
  "ui.bau.titulo": {
    "en": "🎁 Treasure Chest",
    "pt": "🎁 Baú de Tesouro"
  },
  "ui.bau.vazio": {
    "en": "The chest is empty.",
    "pt": "O baú está vazio."
  },
  "ui.cancao.ativar_manutencao": {
    "en": "ACTIVATE + UPKEEP",
    "pt": "ATIVAR + MANUTENÇÃO"
  },
  "ui.cancao.atributo.acerto": {
    "en": "To-hit",
    "pt": "Acerto"
  },
  "ui.cancao.atributo.ca": {
    "en": "Armour",
    "pt": "Armadura"
  },
  "ui.cancao.atributo.dano": {
    "en": "Damage",
    "pt": "Dano"
  },
  "ui.cancao.atributo.movimento": {
    "en": "Movement",
    "pt": "Movimento"
  },
  "ui.cancao.atributo.resistencia": {
    "en": "Resistance",
    "pt": "Resistência"
  },
  "ui.cancao.aviso_monstros_raio": {
    "en": "The bonuses apply to allied monsters within {raio} squares for 4 rounds.",
    "pt": "Os bônus serão aplicados aos monstros aliados em raio {raio} por 4 rodadas."
  },
  "ui.cancao.cantar": {
    "en": "🎵 SING",
    "pt": "🎵 CANTAR"
  },
  "ui.cancao.por_turno": {
    "en": "/turn",
    "pt": "/turno"
  },
  "ui.cancao.se_atacar": {
    "en": "IF YOU ATTACK THIS TURN",
    "pt": "SE ATACAR NO TURNO"
  },
  "ui.cancao.selecione_atributos": {
    "en": "Select attributes",
    "pt": "Selecione atributos"
  },
  "ui.cancao.suprema": {
    "en": "(Supreme)",
    "pt": "(Suprema)"
  },
  "ui.cancao.titulo": {
    "en": "🎵 HEROIC SONG",
    "pt": "🎵 CANÇÃO HEROICA"
  },
  "ui.cancao.titulo_monstro": {
    "en": "{nome} — Heroic Song",
    "pt": "{nome} — Canção Heroica"
  },
  "ui.carta.sem_mensagem": {
    "en": "This letter has no message.",
    "pt": "Esta carta não contém nenhuma mensagem."
  },
  "ui.cena.alt_fundo": {
    "en": "Scene of the place",
    "pt": "Cena do local"
  },
  "ui.cena.ao_concluir": {
    "en": "On completion: {lista}",
    "pt": "Ao concluir: {lista}"
  },
  "ui.cena.bau_compartilhado": {
    "en": "🧰 Open the shared chest",
    "pt": "🧰 Abrir baú compartilhado"
  },
  "ui.cena.bau_compartilhado_titulo": {
    "en": "🧰 Shared chest",
    "pt": "🧰 Baú compartilhado"
  },
  "ui.cena.bau_heroi": {
    "en": "🧰 Open the hero's chest",
    "pt": "🧰 Abrir baú do herói"
  },
  "ui.cena.conversando": {
    "en": "Talking…",
    "pt": "Conversando…"
  },
  "ui.cena.conversar_com": {
    "en": "Talk to {nome}",
    "pt": "Conversar com {nome}"
  },
  "ui.cena.dica_clique": {
    "en": "Click a group of regulars to talk.",
    "pt": "Clique em um grupo de frequentadores para conversar."
  },
  "ui.cena.encerrar_com_pendencias": {
    "en": "There are {n} required event(s) not reached. End anyway?",
    "pt": "Há {n} evento(s) obrigatório(s) não alcançado(s). Encerrar mesmo assim?"
  },
  "ui.cena.entrar_quarto": {
    "en": "🛏️ Enter the hero's room",
    "pt": "🛏️ Entrar no quarto do herói"
  },
  "ui.cena.entrar_refugio": {
    "en": "🚪 Enter the Refuge",
    "pt": "🚪 Entrar no Refúgio"
  },
  "ui.cena.fechar_conversa": {
    "en": "Close conversation",
    "pt": "Fechar conversa"
  },
  "ui.cena.fim_botao": {
    "en": "Finish and return to the game",
    "pt": "Concluir e voltar ao jogo"
  },
  "ui.cena.fim_texto": {
    "en": "The scene is complete.",
    "pt": "A cena foi concluída."
  },
  "ui.cena.fim_titulo": {
    "en": "End of the scene",
    "pt": "Fim da cena"
  },
  "ui.rumor.titulo": {"pt": "Rumores", "en": "Rumors"},
  "ui.caderno.botao": {"pt": "📜 Caderno", "en": "📜 Notebook"},
  "ui.caderno.titulo": {"pt": "Caderno de pistas", "en": "Lead notebook"},
  "ui.caderno.a_seguir": {"pt": "A seguir", "en": "What to do next"},
  "ui.caderno.ja_ouvido": {"pt": "Já ouvido", "en": "What we heard"},
  "ui.caderno.nada_a_seguir": {"pt": "Nenhuma pista pendente.", "en": "No pending leads."},
  "ui.caderno.nada_ouvido": {"pt": "O grupo ainda não ouviu nenhuma pista.", "en": "The group has not heard any lead yet."},
  "ui.caderno.fechar": {"pt": "Fechar", "en": "Close"},
  "ui.caderno.resolvida": {"pt": "resolvida", "en": "resolved"},
  "ui.pista.aqui": {"pt": "Há uma pista aqui", "en": "There is a lead here"},
  "ui.cena.nada_novo": {
    "en": "This person has nothing new to tell for now.",
    "pt": "Esta pessoa não tem nada novo para contar por enquanto."
  },
  "ui.cena.pular_confirm": {
    "en": "Skip the scene? Mandatory effects will be kept.",
    "pt": "Pular a cena? Os efeitos obrigatórios serão mantidos."
  },
  "ui.cena.renome_grupo": {
    "en": "★ Party renown: {n}",
    "pt": "★ Renome do grupo: {n}"
  },
  "ui.cena.requer": {
    "en": "Requires: {lista}",
    "pt": "Requer: {lista}"
  },
  "ui.cena.sem_frequentadores": {
    "en": "This place has no regulars set up yet.",
    "pt": "Este local ainda não possui frequentadores configurados."
  },
  "ui.cena.teste_falha": {
    "en": "Test failed: {total} against DC {cd}.",
    "pt": "Falha no teste: {total} contra CD {cd}."
  },
  "ui.cena.teste_sucesso": {
    "en": "Test succeeded: {total} against DC {cd}.",
    "pt": "Sucesso no teste: {total} contra CD {cd}."
  },
  "ui.cena.voltar_area_comum": {
    "en": "🚪 Back to the common room",
    "pt": "🚪 Voltar à área comum"
  },
  "ui.cidade.acao.ferreiro": {
    "en": "Buy equipment",
    "pt": "Comprar equipamentos"
  },
  "ui.cidade.acao.guilda": {
    "en": "Buy specialisations and techniques",
    "pt": "Comprar especializações e técnicas"
  },
  "ui.cidade.acao.mercador": {
    "en": "Items and potions",
    "pt": "Itens e poções"
  },
  "ui.cidade.acao.taverna": {
    "en": "Eat and drink — restore hunger and thirst",
    "pt": "Comer e beber — recuperar fome e sede"
  },
  "ui.cidade.acao.templo": {
    "en": "Blessings and divine healing",
    "pt": "Bênçãos e curas divinas"
  },
  "ui.cidade.ajustar_pontos": {
    "en": "📍 Adjust points",
    "pt": "📍 Ajustar pontos"
  },
  "ui.cidade.arraste_pontos": {
    "en": "Drag the reference points to the right places and click Save points.",
    "pt": "Arraste os pontos de referência para os locais corretos e clique em Salvar pontos."
  },
  "ui.cidade.badge_ouro": {
    "en": "💰 {n} Gold",
    "pt": "💰 {n} Ouro"
  },
  "ui.cidade.ouro_total_grupo": {
    "en": "💰 Group total: {n}",
    "pt": "💰 Total do grupo: {n}"
  },
  "ui.cidade.ouro_individual": {
    "en": "Gold",
    "pt": "Ouro"
  },
  "ui.cidade.ouro_compartilhado_ligado": {
    "en": "Shared gold: ON",
    "pt": "Ouro compartilhado: ligado"
  },
  "ui.cidade.ouro_compartilhado_desligado": {
    "en": "Shared gold: OFF",
    "pt": "Ouro compartilhado: desligado"
  },
  "ui.cidade.ouro_compartilhado_ajuda": {
    "en": "Click to toggle group gold for purchases and services in town.",
    "pt": "Clique para alternar o uso do ouro do grupo nas compras e serviços da cidade."
  },
  "ui.cidade.cancelar_ajuste": {
    "en": "✕ Cancel adjustment",
    "pt": "✕ Cancelar ajuste"
  },
  "ui.cidade.caravana_titulo": {
    "en": "Travelling Caravan — open the world map",
    "pt": "Caravana de Viagem — abrir mapa-múndi"
  },
  "ui.cidade.carregando": {
    "en": "⏳ Loading…",
    "pt": "⏳ Carregando…"
  },
  "ui.cidade.cidade_de_alva_e_luz": {
    "en": "City of Alva e Luz",
    "pt": "Cidade de Alva e Luz"
  },
  "ui.cidade.clique_abrir": {
    "en": "▶ CLICK TO OPEN",
    "pt": "▶ CLIQUE PARA ABRIR"
  },
  "ui.cidade.clique_entrar": {
    "en": "▶ CLICK TO ENTER",
    "pt": "▶ CLIQUE PARA ENTRAR"
  },
  "ui.cidade.entrada_sem_destino": {
    "en": "⚠ This entrance is not linked to any destination.",
    "pt": "⚠ Esta entrada não está vinculada a nenhum destino."
  },
  "ui.cidade.fechar": {
    "en": "Close",
    "pt": "Fechar"
  },
  "ui.cidade.guilda_missoes_em_breve": {
    "en": "⚔ Heroes' Guild — Quests coming soon!",
    "pt": "⚔ Guilda dos Heróis — Missões em breve!"
  },
  "ui.cidade.ir_aventura": {
    "en": "Go on the adventure",
    "pt": "Ir para a aventura"
  },
  "ui.cidade.mapa_mundi": {
    "en": "🧭 World map",
    "pt": "🧭 Mapa-múndi"
  },
  "ui.cidade.noite_profunda": {
    "en": "🌙 Deep night",
    "pt": "🌙 Noite profunda"
  },
  "ui.cidade.pleno_dia": {
    "en": "☀ Broad daylight",
    "pt": "☀ Pleno dia"
  },
  "ui.cidade.ponto.caravana": {
    "en": "Travelling Caravan",
    "pt": "Caravana de Viagem"
  },
  "ui.cidade.ponto.cena": {
    "en": "Place",
    "pt": "Local"
  },
  "ui.cidade.ponto.dungeon": {
    "en": "Dungeon entrance",
    "pt": "Entrada da masmorra"
  },
  "ui.cidade.ponto.ferreiro": {
    "en": "Blacksmith",
    "pt": "Ferreiro"
  },
  "ui.cidade.ponto.guilda": {
    "en": "Guild",
    "pt": "Guilda"
  },
  "ui.cidade.ponto.mercador": {
    "en": "Merchant",
    "pt": "Mercador"
  },
  "ui.cidade.ponto.refugio": {
    "en": "Heroes' Refuge",
    "pt": "Refúgio dos Heróis"
  },
  "ui.cidade.ponto.taverna": {
    "en": "Tavern",
    "pt": "Taverna"
  },
  "ui.cidade.ponto.templo": {
    "en": "Temple",
    "pt": "Templo"
  },
  "ui.cidade.predio.ferreiro": {
    "en": "Smithy",
    "pt": "Ferraria"
  },
  "ui.cidade.predio.guilda": {
    "en": "Heroes' Guild",
    "pt": "Guilda dos Heróis"
  },
  "ui.cidade.predio.mercador": {
    "en": "Market",
    "pt": "Mercado"
  },
  "ui.cidade.predio.taverna": {
    "en": "Tavern",
    "pt": "Taverna"
  },
  "ui.cidade.predio.templo": {
    "en": "Temple",
    "pt": "Templo"
  },
  "ui.cidade.refugio_bloqueado": {
    "en": "🔒 The Heroes' Refuge is still locked.",
    "pt": "🔒 O Refúgio dos Heróis ainda está bloqueado."
  },
  "ui.cidade.salvar_pontos": {
    "en": "Save points",
    "pt": "Salvar pontos"
  },
  "ui.classe_curta.bard": {
    "en": "Bard",
    "pt": "Bardo"
  },
  "ui.classe_curta.cleric": {
    "en": "Cleric",
    "pt": "Clérigo"
  },
  "ui.classe_curta.mage": {
    "en": "Mage",
    "pt": "Mago"
  },
  "ui.classe_curta.paladin": {
    "en": "Paladin",
    "pt": "Paladino"
  },
  "ui.classe_curta.rogue": {
    "en": "Rogue",
    "pt": "Ladino"
  },
  "ui.classe_curta.warrior": {
    "en": "Warrior",
    "pt": "Guerreiro"
  },
  "ui.clerigo.cura_alcance": {
    "en": "RANGE — 🍖-1 per extension",
    "pt": "ALCANCE — 🍖-1 por extensão"
  },
  "ui.clerigo.cura_area_sub": {
    "en": "Radius {raio} squares | 🍖-4 💧-4 per die",
    "pt": "Raio {raio} quadrados | 🍖-4 💧-4 por dado"
  },
  "ui.clerigo.cura_area_previa": {
    "en": "Green squares show the area; highlighted allies can receive healing.",
    "pt": "Casas verdes mostram a área; aliados destacados podem receber cura."
  },
  "ui.clerigo.manto_cura_2d8": {
    "en": "Use Mantle: +2d8 to one ally (10-round cooldown)",
    "pt": "Usar o Manto: +2d8 para um aliado (recarga de 10 rodadas)"
  },
  "ui.clerigo.manto_area_1d8": {
    "en": "Use Mantle: +1d8 for each healed ally (15-round cooldown)",
    "pt": "Usar o Manto: +1d8 para cada aliado curado (recarga de 15 rodadas)"
  },
  "ui.clerigo.manto_recarga": {
    "en": "Mantle recharges in {n} rounds",
    "pt": "Manto recarrega em {n} rodadas"
  },
  "ui.clerigo.cura_area_titulo": {
    "en": "🌟 AREA HEAL",
    "pt": "🌟 CURA EM ÁREA"
  },
  "ui.aliado_mira.instrucao_imposicao": {
    "pt": "Clique num aliado ao seu lado.",
    "en": "Click an ally next to you."
  },
  "ui.aliado_mira.instrucao_purificacao": {
    "pt": "Clique no aliado a purificar (vale o próprio clérigo).",
    "en": "Click the ally to cleanse (the cleric counts)."
  },
  "ui.aliado_mira.instrucao_ressurreicao": {
    "pt": "Clique na lápide de um aliado ao seu lado.",
    "en": "Click the tombstone of an ally next to you."
  },
  "ui.aliado_mira.titulo_protetor": {
    "pt": "🛡️ Protetor",
    "en": "🛡️ Protector"
  },
  "ui.aliado_mira.instrucao_protetor": {
    "pt": "Clique no aliado que vai proteger.",
    "en": "Click the ally you will protect."
  },
  "ui.aliado_mira.instrucao_provocacao": {
    "pt": "Clique no inimigo que vai provocar.",
    "en": "Click the enemy you will taunt."
  },
  "ui.aliado_mira.instrucao_vinculo": {
    "pt": "Clique no inimigo que vai ligar a você.",
    "en": "Click the enemy to bind to you."
  },
  "ui.aliado_mira.em_linha_de_visao": {
    "pt": "em linha de visão",
    "en": "in line of sight"
  },
  "ui.aliado_mira.ate_casas": {
    "pt": "até {n} casas",
    "en": "up to {n} squares"
  },
  "ui.aliado_mira.inimigo": {
    "pt": "Inimigo",
    "en": "Enemy"
  },
  "ui.aliado_mira.escolha_inimigo": {
    "pt": "Escolha um inimigo marcado.",
    "en": "Pick a marked enemy."
  },
  "ui.aliado_mira.tecnica.monstro_adjacente": {
    "pt": "Clique no inimigo ao seu lado.",
    "en": "Click the enemy next to you."
  },
  "ui.aliado_mira.tecnica.aliado_raio4": {
    "pt": "Clique num aliado a até 4 casas.",
    "en": "Click an ally up to 4 squares away."
  },
  "ui.aliado_mira.tecnica.aliado": {
    "pt": "Clique num aliado, a qualquer distância.",
    "en": "Click an ally at any distance."
  },
  "ui.aliado_mira.tecnica.qualquer_vivo": {
    "pt": "Clique no segundo alvo: aliado ou inimigo.",
    "en": "Click the second target: ally or enemy."
  },
  "ui.aliado_mira.alvo": {
    "pt": "Alvo",
    "en": "Target"
  },
  "ui.aliado_mira.escolha_alvo": {
    "pt": "Escolha um alvo marcado.",
    "en": "Pick a marked target."
  },
  "ui.aliado_mira.instrucao_pocao": {
    "pt": "Clique em quem vai receber (vale você).",
    "en": "Click who receives it (you count)."
  },
  "ui.aliado_mira.acao_bonus": {
    "pt": "ação bônus",
    "en": "bonus action"
  },
  "ui.aliado_mira.acao_principal": {
    "pt": "ação principal",
    "en": "main action"
  },
  "ui.aliado_mira.item_so_turno": {
    "pt": "Só na sua vez, na masmorra.",
    "en": "Only on your turn, in the dungeon."
  },
  "ui.aliado_mira.cancelada": {
    "pt": "Habilidade cancelada",
    "en": "Ability cancelled"
  },
  "ui.aliado_mira.custo_por_aflicao": {
    "pt": "O custo depende da aflição.",
    "en": "The cost depends on the affliction."
  },
  "ui.cura_mira.instrucao": {
    "pt": "Clique num aliado, ou no próprio clérigo. O custo depende da distância.",
    "en": "Click an ally, or the cleric. The cost depends on the distance."
  },
  "ui.cura_mira.aliado": {
    "pt": "Aliado",
    "en": "Ally"
  },
  "ui.cura_mira.faixa_0": {
    "pt": "1 casa",
    "en": "1 square"
  },
  "ui.cura_mira.faixa_1": {
    "pt": "até 4",
    "en": "up to 4"
  },
  "ui.cura_mira.faixa_2": {
    "pt": "até 7",
    "en": "up to 7"
  },
  "ui.cura_mira.sem_recursos": {
    "pt": "Sem fome ou sede",
    "en": "Not enough hunger or thirst"
  },
  "ui.cura_mira.escolha_aliado": {
    "pt": "Escolha um aliado numa casa colorida.",
    "en": "Pick an ally on a coloured square."
  },
  "ui.cura_mira.toque_de_novo": {
    "pt": "toque de novo para confirmar",
    "en": "tap again to confirm"
  },
  "ui.clerigo.cura_dados": {
    "en": "HEALING DICE — 💧-1 per die",
    "pt": "DADOS DE CURA — 💧-1 por dado"
  },
  "ui.clerigo.cura_formula": {
    "en": "{n}d8 {sinal}{bonus} INT",
    "pt": "{n}d8 {sinal}{bonus} INT"
  },
  "ui.clerigo.cura_titulo": {
    "en": "🙌 HEAL",
    "pt": "🙌 CURA"
  },
  "ui.clerigo.cura_todos": {
    "en": "Healing for everyone",
    "pt": "Cura para todos"
  },
  "ui.clerigo.curar_area_botao": {
    "en": "🌟 HEAL AREA",
    "pt": "🌟 CURAR ÁREA"
  },
  "ui.clerigo.fome_insuficiente": {
    "en": "Not enough hunger 🍖{n}",
    "pt": "Fome insuficiente 🍖{n}"
  },
  "ui.clerigo.milagre_so_turno": {
    "en": "Miracles can only be used on your turn.",
    "pt": "Só é possível usar milagres no seu turno."
  },
  "ui.clerigo.n_quadrados": {
    "en": "{n} square(s)",
    "pt": "{n} quadrado(s)"
  },
  "ui.clerigo.purificar_alvo_titulo": {
    "en": "✨ PURIFY {nome}",
    "pt": "✨ PURIFICAR {nome}"
  },
  "ui.clerigo.purificar_sem_alvo": {
    "en": "No adjacent ally with an effect you know how to cleanse.",
    "pt": "Nenhum aliado adjacente com efeito que você saiba purificar."
  },
  "ui.clerigo.purificar_titulo": {
    "en": "✨ Cleanse — Adjacent ally",
    "pt": "✨ Purificação — Aliado adjacente"
  },
  "ui.clerigo.recursos_insuficientes": {
    "en": "Not enough resources 🍖{n} 💧{n}",
    "pt": "Recursos insuficientes 🍖{n} 💧{n}"
  },
  "ui.clerigo.ressur_custo": {
    "en": "Resurrection requires 🍖{n} and 💧{n}.",
    "pt": "Ressurreição requer 🍖{n} e 💧{n}."
  },
  "ui.clerigo.ressur_efeito.1": {
    "en": "1 HP",
    "pt": "1 HP"
  },
  "ui.clerigo.ressur_efeito.2": {
    "en": "half HP",
    "pt": "metade dos PV"
  },
  "ui.clerigo.ressur_efeito.3": {
    "en": "full HP",
    "pt": "PV cheio"
  },
  "ui.clerigo.ressur_titulo": {
    "en": "💫 Resurrection ({efeito}) — Adjacent dead ally",
    "pt": "💫 Ressurreição ({efeito}) — Aliado morto adjacente"
  },
  "ui.clerigo.sede_insuficiente": {
    "en": "Not enough thirst 💧{n}",
    "pt": "Sede insuficiente 💧{n}"
  },
  "ui.clerigo.sem_aliado_morto": {
    "en": "No adjacent dead ally.",
    "pt": "Nenhum aliado morto adjacente."
  },
  "ui.comando.como_voltar": {
    "en": "Your character sheet comes back when this creature's turn ends. Use the panel on the right to move and attack, then press <b>End monster</b>.",
    "pt": "Sua ficha volta quando a vez desta criatura terminar. Use o painel à direita para mover e atacar e depois clique em <b>Encerrar monstro</b>."
  },
  "ui.comando.controlando": {
    "en": "🗣️ You control {nome}",
    "pt": "🗣️ Você controla {nome}"
  },
  "ui.condicao.aplicada": {
    "en": "CONDITION APPLIED",
    "pt": "CONDIÇÃO APLICADA"
  },
  "ui.condicao.duracao": {
    "en": "Remaining duration: {n} round(s).",
    "pt": "Duração restante: {n} rodada(s)."
  },
  "ui.condicao.ferida_aberta": {
    "en": "Open Wound: +1 HP per round; healing is required to close it.",
    "pt": "Ferida Aberta: +1 PV por rodada; requer cura para ser fechada."
  },
  "ui.condicao.hemorragia": {
    "en": "Haemorrhage",
    "pt": "Hemorragia"
  },
  "ui.condicao.hemorragia_ativa": {
    "en": "Haemorrhage active: Bleeding damage is doubled.",
    "pt": "Hemorragia ativa: o dano do Sangramento está dobrado."
  },
  "ui.condicao.hemorragia_desc": {
    "en": "Haemorrhage doubles Bleeding damage, but does not double Open Wound damage.",
    "pt": "A Hemorragia dobra o dano do Sangramento, mas não dobra o dano da Ferida Aberta."
  },
  "ui.condicao.hemorragia_duracao": {
    "en": "Active while Bleeding remains: {n} round(s) remaining.",
    "pt": "Ativa enquanto houver Sangramento: {n} rodada(s) restantes."
  },
  "ui.condicao.petrificacao": {
    "en": "Petrification",
    "pt": "Petrificação"
  },
  "ui.condicao.petrificacao_desc": {
    "en": "Your body is turning to stone. You have {n}/3 Petrification marks.",
    "pt": "Seu corpo começa a se transformar em pedra. Você tem {n}/3 marcas de Petrificação."
  },
  "ui.condicao.petrificacao_destreza": {
    "en": "2 marks: -6 Dexterity and all penalties derived from it, including Reflex and AC.",
    "pt": "2 marcas: -6 em Destreza e todas as penalidades derivadas, incluindo Reflexos e CA."
  },
  "ui.condicao.petrificacao_marcas": {
    "en": "Petrification marks: {n}/3 — 3 marks fully petrify you.",
    "pt": "Marcas de Petrificação: {n}/3 — com 3 marcas, você fica totalmente petrificado."
  },
  "ui.condicao.petrificacao_movimento": {
    "en": "1 mark: -1 movement permanently.",
    "pt": "1 marca: -1 em Movimento permanentemente."
  },
  "ui.condicao.petrificacao_progresso": {
    "en": "PETRIFICATION PROGRESS — {n}/3 MARKS",
    "pt": "PROGRESSO DA PETRIFICAÇÃO — {n}/3 MARCAS"
  },
  "ui.condicao.petrificacao_purificacao": {
    "en": "These penalties remain until Purification or an item that cures petrification.",
    "pt": "As penalidades permanecem até Purificação ou até usar um item que cure petrificação."
  },
  "ui.condicao.sangramento": {
    "en": "Bleeding",
    "pt": "Sangramento"
  },
  "ui.condicao.sangramento_desc": {
    "en": "Bleeding level {n}: {dano} HP of recurring damage per round.",
    "pt": "Sangramento nível {n}: {dano} PV de dano recorrente por rodada."
  },
  "ui.condicao.tip.rotulo_fonte": {"en":"Source","pt":"Fonte"},
  "ui.condicao.tip.silencio.nome": {"en":"Silence","pt":"Silêncio"},
  "ui.condicao.tip.silencio.efeito": {"en":"You cannot cast spells and Heroic Song bonuses are suppressed.","pt":"Não pode lançar magias e os bônus da Canção Heroica ficam suspensos."},
  "ui.condicao.tip.agarrado.nome": {"en":"Grappled","pt":"Agarrado"},
  "ui.condicao.tip.agarrado.efeito": {"en":"You cannot move and suffer −2 to attack rolls.","pt":"Não pode se mover e sofre −2 nas rolagens de ataque."},
  "ui.condicao.tip.agarrado.remover": {"en":"At the start of each turn you automatically try to escape (saving throw); it ends when you escape or the monster is defeated.","pt":"No início de cada turno você tenta escapar sozinho (teste de resistência); termina ao escapar ou se o monstro for derrotado."},
  "ui.condicao.tip.derrubado.nome": {"en":"Knocked down","pt":"Derrubado"},
  "ui.condicao.tip.derrubado.efeito": {"en":"No movement; you can still attack and take other actions.","pt":"Sem movimento; ainda pode atacar e usar outras ações."},
  "ui.condicao.tip.derrubado.remover": {"en":"Ends by itself: movement returns after the affected turn.","pt":"Termina sozinho: o movimento volta depois do turno afetado."},
  "ui.condicao.tip.cola.nome": {"en":"Stuck in glue","pt":"Preso na cola"},
  "ui.condicao.tip.cola.efeito": {"en":"Sticks your feet to the floor and prevents movement.","pt":"Prende os pés ao chão e impede o deslocamento."},
  "ui.condicao.tip.imobilizado.nome": {"en":"Immobilized","pt":"Imobilizado"},
  "ui.condicao.tip.imobilizado.efeito": {"en":"Loses the turn and cannot act.","pt":"Perde o turno e não pode agir."},
  "ui.condicao.tip.imobilizado.remover": {"en":"Ends when the lost turn is over.","pt":"Termina quando o turno perdido acaba."},
  "ui.condicao.tip.mais": {"en":"{n} more condition(s)","pt":"Mais {n} condição(ões)"},
  "ui.condicao.tip.rotulo_efeito": {
    "en": "What it does",
    "pt": "O que faz"
  },
  "ui.condicao.tip.rotulo_duracao": {
    "en": "Duration",
    "pt": "Duração"
  },
  "ui.condicao.tip.rotulo_remover": {
    "en": "How to remove",
    "pt": "Como remover"
  },
  "ui.condicao.tip.duracao_n": {
    "en": "{n} round(s)",
    "pt": "{n} rodada(s)"
  },
  "ui.condicao.tip.duracao_indef": {
    "en": "Until removed",
    "pt": "Até ser removida"
  },
  "ui.condicao.tip.remover_fim": {
    "en": "Ends when the duration runs out.",
    "pt": "Termina ao fim da duração."
  },
  "ui.condicao.tip.sangramento.efeito": {
    "en": "Loses HP every round; the level (up to 3) sets the damage.",
    "pt": "Perde PV a cada rodada; o nível (até 3) define o dano."
  },
  "ui.condicao.tip.sangramento.remover": {
    "en": "Spend your main action on Stop Bleeding (clears the level and Haemorrhage; Open Wound remains).",
    "pt": "Gaste a ação principal em Estancar Sangramento (zera o nível e a Hemorragia; a Ferida Aberta continua)."
  },
  "ui.condicao.tip.sangramento.sem_duracao": {
    "en": "Until stopped",
    "pt": "Até ser estancado"
  },
  "ui.condicao.tip.ferida_aberta.remover": {
    "en": "Healing, a healing potion or regeneration that can close wounds.",
    "pt": "Cura, poção de cura ou regeneração capaz de fechar ferimentos."
  },
  "ui.condicao.tip.ferida_aberta.sem_duracao": {
    "en": "Until healed",
    "pt": "Até ser curada"
  },
  "ui.condicao.tip.hemorragia.remover": {
    "en": "Stopping the Bleeding also ends the Haemorrhage.",
    "pt": "Estancar o Sangramento também encerra a Hemorragia."
  },
  "ui.condicao.tip.hemorragia.sem_duracao": {
    "en": "While Bleeding remains",
    "pt": "Enquanto houver Sangramento"
  },
  "ui.condicao.tip.em_chamas.efeito": {
    "en": "Takes 1 fire damage per round.",
    "pt": "Sofre 1 de dano de fogo por rodada."
  },
  "ui.condicao.tip.em_chamas.remover": {
    "en": "Enter water or spend your main action to put it out.",
    "pt": "Entrar na água ou gastar a ação principal para se apagar."
  },
  "ui.condicao.tip.em_chamas.remover_acao": {
    "en": "Only spending your main action puts it out (Greek Fire ignores water).",
    "pt": "Só gastar a ação principal apaga (Fogo Grego ignora a água)."
  },
  "ui.condicao.tip.em_chamas.remover_agua": {
    "en": "Entering water puts the flames out.",
    "pt": "Entrar na água apaga as chamas."
  },
  "ui.condicao.tip.acido_residual.efeito": {
    "en": "Takes the leftover acid damage at the start of the next turn.",
    "pt": "Sofre o dano de ácido que sobrou no início do próximo turno."
  },
  "ui.condicao.tip.acido_residual.remover": {
    "en": "Goes away by itself after dealing the damage.",
    "pt": "Some sozinho depois de causar o dano."
  },
  "ui.condicao.tip.acido_residual.sem_duracao": {
    "en": "Until the start of the next turn",
    "pt": "Até o início do próximo turno"
  },
  "ui.condicao.tip.veneno.efeito": {
    "en": "Suffers the poison while it lasts: damage or a penalty, depending on the poison.",
    "pt": "Sofre o efeito do veneno enquanto durar: dano ou penalidade, conforme o veneno."
  },
  "ui.condicao.tip.veneno.remover": {
    "en": "Antidote or Purification (Cleric); otherwise it ends when the duration runs out.",
    "pt": "Antídoto ou Purificação (Clérigo); senão, termina ao fim da duração."
  },
  "ui.condicao.tip.sono.efeito": {
    "en": "The first attack against the target is a critical hit and wakes it.",
    "pt": "O primeiro ataque contra o alvo é crítico e o acorda."
  },
  "ui.condicao.tip.sono.remover": {
    "en": "Wakes when it takes damage or when the duration runs out.",
    "pt": "Acorda ao sofrer dano ou ao fim da duração."
  },
  "ui.condicao.tip.paralisia.remover": {
    "en": "A new saving throw every turn; ends on a success or at the round limit.",
    "pt": "Novo teste de resistência a cada turno; termina ao passar ou ao atingir o limite de rodadas."
  },
  "ui.condicao.tip.cegueira.efeito": {
    "en": "Sees less and suffers a penalty on ranged attacks.",
    "pt": "Enxerga menos e sofre penalidade em ataques à distância."
  },
  "ui.condicao.tip.petrificacao.efeito": {
    "en": "1 mark: −1 Movement. 2 marks: −6 Dexterity (and derived stats such as AC and Reflex). 3 marks: fully petrified.",
    "pt": "1 marca: −1 em Movimento. 2 marcas: −6 em Destreza (e derivados, como CA e Reflexos). 3 marcas: totalmente petrificado."
  },
  "ui.condicao.tip.petrificacao.sem_duracao": {
    "en": "Until purified",
    "pt": "Até ser purificada"
  },
  "ui.conexao.codigo_copiado": {
    "en": "Code copied!",
    "pt": "Código copiado!"
  },
  "ui.conexao.encerrada": {
    "en": "Connection closed.",
    "pt": "Conexão encerrada."
  },
  "ui.conexao.encerrada_servidor": {
    "en": "Connection to the server closed.",
    "pt": "Conexão com o servidor encerrada."
  },
  "ui.conexao.falhou": {
    "en": "❌ Could not reconnect. Reload the page and use \"Reconnect to the last game\".",
    "pt": "❌ Não foi possível reconectar. Recarregue a página e use \"Reconectar à última partida\"."
  },
  "ui.conexao.fechamento_bloqueado": {
    "en": "Your browser blocked the window from closing. You already left the match and are back at the main menu.",
    "pt": "Seu navegador bloqueou o fechamento. Você já saiu da partida e voltou ao menu inicial."
  },
  "ui.conexao.reconectando": {
    "en": "🔌 Connection lost — reconnecting ({n}/{max})...",
    "pt": "🔌 Conexão perdida — reconectando ({n}/{max})..."
  },
  "ui.conexao.reconectar_sala": {
    "en": "🔌 Reconnect to room {codigo} as {nome}",
    "pt": "🔌 Reconectar à sala {codigo} como {nome}"
  },
  "ui.conexao.sem_servidor": {
    "en": "No connection to the server.",
    "pt": "Sem conexão com o servidor."
  },
  "ui.conexao.sem_servidor_reinicie": {
    "en": "❌ No connection to the server. Restart iniciar.bat.",
    "pt": "❌ Sem conexão com o servidor. Reinicie o iniciar.bat."
  },
  "ui.conexao.servidor_nao_encontrado": {
    "en": "❌ Server not found. Run iniciar.bat first!",
    "pt": "❌ Servidor não encontrado. Execute iniciar.bat primeiro!"
  },
  "ui.config.sair_do_jogo": {
    "en": "⏻ Quit the game",
    "pt": "⏻ Sair do jogo"
  },
  "ui.config.voltar_menu_inicial": {
    "en": "⌂ Back to the main menu",
    "pt": "⌂ Voltar ao menu inicial"
  },
  "ui.connect.hint_host": {
    "en": "⚙️ <b style=\"color:#6fc96f;\">How to play:</b> Double-click <code style=\"background:#1a2a1a;padding:1px 5px;border-radius:3px;color:#a0e0a0;\">iniciar.bat</code> to start the server and open the game automatically.",
    "pt": "⚙️ <b style=\"color:#6fc96f;\">Como jogar:</b> Clique duas vezes em <code style=\"background:#1a2a1a;padding:1px 5px;border-radius:3px;color:#a0e0a0;\">iniciar.bat</code> para iniciar o servidor e abrir o jogo automaticamente."
  },
  "ui.conta.criar_agora": {
    "en": "That account does not exist. Create it now with this nickname and password?",
    "pt": "Conta não existe. Criar agora com esse apelido e senha?"
  },
  "ui.conta.escolha_apelido": {
    "en": "Choose a nickname.",
    "pt": "Escolha um apelido."
  },
  "ui.conta.falha_no_login": {
    "en": "Login failed.",
    "pt": "Falha no login."
  },
  "ui.conta.senha_curta": {
    "en": "The password must be at least 8 characters.",
    "pt": "A senha precisa ter pelo menos 8 caracteres."
  },
  "ui.conta.salvamento_local_erro": {
    "pt": "Não foi possível atualizar o salvamento local deste navegador. Mantenha o arquivo de backup original.",
    "en": "Could not update this browser's local save. Keep the original backup file."
  },
  "ui.conta.importar_backup": {
    "en": "Import local backup into this browser",
    "pt": "Importar backup local neste navegador"
  },
  "ui.conta.backup_importado": {
    "en": "Backup imported: {accounts} accounts and {documents} documents. They stay in this browser.",
    "pt": "Backup importado: {accounts} contas e {documents} documentos. Os dados ficam neste navegador."
  },
  "ui.conta.backup_erro": {
    "en": "Could not import this backup. Choose the original .json.gz backup file.",
    "pt": "Não foi possível importar. Selecione o arquivo de backup .json.gz original."
  },
  "ui.conta.backup_senha": {
    "en": "The account or password does not match this backup.",
    "pt": "O apelido ou a senha não corresponde a este backup."
  },
  "ui.conta.backup_no_account": {
    "en": "This backup does not contain that account.",
    "pt": "Este backup não contém essa conta."
  },
  "ui.conta.backup_nao_suportado": {
    "en": "This browser cannot read compressed backups. Use a current version of Edge, Chrome, or Firefox.",
    "pt": "Este navegador não lê backups compactados. Use uma versão atual do Edge, Chrome ou Firefox."
  },
  "ui.dano_tipo.fogo": {
    "en": "fire",
    "pt": "fogo"
  },
  "ui.decor.ativar_mecanismo": {
    "en": "⚙ Activate mechanism",
    "pt": "⚙ Ativar mecanismo"
  },
  "ui.decor.carta": {
    "en": "Letter",
    "pt": "Carta"
  },
  "ui.decor.objeto": {
    "en": "📦 Object",
    "pt": "📦 Objeto"
  },
  "ui.decor.objeto_chave": {
    "en": "⚙ Key object",
    "pt": "⚙ Objeto-chave"
  },
  "ui.diag.arquivo_nao_carregou": {
    "en": "file did not load (404 or network)",
    "pt": "arquivo não carregou (404 ou rede)"
  },
  "ui.diag.cliente_antigo": {
    "en": "OLD client cached — reload with Ctrl+Shift+R.",
    "pt": "Cliente ANTIGO em cache — recarregue com Ctrl+Shift+R."
  },
  "ui.diag.conexao_falhou": {
    "en": "connection failed (is the server up?)",
    "pt": "conexão falhou (o servidor está no ar?)"
  },
  "ui.diag.copiar": {
    "en": "Copy report",
    "pt": "Copiar relatório"
  },
  "ui.diag.painel_titulo": {
    "en": "🔎 3D art diagnostics",
    "pt": "🔎 Diagnóstico de arte 3D"
  },
  "ui.diag.relatorio_copiado": {
    "en": "Report copied.",
    "pt": "Relatório copiado."
  },
  "ui.diag.titulo": {
    "en": "3D ART DIAGNOSTICS — {data}",
    "pt": "DIAGNÓSTICO DE ARTE 3D — {data}"
  },
  "ui.dificuldade.dificil": {
    "en": "Hard",
    "pt": "Difícil"
  },
  "ui.dificuldade.equilibrada": {
    "en": "Balanced",
    "pt": "Equilibrada"
  },
  "ui.dificuldade.facil": {
    "en": "Easy",
    "pt": "Fácil"
  },
  "ui.dificuldade.mortal": {
    "en": "Deadly",
    "pt": "Mortal"
  },
  "ui.elemental.agem_apos": {
    "en": "They act after Lewis — end the turn to open the control window and move/attack with each elemental.",
    "pt": "Agem após Lewis — encerre o turno para abrir a janela de controle e mover/atacar com cada elemental."
  },
  "ui.elemental.auto_comandar": {
    "en": "⚔️ AUTO-COMMAND ALL ELEMENTALS",
    "pt": "⚔️ AUTO-COMANDAR TODOS OS ELEMENTAIS"
  },
  "ui.elemental.conjurado": {
    "en": "🌪️ Elemental summoned! End the turn to control it.",
    "pt": "🌪️ Elemental conjurado! Encerre o turno para controlá-lo."
  },
  "ui.elemental.qual_dispensar": {
    "en": "Which elemental should leave?",
    "pt": "Qual elemental dispensar?"
  },
  "ui.elemental.conjurados_titulo": {
    "en": "🌪️ SUMMONED ELEMENTALS",
    "pt": "🌪️ ELEMENTAIS CONJURADOS"
  },
  "ui.elemental.conjurar": {
    "en": "🌪️ CONJURE",
    "pt": "🌪️ CONJURAR"
  },
  "ui.elemental.desc.eletrico": {
    "en": "Its attack hits everyone in a straight 3-square line.",
    "pt": "Seu ataque atinge todos numa linha reta de 3 quadrados."
  },
  "ui.elemental.desc.fogo": {
    "en": "On detonating, deals 6d6 fire damage in an area (hits allies too).",
    "pt": "Ao detonar, causa 6d6 de fogo em área (atinge aliados também)."
  },
  "ui.elemental.desc.gelo": {
    "en": "Takes -2 physical damage, but +2 fire damage.",
    "pt": "Recebe -2 de dano físico, porém +2 de dano de fogo."
  },
  "ui.elemental.desc.pedra": {
    "en": "Halves all physical damage it takes.",
    "pt": "Reduz à metade todo o dano físico que recebe."
  },
  "ui.elemental.elemental_de_agua_hp42_1d10": {
    "en": "Water Elemental · HP42 · 1d10",
    "pt": "Elemental de Água · HP42 · 1d10"
  },
  "ui.elemental.elemental_de_ar_hp32_1d8_alcance_2": {
    "en": "Air Elemental · HP32 · 1d8 · range 2",
    "pt": "Elemental de Ar · HP32 · 1d8 · alcance 2"
  },
  "ui.elemental.elemental_de_fogo_hp32_1d10_3": {
    "en": "Fire Elemental · HP32 · 1d10+3",
    "pt": "Elemental de Fogo · HP32 · 1d10+3"
  },
  "ui.elemental.elemental_de_gelo_hp36_1d10": {
    "en": "Ice Elemental · HP36 · 1d10",
    "pt": "Elemental de Gelo · HP36 · 1d10"
  },
  "ui.elemental.elemental_de_pedra_hp44_1d12": {
    "en": "Stone Elemental · HP44 · 1d12",
    "pt": "Elemental de Pedra · HP44 · 1d12"
  },
  "ui.elemental.elemental_eletrico_hp32_1d10_alcance_4": {
    "en": "Lightning Elemental · HP32 · 1d10 · range 4",
    "pt": "Elemental Elétrico · HP32 · 1d10 · alcance 4"
  },
  "ui.elemental.label.eletrico": {
    "en": "Line Discharge",
    "pt": "Descarga em Linha"
  },
  "ui.elemental.label.fogo": {
    "en": "Fiery Blast",
    "pt": "Explosão Ígnea"
  },
  "ui.elemental.label.gelo": {
    "en": "Glacial Body",
    "pt": "Corpo Glacial"
  },
  "ui.elemental.label.padrao": {
    "en": "Elemental",
    "pt": "Elemental"
  },
  "ui.elemental.label.pedra": {
    "en": "Stone Skin",
    "pt": "Pele de Pedra"
  },
  "ui.elemental.tipo.eletrico": {
    "en": "Lightning",
    "pt": "Elétrico"
  },
  "ui.elemental.tipo.fogo": {
    "en": "Fire",
    "pt": "Fogo"
  },
  "ui.elemental.tipo.gelo": {
    "en": "Ice",
    "pt": "Gelo"
  },
  "ui.elemental.tipo.pedra": {
    "en": "Stone",
    "pt": "Pedra"
  },
  "ui.ficha.acerto_dano": {
    "en": "🎯 Hit <b>+{acerto}</b> &nbsp;·&nbsp; 🎲 Damage <b>{dano}</b>",
    "pt": "🎯 Acerto <b>+{acerto}</b> &nbsp;·&nbsp; 🎲 Dano <b>{dano}</b>"
  },
  "ui.ficha.altura_linha": {
    "en": "↕ Height {de} → {para} · Δ{delta} = {custo}sq · {alcance} ({situacao})",
    "pt": "↕ Altura {de} → {para} · Δ{delta} = {custo}q · {alcance} ({situacao})"
  },
  "ui.ficha.alturas_diferentes": {
    "en": "different heights",
    "pt": "alturas diferentes"
  },
  "ui.ficha.ataque": {
    "en": "Attack",
    "pt": "Ataque"
  },
  "ui.ficha.atributos": {
    "en": "📊 ATTRIBUTES",
    "pt": "📊 ATRIBUTOS"
  },
  "ui.bestiario.marco": {
    "en": "📖 Bestiary updated: {n} confirmed kills. New creature knowledge unlocked.",
    "pt": "📖 Bestiário atualizado: {n} abates confirmados. Novos conhecimentos sobre a criatura foram liberados."
  },
  "ui.bestiario.nivel_1": {
    "en": "Observed",
    "pt": "Observado"
  },
  "ui.bestiario.nivel_2": {
    "en": "Studied",
    "pt": "Estudado"
  },
  "ui.bestiario.nivel_3": {
    "en": "Cataloged",
    "pt": "Catalogado"
  },
  "ui.bestiario.resistencias": {
    "en": "Resistances: {lista}",
    "pt": "Resistências: {lista}"
  },
  "ui.bestiario.reducao": {
    "en": "Damage reduction: {n}",
    "pt": "Redução de dano: {n}"
  },
  "ui.bestiario.armas_comuns": {
    "en": "common weapons",
    "pt": "armas comuns"
  },
  "ui.bestiario.vulnerabilidades": {
    "en": "Vulnerabilities: {lista}",
    "pt": "Vulnerabilidades: {lista}"
  },
  "ui.ficha.c_ficha_h_habilidades_m_magias": {
    "en": "C sheet · H abilities · M spells",
    "pt": "C ficha · H habilidades · M magias"
  },
  "ui.ficha.chefe": {
    "en": "Boss",
    "pt": "Chefe"
  },
  "ui.ficha.chefe_2": {
    "en": "👑 Boss",
    "pt": "👑 Chefe"
  },
  "ui.ficha.compre_tecnicas": {
    "en": "Buy techniques at the Heroes' Guild.",
    "pt": "Compre técnicas na Guilda dos Heróis."
  },
  "ui.ficha.comum": {
    "en": "Common",
    "pt": "Comum"
  },
  "ui.ficha.conhecimento_das_lendas": {
    "en": "📖 LORE OF LEGENDS",
    "pt": "📖 CONHECIMENTO DAS LENDAS"
  },
  "ui.ficha.corpo_a_corpo": {
    "en": "melee",
    "pt": "corpo a corpo"
  },
  "ui.ficha.doenca": {
    "en": "{tipo} disease",
    "pt": "Doença {tipo}"
  },
  "ui.ficha.experiencia": {
    "en": "EXPERIENCE",
    "pt": "EXPERIÊNCIA"
  },
  "ui.ficha.fechar": {
    "en": "✕ CLOSE",
    "pt": "✕ FECHAR"
  },
  "ui.ficha.fechar_2": {
    "en": "CLOSE",
    "pt": "FECHAR"
  },
  "ui.ficha.fome": {
    "en": "HUNGER",
    "pt": "FOME"
  },
  "ui.ficha.fora_do_alcance": {
    "en": "out of range",
    "pt": "fora do alcance"
  },
  "ui.ficha.habilidade_classe": {
    "en": "⚗️ CLASS ABILITY",
    "pt": "⚗️ HABILIDADE DE CLASSE"
  },
  "ui.ficha.habilidade_classe_curta": {
    "en": "CLASS ABILITY",
    "pt": "HABILIDADE DE CLASSE"
  },
  "ui.ficha.hostil_a_monstros": {
    "en": "Hostile to all monsters",
    "pt": "Hostil a todos os monstros"
  },
  "ui.ficha.habilidades_botao": {
    "en": "Abilities (H)",
    "pt": "Habilidades (H)"
  },
  "ui.ficha.imune_a_lista": {
    "en": "Immune: {lista}",
    "pt": "Imune: {lista}"
  },
  "ui.ficha.iniciativa": {
    "en": "INITIATIVE",
    "pt": "INICIATIVA"
  },
  "ui.ficha.linha_bloqueada": {
    "en": "line blocked",
    "pt": "linha bloqueada"
  },
  "ui.ficha.magias": {
    "en": "💀 SPELLS",
    "pt": "💀 MAGIAS"
  },
  "ui.ficha.magias_title": {
    "en": "Spells",
    "pt": "Magias"
  },
  "ui.ficha.mapa_de_cr_mestre": {
    "en": "CR Map (master)",
    "pt": "Mapa de CR (mestre)"
  },
  "ui.ficha.mesma_altura": {
    "en": "same height",
    "pt": "mesma altura"
  },
  "ui.ficha.modificadores_males": {
    "en": "TEMPORARY MODIFIERS — AFFLICTIONS",
    "pt": "MODIFICADORES TEMPORÁRIOS — MALES"
  },
  "ui.ficha.morto_vivo": {
    "en": "💀 Undead",
    "pt": "💀 Morto-vivo"
  },
  "ui.ficha.nenhuma": {
    "en": "None",
    "pt": "Nenhuma"
  },
  "ui.ficha.nenhuma_tecnica": {
    "en": "— no technique —",
    "pt": "— nenhuma técnica —"
  },
  "ui.ficha.nivel": {
    "en": "LEVEL",
    "pt": "NÍVEL"
  },
  "ui.ficha.nivel_caixa": {
    "en": "LEVEL {n}",
    "pt": "NÍVEL {n}"
  },
  "ui.ficha.percepcao": {
    "en": "PERCEPTION",
    "pt": "PERCEPÇÃO"
  },
  "ui.ficha.pontos_de_vida": {
    "en": "HIT POINTS",
    "pt": "PONTOS DE VIDA"
  },
  "ui.ficha.protecao": {
    "en": "Protection:",
    "pt": "Proteção:"
  },
  "ui.ficha.provocado_turnos": {
    "en": "😤 Provoked ({n}t)",
    "pt": "😤 Provocado ({n}t)"
  },
  "ui.ficha.raio_visao": {
    "en": "VISION RADIUS",
    "pt": "RAIO DE VISÃO"
  },
  "ui.ficha.sede": {
    "en": "THIRST",
    "pt": "SEDE"
  },
  "ui.ficha.selecione_um_monstro_primeiro": {
    "en": "Select a monster first.",
    "pt": "Selecione um monstro primeiro."
  },
  "ui.ficha.so_leitura": {
    "en": "read only",
    "pt": "só leitura"
  },
  "ui.ficha.status_botao": {
    "en": "📊 Status (S)",
    "pt": "📊 Status (S)"
  },
  "ui.ficha.tecnica_guilda": {
    "en": "⚔️ Guild Technique",
    "pt": "⚔️ Técnica da Guilda"
  },
  "ui.ficha.ver_inventario": {
    "en": "View inventory",
    "pt": "Ver inventário"
  },
  "ui.ficha.ver_magias": {
    "en": "View spells (M)",
    "pt": "Ver magias (M)"
  },
  "ui.ficha.von": {
    "en": "Will",
    "pt": "Von"
  },
  "ui.fim.derrota_msg": {
    "en": "Darkness won... this time.",
    "pt": "A escuridão venceu... desta vez."
  },
  "ui.fim.derrota_titulo": {
    "en": "💀 DEFEAT 💀",
    "pt": "💀 DERROTA 💀"
  },
  "ui.fim.jogar_novamente": {
    "en": "Play Again",
    "pt": "Jogar Novamente"
  },
  "ui.fim.vitoria_msg": {
    "en": "The adventurers saved the realm!",
    "pt": "Os aventureiros salvaram o reino!"
  },
  "ui.fim.vitoria_titulo": {
    "en": "⚔ VICTORY! ⚔",
    "pt": "⚔ VITÓRIA! ⚔"
  },
  "ui.fogo.acao_indisponivel": {
    "en": "The action is not available right now.",
    "pt": "A ação não está disponível no momento."
  },
  "ui.fogo.agua_disponivel": {
    "en": "Water is available and puts out these flames without spending the action.",
    "pt": "Há água disponível e ela apaga estas chamas sem gastar a ação."
  },
  "ui.fogo.agua_fogo_grego": {
    "en": "Greek Fire cannot be put out with water.",
    "pt": "Fogo Grego não pode ser apagado com água."
  },
  "ui.fogo.gastar_acao": {
    "en": "🔥 Spend your action to put out the fire",
    "pt": "🔥 Gastar sua ação para apagar o fogo"
  },
  "ui.fogo.nao_apagar": {
    "en": "Do not put it out",
    "pt": "Não apagar (sofrer o dano)"
  },
  "ui.fogo.prompt_texto": {
    "en": "The flames will cause residual damage. Choose how to put them out ({n} round(s) remaining):",
    "pt": "As chamas causarão dano residual. Escolha como apagá-las ({n} rodada(s) restantes):"
  },
  "ui.fogo.prompt_titulo": {
    "en": "🔥 You are on fire",
    "pt": "🔥 Você está em chamas"
  },
  "ui.fogo.sem_agua": {
    "en": "No water bottle or canteen is available.",
    "pt": "Você não possui garrafa ou cantil de água."
  },
  "ui.fogo.usar_agua": {
    "en": "💧 Use a water bottle/canteen (free)",
    "pt": "💧 Usar garrafa/cantil de água (grátis)"
  },
  "ui.fora.banner": {
    "en": "🏙️ You left the dungeon — {estado}",
    "pt": "🏙️ Você deixou a masmorra — {estado}"
  },
  "ui.fora.comprando": {
    "en": "shop as long as you like; the wait starts when you head back",
    "pt": "compre à vontade; a espera começa quando você voltar"
  },
  "ui.fora.chega_em": {
    "en": "heading back, arriving in <b>{n}</b> round(s)",
    "pt": "a caminho, chega em <b>{n}</b> rodada(s)"
  },
  "ui.fora.confirmar_volta": {
    "en": "Head back to the dungeon now?\nThe return wait starts and you can no longer shop on this trip.",
    "pt": "Voltar à masmorra agora?\nA espera da volta começa e você não poderá mais comprar nesta visita."
  },
  "ui.fora.voltar_masmorra": {
    "en": "⛓️ Back to the dungeon",
    "pt": "⛓️ Voltar à masmorra"
  },
  "ui.geral.cancelar": {
    "en": "Cancel",
    "pt": "Cancelar"
  },
  "ui.geral.cancelar_caixa": {
    "en": "CANCEL",
    "pt": "CANCELAR"
  },
  "ui.geral.confirmar": {
    "en": "✓ CONFIRM",
    "pt": "✓ CONFIRMAR"
  },
  "ui.geral.fechar": {
    "en": "Close",
    "pt": "Fechar"
  },
  "ui.geral.pronto": {
    "en": "✓ Ready",
    "pt": "✓ Pronto"
  },
  "ui.geral.quad": {
    "en": "sq.",
    "pt": "quad."
  },
  "ui.guerreiro_luz.ataque": {
    "en": "Attack",
    "pt": "Ataque"
  },
  "ui.guerreiro_luz.ca": {
    "en": "AC",
    "pt": "CA"
  },
  "ui.guerreiro_luz.dano": {
    "en": "Damage",
    "pt": "Dano"
  },
  "ui.guerreiro_luz.visao": {
    "en": "Sight",
    "pt": "Visão"
  },
  "ui.guilda.aba_arvore": {
    "pt": "Minha árvore",
    "en": "My tree"
  },
  "ui.guilda.aba_gerais": {
    "pt": "Gerais",
    "en": "General"
  },
  "ui.guilda.aba_lendas": {
    "pt": "Lendas",
    "en": "Legends"
  },
  "ui.guilda.aba_formulas": {
    "pt": "Fórmulas",
    "en": "Formulas"
  },
  "ui.arvore.col.canalizacao": {
    "en": "Channeling",
    "pt": "Canalização"
  },
  "ui.arvore.col.percepcao": {
    "en": "Perception",
    "pt": "Percepção"
  },
  "ui.arvore.col.arremesso": {
    "en": "Throwing",
    "pt": "Arremesso"
  },
  "ui.arvore.col.atirador": {
    "en": "Shooting",
    "pt": "Atirador"
  },
  "ui.arvore.col.movimento": {
    "en": "Movement",
    "pt": "Movimento"
  },
  "ui.arvore.col.mobilidade": {
    "en": "Mobility",
    "pt": "Mobilidade"
  },
  "ui.arvore.col.defesa": {
    "en": "Defense",
    "pt": "Defesa"
  },
  "ui.arvore.col.aliados": {
    "en": "Allies",
    "pt": "Aliados"
  },
  "ui.arvore.col.tatica": {
    "en": "Tactics",
    "pt": "Tática"
  },
  "ui.arvore.col.mente": {
    "en": "Resilience",
    "pt": "Resistência"
  },
  "ui.arvore.col.sobrevivencia": {
    "en": "Survival",
    "pt": "Sobrevivência"
  },
  "ui.arvore.col.golpe_tecnica": {
    "en": "Strike",
    "pt": "Golpe"
  },
  "ui.arvore.col.giro": {
    "en": "Whirlwind",
    "pt": "Giro"
  },
  "ui.arvore.col.grito_guerra": {
    "en": "War Cry",
    "pt": "Grito de Guerra"
  },
  "ui.arvore.col.grito_vanguarda": {
    "en": "Vanguard Cry",
    "pt": "Grito de Vanguarda"
  },
  "ui.arvore.col.grito_furia": {
    "en": "Fury Cry",
    "pt": "Grito de Fúria"
  },
  "ui.arvore.avulsas": {
    "en": "No requirement",
    "pt": "Sem requisito"
  },
  "ui.arvore.inicial": {
    "pt": "Inicial",
    "en": "Starting"
  },
  "ui.arvore.dica": {
    "pt": "Toque numa habilidade para ver o que ela faz, o que exige e comprar. Dourado: comprada. Verde: disponível. Tracejado: falta um requisito.",
    "en": "Tap a skill to see what it does, what it requires, and to buy it. Gold: owned. Green: available. Dashed: a requirement is missing."
  },
  "ui.arvore.resumo": {
    "pt": "{tem} de {total} compradas · árvore completa: {ouro} 💰",
    "en": "{tem} of {total} bought · full tree: {ouro} 💰"
  },
  "ui.arvore.exige": {
    "pt": "Exige:",
    "en": "Requires:"
  },
  "ui.arvore.abre": {
    "pt": "Abre:",
    "en": "Unlocks:"
  },
  "ui.arvore.caminho": {
    "pt": "Caminho até aqui: {ouro} 💰",
    "en": "Path to get here: {ouro} 💰"
  },
  "ui.arvore.col.folego": {
    "pt": "Fôlego",
    "en": "Second Wind"
  },
  "ui.arvore.col.alcateia": {
    "pt": "Alcateia",
    "en": "Pack"
  },
  "ui.arvore.col.combate": {
    "pt": "Combate",
    "en": "Combat"
  },
  "ui.arvore.col.mira": {
    "pt": "Mira Certeira",
    "en": "Sure Aim"
  },
  "ui.arvore.col.golpe": {
    "pt": "Golpe Devastador",
    "en": "Devastating Blow"
  },
  "ui.arvore.col.furia": {
    "pt": "Fúria Berserker",
    "en": "Berserker Fury"
  },
  "ui.arvore.col.calor": {
    "pt": "Calor da Batalha",
    "en": "Heat of Battle"
  },
  "ui.arvore.col.sede": {
    "pt": "Sede de Batalha",
    "en": "Battle Thirst"
  },
  "ui.arvore.col.triunfo": {
    "pt": "Triunfo",
    "en": "Triumph"
  },
  "ui.arvore.col.tecelagem": {
    "pt": "Tecelagem",
    "en": "Weaving"
  },
  "ui.arvore.col.fortalecer": {
    "pt": "Fortalecer",
    "en": "Empower"
  },
  "ui.arvore.col.aprimorar": {
    "pt": "Aprimorar",
    "en": "Heighten"
  },
  "ui.arvore.col.estender": {
    "pt": "Estender",
    "en": "Extend"
  },
  "ui.arvore.col.banquete": {
    "pt": "Banquete",
    "en": "Feast"
  },
  "ui.arvore.col.pacto": {
    "pt": "Pacto Austero",
    "en": "Austere Pact"
  },
  "ui.arvore.col.reviver": {
    "pt": "Reviver os Mortos",
    "en": "Raise the Dead"
  },
  "ui.arvore.col.legiao": {
    "pt": "Legião Sombria",
    "en": "Dark Legion"
  },
  "ui.arvore.col.dominio": {
    "pt": "Domínio da Morte",
    "en": "Mastery of Death"
  },
  "ui.arvore.col.comandante": {
    "pt": "Comandante",
    "en": "Commander"
  },
  "ui.arvore.col.cura": {
    "pt": "Cura",
    "en": "Heal"
  },
  "ui.arvore.col.massa": {
    "pt": "Cura em Massa",
    "en": "Mass Heal"
  },
  "ui.arvore.col.aura": {
    "pt": "Aura Sagrada",
    "en": "Holy Aura"
  },
  "ui.arvore.col.purificacao": {
    "pt": "Purificação",
    "en": "Purification"
  },
  "ui.arvore.col.ressurreicao": {
    "pt": "Ressurreição",
    "en": "Resurrection"
  },
  "ui.arvore.col.elementais": {
    "pt": "Elementais",
    "en": "Elementals"
  },
  "ui.arvore.col.imposicao": {
    "pt": "Imposição das Mãos",
    "en": "Lay on Hands"
  },
  "ui.arvore.col.bravura": {
    "pt": "Bravura",
    "en": "Bravery"
  },
  "ui.arvore.col.golpe_sagrado": {
    "pt": "Golpe Sagrado",
    "en": "Holy Strike"
  },
  "ui.arvore.col.juizo": {
    "pt": "Juízo Solar",
    "en": "Solar Judgment"
  },
  "ui.arvore.col.luz": {
    "pt": "Guerreiro da Luz",
    "en": "Warrior of Light"
  },
  "ui.arvore.col.partilha": {
    "pt": "Luz Compartilhada",
    "en": "Shared Light"
  },
  "ui.arvore.col.protetor": {
    "pt": "Protetor",
    "en": "Protector"
  },
  "ui.arvore.col.juramento": {
    "pt": "Juramento",
    "en": "Oath"
  },
  "ui.arvore.col.regeneracao": {
    "pt": "Regeneração",
    "en": "Regeneration"
  },
  "ui.arvore.col.devocao": {
    "pt": "Devoção",
    "en": "Devotion"
  },
  "ui.arvore.col.furtivo": {
    "pt": "Ataque Furtivo",
    "en": "Sneak Attack"
  },
  "ui.arvore.col.veneno": {
    "pt": "Veneno Rápido",
    "en": "Quick Poison"
  },
  "ui.arvore.col.embusteiro": {
    "pt": "Embusteiro",
    "en": "Trickster"
  },
  "ui.arvore.col.esconder": {
    "pt": "Esconder nas Sombras",
    "en": "Hide in Shadows"
  },
  "ui.arvore.col.sumico": {
    "pt": "Golpe e Sumiço",
    "en": "Strike and Vanish"
  },
  "ui.arvore.col.desarme": {
    "pt": "Desarme",
    "en": "Disarm"
  },
  "ui.arvore.col.armador": {
    "pt": "Armador Ágil",
    "en": "Nimble Trapper"
  },
  "ui.arvore.col.presa": {
    "pt": "Presa Marcada",
    "en": "Marked Prey"
  },
  "ui.arvore.col.cancao_acerto": {
    "pt": "Canção: Acerto",
    "en": "Song: Accuracy"
  },
  "ui.arvore.col.cancao_dano": {
    "pt": "Canção: Dano",
    "en": "Song: Damage"
  },
  "ui.arvore.col.cancao_ca": {
    "pt": "Canção: Armadura",
    "en": "Song: Armor"
  },
  "ui.arvore.col.cancao_movimento": {
    "pt": "Canção: Movimento",
    "en": "Song: Movement"
  },
  "ui.arvore.col.cancao_resistencia": {
    "pt": "Canção: Resistência",
    "en": "Song: Resistance"
  },
  "ui.arvore.col.suprema": {
    "pt": "Canção Suprema",
    "en": "Supreme Song"
  },
  "ui.arvore.col.verso": {
    "pt": "Verso Ferino",
    "en": "Cutting Verse"
  },
  "ui.arvore.col.provocacao": {
    "pt": "Provocação",
    "en": "Taunt"
  },
  "ui.arvore.col.coro": {
    "pt": "Coro do Escárnio",
    "en": "Chorus of Scorn"
  },
  "ui.arvore.col.lendas_supremas": {
    "pt": "Lendas",
    "en": "Legends"
  },
  "ui.habilidade.aba_usar": {
    "pt": "Usar",
    "en": "Use"
  },
  "ui.habilidade.aba_arvore": {
    "pt": "Árvore",
    "en": "Tree"
  },
  "ui.habilidade.nao_equipada": {
    "pt": "não equipada",
    "en": "not equipped"
  },
  "ui.habilidade.ver_detalhes": {
    "pt": "Ver detalhes",
    "en": "Show details"
  },
  "ui.habilidade.dica_detalhe": {
    "pt": "Passe o mouse (ou toque em ⓘ) para ler o que a habilidade faz. Borda verde: dá para usar agora.",
    "en": "Hover (or tap ⓘ) to read what a skill does. Green border: usable now."
  },
  "ui.habilidade.sec_espacos": {
    "pt": "ESPAÇOS DE TÉCNICA",
    "en": "TECHNIQUE SLOTS"
  },
  "ui.habilidade.espaco_vazio": {
    "pt": "vazio",
    "en": "empty"
  },
  "ui.habilidade.espaco_trancado": {
    "pt": "nível {nivel}",
    "en": "level {nivel}"
  },
  "ui.habilidade.retirar": {
    "pt": "Retirar do espaço",
    "en": "Remove from slot"
  },
  "ui.habilidade.dica_espacos": {
    "pt": "Clique numa técnica para encaixar, ou arraste-a até um espaço. O ✕ retira.",
    "en": "Click a technique to slot it, or drag it onto a slot. ✕ removes it."
  },
  "ui.habilidade.espacos_em_combate": {
    "pt": "As técnicas só podem ser trocadas fora de combate.",
    "en": "Techniques can only be swapped out of combat."
  },
  "ui.habilidade.espacos_cheios": {
    "pt": "Espaços cheios: retire uma técnica ou arraste por cima de um espaço.",
    "en": "All slots are full: remove a technique or drag onto a slot."
  },
  "ui.ficha.trocar_tecnicas_no_h": {
    "pt": "Para trocar, abra o menu de habilidades (H).",
    "en": "To swap, open the abilities menu (H)."
  },
  "ui.arvore.exclusivas": {
    "pt": "Técnicas exclusivas",
    "en": "Exclusive techniques"
  },
  "ui.arvore.ocupa_espaco": {
    "pt": "ocupa um espaço de técnica",
    "en": "uses a technique slot"
  },
  "ui.guilda.comprar_preco": {
    "en": "Buy 🪙{preco}",
    "pt": "Comprar 🪙{preco}"
  },
  "ui.guilda.exclusiva_badge": {
    "en": "★ Mage/Cleric only",
    "pt": "★ Exclusiva Mago/Clérigo"
  },
  "ui.guilda.indisponivel": {
    "en": "Guild unavailable right now.",
    "pt": "Guilda indisponível agora."
  },
  "ui.guilda.possuido": {
    "en": "Owned ✓",
    "pt": "Possuído ✓"
  },
  "ui.guilda.recarga_zero": {
    "en": "No Recharge (always active)",
    "pt": "Sem Recarga (sempre ativas)"
  },
  "ui.guilda.recarga_media": {
    "en": "Medium Recharge (5 rounds)",
    "pt": "Recarga Média (5 rodadas)"
  },
  "ui.guilda.recarga_n_rodadas": {
    "en": "Cooldown {n} rounds",
    "pt": "Recarga {n} rodadas"
  },
  "ui.guilda.requer": {
    "en": "🔒 Requires {nome}",
    "pt": "🔒 Requer {nome}"
  },
  "ui.guilda.requer_nivel": {
    "en": "🔒 Requires level {nivel}",
    "pt": "🔒 Requer nível {nivel}"
  },
  "ui.guilda.subtitulo": {
    "en": "Improve your class permanently. Gold:",
    "pt": "Aprimore sua classe permanentemente. Ouro:"
  },
  "ui.guilda.tecnicas": {
    "en": "⚔️ Guild Techniques",
    "pt": "⚔️ Técnicas da Guilda"
  },
  "ui.guilda.tecnicas_caixa": {
    "en": "GUILD TECHNIQUES",
    "pt": "TÉCNICAS DA GUILDA"
  },
  "ui.guilda.titulo": {
    "en": "⚔ Heroes' Guild",
    "pt": "⚔ Guilda dos Heróis"
  },
  "ui.habilidade.alcance_cajado": {
    "en": "📐 <strong style=\"color:#c8a951\">Extended Reach:</strong> Hits 2 adjacent squares in front and 1 adjacent diagonal square. Requires two hands — incompatible with a shield.",
    "pt": "📐 <strong style=\"color:#c8a951\">Alcance Estendido:</strong> Atinge 2 casas adjacentes à frente e 1 casa diagonal adjacente. Requer duas mãos — incompatível com escudo."
  },
  "ui.habilidade.alcance_chicote": {
    "en": "🔄 <strong style=\"color:#c8a951\">Extended Reach:</strong> Hits 2 adjacent squares and 1 adjacent diagonal square without having to move to the target.",
    "pt": "🔄 <strong style=\"color:#c8a951\">Alcance Estendido:</strong> Atinge 2 quadrados adjacentes e 1 quadrado diagonal adjacente sem precisar se mover até o alvo."
  },
  "ui.habilidade.alcance_lanca": {
    "en": "🔱 <strong style=\"color:#c8a951\">Extended Reach:</strong> Hits up to 2 orthogonal squares ahead or 1 adjacent diagonal square. It does not require two hands.",
    "pt": "🔱 <strong style=\"color:#c8a951\">Alcance Estendido:</strong> Atinge até 2 casas ortogonais à frente ou 1 casa diagonal adjacente. Não requer duas mãos."
  },
  "ui.habilidade.armazenamento_magia": {
    "en": "✨ <strong style=\"color:#cc44ff\">Spell Storage:</strong> Holds {p1} spell(s) for the campaign. Using a stored spell = bonus action (-1 hunger -1 thirst). It does not consume the character's spell slot. Recharge in town.",
    "pt": "✨ <strong style=\"color:#cc44ff\">Armazenamento de Magia:</strong> Guarda {p1} magia(s) durante a campanha. Usar uma magia armazenada = ação bônus (-1 fome -1 sede). Não consome slot de magia do personagem. Recarregue na cidade."
  },
  "ui.habilidade.arremesso": {
    "en": "🎯 <strong style=\"color:#c8a951\">Throw:</strong> Can be thrown {p1} squares in any direction, diagonals included. Uses Dexterity for the attack and damage. A 1 on the d20 = the weapon is destroyed permanently.",
    "pt": "🎯 <strong style=\"color:#c8a951\">Arremesso:</strong> Pode ser arremessada {p1} quadrados em qualquer direção incluindo diagonais. Usa Destreza para acerto e dano. Resultado 1 no d20 = arma destruída permanentemente."
  },
  "ui.habilidade.arremesso_lanca": {
    "en": "<div style=\"color:#c8b89a; font-size:10px; line-height:1.6; margin-bottom:6px;\">\n        🏹 <strong style=\"color:#44cc44\">Throw:</strong>\n        Can be thrown up to 4 squares in a straight line, diagonals included. Uses\n        Strength for the attack and damage (1d6 + STR). A 1 on the d20 = the spear is\n        destroyed permanently.\n      </div>\n      <div style=\"color:#c8b89a; font-size:10px; line-height:1.6; margin-bottom:6px;\">\n        ↔️ <strong style=\"color:#c8a951\">Side Reach:</strong>\n        In melee it hits all 8 adjacent squares. Compatible with a shield.\n      </div>\n      <div style=\"color:#c8b89a; font-size:10px; line-height:1.6;\">\n        ⚠️ <strong style=\"color:#ff4136\">Warning:</strong>\n        After the throw the weapon slot is empty. Equip another weapon from your\n        inventory (free action, no cost).\n      </div>",
    "pt": "\n      <div style=\"color:#c8b89a; font-size:10px; line-height:1.6; margin-bottom:6px;\">\n        🏹 <strong style=\"color:#44cc44\">Arremesso:</strong>\n        Pode ser arremessada até 4 quadrados em linha\n        reta incluindo diagonais. Usa Força para acerto\n        e dano (1d6 + FOR). Resultado 1 no d20 = lança\n        destruída permanentemente.\n      </div>\n      <div style=\"color:#c8b89a; font-size:10px; line-height:1.6; margin-bottom:6px;\">\n        ↔️ <strong style=\"color:#c8a951\">Alcance Lateral:</strong>\n        No combate corpo a corpo atinge todos os 8\n        quadrados adjacentes. Compatível com escudo.\n      </div>\n      <div style=\"color:#c8b89a; font-size:10px; line-height:1.6;\">\n        ⚠️ <strong style=\"color:#ff4136\">Atenção:</strong>\n        Após o arremesso o slot de arma fica vazio.\n        Equipe outra arma do inventário (ação livre, sem custo).\n      </div>\n    "
  },
  "ui.habilidade.ataque_bonus_secundaria": {
    "en": "<div style=\"color:#c8b89a; font-size:10px; line-height:1.6; margin-bottom:6px;\">\n        ⚔️ <strong style=\"color:#c8a951\">Bonus Attack (off hand):</strong>\n        Equipped in the off hand, it grants an extra adjacent attack as a bonus action.\n        Uses the better of Strength and Dexterity for the attack and damage\n        (1d4 + STR/DEX).\n      </div>\n      <div style=\"color:#c8b89a; font-size:10px; line-height:1.6; margin-bottom:6px;\">\n        🎯 <strong style=\"color:#c8a951\">Throw:</strong>\n        Can be thrown up to 3 squares, diagonals included. A 1 on the d20 = the dagger\n        is destroyed permanently.\n      </div>\n      <div style=\"color:#c8b89a; font-size:10px; line-height:1.6;\">\n        🛡️ <strong style=\"color:#ff4136\">Warning:</strong>\n        It takes the off-hand slot — incompatible with two-handed weapons.\n      </div>",
    "pt": "\n      <div style=\"color:#c8b89a; font-size:10px; line-height:1.6; margin-bottom:6px;\">\n        ⚔️ <strong style=\"color:#c8a951\">Ataque Bônus (mão secundária):</strong>\n        Equipada na mão esquerda, dá um ataque extra\n        adjacente como ação bônus. Usa o melhor bônus entre\n        Força e Destreza para acerto e dano (1d4 + FOR/DES).\n      </div>\n      <div style=\"color:#c8b89a; font-size:10px; line-height:1.6; margin-bottom:6px;\">\n        🎯 <strong style=\"color:#c8a951\">Arremesso:</strong>\n        Pode ser arremessada até 3 quadrados incluindo\n        diagonais. Resultado 1 no d20 = adaga destruída\n        permanentemente.\n      </div>\n      <div style=\"color:#c8b89a; font-size:10px; line-height:1.6;\">\n        🛡️ <strong style=\"color:#ff4136\">Atenção:</strong>\n        Ocupa o slot da mão esquerda — incompatível com\n        armas de duas mãos.\n      </div>\n    "
  },
  "ui.habilidade.ataque_extra_secundaria": {
    "en": "<div style=\"color:#c8b89a; font-size:10px; line-height:1.6; margin-bottom:6px;\">\n        ⚔️ <strong style=\"color:#c8a951\">Extra Attack (off hand):</strong>\n        The whip can be equipped in the off hand in place of the shield and makes an\n        extra attack as a bonus action, keeping its reach of up to 2 squares. Uses\n        Dexterity for the attack and damage (1d4 + DEX).\n      </div>",
    "pt": "\n      <div style=\"color:#c8b89a; font-size:10px; line-height:1.6; margin-bottom:6px;\">\n        ⚔️ <strong style=\"color:#c8a951\">Ataque Extra (mão secundária):</strong>\n        O chicote pode ser equipado na mão esquerda no lugar do escudo e realiza\n        um ataque extra como ação bônus, preservando alcance de até 2 quadrados.\n        Usa Destreza para acerto e dano (1d4 + DES).\n      </div>\n    "
  },
  "ui.habilidade.cajado_arcano": {
    "en": "✨ <strong style=\"color:#cc44ff\">Arcane Staff:</strong> Damage spells deal +2 damage of the spell's type. Area spells gain exactly 1 square in each dimension (3x3 becomes 4x4). Grants one extra 1st-circle spell slot, used last and recharging after 20 rounds; the slot disappears when unequipped.",
    "pt": "✨ <strong style=\"color:#cc44ff\">Cajado Arcano:</strong> Magias de dano causam +2 de dano do tipo da magia. Magias de área ganham exatamente 1 quadrado em cada dimensão (3x3 passa a 4x4). Concede 1 slot extra de magia de 1º círculo, usado por último e recarregado após 20 rodadas; o slot desaparece ao desequipar."
  },
  "ui.habilidade.combinacao_armada": {
    "en": "Combination armed. Choose the target manually to attack.",
    "pt": "Combinação armada. Escolha o alvo manualmente para atacar."
  },
  "ui.habilidade.teto_combinacao": {
    "en": "This hero can arm at most {n} skill(s) per turn.",
    "pt": "Este herói só arma até {n} habilidade(s) por turno."
  },
  "ui.habilidade.combinacao_cancelada": {
    "en": "Attack combination cancelled.",
    "pt": "Combinação de ataque cancelada."
  },
  "ui.habilidade.furia_escolha": {
    "en": "Choose how many attacks Berserker Fury should grant.",
    "pt": "Escolha quantos ataques a Fúria Berserker concederá."
  },
  "ui.habilidade.furia_opcao": {
    "en": "{n} attacks · 🍖-{fome} 💧-{sede} · cooldown {recarga}",
    "pt": "{n} ataques · 🍖-{fome} 💧-{sede} · recarga {recarga}"
  },
  "ui.habilidade.furia_titulo": {
    "en": "Berserker Fury II",
    "pt": "Fúria Berserker II"
  },
  "ui.habilidade.combo_so_turno": {
    "en": "The combination can only be prepared on the warrior's turn.",
    "pt": "A combinação só pode ser preparada no turno do guerreiro."
  },
  "ui.habilidade.critico_espada": {
    "en": "⚔️ <strong style=\"color:#c8a951\">Improved Critical:</strong> A natural 19 or 20 on the d20 is a critical when the attack hits.",
    "pt": "⚔️ <strong style=\"color:#c8a951\">Crítico Aprimorado:</strong> Um resultado natural de 19 ou 20 no d20 é crítico quando o ataque acerta."
  },
  "ui.habilidade.duas_maos": {
    "en": "✋ <strong style=\"color:#c8a951\">Two Hands:</strong> Incompatible with a shield or a second weapon. Equipping/swapping gear is a free action (no cost).",
    "pt": "✋ <strong style=\"color:#c8a951\">Duas Mãos:</strong> Incompatível com escudo ou 2ª arma. Equipar/trocar de equipamento é ação livre (sem custo)."
  },
  "ui.habilidade.escolha_n_habilidades": {
    "en": "Choose {n} abilities for the attack",
    "pt": "Escolha {n} habilidades para o ataque"
  },
  "ui.habilidade.escolha_n_metamagias": {
    "en": "Choose {n} metamagics for the next spell",
    "pt": "Escolha {n} metamagias para a próxima magia"
  },
  "ui.habilidade.escolha_somente": {
    "en": "Choose only {n} abilities for this combination.",
    "pt": "Escolha somente {n} habilidades para esta combinação."
  },
  "ui.habilidade.expansao_inventario": {
    "en": "🎒 <strong style=\"color:#cc44ff\">Inventory Expansion:</strong> Takes 1 magic slot and permanently adds +{p1} slots to the free inventory while equipped.",
    "pt": "🎒 <strong style=\"color:#cc44ff\">Expansão de Inventário:</strong> Ocupa 1 slot mágico e adiciona permanentemente +{p1} slots ao inventário livre enquanto equipada."
  },
  "ui.habilidade.ficha_indisponivel": {
    "en": "Ability sheet unavailable right now.",
    "pt": "Ficha de habilidades indisponível agora."
  },
  "ui.habilidade.iluminacao": {
    "en": "🕯️ <strong style=\"color:#c8a951\">Illumination:</strong> Extends the character's line of sight by 1 square in every direction. Lasts {p1} rounds. Once it expires the slot is empty.",
    "pt": "🕯️ <strong style=\"color:#c8a951\">Iluminação:</strong> Expande a linha de visão do personagem em 1 quadrado em todas as direções. Dura {p1} rodadas. Após expirar o slot fica vazio."
  },
  "ui.habilidade.impacto_bordao": {
    "en": "💫 <strong style=\"color:#c8a951\">Concussive Critical:</strong> On a natural 20, the target makes Fortitude DC 10 + 1d6. On a failure, it becomes stunned and loses its next action. Does not affect constructs or undead.",
    "pt": "💫 <strong style=\"color:#c8a951\">Impacto Atordoante:</strong> Em um 20 natural, o alvo faz Fortitude CD 10 + 1d6. Se falhar, fica tonto e perde sua próxima ação. Não funciona contra construtos nem mortos-vivos."
  },
  "ui.habilidade.impacto_maca": {
    "en": "💥 <strong style=\"color:#c8a951\">Devastating Impact:</strong> On a natural 20 on the d20, the Mace's damage is tripled.",
    "pt": "💥 <strong style=\"color:#c8a951\">Impacto Devastador:</strong> Quando o ataque obtém 20 natural no d20, o dano da Maça é triplicado."
  },
  "ui.habilidade.impacto_machado_orc": {
    "en": "💥 <strong style=\"color:#c8a951\">Devastating Impact:</strong> On a natural 20 on the d20, the Orcish Battleaxe's damage is tripled.",
    "pt": "💥 <strong style=\"color:#c8a951\">Impacto Devastador:</strong> Quando o ataque obtém 20 natural no d20, o dano do Machado de Guerra Órquico é triplicado."
  },
  "ui.habilidade.impacto_mangual": {
    "en": "💥 <strong style=\"color:#c8a951\">Devastating Impact:</strong> On a natural 20 on the d20, the Flail's damage is multiplied by 2.5.",
    "pt": "💥 <strong style=\"color:#c8a951\">Impacto Devastador:</strong> Quando o ataque obtém 20 natural no d20, o dano do Mangual é multiplicado por 2,5."
  },
  "ui.habilidade.impacto_martelo": {
    "en": "💥 <strong style=\"color:#c8a951\">Devastating Impact:</strong> On a natural 20 on the d20, the Warhammer's damage is tripled.",
    "pt": "💥 <strong style=\"color:#c8a951\">Impacto Devastador:</strong> Quando o ataque obtém 20 natural no d20, o dano do Martelo de Guerra é triplicado."
  },
  "ui.habilidade.incendiario": {
    "en": "🔥 <strong style=\"color:#ff6633\">Incendiary:</strong> Adds {p1} fire damage to every shot. Fire damage ignores the AC bonus from shields.",
    "pt": "🔥 <strong style=\"color:#ff6633\">Incendiário:</strong> Adiciona {p1} de dano de fogo a cada disparo. Dano de fogo ignora bônus de CA de escudos."
  },
  "ui.habilidade.limite_por_turno": {
    "en": "You can only arm {n} ability(ies) per turn.",
    "pt": "Você só pode armar {n} habilidade(s) por turno."
  },
  "ui.habilidade.nao_e_sua_vez": {
    "en": "It's not your turn.",
    "pt": "Não é a sua vez."
  },
  "ui.habilidade.passiva_ja_ativa": {
    "en": "This ability is passive and already active.",
    "pt": "Esta habilidade é passiva e já está ativa."
  },
  "ui.habilidade.sec_ativas": {
    "en": "ACTIVE ABILITIES",
    "pt": "HABILIDADES ATIVAS"
  },
  "ui.habilidade.sec_passivas": {
    "en": "PASSIVE AND ALWAYS ON",
    "pt": "PASSIVAS E SEMPRE ATIVAS"
  },
  "ui.habilidade.selecione_casa_desarmar": {
    "en": "Select an adjacent square to disarm.",
    "pt": "Selecione uma casa adjacente para desarmar."
  },
  "ui.habilidade.sem_acao_manual": {
    "en": "This ability is passive or has no manual action.",
    "pt": "Esta habilidade é passiva ou não possui uma ação manual."
  },
  "ui.habilidade.sem_ativas": {
    "en": "No active ability found.",
    "pt": "Nenhuma habilidade ativa encontrada."
  },
  "ui.habilidade.sem_descricao": {
    "en": "No description available.",
    "pt": "Sem descrição disponível."
  },
  "ui.habilidade.sem_passivas": {
    "en": "No passive ability found.",
    "pt": "Nenhuma habilidade passiva encontrada."
  },
  "ui.habilidade.sem_tecnicas": {
    "en": "No Guild technique acquired.",
    "pt": "Nenhuma técnica da Guilda adquirida."
  },
  "ui.habilidade.so_na_masmorra": {
    "en": "Abilities can only be used in the dungeon.",
    "pt": "Habilidades só podem ser usadas na masmorra."
  },
  "ui.habilidade.tecla_h": {
    "en": "H key",
    "pt": "tecla H"
  },
  "ui.habilidade.tres_armadas": {
    "en": "Three abilities armed. Choose the target manually to attack.",
    "pt": "Três habilidades armadas. Escolha o alvo manualmente para atacar."
  },
  "ui.habilidade.uma_de_n": {
    "en": "1 of {n} abilities selected.",
    "pt": "1 de {n} habilidades selecionada."
  },
  "ui.habilidade.veneno": {
    "en": "<div style=\"color:#c8b89a; font-size:10px; line-height:1.6; margin-bottom:6px;\">\n        ☠️ <strong style=\"color:#9900cc\">Effect:</strong> {p1}\n      </div>\n      <div style=\"color:#c8b89a; font-size:10px; line-height:1.6; margin-bottom:6px;\">\n        🎲 <strong style=\"color:#9900cc\">Save:</strong> Fortitude DC {p2} {p3}\n      </div>\n      <div style=\"color:#c8b89a; font-size:10px; line-height:1.6;\">\n        🗡️ <strong style=\"color:#9900cc\">Application:</strong>\n        On ranged weapons, apply it to up to 10 arrows or bolts (20 with Veneno Rápido II; bonus action); each hit applies the poison on the projectile.\n      </div>",
    "pt": "\n      <div style=\"color:#c8b89a; font-size:10px; line-height:1.6; margin-bottom:6px;\">\n        ☠️ <strong style=\"color:#9900cc\">Efeito:</strong>\n        {p1}\n      </div>\n      <div style=\"color:#c8b89a; font-size:10px; line-height:1.6; margin-bottom:6px;\">\n        🎲 <strong style=\"color:#9900cc\">Save:</strong>\n        Fortitude dificuldade {p2}\n        {p3}\n      </div>\n      <div style=\"color:#c8b89a; font-size:10px; line-height:1.6;\">\n        🗡️ <strong style=\"color:#9900cc\">Aplicação:</strong>\n        Com armas à distância, aplique a até 10 flechas ou virotes (20 com Veneno Rápido II; ação bônus); cada acerto aplica os venenos do projétil.\n      </div>\n    "
  },
  "ui.habilidade.versatil": {
    "en": "⚔️ <strong style=\"color:#c8a951\">Versatile:</strong> One hand: 1d10 damage with a shield. Two hands: 3d4 damage without a shield. Switch modes with a bonus action (-1 hunger -1 thirst).",
    "pt": "⚔️ <strong style=\"color:#c8a951\">Versátil:</strong> Uma mão: 1d10 de dano com escudo. Duas mãos: 3d4 de dano sem escudo. Troque o modo com ação bônus (-1 fome -1 sede)."
  },
  "ui.heroi.classe.henrique": {
    "en": "BARD",
    "pt": "BARDO"
  },
  "ui.heroi.classe.lewis": {
    "en": "CLERIC",
    "pt": "CLÉRIGO"
  },
  "ui.heroi.classe.luccas": {
    "en": "THIEF",
    "pt": "LADRÃO"
  },
  "ui.heroi.classe.pedro": {
    "en": "BLACK MAGE",
    "pt": "MAGO NEGRO"
  },
  "ui.heroi.classe.richardCavaleiro": {
    "en": "PALADIN",
    "pt": "PALADINO"
  },
  "ui.heroi.classe.victorCoiceBravo": {
    "en": "DWARF WARRIOR",
    "pt": "GUERREIRO ANÃO"
  },
  "ui.hud.1_ataque_extra_neste_turno": {
    "en": "1 extra attack this turn.",
    "pt": "1 ataque extra neste turno."
  },
  "ui.hud.1_natural_falha": {
    "en": "NATURAL 1 — FUMBLE!",
    "pt": "1 NATURAL — FALHA!"
  },
  "ui.hud.1_reflexos_1_fortitude_1_movimento": {
    "en": "-1 Reflexes · -1 Fortitude · -1 movement",
    "pt": "-1 Reflexos · -1 Fortitude · -1 movimento"
  },
  "ui.hud.20_natural_critico": {
    "en": "NATURAL 20 — CRITICAL!",
    "pt": "20 NATURAL — CRÍTICO!"
  },
  "ui.hud.2_ataques_extras_neste_turno": {
    "en": "2 extra attacks this turn.",
    "pt": "2 ataques extras neste turno."
  },
  "ui.hud.2_no_acerto_e_2_no_dano_neste_turno": {
    "en": "+2 to hit and +2 damage this turn.",
    "pt": "+2 no acerto e +2 no dano neste turno."
  },
  "ui.hud.2_no_dado_de_acerto_neste_turno": {
    "en": "+2 to the attack roll this turn.",
    "pt": "+2 no dado de acerto neste turno."
  },
  "ui.hud.acao_bonus_ja_usada": {
    "en": "Bonus action already used this turn.",
    "pt": "Ação bônus já usada neste turno."
  },
  "ui.hud.acao_principal_ja_usada": {
    "en": "Main action already used this turn.",
    "pt": "Ação principal já usada neste turno."
  },
  "ui.hud.acao_usada": {
    "en": "action used",
    "pt": "ação usada"
  },
  "ui.hud.acerto": {
    "en": "HIT",
    "pt": "ACERTO"
  },
  "ui.hud.acoes": {
    "en": "Actions",
    "pt": "Ações"
  },
  "ui.hud.aguardando_alvo_parens": {
    "en": "(awaiting target)",
    "pt": "(aguardando alvo)"
  },
  "ui.hud.aguardando_heroi": {
    "en": "⏳ Waiting for {emoji} {nome}...",
    "pt": "⏳ Aguardando {emoji} {nome}..."
  },
  "ui.hud.ajuda_title": {
    "en": "How to play",
    "pt": "Como jogar"
  },
  "ui.hud.altura": {
    "en": "↕ Altitude",
    "pt": "↕ Altura"
  },
  "ui.hud.altura_ativa": {
    "en": "↕ Altitude: ON",
    "pt": "↕ Altura: ATIVA"
  },
  "ui.hud.altura_ativar_title": {
    "en": "Hold the right mouse button and scroll to change altitude",
    "pt": "Mantenha o botão direito pressionado e use o scroll para alterar a altura"
  },
  "ui.hud.altura_desativar_title": {
    "en": "Release the right mouse button to restore camera zoom",
    "pt": "Solte o botão direito para devolver o scroll ao zoom da câmera"
  },
  "ui.hud.altura_so_seu_turno": {
    "en": "Altitude can only be changed on your turn.",
    "pt": "A altura só pode ser alterada no seu turno."
  },
  "ui.hud.alvo": {
    "en": "Target",
    "pt": "Alvo"
  },
  "ui.hud.alvo_area": {
    "en": "square ({x},{y})",
    "pt": "casa ({x},{y})"
  },
  "ui.hud.alvo_fora_do_alcance_deste_golpe": {
    "en": "Target out of range for this strike.",
    "pt": "Alvo fora do alcance deste golpe."
  },
  "ui.hud.animar_mortos": {
    "en": "Animate Dead",
    "pt": "Animar Mortos"
  },
  "ui.hud.antigo_recarregue_com_ctrl_shift_r": {
    "en": "OUTDATED (reload with Ctrl+Shift+R)",
    "pt": "ANTIGO (recarregue com Ctrl+Shift+R)"
  },
  "ui.hud.anula_completamente": {
    "en": "— negates completely",
    "pt": "— anula completamente"
  },
  "ui.hud.apagar_chamas": {
    "en": "Put out flames",
    "pt": "Apagar chamas"
  },
  "ui.hud.aprimorar_magia": {
    "en": "Enhance Spell",
    "pt": "Aprimorar Magia"
  },
  "ui.hud.aproxime_se": {
    "en": "move closer!",
    "pt": "aproxime-se!"
  },
  "ui.hud.aproxime_se_da_porta_para_abri_la": {
    "en": "🚪 Move next to the door to open it.",
    "pt": "🚪 Aproxime-se da porta para abri-la."
  },
  "ui.hud.arma": {
    "en": "⚔ WEAPON",
    "pt": "⚔ ARMA"
  },
  "ui.hud.arma_envenenada": {
    "en": "poisoned weapon",
    "pt": "arma envenenada"
  },
  "ui.hud.armada": {
    "en": "readied",
    "pt": "armada"
  },
  "ui.hud.armadilha": {
    "en": "Trap",
    "pt": "Armadilha"
  },
  "ui.hud.armadura": {
    "en": "🛡 ARMOR",
    "pt": "🛡 ARMADURA"
  },
  "ui.hud.arremessar_arma_btn": {
    "en": "🎯 Throw {nome}",
    "pt": "🎯 Arremessar {nome}"
  },
  "ui.hud.arremesso_dano": {
    "en": "{dado} +{stat} damage",
    "pt": "{dado} +{stat} dano"
  },
  "ui.hud.arremesso_detalhe": {
    "en": "{mao} · range {alcance} · you lose the weapon",
    "pt": "{mao} · alcance {alcance} · perde a arma"
  },
  "ui.hud.arremesso_sem_alvo": {
    "en": "no target in range",
    "pt": "nenhum alvo no alcance"
  },
  "ui.hud.atacar": {
    "en": "Attack",
    "pt": "Atacar"
  },
  "ui.combate.atacante": {
    "en": "Attacker",
    "pt": "Atacante"
  },
  "ui.cidade.card_reposicionar": {
    "en": "Drag to reposition; click to open the sheet",
    "pt": "Arraste para reposicionar; clique para abrir a ficha"
  },
  "ui.hud.ataque": {
    "en": "Attack",
    "pt": "Ataque"
  },
  "ui.hud.ataque_coordenado": {
    "en": "Coordinated Attack",
    "pt": "Ataque Coordenado"
  },
  "ui.hud.ataque_duplo": {
    "en": "Double Attack:",
    "pt": "Ataque Duplo:"
  },
  "ui.hud.ataque_extra": {
    "en": "🔥 Extra attack",
    "pt": "🔥 Ataque extra"
  },
  "ui.hud.ate_atributos": {
    "en": "up to {n} simultaneous attribute(s)",
    "pt": "até {n} atributo(s) simultâneo(s)"
  },
  "ui.hud.ativa": {
    "en": "on",
    "pt": "ativa"
  },
  "ui.hud.ativar_cancao": {
    "en": "ACTIVATE SONG",
    "pt": "ATIVAR CANÇÃO"
  },
  "ui.hud.ativo": {
    "en": "on",
    "pt": "ativo"
  },
  "ui.hud.aventureiros": {
    "en": "Adventurers",
    "pt": "Aventureiros"
  },
  "ui.hud.badge_rodada": {
    "en": "Round {n}",
    "pt": "Rodada {n}"
  },
  "ui.hud.badge_sua_vez": {
    "en": "▶ YOUR TURN — {emoji} {nome}",
    "pt": "▶ SUA VEZ — {emoji} {nome}"
  },
  "ui.hud.agora": {
    "en": "NOW",
    "pt": "AGORA"
  },
  "ui.hud.ordem_iniciativa": {
    "en": "⚡ INITIATIVE",
    "pt": "⚡ INICIATIVA"
  },
  "ui.hud.resumo_pre_turno": {
    "en": "Your turn briefing",
    "pt": "Resumo da sua vez"
  },
  "ui.hud.seu_turno_resumo": {
    "en": "▶ YOUR TURN — PLAN YOUR ACTION",
    "pt": "▶ SUA VEZ — PLANEJE SUA AÇÃO"
  },
  "ui.hud.prepare_seu_turno": {
    "en": "⏳ GET READY — YOU ACT NEXT",
    "pt": "⏳ PREPARE-SE — VOCÊ JOGA A SEGUIR"
  },
  "ui.hud.resumo_desde_ultima_vez": {
    "en": "Since your last turn",
    "pt": "Desde sua última vez"
  },
  "ui.hud.resumo_dano_recebido": {
    "en": "damage taken",
    "pt": "de dano recebido"
  },
  "ui.hud.resumo_cura_recebida": {
    "en": "healing received",
    "pt": "de cura recebida"
  },
  "ui.hud.resumo_sem_mudancas": {
    "en": "No changes to your hero this round.",
    "pt": "Nenhuma mudança no seu personagem nesta rodada."
  },
  "ui.hud.resumo_agora": {
    "en": "Your status now",
    "pt": "Seu estado atual"
  },
  "ui.hud.resumo_condicoes": {
    "en": "Conditions",
    "pt": "Condições"
  },
  "ui.condicao.ferida_aberta_titulo": {
    "en": "Open wound",
    "pt": "Ferida aberta"
  },
  "ui.hud.resumo_chamas": {
    "en": "Burning",
    "pt": "Em chamas"
  },
  "ui.hud.resumo_acido": {
    "en": "Acid",
    "pt": "Ácido"
  },
  "ui.hud.resumo_veneno": {
    "en": "Poison",
    "pt": "Veneno"
  },
  "ui.hud.resumo_sono": {
    "en": "Asleep",
    "pt": "Dormindo"
  },
  "ui.hud.resumo_paralisia": {
    "en": "Paralysis",
    "pt": "Paralisia"
  },
  "ui.hud.resumo_cegueira": {
    "en": "Blindness",
    "pt": "Cegueira"
  },
  "ui.hud.resumo_alvos_ao_alcance": {
    "en": "Enemies in basic attack range",
    "pt": "Inimigos ao alcance do ataque básico"
  },
  "ui.hud.resumo_inimigo": {
    "en": "Enemy",
    "pt": "Inimigo"
  },
  "ui.hud.resumo_magias_disponiveis": {
    "en": "Available spell slots",
    "pt": "Slots de magia disponíveis"
  },
  "ui.hud.resumo_livres": {
    "en": "free",
    "pt": "livres"
  },
  "ui.hud.resumo_circulo": {
    "en": "Circle {n}",
    "pt": "Círculo {n}"
  },
  "ui.hud.resumo_aliados_feridos": {
    "en": "Wounded allies",
    "pt": "Aliados feridos"
  },
  "ui.hud.resumo_sem_dados": {
    "en": "Your briefing will appear when you are next in the initiative.",
    "pt": "Seu resumo aparecerá quando você for o próximo na iniciativa."
  },
  "ui.hud.badge_mesa_vez": {
    "pt": "🧪 Mesa · vez de {emoji} {nome}",
    "en": "🧪 Table · {emoji} {nome}'s turn"
  },
  "ui.hud.badge_mesa_encerrado": {
    "pt": "🧪 Mesa · combate encerrado",
    "en": "🧪 Table · combat over"
  },
  "ui.hud.badge_teste_livre": {
    "en": "🧪 FREE TEST — select any monster",
    "pt": "🧪 TESTE LIVRE — selecione qualquer monstro"
  },
  "ui.hud.banner_chamas_rodadas": {
    "en": "{n} ROUND(S)",
    "pt": "{n} RODADA(S)"
  },
  "ui.hud.banner_em_chamas": {
    "en": "🔥 ON FIRE",
    "pt": "🔥 EM CHAMAS"
  },
  "ui.hud.banner_exaustao": {
    "en": "EXHAUSTION ({causas} &lt;20): to-hit · saves · damage",
    "pt": "EXAUSTÃO ({causas} &lt;20): acerto · resistência · dano"
  },
  "ui.hud.banner_licao": {
    "en": "LESSON",
    "pt": "LIÇÃO"
  },
  "ui.hud.banner_licao_reabrir": {
    "en": "Reopen the lesson text",
    "pt": "Reabrir a explicação da lição"
  },
  "ui.hud.banner_pocao_regen": {
    "en": "REGENERATION POTION: {n} HP IN RESERVE",
    "pt": "POÇÃO DE REGENERAÇÃO: {n} HP NA RESERVA"
  },
  "ui.hud.banner_regeneracao": {
    "en": "DIVINE REGENERATION: +1 HP per turn",
    "pt": "REGENERAÇÃO DIVINA: +1 HP por turno"
  },
  "ui.hud.banner_requiem": {
    "en": "🎻 REQUIEM",
    "pt": "🎻 RÉQUIEM"
  },
  "ui.hud.banner_requiem_alvo": {
    "en": "TARGET: {alvo} — {dano} (UPKEEP 🍖-2 💧-2)",
    "pt": "ALVO: {alvo} — {dano} (MANUT. 🍖-2 💧-2)"
  },
  "ui.hud.banner_saciado": {
    "en": "SATED (hunger and thirst &gt;80): to-hit · saves · damage",
    "pt": "SACIADO (fome e sede &gt;80): acerto · resistência · dano"
  },
  "ui.hud.banner_turnos_restantes": {
    "en": "{n} TURN(S) LEFT",
    "pt": "{n} TURNO(S) RESTANTE(S)"
  },
  "ui.hud.banner_ultimo_esforco": {
    "en": "🔥 LAST STAND",
    "pt": "🔥 ÚLTIMO ESFORÇO"
  },
  "ui.hud.bau_de_saque_disponivel": {
    "en": "🧰 Loot chest available",
    "pt": "🧰 Baú de saque disponível"
  },
  "ui.hud.bonus": {
    "en": "bonus",
    "pt": "bônus"
  },
  "ui.hud.bonus_aos_aliados": {
    "en": "bonus to allies",
    "pt": "bônus aos aliados"
  },
  "ui.hud.bonus_usado": {
    "en": "bonus used",
    "pt": "bônus usado"
  },
  "ui.hud.brutalidade": {
    "en": "Brutality",
    "pt": "Brutalidade"
  },
  "ui.hud.buff_aplicado": {
    "en": "Buff applied: {nome}",
    "pt": "Buff aplicado: {nome}"
  },
  "ui.hud.ca_temporaria": {
    "en": "Temporary AC",
    "pt": "CA temporária"
  },
  "ui.hud.cam_reset_title": {
    "en": "Default isometric view (R)",
    "pt": "Visão isométrica padrão (R)"
  },
  "ui.hud.cancao_de_henrique": {
    "en": "Henrique's Heroic Song",
    "pt": "Canção Heroica de Henrique"
  },
  "ui.hud.cancao_heroica": {
    "en": "Heroic Song",
    "pt": "Canção Heroica"
  },
  "ui.hud.cantando": {
    "en": "singing",
    "pt": "cantando"
  },
  "ui.hud.carregando_guilda": {
    "en": "Loading guild…",
    "pt": "Carregando guilda…"
  },
  "ui.hud.chamas_agua_ou_acao": {
    "en": "WATER OR THE ACTION PUTS IT OUT",
    "pt": "ÁGUA OU AÇÃO APAGA"
  },
  "ui.hud.chamas_so_acao": {
    "en": "ONLY THE ACTION PUTS IT OUT (GREEK FIRE)",
    "pt": "SÓ A AÇÃO APAGA (FOGO GREGO)"
  },
  "ui.hud.clique_para_ver_a_ficha": {
    "en": "Click to view the sheet",
    "pt": "Clique para ver a ficha"
  },
  "ui.hud.compre_combinar_duas_na_guilda_para_armar": {
    "en": "Buy \"Combine Two\" at the Guild to arm 2 abilities per turn.",
    "pt": "Compre \"Combinar Duas\" na Guilda para armar 2 habilidades por turno."
  },
  "ui.hud.concluir": {
    "en": "Finish",
    "pt": "Concluir"
  },
  "ui.hud.concluir_cena": {
    "en": "Finish scene",
    "pt": "Concluir cena"
  },
  "ui.hud.conhecimento_das_lendas": {
    "en": "Lore of Legends",
    "pt": "Conhecimento das Lendas"
  },
  "ui.hud.continuar": {
    "en": "Continue →",
    "pt": "Continuar →"
  },
  "ui.hud.continuar_2": {
    "en": "Continue ›",
    "pt": "Continuar ›"
  },
  "ui.hud.corpo_a_corpo": {
    "en": "melee",
    "pt": "corpo a corpo"
  },
  "ui.hud.criar_armadilha_desc": {
    "en": "Pick an adjacent square. DEX check{b}; a natural 1 sets the trap off on you.",
    "pt": "Selecione uma casa adjacente. Teste de DES{b}; 1 natural dispara a armadilha em você."
  },
  "ui.hud.criar_redemoinhos": {
    "en": "🌪️ Create whirlpools",
    "pt": "🌪️ Criar redemoinhos"
  },
  "ui.hud.preparando": {
    "en": "PREPARING",
    "pt": "PREPARANDO"
  },
  "ui.hud.critico": {
    "en": "CRITICAL!",
    "pt": "CRÍTICO!"
  },
  "ui.hud.critico_2": {
    "en": "CRITICAL",
    "pt": "CRÍTICO"
  },
  "ui.hud.cura_estimada": {
    "en": "Estimated healing",
    "pt": "Cura estimada"
  },
  "ui.hud.curar_2": {
    "en": "🙌 HEAL",
    "pt": "🙌 CURAR"
  },
  "ui.hud.custo_ao_atacar": {
    "en": "Cost when attacking: 🍖-{fome}{sede}",
    "pt": "Custo ao atacar: 🍖-{fome}{sede}"
  },
  "ui.hud.custo_total": {
    "en": "TOTAL COST",
    "pt": "CUSTO TOTAL"
  },
  "ui.hud.dano_sufixo": {
    "en": "damage",
    "pt": "dano"
  },
  "ui.hud.dano_x2": {
    "en": "💥 Damage ×2",
    "pt": "💥 Dano ×2"
  },
  "ui.hud.defesa_impecavel": {
    "en": "Flawless Defense",
    "pt": "Defesa Impecável"
  },
  "ui.hud.derrotado": {
    "en": "☠ DEFEATED",
    "pt": "☠ DERROTADO"
  },
  "ui.hud.desarmado": {
    "en": "Unarmed",
    "pt": "Desarmado"
  },
  "ui.hud.descartado": {
    "en": "✕ DISCARDED",
    "pt": "✕ DESCARTADO"
  },
  "ui.hud.destino_bloqueado_ou_ocupado_escolha_uma_c": {
    "en": "Destination blocked or occupied. Choose a green square.",
    "pt": "Destino bloqueado ou ocupado. Escolha uma casa verde."
  },
  "ui.hud.desvantagem": {
    "en": "DISADVANTAGE",
    "pt": "DESVANTAGEM"
  },
  "ui.hud.detectar_armadilhas": {
    "en": "Detect Traps",
    "pt": "Detectar Armadilhas"
  },
  "ui.hud.detectar_desc": {
    "en": "reveals nearby traps and does not set them off",
    "pt": "revela armadilhas próximas e não as dispara"
  },
  "ui.hud.dezena": {
    "en": "TENS",
    "pt": "DEZENA"
  },
  "ui.hud.doenca_curavel": {
    "en": "curable by a cleric or the temple",
    "pt": "curável por clérigo ou templo"
  },
  "ui.hud.doenca_titulo": {
    "en": "🦠 {sev} DISEASE",
    "pt": "🦠 DOENÇA {sev}"
  },
  "ui.hud.efeito_parcial_no_sucesso": {
    "en": "— partial effect on success",
    "pt": "— efeito parcial no sucesso"
  },
  "ui.hud.efeito_positivo": {
    "en": "Positive effect",
    "pt": "Efeito positivo"
  },
  "ui.hud.encerrar_prisao_chamas": {
    "en": "🔥 End Prison of Flames",
    "pt": "🔥 Encerrar Prisão de Chamas"
  },
  "ui.hud.encerrar_magia_zona": {
    "en": "⏹ End {nome}",
    "pt": "⏹ Encerrar {nome}"
  },
  "ui.hud.chamado_inverno_congelar": {
    "en": "Freeze creatures",
    "pt": "Congelar criaturas"
  },
  "ui.magia.chamado_inverno_alvos_disponiveis": {
    "en": "Up to {n} target(s)",
    "pt": "Até {n} alvo(s)"
  },
  "ui.magia.chamado_inverno_escolher_alvos": {
    "en": "Choose creatures to freeze",
    "pt": "Escolha criaturas para congelar"
  },
  "ui.magia.chamado_inverno_selecione": {
    "en": "Select up to {max} creatures in the area. Allies can also be selected.",
    "pt": "Selecione até {max} criaturas na área. Aliados também podem ser escolhidos."
  },
  "ui.magia.chamado_inverno_selecao_contagem": {
    "en": "{n}/{max} selected",
    "pt": "{n}/{max} selecionados"
  },
  "ui.magia.chamado_inverno_confirmar": {
    "en": "Apply",
    "pt": "Aplicar"
  },
  "ui.magia.chamado_inverno_sem_alvos": {
    "en": "There are no living creatures in the affected area.",
    "pt": "Não há criaturas vivas na área afetada."
  },
  "ui.magia.zona_magica_restante": {
    "en": "{restante} round(s) left.",
    "pt": "Restam {restante} rodada(s)."
  },
  "ui.hud.encerrar_prisioneiro": {
    "en": "⏭ End prisoner",
    "pt": "⏭ Encerrar prisioneiro"
  },
  "ui.hud.encerrar_servo": {
    "en": "⏭ End minion ({pos}/{total})",
    "pt": "⏭ Encerrar servo ({pos}/{total})"
  },
  "ui.hud.encerrar_turno": {
    "en": "⏭ End Turn",
    "pt": "⏭ Encerrar Turno"
  },
  "ui.hud.erro": {
    "en": "MISS",
    "pt": "ERRO"
  },
  "ui.hud.erro_ao_carregar_jogo": {
    "en": "Error loading the game",
    "pt": "Erro ao carregar jogo"
  },
  "ui.hud.erro_ao_iniciar_3d": {
    "en": "❌ Error starting 3D: {erro}",
    "pt": "❌ Erro ao iniciar 3D: {erro}"
  },
  "ui.hud.erro_desconhecido": {
    "en": "unknown error",
    "pt": "erro desconhecido"
  },
  "ui.hud.escapar_bau": {
    "en": "Escape the chest",
    "pt": "Escapar do baú"
  },
  "ui.hud.escolher_chamas_vivas": {
    "en": "🔥 Choose Living Flames",
    "pt": "🔥 Escolher Chamas Vivas"
  },
  "ui.hud.escolhido": {
    "en": "✓ CHOSEN",
    "pt": "✓ ESCOLHIDO"
  },
  "ui.hud.esconder_nas_sombras": {
    "en": "Hide in Shadows",
    "pt": "Esconder nas Sombras"
  },
  "ui.hud.espaco_ok": {
    "en": "✓ Spacing 0.94",
    "pt": "✓ Espaço 0,94"
  },
  "ui.hud.espaco_reset_title": {
    "en": "Back to the previous 0.94 spacing",
    "pt": "Voltar ao espaçamento anterior de 0,94"
  },
  "ui.hud.espaco_restaurado": {
    "en": "↶ 3D spacing restored to 0.94.",
    "pt": "↶ Espaçamento 3D restaurado para 0,94."
  },
  "ui.hud.espaco_voltar": {
    "en": "↶ Spacing 0.94",
    "pt": "↶ Espaço 0,94"
  },
  "ui.hud.esqueleto_animal": {
    "en": "Animal Skeleton",
    "pt": "Esqueleto Animal"
  },
  "ui.hud.esqueleto_humano": {
    "en": "Human Skeleton",
    "pt": "Esqueleto Humano"
  },
  "ui.hud.estancar_sangramento": {
    "en": "🩸 Staunch Bleeding {n}",
    "pt": "🩸 Estancar Sangramento {n}"
  },
  "ui.hud.estender_magia": {
    "en": "Extend Spell",
    "pt": "Estender Magia"
  },
  "ui.hud.exausto_efeitos": {
    "en": "-2 DEX · -2 STR · +1 hunger/thirst per action",
    "pt": "-2 DES · -2 FOR · +1 fome/sede por ação"
  },
  "ui.hud.falha": {
    "en": "FUMBLE",
    "pt": "FALHA"
  },
  "ui.hud.falhar_voluntariamente": {
    "en": "FAIL ON PURPOSE",
    "pt": "FALHAR VOLUNTARIAMENTE"
  },
  "ui.hud.falhou": {
    "en": "FAILED",
    "pt": "FALHOU"
  },
  "ui.hud.falhou_efeito_completo": {
    "en": "FAILED — FULL EFFECT",
    "pt": "FALHOU — EFEITO COMPLETO"
  },
  "ui.hud.fechar_ficha": {
    "en": "✕ Close sheet",
    "pt": "✕ Fechar ficha"
  },
  "ui.hud.feche_o_navegador_e_tente_novamente_via_py": {
    "en": "Close the browser and try again via: python start.py",
    "pt": "Feche o navegador e tente novamente via: python start.py"
  },
  "ui.hud.ferida_aberta_permanece": {
    "en": "🩹 Open Wound remains",
    "pt": "🩹 Ferida Aberta permanece"
  },
  "ui.hud.fisico": {
    "en": "Physical",
    "pt": "Físico"
  },
  "ui.hud.foi_removido": {
    "en": "was removed",
    "pt": "foi removido"
  },
  "ui.hud.fora_de_turno_ou_acao_usada": {
    "en": "It's not your turn or the action was already used.",
    "pt": "Não é a sua vez ou a ação já foi usada."
  },
  "ui.hud.forca_bau": {
    "en": "Strength DC 20 · main action",
    "pt": "Força CD 20 · ação principal"
  },
  "ui.hud.forca_estomago": {
    "en": "Strength against the stomach",
    "pt": "Força contra o estômago"
  },
  "ui.hud.forcar_saida": {
    "en": "Force your way out",
    "pt": "Forçar saída"
  },
  "ui.hud.forma_alterada": {
    "en": "FORM CHANGED",
    "pt": "FORMA ALTERADA"
  },
  "ui.hud.fortalecer_magia": {
    "en": "Strengthen Spell",
    "pt": "Fortalecer Magia"
  },
  "ui.hud.furia_berserker": {
    "en": "Berserker Rage",
    "pt": "Fúria Berserker"
  },
  "ui.hud.furia_recarga": {
    "en": "Cooldown: {n} rounds",
    "pt": "Recarga: {n} rodadas"
  },
  "ui.hud.furtivo_1": {
    "en": "+{n}d4 only while invisible/hidden",
    "pt": "+{n}d4 apenas se estiver invisível/oculto"
  },
  "ui.hud.furtivo_2": {
    "en": "+{n}d4 if invisible or with an ally adjacent to the target",
    "pt": "+{n}d4 se invisível ou com aliado adjacente ao alvo"
  },
  "ui.hud.furtivo_3": {
    "en": "+{n}d4 if invisible or with an adjacent ally; reacts automatically 1×/enemy/round to an ally's attack",
    "pt": "+{n}d4 se invisível ou com aliado adjacente; reage automaticamente 1×/inimigo/rodada ao ataque de um aliado"
  },
  "ui.hud.gasta_acao_principal": {
    "en": "uses your main action",
    "pt": "gasta a ação principal"
  },
  "ui.hud.gm_log_abrir": {
    "en": "Open the Game Master panel",
    "pt": "Abrir painel Mestre do Jogo"
  },
  "ui.hud.gm_log_abrir_curto": {
    "en": "↑ GAME MASTER",
    "pt": "↑ MESTRE DO JOGO"
  },
  "ui.hud.gm_log_auto_curto": {
    "en": "Auto-hide",
    "pt": "Recolher"
  },
  "ui.hud.gm_log_fixo_curto": {
    "en": "Fixed",
    "pt": "Fixo"
  },
  "ui.hud.gm_log_fixar_curto": {
    "en": "Pin",
    "pt": "Fixar"
  },
  "ui.hud.gm_log_fixar_redimensionar": {
    "en": "Pin the panel and resize the board",
    "pt": "Fixar painel e redimensionar o tabuleiro"
  },
  "ui.hud.gm_log_liberar_curto": {
    "en": "Unpin",
    "pt": "Liberar"
  },
  "ui.hud.gm_log_liberar_espaco": {
    "en": "Unpin the panel and reclaim board space",
    "pt": "Desafixar painel e liberar espaço no tabuleiro"
  },
  "ui.hud.gm_log_manter_fixo": {
    "en": "Keep the panel fixed",
    "pt": "Manter painel sempre fixo"
  },
  "ui.hud.gm_log_recolher_auto": {
    "en": "Enable auto-hide and expand the board",
    "pt": "Recolher automaticamente e ampliar o tabuleiro"
  },
  "ui.hud.golpe_decisivo": {
    "en": "Decisive Strike",
    "pt": "Golpe Decisivo"
  },
  "ui.hud.golpe_devastador": {
    "en": "Devastating Blow",
    "pt": "Golpe Devastador"
  },
  "ui.hud.golpe_sagrado": {
    "en": "Holy Strike",
    "pt": "Golpe Sagrado"
  },
  "ui.hud.grave": {
    "en": "Severe",
    "pt": "Grave"
  },
  "ui.hud.guerreiro_da_luz": {
    "en": "Warrior of Light",
    "pt": "Guerreiro da Luz"
  },
  "ui.hud.guilda": {
    "en": "GUILD",
    "pt": "GUILDA"
  },
  "ui.hud.habilidade_cancelada": {
    "en": "Ability cancelled.",
    "pt": "Habilidade cancelada."
  },
  "ui.hud.habilidades": {
    "en": "Abilities",
    "pt": "Habilidades"
  },
  "ui.hud.habilidades_2": {
    "en": "✦ ABILITIES",
    "pt": "✦ HABILIDADES"
  },
  "ui.hud.habilidades_do_monstro": {
    "en": "✦ MONSTER ABILITIES",
    "pt": "✦ HABILIDADES DO MONSTRO"
  },
  "ui.hud.improviso": {
    "en": "Improvisation",
    "pt": "Improviso"
  },
  "ui.hud.improviso_2": {
    "en": "🪗 Improvisation",
    "pt": "🪗 Improviso"
  },
  "ui.hud.imune": {
    "en": "IMMUNE",
    "pt": "IMUNE"
  },
  "ui.hud.inimigo_fora_de_alcance": {
    "en": "enemy out of range",
    "pt": "inimigo fora de alcance"
  },
  "ui.hud.inspirado_cancao": {
    "en": "Inspired by the Heroic Song",
    "pt": "Inspirado pela Canção Heroica"
  },
  "ui.hud.inventario_title": {
    "en": "Inventory",
    "pt": "Inventário"
  },
  "ui.hud.investida_heroica": {
    "en": "Heroic Charge",
    "pt": "Investida Heroica"
  },
  "ui.hud.invisivel": {
    "en": "invisible",
    "pt": "invisível"
  },
  "ui.hud.invisivel_desc": {
    "en": "monsters cannot target you until you attack",
    "pt": "não é alvo dos monstros até atacar"
  },
  "ui.hud.leve": {
    "en": "Mild",
    "pt": "Leve"
  },
  "ui.hud.libertar_prisioneiro": {
    "en": "🔓 Free the prisoner",
    "pt": "🔓 Libertar prisioneiro"
  },
  "ui.hud.refem_numerado": {
    "en": "{nome} {n}",
    "pt": "{nome} {n}"
  },
  "ui.refem.titulo": {
    "en": "⛓️ Prisoners you rescued",
    "pt": "⛓️ Prisioneiros resgatados"
  },
  "ui.refem.modo_guiar": {
    "en": "Guiding (you move them)",
    "pt": "Guiando (você os move)"
  },
  "ui.refem.modo_seguir": {
    "en": "Following you",
    "pt": "Seguindo você"
  },
  "ui.refem.btn_guiar": {
    "en": "Guide",
    "pt": "Guiar"
  },
  "ui.refem.btn_seguir": {
    "en": "Follow",
    "pt": "Seguir"
  },
  "ui.refem.contador": {
    "en": "{salvos}/{total} saved, goal {meta}",
    "pt": "{salvos}/{total} salvas, meta {meta}"
  },
  "ui.refem.contador_mortos": {
    "en": ", {mortos} lost",
    "pt": ", {mortos} perdidas"
  },
  "ui.hud.libertar_qual": {
    "en": "🔓 Which prisoner to free?",
    "pt": "🔓 Libertar qual prisioneiro?"
  },
  "ui.hud.limite_habilidades": {
    "en": "You can only ready {n} abilities per turn.",
    "pt": "Você só pode armar {n} habilidades por turno."
  },
  "ui.hud.livre": {
    "en": "free",
    "pt": "livre"
  },
  "ui.hud.log_acao_principal_usada": {
    "en": "❌ Main action already used",
    "pt": "❌ Ação principal já usada"
  },
  "ui.hud.magia_anulada": {
    "en": "spell negated",
    "pt": "magia anulada"
  },
  "ui.hud.magias": {
    "en": "✨ SPELLS",
    "pt": "✨ MAGIAS"
  },
  "ui.hud.mais_ca_revelar": {
    "en": "+2 AC on revealing",
    "pt": "+2 CA ao revelar"
  },
  "ui.hud.mao_principal": {
    "en": "main hand",
    "pt": "mão principal"
  },
  "ui.hud.mao_secundaria": {
    "en": "OFF HAND",
    "pt": "MÃO SECUNDÁRIA"
  },
  "ui.hud.mapa_cr_title": {
    "en": "CR Map (master)",
    "pt": "Mapa de CR (mestre)"
  },
  "ui.hud.masmorra": {
    "en": "Dungeon",
    "pt": "Masmorra"
  },
  "ui.hud.mestre_do_jogo": {
    "en": "📖 GAME MASTER",
    "pt": "📖 MESTRE DO JOGO"
  },
  "ui.hud.meu_personagem": {
    "en": "My Character",
    "pt": "Meu Personagem"
  },
  "ui.hud.minimizar_mestre_do_jogo": {
    "en": "Minimize Game Master",
    "pt": "Minimizar Mestre do Jogo"
  },
  "ui.hud.mira_cancelada": {
    "en": "Aim cancelled.",
    "pt": "Mira cancelada."
  },
  "ui.hud.mira_certeira": {
    "en": "Careful Aim",
    "pt": "Mira Certeira"
  },
  "ui.hud.mira_perfeita": {
    "en": "Perfect Aim",
    "pt": "Mira Perfeita"
  },
  "ui.hud.monstros": {
    "en": "MONSTERS",
    "pt": "MONSTROS"
  },
  "ui.hud.morte_definitiva": {
    "en": "☠ FINAL DEATH",
    "pt": "☠ MORTE DEFINITIVA"
  },
  "ui.hud.mova_prisioneiro": {
    "en": "🧍 Move the prisoner — click them and then a square; then end the turn.",
    "pt": "🧍 Mova o prisioneiro — clique nele e depois numa casa; então encerre o turno."
  },
  "ui.hud.mover_mais": {
    "en": "move",
    "pt": "mover"
  },
  "ui.hud.movimento_cancelado": {
    "en": "Movement cancelled.",
    "pt": "Movimento cancelado."
  },
  "ui.hud.muito_longe_do_item": {
    "en": "Too far from the item.",
    "pt": "Muito longe do item."
  },
  "ui.hud.multiplica_os_dados_de_dano_por_1_5_neste": {
    "en": "Multiplies damage dice by 1.5 this turn.",
    "pt": "Multiplica os dados de dano por 1,5 neste turno."
  },
  "ui.hud.multiplica_os_dados_de_dano_por_2_neste_tu": {
    "en": "Multiplies damage dice by 2 this turn.",
    "pt": "Multiplica os dados de dano por 2 neste turno."
  },
  "ui.hud.n_alvos_atingidos": {
    "en": "{n} targets hit",
    "pt": "{n} alvos atingidos"
  },
  "ui.hud.na_cidade_comprando": {
    "en": "🏙️ in town, shopping",
    "pt": "🏙️ na cidade, fazendo compras"
  },
  "ui.hud.voltando_chega_em": {
    "en": "⛓️ heading back, arrives in {n} round(s)",
    "pt": "⛓️ a caminho, chega em {n} rodada(s)"
  },
  "ui.hud.nenhum_aliado_no_alcance": {
    "en": "No ally within range.",
    "pt": "Nenhum aliado no alcance."
  },
  "ui.hud.nenhum_inimigo_adjacente": {
    "en": "No adjacent enemy.",
    "pt": "Nenhum inimigo adjacente."
  },
  "ui.hud.nenhum_inimigo_vivo": {
    "en": "No living enemy!",
    "pt": "Nenhum inimigo vivo!"
  },
  "ui.hud.nenhum_inimigo_vivo_para_o_improviso": {
    "en": "No living enemy for the Improvisation.",
    "pt": "Nenhum inimigo vivo para o Improviso."
  },
  "ui.hud.nenhuma": {
    "en": "None",
    "pt": "Nenhuma"
  },
  "ui.hud.nenhuma_habilidade": {
    "en": "No abilities.",
    "pt": "Nenhuma habilidade."
  },
  "ui.hud.nenhuma_masmorra_carregada": {
    "en": "No dungeon loaded.",
    "pt": "Nenhuma masmorra carregada."
  },
  "ui.hud.nenhuma_partida_salva_para_reconectar": {
    "en": "No saved game to reconnect to.",
    "pt": "Nenhuma partida salva para reconectar."
  },
  "ui.hud.o_servo_precisa_estar_adjacente_ao_alvo": {
    "en": "The minion must be adjacent to the target.",
    "pt": "O servo precisa estar adjacente ao alvo."
  },
  "ui.hud.objetivo": {
    "en": "Objective",
    "pt": "Objetivo"
  },
  "ui.hud.objetos": {
    "en": "OBJECTS",
    "pt": "OBJETOS"
  },
  "ui.hud.oportunidade": {
    "en": "Opportunity",
    "pt": "Oportunidade"
  },
  "ui.hud.oportunidade_desc": {
    "en": "Spend the extra credit on movement now, or simply act normally (attack/heal/cast a spell/etc.) to spend it automatically.",
    "pt": "Gaste o crédito extra em movimento agora, ou apenas aja normalmente (atacar/curar/lançar magia/etc.) para gastá-lo automaticamente."
  },
  "ui.hud.orbit_hint": {
    "en": "🖱 left: orbit &nbsp;·&nbsp; right: pan &nbsp;·&nbsp; scroll: zoom",
    "pt": "🖱 esq: orbitar &nbsp;·&nbsp; dir: pan &nbsp;·&nbsp; scroll: zoom"
  },
  "ui.hud.orbit_hint_altura": {
    "en": "🖱 left: orbit &nbsp;·&nbsp; right: pan &nbsp;·&nbsp; right + scroll: altitude ±1",
    "pt": "🖱 esq: orbitar &nbsp;·&nbsp; dir: pan &nbsp;·&nbsp; dir + scroll: altura ±1"
  },
  "ui.hud.painel_abrir": {
    "en": "Open the side panel",
    "pt": "Abrir painel lateral"
  },
  "ui.hud.painel_auto_curto": {
    "en": "Auto-hide",
    "pt": "Recolher"
  },
  "ui.hud.painel_fixo_curto": {
    "en": "Fixed",
    "pt": "Fixo"
  },
  "ui.hud.painel_fixar_curto": {
    "en": "Pin",
    "pt": "Fixar"
  },
  "ui.hud.painel_fixar_redimensionar": {
    "en": "Pin panel and resize the board",
    "pt": "Fixar painel e redimensionar o tabuleiro"
  },
  "ui.hud.painel_lateral": {
    "en": "Side panel",
    "pt": "Painel lateral"
  },
  "ui.hud.painel_liberar_espaco": {
    "en": "Unpin panel and reclaim board space",
    "pt": "Desafixar painel e liberar espaço no tabuleiro"
  },
  "ui.hud.painel_liberar_curto": {
    "en": "Unpin",
    "pt": "Liberar"
  },
  "ui.hud.painel_manter_fixo": {
    "en": "Keep the panel fixed",
    "pt": "Manter painel sempre fixo"
  },
  "ui.hud.painel_recolher_auto": {
    "en": "Enable auto-hide and expand the board",
    "pt": "Recolher automaticamente e ampliar o tabuleiro"
  },
  "ui.hud.parar": {
    "en": "stop",
    "pt": "parar"
  },
  "ui.hud.passe_o_mouse_para_ver_o_alcance_da_arma": {
    "en": "Hover to see the weapon's range",
    "pt": "Passe o mouse para ver o alcance da arma"
  },
  "ui.hud.passiva": {
    "en": "passive",
    "pt": "passiva"
  },
  "ui.hud.passiva_2": {
    "en": "PASSIVE",
    "pt": "PASSIVA"
  },
  "ui.hud.passivas": {
    "en": "PASSIVES",
    "pt": "PASSIVAS"
  },
  "ui.hud.passo_fantasma": {
    "en": "Phantom Step",
    "pt": "Passo Fantasma"
  },
  "ui.hud.passou": {
    "en": "PASSED",
    "pt": "PASSOU"
  },
  "ui.hud.moeda_da_sorte_rolou_novamente": {
    "en": "LUCKY COIN REROLL",
    "pt": "MOEDA DA SORTE: NOVA ROLAGEM"
  },
  "ui.hud.moeda_da_sorte_ativa": {
    "en": "Lucky Coin ready",
    "pt": "Moeda da Sorte ativa"
  },
  "ui.hud.passou_metade_do_dano": {
    "en": "PASSED — HALF DAMAGE",
    "pt": "PASSOU — METADE DO DANO"
  },
  "ui.hud.pegar": {
    "en": "⬆ Pick up",
    "pt": "⬆ Pegar"
  },
  "ui.hud.pergaminho_com_magia_desconhecida": {
    "en": "Scroll with an unknown spell.",
    "pt": "Pergaminho com magia desconhecida."
  },
  "ui.hud.personagem_title": {
    "en": "Character (actions and abilities)",
    "pt": "Personagem (ações e habilidades)"
  },
  "ui.hud.pesada": {
    "en": "Heavy",
    "pt": "Pesada"
  },
  "ui.hud.placa": {
    "en": "Sign",
    "pt": "Placa"
  },
  "ui.hud.prisioneiro": {
    "en": "Prisoner",
    "pt": "Prisioneiro"
  },
  "ui.hud.protetor": {
    "en": "Protector",
    "pt": "Protetor"
  },
  "ui.hud.protetor_requer_2_e_2": {
    "en": "Protector requires 🍖2 and 💧2.",
    "pt": "Protetor requer 🍖2 e 💧2."
  },
  "ui.hud.pular_cena": {
    "en": "Skip scene",
    "pt": "Pular cena"
  },
  "ui.hud.realizar_teste": {
    "en": "Make the check",
    "pt": "Realizar teste"
  },
  "ui.hud.recarga_curta_3_rodadas": {
    "en": "Short Cooldown (3 rounds)",
    "pt": "Recarga Curta (3 rodadas)"
  },
  "ui.hud.recarga_longa_8_rodadas": {
    "en": "Long Cooldown (8 rounds)",
    "pt": "Recarga Longa (8 rodadas)"
  },
  "ui.hud.recarga_muito_longa_10_rodadas": {
    "en": "Very Long Cooldown (10 rounds)",
    "pt": "Recarga Muito Longa (10 rodadas)"
  },
  "ui.hud.recupera_ouro": {
    "en": "You may recover the gold.",
    "pt": "Pode recuperar o ouro."
  },
  "ui.hud.regeneracao": {
    "en": "REGENERATION",
    "pt": "REGENERAÇÃO"
  },
  "ui.hud.regeneracao_divina": {
    "en": "Divine Regeneration",
    "pt": "Regeneração Divina"
  },
  "ui.hud.resistencia": {
    "en": "RESISTANCE",
    "pt": "RESISTÊNCIA"
  },
  "ui.hud.resistencia_absoluta": {
    "en": "Absolute Resilience",
    "pt": "Resistência Absoluta"
  },
  "ui.hud.resistir": {
    "en": "RESIST",
    "pt": "RESISTIR"
  },
  "ui.hud.resistiu_ao_veneno": {
    "en": "RESISTED THE POISON",
    "pt": "RESISTIU AO VENENO"
  },
  "ui.hud.restaurar_mestre_do_jogo": {
    "en": "Restore Game Master",
    "pt": "Restaurar Mestre do Jogo"
  },
  "ui.hud.resultado_area": {
    "en": "AREA",
    "pt": "ÁREA"
  },
  "ui.hud.revela_a_ficha_completa_de_qualquer_inimig": {
    "en": "While the Bard is alive in the dungeon, the party can open any enemy's full stat block with right-click or touch and hold.",
    "pt": "Enquanto o Bardo estiver vivo na masmorra, o grupo pode abrir a ficha completa dos inimigos com clique direito ou toque prolongado."
  },
  "ui.hud.sair": {
    "en": "exit",
    "pt": "sair"
  },
  "ui.hud.sangue_frio": {
    "en": "Cold Blood",
    "pt": "Sangue Frio"
  },
  "ui.hud.segunda_mao": {
    "en": "off hand",
    "pt": "2ª mão"
  },
  "ui.hud.selecionar_alvo": {
    "en": "Select Target",
    "pt": "Selecionar Alvo"
  },
  "ui.hud.selecione_casa": {
    "en": "pick the square",
    "pt": "selecione a casa"
  },
  "ui.hud.selecione_um_inimigo_destacado_dentro_do_a": {
    "en": "Select a highlighted enemy within range.",
    "pt": "Selecione um inimigo destacado dentro do alcance."
  },
  "ui.hud.selecione_uma_casa_adjacente_ao_luccas": {
    "en": "⚠ Select a square adjacent to Luccas.",
    "pt": "⚠ Selecione uma casa adjacente ao Luccas."
  },
  "ui.hud.sem_aliado": {
    "en": "No ally available.",
    "pt": "Nenhum aliado disponível."
  },
  "ui.hud.sem_aliado_adjacente": {
    "en": "No adjacent ally.",
    "pt": "Nenhum aliado adjacente."
  },
  "ui.hud.sem_aliado_raio4": {
    "en": "No ally within 4 squares.",
    "pt": "Nenhum aliado a até 4 quadrados."
  },
  "ui.hud.sem_alvo": {
    "en": "No target available.",
    "pt": "Nenhum alvo disponível."
  },
  "ui.hud.sem_armadura": {
    "en": "No Armor",
    "pt": "Sem Armadura"
  },
  "ui.hud.sem_masmorra_carregada": {
    "en": "No dungeon loaded.",
    "pt": "Sem masmorra carregada."
  },
  "ui.hud.sem_recursos": {
    "en": "no resources",
    "pt": "sem recursos"
  },
  "ui.hud.sem_venenos": {
    "en": "no poisons",
    "pt": "sem venenos"
  },
  "ui.hud.servos": {
    "en": "💀 Minions",
    "pt": "💀 Servos"
  },
  "ui.hud.servos_de": {
    "en": "💀 {nome}'s Minions",
    "pt": "💀 Servos de {nome}"
  },
  "ui.hud.sigla_ca": {
    "en": "AC",
    "pt": "CA"
  },
  "ui.hud.sigla_nd": {
    "en": "CR",
    "pt": "ND"
  },
  "ui.hud.sigla_xp": {
    "en": "XP",
    "pt": "XP"
  },
  "ui.hud.so_no_seu_turno": {
    "en": "Only on your turn.",
    "pt": "Só no seu turno."
  },
  "ui.hud.sucesso_criatura_animada": {
    "en": "✅ SUCCESS — Creature animated!",
    "pt": "✅ SUCESSO — Criatura animada!"
  },
  "ui.hud.tag_automatica": {
    "en": "AUTOMATIC",
    "pt": "AUTOMÁTICA"
  },
  "ui.hud.tag_item": {
    "en": "ITEM",
    "pt": "ITEM"
  },
  "ui.hud.tatica_defensiva": {
    "en": "Defensive Tactic",
    "pt": "Tática Defensiva"
  },
  "ui.hud.teste_de_vontade": {
    "en": "WILL SAVE",
    "pt": "TESTE DE VONTADE"
  },
  "ui.hud.three_indisponivel": {
    "en": "⚠ Three.js unavailable — check your internet connection.",
    "pt": "⚠ Three.js não disponível — verifique a conexão de internet."
  },
  "ui.hud.toggle3d_title": {
    "en": "Toggle 3D / 2D view",
    "pt": "Alternar visão 3D / 2D"
  },
  "ui.hud.turno_1": {
    "en": "Round 1",
    "pt": "Turno 1"
  },
  "ui.hud.uma_parede_bloqueia_a_linha_de_tiro": {
    "en": "🧱 A wall blocks the line of fire!",
    "pt": "🧱 Uma parede bloqueia a linha de tiro!"
  },
  "ui.hud.movimento_bloqueado": {
    "en": "Movement is blocked.",
    "pt": "O movimento está bloqueado."
  },
  "ui.hud.uma_parede_ou_porta_fechada_bloqueia_o_ata": {
    "en": "A wall or closed door blocks the attack.",
    "pt": "Uma parede ou porta fechada bloqueia o ataque."
  },
  "ui.hud.unidade": {
    "en": "UNITS",
    "pt": "UNIDADE"
  },
  "ui.hud.usada": {
    "en": "used",
    "pt": "usada"
  },
  "ui.hud.vantagem": {
    "en": "ADVANTAGE",
    "pt": "VANTAGEM"
  },
  "ui.hud.visao_mais": {
    "en": "👁️ Sight +{n} squares",
    "pt": "👁️ Visão +{n} quadrados"
  },
  "ui.hud.voltar_slide": {
    "en": "‹ Back",
    "pt": "‹ Voltar"
  },
  "ui.hud.xama": {
    "en": "Shaman",
    "pt": "Xamã"
  },
  "ui.instrumento.custo": {
    "en": "Cost",
    "pt": "Custo"
  },
  "ui.instrumento.custo_cancao": {
    "en": "same as the Heroic Song",
    "pt": "igual ao da Canção Heroica"
  },
  "ui.instrumento.dano_sonoro": {
    "en": "{dano} sonic",
    "pt": "{dano} sonoro"
  },
  "ui.instrumento.direcao": {
    "en": "DIRECTION",
    "pt": "DIREÇÃO"
  },
  "ui.instrumento.duas_maos": {
    "en": "2 hands — attack OR play in the same turn",
    "pt": "2 mãos — atacar OU tocar no mesmo turno"
  },
  "ui.instrumento.encore_menor": {
    "en": "🎶 Minor Encore!",
    "pt": "🎶 Encore Menor!"
  },
  "ui.instrumento.encore_count": {
    "en": "🎶 The cascade rolled 12 a total of {n} time(s).",
    "pt": "🎶 A cascata tirou 12 um total de {n} vez(es)."
  },
  "ui.instrumento.encore_explicacao": {
    "en": "The first 12 rolls two extra results, and both effects apply. On normal Bagpipes, extra 12s count toward Minor Encore but do not add more rolls. Runic Bagpipes roll two more whenever an extra result is 12.",
    "pt": "O primeiro 12 gera dois resultados extras, e os dois efeitos são aplicados. Na Gaita comum, 12 nos extras conta para o Encore Menor, mas não gera novas jogadas. Na Gaita Rúnica, cada 12 extra gera mais dois resultados."
  },
  "ui.instrumento.encore_ajuda_titulo": {
    "en": "What are Encore, Minor Encore, and Great Encore?",
    "pt": "O que são Encore, Encore Menor e Grande Encore?"
  },
  "ui.instrumento.escolha_alvo": {
    "en": "{icone} {nome} — Choose the target (range {alcance}sq)",
    "pt": "{icone} {nome} — Escolha o alvo (alcance {alcance}q)"
  },
  "ui.instrumento.escolha_de_direcao_cancelada": {
    "en": "Direction choice cancelled.",
    "pt": "Escolha de direção cancelada."
  },
  "ui.instrumento.escolha_uma_das_quatro_casas_ortogonais": {
    "en": "Choose a square on one of the four orthogonal lines.",
    "pt": "Escolha uma casa em uma das quatro linhas ortogonais."
  },
  "ui.instrumento.escolha_uma_das_oito_casas_ao_redor_do_bar": {
    "en": "Choose one of the eight squares around the bard.",
    "pt": "Escolha uma das oito casas ao redor do bardo."
  },
  "ui.instrumento.escolher_direcao": {
    "en": "CHOOSE DIRECTION",
    "pt": "ESCOLHER DIREÇÃO"
  },
  "ui.instrumento.grande_encore": {
    "en": "🎺 GRAND ENCORE!",
    "pt": "🎺 GRANDE ENCORE!"
  },
  "ui.instrumento.grande_encore_desc": {
    "en": "Runic Bagpipes only: the third 12 grants allies under the Heroic Song zero Hunger/Thirst and spell costs for 1d4 rounds.",
    "pt": "Só com a Gaita Rúnica: o terceiro 12 faz os aliados sob a Canção Heroica não pagarem Fome, Sede nem custo de magia por 1d4 rodadas."
  },
  "ui.instrumento.chicote_encore_title": {
    "en": "The Encore Whip answers the melody",
    "pt": "O Chicote do Encore responde à melodia"
  },
  "ui.instrumento.chicote_encore_roll": {
    "en": "Initial Improvisation roll: {roll}.",
    "pt": "Resultado inicial do Improviso: {roll}."
  },
  "ui.instrumento.chicote_encore_prompt": {
    "en": "Replace this result with an Encore, or keep it?",
    "pt": "Substituir este resultado por um Encore ou mantê-lo?"
  },
  "ui.instrumento.chicote_encore_great_prompt": {
    "en": "Turn this natural Encore into a Great Encore, or keep the normal Encore?",
    "pt": "Transformar este Encore natural em Grande Encore ou manter o Encore normal?"
  },
  "ui.instrumento.chicote_encore_force": {
    "en": "Force Encore",
    "pt": "Forçar Encore"
  },
  "ui.instrumento.chicote_encore_great": {
    "en": "Make it Great Encore",
    "pt": "Transformar em Grande Encore"
  },
  "ui.instrumento.chicote_encore_keep": {
    "en": "Keep result",
    "pt": "Manter resultado"
  },
  "ui.instrumento.chicote_encore_cooldown": {
    "en": "Using this choice starts a {rounds}-round cooldown.",
    "pt": "Usar esta escolha inicia uma recarga de {rounds} rodadas."
  },
  "ui.item.voto_guardiao_title": {
    "en": "Guardian Vow",
    "pt": "Voto Guardião"
  },
  "ui.item.voto_guardiao_prompt": {
    "en": "The mace can restore 1d6 HP to you or a nearby ally. Choose a living hero within 2 squares.",
    "pt": "A maça pode restaurar 1d6 PV seus ou de um aliado próximo. Escolha um herói vivo a até 2 casas."
  },
  "ui.item.voto_guardiao_you": {
    "en": "You",
    "pt": "Você"
  },
  "ui.item.voto_guardiao_decline": {
    "en": "Save the healing",
    "pt": "Guardar a cura"
  },
  "ui.item.voto_guardiao_cooldown": {
    "en": "The power recharges in {rounds} rounds.",
    "pt": "O poder recarrega em {rounds} rodadas."
  },
  "ui.item.veredito_radiante_title": {
    "en": "Radiant Verdict",
    "pt": "Veredito Radiante"
  },
  "ui.item.veredito_radiante_prompt": {
    "en": "Use {weapon} to unleash 2d8 holy damage on {target}?",
    "pt": "Usar {weapon} para liberar 2d8 de dano sagrado contra {target}?"
  },
  "ui.item.veredito_radiante_use": {
    "en": "Unleash the verdict",
    "pt": "Liberar o veredito"
  },
  "ui.item.veredito_radiante_save": {
    "en": "Save the power",
    "pt": "Guardar o poder"
  },
  "ui.item.veredito_radiante_cooldown": {
    "en": "Choosing this power starts a {rounds}-round cooldown.",
    "pt": "Escolher este poder inicia uma recarga de {rounds} rodadas."
  },
  "ui.item.veredito_radiante_die": {
    "en": "Radiant Verdict",
    "pt": "Veredito Radiante"
  },
  "ui.item.espada_juramento_prompt": {
    "en": "{atacante} would deal {dano} damage to {aliado}, who is within 3 squares. Use the Unbroken Oath to reduce the damage by 1d6?",
    "pt": "{atacante} causaria {dano} de dano a {aliado}, que está a até 3 casas. Usar a Proteção do Juramento para reduzir esse dano em 1d6?"
  },
  "ui.item.espada_juramento_die": {
    "en": "Unbroken Oath protection",
    "pt": "Proteção do Juramento"
  },
  "ui.item.medalhao_intercessao_prompt": {
    "en": "{atacante} would deal {dano} damage to {aliado}, within {alcance} squares. Use the Medal of Intercession to reduce it by 1d4+2?",
    "pt": "{atacante} causaria {dano} de dano a {aliado}, a até {alcance} casas. Usar o Medalhão da Intercessão para reduzir o dano em 1d4+2?"
  },
  "ui.item.medalhao_intercessao_die": {
    "en": "Medal of Intercession",
    "pt": "Medalhão da Intercessão"
  },
  "narracao.medalhao_intercessao_reduz": {
    "en": "{clerigo} invokes the Medal of Intercession and reduces the damage to {aliado} by {reducao}.",
    "pt": "{clerigo} invoca o Medalhão da Intercessão e reduz em {reducao} o dano sofrido por {aliado}."
  },
  "narracao.reliquario_misericordia_ativa": {
    "en": "{curador} invokes the Reliquary of Mercy. {alvos} gain a barrier that reduces physical damage by 3 for 2 rounds.",
    "pt": "{curador} invoca o Relicário da Misericórdia. {alvos} recebem uma barreira que reduz em 3 o dano físico por 2 rodadas."
  },
  "narracao.manto_misericordia_cura": {
    "en": "The Mantle of Celestial Mercy adds {bonus} healing to {alvo}.",
    "pt": "O Manto da Misericórdia Celestial acrescenta {bonus} de cura para {alvo}."
  },
  "narracao.manto_misericordia_area": {
    "en": "The Mantle of Celestial Mercy adds 1d8 healing to each ally healed by Mass Heal: {alvos}.",
    "pt": "O Manto da Misericórdia Celestial acrescenta 1d8 de cura a cada aliado curado pela Cura em Massa: {alvos}."
  },
  "erro.manto_misericordia_recarga": {
    "en": "The Mantle of Celestial Mercy is unavailable or still recharging.",
    "pt": "O Manto da Misericórdia Celestial está indisponível ou ainda recarregando."
  },
  "narracao.reliquario_misericordia_termina": {
    "en": "The Mercy Barrier around {alvo} fades.",
    "pt": "A Barreira da Misericórdia ao redor de {alvo} desaparece."
  },
  "ui.instrumento.encore_menor_desc": {
    "en": "The second 12 grants you and living allies within 5 squares, for this round, 1 less Hunger and Thirst per cost. Mages and Clerics also get one free spell.",
    "pt": "O segundo 12 concede a você e aos aliados vivos em até 5 casas, nesta rodada, -1 de Fome e Sede por custo. Magos e Clérigos também recebem uma magia grátis."
  },
  "ui.instrumento.improviso_resultado_2": {
    "en": "The Bard is Out of Tune: -1 to attacks and instrument save DC for 1 round.",
    "pt": "O Bardo fica Desafinado: -1 em ataques e na CD de instrumentos por 1 rodada."
  },
  "ui.instrumento.improviso_resultado_3": {
    "en": "The note fizzles. No effect.",
    "pt": "A nota falha. Nenhum efeito."
  },
  "ui.instrumento.improviso_resultado_4": {
    "en": "For 1 round, a melee monster that hits the Bard takes sonic damage.",
    "pt": "Por 1 rodada, monstros que acertarem o Bardo em corpo a corpo sofrem dano sonoro."
  },
  "ui.instrumento.improviso_resultado_5": {
    "en": "For 1 round, when a nearby ally hits an enemy also next to the Bard, the Bard makes a free basic counterattack.",
    "pt": "Por 1 rodada, quando um aliado próximo acerta um inimigo também adjacente ao Bardo, o Bardo faz um contra-ataque básico grátis."
  },
  "ui.instrumento.improviso_resultado_6": {
    "en": "For 1 round, each successful basic attack by the Bard echoes on the same target for a fraction of its damage.",
    "pt": "Por 1 rodada, cada ataque básico acertado pelo Bardo ecoa no mesmo alvo e causa uma fração do dano."
  },
  "ui.instrumento.improviso_nome_7": {"en": "Cutting Note", "pt": "Nota Cortante"},
  "ui.instrumento.improviso_nome_9": {"en": "Requiem", "pt": "Réquiem"},
  "ui.instrumento.improviso_nome_11": {"en": "General's Call", "pt": "Chamado do General"},
  "ui.instrumento.improviso_stat_alcance": {"en": "Range {n} squares", "pt": "Alcance de {n} casas"},
  "ui.instrumento.improviso_stat_raio": {"en": "Radius {n} squares", "pt": "Raio de {n} casas"},
  "ui.instrumento.improviso_stat_cone": {"en": "Cone {n} squares long", "pt": "Cone de {n} casas de comprimento"},
  "ui.instrumento.improviso_stat_dano": {"en": "{n} damage", "pt": "{n} de dano"},
  "ui.instrumento.improviso_stat_fracao": {"en": "Echo deals {n}% of damage", "pt": "Eco causa {n}% do dano"},
  "ui.instrumento.improviso_resultado_7": {
    "en": "Choose an orthogonal direction: a sonic blade hits enemies in that line. A successful Reflex save halves the damage.",
    "pt": "Escolha uma direção ortogonal: uma lâmina sonora atinge inimigos na linha. Sucesso em Reflexos reduz o dano à metade."
  },
  "ui.instrumento.improviso_resultado_8": {
    "en": "A sonic blast hits enemies near the Bard. Reflex halves the damage; a failed save also causes a push (or movement loss, depending on tier).",
    "pt": "Uma onda sonora atinge inimigos próximos do Bardo. Reflexos reduz o dano à metade; falhar também causa empurrão (ou perda de movimento, conforme o nível)."
  },
  "ui.instrumento.improviso_resultado_9": {
    "en": "Choose an enemy in range: a successful Will save avoids the Requiem's immediate first pulse; failure deals damage.",
    "pt": "Escolha um inimigo ao alcance: sucesso em Vontade evita o primeiro pulso imediato do Réquiem; falha causa dano."
  },
  "ui.instrumento.improviso_resultado_10": {
    "en": "For 1 round, attributes boosted by an active Heroic Song gain +1. Requires the Song to be active.",
    "pt": "Por 1 rodada, atributos reforçados por uma Canção Heroica ativa recebem +1. A Canção precisa estar ativa."
  },
  "ui.instrumento.improviso_resultado_11": {
    "en": "Choose a direction for a cone: failed Will saves cause fear and a larger movement penalty; success causes a smaller penalty.",
    "pt": "Escolha a direção de um cone: falhar em Vontade causa medo e uma penalidade maior de movimento; sucesso causa uma penalidade menor."
  },
  "ui.instrumento.improviso_resultado_12": {
    "en": "Encore: roll two extra 2d6 results and apply both. Runic Bagpipes chain another Encore if either extra result is 12.",
    "pt": "Encore: role mais dois resultados de 2d6 e aplique ambos. Na Gaita Rúnica, se algum extra também for 12, role mais dois."
  },
  "ui.instrumento.habilidade_de_instrumento_cancelada": {
    "en": "Instrument ability cancelled.",
    "pt": "Habilidade de instrumento cancelada."
  },
  "ui.instrumento.improviso_direcao": {
    "en": "Improvisation — Direction",
    "pt": "Improviso — Direção"
  },
  "ui.instrumento.inimigo": {
    "en": "ENEMY",
    "pt": "INIMIGO"
  },
  "ui.instrumento.inimigo_valido_confirme_para_usar": {
    "en": "Valid enemy — confirm to use.",
    "pt": "Inimigo válido — confirme para usar."
  },
  "ui.instrumento.instrumento": {
    "en": "Instrument",
    "pt": "Instrumento"
  },
  "ui.instrumento.instrumento_2": {
    "en": "INSTRUMENT",
    "pt": "INSTRUMENTO"
  },
  "ui.instrumento.nada_aconteceu": {
    "en": "Nothing happened.",
    "pt": "Nada aconteceu."
  },
  "ui.instrumento.passivo_sufixo": {
    "en": " · PASSIVE",
    "pt": " · PASSIVO"
  },
  "ui.instrumento.quadrados": {
    "en": "{n} squares",
    "pt": "{n} quadrados"
  },
  "ui.instrumento.raio": {
    "en": "Radius",
    "pt": "Raio"
  },
  "ui.instrumento.rodadas": {
    "en": "{n} rounds",
    "pt": "{n} rodadas"
  },
  "ui.instrumento.rotulo_tipo": {
    "en": "INSTRUMENT",
    "pt": "INSTRUMENTO"
  },
  "ui.instrumento.selecione_inimigo_alcance": {
    "en": "Select a highlighted enemy · range {alcance}sq.",
    "pt": "Selecione um inimigo destacado · alcance {alcance}q."
  },
  "ui.instrumento.selecione_um_inimigo_destacado": {
    "en": "Select a highlighted enemy.",
    "pt": "Selecione um inimigo destacado."
  },
  "ui.instrumento.selecione_um_inimigo_destacado_dentro_do_a": {
    "en": "Select a highlighted enemy within range.",
    "pt": "Selecione um inimigo destacado dentro do alcance."
  },
  "ui.instrumento.selecione_uma_das_oito_casas_ao_redor_do_b": {
    "en": "Select one of the eight squares around the bard.",
    "pt": "Selecione uma das oito casas ao redor do bardo."
  },
  "ui.instrumento.selecione_uma_das_quatro_casas_ortogonais": {
    "en": "Hover a line, then click any square along its path.",
    "pt": "Passe o cursor sobre uma linha e clique em qualquer casa do trajeto."
  },
  "ui.instrumento.sem_inimigo_raio": {
    "en": "No enemy within {n} squares.",
    "pt": "Nenhum inimigo a até {n} quadrados."
  },
  "ui.instrumento.uma_mao": {
    "en": "1 hand — attack AND play in the same turn",
    "pt": "1 mão — atacar E tocar no mesmo turno"
  },
  "ui.inv.bau_compartilhado_caixa": {
    "en": "SHARED CHEST",
    "pt": "BAÚ COMPARTILHADO"
  },
  "ui.inv.bau_heroi": {
    "en": "Hero's chest",
    "pt": "Baú do herói"
  },
  "ui.inv.bau_heroi_caixa": {
    "en": "HERO'S CHEST",
    "pt": "BAÚ DO HERÓI"
  },
  "ui.inv.bloqueado_duas_maos": {
    "en": "Blocked — two-handed weapon equipped",
    "pt": "Bloqueado — arma de duas mãos equipada"
  },
  "ui.inv.comparado": {
    "en": "COMPARED TO EQUIPPED",
    "pt": "COMPARADO AO EQUIPADO"
  },
  "ui.inv.decorar_quarto": {
    "en": "🛏️ Decorate room",
    "pt": "🛏️ Decorar quarto"
  },
  "ui.inv.depositar": {
    "en": "Deposit",
    "pt": "Depositar"
  },
  "ui.inv.desequipar_bota_alada_aviso": {
    "en": "You are flying at altitude {altura}. Removing the Winged Boot will make you fall and take {expressao} damage. Do you really want to continue?",
    "pt": "Você está voando na altura {altura}. Desequipar a Bota Alada fará você cair e sofrer {expressao} de dano. Deseja mesmo continuar?"
  },
  "ui.inv.desequipar_bota_alada_titulo": {
    "en": "Remove Winged Boot?",
    "pt": "Desequipar Bota Alada?"
  },
  "ui.inv.dica_do_bau": {
    "en": "Click an item in the chest to send it to your bag.",
    "pt": "Clique num item do baú para mandá-lo para a bolsa."
  },
  "ui.inv.dica_para_o_bau": {
    "en": "Click an item to select it and click a chest slot to store it — or drag it.",
    "pt": "Clique num item para selecionar e clique num espaço do baú para guardar — ou arraste."
  },
  "ui.inv.doses_restantes": {
    "en": "Doses left",
    "pt": "Doses restantes"
  },
  "ui.inv.buscar_bolsa": {
    "en": "Search bag…",
    "pt": "Buscar na bolsa…"
  },
  "ui.inv.ordenar_bolsa": {
    "en": "Sort",
    "pt": "Ordenar"
  },
  "ui.inv.ordenar_bolsa_dica": {
    "en": "Sort the bag by type and name",
    "pt": "Ordena a bolsa por tipo e nome"
  },
  "ui.inv.espaco_vazio": {
    "en": "Empty slot",
    "pt": "Espaço vazio"
  },
  "ui.inv.gamepad_acao_hint": {
    "en": "🎮 Right stick: choose · Confirm: apply",
    "pt": "🎮 Segundo direcional: escolher · Confirmar: aplicar"
  },
  "ui.inv.gamepad_usar": {
    "en": "USE",
    "pt": "USAR"
  },
  "ui.inv.inventario": {
    "en": "Inventory",
    "pt": "Inventário"
  },
  "ui.inv.municao_aria": {
    "en": "{n} projectiles left",
    "pt": "{n} projéteis restantes"
  },
  "ui.inv.quantidade_ouro": {
    "en": "Amount of gold",
    "pt": "Quantidade de ouro"
  },
  "ui.inv.slot.armor": {
    "en": "Armour",
    "pt": "Armadura"
  },
  "ui.inv.slot.boots": {
    "en": "Boots",
    "pt": "Bota"
  },
  "ui.inv.slot.head": {
    "en": "Helmet",
    "pt": "Elmo"
  },
  "ui.inv.slot.item1": {
    "en": "Magic Item 1",
    "pt": "Item Mágico 1"
  },
  "ui.inv.slot.item2": {
    "en": "Magic Item 2",
    "pt": "Item Mágico 2"
  },
  "ui.inv.slot.magico1": {
    "en": "Magic Item 1",
    "pt": "Item Mágico 1"
  },
  "ui.inv.slot.magico2": {
    "en": "Magic Item 2",
    "pt": "Item Mágico 2"
  },
  "ui.inv.slot.off_hand": {
    "en": "Off hand / shield",
    "pt": "Mão esquerda / escudo"
  },
  "ui.inv.slot.ring1": {
    "en": "Ring 1",
    "pt": "Anel 1"
  },
  "ui.inv.slot.ring2": {
    "en": "Ring 2",
    "pt": "Anel 2"
  },
  "ui.inv.slot.secundario": {
    "en": "Off hand / shield",
    "pt": "Mão esquerda / escudo"
  },
  "ui.inv.slot.weapon": {
    "en": "Weapon",
    "pt": "Arma"
  },
  "ui.inv.somente_leitura": {
    "en": "(read only)",
    "pt": "(somente leitura)"
  },
  "ui.inv.titulo": {
    "en": "INVENTORY",
    "pt": "INVENTÁRIO"
  },
  "ui.inv.auto_arrow.title": {
    "en": "Automatic arrow equip",
    "pt": "Equipar flechas automaticamente"
  },
  "ui.inv.auto_arrow.enabled": {
    "en": "Enable",
    "pt": "Ativar"
  },
  "ui.inv.auto_arrow.status_enabled": {
    "en": "On",
    "pt": "Ativado"
  },
  "ui.inv.auto_arrow.status_disabled": {
    "en": "Off",
    "pt": "Desativado"
  },
  "ui.inv.auto_arrow.hint": {
    "en": "When the equipped quiver runs out, the next available type is equipped in this order.",
    "pt": "Quando acabarem as flechas equipadas, o próximo tipo disponível será equipado nesta ordem."
  },
  "ui.inv.auto_arrow.normal": {
    "en": "Normal arrows",
    "pt": "Flechas comuns"
  },
  "ui.inv.auto_arrow.fire": {
    "en": "Fire arrows",
    "pt": "Flechas incendiárias"
  },
  "ui.inv.auto_arrow.silver": {
    "en": "Silver arrows",
    "pt": "Flechas de prata"
  },
  "ui.inv.auto_arrow.explosive": {
    "en": "Explosive arrows",
    "pt": "Flechas explosivas"
  },
  "ui.inv.auto_arrow.magic": {
    "en": "Magic arrows +1",
    "pt": "Flechas mágicas +1"
  },
  "ui.inv.auto_arrow.magic_2": {
    "en": "Magic arrows +2",
    "pt": "Flechas mágicas +2"
  },
  "ui.inv.auto_arrow.actus": {
    "en": "Actus Crystal arrows",
    "pt": "Flechas de Cristal Actus"
  },
  "ui.inv.auto_arrow.fragmentation": {
    "en": "Fragmentation Crystal arrows",
    "pt": "Flechas de Cristal de Fragmentação"
  },
  "ui.inv.auto_arrow.up": {
    "en": "Move up",
    "pt": "Mover para cima"
  },
  "ui.inv.auto_arrow.down": {
    "en": "Move down",
    "pt": "Mover para baixo"
  },
  "ui.item.acao_bonus_fica_oculto_ate_o_fim_do_turno": {
    "en": "Bonus action. You stay hidden until the end of the turn; your next attack has advantage.",
    "pt": "Ação bônus. Fica oculto até o fim do turno; o próximo ataque tem vantagem."
  },
  "ui.item.adaga.nome": {
    "en": "Dagger",
    "pt": "Adaga"
  },
  "ui.item.adaga_secundaria.nome": {
    "en": "Off-hand Dagger",
    "pt": "Adaga Secundária"
  },
  "ui.item.agua_benta.desc": {
    "en": "Throw (4 sq., DEX attack). Deals 2d6 holy damage and creates a holy zone for 2 rounds.",
    "pt": "Arremesse (4 quad., ataque por DES). Causa 2d6 de dano sagrado e cria uma zona sagrada por 2 rodadas."
  },
  "ui.item.agua_fresca.nome": {
    "en": "Fresh Water",
    "pt": "Água Fresca"
  },
  "ui.item.alcance_especial.alabarda": {
    "en": "2 adjacent squares + 1 adjacent diagonal",
    "pt": "2 casas adjacentes + 1 diagonal adjacente"
  },
  "ui.item.alcance_especial.chicote": {
    "en": "2 adjacent squares + 1 adjacent diagonal",
    "pt": "2 quadrados adjacentes + 1 diagonal adjacente"
  },
  "ui.item.alcance_especial.lanca_curta": {
    "en": "All 8 adjacent squares",
    "pt": "Todos os 8 quadrados adjacentes"
  },
  "ui.item.alcance_especial.lanca_longa": {
    "en": "2 adjacent squares + 1 adjacent diagonal",
    "pt": "2 casas adjacentes + 1 diagonal adjacente"
  },
  "ui.item.arco_longo.nome": {
    "en": "Long Bow",
    "pt": "Arco Longo"
  },
  "ui.item.armadura_batalha.nome": {
    "en": "Battle Armour",
    "pt": "Armadura de Batalha"
  },
  "ui.item.armadura_cat.leve": {
    "en": "Light",
    "pt": "Leve"
  },
  "ui.item.armadura_cat.media": {
    "en": "Medium",
    "pt": "Média"
  },
  "ui.item.armadura_cat.pesada": {
    "en": "Heavy",
    "pt": "Pesada"
  },
  "ui.item.armadura_couro.nome": {
    "en": "Leather Armour",
    "pt": "Armadura de Couro"
  },
  "ui.item.armadura_runica.barreira_arcana.desc": {
    "en": "Reduces all damage taken by 5 for 5 rounds.",
    "pt": "Reduz em 5 todo dano recebido por 5 rodadas."
  },
  "ui.item.armadura_runica.protecao_energia.desc": {
    "en": "Absorbs up to 10 damage per round from fire, cold, electricity, acid, water, or holy damage for 5 rounds.",
    "pt": "Absorve até 10 de dano por rodada de fogo, gelo, eletricidade, ácido, água ou dano sagrado por 5 rodadas."
  },
  "ui.item.banquete_frasco.nome": {
    "en": "Feast in a Flask",
    "pt": "Banquete em Frasco"
  },
  "ui.item.besta_leve.nome": {
    "en": "Light Crossbow",
    "pt": "Besta Leve"
  },
  "ui.item.besta_mao.nome": {
    "en": "Hand Crossbow",
    "pt": "Besta de Mão"
  },
  "ui.item.bolsa_dimensao.desc": {
    "en": "+6 free inventory slots.",
    "pt": "+6 slots de inventário livre."
  },
  "ui.item.bolsa_dimensao.nome": {
    "en": "Bag of Holding",
    "pt": "Bolsa de Dimensão"
  },
  "ui.item.bomba_fumaca.desc": {
    "en": "Area (radius 1, range 4). Creates darkness for 2 rounds — blocks sight and covers the retreat. No damage.",
    "pt": "Área (raio 1, alcance 4). Cria escuridão por 2 rodadas — bloqueia a visão e cobre o recuo. Sem dano."
  },
  "ui.item.bomba_flash.desc": {
    "en": "Single-target throw (range 5, attack roll). On a hit, the target's next attack gets −2 and disadvantage.",
    "pt": "Arremesso contra alvo único (alcance 5, jogada de ataque). Ao acertar, o próximo ataque do alvo recebe −2 e desvantagem."
  },
  "ui.mira.reage.choque": {
    "en": "⚡ Shock: conducts through the water ({n} tiles)",
    "pt": "⚡ Choque: conduz pela água ({n} casas)"
  },
  "ui.mira.reage.ignicao": {
    "en": "🔥 Ignition: the pitch catches fire ({n} tiles)",
    "pt": "🔥 Ignição: o piche pega fogo ({n} casas)"
  },
  "ui.mira.reage.congelar": {
    "en": "❄️ Freeze: {n} tile(s) freeze over",
    "pt": "❄️ Congelamento: {n} casa(s) congelam"
  },
  "ui.mira.reage.gas": {
    "en": "💥 Explosion: the gas detonates ({n} tiles)",
    "pt": "💥 Explosão: o gás detona ({n} casas)"
  },
  "ui.mira.reage.derreter": {
    "en": "💧 Thaw: the ice melts into water ({n} tiles)",
    "pt": "💧 Degelo: o gelo derrete em água ({n} casas)"
  },
  "ui.reacao.casa.gelo": {
    "en": "Ice: fire melts it into shallow water.",
    "pt": "Gelo: o fogo o derrete em água rasa."
  },
  "ui.item.frasco_piche.desc": {
    "en": "Area (radius 1, range 4). Spreads pitch over 3×3 tiles for 4 rounds; crossing costs 2 movement points and the ground is FLAMMABLE. No damage.",
    "pt": "Área (raio 1, alcance 4). Espalha piche em 3×3 casas por 4 rodadas; atravessar custa 2 pontos de movimento e o chão fica INFLAMÁVEL. Sem dano."
  },
  "ui.item.solucao_mecanismo.preview_titulo": {
    "en": "Solution of the Mechanism",
    "pt": "Solução do Mecanismo"
  },
  "ui.item.solucao_mecanismo.preview_texto": {
    "en": "The highlighted 3-square area around your hero will be checked. Confirm to spend the item and bonus action; cancel to keep both.",
    "pt": "A área destacada de 3 casas ao redor do herói será verificada. Confirme para gastar o item e a ação bônus; cancelar preserva os dois."
  },
  "ui.item.solucao_mecanismo.confirmar": {
    "en": "Confirm use",
    "pt": "Confirmar uso"
  },
  "ui.item.solucao_mecanismo.cancelar": {
    "en": "Cancel",
    "pt": "Cancelar"
  },
  "ui.item.solucao_mecanismo.posicao_atualizada": {
    "en": "Your hero moved. The highlighted area has been updated; confirm again to use the item.",
    "pt": "Seu herói mudou de posição. A área destacada foi atualizada; confirme novamente para usar o item."
  },
  "ui.item.bomba_incendiaria.desc": {
    "en": "Area (radius 1, range 4). 2d6 fire, Reflex DC 12 (half).",
    "pt": "Área (raio 1, alcance 4). 2d6 de fogo, Reflexos CD 12 (metade)."
  },
  "ui.item.cajado.nome": {
    "en": "Staff",
    "pt": "Cajado"
  },
  "ui.item.carne_seca.nome": {
    "en": "Dried Meat",
    "pt": "Carne Seca"
  },
  "ui.item.cerveja_ana.nome": {
    "en": "Dwarven Ale",
    "pt": "Cerveja Anã"
  },
  "ui.item.cola_alquimica.desc": {
    "en": "Throw (4 sq., DEX attack). The target rolls Reflex DC 15; on a failure it loses all movement for 2 rounds.",
    "pt": "Arremesse (4 quad., ataque por DES). O alvo testa Reflexos CD 15; se falhar, perde todo o movimento por 2 rodadas."
  },
  "ui.item.cola_alquimica_superior.nome": {
    "en": "Superior Alchemical Glue",
    "pt": "Cola Alquímica Superior"
  },
  "ui.item.cola_alquimica_superior.desc": {
    "en": "Throw (4 sq., DEX attack). The target rolls Reflex DC 18; on a failure it loses all movement for 2 rounds.",
    "pt": "Arremesse (4 quad., ataque por DES). O alvo testa Reflexos CD 18; se falhar, perde todo o movimento por 2 rodadas."
  },
  "ui.item.cota_malha.nome": {
    "en": "Chain Mail",
    "pt": "Cota de Malha"
  },
  "ui.item.couro_leve.nome": {
    "en": "Light Leather",
    "pt": "Couro Leve"
  },
  "ui.item.desc.adjacente": {
    "en": "Adjacent",
    "pt": "Adjacente"
  },
  "ui.item.desc.alcance": {
    "en": "Range {n}",
    "pt": "Alcance {n}"
  },
  "ui.item.desc.alcance_adjacentes": {
    "en": "Range: every adjacent square",
    "pt": "Alcance: todos os quadrados adjacentes"
  },
  "ui.item.desc.alcance_lanca": {
    "en": "Range: 2 orthogonal squares ahead or 1 adjacent diagonal square",
    "pt": "Alcance: 2 casas ortogonais à frente ou 1 casa diagonal adjacente"
  },
  "ui.item.desc.alcance_mangual": {
    "en": "Range: 1 square — any of the 8 adjacent squares, including diagonals",
    "pt": "Alcance: 1 quadrado — qualquer uma das 8 casas adjacentes, incluindo diagonais"
  },
  "ui.item.desc.alcance_mangual_astral": {
    "en": "Astral chain: up to {n} squares in a straight orthogonal or diagonal line, with line of sight",
    "pt": "Corrente astral: até {n} casas em linha reta ortogonal ou diagonal, com linha de visão"
  },
  "ui.item.desc.alcance_todas_direcoes": {
    "en": "Range: {n} squares in any direction, including diagonals",
    "pt": "Alcance: {n} casas em qualquer direção, inclusive diagonais"
  },
  "ui.item.desc.alcance_quad": {
    "en": "Range: {n} sq.",
    "pt": "Alcance: {n} quad."
  },
  "ui.item.desc.alcance_reto": {
    "en": "Range {n} in a straight line",
    "pt": "Alcance {n} em linha reta"
  },
  "ui.item.desc.alcance_reto_diag": {
    "en": "Range {n} straight / {d} diagonal",
    "pt": "Alcance {n} reto / {d} diagonal"
  },
  "ui.item.desc.alcance_txt": {
    "en": "Range: {alcance}",
    "pt": "Alcance: {alcance}"
  },
  "ui.item.desc.area_no_conjurador": {
    "en": "area on the caster",
    "pt": "área no conjurador"
  },
  "ui.item.desc.armadura": {
    "en": "Armour",
    "pt": "Armadura"
  },
  "ui.item.desc.arremesso": {
    "en": "🎯 Throw {n}",
    "pt": "🎯 Arremesso {n}"
  },
  "ui.item.desc.bonus_ca": {
    "en": "AC bonus: +{n}",
    "pt": "Bônus CA: +{n}"
  },
  "ui.item.desc.bonus_visao": {
    "en": "Vision bonus: +{n} sq.",
    "pt": "Bônus visão: +{n} quad."
  },
  "ui.item.desc.ca_mais": {
    "en": "AC +{n}",
    "pt": "CA +{n}"
  },
  "ui.item.desc.cerveja": {
    "en": "+{n} hunger/thirst • -1 attack for 10 rounds",
    "pt": "+{n} fome/sede • -1 ataque por 10 rodadas"
  },
  "ui.item.desc.crit_19_20": {
    "en": "natural critical: 19–20",
    "pt": "crítico natural: 19–20"
  },
  "ui.item.desc.crit_2_5": {
    "en": "Natural 20: ×2.5 damage",
    "pt": "20 natural: dano ×2,5"
  },
  "ui.item.desc.crit_segundo_ataque": {
    "en": "Natural 19/20: second attack",
    "pt": "19/20 natural: segundo ataque"
  },
  "ui.item.desc.crit_triplo": {
    "en": "Natural 20: triple damage",
    "pt": "20 natural: dano triplicado"
  },
  "ui.item.desc.cura_hp": {
    "en": "Heals +{n} HP per use",
    "pt": "Cura +{n} HP por uso"
  },
  "ui.templo.cura_grupo_status": {
    "en": "{pv} HP missing in the party: {custo} coin(s).",
    "pt": "Faltam {pv} PV no grupo: {custo} moeda(s)."
  },
  "ui.templo.cura_grupo_ninguem": {
    "en": "Nobody in the party is hurt.",
    "pt": "Ninguém do grupo está ferido."
  },
  "ui.templo.cura_grupo_titulo": {
    "en": "Partial party heal",
    "pt": "Cura parcial do grupo"
  },
  "ui.templo.cura_grupo_aviso": {
    "en": "Your gold does not cover everything ({custo} coins). With {moedas} coin(s) the Temple heals {pv} HP, starting with whoever needs it most:",
    "pt": "O ouro não cobre tudo ({custo} moedas). Com {moedas} moeda(s) o Templo cura {pv} PV, começando por quem mais precisa:"
  },
  "ui.templo.cura_grupo_linha": {
    "en": "{nome}: {antes} → {depois} / {max} HP",
    "pt": "{nome}: {antes} → {depois} / {max} PV"
  },
  "ui.templo.cura_grupo_sem_cura": {
    "en": "{nome}: {antes} / {max} HP (not healed)",
    "pt": "{nome}: {antes} / {max} PV (sem cura)"
  },
  "ui.templo.cura_grupo_confirmar": {
    "en": "Pay {moedas} coin(s) and heal",
    "pt": "Pagar {moedas} moeda(s) e curar"
  },
  "ui.item.desc.cura_total": {
    "en": "Heals the whole party: 1 coin for every 3 HP missing (rounded down, at least 1). Without enough gold it heals partially, starting with whoever is hurt most.",
    "pt": "Cura todo o grupo: 1 moeda a cada 3 PV que faltam (arredonda para baixo, mínimo 1). Sem ouro suficiente cura parcialmente, começando por quem mais precisa."
  },
  "ui.item.desc.dano": {
    "en": "Damage: {dano}",
    "pt": "Dano: {dano}"
  },
  "ui.item.desc.dano_arma": {
    "en": "{die} damage ({stat})",
    "pt": "{die} dano ({stat})"
  },
  "ui.item.desc.des": {
    "en": "DEX",
    "pt": "DES"
  },
  "ui.item.desc.duas_maos": {
    "en": "✋✋ 2 hands",
    "pt": "✋✋ 2 mãos"
  },
  "ui.item.desc.duracao_rodadas": {
    "en": "Duration: {n} rounds",
    "pt": "Duração: {n} rodadas"
  },
  "ui.item.desc.escudo_soma": {
    "en": "Shield — stacks with armour",
    "pt": "Escudo — soma com armadura"
  },
  "ui.item.desc.flechas": {
    "en": "Arrows: off hand",
    "pt": "Flechas: mão esquerda"
  },
  "ui.item.desc.for": {
    "en": "STR",
    "pt": "FOR"
  },
  "ui.item.desc.for_des": {
    "en": "STR/DEX",
    "pt": "FOR/DES"
  },
  "ui.item.desc.magia_acao_bonus": {
    "en": "Casting a spell = bonus action",
    "pt": "Usar magia = ação bônus"
  },
  "ui.item.desc.mais_dano": {
    "en": "+{n} damage",
    "pt": "+{n} dano"
  },
  "ui.item.desc.mais_fome": {
    "en": "+{n} hunger",
    "pt": "+{n} fome"
  },
  "ui.item.desc.mais_sede": {
    "en": "+{n} thirst",
    "pt": "+{n} sede"
  },
  "ui.item.desc.modos_duas_maos": {
    "en": "1 hand: {uma} | 2 hands: {duas}",
    "pt": "1 mão: {uma} | 2 mãos: {duas}"
  },
  "ui.item.desc.nivel": {
    "en": "Lv {n}",
    "pt": "Nv {n}"
  },
  "ui.item.desc.ocupa_slot_magico": {
    "en": "Takes up a magic slot",
    "pt": "Ocupa slot mágico"
  },
  "ui.item.desc.prata": {
    "en": "Silver",
    "pt": "Prata"
  },
  "ui.item.desc.prata_arma": {
    "en": "Silver: suffers no penalty at corrosion level 1 and is destroyed at level 2; it can damage enemies resistant to normal weapons",
    "pt": "Prata: não sofre penalidades no nível 1 de corrosão e é destruída no nível 2; pode causar dano em inimigos resistentes a armas normais"
  },
  "ui.item.desc.racao": {
    "en": "+{n} hunger and thirst",
    "pt": "+{n} fome e sede"
  },
  "ui.item.desc.regeneracao": {
    "en": "Pool of {n} HP • recovers +1 HP per round",
    "pt": "Reserva {n} HP • recupera +1 HP por rodada"
  },
  "ui.item.desc.requer_flechas": {
    "en": "Requires arrows",
    "pt": "Requer flechas"
  },
  "ui.item.desc.resiste_corrosao": {
    "en": "⚙️ resists +1 corrosion hit",
    "pt": "⚙️ resiste +1 golpe de corrosão"
  },
  "ui.item.desc.segunda_mao": {
    "en": "Off hand: extra attack; replaces the shield",
    "pt": "2ª mão: ataque extra; substitui o escudo"
  },
  "ui.item.desc.slot_sec_livre": {
    "en": "Off-hand slot free",
    "pt": "Slot secundário livre"
  },
  "ui.item.desc.slots_inventario": {
    "en": "+{n} inventory slots",
    "pt": "+{n} slots de inventário"
  },
  "ui.item.desc.slots_magia": {
    "en": "Spell slots: {n}",
    "pt": "Slots de magia: {n}"
  },
  "ui.item.desc.unidades": {
    "en": "{n} units",
    "pt": "{n} unidades"
  },
  "ui.item.desc.vinho": {
    "en": "+{n} hunger/thirst • -1 attack and reflexes for 10 rounds",
    "pt": "+{n} fome/sede • -1 ataque e reflexos por 10 rodadas"
  },
  "ui.item.desc.virotes": {
    "en": "Bolts: bag or off hand",
    "pt": "Virotes: bolsa ou mão esquerda"
  },
  "ui.item.efeito.atk": {
    "en": "Attack Bonus",
    "pt": "Bônus Ataque"
  },
  "ui.item.efeito.atk_bonus": {
    "en": "Attack Bonus",
    "pt": "Bônus de Ataque"
  },
  "ui.item.efeito.bless": {
    "en": "Divine Attack Bonus",
    "pt": "Bônus de Ataque divino"
  },
  "ui.item.efeito.cleanse": {
    "en": "Removes negative statuses",
    "pt": "Remove status negativos"
  },
  "ui.item.efeito.def_": {
    "en": "AC +",
    "pt": "CA +"
  },
  "ui.item.efeito.full_heal": {
    "en": "Full HP heal",
    "pt": "Cura total de HP"
  },
  "ui.item.efeito.heal": {
    "en": "Restores HP",
    "pt": "Restaura HP"
  },
  "ui.item.efeito.maxhp": {
    "en": "Raises max HP",
    "pt": "Aumenta HP máx"
  },
  "ui.item.efeito.spd": {
    "en": "Speed",
    "pt": "Velocidade"
  },
  "ui.item.efeito.temp_atk": {
    "en": "Temporary attack",
    "pt": "Ataque temporário"
  },
  "ui.item.escolha_peca_reparar": {
    "en": "🧰 Repair kit — Choose a damaged weapon, armor or shield",
    "pt": "🧰 Kit de Reparo — Escolha uma arma, armadura ou escudo danificado"
  },
  "ui.item.escudo_leve.nome": {
    "en": "Light Shield",
    "pt": "Escudo Leve"
  },
  "ui.item.escudo_pesado.nome": {
    "en": "Heavy Shield",
    "pt": "Escudo Pesado"
  },
  "ui.item.espada_bastarda.nome": {
    "en": "Bastard Sword",
    "pt": "Espada Bastarda"
  },
  "ui.item.espada_curta.nome": {
    "en": "Short Sword",
    "pt": "Espada Curta"
  },
  "ui.item.espada_duas_maos.nome": {
    "en": "Two-handed Sword",
    "pt": "Espada de Duas Mãos"
  },
  "ui.item.espada_longa.nome": {
    "en": "Long Sword",
    "pt": "Espada Longa"
  },
  "ui.item.flechas_incendiarias.nome": {
    "en": "Incendiary Arrows (10)",
    "pt": "Flechas Incendiárias (10)"
  },
  "ui.item.fogo_grego.desc": {
    "en": "Throw (4 sq., DEX attack). 2d6 fire and the target catches fire (1/round for 1d4 rounds). Only the action puts it out — water does not work.",
    "pt": "Arremesse (4 quad., ataque por DES). 2d6 de fogo e o alvo pega fogo (1/rodada por 1d4 rodadas). Só a ação apaga — água não funciona."
  },
  "ui.item.frasco_acido.desc": {
    "en": "Throw (4 sq., DEX attack). 1d6 acid + half on the next round. Corrodes the target's defence (−1 AC per hit).",
    "pt": "Arremesse (4 quad., ataque por DES). 1d6 de ácido + metade na rodada seguinte. Corrói a defesa do alvo (−1 CA por acerto)."
  },
  "ui.item.frasco_oleo.desc": {
    "en": "Hits only the chosen square (range 4). Deals 1d6 fire damage and ignites connected pitch from that square; anyone hit catches fire (1/round for 1d4 rounds). Extinguish with Water or by spending an action.",
    "pt": "Atinge somente a casa escolhida (alcance 4). Causa 1d6 de fogo e incendeia o piche conectado a partir dela; quem for atingido pega fogo (1/rodada por 1d4 rodadas). Apaga com Água ou gastando a ação."
  },
  "ui.item.granada.desc": {
    "en": "Area (radius 1, range 4). 2d6 blast, Reflex DC 12 (half).",
    "pt": "Área (raio 1, alcance 4). 2d6 de explosão, Reflexos CD 12 (metade)."
  },
  "ui.item.granada_superior.desc": {
    "en": "Area (radius 1, range 4). 3d6 blast, Reflex DC 15 (half).",
    "pt": "Área (raio 1, alcance 4). 3d6 de explosão, Reflexos CD 15 (metade)."
  },
  "ui.item.iguaria_elfica.nome": {
    "en": "Elven Delicacy",
    "pt": "Iguaria Élfica"
  },
  "ui.item.kit_sobrevivencia.nome": {
    "en": "Survival Kit",
    "pt": "Kit de Sobrevivência"
  },
  "ui.item.lanca_longa.nome": {
    "en": "Long Spear",
    "pt": "Lança Longa"
  },
  "ui.item.machado.nome": {
    "en": "Axe",
    "pt": "Machado"
  },
  "ui.item.machado_grande.nome": {
    "en": "Great Axe",
    "pt": "Machado Grande"
  },
  "ui.item.martelo.nome": {
    "en": "Hammer",
    "pt": "Martelo"
  },
  "ui.item.material.metal": {
    "en": "metal",
    "pt": "metálica"
  },
  "ui.item.material.organic": {
    "en": "organic",
    "pt": "orgânica"
  },
  "ui.item.mochila_encantada.desc": {
    "en": "+2 free inventory slots.",
    "pt": "+2 slots de inventário livre."
  },
  "ui.item.mochila_encantada.nome": {
    "en": "Enchanted Leather Backpack",
    "pt": "Mochila de Couro Encantada"
  },
  "ui.item.mochila_viajante.desc": {
    "en": "+4 free inventory slots.",
    "pt": "+4 slots de inventário livre."
  },
  "ui.item.mochila_viajante.nome": {
    "en": "Traveller's Backpack",
    "pt": "Mochila do Viajante"
  },
  "ui.item.ouro_insuficiente": {
    "en": "Not enough gold",
    "pt": "Ouro insuficiente"
  },
  "ui.item.pao_duro.nome": {
    "en": "Stale Bread",
    "pt": "Pão Duro"
  },
  "ui.item.placas_pesadas.nome": {
    "en": "Heavy Plate",
    "pt": "Placas Pesadas"
  },
  "ui.item.pocao_hidratante.nome": {
    "en": "Hydrating Potion",
    "pt": "Poção Hidratante"
  },
  "ui.item.rede_arremesso.desc": {
    "en": "Throw (4 sq., DEX attack). The target is trapped; to escape it spends the turn on a Fortitude DC 12 check.",
    "pt": "Arremesse (4 quad., ataque por DES). O alvo fica preso; para escapar gasta o turno num teste de Fortitude CD 12."
  },
  "ui.item.refeicao_completa.nome": {
    "en": "Full Meal",
    "pt": "Refeição Completa"
  },
  "ui.item.robes.nome": {
    "en": "Robes",
    "pt": "Robes"
  },
  "ui.item.subtipo.contundente": {
    "en": "Bludgeoning",
    "pt": "Contusão"
  },
  "ui.item.subtipo.cortante": {
    "en": "Slashing",
    "pt": "Cortante"
  },
  "ui.item.subtipo.perfurante": {
    "en": "Piercing",
    "pt": "Perfurante"
  },
  "ui.item.tipo.armaDistancia": {
    "en": "🏹 Ranged",
    "pt": "🏹 Distância"
  },
  "ui.item.tipo.itemMagico": {
    "en": "🎒 Magic Item",
    "pt": "🎒 Item Mágico"
  },
  "ui.item.tipo_label.arma": {
    "en": "WEAPON",
    "pt": "ARMA"
  },
  "ui.item.tipo_label.armaDistancia": {
    "en": "RANGED WEAPON",
    "pt": "ARMA À DISTÂNCIA"
  },
  "ui.item.tipo_label.armadura": {
    "en": "ARMOUR",
    "pt": "ARMADURA"
  },
  "ui.item.tipo_label.consumivel": {
    "en": "CONSUMABLE",
    "pt": "CONSUMÍVEL"
  },
  "ui.item.tipo_label.escudo": {
    "en": "SHIELD",
    "pt": "ESCUDO"
  },
  "ui.item.tipo_label.itemMagico": {
    "en": "MAGIC ITEM",
    "pt": "ITEM MÁGICO"
  },
  "ui.item.tipo_label.municao": {
    "en": "AMMUNITION",
    "pt": "MUNIÇÃO"
  },
  "ui.item.tipo_label.padrao": {
    "en": "ITEM",
    "pt": "ITEM"
  },
  "ui.item.tipo_label.secundario": {
    "en": "ACCESSORY",
    "pt": "ACESSÓRIO"
  },
  "ui.item.tipo_label.varinha": {
    "en": "MAGIC WAND",
    "pt": "VARINHA MÁGICA"
  },
  "ui.item.tocha.nome": {
    "en": "Torch",
    "pt": "Tocha"
  },
  "ui.item.varinha_arcana.desc": {
    "en": "Stores 3 spells. Casting = bonus action.",
    "pt": "Armazena 3 magias. Usar magia = ação bônus."
  },
  "ui.item.varinha_arcana.nome": {
    "en": "Arcane Wand",
    "pt": "Varinha Arcana"
  },
  "ui.item.varinha_poder.desc": {
    "en": "Stores 2 spells. Casting = bonus action.",
    "pt": "Armazena 2 magias. Usar magia = ação bônus."
  },
  "ui.item.varinha_poder.nome": {
    "en": "Wand of Power",
    "pt": "Varinha de Poder"
  },
  "ui.item.varinha_simples.desc": {
    "en": "Stores 1 spell. Casting = bonus action.",
    "pt": "Armazena 1 magia. Usar magia = ação bônus."
  },
  "ui.item.varinha_simples.nome": {
    "en": "Simple Wand",
    "pt": "Varinha Simples"
  },
  "ui.item.vender": {
    "en": "Sell",
    "pt": "Vender"
  },
  "ui.item.veneno_agonia_sufocante.desc": {
    "en": "LEGENDARY. On a failed Fortitude DC 14 save, deals 1d4 damage per round for up to 1d4 rounds. Each round, another Fortitude save can neutralise it.",
    "pt": "LENDÁRIO. Ao falhar em Fortitude CD 14, causa 1d4 de dano por rodada por até 1d4 rodadas. A cada rodada, outro teste de Fortitude pode neutralizá-lo."
  },
  "ui.item.veneno_aranha_sombria.desc": {
    "en": "Reduces Strength by 1d4 for 1d6 rounds. Fortitude DC 10 negates.",
    "pt": "Reduz 1d4 de Força por 1d6 rodadas. Fortitude dif. 10 anula."
  },
  "ui.item.veneno_ardonia_negra.desc": {
    "en": "Fortitude DC 14 negates. On a failure, takes 1 point of damage per round for 2d4 rounds.",
    "pt": "Fortitude CD 14 anula. Se falhar, sofre 1 ponto de dano por rodada durante 2d4 rodadas."
  },
  "ui.item.veneno_basilisco.desc": {
    "en": "Petrifies for 1 round (Fort. DC 12). Partial failure: -1 movement for 1d4 rounds.",
    "pt": "Petrifica por 1 rodada (Fort. dif. 12). Falha parcial: -1 movimento por 1d4 rodadas."
  },
  "ui.item.veneno_cobra_cuspidora.desc": {
    "en": "-1d4 Constitution for 1d6 rounds. Recalculates HP. Fortitude DC 10 negates.",
    "pt": "-1d4 de Constituição por 1d6 rodadas. Recalcula HP. Fortitude dif. 10 anula."
  },
  "ui.item.veneno_dor_escarlate.desc": {
    "en": "Fortitude DC 12 negates. On a failure, takes 1 point of damage per round for 1d6 rounds.",
    "pt": "Fortitude CD 12 anula. Se falhar, sofre 1 ponto de dano por rodada durante 1d6 rodadas."
  },
  "ui.item.veneno_escorpiao_pedra.desc": {
    "en": "-1 to attacks and -1 square of movement for 1d6 rounds. Fortitude DC 11 negates.",
    "pt": "-1 em ataques e -1 quadrado de movimento por 1d6 rodadas. Fortitude dif. 11 anula."
  },
  "ui.item.veneno_fungo_acre.desc": {
    "en": "Fortitude DC 10 negates. On a failure, takes 1 point of damage per round for 1d4 rounds.",
    "pt": "Fortitude CD 10 anula. Se falhar, sofre 1 ponto de dano por rodada durante 1d4 rodadas."
  },
  "ui.item.veneno_polvo_abissal.desc": {
    "en": "Blinds for 1d4 rounds — -4 to attacks, no ranged (Fort. DC 11). Partial failure: -2 perception.",
    "pt": "Falha em Fortitude CD 11: cego por 1d4 rodadas, visão 1 quadrado, -5 percepção, -4 em ataques e sem ataques à distância. Sucesso: -2 percepção por 1d4 rodadas."
  },
  "ui.veneno.melhoria_cd": {"en": "Resistance DC", "pt": "CD de resistência"},
  "ui.veneno.melhoria_potencia": {"en": "Potency", "pt": "Potência"},
  "ui.veneno.melhoria_duracao": {"en": "Duration", "pt": "Duração"},
  "ui.veneno.aria_cd": {"en": "Resistance DC upgrade", "pt": "Melhoria da dificuldade de resistência"},
  "ui.veneno.aria_potencia": {"en": "Potency upgrade", "pt": "Melhoria de potência"},
  "ui.veneno.aria_duracao": {"en": "Duration upgrade", "pt": "Melhoria de duração"},
  "ui.veneno.sem_melhoria": {"en": "No upgrade", "pt": "Sem melhoria"},
  "ui.veneno.aprimorado": {"en": "Improved (+2)", "pt": "Aprimorado (+2)"},
  "ui.veneno.avancado": {"en": "Advanced (+4)", "pt": "Avançado (+4)"},
  "ui.veneno.mortal": {"en": "Deadly (+6)", "pt": "Mortal (+6)"},
  "ui.veneno.fortalecido": {"en": "Strengthened (×1.5)", "pt": "Fortalecido (×1,5)"},
  "ui.veneno.concentrado": {"en": "Concentrated (×2)", "pt": "Concentrado (×2)"},
  "ui.veneno.destilado": {"en": "Distilled (+2)", "pt": "Destilado (+2)"},
  "ui.veneno.prolongado": {"en": "Prolonged (+4)", "pt": "Prolongado (+4)"},
  "ui.veneno.nome.aprimorado": {"en": "Improved", "pt": "Aprimorado"},
  "ui.veneno.nome.avancado": {"en": "Advanced", "pt": "Avançado"},
  "ui.veneno.nome.mortal": {"en": "Deadly", "pt": "Mortal"},
  "ui.veneno.nome.fortalecido": {"en": "Strengthened", "pt": "Fortalecido"},
  "ui.veneno.nome.concentrado": {"en": "Concentrated", "pt": "Concentrado"},
  "ui.veneno.nome.destilado": {"en": "Distilled", "pt": "Destilado"},
  "ui.veneno.nome.prolongado": {"en": "Prolonged", "pt": "Prolongado"},
  "ui.veneno.nome.fatal": {"en": "Fatal", "pt": "Fatal"},
  "ui.veneno.parte_cd": {"en": "DC +{n}", "pt": "CD +{n}"},
  "ui.veneno.parte_potencia": {"en": "effect ×{n}", "pt": "efeito ×{n}"},
  "ui.veneno.parte_duracao": {"en": "duration +{n} rounds", "pt": "duração +{n} rodadas"},
  "ui.veneno.melhorias_resumo": {"en": "Upgrades: {partes}.", "pt": "Melhorias: {partes}."},
  "ui.item.vidro_acido_grande.desc": {
    "en": "Throw (4 sq., DEX attack). 2d6 acid + half on the next round. Corrodes the target's defence (−2 AC per hit).",
    "pt": "Arremesse (4 quad., ataque por DES). 2d6 de ácido + metade na rodada seguinte. Corrói a defesa do alvo (−2 CA por acerto)."
  },
  "ui.item.virotes_incendiarios.nome": {
    "en": "Incendiary Bolts (10)",
    "pt": "Virotes Incendiários (10)"
  },
  "ui.joystick.a_clique_novamente_para_confirmar_b_esc_ca": {
    "en": "A / click again to confirm · B / Esc to cancel",
    "pt": "A / clique novamente para confirmar · B / Esc cancelar"
  },
  "ui.joystick.analogico_direito_camera_gatilhos_zoom": {
    "en": "🎮 Right stick: camera · Triggers: zoom",
    "pt": "🎮 Analógico direito: câmera · Gatilhos: zoom"
  },
  "ui.joystick.analogico_direito_cursor_de_alvo_gatilhos": {
    "en": "🎯 Right stick: target cursor · Triggers: zoom",
    "pt": "🎯 Analógico direito: cursor de alvo · Gatilhos: zoom"
  },
  "ui.joystick.apagar": {
    "en": "⌫ Delete",
    "pt": "⌫ Apagar"
  },
  "ui.joystick.atacar_alvo": {
    "en": "Attack {nome}",
    "pt": "Atacar {nome}"
  },
  "ui.joystick.atalho_vazio": {
    "en": "🎮 Shortcut {n} empty",
    "pt": "🎮 Atalho {n} vazio"
  },
  "ui.joystick.botao_n": {
    "en": "Button {n}",
    "pt": "Botão {n}"
  },
  "ui.joystick.configuracao_do_joystick_restaurada": {
    "en": "🎮 Gamepad settings restored.",
    "pt": "🎮 Configuração do joystick restaurada."
  },
  "ui.joystick.confirmar": {
    "en": "↵ Confirm",
    "pt": "↵ Confirmar"
  },
  "ui.joystick.confirmar_encerrar_turno": {
    "en": "Press {botao} again to end your turn.",
    "pt": "Pressione {botao} novamente para encerrar o turno."
  },
  "ui.joystick.contexto_abrir": {
    "en": "Open",
    "pt": "Abrir"
  },
  "ui.joystick.contexto_abrir_porta": {
    "en": "Open door",
    "pt": "Abrir porta"
  },
  "ui.joystick.contexto_operar_portao": {
    "en": "Raise/lower portcullis",
    "pt": "Levantar/abaixar portão"
  },
  "ui.joystick.contexto_aguarde": {
    "en": "Wait for your turn",
    "pt": "Aguarde o turno"
  },
  "ui.joystick.contexto_atacar": {
    "en": "Attack",
    "pt": "Atacar"
  },
  "ui.joystick.contexto_confirmar_alvo": {
    "en": "Confirm target",
    "pt": "Confirmar alvo"
  },
  "ui.joystick.contexto_interagir": {
    "en": "Interact",
    "pt": "Interagir"
  },
  "ui.joystick.contexto_longe": {
    "en": "Too far",
    "pt": "Muito longe"
  },
  "ui.joystick.contexto_mover": {
    "en": "Move",
    "pt": "Mover"
  },
  "ui.joystick.contexto_peca_da_vez": {
    "en": "{nome} · {mov} mov",
    "pt": "{nome} · {mov} mov"
  },
  "ui.joystick.contexto_pegar": {
    "en": "Pick up",
    "pt": "Pegar"
  },
  "ui.joystick.contexto_sem_acao": {
    "en": "No action",
    "pt": "Sem ação"
  },
  "ui.joystick.controle_conectado": {
    "en": "🎮 Controller connected: {id} · {botao} toggles cursor and 3D camera",
    "pt": "🎮 Controle conectado: {id} · {botao} alterna cursor e câmera 3D"
  },
  "ui.joystick.cursor_interface_ativo": {
    "en": "🖱 {botao}: interface cursor active",
    "pt": "🖱 {botao}: cursor de interface ativo"
  },
  "ui.joystick.digitar_campo": {
    "en": "⌨️ Type: <b>{campo}</b>",
    "pt": "⌨️ Digitar: <b>{campo}</b>"
  },
  "ui.joystick.direcional_selecionar_a_digitar_b_fechar": {
    "en": "D-pad: select · A: type · B: close",
    "pt": "Direcional: selecionar · A: digitar · B: fechar"
  },
  "ui.joystick.espaco": {
    "en": "Space",
    "pt": "Espaço"
  },
  "ui.joystick.limpar": {
    "en": "Clear",
    "pt": "Limpar"
  },
  "ui.joystick.maiusculas": {
    "en": "⇧ Shift",
    "pt": "⇧ Maiúsculas"
  },
  "ui.joystick.menu_navegacao": {
    "en": "🎮 D-pad: navigate · Confirm: activate · Cancel: back",
    "pt": "🎮 Direcional: navegar · Confirmar: ativar · Cancelar: voltar"
  },
  "ui.joystick.mira_de_ataque_use_o_direcional_esquerdo_e": {
    "en": "⚔ Attack aim: use the left stick and confirm the target.",
    "pt": "⚔ Mira de ataque: use o direcional esquerdo e confirme o alvo."
  },
  "ui.joystick.monstro": {
    "en": "monster",
    "pt": "monstro"
  },
  "ui.joystick.nenhum_inimigo_esta_ao_alcance_da_arma": {
    "en": "No enemy is within the weapon's range.",
    "pt": "Nenhum inimigo está ao alcance da arma."
  },
  "ui.joystick.o_alvo_saiu_do_alcance": {
    "en": "The target left the range.",
    "pt": "O alvo saiu do alcance."
  },
  "ui.joystick.pegar_item": {
    "en": "Pick up {nome}",
    "pt": "Pegar {nome}"
  },
  "ui.joystick.pressione_botao_para": {
    "en": "🎮 Press the button you want for: {acao}",
    "pt": "🎮 Pressione o botão desejado para: {acao}"
  },
  "ui.joystick.proximo_alvo": {
    "en": "next target",
    "pt": "próximo alvo"
  },
  "ui.joystick.sem_alvo_rapido": {
    "en": "No quick target available.",
    "pt": "Não há alvo rápido disponível."
  },
  "ui.ladino.compre_formula": {
    "en": "🔒 Buy the formula at the Heroes' Guild",
    "pt": "🔒 Compre a fórmula na Guilda dos Heróis"
  },
  "ui.ladino.criar_armadilha_custo": {
    "en": "💰 {ouro} coins | 🍖-{fome} 💧-{sede} per trap",
    "pt": "💰 {ouro} moedas | 🍖-{fome} 💧-{sede} por criação"
  },
  "ui.ladino.criar_armadilha_titulo": {
    "en": "🪤 SET TRAP",
    "pt": "🪤 CRIAR ARMADILHA"
  },
  "ui.ladino.esconder_desc": {
    "en": "Stealth check{b} — bonus action",
    "pt": "Teste de furtividade{b} — ação bônus"
  },
  "ui.ladino.habilidade_cancelada": {
    "en": "Ability cancelled.",
    "pt": "Habilidade cancelada."
  },
  "ui.ladino.requer_veneno_falta": {
    "en": "⚠️ No poison in the inventory",
    "pt": "⚠️ Sem veneno no inventário"
  },
  "ui.ladino.requer_veneno_ok": {
    "en": "☠️ Requires poison — available",
    "pt": "☠️ Requer veneno — disponível"
  },
  "ui.ladino.sede_insuficiente": {
    "en": "❌ Not enough thirst 💧-1",
    "pt": "❌ Sede insuficiente 💧-1"
  },
  "ui.ladino.selecione_uma_casa_adjacente_para_desarmar": {
    "en": "Select an adjacent square to disarm.",
    "pt": "Selecione uma casa adjacente para desarmar."
  },
  "ui.ladino.sem_venenos": {
    "en": "❌ No poisons in the inventory",
    "pt": "❌ Sem venenos no inventário"
  },
  "ui.armadilha.com_veneno": {
    "en": "with poison",
    "pt": "com veneno"
  },
  "ui.ladino.veneno_opcional": {
    "en": "☠️ Poison optional",
    "pt": "☠️ Veneno opcional"
  },
  "ui.ladino.veneno_rapido_custo": {
    "en": "Free action | 💧-1 + consumes the vial",
    "pt": "Ação Livre | 💧-1 + consome o frasco"
  },
  "ui.ladino.veneno_rapido_titulo": {
    "en": "☠️ QUICK POISON",
    "pt": "☠️ VENENO RÁPIDO"
  },
  "ui.ladino.veneno_municao_titulo": {"en": "☠️ POISON AMMUNITION", "pt": "☠️ ENVENENAR MUNIÇÃO"},
  "ui.ladino.custo_veneno_rapido_municao": {
    "en": "Free action · 1 thirst per vial; each vial coats up to {n} projectiles",
    "pt": "Ação livre · 1 sede por frasco; cada frasco cobre até {n} projéteis"
  },
  "ui.ladino.custo_frasco_municao": {
    "en": "Bonus action · consumes each selected vial and its unused dose",
    "pt": "Ação bônus · consome cada frasco escolhido e a dose não utilizada"
  },
  "ui.ladino.custo_por_frasco": {"en": "💧1 per vial", "pt": "💧1 por frasco"},
  "ui.ladino.escolha_municao": {"en": "Choose ammunition", "pt": "Escolha a munição"},
  "ui.ladino.quantidade_municao": {"en": "Projectile count (up to {n})", "pt": "Quantidade de projéteis (até {n})"},
  "ui.ladino.mao_esquerda": {"en": "Off hand", "pt": "Mão esquerda"},
  "ui.ladino.bolsa": {"en": "Bag", "pt": "Bolsa"},
  "ui.ladino.veneno": {"en": "Poison vial", "pt": "Frasco de veneno"},
  "ui.ladino.segundo_veneno_opcional": {"en": "Second poison (Veneno Rápido III)", "pt": "Segundo veneno (Veneno Rápido III)"},
  "ui.ladino.nenhum": {"en": "None", "pt": "Nenhum"},
  "ui.ladino.aplicar_veneno": {"en": "Prepare poisoned ammunition", "pt": "Preparar munição envenenada"},
  "ui.ladino.sem_municao_compativel": {"en": "No compatible ammunition available", "pt": "Não há munição compatível disponível"},
  "ui.ladino.selecao_municao_invalida": {"en": "Invalid ammunition selection", "pt": "Seleção de munição inválida"},
  "ui.ladino.venenos_precisam_ser_diferentes": {"en": "Choose two different poisons", "pt": "Escolha dois venenos diferentes"},
  "ui.ladino.fraco_selecionado_deve_ser_usado": {"en": "The selected vial must be included", "pt": "O frasco selecionado precisa estar incluído"},
  "ui.ladino.confirmar_municao_envenenada": {
    "en": "Coat {n} projectile(s) with {frascos} vial(s)? Each is consumed in full; {perdida} projectile(s) of dose per vial will be lost.",
    "pt": "Envenenar {n} projétil(is) usando {frascos} frasco(s)? Cada um será consumido inteiro; serão perdidos {perdida} projétil(is) de dose por frasco."
  },
  "ui.loja.aba.alimentos": {
    "en": "🍺 Food",
    "pt": "🍺 Alimentos"
  },
  "ui.loja.aba.armaduras": {
    "en": "🛡 Armour",
    "pt": "🛡 Armaduras"
  },
  "ui.loja.aba.escudos": {
    "en": "🛡 Shields",
    "pt": "🛡 Escudos"
  },
  "ui.loja.aba.armas": {
    "en": "⚔ Weapons",
    "pt": "⚔ Armas"
  },
  "ui.loja.aba.arcos_bestas": {
    "en": "🏹 Bows & Crossbows",
    "pt": "🏹 Arcos e Bestas"
  },
  "ui.loja.aba.arremessaveis": {
    "en": "🎯 Throwables",
    "pt": "🎯 Arremessáveis"
  },
  "ui.loja.aba.comprar": {
    "en": "🛒 Buy",
    "pt": "🛒 Comprar"
  },
  "ui.loja.aba.pocoes": {
    "en": "🧪 Potions",
    "pt": "🧪 Poções"
  },
  "ui.loja.aba.equipamentos": {
    "en": "⚔️ Equipment",
    "pt": "⚔️ Equipamentos"
  },
  "ui.loja.aba.cetros": {"en":"✨ Scepters","pt":"✨ Cetros"},
  "ui.loja.aba.outros_itens": {
    "en": "📦 Other Items",
    "pt": "📦 Outros itens"
  },
  "ui.loja.aba.consumiveis": {
    "en": "🧪 Consumables",
    "pt": "🧪 Consumíveis"
  },
  "ui.loja.aba.conversas": {
    "en": "Conversations",
    "pt": "Conversas"
  },
  "ui.loja.aba.instrumentos": {
    "en": "🎵 Instruments",
    "pt": "🎵 Instrumentos"
  },
  "ui.loja.aba.municao": {
    "en": "🏹 Ammunition",
    "pt": "🏹 Munição"
  },
  "ui.loja.aba.pergaminhos": {
    "en": "📜 Scrolls",
    "pt": "📜 Pergaminhos"
  },
  "ui.loja.aba.reparar": {
    "en": "🔧 Repair",
    "pt": "🔧 Reparar"
  },
  "ui.loja.aba.servicos": {
    "en": "✨ Services",
    "pt": "✨ Serviços"
  },
  "ui.templo.ressuscitar_nome": {
    "en": "Resurrect {nome}",
    "pt": "Ressuscitar {nome}"
  },
  "ui.templo.ressurreicao_templo_desc": {
    "en": "Temple service: costs 30 coins. Returns with 1 HP.",
    "pt": "Serviço do templo: custa 30 moedas. Retorna com 1 PV."
  },
  "ui.templo.ressuscitar": {
    "en": "Resurrect",
    "pt": "Ressuscitar"
  },
  "ui.loja.aba.vender": {
    "en": "💰 Sell",
    "pt": "💰 Vender"
  },
  "ui.loja.aba.venenos": {
    "en": "☠️ Poisons",
    "pt": "☠️ Venenos"
  },
  "ui.loja.carregando": {
    "en": "Loading shop…",
    "pt": "Carregando loja…"
  },
  "ui.loja.classe_restrita": {
    "en": "Class restricted",
    "pt": "Classe restrita"
  },
  "ui.loja.comprar": {
    "en": "Buy",
    "pt": "Comprar"
  },
  "ui.loja.conhecida": {
    "en": "Learned",
    "pt": "Conhecida"
  },
  "ui.loja.curar": {
    "en": "Cure",
    "pt": "Curar"
  },
  "ui.loja.desc_remover_maldicao": {
    "en": "Cures one curse; the price depends on its severity.",
    "pt": "Cura uma maldição; o preço depende da gravidade."
  },
  "ui.loja.escudo": {
    "en": "shield",
    "pt": "escudo"
  },
  "ui.loja.ja_conhecida": {
    "en": "already learned",
    "pt": "já conhecida"
  },
  "ui.loja.nenhum_item_para_vender": {
    "en": "No item to sell.",
    "pt": "Nenhum item para vender."
  },
  "ui.loja.ouro": {
    "en": "💰 Gold:",
    "pt": "💰 Ouro:"
  },
  "ui.loja.remover_maldicao": {
    "en": "Remove: {nome}",
    "pt": "Remover: {nome}"
  },
  "ui.loja.reparo.bolsa": {
    "en": "Backpack",
    "pt": "Bolsa"
  },
  "ui.loja.reparo.botao": {
    "en": "Repair all",
    "pt": "Reparar tudo"
  },
  "ui.loja.reparo.custo_nivel": {
    "en": "{n} coin(s) per level",
    "pt": "{n} moeda(s) por nível"
  },
  "ui.loja.reparo.equipado": {
    "en": "Equipped",
    "pt": "Equipado"
  },
  "ui.loja.reparo.nivel": {
    "en": "Corrosion: {n} level(s)",
    "pt": "Corrosão: {n} nível(is)"
  },
  "ui.loja.reparo.vazio": {
    "en": "No weapons, armour or shields need repair.",
    "pt": "Nenhuma arma, armadura ou escudo precisa de reparo."
  },
  "ui.loja.restrito": {
    "en": "Restricted",
    "pt": "Restrito"
  },
  "ui.loja.subtitulo.ferreiro": {
    "en": "Buy and sell weapons, armour and ammunition.",
    "pt": "Compre e venda armas, armaduras e munição."
  },
  "ui.loja.subtitulo.mercador": {
    "en": "Potions, amulets and accessories to survive the dungeon.",
    "pt": "Poções, amuletos e acessórios para sobreviver na masmorra."
  },
  "ui.loja.subtitulo.taverna": {
    "en": "Rest, eat and drink before setting out on the adventure.",
    "pt": "Descanse, coma e beba antes de partir para a aventura."
  },
  "ui.loja.subtitulo.templo": {
    "en": "Receive divine blessings and heal your wounds.",
    "pt": "Receba bênçãos divinas e cure seus ferimentos."
  },
  "ui.loja.tag.acessorio": {
    "en": "Accessory",
    "pt": "Acessório"
  },
  "ui.loja.tag.arma_equipada": {
    "en": "Equipped weapon",
    "pt": "Arma equipada"
  },
  "ui.loja.tag.armadura_equipada": {
    "en": "Equipped armour",
    "pt": "Armadura equipada"
  },
  "ui.loja.tag.boots": {
    "en": "Boots",
    "pt": "Botas"
  },
  "ui.loja.tag.head": {
    "en": "Head",
    "pt": "Cabeça"
  },
  "ui.loja.tag.item1": {
    "en": "Item",
    "pt": "Item"
  },
  "ui.loja.tag.item2": {
    "en": "Item",
    "pt": "Item"
  },
  "ui.loja.tag.bolso_cinto": {
    "en": "{cinto} pocket (sells 1 unit)",
    "pt": "Bolso: {cinto} (vende 1 unidade)"
  },
  "ui.loja.tag.aljava": {
    "en": "Quiver: {aljava} (sells the whole stack)",
    "pt": "Aljava: {aljava} (vende a pilha inteira)"
  },
  "ui.loja.vender_todas": {
    "en": "Sell all {n} (+{preco})",
    "pt": "Vender todas ({n}) +{preco}"
  },
  "ui.loja.vender_todas_titulo": {
    "en": "Sell all {n} units for {preco} gold",
    "pt": "Vender as {n} unidades por {preco} de ouro"
  },
  "ui.loja.tag.mochila": {
    "en": "Backpack",
    "pt": "Mochila"
  },
  "ui.loja.tag.off_hand": {
    "en": "Off hand",
    "pt": "Mão esquerda"
  },
  "ui.loja.tag.ring1": {
    "en": "Ring",
    "pt": "Anel"
  },
  "ui.loja.tag.ring2": {
    "en": "Ring",
    "pt": "Anel"
  },
  "ui.loja.title_classe_restrita": {
    "en": "Your class cannot use this item",
    "pt": "Sua classe não pode usar este item"
  },
  "ui.loja.title_ja_conhecida": {
    "en": "This spell is already in your spellbook",
    "pt": "Esta magia já está no seu grimório"
  },
  "ui.loja.titulo.ferreiro": {
    "en": "🔨 Blacksmith",
    "pt": "🔨 Ferreiro"
  },
  "ui.loja.titulo.mercador": {
    "en": "🛒 Merchant",
    "pt": "🛒 Mercador"
  },
  "ui.loja.titulo.taverna": {
    "en": "🍺 Tavern",
    "pt": "🍺 Taverna"
  },
  "ui.loja.titulo.templo": {
    "en": "⛪ Temple",
    "pt": "⛪ Templo"
  },
  "ui.loja.titulo_padrao": {
    "en": "Shop",
    "pt": "Loja"
  },
  "ui.loja.voltar_mapa": {
    "en": "← Back to the Map",
    "pt": "← Voltar ao Mapa"
  },
  "ui.magia.4o_circulo": {
    "en": "4th Circle",
    "pt": "4º Círculo"
  },
  "ui.magia.5o_circulo_teste": {
    "en": "5TH CIRCLE — TEST",
    "pt": "5º CÍRCULO — TESTE"
  },
  "ui.magia.a_area_afeta_aliados_e_inimigos_os_redemoi": {
    "en": "The area affects allies and enemies. The whirlpools are optional.",
    "pt": "A área afeta aliados e inimigos. Os redemoinhos são opcionais."
  },
  "ui.magia.a_area_afetara_aliados_e_inimigos": {
    "en": "The area will affect allies and enemies.",
    "pt": "A área afetará aliados e inimigos."
  },
  "ui.magia.a_forma_escolhida_deve_estar_desbloqueada": {
    "en": "The chosen form must be unlocked and have a CR equal to or lower than the character's level.",
    "pt": "A forma escolhida deve estar desbloqueada e ter ND igual ou inferior ao nível do personagem."
  },
  "ui.magia.abencoar.desc": {
    "en": "<b>Area:</b> 6x6 centred on Lewis<br>\n               <b>Buff:</b> +1 attack, damage, AC, resistance<br>\n               <b>Duration:</b> 1d4+1 rounds<br>\n               <b>Cost:</b> 🍖-1 💧-1 + 1 slot",
    "pt": "<b>Área:</b> 6x6 centrado em Lewis<br>\n               <b>Buff:</b> +1 ataque, dano, CA, resistência<br>\n               <b>Duração:</b> 1d4+1 rodadas<br>\n               <b>Custo:</b> 🍖-1 💧-1 + 1 slot"
  },
  "ui.magia.abencoar_arma.desc": {
    "en": "<b>Range:</b> 6 squares<br>\n               <b>Buff:</b> +1 attack and damage on the weapon<br>\n               <b>Blessed weapon:</b> ignores reductions, halved damage and physical immunity<br>\n               <b>Duration:</b> 1d6+2 rounds<br>\n               <b>Cost:</b> 🍖-1 💧-1 + 1 slot",
    "pt": "<b>Alcance:</b> 6 quadrados<br>\n               <b>Buff:</b> +1 ataque e dano na arma<br>\n               <b>Arma abençoada:</b> ignora reduções, dano pela metade e imunidade física<br>\n               <b>Duração:</b> 1d6+2 rodadas<br>\n               <b>Custo:</b> 🍖-1 💧-1 + 1 slot"
  },
  "ui.magia.acao_livre": {
    "en": "free action",
    "pt": "ação livre"
  },
  "ui.magia.acao_livre_restam_casas": {
    "en": "free action · {n} square(s) left",
    "pt": "ação livre · restam {n} casa(s)"
  },
  "ui.magia.aliado": {
    "en": "ALLY",
    "pt": "ALIADO"
  },
  "ui.magia.aliado_invalido": {
    "en": "Click a valid ally.",
    "pt": "Clique num aliado válido."
  },
  "ui.magia.alvo": {
    "en": "TARGET",
    "pt": "ALVO"
  },
  "ui.magia.alvo_invalido_para_esta_magia": {
    "en": "Invalid target for this spell.",
    "pt": "Alvo inválido para esta magia."
  },
  "ui.magia.alvo_rotulo": {
    "en": "Target:",
    "pt": "Alvo:"
  },
  "ui.magia.amaldicoar.desc": {
    "en": "<b>Area:</b> 3x3 centred on the target<br>\n               <b>Debuff:</b> -1 attack, damage, AC, resistance<br>\n               <b>Duration:</b> 1d4+1 rounds<br>\n               <b>Cost:</b> 🍖-1 💧-1 + 1 slot",
    "pt": "<b>Área:</b> 3x3 centrado no alvo<br>\n               <b>Debuff:</b> -1 ataque, dano, CA, resistência<br>\n               <b>Duração:</b> 1d4+1 rodadas<br>\n               <b>Custo:</b> 🍖-1 💧-1 + 1 slot"
  },
  "ui.magia.auto_comandar_todos_os_servos": {
    "en": "⚔️ AUTO-COMMAND ALL MINIONS",
    "pt": "⚔️ AUTO-COMANDAR TODOS OS SERVOS"
  },
  "ui.magia.barreira_arcana.desc": {
    "en": "<b>Effect:</b> reduces all incoming damage by 5<br>\n               <b>Duration:</b> 1d6 + 1 round per mage level + 1 fixed round<br>\n               <b>Extend:</b> +1 round<br>\n               <b>Empower:</b> reduction becomes 7<br>\n               <b>Heighten:</b> does not apply (no saving throw)",
    "pt": "<b>Efeito:</b> reduz 5 de todo dano recebido<br>\n               <b>Duração:</b> 1d6 + 1 rodada por nível do mago + 1 rodada fixa<br>\n               <b>Estender:</b> +1 rodada<br>\n               <b>Fortalecer:</b> redução passa a 7<br>\n               <b>Aprimorar:</b> não se aplica (sem teste de resistência)"
  },
  "ui.magia.bola_fogo.desc": {
    "en": "<b>Range:</b> 5 squares<br>\n               <b>Area:</b> 3×3, centred on the chosen point<br>\n               <b>R1:</b> 1d6 per level | Reflex: half<br>\n               <b>R2:</b> half of the R1 damage<br>\n               <b>R3:</b> half of the R2 damage (Extend: +1 residual round)<br>\n               <b>Area persists:</b> entering takes damage, leaving avoids further<br>\n               <b>Cost:</b> 🍖-1 💧-1 + 1 slot",
    "pt": "<b>Alcance:</b> 5 casas<br>\n               <b>Área:</b> 3×3, centrada no ponto escolhido<br>\n               <b>R1:</b> 1d6 por nível | Reflexos: metade<br>\n               <b>R2:</b> metade do dano R1<br>\n               <b>R3:</b> metade do dano R2 (Estender: +1 rodada residual)<br>\n               <b>Área persiste:</b> entrar sofre dano, sair evita futuro<br>\n               <b>Custo:</b> 🍖-1 💧-1 + 1 slot"
  },
  "ui.magia.casa": {
    "en": "SQUARE",
    "pt": "CASA"
  },
  "ui.magia.casa_fora_da_area_da_magia": {
    "en": "Square outside the spell's area.",
    "pt": "Casa fora da área da magia."
  },
  "ui.magia.casa_invalida_escolha_uma_das_casas_verdes": {
    "en": "Invalid square: choose one of the free green squares.",
    "pt": "Casa inválida: escolha uma das casas verdes livres."
  },
  "ui.magia.casas_selecionadas_confirme": {
    "en": "{n}/{max} square(s) selected. Click to mark/unmark; confirm when done.",
    "pt": "{n}/{max} casa(s) selecionada(s). Clique para marcar/desmarcar; confirme quando terminar."
  },
  "ui.magia.chamado_inverno.desc": {
    "en": "<b>Range:</b> 6 squares +1 per cleric level (7 at level 1)<br><b>Area:</b> 4x4 square, +1 square every 2 levels<br><b>Effect:</b> choose Frozen Floor or Snowy Plain; affects allies and enemies inside the area. While it lasts, once per cleric turn choose up to 1d4 creatures there; failed Fortitude saves freeze them until their next turn<br><b>Duration:</b> 1d4 + cleric level<br><b>Permanent:</b> terrain only; no freezing effect. +20 Hunger and +20 Thirst, on top of the normal cost<br><b>Cost:</b> 🍖-1 💧-1 + 1 second-circle slot",
    "pt": "<b>Alcance:</b> 6 quadrados +1 por nível do clérigo (7 no nível 1)<br>\n               <b>Área:</b> quadrado 4x4 +1 casa a cada 2 níveis<br>\n               <b>Efeito:</b> escolha Piso congelado ou Planície nevada; afeta aliados e inimigos dentro da área. Enquanto durar, uma vez por turno do clérigo escolha até 1d4 criaturas na área; quem falhar em Fortitude fica congelado até seu próximo turno<br>\n               <b>Duração:</b> 1d4 + nível do clérigo<br>\n               <b>Permanente:</b> apenas o terreno; não aplica congelamento. +20 Fome e +20 Sede, além do custo normal<br>\n               <b>Custo:</b> 🍖-1 💧-1 + 1 slot de 2º círculo"
  },
  "ui.magia.chamas_nesta_rodada_total": {
    "en": "{n}/{max} this round · {feitas}/{total} in total. Click to mark/unmark.",
    "pt": "{n}/{max} nesta rodada · {feitas}/{total} no total. Clique para marcar/desmarcar."
  },
  "ui.magia.ciclone_n": {
    "en": "🌪️ Cyclone {n}",
    "pt": "🌪️ Ciclone {n}"
  },
  "ui.magia.ciclones_posicionados": {
    "en": "{n}/{max} cyclones placed.",
    "pt": "{n}/{max} ciclones posicionados."
  },
  "ui.magia.ciclones_posicionados_escolha": {
    "en": "{n}/{max} cyclones placed. Choose valid squares inside the storm.",
    "pt": "{n}/{max} ciclones posicionados. Escolha casas válidas dentro da tempestade."
  },
  "ui.magia.circulo.primeiro": {
    "en": "1st Circle",
    "pt": "1º Círculo"
  },
  "ui.magia.circulo.segundo": {
    "en": "2nd Circle",
    "pt": "2º Círculo"
  },
  "ui.magia.circulo.terceiro": {
    "en": "3rd Circle",
    "pt": "3º Círculo"
  },
  "ui.magia.circulo_caixa.primeiro": {
    "en": "1ST CIRCLE",
    "pt": "1º CÍRCULO"
  },
  "ui.magia.circulo_caixa.segundo": {
    "en": "2ND CIRCLE",
    "pt": "2º CÍRCULO"
  },
  "ui.magia.circulo_caixa.terceiro": {
    "en": "3RD CIRCLE",
    "pt": "3º CÍRCULO"
  },
  "ui.magia.clarividencia.desc": {
    "en": "<b>Range:</b> the whole map (aim anywhere)<br>\n               <b>Area:</b> 4x4 (scales with level)<br>\n               <b>Effect:</b> reveals the fog, the monsters and the traps there<br>\n               <b>Duration:</b> 2 rounds<br>\n               <b>Cost:</b> 🍖-1 💧-1 + 1 slot",
    "pt": "<b>Alcance:</b> o mapa inteiro (mire em qualquer lugar)<br>\n               <b>Área:</b> 4x4 (escala com nível)<br>\n               <b>Efeito:</b> revela a névoa, os monstros e as armadilhas do local<br>\n               <b>Duração:</b> 2 rodadas<br>\n               <b>Custo:</b> 🍖-1 💧-1 + 1 slot"
  },
  "ui.magia.comando.desc": {
    "en": "<b>Save:</b> Will<br>\n               <b>Target:</b> 1 monster (constructs, undead and those immune to enchantment resist)<br>\n               <b>Fail:</b> on its next turn, YOU direct the monster — movement, main action, abilities and items<br>\n               <b>Duration:</b> 1 turn<br>\n               <b>Cost:</b> 🍖-1 💧-1 + 1 slot",
    "pt": "<b>Save:</b> Vontade<br>\n               <b>Alvo:</b> 1 monstro (construtos, mortos-vivos e imunes a encantamento resistem)<br>\n               <b>Falha:</b> no próximo turno dele, VOCÊ dirige o monstro — movimento, ação principal, habilidades e itens<br>\n               <b>Duração:</b> 1 turno<br>\n               <b>Custo:</b> 🍖-1 💧-1 + 1 slot"
  },
  "ui.magia.conhecidas": {
    "en": "KNOWN SPELLS",
    "pt": "MAGIAS CONHECIDAS"
  },
  "ui.magia.conjurar_elemental.desc": {
    "en": "<b>Types:</b> Fire, Ice, Stone, Lightning, Air and Water — uses the bestiary sheets<br><b>Control:</b> acts after Lewis, with the movement and attacks of the matching sheet<br><b>⚠️ The explosion hits allies too",
    "pt": "<b>Tipos:</b> Fogo, Gelo, Pedra, Elétrico, Ar e Água — usa as fichas do bestiário<br>\n               <b>Controle:</b> age após Lewis, com movimento e ataques da ficha correspondente<br>\n               <b>⚠️ Explosão afeta aliados"
  },
  "ui.magia.contramagica.desc": {
    "en": "<b>Type:</b> Reaction (off-turn)<br>\n               <b>Mechanic:</b> d20+INT vs the enemy's d20+bonus<br>\n               <b>Success:</b> spell cancelled + enemy loses its action<br>\n               <b>Cost:</b> 🍖-1 💧-1 + 1 slot on use",
    "pt": "<b>Tipo:</b> Reação (fora do turno)<br>\n               <b>Mecânica:</b> d20+INT vs inimigo d20+bônus<br>\n               <b>Sucesso:</b> magia cancelada + inimigo perde ação<br>\n               <b>Custo:</b> 🍖-1 💧-1 + 1 slot ao usar"
  },
  "ui.magia.controle_progresso": {
    "en": "{n}/3 → permanent",
    "pt": "{n}/3 → permanente"
  },
  "ui.magia.controle_rotulo": {
    "en": "🔒 Control",
    "pt": "🔒 Controle"
  },
  "ui.magia.criar_alimentos.desc": {
    "en": "<b>Creates:</b> a chest on a free adjacent square<br>\n               <b>Contents:</b> 1d4+2 random tavern foods<br>\n               <b>Empower:</b> multiplies the final item count<br>\n               <b>Cost:</b> 🍖-1 💧-1 + 1 slot",
    "pt": "<b>Cria:</b> baú em uma casa adjacente livre<br>\n               <b>Conteúdo:</b> 1d4+2 alimentos aleatórios da taverna<br>\n               <b>Fortalecer:</b> multiplica a quantidade final de itens<br>\n               <b>Custo:</b> 🍖-1 💧-1 + 1 slot"
  },
  "ui.magia.criar_redemoinhos": {
    "en": "CREATE WHIRLPOOLS",
    "pt": "CRIAR REDEMOINHOS"
  },
  "ui.magia.criatura": {
    "en": "creature",
    "pt": "criatura"
  },
  "ui.magia.criatura_escolhida": {
    "en": "chosen creature",
    "pt": "criatura escolhida"
  },
  "ui.magia.definhar.desc": {
    "en": "<b>Range:</b> 6 squares<br>\n               <b>Area:</b> 3x3 +1 square every 3 levels<br>\n               <b>Targets:</b> every living creature in the area, allies and the cleric included<br>\n               <b>Save:</b> Fortitude<br>\n               <b>Players — failure:</b> -20 Hunger and -20 Thirst<br>\n               <b>Players — success:</b> -10 Hunger and -10 Thirst<br>\n               <b>Living monsters — failure:</b> for 2 rounds they can only attack or move; -2 Attack and -4 Damage<br>\n               <b>Immunities:</b> undead and constructs are unaffected<br>\n               <b>Cost:</b> 🍖-1 💧-1 + 1 3rd-circle slot",
    "pt": "<b>Alcance:</b> 6 casas<br>\n               <b>Área:</b> 3x3 +1 casa a cada 3 níveis<br>\n               <b>Alvos:</b> todas as criaturas vivas na área, incluindo aliados e o clérigo<br>\n               <b>Resistência:</b> Fortitude<br>\n               <b>Jogadores — falha:</b> -20 Fome e -20 Sede<br>\n               <b>Jogadores — sucesso:</b> -10 Fome e -10 Sede<br>\n               <b>Monstros vivos — falha:</b> por 2 rodadas podem apenas atacar ou movimentar; -2 Ataque e -4 Dano<br>\n               <b>Imunidades:</b> mortos-vivos e construtos não são afetados<br>\n               <b>Custo:</b> 🍖-1 💧-1 + 1 slot de 3º círculo"
  },
  "ui.magia.desnutricao.desc": {
    "en": "<b>Range:</b> 6 squares<br>\n               <b>Save:</b> Fortitude<br>\n               <b>Player — failure:</b> -20 Hunger and -1 Movement for 2 rounds<br>\n               <b>Player — success:</b> -10 Hunger<br>\n               <b>Living monster — failure:</b> for 2 rounds it can only attack or move; -1 Attack and -2 Damage<br>\n               <b>Immunities:</b> undead and constructs are unaffected<br>\n               <b>Cost:</b> 🍖-1 💧-1 + 1 2nd-circle slot",
    "pt": "<b>Alcance:</b> 6 casas<br>\n               <b>Resistência:</b> Fortitude<br>\n               <b>Jogador — falha:</b> -20 Fome e -1 Movimento por 2 rodadas<br>\n               <b>Jogador — sucesso:</b> -10 Fome<br>\n               <b>Monstro vivo — falha:</b> por 2 rodadas pode apenas atacar ou movimentar; -1 Ataque e -2 Dano<br>\n               <b>Imunidades:</b> mortos-vivos e construtos não são afetados<br>\n               <b>Custo:</b> 🍖-1 💧-1 + 1 slot de 2º círculo"
  },
  "ui.magia.dica.adjacent_tile": {
    "en": "Click an adjacent GREEN SQUARE to create the chest",
    "pt": "Clique numa CASA VERDE adjacente para criar o baú"
  },
  "ui.magia.dica.ally": {
    "en": "Click an ALLY (or yourself)",
    "pt": "Clique num ALIADO (ou em você)"
  },
  "ui.magia.dica.cone": {
    "en": "Click a SQUARE (direction of the cone)",
    "pt": "Clique numa CASA (direção do cone)"
  },
  "ui.magia.dica.foe": {
    "en": "Click an ENEMY",
    "pt": "Clique num INIMIGO"
  },
  "ui.magia.dica.linha": {
    "en": "Click a SQUARE (direction of the bolt)",
    "pt": "Clique numa CASA (direção do raio)"
  },
  "ui.magia.dica.self_area": {
    "en": "Click to CONFIRM (area on you)",
    "pt": "Clique para CONFIRMAR (área em você)"
  },
  "ui.magia.dica.tile": {
    "en": "Click a SQUARE (centre of the area)",
    "pt": "Clique numa CASA (centro da área)"
  },
  "ui.magia.dica_padrao": {
    "en": "Click the target",
    "pt": "Clique no alvo"
  },
  "ui.magia.direcao": {
    "en": "DIRECTION",
    "pt": "DIREÇÃO"
  },
  "ui.magia.dominar_mente.desc": {
    "en": "<b>Save:</b> Will<br>\n               <b>Target:</b> 1 monster (constructs, undead and those immune to enchantment resist)<br>\n               <b>Fail:</b> YOU direct the monster on each of its turns for 1d4+1 rounds<br>\n               <b>New save:</b> each point of damage taken gives a cumulative +2 on the next Will; passing breaks the control<br>\n               <b>Cost:</b> 🍖-1 💧-1 + 1 slot",
    "pt": "<b>Save:</b> Vontade<br>\n               <b>Alvo:</b> 1 monstro (construtos, mortos-vivos e imunes a encantamento resistem)<br>\n               <b>Falha:</b> VOCÊ dirige o monstro a cada turno dele por 1d4+1 rodadas<br>\n               <b>Novo teste:</b> cada dano sofrido dá +2 cumulativo na próxima Vontade; passar rompe o controle<br>\n               <b>Custo:</b> 🍖-1 💧-1 + 1 slot"
  },
  "ui.magia.dominar_morto_vivo.desc": {
    "en": "<b>Requires:</b> an undead target<br>\n               <b>Save:</b> Will (bonus = CR) on casting and every round<br>\n               <b>Fail:</b> becomes a temporary servant (acts in the servants' phase)<br>\n               <b>3 fails in a row:</b> PERMANENT control<br>\n               <b>Passing:</b> breaks the control (turns hostile again) — recast<br>\n               <b>Single slot</b> · does not count towards Animate Dead",
    "pt": "<b>Requer:</b> alvo do tipo morto-vivo<br>\n               <b>Save:</b> Vontade (bônus = ND) ao lançar e a cada rodada<br>\n               <b>Falha:</b> vira servo temporário (age na fase dos servos)<br>\n               <b>3 falhas seguidas:</b> controle PERMANENTE<br>\n               <b>Passar:</b> quebra o controle (volta hostil) — relançar<br>\n               <b>Slot único</b> · não conta para Animar Mortos"
  },
  "ui.magia.em_desenvolvimento": {
    "en": "{icone} {nome} is still in development.",
    "pt": "{icone} {nome} ainda está em desenvolvimento."
  },
  "ui.magia.encerrar_metamorfose": {
    "en": "End metamorphosis",
    "pt": "Encerrar metamorfose"
  },
  "ui.magia.equipada_i": {
    "en": "Equipped",
    "pt": "Equipada"
  },
  "ui.magia.equipamentos_e_itens_continuam_utilizaveis": {
    "en": "Equipment and items remain usable.",
    "pt": "Equipamentos e itens continuam utilizáveis."
  },
  "ui.magia.equipamentos_e_itens_ficam_bloqueados_enqu": {
    "en": "Equipment and items stay locked while it lasts.",
    "pt": "Equipamentos e itens ficam bloqueados enquanto durar."
  },
  "ui.magia.escolha_1_do_circulo": {
    "en": "Choose 1 spell of the {circulo} circle",
    "pt": "Escolha 1 magia de {circulo} círculo"
  },
  "ui.magia.escolha_1_magia": {
    "en": "CHOOSE {n} SPELL OF THE 1ST CIRCLE",
    "pt": "ESCOLHA {n} MAGIA DE 1º CÍRCULO"
  },
  "ui.magia.escolha_a_forma": {
    "en": "🦋 Choose the form",
    "pt": "🦋 Escolha a forma"
  },
  "ui.magia.escolha_ate_casas_senhor_aguas": {
    "en": "Choose up to {max} square(s) inside the Lord of Waters area.",
    "pt": "Escolha até {max} casa(s) dentro da área do Senhor das Águas."
  },
  "ui.magia.escolha_n_magias": {
    "en": "CHOOSE {n} SPELLS OF THE 1ST CIRCLE",
    "pt": "ESCOLHA {n} MAGIAS DE 1º CÍRCULO"
  },
  "ui.magia.escolha_o_terreno_da_area_a_escolha_tambem": {
    "en": "Choose the terrain for the area. That choice also sets which whirlpool type you get later:",
    "pt": "Escolha o terreno da área. A escolha também define o tipo de redemoinho disponível depois:"
  },
  "ui.magia.escolha_outro_jogador_vivo": {
    "en": "Choose another living player.",
    "pt": "Escolha outro jogador vivo."
  },
  "ui.magia.escolha_quem_sera_transformado": {
    "en": "Choose who will be transformed:",
    "pt": "Escolha quem será transformado:"
  },
  "ui.magia.escolha_uma_casa_adjacente": {
    "en": "Choose an adjacent square.",
    "pt": "Escolha uma casa adjacente."
  },
  "ui.magia.escolha_uma_casa_dentro_da_area_do_senhor": {
    "en": "Choose a square inside the Lord of Waters area.",
    "pt": "Escolha uma casa dentro da área do Senhor das Águas."
  },
  "ui.magia.escolha_uma_das_casas_verdes_livres": {
    "en": "Choose one of the free green squares.",
    "pt": "Escolha uma das casas verdes livres."
  },
  "ui.magia.ficha_indisponivel": {
    "en": "Spell sheet unavailable right now.",
    "pt": "Ficha de magias indisponível agora."
  },
  "ui.magia.fora_de_alcance": {
    "en": "🚫 Out of range — max {n} square(s).",
    "pt": "🚫 Fora de alcance — máximo {n} casa(s)."
  },
  "ui.magia.forma_rotulo": {
    "en": "Form:",
    "pt": "Forma:"
  },
  "ui.magia.grimorio": {
    "en": "GRIMOIRE",
    "pt": "GRIMÓRIO"
  },
  "ui.magia.inimigo_invalido": {
    "en": "Click a valid enemy.",
    "pt": "Clique num inimigo válido."
  },
  "ui.magia.invisibilidade.desc": {
    "en": "<b>Effect:</b> enemies cannot attack you<br>\n               <b>Attack:</b> with advantage (higher of 2d20) + sneak<br>\n               <b>Breaks:</b> on attacking or casting a spell<br>\n               <b>Duration:</b> 1d6+1 rounds",
    "pt": "<b>Efeito:</b> inimigos não podem atacar<br>\n               <b>Ataque:</b> com vantagem (2d20 maior) + furtivo<br>\n               <b>Quebra:</b> ao atacar ou lançar magia<br>\n               <b>Duração:</b> 1d6+1 rodadas"
  },
  "ui.magia.ira_rocha_aguardando": {
    "en": "{restante} Living Flame(s) remaining ({colocadas}/{total} placed)",
    "pt": "{restante} Chama(s) Viva(s) restantes ({colocadas}/{total} colocadas)"
  },
  "ui.magia.ira_rocha_ardente.desc": {
    "en": "<b>Range:</b> 4 squares +1 every 2 levels<br><b>Area:</b> 3x3 lava, +1 square every 3 levels<br><b>Effect:</b> everyone in the area takes 2d6 fire damage and the lava terrain effects<br><b>Duration:</b> 1d4 +1 round every 3 levels (minimum 2)<br><b>Living Flames:</b> from the 2nd round on, creates 2d4 decorations in an area 1x1 larger than the lava; you choose the squares<br><b>Cost:</b> 🍖-1 💧-1 + 1 fourth-circle slot",
    "pt": "<b>Alcance:</b> 4 quadrados +1 a cada 2 níveis<br>\n               <b>Área:</b> lava 3x3 +1 casa a cada 3 níveis<br>\n               <b>Efeito:</b> todos na área sofrem 2d6 de fogo e os efeitos do terreno lava<br>\n               <b>Duração:</b> 1d4 +1 rodada a cada 3 níveis (mínimo 2)<br>\n               <b>Chamas Vivas:</b> a partir da 2ª rodada, cria 2d4 decorações em uma área 1x1 maior que a lava; você escolhe as casas<br>\n               <b>Custo:</b> 🍖-1 💧-1 + 1 slot de 4º círculo"
  },
  "ui.magia.ira_rocha_btn_criar": {
    "en": "CREATE LIVING FLAMES",
    "pt": "CRIAR CHAMAS VIVAS"
  },
  "ui.magia.ira_rocha_btn_escolher": {
    "en": "🔥 Choose Living Flames",
    "pt": "🔥 Escolher Chamas Vivas"
  },
  "ui.magia.ira_rocha_casa_livre_ampliada": {
    "en": "Choose a free square inside the extended Living Flames area.",
    "pt": "Escolha uma casa livre dentro da área ampliada das Chamas Vivas."
  },
  "ui.magia.ira_rocha_chama_viva": {
    "en": "LIVING FLAME",
    "pt": "CHAMA VIVA"
  },
  "ui.magia.ira_rocha_chamas_a_partir_r2": {
    "en": "🌋 Living Flames become available from the 2nd round on.",
    "pt": "🌋 Chamas Vivas disponíveis a partir da 2ª rodada."
  },
  "ui.magia.ira_rocha_chamas_cabecalho": {
    "en": "🔥 LIVING FLAMES — FREE ACTION",
    "pt": "🔥 CHAMAS VIVAS — AÇÃO LIVRE"
  },
  "ui.magia.ira_rocha_chamas_colocadas": {
    "en": "🌋 Living Flames: {postas}/{total} placed for this spell.",
    "pt": "🌋 Chamas Vivas: {postas}/{total} colocadas nesta magia."
  },
  "ui.magia.ira_rocha_efeito_dano": {
    "en": "The flames deal fire damage and last until the lava ends.",
    "pt": "As chamas causam o dano de fogo e permanecem até o fim da lava."
  },
  "ui.magia.ira_rocha_efeito_escolha": {
    "en": "Choose up to {restante} square(s) in the area extended by 1x1; the rest can be placed on later rounds.",
    "pt": "Escolha até {restante} casa(s) na área ampliada em 1x1; o restante pode ser colocado em rodadas seguintes."
  },
  "ui.magia.ira_rocha_efeito_r2": {
    "en": "Available from the 2nd round on.",
    "pt": "Disponível a partir da 2ª rodada."
  },
  "ui.magia.ira_rocha_escolha_casas": {
    "en": "Up to {restante} this round ({colocadas}/{total} total placed). You can leave the rest for later rounds.",
    "pt": "Até {restante} nesta rodada ({colocadas}/{total} colocadas no total). Você pode deixar o restante para as próximas rodadas."
  },
  "ui.magia.ira_rocha_hover_fora": {
    "en": "Choose a free square inside the lava area.",
    "pt": "Escolha uma casa livre dentro da área da lava."
  },
  "ui.magia.ira_rocha_hover_marcar": {
    "en": "Click to select/deselect this Living Flame.",
    "pt": "Clique para marcar/desmarcar esta Chama Viva."
  },
  "ui.magia.ira_rocha_lava_ativa": {
    "en": "The lava is already active. Now choose the squares where the Living Flames will appear; this is a free action on your turn.",
    "pt": "A lava já está ativa. Escolha agora as casas onde surgirão as Chamas Vivas; esta é uma ação livre do seu turno."
  },
  "ui.magia.ira_rocha_limite": {
    "en": "Limit of {max} Living Flames reached.",
    "pt": "Limite de {max} Chamas Vivas atingido."
  },
  "ui.magia.ira_rocha_mira_instrucao": {
    "en": "Choose 1 to {max} square(s) inside the extended area. Unplaced flames remain for later rounds.",
    "pt": "Escolha de 1 a {max} casa(s) dentro da área ampliada. As chamas não colocadas ficam para as próximas rodadas."
  },
  "ui.magia.ira_rocha_mira_titulo": {
    "en": "🌋 WRATH OF THE BURNING ROCK",
    "pt": "🌋 IRA DA ROCHA ARDENTE"
  },
  "ui.magia.ira_rocha_sem_casa_livre": {
    "en": "🌋 No free square in the area for the Living Flames.",
    "pt": "🌋 Sem casa livre na área para as Chamas Vivas."
  },
  "ui.magia.ira_rocha_titulo": {
    "en": "🌋 Wrath of the Burning Rock",
    "pt": "🌋 Ira da Rocha Ardente"
  },
  "ui.magia.ja_criadas": {
    "en": " ({n} already created)",
    "pt": " ({n} já criada(s))"
  },
  "ui.magia.jato_ar.desc": {
    "en": "<b>Cone:</b> 4 squares long, 4 wide at the base<br>\n               <b>Damage:</b> 1d6 per level<br>\n               <b>Failed Reflex:</b> pushes 1d6 squares<br>\n               <b>Success:</b> pushes 2 squares<br>\n               <b>Wall collision:</b> +1d4 damage",
    "pt": "<b>Cone:</b> 4 quadrados comp., 4 base<br>\n               <b>Dano:</b> 1d6 por nível<br>\n               <b>Falha Reflexos:</b> empurra 1d6 quadrados<br>\n               <b>Sucesso:</b> empurra 2 quadrados<br>\n               <b>Colisão parede:</b> +1d4 dano"
  },
  "ui.magia.jogador": {
    "en": "PLAYER",
    "pt": "JOGADOR"
  },
  "ui.magia.lancada": {
    "en": "{icone} {nome} cast!",
    "pt": "{icone} {nome} lançada!"
  },
  "ui.magia.lentidao.desc": {
    "en": "<b>Save:</b> Will<br>\n               <b>Fail:</b> 1 action/round, no reaction, -1 AC<br>\n               <b>Success:</b> movement ÷2, -1 attack<br>\n               <b>Duration:</b> 1d4 rounds",
    "pt": "<b>Save:</b> Vontade<br>\n               <b>Falha:</b> 1 ação/rodada, sem reação, -1 CA<br>\n               <b>Sucesso:</b> movimento ÷2, -1 ataque<br>\n               <b>Duração:</b> 1d4 rodadas"
  },
  "ui.magia.limite_casas_redemoinho": {
    "en": "The limit is {max} whirlpool square(s).",
    "pt": "O limite é de {max} casa(s) de redemoinho."
  },
  "ui.magia.magia_cancelada": {
    "en": "Spell cancelled.",
    "pt": "Magia cancelada."
  },
  "ui.magia.magias_do_dia": {
    "en": "📜 SPELLS OF THE DAY",
    "pt": "📜 MAGIAS DO DIA"
  },
  "ui.magia.magias_escolhidas": {
    "en": "Spells chosen!",
    "pt": "Magias escolhidas!"
  },
  "ui.magia.magias_iniciais": {
    "en": "STARTING SPELLS",
    "pt": "MAGIAS INICIAIS"
  },
  "ui.magia.maldicao_corpo_pesado.desc": {
    "en": "<b>Range:</b> 6 squares<br>\n               <b>Target:</b> 1 living player<br>\n               <b>Save:</b> Will negates<br>\n               <b>Effect:</b> Hunger and Thirst costs doubled<br>\n               <b>Duration:</b> 1d6 + caster level rounds<br>\n               <b>Cost:</b> 🍖-1 💧-1 + 1 1st-circle slot",
    "pt": "<b>Alcance:</b> 6 casas<br>\n               <b>Alvo:</b> 1 jogador vivo<br>\n               <b>Resistência:</b> Vontade nega<br>\n               <b>Efeito:</b> custos de Fome e Sede duplicados<br>\n               <b>Duração:</b> 1d6 + nível de conjurador rodadas<br>\n               <b>Custo:</b> 🍖-1 💧-1 + 1 slot de 1º círculo"
  },
  "ui.magia.manto_escuridao.desc": {
    "en": "<b>Radius:</b> 3 squares centred on the caster<br>\n               <b>Without night vision:</b> attacks roll 2d20 and use the lower<br>\n               <b>With night vision:</b> 2d20 uses the higher vs the blinded<br>\n               <b>Caster:</b> gains darkvision for the cloak's duration<br>\n               <b>Maximum ranged distance:</b> 2 squares<br>\n               <b>Duration:</b> 1d4 rounds",
    "pt": "<b>Raio:</b> 3 quadrados centrado no caster<br>\n               <b>Sem visão noturna:</b> 2d20 usa menor nos ataques<br>\n               <b>Com visão noturna:</b> 2d20 usa maior vs cegos<br>\n               <b>Conjurador:</b> recebe visão no escuro pela duração do manto<br>\n               <b>Distância máxima à distância:</b> 2 quadrados<br>\n               <b>Duração:</b> 1d4 rodadas"
  },
  "ui.magia.medo.desc": {
    "en": "<b>Save:</b> Will<br>\n               <b>Fail:</b> flees for 1d4+1 rounds<br>\n               <b>Effects:</b> -1 attack, will not approach<br>\n               <b>Cost:</b> 🍖-1 💧-1 + 1 slot",
    "pt": "<b>Save:</b> Vontade<br>\n               <b>Falha:</b> foge 1d4+1 rodadas<br>\n               <b>Efeitos:</b> -1 ataque, não se aproxima<br>\n               <b>Custo:</b> 🍖-1 💧-1 + 1 slot"
  },
  "ui.magia.menu_aria": {
    "en": "Spell menu",
    "pt": "Menu de magias"
  },
  "ui.magia.metamorfose": {
    "en": "🦋 POLYMORPH",
    "pt": "🦋 METAMORFOSE"
  },
  "ui.magia.metamorfose.custo": {
    "en": "🍖-1 💧-1 per round",
    "pt": "🍖-1 💧-1 por rodada"
  },
  "ui.magia.metamorfose.desc": {
    "en": "<b>Target:</b> yourself, an ally or a living creature<br><b>Form:</b> an unlocked creature from the bestiary<br><b>Effect:</b> takes on the form's attributes, attacks, defense, movement and abilities<br><b>Resistance:</b> Will DC 8 + the mage's INT + 4",
    "pt": "<b>Alvo:</b> você, um aliado ou uma criatura viva<br>\n               <b>Forma:</b> criatura desbloqueada do bestiário<br>\n               <b>Efeito:</b> assume atributos, ataques, defesa, movimento e habilidades da forma<br>\n               <b>Resistência:</b> Vontade CD 8 + INT do mago + 4"
  },
  "ui.magia.metamorfose_assumiu_forma": {
    "en": "{alvo} took the shape of {forma}.",
    "pt": "{alvo} assumiu a forma de {forma}."
  },
  "ui.magia.metamorfose_confirmar_falha": {
    "en": "🦋 Polymorph\\n\\nYou will be transformed into {forma}.\\n\\nDo you want to fail the Will save (DC {dc}) on purpose and accept the effect?\\n\\nCancel makes the save normally.",
    "pt": "🦋 Metamorfose\\n\\nVocê será transformado em {forma}.\\n\\nDeseja falhar propositalmente no teste de Vontade CD {dc}, aceitando o efeito?\\n\\nCancelar realiza o teste normalmente."
  },
  "ui.magia.metamorfose_desc_padrao": {
    "en": "The target has taken a new shape and now uses the chosen creature's traits.",
    "pt": "O alvo assumiu uma nova forma e passa a usar as características da criatura escolhida."
  },
  "ui.magia.metamorfose_efeito_atributos": {
    "en": "The shape's attributes, attacks, defence, movement and abilities all apply.",
    "pt": "Atributos, ataques, defesa, movimento e habilidades da forma são aplicados."
  },
  "ui.magia.metamorfose_efeito_equipamento": {
    "en": "Gear and hero abilities follow the shape's rules while it lasts.",
    "pt": "Equipamentos e habilidades de herói seguem as regras da forma enquanto durar."
  },
  "ui.magia.metamorfose_forma": {
    "en": "🦋 Form: {nome}",
    "pt": "🦋 Forma: {nome}"
  },
  "ui.magia.metamorfose_forma_aplicada": {
    "en": "Shape applied: {forma}.",
    "pt": "Forma aplicada: {forma}."
  },
  "ui.magia.metamorfose_terminou": {
    "en": "🦋 The Metamorphosis has ended.",
    "pt": "🦋 A Metamorfose terminou."
  },
  "ui.magia.metamorfose_titulo": {
    "en": "🦋 Polymorph",
    "pt": "🦋 Metamorfose"
  },
  "ui.magia.mire_direcao": {
    "en": "Aim in a direction from yourself.",
    "pt": "Mire numa direção a partir de você."
  },
  "ui.magia.modificadores": {
    "en": "SPELL MODIFIERS",
    "pt": "MODIFICADORES DE MAGIA"
  },
  "ui.magia.n_selecionadas": {
    "en": "{n}/{max} spells selected",
    "pt": "{n}/{max} magias selecionadas"
  },
  "ui.magia.nao_ha_um_senhor_das_aguas_pronto_para_cri": {
    "en": "There is no Lord of Waters ready to create whirlpools.",
    "pt": "Não há um Senhor das Águas pronto para criar redemoinhos."
  },
  "ui.magia.nenhuma_conhecida": {
    "en": "No spell known.",
    "pt": "Nenhuma magia conhecida."
  },
  "ui.magia.nenhuma_criatura_animada": {
    "en": "No animated creature",
    "pt": "Nenhuma criatura animada"
  },
  "ui.magia.nenhuma_disponivel": {
    "en": "No spell available",
    "pt": "Nenhuma magia disponível"
  },
  "ui.magia.nenhuma_forma_desbloqueada_disponivel": {
    "en": "No unlocked form available.",
    "pt": "Nenhuma forma desbloqueada disponível."
  },
  "ui.magia.carregando_formas": {
    "en": "Loading forms…",
    "pt": "Carregando formas…"
  },
  "ui.magia.nenhuma_magia_memorizada": {
    "en": "No spell memorized",
    "pt": "Nenhuma magia memorizada"
  },
  "ui.magia.nova_forma": {
    "en": "new form",
    "pt": "nova forma"
  },
  "ui.magia.nova_forma_desbloqueada": {
    "en": "🦋 New form unlocked: {nome}.",
    "pt": "🦋 Nova forma desbloqueada: {nome}."
  },
  "ui.magia.o_alvo": {
    "en": "The target",
    "pt": "O alvo"
  },
  "ui.magia.o_mago_paga_1_e_1_por_rodada": {
    "en": "The mage pays 🍖-1 and 💧-1 per round.",
    "pt": "O mago paga 🍖-1 e 💧-1 por rodada."
  },
  "ui.magia.olhar_petrificante.custo": {
    "en": "📜 Scroll",
    "pt": "📜 Pergaminho"
  },
  "ui.magia.olhar_petrificante.desc": {
    "en": "<b>Duration:</b> 1d4 + 1 round every 3 levels<br><b>Range:</b> uses the victim's sight and requires the caster in their LOS<br><b>Saves:</b> 1 save at the start; 2 per turn while visible; up to 5 final saves after losing sight<br><b>Will:</b> DC 8 + INT + 4<br><b>Failure:</b> 1 Petrification mark; 3 = permanent petrification<br><b>Success:</b> 1 Resistance mark; 3 ends the effect<br><b>Block:</b> Cloak of Darkness stops the gaze without darkvision",
    "pt": "<b>Duração:</b> 1d4 + 1 rodada a cada 3 níveis<br>\n               <b>Alcance:</b> usa a visão da vítima e exige o conjurador em sua LOS<br>\n               <b>Testes:</b> 1 teste inicial; 2 por turno enquanto visível; até 5 testes finais após perder a visão<br>\n               <b>Vontade:</b> CD 8 + INT + 4<br>\n               <b>Falha:</b> 1 marca de Petrificação; 3 = petrificação permanente<br>\n               <b>Sucesso:</b> 1 marca de Resistência; 3 encerra o efeito<br>\n               <b>Bloqueio:</b> Manto da Escuridão impede o olhar sem visão no escuro"
  },
  "ui.magia.opcao_agua": {
    "en": "🌊 Water",
    "pt": "🌊 Água"
  },
  "ui.magia.opcao_agua_profunda": {
    "en": "🌊 Deep Water",
    "pt": "🌊 Água profunda"
  },
  "ui.magia.opcao_redemoinho": {
    "en": "Whirlpool",
    "pt": "Redemoinho"
  },
  "ui.magia.opcao_redemoinho_profundo": {
    "en": "Deep Whirlpool",
    "pt": "Redemoinho profundo"
  },
  "ui.magia.ordinal.primeiro": {
    "en": "1st",
    "pt": "1º"
  },
  "ui.magia.ordinal.quarto": {
    "en": "4th",
    "pt": "4º"
  },
  "ui.magia.ordinal.segundo": {
    "en": "2nd",
    "pt": "2º"
  },
  "ui.magia.ordinal.terceiro": {
    "en": "3rd",
    "pt": "3º"
  },
  "ui.magia.os_redemoinhos_so_podem_ser_criados_a_part": {
    "en": "Whirlpools can only be created from the second round on.",
    "pt": "Os redemoinhos só podem ser criados a partir da segunda rodada."
  },
  "ui.magia.parede_bloqueia": {
    "en": "🧱 A wall blocks the spell to the target!",
    "pt": "🧱 Uma parede bloqueia o feitiço até o alvo!"
  },
  "ui.magia.permanente": {
    "en": "PERMANENT",
    "pt": "PERMANENTE"
  },
  "ui.magia.piso_congelado": {
    "en": "🧊 Frozen Floor",
    "pt": "🧊 Piso congelado"
  },
  "ui.magia.planicie_nevada": {
    "en": "🌨️ Snowy Plain",
    "pt": "🌨️ Planície nevada"
  },
  "ui.magia.preparada_i": {
    "en": "Prepared",
    "pt": "Preparada"
  },
  "ui.magia.preparada_sufixo": {
    "en": " · PREPARED",
    "pt": " · PREPARADA"
  },
  "ui.magia.prisao_chamas.desc": {
    "en": "<b>Centre:</b> choose the central point of the area<br><b>Size:</b> a 2x2, 3x3 or 4x4 square; only the edges burn<br><b>Range:</b> 4 squares +1 every 2 mage levels<br><b>Effect:</b> wall squares are ignored; allies may cross, but take damage<br><b>Heat:</b> adjacent creatures, diagonals included, take 2d4 when it appears and at the start of their turn<br><b>Flames:</b> standing on, entering or crossing a burning edge deals 2d8 fire damage<br><b>Duration:</b> 10 rounds; ending it is a free action<br><b>Cost:</b> 🍖-1 💧-1 + 1 fourth-circle slot",
    "pt": "<b>Centro:</b> escolha o ponto central da área<br>\n               <b>Tamanho:</b> quadrado de 2x2, 3x3 ou 4x4; somente as bordas têm chamas<br>\n               <b>Alcance:</b> 4 quadrados +1 a cada 2 níveis do mago<br>\n               <b>Efeito:</b> casas de parede são ignoradas; aliados podem atravessar, mas sofrem dano<br>\n               <b>Calor:</b> criaturas adjacentes, inclusive diagonais, sofrem 2d4 ao surgir e no início do turno<br>\n               <b>Chamas:</b> ocupar, entrar ou atravessar uma borda em chamas causa 2d8 de fogo<br>\n               <b>Duração:</b> 10 rodadas; encerrar é uma ação livre<br>\n               <b>Custo:</b> 🍖-1 💧-1 + 1 slot de 4º círculo"
  },
  "ui.magia.prisao_chamas_bordas": {
    "en": "burning edges",
    "pt": "bordas em chamas"
  },
  "ui.magia.prisao_chamas_btn_encerrar": {
    "en": "🔥 End Prison of Flames",
    "pt": "🔥 Encerrar Prisão de Chamas"
  },
  "ui.magia.prisao_chamas_cabecalho": {
    "en": "🔥 PRISON OF FLAMES — FREE ACTION",
    "pt": "🔥 PRISÃO DE CHAMAS — AÇÃO LIVRE"
  },
  "ui.magia.prisao_chamas_dano_resumo": {
    "en": "The edges deal 2d8; adjacent squares, diagonals included, take 2d4.",
    "pt": "As bordas causam 2d8; casas adjacentes, inclusive diagonais, sofrem 2d4."
  },
  "ui.magia.prisao_chamas_escolha_tamanho": {
    "en": "Choose the size of the square. Then pick the central point on the map; the area will show in green.",
    "pt": "Escolha o tamanho do quadrado. Depois, selecione no mapa o ponto central; a área aparecerá em verde."
  },
  "ui.magia.prisao_chamas_restante": {
    "en": "{restante} round(s) left. You may end the area before it expires.",
    "pt": "{restante} rodada(s) restante(s). Você pode encerrar a área antes do fim."
  },
  "ui.magia.prisao_chamas_titulo": {
    "en": "🔥 Prison of Flames",
    "pt": "🔥 Prisão de Chamas"
  },
  "ui.magia.protecao_energia.desc": {
    "en": "<b>Protection:</b> 10 points/round of elemental damage<br>\n               <b>Types:</b> fire, ice, lightning, acid, water or holy<br>\n               <b>Duration:</b> 1d6+1 rounds<br>\n               <b>Cost:</b> 🍖-1 💧-1 + 1 slot",
    "pt": "<b>Proteção:</b> 10 pontos/rodada de dano elemental<br>\n               <b>Tipos:</b> fogo, gelo, eletricidade, ácido, água ou sagrado<br>\n               <b>Duração:</b> 1d6+1 rodadas<br>\n               <b>Custo:</b> 🍖-1 💧-1 + 1 slot"
  },
  "ui.magia.pv_rotulo": {
    "en": "HP:",
    "pt": "PV:"
  },
  "ui.magia.raio_congelante.desc": {
    "en": "<b>Range:</b> 3 +1 per level<br>\n               <b>Damage:</b> 3d4 +2d4 every 2 levels<br>\n               <b>⚠️ No Reflex save:</b> damage is always full<br>\n               <b>Fortitude:</b> fail → paralysed for 1 round<br>\n               <b>Next round:</b> new Fortitude save<br>\n               <b>Success:</b> acts normally<br>\n               <b>Fail:</b> 1 more round (max 2)",
    "pt": "<b>Alcance:</b> 3 +1 por nível<br>\n               <b>Dano:</b> 3d4 +2d4 a cada 2 níveis<br>\n               <b>⚠️ Sem Reflexos:</b> dano sempre total<br>\n               <b>Fortitude:</b> falha → paralisado 1 rodada<br>\n               <b>Rodada seguinte:</b> novo Fortitude<br>\n               <b>Sucesso:</b> age normalmente<br>\n               <b>Falha:</b> mais 1 rodada (máx 2)"
  },
  "ui.magia.raio_divino.desc": {
    "en": "<b>Damage:</b> 1d6+1 per character level<br>\n               <b>Save:</b> Reflex → half<br>\n               <b>Vs undead/demons:</b> damage doubled<br>\n               <b>Cost:</b> 🍖-1 💧-1 + 1 slot",
    "pt": "<b>Dano:</b> 1d6+1 por nível do personagem<br>\n               <b>Save:</b> Reflexos → metade<br>\n               <b>Vs mortos-vivos/demônios:</b> dano dobrado<br>\n               <b>Custo:</b> 🍖-1 💧-1 + 1 slot"
  },
  "ui.magia.redemoinhos_acao_livre": {
    "en": "🌪️ WHIRLPOOLS — FREE ACTION",
    "pt": "🌪️ REDEMOINHOS — AÇÃO LIVRE"
  },
  "ui.magia.redemoinhos_criados": {
    "en": "🌊 Whirlpools: {n}/{max} created by this spell.",
    "pt": "🌊 Redemoinhos: {n}/{max} criados nesta magia."
  },
  "ui.magia.redemoinhos_disponiveis_a_partir_da_2a_rod": {
    "en": "🌊 Whirlpools available from the 2nd round on.",
    "pt": "🌊 Redemoinhos disponíveis a partir da 2ª rodada."
  },
  "ui.magia.regeneracao_magica.desc": {
    "en": "<b>Pool:</b> 2d6+2 regeneration points<br>\n               <b>Healing:</b> +1 HP at the start of the target's turn<br>\n               <b>If it dies:</b> comes back with 1 HP (-3 hunger/thirst)<br>\n               <b>Cost:</b> 🍖-1 💧-1 + 1 slot",
    "pt": "<b>Pool:</b> 2d6+2 pontos de regeneração<br>\n               <b>Cura:</b> +1 HP no início do turno do alvo<br>\n               <b>Se morrer:</b> volta com 1 HP (-3 fome/sede)<br>\n               <b>Custo:</b> 🍖-1 💧-1 + 1 slot"
  },
  "ui.magia.relampago.desc": {
    "en": "<b>Range:</b> 4 squares in a straight line (+1 per level)<br>\n               <b>Damage:</b> 1d6 per level per hit<br>\n               <b>Ricochet:</b> returns along the same path — squares hit twice (dark green)<br>\n               <b>Save:</b> Reflex → half per hit<br>\n               <b>⚠️ Pedro is only hurt on the way back; it can hurt allies</b><br>\n               <b>Extend Spell:</b> does not apply (instantaneous effect)",
    "pt": "<b>Alcance:</b> 4 casas em linha reta (+1 por nível)<br>\n               <b>Dano:</b> 1d6 por nível por impacto<br>\n               <b>Ricochete:</b> volta pelo mesmo trajeto — casas atingidas 2x (verde escuro)<br>\n               <b>Save:</b> Reflexos → metade por impacto<br>\n               <b>⚠️ Pedro só é ferido na volta; pode ferir aliados</b><br>\n               <b>Estender Magia:</b> não se aplica (efeito instantâneo)"
  },
  "ui.magia.restam_casas_redemoinho": {
    "en": "{restante} of {limite} square(s) left{extra}. The quota lasts until the spell ends — you can mark more squares in the coming rounds.",
    "pt": "Restam {restante} de {limite} casa(s){extra}. A cota vale até a magia acabar — dá para marcar mais casas nas próximas rodadas."
  },
  "ui.magia.roubado_por_necromante": {
    "en": "⛓️ Stolen by a necromancer!",
    "pt": "⛓️ Roubado por necromante!"
  },
  "ui.magia.saciar.desc": {
    "en": "<b>Range:</b> adjacent<br>\n               <b>Effect:</b> +20 hunger and +20 thirst<br>\n               <b>Cost:</b> 🍖-1 💧-1 + 1 slot",
    "pt": "<b>Alcance:</b> adjacente<br>\n               <b>Efeito:</b> +25 fome e +25 sede<br>\n               <b>Custo:</b> 🍖-1 💧-1 + 1 slot"
  },
  "ui.magia.selecionado": {
    "en": "SELECTED",
    "pt": "SELECIONADO"
  },
  "ui.magia.sem_magias": {
    "en": "This character has no spells.",
    "pt": "Este personagem não possui magias."
  },
  "ui.magia.sem_modificadores": {
    "en": "No spell modifier available.",
    "pt": "Nenhum modificador de magia disponível."
  },
  "ui.magia.sem_slot": {
    "en": "no slot available",
    "pt": "sem slot disponível"
  },
  "ui.magia.senhor_aguas_janela_atencao": {
    "en": "<strong>📌 Attention:</strong> whirlpools last until the spell ends. The type created depends on the chosen terrain: Water or Deep Water.",
    "pt": "<strong>📌 Atenção:</strong> os redemoinhos permanecem até o fim da magia. O tipo criado depende do terreno escolhido: Água ou Água profunda."
  },
  "ui.magia.senhor_aguas_janela_desc_agua": {
    "en": "The chosen area became Water. Marked squares will become whirlpools.",
    "pt": "A área escolhida foi transformada em Água. As casas marcadas receberão redemoinhos."
  },
  "ui.magia.senhor_aguas_janela_desc_profunda": {
    "en": "The chosen area became Deep Water. Marked squares will become deep whirlpools.",
    "pt": "A área escolhida foi transformada em Água profunda. As casas marcadas receberão redemoinhos profundos."
  },
  "ui.magia.senhor_aguas_janela_redemoinho": {
    "en": "<strong>🌪️ Whirlpool:</strong> on entry, make a Reflex save DC 14. On a failure, lose movement. While trapped, make another Reflex save at the start of each round; the creature can act and leave normally.",
    "pt": "<strong>🌪️ Redemoinho:</strong> ao entrar, testa Reflexos CD 14. Se falhar, perde o movimento. Enquanto estiver preso, testa Reflexos novamente no início de cada rodada; pode agir e sair normalmente."
  },
  "ui.magia.senhor_aguas_janela_redemoinho_profundo": {
    "en": "<strong>🌀 Deep Whirlpool:</strong> on entry, make a Reflex save DC 15. On a failure, the creature is trapped and repeats the Reflex save on the next round. While trapped, make a Fortitude save DC 18 to avoid 1d6 drowning damage and suffer -1 Hunger and Thirst per round.",
    "pt": "<strong>🌀 Redemoinho profundo:</strong> ao entrar, testa Reflexos CD 15. Se falhar, fica preso e testa Reflexos novamente na rodada seguinte. Enquanto preso, testa Fortitude CD 18 para evitar 1d6 de dano por afogamento e sofre -1 de Fome e Sede por rodada."
  },
  "ui.magia.senhor_aguas_janela_status": {
    "en": "{n} whirlpool square(s) available",
    "pt": "{n} casa(s) de redemoinho disponível(is)"
  },
  "ui.magia.senhor_das_aguas": {
    "en": "🌊 Lord of Waters",
    "pt": "🌊 Senhor das Águas"
  },
  "ui.magia.senhor_das_aguas.desc": {
    "en": "<b>Range:</b> 5 + 1 square per cleric level<br><b>Area:</b> Water 4x4 or Deep Water 3x3, +1 square every 2 levels<br><b>Duration:</b> 1d4 + cleric level rounds<br><b>From the 2nd round on:</b> free action to mark squares of the area as whirlpools, up to half the cleric's level in TOTAL<br><b>Accumulated quota:</b> the window stays open in every later round — you can mark a few squares at a time<br><b>Choice:</b> Water creates a Whirlpool; Deep Water creates a Deep Whirlpool<br><b>Whirlpools:</b> they last until the spell ends; creating none is also allowed<br><b>Cost:</b> 🍖-1 💧-1 + 1 third-circle slot",
    "pt": "<b>Alcance:</b> 5 + 1 quadrado por nível do clérigo<br>\n               <b>Área:</b> Água 4x4 ou Água profunda 3x3, +1 casa a cada 2 níveis<br>\n               <b>Duração:</b> 1d4 + nível do clérigo rodadas<br>\n               <b>A partir da 2ª rodada:</b> ação livre para marcar casas da área como redemoinho, até metade do nível do clérigo no TOTAL<br>\n               <b>Cota acumulada:</b> a janela fica aberta em todas as rodadas seguintes — dá para marcar poucas casas por vez<br>\n               <b>Escolha:</b> Água cria Redemoinho; Água profunda cria Redemoinho profundo<br>\n               <b>Redemoinhos:</b> permanecem até o fim da magia; também é possível não criar nenhum<br>\n               <b>Custo:</b> 🍖-1 💧-1 + 1 slot de 3º círculo"
  },
  "ui.magia.silencio.desc": {
    "en": "<b>Area:</b> 4x4 centred on the point<br>\n               <b>Effect:</b> spells do not work inside the area<br>\n               <b>Duration:</b> 1d4+1 rounds<br>\n               <b>Cost:</b> 🍖-1 💧-1 + 1 slot",
    "pt": "<b>Área:</b> 4x4 centrado no ponto<br>\n               <b>Efeito:</b> magias não funcionam na área<br>\n               <b>Duração:</b> 1d4+1 rodadas<br>\n               <b>Custo:</b> 🍖-1 💧-1 + 1 slot"
  },
  "ui.magia.slot_cajado_pronto": {
    "en": "Arcane Staff temporary slot — ready",
    "pt": "Slot temporário do Cajado Arcano — pronto"
  },
  "ui.magia.slot_cajado_volta_em": {
    "en": "Arcane Staff temporary slot — back in {n} round(s)",
    "pt": "Slot temporário do Cajado Arcano — volta em {n} rodada(s)"
  },
  "ui.magia.slot_chapeu_arquimago_pronto": {
    "en": "Archmage's Hat extra slot — ready",
    "pt": "Slot extra do Chapéu do Arquimago — pronto"
  },
  "ui.magia.slot_chapeu_arquimago_volta_em": {
    "en": "Archmage's Hat extra slot — back in {n} round(s)",
    "pt": "Slot extra do Chapéu do Arquimago — volta em {n} rodada(s)"
  },
  "ui.magia.slot_chapeu_arquimago_superior_pronto": {
    "en": "Superior Archmage's Hat 2nd-circle slot — ready",
    "pt": "Slot de 2º círculo do Chapéu do Arquimago Superior — pronto"
  },
  "ui.magia.slot_chapeu_arquimago_superior_volta_em": {
    "en": "Superior Archmage's Hat 2nd-circle slot — back in {n} round(s)",
    "pt": "Slot de 2º círculo do Chapéu do Arquimago Superior — volta em {n} rodada(s)"
  },
  "ui.magia.slot_disponivel": {
    "en": "Slot available",
    "pt": "Slot disponível"
  },
  "ui.magia.slot_nivel_maior": {
    "en": "Available at a higher level",
    "pt": "Disponível em nível maior"
  },
  "ui.magia.slot_temporario_do_cajado_arcano_pronto": {
    "en": "Arcane Staff temporary slot — ready",
    "pt": "Slot temporário do Cajado Arcano — pronto"
  },
  "ui.magia.slot_volta_em": {
    "en": "Back in {n} round(s)",
    "pt": "Volta em {n} rodada(s)"
  },
  "ui.magia.slots_aria": {
    "en": "Spell slots",
    "pt": "Slots de magias"
  },
  "ui.magia.slots_disponiveis": {
    "en": "{livres}/{total} available",
    "pt": "{livres}/{total} disponíveis"
  },
  "ui.magia.slots_treino_livre": {
    "en": "unlimited (training room)",
    "pt": "ilimitados (sala de treino)"
  },
  "ui.magia.slots_recarga": {
    "en": "Recharge per circle",
    "pt": "Recarga por círculo"
  },
  "ui.magia.slots_titulo": {
    "en": "SPELL SLOTS",
    "pt": "SLOTS DE MAGIAS"
  },
  "ui.magia.so_na_masmorra": {
    "en": "Spells can only be used in the dungeon.",
    "pt": "Magias só podem ser usadas na masmorra."
  },
  "ui.magia.sono.desc": {
    "en": "<b>Save:</b> Will<br>\n               <b>Fail:</b> sleeps for 1d4+1 rounds<br>\n               <b>Bonus:</b> 1st attack against a sleeping target = critical<br>\n               <b>Wakes:</b> on taking any damage<br>\n               <b>Cost:</b> 🍖-1 💧-1 + 1 slot",
    "pt": "<b>Save:</b> Vontade<br>\n               <b>Falha:</b> dorme 1d4+1 rodadas<br>\n               <b>Bônus:</b> 1º ataque contra dormindo = crítico<br>\n               <b>Acorda:</b> ao receber qualquer dano<br>\n               <b>Custo:</b> 🍖-1 💧-1 + 1 slot"
  },
  "ui.magia.subiu_de_nivel": {
    "en": "LEVEL UP",
    "pt": "SUBIU DE NÍVEL"
  },
  "ui.magia.subiu_de_nivel_heroi": {
    "en": "{nome} — LEVEL UP",
    "pt": "{nome} — SUBIU DE NÍVEL"
  },
  "ui.magia.minimizar": {
    "en": "— Minimize",
    "pt": "— Minimizar"
  },
  "ui.magia.jogo_espera_escolha": {
    "en": "The game waits for your choice. Click a spell to see it before confirming.",
    "pt": "O jogo espera a sua escolha. Clique numa magia para vê-la antes de confirmar."
  },
  "ui.magia.confirmar_aprender": {
    "en": "Learn {nome}?",
    "pt": "Aprender {nome}?"
  },
  "ui.magia.escolha_definitiva": {
    "en": "This choice is permanent.",
    "pt": "Esta escolha é definitiva."
  },
  "ui.magia.confirmar": {
    "en": "Confirm",
    "pt": "Confirmar"
  },
  "ui.magia.reabrir_escolha": {
    "en": "✨ Choose new spell",
    "pt": "✨ Escolher nova magia"
  },
  "ui.magia.tecla_m": {
    "en": "M key",
    "pt": "tecla M"
  },
  "ui.magia.teleporte.desc": {
    "en": "<b>Target:</b> you, a monster or another player in your line of sight<br><b>Destination:</b> a free square on the map, with no walls, doors or solid obstacles<br><b>Destination range:</b> 15 squares +1 per mage level<br><b>Resistance:</b> Will DC 8 + INT + 4; players may fail on purpose<br><b>Cost:</b> 🍖-1 💧-1 + 1 fourth-circle slot",
    "pt": "<b>Alvo:</b> você, um monstro ou outro jogador na sua linha de visão<br>\n               <b>Destino:</b> casa livre do mapa, sem paredes, portas ou obstáculos sólidos<br>\n               <b>Alcance do destino:</b> 15 quadrados +1 por nível do mago<br>\n               <b>Resistência:</b> Vontade CD 8 + INT + 4; jogadores podem falhar voluntariamente<br>\n                <b>Custo:</b> 🍖-1 💧-1 + 1 slot de 4º círculo"
  },
  "ui.magia.teleporte_alvo_visivel": {
    "en": "VISIBLE TARGET",
    "pt": "ALVO VISÍVEL"
  },
  "ui.magia.teleporte_alvo_vivo_visivel": {
    "en": "Choose a living, visible target.",
    "pt": "Escolha um alvo vivo e visível."
  },
  "ui.magia.teleporte_cancelado": {
    "en": "Teleport cancelled.",
    "pt": "Teleporte cancelado."
  },
  "ui.magia.teleporte_destino_cancelado": {
    "en": "Destination choice cancelled.",
    "pt": "Escolha de destino cancelada."
  },
  "ui.magia.teleporte_destino_instrucao": {
    "en": "Choose a free square up to {alcance} squares away from you.",
    "pt": "Escolha uma casa livre a até {alcance} quadrados de você."
  },
  "ui.magia.teleporte_destino_titulo": {
    "en": "🌀 TELEPORT DESTINATION",
    "pt": "🌀 DESTINO DO TELEPORTE"
  },
  "ui.magia.teleporte_destino_valido": {
    "en": "VALID DESTINATION",
    "pt": "DESTINO VÁLIDO"
  },
  "ui.magia.teleporte_mira_instrucao": {
    "en": "Choose yourself, a monster or another player in your line of sight.",
    "pt": "Escolha você, um monstro ou outro jogador na sua linha de visão."
  },
  "ui.magia.teleporte_mira_titulo": {
    "en": "🌀 TELEPORT",
    "pt": "🌀 TELEPORTE"
  },
  "ui.magia.teleporte_save_desc": {
    "en": "You have been chosen as the target of a Teleport.",
    "pt": "Você foi escolhido como alvo de um Teleporte."
  },
  "ui.magia.teleporte_save_efeito_consequencia": {
    "en": "If you fail, you are moved to a free square chosen by the caster.",
    "pt": "Se falhar, você será levado para uma casa livre escolhida pelo conjurador."
  },
  "ui.magia.teleporte_save_efeito_falhar": {
    "en": "Fail on purpose: allows the effect with no roll.",
    "pt": "Falhar voluntariamente: permite o efeito sem rolagem."
  },
  "ui.magia.teleporte_save_efeito_resistir": {
    "en": "Resist: make the Will save; if you succeed, nothing happens.",
    "pt": "Resistir: faz o teste de Vontade; se passar, nada acontece."
  },
  "ui.magia.teleporte_save_status": {
    "en": "WILL SAVE — DC {dc}",
    "pt": "TESTE DE VONTADE — CD {dc}"
  },
  "ui.magia.teleporte_save_titulo": {
    "en": "🌀 {caster} casts Teleport",
    "pt": "🌀 {caster} lança Teleporte"
  },
  "ui.magia.teleporte_toast_concluido": {
    "en": "🌀 Teleport complete.",
    "pt": "🌀 Teleporte concluído."
  },
  "ui.magia.teleporte_toast_resistiu": {
    "en": "🌀 {alvo} resisted Teleport.",
    "pt": "🌀 {alvo} resistiu ao Teleporte."
  },
  "ui.magia.tempestade_cabecalho": {
    "en": "🌪️ CYCLONES — FREE ACTION",
    "pt": "🌪️ CICLONES — AÇÃO LIVRE"
  },
  "ui.magia.tempestade_ciclone": {
    "en": "CYCLONE",
    "pt": "CICLONE"
  },
  "ui.magia.tempestade_ciclones.custo": {
    "en": "TEST: free, no slot/hunger/thirst",
    "pt": "TESTE: livre, sem slot/fome/sede"
  },
  "ui.magia.tempestade_ciclones.desc": {
    "en": "<b>Range:</b> 6 +1 every 2 levels<br>\n               <b>Area:</b> 3x3 +1 square every 3 levels<br>\n               <b>Cyclones:</b> creates 2d4 1x1 cyclones; you choose each one's starting position; each can move 2 squares per round<br>\n               <b>Impact:</b> 2d8 lightning, Reflex halves<br>\n               <b>Wind:</b> each square inside the storm costs 2 movement<br>\n               <b>Lightning:</b> 1d8 lightning every 2 rounds, Reflex halves<br>\n               <b>Flight:</b> a failed Fortitude save knocks down and applies fall damage<br>\n               <b>Cyclone:</b> Reflex success loses movement; failure loses movement and main action<br>\n               <b>Temporary test:</b> available to the cleric without a 5th-circle slot",
    "pt": "<b>Alcance:</b> 6 +1 a cada 2 níveis<br>\n               <b>Área:</b> 3x3 +1 casa a cada 3 níveis<br>\n               <b>Ciclones:</b> cria 2d4 ciclones 1x1; você escolhe a posição inicial de cada um; cada um pode mover 2 casas por rodada<br>\n               <b>Impacto:</b> 2d8 elétrico, Reflexos reduz à metade<br>\n               <b>Vento:</b> cada casa na tempestade custa 2 movimentos<br>\n               <b>Raios:</b> 1d8 elétrico a cada 2 rodadas, Reflexos reduz à metade<br>\n               <b>Voo:</b> Fortitude falha derruba e aplica dano de queda<br>\n               <b>Ciclone:</b> Reflexos sucesso perde movimento; falha perde movimento e ação principal<br>\n               <b>Teste temporário:</b> acessível ao clérigo sem slot de 5º círculo"
  },
  "ui.magia.tempestade_escolha_casa": {
    "en": "Choose a square inside the storm, up to 2 squares away.",
    "pt": "Escolha uma casa dentro da tempestade, a até 2 casas."
  },
  "ui.magia.tempestade_hover_erro": {
    "en": "Invalid position for the cyclone.",
    "pt": "Posição inválida para o ciclone."
  },
  "ui.magia.tempestade_hover_ok": {
    "en": "Valid position. Click to move.",
    "pt": "Posição válida. Clique para mover."
  },
  "ui.magia.tempestade_mira_instrucao": {
    "en": "Click the cyclone's new 1x1 position.",
    "pt": "Clique na nova posição 1x1 do ciclone."
  },
  "ui.magia.tempestade_mira_titulo": {
    "en": "🌪️ MOVE CYCLONE",
    "pt": "🌪️ MOVER CICLONE"
  },
  "ui.magia.tempestade_mova_ciclones": {
    "en": "Move each cyclone up to 2 squares. Each cyclone covers one square.",
    "pt": "Mova cada ciclone até 2 casas. Cada ciclone ocupa uma casa."
  },
  "ui.magia.tempestade_movimento_cancelado": {
    "en": "Move cancelled.",
    "pt": "Movimento cancelado."
  },
  "ui.magia.tempestade_pos_invalida": {
    "en": "Invalid position: use a free square inside the storm, up to 2 squares away.",
    "pt": "Posição inválida: use uma casa livre dentro da tempestade, a até 2 casas."
  },
  "ui.magia.tempestade_posicionamento_confirmar": {
    "en": "CREATE CYCLONES",
    "pt": "CRIAR CICLONES"
  },
  "ui.magia.tempestade_posicionamento_erro": {
    "en": "Choose a valid square inside the storm.",
    "pt": "Escolha uma casa válida dentro da tempestade."
  },
  "ui.magia.tempestade_posicionamento_instrucao": {
    "en": "Choose 1 to {count} valid squares inside the storm. You can position the rest in later turns.",
    "pt": "Escolha de 1 a {count} casas válidas dentro da tempestade. Você pode posicionar o restante em turnos posteriores."
  },
  "ui.magia.tempestade_posicionamento_limite": {
    "en": "All {count} cyclone positions are already selected.",
    "pt": "As {count} posições de ciclone já estão selecionadas."
  },
  "ui.magia.tempestade_posicionamento_ok": {
    "en": "Valid square. Click to select or deselect it.",
    "pt": "Casa válida. Clique para selecionar ou desmarcar."
  },
  "ui.magia.tempestade_posicionamento_titulo": {
    "en": "🌪️ PLACE CYCLONES",
    "pt": "🌪️ POSICIONAR CICLONES"
  },
  "ui.magia.tempestade_toast_aproxima": {
    "en": "🌪️ The storm draws near...",
    "pt": "🌪️ A tempestade se aproxima..."
  },
  "ui.magia.tempestade_toast_formada": {
    "en": "🌪️ {lado}×{lado} storm formed",
    "pt": "🌪️ Tempestade {lado}×{lado} formada"
  },
  "ui.magia.tempestade_toast_raios": {
    "en": "⚡ Lightning strikes the storm!",
    "pt": "⚡ Raios atingem a tempestade!"
  },
  "ui.magia.tempestade_todos_moveram": {
    "en": "Every cyclone has already moved this round.",
    "pt": "Todos os ciclones já se moveram nesta rodada."
  },
  "ui.magia.temporario_1d4_nivel_de_clerigo_rodadas": {
    "en": "⏳ Temporary — 1d4 + cleric level rounds",
    "pt": "⏳ Temporário — 1d4 + nível de clérigo rodadas"
  },
  "ui.magia.tentar_tornar_permanente": {
    "en": "Try to make the monster permanent",
    "pt": "Tentar tornar o monstro permanente"
  },
  "ui.magia.terreno_selecionado_escolha_duracao": {
    "en": "{terreno} selected. Choose the duration:",
    "pt": "{terreno} selecionado. Escolha a duração:"
  },
  "ui.magia.um_conjurador": {
    "en": "A caster",
    "pt": "Um conjurador"
  },
  "ui.magia.velocidade.desc": {
    "en": "<b>Effect:</b> every action is doubled<br>\n               <b>Cost:</b> each action still costs hunger/thirst<br>\n               <b>Duration:</b> 1d4 rounds",
    "pt": "<b>Efeito:</b> todas as ações são dobradas<br>\n               <b>Custo:</b> cada ação ainda custa fome/sede<br>\n               <b>Duração:</b> 1d4 rodadas"
  },
  "ui.magia.versao_alternativa_ficha_completa_nd_2_slo": {
    "en": "Alternate version · full sheet · CR + 2 slots",
    "pt": "Versão alternativa · ficha completa · ND + 2 slots"
  },
  "ui.magia.vinculo_maldito_da_dor.desc": {
    "en": "<b>Target:</b> 1 enemy in line of sight (up to 4 bonds)<br>\n               <b>Save:</b> Will negates<br>\n               <b>Effect:</b> each bond transfers 25% of the damage the caster takes to the bound enemy; the rest stays on the caster<br>\n               <b>Duration:</b> 1d4 + caster level rounds<br>\n               <b>Penalty:</b> the enemy takes -1 on its next attack, without stacking<br>\n               <b>Cost:</b> 🍖-1 💧-1 + 1 2nd-circle slot",
    "pt": "<b>Alvo:</b> 1 inimigo em linha de visão (máximo 4 vínculos)<br>\n               <b>Resistência:</b> Vontade nega<br>\n               <b>Efeito:</b> cada vínculo transfere 25% do dano sofrido pelo conjurador ao inimigo ligado; o restante permanece no conjurador<br>\n               <b>Duração:</b> 1d4 + nível de conjurador rodadas<br>\n               <b>Penalidade:</b> o inimigo sofre -1 no próximo ataque, sem acumular<br>\n               <b>Custo:</b> 🍖-1 💧-1 + 1 slot de 2º círculo"
  },
  "ui.mestre.retrato_alt": {
    "pt": "Mestre do Jogo",
    "en": "Game Master"
  },
  "ui.magia.visao_escuro.desc": {
    "en": "<b>Effect:</b> see in darkness and reveal traps, hidden stashes, and hidden or invisible enemies within your sight. Revealed enemies lose concealment benefits against you. Traps can still trigger.<br>\n               <b>Duration:</b> until the end of the mission<br>\n               <b>Cost:</b> 🍖-1 💧-1 + 1 second-circle slot",
    "pt": "<b>Efeito:</b> vê no escuro e revela armadilhas, esconderijos e inimigos ocultos ou invisíveis dentro do raio e da linha de visão. Inimigos revelados perdem os benefícios da ocultação contra você. Armadilhas ainda podem disparar.<br>\n               <b>Duração:</b> até o fim da missão<br>\n               <b>Custo:</b> 🍖-1 💧-1 + 1 slot de segundo círculo"
  },
  "ui.magia.voce": {
    "en": "🧙 You",
    "pt": "🧙 Você"
  },
  "ui.magia.voce_alvo": {
    "en": "You",
    "pt": "Você"
  },
  "ui.magia.voo.desc": {
    "en": "<b>Range:</b> 3 squares +1 every 3 caster levels<br><b>Target:</b> 1 ally (or yourself)<br><b>Effect:</b> grants Flight until the end of the mission; starting altitude 2, maximum 10<br><b>Control:</b> use the ↕ Altitude button and the scroll wheel, or L1 + L2/R2 on the gamepad<br><b>Cost:</b> 🍖-1 💧-1 + 1 slot",
    "pt": "<b>Alcance:</b> 3 quadrados +1 a cada 3 níveis de conjurador<br>\n               <b>Alvo:</b> 1 aliado (ou você)<br>\n               <b>Efeito:</b> ativa Voo até o fim da missão; altura inicial 2, máxima 10<br>\n               <b>Controle:</b> use o botão ↕ Altura e o scroll, ou L1 + L2/R2 no joystick<br>\n               <b>Custo:</b> 🍖-1 💧-1 + 1 slot"
  },
  "ui.maldicao.fome_eterna.ef": {"pt": "consumo sobrenatural de fome", "en": "supernatural hunger drain"},
  "ui.maldicao.sede_infinita.ef": {"pt": "consumo sobrenatural de sede", "en": "supernatural thirst drain"},
  "ui.maldicao.tocado_morte.ef": {"pt": "recuperação cada vez menos eficaz", "en": "healing grows less and less effective"},
  "ui.maldicao.licantropia.ef": {"pt": "transformação bestial", "en": "bestial transformation"},
  "ui.maldicao.corrupcao_crescente.ef": {"pt": "gera doenças e maldições", "en": "spawns diseases and curses"},
  "ui.maldicao.popup.efeito": {"pt": "Efeito: {efeito}.", "en": "Effect: {efeito}."},
  "ui.maldicao.popup.gravidade": {"pt": "Gravidade {gravidade} — o Templo cobra {preco} ouro para curá-la.", "en": "{gravidade} severity — the Temple charges {preco} gold to cure it."},
  "ui.maldicao.gravidade.leve": {"pt": "Leve", "en": "Light"},
  "ui.maldicao.gravidade.media": {"pt": "Média", "en": "Moderate"},
  "ui.maldicao.gravidade.grave": {"pt": "Grave", "en": "Severe"},
  "ui.maldicao.popup.origem.item": {"pt": "Veio de um item amaldiçoado — enquanto a maldição durar, peças que prendem não saem do lugar.", "en": "It came from a cursed item — while the curse lasts, binding pieces cannot be removed."},
  "ui.maldicao.popup.origem.armadilha": {"pt": "Disparada por uma armadilha.", "en": "Triggered by a trap."},
  "ui.maldicao.popup.origem.monstro": {"pt": "Lançada por um inimigo.", "en": "Cast by an enemy."},
  "ui.maldicao.popup.progressiva": {"pt": "Progressiva: está no estágio {n} e piora a cada 2 aventuras concluídas.", "en": "Progressive: it is at stage {n} and worsens every 2 completed adventures."},
  "ui.maldicao.popup.permanece": {"pt": "Permanece até ser purificada por um clérigo ou curada no Templo.", "en": "Lasts until purified by a cleric or cured at the Temple."},
  "ui.maldicao.lic.titulo": {"pt": "Amaldiçoado: transformou-se em Lobisomem", "en": "Cursed: turned into a Werewolf"},
  "ui.maldicao.lic.descricao": {"pt": "{motivo}. A forma lupina dura {duracao} rodadas.", "en": "{motivo}. The wolf form lasts {duracao} rounds."},
  "ui.maldicao.lic.estagio": {"pt": "Estágio {n}: +{forca} FOR, +{con} CON e +{des} DES.", "en": "Stage {n}: +{forca} STR, +{con} CON and +{des} DEX."},
  "ui.maldicao.lic.ia": {"pt": "A IA move e ataca a criatura mais próxima; em empate, prioriza aliados.", "en": "The AI moves and attacks the nearest creature; on a tie, it targets allies first."},
  "ui.maldicao.lic.ataques": {"pt": "Ganha Mordida e duas Garras.", "en": "Gains a Bite and two Claws."},
  "ui.maldicao.lic.motivo_desperta": {"pt": "a maldição desperta", "en": "the curse awakens"},
  "ui.maldicao.lic.motivo_pos_combate": {"pt": "resultado 1 após o combate", "en": "rolled a 1 after combat"},
  "ui.maldicao.lic.motivo_estagio": {"pt": "o estágio avançado força a transformação", "en": "the advanced stage forces the transformation"},
  "ui.maldicao.lic.motivo_d4": {"pt": "resultado {n} no d4", "en": "rolled {n} on the d4"},
  "ui.maldicao.alma_quebrada": {
    "en": "Broken Soul",
    "pt": "Alma Quebrada"
  },
  "ui.maldicao.alma_quebrada.ef": {
    "en": "receives no bonuses from allies",
    "pt": "não recebe bônus de aliados"
  },
  "ui.maldicao.ativa": {
    "en": "curse active",
    "pt": "maldição ativa"
  },
  "ui.maldicao.aura_profana": {
    "en": "Profane Aura",
    "pt": "Aura Profana"
  },
  "ui.maldicao.aura_profana.ef": {
    "en": "adjacent allies get −1 attack",
    "pt": "aliados adjacentes −1 ataque"
  },
  "ui.maldicao.azar_sobrenatural": {
    "en": "Supernatural Misfortune",
    "pt": "Azar Sobrenatural"
  },
  "ui.maldicao.azar_sobrenatural.ef": {
    "en": "the first natural 20 is not a critical",
    "pt": "primeiro 20 natural não é crítico"
  },
  "ui.maldicao.carne_fragil": {
    "en": "Fragile Flesh",
    "pt": "Carne Frágil"
  },
  "ui.maldicao.carne_fragil.ef": {
    "en": "+2 damage taken",
    "pt": "+2 dano recebido"
  },
  "ui.maldicao.corpo_exausto": {
    "en": "Exhausted Body",
    "pt": "Corpo Exausto"
  },
  "ui.maldicao.corpo_exausto.ef": {
    "en": "actions cost +1 hunger and thirst",
    "pt": "ações custam +1 fome e sede"
  },
  "ui.maldicao.correntes_invisiveis": {
    "en": "Invisible Chains",
    "pt": "Correntes Invisíveis"
  },
  "ui.maldicao.correntes_invisiveis.ef": {
    "en": "−3 movement",
    "pt": "−3 movimento"
  },
  "ui.maldicao.corrupcao_crescente": {
    "en": "Growing Corruption",
    "pt": "Corrupção Crescente"
  },
  "ui.maldicao.dor_constante": {
    "en": "Constant Pain",
    "pt": "Dor Constante"
  },
  "ui.maldicao.dor_constante.ef": {
    "en": "actions deal 1 damage to you",
    "pt": "ações causam 1 dano"
  },
  "ui.maldicao.eco_morte": {
    "en": "Echo of Death",
    "pt": "Eco da Morte"
  },
  "ui.maldicao.eco_morte.ef": {
    "en": "an ally's death deals 10 damage",
    "pt": "morte de aliado causa 10 dano"
  },
  "ui.maldicao.espirito_covarde": {
    "en": "Cowardly Spirit",
    "pt": "Espírito Covarde"
  },
  "ui.maldicao.espirito_covarde.ef": {
    "en": "−2 Will",
    "pt": "−2 Vontade"
  },
  "ui.maldicao.estagio": {
    "en": "(stage {n})",
    "pt": "(estágio {n})"
  },
  "ui.maldicao.fome_eterna": {
    "en": "Eternal Hunger",
    "pt": "Fome Eterna"
  },
  "ui.maldicao.fortuna_roubada": {
    "en": "Stolen Fortune",
    "pt": "Fortuna Roubada"
  },
  "ui.maldicao.fortuna_roubada.ef": {
    "en": "half the gold acquired",
    "pt": "metade do ouro adquirido"
  },
  "ui.maldicao.fraqueza_arcana": {
    "en": "Arcane Weakness",
    "pt": "Fraqueza Arcana"
  },
  "ui.maldicao.fraqueza_arcana.ef": {
    "en": "spells deal half damage",
    "pt": "magias causam metade do dano"
  },
  "ui.maldicao.lamina_enferrujada": {
    "en": "Rusted Blade",
    "pt": "Lâmina Enferrujada"
  },
  "ui.maldicao.lamina_enferrujada.ef": {
    "en": "−2 physical damage",
    "pt": "−2 dano físico"
  },
  "ui.maldicao.licantropia": {
    "en": "Lycanthropy",
    "pt": "Licantropia"
  },
  "ui.maldicao.maldicao_ferrugem": {
    "en": "Curse of Rust",
    "pt": "Maldição da Ferrugem"
  },
  "ui.maldicao.maldicao_ferrugem.ef": {
    "en": "equipment degrades after combat",
    "pt": "equipamento degrada após combate"
  },
  "ui.maldicao.maos_tremulas": {
    "en": "Trembling Hands",
    "pt": "Mãos Trêmulas"
  },
  "ui.maldicao.maos_tremulas.ef": {
    "en": "−2 on attacks",
    "pt": "−2 em ataques"
  },
  "ui.maldicao.marca_cacador": {
    "en": "Hunter's Mark",
    "pt": "Marca do Caçador"
  },
  "ui.maldicao.marca_cacador.ef": {
    "en": "enemies get +1 to attack you",
    "pt": "inimigos +1 para atacar você"
  },
  "ui.maldicao.olhos_escuridao": {
    "en": "Eyes of Darkness",
    "pt": "Olhos da Escuridão"
  },
  "ui.maldicao.olhos_escuridao.ef": {
    "en": "−2 vision",
    "pt": "−2 visão"
  },
  "ui.maldicao.passos_pesados": {
    "en": "Heavy Steps",
    "pt": "Passos Pesados"
  },
  "ui.maldicao.passos_pesados.ef": {
    "en": "moving costs +1 thirst",
    "pt": "mover custa +1 sede"
  },
  "ui.maldicao.sangramento_profano": {
    "en": "Profane Bleeding",
    "pt": "Sangramento Profano"
  },
  "ui.maldicao.sangramento_profano.ef": {
    "en": "1 damage at the start of your turn after taking damage",
    "pt": "1 dano no início do turno após sofrer dano"
  },
  "ui.maldicao.sede_infinita": {
    "en": "Endless Thirst",
    "pt": "Sede Infinita"
  },
  "ui.maldicao.silencio_deuses": {
    "en": "Silence of the Gods",
    "pt": "Silêncio dos Deuses"
  },
  "ui.maldicao.silencio_deuses.ef": {
    "en": "cannot cast spells",
    "pt": "não lança magias"
  },
  "ui.maldicao.tocado_morte": {
    "en": "Death-Touched",
    "pt": "Tocado pela Morte"
  },
  "ui.maldicao.voz_quebrada": {
    "en": "Broken Voice",
    "pt": "Voz Quebrada"
  },
  "ui.maldicao.voz_quebrada.ef": {
    "en": "cannot use Songs",
    "pt": "não usa Canções"
  },
  "ui.marcado.chamado_do_inverno": {
    "en": "❄️ Call of Winter",
    "pt": "❄️ Chamado do Inverno"
  },
  "ui.marcado.escolha_o_tipo_de_terreno_criado_pela_magi": {
    "en": "Choose the terrain type created by the spell:",
    "pt": "Escolha o tipo de terreno criado pela magia:"
  },
  "ui.marcado.habilidades_de_heroi_ficam_bloqueadas_enqu": {
    "en": "Hero abilities stay locked while it lasts.",
    "pt": "Habilidades de herói ficam bloqueadas enquanto durar."
  },
  "ui.marcado.permanente_custo_adicional_de_20_fome_e_20": {
    "en": "♾️ Permanent — extra cost of 20 Hunger and 20 Thirst",
    "pt": "♾️ Permanente — custo adicional de 20 Fome e 20 Sede"
  },
  "ui.marcado.piso_congelado": {
    "en": "🧊 Frozen Floor",
    "pt": "🧊 Piso congelado"
  },
  "ui.menu.joystick_camera_sensitivity": {
    "en": "Camera sensitivity",
    "pt": "Sensibilidade da câmera"
  },
  "ui.menu.joystick_cursor_speed": {
    "en": "Cursor speed",
    "pt": "Velocidade do cursor"
  },
  "ui.menu.joystick_direct_move": {
    "en": "Direct movement (stick commits steps)",
    "pt": "Movimento direto (o analógico confirma os passos)"
  },
  "ui.menu.joystick_next_target": {
    "en": "Next target",
    "pt": "Próximo alvo"
  },
  "ui.menu.joystick_shortcut_left": {
    "en": "Shortcut modifier 1",
    "pt": "Modificador de atalho 1"
  },
  "ui.menu.joystick_shortcut_right": {
    "en": "Shortcut modifier 2",
    "pt": "Modificador de atalho 2"
  },
  "ui.menu.joystick_shortcut_third": {
    "en": "Shortcut modifier 3",
    "pt": "Modificador de atalho 3"
  },
  "ui.menu.joystick_vibration": {
    "en": "Vibration",
    "pt": "Vibração"
  },
  "ui.mestre.a_altura_desta_criatura_e_fixa": {
    "en": "This creature's altitude is fixed.",
    "pt": "A altura desta criatura é fixa."
  },
  "ui.mestre.aba_comando": {
    "en": "🗣️ Command",
    "pt": "🗣️ Comando"
  },
  "ui.mestre.aba_monstros": {
    "en": "📋 Monsters",
    "pt": "📋 Monstros"
  },
  "ui.mestre.acao": {
    "en": "⚡ ACTION",
    "pt": "⚡ AÇÃO"
  },
  "ui.mestre.acao_de_combate": {
    "en": "Combat action",
    "pt": "Ação de combate"
  },
  "ui.mestre.acao_gasta": {
    "en": "action already used",
    "pt": "ação já gasta"
  },
  "ui.mestre.acao_tipo.acao": {
    "en": "action",
    "pt": "ação"
  },
  "ui.mestre.acao_tipo.acao_livre": {
    "en": "free",
    "pt": "livre"
  },
  "ui.mestre.acao_tipo.magia": {
    "en": "spell",
    "pt": "magia"
  },
  "ui.mestre.acao_tipo.passiva": {
    "en": "passive",
    "pt": "passiva"
  },
  "ui.mestre.alcance": {
    "en": "range",
    "pt": "alcance"
  },
  "ui.mestre.alcance_n": {
    "en": "range {n}",
    "pt": "alcance {n}"
  },
  "ui.mestre.alcance_q": {
    "en": "range {n}sq",
    "pt": "alcance {n}q"
  },
  "ui.mestre.altura_rotulo": {
    "en": "🪽 Height",
    "pt": "🪽 Altura"
  },
  "ui.mestre.alvo": {
    "en": "TARGET",
    "pt": "ALVO"
  },
  "ui.mestre.alvo_invalido_motivo": {
    "en": "Invalid target: {motivo}",
    "pt": "Alvo inválido: {motivo}"
  },
  "ui.mestre.alvo_semi": {
    "en": "— target (Semi) —",
    "pt": "— alvo (Semi) —"
  },
  "ui.mestre.area_efetiva": {
    "en": "effective area",
    "pt": "área efetiva"
  },
  "ui.mestre.armado_label": {
    "en": "ARMED",
    "pt": "ARMADO"
  },
  "ui.mestre.arte_3d": {
    "en": "🔎 3D art (models and images)",
    "pt": "🔎 Arte 3D (modelos e imagens)"
  },
  "ui.mestre.ataque": {
    "en": "Attack",
    "pt": "Ataque"
  },
  "ui.mestre.ataque_alcanca": {
    "en": "The attack reaches {n} square(s){forma}.",
    "pt": "O ataque alcança {n} quadrado(s){forma}."
  },
  "ui.mestre.ataque_basico": {
    "en": "⚔️ Basic attack",
    "pt": "⚔️ Ataque básico"
  },
  "ui.mestre.ataques": {
    "en": "ATTACKS",
    "pt": "ATAQUES"
  },
  "ui.mestre.ataques_disponiveis_gastos": {
    "en": "{disp} attack(s) available; {gastos} used",
    "pt": "{disp} ataque(s) disponível(is); {gastos} gasto(s)"
  },
  "ui.mestre.janela.titulo": {
    "en": "🎲 Master",
    "pt": "🎲 Mestre"
  },
  "ui.mestre.janela.arrastar": {
    "en": "Drag to move · double-click to minimize",
    "pt": "Arraste para mover · duplo clique para minimizar"
  },
  "ui.mestre.janela.opacidade": {
    "en": "Panel opacity",
    "pt": "Opacidade do painel"
  },
  "ui.mestre.grupo.sala": {"en": "Room {n}", "pt": "Sala {n}"},
  "ui.mestre.grupo.sem_sala": {"en": "No room", "pt": "Sem sala"},
  "ui.mestre.grupo.contagem": {"en": "{n} monster(s), {a} awake", "pt": "{n} monstro(s), {a} acordado(s)"},
  "ui.mestre.grupo.papel.entrance": {"en": "entrance", "pt": "entrada"},
  "ui.mestre.grupo.papel.boss": {"en": "boss", "pt": "chefe"},
  "ui.mestre.itens.aba": {"en": "🎒 Items", "pt": "🎒 Itens"},
  "ui.mestre.itens.dica_alvo": {"en": "Pick a monster in the Monsters tab to give it items.", "pt": "Escolha um monstro na aba Monstros para dar itens a ele."},
  "ui.mestre.janela.fonte_menos": {"en": "Smaller text", "pt": "Letra menor"},
  "ui.mestre.janela.fonte_mais": {"en": "Larger text", "pt": "Letra maior"},
  "ui.mestre.janela.minimizar": {
    "en": "Minimize / restore",
    "pt": "Minimizar / restaurar"
  },
  "ui.mestre.janela.ocultar": {
    "en": "Hide panel (G shows it again)",
    "pt": "Esconder painel (G mostra de novo)"
  },
  "ui.mestre.janela.redimensionar": {
    "en": "Drag to resize",
    "pt": "Arraste para redimensionar"
  },
  "ui.mestre.janela.pilula": {
    "en": "🎲 Master · G",
    "pt": "🎲 Mestre · G"
  },
  "ui.mestre.ativo": {
    "en": "🎯 Active",
    "pt": "🎯 Ativo"
  },
  "ui.mestre.ator": {
    "en": "actor",
    "pt": "ator"
  },
  "ui.mestre.atributos_resistencias": {
    "en": "ATTRIBUTES AND SAVES",
    "pt": "ATRIBUTOS E RESISTÊNCIAS"
  },
  "ui.mestre.auto": {
    "en": "Auto",
    "pt": "Auto"
  },
  "ui.mestre.bardo": {
    "en": "Bard",
    "pt": "Bardo"
  },
  "ui.mestre.bonus": {
    "en": "✨ BONUS",
    "pt": "✨ BÔNUS"
  },
  "ui.mestre.caract_linha": {
    "en": "AI: {ia} · size {tam} · XP {xp} · gold {ouro}",
    "pt": "IA: {ia} · tamanho {tam} · XP {xp} · ouro {ouro}"
  },
  "ui.mestre.caracteristicas": {
    "en": "TRAITS",
    "pt": "CARACTERÍSTICAS"
  },
  "ui.mestre.casa_fora_alcance": {
    "en": "the square is out of {alvo}'s range ({n} square(s))",
    "pt": "a casa está fora do alcance de {alvo} ({n} casa(s))"
  },
  "ui.mestre.casa_fora_area_efetiva": {
    "en": "the square is not in {alvo}'s effective area",
    "pt": "a casa não está na área efetiva de {alvo}"
  },
  "ui.mestre.clerigo": {
    "en": "Cleric",
    "pt": "Clérigo"
  },
  "ui.mestre.clique_criatura_valida": {
    "en": "Click a valid creature inside the red squares.",
    "pt": "Clique numa criatura válida dentro dos quadrados vermelhos."
  },
  "ui.mestre.clique_em_um_heroi_dentro_das_casas_vermel": {
    "en": "click a hero inside the strike's red squares.",
    "pt": "clique em um herói dentro das casas vermelhas do golpe."
  },
  "ui.mestre.clique_em_uma_casa_livre_para_posicionar_o": {
    "en": "Click a free square to place the hero.",
    "pt": "Clique em uma casa livre para posicionar o herói."
  },
  "ui.mestre.clique_em_uma_criatura_valida_dentro_da_ar": {
    "en": "click a valid creature inside the highlighted area.",
    "pt": "clique em uma criatura válida dentro da área destacada."
  },
  "ui.mestre.clique_implantar": {
    "en": "Click a free square to deploy (Esc cancels)",
    "pt": "Clique numa casa livre para implantar (Esc cancela)"
  },
  "ui.mestre.conjurador_nivel": {
    "en": "caster level {n}",
    "pt": "conjurador nível {n}"
  },
  "ui.mestre.corpo_a_corpo": {
    "en": "melee",
    "pt": "corpo a corpo"
  },
  "ui.mestre.cr_medio": {
    "en": "average CR",
    "pt": "CR médio"
  },
  "ui.mestre.custa_movimento_ponto": {
    "en": "(costs {n} movement/point)",
    "pt": "(custa {n} movimento/ponto)"
  },
  "ui.mestre.custo.bonus": {
    "en": "BONUS",
    "pt": "BÔNUS"
  },
  "ui.mestre.custo.livre": {
    "en": "FREE",
    "pt": "LIVRE"
  },
  "ui.mestre.custo.principal": {
    "en": "ACTION",
    "pt": "AÇÃO"
  },
  "ui.mestre.defesas": {
    "en": "BESTIARY DEFENCES",
    "pt": "DEFESAS DO BESTIÁRIO"
  },
  "ui.mestre.descer": {
    "en": "↓ Descend",
    "pt": "↓ Descer"
  },
  "ui.mestre.desativar": {
    "en": "Deactivate",
    "pt": "Desativar"
  },
  "ui.mestre.diagnostico": {
    "en": "DIAGNOSTICS",
    "pt": "DIAGNÓSTICO"
  },
  "ui.mestre.disp_abrev": {
    "en": "avail.",
    "pt": "disp."
  },
  "ui.mestre.em_linha_reta": {
    "en": " in a straight line",
    "pt": " em linha reta"
  },
  "ui.mestre.encerrar_monstro": {
    "en": "End monster's turn",
    "pt": "Encerrar monstro"
  },
  "ui.mestre.encerrar_simulacao": {
    "en": "■ End simulation",
    "pt": "■ Encerrar simulação"
  },
  "ui.mestre.equipado_passivas": {
    "en": "EQUIPPED ({eq}) · PASSIVES ({pas})",
    "pt": "EQUIPADO ({eq}) · PASSIVAS ({pas})"
  },
  "ui.mestre.inv.mun.flechas": {
    "en": "Arrows",
    "pt": "Flechas"
  },
  "ui.mestre.inv.mun.virotes": {
    "en": "Bolts",
    "pt": "Virotes"
  },
  "ui.mestre.inv.mun.incendiarios": {
    "en": "Incendiary Bolts",
    "pt": "Virotes Incendiários"
  },
  "ui.mestre.inv.mun.alquimicos": {
    "en": "Alchemical Bolts",
    "pt": "Virotes Alquímicos"
  },
  "ui.mestre.inv.titulo": {
    "en": "Inventory",
    "pt": "Inventário"
  },
  "ui.mestre.inv.mao_principal": {
    "en": "Main hand",
    "pt": "Mão principal"
  },
  "ui.mestre.inv.mao_secundaria": {
    "en": "Off hand",
    "pt": "Mão secundária"
  },
  "ui.mestre.inv.armadura": {
    "en": "Armor",
    "pt": "Armadura"
  },
  "ui.mestre.inv.cabeca": {
    "en": "Head",
    "pt": "Cabeça"
  },
  "ui.mestre.inv.botas": {
    "en": "Boots",
    "pt": "Botas"
  },
  "ui.mestre.inv.extra": {
    "en": "Extra",
    "pt": "Extra"
  },
  "ui.mestre.inv.bolsa": {
    "en": "Bag",
    "pt": "Bolsa"
  },
  "ui.mestre.inv.municao": {
    "en": "Ammo",
    "pt": "Munição"
  },
  "ui.mestre.espacos.chapeu_pronto": {
    "en": "extra slot ready",
    "pt": "espaço extra pronto"
  },
  "ui.mestre.espacos.chapeu_volta": {
    "en": "extra slot back in {n} round(s)",
    "pt": "espaço extra volta em {n} rodada(s)"
  },
  "ui.mestre.espacos.pronta": {
    "en": "ready",
    "pt": "pronta"
  },
  "ui.mestre.espacos.reserva": {
    "en": "{n} of {total} left this combat",
    "pt": "{n} de {total} restantes no combate"
  },
  "ui.mestre.espacos.restam_usos": {
    "en": "{n}/{max} uses left",
    "pt": "restam {n}/{max}"
  },
  "ui.mestre.escolha_o_alvo_item": {
    "en": "{nome} — Choose the target",
    "pt": "{nome} — Escolha o alvo"
  },
  "ui.mestre.escolha_os_esqueletos": {
    "en": "{nome} — Choose the skeletons",
    "pt": "{nome} — Escolha os esqueletos"
  },
  "ui.mestre.escolha_um_heroi_e_clique_em_uma_casa_livr": {
    "en": "Choose a hero and click a free square to place them as a test target.",
    "pt": "Escolha um herói e clique em uma casa livre para colocá-lo como alvo de teste."
  },
  "ui.mestre.escolha_uma_casa_ou_criatura_dentro_da_are": {
    "en": "Choose a square or creature inside the highlighted area.",
    "pt": "Escolha uma casa ou criatura dentro da área destacada."
  },
  "ui.mestre.esta_habilidade": {
    "en": "this ability",
    "pt": "esta habilidade"
  },
  "ui.mestre.este_ataque_so_pode_ser_usado_em_linha_ret": {
    "en": "this attack can only be used in a straight line.",
    "pt": "este ataque só pode ser usado em linha reta."
  },
  "ui.mestre.este_golpe": {
    "en": "this strike",
    "pt": "este golpe"
  },
  "ui.mestre.falas": {
    "en": "LINES",
    "pt": "FALAS"
  },
  "ui.mestre.ficha_de": {
    "en": "{nome}'s sheet",
    "pt": "Ficha de {nome}"
  },
  "ui.mestre.fraquezas": {
    "en": "Weaknesses",
    "pt": "Fraquezas"
  },
  "ui.mestre.gastam_acao": {
    "en": "— they use the action",
    "pt": "— gastam a ação"
  },
  "ui.mestre.golpe": {
    "en": "Strike",
    "pt": "Golpe"
  },
  "ui.mestre.golpe_armado_clique_numa_casa_vermelha": {
    "en": "Strike armed — click a red square.",
    "pt": "Golpe armado — clique numa casa vermelha."
  },
  "ui.mestre.golpe_desarmado": {
    "en": "Strike disarmed.",
    "pt": "Golpe desarmado."
  },
  "ui.mestre.guerreiro": {
    "en": "Warrior",
    "pt": "Guerreiro"
  },
  "ui.mestre.habilidades": {
    "en": "ABILITIES",
    "pt": "HABILIDADES"
  },
  "ui.mestre.habilidades_do_heroi": {
    "en": "Hero abilities",
    "pt": "Habilidades do herói"
  },
  "ui.mestre.habilidades_titulo": {
    "en": "Abilities",
    "pt": "Habilidades"
  },
  "ui.mestre.heroi": {
    "en": "HERO",
    "pt": "HERÓI"
  },
  "ui.mestre.heroi_de_teste": {
    "en": "Test hero",
    "pt": "Herói de teste"
  },
  "ui.mestre.heroi_de_teste_turno_ativo": {
    "en": "Test hero · active turn",
    "pt": "Herói de teste · turno ativo"
  },
  "ui.mestre.heroi_teste_aguarde_turno": {
    "en": "Wait for this hero's turn to control it.",
    "pt": "Aguarde o turno deste herói para controlá-lo."
  },
  "ui.mestre.herois_de_teste": {
    "en": "TEST HEROES",
    "pt": "HERÓIS DE TESTE"
  },
  "ui.mestre.historico_recente": {
    "en": "📜 RECENT HISTORY",
    "pt": "📜 HISTÓRICO RECENTE"
  },
  "ui.mestre.ia_apenas": {
    "en": "AI only",
    "pt": "IA apenas"
  },
  "ui.mestre.ia_padrao": {
    "en": "default",
    "pt": "padrão"
  },
  "ui.mestre.implantacao_cancelada": {
    "en": "Deployment cancelled.",
    "pt": "Implantação cancelada."
  },
  "ui.mestre.imunidades": {
    "en": "Immunities",
    "pt": "Imunidades"
  },
  "ui.mestre.iniciar_combate": {
    "en": "▶ Start combat",
    "pt": "▶ Iniciar combate"
  },
  "ui.mestre.instrumento": {
    "en": "Use instrument",
    "pt": "Usar instrumento"
  },
  "ui.mestre.itens_bolsa": {
    "en": "ITEMS (bag)",
    "pt": "ITENS (bolsa)"
  },
  "ui.mestre.ja_esta_na_mesa": {
    "en": "Already on the table",
    "pt": "Já está na mesa"
  },
  "ui.mestre.ladino": {
    "en": "Rogue",
    "pt": "Ladino"
  },
  "ui.mestre.magias": {
    "en": "SPELLS",
    "pt": "MAGIAS"
  },
  "ui.mestre.magias_disponiveis": {
    "en": "AVAILABLE SPELLS",
    "pt": "MAGIAS DISPONÍVEIS"
  },
  "ui.mestre.magias_habilidades": {
    "en": "SPELLS AND ABILITIES",
    "pt": "MAGIAS E HABILIDADES"
  },
  "ui.mestre.magias_monstro": {
    "en": "✦ MONSTER SPELLS",
    "pt": "✦ MAGIAS DO MONSTRO"
  },
  "ui.mestre.magias_sec": {
    "en": "Spells",
    "pt": "Magias"
  },
  "ui.mestre.mago": {
    "en": "Mage",
    "pt": "Mago"
  },
  "ui.mestre.manual": {
    "en": "Manual",
    "pt": "Manual"
  },
  "ui.mestre.mapa_cr": {
    "en": "🗺️ CR Map",
    "pt": "🗺️ Mapa de CR"
  },
  "ui.mestre.mesa_livre_posicione": {
    "en": "Free table: place heroes and monsters before starting.",
    "pt": "Mesa livre: posicione heróis e monstros antes de iniciar."
  },
  "ui.mestre.mestre": {
    "en": "⚠️ Master",
    "pt": "⚠️ Mestre"
  },
  "ui.mestre.mestre_do_jogo": {
    "en": "📖 Game Master",
    "pt": "📖 Mestre do Jogo"
  },
  "ui.mestre.metade_dano": {
    "en": "half damage",
    "pt": "metade do dano"
  },
  "ui.mestre.minimapa_indisponivel": {
    "en": "Minimap unavailable.",
    "pt": "Minimapa indisponível."
  },
  "ui.mestre.mira_cancelada": {
    "en": "Aim cancelled.",
    "pt": "Mira cancelada."
  },
  "ui.mestre.mira_legenda": {
    "en": "{icone} {rotulo} — click a red square | ESC cancels",
    "pt": "{icone} {rotulo} — clique numa casa vermelha | ESC cancela"
  },
  "ui.mestre.monstro": {
    "en": "Monster",
    "pt": "Monstro"
  },
  "ui.mestre.monstro_sem_habilidades": {
    "en": "This monster has no abilities.",
    "pt": "Este monstro não possui habilidades."
  },
  "ui.mestre.monstro_sem_magias": {
    "en": "This monster has no spells.",
    "pt": "Este monstro não possui magias."
  },
  "ui.mestre.movimento": {
    "en": "👣 MOVEMENT",
    "pt": "👣 MOVIMENTO"
  },
  "ui.mestre.oculto": {
    "en": "hidden",
    "pt": "oculto"
  },
  "ui.mestre.movimento_reduzido": {
    "en": "🐌 reduced movement",
    "pt": "🐌 movimento reduzido"
  },
  "ui.mestre.nao_implementada": {
    "en": "not implemented",
    "pt": "não implementada"
  },
  "ui.mestre.nd_nivel": {
    "en": "CR {nd} · level {nivel}",
    "pt": "ND {nd} · nível {nivel}"
  },
  "ui.mestre.nenhum_monstro_em_foco": {
    "en": "No monster in focus.<br>Click a monster on the board or in the Monsters tab.",
    "pt": "Nenhum monstro em foco.<br>Clique num monstro no tabuleiro ou na aba Monstros."
  },
  "ui.mestre.nenhum_monstro_na_masmorra": {
    "en": "No monster in the dungeon.",
    "pt": "Nenhum monstro na masmorra."
  },
  "ui.mestre.nenhuma_acao_registrada": {
    "en": "No action recorded.",
    "pt": "Nenhuma ação registrada."
  },
  "ui.mestre.nenhuma_habilidade_ativa": {
    "en": "No active ability.",
    "pt": "Nenhuma habilidade ativa."
  },
  "ui.mestre.nenhuma_passiva": {
    "en": "No passive.",
    "pt": "Nenhuma passiva."
  },
  "ui.mestre.o_proprio_monstro_nao_pode_ser_escolhido_c": {
    "en": "the monster itself cannot be chosen as the target.",
    "pt": "o próprio monstro não pode ser escolhido como alvo."
  },
  "ui.mestre.ocupacao": {
    "en": "footprint",
    "pt": "ocupação"
  },
  "ui.mestre.paladino": {
    "en": "Paladin",
    "pt": "Paladino"
  },
  "ui.mestre.percepcao_nota": {
    "en": "sheet base · +1 per living ally within 3 squares during stealth",
    "pt": "base da ficha · +1 por aliado vivo a até 3 casas durante furtividade"
  },
  "ui.mestre.poder_preview": {
    "en": "power {n} · player preview:",
    "pt": "poder {n} · preview jogadores:"
  },
  "ui.mestre.porte": {
    "en": "SIZE",
    "pt": "PORTE"
  },
  "ui.mestre.porte_medio": {
    "en": "medium",
    "pt": "médio"
  },
  "ui.mestre.recarga_n_rodadas": {
    "en": "⏳ cooldown: {n} round(s)",
    "pt": "⏳ recarga: {n} rodada(s)"
  },
  "ui.mestre.recarga_rodadas_curta": {
    "en": "cooldown {n} rounds",
    "pt": "recarga {n} rodadas"
  },
  "ui.mestre.reducao": {
    "en": "reduction {n}",
    "pt": "redução {n}"
  },
  "ui.mestre.reforcos": {
    "en": "REINFORCEMENTS",
    "pt": "REFORÇOS"
  },
  "ui.mestre.resistencias": {
    "en": "Resistances",
    "pt": "Resistências"
  },
  "ui.mestre.rodada_vez_de": {
    "en": "Round {n} · {nome}'s turn",
    "pt": "Rodada {n} · vez de {nome}"
  },
  "ui.mestre.simulacao_fim_herois": {
    "en": "Simulation ended: all test heroes were defeated.",
    "pt": "Simulação encerrada: todos os heróis de teste foram derrotados."
  },
  "ui.mestre.simulacao_fim_monstros": {
    "en": "Simulation ended: all monsters were defeated.",
    "pt": "Simulação encerrada: todos os monstros foram derrotados."
  },
  "ui.mestre.selecionados_aplicar_todos": {
    "en": "{n} selected — apply to all:",
    "pt": "{n} selecionado(s) — aplicar a todos:"
  },
  "ui.mestre.sem_alvo_vivo": {
    "en": "No living target",
    "pt": "Sem alvo vivo"
  },
  "ui.mestre.sem_ataque": {
    "en": "No attack registered.",
    "pt": "Nenhum ataque cadastrado."
  },
  "ui.mestre.sem_efeito_em_monstros": {
    "en": "no effect on monsters",
    "pt": "sem efeito em monstros"
  },
  "ui.mestre.sem_habilidade": {
    "en": "No ability.",
    "pt": "Nenhuma habilidade."
  },
  "ui.mestre.sem_heroi_vivo": {
    "en": "No living hero.",
    "pt": "Nenhum herói vivo."
  },
  "ui.mestre.sem_magia": {
    "en": "No spell.",
    "pt": "Nenhuma magia."
  },
  "ui.mestre.sem_reforcos": {
    "en": "No reinforcements or lines in this dungeon.",
    "pt": "Sem reforços nem falas nesta masmorra."
  },
  "ui.mestre.semi": {
    "en": "Semi",
    "pt": "Semi"
  },
  "ui.mestre.simulacao_de_combate": {
    "en": "COMBAT SIMULATION",
    "pt": "SIMULAÇÃO DE COMBATE"
  },
  "ui.mestre.subir": {
    "en": "↑ Ascend",
    "pt": "↑ Subir"
  },
  "ui.mestre.tecla_h_sufixo": {
    "en": " · key H",
    "pt": " · tecla H"
  },
  "ui.mestre.teste_acao": {
    "en": "Action",
    "pt": "Ação"
  },
  "ui.mestre.teste_bonus": {
    "en": "Bonus",
    "pt": "Bônus"
  },
  "ui.mestre.teste_encerrar_vez": {
    "en": "⏭ End turn",
    "pt": "⏭ Encerrar vez"
  },
  "ui.mestre.teste_livre": {
    "en": "free",
    "pt": "livre"
  },
  "ui.mestre.teste_movimento": {
    "en": "Movement",
    "pt": "Movimento"
  },
  "ui.mestre.teste_usada": {
    "en": "used",
    "pt": "usada"
  },
  "ui.mestre.usos_por_combate": {
    "en": "{n} use(s) per combat",
    "pt": "{n} uso(s) por combate"
  },
  "ui.metamagia.aprimorar": {
    "en": "Free action. +{n} to the spell's saving throw DC.",
    "pt": "Ação livre. +{n} na CD do teste de resistência da magia."
  },
  "ui.metamagia.armadas": {
    "en": "Metamagics armed. Choose the spell and the target manually.",
    "pt": "Metamagias armadas. Escolha a magia e o alvo manualmente."
  },
  "ui.metamagia.empilha_ate": {
    "en": "(stacks up to {n})",
    "pt": "(empilha até {n})"
  },
  "ui.metamagia.escolha_somente": {
    "en": "Choose only {n} metamagics for Arcane Weaving.",
    "pt": "Escolha somente {n} metamagias para a Tecelagem Arcana."
  },
  "ui.metamagia.escolha_uma": {
    "en": "Choose one of the mage's three metamagics.",
    "pt": "Escolha uma das três metamagias do mago."
  },
  "ui.metamagia.estender": {
    "en": "Free action. +{n} round to the spell's duration.",
    "pt": "Ação livre. +{n} rodada na duração da magia."
  },
  "ui.metamagia.estender_plural": {
    "en": "Free action. +{n} rounds to the spell's duration.",
    "pt": "Ação livre. +{n} rodadas na duração da magia."
  },
  "ui.metamagia.fortalecer": {
    "en": "Free action. Multiplies the spell's damage by {mult}.",
    "pt": "Ação livre. Multiplica o dano da magia por {mult}."
  },
  "ui.metamagia.limite_armadas": {
    "en": "Metamagic limit reached ({n}). Disarm one first; Arcane Weaving lets you combine more.",
    "pt": "Limite de metamagias armadas ({n}). Desarme uma antes; a Tecelagem Arcana permite combinar."
  },
  "ui.metamagia.tecelagem_so_turno": {
    "en": "Arcane Weaving can only be prepared on the mage's turn.",
    "pt": "Tecelagem Arcana só pode ser preparada no turno do mago."
  },
  "ui.metamagia.tres_armadas": {
    "en": "Three metamagics armed. Choose the spell and the target manually.",
    "pt": "Três metamagias armadas. Escolha a magia e o alvo manualmente."
  },
  "ui.mira.alcance": {
    "en": "RANGE",
    "pt": "ALCANCE"
  },
  "ui.mira.alvo_valido_confirmar_para_arremessar": {
    "en": "Valid target — confirm to throw.",
    "pt": "Alvo válido — confirmar para arremessar."
  },
  "ui.mira.atacar_titulo": {
    "en": "{icone} ATTACK",
    "pt": "{icone} ATACAR"
  },
  "ui.mira.ataque_cancelado": {
    "en": "Attack cancelled.",
    "pt": "Ataque cancelado."
  },
  "ui.mira.bloqueado": {
    "en": "BLOCKED",
    "pt": "BLOQUEADO"
  },
  "ui.mira.cadaver_valido_confirme_para_animar": {
    "en": "Valid corpse — confirm to animate.",
    "pt": "Cadáver válido — confirme para animar."
  },
  "ui.mira.casa": {
    "en": "SQUARE",
    "pt": "CASA"
  },
  "ui.mira.casa_valida_clique_para_marcar_ou_desmarca": {
    "en": "Valid square — click to mark or unmark.",
    "pt": "Casa válida — clique para marcar ou desmarcar."
  },
  "ui.mira.casa_valida_confirme_para_executar": {
    "en": "Valid square — confirm to execute.",
    "pt": "Casa válida — confirme para executar."
  },
  "ui.mira.confirmar": {
    "en": "CONFIRM",
    "pt": "CONFIRMAR"
  },
  "ui.mira.desarmar_armadilha": {
    "en": "🪤 DISARM TRAP",
    "pt": "🪤 DESARMAR ARMADILHA"
  },
  "ui.mira.desarme_de_armadilha_cancelado": {
    "en": "Trap disarm cancelled.",
    "pt": "Desarme de armadilha cancelado."
  },
  "ui.ilusao.colocar_titulo": {
    "en": "PLACE PHANTOM",
    "pt": "POSICIONAR ILUSÃO"
  },
  "ui.ilusao.colocar_instrucao": {
    "en": "Choose a free, visible tile within 6 squares.",
    "pt": "Escolha uma casa livre e visível a até 6 quadrados."
  },
  "ui.ilusao.mover_titulo": {
    "en": "MOVE FATA MORGANA",
    "pt": "MOVER FATA MORGANA"
  },
  "ui.ilusao.mover_instrucao": {
    "en": "Choose a reachable tile up to 6 steps away, or skip.",
    "pt": "Escolha uma casa alcançável a até 6 passos ou pule o movimento."
  },
  "ui.ilusao.casa_valida": {
    "en": "Valid tile",
    "pt": "Casa válida"
  },
  "ui.ilusao.alvo_tooltip": {
    "en": "the illusion of {nome}",
    "pt": "a ilusão de {nome}"
  },
  "ui.ilusao.botao_mover": {
    "en": "🪞 Move the Fata Morgana (up to 6 tiles)",
    "pt": "🪞 Mover a Fata Morgana (até 6 casas)"
  },
  "ui.ilusao.casa_invalida": {
    "en": "Choose a highlighted free tile.",
    "pt": "Escolha uma casa livre destacada."
  },
  "ui.ilusao.cancelado": {
    "en": "Phantom selection canceled.",
    "pt": "Seleção da ilusão cancelada."
  },
  "ui.ilusao.pular": {
    "en": "Stay still",
    "pt": "Ficar parada"
  },
  "ui.mira.esc_cancelar": {
    "en": "ESC · CANCEL",
    "pt": "ESC · CANCELAR"
  },
  "ui.mira.escolha_bloqueada_selecione_uma_casa_desta": {
    "en": "Choice blocked — select a highlighted square.",
    "pt": "Escolha bloqueada — selecione uma casa destacada."
  },
  "ui.mira.escolha_uma_casa_dentro_da_area_da_magia": {
    "en": "Choose a square inside the spell's area.",
    "pt": "Escolha uma casa dentro da área da magia."
  },
  "ui.mira.escolha_uma_casa_destacada_dentro_do_alcan": {
    "en": "Choose a highlighted square within range.",
    "pt": "Escolha uma casa destacada dentro do alcance."
  },
  "ui.mira.fora_alcance_horizontal": {
    "en": "Out of range: {dist}sq horizontal, effective range {alcance}sq.",
    "pt": "Fora do alcance: {dist}q horizontais, alcance efetivo {alcance}q."
  },
  "ui.mira.inimigo": {
    "en": "ENEMY",
    "pt": "INIMIGO"
  },
  "ui.mira.mira": {
    "en": "AIM",
    "pt": "MIRA"
  },
  "ui.mira.mira_cancelada": {
    "en": "Aim cancelled.",
    "pt": "Mira cancelada."
  },
  "ui.mira.mira_valida_confirme_para_lancar": {
    "en": "Valid aim — confirm to cast.",
    "pt": "Mira válida — confirme para lançar."
  },
  "ui.mira.nenhum_inimigo_valido_para_atacar": {
    "en": "No valid enemy to attack.",
    "pt": "Nenhum inimigo válido para atacar."
  },
  "ui.mira.selecione_a_sua_casa_ou_uma_casa_adjacente": {
    "en": "Select your own square or an adjacent one.",
    "pt": "Selecione a sua casa ou uma casa adjacente."
  },
  "ui.mira.selecione_um_alvo_destacado_para_esta_habi": {
    "en": "Select a highlighted target for this ability.",
    "pt": "Selecione um alvo destacado para esta habilidade."
  },
  "ui.mira.selecione_um_alvo_no_tabuleiro": {
    "en": "Select a target on the board.",
    "pt": "Selecione um alvo no tabuleiro."
  },
  "ui.mira.selecione_um_cadaver_destacado": {
    "en": "Select a highlighted corpse.",
    "pt": "Selecione um cadáver destacado."
  },
  "ui.mira.selecione_um_inimigo_destacado": {
    "en": "Select a highlighted enemy.",
    "pt": "Selecione um inimigo destacado."
  },
  "ui.mira.selecione_um_inimigo_visivel_dentro_do_alc": {
    "en": "Select a visible enemy within range.",
    "pt": "Selecione um inimigo visível dentro do alcance."
  },
  "ui.mira.valida_altura_alcance": {
    "en": "Valid aim · altitude {de} → {para} · effective range {alcance}sq.",
    "pt": "Mira válida · altura {de} → {para} · alcance efetivo {alcance}q."
  },
  "ui.mira.valido": {
    "en": "VALID",
    "pt": "VÁLIDO"
  },
  "ui.missao.encerrar_aviso": {
    "en": "Take the reward items before ending. The mission will be completed and the campaign moves on to the next adventure.",
    "pt": "Pegue os itens de recompensa antes de encerrar. A missão será concluída e a campanha seguirá para a próxima aventura."
  },
  "ui.missao.encerrar_aviso_emboscada": {
    "en": "Pick up everything you want before leaving: the road map closes and the host chooses how the journey continues.",
    "pt": "Pegue tudo o que quiser antes de sair: o mapa da estrada será fechado e o anfitrião escolherá como a viagem continua."
  },
  "ui.missao.encerrar_botao": {
    "en": "🏁 End mission",
    "pt": "🏁 Encerrar missão"
  },
  "ui.missao.encerrar_titulo": {
    "en": "🏁 End the mission?",
    "pt": "🏁 Encerrar missão?"
  },
  "ui.mundo.ajustar_pontos": {
    "en": "Adjust points",
    "pt": "Ajustar pontos"
  },
  "ui.mundo.ajuste_pontos": {
    "en": "Point adjustment",
    "pt": "Ajuste dos pontos"
  },
  "ui.mundo.ajuste_pontos_desc": {
    "en": "Drag each compass rose to its correct position on the map.",
    "pt": "Arraste cada rosa até a posição correta no mapa."
  },
  "ui.mundo.alt_mapa": {
    "en": "World map of Varlúzia",
    "pt": "Mapa-múndi de Varlúzia"
  },
  "ui.mundo.alt_mapa_simples": {
    "en": "Map of Varlúzia",
    "pt": "Mapa de Varlúzia"
  },
  "ui.mundo.cancelar_ajuste": {
    "en": "Cancel adjustment",
    "pt": "Cancelar ajuste"
  },
  "ui.mundo.em_viagem": {
    "en": "Travelling",
    "pt": "Em viagem"
  },
  "ui.mapas.adventure_hint": {
    "en": "Check the expedition requirements and details.",
    "pt": "Confira os requisitos e detalhes da expedição."
  },
  "ui.mapas.expedition_options": {
    "en": "View expedition",
    "pt": "Ver expedição"
  },
  "ui.mapas.location_hint": {
    "en": "Check the available routes and travel costs.",
    "pt": "Consulte as rotas disponíveis e os custos de viagem."
  },
  "ui.mapas.open_location": {
    "en": "Open location",
    "pt": "Abrir local"
  },
  "ui.mapas.point_action_hint": {
    "en": "Select to see what is available here.",
    "pt": "Selecione para ver o que há neste local."
  },
  "ui.mapas.route_options": {
    "en": "View travel options",
    "pt": "Ver opções de viagem"
  },
  "ui.mapas.selection_close": {
    "en": "Close selection",
    "pt": "Fechar seleção"
  },
  "ui.mapas.zoom_in": {
    "en": "Zoom in",
    "pt": "Aumentar zoom"
  },
  "ui.mapas.zoom_out": {
    "en": "Zoom out",
    "pt": "Diminuir zoom"
  },
  "ui.mapas.zoom_reset": {
    "en": "Reset map view",
    "pt": "Voltar à visão geral"
  },
  "ui.mundo.entrada_masmorra": {
    "en": "Dungeon entrance",
    "pt": "Entrada de masmorra"
  },
  "ui.mundo.entrada_masmorra_desc": {
    "en": "Expedition: 🍖 -{fome} and 💧 -{sede} for each hero.",
    "pt": "Expedição: 🍖 -{fome} e 💧 -{sede} para cada herói."
  },
  "ui.mundo.entrar_em": {
    "en": "Enter {nome}",
    "pt": "Entrar em {nome}"
  },
  "ui.mundo.escolha_destino_desc": {
    "en": "Select a connected city or village to check the travel cost.",
    "pt": "Selecione uma cidade ou vila conectada para consultar o custo da viagem."
  },
  "ui.mundo.iniciando_expedicao": {
    "en": "Starting the expedition…",
    "pt": "Iniciando expedição…"
  },
  "ui.mundo.local_atual": {
    "en": "Current location",
    "pt": "Local atual"
  },
  "ui.mundo.local_atual_desc": {
    "en": "The party is already in this city.",
    "pt": "O grupo já está nesta cidade."
  },
  "ui.mundo.local_distante": {
    "en": "Distant location",
    "pt": "Local distante"
  },
  "ui.mundo.local_distante_desc": {
    "en": "There is no direct route available from the current city yet.",
    "pt": "Ainda não existe uma rota direta disponível a partir da cidade atual."
  },
  "ui.mundo.proxima_etapa": {
    "en": "Next stage: {atual} of {total}. The rest unlock once you clear the previous one.",
    "pt": "Próxima etapa: {atual} de {total}. As demais liberam após concluir a anterior."
  },
  "ui.mundo.req_info": {
    "en": "information: {id}",
    "pt": "informação: {id}"
  },
  "ui.mundo.req_item": {
    "en": "item: {id}",
    "pt": "item: {id}"
  },
  "ui.mundo.req_nivel": {
    "en": "party level {n}",
    "pt": "nível do grupo {n}"
  },
  "ui.mundo.req_renome": {
    "en": "renown {n}",
    "pt": "renome {n}"
  },
  "ui.mundo.req_rota": {
    "en": "route completed: {id}",
    "pt": "rota concluída: {id}"
  },
  "ui.mundo.requisito": {
    "en": "Requirement: {lista}.",
    "pt": "Requisito: {lista}."
  },
  "ui.mundo.rota_concluida": {
    "en": "Route completed",
    "pt": "Rota concluída"
  },
  "ui.mundo.rota_concluida_desc": {
    "en": "The party has already cleared the {n} dungeons of this destination.",
    "pt": "O grupo já concluiu as {n} masmorras deste destino."
  },
  "ui.mundo.rota_disponivel": {
    "en": "Route available",
    "pt": "Rota disponível"
  },
  "ui.mundo.rota_disponivel_desc": {
    "en": "Party travel: 🍖 -{fome} and 💧 -{sede} for each hero.",
    "pt": "Viagem do grupo: 🍖 -{fome} e 💧 -{sede} para cada herói."
  },
  "ui.mundo.emboscada_chance": {
    "en": "Road encounter risk: {chance}% (at most one fight).",
    "pt": "Risco de emboscada na estrada: {chance}% (no máximo um combate)."
  },
  "ui.mundo.emboscada_entrada_titulo": {
    "en": "AMBUSH ON THE ROAD!",
    "pt": "EMBOSCADA NA ESTRADA!"
  },
  "ui.mundo.emboscada_entrada_aviso": {
    "en": "Enemies burst from hidden pits and surround the party!",
    "pt": "Inimigos saltam de buracos escondidos e cercam o grupo!"
  },
  "ui.mundo.estrada_segura": {
    "en": "Travel by road — {chance}% risk",
    "pt": "Viajar pela estrada — {chance}% de risco"
  },
  "ui.mundo.caravana_segura": {
    "en": "Pay caravan — {tarifa} per hero ({total} total)",
    "pt": "Pagar caravana — {tarifa} por herói ({total} no total)"
  },
  "ui.mundo.caravana_so_cidades": {
    "en": "Caravans travel only between cities and villages.",
    "pt": "Caravanas viajam somente entre cidades e vilas."
  },
  "ui.mundo.patrocinio_titulo": {
    "en": "A merchant asks for help",
    "pt": "O mercador pede ajuda"
  },
  "ui.mundo.patrocinio_texto": {
    "en": "{passageiro} cannot afford the {tarifa}-coin fare. Will you pay the full ticket? No debt will be recorded.",
    "pt": "{passageiro} não tem as {tarifa} moedas da passagem. Você paga o valor inteiro? Nenhuma dívida será registrada."
  },
  "ui.mundo.patrocinio_pagar": {
    "en": "Pay the ticket",
    "pt": "Pagar a passagem"
  },
  "ui.mundo.patrocinio_recusar": {
    "en": "Decline",
    "pt": "Recusar"
  },
  "ui.mundo.patrocinio_aguardando": {
    "en": "Waiting for another player to cover the ticket.",
    "pt": "Aguardando outro jogador decidir se paga a passagem."
  },
  "ui.mundo.patrocinio_falhou": {
    "en": "The caravan could not be paid for. Choose the risky road or cancel.",
    "pt": "Não foi possível pagar a caravana. Escolha a estrada arriscada ou cancele."
  },
  "ui.mundo.patrocinio_estrada": {
    "en": "Take the road",
    "pt": "Seguir pela estrada"
  },
  "ui.mundo.patrocinio_cancelar": {
    "en": "Cancel trip",
    "pt": "Cancelar viagem"
  },
  "ui.mundo.emboscada_vitoria_masmorra": {
    "en": "The ambush is defeated. Continue to the dungeon or return to the city of origin?",
    "pt": "A emboscada foi vencida. Continuar até a masmorra ou retornar à cidade de origem?"
  },
  "ui.mundo.emboscada_vitoria_viagem": {
    "en": "The obstacle is overcome. Close the encounter map and continue the journey?",
    "pt": "Obstáculo vencido. Fechar o mapa do encontro e continuar a viagem?"
  },
  "ui.mundo.fechar_encontro_continuar_viagem": {
    "en": "Close encounter and continue journey",
    "pt": "Encerrar encontro e continuar viagem"
  },
  "ui.mundo.emboscada_decisao_titulo": {
    "en": "The road is clear",
    "pt": "A estrada está livre"
  },
  "ui.mundo.continuar_masmorra": {
    "en": "Continue to the dungeon",
    "pt": "Continuar até a masmorra"
  },
  "ui.mundo.retornar_origem": {
    "en": "Return to the city of origin",
    "pt": "Retornar à cidade de origem"
  },
  "ui.mundo.aguardar_anfitriao": {
    "en": "Waiting for the host to choose…",
    "pt": "Aguardando o anfitrião escolher…"
  },
  "ui.mundo.rumo_a": {
    "en": "Heading to {nome}…",
    "pt": "Rumo a {nome}…"
  },
  "ui.mundo.salvar_posicoes": {
    "en": "Save positions",
    "pt": "Salvar posições"
  },
  "ui.mundo.so_anfitriao_expedicao": {
    "en": "Only the host starts the expedition.",
    "pt": "Apenas o anfitrião inicia a expedição."
  },
  "ui.mundo.so_anfitriao_viagem": {
    "en": "Only the host chooses the destination.",
    "pt": "Apenas o anfitrião escolhe o destino."
  },
  "ui.mundo.titulo": {
    "en": "🧭 Varlúzia — choose a destination",
    "pt": "🧭 Varlúzia — escolha um destino"
  },
  "ui.mundo.viajar_para": {
    "en": "Travel to {nome}",
    "pt": "Viajar para {nome}"
  },
  "ui.mundo.voltar": {
    "en": "← Back",
    "pt": "← Voltar"
  },
  "ui.mundo.ocultar_concluidas": {
    "en": "👁 Hide completed ({n})",
    "pt": "👁 Ocultar concluídas ({n})"
  },
  "ui.mundo.mostrar_concluidas": {
    "en": "👁 Show completed ({n})",
    "pt": "👁 Mostrar concluídas ({n})"
  },
  "ui.mundo.voltar_cidade": {
    "en": "← Back to the city",
    "pt": "← Voltar à cidade"
  },
  "ui.mundo.voltar_mapa": {
    "en": "← Back to the world map",
    "pt": "← Voltar ao mapa-múndi"
  },
  "ui.objetivo.all_heroes_at_exit": {
    "en": "All heroes at the exit",
    "pt": "Todos os heróis na saída"
  },
  "ui.objetivo.alternativo": {
    "en": "New objective",
    "pt": "Novo objetivo"
  },
  "ui.objetivo.abrir": {
    "en": "🎯 Objectives (O)",
    "pt": "🎯 Objetivos (O)"
  },
  "ui.objetivo.encerrar_btn": {
    "en": "🏁 Finish",
    "pt": "🏁 Encerrar"
  },
  "ui.objetivo.etapas": {
    "en": "Mission steps",
    "pt": "Etapas da missão"
  },
  "ui.perigo.possivel": {
    "en": "Possible basic attack area; special abilities may differ. This is not the enemy's next action.",
    "pt": "Área possível de ataques básicos; habilidades especiais podem variar. Não é a próxima ação do inimigo."
  },
  "ui.objetivo.fase_de": {
    "en": "🗺️ Stage {atual} of {total} — {nome}",
    "pt": "🗺️ Fase {atual} de {total} — {nome}"
  },
  "ui.objetivo.kill_all": {
    "en": "Defeat every monster",
    "pt": "Eliminar todos os monstros"
  },
  "ui.objetivo.kill_target": {
    "en": "Defeat the target",
    "pt": "Derrotar o alvo"
  },
  "ui.objetivo.open_key_chest": {
    "en": "Open the key chest",
    "pt": "Abrir o baú-chave"
  },
  "ui.objetivo.reach_exit": {
    "en": "Reach the exit",
    "pt": "Chegar à saída"
  },
  "ui.objetivo.rescue_prisoner": {
    "en": "Rescue the prisoner",
    "pt": "Resgatar o prisioneiro"
  },
  "ui.objetivo.salas_obrigatorias": {
    "en": "Required rooms",
    "pt": "Salas obrigatórias"
  },
  "ui.objetivo.secundarios": {
    "en": "Secondary",
    "pt": "Secundários"
  },
  "ui.objetivo.saidas_rota": {
    "en": "Route exits discovered",
    "pt": "Saídas de rota descobertas"
  },
  "ui.objetivo.titulo": {
    "en": "🎯 Objectives",
    "pt": "🎯 Objetivos"
  },
  "ui.objetivo.ocultar": {
    "en": "Hide objectives (O)",
    "pt": "Ocultar objetivos (O)"
  },
  "ui.hud.auto_turno_desligado": {
    "en": "⏭ Auto-turn: off",
    "pt": "⏭ Auto-turno: desligado"
  },
  "ui.hud.auto_turno_ligado": {
    "en": "⏭ Auto-turn: on",
    "pt": "⏭ Auto-turno: ligado"
  },
  "ui.hud.auto_turno_pausado": {
    "en": "⏭ Auto-turn: paused (combat)",
    "pt": "⏭ Auto-turno: pausado (combate)"
  },
  "ui.hud.auto_turno_contagem": {
    "en": "⏭ Turn ends in {n}s",
    "pt": "⏭ Turno encerra em {n}s"
  },
  "ui.hud.auto_turno_desligado_title": {
    "en": "Enable automatic turn ending while exploring",
    "pt": "Ativar encerramento automático do turno durante exploração"
  },
  "ui.hud.auto_turno_ligado_title": {
    "en": "Disable automatic turn ending while exploring",
    "pt": "Desativar encerramento automático do turno durante exploração"
  },
  "ui.hud.auto_turno_pausado_title": {
    "en": "Automatic turn ending is paused during combat",
    "pt": "O encerramento automático fica pausado durante o combate"
  },
  "ui.hud.auto_turno_pausado_tutorial": {
    "en": "⏭ Auto-turn: paused (lesson)",
    "pt": "⏭ Auto-turno: pausado (lição)"
  },
  "ui.hud.auto_turno_pausado_tutorial_title": {
    "en": "End this turn manually to complete the current lesson",
    "pt": "Encerre este turno manualmente para concluir a lição atual"
  },
  "ui.paladino.1_hp_por_turno": {
    "en": "+1 HP per turn",
    "pt": "+1 HP por turno"
  },
  "ui.paladino.ativar": {
    "en": "💡 ACTIVATE",
    "pt": "💡 ATIVAR"
  },
  "ui.paladino.custo_turno": {
    "en": "COST/TURN",
    "pt": "CUSTO/TURNO"
  },
  "ui.paladino.d8_sagrado_por_ataque": {
    "en": "+{n}d8 holy per attack",
    "pt": "+{n}d8 sagrado por ataque"
  },
  "ui.paladino.escolher_nivel": {
    "en": "Choose level",
    "pt": "Escolher nível"
  },
  "ui.paladino.golpe_custos": {
    "en": "Activate 🍖-{fome} 💧-{sede} · upkeep 🍖-{manut_fome} 💧-{manut_sede}",
    "pt": "Ativar 🍖-{fome} 💧-{sede} · manutenção 🍖-{manut_fome} 💧-{manut_sede}"
  },
  "ui.paladino.golpe_escolha_intensidade": {
    "en": "Choose the strength and cost of this activation.",
    "pt": "Escolha a intensidade e o custo desta ativação."
  },
  "ui.paladino.golpe_escolha_tipo": {
    "en": "Choose the extra d8 damage type. The target's vulnerabilities still apply.",
    "pt": "Escolha o tipo do d8 adicional. Vulnerabilidades do alvo serão aplicadas normalmente."
  },
  "ui.paladino.golpe_extra_por_ataque": {
    "en": "+2d8 holy +1d8 {tipo} per attack",
    "pt": "+2d8 sagrado +1d8 {tipo} por ataque"
  },
  "ui.paladino.golpe_nivel": {
    "en": "Level {n}",
    "pt": "Nível {n}"
  },
  "ui.paladino.golpe_titulo": {
    "en": "Holy Strike",
    "pt": "Golpe Sagrado"
  },
  "ui.paladino.golpe_titulo_nivel3": {
    "en": "Holy Strike III",
    "pt": "Golpe Sagrado III"
  },
  "ui.paladino.tipo_escolhido": {
    "en": "chosen",
    "pt": "escolhido"
  },
  "ui.paladino.tipo_eletricidade": {
    "en": "Lightning",
    "pt": "Eletricidade"
  },
  "ui.paladino.tipo_fogo": {
    "en": "Fire",
    "pt": "Fogo"
  },
  "ui.paladino.tipo_gelo": {
    "en": "Ice",
    "pt": "Gelo"
  },
  "ui.paladino.tipo_sagrado": {
    "en": "Holy",
    "pt": "Sagrado"
  },
  "ui.paladino.guerreiro_luz_permite": {
    "en": "Warrior of Light allows {n} active attribute(s) — upgrade at the Guild.",
    "pt": "Guerreiro da Luz permite {n} atributo(s) ativo(s) — evolua na Guilda."
  },
  "ui.paladino.imposicao_custo": {
    "en": "Lay on Hands requires 🍖3 and 💧2.",
    "pt": "Imposição das Mãos requer 🍖3 e 💧2."
  },
  "ui.paladino.imposicao_so_turno": {
    "en": "Lay on Hands can only be used on your turn.",
    "pt": "Só é possível usar Imposição das Mãos no seu turno."
  },
  "ui.paladino.imposicao_titulo": {
    "en": "🙏 Lay on Hands — Adjacent ally",
    "pt": "🙏 Imposição das Mãos — Aliado adjacente"
  },
  "ui.paladino.luz_subtitulo": {
    "en": "FREE ACTION — fixed bonuses until switched off",
    "pt": "AÇÃO LIVRE — bônus fixos até desativar"
  },
  "ui.paladino.luz_titulo": {
    "en": "💡 WARRIOR OF LIGHT",
    "pt": "💡 GUERREIRO DA LUZ"
  },
  "ui.paladino.prisioneiro": {
    "en": "Prisoner",
    "pt": "Prisioneiro"
  },
  "ui.paladino.protetor_so_turno": {
    "en": "Protector can only be used on your turn.",
    "pt": "Só é possível usar Protetor no seu turno."
  },
  "ui.paladino.regen_aliados_raio": {
    "en": "+1 HP per turn + allies within {raio}",
    "pt": "+1 HP por turno + aliados em raio {raio}"
  },
  "ui.paladino.selecione_bonus": {
    "en": "Select bonuses",
    "pt": "Selecione bônus"
  },
  "ui.paladino.split_defensor": {
    "en": "attacks 50/50 · others {split}",
    "pt": "ataques 50/50 · outros {split}"
  },
  "ui.pausa.continuar": {
    "en": "Keep playing <kbd>Esc</kbd>",
    "pt": "Continuar jogando <kbd>Esc</kbd>"
  },
  "ui.pausa.fechar": {
    "en": "Close menu",
    "pt": "Fechar menu"
  },
  "ui.pausa.menu_inicial": {
    "en": "⌂ Back to the main menu",
    "pt": "⌂ Voltar ao menu inicial"
  },
  "ui.pausa.pergunta": {
    "en": "What would you like to do?",
    "pt": "O que deseja fazer?"
  },
  "ui.pausa.sair": {
    "en": "⏻ Quit the game",
    "pt": "⏻ Sair do jogo"
  },
  "ui.pausa.titulo": {
    "en": "Pause menu",
    "pt": "Menu de pausa"
  },
  "ui.pergaminho.alcance": {
    "en": "Range",
    "pt": "Alcance"
  },
  "ui.pergaminho.area": {
    "en": "Area",
    "pt": "Área"
  },
  "ui.pergaminho.cd_save": {
    "en": "Save DC",
    "pt": "CD do save"
  },
  "ui.pergaminho.conjurador": {
    "en": "Caster",
    "pt": "Conjurador"
  },
  "ui.pergaminho.dano": {
    "en": "Damage",
    "pt": "Dano"
  },
  "ui.pergaminho.duracao": {
    "en": "Duration",
    "pt": "Duração"
  },
  "ui.pergaminho.efeito": {
    "en": "Effect",
    "pt": "Efeito"
  },
  "ui.pergaminho.falha": {
    "en": "Failure",
    "pt": "Falha"
  },
  "ui.pergaminho.falha_classe": {
    "en": "+50% class",
    "pt": "+50% classe"
  },
  "ui.pergaminho.falha_nenhuma": {
    "en": "none",
    "pt": "nenhuma"
  },
  "ui.pergaminho.int_bonus": {
    "en": "+{n} (DC/damage)",
    "pt": "+{n} (CD/dano)"
  },
  "ui.pergaminho.moedas": {
    "en": "{n} coins",
    "pt": "{n} moedas"
  },
  "ui.pergaminho.nivel": {
    "en": "Level {n}",
    "pt": "Nível {n}"
  },
  "ui.pergaminho.no_conjurador": {
    "en": "on the caster",
    "pt": "no conjurador"
  },
  "ui.pergaminho.preco": {
    "en": "Price",
    "pt": "Preço"
  },
  "ui.pergaminho.quadrados": {
    "en": "{n} sq.",
    "pt": "{n} quad."
  },
  "ui.pergaminho.raio": {
    "en": "radius {n}",
    "pt": "raio {n}"
  },
  "ui.pergaminho.rodadas": {
    "en": "{n} round(s)",
    "pt": "{n} rodada(s)"
  },
  "ui.pergaminho.rodape": {
    "en": "SCROLL · {circulo} CIRCLE",
    "pt": "PERGAMINHO · {circulo} CÍRCULO"
  },
  "ui.pergaminho.so_conjurador": {
    "en": "mage/cleric only",
    "pt": "só mago/clérigo"
  },
  "ui.pergaminho.so_conjurador_usa": {
    "en": "Only a mage or cleric can use scrolls.",
    "pt": "Apenas mago ou clérigo usam pergaminhos."
  },
  "ui.pergaminho.talento_cd": {
    "en": "DC +1",
    "pt": "CD +1"
  },
  "ui.pergaminho.talento_dano": {
    "en": "Damage ×1.5",
    "pt": "Dano ×1.5"
  },
  "ui.pergaminho.talento_duracao": {
    "en": "Duration +1",
    "pt": "Duração +1"
  },
  "ui.pergaminho.talentos": {
    "en": "Talents",
    "pt": "Talentos"
  },
  "ui.purificacao.doenca": {
    "en": "Disease",
    "pt": "Doença"
  },
  "ui.purificacao.maldicao": {
    "en": "Curse",
    "pt": "Maldição"
  },
  "ui.purificacao.petrificacao": {
    "en": "Petrification",
    "pt": "Petrificação"
  },
  "ui.purificacao.veneno": {
    "en": "Poison",
    "pt": "Veneno"
  },
  "ui.recursos.acao_bonus": {
    "en": "Bonus action",
    "pt": "Ação bônus"
  },
  "ui.recursos.acao_bonus_ajuda": {
    "en": "Activate a quick ability or use a healing potion",
    "pt": "Ativar uma habilidade rápida ou usar uma poção de cura"
  },
  "ui.recursos.acao_principal": {
    "en": "Main action",
    "pt": "Ação principal"
  },
  "ui.recursos.acao_principal_ajuda": {
    "en": "Attack, cast a spell, use a technique or interact",
    "pt": "Atacar, lançar magia, usar técnica ou interagir"
  },
  "ui.recursos.ainda_pode": {
    "en": "You can still",
    "pt": "Você ainda pode"
  },
  "ui.recursos.disponivel": {
    "en": "available",
    "pt": "disponível"
  },
  "ui.recursos.fora_turno": {
    "en": "Waiting for your turn",
    "pt": "Aguardando seu turno"
  },
  "ui.recursos.movimento": {
    "en": "Movement",
    "pt": "Movimento"
  },
  "ui.recursos.movimento_ajuda": {
    "en": "Move up to {n} square(s)",
    "pt": "Mover-se até {n} casa(s)"
  },
  "ui.recursos.nada": {
    "en": "No action resource remaining",
    "pt": "Nenhum recurso de ação restante"
  },
  "ui.recursos.quadrados": {
    "en": "{n} square(s)",
    "pt": "{n} quadrado(s)"
  },
  "ui.recursos.titulo": {
    "en": "ROUND RESOURCES",
    "pt": "RECURSOS DA RODADA"
  },
  "ui.recursos.usada": {
    "en": "used",
    "pt": "usada"
  },
  "ui.refugio.abrir_bau_heroi": {
    "en": "🛏️ Open the hero's chest",
    "pt": "🛏️ Abrir baú do herói"
  },
  "ui.refugio.aplicar_fundo": {
    "en": "Apply background",
    "pt": "Aplicar fundo"
  },
  "ui.refugio.aventureiro": {
    "en": "adventurer",
    "pt": "aventureiro"
  },
  "ui.refugio.bau_compartilhado": {
    "en": "Shared chest",
    "pt": "Baú compartilhado"
  },
  "ui.refugio.bau_privado": {
    "en": "Private chest",
    "pt": "Baú privado"
  },
  "ui.refugio.bau_privado_alheio": {
    "en": "The private chest cannot be accessed by another player.",
    "pt": "O baú privado não pode ser acessado por outro jogador."
  },
  "ui.refugio.bau_privado_desc": {
    "en": "Your {n} slots (💰 {ouro}) live in the chest window, next to your inventory.",
    "pt": "Seus {n} espaços (💰 {ouro}) ficam na janela do baú, ao lado do seu inventário."
  },
  "ui.refugio.bolsa_vazia": {
    "en": "Bag empty.",
    "pt": "Bolsa vazia."
  },
  "ui.refugio.depositar_ouro": {
    "en": "Deposit gold",
    "pt": "Depositar ouro"
  },
  "ui.refugio.espaco_privado": {
    "en": "Your private space",
    "pt": "Seu espaço privado"
  },
  "ui.refugio.fundo_quarto": {
    "en": "Room background",
    "pt": "Fundo do quarto"
  },
  "ui.refugio.guardar": {
    "en": "Store",
    "pt": "Guardar"
  },
  "ui.refugio.guardar_itens": {
    "en": "Store items",
    "pt": "Guardar itens"
  },
  "ui.refugio.guardar_no_bau": {
    "en": "Store in the chest",
    "pt": "Guardar no baú"
  },
  "ui.refugio.quarto_de": {
    "en": "🛏️ {nome}'s room",
    "pt": "🛏️ Quarto de {nome}"
  },
  "ui.refugio.quartos_privados": {
    "en": "Private rooms",
    "pt": "Quartos privados"
  },
  "ui.refugio.renome_individual": {
    "en": "Individual renown: {n}",
    "pt": "Renome individual: {n}"
  },
  "ui.refugio.retirar": {
    "en": "Take",
    "pt": "Retirar"
  },
  "ui.refugio.retirar_do_bau": {
    "en": "Take from the chest",
    "pt": "Retirar do baú"
  },
  "ui.refugio.retirar_ouro": {
    "en": "Withdraw gold",
    "pt": "Retirar ouro"
  },
  "ui.refugio.sem_quartos": {
    "en": "No rooms registered yet.",
    "pt": "Nenhum quarto cadastrado ainda."
  },
  "ui.refugio.sem_trofeu": {
    "en": "No trophy placed.",
    "pt": "Nenhum troféu alocado."
  },
  "ui.refugio.seu_quarto": {
    "en": "(your room)",
    "pt": "(seu quarto)"
  },
  "ui.refugio.somente_visual": {
    "en": "View only",
    "pt": "Somente visualização"
  },
  "ui.refugio.subtitulo": {
    "en": "Shared campaign chest · {n}/{max} slots · 💰 {ouro}",
    "pt": "Baú compartilhado da campanha · {n}/{max} espaços · 💰 {ouro}"
  },
  "ui.refugio.titulo": {
    "en": "🏰 Heroes' Refuge",
    "pt": "🏰 Refúgio dos Heróis"
  },
  "ui.refugio.trofeus": {
    "en": "Trophies",
    "pt": "Troféus"
  },
  "ui.refugio.vazio": {
    "en": "Empty.",
    "pt": "Vazio."
  },
  "ui.refugio.voltar_cidade": {
    "en": "Back to the city",
    "pt": "Voltar à cidade"
  },
  "ui.refugio.voltar_refugio": {
    "en": "Back to the refuge",
    "pt": "Voltar ao refúgio"
  },
  "ui.resistencia.fortitude": {
    "en": "Fortitude",
    "pt": "Fortitude"
  },
  "ui.resistencia.reflexos": {
    "en": "Reflex",
    "pt": "Reflexos"
  },
  "ui.resistencia.vontade": {
    "en": "Will",
    "pt": "Vontade"
  },
  "ui.rodamoinho.afogamento": {
    "en": "If it fails again: Fortitude DC {dc} or 1d6 drowning damage, -1 Hunger and -1 Thirst",
    "pt": "Se falhar novamente: Fortitude CD {dc} ou 1d6 de afogamento, -1 de Fome e -1 de Sede"
  },
  "ui.rodamoinho.desc": {
    "en": "The character is trapped by the whirlpool and loses movement this turn.",
    "pt": "O personagem ficou preso pelo redemoinho e perdeu o movimento neste turno."
  },
  "ui.rodamoinho.desc_profundo": {
    "en": "The character is trapped by the deep whirlpool and loses the entire turn.",
    "pt": "O personagem ficou preso pelo redemoinho profundo e perdeu o turno inteiro."
  },
  "ui.rodamoinho.escapa": {
    "en": "Attempts Reflex DC {dc} at the start of the next turn",
    "pt": "Testa Reflexos CD {dc} no início do próximo turno"
  },
  "ui.rodamoinho.falha_entrada": {
    "en": "Reflex DC {dc}: failed",
    "pt": "Reflexos CD {dc}: falhou"
  },
  "ui.rodamoinho.perde_movimento": {
    "en": "Loses movement for this turn",
    "pt": "Perde o movimento neste turno"
  },
  "ui.rodamoinho.perde_turno": {
    "en": "Loses movement, action and bonus action for this turn",
    "pt": "Perde movimento, ação e ação bônus neste turno"
  },
  "ui.rodamoinho.status": {
    "en": "TRAPPED IN WHIRLPOOL",
    "pt": "PRESO NO REDEMOINHO"
  },
  "ui.rodamoinho.status_profundo": {
    "en": "TRAPPED IN DEEP WHIRLPOOL",
    "pt": "PRESO NO REDEMOINHO PROFUNDO"
  },
  "ui.save.abrev.fort": {
    "en": "Fort",
    "pt": "Fort"
  },
  "ui.save.abrev.ref": {
    "en": "Ref",
    "pt": "Ref"
  },
  "ui.save.abrev.von": {
    "en": "Will",
    "pt": "Von"
  },
  "ui.save.apagar_confirm": {
    "en": "Delete \"{nome}\"? This is permanent.",
    "pt": "Apagar \"{nome}\"? Isso é permanente."
  },
  "ui.save.avulso": {
    "en": "One-off",
    "pt": "Avulso"
  },
  "ui.save.campanha": {
    "en": "Campaign",
    "pt": "Campanha"
  },
  "ui.savegames.tipo_label": {
    "en": "Game type",
    "pt": "Tipo de jogo"
  },
  "ui.savegames.tipo_solo": {
    "en": "Solo",
    "pt": "Solo"
  },
  "ui.savegames.tipo_multiplayer": {
    "en": "Multiplayer",
    "pt": "Multiplayer"
  },
  "ui.savegames.secao_solo": {
    "en": "🎮 Solo games",
    "pt": "🎮 Jogos solo"
  },
  "ui.savegames.secao_multiplayer": {
    "en": "👥 Multiplayer games",
    "pt": "👥 Jogos multiplayer"
  },
  "ui.savegames.vazio_solo": {
    "en": "No solo games saved.",
    "pt": "Nenhum jogo solo salvo."
  },
  "ui.savegames.vazio_multiplayer": {
    "en": "No multiplayer games saved.",
    "pt": "Nenhum jogo multiplayer salvo."
  },
  "ui.save.campanha_encerrada": {
    "en": "This campaign has ended. Create a continuation to play again.",
    "pt": "Esta campanha foi encerrada. Crie uma continuação para jogar novamente."
  },
  "ui.save.carregando_jogos": {
    "en": "Loading your saved games…",
    "pt": "Carregando seus jogos salvos…"
  },
  "ui.save.falha_lista": {
    "en": "Couldn't load your saved games. Check your connection and try again.",
    "pt": "Não foi possível carregar seus jogos salvos. Confira a conexão e tente novamente."
  },
  "ui.save.tentar_novamente": {
    "en": "Try again",
    "pt": "Tentar novamente"
  },
  "ui.save.codigo_4_letras": {
    "en": "The code must have 4 letters.",
    "pt": "O código deve ter 4 letras."
  },
  "ui.save.continuar": {
    "en": "Continue",
    "pt": "Continuar"
  },
  "ui.save.de_nome_ao_jogo": {
    "en": "Give the game a name.",
    "pt": "Dê um nome ao jogo."
  },
  "ui.save.encerrar": {
    "en": "End",
    "pt": "Encerrar"
  },
  "ui.save.encerrar_confirm": {
    "en": "End this campaign? It will be preserved and can spawn a continuation.",
    "pt": "Encerrar esta campanha? Ela ficará preservada e poderá gerar uma continuação."
  },
  "ui.save.encerrar_title": {
    "en": "Ends this Master campaign and keeps it as history",
    "pt": "Encerra esta campanha de Mestre e preserva-a como histórico"
  },
  "ui.save.entrada_aprovada": {
    "en": "Campaign entry approved.",
    "pt": "Entrada na campanha aprovada."
  },
  "ui.save.entrada_auto": {
    "en": "Automatic",
    "pt": "Automática"
  },
  "ui.save.entrada_novos": {
    "en": "New players joining",
    "pt": "Entrada de novos jogadores"
  },
  "ui.save.entrada_recusada": {
    "en": "Campaign entry rejected.",
    "pt": "Entrada na campanha recusada."
  },
  "ui.save.entrada_voto": {
    "en": "Vote of the active members",
    "pt": "Votação dos membros ativos"
  },
  "ui.menu.salvar_sair": {
    "en": "💾 Save and quit",
    "pt": "💾 Salvar e sair"
  },
  "ui.save.salvar_sair_confirm_cidade": {
    "en": "Save your progress and go back to My Games?",
    "pt": "Salvar o progresso e voltar para Meus Jogos?"
  },
  "ui.save.salvar_sair_confirm_masmorra": {
    "en": "The game is saved at the start of round {n}. When you continue, the group returns to that point and anything done after it this round is lost. Quit?",
    "pt": "O jogo fica salvo no início da rodada {n}. Ao continuar, o grupo volta a esse ponto e o que foi feito depois dele nesta rodada se perde. Sair?"
  },
  "ui.save.progresso_salvo": {
    "en": "💾 Progress saved",
    "pt": "💾 Progresso salvo"
  },
  "ui.save.salvo_saindo": {
    "en": "💾 Progress saved.",
    "pt": "💾 Progresso salvo."
  },
  "ui.save.foto_masmorra": {
    "en": "🗡️ {masmorra} — round {n}",
    "pt": "🗡️ {masmorra} — rodada {n}"
  },
  "ui.save.foto_cidade": {
    "en": "🏙️ In town — {masmorra} is still open",
    "pt": "🏙️ Na cidade — {masmorra} ficou aberta"
  },
  "ui.save.masmorra_generica": {
    "en": "Dungeon",
    "pt": "Masmorra"
  },
  "ui.hud.aguardando_jogador": {
    "en": "⏳ waiting for {nome}…",
    "pt": "⏳ aguardando {nome}…"
  },
  "ui.save.fase_membros": {
    "en": " · phase {f} · {n} hero(es)",
    "pt": " · fase {f} · {n} herói(s)"
  },
  "ui.save.heroi": {
    "en": "hero",
    "pt": "herói"
  },
  "ui.save.nenhum_jogo_salvo": {
    "en": "No saved game yet.",
    "pt": "Nenhum jogo salvo ainda."
  },
  "ui.save.pediu_vaga": {
    "en": "{quem} asked for the {heroi} slot. Approve?",
    "pt": "{quem} pediu a vaga de {heroi}. Aprovar?"
  },
  "ui.save.sequel_title": {
    "en": "Creates a new campaign with the same group, copying the current state",
    "pt": "Cria uma nova campanha no mesmo grupo, copiando o estado atual"
  },
  "ui.save.sigla.fort": {
    "en": "FORT",
    "pt": "FORT"
  },
  "ui.save.sigla.ref": {
    "en": "REF",
    "pt": "REF"
  },
  "ui.save.sigla.von": {
    "en": "WILL",
    "pt": "VON"
  },
  "ui.save.subst_experiente": {
    "en": "Experienced, no items",
    "pt": "Experiente, sem itens"
  },
  "ui.save.subst_herda": {
    "en": "Inherits the previous sheet",
    "pt": "Herda a ficha anterior"
  },
  "ui.save.subst_nivel1": {
    "en": "Level 1",
    "pt": "Nível 1"
  },
  "ui.save.substituicao": {
    "en": "Hero replacement",
    "pt": "Substituição de herói"
  },
  "ui.selecao.aria_grid": {
    "en": "Character selection",
    "pt": "Seleção de personagens"
  },
  "ui.selecao.assumir_mestre": {
    "en": "🎭 Take the Master's seat",
    "pt": "🎭 Assumir como Mestre"
  },
  "ui.selecao.caracteristicas": {
    "en": "ℹ️ Traits",
    "pt": "ℹ️ Características"
  },
  "ui.selecao.classe.bard": {
    "en": "HENRIQUE THE BARD",
    "pt": "HENRIQUE, O BARDO"
  },
  "ui.selecao.classe.cleric": {
    "en": "FRIAR LEWIS",
    "pt": "FRADE LEWIS"
  },
  "ui.selecao.classe.cls.bard": {
    "en": "HENRIQUE",
    "pt": "HENRIQUE"
  },
  "ui.selecao.classe.cls.cleric": {
    "en": "FRIAR LEWIS",
    "pt": "FRADE LEWIS"
  },
  "ui.selecao.classe.cls.mage": {
    "en": "PEDRO",
    "pt": "PEDRO"
  },
  "ui.selecao.classe.cls.paladin": {
    "en": "RICHARD",
    "pt": "RICHARD"
  },
  "ui.selecao.classe.cls.rogue": {
    "en": "LUCCAS",
    "pt": "LUCCAS"
  },
  "ui.selecao.classe.cls.warrior": {
    "en": "VICTOR",
    "pt": "VICTOR"
  },
  "ui.selecao.classe.desc.bard": {
    "en": "Soul of the tavern, terror of the dungeon. Inspires allies with songs and taunts enemies. Uses no mana — his abilities cost hunger/thirst.",
    "pt": "Alma da taverna, terror do calabouço. Inspira aliados com canções e provoca inimigos. Não usa mana — suas habilidades custam fome/sede."
  },
  "ui.selecao.classe.desc.cleric": {
    "en": "A friar who channels miracles. Heals, purifies and resurrects allies. Uses no mana — his miracles cost hunger/thirst.",
    "pt": "Frade que canaliza milagres. Cura, purifica e ressuscita aliados. Não usa mana — seus milagres custam fome/sede."
  },
  "ui.selecao.classe.desc.mage": {
    "en": "Master of forbidden arcana. Devastates packs of enemies with lethal area magic.",
    "pt": "Domina os arcanos proibidos. Devasta grupos de inimigos com magia de área letal."
  },
  "ui.selecao.classe.desc.paladin": {
    "en": "Steel and honour forged on the same anvil. Richard knows no retreat — only the weight of the shield and the clarity of duty. Uses no mana — his abilities cost hunger/thirst.",
    "pt": "Aço e honra forjados na mesma bigorna. Richard não conhece recuo — apenas o peso do escudo e a clareza do dever. Não usa mana — suas habilidades custam fome/sede."
  },
  "ui.selecao.classe.desc.rogue": {
    "en": "Silent death from the shadows. Devastating critical damage and unmatched mobility.",
    "pt": "Morte silenciosa nas sombras. Dano crítico devastador e mobilidade inigualável."
  },
  "ui.selecao.classe.desc.warrior": {
    "en": "A tank of steel and blood. Soaks up devastating blows, shoves enemies back and never retreats from danger.",
    "pt": "Tanque de aço e sangue. Absorve golpes devastadores, afasta inimigos e nunca recua diante do perigo."
  },
  "ui.selecao.classe.mage": {
    "en": "PEDRO THE TIMID",
    "pt": "PEDRO, O TÍMIDO"
  },
  "ui.selecao.classe.paladin": {
    "en": "RICHARD THE KNIGHT",
    "pt": "RICHARD, O CAVALEIRO"
  },
  "ui.selecao.classe.rogue": {
    "en": "LUCCAS THE CUNNING",
    "pt": "LUCCAS, O ASTUTO"
  },
  "ui.selecao.classe.warrior": {
    "en": "VICTOR THE FIERCE KICK",
    "pt": "VICTOR COICE BRAVO"
  },
  "ui.selecao.copiar_codigo": {
    "en": "Click to copy",
    "pt": "Clique para copiar"
  },
  "ui.selecao.escolha_2_magias": {
    "en": "Choose 2 spells of the 1st circle.",
    "pt": "Escolha 2 magias de 1º círculo."
  },
  "ui.selecao.escolha_heroi": {
    "en": "Choose your hero",
    "pt": "Escolha seu herói"
  },
  "ui.selecao.escolha_heroi_toque": {
    "en": "Choose your hero — tap to select",
    "pt": "Escolha seu herói — toque para selecionar"
  },
  "ui.selecao.iniciar_jogo": {
    "en": "▶ Start Game",
    "pt": "▶ Iniciar Jogo"
  },
  "ui.selecao.iniciativa": {
    "en": "⚡ INITIATIVE",
    "pt": "⚡ INICIATIVA"
  },
  "ui.selecao.ja_escolhido": {
    "en": "Character already chosen by another player.",
    "pt": "Personagem já escolhido por outro jogador."
  },
  "ui.selecao.mestre_virar_heroi": {
    "en": "🎭 Master — click to become a hero",
    "pt": "🎭 Mestre — clique para virar herói"
  },
  "ui.selecao.partir_aventura": {
    "en": "⚔ Set Out on the Adventure",
    "pt": "⚔ Partir para a Aventura"
  },
  "ui.selecao.percepcao": {
    "en": "👁‍🗨 PERCEPTION",
    "pt": "👁‍🗨 PERCEPÇÃO"
  },
  "ui.selecao.personagem_fixo": {
    "en": " · fixed character",
    "pt": " · personagem fixo"
  },
  "ui.selecao.raio_visao": {
    "en": "👁 SIGHT RADIUS",
    "pt": "👁 RAIO DE VISÃO"
  },
  "ui.selecao.sala": {
    "en": "ROOM",
    "pt": "SALA"
  },
  "ui.selecao.selecionar": {
    "en": "Select {nome}",
    "pt": "Selecionar {nome}"
  },
  "ui.selecao.skill.animar_mortos": {
    "en": "Animate Dead",
    "pt": "Animar Mortos"
  },
  "ui.selecao.skill.aprimorar_magia": {
    "en": "Heighten Spell",
    "pt": "Aprimorar Magia"
  },
  "ui.selecao.skill.ataque_furtivo": {
    "en": "Sneak Attack",
    "pt": "Ataque Furtivo"
  },
  "ui.selecao.skill.cancao_heroica": {
    "en": "Heroic Song",
    "pt": "Canção Heroica"
  },
  "ui.selecao.skill.conhecimento_lendas": {
    "en": "Lore of Legends",
    "pt": "Conhecimento das Lendas"
  },
  "ui.selecao.skill.criar_armadilha": {
    "en": "Set Trap",
    "pt": "Criar Armadilha"
  },
  "ui.selecao.skill.cura": {
    "en": "Heal",
    "pt": "Cura"
  },
  "ui.selecao.skill.cura_area": {
    "en": "Mass Heal",
    "pt": "Cura em Área"
  },
  "ui.selecao.skill.desc.animar_mortos": {
    "en": "Class ability — animates corpses as eternal servants.",
    "pt": "Habilidade de classe — anima cadáveres como servos eternos."
  },
  "ui.selecao.skill.desc.aprimorar_magia": {
    "en": "Free action. Increases the next spell's saving throw DC by +1.",
    "pt": "Ação livre. Aumenta em +1 a CD do teste de resistência da próxima magia."
  },
  "ui.selecao.skill.desc.ataque_furtivo": {
    "en": "Passive. +2d4 extra damage when attacking while hidden in the shadows, invisible or from behind the target. +1d4 per level tier.",
    "pt": "Passiva. +2d4 de dano extra ao atacar escondido nas sombras, invisível ou pelas costas do alvo. +1d4 por faixa de nível."
  },
  "ui.selecao.skill.desc.cancao_heroica": {
    "en": "Main action. +1 to the chosen attributes for allies within a radius of 5 squares. Variable cost per turn.",
    "pt": "Ação principal. +1 nos atributos escolhidos para aliados no raio de 5 quadrados. Custo variável por turno."
  },
  "ui.selecao.skill.desc.conhecimento_lendas": {
    "en": "Passive — while the Bard is alive in the dungeon, right-click or touch and hold an enemy to open its full stat block for the party. Hover still shows a summary.",
    "pt": "Passiva — enquanto o Bardo estiver vivo na masmorra, clique com o botão direito ou toque e segure um inimigo para abrir sua ficha completa para o grupo. Ao passar o mouse, continua aparecendo apenas um resumo."
  },
  "ui.selecao.skill.desc.criar_armadilha": {
    "en": "Main action. 8 trap types on your square or an adjacent one. 🍖-2 💧-1 + gold cost.",
    "pt": "Ação principal. 8 tipos de armadilha na casa/adjacente. 🍖-2 💧-1 + custo em ouro."
  },
  "ui.selecao.skill.desc.cura": {
    "en": "Main action. 1d8 to 3d8 + INT on one ally. Range extendable with hunger.",
    "pt": "Ação principal. 1d8 a 3d8 + INT em um aliado. Alcance estendível com fome."
  },
  "ui.selecao.skill.desc.cura_area": {
    "en": "Main action. 1d8 to 3d8 + INT on every ally within radius 5.",
    "pt": "Ação principal. 1d8 a 3d8 + INT em todos os aliados no raio 5."
  },
  "ui.selecao.skill.desc.detectar_armadilhas": {
    "en": "Bonus action (toggle). Reveals nearby traps and hidden caches and does not set off dungeon traps. Upkeep 💧-1/turn.",
    "pt": "Ação bônus (alternável). Revela armadilhas e esconderijos próximos e não dispara as armadilhas da masmorra. Manutenção 💧-1/turno."
  },
  "ui.selecao.skill.desc.esconder_sombras": {
    "en": "Bonus action. d20+DEX vs the monsters' perception. You can't attack in the same turn. Invisible (not targetable) until you attack, and that attack has advantage — moving does NOT reveal you. Upkeep 🍖-1 💧-1/turn.",
    "pt": "Ação bônus. d20+DES vs percepção dos monstros. Não pode atacar no mesmo turno. Invisível (não é alvo) até atacar, e esse ataque tem vantagem — mover-se NÃO revela. Manutenção 🍖-1 💧-1/turno."
  },
  "ui.selecao.skill.desc.estender_magia": {
    "en": "Free action. Increases a spell's duration by 1 turn.",
    "pt": "Ação livre. Aumenta em 1 turno a duração de uma magia."
  },
  "ui.selecao.skill.desc.fortalecer_magia": {
    "en": "Free action. Multiplies the next spell's damage by 1.5.",
    "pt": "Ação livre. Multiplica por 1,5 o dano da próxima magia."
  },
  "ui.selecao.skill.desc.furia_berserker": {
    "en": "Grants one extra attack (2nd manual attack) this turn.",
    "pt": "Concede um ataque extra (2º ataque manual) neste turno."
  },
  "ui.selecao.skill.desc.golpe_devastador": {
    "en": "Multiplies the damage dice by 1.5 this turn. The Strength bonus is not multiplied.",
    "pt": "Multiplica os dados de dano por 1,5 neste turno. O bônus de Força não é multiplicado."
  },
  "ui.selecao.skill.desc.golpe_sagrado": {
    "en": "Bonus action. Choose level 1/2/3: +1d8/+2d8 holy, and level 3 adds +1d8 fire, ice, lightning or holy. Activation 🍖-3/4/5 💧-3/3/4; upkeep 🍖-1/2/2 💧-1/1/2.",
    "pt": "Ação Bônus. Escolha nível 1/2/3: +1d8/+2d8 sagrado; nível 3 adiciona +1d8 de fogo, gelo, eletricidade ou sagrado. Ativação 🍖-3/4/5 💧-3/3/4; manutenção 🍖-1/2/2 💧-1/1/2."
  },
  "ui.selecao.skill.desc.guerreiro_luz": {
    "en": "Free action. +1 or +2 to Vision, Attack, Damage and AC. Fixed bonuses until switched off. Variable cost per turn.",
    "pt": "Ação Livre. +1 ou +2 em Visão, Ataque, Dano e CA. Bônus fixos até desativar. Custo variável por turno."
  },
  "ui.selecao.skill.desc.imposicao_maos": {
    "en": "Main action. Heals 1d6 + Strength bonus on an adjacent ally. Does not work on himself. 🍖-3 💧-2.",
    "pt": "Ação Principal. Cura 1d6 + bônus de Força em aliado adjacente. Não funciona em si mesmo. 🍖-3 💧-2."
  },
  "ui.selecao.skill.desc.mira_certeira": {
    "en": "Grants +2 to hit this turn. Can be combined with other abilities in the same turn.",
    "pt": "Ativa +2 no acerto neste turno. Pode combinar com outras habilidades no mesmo turno."
  },
  "ui.selecao.skill.desc.protetor": {
    "en": "Bonus action. Attacks are shared 50/50. Other damage is 75% to the ally and 25% to Richard. Richard reduces all damage by 3. Prisoners can be protected. 🍖-2 💧-2.",
    "pt": "Ação Bônus. Ataques são divididos 50/50. Outros danos ficam 75% no aliado e 25% em Richard. Richard reduz todo dano em 3. Prisioneiros podem ser protegidos. 🍖-2 💧-2."
  },
  "ui.selecao.skill.desc.provocacao": {
    "en": "Bonus action. Imposes disadvantage on the enemy and forces it to attack Henrique for 3 turns.",
    "pt": "Ação bônus. Impõe desvantagem ao inimigo e o força a atacar Henrique por 3 turnos."
  },
  "ui.selecao.skill.desc.purificacao": {
    "en": "Main action. Removes poison, disease, curse or petrification from an adjacent ally.",
    "pt": "Ação principal. Remove veneno, doença, maldição ou petrificação de um aliado adjacente."
  },
  "ui.selecao.skill.desc.regeneracao_divina": {
    "en": "Free action. Recovers 1 HP per turn. Switches off at full HP. Activate 🍖-2 💧-1; upkeep 🍖-1 💧-1.",
    "pt": "Ação Livre. Recupera 1 HP por turno. Desativa ao atingir HP máximo. Ativar 🍖-2 💧-1; manutenção 🍖-1 💧-1."
  },
  "ui.selecao.skill.desc.ressurreicao": {
    "en": "Main action. Brings an adjacent dead ally back with 1 HP.",
    "pt": "Ação principal. Traz um aliado morto adjacente de volta com 1 HP."
  },
  "ui.selecao.skill.desc.veneno_rapido": {
    "en": "Free action. Coats up to 10 arrows or bolts per vial (20 with Veneno Rápido II); costs 1 thirst per vial. Veneno Rápido III can combine two different poisons on the same projectiles.",
    "pt": "Ação livre. Envenena até 10 flechas ou virotes por frasco (20 com Veneno Rápido II); custa 1 de sede por frasco. Veneno Rápido III pode combinar dois venenos diferentes nos mesmos projéteis."
  },
  "ui.selecao.skill.detectar_armadilhas": {
    "en": "Detect Traps",
    "pt": "Detectar Armadilhas"
  },
  "ui.selecao.skill.esconder_sombras": {
    "en": "Hide in Shadows",
    "pt": "Esconder nas Sombras"
  },
  "ui.selecao.skill.estender_magia": {
    "en": "Extend Spell",
    "pt": "Estender Magia"
  },
  "ui.selecao.skill.fortalecer_magia": {
    "en": "Empower Spell",
    "pt": "Fortalecer Magia"
  },
  "ui.selecao.skill.furia_berserker": {
    "en": "Berserker Fury",
    "pt": "Fúria Berserker"
  },
  "ui.selecao.skill.golpe_devastador": {
    "en": "Devastating Blow",
    "pt": "Golpe Devastador"
  },
  "ui.selecao.skill.golpe_sagrado": {
    "en": "Holy Strike",
    "pt": "Golpe Sagrado"
  },
  "ui.selecao.skill.guerreiro_luz": {
    "en": "Warrior of Light",
    "pt": "Guerreiro da Luz"
  },
  "ui.selecao.skill.imposicao_maos": {
    "en": "Lay on Hands",
    "pt": "Imposição das Mãos"
  },
  "ui.selecao.skill.mira_certeira": {
    "en": "Sure Aim",
    "pt": "Mira Certeira"
  },
  "ui.selecao.skill.protetor": {
    "en": "Protector",
    "pt": "Protetor"
  },
  "ui.selecao.skill.provocacao": {
    "en": "Taunt",
    "pt": "Provocação"
  },
  "ui.selecao.skill.purificacao": {
    "en": "Purification",
    "pt": "Purificação"
  },
  "ui.selecao.skill.regeneracao_divina": {
    "en": "Divine Regeneration",
    "pt": "Regeneração Divina"
  },
  "ui.selecao.skill.ressurreicao": {
    "en": "Resurrection",
    "pt": "Ressurreição"
  },
  "ui.selecao.skill.veneno_rapido": {
    "en": "Quick Poison",
    "pt": "Veneno Rápido"
  },
  "ui.selecao.tag_mestre": {
    "en": " 🎭 Master",
    "pt": " 🎭 Mestre"
  },
  "ui.selecao.title_conta": {
    "en": "account of {conta}{fixo}",
    "pt": "conta de {conta}{fixo}"
  },
  "ui.selecao.ver_caracteristicas_title": {
    "en": "See the hero's traits",
    "pt": "Ver características do herói"
  },
  "ui.selecao.voce_e_mestre": {
    "en": "🎭 You are the Master — you will control the monsters in the dungeon.",
    "pt": "🎭 Você é o Mestre — controlará os monstros na masmorra."
  },
  "ui.comparar.dano": {"pt": "Dano", "en": "Damage"},
  "ui.comparar.stat.ca": {"pt": "CA", "en": "AC"},
  "ui.comparar.stat.dano": {"pt": "Dano", "en": "Damage"},
  "ui.comparar.stat.dano_extra": {"pt": "Dano extra", "en": "Extra damage"},
  "ui.comparar.stat.acerto": {"pt": "Acerto", "en": "Attack"},
  "ui.comparar.stat.reducao": {"pt": "Redução de dano", "en": "Damage reduction"},
  "ui.comparar.stat.str_": {"pt": "Força", "en": "Strength"},
  "ui.comparar.stat.dex": {"pt": "Destreza", "en": "Dexterity"},
  "ui.comparar.stat.con_": {"pt": "Constituição", "en": "Constitution"},
  "ui.comparar.stat.int_": {"pt": "Inteligência", "en": "Intelligence"},
  "ui.comparar.stat.maxhp": {"pt": "PV máximos", "en": "Max HP"},
  "ui.comparar.stat.spd": {"pt": "Movimento", "en": "Movement"},
  "ui.comparar.stat.vision": {"pt": "Visão", "en": "Vision"},
  "ui.comparar.stat.initiative": {"pt": "Iniciativa", "en": "Initiative"},
  "ui.comparar.stat.fome_max": {"pt": "Fome máx.", "en": "Max hunger"},
  "ui.comparar.stat.sede_max": {"pt": "Sede máx.", "en": "Max thirst"},
  "ui.comparar.stat.spell_dc": {"pt": "CD das magias", "en": "Spell DC"},
  "ui.comparar.stat.save_bonus": {"pt": "Resistências", "en": "Saves"},
  "ui.comparar.stat.reviver_slots": {"pt": "Slots de Controle", "en": "Control Slots"},
  "ui.comparar.stat.undead_upkeep_discount": {"pt": "Desconto na manutenção dos mortos-vivos", "en": "Undead upkeep reduction"},
  "ui.inv.favorito_dica": {"pt": "Modo favorito: clique num item para marcar ou desmarcar a estrela (favorito não pode ser vendido nem largado)", "en": "Favorite mode: click an item to toggle its star (favorites can't be sold or dropped)"},
  "ui.inv.dica_favorito": {"pt": "⭐ Alt+clique: favorito (não vende nem larga)", "en": "⭐ Alt+click: favorite (can't sell or drop)"},
  "ui.inv.favorito_nao_vende": {"pt": "Favorito: tire a estrela no inventário para vender", "en": "Favorite: remove the star in the inventory to sell"},
  "ui.inv.dica_equipar_direito": {"pt": "🖱 Clique direito: equipar", "en": "🖱 Right-click: equip"},
  "ui.inv.comparado_com": {"pt": "COMPARADO A: {nome}", "en": "COMPARED TO: {nome}"},
  "ui.inv.slot_vazio": {"pt": "espaço vazio", "en": "empty slot"},
  "ui.sobrevivencia.desidratacao_sede": {
    "en": "💧 Thirst is at zero: suffer 1 HP of damage per round.",
    "pt": "💧 A sede está zerada: sofre 1 PV de dano por rodada."
  },
  "ui.sobrevivencia.desnutricao_desc": {
    "en": "Hunger or thirst has reached zero. Your character is taking damage from exhaustion.",
    "pt": "A fome ou a sede chegou a zero. Seu personagem está sofrendo dano de exaustão."
  },
  "ui.sobrevivencia.desnutricao_fome": {
    "en": "🍖 Hunger is at zero: suffer 1 HP of damage per round.",
    "pt": "🍖 A fome está zerada: sofre 1 PV de dano por rodada."
  },
  "ui.sobrevivencia.desnutricao_recuperar": {
    "en": "Restore the empty resource above zero to stop the exhaustion damage.",
    "pt": "Recupere o recurso zerado acima de zero para interromper o dano de exaustão."
  },
  "ui.sobrevivencia.desnutricao_status": {
    "en": "⚠️ EXHAUSTION DAMAGE — -1 HP",
    "pt": "⚠️ DANO DE EXAUSTÃO — -1 PV"
  },
  "ui.sobrevivencia.desnutricao_titulo": {
    "en": "Starvation and dehydration",
    "pt": "Desnutrição e desidratação"
  },
  "ui.sobrevivencia.exaustao_desc": {
    "en": "Your hunger and/or thirst has fallen below 20. Your character is exhausted.",
    "pt": "Sua fome e/ou sede caiu abaixo de 20. Seu personagem está exausto."
  },
  "ui.sobrevivencia.exaustao_efeito": {
    "en": "Total exhaustion penalty: -{n} to attacks, damage and saving throws.",
    "pt": "Penalidade total de exaustão: -{n} em ataques, dano e testes de resistência."
  },
  "ui.sobrevivencia.exaustao_fome": {
    "en": "🍖 Hunger below 20: -1 to attacks, damage and saving throws.",
    "pt": "🍖 Fome abaixo de 20: -1 em ataques, dano e testes de resistência."
  },
  "ui.sobrevivencia.exaustao_sede": {
    "en": "💧 Thirst below 20: -1 to attacks, damage and saving throws.",
    "pt": "💧 Sede abaixo de 20: -1 em ataques, dano e testes de resistência."
  },
  "ui.sobrevivencia.exaustao_status": {
    "en": "⚠️ EXHAUSTION — -{n} total penalty",
    "pt": "⚠️ EXAUSTÃO — -{n} de penalidade total"
  },
  "ui.sobrevivencia.exaustao_titulo": {
    "en": "Exhaustion from hunger and thirst",
    "pt": "Exaustão por fome e sede"
  },
  "ui.sobrevivencia.exaustao_valores": {
    "en": "Current values: Hunger {fome} · Thirst {sede}",
    "pt": "Valores atuais: Fome {fome} · Sede {sede}"
  },
  "ui.sobrevivencia.fome": {
    "en": "Hunger",
    "pt": "Fome"
  },
  "ui.sobrevivencia.fome_caixa": {
    "en": "HUNGER",
    "pt": "FOME"
  },
  "ui.sobrevivencia.sede": {
    "en": "Thirst",
    "pt": "Sede"
  },
  "ui.sobrevivencia.sede_caixa": {
    "en": "THIRST",
    "pt": "SEDE"
  },
  "ui.status.1_ataque_e_1_reflexos": {
    "en": "-1 attack and -1 Reflexes",
    "pt": "-1 ataque e -1 Reflexos"
  },
  "ui.status.absorve_dano_elemental": {
    "en": "absorbs {n} elemental damage",
    "pt": "absorve {n} dano elemental"
  },
  "ui.status.acerto_total": {
    "en": "Total to-hit",
    "pt": "Acerto total"
  },
  "ui.status.acido_dano_proximo_turno": {
    "en": "{n} damage at the start of the next turn",
    "pt": "{n} dano no início do próximo turno"
  },
  "ui.status.acido_residual": {
    "en": "🧪 Residual acid",
    "pt": "🧪 Ácido residual"
  },
  "ui.status.age_sob_controle_de_outra_criatura": {
    "en": "acts under another creature's control",
    "pt": "age sob controle de outra criatura"
  },
  "ui.status.aria": {
    "en": "Character status",
    "pt": "Status do personagem"
  },
  "ui.inv.passar_item_para": {"en":"Pass the selected item to {nome}","pt":"Passar o item selecionado para {nome}"},
  "ui.status.acerto_mao_sec": {"en":"Attack (off hand)","pt":"Acerto (mão sec.)"},
  "ui.status.dano_mao_sec": {"en":"Damage (off hand)","pt":"Dano (mão sec.)"},
  "ui.status.detalhe_acerto_mao_sec": {"en":"{attr} {mod} · level {nivel} · weapon {arma} · temporary {temp}","pt":"{attr} {mod} · nível {nivel} · arma {arma} · temporários {temp}"},
  "ui.status.detalhe_dano_mao_sec": {"en":"{attr} {mod} · weapon {arma} · other bonuses {temp}","pt":"{attr} {mod} · arma {arma} · outros bônus {temp}"},
  "ui.status.arma_equipada": {
    "en": "Equipped weapon",
    "pt": "Arma equipada"
  },
  "ui.status.atrib.ataque": {
    "en": "attack",
    "pt": "ataque"
  },
  "ui.status.atrib.bonus_acerto": {
    "en": "attack",
    "pt": "ataque"
  },
  "ui.status.atrib.bonus_ca": {
    "en": "AC",
    "pt": "CA"
  },
  "ui.status.atrib.bonus_dano": {
    "en": "damage",
    "pt": "dano"
  },
  "ui.status.atrib.bonus_mov": {
    "en": "movement",
    "pt": "movimento"
  },
  "ui.status.atrib.bonus_res": {
    "en": "saves",
    "pt": "resistências"
  },
  "ui.status.atrib.ca": {
    "en": "AC",
    "pt": "CA"
  },
  "ui.status.atrib.dano": {
    "en": "damage",
    "pt": "dano"
  },
  "ui.status.atrib.visao": {
    "en": "vision",
    "pt": "visão"
  },
  "ui.status.barreira_arcana": {
    "en": "Arcane Barrier",
    "pt": "Barreira Arcana"
  },
  "ui.status.barreira_arcana_ef": {
    "en": "-{n} to all damage · {r} round(s)",
    "pt": "-{n} de todo dano · {r} rodada(s)"
  },
  "ui.status.barreira_misericordia": {
    "en": "Mercy Barrier",
    "pt": "Barreira da Misericórdia"
  },
  "ui.status.barreira_misericordia_ef": {
    "en": "-{n} physical damage · {r} round(s)",
    "pt": "-{n} de dano físico · {r} rodada(s)"
  },
  "ui.status.maldicao_corpo_pesado": {
    "en": "Curse of the Heavy Body",
    "pt": "Maldição do Corpo Pesado"
  },
  "ui.status.maldicao_corpo_pesado_ef": {
    "en": "Hunger and Thirst costs are doubled",
    "pt": "Custos de Fome e Sede dobrados"
  },
  "ui.status.base_atual": {
    "en": "base → current",
    "pt": "base → atual"
  },
  "ui.status.bencao_ativa": {
    "en": "Blessing active",
    "pt": "Bênção ativa"
  },
  "ui.status.bonus_ataque_ate_fim_turno": {
    "en": "{delta} attack until the end of the turn",
    "pt": "{delta} ataque até o fim do turno"
  },
  "ui.status.bonus_temporario_de_ataque": {
    "en": "⚗️ Temporary attack bonus",
    "pt": "⚗️ Bônus temporário de ataque"
  },
  "ui.status.brutalidade": {
    "en": "Brutality",
    "pt": "Brutalidade"
  },
  "ui.status.brutalidade_ef": {
    "en": "+{n} weapon damage",
    "pt": "+{n} dano de arma"
  },
  "ui.status.ca_temporaria": {
    "en": "🛡️ Temporary AC",
    "pt": "🛡️ CA temporária"
  },
  "ui.status.cancao_heroica": {
    "en": "Heroic Song",
    "pt": "Canção Heroica"
  },
  "ui.status.cego": {
    "en": "Blinded",
    "pt": "Cego"
  },
  "ui.status.cego_ef": {
    "en": "Penalty on ranged attacks",
    "pt": "Penalidade em ataques à distância"
  },
  "ui.status.cegueira_e_penalidade_em_ataques": {
    "en": "blindness and attack penalty",
    "pt": "cegueira e penalidade em ataques"
  },
  "ui.status.classe_armadura": {
    "en": "Armour Class",
    "pt": "Classe de Armadura"
  },
  "ui.status.comando": {
    "en": "🗣️ Command",
    "pt": "🗣️ Comando"
  },
  "ui.status.combate": {
    "en": "COMBAT",
    "pt": "COMBATE"
  },
  "ui.status.concede_visao_no_escuro_e_protege_contra_o": {
    "en": "grants darkvision and protects against the petrifying gaze",
    "pt": "concede visão no escuro e protege contra o olhar petrificante"
  },
  "ui.status.dano_por_rodada": {
    "en": "{dano} damage per round",
    "pt": "{dano} de dano por rodada"
  },
  "ui.status.defesa_impecavel": {
    "en": "Flawless Defence",
    "pt": "Defesa Impecável"
  },
  "ui.status.defesa_impecavel_ef": {
    "en": "Attacks against you have disadvantage",
    "pt": "Ataques contra você têm desvantagem"
  },
  "ui.status.desarmado": {
    "en": "Unarmed",
    "pt": "Desarmado"
  },
  "ui.status.detalhe_acerto": {
    "en": "BAB {bba} · {attr} {mod} · weapon {arma} · temporary {temp}",
    "pt": "BBA {bba} · {attr} {mod} · arma {arma} · temporários {temp}"
  },
  "ui.status.detalhe_dano": {
    "en": "{attr} {mod} · weapon bonus {arma} · other bonuses {temp}",
    "pt": "{attr} {mod} · bônus da arma {arma} · outros bônus {temp}"
  },
  "ui.status.doenca": {
    "en": "🦠 Disease",
    "pt": "🦠 Doença"
  },
  "ui.status.dominacao": {
    "en": "🧠 Domination",
    "pt": "🧠 Dominação"
  },
  "ui.status.efeito_ativo_criaturas_que_o_veem_devem_re": {
    "en": "effect active: creatures that see you must resist petrification",
    "pt": "efeito ativo: criaturas que o veem devem resistir à petrificação"
  },
  "ui.status.efeito_de_veneno_ativo": {
    "en": "poison effect active",
    "pt": "efeito de veneno ativo"
  },
  "ui.status.efeito_magico_ativo": {
    "en": "magic effect active",
    "pt": "efeito mágico ativo"
  },
  "ui.status.em_chamas": {
    "en": "On fire",
    "pt": "Em chamas"
  },
  "ui.status.em_chamas_ef": {
    "en": "Takes damage for {n} round(s)",
    "pt": "Sofre dano por {n} rodada(s)"
  },
  "ui.status.embriaguez": {
    "en": "🍷 Drunkenness",
    "pt": "🍷 Embriaguez"
  },
  "ui.status.envenenado": {
    "en": "Poisoned",
    "pt": "Envenenado"
  },
  "ui.status.envenenado_ef": {
    "en": "Penalty active · {n} round(s)",
    "pt": "Penalidade ativa · {n} rodada(s)"
  },
  "ui.status.escuridao": {
    "en": "🌑 Darkness",
    "pt": "🌑 Escuridão"
  },
  "ui.status.escuridao_efeitos_hud": {
    "en": "Disadvantage on attacks; limited vision; ranged attacks max 2 squares",
    "pt": "Desvantagem nos ataques; visão limitada; ataques à distância limitados a 2 casas"
  },
  "ui.status.escuridao_popup_alcance": {
    "en": "Affected ranged attacks are limited to 2 squares; your sight is impaired.",
    "pt": "Ataques à distância afetados ficam limitados a 2 casas; sua visão fica prejudicada."
  },
  "ui.status.escuridao_popup_ataques": {
    "en": "Your attacks have disadvantage: roll two d20s and use the lower result.",
    "pt": "Seus ataques têm desvantagem: role dois d20 e use o menor resultado."
  },
  "ui.status.escuridao_popup_desc": {
    "en": "You entered an area of darkness without darkvision. These effects apply while you are affected:",
    "pt": "Você entrou em uma área de escuridão sem Visão no Escuro. Enquanto estiver afetado:"
  },
  "ui.status.escuridao_popup_saida": {
    "en": "The penalty ends when you leave the darkness or gain darkvision.",
    "pt": "A penalidade termina ao sair da escuridão ou obter Visão no Escuro."
  },
  "ui.status.escuridao_popup_status": {
    "en": "Darkness penalty active",
    "pt": "Penalidade de escuridão ativa"
  },
  "ui.status.exaustao": {
    "en": "Exhaustion",
    "pt": "Exaustão"
  },
  "ui.status.exaustao_ef": {
    "en": "-{n} attack · -{n} damage · -{n} saves",
    "pt": "-{n} ataque · -{n} dano · -{n} resistências"
  },
  "ui.status.vinculo_maldito_da_dor": {
    "en": "Cursed Bond of Pain",
    "pt": "Vínculo Maldito da Dor"
  },
  "ui.status.vinculo_maldito_da_dor_ef": {
    "en": "Transfers 25% of damage taken to the bound enemy; it takes -1 on its next attack when damaged by the bond",
    "pt": "Transfere 25% do dano recebido ao inimigo ligado; ele sofre -1 no próximo ataque quando recebe dano do vínculo"
  },
  "ui.status.desnutricao": {
    "en": "Malnutrition",
    "pt": "Desnutrição"
  },
  "ui.status.desnutricao_ef": {
    "en": "-1 Movement",
    "pt": "-1 Movimento"
  },
  "ui.status.ferida_aberta": {
    "en": "Open Wound",
    "pt": "Ferida Aberta"
  },
  "ui.status.ferida_aberta_ef": {
    "en": "+1 HP per round · requires healing to close",
    "pt": "+1 PV por rodada · requer cura para fechar"
  },
  "ui.status.furia_berserker": {
    "en": "Berserker Fury",
    "pt": "Fúria Berserker"
  },
  "ui.status.furia_berserker_ef": {
    "en": "Extra attack",
    "pt": "Ataque extra"
  },
  "ui.status.golpe_decisivo": {
    "en": "Decisive Strike",
    "pt": "Golpe Decisivo"
  },
  "ui.status.golpe_decisivo_ef": {
    "en": "Next attack will be a critical",
    "pt": "Próximo ataque será crítico"
  },
  "ui.status.golpe_devastador": {
    "en": "Devastating Blow",
    "pt": "Golpe Devastador"
  },
  "ui.status.golpe_devastador_ef": {
    "en": "Enhanced damage dice",
    "pt": "Dados de dano aprimorados"
  },
  "ui.status.golpe_sagrado": {
    "en": "Holy Strike",
    "pt": "Golpe Sagrado"
  },
  "ui.status.golpe_sagrado_ef": {
    "en": "+1d8 holy on attacks",
    "pt": "+1d8 sagrado nos ataques"
  },
  "ui.status.guerreiro_luz": {
    "en": "Warrior of Light",
    "pt": "Guerreiro da Luz"
  },
  "ui.status.hemorragia": {
    "en": "Haemorrhage",
    "pt": "Hemorragia"
  },
  "ui.status.hemorragia_ef": {
    "en": "Doubles Bleeding damage, not Open Wound damage",
    "pt": "Dobra o dano do Sangramento, não o da Ferida Aberta"
  },
  "ui.status.ignora_reducoes_imunidades_fisicas": {
    "en": "ignores physical reductions/immunities",
    "pt": "ignora reduções/imunidades físicas"
  },
  "ui.status.imobilizado": {
    "en": "🕸️ Immobilized",
    "pt": "🕸️ Imobilizado"
  },
  "ui.status.imune_a_tipo": {
    "en": "🛡️ Immune to {tipo}",
    "pt": "🛡️ Imune a {tipo}"
  },
  "ui.status.indisponivel": {
    "en": "Status unavailable right now.",
    "pt": "Status indisponível agora."
  },
  "ui.status.investida_heroica": {
    "en": "Heroic Charge",
    "pt": "Investida Heroica"
  },
  "ui.status.investida_heroica_ef": {
    "en": "Next melee attack enhanced",
    "pt": "Próximo ataque corpo a corpo aprimorado"
  },
  "ui.status.lentidao": {
    "en": "Slowed",
    "pt": "Lentidão"
  },
  "ui.status.lentidao_ef": {
    "en": "-1 attack · -1 AC",
    "pt": "-1 ataque · -1 CA"
  },
  "ui.status.marcas_petrificacao": {
    "en": "{n}/3 Petrification marks",
    "pt": "{n}/3 marcas de Petrificação"
  },
  "ui.status.medo": {
    "en": "Fear",
    "pt": "Medo"
  },
  "ui.status.medo_ef": {
    "en": "Combat penalty",
    "pt": "Penalidade de combate"
  },
  "ui.status.mira_certeira": {
    "en": "Sure Aim",
    "pt": "Mira Certeira"
  },
  "ui.status.mira_certeira_ef": {
    "en": "+2 attack",
    "pt": "+2 ataque"
  },
  "ui.status.mira_perfeita": {
    "en": "Perfect Aim",
    "pt": "Mira Perfeita"
  },
  "ui.status.mira_perfeita_ef": {
    "en": "Advantage at range · +2 damage",
    "pt": "Vantagem à distância · +2 dano"
  },
  "ui.status.modificador_magico": {
    "en": "✨ Magic modifier",
    "pt": "✨ Modificador mágico"
  },
  "ui.status.modificadores_temp": {
    "en": "TEMPORARY MODIFIERS",
    "pt": "MODIFICADORES TEMPORÁRIOS"
  },
  "ui.status.movimento_e_acao_extra": {
    "en": "extra movement and action",
    "pt": "movimento e ação extra"
  },
  "ui.status.movimento_impedido": {
    "en": "movement prevented",
    "pt": "movimento impedido"
  },
  "ui.status.nao_pode_lancar_magias_bonus_musicais_sao": {
    "en": "cannot cast spells; musical bonuses are suppressed",
    "pt": "não pode lançar magias; bônus musicais são suprimidos"
  },
  "ui.status.nao_pode_ser_atacado_normalmente_proximo_a": {
    "en": "cannot be attacked normally; next attack has advantage",
    "pt": "não pode ser atacado normalmente; próximo ataque tem vantagem"
  },
  "ui.status.o_controlador_dirige_o_proximo_turno": {
    "en": "the controller drives the next turn",
    "pt": "o controlador dirige o próximo turno"
  },
  "ui.status.oculto": {
    "en": "🌫️ Hidden",
    "pt": "🌫️ Oculto"
  },
  "ui.status.o_estado_correspondente_nao_pode_ser_aplic": {
    "en": "the matching condition cannot be applied",
    "pt": "o estado correspondente não pode ser aplicado"
  },
  "ui.status.olhar_petrificante": {
    "en": "👁️ Petrifying Gaze",
    "pt": "👁️ Olhar Petrificante"
  },
  "ui.status.paralisado": {
    "en": "Paralysed",
    "pt": "Paralisado"
  },
  "ui.status.paralisado_ef": {
    "en": "Cannot act",
    "pt": "Não pode agir"
  },
  "ui.status.penalidade_ativa": {
    "en": "penalty active",
    "pt": "penalidade ativa"
  },
  "ui.status.provocacao": {
    "en": "😤 Taunted",
    "pt": "😤 Provocado"
  },
  "ui.status.provocacao_ef": {
    "en": "must focus attacks on the taunter",
    "pt": "deve concentrar os ataques no provocador"
  },
  "ui.status.desvantagem_proximo_ataque": {
    "en": "disadvantage on the next attack",
    "pt": "desvantagem no próximo ataque"
  },
  "ui.status.percepcao": {
    "en": "perception",
    "pt": "percepção"
  },
  "ui.status.perde_o_turno_acorda_ao_sofrer_dano": {
    "en": "skips the turn; wakes up when damaged",
    "pt": "perde o turno; acorda ao sofrer dano"
  },
  "ui.status.perde_o_turno_e_nao_pode_agir": {
    "en": "loses the turn and cannot act",
    "pt": "perde o turno e não pode agir"
  },
  "ui.status.permanece_ate_purificacao": {
    "en": "{texto} — lasts until Purification",
    "pt": "{texto} — permanece até Purificação"
  },
  "ui.status.permanente_ate_purificacao": {
    "en": " — permanent until Purification",
    "pt": " — permanente até Purificação"
  },
  "ui.status.petrificacao": {
    "en": "petrification",
    "pt": "petrificação"
  },
  "ui.status.petrificacao_2": {
    "en": "🗿 Petrification",
    "pt": "🗿 Petrificação"
  },
  "ui.status.pocao_de_regeneracao": {
    "en": "🧪 Regeneration Potion",
    "pt": "🧪 Poção de Regeneração"
  },
  "ui.status.preso": {
    "en": "⛓️ Held",
    "pt": "⛓️ Preso"
  },
  "ui.status.pronta_para_reagir_a_proxima_magia": {
    "en": "ready to react to the next spell",
    "pt": "pronta para reagir à próxima magia"
  },
  "ui.status.reflexos": {
    "en": "Reflexes",
    "pt": "Reflexos"
  },
  "ui.status.regeneracao_divina": {
    "en": "Divine Regeneration",
    "pt": "Regeneração Divina"
  },
  "ui.status.regeneracao_divina_ef": {
    "en": "+1 HP per round",
    "pt": "+1 PV por rodada"
  },
  "ui.status.reserva_regen": {
    "en": "{n} HP reserve; heals at the start of the turn",
    "pt": "reserva de {n} PV; cura no início do turno"
  },
  "ui.status.reserva_regen_pocao": {
    "en": "{n} HP reserve; heals 1 HP at the start of the turn",
    "pt": "reserva de {n} PV; cura 1 PV no início do turno"
  },
  "ui.status.gole_do_gigante_ef": {
    "en": "+{n} Strength; applies its normal modifier to attacks, damage, and Strength checks",
    "pt": "+{n} de Força; aplica o modificador normal a ataques, dano e testes de Força"
  },
  "ui.status.bote_da_serpente_ef": {
    "en": "+{n} Dexterity; applies its normal modifiers to attacks, damage, AC, Reflex saves, initiative, vision radius, Dexterity checks, and Bard instrument ability DCs",
    "pt": "+{n} de Destreza; aplica os modificadores normais a ataques, dano, CA, Reflexos, iniciativa, raio de visão, testes de Destreza e CD de habilidades de instrumento do Bardo"
  },
  "ui.status.elixir_cavalo_ferro_ef": {
    "en": "+{n} Constitution; increases Fortitude and maximum HP according to level",
    "pt": "+{n} de Constituição; aumenta Fortitude e PV máximos conforme o nível"
  },
  "ui.status.sabedoria_liquida_ef": {
    "en": "+{n} Intelligence; improves Will, spell save DCs, initiative, vision, INT-based healing, and Reviver control slots when applicable",
    "pt": "+{n} de Inteligência; melhora Vontade, CD das magias, iniciativa, visão, curas com INT e slots de controle do Reviver quando aplicável"
  },
  "ui.status.mira_do_falcao_ef": {
    "en": "+2 to attacks with bows and thrown weapons; no damage bonus",
    "pt": "+2 nos ataques com arcos e armas de arremesso; sem bônus de dano"
  },
  "ui.status.essencia_vento_ef": {
    "en": "+2 range on ranged weapons, thrown weapons, and throwable items",
    "pt": "+2 casas de alcance para armas à distância, armas e itens arremessáveis"
  },
  "ui.status.resistencia": {
    "en": "resistance",
    "pt": "resistência"
  },
  "ui.status.resistencia_absoluta": {
    "en": "Absolute Resilience",
    "pt": "Resistência Absoluta"
  },
  "ui.status.resistencia_absoluta_ef": {
    "en": "+{n} on saving throws",
    "pt": "+{n} em testes de resistência"
  },
  "ui.status.resistencia_petrificacao": {
    "en": " · resistance {n}/3",
    "pt": " · resistência {n}/3"
  },
  "ui.status.resistencias": {
    "en": "SAVING THROWS",
    "pt": "TESTES DE RESISTÊNCIA"
  },
  "ui.status.rodadas_restantes": {
    "en": "{n} round(s)",
    "pt": "{n} rodada(s)"
  },
  "ui.status.saciado": {
    "en": "Well Fed",
    "pt": "Saciado"
  },
  "ui.status.saciado_ef": {
    "en": "+1 attack · +1 damage · +1 saves",
    "pt": "+1 ataque · +1 dano · +1 resistências"
  },
  "ui.status.sangramento": {
    "en": "Bleeding {n}",
    "pt": "Sangramento {n}"
  },
  "ui.status.sangramento_ef": {
    "en": "{n} HP per round · {r} round(s) remaining",
    "pt": "{n} PV por rodada · {r} rodada(s) restantes"
  },
  "ui.status.sem_temporarios": {
    "en": "No temporary bonus or penalty.",
    "pt": "Nenhum bônus ou penalidade temporária."
  },
  "ui.status.silencio": {
    "en": "🔇 Silence",
    "pt": "🔇 Silêncio"
  },
  "ui.status.sono": {
    "en": "🌙 Sleep",
    "pt": "🌙 Sono"
  },
  "ui.status.tecla_s": {
    "en": "E key",
    "pt": "tecla E"
  },
  "ui.status.titulo": {
    "en": "📊 STATUS",
    "pt": "📊 STATUS"
  },
  "ui.status.totalmente_petrificado": {
    "en": "fully petrified",
    "pt": "totalmente petrificado"
  },
  "ui.status.visao_limitada_e_ataques_a_distancia_preju": {
    "en": "limited vision and ranged attacks impaired",
    "pt": "visão limitada e ataques à distância prejudicados"
  },
  "ui.status.visao_do_oculto_ativa": {
    "en": "Sees in darkness and reveals traps, stashes and concealed creatures within sight",
    "pt": "Vê no escuro e revela armadilhas, esconderijos e criaturas ocultas no campo de visão"
  },
  "ui.status.vontade": {
    "en": "Will",
    "pt": "Vontade"
  },
  "ui.status.voo": {
    "en": "🪽 Flight",
    "pt": "🪽 Voo"
  },
  "ui.tabuleiro.alvo_invalido_ou_bloqueado": {
    "en": "⚠ Invalid or blocked target",
    "pt": "⚠ Alvo inválido ou bloqueado"
  },
  "ui.tabuleiro.alvo_valido_confirme_para_usar": {
    "en": "Valid target — confirm to use.",
    "pt": "Alvo válido — confirme para usar."
  },
  "ui.tabuleiro.aproxime_se_para_abrir": {
    "en": "Move closer to open",
    "pt": "Aproxime-se para abrir"
  },
  "ui.tabuleiro.caido": {
    "en": "DOWNED",
    "pt": "CAÍDO"
  },
  "ui.tabuleiro.cegueira": {
    "en": "◼ Blindness",
    "pt": "◼ Cegueira"
  },
  "ui.tabuleiro.clique_aliado": {
    "en": "💚 Click → {nome}",
    "pt": "💚 Clique → {nome}"
  },
  "ui.tabuleiro.clique_atacar": {
    "en": "Click to attack",
    "pt": "Clique para atacar"
  },
  "ui.tabuleiro.clique_novamente_para_confirmar": {
    "en": "👣 Click the tile again to confirm · Esc cancels",
    "pt": "👣 Clique novamente na casa para confirmar · Esc cancela"
  },
  "ui.tabuleiro.clique_para_abrir": {
    "en": "Click to open",
    "pt": "Clique para abrir"
  },
  "ui.tabuleiro.clique_seta_atacar": {
    "en": "⚔ Click → attack",
    "pt": "⚔ Clique → atacar"
  },
  "ui.tabuleiro.clique_usar": {
    "en": "⚔ Click → {nome}",
    "pt": "⚔ Clique → {nome}"
  },
  "ui.tabuleiro.clique_voltar_cidade": {
    "en": "Click to return to the city",
    "pt": "Clique para retornar à cidade"
  },
  "ui.tabuleiro.confirmar_saida": {
    "en": "Leaving by the stairs costs 🍖{f} and 💧{s} (round trip).\nIn town you can shop. When you click Back to the dungeon, you arrive in {n} round(s).\n\nLeave?",
    "pt": "Sair pela escada custa 🍖{f} e 💧{s} (ida e volta).\nNa cidade você pode fazer compras. Ao clicar em Voltar à masmorra, você chega em {n} rodada(s).\n\nSair?"
  },
  "ui.tabuleiro.elemental_linha": {
    "en": "⚡ The lightning elemental attacks in a straight line (max 3 squares).",
    "pt": "⚡ O elemental elétrico ataca em linha reta (máx 3 casas)."
  },
  "ui.tabuleiro.escada_saida": {
    "en": "Exit Stairs",
    "pt": "Escada de Saída"
  },
  "ui.tabuleiro.fora_alcance_melee": {
    "en": "⚠ Out of range (melee)",
    "pt": "⚠ Fora de alcance (corpo a corpo)"
  },
  "ui.tabuleiro.heroi": {
    "en": "Hero",
    "pt": "Herói"
  },
  "ui.tabuleiro.heroi_derrotado": {
    "en": "Hero down",
    "pt": "Herói derrotado"
  },
  "ui.lapides.titulo": {
    "en": "Fallen heroes",
    "pt": "Heróis caídos"
  },
  "ui.lapides.titulo_com_contagem": {
    "en": "Graves of fallen heroes ({n})",
    "pt": "Lápides dos heróis caídos ({n})"
  },
  "ui.lapides.instrucao": {
    "en": "Each grave is listed separately, including heroes who fell on the same tile.",
    "pt": "Cada lápide aparece separadamente, inclusive quando vários heróis caíram na mesma casa."
  },
  "ui.lapides.local": {
    "en": "Map coordinate ({x}, {y})",
    "pt": "Coordenadas do mapa ({x}, {y})"
  },
  "ui.lapides.centralizar": {
    "en": "Center",
    "pt": "Centralizar"
  },
  "ui.lapides.centralizar_heroi": {
    "en": "Center map on {heroi}'s grave",
    "pt": "Centralizar mapa na lápide de {heroi}"
  },
  "ui.lapides.fechar": {
    "en": "Close fallen heroes list",
    "pt": "Fechar lista de heróis caídos"
  },
  "ui.lapides.vazio": {
    "en": "There are no fallen heroes in this dungeon.",
    "pt": "Não há heróis caídos nesta masmorra."
  },
  "ui.tabuleiro.inicio": {
    "en": "{classe} START",
    "pt": "INÍCIO {classe}"
  },
  "ui.tabuleiro.paralisia": {
    "en": "❄ Paralysis",
    "pt": "❄ Paralisia"
  },
  "ui.tabuleiro.perto_da_escada": {
    "en": "Get closer to the stairs to leave.",
    "pt": "Aproxime-se da escada para sair."
  },
  "ui.tabuleiro.perto_do_bau": {
    "en": "Get closer to the chest to open it!",
    "pt": "Aproxime-se do baú para abri-lo!"
  },
  "ui.tabuleiro.petrificacao": {
    "en": "🗿 Petrification",
    "pt": "🗿 Petrificação"
  },
  "ui.tabuleiro.provisoes_insuficientes": {
    "en": "Not enough provisions: the trip costs 🍖{f} and 💧{s}.",
    "pt": "Provisões insuficientes: a viagem custa 🍖{f} e 💧{s}."
  },
  "ui.tabuleiro.poste_entrada": {
    "en": "Entry Post",
    "pt": "Poste de Entrada"
  },
  "ui.tabuleiro.poste_sem_retorno": {
    "en": "No way back from here",
    "pt": "Não há retorno por aqui"
  },
  "ui.tabuleiro.poste_rotulo": {
    "en": "ENTRY",
    "pt": "ENTRADA"
  },
  "ui.tabuleiro.saida": {
    "en": "EXIT",
    "pt": "SAÍDA"
  },
  "ui.tabuleiro.sem_saida": {
    "en": "There is no way out of this dungeon.",
    "pt": "Não há como sair desta masmorra."
  },
  "ui.tabuleiro.so_no_seu_turno": {
    "en": "You can only leave on your turn.",
    "pt": "Só é possível sair no seu turno."
  },
  "ui.tabuleiro.sono": {
    "en": "🌙 Sleep",
    "pt": "🌙 Sono"
  },
  "ui.tabuleiro.veneno": {
    "en": "☠ Poison",
    "pt": "☠ Veneno"
  },
  "ui.tecnica.automatica": {
    "en": "This technique is automatic.",
    "pt": "Esta técnica é automática."
  },
  "cat.item.manto_raios.desc": {
    "en": "For 5 rounds, each creature that hits you with an attack takes 1d6 lightning damage. Cooldown: 20 rounds.",
    "pt": "Por 5 rodadas, cada criatura que acertar você com um ataque sofre 1d6 de dano elétrico. Recarga: 20 rodadas."
  },
  "cat.item.manto_raios.nome": {
    "en": "Lightning Mantle",
    "pt": "Manto de Raios"
  },
  "cat.item.vinculo_espinhoso_habilidade.desc": {
    "en": "Choose one living enemy in line of sight. Will negates. The bond lasts exactly 5 rounds, transfers 25% of the damage you take, and gives the enemy -1 on its next attack. Up to 4 bonds may coexist. Shield cooldown: 25 rounds. Costs 1 hunger and 1 thirst; uses no spell slot.",
    "pt": "Escolha um inimigo vivo em linha de visão. Vontade nega. O vínculo dura exatamente 5 rodadas, transfere 25% do dano que você sofre e impõe -1 no próximo ataque do inimigo. Até 4 vínculos podem coexistir. Recarga do escudo: 25 rodadas. Custa 1 fome e 1 sede; não gasta slot de magia."
  },
  "ui.tecnica.ativa_por": {
    "en": "{n}r active",
    "pt": "{n}r ativa"
  },
  "ui.tecnica.recarrega_em": {
    "en": "Technique recharges in {n} round(s).",
    "pt": "Técnica recarrega em {n} rodada(s)."
  },
  "ui.tecnica.redemoinho_escolha": {
    "en": "Choose how many spinning attacks to unleash.",
    "pt": "Escolha quantos ataques giratórios liberar."
  },
  "ui.tecnica.redemoinho_opcao": {
    "en": "{n} attack(s) · {custo} · cooldown {recarga} rounds",
    "pt": "{n} ataque(s) · {custo} · recarga de {recarga} rodadas"
  },
  "ui.tecnica.redemoinho_requer": {
    "en": "Requires Berserker Fury II",
    "pt": "Requer Fúria Berserker II"
  },
  "ui.tecnica.so_turno_masmorra": {
    "en": "The technique can only be used on your turn in the dungeon.",
    "pt": "A técnica só pode ser usada no seu turno na masmorra."
  },
  "ui.tecnica.sorte_confirm": {
    "en": "🎲 LUCK\n\n{texto}",
    "pt": "🎲 SORTE\n\n{texto}"
  },
  "ui.tecnica.usar_sorte": {
    "en": "Use Luck?",
    "pt": "Usar Sorte?"
  },
  "ui.tooltip.acao": {
    "en": "Action",
    "pt": "Ação"
  },
  "ui.tooltip.alcance": {
    "en": "Range",
    "pt": "Alcance"
  },
  "ui.tooltip.anula": {
    "en": "negates",
    "pt": "anula"
  },
  "ui.tooltip.arremesso": {
    "en": "Throw",
    "pt": "Arremesso"
  },
  "ui.tooltip.atributo": {
    "en": "Attribute",
    "pt": "Atributo"
  },
  "ui.tooltip.bonus_ca": {
    "en": "AC Bonus",
    "pt": "Bônus CA"
  },
  "ui.tooltip.cura_por_uso": {
    "en": "Healing per use",
    "pt": "Cura por uso"
  },
  "ui.tooltip.dano": {
    "en": "Damage",
    "pt": "Dano"
  },
  "ui.tooltip.dano_adicional": {
    "en": "Extra damage",
    "pt": "Dano adicional"
  },
  "ui.tooltip.duas_maos": {
    "en": "2 hands",
    "pt": "2 mãos"
  },
  "ui.tooltip.duracao": {
    "en": "Duration",
    "pt": "Duração"
  },
  "ui.tooltip.efeito": {
    "en": "Effect",
    "pt": "Efeito"
  },
  "ui.tooltip.efeito_parcial": {
    "en": "partial effect on success",
    "pt": "efeito parcial em sucesso"
  },
  "ui.tooltip.escudo": {
    "en": "Shield",
    "pt": "Escudo"
  },
  "ui.tooltip.fome": {
    "en": "Hunger",
    "pt": "Fome"
  },
  "ui.tooltip.habilidade_especial": {
    "en": "SPECIAL ABILITY",
    "pt": "HABILIDADE ESPECIAL"
  },
  "ui.tooltip.linha_visao": {
    "en": "Line of sight",
    "pt": "Linha de visão"
  },
  "ui.tooltip.linha_visao_val": {
    "en": "Required to shoot",
    "pt": "Obrigatória para disparar"
  },
  "ui.tooltip.mais_quadrado": {
    "en": "+{n} square",
    "pt": "+{n} quadrado"
  },
  "ui.tooltip.municao": {
    "en": "Ammunition",
    "pt": "Munição"
  },
  "ui.tooltip.n_por_rodada": {
    "en": "{n} per round",
    "pt": "{n} por rodada"
  },
  "ui.tooltip.nao_permitido": {
    "en": "Not allowed",
    "pt": "Não permitido"
  },
  "ui.tooltip.permitido": {
    "en": "Allowed",
    "pt": "Permitido"
  },
  "ui.tooltip.pode_usar": {
    "en": "CAN USE",
    "pt": "PODE USAR"
  },
  "ui.tooltip.preco": {
    "en": "PRICE",
    "pt": "PREÇO"
  },
  "ui.tooltip.principal": {
    "en": "Main",
    "pt": "Principal"
  },
  "ui.tooltip.projeteis": {
    "en": "{n} projectiles",
    "pt": "{n} projéteis"
  },
  "ui.tooltip.quad_diagonais": {
    "en": "{n} sq. (diagonals included)",
    "pt": "{n} quad. (diagonais incluídas)"
  },
  "ui.tooltip.quadrados": {
    "en": "{n} squares",
    "pt": "{n} quadrados"
  },
  "ui.tooltip.quantidade": {
    "en": "Quantity",
    "pt": "Quantidade"
  },
  "ui.tooltip.reducao_dano": {
    "en": "Damage reduction",
    "pt": "Redução de dano"
  },
  "ui.tooltip.reducao_dano_val": {
    "en": "−{n} per attack/effect, no per-round cap",
    "pt": "−{n} por ataque/efeito, sem limite por rodada"
  },
  "ui.tooltip.reduz_atributo_em": {
    "en": "Reduces {atributo} by {valor}",
    "pt": "Reduz {atributo} em {valor}"
  },
  "ui.tooltip.requer_duas_maos": {
    "en": "Requires two hands",
    "pt": "Requer duas mãos"
  },
  "ui.tooltip.requer_flechas": {
    "en": "Requires arrows in the off-hand slot",
    "pt": "Requer flechas no slot secundário"
  },
  "ui.tooltip.resistencia": {
    "en": "Save",
    "pt": "Resistência"
  },
  "ui.tooltip.resistencia_val": {
    "en": "{save} DC {cd} — {anula}",
    "pt": "{save} CD {cd} — {anula}"
  },
  "ui.tooltip.restantes": {
    "en": "Remaining",
    "pt": "Restantes"
  },
  "ui.tooltip.risco": {
    "en": "Risk",
    "pt": "Risco"
  },
  "ui.tooltip.risco_val": {
    "en": "A 1 on the d20 = weapon destroyed",
    "pt": "Resultado 1 no d20 = arma destruída"
  },
  "ui.tooltip.risco_arremesso_desgaste": {
    "en": "A natural 1 damages the weapon by {n} durability levels",
    "pt": "Um 1 natural causa {n} níveis de dano à arma"
  },
  "ui.tooltip.vitalidade_arma": {
    "en": "Weapon vitality",
    "pt": "Vitalidade da arma"
  },
  "ui.tooltip.penalidade_desgaste": {
    "en": "Wear penalty",
    "pt": "Penalidade por desgaste"
  },
  "ui.tooltip.rodadas": {
    "en": "{n} rounds",
    "pt": "{n} rodadas"
  },
  "ui.tooltip.sede": {
    "en": "Thirst",
    "pt": "Sede"
  },
  "ui.tooltip.slots_extras": {
    "en": "Extra slots",
    "pt": "Slots extras"
  },
  "ui.tooltip.slots_extras_val": {
    "en": "+{n} inventory",
    "pt": "+{n} de inventário"
  },
  "ui.tooltip.slots_magia": {
    "en": "Spell slots",
    "pt": "Slots de magia"
  },
  "ui.tooltip.todos_herois": {
    "en": "All heroes",
    "pt": "Todos os heróis"
  },
  "ui.tooltip.uma_mao": {
    "en": "1 hand",
    "pt": "1 mão"
  },
  "ui.tooltip.uma_ou_duas": {
    "en": "One or two hands",
    "pt": "Uma ou duas mãos"
  },
  "ui.tooltip.unidades_slot": {
    "en": "{n} units per slot",
    "pt": "{n} unidades por slot"
  },
  "ui.tooltip.uso": {
    "en": "Use",
    "pt": "Uso"
  },
  "ui.tooltip.visao": {
    "en": "Vision",
    "pt": "Visão"
  },
  "ui.voo.queda_petrificado": {
    "en": "🗿 Petrified: a body of stone, fall damage ×{mult}",
    "pt": "🗿 Petrificado: corpo de pedra, dano da queda ×{mult}"
  },
  "ui.previsao.chance": {
    "en": "{pct}% to hit",
    "pt": "{pct}% de acerto"
  },
  "ui.previsao.critico": {
    "en": "Critical on {min}–20",
    "pt": "Crítico com {min}–20"
  },
  "ui.previsao.dano": {
    "en": "~{media} damage ({expr})",
    "pt": "~{media} de dano ({expr})"
  },
  "ui.previsao.vantagem": {
    "en": "advantage",
    "pt": "vantagem"
  },
  "ui.previsao.desvantagem": {
    "en": "disadvantage",
    "pt": "desvantagem"
  },
  "ui.previsao.calculando": {
    "en": "calculating chance…",
    "pt": "calculando chance…"
  },
  "ui.previsao.dica": {
    "en": "before the target's resistances and weaknesses",
    "pt": "antes das resistências e fraquezas do alvo"
  },
  "ui.resumo.titulo": {
    "en": "Mission summary",
    "pt": "Resumo da missão"
  },
  "ui.resumo.vitoria": {
    "en": "Mission complete",
    "pt": "Missão cumprida"
  },
  "ui.resumo.derrota": {
    "en": "The party has fallen",
    "pt": "O grupo caiu"
  },
  "ui.resumo.fechar": {
    "en": "Close",
    "pt": "Fechar"
  },
  "ui.resumo.sem_destaque": {
    "en": "no highlight",
    "pt": "sem destaque"
  },
  "ui.resumo.stat.xp": {
    "en": "XP",
    "pt": "XP"
  },
  "ui.resumo.stat.ouro": {
    "en": "gold",
    "pt": "ouro"
  },
  "ui.resumo.stat.itens": {
    "en": "items",
    "pt": "itens"
  },
  "ui.resumo.stat.dano": {
    "en": "damage",
    "pt": "de dano"
  },
  "ui.resumo.stat.maior_golpe": {
    "en": "biggest hit",
    "pt": "no maior golpe"
  },
  "ui.resumo.stat.abates": {
    "en": "kills",
    "pt": "abates"
  },
  "ui.resumo.stat.cura": {
    "en": "HP healed",
    "pt": "PV curados"
  },
  "ui.resumo.pessoal": {
    "en": "Personal best: {marca}",
    "pt": "Marca pessoal: {marca}"
  },
  "ui.resumo.marca.maior_golpe": {
    "en": "biggest hit",
    "pt": "maior golpe"
  },
  "ui.resumo.marca.dano": {
    "en": "damage",
    "pt": "dano"
  },
  "ui.resumo.marca.abates": {
    "en": "kills",
    "pt": "abates"
  },
  "ui.resumo.marca.cura": {
    "en": "healing",
    "pt": "cura"
  },
  "ui.resumo.marca.itens": {
    "en": "items",
    "pt": "itens"
  },
  "ui.resumo.titulo_heroi.maior_golpe": {
    "en": "Biggest hit",
    "pt": "Maior golpe"
  },
  "ui.resumo.titulo_heroi.dano": {
    "en": "Most damage",
    "pt": "Mais dano"
  },
  "ui.resumo.titulo_heroi.abates": {
    "en": "Most kills",
    "pt": "Mais abates"
  },
  "ui.resumo.titulo_heroi.cura": {
    "en": "Top healer",
    "pt": "Quem mais curou"
  },
  "ui.resumo.titulo_heroi.itens": {
    "en": "Most items",
    "pt": "Mais itens"
  },
  "ui.conta.ca": {
    "en": "AC",
    "pt": "CA"
  },
  "ui.conta.contra_ca": {
    "en": "vs AC {ca}",
    "pt": "contra CA {ca}"
  },
  "ui.conta.previa": {
    "en": "🎲 d20 {mod} vs AC {ca}",
    "pt": "🎲 d20 {mod} contra CA {ca}"
  },
  "ui.conta.base": {
    "en": "base",
    "pt": "base"
  },
  "ui.conta.habilidade": {
    "en": "ability",
    "pt": "habilidade"
  },
  "ui.conta.extra": {
    "en": "aim/ammo",
    "pt": "mira/munição"
  },
  "ui.conta.fome_sede": {
    "en": "hunger/thirst",
    "pt": "fome/sede"
  },
  "ui.conta.preso": {
    "en": "grappled",
    "pt": "preso"
  },
  "ui.conta.grito_vanguarda": {
    "en": "Vanguard Cry",
    "pt": "Grito de Vanguarda"
  },
  "ui.conta.cancao": {
    "en": "Song",
    "pt": "Canção"
  },
  "ui.conta.guerreiro_luz": {
    "en": "Warrior of Light",
    "pt": "Guerreiro da Luz"
  },
  "ui.conta.condicoes": {
    "en": "conditions",
    "pt": "condições"
  },
  "ui.conta.magia": {
    "en": "magic",
    "pt": "magia"
  },
  "ui.conta.mira_falcao": {
    "en": "Falcon's Aim",
    "pt": "Mira do Falcão"
  },
  "ui.conta.arma": {
    "en": "weapon",
    "pt": "arma"
  },
  "ui.conta.cercado": {
    "en": "surrounded",
    "pt": "cercado"
  },
  "ui.conta.lenda": {
    "en": "legend",
    "pt": "lenda"
  },
  "ui.conta.corrosao": {
    "en": "corrosion",
    "pt": "corrosão"
  },
  "ui.conta.maldicao": {
    "en": "curse",
    "pt": "maldição"
  },
  "ui.conta.aura_profana": {
    "en": "Unholy Aura",
    "pt": "Aura Profana"
  },
  "ui.conta.oculto": {
    "en": "hidden target",
    "pt": "alvo oculto"
  },
  "ui.conta.desafinado": {
    "en": "out of tune",
    "pt": "desafinado"
  },
  "ui.conta.presenca_aterradora": {
    "en": "Frightful Presence",
    "pt": "Presença Aterradora"
  },
  "ui.conta.duas_cabecas": {
    "en": "two heads",
    "pt": "duas cabeças"
  },
  "ui.conta.costas": {
    "en": "back",
    "pt": "costas"
  },
  "ui.conta.flanco": {
    "en": "flank",
    "pt": "flanco"
  },
  "ui.conta.altura": {
    "en": "height",
    "pt": "altura"
  },
  "ui.conta.teto_posicao": {
    "en": "position cap",
    "pt": "teto da posição"
  },
  "ui.conta.flash": {
    "en": "Flash Bomb",
    "pt": "Bomba de Flash"
  },
  "ui.conta.outros": {
    "en": "other",
    "pt": "outros"
  },
  "ui.conta.furia_ciclope": {
    "en": "fury",
    "pt": "fúria"
  },
  "ui.conta.camuflagem": {
    "en": "camouflage",
    "pt": "camuflagem"
  },
  "ui.conta.cacador_trevas": {
    "en": "darkness",
    "pt": "escuridão"
  },
  "ui.conta.pressao": {
    "en": "Relentless Pressure",
    "pt": "Pressão Constante"
  },
  "ui.conta.furia_cega": {
    "en": "Blind Fury",
    "pt": "Fúria Cega"
  },
  "ui.conta.lento": {
    "en": "slow",
    "pt": "lento"
  },
  "ui.conta.veneno": {
    "en": "poison",
    "pt": "veneno"
  },
  "ui.conta.ponto_vulneravel": {
    "en": "weak spot",
    "pt": "ponto vulnerável"
  },
  "ui.conta.escudo_flanco": {
    "en": "shield (flank)",
    "pt": "escudo (flanco)"
  },
  "ui.conta.escudo_costas": {
    "en": "shield (back)",
    "pt": "escudo (costas)"
  },
  "ui.conta.cobertura": {
    "en": "cover",
    "pt": "cobertura"
  },
  "ui.bau.recolher_loot": {
    "en": "Pick up the loot",
    "pt": "Recolher o loot"
  },
  "ui.sombra.titulo": {
    "en": "🌑 Sight blocked",
    "pt": "🌑 Visão bloqueada"
  },
  "ui.sombra.por_objeto": {
    "en": "{objeto} blocks your view of this area.",
    "pt": "{objeto} tapa a visão desta área."
  },
  "ui.sombra.sem_objeto": {
    "en": "An object blocks your view of this area.",
    "pt": "Um objeto tapa a visão desta área."
  },
  "ui.sombra.dica": {
    "en": "Move around it to see what is here.",
    "pt": "Contorne o objeto para ver o que há aqui."
  },
  "ui.sombra.entulho": {
    "en": "The rubble",
    "pt": "O entulho"
  },
  "ui.tabuleiro.cobertura_baixa": {
    "en": "🛡️ Half cover: +{bonus} AC (low object in the way)",
    "pt": "🛡️ Meia cobertura: +{bonus} de CA (objeto baixo no caminho)"
  },
  "ui.magia.6o_circulo": {
    "en": "6th Circle",
    "pt": "6º círculo"
  },
  "ui.magia.7o_circulo": {
    "en": "7th Circle",
    "pt": "7º círculo"
  },
  "ui.magia.8o_circulo": {
    "en": "8th Circle",
    "pt": "8º círculo"
  },
  "ui.magia.9o_circulo": {
    "en": "9th Circle",
    "pt": "9º círculo"
  },
  "ui.magia.escolha_n_do_circulo": {
    "en": "Choose {n} spells of the {circulo} circle (one at a time)",
    "pt": "Escolha {n} magias do {circulo} círculo (uma por vez)"
  },
  "ui.heroteste.titulo": {
    "en": "Configure test hero",
    "pt": "Configurar herói de teste"
  },
  "ui.heroteste.nivel": {
    "en": "Level",
    "pt": "Nível"
  },
  "ui.heroteste.espacos": {
    "en": "Slots: {lista}",
    "pt": "Espaços: {lista}"
  },
  "ui.heroteste.sem_espacos": {
    "en": "No spell slots",
    "pt": "Sem espaços de magia"
  },
  "ui.heroteste.equipamento": {
    "en": "Equipment (empty slots stay without an item)",
    "pt": "Equipamento (espaços vazios permanecem sem item)"
  },
  "ui.heroteste.vazio": {
    "en": "Empty",
    "pt": "Vazio"
  },
  "ui.heroteste.slot.weapon": {
    "en": "Main weapon",
    "pt": "Arma principal"
  },
  "ui.heroteste.slot.off_hand": {
    "en": "Off hand",
    "pt": "Mão secundária"
  },
  "ui.heroteste.slot.armor": {
    "en": "Armor",
    "pt": "Armadura"
  },
  "ui.heroteste.slot.head": {
    "en": "Head",
    "pt": "Cabeça"
  },
  "ui.heroteste.slot.boots": {
    "en": "Boots",
    "pt": "Botas"
  },
  "ui.heroteste.slot.ring1": {
    "en": "Ring 1",
    "pt": "Anel 1"
  },
  "ui.heroteste.slot.ring2": {
    "en": "Ring 2",
    "pt": "Anel 2"
  },
  "ui.heroteste.slot.item1": {
    "en": "Item 1",
    "pt": "Item 1"
  },
  "ui.heroteste.slot.item2": {
    "en": "Item 2",
    "pt": "Item 2"
  },
  "ui.heroteste.magias": {
    "en": "Spells",
    "pt": "Magias"
  },
  "ui.heroteste.todas_magias": {
    "en": "All spells available at this level",
    "pt": "Todas as magias disponíveis para este nível"
  },
  "ui.heroteste.todas_magias_dica": {
    "en": "The character gets every implemented spell of the class it can already cast at this level.",
    "pt": "O personagem recebe todas as magias implementadas da classe que já pode lançar neste nível."
  },
  "ui.heroteste.sem_escolha_magia": {
    "en": "This level grants no new spell choices.",
    "pt": "Este nível não libera novas escolhas de magia."
  },
  "ui.heroteste.circulo_escolha": {
    "en": "{circulo} circle — choose {n}",
    "pt": "{circulo} círculo — escolha {n}"
  },
  "ui.heroteste.selecionadas": {
    "en": "Selected: {n}/{max}",
    "pt": "Selecionadas: {n}/{max}"
  },
  "ui.heroteste.evolucoes": {
    "en": "Guild upgrades (one selector per ability)",
    "pt": "Evoluções da guilda (um seletor por habilidade)"
  },
  "ui.heroteste.sem_evolucao": {
    "en": "No upgrade",
    "pt": "Sem evolução"
  },
  "ui.heroteste.nivel_n": {
    "en": "(level {n})",
    "pt": "(nível {n})"
  },
  "ui.heroteste.sem_evolucoes": {
    "en": "No upgrades available.",
    "pt": "Nenhuma evolução disponível."
  },
  "ui.heroteste.cancelar": {
    "en": "Cancel",
    "pt": "Cancelar"
  },
  "ui.heroteste.confirmar": {
    "en": "Confirm and choose position",
    "pt": "Confirmar e escolher posição"
  },
  "ui.armadilha.chao_illusorio.queda": {
    "en": "The illusory floor collapses beneath you. You fall {altura} levels and take {dano} damage.",
    "pt": "O chão ilusório cede sob seus pés. Você cai {altura} níveis e sofre {dano} de dano."
  },
  "ui.armadilha.chao_illusorio.piso": {
    "en": "You land on terrain level {nivel}.",
    "pt": "Você cai no piso de nível {nivel}."
  },
  "ui.menu.visao_compartilhada": {
    "en": "👁️ Shared vision",
    "pt": "👁️ Visão compartilhada"
  },
  "ui.menu.visao_compartilhada_dica": {
    "en": "Also shows what the other heroes in the party are seeing.",
    "pt": "Mostra também o que os outros heróis do grupo estão vendo."
  },
  "ui.menu.intencao": {
    "en": "Monster intent",
    "pt": "Intenção dos monstros"
  },
  "ui.menu.intencao.off": {
    "en": "Off",
    "pt": "Desligada"
  },
  "ui.menu.intencao.grupo": {
    "en": "Threats to my party",
    "pt": "Ameaças ao meu grupo"
  },
  "ui.menu.intencao.todas": {
    "en": "All",
    "pt": "Todas"
  },
  "ui.menu.estilo": {
    "en": "Visual style",
    "pt": "Estilo visual"
  },
  "ui.menu.estilo.original": {
    "en": "Original",
    "pt": "Original"
  },
  "ui.menu.estilo.plastico": {
    "en": "Plastic board game",
    "pt": "Tabuleiro de plástico"
  },
  "ui.menu.estilo_dica": {
    "en": "Cardboard floors, plastic walls and decorations. Reloads the page.",
    "pt": "Chão de papelão, paredes e decorações de plástico. Recarrega a página."
  },
  "ui.menu.intencao_dica": {
    "en": "Shows arrows for who each monster would attack right now. Press T to cycle.",
    "pt": "Mostra setas de quem cada monstro atacaria agora. Tecla T alterna."
  },
  "ui.ajuda.intencao": {
    "en": "<b>Monster intent:</b> on your turn, colored arrows show who each monster would attack on its next turn (red = melee, orange = ranged, purple = special ability; dashed = likely). Press <b>T</b> to cycle: off, threats to my party, all.",
    "pt": "<b>Intenção dos monstros:</b> na sua vez, setas coloridas mostram quem cada monstro atacaria no próximo turno dele (vermelha = corpo a corpo, laranja = à distância, roxa = habilidade especial; tracejada = provável). Tecla <b>T</b> alterna: desligada, ameaças ao grupo, todas."
  },
  "ui.reacao.casa.piche": {
    "en": "Pitch: flammable, +1 movement",
    "pt": "Piche: inflamável, +1 de movimento"
  },
  "ui.reacao.casa.piche_chamas": {
    "en": "Burning pitch: fire damage to whoever stands or enters here",
    "pt": "Piche em chamas: causa dano de fogo a quem estiver ou entrar aqui"
  },
  "ui.reacao.casa.agua": {
    "en": "Water: conducts electricity and freezes from cold; halves fire damage and prevents burning",
    "pt": "Água: conduz eletricidade e congela com o frio; metade do dano de fogo e não pega fogo"
  },
  "ui.reacao.casa.pantano": {
    "en": "Swamp: prevents burning",
    "pt": "Pântano: não pega fogo"
  },
  "ui.reacao.casa.crosta": {
    "en": "Solidified lava: reverts in {n} round(s)",
    "pt": "Lava solidificada: volta em {n} rodada(s)"
  },
  "ui.intencao.tooltip.corpo": {
    "en": "⚔️ Will attack {alvo}",
    "pt": "⚔️ Vai atacar {alvo}"
  },
  "ui.intencao.tooltip.distancia": {
    "en": "🏹 Will shoot {alvo}",
    "pt": "🏹 Vai atirar em {alvo}"
  },
  "ui.intencao.tooltip.ameaca": {
    "en": "✨ Threatens {alvo}",
    "pt": "✨ Ameaça {alvo}"
  },
  "ui.intencao.provavel": {
    "en": "likely",
    "pt": "provável"
  },
  "ui.intencao.um_aliado": {
    "en": "an ally",
    "pt": "um aliado"
  },
  "ui.intencao.modo_toast": {
    "en": "Monster intent: {modo}",
    "pt": "Intenção dos monstros: {modo}"
  },
  "ui.menu.visao_so_host": {
    "en": "Only the host can change this.",
    "pt": "Só o anfitrião pode alterar isto."
  },
  "ui.menu.visao_permitida": {
    "en": "Shared vision: allowed",
    "pt": "Visão compartilhada: permitida"
  },
  "ui.menu.visao_bloqueada": {
    "en": "Shared vision: blocked",
    "pt": "Visão compartilhada: bloqueada"
  },
  "ui.menu.visao_nota_partida": {
    "en": "Applies during a game.",
    "pt": "Vale durante uma partida."
  },
  "ui.menu.visao_nota_desativada": {
    "en": "The host turned off shared vision for this game.",
    "pt": "O anfitrião desativou a visão compartilhada nesta partida."
  },
  "ui.menu.visao_nota_host": {
    "en": "As the host, you decide whether players may use it.",
    "pt": "Como anfitrião, você decide se os jogadores podem usá-la."
  },
  "ui.menu.visao_nota_outro": {
    "en": "The host allowed it; turn it on if you want.",
    "pt": "O anfitrião permitiu; ligue se quiser."
  },
  "ui.menu.atravessar_ligado": {
    "en": "🚶 Pass through allies: on",
    "pt": "🚶 Atravessar aliados: ligado"
  },
  "ui.menu.atravessar_desligado": {
    "en": "🚶 Pass through allies: off",
    "pt": "🚶 Atravessar aliados: desligado"
  },
  "ui.menu.atravessar_dica": {
    "en": "Paths may cross the squares of heroes, servants and the freed prisoner, but never end on them.",
    "pt": "Os caminhos podem cruzar as casas de heróis, servos e do prisioneiro liberto, mas nunca terminar nelas."
  },
  "ui.menu.atravessar_so_host": {
    "en": "Only the host can change this.",
    "pt": "Só o anfitrião pode alterar isto."
  },
  "ui.menu.atravessar_nota_host": {
    "en": "As the host, you decide this rule for the whole party.",
    "pt": "Como anfitrião, você decide esta regra para o grupo todo."
  },
  "ui.menu.atravessar_nota_outro": {
    "en": "Rule chosen by the host.",
    "pt": "Regra escolhida pelo anfitrião."
  },
  "ui.menu.ritmo_titulo": {
    "en": "⏱️ Enemy turn speed",
    "pt": "⏱️ Velocidade do turno dos inimigos"
  },
  "ui.menu.ritmo_atual": {
    "en": "Current (no pauses)",
    "pt": "Atual (sem pausas)"
  },
  "ui.menu.ritmo_lento": {
    "en": "Slow (about 3 s per attack)",
    "pt": "Lento (cerca de 3 s por ataque)"
  },
  "ui.menu.ritmo_muito_lento": {
    "en": "Very slow (about 6 s per attack)",
    "pt": "Muito lento (cerca de 6 s por ataque)"
  },
  "ui.menu.ritmo_passo": {
    "en": "Step by step (click to continue)",
    "pt": "Passo a passo (clique para continuar)"
  },
  "ui.menu.ritmo_auto_off": {
    "en": "Wait for my click",
    "pt": "Esperar o meu clique"
  },
  "ui.menu.ritmo_auto_n": {
    "en": "Continue by itself after {n} s",
    "pt": "Continuar sozinho após {n} s"
  },
  "ui.menu.ritmo_so_host": {
    "en": "Only the host can change this.",
    "pt": "Só o anfitrião pode alterar isto."
  },
  "ui.menu.ritmo_nota_host": {
    "en": "After each enemy that attacks, a summary appears at the top of the screen.",
    "pt": "Depois de cada inimigo que ataca, um resumo aparece no alto da tela."
  },
  "ui.menu.ritmo_nota_outro": {
    "en": "Speed chosen by the host.",
    "pt": "Velocidade escolhida pelo anfitrião."
  },
  "ui.turno_inimigo.atacou": {
    "en": "{atacante} → {alvo}",
    "pt": "{atacante} → {alvo}"
  },
  "ui.turno_inimigo.atacou_generico": {
    "en": "An enemy attacked {alvo}",
    "pt": "Um inimigo atacou {alvo}"
  },
  "ui.turno_inimigo.acertou": {
    "en": "hit ({total})",
    "pt": "acertou ({total})"
  },
  "ui.turno_inimigo.acertou_critico": {
    "en": "critical hit ({total})",
    "pt": "acerto crítico ({total})"
  },
  "ui.turno_inimigo.errou": {
    "en": "missed ({total})",
    "pt": "errou ({total})"
  },
  "ui.turno_inimigo.dano": {
    "en": "{n} damage",
    "pt": "{n} de dano"
  },
  "ui.turno_inimigo.dano_tipo": {
    "en": "{n} {tipo} damage",
    "pt": "{n} de dano {tipo}"
  },
  "ui.turno_inimigo.sem_dano": {
    "en": "no damage",
    "pt": "sem dano"
  },
  "ui.turno_inimigo.tipo_cortante": {
    "en": "slashing",
    "pt": "cortante"
  },
  "ui.turno_inimigo.tipo_perfurante": {
    "en": "piercing",
    "pt": "perfurante"
  },
  "ui.turno_inimigo.tipo_contundente": {
    "en": "bludgeoning",
    "pt": "contundente"
  },
  "ui.turno_inimigo.tipo_natural": {
    "en": "natural",
    "pt": "natural"
  },
  "ui.turno_inimigo.continuar": {
    "en": "Continue",
    "pt": "Continuar"
  },
  "ui.turno_inimigo.fecha_sozinho": {
    "en": "Closes by itself in {n} s",
    "pt": "Fecha sozinho em {n} s"
  },
  "ui.selecao.adicionar_ao_grupo": {
    "en": "➕ Add to party",
    "pt": "➕ Adicionar ao grupo"
  },
  "ui.selecao.remover_do_grupo": {
    "en": "➖ Remove from party",
    "pt": "➖ Remover do grupo"
  },
  "ui.selecao.grupo_minimo": {
    "en": "The party needs at least 1 hero.",
    "pt": "O grupo precisa de pelo menos 1 herói."
  },
  "ui.selecao.grupo_maximo": {
    "en": "A party has at most 6 heroes.",
    "pt": "O grupo tem no máximo 6 heróis."
  },
  "ui.selecao.grupo_dica": {
    "en": "Solo: pick from 1 to 6 heroes — you control them all.",
    "pt": "Solo: marque de 1 a 6 heróis — você controla todos."
  },
  "ui.hud.na_vez": {
    "en": "⚔️ their turn",
    "pt": "⚔️ na vez"
  },
  "ui.hud.clique_para_focar": {
    "en": "Click to control this hero",
    "pt": "Clique para controlar este herói"
  },
  "ui.hud.xp_cada_heroi": {
    "en": "✨ +{xp} XP to each of your {n} heroes",
    "pt": "✨ +{xp} XP para cada um dos {n} heróis"
  },
  "ui.hud.subiu_de_nivel": {
    "en": "⬆️ {nome} reached level {n}!",
    "pt": "⬆️ {nome} subiu para o nível {n}!"
  },
  "ui.hud.banner_vez": {
    "en": "Turn of",
    "pt": "Vez de"
  },
  "ui.hud.retrato_na_vez": {
    "en": "⚔️ their turn",
    "pt": "⚔️ na vez"
  },
  "ui.hud.retrato_fora_da_vez": {
    "en": "⏳ waiting — free actions only",
    "pt": "⏳ fora da vez — só ações livres"
  },
  "ui.menu.salvar_ponto": {
    "en": "💾 Save now",
    "pt": "💾 Salvar agora"
  },
  "ui.save.nome_ponto_prompt": {
    "en": "Name this save:",
    "pt": "Nome deste salvamento:"
  },
  "ui.save.ponto_salvo": {
    "en": "💾 Saved: {nome}",
    "pt": "💾 Salvo: {nome}"
  },
  "ui.save.entrar": {
    "en": "Join",
    "pt": "Entrar"
  },
  "ui.save.pontos": {
    "en": "Saves",
    "pt": "Salvamentos"
  },
  "ui.save.sem_pontos": {
    "en": "No saves yet in this chapter.",
    "pt": "Ainda não há salvamentos neste capítulo."
  },
  "ui.save.carregar": {
    "en": "Load",
    "pt": "Carregar"
  },
  "ui.save.carregar_confirm": {
    "en": "Load \"{nome}\"? The current state is kept as an automatic save.",
    "pt": "Carregar \"{nome}\"? O estado atual fica guardado como um salvamento automático."
  },
  "ui.save.apagar_ponto_confirm": {
    "en": "Delete the save \"{nome}\"?",
    "pt": "Apagar o salvamento \"{nome}\"?"
  },
  "ui.save.capitulo": {
    "en": "Chapter {n}",
    "pt": "Capítulo {n}"
  },
  "ui.save.capitulo_anterior": {
    "en": "Chapter {n} — {q} saves kept",
    "pt": "Capítulo {n} — {q} salvamentos guardados"
  },
  "ui.save.novo_capitulo": {
    "en": "New chapter",
    "pt": "Novo capítulo"
  },
  "ui.save.nome_capitulo_prompt": {
    "en": "Name of the new chapter:",
    "pt": "Nome do novo capítulo:"
  },
  "ui.save.anfitriao": {
    "en": "host: {nome}",
    "pt": "anfitrião: {nome}"
  },
  "ui.save.arquivar": {
    "en": "Archive",
    "pt": "Arquivar"
  },
  "ui.save.desarquivar": {
    "en": "Unarchive",
    "pt": "Desarquivar"
  },
  "ui.savegames.grupo_hospedo": {
    "en": "Games I host",
    "pt": "Que eu hospedo"
  },
  "ui.savegames.grupo_participo": {
    "en": "Games I'm in",
    "pt": "Que eu participo"
  },
  "ui.savegames.arquivados": {
    "en": "Archived ({n})",
    "pt": "Arquivados ({n})"
  },
  "ui.save.ponto.cidade": {
    "en": "Town · {local}",
    "pt": "Cidade · {local}"
  },
  "ui.save.ponto.cidade_com_masmorra": {
    "en": "Town · {local}",
    "pt": "Cidade · {local}"
  },
  "ui.save.ponto.entrada_masmorra": {
    "en": "Entering {local}",
    "pt": "Entrada · {local}"
  },
  "ui.save.ponto.rodada": {
    "en": "{local}, round {n}",
    "pt": "{local}, rodada {n}"
  },
  "ui.save.ponto.sair": {
    "en": "On leaving · {local}",
    "pt": "Ao sair · {local}"
  },
  "ui.save.ponto.antes_de_carregar": {
    "en": "Before loading",
    "pt": "Antes de carregar"
  },
  "ui.save.ponto.fim_capitulo": {
    "en": "End of chapter",
    "pt": "Fim do capítulo"
  },
  "ui.save.ponto.migrado": {
    "en": "Saved state",
    "pt": "Estado salvo"
  },
  "ui.save.ponto.antes_de_fundir": {
    "en": "Before merging the sequel",
    "pt": "Antes de juntar a continuação"
  },
  "ui.grimorio.selo": {
    "en": "GRIMOIRE",
    "pt": "GRIMÓRIO"
  },
  "ui.grimorio.selo_titulo": {
    "en": "Spell granted by the equipped grimoire",
    "pt": "Magia concedida pelo grimório equipado"
  },
  "ui.grimorio.magias_fixas": {
    "en": "Fixed spells: {nomes}.",
    "pt": "Magias fixas: {nomes}."
  },
  "ui.magia.sem_slot_circulo": {
    "en": "no slot of this circle",
    "pt": "sem slot deste círculo"
  },
  "ui.save.ponto.manual": {
    "en": "Save · {local}",
    "pt": "Salvamento · {local}"
  },
  "ui.cinematica.gilo.1": {
    "en": "Easy now, little ones... I just wanted to leave.",
    "pt": "Calma, bichinhos... eu só queria ir embora."
  },
  "ui.cinematica.gilo.2": {
    "en": "Ah, damn it! My coin!",
    "pt": "Ah, desgraça! A minha moeda!"
  },
  "ui.cinematica.gilo.3": {
    "en": "The caravan... already took the Eye...",
    "pt": "A caravana... já levou o Olho..."
  },
  "ui.cinematica.gilo.4": {
    "en": "...up the mountain.",
    "pt": "...serra acima."
  },
  "ui.cinematica.tec": {
    "en": "TWANG!",
    "pt": "TEC!"
  },
  "ui.cinematica.rever": {
    "en": "Watch again",
    "pt": "Rever"
  },
  "ui.ladino.escolha_arma_veneno": {"en":"Choose the weapon to poison","pt":"Escolha a arma para envenenar"},
  "ui.ladino.arma_principal": {"en":"Main hand","pt":"Mão principal"},
  "ui.ladino.mao_secundaria": {"en":"Off hand","pt":"Mão secundária"},
  "ui.ladino.envenenar_municao_arma_principal": {"en":"Poison main-hand ammunition","pt":"Envenenar munição da arma principal"},
  "ui.mestre.escolha_ataque_envenenar": {"en":"Choose the monster attack to poison","pt":"Escolha o ataque do monstro para envenenar"},
  "ui.mestre.aplicar_veneno_ataque": {"en":"Apply poison to this attack","pt":"Aplicar veneno neste ataque"},
  "ui.mestre.sem_ataque_elegivel_veneno": {"en":"No eligible attack is available for poison.","pt":"Não há ataque elegível disponível para receber veneno."},
  "ui.veneno.titulo": {"en":"☠️ POISON","pt":"☠️ ENVENENAR"},
  "ui.veneno.passo_veneno": {"en":"1. Poison","pt":"1. Veneno"},
  "ui.veneno.passo_alvo": {"en":"2. What to poison? One click applies it.","pt":"2. O que envenenar? Um clique aplica."},
  "ui.veneno.dica_dois": {"en":"You can combine up to 2 poisons on arrows and bolts.","pt":"Você pode combinar até 2 venenos em flechas e virotes."},
  "ui.veneno.custo_cidade": {"en":"Preparation in town: consumes the vial, no combat action cost","pt":"Preparo na cidade: consome o frasco, sem custo de ação de combate"},
  "ui.veneno.custo_frasco": {"en":"Cost: bonus action (the vial is used up)","pt":"Custo: ação bônus (o frasco é consumido)"},
  "ui.veneno.custo_rapido": {"en":"Quick Poison: free action, 💧1 thirst per vial","pt":"Veneno Rápido: ação livre, 💧1 de sede por frasco"},
  "ui.item.laminas_riposta_envenenadas.nome": {"en":"Poisoned Riposte Blades","pt":"Lâminas de Riposta Envenenadas"},
  "ui.veneno.laminas_um_veneno": {"en":"Apply one poison per stack of blades.","pt":"Aplique um veneno por pilha de lâminas."},
  "ui.veneno.laminas_rende": {"en":"Poisons up to {n} blades with one vial.","pt":"Envenena até {n} lâminas com um frasco."},
  "dado.riposta_lamina": {"en":"Riposte — Riposte Blade","pt":"Riposta — Lâmina de Riposta"},
  "ui.veneno.bonus_usado": {"en":"Bonus action already used this turn.","pt":"Ação bônus já usada neste turno."},
  "ui.veneno.arma_limpa": {"en":"no poison","pt":"sem veneno"},
  "ui.veneno.arma_com": {"en":"☠ {nomes} — {n} left","pt":"☠ {nomes} — {n} restantes"},
  "ui.veneno.rende_golpes": {"en":"→ applies {veneno}: {n} successful hits","pt":"→ aplica {veneno}: {n} golpes certeiros"},
  "ui.veneno.rende_disparos": {"en":"→ applies {veneno}: {n} shots","pt":"→ aplica {veneno}: {n} disparos"},
  "ui.veneno.nao_cabe": {"en":"Already carries a different poison (limit {n}).","pt":"Já tem outro veneno (limite {n})."},
  "ui.veneno.municao_rende": {"en":"→ poisons {n} of {total}","pt":"→ envenena {n} de {total}"},
  "ui.veneno.municao_parcial": {"en":"one vial covers {max} at most","pt":"um frasco cobre no máximo {max}"},
  "ui.veneno.legado": {"en":"Finish the old poison charges on this weapon first.","pt":"Termine antes as cargas de veneno antigas desta arma."},
  "ui.veneno.sem_alvo": {"en":"No compatible weapon or ammunition equipped.","pt":"Nenhuma arma ou munição compatível equipada."},
  "ui.veneno.hud_desc_livre": {"en":"Free action. Coats a weapon ({golpes} hits) or prepares up to {max} arrows/bolts.","pt":"Ação livre. Unta uma arma ({golpes} golpes) ou prepara até {max} flechas/virotes."},
  "ui.veneno.hud_clique": {"en":"Click to reinforce or swap the poison.","pt":"Clique para reforçar ou trocar o veneno."},
  "ui.veneno.hud_estado": {"en":"{rotulo}: {nomes} ×{n}","pt":"{rotulo}: {nomes} ×{n}"},
  "ui.veneno.hud_municao": {"en":"Poisoned ammo: {n}","pt":"Munição envenenada: {n}"},
  "ui.veneno.hud_sem_alvo": {"en":"Equip a weapon or carry compatible ammunition.","pt":"Equipe uma arma ou leve munição compatível."},
  "ui.veneno.arma_envenenada_f": {"en":"Poisoned {nome}","pt":"{nome} envenenada"},
  "ui.veneno.arma_envenenada_m": {"en":"Poisoned {nome}","pt":"{nome} envenenado"},
  "ui.veneno.municao_equipada": {"en":"equipped","pt":"equipada"},
  "ui.veneno.municao_bolsa": {"en":"bag #{n}","pt":"bolsa #{n}"},
  "ui.veneno.municao_completa": {"en":"→ poisons {n} (tops up with identical stacks)","pt":"→ envenena {n} (completa com pilhas iguais)"},
  "ui.ladino.cargas_veneno": {"en":"{n} poison charges","pt":"{n} cargas de veneno"},
  "ui.mestre.veneno_ativo": {"en":"Poison already applied","pt":"Veneno já aplicado"},
  "ui.montaria.escolha_desmontar": {"en":"Choose where to dismount","pt":"Escolha onde desmontar"},
  "ui.montaria.dir.norte": {"en":"North","pt":"Norte"},
  "ui.montaria.dir.leste": {"en":"East","pt":"Leste"},
  "ui.montaria.dir.sul": {"en":"South","pt":"Sul"},
  "ui.montaria.dir.oeste": {"en":"West","pt":"Oeste"},
  "ui.montaria.disparada": {"en":"Dash","pt":"Disparada"},
  "ui.montaria.disparada_recarga": {"en":"Cooldown: {n} round(s)","pt":"Recarga: {n} rodada(s)"},
  "ui.montaria.disparada_desc": {"en":"Doubles the horse's movement this turn.","pt":"Dobra o movimento do cavalo neste turno."},
  "ui.montaria.desmontar": {"en":"Dismount","pt":"Desmontar"},
  "ui.montaria.desmontar_desc": {"en":"Choose an adjacent orthogonal tile.","pt":"Escolha uma casa ortogonal adjacente."},
  "ui.montaria.montar": {"en":"Mount {nome}","pt":"Montar {nome}"},
  "ui.montaria.montar_desc": {"en":"Uses 8 movement · bonus action.","pt":"Usa movimento 8 · ação bônus."},
  "ui.montaria.cavalo": {"en":"Saddle Horse","pt":"Cavalo de Sela"},
  "ui.relampago_mao.nome": {"en":"Line Discharge","pt":"Descarga em Linha"},
  "ui.relampago_mao.desc": {"en":"Line up to 4 squares: creatures in the path, allies included, take 3d6 lightning (Reflex DC 13 halves). The final target also takes a normal attack. Cooldown: 10 rounds.","pt":"Linha de até 4 casas: criaturas na trajetória, inclusive aliados, sofrem 3d6 de eletricidade (Reflexos CD 13 reduz à metade). O alvo final também recebe um ataque normal. Recarga: 10 rodadas."},
  "ui.relampago_mao.cancelada": {"en":"Discharge cancelled.","pt":"Descarga cancelada."},
  "ui.relampago_mao.escolha_alvo": {"en":"Choose a highlighted enemy in the line of reach.","pt":"Escolha um inimigo destacado na linha de alcance."},
  "ui.gamepad.cursor_fechado": {"en":"🖱 Interface cursor closed.","pt":"🖱 Cursor de interface fechado."},
  "ui.armadilha.suspeita": {
    "en": "Suspicious trap",
    "pt": "Armadilha suspeita"
  },
  "ui.inv.grupo_bolsos": {
    "en": "Pockets: potions, throwables and poisons",
    "pt": "Bolsos: poções, arremessáveis e venenos"
  },
  "ui.inv.grupo_aljava": {
    "en": "Quiver: arrows and bolts",
    "pt": "Aljava: flechas e virotes"
  },
  "ui.veneno.titulo_confirmar": {"en":"☠️ CONFIRM POISON","pt":"☠️ CONFIRMAR ENVENENAMENTO"},
  "ui.veneno.arrastar_ja_envenenada": {"en":"This is already poisoned.","pt":"Isto já está envenenado."},
  "ui.veneno.arrastar_sem_arma": {"en":"No compatible bow or crossbow is equipped for this ammunition.","pt":"Nenhum arco ou besta compatível está equipado para esta munição."},
  "ui.veneno.arrastar_arma_distancia": {"en":"Ranged weapons are poisoned through their ammunition: drop the vial on the arrows or bolts.","pt":"Armas de distância recebem veneno pela munição: solte o frasco sobre as flechas ou virotes."},
  "ui.veneno.arrastar_aljava": {"en":"Ammunition inside a quiver cannot be poisoned. Move it to the bag or the shield hand first.","pt":"A munição dentro da aljava não pode ser envenenada. Mova-a para a bolsa ou a mão do escudo antes."},
  "ui.loja.aba.elmos": {"en":"🪖 Helmets","pt":"🪖 Elmos"},
  "ui.loja.aba.aneis": {"en":"💍 Rings","pt":"💍 Anéis"},
  "ui.loja.aba.botas": {"en":"🥾 Boots","pt":"🥾 Botas"},
  "ui.loja.aba.talismas_amuletos": {"en":"🧿 Talismans & Amulets","pt":"🧿 Talismãs e amuletos"},
  "ui.loja.aba.mochila_carga": {"en":"🎒 Packs & Cargo","pt":"🎒 Mochila e carga"},
  "ui.loja.aba.grimorios": {"en":"📚 Spellbooks","pt":"📚 Livros de Magia"},
  "ui.loja.aba.varinhas": {"en":"🪄 Wands","pt":"🪄 Varinhas"},
  "ui.loja.aba.outros_equipamentos": {"en":"⚔️ Other Equipment","pt":"⚔️ Outros equipamentos"},
  "ui.loja.so_na_taverna": {"en":"Counter meal: eaten on the spot, only at the tavern (can't be carried).","pt":"Refeição de balcão: consumida na hora, só na taverna (não vai para a bolsa)."},
  "ui.loja.aba_vazia": {"en":"Nothing in this category is for sale here.","pt":"Nada desta categoria está à venda aqui."},
  "ui.menuacoes.habilidades": {"en":"Abilities","pt":"Habilidades"},
  "ui.servos.titulo": {"en":"Servants","pt":"Servos"},
  "ui.servos.subir": {"en":"Fly higher","pt":"Subir"},
  "ui.servos.descer": {"en":"Fly lower","pt":"Descer"},
  "ui.servos.dispensar": {"en":"Dismiss","pt":"Dispensar"},
  "ui.servos.dispensar_pergunta": {"en":"Dismiss {nome}?","pt":"Dispensar {nome}?"},
  "ui.servos.dispensar_aviso": {"en":"It turns to dust and does not return. Nothing is refunded. It no longer counts toward the 🍖 and 💧 upkeep each round.","pt":"Ele vira pó e não volta. Nada é devolvido. Deixa de contar no custo de 🍖 e 💧 a cada rodada."},
  "ui.servos.dispensar_slots": {"en":"Frees {n} control slot(s).","pt":"Libera {n} slot(s) de controle."},
  "ui.servos.ca": {"en":"AC","pt":"CA"},
  "ui.servos.mov": {"en":"Mov.","pt":"Mov."},
  "ui.servos.acao_livre": {"en":"Attack available","pt":"Ataque disponível"},
  "ui.servos.acao_usada": {"en":"Already attacked","pt":"Já atacou"},
  "ui.servos.so_move": {"en":"Only moves","pt":"Só se move"},
  "ui.servos.na_vez": {"en":"Acting now","pt":"Na vez"},
  "ui.menuacoes.itens": {"en":"Items","pt":"Itens"},
  "ui.menuacoes.itens_dica": {"en":"Open the inventory (I)","pt":"Abre o inventário (I)"},
  "ui.menuacoes.magias_ativas": {"pt": "Magias ativas", "en": "Active spells"},
  "ui.menuacoes.magias": {"en":"Spells","pt":"Magias"},
  "ui.menuacoes.encerrar": {"en":"End turn","pt":"Encerrar turno"},
  "ui.menuacoes.sem_habilidades": {"en":"No abilities to use right now.","pt":"Nenhuma habilidade para usar agora."},
  "ui.menuacoes.em_recarga": {"en":"Recharging: {n} round(s)","pt":"Em recarga: {n} rodada(s)"},
  "ui.menuacoes.indisponivel": {"en":"Unavailable right now (action, resource or condition).","pt":"Indisponível agora (ação, recurso ou condição)."},
  "ui.menuacoes.status_indisponivel": {"en":"Unavailable right now.","pt":"Indisponível agora."},
  "ui.menuacoes.vez_de": {"en":"Turn:","pt":"Vez de"},
  "ui.status.card.titulo": {"en":"Conditions","pt":"Condições"},
  "ui.status.card.medo": {"en":"Frightened","pt":"Amedrontado"},
  "ui.status.card.lento": {"en":"Slowed","pt":"Lento"},
  "ui.status.card.rodadas": {"en":"{n} round(s) left","pt":"{n} rodada(s) restantes"},
  "ui.status.exploracao": {"en":"Exploration","pt":"Exploração"},
  "ui.status.detalhe_percepcao": {"en":"base {base} · gear {equip} · penalties {pen}","pt":"base {base} · equipamento {equip} · penalidades {pen}"},
  "ui.hud.heroi_morto": {"en":"Fallen hero","pt":"Herói morto"},
  "ui.direcao.dica_rodape": {"en":"Turn with arrows/WASD or the mouse wheel; on touch screens, tap a direction · end turn again (or Enter) to confirm · Esc cancels. Red = behind +2, yellow = flank +1.","pt":"Gire com as setas/WASD ou a roda do mouse; na tela touch, toque numa direção · encerre o turno de novo (ou Enter) para confirmar · Esc cancela. Vermelho = costas +2, amarelo = flanco +1."},
  "ui.direcao.dica_costas": {"en":"🗡️ From behind +{bonus}","pt":"🗡️ Pelas costas +{bonus}"},
  "ui.direcao.dica_flanco": {"en":"↔️ Flank +{bonus}","pt":"↔️ Flanco +{bonus}"},
  "ui.direcao.dica_altura": {"en":"⛰️ High ground +{bonus}","pt":"⛰️ Altura +{bonus}"},
  "ui.ajuda.direcao": {"en":"<b>Facing:</b> when you end your turn in combat, choose where your hero looks (mouse wheel, arrows/WASD, controller D-pad; Enter or the confirm button). Attacks from the flank get +1 to hit, from behind +2, from above +1 per level (max +4 total); monsters follow the same rule. Rogues use Sneak Attack from behind (and from the flank with Sneak Attack II).","pt":"<b>Direção:</b> ao encerrar o turno em combate, escolha para onde o herói olha (roda do mouse, setas/WASD, direcional do controle; Enter ou o botão de confirmar). Ataques pelo flanco ganham +1 no acerto, pelas costas +2, de cima +1 por nível (máx. +4 no total); os monstros seguem a mesma regra. O Ladino usa Ataque Furtivo pelas costas (e pelo flanco com o Ataque Furtivo II)."},
  "ui.intencao.setor_costas": {"en":"from behind (+{bonus})","pt":"pelas costas (+{bonus})"},
  "ui.intencao.setor_flanco": {"en":"from the flank (+{bonus})","pt":"pelo flanco (+{bonus})"},
  "ui.menuacoes.desfazer": {"en":"Undo","pt":"Desfazer"},
  "ui.menuacoes.desfazer_dica": {"en":"Undo your last move (Ctrl+Z), only if nothing has changed since: no new fog, hits or actions.","pt":"Desfaz o último movimento (Ctrl+Z), só se nada mudou desde então: sem névoa nova, dano ou ações."},
  "ui.menuacoes.esperar": {"en":"Wait","pt":"Esperar"},
  "ui.menuacoes.esperar_dica": {"en":"Act after the others this round (X). Only at the start of your turn, once per round.","pt":"Age depois dos outros nesta rodada (X). Só no começo da vez, uma vez por rodada."},
  "ui.menuacoes.esperar_dica_fila": {"en":"Act after the others this round (X): you come back after {nomes}.","pt":"Age depois dos outros nesta rodada (X): você volta depois de {nomes}."},
  "ui.hud.volta_aqui": {"en":"comes back here if you wait","pt":"volta aqui se esperar"},
  "ui.ajuda.desfazer_esperar": {"en":"<b>Undo / Wait:</b> <b>Ctrl+Z</b> takes back your last move if nothing has changed since (new fog, a hit, an action or an opened door blocks it). <b>X</b> (or the ⏳ button) sends your turn to the end of the round, only before moving or acting, once per round.","pt":"<b>Desfazer / Esperar:</b> <b>Ctrl+Z</b> desfaz o último movimento se nada mudou desde então (névoa nova, dano, ação ou porta aberta bloqueiam). <b>X</b> (ou o botão ⏳) manda a sua vez para o fim da rodada, só antes de andar ou agir, uma vez por rodada."},
  "ui.hud.expandir_painel": {"en":"Expand turn panel","pt":"Expandir painel do turno"},
  "ui.mobile_help.abrir": {"en":"Touch controls help","pt":"Ajuda de gestos"},
  "ui.mobile_help.fechar": {"en":"Close touch controls help","pt":"Fechar ajuda de gestos"},
  "ui.mobile_help.titulo": {"en":"Playing on a phone","pt":"Como jogar no celular"},
  "ui.mobile_help.two_d_titulo": {"en":"2D board","pt":"Tabuleiro 2D"},
  "ui.mobile_help.two_d_texto": {"en":"Tap a square to select, move, attack or interact. Touch and hold a visible monster to inspect it. Drag with one finger to pan the board; pinch with two fingers to zoom.","pt":"Toque numa casa para selecionar, mover, atacar ou interagir. Toque e segure um monstro visível para inspecioná-lo. Arraste com um dedo para deslocar o tabuleiro; aproxime ou afaste dois dedos para ajustar o zoom."},
  "ui.mobile_help.three_d_titulo": {"en":"3D board","pt":"Tabuleiro 3D"},
  "ui.mobile_help.three_d_texto": {"en":"Tap to select or act. Touch and hold a visible monster to inspect it. Drag with one finger to orbit the camera; use two fingers to pan or pinch to zoom.","pt":"Toque para selecionar ou agir. Toque e segure um monstro visível para inspecioná-lo. Arraste com um dedo para girar a câmera; use dois dedos para deslocar a câmera ou aproxime e afaste-os para ajustar o zoom."},
  "ui.mobile_help.direcao_titulo": {"en":"Choose where your hero looks","pt":"Escolha para onde o herói olha"},
  "ui.mobile_help.direcao_texto": {"en":"When ending your turn in combat, use the on-screen compass to choose one of four directions, then confirm.","pt":"Ao encerrar o turno em combate, use a bússola na tela para escolher uma das quatro direções e confirme."},
  "ui.mobile_help.painel_texto": {"en":"The ☰ button expands or collapses the turn panel. Tap ? here to reopen this guide.","pt":"O botão ☰ expande ou recolhe o painel do turno. Toque em ? aqui para abrir esta ajuda novamente."},
  "ui.mobile_help.entendi": {"en":"Got it","pt":"Entendi"},
  "ui.mobile_ui.scale": {"en":"Interface size","pt":"Tamanho da interface"},
  "ui.mobile_ui.dica": {"en":"Changes interface text and rem-based sizing; the board zoom stays independent.","pt":"Ajusta textos e tamanhos da interface; o zoom do tabuleiro continua independente."},
  "ui.hud.recolher_painel": {"en":"Collapse turn panel","pt":"Recolher painel do turno"},
  "ui.direcao.norte": {"en":"North","pt":"Norte"},
  "ui.direcao.nordeste": {"en":"Northeast","pt":"Nordeste"},
  "ui.direcao.leste": {"en":"East","pt":"Leste"},
  "ui.direcao.sudeste": {"en":"Southeast","pt":"Sudeste"},
  "ui.direcao.sul": {"en":"South","pt":"Sul"},
  "ui.direcao.sudoeste": {"en":"Southwest","pt":"Sudoeste"},
  "ui.direcao.oeste": {"en":"West","pt":"Oeste"},
  "ui.direcao.noroeste": {"en":"Northwest","pt":"Noroeste"},
  "ui.direcao.confirmar": {"en":"Confirm facing","pt":"Confirmar direção"},
  "ui.direcao.cancelar": {"en":"Cancel direction","pt":"Cancelar"},
  "ui.menu.bussola": {"en":"Facing when ending turn","pt":"Direção ao encerrar o turno"},
  "ui.menu.bussola.combate": {"en":"Only in combat","pt":"Só em combate"},
  "ui.menu.bussola.sempre": {"en":"Always","pt":"Sempre"},
  "ui.menu.bussola.nunca": {"en":"Never","pt":"Nunca"},
  "ui.menu.avisos_cond": {"en":"Condition notices","pt":"Avisos de condições"},
  "ui.menu.avisos_cond.primeira": {"en":"Window only the first time","pt":"Janela só na 1ª vez"},
  "ui.menu.avisos_cond.sempre": {"en":"Always a window","pt":"Sempre janela"},
  "ui.menu.avisos_cond.curto": {"en":"Short notice only","pt":"Só aviso curto"},
  "ui.menu.avisos_cond_dica": {"en":"Silence, Grappled, Knocked Down, restraints, Frightful Presence and Bleeding: the full window explains the condition the first time; afterwards it becomes a short notice. Traps, damage and death always open the window.","pt":"Silêncio, Agarrado, Derrubado, prisões, Presença Aterradora e Sangramento: a janela completa explica a condição na 1ª vez; depois vira um aviso curto. Armadilhas, dano e morte sempre abrem a janela."},
  "ui.menu.bussola_dica": {"en":"When to ask which way your hero looks. Training lessons always ask when they need it.","pt":"Quando perguntar para onde o herói olha. Lições de treinamento sempre perguntam quando precisam."},
  "ui.gamepad.desfeito": {"en":"↶ Move undone","pt":"↶ Movimento desfeito"},
  "ui.gamepad.esperando": {"en":"⏳ Waiting","pt":"⏳ Esperando"},
  "ui.mira.atinge_inimigos": {"en":"🎯 Hits {n} enemy(ies)","pt":"🎯 Atinge {n} inimigo(s)"},
  "ui.mira.atinge_aliados": {"en":"⚠ Hits allies: {nomes}","pt":"⚠ Atinge aliados: {nomes}"},
  "ui.mira.beneficia_aliados": {"en":"✨ Helps {n} ally(ies)","pt":"✨ Beneficia {n} aliado(s)"},
  "ui.mira.dano_com_save": {"en":"{dano}, {save} halves","pt":"{dano}, {save} reduz à metade"},
  "ui.mira.confirma_aliado": {"en":"⚠ This will hit {nomes}. Click the same spot again to confirm.","pt":"⚠ Isso vai atingir {nomes}. Clique de novo no mesmo lugar para confirmar."},
  "ui.mestre.barra.acoes": {"en":"Actions","pt":"Ações"},
  "ui.mestre.barra.itens": {"en":"Items","pt":"Itens"},
  "ui.mestre.barra.magias": {"en":"Spells","pt":"Magias"},
  "ui.mestre.barra.altura": {"en":"Height","pt":"Altura"},
  "ui.mestre.barra.altura_teclas": {"en":"PageUp/PageDown or right-click + wheel","pt":"PageUp/PageDown ou botão direito + rodinha"},
  "ui.mestre.altura_no_chao": {"en":"Already on the ground","pt":"Já está no chão"},
  "ui.mestre.altura_no_teto": {"en":"Already at its maximum height","pt":"Já está na altura máxima"},
  "ui.mestre.altura_sem_movimento": {"en":"Not enough movement","pt":"Movimento insuficiente"},
  "ui.mestre.altura_imobilizado": {"en":"Held or immobilized: can't change height","pt":"Preso ou imobilizado: não muda de altura"},
  "ui.mestre.magia_sem_usos": {"en":"No uses left this combat","pt":"Sem usos neste combate"},
  "ui.mestre.magia_sem_espaco": {"en":"No spell slot left","pt":"Sem espaço de magia"},
  "ui.mestre.magia_sem_uso_manual": {"en":"No manual use","pt":"Sem uso manual"},
  "ui.mestre.barra.encerrar": {"en":"End","pt":"Encerrar"},
  "ui.mestre.barra.indisponiveis": {"en":"Unavailable ({n})","pt":"Indisponíveis ({n})"},
  "ui.mestre.barra.nada": {"en":"Nothing available now","pt":"Nada disponível agora"},
  "ui.mestre.barra.relogio": {"en":"Time left before the AI plays for you","pt":"Tempo restante antes de a IA jogar por você"},
  "ui.mestre.barra.ver_ficha": {"en":"Open monster sheet","pt":"Ver ficha do monstro"},
  "ui.mestre.barra.custo_principal": {"en":"action","pt":"ação"},
  "ui.mestre.barra.custo_bonus": {"en":"bonus","pt":"bônus"},
  "ui.mestre.barra.custo_livre": {"en":"free","pt":"livre"},
  "ui.mestre.barra.modo_manual": {"en":"Manual","pt":"Manual"},
  "ui.mestre.barra.modo_auto": {"en":"AI","pt":"IA"},
  "ui.mestre.barra.modo_semi": {"en":"Semi","pt":"Semi"},
  "ui.mestre.barra.ia": {"en":"AI","pt":"IA"},
  "ui.mestre.ia.joga_este": {"en":"The AI plays this turn","pt":"A IA joga este turno"},
  "ui.mestre.ia.joga_este_dica": {"en":"The AI decides and plays now; you do not have to touch the monster.","pt":"A IA decide e joga agora; você não precisa mexer no monstro."},
  "ui.mestre.ia.depois_auto": {"en":"Leave it to the AI from now on","pt":"Deixar com a IA daqui para frente"},
  "ui.mestre.ia.depois_auto_agora": {"en":"The AI plays this turn and the next ones","pt":"A IA joga este turno e os próximos"},
  "ui.mestre.ia.depois_auto_depois": {"en":"You finish this turn; the AI plays from the next one","pt":"Você termina este turno; a IA joga a partir do próximo"},
  "ui.mestre.ia.ja_agiu": {"en":"You already acted with this monster this turn","pt":"Você já agiu com este monstro neste turno"},
  "ui.bot.secao": {"en":"HEROES ON AI","pt":"HERÓIS EM IA"},
  "ui.bot.grupo_ia": {"en":"Whole party on AI","pt":"Grupo todo em IA"},
  "ui.bot.grupo_manual": {"en":"Whole party manual","pt":"Grupo todo manual"},
  "ui.bot.linha.heroi_vivo": {"en":"{nome}: {pv} HP","pt":"{nome}: {pv} PV"},
  "ui.bot.linha.heroi_caiu": {"en":"{nome}: fell","pt":"{nome}: caiu"},
  "ui.mesa.andando": {"en":"The table is playing by itself...","pt":"A mesa está andando sozinha..."},
  "ui.mesa.parar": {"en":"Stop the table","pt":"Parar a mesa"},
  "ui.bot.sem_heroi": {"en":"Add a test hero to mark it as automatic.","pt":"Adicione um herói de teste para marcá-lo como automático."},
  "ui.bot.automatico_dica": {"en":"Marked, the AI plays this hero. Unmarked, you play it. Click to switch.","pt":"Marcado, a IA joga este herói. Desmarcado, você joga. Clique para trocar."},
  "ui.bot.rodar_tudo": {"en":"▶ Run everything","pt":"▶ Rodar tudo"},
  "ui.bot.parar": {"en":"⏸ Stop","pt":"⏸ Parar"},
  "ui.bot.rodando": {"en":"Running the whole dungeon…","pt":"Rodando a masmorra inteira…"},
  "ui.bot.relatorio_titulo": {"en":"Automatic hero report","pt":"Relatório do herói automático"},
  "ui.bot.fechar": {"en":"Close","pt":"Fechar"},
  "ui.bot.resultado.venceu": {"en":"The hero cleared the dungeon","pt":"O herói venceu a masmorra"},
  "ui.bot.resultado.morreu": {"en":"The hero died","pt":"O herói morreu"},
  "ui.bot.resultado.travou": {"en":"The hero got stuck","pt":"O herói travou"},
  "ui.bot.resultado.teto": {"en":"Round limit reached","pt":"Atingiu o limite de rodadas"},
  "ui.bot.resultado.parado": {"en":"Stopped","pt":"Interrompido"},
  "ui.bot.causa.porta_trancada": {"en":"A locked door it cannot open (key or mechanism)","pt":"Porta trancada que ele não sabe abrir (chave ou mecanismo)"},
  "ui.bot.causa.sem_caminho": {"en":"There is no path to where it wants to go","pt":"Não há caminho até onde ele quer ir"},
  "ui.bot.causa.sem_alvo": {"en":"Nothing left to explore and no enemy in sight","pt":"Nada mais a explorar nem inimigos à vista"},
  "ui.bot.linha.rodadas": {"en":"Rounds: {n}","pt":"Rodadas: {n}"},
  "ui.bot.linha.pv_final": {"en":"HP at the end: {n}","pt":"PV no fim: {n}"},
  "ui.bot.linha.mortes": {"en":"Monsters defeated: {n}","pt":"Monstros derrotados: {n}"},
  "ui.bot.linha.objetivo_principal_feito": {"en":"✔ Main objective","pt":"✔ Objetivo principal"},
  "ui.bot.linha.objetivo_principal_pendente": {"en":"✘ Main objective pending","pt":"✘ Objetivo principal pendente"},
  "ui.bot.linha.objetivo_secundario_feito": {"en":"✔ Side objective {n}","pt":"✔ Objetivo secundário {n}"},
  "ui.bot.linha.objetivo_secundario_pendente": {"en":"✘ Side objective {n} pending","pt":"✘ Objetivo secundário {n} pendente"},
  "ui.bot.linha.travou_em": {"en":"Stopped at ({x}, {y})","pt":"Parou em ({x}, {y})"},
  "ui.bot.acao.atacou": {"en":"Attacks: {n}","pt":"Ataques: {n}"},
  "ui.bot.acao.curou": {"en":"Heals: {n}","pt":"Curas: {n}"},
  "ui.bot.acao.moveu": {"en":"Steps: {n}","pt":"Passos: {n}"},
  "ui.bot.acao.recuou": {"en":"Retreats: {n}","pt":"Recuos: {n}"},
  "ui.bot.acao.abriu": {"en":"Doors opened: {n}","pt":"Portas abertas: {n}"},
  "ui.bot.acao.invalida": {"en":"Invalid moves: {n}","pt":"Jogadas inválidas: {n}"},
  "ui.bot.acao.erro": {"en":"Internal errors: {n}","pt":"Erros internos: {n}"},
  "ui.mestre.status.invisivel": {"en":"Invisible","pt":"Invisível"},
  "ui.mestre.status.oculto_vela": {"en":"Hidden (candle)","pt":"Oculto (vela)"},
  "ui.mestre.status.barreira": {"en":"Arcane Barrier (-{n} damage)","pt":"Barreira Arcana (-{n} de dano)"},
  "ui.mestre.status.resistencia": {"en":"Resistance: {elemento}","pt":"Resistência: {elemento}"},
  "ui.mestre.status.visao_escuro": {"en":"Dark vision","pt":"Visão no escuro"},
  "ui.mestre.status.gole_gigante": {"en":"Giant's Draught (+{n} Strength)","pt":"Gole do Gigante (+{n} de Força)"},
  "ui.mestre.status.bote_serpente": {"en":"Serpent's Strike (+{n} Dexterity)","pt":"Bote da Serpente (+{n} de Destreza)"},
  "ui.mestre.status.elixir_cavalo_ferro": {"en":"Iron Horse Elixir (+{n} Constitution)","pt":"Elixir do Cavalo de Ferro (+{n} de Constituição)"},
  "ui.mestre.status.sabedoria_liquida": {"en":"Liquid Wisdom (+{n} Intelligence)","pt":"Sabedoria Líquida (+{n} de Inteligência)"},
  "ui.mestre.status.mira_falcao": {"en":"Falcon's Aim (+2 ranged attack)","pt":"Mira do Falcão (+2 no ataque à distância)"},
  "ui.mestre.status.essencia_vento": {"en":"Favorable Winds (+2 ranged reach)","pt":"Vento Favorável (+2 de alcance à distância)"},
  "ui.mestre.status.voo_pocao": {"en":"Flight Potion","pt":"Poção de Voo"},
  "ui.mestre.status.velocidade": {"en":"Haste (double movement, extra action)","pt":"Velocidade (movimento dobrado, ação extra)"},
  "ui.mestre.atributo_equip": {"en":"Bonus from equipment","pt":"Bônus do equipamento"},
  "ui.mestre.status.regeneracao": {"en":"Regeneration ({n} HP left)","pt":"Regeneração ({n} PV restantes)"},
  "ui.mestre.status.bonus_pocao": {"en":"Potion attack bonus +{n}","pt":"Bônus de poção +{n} no ataque"},
  "ui.mestre.status.veneno": {"en":"Poison on {ataque} ({n} charges)","pt":"Veneno em {ataque} ({n} cargas)"},
  "ui.mestre.status.rodadas": {"en":"{n}r","pt":"{n}r"},
  "ui.mestre.status.titulo": {"en":"Active effects","pt":"Efeitos ativos"},
  "ui.hud.banner_sob_comando": {"en": "🎭 UNDER COMMAND", "pt": "🎭 SOB COMANDO"},
  "ui.hud.banner_sob_comando_mestre": {"en": "the Master plays this turn", "pt": "o Mestre joga este turno"},
  "ui.hud.banner_sob_comando_ia": {"en": "the AI plays this turn", "pt": "a IA joga este turno"},
  "ui.mestre.cena.aba": {"en": "🎬 Scene", "pt": "🎬 Cena"},
  "ui.mestre.cena.monstro": {"en": "Monster", "pt": "Monstro"},
  "ui.mestre.cena.buscar": {"en": "Search…", "pt": "Buscar…"},
  "ui.mestre.cena.criar": {"en": "Create (click on the map)", "pt": "Criar (clicar no mapa)"},
  "ui.mestre.cena.selecionado": {"en": "Selected", "pt": "Selecionado"},
  "ui.mestre.cena.aplicar_pv": {"en": "Set HP", "pt": "Aplicar PV"},
  "ui.mestre.cena.teleportar": {"en": "Teleport (click on the map)", "pt": "Teleportar (clicar no mapa)"},
  "ui.mestre.cena.remover": {"en": "Remove", "pt": "Remover"},
  "ui.mestre.cena.item": {"en": "Item", "pt": "Item"},
  "ui.mestre.cena.cat.arma": {"en": "Weapons", "pt": "Armas"},
  "ui.mestre.cena.cat.escudo": {"en": "Shields & off-hand", "pt": "Escudos e mão secundária"},
  "ui.mestre.cena.cat.armadura": {"en": "Armor", "pt": "Armaduras"},
  "ui.mestre.cena.cat.elmo": {"en": "Helmets", "pt": "Elmos"},
  "ui.mestre.cena.cat.anel": {"en": "Rings", "pt": "Anéis"},
  "ui.mestre.cena.cat.botas": {"en": "Boots", "pt": "Botas"},
  "ui.mestre.cena.cat.magico": {"en": "Magic items", "pt": "Mágicos"},
  "ui.mestre.cena.cat.consumivel": {"en": "Consumables", "pt": "Consumíveis"},
  "ui.mestre.cena.dar_bolsa": {"en": "Give (bag)", "pt": "Dar (bolsa)"},
  "ui.mestre.cena.dar_vestido": {"en": "Give (worn)", "pt": "Dar (vestido)"},
  "ui.mestre.cena.largar": {"en": "Drop on the ground (click on the map)", "pt": "Largar no chão (clicar no mapa)"},
  "ui.mestre.cena.clique_mapa": {"en": "Click a tile on the map.", "pt": "Clique numa casa do mapa."},
  "ui.mestre.premio.titulo": {"en":"🎁 Reward","pt":"🎁 Prêmio"},
  "ui.mestre.premio.todos": {"en":"All living heroes","pt":"Todos os heróis vivos"},
  "ui.mestre.premio.ouro": {"en":"Gold","pt":"Ouro"},
  "ui.mestre.premio.buscar_item": {"en":"Search item…","pt":"Buscar item…"},
  "ui.mestre.premio.sem_item": {"en":"(no item)","pt":"(sem item)"},
  "ui.mestre.premio.dar": {"en":"Give","pt":"Dar"},
  "ui.mestre.rolagem.titulo": {"en":"🎲 Free roll","pt":"🎲 Rolagem livre"},
  "ui.mestre.rolagem.expr": {"en":"Dice, e.g. 2d6+3","pt":"Dados, ex.: 2d6+3"},
  "ui.mestre.rolagem.rotulo": {"en":"Label (optional)","pt":"Rótulo (opcional)"},
  "ui.mestre.rolagem.secreta": {"en":"Secret (only you see it)","pt":"Secreta (só você vê)"},
  "ui.mestre.rolagem.rolar": {"en":"Roll","pt":"Rolar"},
  "ui.mestre.rolagem.so_voce": {"en":"only you","pt":"só você"},
  "ui.mestre.filtro.buscar": {"en":"Search monster…","pt":"Buscar monstro…"},
  "ui.mestre.filtro.todos_modos": {"en":"All modes","pt":"Todos os modos"},
  "ui.mestre.filtro.acordados": {"en":"Awake only","pt":"Só acordados"},
  "ui.mestre.filtro.selecionar": {"en":"Select shown","pt":"Selecionar os exibidos"},
  "ui.mestre.filtro.nenhum": {"en":"No monster matches the filter.","pt":"Nenhum monstro combina com o filtro."},
  "ui.mestre.barra.desfazer": {"en":"Undo","pt":"Desfazer"},
  "ui.mestre.barra.desfazer_dica": {"en":"Undo the monster's move (Ctrl+Z)","pt":"Desfazer o movimento do monstro (Ctrl+Z)"},
  "ui.mestre.fila.adiar": {"en":"Hold to the end of the round","pt":"Deixar para o fim da rodada"},
  "ui.mestre.fila.pular": {"en":"Skip this round","pt":"Pular esta rodada"},
  "ui.mestre.fila.agrupar": {"en":"Group the same kind to act together","pt":"Agrupar os do mesmo tipo em sequência"},
  "ui.mestre.fila.esconder": {"en":"Hide from / show to the players","pt":"Esconder dos / mostrar aos jogadores"},
  "ui.ficha.flut.titulo": {"en":"📜 Sheet","pt":"📜 Ficha"},
  "ui.ficha.flut.equipado": {"en":"Equipped","pt":"Equipado"},
  "ui.ficha.flut.efeitos": {"en":"Active effects","pt":"Efeitos ativos"},
  "ui.ficha.flut.rodadas": {"en":"{n}r","pt":"{n}r"},
  "ui.ficha.flut.bonus_tip": {"en":"Base {base} · {partes} (🎒 equipment · 🧪 potion · ☠️ poison)","pt":"Base {base} · {partes} (🎒 equipamento · 🧪 poção · ☠️ veneno)"},
  "ui.ficha.flut.ca_tip": {"en":"Base AC {base} · equipment {equip} · DEX {des}","pt":"CA base {base} · equipamento {equip} · DES {des}"},
  "ui.ficha.flut.sem_monstro": {"en":"Select a monster and press C.","pt":"Selecione um monstro e aperte C."},
  "ui.ficha.ef.ca": {"en":"{n} AC","pt":"{n} CA"},
  "ui.ficha.ef.atq": {"en":"{n} to hit","pt":"{n} no acerto"},
  "ui.ficha.ef.dano": {"en":"{n} damage","pt":"{n} de dano"},
  "ui.ficha.ef.dano_corpo": {"en":"{n} melee damage","pt":"{n} de dano corpo a corpo"},
  "ui.ficha.ef.pv": {"en":"{n} max HP","pt":"{n} PV máx."},
  "ui.ficha.ef.mov": {"en":"{n} movement","pt":"{n} movimento"},
  "ui.ficha.ef.visao": {"en":"{n} vision","pt":"{n} visão"},
  "ui.ficha.ef.iniciativa": {"en":"{n} initiative","pt":"{n} iniciativa"},
  "ui.ficha.ef.str_": {"en":"{n} STR","pt":"{n} FOR"},
  "ui.ficha.ef.dex": {"en":"{n} DEX","pt":"{n} DES"},
  "ui.ficha.ef.con_": {"en":"{n} CON","pt":"{n} CON"},
  "ui.ficha.ef.int_": {"en":"{n} INT","pt":"{n} INT"},
  "ui.ficha.ef.cd_magia": {"en":"{n} spell DC","pt":"{n} CD de magia"},
  "ui.ficha.ef.area_magia": {"en":"{n} spell area","pt":"{n} área de magia"},
  "ui.ficha.ef.reviver_slots": {"en":"{n} undead control slots","pt":"{n} Slots de Controle de mortos-vivos"},
  "ui.ficha.ef.manutencao_mortos": {"en":"{n} less hunger and thirst upkeep per round","pt":"{n} a menos de fome e sede na manutenção por rodada"},
  "ui.ficha.ef.salvar": {"en":"{n} on saving throws","pt":"{n} nos testes de resistência"},
  "ui.ficha.ef.ref": {"en":"{n} Reflex","pt":"{n} Reflexos"},
  "ui.ficha.ef.von": {"en":"{n} Will","pt":"{n} Vontade"},
  "ui.ficha.ef.percepcao": {"en":"{n} perception","pt":"{n} percepção"},
  "ui.ficha.ef.resist_n": {"en":"reduces {tipo} by {n}","pt":"reduz {tipo} em {n}"},
  "ui.ficha.ef.resist_metade": {"en":"half {tipo} damage","pt":"metade do dano de {tipo}"},
  "ui.dano_tipo.fire": {"en":"fire","pt":"fogo"},
  "ui.dano_tipo.cold": {"en":"cold","pt":"frio"},
  "ui.dano_tipo.lightning": {"en":"lightning","pt":"eletricidade"},
  "ui.dano_tipo.acid": {"en":"acid","pt":"ácido"},
  "ui.dano_tipo.holy": {"en":"holy","pt":"sagrado"},
  "ui.dano_tipo.poison": {"en":"poison","pt":"veneno"},
  "ui.dano_tipo.physical": {"en":"physical","pt":"físico"},
  "ui.dano_tipo.necrotic": {"en":"necrotic","pt":"necrótico"},
  "ui.mobile_minificha.titulo": {"en":"Quick hero sheet: {nome}","pt":"Ficha rápida do herói: {nome}"},
  "ui.mobile_minificha.ocultar": {"en":"Hide quick hero sheet","pt":"Ocultar ficha rápida"},
  "ui.mobile_minificha.mostrar": {"en":"Show quick hero sheet","pt":"Mostrar ficha rápida"},
  "ui.status.graca": {"en":"Overflowing Grace","pt":"Graça Transbordante"},
  "ui.status.graca_ef": {"en":"Shield absorbs the next {n} damage ({r} turns)","pt":"Escudo absorve os próximos {n} de dano ({r} turnos)"},
  "ui.cura_mira.escudo_previsto": {"en":"shield {n}","pt":"escudo {n}"},
  "ui.status.impeto": {"en":"Executioner's Momentum","pt":"Ímpeto do Carrasco"},
  "ui.status.impeto_ef": {"en":"Your next weapon hit deals +{n} damage","pt":"Seu próximo acerto com arma causa +{n} de dano"},
  "ui.status.sede_batalha": {"en":"Battle Thirst","pt":"Sede de Batalha"},
  "ui.status.sede_batalha_ef": {"en":"+{n} weapon damage ({r} rounds left)","pt":"+{n} de dano com armas (faltam {r} rodadas)"},
  "ui.calor.escolha": {"en":"Reduce a cooldown ({n})","pt":"Reduza uma recarga ({n})"},
  "ui.status.balada_herois": {"en":"Ballad of Heroes","pt":"Balada dos Heróis"},
  "ui.status.balada_herois_ef": {"en":"Recovers {n} HP at the start of each turn; immune to fear","pt":"Recupera {n} PV no começo de cada turno; imune a medo"},
  "ui.status.juizo_solar": {"en":"Solar Judgement","pt":"Juízo Solar"},
  "ui.status.juizo_solar_ef": {"en":"Melee hits burst with light: {n}d8 holy damage to other enemies next to the target, once per round","pt":"Acertos corpo a corpo explodem em luz: {n}d8 sagrado nos outros inimigos encostados no alvo, uma vez por rodada"},
  "ui.status.esplendor_celestial": {"en":"Celestial Splendor","pt":"Esplendor Celestial"},
  "ui.status.esplendor_celestial_ef": {"en":"Reveals hidden enemies within 3 squares; adjacent enemies get -{n} to hit","pt":"Revela inimigos ocultos a até 3 casas; inimigos encostados têm -{n} no acerto"},
  "ui.esqueleto.tipo.humano": {"en": "Human", "pt": "Humano"},
  "ui.esqueleto.tipo.animal": {"en": "Animal", "pt": "Animal"},
  "ui.esqueleto.tipo.besteiro": {"en": "Crossbowman", "pt": "Besteiro"},
  "ui.esqueleto.tipo.armadurado": {"en": "Armored", "pt": "Armadurado"},
  "ui.esqueleto.tipo.grande": {"en": "Great Beast", "pt": "Grande Animal"},
  "ui.esqueleto.fixar": {"en": "Keep {nome} (⏳{n})", "pt": "Fixar {nome} (⏳{n})"},
  "ui.esqueleto.fixar_desc": {"en": "Makes it permanent: takes {slots} control slot(s) and starts paying upkeep.", "pt": "Torna permanente: ocupa {slots} slot(s) de controle e passa a pagar manutenção."},
  "ui.esqueleto.habilidades": {"en": "Skeleton abilities", "pt": "Habilidades do esqueleto"},
  "ui.magia.erguer_esqueletos.desc": {"en": "<b>Raises:</b> 2 skeletons: human or animal<br><b>Lasts:</b> 1d4+2 rounds, no slot and no upkeep<br><b>Make permanent:</b> 🍖20 💧20 and slots equal to its CR<br><b>One temporary group at a time</b>", "pt": "<b>Ergue:</b> 2 esqueletos: humano ou animal<br><b>Dura:</b> 1d4+2 rodadas, sem ocupar slot e sem manutenção<br><b>Tornar permanente:</b> 🍖20 💧20 e slots iguais ao ND<br><b>Um grupo temporário por vez</b>"},
  "ui.magia.erguer_guerreiros_osseos.desc": {"en": "<b>Raises:</b> 2 warriors: crossbowman or armored<br><b>Lasts:</b> 1d4+2 rounds, no slot and no upkeep<br><b>Make permanent:</b> 🍖20 💧20 and slots equal to its CR<br><b>One temporary group at a time</b>", "pt": "<b>Ergue:</b> 2 guerreiros: besteiro ou armadurado<br><b>Dura:</b> 1d4+2 rodadas, sem ocupar slot e sem manutenção<br><b>Tornar permanente:</b> 🍖20 💧20 e slots iguais ao ND<br><b>Um grupo temporário por vez</b>"},
  "ui.magia.erguer_colosso_osseo.desc": {"en": "<b>Raises:</b> 1 Great Beast Skeleton<br><b>Lasts:</b> 1d4+2 rounds, no slot and no upkeep<br><b>Make permanent:</b> 🍖20 💧20 and slots equal to its CR<br><b>One temporary group at a time</b>", "pt": "<b>Ergue:</b> 1 Grande Esqueleto Animal<br><b>Dura:</b> 1d4+2 rodadas, sem ocupar slot e sem manutenção<br><b>Tornar permanente:</b> 🍖20 💧20 e slots iguais ao ND<br><b>Um grupo temporário por vez</b>"},
  "ui.banquete.qual": {"en": "Which servant to consume?", "pt": "Qual servo consumir?"},
  "ui.missao.seguir_por": {"en": "Take {nome}", "pt": "Seguir por {nome}"},
  "ui.missao.seguir_aviso": {"en": "The whole party goes this way. The other path is left behind.", "pt": "O grupo todo segue por aqui. O outro caminho fica para trás."},
  "ui.missao.seguir_confirmar": {"en": "Confirm", "pt": "Confirmar"},
  "ui.missao.leve_a_uma_saida": {"en": "Bring a hero to a marked exit:", "pt": "Leve um herói até uma saída marcada:"}
};
Object.assign(window.LANG_STRINGS, window.LANG_INTERFACE);
