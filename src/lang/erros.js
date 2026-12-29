// Mensagens de RECUSA do servidor ao jogador (etapa 4a do idioma).
//
// Mantido À MÃO: depois da migração o server.py não contém mais o texto
// em português, só a chave, então não há de onde gerar de novo. A chave é
// o slug do texto original, o que garante que a mesma recusa use sempre a
// mesma frase.
window.LANG_ERROS = {
  "erro.limite_de_armadilhas_no_turno": {
    "en": "You already placed 2 traps this turn.",
    "pt": "Você já colocou 2 armadilhas neste turno."
  },
  "erro.armadilha_fora_do_alcance": {
    "en": "The trap must be within 3 squares and in sight.",
    "pt": "A armadilha precisa ficar a até 3 casas e à vista."
  },
  "erro.armadilha_sobre_criatura": {
    "en": "You cannot place a trap on a creature.",
    "pt": "Não dá para colocar uma armadilha em cima de uma criatura."
  },
  "erro.monstro_desafinado": {"en":"This monster is in discord: it can only attack.","pt":"Este monstro está desafinado: só pode atacar."},
  "erro.sala_exclusiva_heroi": {
    "en": "This room is reserved for {heroi}. Find your hero’s training room.",
    "pt": "Esta sala é destinada a {heroi}. Procure a sala do seu herói."
  },
  "erro.alvo_oculto_nas_sombras": {
    "en": "That creature is hidden in the shadows and cannot be targeted.",
    "pt": "Essa criatura está escondida nas sombras e não pode ser alvo."
  },
  "erro._circulo_primeiro": {
    "en": "first",
    "pt": "primeiro"
  },
  "erro._circulo_segundo": {
    "en": "second",
    "pt": "segundo"
  },
  "erro._circulo_terceiro": {
    "en": "third",
    "pt": "terceiro"
  },
  "erro._extra_escuridao_limita_alcance": {
    "en": " (darkness limits range to 2 squares — use Darkvision)",
    "pt": " (escuridão limita o alcance a 2q — use Visão no Escuro)"
  },
  "erro._local_bolsa_ou_mao_esquerda": {
    "en": "in the bag or off hand",
    "pt": "na bolsa ou na mão esquerda"
  },
  "erro._local_mao_esquerda": {
    "en": "in the off hand",
    "pt": "na mão esquerda"
  },
  "erro._municao_flechas": {
    "en": "arrows",
    "pt": "flechas"
  },
  "erro._municao_virotes": {
    "en": "bolts",
    "pt": "virotes"
  },
  "erro._regra_diagonal_ate": {
    "en": "; diagonal up to {diagonal}",
    "pt": "; diagonal até {diagonal}"
  },
  "erro._regra_em_linha_reta": {
    "en": " in a straight line",
    "pt": " em linha reta"
  },
  "erro._volta_em_1_rodada": {
    "en": " (returns in {falta} round)",
    "pt": " (volta em {falta} rodada)"
  },
  "erro._volta_em_n_rodadas": {
    "en": " (returns in {falta} rounds)",
    "pt": " (volta em {falta} rodadas)"
  },
  "erro.a_acao_principal_ja_foi_usada_neste_tur": {
    "en": "The main action has already been used this turn.",
    "pt": "A ação principal já foi usada neste turno."
  },
  "erro.a_area_escolhida_nao_contem_chao_para_fo": {
    "en": "The chosen area has no floor to form the flames.",
    "pt": "A área escolhida não contém chão para formar as chamas."
  },
  "erro.a_area_escolhida_nao_contem_piso_valido": {
    "en": "The chosen area contains no valid floor.",
    "pt": "A área escolhida não contém piso válido."
  },
  "erro.a_area_nao_contem_piso_valido": {
    "en": "The area has no valid floor.",
    "pt": "A área não contém piso válido."
  },
  "erro.a_criatura": {
    "en": "the creature",
    "pt": "a criatura"
  },
  "erro.a_fonte_esta_seca": {
    "en": "💧 The fountain is dry.",
    "pt": "💧 A fonte está seca."
  },
  "erro.a_forma_atual_nao_alcanca_esse_alvo_ou_n": {
    "en": "The current form cannot reach that target or has no attack.",
    "pt": "A forma atual não alcança esse alvo ou não possui ataque."
  },
  "erro.a_forma_transformada_nao_pode_lancar_mag": {
    "en": "The transformed form cannot cast spells.",
    "pt": "A forma transformada não pode lançar magias."
  },
  "erro.a_forma_transformada_nao_pode_usar_itens": {
    "en": "The transformed form cannot use items.",
    "pt": "A forma transformada não pode usar itens."
  },
  "erro.a_harpia_nao_esta_segurando_nenhuma_pres": {
    "en": "The Harpy is not holding any prey.",
    "pt": "A Harpia não está segurando nenhuma presa."
  },
  "erro.a_linha_de_visao_esta_bloqueada": {
    "en": "The line of sight is blocked.",
    "pt": "A linha de visão está bloqueada."
  },
  "erro.a_masmorra_esta_pausada_durante_uma_cena": {
    "en": "The dungeon is paused during a scene.",
    "pt": "A masmorra está pausada durante uma cena."
  },
  "erro.a_nova_posicao_do_ciclone_e_invalida": {
    "en": "The cyclone's new position is invalid.",
    "pt": "A nova posição do ciclone é inválida."
  },
  "erro.a_permanencia_so_pode_ser_tentada_uma_ve": {
    "en": "Permanence can only be attempted once per round.",
    "pt": "A permanência só pode ser tentada uma vez por rodada."
  },
  "erro.a_porta_esta_fechada_clique_nela_para_ab": {
    "en": "🚪 The door is closed. Click it to open.",
    "pt": "🚪 A porta está fechada. Clique nela para abri-la."
  },
  "erro.a_prisao_de_chamas_deve_ter_2x2_3x3_ou_4": {
    "en": "The Prison of Flames must be 2x2, 3x3 or 4x4 squares.",
    "pt": "A Prisão de Chamas deve ter 2x2, 3x3 ou 4x4 casas."
  },
  "erro.a_provocacao_do_gigante_runico_obriga_vo": {
    "en": "The Runic Giant's Taunt forces you to attack it for as long as the effect lasts.",
    "pt": "A Provocação do Gigante Rúnico obriga você a atacá-lo enquanto o efeito durar."
  },
  "erro.a_viagem_ainda_leva_rodadas": {
    "en": "The trip still takes {rodadas} round(s).",
    "pt": "A viagem ainda leva {rodadas} rodada(s)."
  },
  "erro.acao_bonus_ja_usada": {
    "en": "Bonus action already used.",
    "pt": "Ação bônus já usada."
  },
  "erro.acao_bonus_ja_usada_neste_turno": {
    "en": "Bonus action already used this turn.",
    "pt": "Ação bônus já usada neste turno."
  },
  "erro.acao_de_teste_nao_permitida": {
    "en": "Test action not allowed.",
    "pt": "Ação de teste não permitida."
  },
  "erro.acao_principal_ja_usada_neste_turno": {
    "en": "Main action already used this turn.",
    "pt": "Ação principal já usada neste turno."
  },
  "erro.ataque_giratorio_nao_funciona_a_distancia": {
    "en": "Spinning Attack requires a melee weapon or no weapon; ranged weapons cannot use it.",
    "pt": "O Ataque Giratório exige uma arma corpo a corpo ou nenhum armamento; armas à distância não podem usá-lo."
  },
  "erro.redemoinho_morte_nivel_invalido": {
    "en": "Choose 1, 2, or 3 spinning attacks.",
    "pt": "Escolha 1, 2 ou 3 ataques giratórios."
  },
  "erro.redemoinho_morte_requer_furia_iii": {
    "en": "Three spinning attacks require Berserker Fury II.",
    "pt": "Três ataques giratórios exigem Fúria Berserker II."
  },
  "erro.rodar_tudo_sem_heroi": {
    "pt": "Adicione um herói de teste antes de rodar tudo.",
    "en": "Add a test hero before running everything."
  },
  "erro.ia_desliga_na_proxima_vez": {
    "pt": "A IA está jogando a vez deste herói; ele volta ao seu controle na próxima vez.",
    "en": "The AI is playing this hero's turn; they return to your control on their next turn."
  },
  "erro.adicione_heroi_e_monstro_teste": {
    "en": "Add at least one test hero and one monster to start the combat.",
    "pt": "Adicione ao menos um herói de teste e um monstro para iniciar o combate."
  },
  "erro.agarrado_por_captor_nao_pode_se_mover": {
    "en": "Grappled by {captor} — can't move.",
    "pt": "Agarrado por {captor} — não pode se mover."
  },
  "erro.aguarde_turno_monstro_simulacao": {
    "en": "Wait for that monster's turn in the simulation.",
    "pt": "Aguarde o turno desse monstro na simulação."
  },
  "erro.aliado_ainda_esta_vivo": {
    "en": "{aliado} is still alive.",
    "pt": "{aliado} ainda está vivo."
  },
  "erro.aliado_fora_do_alcance": {
    "en": "Ally out of range.",
    "pt": "Aliado fora do alcance."
  },
  "erro.aliado_fora_do_alcance_4_casas": {
    "en": "Ally out of range (4 squares).",
    "pt": "Aliado fora do alcance (4 casas)."
  },
  "erro.aliado_fora_do_raio_de_quadrados": {
    "en": "Ally out of the {raio}-square radius.",
    "pt": "Aliado fora do raio de {raio} quadrados."
  },
  "erro.aliado_invalido": {
    "en": "Invalid ally.",
    "pt": "Aliado inválido."
  },
  "erro.aliado_nao_carrega_essa_maldicao": {
    "en": "{aliado} doesn't carry that curse.",
    "pt": "{aliado} não carrega essa maldição."
  },
  "erro.aliado_nao_encontrado": {
    "en": "Ally not found.",
    "pt": "Aliado não encontrado."
  },
  "erro.templo_ressurreicao_so_na_cidade": {
    "en": "Temple resurrection is available only after the party returns to the city.",
    "pt": "A ressurreição do templo só está disponível quando o grupo retorna à cidade."
  },
  "erro.templo_ressurreicao_apenas_multiplayer": {
    "en": "Temple resurrection is available only in multiplayer games.",
    "pt": "A ressurreição do templo só está disponível em partidas multiplayer."
  },
  "erro.templo_ressurreicao_heroi_vivo": {
    "en": "Only a living hero can pay for the resurrection.",
    "pt": "Somente um herói vivo pode pagar pela ressurreição."
  },
  "erro.templo_ressurreicao_alvo_invalido": {
    "en": "Choose a dead companion other than yourself.",
    "pt": "Escolha um companheiro morto que não seja você."
  },
  "erro.aliado_nao_esta_amaldicoado": {
    "en": "{aliado} is not cursed.",
    "pt": "{aliado} não está amaldiçoado."
  },
  "erro.aliado_nao_esta_doente": {
    "en": "{aliado} is not sick.",
    "pt": "{aliado} não está doente."
  },
  "erro.aliado_nao_esta_envenenado": {
    "en": "{aliado} is not poisoned.",
    "pt": "{aliado} não está envenenado."
  },
  "erro.aliado_nao_esta_petrificado": {
    "en": "{aliado} is not petrified.",
    "pt": "{aliado} não está petrificado."
  },
  "erro.altura_criatura_nao_alteravel": {
    "en": "This creature's altitude cannot be changed.",
    "pt": "A altura desta criatura não pode ser alterada."
  },
  "erro.algo_embaixo_impede_descer": {
    "en": "Something is below you: you can't descend that low here.",
    "pt": "Há algo embaixo: não dá para descer até essa altura aqui."
  },
  "erro.altura_fora_dos_limites": {
    "en": "Height out of bounds (0–{limite}).",
    "pt": "Altura fora dos limites (0–{limite})."
  },
  "erro.altura_personagem_nao_alteravel": {
    "en": "This character's altitude cannot be changed.",
    "pt": "A altura deste personagem não pode ser alterada."
  },
  "erro.alvo_de_area_invalido": {
    "en": "Invalid area target.",
    "pt": "Alvo de área inválido."
  },
  "erro.alvo_desapareceu_nas_sombras": {
    "en": "🌫️ {alvo} vanished into the shadows — immune to ranged attacks!",
    "pt": "🌫️ {alvo} desapareceu nas sombras — imune a ataques à distância!"
  },
  "erro.alvo_do_requiem_invalido": {
    "en": "Invalid Requiem target.",
    "pt": "Alvo do Réquiem inválido."
  },
  "erro.alvo_fora_da_area_ou_habilidade_sem_usos_em_r": {
    "en": "Target out of range, or the ability has no uses left / is on cooldown.",
    "pt": "Alvo fora da área, ou a habilidade está sem usos/em recarga."
  },
  "erro.alvo_fora_da_area_ou_sopro_sem_usos_em_r": {
    "en": "Target outside the area, or the breath weapon has no uses left/is on cooldown.",
    "pt": "Alvo fora da área, ou sopro sem usos/em recarga."
  },
  "erro.alvo_fora_de_alcance": {
    "en": "Target out of range.",
    "pt": "Alvo fora de alcance."
  },
  "erro.alvo_fora_de_alcance_aproxime_diagonal": {
    "en": "⚠ {alvo} is out of range! Get closer (1 square, diagonals included).",
    "pt": "⚠ {alvo} está fora de alcance! Aproxime-se (1 quadrado, inclusive diagonal)."
  },
  "erro.alvo_fora_de_alcance_aproxime_ortogonal": {
    "en": "⚠ {alvo} is out of range! Get closer (1 orthogonal square).",
    "pt": "⚠ {alvo} está fora de alcance! Aproxime-se (1 quadrado ortogonal)."
  },
  "erro.desnivel_corpo_a_corpo": {
    "en": "⚠ {alvo} is on different ground: the height adds {n} square(s) to the distance. Use a ranged weapon, a thrown weapon or a spear.",
    "pt": "⚠ {alvo} está em outra altura: o desnível soma {n} quadrado(s) à distância. Use arma à distância, arremesso ou lança."
  },
  "erro.alvo_fora_de_alcance_de_arremesso": {
    "en": "⚠ {alvo} out of throwing range (max {alcance} squares).",
    "pt": "⚠ {alvo} fora de alcance de arremesso (máx {alcance} quadrados)."
  },
  "erro.alvo_fora_de_alcance_max": {
    "en": "⚠ {alvo} out of range (max {alcance} squares).",
    "pt": "⚠ {alvo} fora de alcance (máx {alcance} quadrados)."
  },
  "erro.alvo_fora_de_alcance_maximo_quadrados": {
    "en": "⚠ {alvo} is out of range! (maximum {alcance} squares{regra}){extra}",
    "pt": "⚠ {alvo} está fora de alcance! (máximo {alcance} quadrados{regra}){extra}"
  },
  "erro.alvo_fora_do_alcance": {
    "en": "Target out of range.",
    "pt": "Alvo fora do alcance."
  },
  "erro.alvo_fora_do_alcance_casas": {
    "en": "Target out of range ({alcance} squares).",
    "pt": "Alvo fora do alcance ({alcance} casas)."
  },
  "erro.alvo_fora_do_alcance_da_lanca": {
    "en": "⚠ {alvo} is out of the spear's reach! (2 squares in a straight line or 1 diagonally)",
    "pt": "⚠ {alvo} está fora do alcance da lança! (2 casas em linha reta ou 1 na diagonal)"
  },
  "erro.alvo_fora_do_alcance_da_magia": {
    "en": "Target out of the spell's range.",
    "pt": "Alvo fora do alcance da magia."
  },
  "erro.alvo_fora_do_alcance_dist_maior_que": {
    "en": "Target out of range ({dist} > {alcance}).",
    "pt": "Alvo fora do alcance ({dist} > {alcance})."
  },
  "erro.alvo_fora_do_alcance_maximo_q": {
    "en": "Target out of range — maximum {alcance} squares.",
    "pt": "Alvo fora do alcance — máximo {alcance}q."
  },
  "erro.alvo_fora_do_alcance_maximo_quadrados_prov": {
    "en": "Target out of range — maximum {alcance} squares.",
    "pt": "Alvo fora do alcance — máximo {alcance} quadrados."
  },
  "erro.alvo_fora_do_alcance_ou_maldicao_sem_uso": {
    "en": "Target out of range, or the curse has no uses left/is on cooldown.",
    "pt": "Alvo fora do alcance, ou maldição sem usos/em recarga."
  },
  "erro.alvo_invalido": {
    "en": "Invalid target.",
    "pt": "Alvo inválido."
  },
  "erro.alvo_invalido_ou_fora_da_linha_de_visao": {
    "en": "Invalid target, or out of the line of sight.",
    "pt": "Alvo inválido ou fora da linha de visão."
  },
  "erro.alvo_invalido_para_esta_magia": {
    "en": "Invalid target for this spell.",
    "pt": "Alvo inválido para esta magia."
  },
  "erro.alvo_ja_esta_morto": {
    "en": "Target is already dead.",
    "pt": "Alvo já está morto."
  },
  "erro.alvo_nao_encontrado": {
    "en": "Target not found.",
    "pt": "Alvo não encontrado."
  },
  "erro.alvo_nao_esta_adjacente": {
    "en": "Target is not adjacent.",
    "pt": "Alvo não está adjacente."
  },
  "erro.alvo_ou_forma_invalida_para_metamorfose": {
    "en": "Invalid target or form for Polymorph.",
    "pt": "Alvo ou forma inválida para Metamorfose."
  },
  "erro.alvo_so_cai_com_a_habilidade": {
    "en": "This training target only falls to {habilidade}. Arm the ability and attack again.",
    "pt": "Este alvo de treino só cai com {habilidade}. Arme a habilidade e ataque de novo."
  },
  "erro.animado_invalido": {
    "en": "Invalid minion.",
    "pt": "Animado inválido."
  },
  "erro.apenas_henrique_pode_usar_esta_habilidad": {
    "en": "Only Henrique can use this ability.",
    "pt": "Apenas Henrique pode usar esta habilidade."
  },
  "erro.apenas_mago_ou_clerigo_conseguem_usar_pe": {
    "en": "Only the mage or cleric can use magic scrolls.",
    "pt": "Apenas mago ou clérigo conseguem usar pergaminhos mágicos."
  },
  "erro.apenas_o_anfitriao_pode_ajustar_este_pon": {
    "en": "Only the host can adjust this point.",
    "pt": "Apenas o anfitrião pode ajustar este ponto."
  },
  "erro.apenas_o_anfitriao_pode_ajustar_os_ponto": {
    "en": "Only the host can adjust the map points.",
    "pt": "Apenas o anfitrião pode ajustar os pontos do mapa."
  },
  "erro.apenas_o_anfitriao_pode_entrar_na_masmor": {
    "en": "Only the host can enter the dungeon.",
    "pt": "Apenas o anfitrião pode entrar na masmorra."
  },
  "erro.apenas_o_anfitriao_pode_escolher_o_desti": {
    "en": "Only the host can choose the travel destination.",
    "pt": "Apenas o anfitrião pode escolher o destino da viagem."
  },
  "erro.apenas_o_anfitriao_pode_iniciar": {
    "en": "Only the host can start.",
    "pt": "Apenas o anfitrião pode iniciar."
  },
  "erro.apenas_o_anfitriao_pode_iniciar_uma_expe": {
    "en": "Only the host can start an expedition.",
    "pt": "Apenas o anfitrião pode iniciar uma expedição."
  },
  "erro.apenas_o_bardo_usa_instrumentos": {
    "en": "Only the bard uses instruments.",
    "pt": "Apenas o bardo usa instrumentos."
  },
  "erro.apenas_o_mago_ou_clerigo_comanda_servos": {
    "en": "Only the mage or cleric commands minions.",
    "pt": "Apenas o mago ou clérigo comanda servos."
  },
  "erro.apenas_pedro_pode_usar_animar_mortos": {
    "en": "Only Pedro can use Animate Dead.",
    "pt": "Apenas Pedro pode usar Animar Mortos."
  },
  "erro.apenas_pedro_pode_usar_habilidade": {
    "en": "Only Pedro can use {habilidade}.",
    "pt": "Apenas Pedro pode usar {habilidade}."
  },
  "erro.aproxime_se_da_escada_de_entrada_para_sa": {
    "en": "Get closer to the entrance stairs to exit.",
    "pt": "Aproxime-se da escada de entrada para sair."
  },
  "erro.aproxime_se_do_prisioneiro": {
    "en": "Get closer to the prisoner.",
    "pt": "Aproxime-se do prisioneiro."
  },
  "erro.area_sem_piso_valido": {
    "en": "The chosen area has no valid floor.",
    "pt": "A área escolhida não contém piso válido."
  },
  "erro.arma_de_2_maos_desequipe_antes_de_usar_item": {
    "en": "You're wielding a two-handed weapon — unequip it before using {item}.",
    "pt": "Você empunha uma arma de 2 mãos — desequipe-a antes de usar {item}."
  },
  "erro.armadilha_invalida": {
    "en": "Invalid trap.",
    "pt": "Armadilha inválida."
  },
  "erro.armadilha_so_pode_ser_colocada_em_objeto": {
    "en": "This trap can only be placed on an object within reach.",
    "pt": "Esta armadilha só pode ser colocada em um objeto ao alcance."
  },
  "erro.as_chamas_vivas_so_podem_ser_colocadas_a": {
    "en": "Living Flames can only be placed from the second round on.",
    "pt": "As Chamas Vivas só podem ser colocadas a partir da segunda rodada."
  },
  "erro.atalho_invalido": {
    "en": "Invalid shortcut.",
    "pt": "Atalho inválido."
  },
  "erro.bau_nao_encontrado": {
    "en": "Chest not found.",
    "pt": "Baú não encontrado."
  },
  "erro.cadaver_invalido_ou_ja_consumido": {
    "en": "Invalid corpse, or already consumed.",
    "pt": "Cadáver inválido ou já consumido."
  },
  "erro.caminho_bloqueado": {
    "en": "Path blocked.",
    "pt": "Caminho bloqueado."
  },
  "erro.caminho_bloqueado_para_o_prisioneiro": {
    "en": "Path blocked for the prisoner.",
    "pt": "Caminho bloqueado para o prisioneiro."
  },
  "erro.caminho_bloqueado_para_o_servo": {
    "en": "Path blocked for the minion.",
    "pt": "Caminho bloqueado para o servo."
  },
  "erro.campanha_invalida": {
    "en": "Invalid campaign: {motivo}",
    "pt": "Campanha inválida: {motivo}"
  },
  "erro.casa_ocupada_ou_invalida_para_implantar": {
    "en": "Square occupied or invalid to deploy on.",
    "pt": "Casa ocupada ou inválida para implantar."
  },
  "erro.cego_nao_pode_usar_ataques_a_distancia": {
    "en": "🙈 Blinded — can't use ranged attacks!",
    "pt": "🙈 Cego — não pode usar ataques à distância!"
  },
  "erro.cena_nao_encontrada": {
    "en": "Scene not found.",
    "pt": "Cena não encontrada."
  },
  "erro.centro_da_bola_de_fogo_fora_do_alcance": {
    "en": "Fireball's center out of range ({dist} > {alcance}).",
    "pt": "Centro da Bola de Fogo fora do alcance ({dist} > {alcance})."
  },
  "erro.centro_da_magia_fora_do_alcance": {
    "en": "Spell's center out of range ({dist} > {alcance}).",
    "pt": "Centro da magia fora do alcance ({dist} > {alcance})."
  },
  "erro.centro_de_area_invalido": {
    "en": "Invalid area center.",
    "pt": "Centro de área inválido."
  },
  "erro.centro_fora_de_alcance_max": {
    "en": "⚠ Center out of range (max {alcance} squares).",
    "pt": "⚠ Centro fora de alcance (máx {alcance} quadrados)."
  },
  "erro.centro_fora_do_alcance": {
    "en": "Centre out of range (range {alcance}).",
    "pt": "Centro fora do alcance (alcance {alcance})."
  },
  "erro.centro_fora_do_alcance_dist_maior_que": {
    "en": "Center out of range ({dist} > {alcance}).",
    "pt": "Centro fora do alcance ({dist} > {alcance})."
  },
  "erro.centro_magia_fora_alcance_dist": {
    "en": "The spell's centre is out of range (distance {dist}, range {alcance}).",
    "pt": "O centro da magia está fora do alcance (distância {dist}, alcance {alcance})."
  },
  "erro.classe_em_uso_em_outra_sala": {
    "en": "{classe} is already in use in another room.",
    "pt": "{classe} já está em uso em outra sala."
  },
  "erro.classe_ja_escolhida_por_outro_jogador": {
    "en": "Class already chosen by another player.",
    "pt": "Classe já escolhida por outro jogador."
  },
  "erro.coloque_a_armadilha_na_sua_casa_ou_casa": {
    "en": "Place the trap on your square or an adjacent one.",
    "pt": "Coloque a armadilha na sua casa ou casa adjacente."
  },
  "erro.comando_so_pode_ter_um_monstro_como_alvo": {
    "en": "Command can only target a monster.",
    "pt": "Comando só pode ter um monstro como alvo."
  },
  "erro.conclua_ou_pule_a_cena_antes_de_entrar_n": {
    "en": "Finish or skip the scene before entering the dungeon.",
    "pt": "Conclua ou pule a cena antes de entrar na masmorra."
  },
  "erro.conta_nao_encontrada_crie_uma_conta_primeiro": {
    "en": "Account not found. Create an account first.",
    "pt": "Conta não encontrada. Crie uma conta primeiro."
  },
  "erro.controlando_monstro_encerre_a_vez_dele": {
    "en": "You are controlling {monstro}. End its turn (button \"End monster\" on the right panel) to get your own turn back.",
    "pt": "Você está controlando {monstro}. Encerre a vez dele (botão \"Encerrar monstro\", no painel à direita) para voltar ao seu turno."
  },
  "erro.conversa_bloqueada_requer": {
    "en": "Conversation locked: requires {motivos}.",
    "pt": "Conversa bloqueada: requer {motivos}."
  },
  "erro.conversa_nao_encontrada": {
    "en": "Conversation not found.",
    "pt": "Conversa não encontrada."
  },
  "erro.coordenadas_do_mapa_invalidas": {
    "en": "Invalid map coordinates.",
    "pt": "Coordenadas do mapa inválidas."
  },
  "erro.criatura_agarrada_nao_altera_altura": {
    "en": "A grappled creature cannot change altitude.",
    "pt": "A criatura está agarrada e não pode alterar a altura."
  },
  "erro.criatura_imobilizada_nao_altera_altura": {
    "en": "An immobilized creature cannot change altitude.",
    "pt": "A criatura está imobilizada e não pode alterar a altura."
  },
  "erro.criatura_nao_possui_voo": {
    "en": "This creature cannot fly.",
    "pt": "Esta criatura não possui Voo."
  },
  "erro.curar_licantropia_no_estagio_iv_exige_o": {
    "en": "Curing Lycanthropy at stage IV requires double the hunger and thirst.",
    "pt": "Curar Licantropia no estágio IV exige o dobro de fome e sede."
  },
  "erro.desative_a_cancao_atual_antes_de_trocar": {
    "en": "Turn off the current song before changing the attributes.",
    "pt": "Desative a canção atual antes de trocar os atributos."
  },
  "erro.destino_bloqueado_requer": {
    "en": "Destination locked: requires {motivos}.",
    "pt": "Destino bloqueado: requer {motivos}."
  },
  "erro.destino_de_aventura_invalido": {
    "en": "Invalid adventure destination.",
    "pt": "Destino de aventura inválido."
  },
  "erro.destino_inalcancavel": {
    "en": "Destination unreachable.",
    "pt": "Destino inalcançável."
  },
  "erro.destino_indisponivel": {
    "en": "Destination unavailable: {motivo}",
    "pt": "Destino indisponível: {motivo}"
  },
  "erro.destino_invalido": {
    "en": "Invalid destination.",
    "pt": "Destino inválido."
  },
  "erro.destino_invalido_casa_livre_ate": {
    "en": "Invalid destination: choose a free square within {alcance} squares of you.",
    "pt": "Destino inválido: escolha uma casa livre a até {alcance} quadrados de você."
  },
  "erro.direcao_invalida_para_o_jato_de_ar": {
    "en": "Invalid direction for Gust of Wind.",
    "pt": "Direção inválida para o Jato de Ar."
  },
  "erro.direcao_invalida_para_o_relampago": {
    "en": "Invalid direction for Lightning Bolt.",
    "pt": "Direção inválida para o Relâmpago."
  },
  "erro.e_preciso_pelo_menos_1_heroi_para_inicia": {
    "en": "At least 1 hero is needed to start.",
    "pt": "É preciso pelo menos 1 herói para iniciar."
  },
  "erro.editor_indisponivel": {
    "en": "The editors only work on the local server.",
    "pt": "Os editores só funcionam no servidor local."
  },
  "erro.em_ultimo_esforco_voce_nao_pode_se_curar": {
    "en": "🔥 You can't heal yourself during Last Stand!",
    "pt": "🔥 Em Último Esforço você não pode se curar!"
  },
  "erro.encerre_seu_turno_primeiro_para_abrir_o": {
    "en": "End your turn first to open the minions' turn.",
    "pt": "Encerre seu turno primeiro para abrir o turno dos servos."
  },
  "erro.encerre_seu_turno_primeiro_para_atacar_c": {
    "en": "End your turn first to attack with the minions.",
    "pt": "Encerre seu turno primeiro para atacar com os servos."
  },
  "erro.encerre_seu_turno_primeiro_para_mover_o": {
    "en": "End your turn first to move the prisoner.",
    "pt": "Encerre seu turno primeiro para mover o prisioneiro."
  },
  "erro.encerre_seu_turno_primeiro_para_mover_os": {
    "en": "End your turn first to move the minions.",
    "pt": "Encerre seu turno primeiro para mover os servos."
  },
  "erro.encerre_simulacao_antes_mesa": {
    "en": "End the simulation before changing the test table.",
    "pt": "Encerre a simulação antes de alterar a mesa de teste."
  },
  "erro.engolir_exige_uma_criatura_presa_adjacen": {
    "en": "Swallow requires a Grappled creature adjacent and an empty stomach.",
    "pt": "Engolir exige uma criatura Presa adjacente e um estômago vazio."
  },
  "erro.enquanto_engolido_voce_so_pode_atacar_o": {
    "en": "While Swallowed, you can only attack the Tyrant's insides.",
    "pt": "Enquanto Engolido, você só pode atacar o interior do Tirano."
  },
  "erro.erro_interno": {
    "en": "Internal error: {tipo}",
    "pt": "Erro interno: {tipo}"
  },
  "erro.escolha_agua_ou_agua_profunda_para_o_sen": {
    "en": "Choose Water or Deep Water for Lord of Waters.",
    "pt": "Escolha Água ou Água profunda para o Senhor das Águas."
  },
  "erro.escolha_as_casas_dos_redemoinhos": {
    "en": "Choose the whirlpool squares.",
    "pt": "Escolha as casas dos redemoinhos."
  },
  "erro.escolha_casa_livre_posicionar_heroi": {
    "en": "Choose a free square to place the hero.",
    "pt": "Escolha uma casa livre para posicionar o herói."
  },
  "erro.escolha_casas_livres_area_magia": {
    "en": "Choose 1 to {n} square(s) still free inside the spell area.",
    "pt": "Escolha de 1 a {n} casa(s) ainda livre(s) dentro da área da magia."
  },
  "erro.escolha_casas_livres_chamas_vivas": {
    "en": "Choose 1 to {n} free square(s) inside the expanded Living Flames area.",
    "pt": "Escolha de 1 a {n} casa(s) livre(s) dentro da área ampliada das Chamas Vivas."
  },
  "erro.escolha_centro_area_definhar": {
    "en": "Choose the centre of the Wither area.",
    "pt": "Escolha o centro da área de Definhar."
  },
  "erro.escolha_exatamente_2_magias_de_1o_circul": {
    "en": "Choose exactly 2 first-circle spells.",
    "pt": "Escolha exatamente 2 magias de 1º círculo."
  },
  "erro.escolha_exatamente_n_casas_para_os_ciclones": {
    "en": "Choose exactly {count} valid squares for the cyclones.",
    "pt": "Escolha exatamente {count} casas válidas para os ciclones."
  },
  "erro.escolha_inimigo_vivo_como_alvo": {
    "en": "Choose a living enemy as the target.",
    "pt": "Escolha um inimigo vivo como alvo."
  },
  "erro.escolha_invalida": {
    "en": "Invalid choice.",
    "pt": "Escolha inválida."
  },
  "erro.escolha_o_centro_da_area_da_ira_da_rocha": {
    "en": "Choose the center of the Wrath of the Burning Rock area.",
    "pt": "Escolha o centro da área da Ira da Rocha Ardente."
  },
  "erro.escolha_o_centro_da_area_do_chamado_do_i": {
    "en": "Choose the center of the Call of Winter area.",
    "pt": "Escolha o centro da área do Chamado do Inverno."
  },
  "erro.escolha_o_centro_da_area_do_senhor_das_a": {
    "en": "Choose the center of the Lord of Waters area.",
    "pt": "Escolha o centro da área do Senhor das Águas."
  },
  "erro.escolha_o_centro_da_tempestade": {
    "en": "Choose the centre of the storm.",
    "pt": "Escolha o centro da tempestade."
  },
  "erro.escolha_o_centro_e_o_tamanho_da_prisao_d": {
    "en": "Choose the center and the size of the Prison of Flames.",
    "pt": "Escolha o centro e o tamanho da Prisão de Chamas."
  },
  "erro.escolha_outro_jogador_corpo_pesado": {
    "en": "Choose another living player as the target of the Curse of the Heavy Body.",
    "pt": "Escolha outro jogador vivo como alvo da Maldição do Corpo Pesado."
  },
  "erro.escolha_pelo_menos_um_atributo_para_a_ca": {
    "en": "Choose at least one attribute for the song.",
    "pt": "Escolha pelo menos um atributo para a canção."
  },
  "erro.escolha_pelo_menos_um_bonus": {
    "en": "Choose at least one bonus.",
    "pt": "Escolha pelo menos um bônus."
  },
  "erro.escolha_piso_congelado_ou_planicie_nevad": {
    "en": "Choose Frozen Floor or Snowy Plain for Call of Winter.",
    "pt": "Escolha Piso congelado ou Planície nevada para o Chamado do Inverno."
  },
  "erro.escolha_sua_nova_magia_antes_de_encerrar": {
    "en": "Choose your new spell before ending the turn.",
    "pt": "Escolha sua nova magia antes de encerrar o turno."
  },
  "erro.escolha_um_aliado_vivo": {
    "en": "Choose a living ally.",
    "pt": "Escolha um aliado vivo."
  },
  "erro.escolha_um_aliado_vivo_nao_pode_ser_voce": {
    "en": "Choose a living ally (can't be you).",
    "pt": "Escolha um aliado vivo (não pode ser você)."
  },
  "erro.escolha_um_alvo_vivo_nao_pode_ser_voce": {
    "en": "Choose a living target (can't be you).",
    "pt": "Escolha um alvo vivo (não pode ser você)."
  },
  "erro.escolha_um_alvo_vivo_para_o_teleporte": {
    "en": "Choose a living target for Teleport.",
    "pt": "Escolha um alvo vivo para o Teleporte."
  },
  "erro.escolha_um_destino_no_mapa_do_mundo_para": {
    "en": "Choose a destination on the world map to start a dungeon.",
    "pt": "Escolha um destino no mapa do mundo para iniciar uma masmorra."
  },
  "erro.escolha_um_veneno_para_a_armadilha": {
    "en": "Choose a poison for the trap.",
    "pt": "Escolha um veneno para a armadilha."
  },
  "erro.escolha_uma_casa_adjacente_para_o_bau": {
    "en": "Choose an adjacent square for the chest.",
    "pt": "Escolha uma casa adjacente para o baú."
  },
  "erro.escolha_uma_direcao_para_a_nota_cortante": {
    "en": "Choose one of the four orthogonal directions for Cutting Note.",
    "pt": "Escolha uma das quatro direções ortogonais para a Nota Cortante."
  },
  "erro.escolha_uma_direcao_para_o_chamado": {
    "en": "Choose a direction for the General's Call.",
    "pt": "Escolha uma direção para o Chamado."
  },
  "erro.escombros_bloqueiam_o_caminho": {
    "en": "Rubble blocks the path.",
    "pt": "Escombros bloqueiam o caminho."
  },
  "erro.essa_casa_esta_ocupada_ou_bloqueada_para": {
    "en": "That square is occupied or blocked for the chest.",
    "pt": "Essa casa está ocupada ou bloqueada para o baú."
  },
  "erro.essa_habilidade_nao_esta_disponivel_par": {
    "en": "That ability is not available to this character.",
    "pt": "Essa habilidade não está disponível para o personagem."
  },
  "erro.essa_magia_nao_pertence_ao_seu_grimorio": {
    "en": "That spell is not in your spellbook.",
    "pt": "Essa magia não pertence ao seu grimório."
  },
  "erro.essa_maldicao_nao_esta_ativa": {
    "en": "That curse isn't active.",
    "pt": "Essa maldição não está ativa."
  },
  "erro.esse_item_nao_esta_na_sua_bolsa": {
    "en": "That item is not in your bag.",
    "pt": "Esse item não está na sua bolsa."
  },
  "erro.esse_jogador_ainda_esta_conectado": {
    "en": "That player is still connected.",
    "pt": "Esse jogador ainda está conectado."
  },
  "erro.esse_personagem_e_de_outro_jogador_neste": {
    "en": "This character belongs to another player in this game.",
    "pt": "Esse personagem é de outro jogador neste jogo."
  },
  "erro.esta_campanha_nao_aceita_novos_jogadores": {
    "en": "This campaign isn't accepting new players.",
    "pt": "Esta campanha não aceita novos jogadores."
  },
  "erro.esta_cena_nao_esta_mais_ativa": {
    "en": "This scene is no longer active.",
    "pt": "Esta cena não está mais ativa."
  },
  "erro.esta_conta_ja_esta_em_uso_em_outra_conexao": {
    "en": "This account is already in use on another connection.",
    "pt": "Esta conta já está em uso em outra conexão."
  },
  "erro.esta_conversa_ja_foi_concluida": {
    "en": "This conversation has already been completed.",
    "pt": "Esta conversa já foi concluída."
  },
  "erro.esta_magia_nao_possui_uso_manual_neste_t": {
    "en": "This spell has no manual use here.",
    "pt": "Esta magia não possui uso manual neste teste."
  },
  "erro.esta_magia_nao_tem_uso_manual": {
    "en": "This spell has no manual use.",
    "pt": "Esta magia não tem uso manual."
  },
  "erro.esta_peca_nao_esta_na_sua_fila": {
    "en": "That piece is not in your queue.",
    "pt": "Esta peça não está na sua fila."
  },
  "erro.esta_pocao_ja_nao_possui_doses": {
    "en": "This potion has no doses left.",
    "pt": "Esta poção já não possui doses."
  },
  "erro.esta_tecnica_nao_e_exclusiva": {
    "en": "This technique isn't exclusive.",
    "pt": "Esta técnica não é exclusiva."
  },
  "erro.estas_chamas_fogo_grego_nao_se_apagam_co": {
    "en": "🟢 These flames (Greek Fire) don't go out with water — spend your action to put them out!",
    "pt": "🟢 Estas chamas (Fogo Grego) não se apagam com água — gaste sua ação para apagá-las!"
  },
  "erro.este_aprimoramento_nao_e_da_sua_classe": {
    "en": "This upgrade isn't for your class.",
    "pt": "Este aprimoramento não é da sua classe."
  },
  "erro.este_destino_ainda_nao_possui_uma_masmor": {
    "en": "This destination doesn't have a dungeon yet.",
    "pt": "Este destino ainda não possui uma masmorra."
  },
  "erro.este_golpe_nao_tem_mais_cargas_neste_tur": {
    "en": "This strike has no charges left this turn.",
    "pt": "Este golpe não tem mais cargas neste turno."
  },
  "erro.este_inimigo_ja_esta_provocado": {
    "en": "This enemy is already taunted.",
    "pt": "Este inimigo já está provocado."
  },
  "erro.este_item_e_consumivel_use_o_durante_o_c": {
    "en": "This item is a consumable — use it during combat!",
    "pt": "Este item é consumível — use-o durante o combate!"
  },
  "erro.este_item_nao_tem_efeito_em_monstros": {
    "en": "This item has no effect on monsters.",
    "pt": "Este item não tem efeito em monstros."
  },
  "erro.este_monstro_ja_agiu_neste_turno": {
    "en": "This monster has already acted this turn.",
    "pt": "Este monstro já agiu neste turno."
  },
  "erro.este_monstro_ja_usou_a_acao_bonus": {
    "en": "This monster has already used its bonus action.",
    "pt": "Este monstro já usou a ação bônus."
  },
  "erro.este_monstro_ja_usou_a_acao_principal": {
    "en": "This monster has already used its main action.",
    "pt": "Este monstro já usou a ação principal."
  },
  "erro.este_objeto_nao_possui_mecanismo": {
    "en": "This object has no mechanism.",
    "pt": "Este objeto não possui mecanismo."
  },
  "erro.este_servo_esta_dormindo": {
    "en": "🌙 This minion is asleep.",
    "pt": "🌙 Este servo está dormindo."
  },
  "erro.este_servo_esta_sob_controle_de_um_necro": {
    "en": "💀 This minion is under a necromancer's control!",
    "pt": "💀 Este servo está sob controle de um necromante!"
  },
  "erro.faca_login_para_escolher_um_personagem_n": {
    "en": "Log in to choose a character in this game.",
    "pt": "Faça login para escolher um personagem neste jogo."
  },
  "erro.fome_insuficiente_precisa": {
    "en": "Not enough food — needs 🍖{fome}.",
    "pt": "Fome insuficiente — precisa 🍖{fome}."
  },
  "erro.fome_sede_insuficientes": {
    "en": "Insufficient hunger/thirst.",
    "pt": "Fome/sede insuficientes."
  },
  "erro.fome_sede_insuficientes_permanencia": {
    "en": "Not enough hunger and thirst to attempt permanence (cost {custo}).",
    "pt": "Fome e Sede insuficientes para tentar a permanência (custo {custo})."
  },
  "erro.frequentador_nao_encontrado": {
    "en": "Patron not found.",
    "pt": "Frequentador não encontrado."
  },
  "erro.golpe_brutal_em_recarga": {
    "en": "Brutal Strike on cooldown.",
    "pt": "Golpe Brutal em recarga."
  },
  "erro.golpe_sagrado_ja_esta_ativo": {
    "en": "Holy Strike is already active.",
    "pt": "Golpe Sagrado já está ativo."
  },
  "erro.golpe_sagrado_nivel_indisponivel": {
    "en": "Holy Strike level {nivel} is not unlocked.",
    "pt": "O nível {nivel} do Golpe Sagrado ainda não foi desbloqueado."
  },
  "erro.golpe_sagrado_tipo_extra_invalido": {
    "en": "At level 3, choose fire, ice, lightning or holy damage.",
    "pt": "No nível 3, escolha dano de fogo, gelo, eletricidade ou sagrado."
  },
  "erro.guerreiro_da_luz_permite_atributos_ativos": {
    "en": "Warrior of Light allows {max_atributos} active attribute(s) — upgrade at the Guild.",
    "pt": "Guerreiro da Luz permite {max_atributos} atributo(s) ativo(s) — evolua na Guilda."
  },
  "erro.ha_um_objeto_bloqueando_o_caminho": {
    "en": "There's an object blocking the path.",
    "pt": "Há um objeto bloqueando o caminho."
  },
  "erro.habilidade_animado_indisponivel": {
    "en": "This animated creature cannot use abilities right now.",
    "pt": "Esta criatura animada não pode usar habilidades agora."
  },
  "erro.habilidade_livre_invalida": {
    "en": "Invalid free ability.",
    "pt": "Habilidade livre inválida."
  },
  "erro.habilidade_nao_ativavel_manualmente_ia_a": {
    "en": "Ability can't be activated manually (AI only).",
    "pt": "Habilidade não ativável manualmente (IA apenas)."
  },
  "erro.habilidade_passiva": {
    "en": "{habilidade} is passive — no need to activate.",
    "pt": "{habilidade} é passiva — não precisa ativar."
  },
  "erro.habilidade_sem_usos_ou_em_recarga": {
    "en": "Ability has no uses left or is on cooldown.",
    "pt": "Habilidade sem usos ou em recarga."
  },
  "erro.heroi_ja_provocado": {
    "en": "This hero is already taunted.",
    "pt": "Este herói já está provocado."
  },
  "erro.ja_esta_escondido": {
    "en": "This creature is already hidden.",
    "pt": "Esta criatura já está escondida."
  },
  "erro.sem_instrumento_equipado": {
    "en": "This creature has no instrument equipped.",
    "pt": "Esta criatura não tem instrumento equipado."
  },
  "erro.instrumento_sem_alvo_ao_alcance": {
    "en": "The instrument ability has no valid target in range (check the line, distance and sight).",
    "pt": "A habilidade do instrumento não tem alvo válido ao alcance (confira a linha, a distância e a visão)."
  },
  "erro.investida_exige_3_casas": {
    "en": "Brutal Charge requires moving at least 3 squares this turn first.",
    "pt": "A Investida Brutal exige mover ao menos 3 casas neste turno antes."
  },
  "erro.sem_magia_neste_turno": {
    "en": "Concentration was lost — no spell this turn.",
    "pt": "Perdeu a concentração — sem magia neste turno."
  },
  "erro.dominar_sem_alvo": {
    "en": "No animated undead in range to dominate (or the scroll was already used).",
    "pt": "Nenhum morto-vivo animado ao alcance para dominar (ou o pergaminho já foi usado)."
  },
  "erro.heroi_ja_na_mesa_de_teste": {
    "en": "That hero is already on the test table.",
    "pt": "Esse herói já está na mesa de teste."
  },
  "erro.hp_ja_esta_no_maximo": {
    "en": "HP is already at maximum.",
    "pt": "HP já está no máximo."
  },
  "erro.inimigo_ja_ligado_vinculo_maldito": {
    "en": "That enemy is already bound by the Cursed Bond of Pain.",
    "pt": "Esse inimigo já está ligado ao Vínculo Maldito da Dor."
  },
  "erro.instrumento_de_2_maos_exige_concentracao": {
    "en": "A two-handed instrument requires concentration — you've already used your action.",
    "pt": "Instrumento de 2 mãos exige concentração — você já usou sua ação."
  },
  "erro.instrumento_em_desenvolvimento": {
    "en": "Instrument still in development.",
    "pt": "Instrumento em desenvolvimento."
  },
  "erro.inventario_cheio": {
    "en": "Inventory full!",
    "pt": "Inventário cheio!"
  },
  "erro.inventario_cheio_e_mao_s_ocupada_s_abra": {
    "en": "Inventory full and hand(s) occupied — free up space to buy.",
    "pt": "Inventário cheio e mão(s) ocupada(s) — abra espaço para comprar."
  },
  "erro.inventario_cheio_e_slot_ocupado_abra_esp": {
    "en": "Inventory full and slot occupied — free up space to buy.",
    "pt": "Inventário cheio e slot ocupado — abra espaço para comprar."
  },
  "erro.inventario_cheio_e_slot_ocupado_abra_esp_2": {
    "en": "Inventory full and slot occupied — free up space first.",
    "pt": "Inventário cheio e slot ocupado — abra espaço primeiro."
  },
  "erro.inventario_cheio_max_itens": {
    "en": "Inventory full (max {max_itens} items)!",
    "pt": "Inventário cheio (máx {max_itens} itens)!"
  },
  "erro.inventario_cheio_nao_ha_espaco_para_dese": {
    "en": "Inventory full — no room to unequip.",
    "pt": "Inventário cheio — não há espaço para desequipar."
  },
  "erro.item_da_guilda_desconhecido": {
    "en": "Unknown guild item.",
    "pt": "Item da guilda desconhecido."
  },
  "erro.item_e_arma_de_2_maos_desequipe_escudo": {
    "en": "{item} is a two-handed weapon — unequip the shield or 2nd weapon first.",
    "pt": "{item} é arma de 2 mãos — desequipe o escudo ou a 2ª arma primeiro."
  },
  "erro.item_invalido": {
    "en": "Invalid item.",
    "pt": "Item inválido."
  },
  "erro.veneno_municao_cargas_legadas": {
    "en": "This weapon still has old poison charges. Use them before coating ammunition.",
    "pt": "Esta arma ainda tem cargas antigas de veneno. Use-as antes de envenenar munição."
  },
  "erro.municao_ja_envenenada": {
    "en": "This ammunition stack is already poisoned.",
    "pt": "Esta pilha de munição já está envenenada."
  },
  "erro.selecione_municao_para_envenenar": {
    "en": "Choose ammunition in the poison panel before using this vial.",
    "pt": "Escolha a munição no painel de veneno antes de usar este frasco."
  },
  "erro.calice_eter_sem_slot_gasto": {
    "en": "You have no spent 1st-circle spell slot to restore.",
    "pt": "Você não tem um espaço gasto de magia de 1º círculo para recuperar."
  },
  "erro.item_nao_arremessavel": {
    "en": "Item can't be thrown.",
    "pt": "Item não arremessável."
  },
  "erro.a_vida_ja_esta_cheia": {
    "en": "Your health is already full.",
    "pt": "A vida já está cheia."
  },
  "erro.transferencia_destino_invalido": {"en":"That hero cannot receive the item.","pt":"Esse herói não pode receber o item."},
  "erro.transferencia_precisa_adjacente": {"en":"Both heroes must be adjacent to pass an item.","pt":"Os dois heróis precisam estar adjacentes para passar um item."},
  "erro.transferencia_bolsa_cheia": {"en":"The other hero's bag is full.","pt":"A bolsa do outro herói está cheia."},
  "erro.item_favorito_nao_pode_vender": {
    "pt": "Item favorito: tire a estrela (Alt+clique) para poder vendê-lo.",
    "en": "Favorite item: remove the star (Alt+click) before selling it."
  },
  "erro.item_de_missao_nao_pode_largar": {
    "pt": "Este item pertence à história e não pode ser largado.",
    "en": "This item belongs to the story and cannot be dropped."
  },
  "erro.item_de_missao_nao_pode_vender": {
    "pt": "Este item pertence à história e não pode ser vendido.",
    "en": "This item belongs to the story and cannot be sold."
  },
  "erro.abra_espaco_para_item_de_missao": {
    "pt": "Abra espaço na bolsa antes: este item não pode ser deixado para trás.",
    "en": "Make room in your bag first: this item cannot be left behind."
  },
  "erro.item_favorito_nao_pode_largar": {
    "pt": "Item favorito: tire a estrela (Alt+clique) para poder largá-lo.",
    "en": "Favorite item: remove the star (Alt+click) before dropping it."
  },
  "erro.item_nao_encontrado": {
    "en": "Item not found.",
    "pt": "Item não encontrado."
  },
  "erro.item_nao_encontrado_na_bolsa": {
    "en": "Item not found in the bag.",
    "pt": "Item não encontrado na bolsa."
  },
  "erro.item_nao_encontrado_na_mochila": {
    "en": "Item not found in the bag.",
    "pt": "Item não encontrado na mochila."
  },
  "erro.item_nao_encontrado_no_inventario": {
    "en": "Item not found in the inventory.",
    "pt": "Item não encontrado no inventário."
  },
  "erro.item_nao_usavel_pelo_mestre": {
    "en": "Item can't be used by the game master.",
    "pt": "Item não usável pelo mestre."
  },
  "erro.item_reparado_por_moedas": {
    "en": "🔧 {nome} repaired ({niveis} corrosion level(s)) for {custo} coins.",
    "pt": "🔧 {nome} reparado ({niveis} nível(is) de corrosão) por {custo} moedas."
  },
  "erro.item_sem_reparo_disponivel": {
    "en": "This item has no repairable corrosion.",
    "pt": "Este item não possui corrosão reparável."
  },
  "erro.kit_reparo_sem_alvo": {
    "en": "Choose a damaged weapon, armor or shield to repair.",
    "pt": "Escolha uma arma, armadura ou escudo danificado para reparar."
  },
  "erro.moeda_da_sorte_ja_ativa": {
    "en": "A Lucky Coin is already active for you.",
    "pt": "Você já tem uma Moeda da Sorte ativa."
  },
  "erro.ja_criou_redemoinhos": {
    "en": "You have already created the {n} whirlpool(s) of this spell.",
    "pt": "Você já criou os {n} redemoinho(s) desta magia."
  },
  "erro.ja_existe_um_mestre_nesta_sala": {
    "en": "There's already a game master in this room.",
    "pt": "Já existe um mestre nesta sala."
  },
  "erro.ja_existe_uma_armadilha_nessa_casa": {
    "en": "There's already a trap on that square.",
    "pt": "Já existe uma armadilha nessa casa."
  },
  "erro.jogador_nao_encontrado_nesta_sala": {
    "en": "Player not found in this room.",
    "pt": "Jogador não encontrado nesta sala."
  },
  "erro.jogo_ja_iniciado": {
    "en": "Game already started.",
    "pt": "Jogo já iniciado."
  },
  "erro.linha_de_descarga_bloqueada_por_parede": {
    "en": "⚡ Discharge line blocked by a wall.",
    "pt": "⚡ Linha de descarga bloqueada por parede."
  },
  "erro.login_bloqueado": {
    "en": "Too many attempts. Wait {segundos} seconds and try again.",
    "pt": "Muitas tentativas. Espere {segundos} segundos e tente de novo."
  },
  "erro.magia_ainda_em_desenvolvimento": {
    "en": "{icone} {magia} is still in development.",
    "pt": "{icone} {magia} ainda está em desenvolvimento."
  },
  "erro.magia_desconhecida": {
    "en": "Unknown spell.",
    "pt": "Magia desconhecida."
  },
  "erro.magia_do_pergaminho_desconhecida": {
    "en": "Unknown scroll spell.",
    "pt": "Magia do pergaminho desconhecida."
  },
  "erro.magia_do_pergaminho_nao_disponivel": {
    "en": "Scroll spell not available.",
    "pt": "Magia do pergaminho não disponível."
  },
  "erro.magia_indisponivel_para_este_monstro": {
    "en": "Spell not available for this monster.",
    "pt": "Magia indisponível para este monstro."
  },
  "erro.magia_invalida_para_este_circulo_classe": {
    "en": "Invalid spell for this circle/class.",
    "pt": "Magia inválida para este círculo/classe."
  },
  "erro.magia_invalida_para_sua_classe_circulo": {
    "en": "Invalid spell for your class/circle.",
    "pt": "Magia inválida para sua classe/círculo."
  },
  "erro.magia_sem_usos_ou_em_recarga": {
    "en": "Spell has no uses left or is on cooldown.",
    "pt": "Magia sem usos ou em recarga."
  },
  "erro.magos_e_clerigos_devem_escolher_2_magias": {
    "en": "Mages and clerics must choose 2 spells before starting.",
    "pt": "Magos e clérigos devem escolher 2 magias antes de iniciar."
  },
  "erro.mao_esquerda_ocupada_e_inventario_cheio": {
    "en": "Left hand occupied and inventory full!",
    "pt": "Mão esquerda ocupada e inventário cheio!"
  },
  "erro.masmorra_invalida": {
    "en": "Invalid dungeon: {motivo}",
    "pt": "Masmorra inválida: {motivo}"
  },
  "erro.masmorra_sem_posicao_inicial_para": {
    "en": "This dungeon has no starting position for: {classes}",
    "pt": "Esta masmorra não possui posição inicial para: {classes}"
  },
  "erro.mestre_dos_mortos_so_pode_ser_usado_na_p": {
    "en": "Master of the Dead can only be used on the first action and requires room to summon.",
    "pt": "Mestre dos Mortos só pode ser usado na primeira ação e requer espaço para invocar."
  },
  "erro.monstro_do_bau_armadilha_invalido": {
    "en": "Invalid chest-trap monster.",
    "pt": "Monstro do baú-armadilha inválido."
  },
  "erro.monstro_sem_movimento_neste_turno": {
    "en": "Monster has no movement left this turn.",
    "pt": "Monstro sem movimento neste turno."
  },
  "erro.movimento_insuficiente_alterar_altura": {
    "en": "Not enough movement (changing height costs {custo}).",
    "pt": "Movimento insuficiente (alterar altura custa {custo})."
  },
  "erro.movimento_insuficiente_casa_custa": {
    "en": "Not enough movement: this tile costs {custo}.",
    "pt": "Movimento insuficiente: esta casa custa {custo}."
  },
  "erro.muito_longe_do_bau": {
    "en": "Too far from the chest!",
    "pt": "Muito longe do baú!"
  },
  "erro.muito_longe_do_item": {
    "en": "Too far from the item!",
    "pt": "Muito longe do item!"
  },
  "erro.muito_longe_do_objeto": {
    "en": "Too far from the object!",
    "pt": "Muito longe do objeto!"
  },
  "erro.nada_equipado_nesse_slot": {
    "en": "Nothing equipped in that slot.",
    "pt": "Nada equipado nesse slot."
  },
  "erro.nao_e_o_seu_turno": {
    "en": "Not your turn.",
    "pt": "Não é o seu turno."
  },
  "erro.nao_e_possivel_ativar_este_mecanismo": {
    "en": "Can't activate this mechanism.",
    "pt": "Não é possível ativar este mecanismo."
  },
  "erro.nao_foi_possivel_envenenar_a_arma": {
    "en": "Couldn't poison the weapon.",
    "pt": "Não foi possível envenenar a arma."
  },
  "erro.veneno_arma_limite": {
    "en": "This weapon already has its full set of distinct poisons. Use an active poison again or choose another weapon.",
    "pt": "Esta arma já atingiu o limite de venenos diferentes. Reaplique um veneno ativo ou escolha outra arma."
  },
  "erro.nao_foi_possivel_salvar_o_ponto_da_cidad": {
    "en": "Couldn't save the town point.",
    "pt": "Não foi possível salvar o ponto da cidade."
  },
  "erro.nao_foi_possivel_salvar_os_pontos_do_map": {
    "en": "Couldn't save the map points.",
    "pt": "Não foi possível salvar os pontos do mapa."
  },
  "erro.nao_ha_como_sair_desta_masmorra": {
    "en": "There's no way out of this dungeon.",
    "pt": "Não há como sair desta masmorra."
  },
  "erro.nao_ha_criatura_presa_adjacente_ou_a_hab": {
    "en": "There is no Grappled creature adjacent, or the ability is on cooldown.",
    "pt": "Não há criatura Presa adjacente ou a habilidade está em recarga."
  },
  "erro.nao_ha_espaco_livre_ao_lado_para_a_armad": {
    "en": "No free space nearby for the trap to trigger.",
    "pt": "Não há espaço livre ao lado para a armadilha disparar."
  },
  "erro.nao_ha_espaco_para_os_ciclones_nessa_area": {
    "en": "There is not enough room to place all the cyclones in that area.",
    "pt": "Não há espaço suficiente para posicionar todos os ciclones nessa área."
  },
  "erro.nao_ha_espaco_para_um_ciclone_1x1_nessa": {
    "en": "There is no room for a 1x1 cyclone in that area.",
    "pt": "Não há espaço para um ciclone 1x1 nessa área."
  },
  "erro.nao_ha_espaco_para_um_ciclone_2x2_nessa": {
    "en": "There is no room for a 2x2 cyclone in that area.",
    "pt": "Não há espaço para um ciclone 2x2 nessa área."
  },
  "erro.nao_ha_monstro_sob_sua_metamorfose": {
    "en": "There is no monster under your Polymorph.",
    "pt": "Não há monstro sob sua Metamorfose."
  },
  "erro.nao_ha_prisioneiro_para_libertar": {
    "en": "No prisoner to free.",
    "pt": "Não há prisioneiro para libertar."
  },
  "erro.nao_ha_prisioneiro_para_mover": {
    "en": "No prisoner to move.",
    "pt": "Não há prisioneiro para mover."
  },
  "erro.nao_e_a_vez_deste_servo": {
    "en": "It's not this minion's turn. Minions act in initiative order.",
    "pt": "Não é a vez deste servo. Os servos agem na ordem de iniciativa."
  },
  "erro.nao_ha_servo_seu_para_encerrar_agora": {
    "en": "You have no minion to end right now.",
    "pt": "Não há servo seu para encerrar agora."
  },
  "erro.nao_ha_um_senhor_das_aguas_ativo": {
    "en": "There is no active Lord of Waters.",
    "pt": "Não há um Senhor das Águas ativo."
  },
  "erro.nao_ha_uma_casa_livre_valida_no_alcance": {
    "en": "There is no valid free square within Teleport's range.",
    "pt": "Não há uma casa livre válida no alcance do Teleporte."
  },
  "erro.nao_ha_uma_ira_da_rocha_ardente_ativa": {
    "en": "There is no active Wrath of the Burning Rock.",
    "pt": "Não há uma Ira da Rocha Ardente ativa."
  },
  "erro.nao_ha_uma_tempestade_de_ciclones_ativa": {
    "en": "There is no active Cyclone Storm waiting for placement.",
    "pt": "Não há uma Tempestade de Ciclones ativa aguardando posicionamento."
  },
  "erro.tempestade_ciclones_posicionamento_pendente": {
    "en": "Confirm the cyclone positions before ending your turn.",
    "pt": "Confirme as posições dos ciclones antes de encerrar o turno."
  },
  "erro.nao_pode_atacar_no_mesmo_turno_em_que_se_esconde": {
    "en": "You can't attack in the same turn you hide in the shadows.",
    "pt": "Você não pode atacar no mesmo turno em que se esconde nas sombras."
  },
  "erro.nenhum_ataque_recente_para_rerolar": {
    "en": "No recent attack to reroll.",
    "pt": "Nenhum ataque recente para rerolar."
  },
  "erro.nenhum_inimigo_na_linha": {
    "en": "No enemy in the line.",
    "pt": "Nenhum inimigo na linha."
  },
  "erro.nenhum_inimigo_no_alcance": {
    "en": "No enemy in range.",
    "pt": "Nenhum inimigo no alcance."
  },
  "erro.nenhum_inimigo_no_cone": {
    "en": "No enemy in the cone.",
    "pt": "Nenhum inimigo no cone."
  },
  "erro.nenhum_inimigo_para_os_animados_atacarem": {
    "en": "No enemy for the minions to attack.",
    "pt": "Nenhum inimigo para os animados atacarem."
  },
  "erro.nenhum_instrumento_equipado_mao_do_escud": {
    "en": "No instrument equipped (off hand).",
    "pt": "Nenhum instrumento equipado (mão do escudo)."
  },
  "erro.nenhum_item_neste_slot": {
    "en": "No item in this slot.",
    "pt": "Nenhum item neste slot."
  },
  "erro.nenhum_ponto_valido_foi_informado": {
    "en": "No valid point was given.",
    "pt": "Nenhum ponto válido foi informado."
  },
  "erro.nenhuma_arma_para_vender": {
    "en": "No weapon to sell.",
    "pt": "Nenhuma arma para vender."
  },
  "erro.nenhuma_armadilha_revelada_adjacente_par": {
    "en": "No revealed trap adjacent to disarm.",
    "pt": "Nenhuma armadilha revelada adjacente para desarmar."
  },
  "erro.nenhuma_armadura_para_vender": {
    "en": "No armor to sell.",
    "pt": "Nenhuma armadura para vender."
  },
  "erro.nenhuma_coordenada_valida_foi_informada": {
    "en": "No valid coordinate was given.",
    "pt": "Nenhuma coordenada válida foi informada."
  },
  "erro.nenhuma_escolha_de_magia_pendente": {
    "en": "No pending spell choice.",
    "pt": "Nenhuma escolha de magia pendente."
  },
  "erro.nesta_primeira_etapa_a_aventura_parte_de": {
    "en": "In this first stage, the adventure departs from Alva e Luz.",
    "pt": "Nesta primeira etapa, a aventura parte de Alva e Luz."
  },
  "erro.ninguem_agarrado_e_adjacente_para_esta_a": {
    "en": "No one grappled and adjacent for this action.",
    "pt": "Ninguém agarrado e adjacente para esta ação."
  },
  "erro.o_aliado_deve_estar_adjacente_a_voce": {
    "en": "The ally must be adjacent to you.",
    "pt": "O aliado deve estar adjacente a você."
  },
  "erro.o_aliado_precisa_estar_adjacente": {
    "en": "The ally needs to be adjacent.",
    "pt": "O aliado precisa estar adjacente."
  },
  "erro.o_alvo_ja_esta_sob_metamorfose": {
    "en": "The target is already under Polymorph.",
    "pt": "O alvo já está sob Metamorfose."
  },
  "erro.o_alvo_nao_e_um_morto_vivo": {
    "en": "The target isn't undead.",
    "pt": "O alvo não é um morto-vivo."
  },
  "erro.o_alvo_nao_esta_mais_disponivel": {
    "en": "The target is no longer available.",
    "pt": "O alvo não está mais disponível."
  },
  "erro.o_bau_deve_ser_criado_em_uma_casa_adjace": {
    "en": "The chest must be created on an adjacent tile.",
    "pt": "O baú deve ser criado em uma casa adjacente."
  },
  "erro.o_bau_esta_cheio": {
    "en": "The chest is full.",
    "pt": "O baú está cheio."
  },
  "erro.o_cadaver_deve_estar_a_ate_3_casas_de_pe": {
    "en": "The corpse must be within 3 tiles of Pedro.",
    "pt": "O cadáver deve estar a até 3 casas de Pedro."
  },
  "erro.o_centro_da_area_precisa_estar_em_uma_ca": {
    "en": "The area's center must be on a valid tile.",
    "pt": "O centro da área precisa estar em uma casa válida."
  },
  "erro.o_centro_da_magia_esta_fora_do_mapa": {
    "en": "The spell's center is outside the map.",
    "pt": "O centro da magia está fora do mapa."
  },
  "erro.o_ciclone_so_pode_se_mover_2_casas_por_r": {
    "en": "The cyclone can only move 2 squares per round.",
    "pt": "O ciclone só pode se mover 2 casas por rodada."
  },
  "erro.o_ciclone_so_pode_se_mover_a_partir_da_r": {
    "en": "The cyclone can only move from the next round on.",
    "pt": "O ciclone só pode se mover a partir da rodada seguinte."
  },
  "erro.o_elemental_eletrico_ataca_em_linha_reta": {
    "en": "⚡ The electric elemental attacks in an orthogonal line (max 4 tiles).",
    "pt": "⚡ O elemental elétrico ataca em linha ortogonal (máx 4 casas)."
  },
  "erro.o_inimigo_precisa_estar_adjacente": {
    "en": "The enemy needs to be adjacent.",
    "pt": "O inimigo precisa estar adjacente."
  },
  "erro.o_mestre_ainda_esta_conectado": {
    "en": "The game master is still connected.",
    "pt": "O mestre ainda está conectado."
  },
  "erro.o_mestre_desta_campanha_e_fixo_e_tambem": {
    "en": "This campaign's Game Master is fixed and is also the host.",
    "pt": "O Mestre desta campanha é fixo e também é o anfitrião."
  },
  "erro.o_mestre_nao_escolhe_classe_solte_o_pape": {
    "en": "The game master doesn't choose a class. Drop the game master role first.",
    "pt": "O mestre não escolhe classe. Solte o papel de mestre primeiro."
  },
  "erro.o_objeto_esta_vazio": {
    "en": "The object is empty.",
    "pt": "O objeto está vazio."
  },
  "erro.o_refugio_dos_herois_ainda_esta_bloquead": {
    "en": "The Heroes' Refuge is still locked.",
    "pt": "O Refúgio dos Heróis ainda está bloqueado."
  },
  "erro.o_rodamoinho_prende_este_servo_e_preciso": {
    "en": "The whirlpool holds this minion; it must pass a Reflex save to move again.",
    "pt": "O rodamoinho prende este servo; é preciso passar no teste de Reflexos para voltar a se mover."
  },
  "erro.o_rodamoinho_prende_voce_e_preciso_passa": {
    "en": "The whirlpool holds you; you must pass a Reflex save to move again.",
    "pt": "O rodamoinho prende você; é preciso passar no teste de Reflexos para voltar a se mover."
  },
  "erro.o_rodamoinho_profundo_prende_este_monstr": {
    "en": "The deep whirlpool holds this monster; it cannot act until it escapes.",
    "pt": "O rodamoinho profundo prende este monstro; ele não pode agir até escapar."
  },
  "erro.o_rodamoinho_profundo_prende_este_monstr_2": {
    "en": "The deep whirlpool holds this monster; it cannot take actions.",
    "pt": "O rodamoinho profundo prende este monstro; ele não pode realizar ações."
  },
  "erro.o_rodamoinho_profundo_prende_este_servo": {
    "en": "The deep whirlpool holds this minion; it must pass a Reflex save to get out.",
    "pt": "O rodamoinho profundo prende este servo; é preciso passar no teste de Reflexos para sair."
  },
  "erro.o_rodamoinho_profundo_prende_este_servo_2": {
    "en": "The deep whirlpool holds this minion; it cannot attack until it escapes.",
    "pt": "O rodamoinho profundo prende este servo; ele não pode atacar até escapar."
  },
  "erro.o_rodamoinho_profundo_prende_este_servo_3": {
    "en": "The deep whirlpool holds this minion; it cannot use abilities until it escapes.",
    "pt": "O rodamoinho profundo prende este servo; ele não pode usar habilidades até escapar."
  },
  "erro.o_rodamoinho_profundo_prende_voce_e_prec": {
    "en": "The deep whirlpool holds you; you must pass a Reflex save to get out.",
    "pt": "O rodamoinho profundo prende você; é preciso passar no teste de Reflexos para sair."
  },
  "erro.o_teste_nao_esta_mais_disponivel": {
    "en": "The test is no longer available.",
    "pt": "O teste não está mais disponível."
  },
  "erro.objeto_ja_tem_armadilha": {
    "en": "This object already has a trap.",
    "pt": "Este objeto já possui uma armadilha."
  },
  "erro.objeto_nao_encontrado": {
    "en": "Object not found.",
    "pt": "Objeto não encontrado."
  },
  "erro.objeto_sem_loot": {
    "en": "Object has no loot.",
    "pt": "Objeto sem loot."
  },
  "erro.os_pontos_da_cidade_so_podem_ser_ajustad": {
    "en": "Town points can only be adjusted in the Editor.",
    "pt": "Os pontos da cidade só podem ser ajustados no Editor."
  },
  "erro.os_pontos_do_mapa_so_podem_ser_ajustados": {
    "en": "Map points can only be adjusted in the Editor.",
    "pt": "Os pontos do mapa só podem ser ajustados no Editor."
  },
  "erro.os_redemoinhos_so_podem_ser_criados_a_pa": {
    "en": "Whirlpools can only be created from the second round on.",
    "pt": "Os redemoinhos só podem ser criados a partir da segunda rodada."
  },
  "erro.ouro_insuficiente": {
    "en": "Not enough gold.",
    "pt": "Ouro insuficiente."
  },
  "erro.ninguem_precisa_de_cura": {
    "en": "Nobody in the party needs healing.",
    "pt": "Ninguém do grupo precisa de cura."
  },
  "erro.ouro_insuficiente_2": {
    "en": "Not enough gold!",
    "pt": "Ouro insuficiente!"
  },
  "erro.ouro_insuficiente_precisa": {
    "en": "Not enough gold — needs {ouro}🪙.",
    "pt": "Ouro insuficiente — precisa {ouro}🪙."
  },
  "erro.ouro_insuficiente_reparo": {
    "en": "Not enough gold — repair requires {ouro} coins.",
    "pt": "Ouro insuficiente — o reparo custa {ouro} moedas."
  },
  "erro.outro_aventureiro_esta_neste_espaco": {
    "en": "Another adventurer is in this space.",
    "pt": "Outro aventureiro está neste espaço."
  },
  "erro.outro_jogador_ja_fez_a_escolha_do_grupo": {
    "en": "Another player already made the group's choice.",
    "pt": "Outro jogador já fez a escolha do grupo."
  },
  "erro.parede_bloqueia_arremesso": {
    "en": "🧱 A wall blocks the throw to {alvo}!",
    "pt": "🧱 Uma parede bloqueia o arremesso até {alvo}!"
  },
  "erro.parede_bloqueia_linha_de_tiro": {
    "en": "🧱 A wall blocks the line of fire to {alvo}!",
    "pt": "🧱 Uma parede bloqueia a linha de tiro até {alvo}!"
  },
  "erro.parede_bloqueia_magia": {
    "en": "🧱 A wall blocks the spell to {alvo}!",
    "pt": "🧱 Uma parede bloqueia o feitiço até {alvo}!"
  },
  "erro.parede_bloqueia_nota_cortante": {
    "en": "🧱 A wall or closed door blocks the Cutting Note.",
    "pt": "🧱 Uma parede ou porta fechada bloqueia a Nota Cortante."
  },
  "erro.pedido_enviado_para_votacao_dos_membros": {
    "en": "Request sent for a vote among active members.",
    "pt": "Pedido enviado para votação dos membros ativos."
  },
  "erro.pergaminho_nao_encontrado": {
    "en": "Scroll not found.",
    "pt": "Pergaminho não encontrado."
  },
  "erro.personagem_nao_altera_altura_neste_estado": {
    "en": "This character cannot change altitude in its current state.",
    "pt": "Você não pode alterar a altura neste estado."
  },
  "erro.personagem_nao_conhece_magia": {
    "en": "{personagem} doesn't know {magia}.",
    "pt": "{personagem} não conhece {magia}."
  },
  "erro.personagem_nao_possui_voo": {
    "en": "This character cannot fly.",
    "pt": "Este personagem não possui Voo."
  },
  "erro.ponto_da_cidade_invalido": {
    "en": "Invalid town point.",
    "pt": "Ponto da cidade inválido."
  },
  "erro.porta_exige_ativacao_objeto_chave": {
    "en": "🚪 Activate the key object(s) linked to this door first.",
    "pt": "🚪 Ative primeiro o(s) objeto(s)-chave ligado(s) a esta porta."
  },
  "erro.porta_exige_item_chave": {
    "en": "🚪 This door requires the key item: {item}.",
    "pt": "🚪 Esta porta exige o item-chave: {item}."
  },
  "erro.porta_exige_gas_consumido": {
    "en": "🚪 The gas has sealed this door. Set it off with fire.",
    "pt": "🚪 O gás selou esta porta. Detone-o com fogo."
  },
  "erro.porta_exige_licao": {
    "en": "This door only opens once you complete your current lesson.",
    "pt": "Esta porta só abre quando você cumprir a lição atual."
  },
  "erro.posicao_invalida_para_a_armadilha": {
    "en": "Invalid position for the trap.",
    "pt": "Posição inválida para a armadilha."
  },
  "erro.preso_por_captor_impossivel_mover": {
    "en": "⛓️ You are grappled by **{captor}**! You can't move (try to escape on your next turn).",
    "pt": "⛓️ Você está preso por **{captor}**! Impossível se mover (tente escapar no próximo turno)."
  },
  "erro.prisioneiro_sem_movimento_neste_turno": {
    "en": "Prisoner has no movement this turn.",
    "pt": "Prisioneiro sem movimento neste turno."
  },
  "erro.provisoes_insuficientes_ir_e_voltar": {
    "en": "Not enough provisions for the round trip (needs 🍖{fome} and 💧{sede}).",
    "pt": "Provisões insuficientes para ir e voltar (precisa de 🍖{fome} e 💧{sede})."
  },
  "erro.purificacao_requer_contato_adjacente": {
    "en": "Purification requires adjacent contact.",
    "pt": "Purificação requer contato adjacente."
  },
  "erro.purificar_o_item_vinculado_exige_5_de_fo": {
    "en": "Purifying the bound item requires +5 hunger and +5 thirst.",
    "pt": "Purificar o item vinculado exige +5 de fome e +5 de sede."
  },
  "erro.recursos_insuficientes_fome_sede": {
    "en": "Not enough resources 🍖{fome} 💧{sede}.",
    "pt": "Recursos insuficientes 🍖{fome} 💧{sede}."
  },
  "erro.limite_de_metamagias_armadas": {
    "en": "Metamagic limit reached ({n}). Disarm one first; Arcane Weaving lets you combine more.",
    "pt": "Limite de metamagias armadas ({n}). Desarme uma antes; a Tecelagem Arcana permite combinar."
  },
  "erro.recursos_insuficientes_metamagia": {
    "en": "Not enough resources for metamagic 🍖-{fome} 💧-{sede}.",
    "pt": "Recursos insuficientes p/ metamagia 🍖-{fome} 💧-{sede}."
  },
  "erro.recursos_insuficientes_para_a_expedicao": {
    "en": "Not enough resources for the expedition: {nomes}.",
    "pt": "Recursos insuficientes para a expedição: {nomes}."
  },
  "erro.recursos_insuficientes_para_viajar": {
    "en": "Not enough resources to travel: {nomes}.",
    "pt": "Recursos insuficientes para viajar: {nomes}."
  },
  "erro.recursos_insuficientes_parenteses_fome_sede": {
    "en": "Not enough resources (🍖-{fome} 💧-{sede}).",
    "pt": "Recursos insuficientes (🍖-{fome} 💧-{sede})."
  },
  "erro.recursos_insuficientes_precisa_fome_sede": {
    "en": "Not enough resources — needs 🍖{fome} 💧{sede}.",
    "pt": "Recursos insuficientes — precisa 🍖{fome} 💧{sede}."
  },
  "erro.requer_antes": {
    "en": "Requires first: {requisito}.",
    "pt": "Requer antes: {requisito}."
  },
  "erro.requisito.informacao": {
    "en": "information: {fato}",
    "pt": "informação: {fato}"
  },
  "erro.requisito.heroi_no_grupo": {
    "en": "needs the hero in the party: {heroi}",
    "pt": "precisa do herói no grupo: {heroi}"
  },
  "erro.requisito.sem_informacao": {
    "en": "no longer applies: {fato}",
    "pt": "não pode ter acontecido: {fato}"
  },
  "erro.requisito.item_chave": {
    "en": "key item: {item}",
    "pt": "item-chave: {item}"
  },
  "erro.requisito.nivel_grupo": {
    "en": "party level {n}",
    "pt": "nível de grupo {n}"
  },
  "erro.requisito.renome": {
    "en": "renown {n}",
    "pt": "renome {n}"
  },
  "erro.requisito.rota_anterior": {
    "en": "previous route completed",
    "pt": "rota anterior concluída"
  },
  "erro.ressurreicao_requer_contato_adjacente_co": {
    "en": "Resurrection requires adjacent contact with the ally.",
    "pt": "Ressurreição requer contato adjacente com o aliado."
  },
  "erro.ressurreicao_sem_local_seguro": {
    "en": "There is no free solid tile where the ally can return.",
    "pt": "Não há uma casa sólida livre para o aliado retornar."
  },
  "erro.richard_nao_pode_se_proteger_com_esta_ha": {
    "en": "Richard can't protect himself with this ability.",
    "pt": "Richard não pode se proteger com esta habilidade."
  },
  "erro.sala_cheia_6_herois_nao_ha_vaga_de_heroi": {
    "en": "Room full (6 heroes) — no hero slot available for you.",
    "pt": "Sala cheia (6 heróis) — não há vaga de herói para você."
  },
  "erro.sala_cheia_maximo_6_herois_1_mestre": {
    "en": "Room full (max 6 heroes + 1 master).",
    "pt": "Sala cheia (máximo 6 heróis + 1 mestre)."
  },
  "erro.sala_nao_encontrada": {
    "en": "Room not found.",
    "pt": "Sala não encontrada."
  },
  "erro.sala_nao_encontrada_para_reconexao": {
    "en": "Room not found for reconnection.",
    "pt": "Sala não encontrada para reconexão."
  },
  "erro.sede_insuficiente_parenteses": {
    "en": "Not enough water (💧-{sede}).",
    "pt": "Sede insuficiente (💧-{sede})."
  },
  "erro.sede_insuficiente_precisa": {
    "en": "Not enough water — needs 💧{sede}.",
    "pt": "Sede insuficiente — precisa 💧{sede}."
  },
  "erro.selecione_uma_casa_adjacente_para_desarm": {
    "en": "Select an adjacent tile to disarm.",
    "pt": "Selecione uma casa adjacente para desarmar."
  },
  "erro.sem_credito_de_oportunidade_disponivel": {
    "en": "No Opportunity credit available.",
    "pt": "Sem crédito de Oportunidade disponível."
  },
  "erro.sem_espaco_adjacente_para_largar": {
    "en": "No adjacent space to drop it.",
    "pt": "Sem espaço adjacente para largar."
  },
  "erro.sem_folego_atacar_sob_cancao": {
    "en": "Not enough stamina to attack while singing — needs 🍖{fome} 💧{sede} (or deactivate the song).",
    "pt": "Sem fôlego para atacar sob a canção — precisa 🍖{fome} 💧{sede} (ou desative a canção)."
  },
  "erro.sem_linha_de_visao_para_o_alvo": {
    "en": "🧱 No line of sight to the target.",
    "pt": "🧱 Sem linha de visão para o alvo."
  },
  "erro.sem_movimentos_restantes": {
    "en": "No movement left.",
    "pt": "Sem movimentos restantes."
  },
  "erro.sem_municao_no_local": {
    "en": "🏹 No {municao} (basic, fire, or silver) {local}!",
    "pt": "🏹 Sem {municao} (básicos, incendiários ou de prata) {local}!"
  },
  "erro.sem_ouro_aqui": {
    "en": "No gold here.",
    "pt": "Sem ouro aqui."
  },
  "erro.sem_ouro_neste_bau": {
    "en": "No gold in this chest.",
    "pt": "Sem ouro neste baú."
  },
  "erro.sem_reforcos_desse_tipo_na_reserva": {
    "en": "No reinforcements of that type in reserve.",
    "pt": "Sem reforços desse tipo na reserva."
  },
  "erro.sem_slot_de_magia_de_circulo": {
    "en": "No {circulo}-circle spell slot{extra}.",
    "pt": "Sem slot de magia de {circulo} círculo{extra}."
  },
  "erro.senha_curta": {
    "en": "The password must be at least {minimo} characters.",
    "pt": "A senha precisa ter pelo menos {minimo} caracteres."
  },
  "erro.senha_incorreta": {
    "en": "Wrong password.",
    "pt": "Senha incorreta."
  },
  "erro.servo_ja_atacou_neste_turno": {
    "en": "Minion already attacked this turn.",
    "pt": "Servo já atacou neste turno."
  },
  "erro.servo_ja_usou_a_acao_bonus": {
    "en": "Minion already used its bonus action this turn.",
    "pt": "Servo já usou a ação bônus neste turno."
  },
  "erro.servo_nao_esta_adjacente_ao_alvo": {
    "en": "Minion isn't adjacent to the target.",
    "pt": "Servo não está adjacente ao alvo."
  },
  "erro.servo_sem_movimento_neste_turno": {
    "en": "Minion has no movement this turn.",
    "pt": "Servo sem movimento neste turno."
  },
  "erro.sessao_de_teste_nao_encontrada_ou_expira": {
    "en": "Test session not found or expired.",
    "pt": "Sessão de teste não encontrada ou expirada."
  },
  "erro.seu_pedido_ja_esta_aguardando_votacao": {
    "en": "Your request is already awaiting a vote.",
    "pt": "Seu pedido já está aguardando votação."
  },
  "erro.silencio_dos_deuses_impede_lancar_magias": {
    "en": "Silence of the Gods prevents casting spells.",
    "pt": "Silêncio dos Deuses impede lançar magias."
  },
  "erro.slot_de_inventario_invalido": {
    "en": "Invalid inventory slot.",
    "pt": "Slot de inventário inválido."
  },
  "erro.slot_de_tecnica_invalido": {
    "en": "Invalid technique slot.",
    "pt": "Slot de técnica inválido."
  },
  "erro.slot_invalido": {
    "en": "Invalid slot.",
    "pt": "Slot inválido."
  },
  "erro.slots_insuficientes_necessarios_disponiv": {
    "en": "Not enough slots — {necessarios} needed, {disponiveis} available.",
    "pt": "Slots insuficientes — {necessarios} necessários, {disponiveis} disponíveis."
  },
  "erro.tecnicas_so_fora_de_combate": {
    "en": "Techniques can only be swapped out of combat.",
    "pt": "Só dá para trocar técnicas fora de combate."
  },
  "erro.so_e_possivel_sair_no_seu_turno": {
    "en": "You can only leave on your turn.",
    "pt": "Só é possível sair no seu turno."
  },
  "erro.so_heroi_ativo_pode_agir": {
    "en": "Only the active hero can act now.",
    "pt": "Só o herói ativo pode agir agora."
  },
  "erro.so_monstros_conjuradores_podem_usar_perg": {
    "en": "Only spellcasting monsters can use scrolls.",
    "pt": "Só monstros conjuradores podem usar pergaminhos."
  },
  "erro.so_nas_sombras_e_fora_de_recarga": {
    "en": "Only while in the shadows and off cooldown.",
    "pt": "Só nas sombras e fora de recarga."
  },
  "erro.so_uma_adaga_pode_ser_empunhada_como_2a": {
    "en": "Only a dagger can be wielded as a 2nd weapon in the off hand.",
    "pt": "Só uma adaga pode ser empunhada como 2ª arma na mão esquerda."
  },
  "erro.somente_armas_compativeis_podem_ser_empunhadas_como_2a": {
    "en": "Only compatible weapons can be wielded as a 2nd weapon in the off hand.",
    "pt": "Somente armas compatíveis podem ser empunhadas como 2ª arma na mão esquerda."
  },
  "erro.desequipe_besta_secundaria_antes_de_trocar_arma": {
    "en": "Unequip the off-hand hand crossbow before changing your main weapon.",
    "pt": "Desequipe a Besta de Mão secundária antes de trocar a arma principal."
  },
  "erro.somente_o_anfitriao_pode_alterar_o_limit": {
    "en": "Only the host can change the turn limit.",
    "pt": "Somente o anfitrião pode alterar o limite de turno."
  },
  "erro.somente_o_anfitriao_pode_encerrar_a_cena": {
    "en": "Only the host can end the scene.",
    "pt": "Somente o anfitrião pode encerrar a cena."
  },
  "erro.sorte_e_passiva_e_reage_automaticamente": {
    "en": "Luck is passive and triggers automatically when a roll fails.",
    "pt": "Sorte é passiva e reage automaticamente quando uma rolagem falha."
  },
  "erro.sua_classe_nao_escolhe_magias": {
    "en": "Your class doesn't choose spells.",
    "pt": "Sua classe não escolhe magias."
  },
  "erro.sua_classe_nao_lanca_magias_do_grimorio": {
    "en": "Your class doesn't cast spells from the grimoire.",
    "pt": "Sua classe não lança magias do grimório."
  },
  "erro.sua_classe_nao_pode_usar_item": {
    "en": "Your class can't use {item}!",
    "pt": "Sua classe não pode usar {item}!"
  },
  "erro.sua_classe_nao_tem_slot_de_tecnica_exclu": {
    "en": "Your class doesn't have an exclusive technique slot.",
    "pt": "Sua classe não tem slot de técnica exclusiva."
  },
  "erro.tecnica_desconhecida": {
    "en": "Unknown technique.",
    "pt": "Técnica desconhecida."
  },
  "erro.tecnica_e_automatica": {
    "en": "{tecnica} is automatic — it can't be activated manually.",
    "pt": "{tecnica} é automática — não pode ser ativada manualmente."
  },
  "erro.tecnica_em_recarga": {
    "en": "{tecnica} is on cooldown ({rodadas} rounds).",
    "pt": "{tecnica} em recarga ({rodadas} rodadas)."
  },
  "erro.tecnica_exclusiva_vai_no_slot_exclusivo": {
    "en": "Exclusive techniques go in the exclusive slot.",
    "pt": "Técnica exclusiva vai no slot exclusivo."
  },
  "erro.tecnica_ja_preparada": {
    "en": "{tecnica} is already primed for the next effect.",
    "pt": "{tecnica} já está preparada para o próximo efeito."
  },
  "erro.tecnica_nao_equipada": {
    "en": "Technique not equipped.",
    "pt": "Técnica não equipada."
  },
  "erro.templo_cobra_ouro_cura_maldicao": {
    "en": "The Temple charges {preco} gold to cure this curse.",
    "pt": "O Templo cobra {preco} ouro para curar esta maldição."
  },
  "erro.templo_liberta_de_maldicao": {
    "en": "⛪ **{personagem}** was freed from **{maldicao}** ({preco} gold).",
    "pt": "⛪ **{personagem}** foi liberto de **{maldicao}** ({preco} ouro)."
  },
  "erro.teste_invalido": {
    "en": "Invalid test.",
    "pt": "Teste inválido."
  },
  "erro.tipo_de_monstro_invalido": {
    "en": "Invalid monster type.",
    "pt": "Tipo de monstro inválido."
  },
  "erro.tipo_de_purificacao_invalido": {
    "en": "Invalid purification type.",
    "pt": "Tipo de purificação inválido."
  },
  "erro.tiranossauro_cauda_presa": {
    "en": "The tail must strike a target other than the creature held in its jaws.",
    "pt": "A cauda deve atingir um alvo diferente da criatura presa nas mandíbulas."
  },
  "erro.tiranossauro_mordida_presa": {
    "en": "The Tyrannosaurus is already holding prey in its jaws.",
    "pt": "O Tiranossauro já segura uma presa nas mandíbulas."
  },
  "erro.tiranossauro_multiataque_alvos": {
    "en": "Bite and tail must target different creatures.",
    "pt": "Mordida e cauda devem atingir criaturas diferentes."
  },
  "erro.todas_as_masmorras_deste_destino_ja_fora": {
    "en": "All dungeons for this destination have already been completed.",
    "pt": "Todas as masmorras deste destino já foram concluídas."
  },
  "erro.todos_os_herois_devem_escolher_uma_class": {
    "en": "All heroes must choose a class.",
    "pt": "Todos os heróis devem escolher uma classe."
  },
  "erro.um_inimigo_bloqueia_o_caminho": {
    "en": "An enemy blocks the way!",
    "pt": "Um inimigo bloqueia o caminho!"
  },
  "erro.um_servo_animado_ocupa_este_espaco": {
    "en": "An animated minion occupies this space.",
    "pt": "Um servo animado ocupa este espaço."
  },
  "erro.uma_parede_bloqueia_a_energia_curativa_p": {
    "en": "🧱 A wall blocks the healing energy — you need to see the ally!",
    "pt": "🧱 Uma parede bloqueia a energia curativa — precisa ver o aliado!"
  },
  "erro.uma_parede_bloqueia_a_nuvem_acida": {
    "en": "A wall blocks the Acid Cloud.",
    "pt": "Uma parede bloqueia a Nuvem Acida."
  },
  "erro.uma_parede_bloqueia_a_tempestade": {
    "en": "A wall blocks the storm.",
    "pt": "Uma parede bloqueia a tempestade."
  },
  "erro.uma_parede_bloqueia_a_trajetoria_da_bola": {
    "en": "🧱 A wall blocks Fireball's path!",
    "pt": "🧱 Uma parede bloqueia a trajetória da Bola de Fogo!"
  },
  "erro.uma_parede_bloqueia_a_trajetoria_da_ira_da_rocha": {
    "en": "A wall blocks the path of Wrath of the Burning Rock.",
    "pt": "Uma parede bloqueia a trajetória da Ira da Rocha Ardente."
  },
  "erro.uma_parede_bloqueia_a_trajetoria_da_pris": {
    "en": "A wall blocks the path of the Prison of Flames.",
    "pt": "Uma parede bloqueia a trajetória da Prisão de Chamas."
  },
  "erro.uma_parede_bloqueia_a_trajetoria_do_arre": {
    "en": "🧱 A wall blocks the throw's path!",
    "pt": "🧱 Uma parede bloqueia a trajetória do arremesso!"
  },
  "erro.uma_parede_bloqueia_a_trajetoria_do_cham": {
    "en": "A wall blocks the path of Call of Winter.",
    "pt": "Uma parede bloqueia a trajetória do Chamado do Inverno."
  },
  "erro.uma_parede_bloqueia_a_trajetoria_do_senh": {
    "en": "A wall blocks the path of Lord of Waters.",
    "pt": "Uma parede bloqueia a trajetória do Senhor das Águas."
  },
  "erro.uma_parede_bloqueia_o_arremesso": {
    "en": "A wall blocks the throw.",
    "pt": "Uma parede bloqueia o arremesso."
  },
  "erro.uma_parede_bloqueia_o_raio_congelante": {
    "en": "🧱 A wall blocks Ray of Frost!",
    "pt": "🧱 Uma parede bloqueia o Raio Congelante!"
  },
  "erro.use_o_clique_direito_para_arremessar_est": {
    "en": "Use right-click to throw this item.",
    "pt": "Use o clique direito para arremessar este item."
  },
  "erro.veneno_desconhecido": {
    "en": "Unknown poison.",
    "pt": "Veneno desconhecido."
  },
  "erro.veneno_invalido": {
    "en": "Invalid poison.",
    "pt": "Veneno inválido."
  },
  "erro.veneno_nao_encontrado_na_bolsa": {
    "en": "Poison not found in bag.",
    "pt": "Veneno não encontrado na bolsa."
  },
  "erro.vinculo_maldito_ja_ligado_a_n": {
    "en": "The Cursed Bond of Pain is already bound to {n} enemies.",
    "pt": "Vínculo Maldito da Dor já está ligado a {n} inimigos."
  },
  "erro.voce_ainda_nao_aprendeu_a_purificar_este": {
    "en": "You haven't learned to purify this affliction yet — upgrade Purification at the Guild.",
    "pt": "Você ainda não aprendeu a purificar este mal — evolua a Purificação na Guilda."
  },
  "erro.voce_empunha_uma_arma_de_2_maos_nao_pode": {
    "en": "You're wielding a 2-handed weapon — you can't use a 2nd weapon.",
    "pt": "Você empunha uma arma de 2 mãos — não pode usar uma 2ª arma."
  },
  "erro.voce_esta_dormindo_e_nao_pode_agir": {
    "en": "🌙 You're asleep and can't act!",
    "pt": "🌙 Você está dormindo e não pode agir!"
  },
  "erro.voce_esta_dormindo_e_nao_pode_lancar_mag": {
    "en": "🌙 You're asleep and can't cast spells!",
    "pt": "🌙 Você está dormindo e não pode lançar magias!"
  },
  "erro.voce_esta_dormindo_e_nao_pode_se_mover": {
    "en": "🌙 You're asleep and can't move!",
    "pt": "🌙 Você está dormindo e não pode se mover!"
  },
  "erro.voce_esta_em_area_de_silencio_nao_pode_c": {
    "en": "🔇 You're in a Silence area — you can't cast!",
    "pt": "🔇 Você está em área de Silêncio — não pode conjurar!"
  },
  "erro.voce_esta_engolido_e_nao_pode_se_mover": {
    "en": "You are Swallowed and cannot move.",
    "pt": "Você está Engolido e não pode se mover."
  },
  "erro.voce_esta_imobilizado_e_nao_pode_se_move": {
    "en": "🕸️ You're immobilized and can't move! End your turn.",
    "pt": "🕸️ Você está imobilizado e não pode se mover! Encerre o turno."
  },
  "erro.voce_esta_numa_area_de_silencio_e_nao_po": {
    "en": "🔇 You're in a Silence area and can't cast spells!",
    "pt": "🔇 Você está numa área de Silêncio e não pode lançar magias!"
  },
  "erro.voce_esta_paralisado_e_nao_pode_agir": {
    "en": "❄️ You're paralyzed and can't act!",
    "pt": "❄️ Você está paralisado e não pode agir!"
  },
  "erro.voce_esta_paralisado_e_nao_pode_lancar_m": {
    "en": "❄️ You're paralyzed and can't cast spells!",
    "pt": "❄️ Você está paralisado e não pode lançar magias!"
  },
  "erro.voce_esta_paralisado_e_nao_pode_se_mover": {
    "en": "❄️ You're paralyzed and can't move!",
    "pt": "❄️ Você está paralisado e não pode se mover!"
  },
  "erro.voce_esta_petrificado_e_nao_pode_agir": {
    "en": "🗿 You're petrified and can't act!",
    "pt": "🗿 Você está petrificado e não pode agir!"
  },
  "erro.voce_esta_petrificado_e_nao_pode_lancar": {
    "en": "🗿 You're petrified and can't cast spells!",
    "pt": "🗿 Você está petrificado e não pode lançar magias!"
  },
  "erro.voce_esta_petrificado_e_nao_pode_se_move": {
    "en": "🗿 You're petrified and can't move!",
    "pt": "🗿 Você está petrificado e não pode se mover!"
  },
  "erro.voce_ja_conhece_essa_magia": {
    "en": "You already know that spell.",
    "pt": "Você já conhece essa magia."
  },
  "erro.voce_ja_esta_em_uma_sala_saia_dela_antes": {
    "en": "You're already in a room. Leave it before entering another.",
    "pt": "Você já está em uma sala. Saia dela antes de entrar em outra."
  },
  "erro.voce_ja_esta_furtivo_a_vela_nao_acumula": {
    "en": "You're already stealthed — the Candle of Darkness doesn't stack with another stealth effect.",
    "pt": "Você já está furtivo — a vela não acumula com outro efeito de furtividade."
  },
  "erro.uma_ilusao_sua_ainda_esta_ativa": {
    "en": "You already have an active illusion.",
    "pt": "Você já tem uma ilusão ativa."
  },
  "erro.voce_ja_mantem_uma_criatura_sob_metamorf": {
    "en": "You are already maintaining a creature under Polymorph.",
    "pt": "Você já mantém uma criatura sob Metamorfose."
  },
  "erro.requer_nivel_minimo": {
    "en": "Requires level {nivel}.",
    "pt": "Requer nível {nivel}."
  },
  "erro.escolha_qual_elemental_dispensar": {
    "en": "Choose which elemental to dismiss.",
    "pt": "Escolha qual elemental dispensar."
  },
  "erro.voce_ja_possui_isto": {
    "en": "You already own this.",
    "pt": "Você já possui isto."
  },
  "erro.voce_ja_tocou_um_instrumento_neste_turno": {
    "en": "You already played an instrument this turn.",
    "pt": "Você já tocou um instrumento neste turno."
  },
  "erro.voce_nao_aprendeu_a_formula_de_armadilha": {
    "en": "You haven't learned the {armadilha} formula yet — buy it at the Guild.",
    "pt": "Você ainda não aprendeu a fórmula de {armadilha} — compre na Guilda."
  },
  "erro.voce_nao_consegue_conjurar_agora": {
    "en": "You can't cast right now.",
    "pt": "Você não consegue conjurar agora."
  },
  "erro.refem_de_treino_so_anda_guiado": {"en":"The training hostage can only be guided.","pt":"O refém do treinamento só anda guiado."},
  "erro.voce_nao_controla_este_prisioneiro": {
    "en": "You don't control this prisoner.",
    "pt": "Você não controla este prisioneiro."
  },
  "erro.voce_nao_esta_em_chamas": {
    "en": "You're not on fire.",
    "pt": "Você não está em chamas."
  },
  "erro.voce_nao_esta_engolido": {
    "en": "You are not Swallowed.",
    "pt": "Você não está Engolido."
  },
  "erro.voce_nao_esta_preso_no_bau": {
    "en": "You are not trapped inside a chest.",
    "pt": "Você não está preso dentro de um baú."
  },
  "erro.voce_nao_esta_sangrando": {
    "en": "You are not bleeding.",
    "pt": "Você não está sangrando."
  },
  "erro.voce_nao_pode_curar_a_si_mesmo_com_esta": {
    "en": "You can't heal yourself with this ability.",
    "pt": "Você não pode curar a si mesmo com esta habilidade."
  },
  "erro.voce_nao_pode_votar_nesta_solicitacao": {
    "en": "You can't vote on this request.",
    "pt": "Você não pode votar nesta solicitação."
  },
  "erro.voce_nao_possui_esta_tecnica": {
    "en": "You don't own this technique.",
    "pt": "Você não possui esta técnica."
  },
  "erro.voce_nao_possui_uma_prisao_de_chamas_ati": {
    "en": "You have no active Prison of Flames.",
    "pt": "Você não possui uma Prisão de Chamas ativa."
  },
  "erro.voce_nao_sabe_criar_armadilhas": {
    "en": "You don't know how to create traps.",
    "pt": "Você não sabe criar armadilhas."
  },
  "erro.voce_nao_sabe_desarmar_armadilhas_habili": {
    "en": "You don't know how to disarm traps (Rogue ability).",
    "pt": "Você não sabe desarmar armadilhas (habilidade do Ladino)."
  },
  "erro.voce_nao_sabe_detectar_armadilhas_habili": {
    "en": "You don't know how to detect traps (Rogue ability).",
    "pt": "Você não sabe detectar armadilhas (habilidade do Ladino)."
  },
  "erro.voce_nao_sabe_se_esconder_nas_sombras_ha": {
    "en": "You don't know how to hide in the shadows (Rogue ability).",
    "pt": "Você não sabe se esconder nas sombras (habilidade do Ladino)."
  },
  "erro.voce_nao_sabe_usar_cura": {
    "en": "You don't know how to use Heal.",
    "pt": "Você não sabe usar Cura."
  },
  "erro.voce_nao_sabe_usar_cura_em_area": {
    "en": "You don't know how to use Area Heal.",
    "pt": "Você não sabe usar Cura em Área."
  },
  "erro.voce_nao_sabe_usar_esta_habilidade": {
    "en": "You don't know how to use this ability.",
    "pt": "Você não sabe usar esta habilidade."
  },
  "erro.voce_nao_sabe_usar_golpe_sagrado": {
    "en": "You don't know how to use Holy Strike.",
    "pt": "Você não sabe usar Golpe Sagrado."
  },
  "erro.voce_nao_sabe_usar_imposicao_das_maos_ha": {
    "en": "You don't know how to use Lay on Hands (Paladin ability).",
    "pt": "Você não sabe usar Imposição das Mãos (habilidade do Paladino)."
  },
  "erro.voce_nao_sabe_usar_protetor": {
    "en": "You don't know how to use Protector.",
    "pt": "Você não sabe usar Protetor."
  },
  "erro.voce_nao_sabe_usar_provocacao": {
    "en": "You don't know how to use Taunt.",
    "pt": "Você não sabe usar Provocação."
  },
  "erro.voce_nao_sabe_usar_purificacao": {
    "en": "You don't know how to use Purification.",
    "pt": "Você não sabe usar Purificação."
  },
  "erro.voce_nao_sabe_usar_ressurreicao": {
    "en": "You don't know how to use Resurrection.",
    "pt": "Você não sabe usar Ressurreição."
  },
  "erro.voce_nao_sabe_usar_veneno_rapido": {
    "en": "You don't know how to use Quick Poison.",
    "pt": "Você não sabe usar Veneno Rápido."
  },
  "erro.voce_nao_tem_este_aprimoramento": {
    "en": "You do not have this upgrade.",
    "pt": "Você não possui este aprimoramento."
  },
  "erro.voce_nao_tem_servos": {
    "en": "You have no minions.",
    "pt": "Você não tem servos."
  },
  "erro.voce_nao_tem_uma_adaga_equipada_para_arr": {
    "en": "You don't have a dagger equipped to throw.",
    "pt": "Você não tem uma adaga equipada para arremessar."
  },
  "erro.voce_precisa_de_1_e_1_para_desarmar_a_ar": {
    "en": "You need 🍖1 and 💧1 to disarm the trap.",
    "pt": "Você precisa de 🍖1 e 💧1 para desarmar a armadilha."
  },
  "erro.voce_precisa_de_pelo_menos_21_de_fome_e": {
    "en": "You need at least 21 Hunger and 21 Thirst to make the terrain permanent.",
    "pt": "Você precisa de pelo menos 21 de Fome e 21 de Sede para tornar o terreno permanente."
  },
  "erro.voz_quebrada_impede_cancoes_heroicas": {
    "en": "Broken Voice prevents Heroic Songs.",
    "pt": "Voz Quebrada impede Canções Heroicas."
  },
  "erro.somente_o_anfitriao_pode_alterar_a_visao": {
    "en": "Only the host can change shared vision.",
    "pt": "Somente o anfitrião pode alterar a visão compartilhada."
  },
  "erro.o_destino_esta_ocupado": {
    "en": "That square is occupied: you can pass through allies, but not stop on them.",
    "pt": "Essa casa está ocupada: dá para atravessar aliados, mas não parar em cima deles."
  },
  "erro.o_prisioneiro_ocupa_este_espaco": {
    "en": "The prisoner is in that square.",
    "pt": "O prisioneiro ocupa este espaço."
  },
  "erro.somente_o_anfitriao_pode_alterar_atravessar": {
    "en": "Only the host can change passing through allies.",
    "pt": "Somente o anfitrião pode alterar a passagem por aliados."
  },
  "erro.somente_o_anfitriao_pode_alterar_velocidade": {
    "en": "Only the host can change the enemy turn speed.",
    "pt": "Somente o anfitrião pode alterar a velocidade do turno dos inimigos."
  },
  "erro.velocidade_invalida": {
    "en": "Invalid enemy turn speed.",
    "pt": "Velocidade do turno dos inimigos inválida."
  },
  "erro.passo_a_passo_so_no_solo": {
    "en": "Step-by-step enemy turns are only available in solo games.",
    "pt": "O turno dos inimigos passo a passo só existe em jogos solo."
  },
  "erro.voce_nao_faz_parte_deste_jogo": {
    "en": "You are not part of this game.",
    "pt": "Você não faz parte deste jogo."
  },
  "erro.seu_personagem_ja_esta_na_partida": {
    "en": "Your character is already in this match.",
    "pt": "Seu personagem já está nesta partida."
  },
  "erro.foto_masmorra_descartada": {
    "en": "The saved dungeon could not be restored (it changed or the save is damaged). The adventure continues from town.",
    "pt": "Não deu para retomar a masmorra salva (ela mudou ou o salvamento está danificado). A aventura continua da cidade."
  },
  "erro.esta_partida_nao_tem_jogo_salvo": {
    "en": "This match has no saved game.",
    "pt": "Esta partida não tem jogo salvo."
  },
  "erro.so_da_para_salvar_em_jogo": {
    "en": "You can only save during a game (town or dungeon).",
    "pt": "Só dá para salvar durante o jogo (cidade ou masmorra)."
  },
  "erro.esse_heroi_nao_e_seu": {
    "en": "That hero isn't yours.",
    "pt": "Esse herói não é seu."
  },
  "erro.grupo_so_no_solo": {
    "en": "A party of heroes can only be put together in a new Solo game.",
    "pt": "Só dá para montar um grupo de heróis num jogo Solo novo."
  },
  "erro.grupo_de_1_a_6_herois": {
    "en": "Pick from 1 to 6 different heroes.",
    "pt": "Escolha de 1 a 6 heróis diferentes."
  },
  "erro.jogo_solo_com_grupo_fechado": {
    "en": "This is a Solo game with a party: no one else can join.",
    "pt": "Este é um jogo Solo com grupo: ninguém mais pode entrar."
  },
  "erro.feche_o_jogo_antes": {
    "en": "Close this game first (everyone must leave it).",
    "pt": "Feche o jogo antes (todos precisam sair dele)."
  },
  "erro.jogo_salvo_indisponivel": {
    "en": "This saved game isn't available.",
    "pt": "Este jogo salvo não está disponível."
  },
  "erro.limite_de_pontos_manuais": {
    "en": "This chapter already has {n} manual saves. Delete one first.",
    "pt": "Este capítulo já tem {n} salvamentos manuais. Apague um antes."
  },
  "erro.ponto_nao_encontrado": {
    "en": "Save point not found.",
    "pt": "Ponto de salvamento não encontrado."
  },
  "erro.so_o_anfitriao_gerencia_pontos": {
    "en": "Only the host can load or delete save points and start chapters.",
    "pt": "Só o anfitrião carrega ou apaga pontos e cria capítulos."
  },
  "erro.escolha_uma_campanha_valida": {
    "en": "Choose a valid campaign.",
    "pt": "Escolha uma campanha válida."
  },
  "erro.aguarde_para_salvar": {
    "en": "Wait for this action to finish before saving.",
    "pt": "Aguarde o fim desta ação para salvar."
  },
  "erro.jogo_encerrado_use_novo_capitulo": {
    "en": "This game has ended. Start a new chapter to play again.",
    "pt": "Este jogo foi encerrado. Abra um novo capítulo para voltar a jogar."
  },
  "erro.banquete_tutorial_limite": {
    "en": "You have already picked up or used two banquets in this tutorial.",
    "pt": "Você já pegou ou usou dois banquetes neste tutorial."
  },
  "erro.mecanismo_ja_ativado": {
    "en": "The mechanism has already been activated.",
    "pt": "O mecanismo já foi ativado."
  },
  "erro.alvo_fora_do_alcance_de_arremesso": {"en":"{alvo} is out of throwing range ({alcance} squares).","pt":"{alvo} está fora do alcance de arremesso ({alcance} casas)."},
  "erro.nada_a_desfazer": {"en": "There is nothing to undo: something has changed since you moved.", "pt": "Não há o que desfazer: algo mudou desde que você andou."},
  "erro.esperar_indisponivel_na_mesa": {"en": "Waiting is not available on the editor test table.", "pt": "Esperar não está disponível na mesa de teste do editor."},
  "erro.nao_pode_esperar": {"en": "You can only wait at the start of your turn, once per round, and only if someone still acts after you.", "pt": "Você só pode esperar no começo da sua vez, uma vez por rodada, e só se alguém ainda agir depois de você."},
  "erro.ia_so_antes_de_agir": {"en": "The AI can only play the turn before you act.", "pt": "A IA só pode jogar o turno antes de você agir."},
  "erro.item_nao_e_equipamento": {"en": "This item is not equipment.", "pt": "Este item não é um equipamento."},
  "erro.arma_de_duas_maos_ocupa_a_mao_do_escudo": {"en": "A two-handed weapon and a shield cannot be used together.", "pt": "Arma de duas mãos e escudo não podem ser usados juntos."},
  "erro.item_nao_carregavel_por_monstro": {"en": "A monster cannot carry this.", "pt": "O monstro não pode carregar isto."},
  "erro.bolsa_do_monstro_cheia": {"en": "The monster's bag is full.", "pt": "A bolsa do monstro está cheia."},
  "erro.heroi_sob_comando": {"en": "Your hero is under another's command this turn.", "pt": "Seu herói está sob comando de outro neste turno."},
  "erro.encerre_a_vez_do_monstro_antes": {"en": "End the monster's turn first.", "pt": "Encerre a vez do monstro antes."},
  "erro.valor_invalido": {"en": "Invalid value.", "pt": "Valor inválido."},
  "erro.premio_so_mestre": {"en": "Only the Master can hand out rewards.", "pt": "Só o Mestre pode dar prêmios."},
  "erro.premio_invalido": {"en": "Invalid reward: give XP, gold (0 to 99999) or a valid item.", "pt": "Prêmio inválido: informe XP, ouro (0 a 99999) ou um item válido."},
  "erro.premio_sem_heroi": {"en": "No living hero to receive the reward.", "pt": "Nenhum herói vivo para receber o prêmio."},
  "erro.rolagem_so_mestre": {"en": "Only the Master can roll free dice.", "pt": "Só o Mestre pode rolar dados livres."},
  "erro.rolagem_invalida": {"en": "Invalid roll. Use dice like 2d6+3 (d4, d6, d8, d10, d12, d20; up to 12 dice).", "pt": "Rolagem inválida. Use dados como 2d6+3 (d4, d6, d8, d10, d12, d20; até 12 dados)."},
  "erro.fila_so_mestre": {"en": "Only the Master can change the turn order.", "pt": "Só o Mestre pode mudar a ordem dos turnos."},
  "erro.fila_ator_invalido": {"en": "That monster is not in the fight.", "pt": "Esse monstro não está na luta."},
  "erro.fila_ja_agiu": {"en": "Only monsters that have not acted yet this round can be moved.", "pt": "Só dá para mexer em monstros que ainda não agiram nesta rodada."},
  "erro.fila_nada_a_fazer": {"en": "There is nothing to change in the order.", "pt": "Não há o que mudar na ordem."},
  "erro.escolha_de_esqueletos_invalida": {"en": "Choose which skeletons to raise.", "pt": "Escolha quais esqueletos erguer."},
  "erro.sem_espaco_para_erguer_esqueletos": {"en": "There is no free space around you for the skeletons.", "pt": "Não há espaço livre ao seu redor para os esqueletos."},
  "erro.nenhum_morto_vivo_ferido": {"en": "No other undead of yours is wounded.", "pt": "Nenhum outro morto-vivo seu está ferido."},
  "erro.saida_escolha.objetivo": {"en": "Complete the main objective before choosing a way out.", "pt": "Cumpra o objetivo principal antes de escolher a saída."},
  "erro.saida_escolha.heroi": {"en": "Only a living hero inside the dungeon can choose the way out.", "pt": "Só um herói vivo, dentro da masmorra, pode escolher a saída."},
  "erro.saida_escolha.saida": {"en": "That way out cannot be chosen.", "pt": "Essa saída não pode ser escolhida."},
  "erro.saida_escolha.longe": {"en": "Stand on the exit to take it.", "pt": "Fique em cima da saída para segui-la."},
  "erro.saida_escolha.use_a_saida": {"en": "End this mission by taking one of the marked exits.", "pt": "Encerre esta missão seguindo uma das saídas marcadas."}
};
Object.assign(window.LANG_STRINGS, window.LANG_ERROS);
