# Legends for Hire — Regras de Arquitetura

### Elementais Maiores ND 6

`elemental_{fogo,gelo,pedra,eletrico,ar,agua}_maior` são seis fichas ND 6 adicionadas a partir dos elementais originais. Mantêm as passivas, resistências, fraquezas e imagens do elemento base. `vscale: [1.2, 1.2]` amplia as miniaturas em 20% no 2D e 3D sem mudar `size`, alcance, ocupação ou colisão. As fichas usam CD 15 fixa para salvamentos de magia (`monster_spell_dc`). Recargas do grimório seguem o círculo: Bola de Fogo, Raio Congelante e Relâmpago em 10 rodadas; Chamado do Inverno e Jato de Ar em 15; Senhor das Águas em 20. O Fogo Maior recebeu 64 PV, CA 18, ataque +9 e +2 no dano do golpe. Sua IA pode usar Bola de Fogo contra um único alvo, embora outras áreas continuem exigindo múltiplos alvos. O Sopro Flamejante causa 3d6 em cone de 4 casas, Reflexos CD 15 reduz à metade e recarrega em 8 rodadas, sem limite de usos por combate. Pedra combina Brutalidade (+2 dano até o fim do turno, recarga 3) com Golpe Devastador (dobra dados, 3 usos, recarga 2); a IA ativa ambas as ações bônus e o bônus fixo soma depois da multiplicação. O elemental de água conserva Vórtice das Marés e também ganha Senhor das Águas. Para esta magia, o elemental maior escolhe automaticamente Água Profunda e o centro é o alvo escolhido; a magia segue seu preflight e cria sua área conforme o grimório. Vórtice continua limitado a água existente. A versão maior do ar mantém deslocamento 9. Testes: `python -X utf8 tools/test_elementais_maiores.py`, `python -X utf8 tools/test_elementais.py` e `python -X utf8 tools/test_vortice_mareas.py`.

### Devorador Orgânico Maior ND 4

`devorador_organico_maior` é uma ficha nativa ND 4 com 54 PV, CA 15, ataque ácido +6/1d8+4 e os mesmos retrato e modelo `devoradorOrganico` do Devorador Orgânico. `vscale: [1.3, 1.3]` amplia visualmente a miniatura em 30% no 2D e 3D, sem alterar tamanho ocupado, alcance ou colisão. Ao acertar, testa Fortitude CD 14 para agarrar, com escape por Força CD 14. O dano ácido deixa metade do dano como residual na virada da rodada seguinte e se soma a outros efeitos de dano. Se uma presa ainda estiver agarrada e adjacente no turno do Devorador, a IA usa a ação para `Devorar Presa`, que causa automaticamente 1d8+4 ácido e também aplica residual, corrosão orgânica e Corrosão Viva. O Mestre pode acionar essa habilidade pela ficha. Corrosão Viva não tem limite de pilhas e afeta alvos sem armadura. Os acertos corroem uma peça orgânica conforme a prioridade e os níveis de corrosão existentes, curando 1d4 PV quando uma peça é destruída. `Absorver Matéria`, no Devorador Orgânico comum e no Maior, também consome como ação livre um item orgânico solto ao pisar nele se estiver ferido, cura `1d4` limitada aos PV máximos e consome no máximo um item por rodada; não consome item metálico, itens de baús ou qualquer item com PV cheio. O gancho ocorre após resolver perigos do passo e só se o monstro sobreviver; o Devorador comum também testa o passo de recuo após atacar. Testes: `python -X utf8 tools/test_devorador_organico_maior.py` e `python -X utf8 tools/test_devorador.py`.

### Devorador de Metal Maior ND 5

`devorador_metal_maior` é uma ficha nativa ND 5 com 82 PV, CA 17, movimento 6, mordida +8 e Força 20. Reaproveita modelo e retrato de `devorador_metal` com `vscale: [1.3, 1.3]` em 2D e 3D, mantendo a ocupação 1×1. A Mordida Corrosiva causa `1d8 + modificador de Força` físico mais `1d8` ácido. Metade somente do componente ácido fica marcada para a virada seguinte, usando `acid_residual_half` no dano extra. Ao acertar, Fortitude CD 16 ou fica preso; escapa com Força CD 16. Se continuar presa e adjacente no turno seguinte do Devorador, `Devorar Presa` gasta a ação e repete automaticamente os dois componentes da mordida, marca o residual ácido e corrói metal. A mordida comum corrói metal tanto na IA quanto no ataque manual do Mestre. Alimentação Metálica consome, como ação livre ao pisar, um item metálico solto no chão se estiver ferido, cura `1d6` limitada aos PV máximos e consome no máximo um item por rodada; não pega conteúdo de baús, itens não metálicos, nem consome estando com PV cheio. O gancho ocorre após a armadilha da casa e só se o monstro sobreviver. Mantém cura de `1d6` ao destruir equipamento, imunidades à cegueira/escuridão e fraqueza elétrica de +2. Testes: `python -X utf8 tools/test_devorador_metal_maior.py`, `python -X utf8 tools/test_devorador.py` e `python -X utf8 tools/test_export_catalog.py`.

### Defesa do Elemental de Gelo

O Elemental de Gelo reduz somente 3 de dano físico. Não possui redução geral de 2 para os demais tipos. Frio continua anulado pela imunidade e fogo continua causando 1,5× de dano. Teste: `python -X utf8 tools/test_elementais.py`.

### Movimento do Elemental de Ar

O Elemental de Ar tem deslocamento 9. `movement_exception: true` preserva esse valor na normalização do bestiário; o elemental conjurado herda o mesmo deslocamento. Teste: `python -X utf8 tools/test_elementais.py`.

### Ajuste moderado do Elemental de Fogo

O Elemental de Fogo ND 3 tem 36 PV e CA 14. Ataques, habilidades, resistências e fraquezas permanecem iguais. O elemental conjurado herda os mesmos PV e CA da ficha. Teste: `python -X utf8 tools/test_elementais.py`.

### Chamas Persistentes do Elemental de Fogo

O ataque Chama tem 25% de chance, após acertar, de aplicar o estado `em_chamas` por 1d4 rodadas ao alvo que ainda estiver vivo. Usa a mecânica existente de 1 dano de fogo por rodada, duração que renova pelo maior valor, e apagamento por água ou ação. O efeito é executado no caminho comum de ataques de monstros, então vale para o elemental inimigo e para o servo conjurado, inclusive contra heróis, monstros e outros servos. Teste: `python -X utf8 tools/test_elementais.py`.

O corpo de um Elemental de Fogo vivo, inimigo ou conjurado, também conta como fonte de fogo. A cada passo de movimento incendeia materiais inflamáveis sob ele e ortogonalmente adjacentes, com as mesmas reações e durações da fogueira; não alcança diagonais. Na virada de rodada, os elementais parados continuam acendendo inflamáveis ao redor. Inclui `elemental_fogo_maior`. Teste: `python -X utf8 tools/test_terrain_reactions.py`.

### Vórtice das Marés do Elemental de Água (2026-12-23)

O Elemental de Água tem a habilidade ativa `vortice_das_mares`. Só pode ativá-la estando sobre Água ou Água Profunda existente. A área é 6×6 em Água e 5×5 em Água Profunda, com alcance 9 e linha de visão. Para manter o painel do servo simples, a seleção é automática: marca até duas casas existentes do mesmo tipo ocupadas por alvos hostis, priorizando o grupo mais próximo. Usa os redemoinhos já implementados, inclusive Reflexos, aprisionamento e afogamento de Água Profunda; dura 1d4+4 rodadas e as camadas temporárias restauram o material anterior. O Elemental inimigo usa uma vez por combate. O servo controlado usa uma recarga de 20 rodadas guardada no dono, então dispensar e conjurar outro Elemental não a reinicia. A IA tenta a habilidade antes dos ataques quando encontra alvos elegíveis. Testes: `python -X utf8 tools/test_vortice_mareas.py`, `python -X utf8 tools/test_elementais.py`.

### Segundo Elemental do clérigo (2026-12-23)

Especialização da Guilda `clerigo_elemental_2` (350 moedas, `nivel_min: 5`, conferido por `handle_guild_buy` e mostrado na loja). Permite dois elementais de **tipos diferentes**: conjurar um tipo já em campo o renova; no teto, o jogador escolhe quem sai (`dispensar_id`; `handle_magia` recusa sem cobrar, e o pergaminho sem escolha dispensa o mais antigo). Cada conjuração gasta um espaço de 3º círculo. Com dois em campo cada um custa 2 de fome e 2 de sede por turno (`_unidades_manutencao_animados`). Cliente: `GS.elementaisParaDispensar` espelha a regra de quando perguntar. Testes: `python -X utf8 tools/test_segundo_elemental.py` e `node tools/test_segundo_elemental_cliente.js`.

### Habilidades de aliado miradas no tabuleiro (2026-12-23)

Cura, Imposição das Mãos, Purificação, Ressurreição, Protetor e Provocação não abrem mais lista de nomes: o botão liga uma mira (`abrirMiraAliado(hab)`, `window._modoAliado`), o tabuleiro pinta as casas e o jogador clica no aliado, no refém libertado (só Imposição) ou na lápide. Apertar o botão de novo, Esc ou botão direito cancela. Cada habilidade é uma entrada de `_ALIADO_HABILIDADES` (`game.js`: plano, legenda, botões, descrição e mensagem enviada); **habilidade nova de contato = uma entrada ali**. A regra pura mora em `gameState.js`: `GS.planoCura` (faixas 1/4/7 com linha de visão), `GS.planoAliado` (contato com o custo do desnível, SEM linha de visão), `GS.purificacaoTipos`, `GS.planoInimigo` (Provocação: distância até a `pos` da criatura, só inimigos que o jogador vê) e `GS.custoEfetivo` (espelho de `_custo_fome_sede_efetivo`, inclusive Encore Menor). **Mudou a regra num handler do servidor, mude o espelho**: `tools/test_mira_aliado_paridade.py` roda o handler real e a conta do cliente sobre o mesmo estado e cobra que concordem. Protetor e Provocação gastam a ação bônus (`bonus: true`) e o servidor confere o custo cheio antes de cobrar. Dois alvos na mesma casa (voo, duas lápides) abrem a escolha; a mira se atualiza a cada estado e fecha quando a ação acaba; no toque, o 1º toque mostra o custo e o 2º confirma; habilidade concedida por item funciona para qualquer classe. No 3D, clicar no corpo do modelo vale pela casa dele (`_aliadoSobPonteiro3D`). **Poções em aliados** (antídotos: ação bônus, herói adjacente ou o próprio; Lágrima da Última Luz: ação principal, herói caído adjacente) também: `useItem` → `_usarItemEmAliado` fecha a bolsa e abre a mira; sem ninguém ao lado o antídoto é usado direto. **Técnicas da Guilda com alvo** usam a mesma mira (`abrirMiraAliado("tecnica:<id>")`, `_defTecnica`): o comportamento sai do `alvo` do catálogo (`monstro_adjacente` sem contar altura, `aliado_raio4`, `aliado` e `qualquer_vivo` a qualquer distância; o aprendiz do treinamento não vale; custo por `GS.custoEfetivo`; não dependem das ações do turno). **`alvo` novo no catálogo = entrada em `_TECNICA_ALVOS` e no teste de paridade.** **Vínculo Maldito da Dor do escudo** (`vinculo_escudo`): `GS.planoInimigo` com `los` e `semLigados` (`GS.vinculosAtivos`), sem limite de distância; a magia do Vínculo já usava a mira de magias. Testes: `python -X utf8 tools/test_mira_aliado_paridade.py` e `node tools/test_mira_aliado_cliente.js`.

### Mantos Negros da Horda Fúnebre

`manto_horda_funebre` (5.000 PO) e `manto_horda_funebre_superior` (12.500 PO) são exclusivos do Mago e vendidos somente nos oito Ferreiros, nas listas `ferreiro_armor` de `city_shops.json`. Ambos são mantos leves suscetíveis à corrosão orgânica. O básico concede +2 CA, +3 PV máximos, +2 Slots de Controle e desconto global de 1 fome e 1 sede na manutenção dos minions por rodada. O superior concede +3 CA, +5 PV máximos e +4 Slots, com o mesmo desconto global. `_reviver_slots_max` soma `reviver_slots` equipado; `_custo_manutencao_animados` aplica `undead_upkeep_discount` uma vez à conta de todos os minions, sem custo abaixo de zero. Artes transparentes: `assets/itens/manto_horda_funebre.png` e `assets/itens/manto_horda_funebre_superior.png`. Catálogo PT/EN em `src/lang/catalogo.js`; resumo e comparação de equipamento em `src/gameState.js` e `src/lang/interface.js`. Teste: `python -X utf8 tools/test_manto_horda_funebre.py`.

### Talismãs do Despertar: bônus de CA

Os quatro Talismãs do Despertar mantêm o preço de 250 PO e +1 no atributo escolhido. Cada um também concede +1 CA via `bonuses: [{effect: "def_", value: 1}]`. Os Talismãs da Ascensão (+2 atributo, 500 PO) permanecem inalterados. Teste: `python -X utf8 tools/test_talismas_despertar.py` e `node tools/test_comparar_equipamento_cliente.js`.

### Talismãs da Transcendência

Quatro variantes, uma por atributo, concedem +4 no atributo indicado e +1 CA por `bonuses`, custam 1.500 PO, usam `assets/itens/medalhao_transcendencia.png` compartilhado e estão nos oito Mercadores via `city_shops.json`. Catálogo PT/EN em `src/lang/catalogo.js`; exportação do editor por `tools/export_catalog.py`. Teste: `python -X utf8 tools/test_talismas_transcendencia.py`.

### Decorações que ferem ao entrar também ferem no início do turno (2026-12-21)

Só a Chama Viva (2d4) cobrava de quem começava a vez sobre ela; fogueira (1d4), brasa no chão (1 de fogo) e moita espinhosa (1 físico) feriam apenas ao pisar, então o peão parado em cima não sofria nada na rodada seguinte. O prólogo comum de início de turno (`_processar_zona_molochus_inicio_turno`, chamado para herói, servo, monstro e refém) agora chama `_aplicar_fogueira_se_pisar(..., inicio_turno=True, aplicar_espinhos=True, penalidade_espinhos=False)`: as quatro decorações ferem, com a mesma imunidade de voo de antes (fogueira e moita), e a moita **não** desconta movimento nessa passagem (o -1 do turno já vem em `_water_turn_moves`). A narração do início do turno é a das chamas persistentes. **Decoração nova que fira ao entrar: registre o dado em `_rebuild_decor_index` (`_fire_damage_tiles`) e ela já fere no início do turno.** O Gêiser de Lava já cobrava só no início (`_aplicar_geiser_lava_inicio_turno`). Teste: `python -X utf8 tools/test_dano_decor_inicio_turno.py`.

### Passagem secreta aberta mantém a altura da parede (2026-12-21)

A parede pintada com altura guarda o número em `alturas_parede` (só visual, válido enquanto é parede). Ao abrir pelo mecanismo, a casa virava chão sem `elevacoes` e caía no nível 0, abrindo um degrau intransponível (diferença maior que 1 bloqueia o passo). Agora `handle_activate_decor_mechanism` mede `_altura_visivel_parede` (altura manual, senão o chão mais alto das 8 casas ao redor, como `nivelParede3D`) de todas as casas **antes** de abrir e grava em `self.elevacoes`. **Para uma escadaria escondida, pinte as alturas na parede da passagem descendo de 1 em 1 até o nível do destino.** Partidas salvas com a passagem já aberta continuam no nível 0. Teste: `python -X utf8 tools/test_passagem_mantem_altura.py`.

### Alcance contra criatura voadora e com desnível: execução = validador = cliente (2026-12-21)

`_alvo_no_alcance_arma` (validador, prévia, reações) já descontava a altura do alvo do alcance à distância (1 casa a cada 2 pontos), mas a **execução** do ataque não: `handle_attack_impl`, a mão secundária (`_alvo_disparo...`), o Disparo Duplo, a besta repetidora e o gancho chamavam `_tile_no_alcance_arma_distancia`/`_tile_no_alcance_gancho` sem a altura do alvo, então um arco de alcance 10 atirava em quem voava na altura 2 a 10 casas (limite real 9). Agora todos passam `target.get("altura", ALTURA_MIN)`; `_tile_no_alcance_gancho` ganhou `target_altitude`. **Chamada nova de alcance à distância contra criatura: passe a altura do alvo.** No cliente, `weaponCanReachTile` mede o desnível do corpo a corpo até a ÂNCORA da criatura (`_ancoraDoCorpoEm`; o servidor usa `_altura_efetiva(target)` do `pos`, não a de cada quadrado de uma 2×2) e o Elo Astral exige visão até na casa adjacente. Achado comparando servidor × cliente em 1200 combinações de arma × altura × terreno irregular (0 divergência depois). Testes: `python -X utf8 tools/test_alcance_voo_execucao.py` e `node tools/test_alcance_armas_cliente.js`.

### Mira do Mestre em golpe corpo a corpo: a mesma regra do clique (2026-12-21)

A mira do Mestre (`_alcanceMiraMestre`) pintava, para qualquer golpe corpo a corpo de criatura 1×1, as 8 casas em volta (e a própria), mas o clique (`_monsterAttackInRangeClient`) e o servidor (`_monster_attack_in_range` → `_is_adjacent_to_monster`) só aceitam as 4 ortogonais; e a criatura 1×2 em linha (Vela de Fogo, Grotão customizado) só contava a âncora no clique e na zona de ameaça (`_masterMonsterAttackPreviewClient`), rejeitando ataques ao lado do quadrado de trás. Agora o golpe da ficha sem `range` entra na mesma varredura das habilidades (`footprintRangedAbility`) e o último recurso do clique e a zona de ameaça usam as vizinhas ortogonais de TODAS as casas do corpo. Achado comparando 416 criaturas × facing × golpes do servidor com o cliente real. **Regra de alcance corpo a corpo nova de criatura: mude o servidor e `_monsterAttackInRangeClient`; a mira e a zona de ameaça já a seguem.** Teste: `node tools/test_mira_mestre_melee_cliente.js`.

### Alcance das armas no cliente: variantes mágicas e Elo Astral (2026-12-21)

Comparando `weaponCanReachTile` com `_alvo_no_alcance_arma` em 378 armas × criaturas 1×1 e 2×2, o cliente não oferecia ataques que o servidor aceita: (1) `armaBaseId` (espelho de `_arma_base_id`) não removia `_magica`, `_cristal_actus` nem `_basalto_oxis`, então a Lança Curta mágica/Cristal Actus perdia a diagonal; (2) o Mangual do Elo Astral só alcançava 1 casa, embora a corrente alcance até `astral_chain_reach` (4) casas em linha reta, nas 8 direções, com linha de visão (`_mangual_astral_no_alcance_jogador`). Corrigidos em `src/gameState.js`; agora as 756 combinações batem. **Sufixo novo de variante de arma: acrescente em `_MATERIAL_SUFIXOS_ARMA` (servidor) e em `MATERIAL_SUFIXOS_ARMA` (cliente).** Teste: `node tools/test_alcance_armas_cliente.js`.

### Casas azuis: a moita espinhosa também cobra depois do passo (2026-12-21)

A moita espinhosa tira 1 do movimento no primeiro contato do turno, depois do passo e com piso em zero (`_apply_thorn_bush_entry_penalty`), como o pântano; o cliente não a conhecia e pintava de azul uma casa que o servidor recusa. `bfsReachable` e `findPath` (`src/gameState.js`) agora levam o bit `thornUsed` (`_casaDeEspinhos`, `_espinhosJaCobrados`, `_imuneEspinhos`: voo é imune; quem começa sobre a moita ou tem `_thorn_bush_penalty_applied` não paga de novo) e cobram `gasto = min(cap, custo + pântano + espinhos)`. Os testes que extraem funções do `gameState.js` por nome (`test_reacoes_cliente.js`, `test_chamado_inverno_cliente.js`) listam esses helpers. Achado comparando o servidor real com o cliente ao redor das moitas de `charcos_1_bordas` (6 de 14 divergiam; agora 0). Testes: `node tools/test_alcance_espinhos_cliente.js` e `python -X utf8 tools/test_espinhos_servidor.py`.

### Escudo direcional: frente 100% · flanco 50% · costas 0 (2026-12-21)

A CA e a redução de dano por instância do escudo seguem a direção do ataque, para heróis e monstros. `_fator_escudo(atacante, alvo)` (1.0 / 0.5 / 0.0) usa o mesmo `_setor_ataque` do bônus posicional (alvo incapaz = costas; vale à distância); `_escudo_efetivo(valor, fator)` = `ceil(valor × fator)` (o flanco arredonda para cima, então só as costas zeram o escudo). **CA:** continua gravada em `p["ac"]`/`m["ac"]`; o ataque desconta `_ca_perdida_escudo(alvo, atacante)` (`_ca_escudo` = o que o escudo soma: herói = valor do off_hand, dobrado pela Guarda Máxima, menos a corrosão do escudo; monstro = `ac_bonus` dos escudos empunhados e não destruídos). `_player_effective_ac(p, atacante=None)` recebe o atacante nos pontos de ataque; no ataque básico do herói a perda entra na conta do dado como `escudo_flanco`/`escudo_costas` (`ui.conta.*`). **Redução de dano:** `_reduzir_dano_escudo(alvo, dano, atacante=None)`; os funis `_aplicar_dano_alvo`/`_dano_em_alvo` resolvem o atacante por `_atacante_do_dano(killer_pid, is_attack)` (só ataque tem direção), o ataque de monstro passa `m`, e em monstro com escudo (`_apply_damage_types`) só a `damage_reduction` do item segue a direção (resistências extras ficam inteiras), usando `attacker_id` ou `attacker_pos`. **Sem atacante (magia, armadilha, fogo, veneno, queda) o escudo vale inteiro**, então um caminho que esqueça de passar o atacante nunca piora o jogo; `test_chamadas_de_ataque_passam_o_atacante` conta as chamadas sem atacante. Monstros: a CA do escudo é direcional em todos; a redução só nos tipos que já a têm (`ogro_lanca`, esqueletos, `vampiro_anciao`, `lorde_vampiro`). Poderes ativos dos escudos (Manto de Raios, Vínculo Espinhoso) não mudam. **Ataque novo contra herói ou monstro com escudo: passe o atacante a `_player_effective_ac`/`_ca_perdida_escudo` e a `_reduzir_dano_escudo`.** Testes: `python -X utf8 tools/test_escudo_direcional.py` e `node tools/test_escudo_direcional_cliente.js`. Spec/plano: `docs/superpowers/{specs,plans}/2026-12-21-escudo-direcional*`.

### Casas azuis do movimento: o pântano cobra depois do passo (2026-12-21)

`bfsReachable` e `findPath` (`src/gameState.js`) somavam o -1 do pântano ao custo de ENTRADA, mas o servidor o cobra depois do passo (`_apply_swamp_entry_penalty`, com piso em zero): uma casa de pântano no limite do movimento é alcançável e o -1 só tira o que sobraria para seguir adiante. Resultado: o quadrado azul sumia justamente nessa casa, e clicar nela não levava até lá. Agora a entrada custa `rawCost` e o nó seguinte carrega `gasto = min(cap, custo + 1)`; a neve divide o restante já depois do pântano, como no servidor. Achado por comparação servidor real × cliente em 16 mapas (tudo explorado, sem monstros/armadilhas): todas as casas que faltavam eram pântano. **Continua de propósito:** o azul só cobre casas já exploradas (não revela o mapa). Testes: `node tools/test_alcance_pantano_cliente.js` e `python -X utf8 tools/test_pantano_limite_servidor.py`.

### Criatura grande (2×2) como alvo e atacante (2026-12-21)

O servidor já valida tudo pelo corpo inteiro: `_monster_attack_in_range` aceita qualquer casa do perímetro (`_monster_2x2_melee_attack_tiles`, também as diagonais), `handle_attack_impl` aceita o herói ao lado de qualquer um dos 4 quadrados e `handle_mestre_atacar_monstro` testa o footprint do alvo — provado com as 16 criaturas 2×2 (`ciclope`, `grotao`, `garaloux_*`, `molochus_*`, `jacare`, `tirano_da_mata`, `tiranossauro_rex`, `gigante_*`…) em 4 direções e todas as casas ao redor. **O defeito estava no clique do cliente:** o raio do 3D (`get3DTile`) só enxerga o piso, então apontar para o corpo de um modelo alto caía numa casa vizinha, e o ataque exigia a casa exata, sem tentar o quadrado que o herói alcança. Agora `_casaDeAtaqueDoMonstro(monster, me)` escolhe, entre os quadrados da criatura, o mais próximo que o herói alcança; `_clickTileAtaque` e `_aimHoverAttack` usam essa casa quando o quadrado clicado é da criatura (clicar em qualquer quadrado vale), `get3DHeroAtPointer` deixa o Mestre mirar o herói pelo corpo do modelo (mira do Mestre, hover e clique normal na partida real; antes só na mesa de teste) e `_casaDoCorpoSobPonteiro3D` converte o ponteiro sobre a criatura na casa do corpo dela. **A regra de alcance do herói não mudou** (só faces ortogonais; diagonal só com arma de alcance, como mangual, lança curta e cajado). Teste: `node tools/test_alvo_criatura_grande_cliente.js`.


### Armaduras comuns mágicas +1 a +3

`SHOP_ARMORS` gera variantes mágicas das armaduras comuns e das sete famílias com variantes de material. O encantamento soma +1, +2 ou +3 à CA da peça de origem e mantém classe permitida, categoria, material, corrosão e demais efeitos. Escudos e armaduras nomeadas/especiais não entram nessa família. Acréscimos de preço sobre a origem: 550, 1.500 e 3.500 moedas, respectivamente; a Cota de Malha +1 existente (650 contra 100 da cota comum) ancora o primeiro valor. As imagens douradas em `assets/itens/magicas/*_magica.png` são baseadas nas nove silhuetas originais; cada arte é compartilhada pelos três níveis e pelas variantes de material da mesma família. `city_shops.json` lista as variantes nos oito ferreiros, `src/lang/catalogo.js` contém nomes e descrições PT/EN e `tools/export_catalog.py` exporta `armor_magic_bonus` ao editor. Teste: `python -X utf8 tools/test_armaduras_magicas.py`.

### Escudos comuns mágicos +1 a +3

`SHOP_ARMORS` também gera três níveis de encantamento para os quatro escudos comuns e suas doze variantes de material. O bônus soma à CA de origem, sem alterar redução de dano, classe permitida, material, corrosão ou outros efeitos. Escudos mágicos nomeados permanecem separados. Os acréscimos de preço são os mesmos das armaduras: 550, 1.500 e 3.500 moedas. Quatro PNGs dourados em `assets/itens/magicas/escudo_*_magico.png` derivam das silhuetas originais e são compartilhados pelos níveis e materiais de cada família. Todos os níveis estão nos oito ferreiros; o exportador inclui `shield_magic_bonus`. Teste: `python -X utf8 tools/test_escudos_magicos.py`.

### Armas padrão mágicas +1 a +3

`SHOP_WEAPONS` gera os bônus genéricos +1, +2 e +3 para 25 armas padrão, com acréscimos de 500, 1.500 e 3.500 moedas ao preço-base. `Espada Mágica` (+1/+2/+3) reaproveita os três itens existentes para Espada Curta; `Lança Enorme Mágica` existente é o +1 da Lança Enorme, com +2/+3 novos. As variantes mantêm perfil, habilidade, corrosão e restrições da arma-base; `WEAPONS` recebe a cópia de combate correspondente. `weapon_magic_bonus` é exportado ao editor. As armas do catálogo usam PNGs dourados em `assets/itens/magicas/armas/`, derivados das artes de origem e sem alterar os arquivos originais. Os 25 PNGs das armas-base mágicas ficam diretamente na pasta e as demais 221 artes únicas ficam em `catalogo/`; `_magic_weapon_icon` associa as variantes +1 a +3 e `_gilded_catalog_weapon_icon` associa os demais itens do ferreiro. O Machado Duplo Mágico +1/+2/+3 compartilha `assets/itens/magicas/armas/machado_duplo_magica.png`, derivado do PNG-base com aura dourada e transparência RGBA. A geração de nomes usa o masculino "Mágico" para a família Machado Duplo; nomes localizados e entradas antigas do editor seguem a mesma concordância. Testes: `python -X utf8 tools/test_armas_magicas_padrao.py` e `python -X utf8 tools/test_machado_duplo_magico.py`.

### Servo do Senhor da Morte: ataques e habilidades da criatura (2026-12-17)

O servo com ficha completa ataca à distância: vale o alcance de qualquer ataque (`handle_atacar_animado`) e `_monster_execute_attacks` só desfere os que alcançam. Animar Mortos básico continua corpo a corpo. As habilidades vêm de `_habilidade_do_servo` (ficha + `monster_spells`); só passam as que têm efeito do lado do dono. **Novidade de habilidade de monstro que só a IA executa não aparece no servo**: acrescente o executor em `handle_usar_habilidade_animado`, o id em `SERVO_HABILIDADES_PROPRIAS` e o espelho `GS.habilidadesDoServo` (`src/gameState.js`). Ficam de fora: provocação e instrumento do Bardo, esconder-se, armadilha do Bandido, dominar/conjurar mortos e a maldição que só mira heróis. As recargas do servo andam 1 por vez dele (`_recargas_do_servo`). Testes: `python -X utf8 tools/test_servo_senhor_morte.py` e `node tools/test_servo_senhor_morte_cliente.js`.

### Mapas da cidade e do mundo em telas táteis (2026-12-12)

Em telas com ponteiro tátil e até 820 px, os nomes dos locais usam unidades relativas ao
quadro do mapa (`cqw`), com limites mínimos/máximos e fallback em `vw`; nomes longos são
truncados para manter a ilustração visível. Pontos próximos recebem lado e leve deslocamento
vertical para reduzir colisões, com pequenos traços conectores. Os marcadores preservam área
de toque mínima de 44 px; no celular, um primeiro toque abre um cartão fixo com nome, detalhe,
ação e fechar, mantendo a ação original atrás de uma confirmação explícita. No computador,
clique continua abrindo diretamente. Mapas da cidade, mapa-múndi e prévias de local/aventura
ganharam zoom por botões e gesto de pinça; o arraste move a imagem quando ampliada. Controles e
cartões ficam fora da camada transformada; zoom, pan e seleção são estado apenas do cliente, sem
mensagens ou carga adicionais no servidor. Implementação em `game.js`, `game.css` e textos PT/EN
em `src/lang/interface.js`.

### Ajuda de gestos para celular (2026-12-10)

`#battlefield-touch-help` abre a ajuda de toque em qualquer partida. Na primeira entrada em `screen-game`, `_mostrarAjudaGestosCelularUmaVez` mostra a janela só em dispositivos com `pointer: coarse`; o fechamento grava `lfh_mobile_touch_help_seen` no `localStorage`. Se o armazenamento estiver indisponível, a proteção em memória impede reabertura automática na mesma sessão. A ajuda distingue toque/arrasto/zoom do tabuleiro 2D, toque e gestos de câmera 3D, toque prolongado parado em monstro visível para abrir a inspeção, a bússola de quatro direções ortogonais ao encerrar turno e o botão ☰ do painel. Textos PT/EN em `src/lang/interface.js`; CSS da janela e botão no HUD em `game.css`. Sem tráfego ou estado no servidor.

### Escala e rolagem móvel (2026-12-11)

O controle **Tamanho da interface** em Acessibilidade altera a raiz tipográfica de celulares (85–125%, passos de 5%), guardada localmente em `lfh_mobile_ui_scale`. Isso redimensiona a tipografia e medidas CSS em `rem`; não altera o canvas nem o zoom do tabuleiro. `game.css` limita diálogos móveis à altura dinâmica (`dvh`) menos as áreas seguras, contém o overscroll e habilita rolagem inercial nos painéis e gavetas principais. Leve móvel controla resolução/efeitos gráficos separadamente da escala de interface.

### Cor da raridade e ponto de "novo" no inventário (2026-12-18)

**Raridade:** `GS.raridadeDoItem(item)` devolve `comum|incomum|rara|muito_rara|lendaria|null`. O texto `Raridade: X.` (ou `Rarity: X.`) da descrição, autorado nos itens mágicos, manda; sem ele vale o maior entre `price`/`buy_price`/`preco` (≥40 incomum, ≥150 rara, ≥600 muito rara, ≥2500 lendária; abaixo disso, comum). O inventário põe `data-raridade` no espaço (bolsa e equipado) e o CSS pinta a borda e o brilho em verde, azul, roxo e laranja; **comum não ganha cor**, para o que importa se destacar. A borda do tooltip do inventário segue a mesma cor. O `.inv-bagslot.usable` (verde) é posterior e vence a cor de raridade. **Novo:** `_route_acquired_item` (o funil de loja, loot, baú e chão) marca `novo: true` no item que **entra** na bolsa (não em pilha que só somou, nem ao desequipar); o espaço mostra um ponto dourado pulsante até o mouse passar, quando o cliente manda `item_visto {index}` (`handle_item_visto` tira a marca) e `_apply_gear_effect(equipping)` também a apaga. Testes: `python -X utf8 tools/test_item_novo.py` e `node tools/test_raridade_cliente.js`.

### Elemental conjurado segue a ficha da criatura (2026-12-23)

Um elemental por conjurador (o novo dispensa o anterior), sem duração. **O Ar conjurado sofre metade do dano físico (não é imune) e voa só até a altura 1**, onde o corpo a corpo o alcança (decisões do autor; `_ajustar_elemental_conjurado`). O que a ficha promete vale no servo: efeitos de acerto contra monstros (`_efeitos_de_acerto_em_monstro`: gelo, vento, onda/agarrão, que agora aceita servo como captor), Maré Viva e afogamento na janela pós-turno, Impacto Devastador só parado, Corpo Energético / Velocidade do Vento atravessam inimigos no caminho (sem parar em cima; espelho `atravessaInimigos` em `gameState.js`) e o voador sobe/desce (`alterar_altura {animado_id}`). Reduções e fraquezas da ficha valem uma vez só (`_ajustar_dano_elemental` só repete a imunidade). **Passiva nova de criatura que só a IA ou o alvo-herói tratam: ligue também no caminho do servo.** Teste: `python -X utf8 tools/test_elementais.py`.

**Turbilhão do Elemental do Ar:** ação com recarga de 2 rodadas, atinge os alvos em raio 1, causa 2d8 físico, Reflexos CD 13 reduz à metade. Falha causa dano total e remove o movimento do próximo turno. Sucesso não remove movimento. Regra vale tanto para a IA do inimigo quanto para o servo comandado; teste de área e salvamento em `tools/test_elementais.py`.

### Dispensar minion pela ficha (2026-12-23)

Cada ficha de minion (`#servos-fichas`) tem um ✕ que, após confirmação, manda `dispensar_animado {animado_id, heroi}` (`handle_dispensar_animado`). É **grátis** (decisão do autor), vale na vez do dono e na janela dos servos, e **não é morte**: sem explosão do Elemental de Fogo, XP ou saque, e nada volta (nem cadáver, nem custo). Libera os slots, solta quem o minion segurava e, se era o da vez, a vez passa. Refém e servo dominado não podem ser dispensados. Teste: `python -X utf8 tools/test_dispensar_minion.py`.

### Ataque do servo nunca é pulado em silêncio (2026-12-23)

`_monster_execute_attacks` é da IA e serve também o servo de ficha completa. As escolhas de IA (poupar um ataque que errou duas vezes ou que renderia 0) **não valem para servo comandado**: antes o golpe sumia, o ataque era gasto e o clique seguinte dizia "já atacou". Na IA, a troca de ataque só acontece com OUTRO ataque utilizável e vale só na rodada da falha e na seguinte (antes o monstro com um ataque só nunca mais atacava aquele alvo). **Novo motivo para o executor desistir de um golpe: recuse em `handle_atacar_animado` (`_servo_golpe_possivel`) antes de marcar `acted`.** Teste: `python -X utf8 tools/test_servo_senhor_morte.py`.

### Servo que perde a vez explica o motivo (2026-12-18)

Um servo com `perde_turno` (rede, fosso, Bordão crítico ou da Serpente, Tambor Rúnico, Força Descomunal, habilidade de monstro que imobiliza) abria a janela com `acted=True` e movimento 0, mas continuava sendo o servo da vez, e atacar respondia "este servo já atacou neste turno". Agora **`_perde_turno(alvo, motivo, detalhe)`** é o único jeito de marcar a perda (só servos/monstros guardam o `perde_turno_motivo`); ao abrir a janela o servo ganha `_perdeu_turno`, `_animado_pode_agir` o recusa (ele sai da fila como o dormindo ou o preso no redemoinho) e `_consumir_animados_travados` narra `narracao.servo_perde_a_vez` com o motivo (`narracao.servo_salto_<armadilha|bordao|serpente|tambor|forca_descomunal|habilidade|efeito>`; a armadilha cita o nome). Um servo único que perdeu a vez faz a janela nem abrir. **Efeito novo que tire a vez de um servo: use `_perde_turno` com um motivo, nunca `perde_turno = True` direto.** Teste: `python -X utf8 tools/test_servo_perde_turno.py`.

### Itens favoritos (2026-12-18)

Um item da bolsa ou equipado pode ganhar uma estrela (`favorito: true` na própria instância, então a marca acompanha o item ao equipar, guardar no baú ou passar a outro herói e persiste no save). **Favorito não pode ser vendido nem largado no chão**: `handle_shop_sell` (`_item_do_slot_de_venda`) e `handle_drop_item` recusam com `erro.item_favorito_nao_pode_vender`/`_largar`; guardar no baú e dar a um aliado continuam livres. Marcar/desmarcar é `alternar_favorito {source:'bag'|'gear', index|slot_key}` (`GS.alternarFavorito`, `handle_alternar_favorito`, ação livre; o desarmado não vira favorito). No inventário: **Alt+clique** no espaço, ou o botão ⭐ da barra da bolsa (`_modoFavorito`: enquanto ligado, cada clique marca/desmarca; serve para tela tátil). A estrela aparece no canto do espaço (`_estrelaHTML`) e a lista de venda da loja troca o botão Vender por ⭐. Teste: `python -X utf8 tools/test_favorito.py`.

### Equipar rápido com o clique direito (2026-12-18)

No computador, o clique direito num item da bolsa primeiro tenta **usar/ativar** (`_activateBagItem`: poção, pergaminho, arremessável) e, se o item não é de uso, **equipa na hora** pelo mesmo equipar rápido do duplo clique (`_quickEquipOrUseBagItem` → `quick_equip_from_bag`: o item que sai volta ao mesmo espaço da bolsa; bota em voo pede confirmação). Dentro do baú e em fichas somente-leitura nada muda. Em tela tátil o gesto segue sendo o duplo toque. O tooltip de item equipável da bolsa mostra a dica `ui.inv.dica_equipar_direito`.

### Comparar com o equipado no tooltip (2026-12-18)

O tooltip de um item da bolsa compara a **instância real** com o que está equipado, e não mais o catálogo estático: `GS.statsDoItem` soma, dos campos da própria instância (`ac_bonus`, `die`+`dmg_bonus`/`damage_bonus`, `atk_bonus`, `damage_reduction`, `effect`/`value` e `bonuses[]`), CA, dano médio, acerto, redução de dano e os atributos de `_STATS_COMPARAVEIS` (Força, Destreza, PV máximos, movimento, visão, iniciativa, fome/sede máx., CD das magias...). `GS.compararEquipamento(novo, atual)` devolve só as linhas que **diferem**, com seta verde (melhor) ou vermelha (pior). `_comparacoes` (inventoryModal) escolhe contra quê comparar: todos os slots equipados que aceitam o item (até 2, como os dois anéis; a arma usa a cópia completa de `player.weapon`) ou, se o slot está livre, o espaço vazio. **Efeito de item novo que deva aparecer na comparação = uma entrada em `_STATS_COMPARAVEIS` e a chave `ui.comparar.stat.<id>`.** Só vale para a bolsa (loja e baú seguem sem comparação). Teste: `node tools/test_comparar_equipamento_cliente.js`.

### Ordenar e buscar na bolsa (2026-12-18)

A bolsa do inventário (e a do baú) mostra no máximo 10 espaços por linha e rola a partir de 5 linhas (`.inv-bagbar`). Acima dela, `.inv-bagtools` traz a **busca** e o botão **Ordenar**. A busca é só do cliente (`_bagQuery`, sem acento nem caixa): esmaece a bolsa e realça os itens cujo nome contém o texto (`data-nome` do espaço; o tooltip limpa o `title`). O texto e o foco sobrevivem aos redesenhos do inventário; Esc limpa a busca antes de fechar. **Ordenar** envia `ordenar_bolsa` (`GS.ordenarBolsa`, `handle_ordenar_bolsa`): ação livre que ordena a bolsa por tipo (`_ORDEM_BOLSA`: armas, armaduras, escudos/munição, elmos, botas, anéis, acessórios, consumíveis) e, dentro do tipo, por nome, de forma estável e sem criar nem perder item. Teste: `python -X utf8 tools/test_ordenar_bolsa.py`.

### Inventário com altura limitada e rolagem (2026-12-19)

No computador, `.inv-body` (stats + inventário + atalhos) tem altura máxima `100dvh - 170px` (`--inv-rolagem-max`) e rola por dentro, na vertical e na horizontal, com barra fina dourada: a moldura não cresce mais com duas Maravilhas do Aventureiro (bolsa de até 50 espaços, bolsos e aljavas). O cabeçalho (título e botões) e os painéis Status/Atalhos ficam grudados no topo (`position: sticky`); o corpo começa 40 px abaixo da moldura para o logo não cobrir o título. A bolsa mantém a rolagem própria de 5 linhas, mas sem `overscroll-behavior: contain`, então a roda continua para a janela quando ela chega ao fim. Celular (≤680 px) e paisagem tátil seguem com a gaveta rolável de antes. **Painel de Status largura fixa (2026-12-19):** com os Atalhos ocultos a grade usava `max-content` para a coluna do Status, e a linha longa do veneno da arma ("Veneno ×3 — efeito…") a alargava até ~650 px; agora a coluna é `minmax(210px,250px)` e o texto do efeito quebra em linhas (`overflow-wrap:anywhere`). **Rolagem preservada (2026-12-19):** o inventário se redesenha por inteiro a cada ação (selecionar, equipar, usar), o que devolvia a janela ao topo. `_render` agora guarda a rolagem de `.inv-body`, Status, Atalhos e da bolsa (`_lerRolagem`) antes de trocar o HTML e a restaura no fim (`_restaurarRolagem`); `open()` zera (`_primeiraRender`), então reabrir começa do topo. Teste: `node tools/test_inventario_rolagem.js`.

### Pegar item com a bolsa cheia quando há bolso com unidades iguais (2026-12-19)

O servidor sempre mandou o item elegível para o bolso do cinto que já guarda unidades iguais (`_route_acquired_item_impl`), mesmo com a bolsa cheia; quem barrava era o cliente: o botão **Pegar** da janela do baú e do painel de loot de objetos ficava desabilitado com `bag.length >= bag_size`. Agora `GS.cabeNoBolso(player, item)` (espelho de `_utility_belt_stack_capacity`: 8 unidades por bolso nas Maravilhas Maior, Cinto Aprimorado e Cinto-Arsenal, 4 nos demais) libera o botão quando existe um bolso com o mesmo id e espaço. Pegar do chão e comprar já funcionavam. **Bolso vazio (2026-12-19):** o botão também abre quando o item é elegível e há bolso vazio num cinto que ainda não guarda esse item (mesma ordem do servidor: primeiro bolso do mesmo item com espaço, depois bolso vazio). Quem decide a elegibilidade é o servidor: `_cinto_elegiveis_ids()` vai no `game_state` como `cinto_elegiveis` (campo diferível, uma vez por conexão) e o cliente guarda em `cintoElegiveis`; o cliente não repete a regra. Item novo elegível entra na lista sozinho. Testes: `python -X utf8 tools/test_bolso_com_bolsa_cheia.py`.

### Vender o que está nos bolsos do cinto (2026-12-19)

A aba Vender do Mercador e do Ferreiro lista também cada bolso ocupado dos cintos equipados (`belt_<item1|item2>_<n>`, com a quantidade e o rótulo `ui.loja.tag.bolso_cinto`). `handle_shop_sell` vende **uma unidade por clique** (`_utility_belt_take_unit`: a próxima unidade assume o bolso e a última o esvazia), a `buy_price // 3` da unidade, e respeita o favorito (`_item_do_slot_de_venda` entende o slot de bolso). Cada bolso com mais de uma unidade ganha também **Vender todas** (`belt_<slot>_<n>_todos`: soma a unidade atual e as reservas, cada uma a `buy_price // 3`). As **aljavas** entram na lista (`quiver_<off_hand|item1|item2>_<n>`): a pilha de munição sai inteira, a um terço do valor proporcional ao pacote da loja (`_preco_venda_municao`: pacote de 10, ou de 5 nas incendiárias e explosivas; o cliente espelha em `_pacoteMunicaoLoja`), nunca projétil solto, que renderia mais do que custou. Só na cidade. Teste: `python -X utf8 tools/test_vender_do_bolso.py`.

### Arrastar itens no inventário móvel (2026-12-11)

Os slots de bolsa, equipamento, cintos e baú continuam sendo a origem/alvo do HTML drag-and-drop; no celular, segurar e arrastar um slot move o item e soltar num slot compatível reutiliza as validações e ações existentes. Os PNGs de item no inventário são explicitamente não arrastáveis e sem callout do navegador, para que o navegador não abra a imagem; toque longo/contextmenu em ponteiro coarse não ativa consumíveis. Botão direito no computador mantém a ativação rápida. Implementação em `src/ui/inventoryModal.js`; não altera servidor nem regras de itens.

### HUD móvel recolhível (2026-12-11)

Em telas táteis até 820 px, `#battlefield-left-hud` fica ancorado no canto inferior esquerdo, respeitando `safe-area-inset`. O HUD começa recolhido e deixa apenas `#battlefield-hud-toggle`; o botão alterna o painel completo, incluindo iniciativa, ajuda de gestos e `#battlefield-turn-tools`. Aberto, o conteúdo cresce para cima (`column-reverse`) e rola dentro da altura disponível. A regra também vale para paisagem baixa. O HUD desktop não muda; nenhuma ação ou dado é enviado ao servidor por esta alternância.

Quando Magias ou Habilidades abre no HUD móvel, `.tam-pop-movel-flutuante` é posicionado na viewport e tem rolagem interna limitada às áreas seguras. Enquanto ele está aberto, `#battlefield-turn-tools` não rola: o tamanho do popup não amplia o scroll do pai e fechar a lista após a seleção não salta o painel. `_barraPopHabilidades` e `_barraPopMagias` preservam o `scrollTop` da própria lista entre sincronizações do estado.

### Mini-ficha e bússola de direção no celular (2026-12-11)

No HUD recolhido, `#mobile-mini-sheet` mostra o retrato do herói local e as barras existentes de vida/fome/sede; a ficha só aparece em partida de herói no ponteiro tátil. O × oculta a mini-ficha; `#mobile-mini-sheet-restore` a reabre. A preferência `lfh_mobile_mini_sheet_hidden` fica no navegador. Ao expandir o HUD, a mini-ficha cede espaço à ficha completa. `#fab-end-turn` fica junto aos atalhos do canto inferior direito: ícone verde ⏭, habilitado/desabilitado pelo mesmo estado do `#btn-end-turn` e encaminhando o clique ao botão original para preservar validações, escolha de direção e encerramento autoritativo. A fileira de atalhos some enquanto `direction-choice-active` mantém a bússola visível. A bússola usa células de 44 px em retrato e 40 px em paisagem baixa, painel translúcido e direção selecionada com contraste forte. CSS e controles em `game.css`/`game.js`; rótulos PT/EN em `src/lang/interface.js`; sem tráfego novo ou alteração no servidor.

### Barra de ações contextual (2026-12-10)

`#turn-actions-bar` continua mantendo Magias, Habilidades, Itens, Desfazer, Esperar e Encerrar. As abas Magias/Habilidades recebem classes `is-context-ready`/`is-context-unavailable` a cada `_barraSincronizar`; Magias só conta como pronta se houver uma magia implementada, slot disponível e ação principal livre, conforme `_barraMagiaDisponivel`/`castarMagia`; Habilidades espelham `#skills-list`. Desfazer/Esperar refletem os campos autoritativos `pode_desfazer`/`pode_esperar`. Os ícones de magia/habilidade usam `is-ready` ou `is-off`, e o estado também é exposto por `aria-label`/`aria-disabled` (`ui.menuacoes.status_indisponivel`). A indicação é somente visual: menus seguem consultáveis e nenhum comando/recurso/regra mudou; Itens permanece neutro porque abrir o inventário não consome ação. CSS em `game.css`; não calcular disponibilidade por uma regra paralela.

### Saneamento de HTML no cliente e nas ferramentas (2026-12-09)

O CodeQL (aba Security) mantinha 143 alertas abertos, a maioria `js/incomplete-html-attribute-sanitization`: `_esc` escapava as cinco entidades, mas com `.split(...).join(...)` para aspas, forma que o CodeQL não reconhece como sanitização. Agora `_esc` usa só `.replace(/x/g, ...)` encadeados (mesmo resultado). **Escreva escape novo como cadeia de `replace` com regex global, não como split/join.** Outras correções: `_jsAspas(s)` (barra e aspa escapadas) para texto dentro de `'...'` de um `onclick` inline, sempre composto como `_esc(_jsAspas(id))` (primeiro o JS, depois o atributo HTML); `_textoDeHtml(html)` extrai o texto de um trecho de HTML por um `<template>` inerte (sem DOM, tira as tags até estabilizar, para `<<b>script>` não sobrar como tag); o ícone da barra de habilidades é remontado do id (`abilityIconHtml`), nunca copiado com `outerHTML` do botão do DOM; `rejoin` só reconecta em `ws:`/`wss:` (a sessão salva vem do localStorage); nas ferramentas, `esc` no preview 3D, no editor de história e no preview de itens, `_upload_server.py` só aceita nome `[A-Za-z0-9_-]` e confere que o arquivo fica na pasta, a regex de `migrar_interface_markup.py` deixou de ter alternativas sobrepostas (ReDoS) e os testes escapam regex por completo. **`js_teste_util` entende literais de regex** (o recorte de função por chaves já não confunde `/"/g` com início de string; antes, `_esc` com esse literal derrubava todo teste que a extraía). Teste: `node tools/test_saneamento_html_cliente.js`.

### Lição das Lendas do Bardo (2026-12-10)

A trilha do Bardo no Campo de Treinamento ganhou `treino_lendas` (ordem 12, logo depois de `treino_provocar`; a ponte `volta_bard` passou a 13): o jogador clica com o botão direito num `boneco_palha` (fraco a fogo ×2, em `[13,26]` da sala 43) e lê a ficha completa, que o Conhecimento das Lendas libera com um Bardo vivo. Nenhuma regra mudou: `handle_inspect_monster` só passou a emitir o verbo novo `inspecionar_monstro` (`LICAO_VERBOS`, `editor_guia_logic.js`, `editor.js` e a chave `ui.editor.masmorra.licao.inspecionar_monstro`) depois de enviar a ficha; sem lição pendente é um no-op. Dados por `tools/aplicar_fatia24_tutorial.py` (idempotente, encadeado em `aplicar_tutorial_missao.aplicar`); guia em `tools/tutorial_guia_bardo.py`. Teste: `python -X utf8 tools/test_tutorial_lendas_bardo.py`.

### Baú inicial do tutorial por classe (2026-12-11)

O baú de armas da abertura (`d['chests'][0]` em `tools/configurar_tutorial_salas.py`) entrega itens de treino por classe, com `tutorial_class`: Guerreiro, Chapéu do Explorador; Paladino, Escudo Grande e Chapéu do Aventureiro; Mago, Tiara Arcana e Anel de Proteção; Ladino, Bolsa de Bugigangas Mortais Pequena; Clérigo, Alforje de Explorador e Anel da Precisão; Bardo, Anel do Caminhante Incansável. As lições `fala_1`/`fala_2` falam em "item" (a tarefa aceita qualquer item) e o passo de equipar destaca o botão da bolsa, não um slot de arma. Todo herói já começa com arma equipada, então as lições de combate seguem iguais; a lição de resistência (`fala_res`) aceita qualquer arma cortante e o baú da sala 48 oferece uma `sword` a Mago, Ladino, Clérigo e Bardo. A de Fúria Berserker pede os dois golpes no mesmo alvo (destaque em `boneco_furia`). Teste: `python -X utf8 tools/test_tutorial_conteudo.py`.

### Equipamento inicial: Mago e Paladino (2026-12-11)

O Mago nasce com Manto de Linho Engomado (+2 CA, em vez do Manto de +1; CA inicial 13) e o Paladino com Anel de Proteção no `ring1` (+1 CA; `_STARTING_RING`, CA inicial 15). Quem já tem o personagem salvo não muda. O Manto de Linho Engomado conta como armadura real para a Corrosão Viva e a IA (`_tem_armadura` só exclui `cloak`); os testes do Devorador usam `mago_de_manto` para exercitar o Manto comum.

### Lojas ordenadas por preço (2026-12-11)

`_city_state_payload` passa cada lista de loja (Ferreiro: armas, armaduras e munição; Mercador, Arcanus, Templo e Taverna) por `_por_preco_crescente`: do mais barato ao mais caro, estável (preço igual mantém a ordem de cadastro), com o preço já ajustado pela cidade. As abas só filtram a lista recebida, então cada uma sai ordenada por dentro; `city_shops.json` e o editor não mudam e a aba Vender não é tocada. Teste: `python -X utf8 tools/test_loja_ordem_preco.py`.

**Taverna (2026-12-19):** `_taverna_ordenada` põe primeiro as quatro refeições de balcão (`meal_survival` sem `item_slot`: Refeição Simples, Banquete, Banquete de Comemoração e Grande Celebração), por preço, e depois o resto, também por preço. Só essas quatro mostram a nota `ui.loja.so_na_taverna` (consumidas na hora, não vão para a bolsa). O Banquete de Viagem tem `item_slot: bag`, então fica no segundo bloco.

**Alimentos nos bolsos do cinto (2026-12-19):** todo alimento/bebida portátil (item de bolsa com `effect` em `_EFEITOS_ALIMENTO_CINTO`: `food`, `ration`, `meal_survival`, `ale`, `ale_ac`, `wine`, `rum`, `hidromel`, `absinto`, mais Caldo Revigorante, Fermentado de Raízes e Fruto de Lúmen) cabe nos bolsos, com as mesmas regras de capacidade, pilha e uso de poções e rações. A refeição de balcão da taverna não tem `item_slot` e continua fora. **Comida nova de bolsa entra no cinto sozinha se usar um desses efeitos.** **Consumíveis do Mercador (2026-12-19):** também cabem nos bolsos Vela da Escuridão, Vela Reveladora, Lâmpada da Vigília Arcana, Ignus Fatus, Fata Morgana, Solução do Mecanismo, Moeda da Sorte e Cálice de Éter (`_EFEITOS_CONSUMIVEL_MERCADOR_CINTO`). A mira das iscas de ilusão leva a origem do bolso (`_iniciarMiraIlusao(kind, itemId, sourceInfo)`), senão o servidor procuraria a isca na bolsa. As Lâminas de Riposta ficam de fora: são uma pilha de até 10 lâminas usada como reação, não um consumível de uso único. Testes: `tools/test_cinto_utilidades.py` e `tools/test_cinto_utilidades_uso.py`.

### Capim seco (2026-12-09)

`capim_seco` é uma variante visual 1×1, atravessável e girável de `capim_alto`; os dois usam a mesma semente e geometria no gerador `tools/create_decoracoes_floresta_glb.py`, com paleta amarela/ocre/marrom no seco. PNG/GLB/BLEND têm origem no mesmo gerador. A reação de fogo do Chão de Palha é compartilhada por `_rx_chao_palha_em` em `terrain_reactions.py`: queima, propagação e remoção/fuligem aplicam-se também ao Capim Seco. Catálogo do editor por `tools/export_catalog.py`; modelo cliente em `DECOR_GLB_TYPES`.

### Estilo visual "tabuleiro de plástico" (2026-12-09, opcional)

Opção de aparência 3D, desligada por padrão: **chão de papelão** impresso e **paredes e decorações de plástico**. A escolha é por navegador (`localStorage["lfh_estilo_visual"]`, `original` | `plastico`); `?estilo=plastico` ou `?estilo=original` na URL vence e grava a escolha, e o seletor em ⚙️ → Configurações de jogo (`cfg-estilo-sel`) grava e recarrega a página (apagando `?estilo=` da URL, senão ele sobrescreveria a escolha). Tudo vive em `game.js` atrás de `_ESTILO_PLASTICO`; com ele falso o código é o de sempre. **Chão:** pisos `pedra*` viram papelão kraft (`_texPapelao`: fibras, manchas e filete de impressão); grama, terra e areia recebem `_sobreporPapelao` (véu kraft, escurecimento, fibras e filete, mantendo o `encoding` da textura de origem, senão lava a cor); água, lava, gelo e demais terrenos não mudam. **Paredes:** `MeshStandardMaterial` liso sem tijolo. **Decorações GLB:** `_plastificarGLB` troca os materiais ao carregar (emissivo e transparente ficam como estão). **Luz:** exposição ×0,8, tocha do herói 4,5 e halo de visão 11. **Não use `MeshPhysicalMaterial` com `clearcoat`:** medido numa mansão com 173 decorações, o render por quadro foi 15 ms contra 11 do original (~38% mais lento); com material comum a diferença some na variação (11,3–11,4 ms contra 10,9–11,6). **Chanfro (abordagem B):** com o estilo ligado, `wallGeo` é `_caixaChanfrada(T, TW, WH, TW, 0.05)` (44 triângulos: 6 faces, 12 tiras de aresta e 8 cantos, normal plana por face e UV planar), em vez do `BoxGeometry`; vale para as paredes e o entulho, que compartilham `wallGeo` e continuam agrupados em instâncias (mesmo número de chamadas de desenho; medido na mansão, 11,1 ms contra 11,25 do original). **Reflexos e sombras de contato (abordagem C):** `_criarEnvPlastico` gera por PMREM um mapa de ambiente procedural (céu em degradê e três janelas de luz em HDR); só as paredes e os GLB plastificados o recebem, por `envMap` explícito (`_ENV_INTENSIDADE` 0,55), não por `scene.environment`, para o piso, os terrenos e os peões não pagarem a leitura; `_envPlasticoAplicar` o reaplica aos GLB em cache a cada `init3D` (a textura é do renderer). `_aoAtualizar(nome, lista)` mantém uma `InstancedMesh` de halos escuros e suaves no chão (`aoParedes`, remontada em `_rebuildTileInstances` com as paredes visíveis, e `aoDecor`, no laço das decorações, só para as que não são pisáveis nem de chão/parede); halo = footprint + 0,64, transparente, sem escrever profundidade, no máximo 2 chamadas de desenho. O halo fica na altura do topo do piso plano (0,236) e não acompanha degraus de elevação. Medido na mansão em quatro cargas alternadas: original 12,4 e 13,1 ms, plástico 13,7 e 12,9 ms (dentro da variação entre cargas, que passa de 1 ms). **Borda de papelão nas peças de piso:** as texturas de papelão (`_texPapelao`, `_sobreporPapelao`) são um **atlas**: a arte impressa no quadrado de cima (v de 0,2 a 1) e a borda do papelão (`_pintarBordaPapelao`: capas lisas e flautas do miolo ondulado) na faixa de baixo (v de 0 a 0,2, `ATLAS_BORDA`). Os pisos com textura de atlas (`mat.map._atlas`: pedra, grama, terra e areia; **r128 não tem `userData` em `Texture`**, por isso a marca é `_atlas`) usam `floorGeoPapel` = `_caixaChanfrada(T, TW, TH, TW, 0.03, true)`: topo e fundo leem a arte, laterais e chanfros leem a borda; os demais pisos (água, lava, gelo...) seguem com o `BoxGeometry`. A borda aparece no fim do chão (onde o tabuleiro encontra a mesa ou a névoa) e em cada casa pelo chanfro; em plataformas altas a faixa estica na vertical. Medido na mansão: plástico ~13,3 ms contra ~12,5 do original em seis cargas (dentro da variação entre cargas). Teste: `node tools/test_estilo_plastico_cliente.js`. Design: `docs/superpowers/specs/2026-12-09-estilo-tabuleiro-plastico-design.md`.

### Ficha do monstro flutuante (2026-12-09)

A ficha completa do monstro (tecla **C**, só o Mestre) deixou de ser um modal escuro de tela cheia e virou uma janela solta e translúcida, `#ficha-monstro-flutuante`, com a mesma lógica pura do painel do Mestre (`MestrePainel`: arrastar pela barra, redimensionar, minimizar, encaixar na borda, opacidade 0–100%, A−/A+), posição própria em `localStorage["lfh_ficha_monstro_janela"]` (padrão: canto esquerdo). Abre **só com C** (C alterna; funciona na mesa do editor e na partida real) e depois acompanha o monstro selecionado: `_fmAtualizar(state)` roda a cada estado do painel do Mestre (`renderMasterPanel`) e a cada `_redrawMasterSelection`. Os menus H e M não a fecham mais. Conteúdo denso, sem seção vazia: faixa de vitais, atributos em chips, **Equipado** (cada peça com o efeito curto), **Efeitos ativos** (poções com rodadas restantes; o que acaba em 1 rodada fica destacado), ataques, habilidades, magias, defesas em chips, bolsa compacta. A conta é pura, `GS.fichaMonstroResumo(m, rodada)` e `GS.efeitosDoItem(item)`: o bônus de atributo aparece como `FOR 10 (+2🧪·1r)` somando equipamento (🎒), poção (🧪) e subtraindo veneno (☠️); a **CA efetiva** = `m.ac` (que já inclui o `ac_bonus` do equipamento) + ganho do modificador de DES por equipamento/poção − perda por veneno, espelho de `_ca_veneno_atributo`, com a origem no tooltip e no chip. **Mudou a regra de bônus de atributo/CA do monstro no servidor, mude o espelho.** Textos novos: `ui.ficha.flut.*`, `ui.ficha.ef.*`, `ui.dano_tipo.*`. Testes: `node tools/test_ficha_monstro_resumo.js` e `node tools/test_ficha_monstro_flutuante_cliente.js`. Spec: `docs/superpowers/specs/2026-12-09-ficha-monstro-flutuante-design.md`.

### Abas da loja do templo (2026-12-09)

No modal da loja (`openShop` / `_renderShopItems` em `game.js`), as abas do Templo são Poções, Equipamentos, Outros itens e Serviços. Classificação: poções por `item_type === "potion"`; equipamentos por `item_slot` exceto `"bag"`; serviços por `effect` (`full_heal`, `bless`, `cleanse`); itens portáteis restantes, como Água Benta e Lágrima da Última Luz, ficam em Outros itens. Assim itens consumíveis com `item_slot: "bag"` não entram na aba Equipamentos. Rótulos em `src/lang/interface.js`.

### Botas de Investida (2026-12-09)

`botas_investida` custa 800 moedas, ocupa o slot de botas, pode ser usada por qualquer herói e está no estoque dos oito Mercadores (`city_shops.json`). Em cada movimento bem-sucedido, `_registrar_passo_investida` acompanha casas consecutivas na mesma direção no turno atual; depois de 1–3 casas retas, o próximo ataque corpo a corpo que acertar ganha +1d4 de dano físico e tenta empurrar o alvo uma casa (`_aplicar_botas_investida`, `_empurrar`). Erro não consome; no acerto inicia recarga de 5 rodadas. O trecho de 4 ou mais casas não habilita a bota. Ícone: `assets/itens/botas_investida.png`; nomes e descrição em `src/lang/catalogo.js`, narração em `src/lang/narracao.js`.

### Bônus de atributo do equipamento no monstro (2026-12-09)

Anel da Águia, do Touro de Ferro, do Tigre etc. (`effect` de atributo `str_`/`dex`/`con_`/`int_`, também em `bonuses`) não mexiam na ficha do monstro: `_contribuicao_equipamento_monstro` só somava CA, ataque, dano, visão, PV, movimento e magia. Agora devolve também `attrs`, guardado em `_equip_aplicado["attrs"]`, e `_bonus_atributo_pocao` o soma ao das poções: o score bruto não muda e FOR/DES/CON/INT derivam ao vivo (dano, CA, Reflexos, visão, Fortitude, PV máximo via `_sincronizar_hp_pocao`, chamado ao vestir/tirar). A ficha mostra `(+N)` ao lado do atributo. **Bug junto:** `_campo` de `_recalcular_equipamento_monstro` não zerava o bônus quando o total virava 0, então tirar o Anel do Vigia/da Águia deixava a visão aumentada. Teste: `python -X utf8 tools/test_equip_atributos_monstro.py`.

### Poções de voo, velocidade, mira e vento no monstro do Mestre (2026-12-09)

Poção de Voo (`flight_potion`), Velocidade (`speed`), Mira do Falcão (`archery_potion`) e Essência do Vento Favorável (`ranged_range_potion`) agora funcionam no monstro, com as chaves de estado do herói (`voo_pocao_rodadas`, `velocidade_*`, `mira_falcao_rodadas`, `essencia_vento_rodadas`). **Mira:** +2 no acerto em ataque de arco/besta/arremesso (`_ataque_projetil_monstro`, via `_projetil_de`). **Vento:** +2 de alcance nesses ataques (`_monster_attack_in_range`) e no arremessável do item; espelho no cliente em `_alcanceMiraMestre`. **Voo:** guarda o estado de voo anterior em `_voo_antes_pocao`, dá `altura_max` 10 por 10 rodadas e, no fim, devolve o estado e pousa sem dano (`_encerrar_voo_pocao_monstro`). **Velocidade:** reusa `_executar_velocidade`; o movimento do turno dobra (`_movimento_turno_monstro`, nos dois preparos de janela) e há UMA ação principal extra por turno: `_principal_bloqueada`/`_abrir_acao_extra` substituem os gates de `_master_acted`, e `master_manual.acao_extra` avisa o cliente. Duração anda em `_processar_pocoes_diversas_monstro` (prólogo). Testes: `python -X utf8 tools/test_pocoes_restantes_monstro.py`.

### Poções de atributo no monstro do Mestre (2026-12-09)

Gole do Gigante (`strength_potion`, FOR), Bote da Serpente (`dexterity_potion`, DES), Elixir do Cavalo de Ferro (`constitution_potion`, CON) e Sabedoria Líquida (`intelligence_potion`, INT) agora funcionam no monstro (`POCOES_ATRIBUTO`, `_aplicar_pocao_atributo_monstro`). Como o veneno que reduz atributo, o **score do monstro não muda** (Fúria, agarrar e outras regras o leem): o bônus mora nas MESMAS chaves do herói (`gole_gigante_rodadas/_bonus`, `bote_serpente_*`, `elixir_cavalo_ferro_*`, `sabedoria_liquida_*`) e tudo é derivado ao vivo: FOR vira dano (`_pen`), CON vira Fortitude e PV máximo (`_sincronizar_hp_pocao`: sobe e repõe a vida, no fim só devolve o máximo e limita a vida atual; ganho do mod x ND), DES vira Reflexos e CA (`_ca_veneno_atributo`, que agora também soma o ganho) e INT vira Vontade; DES e INT entram na visão (`_get_raio_visao_monstro`). Bônus `1d4+1` do item e duração `1d6+4`; beber de novo renova a duração sem empilhar o bônus. A duração anda no prólogo do monstro (`_processar_buffs_atributo_monstro`, junto da Barreira Arcana), então vale para a IA e para a janela Manual. Veneno e poção no mesmo atributo se somam. Cliente: `_EFEITOS_ITEM_MONSTRO` (espelho da tabela do servidor) e chips `ui.mestre.status.<id>` em `statusTemporariosMonstro`. **Limite conhecido:** o número de CA do cartão do monstro é o da ficha e não sobe com o Bote da Serpente (o servidor usa o valor com o bônus nos ataques), como já acontecia com a redução de DES por veneno. Testes: `python -X utf8 tools/test_pocoes_atributo_monstro.py`, `node tools/test_mestre_itens_cliente.js` e `node tools/test_status_temporarios_monstro_cliente.js`.

### Inventário do monstro maior (2026-12-09)

O inventário do monstro (ficha do Mestre e menu 🎒 Itens da barra) estava pequeno demais para ler (células de 76 px, ícone de 26 px, nomes em 9,6 px). Agora as células têm no mínimo 108 px (altura 92 px), o ícone 44 px (emoji 2rem), o nome .8rem, o rótulo do espaço .68rem e as quantidades/atalhos .76rem. O menu Itens abre mais largo e mais alto (`.tam-pop-inv`: 440 px e 76vh, ligada por `_barraMestrePop` só quando o menu é Itens). A barra de ações em si não mudou de tamanho. Teste: `node tools/test_inventario_monstro_tamanho.js` (mínimos de tamanho de letra/ícone/célula: não reduza sem motivo).

### Dar item a um monstro na partida real (2026-12-09)

Antes só a mesa do editor (`test_mode`) dava item de catálogo a um monstro, de propósito (item de graça numa campanha parecia trapaça). Agora o Mestre também faz isso numa partida real, pela aba **🎒 Itens** do painel (só aparece fora da mesa do editor, onde a aba Cena já cobre). Decisões do autor: o item **cai no saque** normalmente (o saque já leva à parte a bolsa e o que o Mestre vestiu, `_do_mestre`), vale **a qualquer momento** com a partida em andamento e **só o Mestre** pode. Servidor: `handle_mestre_cena_dar_item` passou a exigir `_mestre_itens_autorizado` (pid == `master_pid` e `phase == "playing"`), em vez de `_cena_autorizada` (que exige `test_mode`); as demais ações da Cena (criar, remover, teleportar, PV, largar) **continuam só na mesa do editor**. Mesmo teto de bolsa (`MONSTRO_BOLSA_MAX`), mesma recusa de item que o monstro não carrega e mesmo recálculo da ficha ao vestir. O catálogo NÃO vai no `game_state` (os jogadores também o recebem): a aba o pede por `mestre_premio_catalogo` e recebe `premio_catalogo` só o Mestre (`window._premioCat`, o mesmo do prêmio manual, com as categorias `c` e `m`). O seletor (categorias, busca, lista, dar) é `_mpSeletorItens`, compartilhado com a aba Cena. Testes: `python -X utf8 tools/test_mestre_itens_partida.py` e `node tools/test_mestre_itens_partida_cliente.js`.

### Lista de monstros agrupada por sala (2026-12-09)

A aba Monstros do painel do Mestre agrupa a lista por sala (`room_id`), na ordem das salas do mapa: cabeçalho "Sala N" (com "entrada" ou "chefe" conforme o `role` da sala), contagem de monstros e de acordados, e clique para recolher/expandir (estado em `window._mgrupoFechado`, que sobrevive aos redesenhos). Sala sem monstro (ou sem nenhum que passe pelo filtro) não aparece; monstro de sala desconhecida vem depois e o sem sala vem por último. O agrupamento é puro, `GS.agruparMonstros(monstros, salas)`, e roda DEPOIS do filtro (`GS.filtrarMonstros`), então busca, modo e "só acordados" continuam valendo. Só muda o que a lista mostra: seleção em lote e envio ao servidor são os mesmos. Teste: `node tools/test_mestre_filtro_monstros_cliente.js`.

### Itens por categoria na aba Cena (2026-12-09)

A aba 🎬 Cena do Mestre separa os itens em abas-botão: Armas, Escudos e mão secundária, Armaduras, Elmos, Anéis, Botas, Mágicos e Consumíveis (cada uma com a contagem). Antes era um seletor "Equipamento/Consumível" com os 80 primeiros itens do catálogo, então armaduras, anéis e botas só apareciam digitando a busca. `_cena_catalogo` agora manda em cada item `c` (categoria, pelo slot que `_slot_de_equipamento_monstro` devolve, mapa `_CENA_CATEGORIA_POR_SLOT`) e `m` (mágico: `_item_magico` = marca `magical`, campo de efeito especial de `_CENA_CAMPOS_MAGICOS` ou palavra de magia/runa na descrição), mantendo `t` (e/c) por compatibilidade. **Mágicos não é categoria do item:** `GS.cenaItens(state, filtro, 'magico')` junta o equipamento marcado `m`; consumível nunca entra. A lista mostra até 400 itens e a busca vale dentro da categoria; "Dar vestido" só aparece para categoria equipável (`GS.cenaCategoriaEquipa`). A heurística de mágico é aproximada (não há campo único no catálogo): item que ficar na categoria errada se corrige em `_item_magico`. Testes: `python -X utf8 tools/test_cena_categorias.py` e `node tools/test_mestre_cena_cliente.js`.

### Painel do Mestre flutuante (2026-12-09)

`#hud-mestre` virou janela solta: arrasta pela barra, redimensiona pela alça do canto, minimiza (▁ ou duplo clique na barra) e esconde (✕); escondido, sobra a pílula "🎲 Mestre · G". A tecla **G** alterna aberto ↔ oculto (só o Mestre, fora de campos de texto). O fundo é translúcido com desfoque e a barra tem o controle de opacidade (25–100%, padrão 60%); botões e abas herdam a sombra de texto, senão sumiam sobre chão claro (o mesmo problema de 2026-12-06). Posição, tamanho, estado, opacidade e tamanho da letra ficam em `localStorage["lfh_mestre_janela"]`. **Legibilidade (medida em 2026-12-09):** o texto original tinha 8–11,5 px e o cinza `#888` dava 1,6:1 sobre chão claro. Agora o conteúdo recebe `zoom` (`fonte`, padrão 1,3, passos de 0,1 entre 1 e 1,6, botões A−/A+ na barra; a barra não escala) e o fundo usa `backdrop-filter: blur(6px) brightness(.55)`, que escurece o que está atrás: o contraste do texto fica em 6,6:1 ou mais sobre chão claro e escuro. **Encaixe:** ao soltar a janela a até `LIMITES.encaixe` (28 px) de uma borda ou canto, `MestrePainel.encaixar` a gruda nela (margem de 8 px; no topo, `LIMITES.topo` = 56, abaixo da barra superior do jogo, senão cobriria os botões do cabeçalho). Enquanto arrasta perto da borda, a janela ganha `mp-encaixando` (contorno dourado e faixa no lado). Só o arrasto pela barra encaixa; redimensionar não. A janela não "lembra" que estava na borda: se a tela mudar de tamanho ela só é reposta para dentro da tela. O painel redefine `--text`, `--text2` e `--gold` (mais claros que os do jogo) só dentro de `#hud-mestre`. Texto novo no painel não deve ficar abaixo de ~.6rem antes do zoom. A opacidade também vai para `--mp-alpha` na raiz (`_mpAplicarJanela`): o cartão da vez e as abas da barra do Mestre (`body.modo-mestre #turn-hero-hud`, `.tam-tab`) usam `--mp-alpha` + .2/.1, então seguem o controle da barra em vez de ficar opacos. O Goblin simples (`goblin`) tem retrato em `_retratoDoAtor`; tipo sem retrato mapeado cai no emoji. A lógica pura (limites, ajuste à tela, estados) é `src/mestrePainel.js` (`window.MestrePainel`); `game.js` (`_mpGarantirJanela`, `_mpAplicarJanela`, `_mpAlternarG`) só liga eventos. `renderMasterPanel` agora reescreve só `#hud-mestre-conteudo`: a barra vive num esqueleto criado uma vez. Teste: `node tools/test_mestre_painel_cliente.js`. Spec: `docs/superpowers/specs/2026-12-09-mestre-painel-flutuante-design.md`.

### Olfato Aguçado e Faro Implacável (2026-12-09)

`_monstro_ignora_ocultacao` (Olfato Aguçado: Lobo Cinzento, Lobo Alfa, Lobisomem, Lobisomem Alfa, Rato Gigante; Faro Implacável: Minotauro e Minotauro de Elite) deixa a criatura mirar, perseguir pelo rastro e (no Mestre) atacar herói oculto por Invisibilidade, Esconder nas Sombras ou Vela; ela ainda precisa de raio e linha de visão. Não tira do herói a vantagem nem o Ataque Furtivo da ocultação (decisão do autor). O Lobo Cinzento tem uma sobrescrita no `monstros_personalizados.json` que vale no jogo: habilidade nova de lobo vai nos dois lugares. Teste: `python -X utf8 tools/test_olfato_agucado.py` (roda a IA real).

### Atacar invisível (2026-12-08)

Herói: a magia/poção de Invisibilidade (`invisivel_magico`), a Vela (`oculto_vela`) e o Esconder nas Sombras (`invisivel_sombras`) dão **vantagem** no ataque básico (`_modificadores_ataque_heroi`) e no Ataque Giratório; os três também ativam o **Ataque Furtivo** do Ladino (`_verificar_ataque_furtivo`). Quem enxerga pela Visão do Oculto anula os dois. Monstro: `_ocultacao_completa` já dava vantagem e o furtivo de ficha a qualquer ocultação; a IA do Assassino Goblin e do Bandido passou a tratar a invisibilidade mágica como já escondido (antes gastava o turno tentando se esconder), e o Ataque das Sombras do Bugbear (`_ataque_das_sombras_ativo`) liga também com ela. Teste: `python -X utf8 tools/test_invisivel_ataque.py`.

### Frente dos modelos 3D por arquivo (2026-12-08)

Cada `.glb` de criatura foi exportado com o rosto numa direção. A frente agora é DADO, por arquivo: `src/frentesModelos.js` define `window.FRENTES_MODELOS = {"assets/models3d/monstros/lobo.glb": 90, ...}` (graus a mais: 0, 90, 180 ou 270), carregado pelo `index.html` antes do `game.js`. `_monsterFacingToRotY(facing, img, tipo, glbPath)` = `_facingToRotY(facing)` + `_frenteModeloGraus(glbPath)`; arquivo sem entrada usa `FRENTE_PADRAO_GRAUS` (90). As cinco listas por nome (`movementFront`, `leftQuarterTurn`, `extraQuarterTurn`, `legacyFront`, Mago das Trevas) saíram; a migração gerou a tabela com o mesmo giro para todas as combinações reais de tipo/imagem/modelo (589 verificações). **As notas antigas abaixo que citam "está em `movementFront`" valem como histórico: hoje o lugar é a tabela.** Ferramenta: `tools/frentes.html` (atalho "🧭 Frentes 3D" no editor) mostra cada modelo numa casa, de lado, com a seta do movimento; ⟲/⟳/180° e "Ver andando"; Enter salva. Servidor: `list_model_fronts` (lista os `.glb` das pastas de criaturas, os `model3d` das fichas e quem usa cada um, lendo o mapa `_MONSTER_GLB_MODELS` do `game.js`) e `save_model_front {arquivo, graus}` (em `HANDLERS_ESCRITA`; valida `.glb` existente dentro de `assets/`). **Modelo novo de criatura: defina a frente na ferramenta** — `tools/test_frentes_modelos.py` falha se um `.glb` em uso não estiver na tabela. Testes: `python -X utf8 tools/test_frentes_modelos.py` e `node tools/test_frentes_modelos_cliente.js`.

### Mesa do Mestre: contraste, fila engajada, selo e câmera (2026-12-06)

Os botões `.mp-linha` do painel do Mestre herdavam o preto padrão de `<button>` (contraste 1,25 sobre fundo escuro): agora declaram `color: var(--text)` e o estado `.off` fica a 0,65. Com a conexão no papel de Mestre o `body` ganha `modo-mestre` (em `handleGameState`), e o cartão da vez (`#turn-hero-hud`) e as abas da barra (`.tam-tab`) ficam opacos; translúcidos, sobre chão claro, "HP 9/9" e os rótulos sumiam. **Fila da mesa:** `_teste_combate_fila` só põe monstros engajados (`_mesa_monstro_engajado`): na sala de um herói de teste, à vista dele ou vendo-o, ferido, com pista de alvo ou sem posição; engajou, fica (`_mesa_engajado`). Antes todos os monstros do mapa abriam vez (39 atores no Calabouço da Morte). O selo do topo mostra de quem é a vez (`_rotuloVezMesa`, chaves `ui.hud.badge_mesa_*`), `_camJanelaMestre` leva a câmera ao monstro quando a janela Manual do Mestre abre (uma vez por janela, mesa e partida real) e o histórico do painel passa por `formatGMText` (o `**negrito**` saía cru). Testes: `python -X utf8 tools/test_mesa_fila_engajados.py` e `node tools/test_mesa_mestre_cliente.js`.

### Prévia de alcance dos ataques do monstro (2026-12-04)

No menu ⚔️ Ações do Mestre, passar o mouse (ou o foco) num ATAQUE da criatura acende no mapa as casas que ele alcança, sem armar a mira. O cálculo saiu de `_iniciarMiraMestre` para `_alcanceMiraMestre(spec)` (pura sobre o estado: perímetro 2×2, fileira da frente, ataque traseiro, linha, ataque à distância), então a prévia e a mira usam a MESMA regra do clique e do servidor. A prévia reaproveita o marcador e o limpador da do herói (`_previaAlcanceAtiva`/`_previaAlcanceLimpar`) e some com uma mira armada (`_aimSessionState.current`). Habilidades e magias com área ficam sem prévia por ora. Teste: `node tools/test_mestre_previa_alcance_cliente.js`.
### Prêmio manual do Mestre (2026-12-04)

Aba ⚠️ Mestre, seção 🎁: `mestre_premio {alvo, xp, ouro, item_id}` (`handle_mestre_premio`, só o Mestre, partida em andamento) dá XP, ouro e/ou um item a um herói vivo ou a `"todos"` (cada um recebe o valor CHEIO, não dividido). XP vai por `p["xp"]` + `_check_level_up`; ouro por `_ganhar_ouro` (Fortuna Roubada vale); item por `_resolve_reward_item` + `_route_acquired_item` (bolsa-primeiro) e, se não couber, o log avisa `mestre_premia_item_cheio`. Limites 0 a `PREMIO_MAX` (99999); pedido vazio, item inexistente ou alvo morto recusam. A lista de itens NÃO vai no `game_state` (revelaria o catálogo aos jogadores): o cliente a pede com `mestre_premio_catalogo` e recebe `premio_catalogo` só ele (`_cena_catalogo`). Filtro puro `GS.premioItens`. Testes: `python -X utf8 tools/test_mestre_premio.py` e `node tools/test_mestre_premio_cliente.js`.
### Rolagem livre do Mestre (2026-12-04)

Aba ⚠️ Mestre, seção 🎲: `mestre_rolar {expr, rotulo, secreto}` (`handle_mestre_rolar`, só o Mestre, partida em andamento). A expressão é lida por `_rolagem_ler` (termos `NdM` com M em `ROLAGEM_LADOS` = d4/d6/d8/d10/d12/d20, constantes, `+`/`-`, até 12 dados, 40 caracteres; precisa de ao menos um dado), então nada passa pelo `roll_dice` livre. Cada dado sai como um `dice_roll` (o último leva `total`) com o rótulo `expr · rótulo`: público = `broadcast` + linha no log; **secreta** = `send_to` só ao Mestre + `rolagem_mestre` (toast com o total, evento `GS.on('rolagemMestre')`). O painel guarda o texto em `window._rolagem` porque é redesenhado a cada estado. Teste: `python -X utf8 tools/test_mestre_rolagem.py`.
### Lista de monstros filtrável no painel do Mestre (2026-12-04)

Com mais de 3 monstros, a aba Monstros mostra busca por texto (nome ou tipo, sem acento nem caixa), filtro por modo de controle (Auto/Semi/Manual; quem não tem `control_mode` conta como Auto), "só acordados" e o botão "Selecionar os exibidos" (soma os acordados filtrados à seleção em lote). O filtro é puro, `GS.filtrarMonstros(monstros, {q, modo, acordados})`, e fica em `window._mfiltro` porque o painel é redesenhado a cada estado. Só muda o que a lista MOSTRA: dormentes continuam não selecionáveis e nada vai ao servidor. Teste: `node tools/test_mestre_filtro_monstros_cliente.js`.
### Desfazer movimento do monstro pelo Mestre (2026-12-04)

Na janela Manual, `mestre_desfazer_movimento {monster_id}` volta o monstro ao ponto anterior ao último comando de andar. Mesmo molde do desfazer do herói: `handle_mestre_mover_monstro_para` empilha em `_desfazer_mon[id]` uma cópia da ficha + `_desfazer_mundo()` e descarta se o monstro não andou; `_pode_desfazer_monstro` só vale se o mundo é o mesmo e as ÚNICAS diferenças na ficha são as de `DESFAZER_MON_CHAVES` (as do herói + `master_moves_left`, `_water_moves_left`, `_master_touched`, `_moved_this_turn`), então PV, ação gasta, status ou item pego bloqueiam sem lista de casos. **Chave nova que o passo do monstro mexer e não estiver na lista bloqueia o desfazer** (falha segura). A pilha zera a cada janela (`_preparar_janela_controle_monstro`). Vale para Mestre, Comando e Dominar Mente (`_manual_control_kind`). `master_manual.pode_desfazer` alimenta o botão ↶ da barra e o Ctrl+Z. Teste: `python -X utf8 tools/test_mestre_desfazer_monstro.py`.
### Fila de iniciativa conduzida pelo Mestre (2026-12-04)

`mestre_fila {acao, monster_id, ligado?}` (`handle_mestre_fila`, só o Mestre) mexe na fila que estiver valendo (`_fila_do_mestre`: `test_combat.queue` na mesa do editor, `initiative_order` na partida com Mestre): `adiar` manda o monstro ao fim da rodada, `pular` tira da rodada atual (volta na próxima, que remonta pela iniciativa), `agrupar` põe os monstros vivos do mesmo tipo que ainda não agiram logo depois dele, e `esconder` alterna `fila_oculta` (só some da coluna dos jogadores; não muda alvo, visão nem IA). Adiar, pular e agrupar só valem para monstro com índice maior que o atual (`erro.fila_ja_agiu`) e nunca mexem em herói, que tem o próprio Esperar. Cliente: na coluna de iniciativa, passar o mouse num monstro por agir mostra ⏭ ⤼ 👥 🙈 (`_filaMestreControles`); `GS.filaAgrupada` (pura) calcula o contador ×N dos vizinhos do mesmo tipo. Testes: `python -X utf8 tools/test_mestre_fila.py` e `node tools/test_mestre_fila_cliente.js`. Spec: `docs/superpowers/specs/2026-12-04-mestre-fila-iniciativa-design.md`.

### Montar cena na mesa do Mestre (2026-12-03)

Aba **🎬 Cena** do painel do Mestre, só na sala descartável do editor (`test_mode`) e só para o Mestre dela (`_cena_autorizada`; numa partida real seria trapaça). Seis mensagens `mestre_cena_*`: `criar_monstro {monster_type, tx, ty}` (nasce alertado e Manual; toda a pegada precisa estar livre, `_cena_pegada_livre`), `remover_monstro`, `mover_monstro` (teleporte), `set_pv` (entre 1 e o máximo), `dar_item {monster_id, item_id, onde: bolsa|vestido}` (equipamento vai para `equipment_bag_gear` ou já vestido com recálculo da ficha; consumível para a bolsa; teto `MONSTRO_BOLSA_MAX`) e `largar_item {item_id, tx, ty}`; remover e teleportar recusam enquanto o monstro tem a janela Manual aberta. O catálogo (`cena_catalogo`: 104 monstros e 559 itens, só id e nome) vai no `game_state` como campo diferível (`ESTADO_DIFERIVEL`), uma vez por conexão; o filtro de busca é puro (`GS.cenaMonstros`/`cenaItens`). Os cliques no mapa (criar, largar, teleportar) usam `window._modoCena`, tratado em `handleTileClick` como o modo de reforço. Correção junto: `_recalcular_equipamento_monstro` agora guarda `equipment_base_attacks` antes de trocar o ataque; sem isso, monstro sem equipamento de nascimento perdia o ataque natural ao vestir e tirar uma arma. Condições (sono, veneno, chamas) ficam para a próxima rodada. Testes: `python -X utf8 tools/test_mestre_cena.py` (15) e `node tools/test_mestre_cena_cliente.js`. Plano: `docs/superpowers/plans/2026-12-03-mestre-montar-cena.md`.

### Controle temporário de herói — Comando sobre herói (2026-12-03)

Mecanismo genérico para um herói ficar sob controle inimigo por UMA vez. O gatilho é o Comando da Harpia (`_executar_comando`, IA e Mestre): o herói que falha em Vontade recebe `room._tomar_controle_heroi(hero, harpia_id)`. Se quem comandou morrer antes da vez do herói, `_iniciar_controle_heroi` desfaz a marca (`narracao.comando_se_desfaz`); herói já marcado não é alvo de outro Comando nem do Encanto. A marca `hero["controle_inimigo"] = {por, modo, ativo}` vira `modo` quando a vez do herói abre (`_iniciar_controle_heroi`, no fim de `_start_initiative_player_turn`): **com Mestre conectado** (`_mestre_ativo()`), o `master_pid` vira `hero["controlador"]` (a procuração do Solo com grupo; `heroi_da_acao` traduz as mensagens do Mestre, que o cliente já manda com `heroi`) e o dono fica travado (`_bloqueado_por_comando` no dispatcher do `handler`, erro `erro.heroi_sob_comando`; só leitura passa); **sem Mestre**, a IA joga (`_ia_joga_heroi_comandado`: vai pelo `_bot_caminho` até o aliado vivo mais próximo, ataca uma vez e encerra a vez), numa tarefa criada em `_activate_initiative_actor` como a fera da licantropia. `_reset_fim_turno_jogador` e `_player_dies` limpam a marca e devolvem a procuração original; se o Mestre cai no meio, a IA termina a vez (`_on_master_disconnect`). O herói ataca aliado por `_heroi_ataca_aliado` (d20 contra a CA, dano da arma pelo funil `_aplicar_dano_alvo`, ação principal gasta); a mensagem `attack` com `target_id` de aliado só vale sob controle ativo. Cliente: `resolveTileClick` transforma clicar num aliado ao alcance em ataque, `GS.heroiSobMeuControle`/`heroiSobComando`, `_heroiDeProcuracaoEmFoco` reconhece o herói comandado fora da mesa, `handleTileClick` deixa o Mestre jogá-lo e há a faixa "SOB COMANDO" no painel do dono. **Ainda fora:** magia/habilidade/item do herói comandado contra aliados (o Mestre usa os mesmos menus do herói, mas os alvos aliados só existem para o ataque básico), o Encanto vampírico, e conferência com dois clientes reais. Testes: `python -X utf8 tools/test_controle_heroi.py` (24) e `node tools/test_controle_heroi_cliente.js`.

### Monstro pega item do chão pelo Mestre (2026-12-03)

`mestre_pegar_item {monster_id, ground_id}` (`handle_mestre_pegar_item`): na janela Manual, o monstro pega um item de `ground_items` adjacente à pegada inteira (Chebyshev ≤ 1; 2×2 pega pelo canto), em ação livre. Equipamento vai para `equipment_bag_gear` (e o Mestre veste pela fatia anterior), consumível para `equipment_consumables`; ouro, munição e o que o monstro não carrega são recusados sem tocar no chão, e a bolsa tem teto `MONSTRO_BOLSA_MAX` (12, equipamento + consumíveis). No cliente, clicar numa casa com item ao alcance do monstro da janela (`GS.itemDoChaoAoAlcanceDoMonstro`, espelho da regra) manda pegar, com prioridade sobre andar até aquela casa. Testes: `python -X utf8 tools/test_mestre_pegar_item_monstro.py` e `node tools/test_mestre_pegar_item_cliente.js`. Só o Mestre manda pegar: a IA do monstro não pega item sozinha. Falta a fatia 4 (Comando sobre herói).

### Inventário completo do monstro do Mestre (2026-12-03)

O Mestre veste e tira equipamento do monstro na janela Manual, em ação livre: `mestre_equipar_item {monster_id, item_id}` move da bolsa de equipamento (`equipment_bag_gear`) para o corpo (`equipment_items`), o item do mesmo slot volta à bolsa (anel aceita 2) e arma de duas mãos recusa com escudo; `mestre_desequipar_item` faz o caminho inverso. A ficha muda de verdade por `_recalcular_equipamento_monstro(m)`: `_contribuicao_equipamento_monstro` soma o que o equipamento atual concede e a função aplica só a DIFERENÇA para `m["_equip_aplicado"]` (CA, ataque, dano, visão, PV máximo, movimento, CD e área de magia) e refaz `attacks` quando a arma muda; bônus de poção (`equipment_attack_bonus` somado por `handle_mestre_usar_item`), corrosão e outros ajustes ficam intactos, então equipar/desequipar 20 vezes volta à ficha original. **Mexer na ficha por outro caminho: não zere os campos `equipment_*`, some o delta.** O saque leva à parte a bolsa e o que o Mestre vestiu (`_do_mestre`); o equipamento de nascimento segue o saque de cada espécie. Cliente: `GS.inventarioMonstro` marca `equipavel` (bolsa) e `desequipavel` (slot), clique direito/duplo clique equipam e tiram, e `GS.statusTemporariosMonstro` lista invisibilidade, vela, barreira, resistências, visão no escuro, regeneração, bônus de poção e veneno nas armas (chips no inventário e no cartão). Testes: `python -X utf8 tools/test_equipamento_monstro_recalculo.py` (inclui golden de spawn dos 17 tipos em `tools/.golden_equip_monstro.json`), `python -X utf8 tools/test_mestre_equipar_monstro.py`, `node tools/test_inventario_monstro_cliente.js` [10] e `node tools/test_status_temporarios_monstro_cliente.js`. Falta a fatia 3 (pegar do chão) e a 4 (Comando sobre herói).

### Itens do monstro do Mestre = jogador (2026-12-03)

`handle_mestre_usar_item` só aplica efeitos de `MONSTRO_EFEITOS_ITEM` (cura, regeneração, bônus de ataque, antídoto, veneno, vela, as poções de Invisibilidade, Manto da Escuridão, Barreira Arcana e Resistência Elemental, que reusam os executores da magia, e — desde 2026-12-09 — as quatro de atributo: Gole do Gigante, Bote da Serpente, Elixir do Cavalo de Ferro e Sabedoria Líquida, ver abaixo); outro efeito (voo, velocidade, Mira do Falcão, Essência do Vento) é recusado sem gastar item nem ação (antes a poção sem ramo era consumida em silêncio, e poção com valor em dado quebrava com `ValueError`). Espelho no cliente: `GS.efeitoItemMonstroUsavel` (alimenta `acoesDoMonstro` e a ficha); **mudou a tabela, mude o espelho**. Envenenar o monstro abre o painel no estilo do jogador (`_abrirPainelEnvenenarMonstro`, cartões de `GS.venenoAlvosMonstro`) e os itens do inventário do monstro usam os gestos do herói: clique direito ou duplo clique usam, o esquerdo só seleciona (`_ligarGestosItemMonstro`). Testes: `python -X utf8 tools/test_mestre_itens_monstro.py`, `node tools/test_mestre_itens_cliente.js` e `node tools/test_inventario_monstro_cliente.js` [9]. Spec/plano: `docs/superpowers/{specs,plans}/2026-12-03-mestre-itens*`; fatias 2–4 (inventário completo, pegar do chão, Comando sobre herói) seguem pendentes.

### Provocação do Bardo pelo Mestre (2026-12-03)

`bardo_provocacao` (Bardo e Bardo da Caravana, ficha nativa, ação bônus) só rodava na IA porque não estava em `_habilidade_ativavel_manual` nem nas tabelas do cliente. Agora o Mestre a ativa na janela Manual clicando num herói a até `PROVOCACAO_RAIO` (3) casas: reaproveita `_bardo_iniciar_provocacao` (3 turnos; recarga `bardo_recarga`, 4 por padrão, 3 no Bardo da Caravana) e recusa sem gastar nada em recarga, fora do alcance, alvo inválido ou herói já provocado. Espelho do cliente: `_AM_HAB_EXTRAIDAS`/`_MP_HAB_EXTRAIDAS` e a mira em `_mestreAtivarHabilidade`. Testes: `python -X utf8 tools/test_provocacao_bardo_mestre.py` e `node tools/test_acoes_monstro_cliente.js` [1c].

### Habilidades vampíricas (2026-12-03)

O Mestre Manual e a IA usam o mesmo executor de Encantar. O Jovem mira um herói em até 4 casas (Vontade CD 12, recarga 3); o Ancião e o Lorde afetam os heróis visíveis a 4 e 6 casas do vampiro (CD 13 e 14, recarga 2). Quem falha usa a próxima ação principal para tentar atacar o aliado mais próximo ao alcance, pelo mesmo fluxo do Comando da Harpia. A perícia de comando de aliados dá +1 em ataque e dano sem acúmulo na mesma sala: o Ancião beneficia Escravos Vampíricos e o Lorde também beneficia Jovens e Anciões.

### Equipamento aleatório da Cria Vampírica (2026-12-03)

Cada Cria nasce com uma arma (espada curta 30%, Machado de Ferro 30%, espada longa 25%, espada curta serrilhada 15%) e uma proteção sorteada independentemente (Manto 40%, Armadura de Couro e Placas 35%, Cota de Malha 25%). A proteção começa a partir de CA 12 na ficha, que já soma 10 + DES +2; o bônus da peça é acrescentado uma vez ao equipar. Cada arma tem 20% de chance de material especial não prateado e 1% de encantamento mágico; cada armadura, 20% de material especial (no Manto, a variante é o Manto de Linho Engomado) e 0,5% de encantamento. As rolagens são independentes e variantes compostas preservam os dois efeitos. A arma equipada gera o primeiro ataque; a Mordida continua como segundo ataque e não recebe os bônus da arma. A CA, os efeitos passivos aplicáveis e o equipamento da instância seguem o pipeline nativo e entram no saque.

### Lagarto Carniceiro no Mestre Manual (2026-12-03)

`handle_mestre_atacar_monstro` aplica Predador Oportunista (+1 na Mordida contra alvo abaixo de 50% dos PV) e chama `_combo_devorador_mestre` após cada ataque manual. Duas Mordidas acertadas no mesmo alvo disparam as Garras extras e Sangramento sem exigir `test_mode`; os guardas internos mantêm o combo restrito ao Lagarto e à primeira carga. Teste: `python -X utf8 tools/test_lagarto_manual.py`.

A RD 5 ignora prata, armas mágicas e dano que não vem de arma. O fogo causa ×1,5 e o sagrado/luz ×2. Receber dano de fogo ou sagrado bloqueia a próxima Cura Acelerada de 5 PV. A Mordida cura os PV efetivamente retirados. Ao cair, o vampiro permanece na iniciativa e conta para os objetivos até voltar uma vez com metade dos PV, após 1d4 rodadas. Golpe letal sagrado impede o retorno. Teste de regressão em `tools/test_vampiros.py`.

### Esconder-se do Assassino Goblin e do Bandido pelo Mestre; furtivo pelas costas (2026-12-02)

`hero_rogue_esconder_sombras` (Assassino Goblin, antes `passiva`) e `bandido_esconder_se` viraram ação bônus ativável na janela Manual: `_monstro_esconder_se(m)` é o teste de Furtividade (d20 + DES contra a maior Percepção de quem o vê) que a IA e o Mestre compartilham; sucesso põe `invisivel_sombras`, falhar também gasta a ação (como o Ladino), já escondido recusa e a recarga é a `cooldown_turns` da ficha (Bandido 4; Assassino sem). Só vale para a ficha nativa (sem `source`); habilidade de herói vinda do editor segue o caminho de self-buff. O Ataque Furtivo de monstro (`hero_rogue_ataque_furtivo`, `requires_hidden`) agora também dispara pelas costas do alvo (`_setor_ataque(m, alvo) == costas`), como `_verificar_ataque_furtivo` do Ladino. Espelho do cliente: `_AM_HAB_EXTRAIDAS`/`_MP_HAB_EXTRAIDAS`/`_MP_HAB_SEM_MIRA`. Testes: `python -X utf8 tools/test_esconder_se_monstros.py` e `node tools/test_acoes_monstro_cliente.js` [1c].

### Instrumento no Xamã Goblin e no Bardo, ativável pelo Mestre (2026-12-02)

Instrumento equipado na ficha pelo editor (item `instrumento_<base>_<qualidade>` em `equipped_items`) vira `m["bardo_instrumento"]` e libera a habilidade `bardo_habilidade_instrumento` (`_configurar_instrumento_spawn`, vale para qualquer monstro; o nome da chave é histórico, do Bardo). O Bardo sem instrumento na ficha sorteia um, como sempre; o Xamã Goblin sem instrumento equipado nasce com um sorteado em `XAMA_INSTRUMENTO_CHANCE` = 30% (ou `random_equipment.instrument_chance`). Recarga: `bardo_recarga` da ficha, senão `cooldown_turns` da habilidade, senão `INSTRUMENTO_RECARGA_PADRAO` = 4 (`_recarga_instrumento`). A IA do `goblin_xama` toca o instrumento depois das magias, quando pronto; a variante `xama_goblin_customizado` (perfil agressivo) só o usa pelo Mestre. Na janela Manual a habilidade é ativável (`_habilidade_ativavel_manual` + `_AM_HAB_EXTRAIDAS`/`_MP_HAB_EXTRAIDAS` no cliente): Tambor, Sino, Lira, Flauta e Gaita saem direto; Harpa, Trompa e Violino pedem um herói como mira (`_bardo_usar_instrumento(m, alvos, alvo_escolhido)`); sem alvo válido o servidor recusa sem gastar ação nem recarga. O instrumento aparece na mão secundária do inventário do monstro e cai no saque (sem duplicar o que já está em `equipped_items`). Testes: `python -X utf8 tools/test_instrumento_monstros.py` e `node tools/test_inventario_monstro_cliente.js` [8].

### Câmera acompanha o monstro da vez (2026-12-02)

Na vez de um monstro a câmera vai até ele (`_camAcompanharVez`, chamada em `handleGameState` depois de `centerOnPlayer`), anda junto a cada `entity_step` `kind:"monster"` do monstro da vez (`_camSeguirPassoMonstro`) e, quando a vez volta a um herói meu, retorna a ele (só se a câmera tinha sido levada ao monstro). Só segue o que o jogador já enxerga (mesmo filtro da coluna de iniciativa: `initiative_engaged`, não oculto, casa na visão; Mestre vê tudo), então não revela monstro na névoa. Fica de fora a mesa do editor (`test_mode`), a prévia e o monstro sob controle humano (`master_manual_mid`: janela Manual, Comando, Dominar Mente). No 2D, `_camIrPara` usa a trava `_initiativeCameraTurn` para o `centerOnPlayer` não desfazer o enquadramento. Teste: `node tools/test_camera_vez_monstro.js`.

### Botas da Passada Flamejante (2026-12-02)

`botas_passada_flamejante` custa 700 moedas e é vendida nos cinco mercadores. Depois que o herói se move no próprio turno, o primeiro acerto básico corpo a corpo (mão principal, secundária ou desarmado) causa +1d4 de fogo; erro não consome, ataque à distância e reações não ativam. O acerto inicia recarga de 4 rodadas (`passada_flamejante_ready_round`) persistida na própria bota e limpa no descanso/entrada em nova sala junto às demais recargas de item. `handle_attack_impl` aplica o dano de fogo separadamente, com resistências e Barreira Arcana. `entity_step.fire_trail` e `flaming_boots_hit` alimentam efeitos visuais 2D/3D: rastro de movimento só visual, sem ignição ou dano no terreno.

### Visão do Oculto

A magia mantém o ID `visao_escuro` e usa `visao_escuro_missao` para distinguir seu efeito da visão noturna natural ou do Manto. O servidor calcula a revelação de criaturas pela linha e pelo raio de visão do observador. `game_state.visao_do_oculto` contém somente os IDs dos alvos revelados para os heróis controlados pela conexão, separados por herói. O cliente consulta o herói em foco. O combate revalida a visão no momento da ação. Desaparecer nas Sombras perde a imunidade a disparos e a penalidade de acerto contra observadores que enxergam o Bugbear.

Os heróis com a magia identificam armadilhas e descobrem esconderijos pelo mesmo sistema de descoberta do Ladino, com linha de visão. A magia não atribui `detect_trap`, que protege o Ladino dos buracos procedurais.

### Vínculo Maldito da Dor — transferência sem perda por arredondamento (2026-12-02)

Cada vínculo transfere `floor(dano recebido pelo conjurador × 25%)`; a parcela arredondada para baixo não tem mínimo de 1. O conjurador recebe o restante exato (`dano − parcela × vínculos ativos`), evitando criar ou apagar dano. Se a parcela for zero, o inimigo não recebe dano transferido nem a marca de −1 no próximo ataque. O painel de status do conjurador lista cada inimigo vivo ligado e as rodadas restantes (`expira_em − round`); vínculos vencidos e alvos que já não estão no estado vivo não aparecem. Testes: `python -X utf8 tools/test_vinculo_maldito_da_dor.py` e `node tools/test_status_painel_registro.js`.

### Maldição do Corpo Pesado visível (2026-12-02)

Quando `maldicao_corpo_pesado_rodadas > 0`, a ficha de status mostra a duração e que os custos de Fome e Sede estão dobrados; o ícone da magia aparece sobre o peão nos tabuleiros 2D e 3D. Os menus de magias, habilidades, técnicas e instrumentos mostram os valores dobrados, e as verificações de recursos nos botões de classe consideram o dobro. A cobrança continua autoritativa em `_custo_fome_sede_efetivo` no servidor.

### Comida da cidade sem limite (2026-12-01)

As refeições da taverna (de balcão: Refeição Simples e Banquete; de grupo: Banquete de Comemoração e Grande Celebração) não têm mais limite de "1× por visita": podem ser pedidas quantas vezes houver ouro. Saíram o campo `taverna_refeicoes`, o erro `erro.item_ja_pedido_nesta_visita` e as marcas "já usada" da loja. Ração de Viagem custa 3 moedas e Cantil de Água 4. Testes: `python -X utf8 tools/test_taverna_sem_limite.py` e `node tools/test_taverna_sem_limite_cliente.js`.
### Bônus de equipamento ao continuar o jogo (2026-12-01)

Efeitos de item que mexem em campo salvo (acerto em `atk_bonus`, CA, PV máximo, velocidade, fome/sede, bolsa) sempre sobreviveram ao "Continuar"; os que somam num acumulador próprio (`gear_damage_bonus`, `vision_bonus`, `initiative_bonus`, `gear_save_bonus`, `gear_magic_save_bonus`, `gear_spell_dc/area/range_bonus`, `gear_reflex_save_bonus`) e as resistências de item (`resistances`) ficavam fora de `_DURABLE_FIELDS` e voltavam zerados com o item ainda equipado (Anel da Supremacia: o +1 de acerto ficava, o +1 de dano sumia). `restore_character` chama `_recalcular_bonus_do_equipamento`, que zera esses campos e reaplica cada peça equipada pelo próprio `GameRoom._apply_single_effect`/`_apply_resistance`; isso também conserta fichas já salvas. **Efeito novo de item que escreva num acumulador próprio entra em `_EFEITOS_ACUMULADOS_EQUIP`** (o teste lê o código de `_apply_single_effect` e cobra). Teste: `python -X utf8 tools/test_bonus_equipamento_salvo.py`.

### O editor e o jogo falam com o servidor que serviu a página (2026-12-02)

O endereço do servidor era fixo em `ws://localhost:8765` no editor (`tools/story_upload.js`, `serverUrl`) e no jogo em `localhost` (`defaultServerUrl` do `game.js`). Com o servidor numa porta própria (`LFH_PORT=8791`) o "Testar como Mestre" criava a sala e abria o jogo no servidor da 8765 (código antigo): a mesa parecia ignorar toda mudança nova, embora o código estivesse certo. Agora os dois usam a MESMA origem da página (host e porta, `ws`/`wss`); só o arquivo local (`file://`) cai na 8765. `window.EDITOR_CLIENTE.servidor()` expõe o endereço. **Para testar mudança de servidor, abra o editor e o jogo pelo servidor que tem a mudança** (`http://localhost:<porta>/tools/editor.html`). Teste: `node tools/test_servidor_porta_cliente.js`. De quebra, o retrato do cartão do monstro do Mestre cai no emoji quando a imagem não existe.

### Heróis jogáveis e IA por herói na mesa do editor (2026-12-02)

Na mesa "Testar como Mestre" o Mestre escolhe herói a herói quem joga pela IA (🤖, vários ao mesmo tempo) e quem ele mesmo joga; há "Grupo todo em IA" e "Grupo todo manual". **Só existe na sala descartável do editor** (`test_mode`); nunca na partida real.
- **Herói manual = procuração do Mestre:** `handle_mestre_adicionar_heroi_teste` grava `controlador = master_pid`. Na vez dele o cliente foca o herói (`_focarVez` também na mesa), mostra cartão e barra de ações do jogador (`renderTurnHeroHud`) e manda `heroi` mesmo com um herói só; na vez de monstro ou de herói em IA o foco volta ao Mestre. `isMaster` e a escolha de magia comparam pela CONEXÃO (`connPid || myPid`). `current_turn` do `game_state` vem de `_vez_payload()` (o herói de teste da vez).
- **Fim de vez integrado à fila da mesa:** `handle_end_turn` do herói de teste roda o fim de turno normal e avança `test_combat` (`_avancar_fila`); o botão Encerrar vez do Mestre chama o mesmo caminho. Esperar não existe na mesa (`erro.esperar_indisponivel_na_mesa`). Morte do herói na própria vez avança a fila. Último Esforço na mesa: herói em IA joga os mini-turnos ali mesmo, dentro de quem conduz a fila (como o jogo real espera); herói manual usa a tarefa `_ultimo_esforco_mesa`, para a conexão do Mestre não esperar por si mesma (se cair na vez de um monstro, os mini-turnos ficam disponíveis enquanto a fila segue).
- **Mesa andando sozinha:** ator automático (herói em IA ou monstro Auto) NUNCA joga dentro da mensagem do Mestre: `_teste_combate_avancar()` sem `_limite` (e o iniciar combate) para nele com `test_combat.abrir_atual` e `_mesa_agendar` cria UMA tarefa (`_mesa_continuar`, `test_combat.auto`) que joga um ator por vez com a pausa do bot e para no herói manual, no monstro Manual ou no "⏸ Parar a mesa" (`teste_mesa_parar`). Entre passos a vez está fechada (`test_combat.fechada`): `_teste_combate_ator()` devolve None, então ninguém é "da vez" (religar a IA na pausa não dá outra vez ao herói). Encerrar vez é ignorado enquanto ela anda; "Rodar tudo", iniciar e encerrar combate param a tarefa antes.
- **IA (`heroi_bot.py`):** estado `bot.herois` (lista); `teste_bot_ligar {hero_id, ligado}` e `teste_bot_grupo {ligado}`. Desligar a IA de um herói no meio da vez dele vale na próxima (`erro.ia_desliga_na_proxima_vez`). "Rodar tudo" funciona com qualquer herói de teste vivo: os manuais jogam pela IA durante a corrida e voltam a manual no fim; `morreu` só quando todos caem; o relatório traz `herois:[{id,nome,pv_final,vivo,acoes}]` (`pv_final` = soma) e o cliente mostra uma linha por herói (`ui.bot.linha.heroi_vivo|heroi_caiu`). Constantes e limites do bot (porta trancada, terreno com custo, Ladino só ataca) seguem iguais.
- **Cliente:** `_mpSecaoBot`/`_mpWireBot` (🤖 por herói, grupo, Rodar/Parar, Parar a mesa), `GS.testeBotGrupo`, `GS.testeMesaParar`, `GS.linhasRelatorioBot` (puro).
- **Testes:** `python -X utf8 tools/test_mesa_herois.py`, `node tools/test_mesa_herois_cliente.js`, `python -X utf8 tools/test_heroi_bot.py` e `node tools/test_heroi_bot_cliente.js`. Spec e plano: `docs/superpowers/{specs,plans}/2026-12-02-mesa-herois-jogaveis*`.

### Corpo Pesado dobra TODO custo de ação (2026-12-02)

A maldição só dobrava o custo que passava por `_custo_fome_sede_efetivo` (magias, curas, técnicas); o ataque básico, as habilidades armadas do Guerreiro, o ataque sob Canção, Provocação, Golpe Sagrado, Protetor, Regeneração Divina, Guerreiro da Luz, Canção (ativação), Desarmar, Esconder nas Sombras e a 1ª casa andada no turno descontavam direto de `p["fome"]`/`p["sede"]` e escapavam. `_corpo_pesado(p, fome[, sede])` agora dobra nesses pontos. **Cobrança nova de ação do herói: use `_pagar_fome_sede` ou `_corpo_pesado`.** Regeneração Divina, Protetor e Esconder nas Sombras mantidos também dobram a manutenção por turno; Canção, Réquiem e servos seguem sem dobrar. Teste: `python -X utf8 tools/test_maldicao_corpo_pesado.py` [4].

### Habilidades do herói que o Mestre joga na mesa (2026-12-02)

O menu ⚔️ Habilidades da barra copia os botões de `#skills-list`, que o `renderMyPanel` monta. Para o Mestre ele saía cedo (`canControlMonster`), então o herói de teste jogado por procuração (`test_hero`, `controlador = Mestre`) ficava com a lista vazia. `_heroiDeProcuracaoEmFoco(state)` (mesa do editor, Mestre com herói de teste em foco) faz o `renderMyPanel` seguir e montar a lista, mantendo o painel do Mestre e os painéis do herói escondidos. Teste: `node tools/test_habilidades_heroi_mesa_cliente.js`.

### Virotes do Gilo em pilhas de 20 (2026-12-02)

O loadout do Gilo diz `virote_incendiario: 30`, mas o item do catálogo é um pacote de 5 (`ammo_count`), então `_configurar_gilo_spawn` colocava 30 pacotes (150 virotes de mentira) na bolsa. A munição real do Gilo vive nos contadores `gilo_virotes_incendiarios` (30) e `gilo_virotes_alquimicos` (10), que a IA consome; a bolsa agora guarda só o que se usa (óleo, piche, fogo grego, poções, venenos). O inventário do Mestre (`GS.inventarioMonstro`) lê os contadores e mostra 20+10 incendiários e 10 alquímicos, sempre iguais ao que resta. Testes: `python -X utf8 tools/test_gilo_virotes_slots.py` e `node tools/test_inventario_monstro_cliente.js` [7].

### Inventário do monstro em slots (2026-12-02)

Só visualização: o que o monstro já carrega aparece organizado como o do herói, na ficha (seção Inventário) e no menu 🎒 Itens da barra do Mestre. `GS.inventarioMonstro(m)` (`gameState.js`, pura) distribui `equipment_items`/`equipped_weapon` nos slots mão principal, mão secundária (escudo ou 2ª arma), armadura, cabeça e botas (mesma regra de `slotCategoryForItem`; o que não cabe vira "extra"), os consumíveis na bolsa e a munição (`flechas`, `virotes`, `virotes_especiais_*`, `municao_arqueiro`) em pilhas de até 20, a pilha especial marcada. Desenho: `_inventarioMonstroHTML(m, usaveis)` (game.js); no menu Itens as células da bolsa são clicáveis e numeradas (mesmos atalhos 1–9 de `acoesDoMonstro`). Nenhum limite de regra foi imposto no servidor. Teste: `node tools/test_inventario_monstro_cliente.js`.

### Cartão e barra do Mestre (2026-12-01)

**Comando da Harpia:** a IA e o Mestre miram um herói. Se ele falhar em
Vontade, a próxima vez dele vai ao controle temporário (`_tomar_controle_heroi`):
o Mestre joga o herói ou, sem Mestre, a IA o leva contra o aliado mais próximo.
Herói de teste da mesa do editor não aceita o controle e segue o caminho antigo:
o prólogo da próxima vez consome a ação principal num ataque básico contra o
aliado visível mais próximo (sem alvo, a ação é gasta); o Encanto vampírico usa o
mesmo caminho antigo. O efeito termina se a Harpia morrer antes da vez do herói.
Testes: `tools/test_comando_harpia_controle.py` e `tools/test_comando_harpia.py`. A magia dos heróis ainda abre o controle de monstros.

**Xamã Goblin:** Abençoar e Amaldiçoar usam os mesmos executores no controle
manual e na IA, inclusive na variante personalizada. Abençoar é centrado no
Xamã e concede +1 em ataque, dano, CA e resistência aos monstros do seu lado
em até 3 casas. Amaldiçoar permite escolher o centro a até 5 casas e aplica
−1 nesses atributos somente aos heróis a até 1 casa do centro.

Na vez de um monstro que o Mestre controla (janela Manual, `game_state.master_manual`) o Mestre vê o mesmo conjunto do jogador, na mesa do editor e na partida real: cartão do monstro (retrato, PV, CA, modo, relógio, movimento/ação/bônus; clicar no retrato abre a ficha) em `#turn-hero-hud` e barra `#turn-actions-bar` com **⚔️ Ações** (ataques + habilidades), **🎒 Itens**, **🤖 IA** e **⏭ Encerrar**. Desenho em `game.js` (`_renderCartaoMestre`, `_renderBarraMestre`, `_barraMestreModelo`, `_barraMestrePopIa`); sem monstro na janela o painel de antes aparece como sempre, e o controle por Comando segue na aba "Ativo" antiga. A coluna de iniciativa também aparece na mesa do editor (`GS.filaIniciativaMesa` lê `test_combat`).
- **Altura do monstro voador (2026-12-02):** monstro com `voo` (Harpia, Pombo...) ganha na barra, entre Itens e IA, o controle "🪽 Altura N/max ▼ ▲" (`.tam-altura`, `flex: 0 0 auto` para a barra estreita não o espremer). Um clique por nível, sem menu; também PageUp/PageDown (`_barraMestreTecla`) e botão direito + rodinha (`_handleAltitudeWheel`, quando não há herói voador na vez). Tudo passa por `_barraMestreAltura` → `GS.alterarAltura(delta, m.id)` (servidor: `handle_alterar_altura` com `monster_id`). A regra pura é `GS.opcoesAlturaMonstro(m, mm)`, espelho do servidor: altura fixa, preso/imobilizado, no chão, no limite e movimento insuficiente para `custo_mov_altura` travam o botão (o clique só avisa o motivo); a dica mostra o custo e o risco de queda; a borda fica laranja/vermelha nas faixas média/alta.
- **Espaços de magia no cartão e na ficha (2026-12-02):** como o cartão do Mago/Clérigo mostra os slots, o cartão do Mestre (`_espacosMagiaMonstroCartao`, linha "SLOTS DE MAGIAS") e a seção Magias da ficha (`abrirFichaMonstro`) mostram o que o monstro conjurador ainda pode lançar. A regra é `GS.espacosMagiaMonstro(m, rodada)` (pura): **reserva** `spell_slots_per_combat`/`spell_slots_remaining` (Mago das Trevas, Kobold Mago: um conjunto de espaços do combate dividido por todas as magias, `restantes/total`) com o espaço extra do Chapéu do Arquimago (pronto ou volta em N rodadas); sem reserva (Necromante, Xamã...) uma ficha por magia, com usos `restam/máx` (`spell_uses`), recarga que falta (`spell_cooldowns`) ou 📜 (pergaminho não gasta nada). Na ficha cada magia ganha também o detalhe vivo (`_detalheVivoMagiaMonstro`). Só o Mestre vê (o cartão e a ficha são dele). **Espelha `_debitar_magia_monstro`/`_monster_spell_slot_available`: mudou a regra de espaço no servidor, mude o resumo** (o teste confere que ele concorda com `acoesDoMonstro`). Chaves `ui.mestre.espacos.*`. Testes: `node tools/test_acoes_monstro_cliente.js` [8] e `node tools/test_mestre_barra_cliente.js` [8].
- **Aba ✨ Magias (2026-12-02):** aparece só para monstro com magias. Junta `monster_spells` (Mago das Trevas, Xamã Goblin, Kobold Mago...) e as habilidades especiais `action_type: "magia"` (Necromante); magia repetida nos dois (Gigante Rúnico) aparece uma vez, pela ficha de magias. A disponibilidade espelha `_magia_monstro_disponivel`/`handle_mestre_usar_magia`: ação principal, recarga (`spell_cooldowns`), usos (`spell_uses`), espaço de magia (`spell_slots_remaining`, Chapéu do Arquimago; pergaminho não gasta), utilidade/reação sem uso manual e magia não implementada. Clicar usa `_mestreAtivarMagia` (a mesma mira da janela M); a habilidade-magia do Necromante segue por `_mestreAtivarHabilidade`. `acoesDoMonstro(m, mm, estado, {grimorio, implementadas})` devolve `magias`; o `game.js` passa `GRIMORIO_CLIENT`/`GRIMORIO_IMPLEMENTADAS_CLIENT`. **Mudou um limite de magia de monstro no servidor, mude o espelho.**
- **Sacudida Brutal no Mestre Manual (2026-12-02):** tiranos com `sacudida_brutal` na ficha podem usá-la na partida normal, sem `test_mode`. A barra a envia sem mira; o servidor escolhe a criatura presa adjacente, valida uso/recarga, aplica a regra da ficha e só então consome a ação principal. Disponibilidade espelhada em `GS.acoesDoMonstro`, `_mpAtivavel` e `_habilidade_ativavel_manual`. Sem presa válida ou habilidade pronta, o servidor recusa sem debitar a ação. Testes: `node tools/test_acoes_monstro_cliente.js`, `node tools/test_mestre_barra_cliente.js` e `python -X utf8 tools/test_tirano.py`.
- **O que cada menu lista** vem de `GS.acoesDoMonstro(m, mm, estado)` (`gameState.js`, pura; provada equivalente a `_mpAtivavel/_mpCustoDe/_mpRecargaRestante` com todo o bestiário). Quem pode vem primeiro; o resto fica em "Indisponíveis (n)" com o motivo. Atalhos 1–9 só com o menu aberto, pela posição entre os habilitados. **Regra nova de ação do Mestre = uma entrada em `acoesDoMonstro` E em `_habilidade_ativavel_manual` (servidor).**
- **Aba IA:** `mestre_ia_joga {monster_id, auto?}` (`GS.mestreIaJoga`). Sem `auto`: a IA joga ESTE turno, só antes de o Mestre agir (`master_manual.tocou` falso; depois dele `erro.ia_so_antes_de_agir`). Com `auto`: o monstro vira Auto (`control_mode`) e, se o Mestre já agiu, ele termina o turno e a IA joga a partir do próximo. `GS.opcoesIa(m, mm)` decide o que a aba habilita e qual texto mostra.
- **Servidor:** `_ia_joga_janela(mid, motivo)` é o trecho comum ao relógio de 60 s e ao botão; zera `master_manual_mid` ANTES de qualquer `await` (relógio e botão no mesmo instante jogam uma IA só). Na mesa do editor (`_mesa_ia_joga`) a IA joga e a fila anda pelo fim de vez do botão Encerrar; monstro em Auto na mesa joga sozinho (`_teste_combate_jogar_ia`, mesmo caminho de `monster_corpo`) e a fila para no próximo herói.
- **Bug achado:** a IA entregue no meio da janela repetia o prólogo do turno (as recargas andavam em dobro, também no relógio de 60 s). Agora a janela guarda a foto das recargas (`_cds_antes_manual`) e a IA marca `_prologo_feito`, que `gm_phase` consome sem refazer o prólogo. Prova: `tools/test_mestre_ia.py` [15] (IA pura × IA na janela, recargas idênticas).

Testes: `node tools/test_acoes_monstro_cliente.js`, `node tools/test_mestre_barra_cliente.js` e `python -X utf8 tools/test_mestre_ia.py`.

### Resumo da missão (2026-11-30)

Ao encerrar a missão (vitória, volta à cidade) e no fim de jogo (vitória final ou derrota), cada jogador vê um quadro com, por herói: XP e ouro ganhos, itens recolhidos, dano, maior golpe, abates, PV curados e um título.
- **Servidor:** `mission_stats` (por pid, categoria `foto_pid`, vai na foto) começa em `enter_dungeon` numa masmorra nova que não é emenda (a rota emendada conta como uma missão). Dano, maior golpe, abates e cura são medidos no `handler`, na MESMA janela do alerta de perseguição (`room._stats_foto()` antes da ação do herói, `room._stats_contar(pid, foto)` depois): dano no turno dos monstros e dos servos não entra; subir o PV máximo não conta como cura. Itens contam pelo funil `_route_acquired_item` (bolsa ou equipado, só na masmorra, fora `fora_masmorra`). XP pela diferença de `_xp_acumulado` (atravessa a subida de nível), ouro pela diferença.
- **Títulos** (`_destaques_missao`, ordem `MISSAO_TITULOS`): cada categoria vai para quem a liderou e ainda não tem título (`titulo_tipo: "lider"`); quem sobra leva a melhor marca relativa ao grupo, preferindo categoria que ninguém liderou (`"pessoal"`, rótulo "Marca pessoal: ..."). Herói sem número fica sem título.
- **Envio:** `handle_encerrar_missao` (wrapper sobre `_handle_encerrar_missao_impl`) manda `mission_summary` só se voltou à cidade e não era fim de emboscada; `end_game` põe `resumo` no `game_over`. `_resumo_missao` limpa os contadores.
- **Cliente:** `GS.linhasResumoMissao` (puro) e `_mostrarResumoMissao` (`#resumo-missao`); com slides de história pendentes o quadro espera e abre por `_resumoAposHistoria` (fim da história). Fecha pelo botão ou Esc. Categoria nova = entrada em `MISSAO_TITULOS`/`MISSAO_CONTADORES` + chaves `ui.resumo.*`.

Testes: `tools/test_resumo_missao.py` e `tools/test_resumo_missao_cliente.js`.

### A conta do dado (2026-11-30)

O ataque básico do herói (mão principal) mostra de onde vem o acerto e contra qual CA.
- **Servidor:** `_modificadores_ataque_heroi` monta `partes_acerto` e `partes_ca` (`[{id, valor}]`, parcela zero não entra). `eff_atk` é a SOMA de `partes_acerto` e `eff_target_ac` é `ca_base` + `partes_ca`, então os números não mudaram (provado contra o código anterior). **Modificador novo de ataque = uma linha `_parte(...)` ali e uma chave `ui.conta.<id>`.** O teto da posição vira a parcela `teto_posicao`; a Bomba de Flash do Gilo entra como `flash` em `handle_attack`.
- **Envio:** `_conta_ataque(mods, eff_atk, eff_target_ac)` devolve `partes`, `ca`, `ca_base` e `partes_ca`; diferença não registrada vira `outros`, então a conta sempre fecha com o dado. Vai em `previsao_ataque` e no `dice_roll` do ataque da mão principal; não vai no dado da Sorte (+2).
- **Cliente:** `GS.contaAtaque(msg)` (puro) monta "base +4 · costas +2" e "CA 15 (13 · cobertura +2)". O tooltip mostra "🎲 d20 +7 contra CA 15" e as parcelas (`_htmlContaPrevisao`); o dado ganha "contra CA N" na fórmula (`_diceFormula`) e as parcelas numa linha pequena acima dele (`_desenharContaDado`, no 2D e no 3D).
- **Fora, por enquanto:** mão secundária, arremessos, magias e ataques de monstro.

Testes: `tools/test_conta_do_dado.py` (inclui equivalência com o código anterior e mutação) e `tools/test_conta_do_dado_cliente.js` (toda parcela do servidor tem nome em pt e en).

### Registro único de condições (2026-11-29)

`GS.condicoesDe(ator, soResumo)` (`src/gameState.js`, puro) é a fonte das condições negativas que viram ícone: `CONDICOES` lista, em ordem, sangramento, ferida aberta, hemorragia, chamas, ácido, veneno, sono, paralisia, cegueira, petrificação, medo, lentidão e (2026-11-29) silêncio, agarrado, derrubado, cola e imobilizado. As cinco últimas dependem de campos de herói (`class_id`) e, silêncio e agarrado, do estado do jogo: `GS.condicoesDe(ator, soResumo, estado)` recebe o `game_state` como 3º argumento (silêncio espelha `_em_silencio`: zona `silencio` ativa, quadrada, lado padrão 4, salvo `imune_silencio_ate` ≥ rodada; agarrado = `preso` + `preso_por`, sem engolido). Cada condição pode trazer `fonte` (o NOME de quem causou; hoje só o agarrado, pelo monstro de `preso_por`), mostrada na linha "Fonte" do tooltip. **Ficam sem ícone:** piche (depende do terreno) e a distinção de teia (cai em Imobilizado). Cada entrada traz `id`, `icone`, `nome` (CHAVE de idioma, nunca texto: o módulo não conhece o I18N), `resumo` (entra ou não no resumo antes do turno; medo e lentidão ficam de fora, como antes) e `detecta(ator)` → `{valor, rodadas}`. O `game.js` só traduz e desenha: `_condicoesDoCard` (card da vez) e `_turnBriefConditionLabels` (resumo, usado em `_turnBriefCollect` e em `updateTurnBrief`). **Condição nova = uma entrada em `CONDICOES`** e as chaves pt/en; o teste cobra o idioma. Equivalência com o código anterior provada em 20.120 casos (card e resumo idênticos). **Tooltip padrão (2026-11-29):** cada entrada também traz `efeito` (o que faz), `remover(ator, r)` (como acabar; `null` = não mostrar, p.ex. ação de herói num monstro) e `semDuracao` (o que dizer sem rodadas), tudo CHAVES `ui.condicao.tip.*` (ou chaves de status já existentes). O card desenha cada condição como chip focável (`tabindex`, `data-cond`) e o quadro `#cond-tooltip` (`_condTooltipHTML`, `_condTipMostrar`, ouvintes delegados no documento) aparece na hora no mouse/foco, some ao sair e com Esc: título, **o que faz**, **duração**, **como remover**. **Só escreva em `efeito`/`remover` regra que o servidor realmente aplica** (ex.: Estancar Sangramento = `handle_estancar_sangramento`; sono acaba ao sofrer dano = `_acordar_se_dormindo`; paralisia refaz o teste a cada turno). Falta o campo **fonte** (quem causou), que depende de o servidor publicá-lo (Etapa B). **Aviso de condição só na 1ª vez (2026-11-29):** `GS.chaveAvisoCondicao(msg)` (puro) diz de que TIPO é um aviso de condição repetitivo: `silencio`, `agarrado`, `derrubado`, `presenca_aterradora`, `prisao:<teia|cola|piche>` e as condições `sangramento`/`hemorragia`; **todo o resto devolve `null` e SEMPRE abre a janela** (armadilhas, dano, morte, sobrevivência, petrificação, maldição, atordoamento, sono, veneno, afogamento, engolido). `GS.decidirAviso(chave, modo, vistas)` devolve `janela` ou `toast`. Em `_advanceTrapQueue` (game.js): preferência `lfh_avisos_condicoes` (⚙️ "Avisos de condições": `primeira` padrão, `sempre`, `curto`) e conjunto `lfh_condicoes_vistas` no `localStorage` (por navegador). Na 1ª vez do tipo abre a janela e o marca como visto; depois `_showTrapResult(msg, {semAbrir:true})` só prepara o texto e devolve `{titulo, resumo}`, que vira um `toast` (avisos curtos seguidos esperam 1,8 s). **Tipo novo de aviso repetitivo = acrescentar em `chaveAvisoCondicao`**; o que muda uma decisão ou pode matar não entra. Testes: `node tools/test_avisos_condicao.js` e `node tools/test_prisao_aviso_cliente.js`. **Painel de status completo (2026-11-29):** `_modificadoresTemporariosStatus` também lê o registro: `const conds = new Map(GS.condicoesDe(p, false, state)...)` e `addCond(id)` desenha cada condição NA POSIÇÃO de sempre, com o texto de `painel(ator, r)` (as chaves `ui.status.*` que o painel já usava; `rodadasArea` é a duração da área do silêncio). `conds.delete('veneno')` e `conds.delete('petrificacao')` deixam essas duas com as linhas próprias e mais ricas do painel (um veneno por linha; marcas). Agarrado substitui o "Preso" genérico e traz a fonte; preso por outra causa segue genérico. **No fim, o laço `for(const id of [...conds.keys()]) addCond(id)` acrescenta toda condição do registro que o painel não desenha explicitamente (derrubado e cola hoje; condição nova amanhã): condição nova = UMA entrada em `CONDICOES`, sem mexer no painel.** Detecção: sono/paralisia/cegueira aceitam o flag (`dormindo`, `paralisado`, `cego`) mesmo sem rodadas, e medo/lentidão aceitam as rodadas sem o flag (o servidor grava o par, mas o flag pode existir sozinho). Equivalência provada contra a função anterior: 30.000 heróis aleatórios, linhas e ordem idênticas; card e resumo, 20.120 casos idênticos em estados reais. Teste: `node tools/test_status_painel_registro.js` (a suíte `test_menu_status.js` usa o módulo real). **Coluna de iniciativa (2026-11-29):** `updateInitiativeTrack` guarda em cada entrada `conds` (as condições do registro, com CHAVES de idioma) e `_condsIniciativaEl` desenha, sobre o retrato, no máximo **3 chips contando o "+N"** (até 3 condições: 3 ícones; mais que isso: 2 ícones e "+N"; a coluna é estreita e 3 chips de 14 px cabem na altura do retrato; `_INICIATIVA_CONDS_MAX`). Os chips ficam fora do botão de foco (clicar neles não centraliza a câmera), são focáveis e usam o MESMO tooltip do card (`data-cond`); o "+N" usa `data-cond-lista` e `_condTooltipListaHTML`. Na coluna o quadro abre AO LADO do ícone (no card, em cima). **Visibilidade:** os ícones só existem para quem já passou pelos filtros da coluna (monstro engajado, visível e no campo de visão), então não revelam nada a mais. `_condsTraduzidas` é a forma única que card e coluna usam para traduzir o nome. Teste: `node tools/test_iniciativa_condicoes.js` (a constante é lida do `game.js`; no `executar` **liste todo helper chamado**, senão ele vira um espião mudo). **Condições do monstro (2026-11-29):** `_mpCondicoes` (ficha do Mestre) devolve `{chips, extras}`: o que o registro reconhece (medo, veneno, chamas, sono, imobilizado...) vira chip focável com `data-cond` e o MESMO tooltip; só movimento reduzido e oculto seguem como texto (traduzido). `perde_turno` do monstro agora aparece como Imobilizado (antes "atordoado"; o campo também vem de rede e teia). Teste: `node tools/test_condicoes_monstro.js`. **Ainda fora do registro:** os banners de `renderMyPanel` (são bônus e vitais — regeneração, saciado, exaustão, Réquiem, lição —, não condições; só "em chamas" é condição e já tem ícone/painel) e os avisos `trap_result` do servidor. Teste: `node tools/test_condicoes_registro.js` (e `test_previa_hover.js` [4]).

### Fichas dos servos e Animar Mortos na barra (2026-11-27)

**Animar Mortos na barra:** a habilidade de classe do Pedro não mora em `#skills-list`, que é de onde `_habilidadesEspelhadas` copia o menu ⚔️ Habilidades da barra. Por isso o menu a acrescenta direto: 💀 Animar Mortos e, com `mago_reviver_4`, ☠️ Senhor da Morte, esmaecidos fora da vez ou com a ação principal gasta. O clique chama `usarAnimarMortos(versao)`, como a ficha.

**Fichas dos servos:** `_renderServosFichas` (chamada no início de `renderTurnHeroHud`) desenha `#servos-fichas` à direita do painel do herói (`#battlefield-turn-tools`), no mesmo visual translúcido. Só aparece para quem controla o herói, na vez dele (fichas pequenas: retrato e PV) e na vez dos servos dele.
- **Servo da vez:** a ficha cresce (`.is-atual`) e mostra PV, CA, movimento, ataque disponível ou usado, e os ataques.
- **Quem já agiu:** fica no lugar, esmaecido com ✓ (`.is-feito`).
- **Reféns guiados:** vêm no fim da fileira (os que estão em Seguir não abrem vez).
- **Clique:** centraliza a câmera no servo.

**Ordem:** o servidor manda `servos_ordem` no `game_state`, calculada por `_ordem_servos(p)`, a mesma função que abre a janela dos servos. Não copie a regra de iniciativa no cliente.

**Lógica pura** (`gameState.js`):
- `GS.fichasDosServos(state, owner)`.
- `GS.ataquesDoServo(ent, kind)`, espelho de `handle_atacar_animado`: Animar Mortos básico faz UM golpe com o primeiro ataque (bônus do ataque ou nível do servo; dano do ataque ou do servo); Senhor da Morte e elementais usam todos os ataques, com `num_attacks`. **Mudou o ataque do servo no servidor, mude o espelho.**

**Largura:** `_ajustarLarguraServosFichas` limita a fileira ao espaço livre até o painel lateral; em tela estreita ela rola até a ficha da vez.

**Barrinha acima da ficha da vez (2026-11-27):** `_servoBarraAcoes` põe, acima da ficha do servo da vez (coluna `.servo-ficha-col`), dois botões no visual da barra do Pedro:
- **⏭ Encerrar servo (N/T):** clica no `#btn-end-turn`, a mesma ação do painel lateral. O rótulo vem de `_rotuloEncerrarServo`, que o painel também usa.
- **⚔️ Habilidades:** só para Senhor da Morte e elementais, a mesma regra do painel. Abre `#servos-hab-pop` para cima, a partir de `_animadoManualAbilityList`; escolher uma habilidade chama `selecionarHabilidadeAnimado`.

A lista mora fora da fileira, que rola na horizontal e cortaria o menu. Ela precisa de `pointer-events: auto`, porque `#battlefield-left-hud` ignora cliques. Teste: `tools/test_servo_barra_acoes.js`.

Testes: `tools/test_servos_ordem.py`, `tools/test_servos_fichas_cliente.js` e `tools/test_barra_animar_mortos.js`.

### Testes de comportamento, não de texto (2026-11-27)

Teste que procura a FORMA exata do código ("a linha A vem logo antes da B", "a chamada é escrita assim") quebra quando o código é reescrito sem mudar o que faz, e já derrubou o CI à toa (PRs 103, 105, 106). Em teste novo, verifique comportamento. No cliente use `tools/js_teste_util.js`:
- `funcao(src, nome)`: texto de uma função de topo pelo nome, casando chaves fora de strings, templates e comentários.
- `executar(src, nomes, ctx)`: executa as funções reais; nomes que o teste não fornece viram espiões que registram as chamadas, então uma chamada nova dentro da função não quebra o teste.
- `chamadas(trecho)` e `chamaAntes(trecho, a, b)`: "chama X" e "X antes de Y" sem exigir linhas coladas.
- `constante`, `bloco` e `parenteses`: ler o conteúdo de um mapa, objeto ou chamada sem depender de espaços e ordem.

No servidor, use `ast`, como `tools/test_protocolo_robustez.py` faz para achar o dispatcher: o recorte por texto (`except Exception as e:`) chegou a tirar 22 dos 228 tipos de mensagem da varredura sem avisar. Ao converter um teste, prove com mutação: o teste novo tem de falhar com o defeito reposto e passar com uma reescrita inofensiva. Fatia 1 convertida: `test_peao_sem_reconstrucao.js`, `test_destaque_mira_cliente.js`, `test_frasco_oleo_area_cliente.js` e `test_protocolo_robustez.py`. Teste do utilitário: `tools/test_js_teste_util.js`.

### Limite de tempo por turno no Solo (2026-11-27)

`create_savegame` grava `turn_timer_enabled`: desligado quando `play_mode == "solo"` (ninguém espera a vez) e ligado no Multiplayer, com Mestre ou sem modo informado (como antes). A continuação herda o valor do jogo de origem. Jogos salvos já existentes não mudam: sem o campo, a sala abre ligada, como sempre. O anfitrião continua alternando no ⚙️ (`set_turn_timer`), e a escolha fica salva. Teste: `tools/test_timer_solo.py`.

### Prévia de quem a área atinge (2026-11-26)

Ao mirar magia ou arremesso de área, `_atingidosPrever` (game.js) usa `GS.atingidosNaArea` (puro, gameState.js) para marcar quem o EFEITO atinge: anel laranja com 🎯 nos inimigos visíveis, vermelho com ⚠ nos aliados feridos (heróis, inclusive o conjurador, servos e refém liberto) e verde nos beneficiados (2D `_desenharAtingidos2D`, 3D pool `spellAtingidoMeshes`); a linha da mira soma o resumo (`_atingidosSufixo`, com dado e teste do arremessável). Com aliado ferido na área, lançar pede um segundo clique na mesma área (`_confirmaAtingirAliado`). Quem cada efeito atinge é `GS.AREA_ALCANCE` (`todos`|`aliados`; fora da tabela não marca, p.ex. terreno, escuridão, silêncio): **mudou um executor, mude a tabela** — `tools/test_previa_area_atingidos.py` roda cada efeito no servidor com aliado e inimigo na área e confere. A camada antiga azul/vermelha por casa (`_spellPreviewTargetSets`) cede lugar quando há prévia. Teste do cliente: `tools/test_previa_area_atingidos_cliente.js`.

### Verificação de integridade das masmorras (2026-11-26)

`server.avisos_integridade_masmorra(defn)` lista, sem bloquear, o que não vai funcionar em jogo: armadilha de sala fora de sala desenhada (`ARMADILHAS_DE_SALA`: Câmara de Gás usa a área fechada; Teto Esmagador não faz nada), `disable_trap_ids` apontando armadilha inexistente, objetivo sem a peça (alvo, baú-chave, refém, saída; primário, secundários, alternativo e etapas), peça importante inalcançável a partir da entrada (BFS em 8 direções por chão/portas, passagem secreta conta como caminho; peça vale se ela ou um vizinho é alcançado) e peça em cima de parede. Esconderijo (`escondido`) que também é mecanismo não é aviso: `escondido` só esconde o saque, e o mecanismo segue clicável. Cada aviso é `{codigo, texto: T("ui.editor.masmorra.integ.*"), pos?}`. Editor: botão "🔍 Verificar integridade" no painel da masmorra (`verificarIntegridade` → mensagem `verificar_integridade {defn, lang}` → `integridade_masmorra {avisos}`, traduzido no idioma do editor). Auditoria de todos os mapas: `python -X utf8 tools/auditar_masmorras.py` (`--en`, padrão de nome). **Regra nova de motor que dependa de peça autorada: acrescente o aviso lá.** Teste: `tools/test_integridade_masmorra.py`.

### Desfazer movimento e Esperar (2026-11-25)

**Desfazer:** `handle_move`/`handle_move_path` viraram wrappers (`_com_ponto_de_retorno`) sobre `_handle_move_impl`/`_handle_move_path_impl`; cada COMANDO de andar empilha em `_desfazer_pilhas[pid]` uma cópia profunda da ficha do herói + uma impressão digital do mundo (`_desfazer_mundo`: névoa explorada, salas abertas, monstros alertados, baús, itens no chão, armadilhas reveladas, cadáveres). `_pode_desfazer` compara a ficha atual com a cópia: só vale se as ÚNICAS diferenças forem as chaves que o próprio passo mexe (`DESFAZER_CHAVES_PERMITIDAS`: pos, moves_left, facing, moved_this_turn, fome, sede e marcas de terreno; chave que só nasceu com valor neutro, como `amaldicoado: False`, não conta) e o mundo for o mesmo. Por isso PV, ação gasta, status, bolsa, lição, névoa nova etc. bloqueiam sem lista de casos; **chave nova que o passo mexer e não estiver na lista bloqueia o desfazer** (falha segura: se um movimento deixar de ser desfazível, olhe aqui). Restaura as chaves que diferem (inclui fome/sede da 1ª casa do turno) e a posição do cavalo montado. A pilha é efêmera (`FOTO_SALA_CATEGORIAS`), limpa no fim do turno, na ativação e ao esperar. Mensagem `desfazer_movimento`; o `game_state` traz `pode_desfazer`/`pode_esperar` por herói. **Esperar:** `_pode_esperar` (início da vez: sem andar, agir ou ação bônus; 1×/rodada via `esperou_rodada`; alguém vivo ainda age depois) e `handle_esperar_vez` movem a entrada para o fim de `initiative_order`, ajustam `initiative_index` e chamam `_advance_initiative`; `_esperou_ativa` faz a reativação PULAR `_start_initiative_player_turn` (veneno, recargas e movimento não rodam duas vezes) e é limpa na virada de rodada. Cliente: botões `.tam-desfazer`/`.tam-esperar` na barra de ações, Ctrl+Z e X, `GS.desfazerMovimento`/`GS.esperarVez`; o controle ainda não tem atalho. Cobertura: `tools/test_desfazer_esperar.py`, `tools/test_desfazer_esperar_cliente.js`. **Prévia da fila (2026-11-26):** com o mouse sobre ⏳ Esperar (ou foco nele), a coluna de iniciativa mostra a fila como ficará: quem esperou vai para o fim, tracejado (`.is-esperando`), e ninguém fica "agora". A ordem vem de `GS.filaAposEsperar(order, currentIndex)` (puro, espelho de `handle_esperar_vez`); `_esperarPreviaAtiva` lê `:hover`/`:focus` do botão a cada desenho, então a prévia não fica presa se a barra for refeita. A dica do botão lista quem age antes de voltar (`ui.menuacoes.esperar_dica_fila`, lista de nomes da coluna). Só visual: o atalho X e o controle esperam direto. Teste: `tools/test_previa_fila_esperar.js`.

### Lição do Ladino: furtivo pelas costas (2026-11-26)

Na trilha do Ladino, `treino_furtivo_costas` vem logo depois de `treino_furtivo` (escondido): o Ataque Furtivo também sai pelas costas, à vista. Os bonecos da sala 42 ([11,7] e [12,7]) não andam nem atacam, então olham sempre para o sul (costas = [11,6]/[12,6]) e, como alvos de sala de classe (`training_target`), nunca morrem. A tarefa é `usar_habilidade` `ataque_furtivo` com dois campos novos, opcionais e validados em `validar_dungeon`: `requer_setor` (costas|flanco) e `requer_visivel` (bool). O evento do furtivo em `handle_attack` passou a levar `contexto {setor, escondido}` (lido ANTES de a invisibilidade se quebrar). Dicas: `furtivo_escondido` (atacou escondido) e `setor_errado` também para o golpe que acerta pelo lado errado sem gerar furtivo (o aviso `atacar` traz `licao_antes`, a lição ativa quando o golpe começou, para a lição liberada no meio do mesmo golpe não receber dica dele). Aplicada por `tools/aplicar_fatia23_tutorial.py` (idempotente; empurra em +1 a ordem das lições seguintes do Ladino; chamada também por `aplicar_tutorial_missao.aplicar`); guia em `tools/tutorial_guia_ladino.py`. Ladino que já fechou a trilha vê a lição nova e recebe de novo o bônus de trilha (aceito). Teste: `tools/test_furtivo_costas_licao.py`.

### Ensino da direção e seta de intenção (2026-11-25)

**Seta de intenção:** a escolha da casa de flanqueio saiu de `_monster_flank_premove` para `_monster_flank_plan(m, alvo_obj)` (SÓ LEITURA); a IA a executa e `monster_intent._intent_de_monstro_calc` a usa para pôr `casa_ataque` na casa de costas/flanco, além do campo novo `setor` (frente/flanco/costas da casa de ataque, para qualquer monstro). `facing` entrou na assinatura do cache (`INTENT_CAMPOS_ALVO`) e `flanqueia` na do monstro. O tooltip (`_intencaoLinhaTooltip`) acrescenta "pelas costas (+2)"/"pelo flanco (+1)". **Lição no Campo de Treinamento:** `fala_direcao` (ordem 34, sala 48, boneco imóvel em [51,15] que olha para o sul; as costas são [51,14]) é aplicada por `tools/aplicar_fatia22_tutorial.py` (idempotente; chamada também por `aplicar_tutorial_missao.aplicar`). Duas lições NÃO podem dividir a mesma `ordem` (o validador recusa), então ela é uma só: o guia tem 4 passos e o passo 3 usa `conclui_com: {tipo: atacar, alvo: boneco_treino, requer_setor: costas}` (`_guia_evento` agora recebe o contexto; `requer_setor` ∈ costas|flanco, validado), e a tarefa é o verbo novo `escolher_direcao`, emitido por `handle_end_turn` quando o `facing` é válido e o fim não é forçado. O contexto do ataque do herói traz `setor`. Dica de erro `setor_errado`. Atenção: monstro de **sala trancada conta como incapaz = costas**; em testes que atacam o boneco da sala 48, destranque as salas. **Primeira vez:** a bússola mostra uma dica uma só vez (`lfh_bussola_vista` no localStorage). **Testes:** `tools/posicao_util.py` (`virar_para(entidade, pos)`) vira o alvo para o atacante para medir outra coisa sem bônus de posição. Cobertura: `tools/test_direcao_licao.py`, `tools/test_ia_flanqueio.py` [7].

### IA de flanqueio dos monstros espertos (2026-11-25)

Monstros "espertos" contornam o alvo para atacar pelas costas ou pelo flanco: `_monster_flank_premove(m, targets)` roda em `_run_monster_ai` DEPOIS da personalidade (`_monster_try_personality_behavior`) e antes da IA de combate, escolhe entre as 4 casas ORTOGONAIS ao alvo (monstro só ataca corpo a corpo em adjacência cardinal) a de melhor setor (costas 2, flanco 1, frente 0) alcançável com o movimento que resta (`_water_moves_left`, o mesmo orçamento da IA, então não há movimento em dobro), sem casas ocupadas, perigosas ou reservadas; só se move se a casa for melhor que a atual e não for "frente", então nunca perde o ataque. Esperto = tipo em `FLANQUEADORES_TIPOS` (`bandido`, `goblin_assassino`, `lobo_cinzento`, `lobo_cinzento_customizado`, `bugbear_sombras`), perfil personalizado `tatico`/`emboscador`/`cacador` (`AI_PERFIS_FLANQUEADORES`) ou ficha com `flanqueia: true` (`false` desliga). **Editor (2026-11-26):** o editor de criaturas tem o seletor "Flanqueia" (Padrão/Sim/Não, `#me-flanqueia`); o validador grava só `true`/`false` (Padrão não grava nada) e o campo entrou em `editor_fields` da sobrescrita de nativo. O perfil é lido em `ai_profile` (onde o editor o grava; `ai_type` fica "agressivo") e também em `ai_type`, para fichas à mão: antes só `ai_type` contava e nenhuma criatura do editor com perfil tático/emboscador/caçador flanqueava. No editor, o perfil de IA, as táticas especiais e o seletor passaram a ser achados na página toda (`root.querySelector`): a busca só nos campos de identidade escondia as táticas, e salvar zerava `ai_tactics`. Teste: `tools/test_editor_flanqueia.py`. Ficam de fora criaturas 2×2/orientadas, quem ataca à distância ou com arma de haste. `_monster_specialist_escape_goal` não afasta flanqueador de contato (um lobo com testes de resistência é classificado "controlador" e fugiria da adjacência que acabou de buscar). A seta de intenção (`monster_intent`) não prevê a casa de flanqueio. Cobertura: `tools/test_ia_flanqueio.py`.

### Direção, flanco, costas e altura (2026-11-25)

Heróis e monstros têm direção cardinal (`facing`; padrão sul, monstro orientado sem direção oeste). `_setor_ataque(atacante, alvo)` classifica o atacante pelo centro dos footprints: **costas** se está atrás (`rel·f < 0`) a menos de 45° do eixo traseiro, **flanco** se mais de lado, **frente** no resto (3/2/3 casas no adjacente; vale à distância). `_bonus_posicional` soma ao ACERTO do atacante: costas +2, flanco +1, mais +1 por nível de terreno acima do alvo (máx. +2); soma limitada a `BONUS_POSICIONAL_MAX` = 4; sem bônus de dano/crítico; voo não conta como altura e estar abaixo não penaliza. Alvo incapaz (dormindo, paralisado, petrificado, enredado, perde_turno, monstro fora de combate) conta como costas. A regra é **simétrica**: entra em `_modificadores_ataque_heroi` (e portanto na prévia), no arremesso de item do herói e no ataque de monstro (`_execute_one_monster_attack_impl`). Não entram as reações de item (Flash). **Ataque Furtivo** (`_verificar_ataque_furtivo`): oculto OU pelas costas; `ladino_furtivo_2` soma o flanco e mantém o aliado adjacente; o nível III e a Defesa Impecável não mudam. **Direção ao encerrar o turno:** `end_turn` aceita `facing` opcional (`[±1,0]`/`[0,±1]`), aplicado depois das recusas e fora do fim forçado; o cliente abre a bússola (`_bussolaAbrir`: setas/WASD, Enter, Esc) em `endTurn()`; o auto-encerrar usa `endTurn({semBussola:true})` e mantém a direção. **Só em combate:** `_bussolaCabe` exige `_bussolaEmCombate` (monstro vivo alertado ou procurando, o mesmo critério do auto-encerrar, ou lição de treinamento com `tutorial.por_classe[cls].requer_escolher_direcao`); na exploração o turno acaba direto com a direção atual, e o controle volta ao aperto duplo. O servidor marca `requer_encerrar_turno_manual` também para a tarefa `escolher_direcao` (o auto-encerrar não pode fechar o turno dessa lição). **Sem quadro (2026-11-26):** a escolha é direto no tabuleiro: o boneco 3D gira em tempo real (`_bussolaGirarPeao`, `_facingPreview` sobrevive a redesenhos), as 8 casas vizinhas ganham tom por setor (`_setoresDaEscolha`, 2D `_desenharSetoresDirecao2D`, 3D pool `_setoresAtualizar3D`), `endTurn()` com a escolha aberta CONFIRMA, Esc cancela e restaura a direção; a dica de rodapé (`ui.direcao.dica_rodape`) some após a 1ª confirmação (`lfh_bussola_vista`). Teste: `tools/test_direcao_no_tabuleiro.js`. **Entradas da bússola:** setas/WASD/Enter/Esc, roda do mouse (gira no anel N→L→S→O por `GS.girarDirecao`, 1 passo a cada 110 ms, com `preventDefault` para não dar zoom) e o controle (`_bussolaGamepad`: direcional/analógico pela mesma tradução de câmera do movimento, confirmar ou encerrar-turno aceitam, cancelar volta); `_gamepadRequestEndTurn` abre a bússola em vez do aperto duplo. O espelho cliente é `GS.setorAtaque`/`GS.bonusPosicional` (paridade provada por `tools/test_direcao_flanco.py` [7]); a marca de frente no chão é `_desenharMarcasFrente2D` e o pool 3D `_marcasFrenteAtualizar3D` (fora da assinatura do peão, como a rotação). **Fixture de teste:** quem põe um atacante ao lado/atrás do alvo sem definir `facing` recebe bônus; defina a direção do alvo voltada para o atacante. Cobertura: `tools/test_direcao_flanco.py`, `tools/test_direcao_flanco_ataques.py`, `tools/test_direcao_flanco_cliente.js`.

### Retrato de herói morto na cidade (2026-11-25)

A barra de heróis da cidade escolhe `assets/portraits/heroi_morto_caveira.png` quando `alive` é falso; o retrato normal volta quando o templo ressuscita e envia novo `city_state`. A escolha é visual e não altera o personagem ou as regras de ressurreição.

### Atributos dos ataques por arma (2026-11-17)

Ataques de heróis usam Força no acerto e dano corpo a corpo por padrão; acuidade usa o maior modificador de Força/Destreza em ambos; armas que declaram `stat: "dex"` usam Destreza mesmo quando corpo a corpo; armas à distância e arremessos usam Destreza em ambos. Arremesso Bruto das machadinhas mantém Força. A classe não escolhe o atributo da arma: `_CLASS_ATK_ATTR` só identifica a parcela histórica embutida em `atk_bonus`, que `_hero_attack_bonus_with_weapon` substitui sem migrar saves. `_weapon_attribute_modifier` centraliza dano e mão secundária; `_weaponAttributeKey` espelha a regra no cliente. O Machado de Ferro e suas variantes mantêm Arremesso Bruto com Força no acerto e dano à distância; o Arco Bruto do Combatente e suas variantes de madeira usam Destreza no acerto e somam Destreza + Força ao dano (`add_strength_to_damage`, lido por `_weapon_adds_strength_to_damage` na arma, no catálogo ou na arma-base); a Força nunca entra no acerto. Chicotes e a Rapieira do Dueto declaram Destreza. Variantes seguem suas bases; bônus de material/magia continuam separados do atributo. Cobertura: `tools/test_atributos_armas.py`.


### Miniaturas das crianças da Aldeia dos Charcos (2026-11-17)

Os GLBs `garoto_medieval`, `garoto_loiro`, `garoto_pele_escura`, `menina_cabelos_castanhos` e `menina_pele_escura` recebem escala de `0.6` sobre a escala calculada normal (redução de 40%) em `_makePrisonerModel3D`. Os mesmos nomes ficam em `movementFront` de `_monsterFacingToRotY`, retirando o offset padrão de 90° e alinhando a frente ao movimento. As miniaturas não listadas mantêm escala e orientação anteriores.

### Materiais na ficha de status (2026-11-16)

`_menuStatusMarkup` soma o `atk_bonus` da arma além de `p.atk_bonus`, como o cálculo autoritativo de ataque; não subtrair o bônus da arma ao decompor o BBA, pois isso anulava o material no total exibido. Dano soma `dmg_bonus` e `damage_bonus` aditivamente. A mão secundária inclui seus próprios `atk_bonus`/`damage_bonus`, com a parcela da arma nas explicações PT/EN. Cobertura em `tools/test_menu_status.js` para Damasco, Obsidiana e coexistência dos campos de dano.

### Preparar venenos na cidade (2026-11-16)

Frascos `coat_poison` podem ser usados pelo próprio herói vivo na cidade pelo inventário, inclusive a partir do cinto de utilidades. O painel de envenenamento usa `GS.me` e dispensa turno/ação bônus na cidade. `handle_use_item` encaminha armas corpo a corpo para `_preparar_veneno_cidade`; os handlers de munições e lâminas permitem preparo com método `frasco` em `_em_cidade(pid)`, mantendo validação de alvos, capacidade e consumo de frascos. Não há custo de ação ou fome/sede durante esse preparo. Veneno Rápido mantém suas regras de turno. Os resultados usam `push_state_or_city` e as cargas permanecem nos itens para a masmorra.

### Consumir provisões na cidade (2026-11-22)

Na cidade, o inventário permite usar provisões de `food`, `meal_survival`, `ration` e bebidas que restauram fome/sede (`ale`, `ale_ac`, `wine`, `rum`, `hidromel`, `absinto`), inclusive quando o herói não está na vez. A validação autoritativa fica em `handle_use_item`; o cliente libera o botão no `_bagActionState`. O uso não gasta ação bônus. Itens de cura que também restauram fome/sede (Caldo Revigorante, Fermentado de Raízes e Fruto de Lúmen) aplicam todos os seus efeitos na cidade, inclusive se os PV já estiverem cheios. Poções de cura sem efeito de sobrevivência e os demais consumíveis conservam as regras atuais.

### Loot no Acampamento abandonado (2026-11-22)

`DECORATIONS["acampamento_abandonado"]["loot_capaz"]` é `True`, habilitando o campo de loot no editor e a coleta como contêiner no mapa. O catálogo do editor vem de `tools/export_catalog.py`; o fallback de `tools/editor.js` deve manter o mesmo valor. A mudança só habilita loot por instância e não preenche automaticamente os acampamentos existentes.

### Retrato do Rato ND 0 (2026-11-22)

`assets/retratos/monstros/rato_retrato.png` retrata o Rato ND 0 como um pequeno rato branco, com olhos rubi, orelhas e focinho rosados, em um porão medieval. A ficha nativa `rato` usa `portrait: "rato_retrato"` no bestiário; `updateInitiativeTrack` exibe essa imagem para `rato`, distinta do Rato Gigante. A miniatura 3D permanece separada.

### Retrato do Pombo (2026-11-22)

`assets/retratos/monstros/pombo_retrato.png` retrata um pombo-correio cinza em close-up, com pescoço iridescente, barras escuras nas asas e telhados medievais ao fundo. A ficha nativa `pombo` usa `portrait: "pombo_retrato"` no bestiário; `updateInitiativeTrack` exibe a mesma imagem para `pombo`. A miniatura 3D permanece separada.

### Retrato do Gato (2026-11-22)

`assets/retratos/monstros/gato_retrato.png` retrata o Gato comum como uma variação do Gato Aventureiro, mantendo o pelo laranja rajado, os olhos verdes e o lenço azul, sem capa ou armas. A ficha `gato` usa `portrait: "gato_retrato"` no bestiário; `updateInitiativeTrack` exibe a mesma arte para `gato`. O modelo 3D permanece separado.

### Retrato da Ovelha (2026-11-22)

`assets/retratos/monstros/ovelha_retrato.png` retrata a Ovelha em close-up, com lã creme encaracolada e expressão alerta. A ficha nativa `ovelha` usa `portrait: "ovelha_retrato"` no bestiário; `updateInitiativeTrack` exibe a mesma imagem para `ovelha`. A arte foi criada sem uma miniatura PNG de referência; o modelo 3D permanece separado.

### Retrato da Vaca Arisca (2026-11-22)

`assets/retratos/monstros/vaca_arisca_retrato.png` retrata a Vaca Arisca preta e branca, com chifres curvos, faixa branca na testa e focinho rosado, em postura alerta. A ficha nativa `vaca` usa `portrait: "vaca_arisca_retrato"` no bestiário; `updateInitiativeTrack` exibe a mesma imagem para `vaca`. A miniatura do tabuleiro permanece separada.

### Retrato do Cavalo de Sela (2026-11-22)

`assets/retratos/monstros/cavalo_sela_retrato.png` retrata o cavalo castanho com listra branca, crina escura, cabeçada e sela. A ficha nativa `cavalo_sela` usa `portrait: "cavalo_sela_retrato"` no bestiário; `updateInitiativeTrack` exibe a mesma imagem para `cavalo_sela`. A miniatura do tabuleiro permanece separada.

### Retrato do Boneco de Treino (2026-11-22)

`assets/retratos/monstros/boneco_treino_retrato.png` retrata o boneco de treino com alvo vermelho, cabeça de estopa e braços de palha presos por cordas, seguindo a referência do modelo. As fichas personalizadas `boneco_treino` e `boneco_treino_veneno` usam `portrait: "boneco_treino_retrato"` no bestiário; `updateInitiativeTrack` mostra essa imagem para esses dois tipos.

### Retrato do Boneco de Palha (2026-11-22)

`assets/retratos/monstros/boneco_palha_retrato.png` retrata o Boneco de Palha como um objeto inanimado de estopa remendada e palha, com rosto de tecido liso e sem olhos ou alvo pintado. A ficha personalizada `boneco_palha` usa `portrait: "boneco_palha_retrato"` no bestiário; `updateInitiativeTrack` exibe essa arte para `boneco_palha`, distinta do Boneco de Treino. Ambos mantêm o mesmo modelo 3D.

### Retrato de Leonel (2026-11-22)

`assets/retratos/monstros/leonel_retrato.png` retrata Leonel com cabelo castanho na altura dos ombros, barba curta, manto bordô bordado em dourado e capa de pele, seguindo sua miniatura. A ficha personalizada `leonel` e seu espelho `tools/editor_monsters_custom.js` usam `portrait: "leonel_retrato"` no bestiário; `tools/elara_graciero_fichas.py` mantém a mesma chave ao gerar a ficha, e `updateInitiativeTrack` mostra a mesma imagem para `leonel`. A miniatura do tabuleiro permanece separada.

**Ficha de combate (2026-11-22):** o gerador e o espelho do editor usam 55 PV, CA 15, dois ataques de florete +5, e `ultimo_suspiro` equipado. O `leonel_loadout` fixa três Granadas Superiores, duas Bombas Incendiárias, duas Bombas de Fumaça e duas Bombas de Flash; `_configurar_leonel_spawn` materializa as cópias por combate. Fumaça é consumida como reação automática dentro de 4 quadrados e impõe desvantagem ao ataque anunciado; sem fumaça, a Flash é arremessada dentro de 5 quadrados e, se acertar, impõe −2 e desvantagem. Granadas explosivas continuam no uso ofensivo normal da IA. Em `_monster_dies_impl`, o Último Suspiro equipado é consumido uma vez e deixa Leonel com 1 PV; mortes forçadas ignoram a proteção. Consumíveis restantes passam ao saque.

### Retrato do Lorde Vampiro (2026-11-22)

`assets/retratos/monstros/lorde_vampiro_retrato.png` retrata o Lorde Vampiro com coroa, armadura preta e dourada, gola carmesim e espada. O registro `lorde_vampiro` usa `portrait: "lorde_vampiro_retrato"` no bestiário; `updateInitiativeTrack` mostra a mesma arte na iniciativa. A miniatura do tabuleiro permanece separada.

### Retrato do Vampiro Ancião (2026-11-22)

`assets/retratos/monstros/vampiro_anciao_retrato.png` retrata o Vampiro Ancião com gola alta carmesim, armadura preta e dourada e espada. O registro `vampiro_anciao` usa `portrait: "vampiro_anciao_retrato"` no bestiário; `updateInitiativeTrack` mostra a arte para `vampiro_anciao` e o alias `mestre_vampiro`. A miniatura do tabuleiro permanece separada.

### Retrato do Vampiro Jovem (2026-11-22)

`assets/retratos/monstros/vampiro_retrato.png` retrata o Vampiro Jovem pálido, de cabelos negros, capa escura e espada. O registro `vampiro_jovem` usa `portrait: "vampiro_retrato"` no bestiário; `updateInitiativeTrack` mostra a arte para `vampiro_jovem` e o alias `vampiro`. O Vampiro Ancião mantém retrato e miniatura próprios.

### Retrato da Cria Vampírica (2026-11-22)

`assets/retratos/monstros/cria_vampirica_retrato.png` retrata a Cria Vampírica pálida, de cabelos negros e presas. A ficha nativa `escravo_vampirico` e o catálogo do bestiário usam `portrait: "cria_vampirica_retrato"`; `updateInitiativeTrack` exibe a mesma imagem para `escravo_vampirico` e seu alias `cria_vampirica`. A miniatura do tabuleiro permanece separada.

### Retrato do Elemental Elétrico (2026-11-22)

`assets/retratos/monstros/elemental_eletrico_retrato.png` é o retrato do Elemental Elétrico, com forma humanoide de energia azul e relâmpagos branco-azulados. O registro `elemental_eletrico` usa `portrait: "elemental_eletrico_retrato"` no bestiário; `updateInitiativeTrack` mostra a mesma imagem na iniciativa. A miniatura do tabuleiro continua separada.

### Retrato do Elemental de Água (2026-11-22)

`assets/retratos/monstros/elemental_agua_retrato.png` é o retrato do Elemental de Água, com forma humanoide de ondas azul-turquesa e rosto emergindo da água. O registro `elemental_agua` usa `portrait: "elemental_agua_retrato"` no bestiário; `updateInitiativeTrack` mostra a mesma imagem na iniciativa. A miniatura do tabuleiro continua separada.

### Retrato do Elemental de Ar (2026-11-22)

`assets/retratos/monstros/elemental_ar_retrato.png` é o retrato do Elemental de Ar, com forma humanoide composta de correntes de vento e olhos azul-claros. O registro `elemental_ar` usa `portrait: "elemental_ar_retrato"` no bestiário; `updateInitiativeTrack` mostra a mesma imagem na iniciativa. A miniatura do tabuleiro continua separada.

### Retrato do Elemental de Gelo (2026-11-22)

`assets/retratos/monstros/elemental_gelo_retrato.png` é o retrato do Elemental de Gelo, com rosto facetado, olhos azul-ciano e espinhos cristalinos. O registro `elemental_gelo` usa `portrait: "elemental_gelo_retrato"` no bestiário; `updateInitiativeTrack` mostra a mesma imagem na iniciativa. A miniatura do tabuleiro continua separada.

### Retrato do Elemental de Pedra (2026-11-22)

`assets/retratos/monstros/elemental_pedra_retrato.png` é o retrato do Elemental de Pedra, com corpo de placas rochosas e olhos verdes. O registro `elemental_pedra` usa `portrait: "elemental_pedra_retrato"` no bestiário; `updateInitiativeTrack` mostra a mesma imagem na iniciativa. A miniatura do tabuleiro continua separada.

### Retrato do Elemental de Fogo (2026-11-22)

`assets/retratos/monstros/elemental_fogo_retrato.png` é o retrato do Elemental de Fogo, com rosto de chamas e ombros de rocha vulcânica. O registro `elemental_fogo` usa `portrait: "elemental_fogo_retrato"` no bestiário; `updateInitiativeTrack` mostra a mesma imagem na iniciativa. A miniatura do tabuleiro continua separada.

### Retrato do Lobo Cinzento (2026-11-22)

`assets/retratos/monstros/lobo_cinzento.png` é o retrato do Lobo Cinzento. `MONSTER_DEFS` declara `portrait: "lobo_cinzento"`, usado pelo bestiário; `updateInitiativeTrack` mostra o mesmo retrato na fila de turnos. A miniatura `loboCinzento` do tabuleiro continua separada.

`assets/retratos/monstros/lobo_alfa.png` é a variação de pelagem branca/cinza do Lobo Alfa. O registro `lobo_cinzento_customizado` usa `portrait: "lobo_alfa"` no bestiário, e `updateInitiativeTrack` usa esse retrato na iniciativa sem alterar a miniatura `lobo_alfa` do tabuleiro.

### Retrato do Urso Negro (2026-11-22)

`assets/retratos/monstros/urso_negro.png` é o retrato do Urso Negro. O registro base e `urso_negro_customizado` usam `portrait: "urso_negro"` no bestiário, e `updateInitiativeTrack` mostra o mesmo retrato para ambos os tipos. As miniaturas `ursoNegro` do tabuleiro permanecem separadas.

### Retrato do Urso Pardo (2026-11-22)

`assets/retratos/monstros/urso_pardo.png` é o retrato maior e de pelagem castanha do Urso Pardo. O campo `portrait` no registro base aponta para esse arquivo no bestiário; `updateInitiativeTrack` também usa essa arte para `urso_pardo`. A miniatura de tabuleiro compartilhada com Urso Negro permanece igual.

### Retrato do Goblin Combatente (2026-11-22)

`assets/retratos/monstros/goblin_combatente.png` é o retrato do Goblin Combatente. `MONSTER_DEFS` declara `portrait: "goblin_combatente"` para o bestiário; `updateInitiativeTrack` mostra o retrato para esse tipo, mesmo quando a miniatura varia conforme arma e escudo. A miniatura do tabuleiro permanece separada.

### Retrato do Goblin Arqueiro (2026-11-22)

`assets/retratos/monstros/goblin_arqueiro.png` é o retrato do Goblin Arqueiro. `MONSTER_DEFS` declara `portrait: "goblin_arqueiro"` no bestiário e `updateInitiativeTrack` mostra a arte na fila de turnos. A miniatura de tabuleiro `goblinArqueiro` permanece separada.

### Retrato do Goblin Assassino (2026-11-22)

`assets/retratos/monstros/goblin_assassino.png` é o retrato do Assassino Goblin, também chamado Goblin Assassino. `MONSTER_DEFS` declara `portrait: "goblin_assassino"` no bestiário e `updateInitiativeTrack` mostra a arte na fila de turnos. A miniatura de tabuleiro continua usando `goblinDual`.

### Retrato do Goblin Dual (2026-11-22)

`assets/retratos/monstros/goblin_dual.png` é o retrato selvagem do Goblin Dual, mostrando uma arma em cada mão. `MONSTER_DEFS` declara `portrait: "goblin_dual"` no bestiário e `updateInitiativeTrack` usa a mesma imagem para a iniciativa. A miniatura do tabuleiro continua usando `goblinDual`.

### Retrato do Xamã Goblin (2026-11-22)

`assets/retratos/monstros/goblin_xama.png` é o retrato do Xamã Goblin. O registro base e o personalizado usam `portrait: "goblin_xama"` no bestiário; `updateInitiativeTrack` usa a mesma arte para `goblin_xama` e `xama_goblin_customizado`. A miniatura `xamaGoblin` do tabuleiro permanece separada.

### Retrato do Orc Guerreiro (2026-11-22)

`assets/retratos/monstros/orc_guerreiro.png` é o retrato do Orc Guerreiro. O registro base define `portrait: "orc_guerreiro"` no bestiário; `updateInitiativeTrack` mostra essa imagem para o mesmo tipo. A miniatura `orcGuerreiro` do tabuleiro continua separada.

### Retrato do Orc (2026-11-22)

`assets/retratos/monstros/orc_comum.png` é o retrato do Orc base, distinto do Orc Guerreiro. Seu registro aponta `portrait: "orc_comum"` no bestiário e `updateInitiativeTrack` usa essa arte na iniciativa. A miniatura do tabuleiro permanece separada.

### Retrato do Kobold Lanceiro (2026-11-22)

`assets/retratos/monstros/kobold_lanceiro.png` é o retrato do Kobold Lanceiro. `MONSTER_DEFS` declara `portrait: "kobold_lanceiro"` no bestiário e `updateInitiativeTrack` mostra a arte para esse tipo. A miniatura `koboldlanceiro` do tabuleiro permanece separada.

### Retrato do Kobold Besteiro (2026-11-22)

`assets/retratos/monstros/kobold_besteiro.png` é o retrato do Kobold Besteiro, com a besta de mão em destaque. `MONSTER_DEFS` declara `portrait: "kobold_besteiro"` no bestiário e `updateInitiativeTrack` usa o retrato na fila de turnos. A miniatura `koboldbesteiro` do tabuleiro permanece separada.

### Retrato do Kobold Mago (2026-11-22)

`assets/retratos/monstros/kobold_mago.png` é o retrato do Kobold Mago, com vestes arcanas e foco mágico luminoso. `MONSTER_DEFS` declara `portrait: "kobold_mago"` no bestiário e `updateInitiativeTrack` usa o retrato na fila de turnos. A miniatura `kobold_mago` do tabuleiro permanece separada.

### Retrato do Esqueleto Humano (2026-11-22)

`assets/retratos/monstros/esqueleto_humano.png` é o retrato do Esqueleto Humano, com espada curta, armadura gasta e aparência cadavérica. `MONSTER_DEFS` declara `portrait: "esqueleto_humano"` no bestiário e `updateInitiativeTrack` usa essa arte para o tipo `esqueleto_humano`. A miniatura `esqueletoHumano` do tabuleiro permanece separada.

### Retrato do Esqueleto Armadurado (2026-11-22)

`assets/retratos/monstros/esqueleto_armadurado.png` é o retrato do Esqueleto Armadurado, com elmo, malha e placas pesadas. O registro legado `skeleton` declara `portrait: "esqueleto_armadurado"` para o bestiário; `updateInitiativeTrack` usa a arte para esse tipo. A miniatura `esqueletoArmadurado` do tabuleiro permanece separada.

### Retrato do Esqueleto Besteiro (2026-11-22)

`assets/retratos/monstros/esqueleto_besteiro.png` é o retrato do Esqueleto Besteiro, com besta carregada e aljava de virotes. O modelo personalizado `esqueleto_humano_customizado` aponta para `portrait: "esqueleto_besteiro"` no bestiário e `updateInitiativeTrack` usa a mesma arte na iniciativa. A miniatura `esqueletoBesteiro` do tabuleiro permanece separada.

### Retrato do Escorpião de Pedra (2026-11-22)

`assets/retratos/monstros/escorpiao_pedra.png` é o retrato do Escorpião de Pedra, com carapaça rochosa, pinças e ferrão. O registro base e o modelo personalizado declaram `portrait: "escorpiao_pedra"` no bestiário; `updateInitiativeTrack` usa essa arte para `escorpiao_pedra` e `escorpiao_de_pedra_customizado`. A miniatura `escorpiaodepedra` do tabuleiro permanece separada.

### Retrato do Escorpião Negro Gigante (2026-11-22)

`assets/retratos/monstros/escorpiao_negro_gigante.png` é o retrato de carapaça negra para o tipo personalizado `escorpiao_gigante`. O modelo e a ficha do bestiário apontam para `portrait: "escorpiao_negro_gigante"`, e `updateInitiativeTrack` usa a mesma arte na iniciativa. A miniatura/modelo 3D do tabuleiro permanece separado.

### Retrato do Escorpião Pequeno Amarelo (2026-11-22)

`assets/retratos/monstros/escorpiao_pequeno_amarelo.png` é o retrato amarelo-ocre para o tipo personalizado `escorpiao_pequeno`. O cadastro aponta para `portrait: "escorpiao_pequeno_amarelo"` no bestiário, e `updateInitiativeTrack` usa essa imagem na iniciativa. O modelo 3D amarelo e a miniatura do tabuleiro permanecem separados.

### Retrato da Aranha Sombria (2026-11-22)

`assets/retratos/monstros/aranha_sombria.png` é o retrato da Aranha Sombria, com olhos violeta e teias ao fundo. `MONSTER_DEFS` declara `portrait: "aranha_sombria"` no bestiário e `updateInitiativeTrack` usa essa arte para `aranha_sombria`. A miniatura `aranhasombria` do tabuleiro permanece separada.

### Retrato do Crocodilo Jovem (2026-11-22)

`assets/retratos/monstros/crocodilo_jovem.png` é o retrato do Crocodilo Jovem, com escamas oliva e cenário de pântano. `MONSTER_DEFS` declara `portrait: "crocodilo_jovem"` no bestiário e `updateInitiativeTrack` usa a arte para `crocodilo_jovem`. A miniatura `crocodiloJovem` do tabuleiro permanece separada.

### Retrato do Jacaré (2026-11-22)

`assets/retratos/monstros/jacare.png` é o retrato do Jacaré, maior e de focinho mais largo que o Crocodilo Jovem. `MONSTER_DEFS` já aponta `portrait: "jacare"` para o bestiário, e `updateInitiativeTrack` agora usa essa arte para `jacare`. A miniatura do tabuleiro permanece separada.

### Retrato da Cobra Constritora (2026-11-22)

`assets/retratos/monstros/cobra_constritora.png` é o retrato da Cobra Constritora, com o corpo grosso enrolado em destaque. `MONSTER_DEFS` declara `portrait: "cobra_constritora"` no bestiário e `updateInitiativeTrack` usa a mesma arte para `cobra_constritora`. A miniatura `cobraConstritora` do tabuleiro permanece separada.

### Retrato da Cobra Venenosa (2026-11-22)

`assets/retratos/monstros/cobra_venenosa.png` retrata a Cobra Venenosa com capelo aberto e presas à mostra. `MONSTER_DEFS` declara `portrait: "cobra_venenosa"` no bestiário e `updateInitiativeTrack` usa a mesma imagem para `cobra_venenosa`. A miniatura `cobraVenenosa` do tabuleiro permanece separada.

### Retrato do Devorador Orgânico (2026-11-22)

`assets/retratos/monstros/devorador_organico.png` retrata a massa gelatinosa do Devorador Orgânico com aberturas sensoriais e boca central. `MONSTER_DEFS` declara `portrait: "devorador_organico"` no bestiário e `updateInitiativeTrack` usa essa arte para `devorador_organico`. A miniatura `devoradorOrganico` do tabuleiro permanece separada.

### Retrato do Devorador de Metal (2026-11-22)

`assets/retratos/monstros/devorador_metal.png` retrata a massa gelatinosa com armas, placas e moedas corroídas incorporadas ao corpo. `MONSTER_DEFS` declara `portrait: "devorador_metal"` no bestiário e `updateInitiativeTrack` usa a mesma imagem para `devorador_metal`. A miniatura `devoradordemetal` do tabuleiro permanece separada.

### Retrato do Bandido (2026-11-22)

`assets/retratos/monstros/bandido.png` retrata o Bandido encapuzado com armadura de couro gasta e besta ao ombro. `MONSTER_DEFS` já aponta `portrait: "bandido"` para o bestiário, e `updateInitiativeTrack` agora usa a mesma arte para `bandido`. A miniatura do tabuleiro permanece separada.

### Retrato do Capanga (2026-11-22)

`assets/retratos/monstros/capanga.png` retrata o Capanga como um combatente corpulento com couro reforçado e machado. `MONSTER_DEFS` já aponta `portrait: "capanga"` para o bestiário, e `updateInitiativeTrack` agora usa essa arte para `capanga`. A miniatura do tabuleiro permanece separada.

### Retrato do Necromante (2026-11-22)

`assets/retratos/monstros/necromante.png` retrata o Necromante encapuzado com magia verde e uma caveira. `MONSTER_DEFS` declara `portrait: "necromante"` no bestiário e `updateInitiativeTrack` usa essa arte para `necromante`. A miniatura `necromante` do tabuleiro permanece separada.

### Retrato do Mago das Trevas (2026-11-22)

`assets/retratos/monstros/mago_das_trevas.png` retrata o Mago das Trevas com vestes azul-escuras e magia sombria violeta, distinto do Necromante. `MONSTER_DEFS` declara `portrait: "mago_das_trevas"` no bestiário, e `updateInitiativeTrack` usa essa imagem para `dark_mage`. A miniatura do tabuleiro permanece separada.

### Retrato do Zumbi Infectado (2026-11-22)

`assets/retratos/monstros/zumbi_infectado.png` retrata o Zumbi Infectado com pele cinza-esverdeada, olhos turvos e roupas rasgadas. `MONSTER_DEFS` declara `portrait: "zumbi_infectado"` no bestiário, e `updateInitiativeTrack` usa a mesma arte para `zumbi_infectado`. A miniatura `zumbi` do tabuleiro permanece separada.

### Retrato do Bugbear das Sombras (2026-11-22)

`assets/retratos/monstros/bugbear_das_sombras.png` retrata o Bugbear como a criatura monstruosa de sombras da miniatura, com olhos claros e garras. `MONSTER_DEFS` declara `portrait: "bugbear_das_sombras"` no bestiário, e `updateInitiativeTrack` usa essa arte para `bugbear_sombras`. A miniatura `bugbear` do tabuleiro permanece separada.

### Retrato do Ogro de Clava (2026-11-22)

`assets/retratos/monstros/ogro_clava.png` retrata o Ogro com clava pesada de madeira e roupas de pele. `MONSTER_DEFS` declara `portrait: "ogro_clava"` no bestiário, e `updateInitiativeTrack` usa essa arte para `ogro_clava`. A miniatura `ogroClava` do tabuleiro permanece separada.

### Retrato do Ogro de Lança (2026-11-22)

`assets/retratos/monstros/ogro_lanca.png` retrata o Ogro de Lança com lança longa e escudo visíveis. `MONSTER_DEFS` declara `portrait: "ogro_lanca"` no bestiário, e `updateInitiativeTrack` usa essa arte para `ogro_lanca`. A miniatura `ogroLanca` do tabuleiro permanece separada.

### Retrato do Troll (2026-11-22)

`assets/retratos/monstros/troll.png` retrata o Troll de pele verde-oliva, porte robusto e clava pesada. `MONSTER_DEFS` declara `portrait: "troll"` no bestiário, e `updateInitiativeTrack` usa essa imagem para `troll`. A miniatura do tabuleiro permanece separada.

### Retrato do Gilo Dedos Sujos (2026-11-22)

`assets/retratos/monstros/gilo_dedos_sujos.png` retrata Gilo com chapéu gasto, barba escura e duas bestas de mão. A ficha personalizada já declara `portrait: "gilo_dedos_sujos"` no bestiário; `updateInitiativeTrack` usa a mesma imagem na iniciativa. A miniatura do tabuleiro permanece separada.

### Retrato do Lagarto Carniceiro (2026-11-22)

`assets/retratos/monstros/lagarto_carniceiro.png` retrata o Lagarto Carniceiro de duas cabeças, com escamas escuras, espinhos e olhos amarelos, seguindo a miniatura. A ficha personalizada já declara `portrait: "lagarto_carniceiro"` no bestiário; `updateInitiativeTrack` usa a mesma imagem na iniciativa. A miniatura do tabuleiro permanece separada.

### Retrato do Grotão (2026-11-22)

`assets/retratos/monstros/grotao.png` retrata o Grotão com carapaça quase negra, pescoço alongado para a frente, espinhos dorsais, presas e saliva ácida, seguindo a miniatura. As fichas `grotao` e `grotao_customizado` usam `portrait: "grotao"` no bestiário; `updateInitiativeTrack` mostra a mesma arte para ambos os tipos. A miniatura do tabuleiro permanece separada.

### Retrato da Harpia (2026-11-22)

`assets/retratos/monstros/harpia.png` retrata a Harpia com rosto humano, cabelos escuros ao vento, asas cinzentas e garras, seguindo sua miniatura. A ficha personalizada `harpia` usa `portrait: "harpia"` no bestiário; `updateInitiativeTrack` exibe a mesma imagem para `harpia`. A miniatura 3D permanece separada.

### Retrato do Molochus (2026-11-22)

`assets/retratos/monstros/molochos_retrato.png` retrata a criatura quadrúpede de chifres curvos, placas negras e juba flamejante, seguindo a miniatura. As fichas Jovem, Adulto e Ancião declaram `portrait: "molochos_retrato"` no catálogo do bestiário; `updateInitiativeTrack` usa a mesma arte para os três tipos. A arte horizontal `molochos.png` e a miniatura do tabuleiro permanecem separadas.

### Retrato do Garaloux (2026-11-22)

`assets/retratos/monstros/garaloux_retrato.png` retrata o Garaloux com pelagem escura, chifres curvos e asas emplumadas, seguindo a miniatura. As fichas Jovem, Adulto e Alfa declaram `portrait: "garaloux_retrato"` no catálogo do bestiário; `updateInitiativeTrack` usa a mesma arte para os três tipos. A miniatura do tabuleiro permanece separada.

### Retrato do Lacralion (2026-11-22)

`assets/retratos/monstros/lacralion_retrato.png` retrata o Lacralion como aracnídeo de carapaça vermelho-escura, pinças e ferrão curvado, seguindo a miniatura. As fichas Filhote, Adulto e Ancião declaram `portrait: "lacralion_retrato"` no catálogo do bestiário; `updateInitiativeTrack` usa a mesma arte para os três tipos. A miniatura do tabuleiro permanece separada.

### Retrato do Ferrão dos Charcos (2026-11-22)

`assets/retratos/monstros/ferrao_charcos_retrato.png` retrata a aberração dos pântanos com cabeça bulbosa, boca circular cheia de dentes e tentáculos curvados, seguindo a miniatura. As fichas Jovem, Adulto e Ancião declaram `portrait: "ferrao_charcos_retrato"` no catálogo do bestiário; `updateInitiativeTrack` usa a mesma arte para os três tipos e seus aliases. A miniatura do tabuleiro permanece separada.

### Retrato do Bardo (2026-11-22)

`assets/retratos/monstros/bardo.png` retrata o Bardo comum com manto vermelho e alaúde, baseado na miniatura. A ficha nativa e o catálogo declaram `portrait: "bardo"` no bestiário; `updateInitiativeTrack` usa o mesmo retrato para `bardo`. Ele permanece distinto do Bardo da Caravana.

### Retrato do Bardo da Caravana (2026-11-22)

`assets/retratos/monstros/bardo_da_caravana.png` retrata o bardo com manto verde-musgo, detalhes dourados e alaúde, baseado no modelo 3D da caravana. A ficha nativa declara `portrait: "bardo_da_caravana"` no bestiário; `updateInitiativeTrack` usa essa arte para `bardo_da_caravana`, separada do retrato do Bardo comum.

### Retrato do Soldado (2026-11-22)

`assets/retratos/monstros/soldado.png` retrata o soldado de elmo de aço, túnica azul e branca e lança. A ficha personalizada já declara `portrait: "soldado"` no bestiário; `updateInitiativeTrack` usa a mesma imagem para `soldado`. A miniatura do tabuleiro permanece separada.

### Retrato da Vela de Fogo (2026-11-22)

`assets/retratos/monstros/vela_fogo_retrato.png` retrata a Vela de Fogo em close-up, com escamas negras, crista incandescente e cauda flamejante. A ficha personalizada declara `portrait: "vela_fogo_retrato"` no bestiário; `updateInitiativeTrack` usa a mesma arte para `vela_de_fogo` e seu alias. A miniatura e a imagem antiga de corpo inteiro permanecem separadas.

### Retrato do Assassino da Serra (2026-11-22)

`assets/retratos/monstros/assassino_da_serra_retrato.png` retrata o Assassino da Serra em close-up com capuz escuro, máscara de aço e armadura preta com detalhes marrons. A ficha personalizada `assassino_da_caravana` declara `portrait: "assassino_da_serra_retrato"` no bestiário; `updateInitiativeTrack` usa a mesma arte para esse tipo e o alias `assassino_da_serra`. A arte de corpo inteiro e a miniatura permanecem separadas.

### Retrato do Rato Gigante (2026-11-22)

`assets/retratos/monstros/rato_gigante_retrato.png` retrata o Rato Gigante em close-up, com pelo escuro, orelhas rosadas, bigodes e incisivos grandes. A ficha personalizada declara `portrait: "rato_gigante_retrato"` no bestiário; `updateInitiativeTrack` usa a mesma arte para `rato_gigante`. A arte anterior de corpo inteiro e a miniatura permanecem separadas.

### Retrato do Minotauro (2026-11-22)

`assets/retratos/monstros/minotauro_retrato.png` retrata o Minotauro de pelagem cinza-amarronzada, chifres largos, armadura e machado. As fichas Minotauro e Minotauro de Elite declaram `portrait: "minotauro_retrato"` no bestiário; `updateInitiativeTrack` usa a mesma arte para ambos os tipos. A miniatura do tabuleiro permanece separada.

### Retrato do Lobisomem (2026-11-22)

`assets/retratos/monstros/lobisomem_retrato.png` retrata o Lobisomem comum de pelagem cinza, olhos âmbar e presas expostas. A ficha declara `portrait: "lobisomem_retrato"` no bestiário; `updateInitiativeTrack` usa essa imagem para `lobisomem`. O Alfa usa ficha, retrato e miniatura próprios.

### Retrato do Lobisomem Alfa (2026-11-22)

`assets/retratos/monstros/lobisomem_alfa_retrato.png` retrata o Alfa maior e mais sobrenatural, com pelagem quase negra, olhos vermelhos luminosos e aura azulada. A ficha declara `portrait: "lobisomem_alfa_retrato"` no bestiário; `updateInitiativeTrack` usa essa imagem para `lobisomem_alfa`, distinta da arte do Lobisomem comum.

### Retrato da Medusa (2026-11-22)

`assets/retratos/monstros/medusa_retrato.png` retrata a Medusa com serpentes no lugar dos cabelos, pele cinza-pálida e olhar verde-dourado. As fichas Medusa, Grande Medusa e Grande Górgona declaram `portrait: "medusa_retrato"` no bestiário; `updateInitiativeTrack` usa a mesma arte para os três tipos.

### Retrato do Ciclope (2026-11-22)

`assets/retratos/monstros/ciclope_retrato.png` retrata o Ciclope em close-up, destacando o olho único, a armadura gasta e a clava. A ficha declara `portrait: "ciclope_retrato"` no bestiário; `updateInitiativeTrack` usa essa imagem para `ciclope`. O JPEG anterior e a miniatura permanecem separados.

### Retrato do Gigante Rúnico (2026-11-22)

`assets/retratos/monstros/gigante_runas_retrato.png` retrata o Gigante Rúnico em close-up, com barba branca longa, olhos e runas azuis luminosos e parte do cajado rúnico. A ficha `gigante_runico` usa `portrait: "gigante_runas_retrato"` no bestiário; `updateInitiativeTrack` mostra essa arte para `gigante_runico` e `gigante_runas`. A miniatura do tabuleiro permanece separada.

### Retrato do Gigante da Guerra (2026-11-22)

`assets/retratos/monstros/gigante_guerreiro_retrato.png` retrata o Gigante da Guerra em close-up, com cabeça raspada, barba escura, ombreira de ferro e partes do machado e escudo. A ficha `gigante_guerra` usa `portrait: "gigante_guerreiro_retrato"` no bestiário; `updateInitiativeTrack` mostra a mesma arte para `gigante_guerra` e `gigante_guerreiro`. A miniatura do tabuleiro permanece separada.

### Retrato do Tiranossauro Rex (2026-11-22)

`assets/retratos/monstros/tiranossauro_rex_retrato.png` retrata o Tiranossauro Rex em close-up, com escamas verde-oliva, olho âmbar e mandíbula aberta. A ficha `tiranossauro_rex` usa `portrait: "tiranossauro_rex_retrato"` no bestiário; `updateInitiativeTrack` mostra a mesma arte na iniciativa. A miniatura do tabuleiro permanece separada.

### Retrato do Tirano da Mata (2026-11-22)

`assets/retratos/monstros/tirano_da_mata_retrato.png` retrata a fera reptiliana de escamas negras, espinhos dorsais e mandíbula cheia de dentes, seguindo a miniatura. As fichas Tirano da Mata e Tirano Ancestral declaram `portrait: "tirano_da_mata_retrato"` no bestiário; `updateInitiativeTrack` usa a mesma imagem para ambos. A antiga imagem de cena e a miniatura permanecem separadas.

### Retrato do Esqueleto Animal (2026-11-22)

`assets/retratos/monstros/esqueleto_animal.png` é o retrato do Esqueleto Animal quadrúpede, com crânio alongado e costelas expostas. `MONSTER_DEFS` declara `portrait: "esqueleto_animal"` no bestiário e `updateInitiativeTrack` usa essa arte para `esqueleto_animal`. A miniatura `esqueletoAnimal` e o retrato do Grande Esqueleto Animal permanecem separados.

### Retrato do Grande Esqueleto Animal (2026-11-22)

`assets/retratos/monstros/esqueleto_animal_grande.png` retrata o Grande Esqueleto Animal como um urso esquelético de postura ereta, tórax largo e patas dianteiras erguidas. O modelo personalizado `esqueleto_animal_customizado` declara `portrait: "esqueleto_animal_grande"` no bestiário; `updateInitiativeTrack` usa essa arte para o tipo personalizado. A miniatura `esqueleto_animal_grande` do tabuleiro permanece separada.

### Transferência dos baús (2026-11-16)

`src/ui/inventoryModal.js`, em `_renderStorage`, usa uma tela exclusiva com baú e inventário (equipamento, cintos e bolsa), sem os painéis de status e atalhos do inventário normal. O mesmo layout atende os baús compartilhado e individual. `.storage-main` limita a altura à janela e permite rolagem de todo o conteúdo, incluindo os slots extras de mochilas; a posição de rolagem é preservada ao redesenhar após transferências. As preferências dos painéis do inventário normal não são aplicadas nessa tela.
### Desempenho online: entrega de arquivos (2026-11-17)

Medido no navegador (login, cidade, 5 lojas, Campo de Treinamento): a primeira visita trafegava 164 MB e passou a 39 MB; o envio de estado do servidor já era leve (~4 ms e ~14 KB por jogador a cada ação) e não mudou. Quatro peças, todas em `_serve_static` (`server.py`): **(1) versão do cliente:** `_versao_cliente()` (hash de mtime+tamanho de `index.html`, `game.js`, `game.css` e `src/**/*.js`) é carimbada no `index.html` servido (`window.LFH_VER`, `_index_com_versao`); os scripts usam `?v=<versão>` em vez de `Date.now()` e respondem `immutable` quando o `v` bate (`_cache_do_estatico`). O ETag do index leva a versão e não há `Last-Modified`, senão um script alterado ficaria preso no cache. `_ASSET_VER` do `game.js` usa a mesma versão. **(2) cache da arte:** `assets/` pedido de fora do micro (`_pedido_de_fora`, pelo `Host`) ganha `max-age=3600, stale-while-revalidate=604800`; em localhost segue `no-cache`, para a arte trocada aparecer na primeira recarga. **(3) miniaturas:** `?w=<largura>` (lista `_MINI_LARGURAS`) devolve a imagem reduzida, guardada em `.cache/miniaturas/` com mtime e tamanho do original no nome (`_miniatura`). O cliente pede 192 nos ícones de item (`itemIconHTML`, com `loading="lazy"`), 128 nos de habilidade, 512 em `assets/pawns/` e 768 em `assets/objetos/` (`_ASSET_LARGURA` em `_assetURL`; `_imgURL` é o helper). **(4) PNG grande sem `?w=`** (200 KB ou mais, em `assets/`) vai no mesmo tamanho em WebP para o navegador que manda `Accept: image/webp` (`Vary: Accept`): cobre fundos de cena, telas de transição e retratos sem tocar no cliente. Precisa do Pillow (agora em `requirements.txt`); sem ele o servidor serve o original. As miniaturas são geradas no primeiro pedido, em segundo plano ao subir (`_preaquecer_miniaturas`) ou de antemão por `python -X utf8 tools/gerar_miniaturas.py`. **Imagem nova exibida pequena: peça com `_imgURL(caminho, largura)`.** Não use `?v=Date.now()` em arte nem em script. Junto: `_manter_ws_vivo` manda ping a cada 40 s (túneis derrubam WebSocket parado; não exige resposta), e o GLB do herói perdeu o `?v=Date.now()` que o rebaixava a cada sessão. O que ainda pesa são os modelos 3D (`assets/objetos/*.glb`, com textura embutida) e a música. Teste: `python -X utf8 tools/test_desempenho_online.py`.

### Tour da Fazenda do Leste pelo Mestre de Armas (2026-11-21)

O Refúgio dos Heróis (ponto `type: refugio`; em Alva e Luz é a Fazenda do Leste, liberada pelo fato `elara_fazenda_vencida`) é apresentado por um tour guiado, no mesmo estilo do tour da cidade, e não mais por um ponto/cena do Mestre de Armas no mapa (o `mestre_armas_alva` e o fato `elara_refugio_presenteado` saíram; `tools/gerar_campanha_elara.py` só apaga o que versões antigas criaram). **Servidor:** `_refugio_tour_id()` manda o id fixo `"refugio"` em `city_state.tutorial.tour_refugio_id` sempre que `refugio_state.unlocked` vale e existe ponto `refugio` com requisito; o payload monta os pontos ANTES do dict para o id sair já no city_state que desbloqueia. Save que liberou a Fazenda antes do tour existir também recebe: quem decide é o cliente, uma vez por conta. **Cliente:** `_refugioTour*` em `game.js`, estado por conta em `localStorage` (`lfh.tutorial.refugioTour.<conta>`), uma vez por conta. O passo é derivado da tela aberta (`_refugioTourVista`: mapa → externa → comum → quarto), então voltar ou abrir fora de ordem não desalinha o texto; os botões das cenas do Refúgio levam `data-refugio-acao` e o do passo recebe `tutorial-tour-target`. Dentro das cenas o cartão sobe para o alto à direita (`refugio-tour-topo`). Sair do Refúgio depois de ver o quarto conclui; espera os slides de história e o tour da cidade, se ativo. Textos em `ui.tutorial.refugio.*` (`src/lang/tutorial.js`). Teste: `python -X utf8 tools/test_refugio_tour.py`.

### Percepção por raio: esconderijos e armadilhas (2026-11-25)

`_procurar_esconderijos` (chamada em `handle_move`) agora faz a percepção passiva por raio: o herói nota o que está escondido a até metade do raio de visão (`_raio_percepcao` = `ceil(visão/2)`, mín. 1), com linha de visão (adjacente dispensa). Rolagem secreta `d20 + (Percepção − 10)` (+2 Ladino), −1 por casa além da primeira, uma por herói e por faixa: testa quando o objeto entra no raio e de novo a 2 e a 1 casa (`_faixas_percepcao`, `_tentar_perceber`; `buscado_por` virou dict `{classe: [faixas]}`, e a lista antiga de saves vale como "já testou tudo"). Alvos em `_alvos_de_percepcao`: esconderijos (CD `cd_busca`), armadilhas colocáveis hostis (CD da armadilha, padrão 12) e armadilhas de objeto/baú (`trap_revealed`, o ⚠ que já existia). Armadilhas de buraco procedurais (`self.traps`) ficam fora e seguem pela revelação por `explored`. **Suspeita × identificada:** passar no teste põe `arm["suspeita"]` e `_serializar_armadilhas` manda um marcador genérico (`tipo: "suspeita"`, ⚠️, `ui.armadilha.suspeita`, sem `image`, `visivel: true`), então o cliente não mudou; Detectar Armadilhas (`_revelar_armadilhas_raio`, que põe `visivel`), a vela reveladora e a tentativa de desarmar identificam o tipo real. Detectar Armadilhas segue achando esconderijos sem rolar até o raio de visão inteiro. Textos: `narracao.armadilha_suspeita`, `narracao.armadilha_suspeita_objeto`. Teste: `python -X utf8 tools/test_percepcao_raio.py`.

### Abas do Mercador por tipo (2026-11-25)

O Mercador deixou de ter uma aba "Equipamentos" única e passou a ter, nesta ordem (`GS.ABAS_MERCADOR`, em `gameState.js`; a ordem é índice de lógica): Elmos (slot `head`), Anéis (`ring`), Botas (`boots`), Talismãs e amuletos (talismãs, Amuleto da Sorte, do Alcance Arcano, da Jornada e Relicário), Mochila e carga (efeitos `bagslots` e `utility_belt`: mochilas, alforjes, Maravilhas e cintos), Grimórios (efeito `grimoire` e a Bola de Cristal, que ocupam a mão do escudo), Outros equipamentos (o resto do que se equipa: Último Suspiro), Consumíveis, Instrumentos, Arremessáveis, Venenos, Pergaminhos e Vender (sempre a última). `GS.abaMercadorDoItem(item)` é a regra pura e única: cada item cai em UMA aba e o que não tem regra própria vai para "Outros equipamentos" (se se equipa) ou "Consumíveis", então nada some; `game.js` compara pelo id da aba, não por número, e uma aba sem itens (cada cidade vende um conjunto) mostra `ui.loja.aba_vazia`. Testes: `python -X utf8 tools/test_mercador_abas.py` (estoque real de cada cidade) e `node tools/test_mercador_abas_cliente.js`.

### Catálogo da Guilda no game_state (2026-11-25)

O catálogo da Guilda (`GUILD_CATALOG`) só chegava ao cliente pelo `city_state` (`guildCatalogCache`), então quem entrava direto na masmorra — continuar um jogo salvo dentro dela, religar, recarregar a página — ficava com o catálogo vazio e **nenhum botão de técnica** aparecia no HUD, nem as concedidas por itens equipados (Ataque Giratório da Lâmina do Vento e da Lâmina de Kriswoo) nem o menu H. Agora `_game_state_payload` manda `guild_catalog` e ele é campo diferível (`ESTADO_DIFERIVEL`, uma vez por conexão, ~57 KB; `broadcast_city_state` limpa o cache de envio e a volta da cidade reenvia); `gameState.js` guarda em `guildCatalogCache` ao receber o `game_state` (lista vazia não apaga). Testes: `python -X utf8 tools/test_guild_catalog_game_state.py` e `node tools/test_guild_catalog_cliente.js`.


### Aviso e marcador do esconderijo notado (2026-11-25)

Quando um herói nota um esconderijo (percepção ou Detectar Armadilhas), `_avisar_esconderijo_achado` narra no log e faz broadcast de `esconderijo_achado {decor_id, pos, heroi_id, texto}`. O cliente (`GS.on('esconderijoAchado')`, um só ouvinte) mostra um toast e guarda o objeto em `_achadosAtivos` por 6 s: no 3D `_updateAchados3D` desenha um anel dourado pulsando no chão do objeto e no 2D uma moldura pulsante (que reagenda o redesenho por `_agendarChamas2D`). Objetos com `tem_loot` ganham no 3D um marcador 💰 (`_decorLootBadge3D`), sincronizado por quadro em `_syncLootBadges3D` e não em `renderMap3D`, porque a malha de uma decoração com GLB só existe depois que o arquivo carrega, depois do estado que a trouxe; o 2D já tinha o 💰. A falha do teste continua silenciosa (a rolagem é secreta). Testes: `python -X utf8 tools/test_esconderijo_aviso.py` e `node tools/test_esconderijo_aviso_cliente.js`.

### Esconderijos com itens mágicos (2026-11-17)

Decoração com conteúdo (`loot_capaz`) aceita `escondido: true` e `cd_busca` (5–30, padrão `ESCONDERIJO_CD_PADRAO` = 13); `validar_dungeon` exige `loot` quando escondido. Enquanto ninguém o nota, `_decor_oculto` faz `_serializar_decoracoes` mandar `tem_loot: false` (sem 💰 e sem clique no cliente) e `handle_interagir_decor`/`_abrir_decor_loot`/`handle_take_from_decor`/`handle_take_all_from_decor` recusam como objeto vazio. **Busca:** `_procurar_esconderijos(p)`, chamada em `handle_move` logo após `_verificar_falas`: ao terminar um passo ao lado do objeto, cada herói (por `class_id`) testa UMA vez `d20 + (Percepção − 10)` (+`ESCONDERIJO_BONUS_LADINO` = 2 para o Ladino) contra a CD; a rolagem é secreta e só o sucesso é narrado (`narracao.esconderijo_achado`), virando `encontrado` (campos `encontrado`/`buscado_por` vão na foto da sala). Cliente sem mudança: o 💰 aparece quando `tem_loot` vira verdadeiro. **Detectar Armadilhas ligada** (Ladino, ou quem a ganhou por item) acha o esconderijo sem rolagem dentro do raio da detecção (o raio de visão, o mesmo das armadilhas) e com linha de visão a alguma casa do objeto: `_detectar_esconderijos(p)` roda ao ligar a habilidade, na manutenção do início do turno (`_cobrar_manutencao_detectar`) e a cada passo (dentro de `_procurar_esconderijos`), e narra `narracao.esconderijo_detectado`. Editor: no painel do objeto, "🔎 esconderijo" e "CD para encontrar" dentro da seção de conteúdo; `buildJSON`/`loadJSON` preservam os dois campos. **Conteúdo:** `tools/esconder_tesouros.py` (tabela `ESCONDERIJOS`, idempotente, `--simular`) coloca 38 esconderijos, um ou dois em cada masmorra (dois em todas as de Sombras e Charcos) das campanhas de Elara, Sombras e Charcos (as três Praças dos Escorpiões, caminhos exclusivos, guardam o mesmo achado), com itens mágicos de raridade crescente conforme o nível da etapa. A casa opcional no fim da linha cria o objeto quando o mapa não tem nenhum que sirva (as Minas não tinham decoração e o Trono do Troll não tinha objeto que servisse). Ele só regrava `loot`/`escondido`/`cd_busca` de objetos que já existem (pelo id); **gerador de campanha que reescrever um mapa com --forcar apaga o esconderijo: rode o script de novo.** Os mapas gerados agora divergem da assinatura dos geradores e contam como editados à mão. Teste: `python -X utf8 tools/test_esconderijos.py`. **Sorteados (2026-11-24):** `tools/esconder_aleatorios.py` soma esconderijos por mapa (131 no total nos mapas de Elara, Sombras e Charcos, mais `casa_secreta` e `fazenda`) escolhidos entre os objetos `loot_capaz` livres (barris, sacos, caixas, estantes, mesas, camas, carroças, árvores; árvore comum pesa 0,25 no sorteio e há distância mínima entre achados). Cada achado é mágico/especial, comida e bebida (pão, carne, pernil, leite, caldo, hidromel, rum, absinto...) ou os dois, com raridade pelo nível da etapa e CD 11–15; nunca fica vazio e nenhum mágico sorteado se repete na campanha. A semente é por mapa e o resultado fica em `tools/.esconderijos_aleatorios.json`: rodar de novo reaplica o MESMO sorteio (use `--refazer` para sortear outro; ele desfaz o anterior antes). As variantes que copiam outro mapa (as 3 Praças, Leonel alerta) usam o sorteio do original. **Gerador que reescrever um mapa com --forcar apaga o achado: rode este script de novo.** Fora do sorteio: `floresta`, `floresta_2`, tutorial, mapas de teste. Teste: `python -X utf8 tools/test_esconderijos_aleatorios.py`.

### Correções de combate achadas por simulação (2026-11-16)

Três falhas que derrubavam a ação com exceção: (1) a Aura Escaldante do Molochus passava a ficha do monstro como "quem matou" e quebrava quando a aura matava outro monstro; `_molochus_aplicar_fogo` agora manda o id, e `_monster_dies` converte ficha em id por segurança. (2) O Pisoteio Colossal dos gigantes juntava casas `[x, y]` (listas) num conjunto e quebrava sempre que disparava; agora usa tuplas. (3) A Cola Alquímica em criatura com movimento 0 (boneco de treino) quebrava a narração; `_aplicar_controle_arremesso` grava a duração também nesse caso. `_ativar_guerreiro_luz` ignora `bonus` que não seja dicionário. Testes: `python -X utf8 tools/test_correcoes_combate.py` e `tools/test_molochus.py` [5].

### Miniatura 3D do Gato (2026-11-14)

A chave `gato` em `_MONSTER_GLB_MODELS` usa `assets/models3d/monstros/gato_aventureiro.glb`, copiado de `Downloads/gato_aventureiro.glb`. `gato` também está em `movementFront` na calibração `_monsterFacingToRotY`: remove o offset padrão de 90° para que a frente do modelo acompanhe o movimento. A miniatura 2D, ficha e mecânicas do gato não mudam.

### Orientação 3D do Esqueleto Armadurado (2026-11-14)

`skeleton` e `esqueletoArmadurado` estão em `movementFront` na calibração `_monsterFacingToRotY`, removendo o offset padrão de 90° para alinhar a frente de `assets/models3d/monstros/esqueleto_armadurado.glb` com o movimento. Ficha, footprint e imagem 2D permanecem iguais.

### Grande Esqueleto Animal (2026-11-14)

O registro customizado mantém o ID `esqueleto_animal_customizado` para preservar colocações existentes em mapas e saves, mas seu nome exibido é **Grande Esqueleto Animal**. É ND 2, ocupa `[1,1]`, tem 36 PV, CA 14, FOR 18/DES 12/CON 16/INT 2 e salvamentos Fort +5/Ref +3/Vont −2. Mordida +6 (`1d8+4`) e Garras +6 (`1d6+4`, dois ataques). Mantém as imunidades/resistências de esqueleto: veneno e controle mental, perfurante −2, cortante −1, contundente +2 e dano sagrado ×2. Brutalidade dá +2 de dano aos ataques do turno, recarga 4 rodadas; Golpe Devastador multiplica por 1,25 o dano total do próximo acerto antes das resistências, recarga independente de 4 rodadas. As recargas limitam o uso, sem cota diária. A arte 2D é `assets/pawns/monstros/esqueleto_animal_grande/esqueleto_animal_grande.png`; o GLB é `assets/models3d/monstros/esqueleto_animal_grande.glb`, colorizado no Blender por projeção dos tons da PNG em cores de vértice, preservando a malha original. O processo e a prévia ficam em `tools/recolor_esqueleto_animal_grande.py` e `Downloads/esqueleto_animal_grande_colorido_preview.png`. O catálogo do editor é gerado em `tools/editor_monsters_custom.js`. O validador do editor preserva `categoria` nos ataques para as resistências físicas de esqueletos continuarem funcionando após salvar. `esqueleto_animal_customizado` e `esqueleto_animal_grande` também estão em `movementFront` na calibração `_monsterFacingToRotY`, removendo o offset padrão de 90° para alinhar o modelo ao movimento.

### Vários reféns e resgate por faixas (2026-11-07)

Um mapa aceita até `MAX_REFENS` (12) reféns: `prisoners` (lista de `{pos, nome?, image?, model3d?, room_id}`) ou a chave antiga `prisoner`, que `_refens_da_definicao` carrega como lista de um (mapa de um refém não muda ao abrir nem ao salvar pelo editor; foto antiga é convertida ao carregar). `GameRoom.prisoners` guarda cada refém com id estável `refem_N`, `modo` (`guiar` padrão | `seguir`), `salvo`, `freed`, `rescuer_pid`; o `game_state` manda só `prisoners` (vivos, não salvos, com casa no tabuleiro — os apelidos `pr:singleton`/`__prisioneiro__`/`prisoner` caíram e só sobrevivem como entrada aceita para saves e clientes antigos). `libertar_prisioneiro` aceita `refem_id` (ação principal, um por vez; com mais de um cativo adjacente o cliente abre a escolha), `mover_prisioneiro`/`mover_prisioneiro_caminho` aceitam `refem_id`, e `set_modo_refem {refem_id, modo}` (`handle_set_modo_refem`, ação livre, só de quem controla; refém de treino só anda guiado) alterna Guiar/Seguir. **Guiar** move à mão na janela pós-turno, na mesma ordem estrita dos servos; **Seguir** roda ao fim do turno do dono em `_mover_refens_seguindo`: até 6 casas, do mais perto ao mais longe, sem abrir vez nem pedir clique, parado se não houver caminho. **Chegada:** `_refem_chegou` — quem fica na casa ou ao lado do destino (`_destino_resgate`: `objectives.primary.destino` `saida`|`entrada`, ausente = regra antiga) vira `salvo`, sai do mapa e não é mais atingível, nos dois modos; morte passa por `_prisioneiro_morre`.

**Faixas:** com `objectives.primary.faixas` (`[{de, ate, xp, gold, renome, fato}]`, `meta`, `destino`), o resgate é por quantidade: `_resgate_contagem` (salvos/mortos/total/meta) alimenta o HUD ("3/6 salvas, meta 4"), a morte de um refém **não** dispara `se_falhar` nem `rescue_failed`, e o "Encerrar missão" abre na meta ou quando não resta refém no mapa. A recompensa é calculada **ao encerrar** (`_pagar_faixa_resgate`, `_faixa_atual`; `_faixa_paga` na foto impede pagar duas vezes) e os secundários são pagos uma vez cada quando se cumprem (`_secundarios_pagos`, na foto), porque antes saíam no instante do principal. `_validar_faixas_resgate` exige faixas com mais de um refém e confere destino existente, meta ≤ total e cobertura de 0 ao total sem buraco nem sobreposição. Sem `faixas`, `rescue_prisoner` funciona como sempre (Elara, celeiro, mansão, tutorial do Paladino). Editor: a ferramenta de prisioneiro adiciona um por clique (painel por refém com nome, imagem e modelo; selecionar/mover/apagar/copiar/colar), e o objetivo de resgate ganha destino, meta e tabela de faixas. Cliente: `GS.prisoners`, `ehRefemId`, `refemPorId`, `nomeProprioRefem`, `setModoRefem`, `libertarPrisioneiro(refemId)`; peões `pr:<id>` em 2D/3D, botão Guiar/Seguir no painel e contador no HUD de objetivos. Aldeia dos Charcos: ver a campanha abaixo. Testes: `python -X utf8 tools/test_varios_refens.py`, `node tools/test_varios_refens_cliente.js`, `node tools/test_varios_refens_editor.js`, `test_tutorial_refem.py`, `test_refem_consequencia.py` e `node tools/test_refem_caminho_cliente.js`. Spec: `docs/superpowers/specs/2026-11-06-varios-prisioneiros-design.md`.

### Armas de Prata

As variantes de prata mantêm seus preços atuais. O primeiro nível de corrosão não causa penalidade; ao atingir o segundo nível, a arma é destruída. A propriedade `silver` continua permitindo dano contra inimigos resistentes a armas normais.

### Besta do Duelista (2026-11-12)

`besta_duelista` custa 30 moedas e causa 1d6 perfurante usando Destreza, com alcance de 4 quadrados em linha reta ortogonal. É de uma mão, aceita todos os tipos de virote e qualquer classe pode usá-la. Usa `assets/itens/besta_do_duelista.png`. A especialização existente Disparo Duplo permite pareá-la na mão secundária com uma Besta de Mão ou outra Besta do Duelista; não há poder ou recarga adicional. Está à venda nas cinco ferrarias.

### Bestas Repetidoras (2026-11-12)

`besta_repetidora_patrulha` custa 70 moedas, causa 1d6 e alcança 6 quadrados em linha reta ortogonal; `besta_repetidora_guerra` custa 120 moedas, causa 1d8 e alcança 8. Ambas são armas mundanas de duas mãos, usam Destreza no ataque e dano e aceitam todos os virotes. A de Patrulha pode ser usada por Guerreiro, Paladino, Bardo, Ladino e Clérigo; a de Guerra continua restrita a Guerreiro, Paladino, Bardo e Ladino. A habilidade ativa **Disparo Duplo** usa a ação principal, exige dois virotes disponíveis e faz dois ataques separados contra o mesmo alvo; se o primeiro ataque o derrotar, o segundo não dispara. Recarga: 10 rodadas. As armas estão à venda nas cinco ferrarias e usam `assets/itens/besta_repetidora_media.png` e `assets/itens/besta_repetidora_poderosa.png`. Mensagem cliente-servidor: `repeating_crossbow_weapon`; resolução autoritativa em `handle_repeating_crossbow_weapon`.

No cliente, a mira de Disparo Duplo percorre `game_state.tiles`, que contém as dimensões efetivamente enviadas pelo servidor. O botão fecha os menus e reúne os dados da arma de combate com os do equipamento antes de iniciar a seleção. A recarga só começa após o ataque validado.

### Ganchos de Corrente (2026-11-13)

`gancho_corrente` custa 80 moedas: 1d6 perfurante usando Destreza, alcance de 3 casas em linha reta, sem bônus mágico, e pode ser usado por Bardo, Ladino, Paladino e Guerreiro. `gancho_escorpiao_superior` custa 180 moedas e mantém o dano e as classes, alcançando 5 casas. Ambos usam `assets/itens/get_over_here.png`. Uma vez a cada 10 rodadas, um acerto tenta puxar o alvo: Fortitude CD 13 evita; a falha puxa até 2 casas (3 na versão superior) em direção ao portador. O caminho para em obstáculos, paredes e criaturas; ocupa casas respeitando footprints e terreno. Entrar em um abismo resolve a queda normal do jogo (morte instantânea de criatura no chão); voo evita a morte. O cooldown `chain_pull_ready_round` é guardado na instância equipada, e `chain_hook_range`, `chain_pull_distance`, `chain_pull_cooldown` e `chain_pull_save_dc` são preservados ao comprar e sincronizados para o combate. O Gancho Superior de Prata custa 980 moedas: preço do item especial (180) mais a prata calculada sobre o Gancho de Corrente-base (80 × 10). Os dois itens aparecem nas cinco listas `ferreiro_weapon` e no catálogo do editor; a arte compartilhada é `get_over_here.png`.

Os dois ganchos também têm variantes mundanas de Aço Damasco (+1 no acerto, +20 moedas e N=1/M=2), Obsidiana de Ferro (+1 dano, +20 moedas; o primeiro golpe corrosivo destrói), Liga de Titânio (sem bônus ofensivo, +30 moedas e N=2/M=3) e Prata (sem penalidade no primeiro nível de corrosão e destruição no segundo). Gancho de Corrente de Prata custa 800 moedas; Gancho do Escorpião Superior de Prata custa 980, somando seu preço especial de 180 ao custo de prata do Gancho de Corrente-base (80 × 10). Preservam alcance, puxão, recarga, CD e classes da base; todas aparecem nas cinco ferrarias e no catálogo. Cada variante usa seu PNG próprio em `assets/itens/gancho_*_<material>.png`.

### Rapieira do Dueto (2026-11-13)

`rapieira_do_dueto` custa 140 moedas, é mundana e exclusiva do Bardo; causa 1d6 perfurante usando Destreza. Enquanto uma Lira estiver equipada na mão secundária e o Dueto Marcial ativo, o primeiro contra-ataque gratuito do Bardo em cada rodada causa +1d4 perfurante. A recarga e a cota normal do Dueto continuam iguais; Lira Rúnica pode gerar seu segundo contra-ataque, sem o d4 adicional. Variantes: Aço Damasco (160, +1 acerto), Obsidiana de Ferro (160, +1 dano), Liga de Titânio (170, N=2/M=3) e Prata (260, preço especial de 140 mais 10 vezes a Espada Curta-base de 12, usada como referência por não haver rapieira simples no catálogo). Todas preservam a habilidade e a restrição de classe e estão nas cinco ferrarias. Usam as artes PNG existentes da Rapieira do Duelista, em `assets/itens/rapieira_duelista*.png`. O campo `bardo_lira_counter_d4` é preservado na compra, sincronização de combate e catálogo do editor.

### Adaga do Retorno: preços de material (2026-12-02)

`adaga_retorno` custa 800 moedas. A Adaga do Retorno de Prata custa 850, somando 10 vezes o preço da adaga-base (5 × 10 = 50) ao preço do item encantado. As variantes de Aço Damasco, Obsidiana de Ferro e Liga de Titânio mantêm seus valores e efeitos já cadastrados.

### Lâminas de Riposta (2026-11-13)

Consumível mundano do Ladino, custa 5 moedas por lâmina e usa `assets/itens/laminas_de_riposta.png`. Pilhas de até 10; cópias com os mesmos `poison_ids` podem ser juntadas. Quando um ataque corpo a corpo errar o Ladino e o atacante estiver adjacente, ele pode gastar uma lâmina para um contra-ataque corpo a corpo usando Destreza, causando 2 de dano; limite de uma reação por rodada. Natural 1 no contra-ataque causa 2 de dano ao Ladino; se a lâmina estiver envenenada, ele também testa o veneno. Um frasco prepara até 10 lâminas com um veneno, preservado nos metadados `poison_ids`; nome envenenado e descrição do frasco ficam na pilha. O item está no `SHOP_MERCHANT` de todas as cidades. Mensagens: `envenenar_laminas`, `juntar_laminas`; a escolha reativa reutiliza `smoke_reaction_choice` com `item_id: "laminas_riposta"`.

### Variantes mundanas de materiais (2026-11-12)

As 15 armas de Aço Damasco e 11 armas de Freixo Negro herdam perfil, munição, alcance, restrições de classe e propriedades especiais da arma-base. São mundanas: concedem +1 no acerto, nenhum bônus de dano e toleram um nível de corrosão sem penalidade (`corrosao_resistente: 1`), seguido dos dois níveis penalizados padrão. Cada variante custa 20 moedas a mais que a arma-base e usa seu PNG próprio em `assets/itens/*_aco_damasco.png` ou `assets/itens/*_freixo_negro.png`. Aço Damasco é corroído pelo Devorador de Metal; Freixo Negro, pelo Devorador Orgânico. As variantes estão nas cinco listas `ferreiro_weapon`; `material`, bônus e tolerância à corrosão persistem na compra. `tools/export_catalog.py` publica os metadados no catálogo do editor.

Obsidiana de Ferro é a variante metálica das mesmas 15 armas corpo a corpo; Cedro Rubro é a variante de madeira dos mesmos 11 arcos e bestas. Ambos mantêm o perfil, munição, alcance, restrições de classe e poderes da arma-base, são mundanos, concedem +1 de dano e são frágeis à corrosão (`corrosion_max: 1`): o primeiro golpe corrosivo destrói a arma, como a Obsidiana/Cedro de armaduras e escudos. Cada uma custa 20 moedas acima da arma-base. Obsidiana de Ferro é corroída pelo Devorador de Metal; Cedro Rubro, pelo Devorador Orgânico. Seus PNGs são `assets/itens/*_obsidiana_ferro.png` e `assets/itens/*_cedro_rubro.png`; as 26 variantes estão nas cinco listas `ferreiro_weapon` e exportadas para o catálogo do editor.

Liga de Titânio é a variante metálica das mesmas 15 armas corpo a corpo; Cerne de Titã é a variante de madeira dos mesmos 11 arcos e bestas. Ambos mantêm o perfil, munição, alcance, restrições de classe e poderes da arma-base, são mundanos e não acrescentam bônus de acerto ou dano. Usam N=2/M=3 (`corrosao_resistente: 2`, `corrosao_niveis_penalidade: 3`): os dois primeiros níveis de corrosão não penalizam; os três seguintes penalizam e o sexto destrói a arma, com resistência à corrosão superior à das variantes de prata, que são destruídas no segundo nível. Cada uma custa 30 moedas acima da arma-base. Liga de Titânio é corroída pelo Devorador de Metal; Cerne de Titã, pelo Devorador Orgânico. Seus PNGs são `assets/itens/*_liga_titanio.png` e `assets/itens/*_cerne_tita.png`; as 26 variantes estão nas cinco listas `ferreiro_weapon` e no catálogo do editor. Elas não herdam o efeito da prata contra inimigos resistentes a armas comuns.

### Maça do Voto Guardião (2026-11-13)

`maca_voto_guardiao` custa 1.600 moedas, é exclusiva do Clérigo e causa 1d8 contundente com Força, crítico natural ×3; não concede bônus fixo de acerto ou dano. Súplica Vital: depois de acertar, o Clérigo pode escolher a si mesmo ou um aliado vivo ferido a até 2 casas para recuperar 1d6 PV, uma vez a cada 10 rodadas; não ressuscita. A escolha é opcional e feita após o acerto. Recarga fica na arma equipada e na cópia de combate. Arte-base: `assets/itens/maca_voto_guardiao.png`.

Variantes, todas com a mesma restrição de classe e habilidade: Aço Damasco (`maca_voto_guardiao_aco_damasco`, 1.620 moedas, +1 acerto, N=1/M=2 corrosão); Obsidiana de Ferro (`maca_voto_guardiao_obsidiana_ferro`, 1.620, +1 dano, o primeiro golpe corrosivo destrói); Liga de Titânio (`maca_voto_guardiao_liga_titanio`, 1.630, sem bônus ofensivo, N=2/M=3); Prata (`maca_voto_guardiao_prata`, 1.700, preço especial de 1.600 mais 10 vezes a maça-base de 10). As cinco estão à venda nos cinco ferreiros e cada uma tem seu PNG correspondente em `assets/itens/`.

### Espada do Juramento Inquebrantável (2026-11-13)

`espada_juramento_inquebrantavel` custa 2.000 moedas, é mágica e exclusiva do Paladino. Causa 1d8 cortante + Força, com crítico natural 19–20 e multiplicador ×2, sem bônus fixo no acerto ou no dano. **Proteção do Juramento** é uma reação opcional: quando um aliado vivo a até 3 casas sofre dano positivo de um ataque, o Paladino pode reduzir aquele dano em 1d6 após as reduções do alvo e antes de perder PV. Usar inicia recarga de 10 rodadas; recusar não gasta a recarga. Variantes: Aço Damasco (`_aco_damasco`, 2.020 moedas, +1 acerto, N=1/M=2 corrosão); Obsidiana de Ferro (`_obsidiana_ferro`, 2.020, +1 dano, N=1/M=2); Liga de Titânio (`_liga_titanio`, 2.030, sem bônus ofensivo, N=2/M=3); Prata (`_prata`, 2.250, sem penalidade no primeiro nível de corrosão e destruída no segundo). O preço de prata aplica o fator ×10 somente ao preço-base da espada bastarda, somando 250 moedas ao valor mágico base de 2.000. A reação reutiliza a janela `sorte_reacao`; `protecao_juramento*` persiste na arma equipada e cópia de combate. Ícones RGBA: `assets/itens/espada_juramento_inquebrantavel*.png`. As cinco versões estão no catálogo/editor e nos cinco ferreiros.

### Espadas Bastardas do Veredito Radiante (2026-11-13)

`espada_bastarda_veredito_radiante_mais_1` custa 3.000 moedas e `espada_bastarda_veredito_radiante_mais_3` custa 8.000; ambas são espadas bastardas mágicas exclusivas do Paladino, causam 1d10 cortante + Força e têm crítico natural 19–20 ×2. A versão +1 concede +1 no acerto/dano; ao acertar, o Paladino pode escolher adicionar 2d8 sagrado, iniciando recarga de 10 rodadas apenas se ativar. A versão +3 concede +3 no acerto/dano e mantém essa escolha; além disso, todo crítico natural causa +2d8 sagrado automaticamente, sem multiplicar o dado nem acumulá-lo com a escolha manual no mesmo golpe. O crítico automático não consome a recarga manual. O prompt é `veredito_radiante_prompt`/`veredito_radiante_choice`; os campos `veredito_radiante*` são preservados na compra, sincronização de equipamento e catálogo do editor. PNGs: `assets/itens/espada_bastarda_veredito_radiante_mais_1.png` e `_mais_3.png`. Os dois IDs estão nos cinco ferreiros.

### Ataques corpo a corpo dos monstros 2×2 (2026-11-14)

Inimigos com `size: [2, 2]` podem atacar corpo a corpo qualquer casa do perímetro adjacente de 12 casas, incluindo os quatro cantos, mesmo quando `oriented: true` (Molochus). `reach` maior expande o perímetro por distância Chebyshev a partir do footprint. A regra central fica em `_monster_2x2_melee_attack_tiles` e `_monster_attack_in_range`; `game.js` espelha a geometria em `_monster2x2MeleeAttackTilesClient`, mira manual, preview de ameaça e preview do Mestre. Ela só vale para atacantes inimigos 2×2; heróis transformados e outras entidades preservam a geometria existente. Ataques à distância e as regras verticais não mudam. `_monster_orthogonal_attack_tiles` continua disponível como helper das oito casas ortogonais para consumidores legados, mas não valida os ataques atuais desses inimigos.

### O Assassino da Serra: armas e Veneno Rápido (2026-11-14)

O monstro personalizado `assassino_da_caravana` carrega Espada Longa de Aço Damasco na mão principal e Adaga de Obsidiana de Ferro na mão secundária. A ficha resolve um ataque com cada arma: a espada causa 1d8 cortante, usa Força e recebe +1 no acerto do Aço Damasco; a adaga causa 1d4 perfurante, usa Destreza e recebe +1 no dano da Obsidiana de Ferro. O loadout autoral `assassino_loadout` mantém os IDs dos itens e quatro frascos de Agonia Sufocante como cópias consumíveis independentes.

`assassino_veneno_rapido` é uma ação livre automática da IA antes dos ataques: quando pronta, consome um frasco e adiciona três cargas de Agonia Sufocante à primeira arma sem veneno, priorizando a adaga e escolhendo a espada se a adaga já estiver envenenada. Assim, tenta manter as duas armas envenenadas ao mesmo tempo. A recarga é de quatro rodadas. O Mestre também pode usar um frasco manualmente numa arma escolhida; esse uso segue a ação bônus normal dos itens `coat_poison`. O efeito e os testes por rodada usam a definição existente de Agonia Sufocante (Fortitude CD 14). O configurador específico de spawn materializa as duas armas sem espalhar os bônus de material entre os ataques; não muda a configuração de outros monstros.

### Espada Curta de Ferro Serrilhado e variantes (2026-11-14)

`sword` custa 40 moedas, causa 1d6+2 cortante usando Força e tem crítico apenas no 20. Corrosão: primeiro nível aplica -2 no acerto e dano; segundo destrói. Variantes: Aço Damasco 60 moedas (+1 acerto, +2 dano; nível 1 livre, 2 penaliza -2, 3 destrói); Obsidiana de Ferro 60 (+3 dano, primeira corrosão destrói); Liga de Titânio 70 (+2 dano; níveis 1–2 livres, 3 penaliza -2, 4 destrói); Prata 400 (+2 dano; nível 1 livre, 2 destrói). `corrosion_penalty_step: 2` multiplica a penalidade da única etapa de desgaste sem mudar outras armas. Compra, equipamento, loot e catálogo mantêm esses campos. As cinco versões estão nas cinco ferrarias e usam seus PNGs próprios.

### Variantes de material seguem a arma-base (2026-11-14)

Regras que dependiam do id literal da arma (bestas só em linha ortogonal, arcos com metade do alcance na diagonal, munição da bolsa das bestas, veneno aplicado só na munição de arcos e bestas, Disparo Duplo das repetidoras, Lança Curta nas oito casas) usam `_arma_base_id(weapon_id)` no servidor e `GS.armaBaseId` no cliente, que removem o sufixo de material (`_aco_damasco`, `_obsidiana_ferro`, `_liga_titanio`, `_freixo_negro`, `_cedro_rubro`, `_cerne_tita`, `_prata`). **Arma nova com regra por id deve comparar o id-base, nunca o id da variante.** Corrosão: as bases Marreta, Lança, Lança Curta, Alabarda, Gancho de Corrente e Gancho do Escorpião Superior são metálicas (Devorador de Metal); Arcos Compostos, Arco Bruto do Combatente, Besta Pesada e Repetidoras são de madeira (Devorador Orgânico). Toda variante de Prata (`silver`) é corroída pelo Devorador de Metal: sem penalidade no primeiro nível e destruída no segundo. Obsidiana de Ferro e Cedro Rubro (armas) têm `corrosion_max: 1`, o primeiro golpe corrosivo as destrói. Testes: `python -X utf8 tools/test_armas_materiais_regras.py` e `node tools/test_armas_materiais_cliente.js`.

### Materiais sorteados nas armas de monstros

Ao nascer, cada arma sorteada elegível de `goblin_arqueiro`, `goblin_combatente`, `orc`, `kobold_lanceiro`, `bandido`, `capanga`, `bardo` e `bardo_da_caravana` tem 70% de permanecer comum e 30% de receber variante de material. Nas armas metálicas corpo a corpo, as chances totais por arma são: 9% Aço Damasco (+1 acerto), 9% Obsidiana de Ferro (+1 dano), 10% Liga de Titânio (N=2/M=3) e 2% Prata (propriedade contra resistência a armas comuns; destrói no nível 2). Em arcos e bestas, são 10% Freixo Negro (+1 acerto), 10% Cedro Rubro (+1 dano) e 10% Cerne de Titã (N=2/M=3). O sorteio só troca IDs quando há variante para aquela arma; tipos não cobertos, como bordões, ficam comuns. Bônus da arma sorteada entram no ataque do monstro e o item correspondente é preservado no loot. IDs de arma duplicados no mesmo loadout compartilham a variante, conforme a deduplicação do equipamento.

### Materiais sorteados nas armaduras de monstros

Cada armadura equipada que tenha variantes cadastradas recebe seu próprio sorteio ao nascer: 70% permanece comum, 12% vira Aço Damasco, 12% Obsidiana de Ferro e 6% Liga de Titânio. O sorteio troca o ID-base pela variante correspondente antes de equipar o monstro, preservando CA, corrosão e redução de dano definidos pelo material; o item variante equipado também é preservado no loot. A redução física do Titânio é aplicada enquanto a armadura continuar ativa e deixa de valer quando ela é destruída. Atualmente, entre as armaduras usadas por monstros, Couro e Placas, Cota de Malha, Bronze e Placas podem receber materiais. Manto e Armadura de Couro simples não têm variantes nesta família e permanecem comuns. IDs-base repetidos no mesmo loadout compartilham a mesma variante.

### Ogros: saque e equipamento (2026-11-14)

O Ogro de Clava deixa 4–10 moedas garantidas, faz três rolagens independentes de comida com 20% cada e uma quarta rolagem de 10%; o Ogro de Lança deixa 2–4 moedas garantidas e faz as três rolagens de 20%. Cada sucesso usa a seleção de comida da taverna ponderada inversamente pelo preço. Essas rolagens substituem as antigas chances de comida dos ogros. A Clava Pesada continua sendo ataque próprio do monstro.

O Ogro de Lança nasce com Escudo Grande e Lança Enorme. Sua CA base é 14 +2 do escudo =16; a redução do escudo segue a regra normal de reduzir cada instância de dano após resistências/efeitos e deixa de valer se o escudo for destruído. A lança causa 1d10 perfurante, alcança 2 casas ortogonais desobstruídas ou 1 na diagonal; jogadores precisam empunhá-la com duas mãos, enquanto o ogro a usa com uma mão. Heróis podem arremessá-la até 3 casas pelas regras normais de arremesso: a arma sai da mão e cai perto do alvo, exceto no 1 natural, quando se perde. Lança e escudo têm sorteio de materiais: lança metálica 70% comum, 9% Aço Damasco, 9% Obsidiana de Ferro, 10% Liga de Titânio e 2% Prata; escudo metálico 70% comum, 12% Aço Damasco, 12% Obsidiana de Ferro e 6% Liga de Titânio. Uma rolagem independente de 1% transforma a lança em mágica +1/+1 e acumula com material. Lança e escudo equipados caem no loot, incluindo material e encantamento; Lança Enorme base custa 30 moedas e usa `assets/itens/lanca_enorme*.png`. Para heróis, a Lança Enorme e todas as variantes são exclusivas de Paladino e Guerreiro (`allowed_classes` no item da loja e em `WEAPONS`); os ogros não são afetados. Teste: `python -X utf8 tools/test_lanca_enorme_classes.py`.

### Esqueletos: escudo e resistências (2026-11-14)

Quando o Esqueleto Humano sorteia escudo, escolhe entre Escudo Pequeno (60%), Escudo Grande metálico (25%) e Escudo Grande de Madeira (15%). Cada instância usa seus próprios valores: pequeno +1 CA/redução 1; grande metálico +2 CA/redução 2; grande de madeira +2 CA/redução 1. A redução vale em cada instância de dano, após resistências e vulnerabilidades. Se não for destruído, o escudo acompanha a arma no loot; peça destruída não cai. A redução do escudo ativo também é aplicada ao Ogro de Lança; outros monstros fora do escopo mantêm seu comportamento atual. O sorteio de armas inclui 5% Machado Duplo (`1d10`, ID `machado_duplo`) e 5% Espada de 2 Mãos (`2d6`, ID `espada2m`), e ambos os itens correspondentes caem no loot. Os esqueletos humanoides (incluindo o placeholder `skeleton` e o modelo customizado) resistem a perfurante (-2) e cortante (-1), são vulneráveis a contundente (+2) e sofrem dano sagrado dobrado. O template humano customizado mantém esses modificadores em `tools/editor_monsters_custom.js` e `monstros_personalizados.json`; o template animal não é alterado.

### Esqueleto Armadurado (2026-11-14)

O tipo legado `skeleton` mantém o mesmo ID para mapas antigos e agora usa a ficha **Esqueleto Armadurado**, ND 1, 14 PV, FOR 14, DES 12, CON 10 e INT 4. A CA é 10 + bônus da armadura, sem modificador de Destreza; o escudo, quando sorteado, acrescenta seu bônus normal de CA e redução por instância. Ataque base +5. Fortitude +2, Reflexos +3 e Vontade -1 (base +2 mais modificadores de atributos; Vontade usa Inteligência). Conserva as características do esqueleto humano: imunidade a veneno/controle mental, resistências e vulnerabilidades físicas, dano sagrado dobrado e vulnerabilidade de -2 em Vontade. Usa a IA humanoide, o modelo `assets/models3d/monstros/esqueleto_armadurado.glb` e a miniatura 2D `assets/pawns/monstros/esqueletoArmadurado/esqueletoArmadurado.png`; a imagem anterior permanece vinculada ao Esqueleto Humano.

Armas e escudos: espada curta (28%), lança curta (30%), espada longa (10%), espada curta com escudo (10%), lança curta com escudo (10%), Machado Duplo (5%), espada de duas mãos (5%) ou Marreta (2%); escudo: Pequeno 60%, Grande metálico 25%, Grande de Madeira 15%. Armas de duas mãos nunca são sorteadas com escudo. A Marreta causa 2d8 contundente, ignora 1 ponto de redução física por golpe e cai no loot. A armadura é sorteada separadamente: Bronze 50%, Couro Revestido com Malha 30%, Placas 20% (ponderação por preço). Há 30% de chance de equipar um Elmo de Ferro, que acrescenta +1 CA e cai no loot. Arma, armadura e escudo rolam cada um 15% de receber material especial; as chances entre materiais preservam as proporções anteriores do catálogo de monstros. Há uma chance independente de 0,5% da arma sorteada receber uma variante mágica +1 de mesmo tipo, acumulável com material. O equipamento não destruído cai no saque. Há 30% de chance de 4–14 moedas de ouro adicionais. O tipo permanece fora do sorteio procedural de salas (`spawn_max: 0`), como o placeholder legado; mapas e encontros que já apontam para `skeleton` passam a gerar a nova ficha.

### Esqueleto Besteiro (2026-11-14)

O template personalizado `esqueleto_humano_customizado` agora se chama **Esqueleto Besteiro**, preservando o ID para mapas e fichas salvas. Seu ND é 1: em relação ao Esqueleto Humano de ND 0,5, mantém 10 PV e CA 12, mas ataca à distância com +3, alcança em média 7 casas e leva seis virotes especiais; a combinação o aproxima do ND 1 do Armadurado apesar de ter menos defesa. Mantém deslocamento 6, FOR 10, DES 12, CON 10, INT 2 e as resistências/vulnerabilidades da ficha personalizada. A cada aparição sorteia uma entre Besta de Mão, Besta, Besta do Duelista, Besta Pesada e as duas Bestas Repetidoras. O perfil de dano e alcance segue a arma sorteada; o esqueleto mantém distância, exige linha de visão e tenta recuar quando fica sem munição. Arma e escudo têm 15% de chance por peça de receber material especial, conforme as regras gerais dos esqueletos.

Cada exemplar leva 20 virotes; 6 são especiais e são disparados antes dos comuns. O tipo dos seis é sorteado: incendiários 45%, prata 35%, mágicos +1 12% ou explosivos 8%. Os efeitos usam as regras normais dessas munições e os virotes restantes caem no loot. Escudo Pequeno e Elmo de Ferro têm cada um 50% de chance independente; o elmo dá +1 CA. Se a besta sorteada exigir duas mãos, o escudo pode ser carregado e cair no loot, mas não concede CA ou redução enquanto não estiver empunhado. Mochila de Couro tem 10% de chance. Há 20% de chance de deixar 4–8 moedas. Miniaturas: 2D `assets/pawns/monstros/esqueletoBesteiro/esqueletoBesteiro.png`; 3D `assets/models3d/monstros/esqueleto_besta.glb` (campo `model3d`). As referências `esqueleto_humano_customizado`/`esqueletoBesteiro` estão na calibração `movementFront`, removendo o offset padrão de 90° para alinhar a frente do modelo ao movimento.

O Soldado (`soldado`) sorteia sua armadura-base independentemente dos demais equipamentos: Couro e Placas 50%, Cota de Malha 30%, Armadura de Bronze 15% e Armadura de Placas 5%. O bônus médio de CA da peça-base é +3,75, próximo à Cota de Malha fixa anterior (+4); considerando o sorteio de Obsidiana, a média fica em aproximadamente +3,87. Com os preços atuais e o sorteio de materiais, o valor médio estimado da peça é cerca de 130 moedas.

O Bandido (`bandido`) sorteia a proteção independentemente da arma: sem armadura 40%, Manto 30%, Armadura de Couro 20% e Couro e Placas 10%. A CA média-base fica em +1, igual ao Manto fixo anterior; o sorteio de Obsidiana pode elevá-la ligeiramente. Com os preços atuais e materiais, o valor médio estimado da peça é aproximadamente 18 moedas. Sem armadura, nenhum item de armadura é adicionado ao equipamento ou ao loot.

### Braceletes da Guarda Reflexa (2026-11-09)

`bracelete_guarda_reflexa` (1.400 moedas, reduz `1d8`) e `bracelete_guarda_reflexa_maior` (3.000 moedas, reduz `2d8`) são itens mágicos vendidos no Mercador e equipados nos slots `ring1`/`ring2`. Após um ataque direto acertar um herói equipado, o servidor pergunta se ele quer ativar; aceitar rola a redução (dano mínimo 0) e inicia recarga de 8 rodadas no bracelete usado. Recusar ou não responder em 12 segundos não consome a reação nem inicia recarga. Magias, armadilhas e outras fontes que não sejam ataques (`is_attack`) não oferecem a reação. Ambos usam `assets/itens magicos/bracelete_guarda_reflexa.png` e o protocolo visual de confirmação `sorte_reacao`; os campos de regra também são exportados para `tools/editor_catalog.js`.

`medalhao_intercessao` (600 moedas) é exclusivo do Clérigo, ocupa um slot `item` e só é vendido na aba **Equipamentos** do Templo de Alva e Luz. Depois de um ataque acertar um herói e das reduções próprias do alvo, um Clérigo diferente, equipado e conectado, a até 4 casas (distância Chebyshev), pode optar por reduzir aquele golpe em `1d4+2` (mínimo 0). Se houver mais de um Clérigo elegível, recebe a oferta o mais próximo; empates são resolvidos pelo id. Usa o protocolo de reação `sorte_reacao`; recusar ou não responder em 12 segundos não consome a recarga, que é de 5 rodadas e começa apenas ao aceitar. Ícone RGBA: `assets/itens/medalhao_intercessao.png`.

`reliquario_misericordia` (1.500 moedas), exclusivo de Clérigo e Paladino, fica no slot de acessório `item` e no estoque de Equipamentos do Templo de Alva e Luz. Após Cura, Cura em Massa ou Imposição das Mãos recuperar PV, cada herói efetivamente curado recebe redução de 3 por instância de dano físico por 2 rodadas. A Cura em Massa pode proteger todos os aliados que recuperarem PV. A recarga de 8 rodadas é por relicário equipado e começa se ao menos um alvo elegível receber a barreira; não custa fome/sede extra. Não acumula: Barreira Arcana prevalece enquanto ativa, e barreiras iguais já ativas não são renovadas. A redução é aplicada no funil comum de barreiras para jogadores, incluindo ataques diretos e dano indireto, somente ao tipo físico. Ícone RGBA: `assets/itens/reliquario_misericordia.png`.

### Juntar pilhas de munição (2026-11-01)

No inventário, soltar uma pilha de flechas/virotes sobre outra **igual** (mesmo `_ammo_stack_key`: item, tipo, propriedades do disparo e a mesma combinação de venenos) junta as duas: mensagem `juntar_municao {origem, destino}`, cada lado `{bolsa: i}` ou `{equip: "off_hand"}`, tratada por `handle_juntar_municao` (ação livre, cidade ou masmorra). O destino enche até seu limite (20 na bolsa e na mão secundária) e a origem fica com o que sobrou; a origem vazia sai da bolsa ou da mão secundária. Pilhas diferentes não se juntam: entre dois espaços da bolsa o servidor reordena, como antes. No cliente, `GS.mesmaPilhaMunicao(a, b)` (puro, `src/gameState.js`) espelha a chave do servidor (**mudou `_AMMO_STACK_FIELDS` ou `_ammo_stack_key`, mude o espelho**) e o `inventoryModal.js` o usa para decidir entre juntar e equipar/reordenar/desequipar. Testes: `python -X utf8 tools/test_juntar_municao.py` e `tools/test_juntar_municao_espelho.py` (paridade cliente × servidor).

### Mini Aljava (2026-11-01)

`mini_aljava` custa 30 moedas, usa `assets/itens/aljava.png`, é vendida nos cinco ferreiros e ocupa `item1`/`item2`. Veja as regras atuais de slots em Aljavas abaixo. O catálogo autoritativo é `SHOP_AMMO`; mudanças devem ser exportadas por `tools/export_catalog.py` para `tools/editor_catalog.js`.

### Mangual do Elo Astral (2026-11-12)

`mangual_elo_astral` custa 5.000 moedas, é mágico +2 no acerto e dano e mantém o perfil do Mangual (1d8 contundente + Força, crítico natural ×2,5). Clérigo, Paladino e Guerreiro podem usá-lo. Sua corrente astral é passiva e alcança até 4 casas em linha reta ortogonal ou diagonal, exige linha de visão, atinge apenas o alvo selecionado e retorna imediatamente, sem recarga. `astral_chain_reach: 4` distingue esse alcance do Mangual comum e deve acompanhar compra/equipamento e exportação para `tools/editor_catalog.js`. Usa `assets/itens magicos/mangual_elo_astral.png` e está à venda nos cinco ferreiros.

### Tutorial com vários heróis: uma lição por herói (2026-11-01)

No Solo com grupo, uma conexão recebe as lições de vários heróis (o servidor marca `heroi` em toda mensagem privada). O cliente tinha **um** espaço só (`_licaoUltima`): a `fala` de um herói apagava a do outro, os avisos de passo/pulada do herói fora de foco eram descartados, e a troca de foco fechava a janela (`_guiaTick` compara com a lição do herói em foco) sem nunca reabri-la. Agora `GuiaTutorial.criarLicoesPorHeroi()` (puro, `src/guiaTutorial.js`) guarda a lição de cada herói; `game.js` roteia `fala`/`licaoPasso`/`licaoPassoOk`/`licaoConcluida`/`licaoPulada`/`licaoDica`/`licaoResultado` pelo dono (`msg.heroi`, ou o herói em foco sem grupo), mostra na janela só a do herói em foco e, no `focoHeroi`, `_licaoTrocarFoco` reabre a lição do novo herói (`emAndamento` confere com `tutorial.por_classe` e fica com o passo mais adiantado, porque o aviso de passo chega antes do `game_state`). `_licaoUltima` segue sendo a lição exibida. Servidor: na entrada não-nova (retomada do jogo salvo ou volta da cidade) `_liberar_intro_masmorra` reenvia a lição em andamento de cada herói (`_reenviar_licao`), e o religar usa `_reenviar_licoes_da_conexao` (antes só o principal). Testes: `node tools/test_licoes_por_heroi_cliente.js` e `python -X utf8 tools/test_licoes_grupo_reenvio.py`.

### Saída pela escada: cidade primeiro, espera depois (2026-11-01)

`fora_masmorra` ganhou `fase`: `"cidade"` (comprando; a espera não conta) e `"voltando"` (clicou em "Voltar à masmorra"; `rodadas_restantes` + `ignorar_primeiro_fecho`). Estado antigo sem `fase` conta como `"voltando"` (`_fase_fora`). `handle_exit_dungeon` grava `{"fase": "cidade"}`; `handle_voltar_masmorra` só aceita a fase cidade, rola a espera e muda para voltando; `_tick_retorno_masmorra` ignora quem está na cidade e, ao zerar, chama `_reentrar_masmorra` na hora (saiu a rodada de tolerância e o aviso "você já pode voltar"). `_em_cidade(pid)` = sala na cidade ou fase cidade, também no Solo com grupo. **Solo** (`_jogo_salvo_solo`): a masmorra fica parada na vez de quem saiu — o timer de turno é cancelado e a vez só acaba no clique de voltar (`_forcar_fim_turno`); `_conexao_na_cidade` põe a conexão na tela da cidade enquanto um herói dela estiver na fase cidade, e o clique manda `enter_dungeon` se outros heróis dela estão lá dentro. **Multiplayer:** a vez acaba na saída e é pulada (não está `_ativo`) enquanto ele compra. **Espera:** `_espera_saida_def` usa o `espera_retorno` do destino; ausente ou "fixa 0" vira `ESPERA_SAIDA_PADRAO` = 1d4; `espera_saida` do `game_state` vem de `_espera_saida_texto`. Cliente: `GS.faseForaDe`/`minhaFaseFora`; o aviso no alto da cidade tem o botão (com confirmação) só na fase cidade e o contador na fase voltando; o cartão do herói mostra "na cidade, fazendo compras" ou "a caminho, chega em N". **Foco e templo:** com a sala em `playing` e um herói meu na fase cidade, o cliente prende o foco nele (`_heroiFazendoCompras` no `city_state`; `_trocarFoco` recusa sair dele), e `GS.voltarMasmorra` manda `heroi` explícito — antes um clique no cartão de outro herói fazia a volta (e as compras) saírem em nome dele, e o servidor ignorava. `handle_templo_ressuscitar` também atende quem está na fase cidade com o grupo na masmorra: o ressuscitado fica na cidade (`fora_masmorra {fase: "cidade", acompanha: <quem pagou>}`, fora do tabuleiro) e `handle_voltar_masmorra` o leva junto, com a mesma espera (clicar em voltar em nome dele vale para quem o trouxe). Testes: `python -X utf8 tools/test_saida_cidade.py`, `node tools/test_saida_cidade_cliente.js`, `test_masmorra_sequenciada.py` e `test_solo_grupo.py` [4].

### Servos disparam armadilhas e têm tom arroxeado (2026-10-31)

Servos do jogador (mortos-vivos reanimados e elementais, `players[].animados`) disparam as armadilhas de `self.armadilhas` (catálogo e autoradas) ao pisar, como herói, monstro e refém: `_animado_pisou_armadilha` roda no fim de `handle_mover_animado` (e, portanto, em `handle_mover_animado_caminho`, que para na casa) e em cada passo de `handle_comandar_animados`, que para se o servo morrer. Servem de sacrifício para limpar o caminho. `_aplicar_armadilha_area` inclui os servos no raio. `perde_turno` (rede) é consumido na abertura da janela dos servos em `handle_end_turn`: o servo fica sem movimento e sem ação. Buracos procedurais (`self.traps`) e armadilhas de objeto continuam só para heróis. Monstros já tratam servos como alvos (`_alvos_hostis_para_monstros`), então eles servem de distração. Visual: tom violeta em `VC.feedback.servo`; no 2D, `_filtroEstadoPeao2D` aplica `filtro2D` quando o objeto do sprite traz `servo:true`. No 3D, `_tingirServo3D` tinge só o corpo (`userData.flightBody`; base, contorno, anéis e efeitos `toneMapped:false`/aditivos ficam) por luminância × cor × ganho, clonando os materiais do GLB. Como o GLB e o PNG chegam depois da montagem, `_updateServosTom3D` repassa a cada quadro pelas figuras registradas em `_servosTom3D`. Câmera: na janela dos servos, quando `animados_atual` passa a outro servo (ou ao refém), o `game.js` chama `centralizarCamera3DNoPeao` na casa dele, como faz com o herói da vez (só no 3D). Teste: `python -X utf8 tools/test_servo_armadilha.py`.

**O dono não age na vez dos servos:** na janela dos servos a iniciativa ainda aponta para o mago, e `_is_turn` dava `True`, então ele andava, atacava e lançava magia com o que sobrou do turno. Agora `_is_turn(pid)` recusa quem está com a janela aberta (`animados_phase_pid == pid`), e só os handlers da janela usam `_is_turn_servos(pid)`: `handle_comandar_animados`, `handle_mover_animado`, `handle_atacar_animado`, `handle_usar_habilidade_animado`, `handle_encerrar_animado`, `handle_mover_prisioneiro` e `handle_end_turn` (os `_caminho` passam pelos de 1 casa). Handler novo que precise agir na janela usa `_is_turn_servos`. **Servo que cai na própria vez** (armadilha, fogo, revide): o decorador `_passa_vez_de_servo_caido` passa a vez sozinho (`_passar_vez_do_servo_caido`); **handler novo de ação de servo leva o decorador**. **Ordem estrita:** só a peça da vez (`_animados_atual`, a fila por iniciativa) move, ataca, usa habilidade ou encerra; as outras levam `erro.nao_e_a_vez_deste_servo` (`_fora_da_vez_do_servo`, também no refém). O "comandar todos" segue a mesma ordem e pula quem já encerrou. No cliente, `GS.animadoPendenteParaEncerrar` devolve sempre a peça da vez, `GS.animadoSelecaoValida` só aceita ela, e clicar noutro servo mostra `ui.animar.nao_e_a_vez` sem trocar a seleção. **Clique no tabuleiro:** na janela, `GS.resolveTileClick` devolve `null` (o mago não ganha ataque, movimento nem porta pelo clique) e o `game.js` manda o clique ao servo antes de escada, item no chão, baú e objeto (`_janelaServos`); no 3D, clicar na miniatura do monstro vai direto ao `handleTileClick`. Antes, com a ação do mago livre, o clique no monstro virava ataque do mago (recusado) ou era engolido, e o servo só atacava quando o mago já tinha agido. Testes: `python -X utf8 tools/test_janela_servos_bloqueia_mago.py`, `node tools/test_janela_servos_clique.js` e `node tools/test_fila_animados_cliente.js`.

**Persistência e morte do dono:** `animados` está em `_DURABLE_FIELDS`, então os servos (mortos reanimados, morto-vivo dominado e elementais) vão na ficha salva e voltam ao continuar o jogo. `_restaurar_servos` (chamado por `restore_character`) só devolve os vivos e leais (descarta `vida_atual <= 0` e `dominado_por_monstro`), dá a cada um id novo (`new_id` recomeça a cada boot e colidiria com monstros) e aponta `owner`/`summoned_by` para o pid da conexão nova; a posição antiga é reancorada por `_reposicionar_animados_perto_dos_donos` ao entrar na masmorra. A morte do dono (`_player_dies_impl`) esvazia a lista na hora e manda `servos_viram_po {owner, posicoes}`; o cliente desenha o pó em cada casa visível (`_spawnPositiveBurst` com tipo `po`, mistura normal e tom escuro no 3D, porque aditivo some no piso claro). Ressuscitar o dono não traz os servos de volta. Teste: `python -X utf8 tools/test_servo_persistencia.py`.

### Munição Explosiva (2026-10-30)

`flechas_explosivas` e `virotes_explosivos` são munições separadas, aceitas respectivamente por arcos e bestas. Cada item compra 5 projéteis por 60 moedas e aparece em `ferreiro_ammo` nas cinco cidades; ambos usam `assets/itens magicos/municao_explosiva.png`. O disparo consome 1 munição mesmo se errar. Ao acertar, o alvo principal sofre o dano normal da arma +1d6 físico; as outras criaturas vivas no raio 1 sofrem 1d6 físico, com Reflexos CD 12 para metade. A explosão atinge aliados e não repete o dano de área no alvo principal. `special_effect: explosive_ammo` persiste na pilha; o servidor aplica área com linha de visão e resistências físicas. `attack_feedback.start` carrega posição e marcador da explosão; clientes 2D/3D só tocam o som e a animação no impacto de acerto. Não entram no sorteio de munição dos monstros.

### Munição Incendiária em Pacotes (2026-11-14)

`flecha_incendiaria` e `virote_incendiario` são vendidos nos cinco ferreiros em pacotes de 5 por 20 moedas (preço unitário mantido em 4 moedas). Cada disparo consome um projétil e causa +1d4 de fogo ao acertar. A quantidade do pacote é `ammo_count: 5` em `SHOP_AMMO`; a tabela auxiliar do cliente e os nomes localizados também indicam 5 unidades. O catálogo do editor é atualizado por `tools/export_catalog.py`.

### Munição Mágica (2026-10-31)

`flechas_magicas` e `virotes_magicos` custam 50 moedas por pacote de 10 e concedem +1 no acerto e no dano por disparo; `flechas_magicas_mais_2` e `virotes_magicos_mais_2` custam 120 moedas por pacote de 10 e concedem +2/+2. Flechas só são aceitas por arcos e usam `assets/itens magicos/flechas_magicas.png`; virotes só são aceitos por bestas e usam `assets/itens magicos/virotes_magicos.png`. Cada ataque consome um projétil mesmo se errar. O bônus é aplicado no ataque normal, na prévia de chance/dano e no Disparo Duplo; dano mágico e bônus só acompanham o disparo, sem alterar permanentemente a arma. As pilhas respeitam aljavas e flechas mágicas entram na ordem configurável de autoequipar. Os quatro itens aparecem nos cinco estoques `ferreiro_ammo`, nos nomes/descrições localizados e no catálogo do editor; não alteram efeitos de munição existente.

### Arcos Compostos (2026-11-12)

`arco_composto_curto` custa 35 moedas e causa 1d8 perfurante usando Destreza; `arco_composto_longo` custa 60 e causa 1d10. Ambos são armas mundanas de uma mão (as flechas ficam equipadas na mão do escudo), usam as listas de classes do Arco Curto e do Arco Longo respectivamente e alcançam seu alcance integral também na diagonal: 6 casas para o curto e 10 para o longo. Usam flechas normais e especiais, consumindo uma por disparo mesmo se errar. `range_all_directions` diferencia esses arcos da regra dos arcos básicos (metade do alcance na diagonal). Imagens: `assets/itens/arco_composto_curto.png` e `assets/itens/arco_composto_longo.png`; ambos estão nos cinco ferreiros.

### Arcos são de uma mão (2026-11-25)

Nenhum arco é de duas mãos: Arco Curto, Arco Longo, os Compostos, o Arco Bruto do Combatente e as variantes de madeira perderam `two_handed`. Sem aljava, o arco só atira com as flechas **equipadas na mão do escudo** (`handle_attack` recusa com `erro.sem_municao_no_local` se elas estão só na bolsa), então a mão do escudo fica com as flechas e não há escudo; com aljava, vale a regra de aljavas. As bestas pesadas e repetidoras continuam de duas mãos. Teste: `python -X utf8 tools/test_arcos_uma_mao.py`.

### Arco Bruto do Combatente (2026-11-12)

`arco_bruto_combatente` custa 120 moedas e é uma versão robusta do Arco Composto Longo: causa 1d10 perfurante, usa apenas Destreza no ataque e soma Destreza e Força ao dano. Tem alcance de 10 casas em qualquer direção, inclusive diagonais, ocupa só a mão principal (as flechas ficam na mão do escudo, então não se usa escudo) e aceita todos os tipos de flechas. É mundano e exclusivo de Paladino e Guerreiro. `add_strength_to_damage` só altera o modificador de dano, sem afetar o ataque. Usa `assets/itens/arco_bruto_do_combatente.png` e está nos cinco ferreiros.

### Rede Corrosiva (2026-10-30)

`rede_corrosiva` é consumível de bolsa, vendido por 100 moedas nos cinco mercados e vinculado à imagem `assets/itens magicos/rede_corrosiva.png`. É um arremesso de alcance 4 que exige ataque por Destreza; é consumido ao usar, inclusive se errar. Ao acertar, prende o monstro. No início de cada turno preso, ele faz Fortitude CD 13: sucesso encerra o efeito antes de perder a ação ou sofrer corrosão e permite agir; falha consome o turno e causa 1 de dano ácido. Cada falha corrói uma peça equipada na ordem armadura → escudo → cabeça → arma → botas. Usa o modelo N/M padrão (N=0, M=2): o primeiro nível não penaliza, o segundo aplica −1 à CA/ataque/dano/movimento conforme a peça e o terceiro destrói a peça. Arma destruída deixa de fornecer o ataque equipado; o equipamento danificado que sobreviver pode cair como loot preservando o nível de corrosão. Sem equipamento restante, cada falha posterior reduz a CA em 1, até o piso 5.

### Valor do Veneno Aprimorado do Escorpião Gigante

`veneno_escorpiao_aprimorado` tem valor de 30 PO no campo `price` do item em `CHEST_ITEMS`. Continua `loot_only` e não entra no estoque dos mercadores; pode ser saqueado do Escorpião Gigante. Mantém −1 no ataque e −1 movimento por 1d6 rodadas, Fortitude CD 14 anula.

`veneno_medusa` custa 100 PO, usa `assets/itens/veneno_medusa.png` e está à venda nos oito Mercadores. É um consumível `coat_poison`, aplicável por arma ou munição. Fortitude CD 15; falha causa 2d4 de dano de veneno e reduz Força e Constituição em 2 por 1d6 rodadas; sucesso causa 2 de dano. A redução não acumula e a duração renova na próxima falha.

`veneno_liana_negra` custa 150 PO, usa `assets/itens/veneno_liana_negra.png` e está à venda nos oito Mercadores. É um consumível `coat_poison`, aplicável por arma ou munição. Fortitude CD 14 anula; na falha, paralisa por 1d2 rodadas no máximo. O alvo pode tentar novo teste de Fortitude no início de cada turno para escapar antes do limite; criaturas imunes à paralisia ignoram o efeito. Teste: `python -X utf8 tools/test_veneno_liana_negra.py`.

### Veneno de redução de atributo em monstros (2026-10-30)

O efeito `reduzir` dos venenos (`_aplicar_veneno`) agora atinge o monstro pela mesma regra do herói: a queda real do modificador, e não mais o antigo "FOR = −1 de dano fixo / CON = PV direto" (que ainda transformava DES e INT em −1 de dano por engano). O herói continua com o score bruto reduzido e restaurado. O monstro **não** tem o score bruto alterado (`m["str_"]` etc. são lidos por Fúria, agarrar e outros): o efeito grava `attr_mon` (`str_`/`dex`/`con_`/`int_`) e tudo é derivado **ao vivo** dos efeitos ativos, sem guardar delta que dessincronize quando dois venenos expiram fora de ordem. FOR vira dano em `_pen(m, "dano")`; CON reduz Fortitude e o PV máximo (queda do modificador × ND, `max(1, round(cr))`, nunca abaixo de 1); DES reduz Reflexos, CA (`_ca_veneno_atributo`) e visão; INT reduz Vontade e visão (`_get_raio_visao_monstro` usa o atributo efetivo). A Medusa usa a mesma regra. O único estado guardado é `_veneno_hp_perdido`, recalculado por `_sincronizar_hp_veneno` a cada aplicação, expiração e cura; `_reverter_efeito_veneno` marca o efeito `revertido`. Efeitos gravados no formato antigo (`hp_perdido`, `pen_dano`) continuam revertendo. Percepção do monstro segue fixa na ficha. **Herói (mesmo recálculo):** a CON reduzida do herói (veneno, Medusa e Nuvem de Gás) marca o efeito com `calc_vivo` e `_sincronizar_con_heroi` recalcula PV máximo e Fortitude a partir dos efeitos ativos (`_veneno_hp_perdido`/`_veneno_fort_perdido`), sem o `hp_delta`/`fort_delta` por efeito que dessincronizava quando o primeiro veneno aplicado expirava antes; efeitos no formato antigo continuam revertendo. Teste: `python -X utf8 tools/test_veneno_reducao_monstro.py`.

### Cura Completa do grupo no Templo (2026-10-29)

`full_heal` em `SHOP_TEMPLE` deixou de ser o serviço individual de 15 moedas: é "Cura Completa do Grupo" (`cura_grupo`, `preco_fixo`, `pv_por_moeda: 3`). `GameRoom._plano_cura_grupo_templo` soma os PV que faltam aos heróis vivos e presentes (`class_id`, sem Mestre ou heróis de teste) e cobra `faltando // 3`, mínimo de 1 moeda quando alguém está ferido; `preco_fixo` ignora o ágio da cidade. Sem ouro suficiente a cura é parcial (3 PV por moeda), começando por quem tem mais PV faltando (desempate por `slot` e id); ninguém ferido recusa sem cobrar (`erro.ninguem_precisa_de_cura`). O servidor recalcula o plano ao comprar, então o cliente é só prévia. `GS.planoCuraGrupoTemplo(cityState, myPid)` (puro, em `gameState.js`) espelha o plano e soma o ouro do grupo quando `solo_grupo && ouro_compartilhado`; **mudou a regra no servidor, mude o espelho**. Em `game.js`, `curarGrupoNoTemplo` compra direto se o ouro cobre tudo; se a cura é parcial, abre `_confirmarCuraParcialTemplo` com a vida antes→depois de cada herói e quem ficará sem cura. Textos em `ui.templo.cura_grupo_*`. Nota de integração: o commit usa o ouro de quem compra; com `ouro_compartilhado` o débito e `_saldo_ouro_disponivel` entram junto do WIP de ouro compartilhado. Testes: `python -X utf8 tools/test_templo_cura_grupo.py` e `node tools/test_templo_cura_grupo_cliente.js`.

### Vaca Arisca e alimentos bovinos (2026-10-27)

`vaca` é um monstro nativo de ND 1/4, com 16 PV, CA 11 e Cabeçada +3 (`1d6+1`). Ela não inicia ataques; uma ação ofensiva válida de herói contra ela a provoca mesmo se errar. Em cada turno, tem 50% de chance de tentar fugir uma casa; se não fugir, só ataca quando provocada, priorizando seu último agressor vivo. Não entra em encontros aleatórios e pode ser colocada manualmente no editor. Ao morrer, deixa 1–3 `carne_bovina` e 1–4 `leite`, ambos garantidos com quantidades uniformes inclusivas.

`carne_bovina` custa 3 moedas e restaura 25 de fome; `pernil` custa 4 e restaura 35 de fome; `leite` custa 1 moeda e restaura 5 de fome e 5 de sede. São consumíveis de bolsa vendidos nas tavernas e usam `effect: food`. `pernil` também entra automaticamente no sorteio adicional de comida que certos monstros deixam, com raridade ponderada pelo preço do alimento. Arte 2D: `assets/pawns/monstros/vaca/vaca.png`; miniatura 3D: `assets/models3d/monstros/vaca.glb`; fonte Blender: `assets/models3d/monstros/vaca.blend`; ícones: `assets/itens/carne_bovina.png`, `assets/itens/pernil.png` e `assets/itens/leite.png`. O catálogo do editor é gerado por `tools/export_catalog.py`.

### Cavalo de Sela (ND 1/4, 2026-10-29)

`cavalo_sela` é um monstro nativo de ND 1/4: 16 PV, CA 11, deslocamento 8, FOR 16, DES 12, CON 14, INT 2, salvamentos Fort +4/Ref +3/Vont +1 e Coice +4 (`1d6+2`). Animal médio, não entra em encontros aleatórios e só reage depois de provocado. Em cada turno tem 50% de chance de fugir uma casa; quando `Disparada` está pronta, recarga 4 rodadas, essa fuga percorre até duas casas e aplica efeitos de terreno em cada passo. A miniatura PNG fica em `assets/pawns/monstros/cavalo_sela/cavalo_sela.png`; o modelo 3D e sua fonte Blender são `assets/models3d/monstros/cavalo_sela.glb` e `.blend`, gerados por `tools/build_cavalo_sela_glb.py` e vinculados em `_MONSTER_GLB_MODELS`. Um herói adjacente pode montá-lo com ação bônus; o servidor guarda o vínculo por `cavalo_montado_id`/`cavaleiro_id`, o cavalo compartilha a posição, usa velocidade-base 8 e fica sem turno de IA. Disparada manual exige a ação bônus antes do movimento, dobra de 8 para 16 o orçamento-base e guarda recarga absoluta de quatro rodadas no cavalo. Alvo único preserva o ID escolhido; dano de área encontra herói e cavalo na casa compartilhada. Desmontar custa ação bônus e escolhe casa ortogonal livre; morte ou saída de sala desfaz o vínculo. Controles do cavaleiro ficam na lista de habilidades da ficha e a imagem 2D do cavalo desenha antes do herói. O catálogo do editor é gerado por `tools/export_catalog.py`.

### Ouro compartilhado no Solo (2026-10-27)

Em jogo salvo Solo com mais de um herói, a cidade permite ligar/desligar `ouro_compartilhado` por visita; a preferência é persistida no save e começa desligada, inclusive em saves antigos. Ligado, compras e serviços da cidade usam a soma dos saldos individuais (lojas, refeições de grupo, reparos, Guilda e serviços do Templo); tarifa de caravana e custos durante a masmorra ficam fora. O servidor valida o total antes de debitar: primeiro a ficha de quem iniciou a compra, depois as demais em ordem estável de `slot` e pid. Reembolsos restauram as mesmas fichas; recompensas, loot e vendas continuam creditados individualmente. Desligar não transfere moedas. A barra da cidade exibe ouro individual em cada ficha, total do grupo e a chave; multiplayer e Solo de um herói não exibem a chave nem compartilham saldo.

### Kit de Reparo de Campo (2026-10-25)

`kit_reparo_campo` custa 60 moedas, usa `assets/itens/kit_reparo.png` e é vendido em `ferreiro_ammo` nas cinco cidades. É consumível de ação principal: o inventário abre a seleção entre armas, armaduras e escudos com corrosão; o servidor valida o alvo, remove exatamente 1 nível e consome um kit. Peças destruídas continuam irrecuperáveis. O reparo de cidade segue distinto e remove todos os níveis por seu preço calculado.

### Óleo da Precisão

`elixir` mantém o ID interno para compatibilidade, mas aparece como Óleo da Precisão. Custa 30 moedas, usa `assets/itens/oleo_da_precisao.png` e continua consumível de ação bônus. O efeito existente `atk_bonus: 3` dá +3 no acerto dos ataques com arma que usem Força ou Destreza até o fim do turno. Nome e descrição localizados em `src/lang/catalogo.js`.

`oleo_dissolvente` custa 25 moedas, usa `assets/itens/oleo_dissolvente.png` e é vendido nos Mercadores. Como ação bônus, cura o usuário ou um aliado adjacente, limpa todas as marcas, penalidades e rastreamento do Olhar Petrificante no alvo, e concede imunidade a novas petrificações por `1d4` rodadas. A fonte do olhar (Medusa ou conjurador) continua ativa para outros alvos; a imunidade barra reaplicação no curado. Teste: `python -X utf8 tools/test_editor_itens.py`.

`elixir_da_furia` é um consumível independente de ação bônus, custa 90 moedas e usa `assets/itens/elixir_da_furia.png`. Ao usar, concede +3 de dano plano em ataques com armas até o fim da rodada seguinte (inclusive); não acumula, e um novo uso renova a duração. `_bonus_elixir_furia` alimenta o dano e a prévia do ataque armado; os ataques reativos diretos consultam o mesmo bônus. Está nos oito estoques de Mercador. Nome/descrição estão em `src/lang/catalogo.js`, narração em `src/lang/narracao.js` e registro do editor em `tools/editor_catalog.js`. Teste: `python -X utf8 tools/test_elixir_da_furia.py`.

### Moeda da Sorte (2026-10-25)

`moeda_da_sorte` custa 120 moedas, usa `assets/itens/moeda_da_sorte.png` e está nos cinco mercadores. Ativá-la consome o item e usa uma ação bônus; `moeda_sorte_ativa` permanece no estado do herói até a primeira falha em um ataque ou teste de resistência. O servidor rerrola o mesmo d20, preservando vantagem/desvantagem; o segundo resultado é final. Não permite outra moeda enquanto estiver ativa.

### Anel de Proteção (2026-10-25)

O item nativo `anel_protecao` está em `SHOP_MERCHANT`: slot `ring`, `effect: "def_"`, `value: 1`, preço 80 moedas e imagem `assets/itens/ring.png`. As cinco cidades com mercador o incluem em `city_shops.json`; nome e descrição ficam em `src/lang/catalogo.js`. O bônus usa o fluxo normal de equipar/desequipar e recalcular CA. Regressão: `python -X utf8 tools/test_anel_protecao.py`.

### Reajuste de acessórios de vida (2026-10-25)

`ring_vita` (Anel da Vitalidade) e `amulet` (Amuleto da Sorte) concedem `maxhp: +5` e custam 350 moedas cada em `SHOP_MERCHANT`. Usam respectivamente `assets/itens/anel_vitalidade_coracao.png` e `assets/itens/amuleto_sorte_coracao.png`; `itemIconHTML` atualiza a aparência também das cópias antigas desses IDs.

As versões menores `anel_vitalidade_menor` e `amuleto_sorte_menor` custam 125 moedas cada, concedem +2 de vida máxima pelo efeito `maxhp` e usam seus próprios PNGs em `assets/itens/`. Estão nos mesmos quatro mercadores das versões de +5.
`circlet` (Tiara Arcana) custa 180 moedas, concede +1 CA e +2 PV máximos, e só pode ser comprada/equipada por mago, clérigo, ladino, patrulheiro e bardo (`allowed_classes`: `mage`, `cleric`, `rogue`, `ranger`, `bard`).

`tiara_arcana_aprimorada` (Tiara Arcana Aprimorada) custa 900 moedas, ocupa `head`, concede +2 CA e +5 PV máximos enquanto equipada, usa `assets/itens/tiara_arcana_aprimorada.png` e está à venda nos mesmos mercadores da Tiara Arcana. Mantém as restrições de classe de `circlet`: Mago, Clérigo, Ladino, Patrulheiro e Bardo; é mágica.

`amulet_alcance_arcano` custa 400 moedas, usa `assets/itens/amulet.png`, ocupa um dos slots `item1`/`item2` e está nos cinco mercadores. Enquanto equipado, dá +1 casa ao alcance de lançamento de magias com alcance positivo; não aumenta o tamanho da área, cones, nem alcance de pergaminhos ou magias de monstros. `_apply_single_effect` armazena o bônus reversível em `gear_spell_range_bonus`; `handle_magia` aplica-o a uma cópia da definição da magia antes das validações, e `game.js` espelha a faixa na mira do jogador. Chamado do Inverno e Senhor das Águas recebem o bônus em seus cálculos especiais de alcance.

`tiara_expansao_arcana` (Tiara da Expansão Arcana) custa 800 moedas, ocupa `head`, usa `assets/itens/circlet.png` e é vendida nos mercadores das cinco cidades. É de uso exclusivo do Mago e do Clérigo (`allowed_classes`: `mage`, `cleric`), com compra e equipagem validadas pelo servidor. Enquanto equipada, aumenta em 1 casa o raio das magias de área; o bônus adiciona duas casas à dimensão do quadrado da área, soma ao Cajado Arcano e não afeta pergaminhos, linhas ou cones. `spell_area` é reversível em `_apply_single_effect`; `_equipamento_area_magia_lado` e `_equipamento_area_magia_bonus` aplicam a área no servidor, e `game.js` espelha a mira.

### Tiara da Vigília Arcana (2026-12-02)

`tiara_vigilia_arcana` custa 750 moedas, ocupa `head`, concede +1 visão, +1 Percepção e `guild_sorrateiro` enquanto equipada. É exclusiva de Ladino, Patrulheiro, Mago e Clérigo (`allowed_classes`: `rogue`, `ranger`, `mage`, `cleric`), com restrição de compra/equipagem validada pelo servidor. `sorrateiroAtivo()` combina a técnica equipada na Guilda com habilidades concedidas pelo equipamento; o indicador continua limitado a monstros vivos, visíveis e não ocultos. Usa `assets/itens/tiara_vigilia_arcana.png` e está nos cinco Mercadores.

### Anel do Vigia (2026-10-25)

`anel_vigia` é vendido por 80 moedas nos cinco mercadores, usa `assets/itens/ring.png` e concede `vision: +2` enquanto equipado. O bônus usa `vision_bonus` e aumenta o raio de visão dos heróis; não altera percepção nem visão de monstros.

### Anel da Invisibilidade

`anel_invisibilidade` custa 8.000 moedas, ocupa `ring1` ou `ring2`, é utilizável por qualquer herói e usa `assets/itens/anel_invisibilidade.png`. Ativar envia `use_invisibility_ring`, consome uma ação bônus e não gasta espaço de magia. Reutiliza `_executar_invisibilidade` e a duração normal da magia (`1d6+1` rodadas); atacar ou conjurar outra magia encerra o efeito. A recarga de 10 rodadas começa na ativação e fica persistida na instância equipada como `anel_invisibilidade_ready_round`. É vendido nos oito mercadores; `ring_invisibility` e `ring_invisibility_cooldown` são exportados ao catálogo do editor.

### Boinas do Batedor e do Alerta (2026-10-26)

`boina_batedor` custa 70 moedas e concede `vision: +1` e `percepcao: +1`; a visão aumenta o raio e a percepção entra em `_get_percepcao_heroi`. `boina_alerta` custa 150 moedas e concede `vision: +1` mais `save_bonus: +1` em todos os testes de resistência enquanto equipada. Ambas ocupam `head`, usam `assets/itens/chapeu1.png` e estão nos cinco mercadores. Bônus são aplicados e removidos no fluxo de equipamento; `save_bonus` é somado em `_testar_save`.

`chapeu_aventureiro` custa 120 moedas, ocupa `head`, usa `assets/itens/chapeu_aventureiro.png` e está nos cinco mercadores. Concede `vision: +1`, `initiative: +1`, `fome_max: +5` e `sede_max: +5` enquanto equipado; os bônus usam o fluxo reversível de equipamento e qualquer classe pode usá-lo.

### Manto das Sombras (2026-10-26)

`manto_das_sombras` custa 1.500 moedas e é exclusivo do Ladino. Ocupa `armor`, concede +2 CA total e +2 a Esconder nas Sombras, cumulativo com a especialização do Ladino. Usa `assets/itens/manto_das_sombras.png` e está à venda nos cinco ferreiros. Como ação principal, concede a magia Manto da Escuridão sem gastar slot, com recarga de 20 rodadas guardada na instância do item; o uso paga 1 fome e 1 sede.

`manto_seda_aracne` custa 250 moedas e está nos cinco ferreiros. Manto mundano leve, baseado no `cloak`: +1 CA, +1 nos testes de Reflexos e redução de 1 por instância de dano físico enquanto equipado, acumulável com outras reduções. É orgânico e tem corrosão N=1/M=2. Usa `assets/itens/manto_seda_aracne.png`. `reflex_save_bonus` é aplicado/removido no equipamento e somado somente a `_testar_save` para Reflexos; o bônus de redução usa a resistência física existente.

`manto_linho_engomado` custa 40 moedas, concede +2 CA total, ocupa `armor` e mantém corrosão orgânica normal. É um manto mundano leve, com capuz e tecido de linho mais espesso; usa `assets/itens/manto_linho_engomado.png` e está nos cinco ferreiros.

`manto_segunda_vida` custa 400 moedas e mantém o perfil leve do manto de linho engomado: +2 CA e corrosão orgânica normal. Concede também +5 de vida máxima enquanto equipado pelo efeito reversível `maxhp`; usa `assets/itens/manto_segunda_vida.png` e está nos cinco ferreiros.

`manto_veu_arcano` custa 1.400 moedas e é exclusivo do Mago. Manto mágico leve com +2 CA, +5 PV máximos e +1 na CD das magias enquanto equipado; usa `assets/itens/manto_veu_arcano.png` e mantém corrosão orgânica. Os efeitos `maxhp` e `spell_dc` usam os bônus reversíveis comuns de equipamento; está nos ferreiros.

`manto_misericordia_celestial` custa 3.500 moedas e é exclusivo do Clérigo. Manto mágico leve com +3 CA e +8 PV máximos enquanto equipado. Cada poder é opcional e tem recarga própria, armazenada no item equipado: Cura acrescenta 2d8 a um aliado ferido, uma vez a cada 10 rodadas; Cura em Massa acrescenta 1d8 separadamente a cada aliado ferido efetivamente curado, uma vez a cada 15 rodadas. A recarga começa somente se pelo menos um aliado recuperar PV; a escolha e o estado da recarga aparecem nos painéis de Cura e Cura em Área. Mantém corrosão orgânica e usa `assets/itens/manto_misericordia_celestial.png`; é vendido nos ferreiros.

`manto_coracao_rubro` custa 140 moedas, é uma armadura leve com +1 CA e +2 de vida máxima enquanto equipada; mantém a corrosão orgânica do manto comum. Usa `assets/itens/manto_coracao_rubro.png` e é vendido nos cinco ferreiros. O bônus de vida usa `bonuses` e o fluxo reversível de equipamento.

`couro_do_vigor` é armadura mágica leve de 155 moedas, com +2 CA e +2 vida máxima enquanto equipada. Preserva as classes e a corrosão orgânica da Armadura de Couro; usa `assets/itens/couro_do_vigor.png` e está nos cinco ferreiros. O bônus de vida usa `maxhp` no fluxo reversível de equipamento.

`couro_do_andarilho` é armadura mágica leve de 180 moedas, com +2 CA e +5 aos máximos de fome e sede enquanto equipada. Preserva as classes e a corrosão orgânica da Armadura de Couro, usa `assets/itens/couro_do_andarilho.png` e está nos cinco ferreiros; os efeitos de sobrevivência seguem o fluxo reversível de equipamento.

`couro_da_fera` é armadura mágica leve de 220 moedas, +2 CA e +1 de dano em ataques corpo a corpo enquanto equipada, incluindo mão secundária e desarmados. Mantém as classes e corrosão orgânica da Armadura de Couro e está nos cinco ferreiros. `melee_damage_bonus` aplica e remove `gear_melee_damage_bonus`; a prévia de ataque e o painel de status acompanham o bônus, sem aplicá-lo em armas de projétil ou arremessos. Ícone: `assets/itens/couro_da_fera.png`.

`cota_coracao_ferro` custa 850 moedas e é uma cota de malha mágica média, baseada na Cota de Malha: +4 CA, +4 de vida máxima e +1 em todos os testes de resistência enquanto equipada. Preserva classes permitidas e corrosão metálica da base. Usa `assets/itens/cota_coracao_ferro.png` e está à venda nos cinco ferreiros; os bônus usam o fluxo reversível de `maxhp` e `save_bonus`.

`cota_malha_mais_1` custa 650 moedas, é mágica e mantém classes permitidas e material metálico da Cota de Malha. Concede +5 CA total (+1 sobre a base), +1 em todos os testes de resistência e tolera 1 nível de corrosão sem penalidade; os dois níveis seguintes reduzem a CA e o próximo destrói a peça. Usa `assets/itens/cota_malha_mais_1.png` e está nos cinco ferreiros.

`cota_passo_ferro` custa 550 moedas, é uma cota de malha mágica média com +4 CA e +1 quadrado de movimento enquanto equipada. Preserva as classes permitidas e corrosão metálica da Cota de Malha comum. Usa `assets/itens/cota_passo_ferro.png` e está nos cinco ferreiros; movimento usa o bônus reversível `spd`.

`cota_ourico` custa 850 moedas e é uma cota de malha mágica média com +4 CA. Uma vez por rodada, o primeiro acerto de ataque corpo a corpo contra o usuário causa automaticamente 1d4 de dano físico perfurante ao atacante. Usa `assets/itens/cota_ourico.png` e está nos cinco ferreiros. `_retaliacao_cota_ourico` é chamado pelos fluxos modular e legado de ataques dos monstros; `atk_def.range` exclui ataques à distância e de alcance, e `_cota_ourico_retal_round` limita o efeito a uma retaliação por herói por rodada.

`armadura_bronze_brasa` custa 750 moedas e é uma versão mágica média da Armadura de Bronze, com +5 CA e redução de 3 por instância de dano de fogo enquanto equipada. Preserva as classes e corrosão metálica da base. Usa `assets/itens/armadura_bronze_brasa.png` e está à venda nos cinco ferreiros; o bônus usa a resistência de dano `resist/fire`.

`armadura_bronze_bastiao_dourado` custa 1.200 moedas e é uma versão mágica média da Armadura de Bronze, com +5 CA e redução de 2 por instância de dano físico enquanto equipada. Preserva as classes e corrosão metálica da base. Usa `assets/itens/armadura_bronze_bastiao_dourado.png` e está à venda nos cinco ferreiros; o bônus usa a resistência de dano `resist/physical`.

`armadura_bronze_olho_aguia` custa 900 moedas e é uma versão mágica média da Armadura de Bronze, com +5 CA, +1 Destreza, +1 Percepção e +1 visão enquanto equipada. Preserva as classes e corrosão metálica da base. Usa `assets/itens/armadura_bronze_olho_aguia.png` e está à venda nos cinco ferreiros.

`boina_gatuno` custa 250 moedas, ocupa `head`, usa `assets/itens/chapeu1.png` e concede +2 nos testes de Esconder nas Sombras do Ladino. O bônus soma com a especialização de guilda e com o Manto das Sombras.

### Espadas do Sangramento (2026-10-30)

`espada_sangramento_longa` (Rara) custa 1.500 moedas e causa 1d8 cortante; `espada_sangramento_bastarda` (Muito rara) custa 2.000 e causa 1d10 cortante. Ambas concedem +1 no acerto e dano, são mágicas, têm crítico natural com 19–20 e só podem ser usadas por Guerreiro e Paladino. Cada acerto bem-sucedido aplica o Sangramento existente, sem limite por rodada: níveis sobem até 3, aplicações seguintes abrem Ferida Aberta e cada aplicação após a primeira soma 2 rodadas; crítico que aplica Sangramento também ativa Hemorragia pela regra corrente. Não mudam dano, duração, resistência ou imunidades globais do Sangramento. Ambas usam `assets/itens magicos/espada_vorpal.png` e estão em `ferreiro_weapon` nas cinco cidades. **Correção (2026-11-25):** `causa_sangramento` não estava em `combat_fields` de `_sincronizar_arma_de_combate`, então a cópia de combate `p["weapon"]` perdia o campo e as duas espadas (e a Ferroada) nunca aplicavam Sangramento; o campo agora é copiado. Teste: `python -X utf8 tools/test_espadas_sangramento.py`. O servidor preserva `magical` e `causa_sangramento` ao converter a compra em arma de inventário; `tools/export_catalog.py` gera a entrada do catálogo do editor.

`chicote_fogo` (Raro) custa 1.200 moedas, causa 1d4 cortante com Destreza, tem alcance 2, pode ser usado na mão secundária e mantém as classes do chicote comum (Bardo, Ladino, Paladino e Guerreiro). É mágico, concede +1 no acerto e no dano e usa `assets/itens magicos/chicote_flamejante.png`. Um acerto crítico causa +1d6 de dano de fogo. Cada acerto bem-sucedido aplica `em_chamas_rodadas` por 1d4 rodadas, inclusive na mão secundária e em técnicas que acertem com a arma: o estado causa 1 de fogo por rodada, não soma dano e, em novos acertos, conserva a maior duração por `_aplicar_em_chamas`. Água ou gastar uma ação apagam o fogo segundo a regra existente. O servidor preserva `fire_on_hit`, `fire_crit_damage`, `magical` e os bônus ao comprar e reequipar; todos os ataques consideram os bônus próprios da arma. Está nos cinco ferreiros e no catálogo gerado por `tools/export_catalog.py`.

`ferroada` (Rara) custa 1.500 moedas, usa `assets/itens magicos/ferroada.png` e mantém o perfil do chicote: 1d4 cortante com Destreza, alcance 2, mão secundária e classes Bardo, Ladino, Paladino e Guerreiro. É mágica e concede +1 no acerto e dano. Cada acerto bem-sucedido aplica Sangramento sem limite por rodada, inclusive ataques da mão secundária, seguindo a mesma progressão das espadas do Sangramento; um crítico natural 20 que aplique Sangramento também causa Hemorragia. Não amplia a faixa de crítico. Está nos cinco `ferreiro_weapon`; o servidor usa `causa_sangramento` e o catálogo do editor é gerado por `tools/export_catalog.py`.

`maca_zero_absoluto` (Muito Rara) custa 2.000 moedas, usa `assets/itens magicos/maca_do_zero_absoluto.png`, causa 1d6 contundente + Força, concede +1 no acerto e no dano e adiciona 1d4 de frio a cada acerto. Um crítico aplica o estado `paralisado` no máximo uma vez por alvo por rodada, com teste automático e gratuito de Força CD 16 no início de cada turno; sucesso encerra o efeito imediatamente e falhas mantêm o alvo preso até o limite de 2 rodadas. Reaproveita o visual de gelo e o fluxo de paralisia do Raio Congelante; alvos imunes a paralisia não ficam presos. Mantém as classes da maça (Bardo, Ladino, Paladino e Guerreiro), aparece nos cinco ferreiros e no catálogo gerado por `tools/export_catalog.py`. `freeze_on_crit` e `magical` são preservados ao comprar e reequipar.

### Relâmpago de Mão (2026-10-30)

`relampago_de_mao` é uma lança curta mágica Muito Rara, custa 2.000 moedas, causa 1d6 perfurante + Força, dá +1 no acerto e no dano e pode ser arremessada a 4 casas; o arremesso comum a devolve imediatamente à mão. Uma habilidade concedida pela arma, `Descarga em Linha`, usa ação principal e tem recarga de 10 rodadas guardada na instância equipada. O jogador seleciona um inimigo em linha reta ortogonal ou diagonal até 4 casas; criaturas em cada casa atravessada, inclusive aliados, fazem Reflexos CD 13 para metade de 3d6 elétrico. O inimigo escolhido também recebe um ataque normal da lança se acertar. Paredes bloqueiam a trajetória; o evento visual reaproveita raio e som de `spell_animation` `relampago`. Classes: Bardo, Ladino, Paladino e Guerreiro. Está nos cinco ferreiros e no catálogo do editor; `return_on_throw`, `lightning_line` e `lightning_line_cooldown` são preservados ao comprar e reequipar.

### Cajado da Tempestade

`cajado_tempestade` custa 3.500 moedas, é exclusivo do Mago e concede +1 no acerto e no dano; causa 1d6 contundente usando Força ou Destreza. `Relâmpago Ricocheteante` usa ação principal e tem recarga de 15 rodadas guardada na arma equipada. A mira seleciona inimigo visível em linha até 4 casas. A trajetória reutiliza `_caminho_relampago_detalhado`: paredes e bordas fazem o raio retornar no mesmo orçamento total de 4 passos, e cada passagem por uma criatura causa 2d8 elétrico com Reflexos CD 13 para metade, inclusive impactos repetidos após ricochete. O registro das casas atingidas invoca a reação `choque_na_poca`, propagando a eletricidade pela água próxima. Usa `assets/itens magicos/cajado_tempestade.png` e está no estoque dos ferreiros; `tempestade_staff` e `tempestade_staff_cooldown` são preservados pelo catálogo/exportação.

### Adagas do Retorno (2026-12-09)

Seis versões vendidas em todos os ferreiros: `adaga_retorno` (ferro, 800), prata (1.500), Aço Damasco (950), Obsidiana de Ferro (900), Liga de Titânio (1.000) e Cristal Actus (1.100). Todas são mágicas, causam 1d4 perfurante, usam Finesse, podem ser usadas na mão secundária, têm alcance de arremesso 3 e retornam à mão mesmo ao errar. A prata fere criaturas resistentes a armas comuns; Damasco dá +1 no acerto; Obsidiana dá +1 no dano e quebra no primeiro nível de corrosão; Titânio tolera 2 níveis; Actus tem crítico 19–20. Todas as seis classes podem comprá-las/equipá-las. Ícone transparente compartilhado: `assets/itens/adaga_retorno.png`. `return_on_throw` já é tratado pelo fluxo comum de arremesso.

### Machadinhas Rúnicas Vai-e-Volta (2026-11-07)

`machadinha_runica_vai_e_volta` custa 1.500 moedas (Rara), dá +1 no acerto/dano e `machadinha_runica_vai_e_volta_maior` custa 3.000 (Muito Rara), dá +2/+2. Ambas usam `assets/itens magicos/vai_e_volta.png`, mantêm o perfil da Machadinha de Arremesso Anã (1d6 cortante + Força, ataque extra da mão secundária com Força, Arremesso Bruto e desgaste por falha crítica), ampliam o alcance de arremesso para 5 casas e retornam automaticamente à mão/slot de quem as arremessou, acertem ou errem. São exclusivas do Guerreiro e aparecem nos cinco ferreiros e no catálogo do editor. `return_on_throw`, `throw_range`, `off_hand_forca` e os bônus mágicos são preservados ao comprar e reequipar.

### Espada Mágica (2026-10-31)

`espada_magica`, `espada_magica_mais_2` e `espada_magica_mais_3` usam `assets/itens magicos/espada_magica.png`, causam 1d6 cortante com Força, mantêm crítico natural 19–20 e podem ser usadas por Bardo, Ladino, Paladino e Guerreiro. Concedem, respectivamente, +1/+1 por 500 moedas (Incomum), +2/+2 por 1.500 (Rara) e +3/+3 por 3.500 (Muito rara), sem efeito adicional. Estão à venda nos cinco ferreiros e no catálogo do editor; o fluxo de compra/equipamento preserva `magical`, `atk_bonus` e `damage_bonus`.

### Cajados do Olhar Astral

`cajado_olhar_astral` custa 3.000 moedas e concede +1 no acerto, +1 no dano e +1 na CD das magias enquanto equipado; `cajado_olhar_astral_mais_2` custa 5.000 e concede +2 em cada bônus. Ambos causam 1d6 contundente, têm finesse e alcance de cajado, são exclusivos de Mago e Clérigo e usam os PNGs próprios em `assets/itens magicos/`. O bônus de CD usa `bonuses` com efeito `spell_dc`, aplicado e revertido pelo fluxo comum de equipamento. As duas versões são vendidas nos ferreiros e entram no catálogo do editor.

`bastao_inverno_eterno` custa 11.000 moedas e é exclusivo de Mago e Clérigo. Causa 1d6 contundente, concede +2 no acerto, +2 no dano, +2 na CD das magias e resistência à metade do dano de frio. Enquanto equipado, permite conjurar `chamado_inverno` e `raio_congelante`, cada qual uma vez a cada 10 rodadas, pelo fluxo normal de magia e gastando seu espaço e recursos normais. Quando o personagem conhece a magia, pode escolher fortalecer aquela conjuração. Raio Congelante recebe +2d8 de frio e Chamado do Inverno aumenta sua área em 2 casas. A recarga só inicia após uma conjuração válida. O acesso do bastão permite a ambos os usuários lançar essas duas magias, respeitando suas regras e mira originais. Usa `assets/itens magicos/bastao_inverno_eterno.png`, está nos oito ferreiros e seus campos especiais são exportados para o catálogo do editor.

`varinha_vento_cativo` custa 3.500 moedas, ocupa `item1` ou `item2`, é exclusiva do Mago e usa `assets/itens/varinha_vento_cativo.png`. Enquanto equipada, libera `jato_ar` uma vez a cada 10 rodadas e ainda consome o espaço normal de segundo círculo, fome e sede. Se o Mago já conhece a magia, pode optar por empurrar cada alvo 2 casas adicionais, somadas ao empurrão normal tanto em sucesso quanto em falha no teste de Reflexos. Dano, cone, colisão e regras restantes são os da magia original. A recarga começa após conjuração válida. Está no estoque Arcanus de Porto Saledo, exibido em aba própria `Varinhas`. Campos `wand_spell`, `wand_cooldown` e `wand_push_bonus` entram no catálogo do editor.

`varinha_chamas_errantes` custa 4.500 moedas, ocupa `item1` ou `item2`, é exclusiva do Mago e usa `assets/itens/varinha_chamas_errantes.png`. Enquanto equipada, libera `bola_fogo` uma vez a cada 10 rodadas, consumindo espaço normal de primeiro círculo, fome e sede. Se o Mago conhece a magia, pode escolher prolongar as chamas residuais em 1 rodada. Alcance, área, dano e testes seguem a Bola de Fogo normal. A recarga inicia depois de conjuração válida. Está no estoque Arcanus de Porto Saledo, na aba `Varinhas`; `wand_spell`, `wand_cooldown` e `wand_fire_duration_bonus` são exportados para o catálogo do editor.

`varinha_raio_ricocheteante` custa 4.000 moedas, ocupa `item1` ou `item2`, é exclusiva do Mago e usa `assets/itens/varinha_raio_ricocheteante.png`. Enquanto equipada, libera `relampago` uma vez a cada 12 rodadas, consumindo espaço normal de primeiro círculo, fome e sede. Se o Mago conhece a magia, pode optar por acrescentar 1d6 elétrico ao primeiro impacto de criatura no trecho de retorno após um ricochete, antes do teste de Reflexos. Mantém trajetória, ricochetes, dano base e regras de colisão da magia original. A recarga começa após conjuração válida. Está no estoque Arcanus de Porto Saledo, na aba `Varinhas`; `wand_spell`, `wand_cooldown` e `wand_return_damage_bonus` são exportados para o catálogo do editor.

`varinha_sono_profundo` custa 4.500 moedas, ocupa `item1` ou `item2`, é exclusiva do Mago e usa `assets/itens/varinha_sono_profundo.png`. Enquanto equipada, libera `sono` uma vez a cada 10 rodadas, consumindo espaço normal de primeiro círculo, fome e sede. Se o Mago já conhece a magia, este lançamento recebe +1 na CD dos testes de resistência. Sono mantém suas regras normais de alcance, área e duração. A recarga começa após conjuração válida. Está no estoque Arcanus de Porto Saledo, na aba `Varinhas`; `wand_spell`, `wand_cooldown` e `wand_spell_dc_bonus` são exportados para o catálogo do editor.

`varinha_egide_arcana` custa 4.500 moedas, ocupa `item1` ou `item2`, é exclusiva do Mago e usa `assets/itens/varinha_egide_arcana.png`. Enquanto equipada, libera `barreira_arcana` uma vez a cada 10 rodadas, consumindo espaço normal de primeiro círculo, fome e sede. Se o Mago já conhece a magia, sua redução aumenta de 5 para 7 de dano por golpe, sem alterar a duração. A recarga começa após conjuração válida. Está no estoque Arcanus de Porto Saledo, na aba `Varinhas`; `wand_spell`, `wand_cooldown` e `wand_barrier_reduction_bonus` são exportados para o catálogo do editor.

`varinha_pavor` custa 4.500 moedas, ocupa `item1` ou `item2`, é exclusiva do Mago e usa `assets/itens/varinha_pavor.png`. Enquanto equipada, libera `medo` uma vez a cada 10 rodadas, consumindo espaço normal de primeiro círculo, fome e sede. Se o Mago já conhece a magia, este lançamento recebe +1 na CD. Medo conserva alcance, área e efeitos normais. A recarga começa após conjuração válida. Está no estoque Arcanus de Porto Saledo, na aba `Varinhas`; `wand_spell`, `wand_cooldown` e `wand_spell_dc_bonus` são exportados para o catálogo do editor.

`cetro_ordem_divina` custa 4.500 moedas, ocupa `gear.weapon`, é exclusivo do Clérigo e usa `assets/itens/cetro_ordem_divina.png`. Como arma corpo a corpo causa 1d4 contundente usando Força ou Destreza. Equipado, libera `comando` uma vez a cada 10 rodadas, consumindo espaço normal de primeiro círculo e recursos usuais. Se o Clérigo já conhece a magia, recebe +1 na CD contra o monstro escolhido. Está no estoque Arcanus de Porto Saledo, em aba própria `Cetros`; `cetro_spell`, `cetro_cooldown` e `cetro_cd_bonus` são exportados para o catálogo do editor.

`cetro_da_bencao` custa 2.500 moedas, é arma mágica exclusiva do Clérigo, ocupa `gear.weapon`, causa 1d4 contundente + Força ou Destreza e concede +1 de dano. Crítico é apenas no 20 natural e duplica o dano. `crit_nat20_stuns` reutiliza `_resolver_critico_bordao`: Fortitude contra CD 10+1d6 ou o alvo fica tonto, perde o próximo turno e cai; mortos-vivos e construtos são imunes. Equipado, libera `abencoar` uma vez a cada 10 rodadas, ainda gastando espaço e recursos normais. Se o Clérigo já conhece a magia, pode prolongar a duração em 1 rodada. Usa `assets/itens/cetro_da_bencao.png`; está nos sete Templos em aba própria `Cetros`. Os campos de cetro e de crítico são exportados ao catálogo do editor.

`cetro_raio_divino` custa 8.500 moedas, ocupa `gear.weapon`, é exclusivo do Clérigo e usa `assets/itens/cetro_raio_divino.png`. Como arma corpo a corpo causa 1d4 contundente usando Força ou Destreza. Equipado, libera `raio_divino` uma vez a cada 15 rodadas, consumindo espaço normal de terceiro círculo e recursos usuais. Se o Clérigo já conhece a magia, acrescenta 1d6 de dano sagrado ao alvo atingido antes do teste de Reflexos. Está nos sete Templos, na aba `Cetros`; `cetro_spell`, `cetro_cooldown` e `cetro_dano_bonus` entram no catálogo do editor.

`cetro_protecao_elemental` custa 6.000 moedas, ocupa `gear.weapon`, é exclusivo do Clérigo e usa `assets/itens/cetro_protecao_elemental.png`. Como arma corpo a corpo causa 1d4 contundente usando Força ou Destreza. Equipado, libera `protecao_energia` uma vez a cada 10 rodadas, consumindo espaço normal de segundo círculo e recursos usuais. Se o Clérigo já conhece a magia, a absorção da magia aumenta de 10 para 12 de dano por rodada. Está nos sete Templos, na aba `Cetros`; `cetro_spell`, `cetro_cooldown` e `cetro_reducao_bonus` entram no catálogo do editor.

### Lâmina Trovejante (2026-11-11)

`lamina_trovejante` custa 1.200 moedas (Rara), usa `assets/itens magicos/lamina_trovejante.png`, causa 1d8 cortante + Força, concede +1 no acerto e no dano e mantém crítico natural com 19–20. O primeiro acerto com ela em cada turno acrescenta 1d4 elétrico; o limite é compartilhado entre ataques normais e técnicas com múltiplos golpes. É utilizável por Bardo, Ladino, Paladino e Guerreiro, vendida nos cinco ferreiros e registrada no catálogo do editor. `extra_damage_once_per_turn` é preservado ao comprar e reequipar.

### Cinzas Ardentes (2026-11-12)

`cinzas_ardentes` custa 2.500 moedas (Muito rara) e `cinzas_ardentes_mais_3` custa 5.000 (Lendária); ambas usam `assets/itens magicos/espada_maligna_das_chamas.png`, causam 1d8 cortante + Força, mantêm crítico natural 19–20, acrescentam 1d4 de fogo a cada acerto e deixam o alvo queimando por 1d4 rodadas, sofrendo 1 de fogo por rodada sem acumular duração. A versão +1 concede +1/+1 e causa +1d6 de fogo em críticos; a +3 concede +3/+3 e causa +2d6 de fogo em críticos. Uso de Bardo, Ladino, Paladino e Guerreiro. As duas estão nos cinco ferreiros e no catálogo do editor; `extra_damages`, `fire_on_hit`, `fire_crit_damage` e os bônus mágicos são preservados na compra e ao equipar.

### Punhais do Assassino (2026-11-07)

`punhal_assassino` custa 1.500 moedas (Rara), concede +1 no acerto e no dano e adiciona +1d4 ao Ataque Furtivo do Ladino. `punhal_assassino_maior` custa 3.500 moedas (Muito rara), concede +2 no acerto e no dano e adiciona +2d4 ao Ataque Furtivo do Ladino. Ambos mantêm as propriedades da Adaga (1d4 perfurante, finesse, mão secundária e arremesso a 3 casas), usam `assets/itens magicos/punhal_do_assassino.png` e são vendidos nos cinco ferreiros. Os dados especiais só são somados quando o Ataque Furtivo é aplicado; entram no cálculo furtivo existente antes de resistências e reduções. `sneak_attack_extra_d4` é preservado ao comprar e equipar.

### Lâmina de Kriswoo (2026-11-07)

`lamina_de_kriswoo` custa 5.000 moedas, usa `assets/itens magicos/lamina_de_kriswoo.png`, é vendida nos cinco ferreiros e é exclusiva da classe Guerreiro. Mantém o perfil do Machado de Guerra Órquico (1d12 cortante + Força, duas mãos, crítico ×3), amplia os críticos naturais para 19–20 e concede +2 no acerto e no dano. Enquanto equipada, concede Ataque Giratório sem exigir compra/equipamento da técnica da Guilda; usa a ação principal e custo padrão de 4 fome/4 sede, mas sua recarga é 10 rodadas. A técnica aparece no menu de habilidades enquanto a arma estiver equipada. O multiplicador ×3 também se aplica ao 19 natural crítico. Está no catálogo do editor.

### Besta para Bardo (2026-10-31)

A Besta agora permite uso por Clérigo, Ladino, Bardo, Paladino e Guerreiro. A lista `allowed_classes` do item em `SHOP_WEAPONS` governa compra/equipamento; o catálogo do editor é regenerado por `tools/export_catalog.py`.

### Besta Pesada (2026-11-12)

`besta_pesada` custa 100 moedas, é mundana, causa 1d10 perfurante usando Destreza no ataque e dano, exige duas mãos e tem alcance de 12 casas em linha ortogonal reta, sem diagonais. Aceita todos os tipos de virote e pode ser usada por Guerreiro, Paladino, Clérigo e Ladino. Usa `assets/itens/besta_pesada.png`, projétil `bolt` e está nos cinco ferreiros. O servidor a trata como besta para alcance, munição e Veneno Rápido III; não é elegível para Disparo Duplo, que continua exclusivo da Besta de Mão.

### Choque do Trovão (2026-10-31)

`choque_do_trovao` é um martelo de guerra mágico Muito Raro, custa 2.500 moedas e usa `assets/itens magicos/choque_do_trovao.png`. Causa 1d8 contundente + Força, tem crítico natural 20 que triplica o dano, concede +1 no acerto e no dano e acrescenta 1d4 elétrico a cada acerto. Em um crítico natural 20, um alvo sobrevivente testa Força CD 13; na falha, é empurrado uma casa para longe do portador; obstáculos e criaturas bloqueiam o deslocamento sem dano de colisão. Como ação principal, `Pulso do Trovão` causa 2d6 elétrico a todas as criaturas vivas nas oito casas adjacentes, incluindo aliados e excluindo o portador; Reflexos CD 13 reduz o dano à metade. A habilidade tem recarga de 10 rodadas persistida na instância equipada. Uso de Clérigo, Paladino e Guerreiro. Está nos cinco ferreiros e no catálogo do editor; `extra_damages`, `thunder_push_on_crit`, `thunder_pulse` e `thunder_pulse_cooldown` são preservados ao comprar e reequipar.

### Mangual do Sol Cativo (2026-11-12)

`mangual_sol_cativo` custa 3.000 moedas (Muito rara), usa `assets/itens magicos/mangual_sol_cativo.png` e mantém o perfil do Mangual: 1d8 contundente + Força, alcance 2 e crítico natural ×2,5. É mágico, concede +1 no acerto e no dano e acrescenta 1d4 sagrado a cada acerto. Como ação principal, `Clarão Solar` causa 2d6 sagrado às criaturas nas oito casas adjacentes, incluindo aliados e excluindo o portador; Reflexos CD 13 reduz à metade. Recarga de 10 rodadas persistida na instância equipada. Uso de Clérigo, Paladino e Guerreiro. Está nos cinco ferreiros e no catálogo do editor; `extra_damages`, `solar_flare` e `solar_flare_cooldown` são preservados ao comprar e reequipar. A animação `solar_flare` exibe a esfera aquecendo, um clarão dourado radial e anéis solares em 2D/3D.

### Bordões do Horizonte (2026-11-12)

`bordao_horizonte_partido` custa 2.800 moedas (Muito raro), usa `assets/itens magicos/bordao_horizonte_partido.png` e conserva o perfil do Bordão: 1d6 contundente, finesse FOR/DES e atordoamento em 20 natural. Concede +1 no acerto e dano. Como ação principal, uma vez a cada 10 rodadas, `Ruptura do Horizonte` atinge em linha reta até 3 casas: criaturas na linha, inclusive aliados, sofrem 2d6 mágico (Reflexos CD 13 reduz à metade); falhas são empurradas 2 casas. `bordao_horizonte_despedacado` é a versão Lendária +4, custa 10.000 moedas, usa `assets/itens magicos/bordao_horizonte_despedacado.png` e amplia a ruptura para 4 casas, 4d6 mágico, CD 16 e empurrão de 3 casas; mantém a recarga de 10 rodadas. Ambos são usados por Clérigo, Bardo, Ladino, Paladino e Guerreiro e vendidos nos cinco ferreiros. `horizon_shock`, `horizon_shock_cooldown` e `horizon_shock_power` acompanham a arma ao comprar/equipar; a onda reaproveita a animação em linha `jato_ar`.

### Bordão da Serpente de Bronze (2026-11-12)

`bordao_serpente_bronze` custa 2.200 moedas (Muito raro), usa `assets/itens magicos/bordao_serpente_bronze.png` e conserva o perfil do Bordão: 1d6 contundente, finesse FOR/DES e atordoamento em 20 natural. Concede +1 no acerto e dano. Uma vez a cada 10 rodadas, ao acertar, o alvo testa Fortitude CD 13; falha o deixa imobilizado e sem agir até o fim do próximo turno. Inabalável ignora o efeito. Uso de Clérigo, Bardo, Ladino, Paladino e Guerreiro; vendido nos cinco ferreiros. `bronze_serpent_bind` e `bronze_serpent_cooldown` acompanham a arma ao comprar/equipar, e `bronze_serpent_ready_round` mantém a recarga por instância equipada.

### Bordões do Punho Sísmico e do Punho de Ferro (2026-11-12)

`bordao_punho_sismico` custa 3.000 moedas e usa `assets/itens magicos/bordao_punho_sismico.png`: Bordão mágico +1, 1d6 contundente, finesse FOR/DES, classes do Bordão, crítico natural 19–20 e Fortitude CD 13 ou o alvo perde o próximo turno. `bordao_punho_ferro` custa 2.200 moedas e usa `assets/itens magicos/bordao_punho_ferro.png`: mesmo perfil +1, mas o atordoamento ocorre apenas no 20 natural e usa Fortitude CD 15. `stun_crit_min_nat` e `stun_fort_dc` especializam o atordoamento do Bordão; ausentes, a regra padrão (20 natural, CD 10 + 1d6) permanece. Ambos estão nos cinco ferreiros e no catálogo do editor.

### Marreta Quebra-Couraças (2026-11-10)

`marreta_quebra_couracas` custa 1.500 moedas (Rara), usa `assets/itens magicos/marreta_quebra_couracas.png` e mantém o perfil da Marreta: 2d8 contundente + Força, duas mãos e ignora 2 pontos de redução física por golpe (um ponto acima da Marreta comum). É mágica, concede +1 no acerto e no dano e é exclusiva de Paladino e Guerreiro. Está nos cinco `ferreiro_weapon` e no catálogo do editor, gerado por `tools/export_catalog.py`; `magical`, `atk_bonus`, `damage_bonus` e `ignora_reducao_dano` são preservados na compra e ao equipar.

### Espada Bastarda da Ruptura (2026-11-12)

`espada_bastarda_ruptura` custa 7.000 moedas (Lendária), usa `assets/itens magicos/espada_ruptura.png` e mantém o perfil da Espada Bastarda: 1d10 cortante + Força e crítico natural com 19–20. É mágica, concede +4 no acerto e no dano, ignora 2 pontos de redução de dano físico por golpe e é exclusiva de Paladino e Guerreiro. Está nos cinco ferreiros e no catálogo do editor; `atk_bonus`, `damage_bonus`, `magical` e `ignora_reducao_dano` são preservados na compra e ao equipar.

### Alabarda do Vendaval (2026-11-10)

`alabarda_vendaval` custa 2.500 moedas (Muito rara), usa `assets/itens magicos/alabarda_do_vendaval.png` e mantém o perfil da Alabarda: 1d10 perfurante + Força, alcance 2 e duas mãos. É mágica, concede +1 no acerto e no dano e é exclusiva de Paladino e Guerreiro. A ação principal `Rajada do Vendaval` mira um inimigo alinhado a até 4 casas; criaturas na linha, inclusive aliados, sofrem 2d6 de dano mágico (Reflexos CD 13 reduz à metade). Se o alvo escolhido falhar e sobreviver, é empurrado 1 casa para trás, sem dano de colisão. Recarga de 10 rodadas. A animação reutiliza `spell_animation` `jato_ar` com largura de uma casa. Está nos cinco `ferreiro_weapon`; `wind_line`, `wind_line_cooldown` e `wind_line_ready_round` acompanham o item ao comprar/equipar; o catálogo do editor é gerado por `tools/export_catalog.py`.

`alabarda_do_eclipse` custa 3.500 moedas (Muito rara), usa `assets/itens magicos/alabarda_do_eclipse.png` e mantém o perfil da Alabarda: 1d10 perfurante + Força, alcance 2 e duas mãos. É mágica, concede +2 no acerto e no dano, amplia o crítico natural para 19–20 e é exclusiva de Paladino e Guerreiro. Está nos cinco `ferreiro_weapon` e no catálogo do editor, gerado por `tools/export_catalog.py`.

### Escudos Torre e Grande de Madeira (2026-10-30)

`escudo_p` (Escudo Pequeno) custa 20 moedas e concede +1 CA/redução 1; `escudo_g` (Escudo Grande) custa 50 e concede +2 CA/redução 2. `escudo_torre` custa 70 moedas, ocupa a mão secundária, concede +3 CA e reduz em 2 cada instância de dano. É exclusivo do Paladino e tem `corrosion_materials: ["metal"]`, portanto o Devorador de Metal pode corroê-lo. `escudo_madeira_grande` custa 35 moedas, concede +2 CA e reduz em 1 cada instância de dano; pode ser usado por Clérigo, Guerreiro e Paladino e tem `corrosion_materials: ["organic"]`, portanto o Devorador Orgânico pode corroê-lo. Todos aproveitam a Guarda Máxima do Paladino, que dobra os bônus do escudo, e estão em `ferreiro_armor` nas cinco cidades. Ícones: `assets/itens/escudo_torre.png` e `assets/itens/escudo_madeira_grande.png`; nomes, regras e ícones são exportados para o catálogo do editor.

### Variantes de materiais para escudos comuns (2026-11-12)

O Escudo Pequeno é orgânico e recebe Freixo Negro, Cedro Rubro e Cerne de Titã. Escudo Grande metálico e Escudo Torre recebem Aço Damasco, Obsidiana de Ferro e Liga de Titânio. Escudo Grande de Madeira recebe as três ligas de madeira. Escudos mágicos ficam fora. Freixo/Aço Damasco custam 1,5× e têm N=1/M=2 sem bônus de CA/redução. Cedro/Obsidiana custam 2×, concedem +1 CA e quebram no primeiro golpe corrosivo. Cerne/Titânio custam 3× e têm N=2/M=3; acrescentam redução física 1 por instância nos três modelos grandes, acumulando com outras reduções, mas o escudo pequeno não ganha redução adicional. O preço fracionário do Escudo Grande de Madeira com Freixo Negro (52,5) é arredondado para cima a 53 moedas. Cada variante tem PNG próprio em `assets/itens/<id>.png` e está nos cinco ferreiros.

`escudo_p_retalhacao_trovejante` custa 1.400 moedas e concede +2 CA/redução 1; `escudo_g_retalhacao_trovejante` custa 1.800 e concede +3 CA/redução 2; `escudo_madeira_retalhacao_trovejante` custa 1.650 e concede +3 CA/redução 1. Mantêm as classes permitidas dos escudos-base; o modelo de madeira também mantém a corrosão orgânica. Cada um concede a ação principal Manto de Raios: paga 1 fome e 1 sede, dura 5 rodadas e causa 1d6 elétrico ao atacante a cada ataque que acertar o portador; recarga de 20 rodadas desde a ativação. O efeito e a recarga pertencem à instância equipada em `off_hand`. Imagens: `assets/itens/escudo_pequeno_retalhacao_trovejante.png`, `assets/itens/escudo_grande_retalhacao_trovejante.png` e `assets/itens/escudo_madeira_retalhacao_trovejante.png`; os três estão nos cinco ferreiros.

`escudo_pequeno_vinculo_espinhoso` custa 2.400 moedas (+2 CA/redução 1); `escudo_grande_vinculo_espinhoso` custa 2.800 (+3/redução 2); `escudo_torre_vinculo_espinhoso` custa 3.300 (+4/redução 2); `escudo_madeira_vinculo_espinhoso` custa 2.650 (+3/redução 1). Todos recebem +1 CA sobre o modelo-base, preservam classes e corrosão (torre: metal; madeira: orgânica) e estão nos cinco ferreiros. Cada um concede a ação principal Vínculo Maldito da Dor sem gastar slot, pagando 1 fome/1 sede, com teste de Vontade, limite normal de quatro vínculos e penalidade de −1 no próximo ataque do alvo; o vínculo criado pelo escudo dura exatamente 5 rodadas e a habilidade recarrega em 25 rodadas desde a ativação. Recarga fica na instância equipada em `off_hand`. Ícones transparentes: `assets/itens/escudo_pequeno_vinculo_espinhoso.png`, `assets/itens/escudo_grande_vinculo_espinhoso.png`, `assets/itens/escudo_torre_vinculo_espinhoso.png` e `assets/itens/escudo_madeira_vinculo_espinhoso.png`.

### Veste da Égide Arcana (2026-10-26)

`veste_egide_arcana` custa 1.000 moedas, ocupa `armor`, concede +2 CA e +1 nos testes de resistência feitos contra magias. É exclusiva de Mago e Clérigo, usa `assets/itens/veste_egide_arcana.png` e está à venda nos cinco ferreiros. `magic_save_bonus` é aplicado e removido no fluxo de equipamento; o modificador só entra enquanto um grimório ou conjurador de monstro está resolvendo uma magia.

### Armadura Rúnica (2026-10-26)

`armadura_runica` custa 2.500 moedas, ocupa `armor`, concede +7 CA total e só pode ser comprada/equipada por Guerreiro e Paladino. Usa `assets/itens/armadura_runica.png` e está nos cinco ferreiros. Enquanto equipada, concede duas ações principais sem gasto de espaço de magia: Barreira Arcana (reduz 5 de todo dano) ou Proteção contra Energia (absorve 10 por rodada dos tipos listados), ambas por exatamente 5 rodadas. As opções compartilham recarga de 30 rodadas guardada na instância equipada. O ID também continua resolvendo o saque do Gigante Rúnico para a definição completa da armadura.

### Placas da Besta (2026-10-26)

`placas_da_besta` custa 250 moedas, ocupa `armor`, concede +3 CA e reduz em 1 cada instância de dano `physical` recebido enquanto equipada. Herda das `leather_plate` as classes permitidas (Guerreiro, Ladino, Bardo e Paladino) e os materiais de corrosão. `corrosao_resistente: 4` concede 4 níveis sem penalidade; depois há os 2 níveis normais com penalidade e o nível seguinte destrói a peça. Usa `assets/itens/placas_da_besta.png` (variante negra brilhante de `assets/itens/leather_plate.png`) e está nos cinco ferreiros. O bônus `resist` já é aplicado/removido em `_apply_gear_effect` e processado por `_apply_damage_types`.

### Variantes de materiais para armaduras (2026-11-12)

Sete armaduras comuns têm variantes de Aço Damasco, Obsidiana de Ferro e Liga de Titânio: `leather_plate`, `chainmail`, `bronze_armor`, `leather_mail`, `plate`, `fullplate` e `monster_leather_plate`. Mantêm categoria, materiais de corrosão e classes permitidas da base e estão nos cinco ferreiros. Aço Damasco custa 1,5× a base e acrescenta 1 nível sem penalidade em armaduras leves/médias ou 2 em pesadas; depois aplica os 2 níveis penalizados padrão. Obsidiana custa 1,5×, concede +1 CA e tem apenas um nível total de corrosão: o primeiro golpe corrosivo a destrói. Liga de Titânio custa 2×, tem N=2/M=3; versões médias/pesadas também reduzem em 1 cada instância de dano físico recebido, acumulando com outras reduções. A versão leve não reduz dano. `armadura_runica`, Placas da Besta, armaduras de Grotão, couro simples, mantos e escudos ficam fora desta família.

Cada uma das 21 variantes usa PNG próprio em `assets/itens/<base>_<material>.png`, configurado no campo `icon` da armadura gerada; os cinco estoques de ferreiro listam os 21 IDs.

`armadura_placas_grotao` custa 800 moedas, usa `assets/itens/leather_plate_onix.png` e está nos cinco ferreiros. Herda as propriedades de armadura leve de couro e placas (+3 CA, classes Guerreiro, Ladino, Bardo e Paladino), concede redução física 2 e redução de ácido 5. `corrosion_immunities: ["acid"]` a protege da corrosão de jatos de ácido, mas ela mantém os materiais `organic` e `metal`, então Devoradores Orgânicos e Metálicos ainda a corroem. Os níveis 1–2 não penalizam; 3–5 impõem −2 CA; 6 destrói. `corrosao_penalidade_max` limita a penalidade aplicada sem reduzir sua vitalidade total de seis níveis.

`armadura_placas_grotao_superior` custa 2.000 moedas, compartilha a imagem e as propriedades especiais da versão leve, mas é baseada na Armadura de Couro de Monstro e Placas: +7 CA, categoria pesada e uso exclusivo de Guerreiro e Paladino. Mantém redução física 2, redução de ácido 5, imunidade à corrosão ácida e vulnerabilidade aos Devoradores Orgânico/Metálico; os níveis 1–2 não penalizam, 3–5 impõem −2 CA e o 6 destrói.

### Chapéus do Bruxo e do Conjurador (2026-10-26)

`chapeu_bruxo` custa 200 moedas e concede `spell_dc: +1`; é exclusivo do Mago. `chapeu_conjurador` custa 800 moedas e concede `spell_dc: +2`; pode ser usado por Mago e Clérigo. Ambos ocupam `head`. `_apply_single_effect` mantém o bônus reversível em `gear_spell_dc_bonus`, somado em `_dif_magia` para CDs de resistência das magias. Usam `assets/itens/chapeu_bruxo1.png` e `assets/itens/chapeu_bruxo2.png`, respectivamente, e estão à venda nos cinco mercadores.

`chapeu_arquimago` custa 600 moedas e concede um slot extra de 1º círculo a cada 20 rodadas; `chapeu_arquimago_superior` custa 1.200 e concede um slot extra de 2º círculo a cada 40 rodadas. Ambos podem ser usados por Mago e Clérigo, ocupam `head` e são vendidos nos cinco mercadores. Cada variante guarda cooldown independente, que continua contando desequipada; o slot só fica disponível enquanto o item está equipado. Como compartilham `head`, não podem ser equipados juntos; o slot de cada um acumula com o do Cajado Arcano. A ficha, o menu de magias e o resumo de turno mostram cada carga no círculo correspondente.

### Anéis de Precisão, Impacto e Supremacia (2026-10-25)

`ring_str` permanece com o ID salvo existente, mas se chama Anel da Precisão: custa 50 moedas, usa `assets/itens/ring_str.png` e concede +1 de acerto. `anel_impacto` custa 80, usa `assets/itens/ring.png` e soma +1 ao dano de cada acerto com arma; `anel_supremacia` custa 200, usa `assets/itens/ring_vita.png` e concede os dois bônus. Os itens aparecem nos cinco mercadores de `city_shops.json` e no catálogo do editor. O efeito `damage_bonus` de equipamento é armazenado simetricamente em `gear_damage_bonus` e entra no cálculo compartilhado de dano armado, incluindo corpo a corpo, ataques à distância, mão secundária, arremesso de armas e prévia de ataque; não afeta magia, ataques desarmados nem consumíveis arremessados.

### Anel do Touro de Ferro (2026-11-13)

`anel_touro_ferro` custa 1.000 moedas, ocupa um slot de anel, concede +4 ao valor de Força enquanto equipado e usa `assets/itens/anel_touro_ferro.png`. Está à venda nos cinco mercadores. O efeito `str_` usa o fluxo reversível de atributos, atualizando derivados de combate.

### Anel do Olho da Esfinge (2026-11-13)

`anel_olho_esfinge` custa 1.000 moedas, ocupa um slot de anel, concede +4 ao valor de Inteligência enquanto equipado e usa `assets/itens/anel_olho_esfinge.png`. Está à venda nos cinco mercadores. O efeito `int_` usa o fluxo reversível de atributos, atualizando derivados de combate.

### Anel do Bastião de Basalto (2026-11-13)

`anel_bastiao_basalto` custa 1.000 moedas, ocupa um slot de anel, concede +4 ao valor de Constituição enquanto equipado e usa `assets/itens/anel_bastiao_basalto.png`. Está à venda nos cinco mercadores. O efeito `con_` usa o fluxo reversível de atributos, recalculando PV máximos e derivados de Constituição.

### Anel da Dança do Vento (2026-11-13)

`anel_danca_vento` custa 1.000 moedas, ocupa um slot de anel, concede +4 ao valor de Destreza enquanto equipado e usa `assets/itens/anel_danca_vento.png`. Está à venda nos cinco mercadores. O efeito `dex` usa o fluxo reversível de atributos, atualizando ataque, CA, iniciativa e demais derivados de Destreza. Nome e descrição estão localizados em `src/lang/catalogo.js`; o catálogo do editor é exportado de `SHOP_MERCHANT`.

### Anel do Tigre (2026-11-13)

`anel_tigre` custa 1.500 moedas, ocupa um slot de anel, concede +2 de Destreza e +2 de Força enquanto equipado e usa `assets/itens/anel_tigre.png`. Está à venda nos cinco mercadores. O efeito principal `dex` e o bônus adicional `str_` passam por `_apply_gear_effect`, portanto são removidos simetricamente ao desequipar e atualizam os derivados dos dois atributos. Nome e descrição estão localizados em `src/lang/catalogo.js`; o catálogo do editor é exportado de `SHOP_MERCHANT`.

### Anel do Urso Cinzento (2026-11-13)

`anel_urso_cinzento` custa 2.000 moedas, ocupa um slot de anel, concede +3 de Força e +2 de Constituição enquanto equipado e usa `assets/itens/anel_urso_cinzento.png`. Está à venda nos cinco mercadores. O efeito principal `str_` e o bônus adicional `con_` passam por `_apply_gear_effect`, portanto são removidos simetricamente ao desequipar e atualizam os derivados dos dois atributos. Nome e descrição estão localizados em `src/lang/catalogo.js`; o catálogo do editor é exportado de `SHOP_MERCHANT`.

### Anel Negro do Corvo (2026-11-13)

`anel_negro_corvo` custa 1.500 moedas, ocupa um slot de anel, concede +1 de Inteligência, +1 de Destreza e +1 de movimento enquanto equipado e usa `assets/itens/anel_negro_corvo.png`. Está à venda nos cinco mercadores. Os efeitos `int_`, `dex` e `spd` são aplicados e removidos simetricamente por `_apply_gear_effect`. Nome e descrição estão localizados em `src/lang/catalogo.js`; o catálogo do editor é exportado de `SHOP_MERCHANT`.

### Anel da Águia (2026-11-13)

`anel_aguia` custa 1.200 moedas, ocupa um slot de anel, concede +2 de Destreza e +2 de visão enquanto equipado e usa `assets/itens/anel_aguia.png`. Está à venda nos cinco mercadores. Os efeitos `dex` e `vision` são aplicados e removidos simetricamente por `_apply_gear_effect`. Nome e descrição estão localizados em `src/lang/catalogo.js`; o catálogo do editor é exportado de `SHOP_MERCHANT`.

### Talismãs de atributo (2026-10-25)

Há oito talismãs fixos no `SHOP_MERCHANT`: `talisma_despertar_<atributo>` concede +1 por 250 moedas e usa `assets/itens/medalhao3.png`; `talisma_ascensao_<atributo>` concede +2 por 500 moedas e usa `assets/itens/medalhao4.png`. Cada tier tem uma versão de Força (`str_`), Destreza (`dex`), Inteligência (`int_`) e Constituição (`con_`). São equipamentos no slot `item`, aplicados e removidos por `_apply_gear_effect`/`_apply_attribute_delta`, então derivados como ataque, CA, resistências, PV e CD acompanham o atributo. Os oito SKUs ficam nos cinco mercadores em `city_shops.json` e no catálogo PT/EN e do editor.

### Amuletos de jornada (2026-11-25)

`amuleto_jornada` custa 400 moedas e concede +1 Constituição e +5 aos máximos de fome e sede; `amuleto_jornada_infindavel` custa 600 e concede +1 Constituição e +10 aos dois máximos; `relicario_jornada_eterna` custa 1.000 e concede +2 Constituição e +20 aos dois máximos. Todos ocupam o slot `item`, usam ícones PNG próprios em `assets/itens/` e estão à venda nos cinco mercadores (`city_shops.json`). Os efeitos `fome_max`/`sede_max` são modificadores reversíveis de equipamento calculados por `_recalcular_maximos_sobrevivencia`; os nomes e descrições estão no catálogo PT/EN e no catálogo do editor.

### Anel do Caminhante Incansável (2026-11-25)

`anel_caminhante_incansavel` custa 350 moedas, ocupa o slot `ring`, usa `assets/itens/anel_caminhante_incansavel.png` e concede +10 aos máximos de fome e sede enquanto equipado. Os efeitos reversíveis `fome_max`/`sede_max` usam `_recalcular_maximos_sobrevivencia`; o item está nos cinco mercadores e nos catálogos PT/EN e do editor.

`anel_peregrino_vigilante` custa 800 moedas, ocupa o slot `ring`, usa `assets/itens/anel_peregrino_vigilante.png` e concede +2 de visão, +1 em todos os testes de resistência e +5 aos máximos de fome e sede enquanto equipado. Os efeitos reversíveis ficam no catálogo e o item está nos cinco mercadores.

### Aljavas (2026-10-25)

`mini_aljava`, `aljava_pequena` e `aljava_grande` oferecem respectivamente 1, 2 e 3 slots `quiver_slots` no próprio item equipado. Cada slot comporta até 40 projéteis de uma mesma pilha de flechas ou virotes, incluindo variantes especiais; o conteúdo permanece na aljava ao desequipá-la. A mini ocupa `item1`/`item2`; as demais ocupam `off_hand`. `move_quiver_ammo` transfere munição entre bolsa e aljava; ataques e prévias consideram as aljavas equipadas. Cada pilha na bolsa comporta até 20 unidades, sem truncar pilhas antigas maiores. Arcos com aljava e bestas também podem consumir munição da bolsa, conforme as preferências existentes. A aljava não concede munição nem altera dano.

`cinto_arsenal_encantado` custa 2.000 moedas e ocupa um único espaço `item1`/`item2`. Combina 4 bolsos de consumíveis (até 8 unidades iguais por bolso) com 1 slot de aljava (até 40 flechas ou virotes). Os dois conteúdos e tokens são independentes, persistem ao desequipar, e o item pode ser equipado junto com outros cintos e aljavas nos espaços restantes. Usa `assets/itens magicos/cinto_arsenal_encantado.png`.

### Mochila de Carga (2026-10-25)

mochila_carga custa 250 moedas, usa assets/itens/backpack.png e concede +6 espaços enquanto equipada. É vendida nos mesmos quatro mercadores que a Mochila de Couro. Como ambos ocupam item1/item2 e o efeito bagslots é aditivo, podem ser equipadas juntas; a capacidade cresce em +9.

`mochila_dimensional` custa 500 moedas, usa o ícone `assets/itens/backpack.png` e concede +9 espaços enquanto equipada. É vendida nos mesmos quatro mercadores que as outras mochilas e ocupa `item1`/`item2`; o efeito `bagslots` é aditivo, podendo ser combinada com as mochilas existentes.

`mochila_aljava_dimensional` custa 1.200 moedas, concede os mesmos +9 espaços e combina 1 slot de aljava para até 40 flechas ou virotes. Ocupa um único espaço `item1`/`item2`; o conteúdo da aljava permanece guardado ao desequipar, e a mochila pode ser combinada com outros cintos/aljavas pelos slots restantes. Usa `assets/itens magicos/mochila_aljava_dimensional.png`.

`alforge_explorador` custa 220 moedas, ocupa um único espaço `item1`/`item2`, concede +2 espaços de mochila e oferece um bolso de utilidades com capacidade para 4 unidades iguais de arremessáveis, poções ou venenos. O conteúdo permanece guardado ao desequipar; o servidor recusa o desequipamento se a mochila não puder comportar todos os itens após perder os dois espaços extras. Usa `assets/itens/alforge2.png`.

`alforge_explorador_aprimorado` custa 500 moedas, ocupa um único espaço `item1`/`item2`, concede +4 espaços de mochila e oferece dois bolsos de utilidades com capacidade para 4 unidades iguais cada. O conteúdo permanece guardado ao desequipar; o servidor recusa o desequipamento se a mochila não puder comportar todos os itens após perder os quatro espaços extras. Usa `assets/itens/alforje1.png`.

`alforge_explorador_superior` custa 800 moedas, ocupa um único espaço `item1`/`item2`, concede +6 espaços de mochila e oferece três bolsos de utilidades com capacidade para 4 unidades iguais cada. O conteúdo permanece guardado ao desequipar; o servidor recusa o desequipamento se a mochila não puder comportar todos os itens após perder os seis espaços extras. Usa `assets/itens/alforje1.png`.

`maravilha_aventureiro_menor` custa 2.500 moedas, concede +9 espaços de mochila, quatro bolsos com até 4 unidades iguais cada e 1 slot de aljava com até 40 flechas ou virotes. `maravilha_aventureiro_maior` custa 6.000 moedas, concede +12 espaços, quatro bolsos com até 8 unidades iguais cada e 2 slots de aljava com até 40 projéteis cada. Ambos ocupam um único espaço `item1`/`item2`, mantêm os conteúdos ao desequipar e usam `assets/itens/maravilha_do_aventureiro.png`.

`chapeu_explorador` custa 300 moedas, ocupa o slot `head`, usa `assets/itens/chapeu_aventureiro.png` e concede +2 de visão, +1 nos ataques e +4 aos máximos de fome e sede enquanto equipado. Os bônus de sobrevivência são revertidos ao desequipar via efeitos `fome_max`/`sede_max`.

`oculos_terceiro_olho` custa 650 moedas, ocupa `head`, usa `assets/itens/oculos_olho_atento.png` e concede `perception_bonus: +5` enquanto equipado. `_get_percepcao_heroi` calcula o bônus diretamente a partir do equipamento atual, afetando testes de Percepção e preservando o efeito em fichas restauradas. Está nos cinco mercadores.

`oculos_olheiro` custa 800 moedas e `oculos_revelacao` custa 1.500; ambos ocupam `head`, são exclusivos do Ladino e estão nos mercadores das cidades. Concedem +2 Percepção enquanto equipados. Com Detectar Armadilhas ativo, cada inimigo oculto elegível pode ser testado uma vez por rodada no raio de visão e com linha de visão: d20 + (Percepção − 10) +2 do Ladino contra a Furtividade gravada ao esconder-se (ou 10 + modificador de DES como padrão). Sucesso revela o alvo só para o Ladino até o fim da rodada. Óculos do Olheiro não detectam Invisibilidade mágica; Óculos da Revelação usa CD 15 e tenta detectá-la com −4 no teste. Ícones: `assets/itens/oculos_olheiro.png` e `assets/itens/oculos_revelacao.png`.

`chapeu_cacador` custa 200 moedas, ocupa o slot `head`, usa `assets/itens/chapeu_aventureiro.png` e concede +2 ao dano por acerto com armas corpo a corpo ou à distância enquanto equipado, pelo efeito existente `damage_bonus`.

### Vela da Escuridão — duração (2026-10-25)

A Vela da Escuridão concede ocultação pelo turno de uso e por mais 1 rodada: oculto_vela_rodadas começa em 2 e diminui ao encerrar o turno do herói. O próximo ataque mantém vantagem; para Ladino, o primeiro ataque enquanto oculto ativa Ataque Furtivo automaticamente. A vela continua sem acumular com outra furtividade.

### Cerveja Anã (2026-10-25)

Cerveja Anã custa 8 moedas, usa assets/itens/barril_de_cerveja.png e é vendida nas cinco tavernas. Ao consumir, restaura 18 de fome e sede e reduz a CA efetiva em 1 por 10 rodadas; consumir outra renova o tempo sem acumular penalidade. O efeito é limpo ao entrar em nova masmorra.

### Rum (2026-11-07)

`rum` custa 30 moedas e usa `assets/itens/rum.png`. A garrafa tem 3 doses; cada uso recupera 15 de fome e 15 de sede, soma −1 no ataque e em Reflexos por 10 rodadas e consome uma dose. Cada dose tem cronômetro independente; ao expirar, apenas a penalidade daquela dose é removida. O item é vendido nas cinco tavernas e pode sair no sorteio adicional de comida de monstros, com peso inversamente proporcional ao preço.

### Hidromel (2026-11-07)

`hidromel` custa 18 moedas e usa `assets/itens/hidromel.png`. A garrafa tem 2 doses; cada uso recupera 18 de fome e sede e aplica −1 em Reflexos e −1 na CA efetiva por 10 rodadas. As penalidades acumulam por dose, com cronômetro independente; cada expiração restaura apenas 1 Reflexo e 1 CA. É vendido nas cinco tavernas e pode sair no sorteio adicional de comida de monstros, com peso inversamente proporcional ao preço. Penalidades são limpas ao entrar em uma masmorra nova.

### Absinto (2026-11-07)

`absinto` custa 45 moedas, usa `assets/itens/absinto.png` e tem 5 doses; cada uso restaura 15 de fome e 15 de sede, aplica −1 no ataque e −1 na CA por 10 rodadas. Os cronômetros são independentes. Com 3–4 doses ativas, o movimento total sofre −1; com 5 ou mais, sofre −2. A penalidade de movimento é derivada das doses ativas, e não altera `spd`; ao expirar uma dose, ataque, CA e movimento são recalculados. É vendido nas cinco tavernas e pode sair no sorteio adicional de comida de monstros. Não recupera PV.

### Caldo Revigorante (2026-11-07)

`caldo_revigorante` custa 10 moedas, usa `assets/itens/caldo_revigorante.png` e é vendido nas cinco tavernas. Consumível portátil de ação bônus: restaura 5 PV, 10 de fome e 10 de sede. Pode aparecer no sorteio adicional de comida deixada por monstros.

`fermentado_raizes` custa 8 moedas, usa `assets/itens/bebida_raizes_fermentadas.png` e é vendido nas cinco tavernas. Consumível portátil de ação bônus: restaura 3 PV e 17 de sede. Pode aparecer no sorteio adicional de comida deixada por monstros.

`fruto_de_lumen` custa 7 moedas, usa `assets/itens/fruto_de_lumen.png` e é vendido nas cinco tavernas. Consumível portátil de ação bônus: restaura 2 PV e 18 de fome. Pode aparecer no sorteio adicional de comida deixada por monstros.

### Botas do Passo Felino (2026-10-25)

`botas_passo_felino` custa 500 moedas, usa o slot dedicado `boots`, concede +2 Destreza por `_apply_attribute_delta` enquanto equipada e aponta para `assets/itens/boots.png`. Está disponível nos cinco mercadores (`city_shops.json`) e no catálogo PT/EN e do editor. O Gilo já tinha um ajuste específico de +2 DES em `_configurar_gilo_spawn`; `Botas Velozes` continuam sendo o item separado que concede +1 movimento.

### Botas do Passo Silencioso (2026-12-02)

`botas_passo_silencioso` custa 500 moedas, ocupa `gear.boots`, concede +2 ao teste de Furtividade de `Esconder-se nas Sombras` enquanto equipada e usa `assets/itens/botas_passo_silencioso.png`. O bônus entra em `_esconder_bonus` e acumula com especialização, Boina do Gatuno e Manto das Sombras. Está na allow-list dos cinco Mercadores (`city_shops.json`); nome e descrição estão no catálogo PT/EN e os metadados do item são exportados ao editor por `tools/export_catalog.py`.

### Botas do Vau Seguro (2026-12-02)

`botas_vau_seguro` custa 450 moedas, ocupa `gear.boots` e usa `assets/itens/botas_vau_seguro.png`. Enquanto equipada, água rasa/profunda custa 1 ponto de movimento por casa, areia do deserto custa 1 e o contato com pântano não reduz o movimento total da rodada. O custo adicional de armadura média/pesada/natural na água continua valendo; gastos de fome/sede e efeitos de redemoinhos também permanecem. As regras são espelhadas no servidor (`_water_step_cost`/`_ignora_penalidade_pantano`) e na prévia/caminho cliente (`terrainMoveCost`/`_ignoraPenalidadePantano`). Está à venda nos cinco Mercadores (`city_shops.json`).

### Botas do Contratempo (2026-12-02)

`botas_contratempo` custa 550 moedas, ocupa `gear.boots`, usa `assets/itens/botas_contratempo.png` e concede +1 em Reflexos por `reflex_save_bonus`, mais +1 de iniciativa por `bonuses: [{effect: "initiative", value: 1}]`. Ambos os efeitos são aplicados/removidos pelo fluxo normal de equipamento e recalculados ao restaurar a ficha. Está à venda nos cinco Mercadores (`city_shops.json`) e consta nos catálogos PT/EN e do editor.

### Botas da Guarda de Pedra (2026-12-02)

`botas_guarda_pedra` custa 550 moedas, ocupa `gear.boots` e concede +1 CA pelo efeito padrão `def_` e +1 movimento em `bonuses` com `effect: "spd"`. Usa `assets/itens/botas_guarda_pedra.png` e está à venda nos cinco Mercadores (`city_shops.json`), com nome e descrição PT/EN e metadados no catálogo do editor.

### Botas do Passo Espectral (2026-12-02)

`botas_passo_espectral` custa 850 moedas, ocupa `gear.boots`, concede +1 movimento por `effect: "spd", value: 1` e a técnica `guild_tecnica_passo_fantasma` enquanto equipada. O item usa o fluxo genérico de técnicas concedidas: Passo Fantasma conserva custo 4/4, recarga de 5 rodadas, duração 1d4 rodadas, +2 movimento e travessia de objetos (não paredes nem criaturas). A técnica aparece no painel como habilidade de item, com a recarga compartilhada pelo id. Usa `assets/itens/botas_passo_espectral.png` e está nos cinco Mercadores; a técnica é universal, então não há restrição de classe.

### Botas do Ímpeto Celeste

`botas_impeto_celeste` custa 1.500 moedas, ocupa `gear.boots` e concede +2 de movimento constante por `effect: "spd", value: 2`. É mágica, universal e usa `assets/itens/botas_impeto_celeste.png`; está no estoque dos oito Mercadores e no catálogo PT/EN e do editor. O item personalizado `bota_dos_passos_largos` permanece separado, pois também concede a técnica Pressa.

### Botas da Dança dos Ventos

`botas_danca_dos_ventos` custa 1.300 moedas, ocupa `gear.boots` e concede +2 de Destreza e +1 de movimento enquanto equipada. É mágica, universal e combina `effect: "dex", value: 2` com `bonuses: [{"effect": "spd", "value": 1}]`. Usa `assets/itens/botas_danca_dos_ventos.png`, está no estoque dos oito Mercadores e no catálogo PT/EN e do editor.

### Botas do Vento Alado

`botas_vento_alado` custa 3.500 moedas, ocupa `gear.boots` e concede +3 de movimento constante por `effect: "spd", value: 3`. É mágica, universal e usa `assets/itens/botas_vento_alado.png`, com visual clássico medieval e motivo de asas/vento. Está no estoque dos oito Mercadores e no catálogo PT/EN e do editor.

### Botas do Vigor do Búfalo

`botas_vigor_bufalo` custa 800 moedas, ocupa `gear.boots` e concede +2 de Constituição e +5 aos máximos de fome e sede enquanto equipada. É mágica, universal e usa `effect: "con_", value: 2` com `bonuses` de `fome_max` e `sede_max` em +5. A imagem `assets/itens/botas_vigor_bufalo.png` mostra botinas curtas de couro marrom-claro com guarnição de pelos. Está nos oito Mercadores e no catálogo PT/EN e do editor.

### Botas do Colosso Bestial

`botas_colosso_bestial` custa 1.700 moedas, ocupa `gear.boots` e concede +2 de Força e +2 de Constituição enquanto equipada. É mágica, universal e combina `effect: "str_", value: 2` com `bonuses: [{"effect": "con_", "value": 2}]`. Usa `assets/itens/botas_colosso_bestial.png`, com couro de animais robustos e reforços de pele, está nos oito Mercadores e no catálogo PT/EN e do editor.

### Elmo de Ferro — preço e classes (2026-10-25)

`helm_iron` concede +1 CA, custa 40 moedas e só pode ser comprado/equipado por guerreiro, clérigo, patrulheiro e paladino. `allowed_classes` usa os IDs `warrior`, `cleric`, `ranger` e `paladin`; `handle_shop_buy` e o fluxo de equipamento aplicam a restrição no servidor.

### Elmo da Vanguarda (2026-12-02)

`elmo_vanguarda` custa 700 moedas, ocupa o slot `head`, concede +1 CA pelo efeito `def_` e +2 de iniciativa via `bonuses`. É mágico e exclusivo de Guerreiro, Paladino e Clérigo (`allowed_classes`), com compra e equipagem validadas pelo servidor. Usa `assets/itens/elmo_vanguarda.png` e está à venda nos cinco Mercadores (`city_shops.json`); nome e descrição estão em PT/EN e os metadados no catálogo do editor.

### Elmo da Vontade de Ferro (2026-12-02)

`elmo_vontade_ferro` custa 700 moedas, ocupa `head`, concede +1 CA e +2 nos testes de Vontade por `will_save_bonus`. O bônus específico é acumulado no equipamento, removido ao desequipar e aplicado apenas a testes `vontade` em `_testar_save`; é reconstruído ao restaurar o personagem. Uso exclusivo de Guerreiro, Paladino e Clérigo (`allowed_classes`), com compra/equipagem validadas pelo servidor. Arte `assets/itens/elmo_vontade_ferro.png`; está nos cinco Mercadores e nos catálogos PT/EN e do editor.

### Envenenar arrastando o frasco (2026-11-25)

Complemento do painel único: no inventário, soltar um frasco de veneno (da bolsa ou de um bolso do cinto) sobre uma arma ou sobre uma pilha de flechas/virotes abre o MESMO painel "Envenenar" já com o alvo fixo (`abrirPainelEnvenenarArrastado` → `abrirPainelEnvenenar({alvoFixo})`, título "Confirmar envenenamento", um cartão só, um clique aplica). Alvos: arma da mão principal/secundária (`{tipo:'arma', slot}`), pilha da bolsa (`{tipo:'municao', source:'bag', index}`) e munição equipada na mão do escudo (`{source:'off_hand'}`); `_filtrarAlvoFixoVeneno` filtra o resultado de `GS.venenoAlvos`, então todas as regras (capacidade, dose perdida, cargas antigas, limite de venenos, ação bônus, turno) continuam sendo as do painel e do servidor, sem mensagem nova. Soltar sobre arco/besta ou sobre pilha sem arma compatível ou já envenenada mostra o motivo no lugar do cartão (`_motivoSemAlvoVeneno`); soltar na aljava avisa que a munição dela não aceita veneno; soltar sobre outro item mantém o comportamento de sempre. O reconhecimento do frasco e do slot fica em `_frascoVenenoArrastado`/`_alvoVenenoDoSlot` no `inventoryModal.js` (só na própria ficha, fora do baú). Só arrastar-e-soltar: teclado e controle seguem pelo uso do frasco. Teste: `node tools/test_veneno_arrastar.js`.

### Painel único "Envenenar" (2026-10-23)

Frasco da bolsa (`useItem` → `_abrirPainelAplicarVenenoArma`) e botão Veneno Rápido caem no mesmo
painel, `abrirPainelEnvenenar({metodo, venenoId, vialSource})` em `game.js`: escolhe o(s) veneno(s)
(chips; até 2 com `ladino_veneno_3`, o frasco clicado fica fixo) e **um clique** num cartão aplica — arma da
mão principal/secundária ou pilha de munição. Cada cartão mostra o veneno atual, quanto rende e, quando
bloqueado, o motivo (outro veneno, cargas antigas, sem sede, ação bônus usada). Munição: **um cartão por
pilha** (equipada ou "bolsa #n"), para escolher de onde sai; o frasco normal usa só a pilha escolhida e a dose
parcial aparece no texto, sem `confirm()` (só com o frasco de 20 a pilha completa com as iguais).
**A mão principal inicial vem reduzida em `gear.weapon` (sem `die`; o resto fica em `p["weapon"]`)**:
`GameRoom._arma_do_slot` (servidor) e a fusão em `venenoAlvos` (cliente) a completam — sem isso só a mão
secundária aceitava veneno. Enquanto houver cargas, o nome da arma ganha "envenenada/o" (`_nomeItemExibido`,
como a munição) e a lista de status mostra uma linha por arma com veneno, usos e efeito (não um ícone por carga). A decisão de quais alvos existem é `GS.venenoAlvos(me, opts)` (pura, em `gameState.js`);
o **protocolo não mudou** (`use_item`, `veneno_rapido`, `envenenar_municao`). Chaves
`ui.veneno.*`. Testes: `node tools/test_veneno_alvos.js` e `python -X utf8 tools/test_veneno_arma_principal.py`.

### Bardo da Caravana: variante nativa do Bardo (2026-10-23)

O Bardo da Caravana (rota do Olho) deixou de ser ficha personalizada derivada do Soldado e virou **variante nativa do
Bardo**, `_variante_bardo_caravana()` no `server.py`: mesma IA (`ai_type: "bardo"`), Canção Heroica, Provocação e instrumento
sorteado, só mais forte — 26 PV (contra 9), CA 16 com Couro Reforçado, ataque +6 (contra +3), Provocação CD 13 (`bardo_cd_provocacao`),
recarga 3 (`bardo_recarga`), instrumento padrão ou refinado, arma besta/besta de mão/chicote, ouro 30–60, ND 2. O motor reconhece
variantes por `_eh_bardo(m)` (tipo `bardo` **ou** IA `bardo`) em vez de comparar `type == "bardo"`; uma ficha personalizada não
serve porque o validador só aceita habilidades da biblioteca do editor e descarta `random_equipment`. `ficha_bardo_agente` e a
ficha gravada em `monstros_personalizados.json` saíram. Junto: o Bardo sorteando o Cajado de Madeira quebrava a IA
(`reach: "cajado"` virando `int`) em `_ai_agressivo`. A miniatura do Bardo da Caravana usa escala visual 0,90
(redução de 10%) e GLB próprio `assets/models3d/monstros/bardo_da_caravana.glb`, recolorido em verde musgo e ouro
por `tools/recolor_bardo_caravana.py`; a prévia é gerada com `tools/render_bardo_caravana_preview.py`. Testes:
`python -X utf8 tools/test_elara_montanha_fichas.py`.

**IA do bardo inimigo (2026-11-04, vale para o `bardo` e o Bardo da Caravana):** a Provocação vai em quem tem a menor Vontade a até 3 casas (empate: o mais próximo) e nunca em quem já está provocado (`_bardo_alvo_provocacao`); sem candidato, o turno segue para o instrumento e o ataque. Com besta ou besta de mão, herói a até `BARDO_DISTANCIA_SEGURA` casas faz o bardo recuar antes de atirar, para a casa alcançável mais longe de todos os heróis que mantenha alcance e linha de visão do alvo (`_bardo_casa_de_recuo`, que evita armadilhas conhecidas); agarrado ou sem casa melhor, atira de onde está. Com chicote segue avançando. Teste: `python -X utf8 tools/test_bardo_ia.py`.

### Urso Pardo (ND 3)

Ficha nativa `urso_pardo` em `server.py`, derivada do Urso Negro: 48 PV, CA 15, For 22, Des 12, Con 16, visão 7 casas,
mordida +7 (1d10+5) e duas garras +7 (1d8+5). Mantém Fúria e os modificadores de dano do Corpo Massivo do Urso Negro.
`_ai_urso_pardo` usa Investida Heroica automaticamente na primeira aproximação do combate: dobra o movimento; após dois
passos seguidos na mesma direção, o primeiro ataque recebe vantagem e +2 dano. Golpe Devastador II tem recarga de 4 rodadas
e dobra somente os dados da próxima Mordida (não o modificador fixo), com limpeza da preparação se o alvo cair antes dela.
A ficha compartilha a arte 2D `ursoNegro`, mas usa `assets/models3d/monstros/urso_pardo.glb`: cópia do `urso.glb`
com paleta marrom enegrecida, geometria e textura preservadas. A miniatura 3D do Pardo é 20% maior; a escala e o GLB
do Urso Negro continuam inalterados. Regenerar a cor com `python -X utf8 tools/recolor_urso_pardo_glb.py`.
O catálogo do editor é gerado por `tools/export_catalog.py`.

### Cinemáticas cartum nos slides de história (2026-10-22)

Um slide de `intro`/`outro`/`outro_rota` aceita `cinematica: <id>` (lista fechada `STORY_CINEMATICAS` no `server.py`; vale
sozinha, sem texto nem imagem; `_story_norm`, `_clean_story_field` e `_validar_story` a conservam, e o `editor_story.js` não
a perde ao salvar). O cliente (`_storyCinePaint` em `game.js`) troca a imagem por um `<canvas>` e toca
`src/cinematica.js`: peças de tabuleiro cartum que "atuam sozinhas", desenhadas em vetor, sem arte externa nem vídeo.
`Cinematica.desenhar(ctx, w, h, t, textos, id)` é função pura do tempo (pula, revê e testa em qualquer instante);
`Cinematica.iniciar(canvas, id, {textos, onFim})` toca em tempo real, escala sem distorcer (cobre a tela, corta as laterais),
para sozinha quando o overlay fecha, e o botão "↻ Rever" aparece no fim. O slide é condicional como qualquer outro. Falas e
onomatopeia vêm do dicionário (`ui.cinematica.*`). **Primeira cena, `gilo_morte`** (22 s): os escorpiões cercam o Gilo na
Praça dos Escorpiões, ele atira (TEC!), tropeça, derruba a moeda de prata sem cunho, rasteja até ela e diz a dica da serra.
Fica disponível, mas nenhuma etapa a usa desde que o vídeo da morte do Gilo entrou (ver abaixo). Cena nova = função em `CENAS` + id em `STORY_CINEMATICAS`. Teste: `python -X utf8 tools/test_cinematica.py`.

### Vídeo nos slides de história e a morte do Gilo (2026-11-03)

Um slide de `intro`/`outro`/`outro_rota` aceita `video` (`.mp4`/`.webm` em `assets/story/`, `_story_video_ok`; vale sozinho, sem texto nem imagem). `_story_norm`, `_clean_story_field` e `_validar_story` o conservam; o painel de história do editor (`tools/editor_story.js`) escolhe, envia, remove e pré-visualiza. No cliente, `_storyVideoPaint` toca uma vez e para no último quadro, com o botão "↻ Rever"; o slide anterior adianta a carga, e a `image` do mesmo slide fica por trás durante a carga ou se o vídeo falhar. O botão de som vale para o vídeo. `_resposta_video` responde a pedidos de faixa (`Range`), que o Safari exige.

**Praça viva:** a morte do Gilo passou do encerramento para a abertura de `elara_graciero_praca_viva` (`intro_gilo()` em `tools/gerar_elara_graciero.py`), porque ele morre antes do combate. São 5 slides em ordem: chegada, susto, cerco com as últimas palavras, queda e roupas no chão, terminando com os escorpiões voltando às grades, onde o mapa os coloca. O vídeo original é só 4 quadros parados com dissolvências de 1/3 s, então `tools/gerar_gilo_cenas.py` o corta em clipes lentos (`assets/story/gilo_cena_*`) e põe no meio o retrato do cerco; a imagem de cada slide é a cena de onde o clipe parte, para a troca não piscar. As palavras variam por ramo: `elara_ramo_a` tem a pista da montanha; sem ele o Gilo aperta o embrulho, porque no ramo B o Olho ainda está com ele. As cenas não levam condição: `elara_viu_gilo_morrer` só é gravado ao vencer a praça, e quem chega tarde já vai para a Praça morta. A fala `pracav_ultimas` saiu do mapa e `pracav_silencio` só anuncia as garras. Testes: `python -X utf8 tools/test_video_historia.py` e `node tools/test_video_historia_cliente.js`.

### O Olho de Arveluz volta ao Templo (2026-12-23)

A devolução **não é slide do final**: é a conversa `elara_entregar_olho` do Exequiel (cena `templo_alva`), que só existe enquanto alguém do grupo carrega o item (bolsa ou equipado). Entregar tira UMA cópia (`efeito.consumir_item`), grava `elara_olho_devolvido` e mostra a cena (`efeito.cena`, mesmo formato dos slides). `ITENS_DE_MISSAO` (`server.py`; espelho na lista de venda do `game.js`): não se vende nem se larga no chão (guardar no baú continua livre), e quando ganho em objetivo ou conversa vai direto para a bolsa de um herói (num baú esquecido se perderia). Teste: `python -X utf8 tools/test_entrega_olho.py`.

### O Resgate de Elara — rota do Olho (2026-10-22)

Plano `docs/superpowers/plans/2026-10-22-campanha-elara-parte5-olho.md`. Fecha a campanha (planos 1–5). Gerador
`tools/gerar_elara_montanha.py` (idempotente, `--simular`, `--forcar`, assinaturas em `tools/.elara_montanha_assinaturas.json`):
o destino `elara_montanha` (3 etapas emendadas: Trilha do Contrabando, Desfiladeiro e Caravana, nível 5, a rota mais difícil),
as fichas `assassino_da_caravana` e `bardo_da_caravana` (`tools/elara_montanha_fichas.py`) e os mapas
(`tools/elara_montanha_mapas.py`). Nenhuma peça de motor nova. **Quando aparece:** `fato elara_dica_montanha` (vinda da Praça
viva ou do bardo que ajuda) + `tambem_fato elara_ramo_a` (o ramo B também ganha a dica da Praça viva, mas já tem o Olho) +
`sem_fato elara_leonel_vencido` (a rota some quando o final é jogado). A conversa-dica `elara_graciero_serra` (Elfo Suspeito)
mora em `gerar_elara_graciero.py`. **Duas vias no mesmo mapa:** as falas levam `requisito`: com `elara_bardo_ajudou` o bardo guia
e, na cabeceira da ponte do desfiladeiro, é morto por uma flecha de ponta tingida com uma moeda de prata sem cunho (cena só de falas, sem teste nem
reação possível: "não houve tempo"); sem ele, o grupo segue riscos de faca do Gilo e acha o rastro de quem foi calado antes.
**Olho:** é item de recompensa do objetivo principal da Caravana (`kill_target` do assassino, que tem `fuga_chefe` e foge ao
ser vencido, sem cadáver nem loot); o objetivo grava `elara_rota_olho_vencida` e `elara_olho_recuperado` por `fatos`. Com a marca
`elara_olho_recuperado` (gravada pelas três formas de recuperar o Olho), o slide "O Olho volta ao Templo" do final de Graciero substitui "O Olho não está aqui"; antes a condição era o item na bolsa e o final errava quando o Olho estava no Refúgio ou com outro herói. Sem o Olho, o ramo A diz que ele subiu a serra e o ramo B que ficou em Graciero com os restos do Gilo. Testes:
`python -X utf8 tools/test_elara_montanha_fichas.py`, `test_elara_montanha_mapas.py`, `test_elara_montanha_dados.py` e
`test_elara_montanha_fluxo.py`. O Assassino da Serra usa `assets/models3d/monstros/assassino_da_serra.glb`, variante visual do Soldado com armadura negra e tecidos/couro marrons; regenerar com `python -X utf8 tools/recolor_assassino_serra.py` e prévia com `blender --background --python tools/render_assassino_serra_preview.py`. A ficha oficial e o gerador da rota gravam `model3d` próprio, mantendo a arte 2D do Soldado; a escala da miniatura é 0,8075 (mais 5% menor que a anterior de 0,85). `assassino_da_serra` está em `movementFront` na calibração `_monsterFacingToRotY`, removendo o offset padrão de 90° para alinhar a miniatura ao movimento. **Desfiladeiro (2026-11-04):** `masmorra_desfiladeiro()` lê o terreno de `dungeons/penhasco.json` (mapa do autor, sem monstros) e só acrescenta salas, 25 monstros (margem sul ND 8, margem norte ND 10,25), armadilhas, falas e o objetivo; a saída é a casa (16,0), no fim do caminho de pedras. Um baú na margem sul, em (16,17), guarda 4 Poções de Cura Aprimoradas, porque a etapa emenda sem descanso. Falas por posição: chegada, cabeceira da ponte (raio 1, só com a guarda fora do caminho) e outra margem. Mudou o terreno no `penhasco.json`, regere a etapa e confira as casas dos monstros. **Fica para o autor:** arte das cenas, texto final e calibragem por jogo.

### O Resgate de Elara — Graciero (2026-10-22)

Plano `docs/superpowers/plans/2026-10-22-campanha-elara-parte4-graciero.md`. **Motor:** requisito `tambem_fato` (segundo fato
exigido, AND com `fato`; só entra no dict quando preenchido; vale em conversa, destino e slide; os editores de mundo, cidade e
história o conservam) e `fatos` no objetivo (lista de até 6, gravada com `fato` por `_aplicar_renome_fato`; o painel de
objetivo do editor o edita). **Ponte:** as conversas `elara_riacho_rumo_graciero` (após `elara_mocas_salvas`) e
`elara_corvin_rumo_graciero` (após `elara_pista_graciero`) gravam `elara_rumo_graciero`, que libera Graciero. Gerador
`tools/gerar_elara_graciero.py` (idempotente, `--simular`, `--forcar`, assinaturas em `tools/.elara_graciero_assinaturas.json`):
rumores e conversas por herói/bardo nos slots ativos da taverna, os destinos e os sete mapas (`tools/elara_graciero_mapas.py`),
as fichas `escorpiao_gigante` e `leonel` e o item `olho_de_arveluz` (anel; só no catálogo). O PNG fica em `assets/itens/olho_de_arveluz.png`. Poder oculto, sem texto exposto ao jogador: equipado em `ring1` ou `ring2`, zera todo gasto de fome/sede do portador, incluindo ações, movimento, manutenção de efeitos contínuos, manutenção de mortos-vivos, viagens e custos de retorno/ressurgimento. Drenos infligidos por efeitos hostis continuam sendo efeitos sobre o personagem, não custos pagos por ele. Ver `tools/test_olho_arveluz_custo_acoes.py`. **Fluxo:** Becos →
Cais (relógio `elara_graciero`, limite 30, fato `elara_graciero_lento`) → Praça dos Escorpiões, viva (relógio dentro do limite:
fala com as últimas palavras do Gilo; grava `elara_gilo_morreu`, `elara_viu_gilo_morrer` e `elara_dica_montanha`) ou morta
(só o corpo; grava `elara_gilo_morreu`) → terreno da Casa de Leilões/interior da Mansão do Leonel, normal ou **alerta** (`elara_leonel_cauteloso`,
vinda do bardo morto ou da traição do bardo maltratado: mais guardas e uma armadilha, sem deslocar o resto). A morte do Gilo é
**narrada** (o validador força movimento 6 em ficha personalizada, então um Gilo ferido não ficaria parado). No ramo B a Praça é `elara_graciero_praca_pedra`: a Praça viva do arquivo com 12 escorpiões, porque eles vêm atrás do Olho, e a pedra é recompensa do objetivo ali (grava `elara_olho_recuperado`), sem dica da montanha. A conversa `elara_gilo_pertences` (`tambem_fato elara_ramo_b`, `sem_fato elara_olho_recuperado`) fica para quem chegou tarde à Praça morta; o ramo A nunca recebe o Olho na cidade. **Mansão do Leonel (2026-11-05):** `elara_leonel_1.json` é o terreno externo feito pelo autor; `masmorra_leonel_1()` lê esse arquivo e só define falas e objetivo: etapa 1 derrotar todos, etapa 2 achar a entrada da mansão em (17,8), nos fundos. `masmorra_leonel_1_alerta()` copia esse mapa e soma uma dupla na entrada, uma rede e a fala `casa_alerta`: mudou o mapa do autor, regere o alerta. `masmorra_leonel_2()` lê o interior feito pelo autor em `elara_leonel_2.json` e só define falas e objetivo: vestíbulo, corredor da escada, cozinha, escritório e, atrás da `estante_livros` `mansao_estante` (a do canto, duas passagens `mechanism` em (27,6)/(27,7), sem `key_objective`), o salão do leilão clandestino: palco com elevação 1 e o Leonel, sofás com `visao: baixo` (meia cobertura), celas de exposição com gaiolas de saque e um corredor com três guilhotinas que o `salao_sino` desliga (`disable_trap_ids`). A cela da Elara tem portão levadiço em (41,29). A missão pede o Leonel morto e a Elara na saída (etapas, principal `rescue_prisoner`); se ela morrer, grava `elara_morta` e o `alternativo` encerra pela morte do Leonel, com outro final. O alternativo não espera as etapas (`etapas_ok`). O refém aceita `prisoner.nome`. `intro_casa`/`intro_mansao` (`gerar_elara_graciero.py`) são a abertura e a transição, com slides por fato (viu o Gilo morrer ou só o bilhete, bardo morto ou traidor) e por mago no grupo. Com `objectives.steps`, o principal só conclui depois de todas as etapas. `kill_all` ignora `ANIMAIS_FORA_DE_DERROTAR_TODOS` (vaca e cavalo). Teste: `python -X utf8 tools/test_elara_leonel_mansao.py`. A Elara é a refém do mapa
(`elara_elara_salva`, gravado ao levá-la até a saída); o final muda se ela morrer (`elara_morta`). O `outro_rota` dos dois destinos do Leonel é uma
matriz de slides condicionais (ramo, moças, Olho, bardo, Pedro/Henrique) que sempre fecha com o mistério. **Plano 5 (rota do
Olho):** abre com `elara_dica_montanha` + `elara_ramo_a`. **Entradas dentro da cidade (2026-11-17):** os 7 destinos de Graciero (becos, cais, as três praças e as duas casas do Leonel) têm `so_na_cidade` e não aparecem no mapa-múndi; entra-se por pontos de masmorra na ilustração de Graciero (`PONTOS_GRACIERO`/`pontos()` no gerador, gravados em `city_map_points.json`): becos na periferia leste dentro dos muros, cais na margem do rio perto da caravana, praça na beira do lago central, Leonel ao pé do castelo. As variantes do mesmo lugar dividem a casa, e o servidor só manda o ponto do destino visível. O gerador preserva x/y já gravados (a posição é do autor). Testes: `python -X utf8 tools/test_tambem_fato.py`,
`node tools/test_tambem_fato_editor.js`, `test_elara_graciero_fichas.py`, `test_elara_graciero_mapas.py`,
`test_elara_graciero_dados.py`, `test_elara_graciero_fluxo.py` e `test_elara_ponte.py`.

### O Resgate de Elara — Ramo B (Gilo: Adhadal e Corvin) (2026-10-22)

Plano `docs/superpowers/plans/2026-10-22-campanha-elara-parte3-gilo.md`. Gerador idempotente
`tools/gerar_elara_gilo.py` (`--simular`, `--forcar`; assinaturas em `tools/.elara_gilo_assinaturas.json`). Só toca nas
conversas `elara_*` dos slots ativos `barman`, `patrono_fundo`, `npc_ms2e74bw` e `npc_ms2e85ew` da taverna de Corvin
(todas com requisito `elara_ramo_b`), nos destinos `elara_adhadal` e `elara_corvin`, na ficha `gilo_dedos_sujos`
(`tools/elara_gilo_ficha.py`, gravada pelo caminho do editor) e nos quatro mapas. A ficha oficial atualizada de Gilo é
Ladino 4, chefe ND estimado 2,5: FOR 14, DES 15 (17 efetiva pelas botas), CON 12, INT 11; 36 PV pela fórmula aprovada
antes dos itens, +19 PV dos dois Anéis da Vitalidade, Amuleto da Sorte e Tiara Arcana (55 PV totais), CA 16,
salvamentos Fort +2, Ref +7 e Vont +1. Usa Armadura de Couro e Placas, duas Bestas de Mão (+6, 1d4+3, alcance 4),
30 virotes incendiários e 10 alquímicos; Veneno Rápido III, Disparo Duplo, Mira Perfeita (recarga 4), Arremesso Rápido
(recarga 4), Sangue Frio (recarga 5), amuleto, botas, cinto, poções e venenos constam no loadout persistido `gilo_loadout`.
Leva 4 Bombas de Flash que só pode usar como reação quando ele próprio for atacado; o servidor verifica alcance 5 e
linha de visão, consome a bomba mesmo se errar e, se acertar, impõe -2 e desvantagem ao ataque que disparou a reação.
Virotes alquímicos ficam contabilizados, mas ainda não têm efeito de combate definido no catálogo.
**Adhadal** são cópias ajustadas dos protótipos do autor (`floresta.json` e `floresta_2.json`, que nunca mudam):
poste, grupo esperado 4×nível 3, armadilhas de caça e falas de rastro; a 2ª etapa é desbastada (ND ≤ 10,8), ganha uma
`exit` autorada alcançável por BFS e `saida_permitida: false`; as duas etapas são emendadas. **Corvin**: a caçada
(arredores, baú-chave) e o Esconderijo do Gilo, onde o `gilo_dedos_sujos` (`target`) tem `fuga_chefe`: derrotado por
qualquer dano, vence o combate (XP e objetivo) mas foge sem cadáver nem loot, com um bardo (sem nome nem rede). O
destino de Corvin só aparece ao concluir Adhadal (`aventura_id`) e não depende de ter conversado em Corvin.
**Entrada pela vila (2026-11-17):** `elara_corvin` (O Curtume) tem `so_na_cidade` e entra pelo ponto `elara_curtume` da ilustração de Corvin (fora da paliçada, a leste, entre os charcos; `pontos()` no gerador, posição preservada); a Floresta de Adhadal fica entre as cidades e continua no mapa-múndi. Fatos para o plano 4 (Graciero): `elara_adhadal_vencida`, `elara_corvin_chegada` (conversa do bartender),
`elara_cacada_vencida`, `elara_gilo_fugiu` (fuga) e `elara_pista_graciero` (objetivo do confronto); o Gilo chega a
Graciero com o Olho quando valem ramo B + `elara_gilo_fugiu` + `elara_pista_graciero`. Testes:
`python -X utf8 tools/test_elara_gilo_ficha.py`, `test_elara_gilo_mapas.py`, `test_elara_gilo_dados.py` e
`test_elara_gilo_fluxo.py`.

### O Resgate de Elara — Ramo A (Vila do Riacho) (2026-10-21)

Plano `docs/superpowers/plans/2026-10-21-campanha-elara-parte2-riacho.md`. Peça de motor: conversa de cena
com **`efeito.fatos`** (lista de até 6 textos de até 100 caracteres, gravados junto de `efeito.fato`;
a chave só existe quando há itens; campo "Fatos adicionais" no editor de cidades). O gerador
`tools/gerar_elara_riacho.py` (idempotente, `--simular`, `--forcar`) grava conversas `elara_*` nos slots
ativos da taverna do Riacho (`barman`, `patrono_fundo`, `npc_ms254rwd` e `cartas`, o bardo; recusa slot
`removed`, e as conversas do autor ficam), os destinos `elara_riacho_casa` (liberado por `elara_ramo_a`) e
`elara_riacho_celeiro` (liberado por `elara_bardo_decidido`) e os mapas `elara_riacho_casa.json` /
`elara_riacho_celeiro.json` (construtor determinístico em `tools/elara_riacho_mapas.py`; protegidos por
assinatura em `tools/.elara_riacho_assinaturas.json`; `TIPO_BANDIDO` único para trocar pelo monstro
`bandido`). Casa: objetivo `open_key_chest` grava `elara_bardo_exposto`; celeiro: `rescue_prisoner` grava
`elara_mocas_salvas`. **Fatos (contrato com Graciero):** 1º encontro com o bardo (`elara_t1_gentil`,
`elara_t1_ameaca`, `elara_t1_ignorou`, mais `elara_t1_feito`; gentil grava também `elara_bardo_gentil` e
ameaça `elara_bardo_maltratado`); confronto (`elara_bardo_morto` + `elara_leonel_cauteloso`,
`elara_bardo_interrogado` + `elara_vila_abalada` ou `elara_bardo_poupado`, sempre com
`elara_bardo_decidido`); ações finais do poupado (`elara_bardo_gentil` ou `elara_bardo_maltratado`, com
`elara_bardo_final`). Leitura em Graciero: ajuda = poupado + gentil sem maltratado; trai = maltratado;
nenhum dos dois = hesita. As "ações no mundo" do bardo são escolhas de conversa (não uma cena física).
**Descoberta das entradas (2026-10-27):** o Ramo A não abre mais a casa só por `elara_ramo_a`. Na taverna do Riacho o grupo
junta **duas pistas** em qualquer ordem — a mesa de amigos (`elara_riacho_mesa`, fato `elara_pista_tome_bolsa`: o Tomé anda
com a bolsa cheia) e a garçonete (`elara_riacho_rua`, fato `elara_pista_tome_rua`: luz de madrugada na casa do fim da rua) —
e o barman (`elara_riacho_endereco`, `fato` + `tambem_fato`, uso único) dá o endereço e grava `elara_casa_tome_descoberta`,
que é o requisito de `elara_riacho_casa`. O celeiro exige `elara_bardo_decidido` **e** `elara_celeiro_descoberto` (a rumor
da servente `elara_riacho_serva`, depois de expor o bardo). Os dois destinos têm `so_na_cidade` (sem marcador no mapa-múndi)
e a entrada é um **ponto de masmorra na ilustração da Vila do Riacho** (`elara_casa` em x 80,5/y 48 e `elara_celeiro` em
x 14/y 60, tipo `dungeon` com `aventura`): o servidor só os envia quando o destino está visível, então somem até a
descoberta e depois de concluídos. A posição dos pontos e dos destinos é do autor (o gerador a preserva).
**Ordem causal da taverna (2026-10-27):** 1) o barman recebe o grupo (`elara_riacho_barman`, uso único, grava
`elara_riacho_sondou`) e aponta a mesa dos fundos, a garçonete e o bardo; 2) só depois disso aparecem as duas pistas (uso único
cada) e o tratamento do bardo (`elara_t1_*`); 3) o endereço do barman (`elara_riacho_endereco`) abre a casa; 4) depois da casa
(`elara_bardo_exposto`) o barman liga a carta ao bardo (`elara_riacho_dica_bardo`, uso único) e o confronto fica disponível;
5) decidido o confronto (`elara_bardo_decidido`) a garçonete dá a pista do celeiro (`elara_riacho_serva`); 6) moças salvas →
`elara_riacho_rumo_graciero`. Regra: toda conversa que grava fato de história é de uso único ou se esconde por `sem_fato`
(`test_toda_conversa_de_progresso_some_depois_de_usada`). A garçonete ganha uma fala padrão (`FALA_PADRAO`) quando o slot
estava sem `dialog`.
**A casa do Tomé (2026-10-29):** `masmorra_casa()` (`tools/elara_riacho_mapas.py`) foi refeita: sala da frente, quarto e **porão escondido**
atrás da `estante_livros` `casa_estante` (duas passagens `mechanism` em `(22,6)`/`(22,7)`; a estante **não** leva `key_objective`, senão
acioná-la já cumpriria o `open_key_chest`; ela é clicável porque `_decor_e_mecanismo` marca `interactive` em todo objeto que ainda desliga armadilha, abre passagem ou cumpre condição de porta — antes só o objeto-chave era clicável e a estante não podia ser acionada; teste `tools/test_mecanismo_clicavel.py`). O porão tem Tomé (`bandido` com `boss`/`target`, objetivo secundário `kill_target`), um `ogro_clava`,
bandidos e o baú-chave com a carta; 12 monstros, ND 3,0/4,0/6,0 (0,38/0,50/0,75 do poder 8), 6 armadilhas e cenário de casa. Uma fala no quarto
aponta a estante. O gerador ganhou `--ignorar-editados`: grava os mapas não editados e mantém os que o autor mexeu à mão (hoje o celeiro).
Testes: `python -X utf8 tools/test_conversa_fatos.py`, `test_elara_riacho_mapas.py`,
`test_elara_riacho_dados.py`, `test_elara_riacho_fluxo.py` e `node tools/test_conversa_fatos_editor.js`.

### O Resgate de Elara — Parte 1 e peças de motor (2026-10-21)

Campanha longa (spec `docs/superpowers/specs/2026-10-21-campanha-resgate-de-elara-design.md`; plano
`docs/superpowers/plans/2026-10-21-campanha-elara-parte1-motor.md`). Esta etapa entrega três peças de
motor e a **Parte 1** (Alva e Luz); Riacho, Adhadal/Corvin, Graciero e a rota das montanhas vêm em planos
próprios. **Peças de motor:** (1) requisito **`heroi_no_grupo`** (id de classe; `mage`=Pedro, `bard`=Henrique)
em `_clean_requirement`/`_avaliar_requisito` — a chave só entra no dicionário quando preenchida, para os
requisitos já gravados ficarem idênticos; vale em conversas de cena, destinos, slides, portas e **falas de
masmorra** (`falas[].requisito`, `_fala_elegivel`); os editores de mapa-múndi, cena e slide têm o seletor e o
editor de masmorras preserva o campo da fala (sem UI de edição dele ainda). (2) **Relógio de rodadas:**
campo da masmorra `relogio {id, limite, fato_ao_passar, avisos:[{em,texto}]}`; `GameRoom.relogios` (jogo
salvo, `CAMPOS_DO_PONTO`) soma as rodadas entre masmorras que usam o mesmo `id`; `_relogio_tick` roda em
`_virada_de_rodada`, narra cada aviso ao cruzá-lo (`T("narracao.autoral")`) e grava `fato_ao_passar` ao
ultrapassar o limite; passagem secreta aceita `relogio_desconto` (uma vez, ao abrir, `_passagem_aberta`).
Painel "relógio da campanha" no editor. (3) **Fuga do chefe:** monstro colocado com
`fuga_chefe {fato, texto}` foge no golpe que o mataria (`_monster_dies_impl`): vence o combate (XP e
objetivo contam) mas sem cadáver, loot ou ouro, grava o fato e fica com `fugiu`; funciona por qualquer
caminho de dano. **Parte 1 (`tools/gerar_campanha_elara.py`, idempotente, `--simular`):** cena
`templo_alva` do ponto `templo` de Alva e Luz (NPC Exequiel, arte provisória), destino `elara_parte1`
(`casa_secreta.json` → `fazenda.json`, emendados, oculto até o fato `elara_pediu`) e, **só nos dois mapas
do autor**, o campo `relogio` e o `fato` do objetivo principal (recusa reescrever arquivo com formatação
diferente da do editor). Fatos: `elara_pediu`, `elara_casa_vencida`, `elara_fazenda_vencida`, `elara_lento`
(relógio passou de 60 rodadas; ausente = rápido), `elara_templo_pressionou`, `elara_ramo_a` (moças),
`elara_ramo_b` (Gilo, exclusivo). Os mapas ainda precisam dos ajustes do autor (armadilhas, corpo do bardo,
bandidos, bandido ferido): ver `docs/superpowers/specs/2026-10-21-elara-auditoria-prototipos.md`. Testes:
`python -X utf8 tools/test_requisito_heroi.py`, `test_relogio_campanha.py`, `test_fuga_chefe.py`,
`test_campanha_elara_parte1.py`, `test_elara_fluxo.py` e `node tools/test_requisito_heroi_editor.js`,
`test_relogio_editor.js`, `test_fuga_chefe_editor.js`.

### Marcador de entrada e a Maré do Charco em cadeia (2026-10-21)

Campo novo da masmorra, **`marcador_entrada`**: `"escada"` (padrão; ausente = escada) ou `"poste"` (poste de
madeira com pano vermelho, para pântano e mata onde escada não faz sentido). É só apresentação: a casa de
entrada, a saída por ela e `saida_permitida` não mudam. Validado em `validar_dungeon`, lido em
`load_authored_dungeon` (`GameRoom.marcador_entrada`), categoria `foto`, enviado no `game_state`. Editor: seletor
`m-marcador` ao lado de "saída pela escada" (`buildJSON` só grava quando é poste). Cliente: `_entradaEhPoste`,
`_desenharPoste2D`, `_montarPoste3D`, dica "Poste de Entrada" (com "Não há retorno por aqui" quando
`saida_permitida === false`). Testes: `python -X utf8 tools/test_marcador_entrada.py`,
`node tools/test_marcador_entrada_editor.js`, `node tools/test_marcador_entrada_cliente.js`.

As quatro aventuras dos Charcos viraram **uma só**, `charcos_mare` ("A Maré do Charco"): 5 etapas emendadas
(`encadear`), então nada se recupera entre elas e só se volta à vila no fim. Só a 1ª masmorra (Bordas) mantém a
saída pela escada; as outras quatro têm `saida_permitida: false`; as cinco usam poste. O destino tem
`ocultar_apos_concluir` (some do mapa-múndi ao terminar a cadeia), fome/sede 8 (soma dos antigos), renome +5 no
fim, e o aviso "os lugares se emendam" abre a 1ª etapa. O final de **fuga** não existe mais (a Aldeia bloqueia a
saída). A dica do Ferrão da Zumbra agora é pré-expedição (só pede o gancho). Gerador:
`tools/gerar_campanha_charcos.py --cadeia` NÃO regrava os mapas (o autor os edita à mão): só aplica poste/saída
nas masmorras já gravadas (`ajustar_arquivos_existentes`) e regrava destino, conversas e preços; preserva a
posição do destino no mapa-múndi.

**Migração do save** (`migrar_charcos_cadeia(doc)` em `server.py`, pura e idempotente; roda em
`ensure_campaign_schema`, em `carregar_ponto_no_jogo` e, na foto, em `_foto_aplicar_sala` via
`charcos_remapear_sala`): progresso por prefixo contínuo (bordas→palafitas→travessia→aldeia, a aldeia conta até
2 etapas), progresso de rota, diário, slides vistos (`aventura|encadeada|fim:<id>:<i>`) e a foto da masmorra
(reempacotada mantendo resumo e `gravado_em`). Etapas antigas: bordas 0, palafitas 1, travessia 2, aldeia 3–4.
Efeito aceito: quem já ganhou +1 de renome por etapa antiga ganha +5 de novo no fim. Testes:
`python -X utf8 tools/test_charcos_cadeia.py` e `python -X utf8 tools/test_charcos_migracao.py`. Plano:
`docs/superpowers/plans/2026-10-21-charcos-cadeia-sem-descanso.md`.

### Raízes do Brejo e a bruxa Zumbra (2026-10-20)

Loja e cena de conversa na Vila dos Charcos, geradas por `tools/gerar_zumbra_charcos.py`
(idempotente; `--simular` só relata; só toca na lista `mercador` da vila, no ponto e na cena
`raizes_do_brejo`, e numa cena já existente só reescreve as conversas `zumbra_*`). O ponto é do
tipo Mercador, na cabana isolada da borda oeste, e abre a cena **junto** da loja (primeira aba
"💬 Zumbra"). O estoque é grimórios, Ignus Fatus, Fata Morgana, poções mágicas e o estoque
rotativo de pergaminhos do mercador. Como cada loja só vende o que a **fonte do seu tipo**
contém e as poções moram no Templo, `POCOES_TAMBEM_NO_MERCADOR` as estende também na fonte do
Mercador (mesmos dicts, mesmo preço); isso só amplia o que PODE ser vendido, e o estoque das
outras cidades segue sendo a lista explícita de ids delas.

Campo novo do ponto: **`titulo_loja`** (texto autoral, até 60 caracteres), preservado pelo
carregador e pelo save do editor; `openShop` o usa no lugar do rótulo do tipo
(`textContent`, nunca HTML). Ainda não há campo para ele no formulário do editor de cidades:
edite pelo JSON ou pelo gerador. A Zumbra tem 7 conversas que reagem aos fatos da campanha dos
Charcos (apresentação, dica das crianças e do sino/corrente, dica do Ferrão com o gancho das
iscas de ilusão, reação ao Ferrão morto com `pocao_barreira_arcana` e renome +1, confiança,
luto quando as crianças morrem e rumor). Só conversas por enquanto: side quest com masmorra
própria exige mapa novo. **Arte provisória:** fundo e retrato são reaproveitados de
`assets/tavern/` até o autor subir a arte da Zumbra pelo editor (Cenas e NPCs). O modificador
de preço da vila (+50% após a morte das crianças) vale para esta loja também, e a fala de luto
já diz isso. Testes: `python -X utf8 tools/test_zumbra_charcos.py` e
`node tools/test_zumbra_titulo_cliente.js`.

### Bomba de Flash e reação de item (2026-10-19)

A Bomba de Flash é um consumível universal de 50 moedas no mercador, listado
em `city_shops.json`. O arremesso normal usa alvo único, alcance 5, linha de
visão e a jogada de ataque usual por DES. Um acerto marca somente o próximo
ataque do monstro: −2 no bônus e desvantagem; erro consome o item sem aplicar
efeito. O modificador é consumido na primeira tentativa de ataque.

Durante um ataque inimigo direcionado com d20 contra um herói, a janela
`smoke_reaction_prompt` também oferece Flash a quem tiver o item em alcance e
linha de visão. A escolha envia `item_id` junto do herói. A Flash faz sua
própria jogada antes do ataque pausado; se acertar, aplica −2 e desvantagem
somente àquele ataque, inclusive contra vantagem natural. O arremesso e a
reação consomem uma unidade sem gastar ação, bônus, fome ou sede. A reação usa
`assets/itens/bomba_flash.png`; os textos ficam em `src/lang/`. Testes:
`python -X utf8 tools/test_bomba_fumaca_reacao.py`,
`node tools/test_bomba_fumaca_reacao_cliente.js` e
`node tools/test_bomba_fumaca_reacao_ui.js`.

### Velocidade do turno dos inimigos (2026-10-20)

O painel ⚙️ → "⏱️ Velocidade do turno dos inimigos" escolhe o ritmo, que é um
campo da sala (`velocidade_inimigos`, `ritmo_auto_segundos`; salvo no jogo,
enviado no `game_state`/`city_state` junto de `ritmo_passo_permitido`). Níveis:
`atual` (padrão: nenhuma mensagem nova, nenhuma espera — byte-idêntico),
`lento` (~3 s), `muito_lento` (~6 s) e `passo` (espera o clique; **só no Solo**,
recusado por `handle_set_velocidade_inimigos` via `_jogo_salvo_solo`). Só o
anfitrião muda; no Solo é sempre o jogador. Constantes: `RITMO_NIVEIS`,
`RITMO_SEGUNDOS`, `RITMO_AUTO_OPCOES` (0/3/6/10 s do tempo automático do passo a
passo) e `RITMO_TETO_CLIQUE_S` (90 s: nenhuma espera por clique é eterna).

O servidor segura a fila: em `_activate_initiative_actor`, o `monster_step` roda
`_ritmo_antes` (anel e coletor), o turno, `_ritmo_depois` (faixa + espera) e só
então `_advance_initiative`; cada passo vai dentro de `_isolar`, então falha na
espera nunca congela a iniciativa. O coletor (`_ritmo_iniciar`/`_ritmo_registrar`/
`_ritmo_finalizar`) é alimentado por `_emitir_feedback_ataque` e só registra os
ataques do monstro que age; o dano da faixa é a **perda de PV do alvo** entre o
`start` do ataque e o seguinte (não vem no `attack_feedback`), o tipo é o
`impacto` do `start`, e "habilidade" é o `attack_name` (habilidade sem ataque
não gera faixa). Monstro dormente, que só andou, em Comando/Dominar Mente ou no
modo Manual do Mestre fica fora (`_ritmo_ativo_para`). Mensagens do servidor:
`turno_inimigo_agindo {monstro_id, proximos}`, `resumo_ataque_inimigo` e
`resumo_inimigo_fechado`; do cliente: `set_velocidade_inimigos {nivel,
auto_segundos}` e `continuar_turno_inimigo`. A espera termina por tempo, clique,
teto, queda do jogador (`handle_disconnect_em_jogo`), troca de nível ou fim de
jogo. O anel só apaga **depois** da faixa. `broadcast(personalize=...)` agora
aceita `None` para negar a mensagem a um destinatário.

Visibilidade (`_ritmo_visao_para`): o Mestre e quem vê o monstro recebem a faixa
completa; quem não o vê e é o alvo recebe uma faixa **genérica** ("Um inimigo
atacou X": sem nome do monstro, ataque nem tipo); os demais não recebem nada e
o anel não aponta o monstro. Cliente: `GS.turnoInimigo()`, `GS.velocidadeInimigos`,
`GS.setVelocidadeInimigos`, `GS.continuarTurnoInimigo` (limpa a faixa na hora);
`game.js` desenha a faixa fixa no alto (`_renderFaixaInimigo`, por DOM), o anel
vermelho no monstro agindo e tracejado nos próximos (`_anelInimigo2D`/
`_anelInimigo3D`; o 3D usa `toneMapped:false`, senão o ACES desbota o vermelho),
e Enter/Espaço/botão de confirmar do controle continuam o passo a passo. Um
`GS.on` por evento. Testes: `python -X utf8 tools/test_velocidade_inimigos.py`,
`python -X utf8 tools/test_velocidade_inimigos_fila.py`,
`node tools/test_turno_inimigo_cliente.js` e `node tools/test_turno_inimigo_ui.js`.
Spec/plano em `docs/superpowers/{specs,plans}/2026-10-20-velocidade-turno-inimigos*`.

### Iscas de ilusão: Ignus Fatus e Fata Morgana (2026-10-18)

Os consumíveis de ação bônus ficam no catálogo `SHOP_MERCHANT` e nas listas de
mercadores de `city_shops.json`: Ignus Fatus (45 moedas, 2 rodadas, imagem
fantasmagórica imóvel) e Fata Morgana (120 moedas, 4 rodadas, imagem realista).
Cada herói mantém no máximo uma ilusão. O servidor valida posição livre e
visível a até 6 casas antes de consumir o item e a ação; a Fata Morgana aceita
uma ordem de até 6 passos por rodada do dono antes de ele se mover ou agir, ou
uma ordem nula para permanecer parada. O caminho é recalculado no servidor e
não reduz `moves_left` do herói.

`GameRoom.illusions` é estado temporário da sala e vai para `game_state`, nunca
para saves de campanha. Monstros automáticos na mesma sala que percebem a isca
passam a persegui-la; a última posição conhecida dura até 3 rodadas e é limpa
quando a isca expira ou é atacada. Monstros em controle manual mantêm os
comandos do Mestre. O primeiro ataque direto em alcance dissipa a ilusão antes
do dano e encerra o turno daquele monstro. A apresentação usa
`assets/itens/ignus_fatus.png` e `assets/itens/fata_morgana.png`, com opacidade
reduzida para o Ignus Fatus em 2D/3D. Regressões:
`python -X utf8 tools/test_ignus_fatus.py`,
`node tools/test_ignus_fatus_cliente.js`, `python -X utf8
tools/test_vocabulario.py` e `python -X utf8 tools/test_export_catalog.py`.

### Aviso de Atordoamento por crítico de Bordão (2026-10-18)

`_resolver_critico_bordao` mantém o efeito de atordoamento no alvo quando o 20
natural falha em Fortitude. Só envia `_enviar_resultado_atordoamento` se o alvo
afetado for herói; monstros não abrem popup e o atacante não recebe o aviso. A
janela existente mostra `atordoado.png`, a perda da próxima rodada e as ações
bloqueadas. Resistência em Fortitude não abre o aviso.

### Aviso de Presença Aterradora (2026-10-18)

Quando `_ciclope_presenca_aterradora` faz um herói falhar em Vontade, envia um
`trap_result` privado `tipo: "presenca_aterradora"`, com a arte reutilizada
`assets/armadilhas/medo.png`. O cliente mostra título, descrição, penalidade de
−1 nos ataques e duração da primeira rodada em caixa própria, com PT/EN. A
resistência não abre a janela; a regra e o prazo do modificador não mudam.

### Golpe Esmagador do Ciclope atordoa (2026-10-18)

Quando a Clava Gigante acerta e o herói falha em Fortitude, `_ciclope_golpe_esmagador`
marca `perde_turno` e usa `_enviar_resultado_atordoamento`, o mesmo aviso com
`atordoado.png` da condição Atordoado. O herói não se move, ataca nem usa
habilidades durante a próxima rodada; o estado é consumido pelo fluxo normal de
encerramento do turno. Sucesso em Fortitude não aplica a condição. A metadata e a
descrição de `golpe_esmagador` também declaram `perde_turno` por uma rodada.

### Janela ilustrada de Medo (2026-10-18)

O resultado da magia Medo continua usando `mental_control_result` e a janela
compartilhada de controle mental/armadilhas. `_enviar_resultado_controle_mental`
inclui `imagem: "medo.png"` somente para Medo; o cliente já prioriza a imagem
enviada no payload. `assets/armadilhas/medo.png` ilustra heróis fugindo da sombra
gigante feita por um monstrinho junto à tocha. Descrição, instruções de fuga,
penalidade de −1 no ataque e duração permanecem os valores fornecidos pelo
executor da magia; nenhuma regra foi alterada.

### Aviso de Amaldiçoar do xamã (2026-10-18)

`_xama_amaldicoar` envia `trap_result` privado a cada herói atingido, com
`tipo_id: "amaldicoar_xama"` e a arte existente `amaldicoado.png`. O payload
traduzível inclui título, origem, −1 em ataque/dano/CA/resistências e duração
de `mods_magia.rodadas` após a aplicação (preserva uma duração anterior maior).
Explica o término automático; não usa o fluxo das maldições persistentes.
O popup existente consome título/descrição/efeitos e `imagem` diretamente, sem
novo ramo de interface. Testes: `tools/test_amaldicoar_xama_aviso.py`,
`tools/test_prisao_aviso_cliente.js` e `tools/test_xama_goblin.py`.

### Janela de Silêncio (2026-10-18)

`_avisar_silencio`, após o envio do estado, usa `_em_silencio` para detectar
entrada no efeito real (respeita `imune_silencio_ate`, bordas e áreas móveis).
Abre `trap_result` privado com `tipo/tipo_id: "silencio"`, `duracao` e a arte
`assets/armadilhas/silencio.png`. Texto PT/EN explica o bloqueio de magias,
suspensão dos bônus da Canção Heroica e término ao sair da área. Sobreposições
mostram a maior duração restante das áreas que contêm o herói; é preciso sair
de todas. Uma janela por entrada no efeito, sem repetição nos ticks ou ao entrar
em outra zona sobreposta. Se a imunidade expirar ainda dentro, o aviso dispara.
`_silencio_avisados` é efêmero. Regressões: `tools/test_silencio_aviso.py`,
`tools/test_prisao_aviso_cliente.js` e `tools/test_xama_goblin.py`.

**Área visível para qualquer lançador (2026-12-27):** herói e inimigo criam a zona por `_criar_zona_silencio`, que manda a mesma animação (`spell_animation` `silencio`); o caminho do Xamã também publica o estado na hora e, se nenhum herói o vê, o feixe nasce no centro da área. Além da animação, `zonas_especiais` desenha véu azul **com borda** (`_bordasDaArea`, 2D e 3D), que sobrevive a recarregar a página. Testes: `tools/test_silencio_visivel.py` e `tools/test_silencio_borda.js`.

### Janela de Derrubado (2026-10-18)

O derrube abre `_enviar_resultado_derrubado` no momento do golpe, apenas para
heróis vivos. Reutiliza `trap_result` com `tipo/tipo_id: "derrubado"`, `fonte`,
`turno_efeito: "atual" | "proximo"` e `assets/armadilhas/derrubado.png`. A mordida
de lobo informa perda do movimento atual; Caudada Derrubadora e Cauda Varredora
informam a perda do próximo movimento. O consumo de `derrubado_sem_movimento`
no início do turno continua igual e não abre outra janela. Resistência ou erro
no ataque não dispara aviso. Texto PT/EN preserva as ações disponíveis e
explica quando o movimento retorna. Regressões: `tools/test_prisao_aviso.py`,
`tools/test_prisao_aviso_cliente.js` e `tools/test_tirano.py`.

### Janela de Agarrado (2026-10-18)

`_avisar_agarrados`, após o envio do estado, abre um `trap_result` privado com
`tipo/tipo_id: "agarrado"`, `captor`, `escape_dc`, `escape_saves` e a arte
`assets/armadilhas/agarrado.png`. Detecta `preso` + captor vivo em qualquer origem
(mordida, constrição, garras, tentáculos, salto e onda); não substitui os avisos
de engolido, rede ou teia. Uma janela por par herói/captor enquanto persistir;
ao sair do estado ou trocar o captor, o aviso pode disparar novamente.
`_dados_escape_agarrar` é compartilhado pelo teste real e pela janela, preservando
a seleção da habilidade e os saves existentes. Texto PT/EN: movimento impedido,
−2 nos ataques, fuga automática no início do turno e duração até escapar ou o
captor ser derrotado. Metadados dos avisos são efêmeros e não entram nos saves.
Regressões: `tools/test_prisao_aviso.py`, `tools/test_prisao_aviso_cliente.js` e
`tools/test_agarrao.py`.

### Avisos de prisão por teia, cola e piche (2026-10-18)

Reutilizam a fila/janela de armadilhas com `trap_result`, `tipo: "prisao"`,
`prisao_id: "teia" | "cola" | "piche"` e a arte compartilhada
`assets/armadilhas/preso.png`. O cliente traduz título, descrição e duração pela
causa; a rede mantém sua janela/arte existente. A teia avisa somente na falha do
save de `disparo_teia` (perde o próximo turno). `_avisar_prisoes_aderentes`, após
o envio do estado, detecta entrada em `cola_sem_movimento` ou piche real (respeita
voo/ponte) e não repete nos ticks. Cola exibe `mov_reduzido_rodadas`; piche explica
o limite de uma casa por turno, preservando ações. Não cria novas aplicações de
cola em heróis nem altera as regras de controle. Testes:
`tools/test_prisao_aviso.py` e `tools/test_prisao_aviso_cliente.js`.

### Lâmpada da Vigília Arcana (2026-10-18)

Consumível universal de ação bônus, vendido por 60 moedas nos mercadores. Dura
10 rodadas e revela ao grupo monstros `invisivel_sombras` em raio Chebyshev 3
móvel ao redor de qualquer herói vivo dentro da masmorra. A revelação é um
metadado derivado no `game_state`: não remove o estado de ocultação nem grava
exploração. Ao sair do raio ou expirar, o monstro volta a ficar oculto; cliente
2D/3D, realces de ataque e validação autoritativa do ataque usam essa mesma
revelação. Ícone: `assets/itens/lampada_vigilia_arcana.png`; item nos estoques de
mercador em `city_shops.json`. Regressões: `python -X utf8
tools/test_lampada_vigilia_arcana.py` e `node
tools/test_lampada_vigilia_arcana_cliente.js`.

### Círios de Alva (2026-12-08)

Equipamentos utilizáveis por todos os heróis, vendidos na aba Equipamentos do
Templo de Alva e Luz. `cirio_alva` custa 650 moedas, ocupa a mão do escudo,
concede +1 visão e revela continuamente ao grupo criaturas `invisivel_sombras`
em raio Chebyshev 3; `cirio_maior_alva` custa 1200, concede +2 visão e usa
raio 4. Ambas as auras são centradas no portador, exigem linha de visão e não encerram a
ocultação; a revelação é derivada pelo mesmo metadado da Lâmpada da Vigília
Arcana. Ícones: `assets/itens/cirio_alva.png` e
`assets/itens/cirio_maior_alva.png`.

### Cálice de Éter (2026-10-18)

Consumível de ação bônus, exclusivo de Mago e Clérigo, vendido por 220 moedas
nos mercadores. Recupera exatamente um slot de 1º círculo em recarga; não
aumenta o máximo e recusa sem consumir item ou ação quando não há slot gasto.
O servidor valida classe e recarga antes do uso e restaura o cooldown mais
longo, preservando a próxima recarga natural. Ícone transparente:
`assets/itens/calice_eter.png`. Regressão:
`python -X utf8 tools/test_calice_eter.py`.

### Condição que tira todas as ações = vez perdida (2026-12-24)

Petrificado, dormindo, paralisado (depois do teste), atordoado/preso em rede (`perde_turno`), congelado pelo Chamado do Inverno, preso sob o portão e preso no rodamoinho profundo **não abrem vez**: `_motivo_vez_perdida` marca `p["_vez_perdida"]`, narra o motivo e `_passar_vez_perdida` encerra a vez pelo `handle_end_turn` normal (os efeitos de fim de turno rodam, e os servos e reféns do herói continuam agindo). Controle parcial (derrubado, agarrado, engolido, medo, lentidão, redemoinho raso) não pula. **"N rodadas" = N vezes perdidas** em petrificação, sono e paralisia: a leitura é feita antes do tique que consome a duração, e `_processar_paralisacao_turno` devolve True também na falha que esgota o máximo (passar no teste liberta e a criatura age). Se todos os heróis presentes forem estátuas permanentes, a vez não passa sozinha (evita laço). Monstro petrificado passa pelo prólogo (antes a petrificação temporária nunca acabava); servo petrificado ou paralisado sai da fila (`_tique_incapacidade_servo`); o sono do servo segue a regra antiga (se acaba na abertura da janela, ele age). **Condição nova que tire todas as ações: uma linha em `_motivo_vez_perdida` e a chave `narracao.vez_perdida.<id>`.** Teste: `python -X utf8 tools/test_condicoes_perdem_vez.py`.

### Janela de condição é de quem sofre; o Mestre recebe cartões (2026-12-24)

A janela de condição (queda e Metamorfose chegam por broadcast) só abre quando o alvo é um herói desta conexão (`GS.ehMeuHeroi`); quem lança Metamorfose em outra criatura vê só um toast. O **Mestre** recebe, para qualquer monstro acordado (`initiative_engaged`), um cartão que some sozinho (`_avisoMestre`, `#avisos-mestre`) a cada condição nova (`GS.novasCondicoesMonstros`, sobre o registro `GS.condicoesDe`; o 1º estado só registra), mais queda e Metamorfose. **Condição nova entra no registro e o aviso vem junto.** Teste: `node tools/test_janelas_de_condicao_cliente.js`.

### Cercas não tapam a visão (2026-12-24)

`cerca_reta`, `cerca_curva` e `porteira_fechada` são objetos **baixos** (sem `alto`): barram o passo, mas não a visão nem o tiro; quem ataca através delas enfrenta a meia cobertura (+2 CA), e passar voando por cima pede 1 quadrado de altura. Teste: `python -X utf8 tools/test_cercas_visao.py`.

### Lição da hostilidade: foco e vida (2026-12-24)

Na sala 46 do Campo, o rato e o escorpião (`autonomous_hostility`) atacam só um ao outro e não comparam com os heróis; quem for atacado por um herói (ou servo) deixa a luta e volta a agir normalmente, o outro continua. Cada colocação de monstro aceita `hp` (vida própria no mapa, preservada pelo editor): rato 12 e escorpião 8, para o rato sobreviver aos primeiros golpes e a Granada Superior poder terminar os dois. Teste: `python -X utf8 tools/test_hostilidade_foco.py`.
### Esplendor Celestial (2026-12-24)

Especialização da Guilda `paladino_esplendor` (Paladino, 300 moedas, requer Guerreiro da Luz III). Passiva: acende quando o Guerreiro da Luz está ativo com os **quatro atributos**; o nível é o menor dos quatro (tudo em +1 = tênue, tudo em +2 = pleno), em `_esplendor_nivel`. Sem custo extra. (1) **Ofuscamento:** inimigo encostado (8 casas, qualquer casa do corpo) perde 1 ou 2 no acerto (`_esplendor_atk_pen`, nos dois caminhos de ataque de monstro). (2) **Revelação:** criaturas ocultas a até `ESPLENDOR_RAIO`=3 casas, com linha de visão, ficam visíveis e alvejáveis sem perder a ocultação (`_esplendor_revela`, pelo mesmo metadado da Lâmpada). O `game_state` manda `esplendor_celestial` (0/1/2) por herói; o halo dourado é `_sincronizarEsplendor3D`/`_desenharEsplendorPeao2D` em `game.js` (sem PointLight). Teste: `python -X utf8 tools/test_esplendor_celestial.py`.

### Aviso com resposta não pode travar o comando que o abriu (2026-12-24)

O laço da conexão processa uma mensagem por vez: um comando que abre um aviso e espera a resposta (chamas na virada de rodada, Sorte, Guarda Reflexa, Juramento, Intercessão, Veredito) travava até o prazo, porque a resposta ficava na fila (Solo, ou quem encerrou o turno é quem responde). `_run_smoke_capable_command` roda o comando e, se um aviso abre (`_pergunta_aberta`), o deixa em segundo plano e volta a ler; só respostas passam enquanto isso. **Comando novo que possa abrir aviso: despache por ele. Aviso novo: inclua em `_pergunta_aberta` e a resposta na lista liberada do handler.** Teste: `python -X utf8 tools/test_aviso_nao_trava.py`.
### Juízo Solar (2026-12-24)

Especialização da Guilda `paladino_juizo_solar` (Paladino, 300 moedas, requer Guerreiro da Luz II **e** Ataque Sagrado II, pelo campo novo `requer_tambem`). Com Guerreiro da Luz e Golpe Sagrado ativos, o acerto corpo a corpo explode em luz e fere os outros inimigos encostados no alvo: 1d8 ou 2d8 sagrado (menor entre os bônus de acerto e de dano), uma vez por rodada; sem vizinho a explosão fica guardada (`_juizo_solar`, reaproveita a animação `solar_flare`). Teste: `python -X utf8 tools/test_juizo_solar.py`.

### Sangue Frio passivo (2026-12-24)

`tecnica_sangue_frio` exige `tecnica_mira_perfeita` e é automática (equipada no 4º slot, sem botão): o primeiro ataque com arma do herói que errar é rolado de novo, custa 2🍖/2💧 nesse momento e entra em recarga por 8 rodadas; sem recursos não dispara. O dado que errou aparece como descartado. Ganchos (`_sangue_frio`): ataque principal, mão secundária, Disparo Duplo, besta repetidora, arremesso de arma, Ataque Giratório e a lança da Descarga em Linha; reações fora do turno e consumíveis arremessados ficam de fora. **Ataque novo com arma: chame `_sangue_frio` logo após rolar.** Teste: `python -X utf8 tools/test_sangue_frio.py`.

### Balada dos Heróis (2026-12-25)

Especialização da Guilda `bardo_balada_herois` (Bardo, 300 moedas, requer Canção Heroica Suprema). Com a canção ativa e os **cinco** modificadores (acerto, dano, CA, movimento, resistência), cada herói no raio, o bardo inclusive, recupera 1 PV no começo do próprio turno (2 com os cinco em +2) e fica imune a medo (magia Medo, instrumentos do bardo inimigo, Presença Aterradora; o medo que já tinha sai no começo do turno). Silêncio suspende. Regra em `_balada_nivel`/`_imune_a_medo`/`_processar_balada_inicio_turno`. **Fonte nova de medo sobre herói: consulte `_imune_a_medo`.** Teste: `python -X utf8 tools/test_balada_dos_herois.py`.

### Provocação cantada: Verso Ferino, Desafino e Coro do Escárnio (2026-12-25)

Especializações da Guilda do Bardo que só valem com a Canção Heroica ativa: **Verso Ferino** (200, requer Provocação II): o provocado sofre 1d6 sônico a cada ataque que faz (`_verso_ferino`, nos dois caminhos de ataque); **Desafino** (350, requer Provocação III): o provocado perde habilidades não passivas e magias (`_sem_poderes` no turno da IA, recusa no controle manual); **Coro do Escárnio** (300, requer Provocação II): a Provocação alcança também os demais inimigos a 3 casas, que testam Vontade (CD 8 + mod DES), recarga 8 (`_coro_do_escarnio`). As três se somam. **Ataque de monstro novo: chame `_verso_ferino`.** Item de outra linha como requisito leva `requer_outra_linha`. Teste: `python -X utf8 tools/test_provocacao_cantada.py`.

### Graça Transbordante (2026-12-25)

Especialização da Guilda `clerigo_graca_transbordante` (Clérigo, 250 moedas, requer Cura III). O que a Cura ou a Cura em Massa passaria da vida máxima vira escudo (`_conceder_graca`): teto de metade da vida máxima do protegido, não acumula (fica o maior), dura até o começo do 2º turno seguinte dele (`GRACA_TURNOS`, `_tique_graca`), some ao morrer, sair pela escada, voltar à cidade ou emendar etapa. **O escudo é o ÚLTIMO passo antes de tirar PV de herói: toda linha que subtrai `hp` chama `dano = self._absorver_graca(alvo, dano)` antes, ou leva o comentário `# sem graça: <motivo>`** (o teste varre o código por AST e cobra). Cliente: `graca_escudo` do `game_state` desenha a bolha em 2D/3D, a faixa na barra de vida (`renderHeroVitals`), o status e a prévia na mira (`GS.previsaoGraca`, espelho sem a maldição Tocado pela Morte); o evento `spell_animation` `graca` (`hit`/`break`) só pisca a bolha e sobe o "-N". Testes: `python -X utf8 tools/test_graca_transbordante.py` e `node tools/test_graca_cliente.js`.

### Beijo da Víbora (2026-12-25)

Especialização da Guilda `ladino_beijo_vibora` (Ladino, 300 moedas, requer Veneno Rápido III). Passiva: quando o ataque principal sai como Ataque Furtivo (`dano_furtivo`) e a arma ou munição está envenenada, `_aplicar_veneno(..., desvantagem=True)` faz o alvo testar com o pior de dois dados. Veneno que só testa por rodada (Agonia Sufocante) leva a desvantagem apenas no primeiro teste (`desvantagem_primeiro` no efeito). Furtivo reativo, mão secundária, Disparo Duplo e Ataque Giratório não entram. **Novo caminho que some o furtivo E aplique veneno da arma: passe `desvantagem`.** Teste: `python -X utf8 tools/test_beijo_da_vibora.py`.

### Ímpeto do Carrasco (2026-12-27)

Especialização da Guilda `guerreiro_impeto_carrasco` (Guerreiro, 250 moedas, requer Golpe Devastador III). Passiva: se o golpe com o Golpe Devastador armado matar, a sobra (teto `IMPETO_TETO` = 15) fica em `impeto_dano` e entra no próximo ataque com arma que acertar, sem multiplicar; vale até o fim do próximo turno. **Todo ataque com arma que acerta chama `dano = await self._impeto_golpe(p, alvo, dano)` antes de tirar PV** (principal, secundária, Giratório, Disparo Duplo, besta repetidora, arremesso, reações, Sorte e a lança da Descarga em Linha; atacar aliado sob Comando não entra). Ataque com arma novo: chame também. Teste: `python -X utf8 tools/test_impeto_do_carrasco.py`.

### Sede de Batalha (2026-12-27)

Especializações do Guerreiro: `guerreiro_sede_batalha` (200, sem requisito; +1 de dano por morte, até +3, 10 rodadas) e `guerreiro_sede_batalha_2` (250, requer a I; até +5, 15 rodadas). **Um relógio só:** cada morte soma 1 e renova o prazo do bônus inteiro; vencido, volta a zero (`_sede_bonus`). Só conta morte definitiva feita pelo próprio guerreiro (`_sede_contar_morte`, depois de troll/vampiro/Último Suspiro), nunca boneco de treino nem `ANIMAIS_PACIFICOS`; dano por tempo (sangramento, veneno) não tem autor e não conta. O bônus entra em `_impeto_golpe` (o funil de todo acerto com arma), sem multiplicar por crítico ou Golpe. Some ao morrer, sair pela escada, voltar à cidade ou emendar etapa. Teste: `python -X utf8 tools/test_sede_de_batalha.py`.

### Calor da Batalha (2026-12-27)

Especializações do Guerreiro: `guerreiro_calor_batalha` (300, requer Combinar Duas) e `_2` (250, requer a I). Usar uma habilidade dá um ponto que desconta 1 rodada de outra recarga (nunca a própria). I: um ponto por turno, gatilho e alvo só nas habilidades armadas (Mira, Golpe, Fúria; alvo Fúria/Golpe). II: um ponto por habilidade, com as técnicas da Guilda não automáticas como gatilho e alvo. Uma recarga só: desconta na hora; duas ou mais: `calor_opcoes` no `game_state` e faixa `#calor-escolha` (mensagem `calor_escolher`); no fim do turno o que sobrou vai na maior (`_calor_resolver(final=True)`). **Toda recarga de habilidade do guerreiro que começar chama `_calor_usou(p, [id])`** (técnica armada conta quando o efeito é aplicado). Teste: `python -X utf8 tools/test_calor_da_batalha.py`.

### Triunfo (2026-12-27)

Especialização do Guerreiro `guerreiro_triunfo` (250, sem requisito). Cada morte definitiva feita por ele (`_autor_da_morte`, a mesma regra da Sede de Batalha) dá um ponto de recarga, até `TRIUNFO_POR_TURNO` = 3, na fila do Calor da Batalha (`calor_pontos`, marca `PONTO_TRIUNFO`): desconta Fúria, Golpe ou técnica não automática, inclusive a usada no golpe. Sem destino, o ponto espera até o fim do turno (técnicas entram em recarga depois) e então se perde; fora da própria vez, vai direto para a maior recarga. Teste: `python -X utf8 tools/test_triunfo.py`.

### Segundo Fôlego e Espírito da Alcateia (2026-12-27)

Passivas da Guilda para todas as classes. `segundo_folego` (250): +`FOLEGO_GANHO` = 3 de fome e sede a cada inimigo eliminado pelo herói (servo e armadilha contam como do dono; dano por tempo não). `espirito_alcateia` (300): +`ALCATEIA_GANHO` = 1 quando um **aliado** a até `ALCATEIA_RAIO` = 3 casas elimina (nunca pela própria morte). Mesma regra de crédito da Sede de Batalha (`_autor_da_morte`), uma vez por monstro, sem passar do máximo. **Evoluções** (substituem o ganho, não somam): `segundo_folego_2` (300, requer a I) dá 5; `espirito_alfa` (250, requer a Alcateia) dá 2 com raio `ALFA_RAIO` = 5 e **lidera**: quando o dono elimina, aliados a até 5 casas recebem 1 mesmo sem comprar nada (fica o maior, nunca os dois). A Alcateia custa 150. O evento `spell_animation` `folego` mostra o ganho. Teste: `python -X utf8 tools/test_segundo_folego.py`.

### Ladino: Presa Marcada, Armador Ágil e Golpe e Sumiço (2026-12-27)

`ladino_presa_marcada` (250): monstro atingido (vida ou condição mudou) por armadilha do ladino fica marcado até `PRESA_RODADAS` rodadas além da atual; o próximo ataque principal que o acertar é Furtivo de qualquer lado (`_presa_marcada_por`, `_marcar_presas` em volta de `_disparar_armadilha`). Efeitos que só agem depois (zona de gás) não marcam. `ladino_armador` (200): armadilha a até 3 casas com linha de visão, nunca sobre criatura. `ladino_armador_2` (300): +2 na CD das armadilhas que ele coloca (gravada em `arm["dificuldade"]`, lida por `_trap_cd`; o veneno da armadilha mantém a CD própria). `ladino_golpe_sumico` (250, req Esconder II): furtivo que mata esconde de novo, 1x por turno, sem bonecos. `ladino_embusteiro` (300, req Veneno Rápido II): 1 armadilha na ação bônus (`modo: "bonus"`) ou 2 na ação normal (a 2ª sem gastar ação), no máximo 2 por turno e **sem fome/sede**, só moedas. Teste: `python -X utf8 tools/test_ladino_presa.py`.

### Mago: Legião, Domínio, Pacto e Comandante (2026-12-27)

Especializações do Mago para os mortos-vivos: `mago_legiao_1/2` (200/300, req Reviver III): +2 slots cada. `mago_dominio_1/2` (200/250, req Senhor da Morte): +10/+20% na chance e, no II, −10 de risco hostil (`_chance_senhor_da_morte`). `mago_pacto_1/2` (200/300, req Reviver II): −2/−3 na manutenção **total**, só de mortos-vivos, nunca abaixo de 1 por rodada. **Comandante dos Mortos** é ativado (botão do mago, ação bônus, mensagem `comandante_mortos`): aura que anda com o mago (`COMANDANTE_NIVEIS`): I (200, sem requisito) +2 acerto, raio 3, 5 rodadas, 4🍖/4💧; II (250, req I e Reviver II) +3 e +2 CA, raio 4, 6 rodadas, 6/6; III (300, req II) +4, +2 CA e +2 dano, raio 5, 7 rodadas, 8/8. Vale se o servo está no raio na hora do ataque; acaba se o mago morre ou sai; o `game_state` leva `comando_mortos` e `animados[].comando`. Nada vale para elementais. **Monstros:** nenhum nativo nasce com a habilidade; o autor marca no Editor de criaturas `comandante_dos_mortos`, `_2` ou `_3` (biblioteca `_base_ability_library`), com usos por dia e recarga (`COMANDANTE_HABILIDADES`). A aura vale para monstros mortos-vivos e servos que ele dominou; qualquer IA usa no começo do turno quando há um no raio, e o Mestre Manual ativa na barra (`_comandar_mortos_monstro`). **Caminho novo de ataque de ou contra servo: some `_comandante_bonus`/`_comandante_dano`/`_comandante_ca`.** Teste: `python -X utf8 tools/test_legiao_mago.py`.

### Resistência Absoluta e Espírito Indomável são reações (2026-12-28)

**Resistência Absoluta** (220, recarga 6, automática): perguntada ANTES de cada teste de resistência do herói; aceitar paga 4/4 e dá +4 em todos os testes por 2 rodadas. **Espírito Indomável** (280, recarga 8, exige a Resistência) segue manual e é oferecido quando o atordoamento/rede fosse tirar a vez (`_start_initiative_player_turn`). **Teste de resistência novo: use `_save_mostrado` ou `await _testar_save_reagindo`, nunca `_testar_save` direto.** Todo comando do `handler` roda por `_rodar_ate_pergunta`, para a conexão ler a resposta no meio dele: **comando novo, despache assim**. Teste: `tools/test_reacoes_de_resistencia.py`.

### Sorrateiro, Arremesso Rápido e Atirador Ambidestro são gerais (2026-12-28)

As três são passivas (`especializacao`, sem classe) na aba Gerais da Guilda. Sorrateiro custa 150 moedas. `disparo_duplo` mudou só o nome exibido para **Atirador Ambidestro** (o id e o "Disparo Duplo" das bestas repetidoras continuam). Sorrateiro deixou de ocupar espaço de técnica; saves antigos migram em `_sorrateiro_virou_passivo`.

### Cadeias de técnicas e aba Técnicas em árvore (2026-12-28)

Pressa → Investida e Passo Fantasma; Defesa Impecável → Contra-Ataque; Ataque Coordenado + Tática Defensiva → Oportunidade; Sorte → Instinto de Sobrevivência → Último Esforço; Resistência → Espírito; Brutalidade → Ataque Giratório; Fúria Berserker II + Ataque Giratório → Redemoinho da Morte; Brutalidade + Mira Perfeita + Sangue Frio + Pressão Constante → Golpe Decisivo (`requer_tambem` aceita lista; leia por `requisitos_guilda`); Canalização Perfeita → Magia Geminada → Magia Acelerada (exclusivas, `EXCLUSIVAS`); Mira Perfeita → Sangue Frio. Na coluna sem título `golpe_mira`, Sangue Frio fica abaixo de Mira Perfeita. Golpe Decisivo fica na terceira camada da coluna `golpe_tecnica` e recebe fios dos quatro requisitos. Ataque Giratório fica numa coluna adjacente, na segunda camada, ligado a Brutalidade. Redemoinho da Morte é nó da árvore do Guerreiro, na terceira camada do ramo de Fúria. O marcador externo de Ataque Giratório mostra o estado comprado na Guilda. Pré-requisitos de categorias diferentes usam o conjunto de técnicas e especializações tanto no cliente quanto no servidor. A aba Técnicas da Guilda é desenhada em colunas por tema (`TECNICAS`/`montarTecnicas` em `src/arvoreHabilidades.js`): **técnica com requisito precisa de coluna** (`tools/test_arvore_habilidades.py` cobra). Tática Defensiva está numa coluna adjacente a Aliados para mostrar claramente o segundo requisito de Oportunidade. Passo Fantasma fica numa coluna adjacente à de Movimento, na mesma segunda camada de Investida Heroica; ambos são ramos irmãos ligados a Pressa.

**Gritos da Guilda:** `Grito de Guerra` (+2 movimento, +1 iniciativa; 200 PO, custo 2/2, recarga 4), `Grito de Vanguarda` (+2 acerto; 300 PO, custo 3/3, recarga 5), `Grito de Fúria` (+2 dano; 300 PO, custo 3/3, recarga 5) e `Grito do Comandante` (+1 movimento, +2 iniciativa, +2 acerto e dano; 700 PO, custo 5/5, recarga 8). Comandante requer os três gritos anteriores via `requer` + `requer_tambem`. Na aba Técnicas, Guerra e Comandante estão na mesma coluna e Vanguarda/Fúria em colunas paralelas; os fios da árvore ligam os três requisitos ao Comandante. Cada técnica prepara bônus para o próximo ataque básico de cada herói vivo; Vanguarda/Fúria/Comandante cobrem corpo a corpo, à distância e desarmado, consomem na primeira rolagem válida mesmo se errar, e tentativas inválidas não consomem. Sorte/Sangue Frio preserva o bônus na mesma ação. Comandante tem campos próprios de movimento/iniciativa, então esses bônus somam aos do Grito de Guerra; os bônus de +2 acerto/dano compartilham os campos de Vanguarda/Fúria e não se acumulam entre gritos. Reativar um grito substitui ou renova o valor pendente. Todos os gritos pulam heróis mortos ou com Alma Quebrada. Testes em `tools/test_tecnicas_espec.py` e `tools/test_arvore_habilidades.py`.

### Metamagia só combina com Tecelagem, já ao armar (2026-12-28)

Armar uma metamagia acima de `_teto_metamagia` é recusado em `_toggle_metamagia` (e no cliente, antes de acender o botão); antes o excesso ficava aceso e o `handle_magia` o descartava. Teste: `tools/test_metamagia_limite.py` e `tools/test_metamagia_limite_cliente.js`.

### Guerreiro: as melhorias são "II" (2026-12-28)

Os nomes exibidos de `guerreiro_mira_3`, `guerreiro_golpe_3` e `guerreiro_furia_3` são Mira Certeira II, Golpe Devastador II e Fúria Berserker II; **os ids continuam com `_3`** (saves e requisitos). Onde este arquivo diz Mira/Golpe/Fúria "III", é essa melhoria. O Golpe inicial é ×1,5 e o texto diz isso. **Recargas:** Golpe II = 7 rodadas (base 5); Fúria II com os 3 ataques = 15 (com 2 ataques, 10). Teste: `tools/test_guerreiro_nomes_ii.py`.

### Mago: Banquete de Ossos (2026-12-28)

`mago_banquete_ossos` (250, req Reviver II), ação bônus, mensagem `banquete_ossos {animado_id}`: um morto-vivo do mago vira pó e os PV atuais dele são repartidos entre os outros feridos, do que mais perdeu ao menos; o excedente se perde. Temporário (`erguido_rodadas`) entrega só metade. Elementais ficam fora; sem ferido recusa sem cobrar; não é morte (sem explosão, saque nem XP). `spell_animation` `banquete_ossos {origin, targets}` desenha o consumo, os fios de energia e a cura necromântica em 2D/3D. Testes: `tools/test_banquete_ossos.py` e `tools/test_banquete_cliente.js`.

### Mago: erguer esqueletos (2026-12-27)

Três magias (`ERGUER_ESQUELETOS`): `erguer_esqueletos` (1º: 2 entre humano e animal), `erguer_guerreiros_osseos` (2º: 2 entre besteiro e armadurado), `erguer_colosso_osseo` (3º: Grande Esqueleto Animal). Mensagem com `esqueletos:[tipos]`; preflight confere escolha e casas antes de cobrar. O servo usa a ficha do bestiário com `senhor_da_morte` (todos os ataques e habilidades), é `undead`, dura `erguido_rodadas` = 1d4+2 (`_tique_erguidos`, no início do turno do mago), **não ocupa slot nem paga manutenção**, um grupo temporário por vez, some ao voltar à cidade e não deixa cadáver. `tornar_permanente {animado_id}`: 20 de fome e 20 de sede, slots = ND (em qualquer nível do Reviver), passa a ser um morto-vivo comum do mago. **Contas de manutenção ignoram quem tem `erguido_rodadas`.** Testes: `tools/test_erguer_esqueletos.py` e `tools/test_erguer_esqueletos_cliente.js`.

### Clérigo: Aura Sagrada e Comunhão Elemental (2026-12-27)

`clerigo_aura_sagrada` (300, req Massa II) e `_2` (250): a Cura em Massa causa 1d8 (2d8) sagrado aos monstros mortos-vivos no raio e à vista, sem teste (`_aura_sagrada`; o dobro contra mortos-vivos vem de `_apply_damage_types`). `clerigo_comunhao_elemental` (300, req Segundo Elemental): a Cura em Massa cura os próprios elementais e, com dois, cada um volta a custar 1 (`_unidades_manutencao_animados(vivos, p)`). Teste: `python -X utf8 tools/test_aura_sagrada.py`.

### Paladino: Juramento, Devoção, Bravura e Luz Compartilhada (2026-12-27)

`paladino_juramento_vinganca` (300, req Defensor II): ataque que fere o protegido jura o monstro por `JURAMENTO_RODADAS`; o próximo acerto principal nele tem vantagem e +1d8 sagrado. `paladino_aura_devocao` (250, req Regen II): +1 CA e testes no raio da Regeneração, inclusive o paladino. `paladino_toque_bravura` (250, req Cura II): Imposição que cura dá +2 acerto e dano. `paladino_luz_partilhada` (300, req Defensor II e Luz II) e `_2` (250): o protegido recebe o Guerreiro da Luz (+1 / valor inteiro) enquanto os dois poderes estão ligados, em qualquer ordem (`_luz_partilhada`, derivado). **Bônus de Guerreiro da Luz: leia por `_gl_bonus(p, atributo)`.** Teste: `python -X utf8 tools/test_paladino_luz.py`.

### Árvore de habilidades na Guilda (2026-12-28)

A janela da Guilda tem abas: **Minha árvore** (especializações exclusivas da classe, em colunas, com linhas de pré-requisito e painel de detalhe com o caminho e o custo até a habilidade), **Gerais**, **Técnicas** (por recarga) e **Lendas** (Bardo) / **Fórmulas** (Ladino). Só o cliente: compra, preços e saves não mudaram. Colunas e estados são puros em `src/arvoreHabilidades.js`; a linha vem da cadeia `requer`/`requer_tambem`. **Especialização nova: acrescente o id numa coluna de `CLASSES`/`GERAIS` e o rótulo `ui.arvore.col.<coluna>`** (sem coluna ela aparece solta abaixo da árvore, e o teste reprova). Testes: `python -X utf8 tools/test_arvore_habilidades.py` e `node tools/test_arvore_habilidades_cliente.js`.

As grades `.guild-arvore` têm altura máxima de `min(50vh, 390px)` e rolagem interna nos eixos horizontal e vertical, com barras douradas. `guild-view`/`.mh-body` também mantêm a rolagem vertical da tela. Ao redesenhar Guilda ou Menu H, preserve `scrollLeft` e `scrollTop` da grade para a seleção de um nó não voltar o usuário ao início.

**Menu H (mesma data):** abas **Usar** (ícones; cada habilidade leva penduradas as compras dela, pelo `HABILIDADE_DA_COLUNA` do módulo; texto no painel lateral, ⓘ no toque) e **Árvore** (a mesma da Guilda, sem comprar). Os botões continuam `.mh-card[data-skill-id]` (combos, atalhos e controle dependem disso). Coluna nova que melhore uma habilidade: acrescente em `HABILIDADE_DA_COLUNA`.

**Técnicas no menu H (mesma data):** a fileira **Espaços de técnica** (1, +1 a cada 5 níveis) é o único lugar de equipar: clicar numa técnica solta a põe no 1º livre (com um só espaço, troca), arrastar escolhe o espaço, ✕ retira. A ficha (C) só mostra. `guild_equip` agora vale na cidade **e na masmorra fora de combate** (`_combate_na_masmorra`, mesmo critério de `_autoTurnCombatActive`); uma técnica ocupa um espaço só e sair do espaço a desarma. Testes: `tools/test_tecnicas_no_h.py` e `tools/test_tecnicas_no_h_cliente.js`.

**Fileira de técnicas exclusivas:** abaixo da árvore da classe (Guilda e H) vêm as técnicas com `classe` própria (`ArvoreHabilidades.exclusivas`), automaticamente, e **saem da aba Técnicas** para não repetir. Ícone da Guarda Máxima: `tools/create_icone_guarda_maxima.py`. A raiz de cada coluna usa a arte da habilidade inicial.

### Cartões dos heróis no mapa da cidade ficam na tela (2026-12-28)

Os cartões arrastáveis da cidade (`cityHeroCardOffsets`) são limitados à parte visível do mapa (`_limitarCartaoCidade`) no arrasto, a cada desenho e quando a tela muda de tamanho; um cartão salvo fora da tela volta sozinho. Teste: `node tools/test_cartoes_cidade_na_tela.js`.

### Técnicas que repetiam as metamagias do Mago (2026-12-28)

`tec_ex_aprimorar_magia`, `tec_ex_estender_magia` e `tec_ex_empoderar_magia` passaram a ser só do Clérigo (o Mago já tem Aprimorar, Estender e Fortalecer). Ficha de Mago que as tinha perde a técnica e recebe o preço de volta ao carregar (`_devolver_tecnicas_repetidas`). Teste: `python -X utf8 tools/test_mago_sem_tecnicas_repetidas.py`.

## Visão Geral

### Saídas com marcador próprio (2026-12-29)

Uma "saída de rota" pode ter `marcador` (≤100) e `fala` (≤300). Masmorra com saída marcada **encerra por escolha**: com o objetivo cumprido, o herói parado nela manda `seguir_saida {exit_id}` (`handle_seguir_saida`), que grava o marcador **daquela saída** e encerra; o "Encerrar missão" comum some e é recusado. Vale a primeira escolha (revisitar não libera o outro caminho); `reach_exit` aceita saída marcada; etapa `route_exits` não se mistura (o save do mapa-múndi recusa). Os destinos seguintes exigem o marcador em "Fato/conversa exigida". O Livro mostra a seta com o nome da saída e avisa marcador sem uso. Testes: `python -X utf8 tools/test_saidas_escolha.py`, `node tools/test_saidas_escolha_cliente.js` e `node tools/test_saidas_editor.js`.

### Livro da Campanha (editor, 2026-12-29)

Aba **📖 Livro** do editor: campanha por capítulos (um por destino; destinos de mesmo nome viram versões), mapa de caminhos e alertas, **sem modificar conteúdo do jogo** na etapa 1 (a edição veio na etapa 2, abaixo). O agrupamento fica em `campanhas_mapa.json` (quais destinos formam cada campanha, seções, finais e opcionais). `campaign_book.py` é o único lugar que interpreta as condições; o servidor só o alimenta (`load_campaign_book`, leitura; `save_campaign_groups`, em `HANDLERS_ESCRITA`) e `tools/editor_book.js` só desenha (lógica pura em `editor_book_logic.js`). **Fonte nova de fato (função nova que faz `self.fatos.add`, ou campo novo de masmorra/cena que concede marcador): ensine `fontes_de_fatos` e atualize `FUNCOES_QUE_CONCEDEM`** — o teste cobra. Textos em `ui.editor.livro.*`. Testes: `python -X utf8 tools/test_livro_campanha.py` e `node tools/test_editor_livro_cliente.js`. Spec e plano em `docs/superpowers/{specs,plans}/2026-12-29-livro-da-campanha*`.

### Livro da Campanha: editar (2026-12-29, etapa 2 parte A)

O Livro reordena, move e edita slides e troca a ordem das masmorras de um destino num **rascunho**; só o botão Salvar grava, e só `intro`/`outro`/ordem de `dungeons`/`outro_rota` dos destinos mudados. `campaign_edit.py` (puro) confere os limites **antes** de normalizar (20 slides, 2000 caracteres, mídia em `assets/story/`): nada é cortado em silêncio. Antes de cada gravação de `world_adventures.json` (Livro, Mapa do Mundo ou restauração) a versão anterior vai para `versoes_campanha/` (30, fora do git); restaurar só devolve os destinos da campanha aberta. Gravações conferem a versão do arquivo, e arquivo ilegível nunca é sobrescrito. Operações do rascunho em `editor_book_logic.js`; `rebasear` mantém o rascunho quando o arquivo muda por fora. **Depois de gravar pelo Livro, `EDITOR_WORLD.desatualizar()`.** Mensagens `save_campaign_content` e `restore_campaign_version` (em `HANDLERS_ESCRITA`) e `load_campaign_versions`. Testes: `python -X utf8 tools/test_campaign_edit.py`, `node tools/test_editor_livro_edicao.js` e `node tools/test_editor_livro_cliente.js`.

**Biblioteca (parte B):** o botão 🖼 Biblioteca lista `assets/story` (`list_story_media`, só leitura; `campaign_edit.listar_midia`). "Sem uso" exige que nem o jogo gravado (`usada`) nem o rascunho citem o arquivo; o que só uma versão anterior cita leva o aviso "só em versão antiga". Arrastar sobre o miolo de um slide troca o arquivo; nas bordas ou no "+" cria um slide; cinemática nunca é substituída. Enviar um nome que já existe pede confirmação, porque substitui o arquivo em todas as cenas. **Arquivo novo que passe a citar mídia de história: inclua-o em `_midia_de_historia`.**

### Tesouro do mapa (2026-12-29)

A masmorra aceita `tesouro {fixos:[{id,escondido}], achados, moedas, categorias, generosidade}` (painel "Tesouro" do editor, `tools/editor_tesouro.js`; "Ver um sorteio" = `preview_tesouro`, só leitura). `tesouro.py` (puro) preenche só baús e objetos **vazios** ao entrar: conteúdo autorado, chave, armadilha, mecanismo e fonte nunca mudam; um terço fica visível; só sorteia o que alguma loja vende (itens de missão e de história ficam fora); mágico não repete no mesmo jogo salvo e, acabando a lista, o achado vira consumível. O plano vai no jogo salvo e nos pontos (`tesouro_planos`) e a semente sai do id do jogo + capítulo, então recarregar não sorteia de novo; o que o grupo pega sai do plano (`_tesouro_sincronizar`), então repetir a masmorra não devolve; revisita não dá tesouro; o que não cabe vai para o baú do fim, uma vez. `normalizar` do editor espelha `normalizar_receita`. Testes: `tools/test_tesouro.py`, `tools/test_tesouro_servidor.py`, `tools/test_tesouro_editor.js`. **Por etapa (parte B):** a etapa do destino aceita `tesouro` (substitui o do mapa) e `premio` (mesma receita), definidos no botão 💰 de cada masmorra do Livro, que mostra o total da campanha; vale o rascunho com Salvar. O prêmio é sorteado ao cumprir o objetivo, vai para o baú do fim com o que não coube no mapa e não sai em revisita; a etapa só vale na masmorra dela (mesa de teste e emboscada usam o mapa). Quem copia etapa campo a campo precisa conservar os dois: `_etapa_obj`, `_save_world_adventures_upload` e `etapaParaSalvar` (`editor_world.js`). Se o grupo sair sem encerrar, o que ficou no baú do prêmio volta quando a masmorra for refeita (`resta`/`bau`/`ouro_pago` no plano), sem pagar o ouro de novo. Receita já gravada com item que depois foi apagado não é revalidada, para não travar o save. Testes: `tools/test_campaign_edit.py`, `tools/test_tesouro_mundo.js`. Resgate em falha total (faixas com zero salvos, ou o refém único morto e a missão encerrada pelo alternativo) não paga o prêmio; o que não coube no mapa sai mesmo assim.

### Armadilhas sorteadas (2026-12-30)

A masmorra aceita `armadilhas_sorteadas {chao, protecao, modo: grupo|sempre, forca: fraca|normal|forte, tipos}` (painel do editor, `tools/editor_armadilhas.js`; "Ver um sorteio" e "Sortear e fixar" = `preview_armadilhas`, só leitura). `armadilhas_sorteio.py` (puro) roda **depois** do tesouro: chão por peso (porta/boca de sala 35, antes do tesouro 30, gargalo/caminho 25, solta 10), a 4+ passos da entrada, 3 casas entre si (relaxa para 2 e 1), uma por porta; `protecao` dá armadilha própria a baús com conteúdo e depois a objetos, e o excedente vai para o chão. `forca` + nível do grupo esperado limitam o ND (0,35/0,5/0,75/1,0). Teletransporte, maldição, chão ilusório, as de sala e as de veneno obrigatório não são sorteadas. Modo grupo: plano em `armadilhas_planos` (jogo salvo e pontos), o desarmado/gasto sai em `_armadilhas_sincronizar`; `normalizar` do editor espelha o Python.

**Baú com armadilha** (`chest.trap`, também à mão no JSON): dispara na primeira tentativa de pegar e nada é entregue (quem voa pega sem disparar); armadilha de área explode em quem abre; percebida, detectada e desarmada como a de objeto. Escondida, **não vai ao cliente** (`_serializar_baus`).

**XP de armadilha é por lugar** (`armadilhas_xp`, "masmorra:x,y"): uma vez por jogo salvo, sorteada ou autorada. Testes: `tools/test_armadilhas_sorteio.py`, `test_armadilhas_sorteio_servidor.py`, `test_bau_com_armadilha.py`, `test_armadilha_xp_por_lugar.py`, `test_armadilhas_editor.js`, `test_bau_armadilha_cliente.js`.

### Livro da Campanha: referência das cenas (2026-12-30)

Cada slide do Livro é uma linha de um roteiro numerado ao longo do capítulo: sem condição ganha número, as que se excluem dividem o número (2a, 2b) e o resto é extra (`+`). No lugar do antigo "?" há etiquetas; clicar num marcador abre "Por que aparece?" (a cadeia até ele; só os três últimos passos ficam à mostra). `campaign_book.origens_dos_fatos` manda `fatos` por campanha (origens de conversa e de masmorra, com o que exigem e recusam); numeração, etiquetas e cadeia são puras em `editor_book_logic.js` (`literais`, `roteiro`, `passos`). Os nomes dados pelo autor ficam em `campanhas_mapa.json` (`nomes`, chave `fato` ou `!fato`); quem remontar um grupo precisa levá-los. Limite: ramos que só se excluem por lógica do jogo aparecem como dois extras. **Tipo novo de condição: entrada em `CAMPOS` e frase em `textoLiteral`.** Testes: `node tools/test_editor_livro_cenas.js`, `node tools/test_editor_livro_cliente.js` e `python -X utf8 tools/test_livro_campanha.py`.

### Livro da Campanha: condição e mídia do slide (2026-12-30)

A janela do slide escolhe **Quando aparece?** (sempre, só se, só se NÃO) sobre um marcador da campanha (grava `fato` ou `sem_fato`) ou um item; condição com mais de uma parte é só mostrada e conservada. A lista vem de `campanha.fatos`, que inclui todo marcador com o prefixo da campanha, mesmo sem cena que o use. O arquivo escolhido decide o campo pela extensão (`.mp4`/`.webm` → `video`). Teste: `node tools/test_editor_livro_cliente.js`.

### Livro da Campanha: assistir com "E se…?" (2026-12-30)

Cada bloco do Livro tem **🎬 Assistir**: `cenaDoMomento` monta o que o jogo mostraria ali, a janela pergunta o que aconteceu e a mensagem `preview_story` (`_previa_historia`) filtra com o `_story_beat`/`_avaliar_requisito` do jogo, sem gravar nada. O reprodutor é `index.html?preview=1` num iframe (`GS.injectPreviewStory`). **Condição nova de slide: entre em `perguntas`/`cenario` e em `_previa_historia`.** Testes: `tools/test_previa_historia.py`, `node tools/test_editor_livro_ese.js`.

### Rumores (2026-12-18)

Ao chegar a uma cidade (viagem, volta de missão ou 1ª vez do jogo), `_contar_rumor` manda `rumor {texto}`: um boato por chegada, de conversa com campo `rumor` (até 200, editor de cidades), disponível, não feita, em cena ligada a um ponto; outras cidades primeiro, cada um uma vez (`rumores_ouvidos`, salvo como `caderno_pistas`). O caderno lista os ouvidos ainda não seguidos. Testes: `python -X utf8 tools/test_rumores.py` e `node tools/test_rumores_cliente.js`.

### Caderno de pistas (2026-12-18)

Botão 📜 na cidade (`abrir_caderno` → `caderno_estado`, só na cidade). **A seguir:** lugar e personagem das conversas marcadas com ❗ em qualquer cidade (sem a fala) e destinos abertos por fato ainda não concluídos. **Já ouvido:** conversas-pista feitas, mais recentes primeiro, com a `anotacao` do autor (até 300 caracteres, editor de cidades) ou a fala; ✓ quando o destino aberto foi concluído. Registro em `caderno_pistas` (jogo salvo, foto e pontos); jogos antigos são reconstruídos das conversas de uso único feitas e das repetíveis cujo fato o grupo já tem. Testes: `python -X utf8 tools/test_caderno_de_pistas.py` e `node tools/test_caderno_de_pistas_cliente.js`.

### Aba "Magias ativas" na barra de ações (2026-12-18)

`#turn-actions-bar` ganha 🔮 **Magias ativas** (entre Habilidades e Itens) só enquanto o herói tem magia com duração que pode encerrar na vez dele (`_zonasMagicasQuePossoEncerrar`: Prisão de Chamas, Chamado do Inverno temporário, Senhor das Águas, Ira da Rocha Ardente, Tempestade de Ciclones). O menu abre para cima com um cartão por magia (rodadas restantes + encerrar, `GS.encerrarMagiaZona`). Só encerrar; posicionar/mover/congelar continuam no painel lateral. Teste: `node tools/test_aba_magias_ativas_cliente.js`.

### Marcas de pista (2026-12-17)

❗ onde há conversa que leva a algo novo: ponto da cidade, personagem da cena, botão da conversa e cidade no mapa-múndi. O servidor decide (`_conversa_tem_pista`): conversa disponível agora que concede um fato que o grupo ainda não tem e que outra conversa (de qualquer cidade) ou um destino exige (`_fatos_que_abrem`). O autor ajusta por conversa com `pista`: `sempre`/`nunca` (editor de cidades; ausente = automático). Só booleanos `tem_pista` viajam; no mapa-múndi vale só cena ligada a um ponto. Cliente: `_marcaDePista`. Testes: `python -X utf8 tools/test_marcas_de_pista.py` e `node tools/test_marcas_de_pista_cliente.js`. Caderno de pistas e rumores ficam para as próximas etapas.

### Ambiente Bruma tenebrosa (2026-10-18)

O preset autorado `bruma_tenebrosa` é cosmético e selecionável no editor de
masmorras. `src/visualConfig.js` configura paleta fria, exposição e fog de cena
no 3D; o cliente anima uma camada independente de bruma rasteira em 2D e um
único `InstancedMesh` no 3D. Ambas as camadas usam apenas `terrainSet` já visível
(inclusive respeitando cegueira) e não alteram visão, exploração, LOS ou estado
autoritativo. O editor e `load_authored_dungeon` precisam aceitar o preset.
Regressões: `node tools/test_bruma_tenebrosa.js` e
`python -X utf8 tools/test_bruma_tenebrosa.py`.

### Ouro inicial dos heróis

Heróis novos começam com 0 moedas em todos os modos. `CLASSES[*].start_gold` e o fallback em `make_player` ficam em zero; isso só define personagens recém-criados e não altera saldo salvo nem recompensas recebidas durante a partida.

### Goblin Combatente — equipamento por instância (2026-10-08)

`make_monster` sorteia uniformemente uma arma entre `lanca_curta`, `bordao`,
`cajado_madeira`, `shortsword`, `maca` e `machado_basico`, antes de chamar
`_aplicar_equipamentos_monstro`. Rolagens independentes dão 10% de chance de
`escudo_p` (+1 CA) e 5% de `health_potion_small` na `equipment_consumables`.
`combatant_weapon_id` e `combatant_shield_id` (ID ou `None`) guardam a seleção;
`equipped_items` contém somente arma e escudo. Cada consumível é cópia do catálogo.
O ataque usa nome, dado, categoria e alcance do catálogo, com bônus +2; mantém o
crítico padrão dos monstros, sem importar propriedades de crítico dos heróis.
O subtipo nativo é explicitamente `raca_padrao`: a inferência por `ente` no nome
classificava esta ficha como vegetal e impedia aplicar equipamento.
O Combatente não tem adaga garantida nem Arremesso (`pode_arremessar=False`);
o Goblin Dual conserva ambos. A tabela de ouro permanece a original.
Na morte, os IDs equipados do Combatente resolvem pelo catálogo mesclado
`_DUNGEON_ITEM_CATALOG` (inclui o escudo da loja de armaduras), e o loot recebe
uma cópia dos consumíveis ainda em `equipment_consumables`, com seus metadados.
A IA genérica já cura 5 PV com a poção pequena a 50% dos PV ou menos,
remove a dose usada e continua o ataque normal; não foi alterada.
`image` publica `goblinCombatente_<arma>_<sem_escudo|com_escudo>` com base no
equipamento real. O cliente usa essa chave tanto para o PNG em
`assets/pawns/monstros/<chave>/<chave>.png` quanto para o GLB em
`assets/models3d/monstros/<chave>.glb`; ambas as famílias cobrem as mesmas 12
combinações de arma e escudo. O Goblin Dual e estados antigos sem chave
continuam usando os assets legados. Para reconstruir e validar a família 3D,
use `blender --background --python
tools/build_goblin_combatente_3d_variants.py`.
Testes: `python -X utf8 tools/test_goblin_combatente_equipamento.py`,
`python -X utf8 tools/test_goblin_combatente_loot.py` e
`python -X utf8 tools/test_goblin_combatente_variants.py`.
Spec: `docs/superpowers/specs/2026-10-08-variedade-goblin-combatente-design.md`.

### Orc simples — equipamento sorteado ao spawn (2026-10-08)

Só o tipo `orc` (não `orc_guerreiro`) recebe equipamento aleatório em
`make_monster`: espada de duas mãos, martelo de guerra com Escudo Grande ou
mangual com Escudo Grande, cada combinação com 1/3 de chance. Uma rolagem
independente seleciona Cota de Malha em 10%, Armadura de Couro em 20% e nenhuma
armadura em 70%; as armaduras nunca se acumulam. `equipment_enabled` aplica a
arma e os bônus defensivos; o loot usa os IDs realmente equipados. A imagem e os
assets de miniatura permanecem os mesmos.

### Kobold Lanceiro — armas sorteadas (2026-10-08)

`make_monster` escolhe uma de quatro combinações com chances iguais: lança curta,
adaga, espada curta com Escudo Pequeno ou bordão. A escolha fica em
`kobold_weapon_id`; o aplicador de equipamento ajusta ataque e CA, e a IA
especial de arremesso/recolhimento só é ativada para a lança. A arma e o escudo
escolhidos entram no loot; se a lança já estiver no chão, não é duplicada. A
chave visual continua `koboldlanceiro`: não há variantes nem alterações em PNG
ou modelo 3D.

### Kobold Mago (2026-10-26)

`kobold_mago` é ND 0,75, movimento 6, nível de conjurador 1 e tem três slots
de 1º círculo. Cada instância sorteia duas magias distintas entre Bola de Fogo,
Relâmpago, Sono, Raio Congelante e Barreira Arcana; os slots são um limite total
compartilhado. Seu item de cabeça é uma rolagem exclusiva: Chapéu do Bruxo 10%,
Tiara da Expansão Arcana 5%, Chapéu do Arquimago 1%, ou nenhum 84%. Os efeitos
do equipamento afetam suas magias; o slot do Chapéu do Arquimago recarrega em
20 rodadas. Ao morrer, deixa 5–20 moedas e participa da chance padrão de 10% de
comida dos kobolds. A miniatura 3D está em `assets/models3d/monstros/kobold_mago.glb`
(cópia colorida da miniatura de Desktop) e a PNG 2D transparente está em
`assets/pawns/monstros/kobold_mago/kobold_mago.png`; ambas usam `image: kobold_mago`.
`game.js` vincula o GLB pelo tipo `kobold_mago`; sua miniatura recebe o giro
padrão; após os giros acumulados de 90°, 90° e 180°, totalizando 360°, usa a
orientação-base em `_monsterFacingToRotY`. O catálogo do editor vem de
`tools/export_catalog.py`.

### Escala visual dos Kobolds 3D (2026-11-14)

O Kobold Besteiro recebe fator visual `0.9606` em `_makeMonsterPawn3D`; o Lanceiro mantém a escala-base. Isso iguala o maior eixo visível das duas miniaturas depois do enquadramento automático do jogo.

### Capanga (ND 1)

`capanga` é um humanoide de combate inspirado no Guerreiro Anão: 14 PV, CA base 10
mais armadura e escudo, FOR 16, movimento 6 e ataque base +5. No spawn recebe
uma habilidade (Mira 60%, recarga 2; Golpe Devastador 30%, recarga 4 e ×1,5 no
dado; Fúria Berserker 10%, recarga 8 e ataque extra), uma das quatro armaduras
(manto 30%, couro 20%, couro e placas 30%, malha 20%) e uma entre oito armas com
chance igual. Besta/arco longo carregam 20 projéteis; o arco longo não pode vir
com escudo. Escudos são sorteados em resultado único: pequeno 10%, grande de
madeira 5%, grande 1%, nenhum no restante. O saque tem 5–20 moedas, 10% veneno,
5% óleo/piche e 10% comida. Miniaturas: `assets/pawns/monstros/capanga/capanga.png`
e `assets/models3d/monstros/capanga.glb`.

### Campo de Treinamento — salas por herói (2026-10-01)

`tutorial_training.py` é o mixin autoritativo de `GameRoom` para cenários de treinamento. A flag autorada `tutorial_training` prepara aliados NPC separados de `players`, bonecos privados e o refém de Richard. `allowed_class` nas salas bloqueia movimento, porta, voo, teleporte e servos incompatíveis; cliente e editor conservam o contrato.

Lições aceitam `requisitos` (nível, Guilda, magia utilizável, tipo de magia, instrumento), `sala_exclusiva` e condições de resultado na tarefa. Eventos de cura contextualizam alvo e vida recuperada. A demonstração de Protetor usa o funil real de dano; o refém precisa ser protegido antes da cura. Eventos de manutenção, ataque extra, detecção, resgate, purificação e ressurreição avançam as trilhas.

`tutorial_history` integra a ficha durável. `training_mode`, `training_allies` e `training_state` integram a foto da sala. `repetir_tutorial` reinicia somente os exercícios da classe na própria sala; mantém o histórico. NPCs não ocupam vagas, fila de turnos ou fichas de campanha. Itens emprestados e servos de treino são limpos na saída. Autoria: `tools/configurar_tutorial_salas.py`; roteiro e limites: `docs/tutorial-salas-por-heroi.md`; cobertura: `tools/test_tutorial_salas.py`.

Correção de entrada do Bardo (2026-10-12): a ponte `porta_bard` termina na primeira casa dentro da sala (`[14,23]`), enquanto o destaque continua na porta (`[15,23]`). O caminho diagonal podia pular a casa externa da porta e deixar a ponte ativa até o jogador sair do raio, atrasando a primeira instrução até perto do aprendiz. Regressão: `tools/test_tutorial_bardo_instrumento.py`; contrato das pontes: `tools/test_tutorial_portas.py`.

### Campo de Treinamento — missão introdutória ilustrada (2026-10-09)

O caminho comum começa com o briefing da Guilda, preparação do herói e câmera; depois ensina movimento, coleta e equipamento, combate com bonecos, confirmação da ameaça dos esqueletos e retirada. O objetivo permanece `all_heroes_at_exit`; o grupo precisa se reunir junto à saída. Comida, consumíveis, hostilidade e atalhos continuam como lições opcionais. As trilhas exclusivas de classe continuam independentes e repetíveis. O menu H é apresentado nas salas de classe; M é ensinado apenas para Mago e Clérigo, depois do H e antes da primeira lição de lançamento de magia.

O conteúdo dos guias é autorado em `tools/tutorial_guia_comum.py` e nos módulos específicos de classe, aplicado pelo patch idempotente `tools/aplicar_tutorial_missao.py` e incluído em `tools/configurar_tutorial_salas.py`; `tools/gerar_guia_comum.py` gera `src/lang/tutorial_guia.js` e injeta as chaves no mapa. `treino_menu_magias_mage` e `treino_menu_magias_cleric` exigem `magia_tipo = qualquer`, que verifica uma magia implementada com slot utilizável. O cliente avança o passo de abertura quando o menu correspondente realmente abre.

O baú de armas da abertura é compartilhado, mas cada item usa `tutorial_class` para que cada herói veja e possa retirar somente sua escolha: Guerreiro Anão e Paladino recebem a Espada Curta de Ferro Serrilhado; Mago, Adaga; Ladino e Bardo, Lança Curta; Clérigo, Bordão. A filtragem é personalizada por jogador e a coleta autoritativa também valida a classe, inclusive em `take_all_from_chest`. A lista é autorada em `tools/configurar_tutorial_salas.py` e refletida em `dungeons/campo_de_treinamento.json`.

O baú da lição comum oferece a cada herói 2 `banquete_viagem`, 1 `racao_viagem` e 1 `cantil_agua` (24 provisões para até seis heróis), marcadas `tutorial_provision`. Banquete: +40 fome/sede e referência de 100 moedas; ração: +20 fome (3 moedas na taverna); cantil: +20 sede (4 moedas). O banquete usa `assets/itens/banquete.png` e ocupa a bolsa. Desde 2026-10-17 também é vendido nas tavernas (`SHOP_TAVERN`, 100 moedas, +40 fome/+40 sede): como tem `item_slot: bag`, `handle_shop_buy` o manda para a mochila em vez de comê-lo no balcão (a refeição de balcão, sem `item_slot`, é comida na hora); as cotas do tutorial só valem para cópias marcadas `tutorial_provision`. Teste: `tools/test_banquete_viagem_na_taverna.py`. Cada jogador vê e coleta apenas sua cota; `handle_take_from_chest`, `handle_take_all_from_chest`, `handle_pickup_item` e `handle_use_item` validam retirada e uso, incluindo a trava de dois banquetes. `fala_17` começa em 0/0; usar as quatro provisões restaura os medidores a 100/100. Todos os alimentos são de uso livre no turno e não consomem a ação bônus. As provisões são empréstimos do tutorial e são removidas ao sair. A configuração do baú está em `tools/configurar_tutorial_salas.py`; as falas e tarefas ficam em `tools/aplicar_tutorial_missao.py`, e os passos do guia em `tools/tutorial_guia_comum.py`.

Falantes podem trazer `falante.retrato` (`assets/portraits/*.png`) e `falante.cena` (`assets/tela de transição/tutorial/*.png`). O editor preserva e edita esses campos; o servidor aceita somente PNG local nesses diretórios. A abertura, a descoberta dos esqueletos e a retirada usam arte própria do Mestre de Armas com capelo. As lições das salas de classe conduzidas pelo Mestre também mostram seu retrato-base; lições com outro falante mantêm a identidade própria. As cenas não contêm texto localizado.

Na sala do Clérigo, as lições de Cura e Cura em Massa começam com os aprendizes feridos; cada um agradece somente se recuperar PV. A lição de Purificação simula veneno no Aprendiz 1, que agradece quando o veneno é removido. Na lição de Ressurreição, o Aprendiz 2 reage quando o Aprendiz 1 cai, e o Aprendiz 1 agradece após voltar à vida. Essas reações usam `fala` com os retratos `assets/portraits/aprendiz_1.png` e `aprendiz_2.png`, sem fechar a janela fixa da lição. No quarto do Bardo, o Aprendiz 1 também usa esse balão para agradecer após receber um buff real da Canção Heroica; a fala substitui a antiga narração para evitar duplicidade. Os textos são localizados em `src/lang/narracao.js`; as reações são privadas ao jogador da sala de treinamento correspondente.

Na sala do Paladino, o refém pede ajuda ao abrir `treino_refem` e usa o retrato `assets/portraits/refem_soldado.png`. Ao passar para `treino_protetor`, ele avisa que o teto está desabando antes da lição fixa do Mestre de Armas (cena `mestre_aula_protetor_refem.png`). O impacto de rochas é apenas visual e privado, sincronizado ao dano controlado existente. Depois do dano, o refém reclama estar ferido demais para continuar; a lição seguinte ensina Imposição das Mãos, e ele agradece somente após PV recuperados. O efeito cliente `training_rockfall` anima a casa do refém em 2D e 3D sem alterar o dano. A autoria da cena e texto de Protetor fica em `tools/configurar_tutorial_salas.py`; testes em `tools/test_tutorial_salas.py`.

Na trilha comum, `continua_sem` lista lições anteriores que não são pré-requisito para a etapa atual. Pendências não ativas podem ser puladas sem recompensa; uma lição já aberta continua bloqueando enquanto o herói está na zona dela, a menos que o ID também apareça em `continua_sem_ativas`. O editor preserva as duas listas ao abrir e salvar. Revisão de 2026-10-10: as lições `fala_res` e `fala_vuln` usam um único boneco imóvel na sala 48 (12 PV, CA 8, sem movimento ou ataques); a resistência é redução 5 contra dano cortante e a vulnerabilidade soma 2 contra dano contundente. A primeira etapa exige arma cortante e alvo na sala 48; a segunda exige arma contundente e o mesmo alvo/sala. O baú dessa sala fornece o Cajado de Madeira. Essa instância usa `training_shared_target` para permitir ataque de qualquer classe, mantendo a restrição de classe dos alvos privados. A lição de vulnerabilidade é acionada no quadrado do boneco, com raio 1; ela pode seguir se a resistência não foi iniciada, mas não descarta uma `fala_res` que já está aberta. Só `fala_res` pula imediatamente a etapa opcional de atalhos. A configuração do tutorial remove os esqueletos, mantendo os demais monstros fora da sala 48. A retirada pode seguir sem as duas aulas de dano. O fluxo regressivo está em `tools/test_tutorial_resistencia.py`.

Na revisão seguinte, a sala 48 foi ampliada para 8×7; a nova sala 50 é um corredor de armadilhas 3×4, entre a aula do boneco e a sala 49 de saída (6×6), agora em `[51,29]`. Os acessos do corredor são `[51,20]` e `[51,25]`; o grid é 57×32. A sala 50 contém 11 armadilhas: duas de dardos (dano fixo 1, Veneno do Escorpião Pedra, Fortitude CD 14), dois buracos, dois fossos, duas armadilhas de urso, duas redes e um teletransporte que devolve o herói a `[3,15]` quando falha em Vontade. Os buracos sem explicação em `[42,15]` e `[49,15]` foram removidos. `fala_armadilhas` avisa antes do corredor e pede travessia cuidadosa; a saída só vem depois, em `fala_retirada`. A geometria e armadilhas são autoradas em `tools/aplicar_tutorial_missao.py`; o guia bilíngue fica em `tools/tutorial_guia_comum.py` e `src/lang/tutorial_guia.js`. `tools/editor_dungeons.js` é regenerado após validar a masmorra.

As cenas `mestre_aula_armadilhas.png` e `mestre_aula_consumiveis.png` acompanham, respectivamente, `fala_armadilhas` e as lições `fala_29` a `fala_33` sobre óleo, veneno e poção. Ambas mostram o Mestre de Armas no estilo cartoon da Guilda; não têm texto para manter a localização nas falas do tutorial.

Ao cumprir `all_heroes_at_exit` no Campo de Treinamento, o HUD mostra a congratulação do Mestre de Armas junto ao botão de encerrar. A aventura `treinamento` e o arquivo `campo_de_treinamento.json` identificam essa introdução; outros mapas de treinamento não disparam o tour. A confirmação de encerramento volta à cidade também quando o mapa foi aberto diretamente, sem aventura associada. O servidor envia `tutorial.tour_cidade_id` no `city_state`, constante durante essa sessão da cidade e novo a cada conclusão do treinamento. O cliente não depende de ter recebido o último `game_state`: inicia ou retoma pelo identificador, guardando-o no progresso do `localStorage` por conta. Concluir ou pular preserva esse identificador para não reabrir o passeio em atualizações da cidade; concluir novamente o treinamento oferece outro passeio. No retorno, o tour destaca Ferreiro, Mercador, Templo e Taverna: clicar na parada abre a loja real, e “Próxima parada” fecha a loja e avança. Marcadores indisponíveis são ignorados. A última fala apresenta Guilda e Caravana. Textos ficam em `src/lang/tutorial.js`. Cobertura: `tools/test_tutorial_resistencia.py` e `tools/test_tutorial_cidade_cliente.js`.

Correção de sequência (2026-10-10): resistência e vulnerabilidade têm ordens 32 e 33; a aula de armadilhas vem em 35, depois da lição opcional de atalhos (31), e a retirada vem em 36. As ordens antigas 9–11 faziam a chegada aos consumíveis pular antecipadamente as aulas finais. Na retomada de fotos antigas, somente essas ordens são corrigidas e suas aulas marcadas como puladas voltam a ficar disponíveis; conclusões reais, combate e mapa são preservados. Em uma nova execução a trilha comum recomeça, sem duplicar recompensas; o histórico das salas de classe continua preservado, com repetição pelo botão existente.

Sala das reações de terreno (2026-10-16, fatia 20): depois do corredor de armadilhas (sala 50) o grid sobe para 57×40. A sala 49 (`x48..53, y26..31`) vira a sala do gás: a zona `camara_gas` `gas_tutorial` nasce em `_training_criar_gas` (chamada por `_training_init`), com `permanente` (as duas rotinas de duração a ignoram), `dano_explosao "1d4"` (lido por `_rx_explodir_gas`; sem o campo valem os 2d6 de sempre), veneno 1 e CD 10, para o Mago de 7 PV sobreviver ao pior caso. A porta `[51,32]` usa a condição nova `gas` de `door_conditions` (`zona_id`; satisfeita quando a zona não está mais ativa), tratada no validador, no carregador, em `_door_condition_satisfied`/`_door_condition_message`, no serializador e no editor; não use a condição `licao`, porque lição pulada não entra em `licoes_feitas` e prenderia o grupo. A ilha de água `x50..52, y28..29` guarda o baú `[51,29]` com 3 Frascos de Óleo (`_training_oleo_no_bau`); a água corta a explosão pela metade. Verbos novos `explodir_gas` e `incendiar_piche` (em `LICAO_VERBOS` e em `editor_guia_logic.js`); `_training_gas_consumido` entrega o evento a todos os heróis cuja lição ativa é `fala_gas`, e `_pular_licao_de_estado` pula sem prêmio quem chega à lição com o gás já consumido. `_training_frasco_socorro` (início do turno) empresta 1 Frasco de Óleo (`tutorial_loan`) a quem ficou sem frasco com o gás ativo e o baú vazio. A sala 51 (`x48..53, y33..38`, parte opcional `fala_piche`: baú `[49,33]` com piche e óleo, boneco `[53,37]`) ensina piche + fogo; `_training_piche_aceso` conclui a lição. A saída passou de `[51,29]` para `[51,36]` e `fala_retirada` é a ordem 38 (`continua_sem` inclui `fala_piche`). Dados: `tools/aplicar_fatia20_tutorial.py` (idempotente, chamado por `aplicar_tutorial_missao.py`); textos em `tools/tutorial_guia_comum.py` (regerar `src/lang/tutorial_guia.js`). Partidas de treinamento salvas no meio perdem a foto da masmorra (a grade mudou) e recomeçam o Campo. Testes: `tools/test_sala_reacoes_tutorial.py`, `tools/test_tutorial_fatia20.py` e `tools/test_sala_reacoes_fluxo.py`. Spec/plano em `docs/superpowers/{specs,plans}/2026-10-16-sala-reacoes-terreno*`.

Ala final do Campo (2026-10-17, fatia 21; layout autorado no editor, o script só o garante): o chão de gelo (`piso_congelado`, `x51..53, y36..38`) cerca o boneco da sala 51, então a lição `fala_piche` ensina duas reações de uma vez: o piche em chamas **derrete o gelo** sob ele (a `base` do registro da camada vira `agua`, valendo quando o piche se consome) e o gelo encostado nas chamas (`_rx_derreter_sob_chamas`, em `terrain_reactions.py`, reusa `_rx_derreter_gelo`). Depois vem a sala 52 (`x42..45, y34..36`, `fala_gargula`, ordem 38) com a gárgula `decor_133` em `[43,37]` e a sala final 53 (`x34..39, y33..38`), cuja entrada `[39,35]` guarda o teletransporte `trap_0` (CD 20, saída `[2,15]`: sem desligá-lo o herói volta ao início do Campo). A saída agora é `[36,36]` e `fala_retirada` é a ordem 39 (`continua_sem` inclui `fala_piche` e `fala_gargula`). **Mecanismo que desliga armadilhas:** `disable_trap_ids` da decoração (que o editor já gravava, mas o servidor ignorava) liga-se à armadilha pelo id autoral (`arm["autoral_id"]` em `make_authored_trap`); `interagir_decor` oferece `decor_mechanism` e `handle_activate_decor_mechanism` marca as armadilhas como `desativada` (reveladas), narra e emite o verbo novo `desativar_armadilha`; a decoração vai ao cliente com `interactive: true` (os cliques 2D/3D e o controle a tratam como clicável). Em treinamento o evento vai a todos os heróis (o mecanismo é da sala) e `_pular_licao_de_estado` pula sem prêmio a lição de quem chega com tudo já desligado. O guia do Mestre explica que algumas armadilhas se desligam em outro lugar (`tools/tutorial_guia_comum.py`). `editor_guia_logic.js` passou a conservar `demonstracao` e a ordem de chaves do gerador (o roundtrip descartava a demonstração do "Me mostra" a cada save pelo editor). Dados: `tools/aplicar_fatia20_tutorial.py` (`_ala_final`). Testes: `tools/test_sala_reacoes_fluxo.py` (`GargulaTests`, degelo) e `tools/test_tutorial_fatia20.py`.

> **Tutorial guiado — fatia 1 (2026-10-07):** a lição pode declarar `guia` (1 a 8 passos `{texto, porque?, ui?, dica?[≤2], conclui_com?}`); sem `guia` o servidor gera um passo `auto` a partir da tarefa (`_guia_ui_padrao`). O passo atual de cada herói é `p["licao_passo"]`; vai no payload da `fala` (`passo`), no bloco `tutorial.por_classe[cls].passo` e na mensagem `licao_passo`. Um passo avança quando o evento que ele declarou em `conclui_com` chega a `_licao_evento` (mesmo que a tarefa da lição seja outra) ou pelo botão "Entendi" (`avancar_passo`, só para passo informativo: não-último e sem `conclui_com`). O último passo nunca avança sozinho: quem encerra a lição é a tarefa. Armar uma habilidade é ação só do cliente, então esse passo é informativo. `ui` aponta o elemento: `botao:|habilidade:|bolsa:|slot:|monstro:|hud:<id>` ou `casa:|porta:[x,y]` (`GUIA_UI_RE`). Cliente: `src/guiaTutorial.js` (puro: `parseUi`, `seletor`, `nivelDica`, `textoDica`); o `game.js` aplica `.guia-halo` por um laço de 400 ms (o HUD é redesenhado por innerHTML e apagaria a classe), endurece a dica em `VC.tutorial.dica1S/dica2S` e encerra halo e janela (`_guiaEncerrar`) quando chega um `game_state` sem a lição. **Fatia 2 (2026-10-07):** o halo também vai ao tabuleiro e à bolsa. `casa`, `monstro` e `porta` são desenhados em 2D (`_guiaDesenhar2D`, fim do `renderMap`, redesenho ~12 fps por `_agendarChamas2D`) e em 3D (`g3.guiaMarca`, anel + seta; `_guiaAtualizar3D` no `startLoop3D`); a `porta` ganha a trilha do caminho até ela (`GuiaTutorial.caminhoAbsoluto`, teto `GUIA_TRILHA_MAX`=48). O halo nunca revela névoa (filtro de visão em `alvoTabuleiro`). `bolsa`/`slot` marcam `.inv-bagslot[data-item-id]`/`.inv-slot[data-slot-key]`, caindo no botão da mochila se o inventário está fechado. **Dica por erro:** o hook no início de `GameRoom.send_to` converte recusas conhecidas (`GUIA_DICA_POR_ERRO`/`_POR_PREFIXO`) em `licao_dica {licao_id, motivo}` (limite de 1 a cada 5 s por herói; `alvo_errado`/`longe_do_alvo` só em tarefa com alvo de combate), e `handle_attack` manda `licao_resultado {roll, bonus, total, ca}` durante a lição; o cliente mostra ambos em `#licao-aviso`. Chaves `ui.tutorial.dica_erro.*`/`resultado.*` em `src/lang/tutorial.js`. Plano: `docs/superpowers/plans/2026-10-07-tutorial-guiado-fatia2-tabuleiro.md`. Textos de passo aceitam chave `ui.tutorial.*`. Spec/plano em `docs/superpowers/{specs,plans}/2026-10-07-tutorial-guiado*`. Testes: `tools/test_tutorial_guia.py` e `tools/test_guia_tutorial_cliente.js`. **Fatia 3 (2026-10-07):** glossário e trilha comum. O texto de passo aceita `[[termo]]` (`GuiaTutorial.segmentos`, puro): o `game.js` (`_tutHTML`) sublinha o termo na 1ª vez da sessão e abre o balão `#guia-balao` ao tocar (definições em `ui.tutorial.glossario.<termo>.nome/.texto`); o termo só vira "visto" quando o passo muda (`_guiaFecharPasso`), para o sublinhado sobreviver a redesenhos, e `_setLang` redesenha a janela da lição aberta. As 15 lições comuns do Campo de Treinamento (`fala_0`–`fala_4`, `18`, `19`, `29`–`33`, `36`–`38`) ganharam `guia`: o conteúdo (pt+en) mora em `tools/tutorial_guia_comum.py`, `tools/gerar_guia_comum.py` grava `src/lang/tutorial_guia.js` (gerado, não edite) e injeta `guia` só com chaves no JSON, e o `configurar_tutorial_salas.py` chama o mesmo `aplicar_guia`. **Regra de ouro:** `conclui_com` nunca para evento que o jogador pode ter feito ANTES da lição (ex.: pegar item de baú compartilhado trava o passo); use passo informativo ("Entendi"). Testes: `tools/test_tutorial_conteudo.py`. Plano: `docs/superpowers/plans/2026-10-07-tutorial-guiado-fatia3-trilha-comum.md`. **Fatia 4 (2026-10-07):** as 47 lições das seis classes ganharam `guia` (conteúdo em `tools/tutorial_guia_<classe>.py`, juntado por `gerar_guia_comum.guia_todos()`; com a trilha comum são as 62 lições autoradas). Glossário em 14 termos (`d20`, `acao_principal`, `slot`, `teste_resistencia`, `manutencao`, `furtivo`, `critico` entraram) e `botao:magias` no ✨. **Regra:** `habilidade:<id>` só quando `<id>` é o `tarefa.alvo` da lição (é o que o botão do HUD traz em `data-ability-id`). O halo de `habilidade:` varre todos os candidatos e pega o primeiro **visível** com o ancestral pedido: o mesmo `data-ability-id` existe em telas escondidas (seleção de classe) e o `querySelector` simples acendia o ícone invisível. As lições geradas em jogo (`treino_guild_*`, `treino_magia_*`) levam `guia_modelo` (dict simples; `licoes` é categoria `foto` e **nunca** pode conter `T`) e `_guia_passos_modelo` expande em `T` por jogador na hora do envio, só com chaves de catálogo que existem. Testes: `tools/test_tutorial_classes.py`, `tools/test_tutorial_modelos.py`. Plano: `docs/superpowers/plans/2026-10-07-tutorial-guiado-fatia4-salas-e-geradas.md`. **Fatia 5 (2026-10-07):** o editor de masmorras **preserva** o `guia` ao abrir/salvar — antes `loadJSON`/`buildJSON` copiavam campo a campo e o apagavam, então salvar o Campo de Treinamento pelo editor zerava o guia das 62 lições — e edita os passos no painel da fala (`renderGuiaPassos`: ↑ ↓ ✕, destaque `ui` por tipo+valor, até 2 dicas, `conclui_com`). A lógica é o módulo puro `tools/editor_guia_logic.js` (`EDITOR_GUIA`: `carregar`/`serializar`/`validar`/`lerUi`/`montarUi`), sincronizado com `GUIA_UI_RE`/`GUIA_MAX_PASSOS`/`LICAO_VERBOS` do servidor por `tools/test_editor_guia.py`; a validação do editor usa `V(codigo)` com as chaves `ui.editor.masmorra.valid.guia_*`. Passo cujo texto é chave do dicionário (`ui.tutorial.*`, gerado por `gerar_guia_comum.py`) é somente leitura até "Converter em texto livre" — por isso o `editor.html` carrega `src/lang/tutorial_guia.js` (sem ele o painel mostrava a chave crua). Texto digitado é conteúdo autoral em português, sem campo por idioma. O campo de trabalho `p._uiTipo` guarda o tipo de destaque escolhido antes do valor e nunca vai ao JSON. O editor abre masmorra por arquivo JSON; `tools/editor_dungeons.js` é só um snapshot gerado para as abas de campanha/mapa-múndi. Testes: `tools/test_editor_guia_logic.js` (roundtrip das 62 lições reais) e `tools/test_editor_guia.py`. Plano: `docs/superpowers/plans/2026-10-07-tutorial-guiado-fatia5-editor.md` (o script de commit parcial do plano falha no Windows por converter `
` em CRLF no stdin: ver o relato da Task 4). Fora de escopo: escolher o `ui` clicando no mapa e campo de texto por idioma. **Fatia 6 (2026-10-08):** feedback do Lucas. O texto de passo traz o verbo de ação e o alvo (o "Me mostra" só destaca; teste `RedacaoAcionavelTests` em `tools/test_tutorial_conteudo.py`). O servidor manda `licao_passo_ok {licao_id, passo, total}` em `_guia_avancar` (o cliente anima o "✓ Passo concluído!", `.licao-ok`) e `licao_concluida {licao_id, recompensa:{ouro,xp,trilha}}` em `_licao_concluir` (selo `.licao-selo`). A recompensa (`TUTORIAL_RECOMPENSA_OURO/XP` = 5/10; `TUTORIAL_BONUS_TRILHA_OURO/XP` quando a última lição da trilha da classe fecha) é paga **uma vez por personagem**: a guarda é `tutorial_history` (repetir via `repetir_tutorial` mostra o selo sem prêmio). Não há campo `recompensa` por lição (só as constantes). Lições comuns novas: `fala_atalhos` (ordem 19, sala 23, `[42,16]`; passos H, R, Esc e clicar para andar), `fala_res` (20) e `fala_vuln` (21), ambas em `[43,17]`; as antigas `fala_36`–`fala_38` foram **removidas** (ordens 16–18 ficam vagas, `_licao_liberada` só compara `<`; `tutorial_history` com ids inexistentes é ignorado) e a `fala_vuln` absorveu pegar (`casa:[42,17]`, o baú da `maca_treino`) + equipar + atacar, com a dica "arma certa vale mais que rolar bem o dado". A sala 23 tem 2 esqueletos (`[44,15]` original e `[44,17]`): um por lição e um de folga contra beco sem saída. Glossário novo: `atalho`, `vulnerabilidade`. A resistência do esqueleto é **redução fixa por categoria de arma** (`weaknesses` com `bonus_flat`: cortante −1, perfurante −2, contundente +2), então o texto fala em "pontos", não em cores. O texto das cores RESISTIDO/VULNERÁVEL (`ui.menu.damage.status.resisted`) depende da integração de `codex/ceu-abismo` (ausente no master): quando entrar, acrescente-o ao passo `ler` de `fala_res`/`fala_vuln`. Cuidado: rodar o `configurar_tutorial_salas.py` por inteiro reordena as chaves do JSON da masmorra, por isso os blocos novos (falas, esqueletos) foram aplicados à parte, de forma idempotente. **Achar a sala da classe:** cada porta exclusiva tem uma `placa` (`placa_<classe>`, do lado de fora, a 1 casa da porta; o texto é lido ao clicar na placa estando adjacente, via `interagir_decor`/`decor_message`, e não viaja no `game_state`) e cada herói ganha a lição-ponte `porta_<classe>` (ordem 3, tarefa `mover_ate` na casa da porta, guia `porta:[x,y]`) logo depois da última lição comum (`fala_6/8/10/12/14/16`): o guia da lição comum acaba junto com a tarefa `matar`, então o halo tinha de morar numa lição própria; por isso as lições exclusivas de `configurar_tutorial_salas.py` agora nascem com `ordem+1`. Teste: `tools/test_tutorial_portas.py`. **Fatia 7 (2026-10-08, feedback do Lucas):** (a) cada trilha de classe termina numa lição-ponte `volta_<classe>` (ordem da última + 1, `trigger sala`, tarefa `mover_ate [28,15]`, que é onde a `fala_18` recomeça a trilha comum): como a lição final se conclui no instante da tarefa, a mensagem "volte ao corredor e siga para a próxima sala" só aparece como lição NOVA depois do selo (passo 1 `porta:` da sala, conclui ao pisar nela; passo 2 `casa:[28,15]`). Ids com prefixo `volta_` (`LICAO_FORA_DA_TRILHA_PREFIXOS`, em `tutorial_training.py`) não contam para o bônus da trilha (sai na última lição de verdade, uma vez) e o `repetir_tutorial` as refaz. (b) "Me mostra" agora ensina a USAR o item como o jogo faz: abrir a bolsa, **clique direito** no item (ou duplo clique; no controle, escolher USAR e confirmar; não existe botão "Usar") e, no frasco de óleo, clicar no inimigo dentro do alcance vermelho; `fala_31` e `fala_33` também dizem "botão direito". (c) Bug do tutorial travado: o óleo matava o `boneco_treino` que a lição do veneno (`fala_32`) ainda precisava. Agora o óleo tem o **`boneco_palha`** próprio (bestiário, 2 PV, `weaknesses` fogo ×2, então o dano mínimo do óleo já o mata de uma vez; 2 na sala 22, em `[38,17]`/`[38,18]`) e o veneno fica com 3 `boneco_treino` (8 PV) na mesma sala. A `fala_30` NÃO exige o tipo do alvo (um frasco jogado no boneco errado conclui a lição do mesmo jeito; exigir travaria, já que há um só frasco). Os textos das lições de dano falam das cores do dano (VULNERÁVEL em vermelho, RESISTIDO em azul, `ui.menu.damage.status.*`, integradas no commit 34c21b5). As mudanças do JSON da masmorra saem de `tools/aplicar_fatia7_tutorial.py` (idempotente, só acrescenta; também é chamado pelo `configurar_tutorial_salas.py`). Cuidado: o editor de masmorras reescreve o JSON inteiro ao salvar; quem estiver com o editor aberto desde antes precisa recarregar o arquivo, senão o próximo save apaga os bonecos e as lições `volta_*`. Testes: `tools/test_tutorial_fatia7.py` (inclui o óleo real matando a palha e o fluxo selo → mensagem → chegada nas 6 classes). Testes: `tools/test_tutorial_conteudo.py`, `tools/test_tutorial_guia.py`, `tools/test_guia_tutorial_cliente.js`. Plano: `docs/superpowers/plans/2026-10-07-tutorial-guiado-fatia6-feedback-lucas.md`. **Fatia 8 (2026-10-08):** (1) o golpe que MATA tira o monstro do `game_state` (`hp > 0`), então o cliente nunca via o número do dano nem a cor VULNERÁVEL/RESISTIDO dele (o servidor já mandava `damage_reaction`): o `boneco_palha` ficou com 24 PV (o óleo x2 não o derruba no 1º frasco) e `_detectHpChanges` ganhou `_golpesLetaisComReacao`, que desenha o número do golpe letal que tem reação. (2) `boneco_treino_veneno` (tipo novo, sem a imunidade de construto, fraqueza `poison` x2, Fortitude -20, 20 PV) ocupa o lugar dos `boneco_treino` da sala 22; o tique de veneno de MONSTRO agora passa por `_apply_damage_types` (antes ia direto a `_dano_em_alvo` e nenhuma fraqueza a veneno valia); `fala_32` exige `boneco_treino_veneno`. (3) Seguir adiante não trava: quando uma lição vai disparar e as que a seguram (a tarefa pendente e as anteriores não cumpridas da mesma trilha) JÁ ficaram para trás (`_licao_zona_contem`: raio do gatilho/sala, e a vizinhança do alvo de uma tarefa `mover_ate`), `_pular_etapas_abandonadas` as marca em `licoes_feitas`/`licao_progresso` e em `p["licoes_puladas"]` (sem prêmio, sem `tutorial_history`, fora de `room.licoes_feitas`, sem bônus de trilha) e manda `licao_pulada {licao_id}` antes da fala nova; basta UMA ainda ao alcance para nada ser pulado (lições em sequência na mesma zona esperam). Cliente: `GS.on('licaoPulada')` fecha a janela se for a aberta. Dados: `tools/aplicar_fatia8_tutorial.py` (cirúrgico, idempotente; também espelha `tools/editor_monsters_custom.js`). Testes: `tools/test_tutorial_fatia8.py`, `tools/test_tutorial_fatia8_cliente.js`. **Fatia 9 (2026-10-08):** o refém do Paladino atrapalhava as lições seguintes (o jogador tinha de comandá-lo a cada turno). Nova lição `treino_guiar_refem` (verbo `guiar_refem`, também em `LICAO_VERBOS_CASA`; `tarefa.alvo` = a casa [32,24], junto à porta da sala 38) logo depois de `treino_maos`; as posteriores do Paladino ganharam `ordem` +1 (`volta_paladin` 12). O refém de treino, que não andava, agora anda DENTRO da própria sala (`_training_refem_pode_ir`) na janela pós-turno de sempre (encerrar o turno abre a vez dele; o cliente já o seleciona sozinho). Ao terminar um passo na casa-alvo, `_training_refem_chegou` dispara `_licao_evento("guiar_refem", pos)` e, com a lição cumprida (prêmio normal), `_dispensar_prisioneiro` põe `self.prisoner = None` (sem `rescue_failed` nem derrota; encerra o Protetor que o tinha como alvo, narra `narracao.refem_agradece_e_se_retira`) e os handlers de movimento fecham a janela vazia (`_fechar_janela_sem_prisioneiro`). O molde do refém fica em `training_state["refem_modelo"]` (viaja na foto) e `repetir_tutorial` do Paladino recoloca o refém inteiro na casa de origem. O cliente não mudou: `game_state.prisoner` nulo já derruba o peão (`obterFig` descarta o não usado) e o botão. Dados: `tools/aplicar_fatia9_tutorial.py` (cirúrgico, idempotente; o `configurar_tutorial_salas.py` cria a mesma lição pelo `lesson()`). Testes: `tools/test_tutorial_refem.py`. **Fatia 10 (2026-10-08):** a placa da sala do herói (`placa_<class_id>`, achada por id, sem coordenada cravada) fica em evidência na vez dele até cumprir as lições de habilidade da classe. Regra derivada (`TutorialTraining._placa_em_evidencia`): enquanto existir lição autorada `treino_*` da classe (fora `treino_guild_*`/`treino_magia_*` geradas, as comuns `fala_*` e as pontes `porta_/volta_`) com requisitos cumpridos e fora de `licoes_feitas`; lição PULADA já está em `licoes_feitas`, então conta como cumprida (a placa não acende para sempre em quem abandonou a etapa); `repetir_tutorial` a reacende. Payload: `tutorial.por_classe[cls].placa = {id, pos}`, ausente quando não vale (placa removida do mapa, fora do `training_mode`). Cliente: `GuiaTutorial.placaEmEvidencia(state, myPid, visivel)` (puro; só com `current_turn === myPid`, que no Solo com grupo acompanha o herói em foco) alimenta o MESMO halo do tabuleiro: `_guiaPlacaDesenhar2D` (anel + seta, `_agendarChamas2D`) e a marca própria `g3.guiaPlaca` em `_guiaPlacaAtualizar3D` (sem trilha); respeita a névoa pelo mesmo filtro de visão e se omite se o passo da lição já marca a mesma casa. Testes: `tools/test_tutorial_placa.py` e `tools/test_placa_evidencia_cliente.js`. **Fatia 11 (2026-10-08):** a trilha do Bardo ensina os instrumentos de verdade. Um baú com a **Harpa Velha** (`instrumento_harpa_velho`) fica em [10,22] na sala 43; trilha final: `porta_bard`(3) → `treino_harpa`(4, verbo `equipar`: pega do baú e equipa no `off_hand`; o Alaúde vai à bolsa) → `treino_nota_cortante`(5, `usar_instrumento` com `alvo:"harpa"`, o MESMO `_licao_evento(p,"usar_instrumento",alvo=base)` que `handle_usar_instrumento` já emitia, então Tambor/Sino não concluem; boneco em [12,24], linha ortogonal a até 3 casas; erro "sem inimigo na linha" vira dica `sem_alvo_na_linha`) → `treino_alaude`(6, re-equipar o Alaúde, `alvo:"instrumento"`) → `treino_cancao`(7, nova tarefa `requer_sinfonia`: só conclui se algum atributo escolhido recebeu o +1 do Alaúde, p.ex. Acerto no Alaúde Velho; o servidor narra `narracao.sinfonia_reforca_a_cancao` e passa `contexto.sinfonia`; erro vira dica `sem_sinfonia`) → manter(8) → parar(9) → provocar(10) → `volta_bard`(11); o genérico `treino_instrumento` saiu. Os itens do baú de sala exclusiva levam `tutorial_loan` e `training_state.baus_modelo[classe]` guarda o molde: `_training_devolver_emprestimos` (saída da masmorra e `repetir_tutorial`) tira a harpa da bolsa/mão e devolve o Alaúde ao `off_hand`; `_training_recolocar_bau` recoloca o baú cheio. O botão do instrumento ganhou `data-guia="botao:instrumento"` (halo) e o glossário `sinfonia`. JSON via `tools/aplicar_fatia11_tutorial.py` (idempotente; `configurar_tutorial_salas.py` o chama). Testes: `tools/test_tutorial_bardo_instrumento.py`. **Fatia 12 (2026-10-08):** o texto do guia aceita `[[atalho:inventario]]` (`GuiaTutorial.segmentos` devolve `{atalho:id}`; `GuiaTutorial.chaveAtalho(id, controleAtivo)` escolhe `ui.tutorial.atalho.<id>.teclado|controle` em `src/lang/tutorial.js`). O `game.js` (`_guiaAtalhoTexto`) resolve na hora de desenhar: controle conectado (`_gamepadInput.active`; o jogo não rastreia o último dispositivo usado) mostra o botão real de `characterMenu` por `_gamepadButtonLabel` (View/Share por padrão, o mesmo rótulo do HUD de atalhos), senão "a tecla I" (o atalho real do `keydown` global). `_guiaAtualizarDispositivo`, chamada nas transições de `_pollGamepad`, redesenha a janela da lição aberta ao conectar/desconectar. Passos "Abra a bolsa…" (`fala_2`, `fala_30`, ração, maça, Harpa e Alaúde do Bardo) levam o token; o token conta como 1 palavra. Testes: `tools/test_tutorial_conteudo.py` (`AtalhoInventarioTests`) e `tools/test_guia_tutorial_cliente.js` [19]. **Fatia 13 (2026-10-08):** o refém do Paladino não andava ao jogar de verdade. Causa: `_walkable` (`src/gameState.js`) barrava toda casa de sala com `allowed_class` quando o ator não tinha o mesmo `class_id`; o refém não é jogador (`findPath` o via como ator `{}`), então o clique achava caminho nulo, desselecionava o refém em silêncio e nada ia ao servidor (o servidor sempre esteve certo: a fatia 9 foi provada só por protocolo). Agora a trava só vale para ator com `class_id` (a do refém continua no servidor, `_training_refem_pode_ir`). O destino de `treino_guiar_refem` passou de [32,24] (diagonal) para [32,25], a casa à frente da porta [31,25]; os textos do guia explicam o fluxo real (Encerrar Turno abre a vez, o refém já vem selecionado, anda até 6 casas, saia da casa marcada se estiver nela). Script idempotente: `tools/aplicar_fatia13_tutorial.py`. Testes: `tools/test_tutorial_refem.py` (`FluxoRealTests`, com iniciativa e `push_state` reais) e `tools/test_refem_caminho_cliente.js`. **Regra:** prova de fluxo de UI não pode ser só por mensagem de protocolo; clique no cliente real. **Fatia 14 (2026-10-08):** o aprendiz de treino (`training_allies`, nome "Aprendiz N") não aparecia porque nasce com `connected=False` e os laços de peões 2D/3D do `game.js` descartam desconectado. Agora o laço poupa `training_ally`, o servidor manda `pawn_override="soldado"` e `_metamorfoseVisualName` devolve `soldado` para todo `training_ally` (nunca vazio): o 2D usa `assets/pawns/monstros/soldado/soldado.png` e o 3D o `soldado.glb` do `MONSTER_GLB`, pela maquinaria de forma visual existente. O aprendiz mostra barra de vida e "Aprendiz N hp/max" no 2D e uma placa sprite (`_makeAprendizTag3D`, hp na assinatura da figura) no 3D. Testes: `tools/test_tutorial_aprendiz.py` e `tools/test_aprendiz_cliente.js`. **Fatia 15 (2026-10-08):** dentro da sala exclusiva do Mago (`allowed_class == "mage"`, só casas de piso: a porta e o corredor ficam fora) as magias não gastam slots. A regra é derivada da posição (`_slots_livres_treino`, em `tutorial_training.py`; só `training_mode`, só `class_id == "mage"`, nunca `test_hero`/clérigo), sem estado novo: `_slots_disponiveis` devolve 99 e `_gastar_slot` não faz nada na sala, então não há o que devolver ao sair e os slots de antes de entrar seguem iguais. Fome/sede (🍖/💧), metamagia e ação principal continuam cobradas. O `game_state` traz `slots_livres_treino` e `slots_remaining` vazio para o herói na sala (o HUD e o Menu de Magias mostram "ilimitados (sala de treino)"); `handle_move` manda `licao_dica` com motivo `slots_treino_liga`/`slots_treino_desliga` só nas transições (chaves `ui.tutorial.dica_erro.slots_treino_*`). `treino_magia`, `treino_slots` e `porta_mage` explicam a regra (`tools/aplicar_fatia15_tutorial.py`; a tarefa de `treino_slots` segue `encerrar_turno`). Testes: `tools/test_tutorial_mago_slots.py`. **Fatia 16 (2026-10-08):** o Clérigo ganhou a mesma regra na sala 35: `_slots_livres_treino` vale para `mage` e `cleric` quando `room.allowed_class == class_id` (Mago na sala do Clérigo e vice-versa não ativam); só as magias do Grimório deixam de gastar slot, Cura/Cura em Massa/Purificação/Ressurreição seguem cobrando 💧/🍖 como sempre; cliente e avisos `slots_treino_*` são os mesmos. Duas lições novas antes das habilidades de classe, logo após `porta_cleric`: `treino_grimorio` (ordem 4, `usar_magia` com `requisitos {magia_tipo: qualquer}`, guia `botao:magias`) e `treino_grimorio_turno` (ordem 5, `encerrar_turno`, porque lançar gasta a ação principal que a Cura exige); `treino_cura`..`treino_ressuscitar` viraram 6..9 e `volta_cleric` 10 (`tools/aplicar_fatia16_tutorial.py`, textos em `tutorial_guia_clerigo.py`). Teste: `tools/test_tutorial_clerigo_magias.py`. **Fatia 17 (2026-10-08):** a lição do Grimório mandava abrir o "botão ✨ Magias", mas `#player-fabs` (o ✨) só aparece em tela ≤820px: no desktop o halo `botao:magias` não achava elemento visível e o texto citava um botão inexistente; a aba `✨ MAGIAS` do painel (Mago e Clérigo) agora leva `data-guia="botao:magias"` e o texto diz "aba". O aprendiz (fora de `players`) era alvo inválido das magias de aliado (`abencoar_arma`, `saciar`, `visao_escuro`, `voo`, `regeneracao_magica`): `_alvo_aliado_magia` o aceita na própria sala. Erro de mira no executor da magia já cobrava ação/fome e disparava `usar_magia`, concluindo a lição à toa: `handle_magia` espia as recusas enviadas ao conjurador, não emite o evento e, no treino, devolve a ação. Texto e dicas por tipo de alvo (aliado: você/aprendiz; área: casa livre; Comando e Corpo Pesado não têm alvo ali). Testes em `tools/test_tutorial_clerigo_magias.py`.

RPG de tabuleiro multiplayer online (estilo HeroQuest / D&D) para até 6 jogadores.
Servidor WebSocket Python + cliente HTML/JS com renderização Three.js.

---

## Estrutura de Arquivos

| Arquivo | Responsabilidade |
|---|---|
| `server.py` | Servidor WebSocket (porta 8765) — toda lógica de jogo autoritativa |
| `index.html` | Shell HTML: CDNs do Three.js + scripts com cache-buster |
| `game.js` | Renderização e UI: 2D (canvas) e 3D (Three.js) — substitui o antigo `game.html` |
| `game.css` | Estilos do cliente |
| `src/gameState.js` | Módulo de estado do cliente — ZERO referências a DOM/canvas/Three.js |
| `src/visualConfig.js` | `window.VC` — fonte única de cores/intensidades/fontes do visual |
| `src/main.js`, `src/ui/theme.js` | Bootstrap e injeção de CSS custom properties |
| `assets/` | Peões (PNG), modelos 3D (GLB), retratos, fontes |
| `tools/` | Scripts DEV do pipeline de miniaturas (rodar da raiz: `python tools/<x>.py`) — desnecessários para jogar |
| `iniciar.bat` | Script de inicialização: mata porta antiga, sobe o servidor (porta única 8765), abre browser |
| `online.py` / `iniciar-online.bat` | Sobe servidor + túnel HTTPS (cloudflared/ngrok) e imprime UM link público para jogar pela internet |

---

## Regras de Arquitetura (OBRIGATÓRIAS)

### 1. Separação estrita: lógica vs. renderização

- **`gameState.js`** é o único lugar para lógica de jogo no cliente:
  - Estado do jogo (`gameState`, `lobbyState`, `cityState`)
  - BFS (pathfinding, alcance de movimento)
  - Decisores puros (`resolveAttack`, `resolveTileClick`, `activateSkill`)
  - Camada WebSocket (`connect`, `send`, `move`, `endTurn`, etc.)
  - **NUNCA** importar ou referenciar `document`, `canvas`, `THREE`, `window` aqui

- **`game.js`** é o único lugar para renderização:
  - Canvas 2D e Three.js 3D ficam aqui
  - Lê estado via `GS.*` (getters)
  - Registra callbacks via `GS.on(evento, fn)`
  - **NUNCA** implementar lógica de jogo ou cálculos de BFS aqui

### 2. Ordem de implementação de features

> **Estado primeiro, visual depois.**

Para qualquer nova feature:
1. Atualizar `gameState.js` — adicionar estado, getters/setters e/ou lógica pura
2. Atualizar `server.py` se necessário — novo protocolo de mensagem
3. Atualizar `game.js` — refletir o novo estado visualmente

### 3. Comunicação renderer → estado

O renderer (`game.js`) se comunica com `gameState.js` **apenas** via:
- `GS.on(evento, fn)` — registrar callbacks para eventos do servidor
- `GS.setter = valor` — mutar estado de UI (`pendingSkill`, `activeShop`, etc.)
- `GS.método()` — chamar action senders ou resolvers

O renderer **nunca** escreve diretamente em variáveis internas do módulo GS.

`GS.on` mantém **um callback por evento**: outro registro substitui o anterior.
Na entrada da masmorra, a limpeza de fuligem e de conhecimento dos monstros deve
ficar no callback principal `enterDungeon`, que fecha a cidade e mostra o tabuleiro.
Regressão: `node tools/test_entrada_masmorra_cliente.js`.

### Descrição de itens por hover

`_ligarTooltipItem` em `game.js` mostra o nome imediatamente e expande a descrição
após 2 segundos no mesmo item (movimentos internos não reiniciam o tempo).
Inventário, loja, pergaminhos e instrumentos reutilizam esse fluxo. O quadro fica
ancorado ao item, limitado à tela e aceita rolagem interna com a rodinha; há 300 ms
para atravessar entre item e quadro. Troca, remoção do item, clique, arrasto ou
fechamento cancelam os timers. O toque longo do inventário mantém os 350 ms.
Regressão: `node tools/test_item_tooltip_hover.js`.

### Cola Alquímica

No acerto, exige Reflexos CD 15; falha zera o movimento do monstro por 2 rodadas,
sem remover seu turno ou ataques. O servidor bloqueia movimento da IA e movimento
manual e restaura o valor original ao expirar. Descrições: `src/gameState.js` e
`src/lang/interface.js`; regressão: `python -X utf8 tools/test_arremessaveis_tatico.py`.
`cola_alquimica_superior` usa a mesma imagem e efeito por 30 moedas, com Reflexos CD 18.
Ambas também podem ser lançadas como reação pela janela da Flash quando um inimigo anuncia ataque contra um herói: alcance 4 (com bônus de arremesso), linha de visão e altura normais, jogada de ataque e Reflexos da cola escolhida. Consome uma unidade da bolsa ou do cinto, sem gastar ações; a imobilização não cancela nem penaliza o ataque anunciado.

### HUD de objetivos

`renderObjectivesHUD` em `game.js` apresenta os objetivos autorados a partir de
`GS.objectives`. O painel pode ser recolhido e reaberto pelo atalho `O` ou pelo
botão compacto 🎯; o atalho só atua na masmorra, quando há objetivos, e não
intercepta digitação em campos. O botão de encerrar missão continua dentro do
painel. Esse estado é apenas visual/local e não exige mensagem WebSocket.

### Painel lateral recolhível

O painel de informações (`#side-panel`) começa fixo como antes. O botão “Recolher”
ativa a preferência local `lfh_side_panel_mode=auto`: em telas acima de 820 px, a
alça na borda direita abre uma prévia sobre o tabuleiro após 140 ms e fecha 550 ms
depois que o cursor/foco sai. “Fixar” reserva novamente a coluna de 280 px e o
`ResizeObserver` do mapa atualiza o enquadramento 3D. O botão “Fixo” retorna ao
layout permanente. `Esc` e Voltar/B no controle fecham uma prévia ou liberam a
coluna; no celular, permanece a gaveta existente. A preferência e a prévia são
locais ao navegador, sem alteração de estado ou protocolo do servidor.

O painel inferior `#gm-log` mantém o minimizador interno `#gm-log-toggle` e tem
uma preferência independente `lfh_gm_log_mode`. No desktop, “Recolher” retira o
painel inteiro do fluxo vertical; a alça inferior abre uma prévia sobre o mapa,
e “Fixar” devolve sua altura ao layout. A coluna de iniciativa e o resumo de turno
continuam independentes. Sem preferência salva, o log começa recolhido no desktop
e minimizado no celular. `Esc` e Voltar/B fecham a prévia; no celular, o painel
permanece no layout responsivo atual.

### Encerramento automático de turno na exploração

`#btn-auto-end-turn`, logo abaixo do botão fixo de encerrar turno no painel do
personagem, controla uma preferência local por jogador, desligada por padrão.
Quando ligada, ao zerar o movimento o cliente mostra uma contagem de 3s;
interação do jogador reinicia a janela, e o botão normal `endTurn()` fecha o
turno. O automático é suspenso durante combate (`alertado`/`procurando` em
monstros vivos), cenas, introdução da masmorra, Último Esforço e fase de
servos/refém. No treinamento, suspende somente quando a lição ativa exige
encerramento manual (`tutorial.por_classe[].requer_encerrar_turno_manual`). A
preferência fica no `localStorage` do navegador e não altera regras ou estado
autoritativo do servidor.

Na entrada da sala dos esqueletos, `fala_res.continua_sem` permite pular a lição
opcional `fala_atalhos` se ela ainda estiver aberta. Só uma lição com tarefa pode
ficar aberta por jogador; sem essa exceção, a lição opcional bloqueava a fala da
resistência enquanto o herói permanecia na mesma sala.

---

## Stack Técnica

### Servidor (`server.py`)
- Python 3.x + biblioteca `websockets`
- Porta: `ws://0.0.0.0:8765`
- Lógica autoritativa: mapa procedural, combate, monstros, XP/level, loja

### Cliente (`game.js` + `src/gameState.js`)
- Vanilla JS — sem frameworks, sem bundler
- Three.js `r128` (única versão com `examples/js/` disponível no jsDelivr)
- OrbitControls: `https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/controls/OrbitControls.js`
- **ATENÇÃO**: versões r148+ do Three.js removeram `examples/js/` — usar SEMPRE r128

### CDN (em `<head>` de `index.html`)
```html
<script src="https://cdn.jsdelivr.net/npm/three@0.128.0/build/three.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/controls/OrbitControls.js"></script>
```

---

## Protocolo WebSocket

### Client → Server
| Mensagem | Campos |
|---|---|
| `create_room` | `name` |
| `join_room` | `name`, `code` |
| `rejoin` | `name`, `code` — religa um jogador desconectado em partida (recusa se ainda conectado). O cliente (`gameState.js`) salva a sessão em `localStorage` (`lfh_session`) e tenta sozinho 8× a cada 2,5 s; tela inicial tem botão "Reconectar". Move: o servidor sanitiza `dx`/`dy` para -1/0/+1 (1 casa ortogonal). |
| `select_class` | `class_id` |
| `select_party` | `classes:[…]` — **Solo com grupo**: o anfitrião de um jogo salvo Solo novo marca de 1 a 6 classes; substitui a seleção anterior. Os heróis além do 1º nascem com `controlador` (pid da conexão); as magias de cada um vão por `set_known_spells {ids, heroi}`. Ver "Solo com grupo". |
| `start_game` | — |
| `move` | `dx`, `dy` |
| `move_path` | `path:[[dx,dy],…]` — caminho inteiro numa mensagem (clique numa casa distante; `GS.movePath`, 1 casa cai no `move`). O servidor (`handle_move_path`) roda cada passo pelo MESMO `handle_move` com `_push=False`, para no 1º passo recusado, emite um `entity_step` `kind:"player"` por casa para TODOS e manda UM `game_state` no fim — antes era um `game_state` completo por casa para todos, em rajada, e quem assistia via o peão saltar. Cliente: o deslize (`_serverStepAnim`) agora também move o peão de herói no 2D e no 3D (`getPeaoMesh`, giro pela raiz), no ritmo `DURACAO_PASSO_MS`; o próprio passo é ignorado enquanto o peão já anima localmente (3D); o som de passo de outro herói segue o trajeto do deslize. Teto `MAX_PASSOS_CAMINHO`=40. Teste: `tools/test_move_path.py`. |
| `attack` | `target_id` |
| `prever_ataque` | `target_id`, `target_pos`, `buffs`, `chave` — prévia do ataque básico para o tooltip do monstro (só leitura, não gasta nada). Resposta privada `previsao_ataque` (`chance` 0–100, `vantagem`, `desvantagem`, `dano_dado`, `dano_fixo`, `golpe_mult`, `furtivo_d4`, `chave`). Acerto/CA/vantagem vêm de `_modificadores_ataque_heroi`, o MESMO helper do `handle_attack` — modificador novo de ataque entra lá e vale para os dois. Cache no cliente (`GS.previsaoAtaque`/`pedirPrevisaoAtaque`), invalidado a cada `game_state`. Teste: `tools/test_previsao_ataque.py`. |
| `pedir_metamorfose_catalog` | — pede o catálogo de formas da Metamorfose (enviado ao abrir a janela de formas). Resposta privada `metamorfose_catalog` (`formas:[…]`), guardada em `GS.metamorfoseCatalog`. O catálogo saiu do `game_state`, onde era ~80% de cada pacote (~96 KB a cada passo, para todos) — não devolva dado estático ao `game_state`. Teste: `tools/test_metamorfose_catalogo.py`. |
| `animar_mortos` | `cadaver_id` (Pedro anima cadáver adjacente) |
| `comandar_animados` | — (só no turno dos servos: todos os animados movem+atacam o monstro mais próximo automaticamente) |
| `mover_animado` | `animado_id`, `dx`, `dy` (controle manual — 1 passo) |
| `atacar_animado` | `animado_id`, `target_id` opcional, `target_pos` opcional (controle manual — ataque; o Raio do Elemental Elétrico aceita uma casa vazia para escolher a direção e atinge todas as criaturas na linha) |
| `libertar_prisioneiro` | `refem_id` opcional (sem ele, o primeiro cativo adjacente) — herói adjacente liberta um refém por vez (ação principal; grava `rescuer_pid`). Cada refém (`prisoners[]`: CA10/mov6/7HP, id `refem_N`) é **controlado pelo resgatador**; em modo Guiar não anda sozinho. |
| `set_modo_refem` | `refem_id`, `modo` (`guiar`\|`seguir`) — ação livre, só de quem controla o refém. Em Seguir ele anda até 6 casas ao fim do turno do dono, sem abrir vez. Ver "Vários reféns e resgate por faixas". |
| `mover_prisioneiro` | `dx`, `dy`, `refem_id` opcional — controle manual do prisioneiro liberto (1 passo, só movimento). Habilitado na **janela pós-turno** do controlador (mesma do turno dos servos, `animados_phase_pid`): encerrar o turno abre a janela e dá `moves_left=6`; encerrar de novo avança. Se o resgatador morre, o controle passa ao herói vivo mais próximo. Dano vs CA10 dos monstros adjacentes continua na fase inimiga (`_processar_prisioneiro_turno`). O prisioneiro também **sofre armadilhas colocáveis** ao pisar nelas, como os heróis (saves a +0 em reflexos/fortitude); morte por qualquer fonte → `_prisioneiro_morre`/`rescue_failed`. |
| `mover_animado_caminho` / `mover_prisioneiro_caminho` | `animado_id` (só o servo) ou `refem_id` (refém), `path:[[dx,dy],…]` — caminho inteiro do servo/prisioneiro numa mensagem (o clique do cliente usa estas); cada passo passa pelo handler de 1 casa com `_push=False` e sai um `game_state` no fim. É o que permite **atravessar aliados** sem parar em cima. |
| `set_atravessar_aliados` | `enabled` — só o anfitrião; liga/desliga a regra da sala "🚶 Atravessar aliados" (ver abaixo). |
| `salvar_e_sair` | — "💾 Salvar e sair" do ⚙️ (só com jogo salvo): grava o pendente (checkpoint; na masmorra vale a foto da última virada) e responde `salvo_para_sair {onde, rodada}`; o cliente fecha a sessão e volta a "Meus Jogos". Ver "Foto da masmorra". |
| `encerrar_missao` | — (herói encerra a fase **após** o objetivo principal cumprido; só habilitado quando `game_state.mission_complete_pending`). Concluir o principal **não** encerra mais automaticamente: o servidor concede a recompensa, larga um baú e liga `mission_complete_pending`; o cliente mostra o botão "🏁 Encerrar missão" (com confirmação) que dispara esta mensagem. Recusa `pid` fora de `self.players`. |
| `exit_dungeon` | — (saída **individual** pela escada de entrada: exige turno próprio, estar em cima de `stairs_pos` e `saida_permitida` da masmorra; cobra ida+volta de 🍖/💧 da aventura e marca `fora_masmorra`. A masmorra continua para os demais.) |
| `voltar_masmorra` | — (o herói na cidade volta à masmorra assim que a espera zera; senão ele volta sozinho na rodada seguinte) |
| `open_chest` | — |
| `open_door` | `tx`, `ty` — herói abre uma porta adjacente (Chebyshev ≤1). Ação **gratuita** (não gasta movimento/ação). Destranca a(s) sala(s) ligada(s) à porta, revela seu interior e **desperta** os monstros (que passam a perseguir). Salas começam trancadas (exceto a entrada); monstros em sala trancada ficam dormentes e o interior fica oculto pela névoa. **Com mestre**, além de abrir porta, os monstros também acordam por **avistamento** (o herói ganha linha de visão a um deles — `_verificar_avistamento`): o herói que avista acorda a **sala inteira** do monstro (flag `alertado`), narra "⚔️ Combate!" e coloca esses monstros em **Manual** por padrão (o mestre passa a dirigi-los); sem mestre a dormência é só por sala-trancada (byte-idêntica). **Clarividência** (`magia`, `alvoLivre`): alcance = mapa inteiro (mira em qualquer casa, mesmo na névoa — no 3D via `get3DTilePlane`); revela a área, os monstros ali (visibilidade ao vivo por 2 rodadas via `magic_reveal`) e as armadilhas do local, sem abrir a porta nem despertar os monstros. |
| `use_item` | `item_id`, `target_id` opcional; origem da bolsa por padrão. Do cinto: `source:"utility_belt"`, `gear_slot`, `pocket_index`, `belt_token` capturado ao iniciar a ação. |
| `throw_item` | `item_id`, `target_id` (ou `tx`/`ty` para área) — arremessa um consumível (id em `ARREMESSAVEIS`). Origem da bolsa por padrão; do cinto usa os mesmos campos de origem de `use_item`. Ação principal; teste de ataque por DES vs CA; consome o item em acerto E erro; dano de fogo + status `em_chamas_rodadas` (tica 1/rodada). |
| `apagar_chamas` | — (herói em chamas gasta a ação principal para se apagar; única via contra o Fogo Grego, que ignora água). |
| `end_turn` | — |
| `enter_dungeon` | — |
| `buy_item` | `shop_id`, `item_id` |
| `temple_resurrect` | `target_id` — na cidade, multiplayer, um herói vivo paga 30 moedas do próprio ouro para trazer um companheiro morto de volta com 1 HP; não disponível após derrota total. |
| `magia` | `magia_id` (id em `GRIMORIO`) + alvo conforme o tipo: `target_id` (alvo/aliado), `tx`/`ty` (área), `dir:[dx,dy]` (Relâmpago — linha), ou nenhum (auto-centrado). Pedro (mage)/Lewis (cleric) lançam (ação principal). Nenhuma classe usa MP: o custo é um **slot de magia do círculo** (Lewis: `CLERIC_SLOTS`; Pedro: `MAGE_SLOTS_POR_NIVEL`, progressão por nível, resetam por turno via `slots_por_circulo`) + 🍖-1/💧-1. Conjuráveis (`GRIMORIO_IMPLEMENTADAS`): `manto_escuridao`, `visao_escuro`, `bola_fogo`, `relampago`, `raio_congelante`; o resto retorna "em desenvolvimento". O servidor anima dados via broadcast `dice_roll` (dano + d20 de save). |
| `ativar_cancao` | `atributos` (Henrique liga a Canção Heroica com os atributos escolhidos) |
| `desativar_cancao` | — (Henrique encerra a Canção Heroica) |
| `provocacao` | `target_id` (Henrique provoca um inimigo — ação bônus) |
| `cura` | `target_id`, `num_dados` (1–3), `alcance_extra` (0–2) — Lewis cura 1–3d8+INT um aliado; 💧-1/dado, 🍖-1/alcance (1/4/7q) — ação principal |
| `cura_area` | `num_dados` (1–3) — Lewis cura 1–3d8+INT todos os aliados no raio 5; 🍖-4 💧-4 por dado — ação principal |
| `purificacao` | `tipo` (`veneno`/`doenca`/`maldicao`/`petrificacao`), `target_id` — Lewis remove o efeito de um aliado adjacente — ação principal |
| `ressurreicao` | `target_id` — Lewis revive um aliado morto adjacente com 1 HP; 🍖-10 💧-10 — ação principal |
| `imposicao_maos` | `target_id` (Richard cura aliado adjacente — ação principal) |
| `golpe_sagrado` | — (Richard ativa +1d8 sagrado por ataque — ação bônus) |
| `desativar_golpe_sagrado` | — (Richard encerra o Golpe Sagrado) |
| `protetor` | `target_id` (Richard divide o dano de um aliado — ação bônus) |
| `desativar_protetor` | — (Richard encerra o Protetor) |
| `acao_livre_richard` | `habilidade_id` (`regeneracao_divina`/`guerreiro_luz`), `bonus` opcional |
| `criar_armadilha` | `tipo` (id em `ARMADILHAS`), `tx`/`ty` opcionais (default = casa do Luccas), `veneno_id` (só `fosso_envenenado`) — Luccas coloca uma armadilha (ação principal) |
| `desarmar_armadilha` | — (Luccas desarma armadilha na própria casa/adjacente; teste de DES; nat1 dispara nele) |
| `interagir_decor` | `decor_id` — herói adjacente interage com uma decoração: fonte → recebe uma garrafa de água (consome 1 carga); container com loot → abre o painel de loot. Ação livre. |
| `take_from_decor` | `decor_id`, `kind` (`gold`/`item`), `index` — pega ouro/item de uma decoração-container (espelha `take_from_chest`; sem restrição de turno). |
| `scene_npc` | `scene_id`, `npc_id`, `conversation_id` — conversa com um NPC de uma **cena de conversa** da cidade (substitui `tavern_npc`). Concede renome/fato/item; conversa de uso único entra em `scene_conversations_done` (chave `cidade:cena:npc:conversa`) e some do payload. |
| `guild_buy` | `item_id` — compra uma especialização/técnica na **Guilda dos Heróis** (id em `GUILD_CATALOG`). Só na cidade; valida classe, pré-requisito, posse e ouro; grava o save do personagem. |
| `guild_equip` | `slot` (`tecnica`\|`tecnica_exclusiva`), `item_id` (ou `null` p/ desequipar) — equipa uma técnica possuída no 4º slot. Só na cidade. `tecnica_exclusiva` só para mago/clérigo e só técnicas `exclusiva:true`. |
| `usar_tecnica` | `tecnica_id`, `target_id` opcional — ativa a técnica equipada na masmorra (no turno do herói). Valida equipada/fora de recarga/fome-sede; aplica efeito, debita 🍖/💧 e entra em recarga (`round_num + recarga_rodadas`). |
| `usar_instrumento` | `target_id`/`dir` opcionais — o bardo (Henrique) ativa a habilidade do instrumento equipado na **mão do escudo** (`off_hand`; só se `tipo_item=="instrumento"` e `modo:"ativada"`). Nota Cortante (Harpa) exige uma direção ortogonal e atinge todos os monstros na linha até o alcance; paredes/portas bloqueiam sem ricochete. Sucesso em Reflexos reduz o dano à metade (arredondado para baixo, mínimo 1); Harpa Rúnica soma +2 à CD de Reflexos. Acorde Trovejante (Tambor) e Ecos Dolorosos (Sino) são auto-centrados; Sinfonia Heroica (Alaúde) é passiva (sem mensagem — reforça a Canção). Economia de ação: 2 mãos = atacar OU tocar; 1 mão = atacar E tocar; máx. 1 instrumento/turno (`instrumento_usado`, resetado no fim do turno). Custo em 🍖/💧 dos stats derivados; sem recarga. Gaita (Improviso): rola 2d6 numa cascata que invoca a habilidade de outro instrumento; passos que exigem alvo/direção (Nota Cortante ortogonal, Réquiem, Chamado) ficam enfileirados até o cliente responder com `improviso_alvo`. |
| `improviso_alvo` | `target_id` opcional, `dir` opcional — resolve um passo pendente do Improviso (Gaita) que precisa de alvo/direção: mira um monstro (Nota Cortante/Réquiem) ou escolhe direção (Chamado); o servidor processa a fila FIFO (`improviso_pendente`). |
| `claim_role` | `role` (`"master"`\|`"hero"`) — no lobby, um jogador assume/solta o papel de **Mestre** (Modo Mestre Jogador). Mestre: `class_id=None`, não conta no teto de 6 heróis, não escolhe classe. |
| `mestre_set_modo` | `monster_ids[]`, `modo` (`auto`\|`semi`\|`manual`) — o mestre troca o modo de controle de 1+ monstros (base da Seleção em Lote). Só na masmorra. |
| `mestre_set_alvo` | `monster_ids[]`, `target_id` — atribui um alvo (herói) a monstros em modo Semi. |
| `mestre_mover_monstro` | `monster_id`, `dx`, `dy` — Manual: move o monstro da janela 1 passo ortogonal. |
| `mestre_atacar_monstro` | `monster_id`, `target_id` — Manual: o monstro ataca um herói adjacente/no alcance (1×/turno). |
| `mestre_encerrar_monstro` | `monster_id` — Manual: encerra a vez do monstro e libera o laço de iniciativa. |
| `mestre_implantar_reforco` | `monster_type`, `tx`, `ty` — o mestre implanta um monstro da **reserva de reforços** (`master_reinforcements` da masmorra) numa casa livre. Ação livre, a qualquer momento; nasce `alertado`+`manual` e entra na iniciativa da próxima rodada. Só com mestre ativo. |
| `disparar_fala` | `fala_id` — o mestre dispara manualmente uma **fala de NPC** de gatilho `manual` (marcador autorado no editor). Só com mestre ativo; recusa falas não-manuais ou já disparadas. As falas `proximidade`/`sala` disparam sozinhas no `handle_move` (sem/com mestre). |
| `set_lang` | `lang` (`"pt"`\|`"en"`) — idioma desta conexão. Enviada no `onopen` e a cada troca no painel ⚙️. Guardada em `LANG_BY_PID` (módulo, chaveada pelo `pid` do `new_id()`), não na sala — vale antes de entrar em qualquer sala e cobre o Mestre, que sai de `self.players` no `start_game`. O servidor reenvia o estado ao recebê-la, para o log de narração reaparecer traduzido. Valor fora da lista cai em `pt`. |

### Server → Client

**Cintos de consumíveis:** `gear.item1`/`item2` guardam `utility_belt_slots` (4 posições para `cinto_utilidades`, `cinto_utilidades_aprimorado` e `cinto_arsenal_encantado`; 2 para `cinto_com_bolsos`). Pilhas comportam até 4 unidades nos cintos atuais e até 8 nos modelos aprimorados/encantado. Cada pilha é `{item, quantity}` e pode carregar `remaining_items`: lista dos dicionários completos dos demais frascos, de comprimento `quantity - 1`. Sem a lista, os frascos após o atual são completos (compatibilidade com pilhas antigas). Movimentar ou consumir retira só o frasco atual e promove o próximo com suas doses preservadas. Itens aceitos: arremessáveis, venenos registrados, poções, `racao_viagem`, `racao_completa`, `garrafa_agua`, `cantil_agua`, `caneca_cerveja`, `cerveja_ana`, `garrafa_vinho`, `rum`, `absinto` e `hidromel`. `utility_belt_token` identifica a ativação do equipamento; é renovado ao equipar e publicado nos estados da cidade/masmorra. Ações de cinto sem token ou com token antigo são recusadas sem consumir. `move_utility_belt_item {direction, gear_slot, pocket_index, bag_index}` move uma unidade entre bolsa e cinto; `direction` vale `to_belt` ou `to_bag`. Desequipar ou substituir cinto carregado preserva seu conteúdo e emite o aviso localizado de acesso indisponível. Testes: `tools/test_cinto_utilidades*.py`, `tools/test_cinto_utilidades*.js`, `tools/test_cinto_revisao_final.py`.

`lobby_state`, `game_start`, `city_state`, `shop_result`, `enter_dungeon`,
`game_state`, `gm_narration`, `game_over`, `dice_roll`, `animar_result`, `error`,
`decor_loot`, `trap_result`, `fala`, `armadilha_disparo`, `armadilha_impacto`, `armadilha_veneno_impacto`, `item_impacto`, `metamorfose_catalog`

> **`armadilha_disparo`** (`tipo_id`, `pos`, `alvos:[ids]`, `area?`, `area_sala?`, `tick?`) — broadcast público
> de `_avisar_armadilha`, emitido em TODO disparo: `_disparar_armadilha` (alvo único),
> `_aplicar_armadilha_area` (uma vez, com todos do raio), `_verificar_trap_procedural` (buraco) e
> o dano progressivo de `_processar_efeitos_armadilha_turno` (`tick:true`, 1 por alvo por rodada).
> Alimenta som e efeitos visuais no cliente: Dardos Envenenados, Armadilha Incendiária, Mina Terrestre,
> Lâmina Escondida, Guilhotina, Jato de Ácido e Armadilha de Raio Congelante animam o disparo quando a casa está visível. Lâmina Pêndulo calcula um corredor no mapa e anima uma alabarda que sai de uma parede, cruza até a oposta e recua; a extensão respeita a visão do cliente em 2D/3D. Teto Esmagador envia `area_sala:true` e anima a queda nas casas visíveis da sala em 2D/3D. O `trap_result` é privado de quem foi atingido;
> `alvos` diz de quem é o gemido (prisioneiro = `"__prisioneiro__"`).
>
> **`armadilha_impacto`** (`tipo_id`, `alvo_id`, `alvo_tipo`, `pos`, `sucesso`, `aplicada?`) — broadcast
> público com resultado do teste para animações condicionadas; o Buraco publica sucesso e falha,
> e a falha sincroniza o som seco da queda com o início do tombo.
> Fosso com Estacas e Fosso com Estacas Envenenadas tocam `fosso_estacas` no disparo;
> se o veneno da variante envenenada for realmente aplicado, o servidor publica
> `armadilha_veneno_impacto` e o cliente toca o chiado `fosso_veneno` na posição do alvo.
>
> **`item_impacto`** (`item_id`, `pos`, `area`) — broadcast público emitido no ramo de área de
> `_monster_throw_item` (granada do Soldado), antes dos saves. O arremesso de monstro não tem
> `attack_feedback`; o do herói não precisa disto (o `impact` da CombatScene já traz o `item_id`).

> `game_state` inclui `corpses` (cadáveres) e `armadilhas` (colocáveis — ver
> abaixo). `animar_result` traz
> `resultado`/`rolagem`/`d10_dezena`/`d10_unidade`/`chance`/`zona_hostil`/`animados`.
> Cada jogador em `game_state.players[]` também traz `facing` (`[dx,dy]`,
> ausente até o 1º passo — ver "Peão vira na direção do movimento" abaixo).

> **Popup de resultado de armadilha:** ao cair numa armadilha (buraco
> procedural genérico de `self.traps` ou qualquer uma das 8 do catálogo
> `ARMADILHAS`), o servidor manda `trap_result` (`send_to`, nunca broadcast —
> só quem foi afetado recebe) com `nome`/`icone`/`sucesso`/`dano`/`metade`/
> `descricao`/`efeitos_extra`/`tick`. Disparado em 4 pontos:
> `_verificar_trap_procedural` (buraco de sala), `_disparar_armadilha`
> (armadilha de 1 alvo), `_aplicar_armadilha_area` (Mina Terrestre/Nuvem de
> Gás — cada alvo atingido recebe o seu), e `_processar_efeitos_armadilha_turno`
> (tick de dano progressivo da Incendiária, com `tick:true`). Roteamento vai
> pro próprio jogador, ou pro `rescuer_pid` se o alvo for o prisioneiro
> (monstros/servos animados não recebem — sem cliente). Cliente: `game.js`
> abre `#trap-overlay` ~1,2s depois do evento (dá tempo da animação do dado
> terminar), com fila simples pra disparos simultâneos; fecha por botão, clique
> fora, ou Esc; tema de perigo (borda vermelha), com som curto só na falha.

> **História (slides):** os campos `intro`/`outro` da campanha e de cada fase
> aceitam string (legado) **ou** objeto `{slides:[{text?,image?,fit}], audio?}`.
> O servidor normaliza (`_story_norm`/`_story_beat`) e envia o beat
> `{key, slides, audio}` em `game_state.campaign.story` (abertura),
> `city_state.campaign.story` (encerramento) e `game_over.story` (final).
> Imagens/áudios ficam em `assets/story/` (servida) e são referenciados por
> caminho. Cliente: `renderStory` (slideshow layout A + áudio em loop).

> **Portas/salas trancadas:** `game_state.tiles` usa `DOOR=2` nas entradas das
> salas; cada `room` traz `locked` (bool) e `doors` (`[[x,y],…]`). Porta fechada
> bloqueia movimento, LOS e a revelação de névoa do interior. `game_state.revealed`
> lista tiles revelados temporariamente por Clarividência (visibilidade ao vivo de
> monstros, mesmo através de portas fechadas). Servidor: `_is_closed_door`,
> `_blocks_tile`, `_tile_in_locked_room`, `door_rooms`, `magic_reveal`,
> `handle_open_door`; cliente: `GS.doorSets(state)`, `TILE_DOOR`, `drawDoor2D`,
> `doorMeshes` (3D).

> **Objetivos com recompensa:** cada objetivo (`objectives.primary` e cada
> `objectives.secondary[i]`) aceita `xp` (int — total dividido igualmente entre os
> heróis vivos, `max(1, xp//vivos)`) e `reward { gold, items:[{id}] }` (ouro
> dividido; itens largados num único baú via `_spawn_chest` em casa livre perto do
> grupo). Campos ausentes usam o padrão antigo (secundário 50 XP/25 ouro; principal
> sem extra). As recompensas são concedidas ao cumprir o objetivo **principal**
> (`_conceder_objetivo_reward`); a fase só termina quando um herói clica em
> "Encerrar missão" (`encerrar_missao` → `handle_encerrar_missao`).
> `game_state.mission_complete_pending` sinaliza esse estado. No editor: é possível
> **deletar salas** (mantendo ou limpando o chão) e definir XP/recompensa por
> objetivo (principal e secundários).

> **Decorações (`game_state.decorations`):** objetos colocáveis no editor que
> ocupam a área definida por `size:[w,h]` + `facing` (giro 90°). Catálogo
> autoritativo `DECOR_TYPES` (server.py, 122 tipos) com `alto`/`pisavel`/`loot_capaz`/
> `special`. Decorações sólidas bloqueiam movimento (entram em `_blocks_tile` via
> `_decor_block_tiles`); as **altas** ocluem a revelação de névoa por raycast
> (`_tall_oclui_caminho` em `_reveal_around`). **Fogueira** (`special:campfire`,
> pisável): 1d4 de fogo a quem entra (heróis e monstros — `_aplicar_fogueira_se_pisar`
> após cada commit de passo). **Fonte** (`special:fountain`): `interagir_decor` dá
> `garrafa_agua` e gasta 1 `charges`. **Moita espinhosa** (`moita_espinhosa`, 1×1, pisável): quem entra sofre 1 de dano físico e, na 1ª moita do turno, perde 1 do movimento (`_apply_thorn_bush_entry_penalty`; começar o turno sobre ela também desconta 1); voo ignora. Empurrão/arrasto não espeta (`aplicar_espinhos=False`). `poco_balde` ocupa 2×2, é alto e sólido;
> fornece água até consumir suas 10 cargas iniciais e usa `poco_balde.png`/`.glb`.
> Cercas da fazenda são módulos 1×1 giráveis com PNG/GLB próprios: `cerca_reta` e
> `cerca_curva` bloqueiam; `cerca_quebrada` permite passagem. `porteira_fechada`
> bloqueia e `porteira_aberta` permite passagem; ambas têm placa PASTO e dobradiças.
> `celeiro_medieval` ocupa 4×4, é alto e bloqueia passagem; tem miniaturas PNG/GLB próprias.
> `mansao_medieval` ocupa 4×4, gira, é alta e bloqueia passagem; sua imagem e seu modelo estão em `assets/objetos/mansao_medieval.png` e `.glb`. Fonte editável: `mansao_medieval.blend`, gerada por `tools/create_mansao_medieval.py`; exportação do GLB por `tools/export_mansao_medieval.py`.
> `barril_piche` é uma decoração 1×1 baixa e sólida. Um efeito de fogo que a atinja
> ou alcance uma das quatro casas laterais a detona: 3d6 de fogo numa área quadrada
> 5×5 (diagonais incluídas), Reflexos CD 15 para metade; atinge aliados e inimigos.
> O barril some, e a área deixa piche em chamas por 4 rodadas completas a partir da
> seguinte, com dano/condição normais de piche em chamas. Fogo decorativo adjacente
> e zonas de fogo persistentes também detonam o barril. Explosões registradas
> também o detonam quando a área cobre sua casa; a regra de 3d6 e a zona de
> piche em chamas é mantida. PNG/GLB próprios em
> `assets/objetos/barril_piche.*`. A explosão visual é um impacto radial de fogo
> centrado no barril, cobrindo o raio 2; depois, o fogo persistente fica visível.
> `barril_polvora` é uma decoração 1×1 baixa e sólida. Fogo direto, fogo em uma
> das quatro casas laterais, fontes fixas de fogo ou zonas de chamas persistentes
> a detonam. Também detona quando a casa dele está dentro da área de uma explosão
> registrada, como granada, mina, munição explosiva, explosão mágica ou explosão de
> outra decoração. Explosões em cadeia atingem barris dentro da área, com limite de
> profundidade 2. O dano continua 6d6 físico em área quadrada 9×9 (raio 4, diagonais
> incluídas), Reflexos CD 15 para metade; atinge aliados e inimigos. O barril some,
> não deixa fogo e anuncia fuligem temporária nas casas atingidas. A explosão reutiliza
> a animação da Mina Terrestre, expandindo o clarão e a onda até cobrir o raio 4.
> PNG/GLB próprios em `assets/objetos/barril_polvora.*`.
> `barril_destilado` é uma decoração 1×1 baixa e sólida que reutiliza a miniatura e o
> modelo 3D de `barril`. Cada instância recebe 10 frascos idênticos sorteados entre
> rum, hidromel e absinto; um item de bebida configurado escolhe o tipo. Retirar itens
> reduz a explosão: com 6–10 frascos restantes, fogo causa 2d6 de fogo em 5×5;
> com 1–5, causa 1d6; vazio, não detona. Reflexos CD 15 reduz à metade. Fogo direto,
> fogo lateral, fontes fixas e zonas persistentes ativam; uma explosão registrada
> também detona se cobrir a casa. As faixas de 2d6/1d6 seguem a quantidade restante;
> vazio, permanece inerte. A explosão consome o barril e o loot restante, e as chamas
> podem encadear reações de fogo. A explosão visual
> também é radial, centrada no barril e dimensionada para o raio 2.
> `barril_cerveja` é uma decoração 1×1 baixa e sólida, sem interação; usa a arte
> `assets/objetos/barril_cerveja.png` e o GLB colorido `assets/objetos/barril_cerveja.glb`,
> derivado da referência `assets/itens/barril_de_cerveja.png` sem alterar o GLB original.
> `galinheiro` ocupa 2×2, é alto e bloqueia passagem; inclui três ninhos frontais
> com ovos e usa miniaturas PNG/GLB próprias.
> `cabana_rustica` ocupa 3×3, é alta e bloqueia passagem; tem troncos, varanda
> coberta e chaminé, com miniaturas PNG/GLB próprias.
> `choupana_palha_escura` ocupa 3×3, é alta, sólida e rotacionável; tem estrutura
> elevada de madeira trançada e telhado de palha escura, com `.blend`, PNG e GLB próprios.
> `cabana_palha_velha` também ocupa 3×3, é alta, sólida e rotacionável; tem planta
> circular, parede de trama vegetal e telhado cônico de palha envelhecida, com
> reparos aparentes e `.blend`, PNG e GLB próprios.
> `lago_patos` ocupa 3×3 e bloqueia passagem sem ocluir visão; tem margem rasa
> alinhada ao piso, água, pedras, juncos e patos-reais com formas mais naturais.
> Usa miniaturas PNG/GLB próprias; `DECOR_GLB_GROUND_Y` enterra levemente a borda
> para a superfície da água ficar junto ao plano do tabuleiro.
> **Containers** (`loot:{gold,items}`, qualquer tipo exceto fogueira):
> `interagir_decor`→`decor_loot`→`take_from_decor` (reusa o
> painel de baú via `abrirPainelLoot`; servidor re-envia `decor_loot` após cada take
> p/ atualizar o painel). Footprint resolvido por `_decor_tiles`/`_decor_tiles_at`
> (espelhado no cliente `GS.decorTilesOf` e no editor `decorTilesAt`). Render: 2D
> emoji + 3D geometria procedural (`DECOR_3D`/`decorMeshes`, preparado p/ GLB).
> `saco_grao`, `caixa_ferramentas`, `barril_cerveja` e `mesa_banquete_luxo` são lootáveis (`loot_capaz=True`), sem conteúdo padrão; o editor permite configurar ouro e itens neles.
> Decorações `special:wall` ficam na face da parede e não ocupam o chão; `tocha_parede`
> combina `assets/objetos/tocha_parede.png` com o loop GLB de `chama_viva.glb` no 3D.
> `cocho` é uma decoração baixa 2×1, sólida, girável e sem interação; o PNG transparente
> e o GLB ficam em `assets/objetos/cocho.png` e `assets/objetos/cocho.glb`.
> `barraca_mercador` ocupa 2×2, é alta e sólida; tem toldo listrado, balcão,
> cestos de frutas e pães e balança de pratos. `cestos_feira` ocupa 1×1 e pode
> ser colocado à parte. Ambos são decorativos e têm PNG/GLB próprios.
> `barco_medieval` é uma decoração baixa, sólida e girável de 2×1; `navio_medieval`
> ocupa 3×2, é alto, sólido e girável. Ambos não têm interação nem loot e usam PNG/GLB
> próprios em `assets/objetos/`, com fontes Blender em `tools/create_*_medieval_glb.py`.
> `saco_grao` e `caixa_ferramentas` são props 1×1 sólidos e sem interação, com PNG/GLB
> próprios em `assets/objetos/`. `ancinho` e `forcado` são peças altas 1×1; `balde_agua_chao`
> é um balde decorativo 1×1 com água visível, sem cargas ou interação. Seus assets ficam em
> `assets/objetos/` como PNG transparente e GLB.
> `gruta_parede` é um relevo mural 1×1 com imagem de gruta entre rochas; não é portal
> nem entrada jogável e usa PNG/GLB próprios com transparência.
> `braseiro_parede` também usa o loop GLB de `chama_viva.glb`, com tigela suspensa de ferro.
> `chama_viva` causa 2d4 de dano de fogo ao entrar e no início de cada turno que a criatura começar sobre ela; também afeta criaturas voadoras. O dano de permanência é aplicado pelo prólogo comum de início de turno, junto das zonas persistentes.
> `pira_chamas` ocupa 1×1, bloqueia passagem e usa GLB com três línguas de fogo animadas sobre lenha carbonizada; é decorativa, sem dano.
> `vitral_templo` é uma decoração de parede com PNG/GLB próprios, arco de pedra e painéis de vidro colorido.
> `gargula_pedra` é uma decoração de parede 1×1, encaixável em qualquer face de parede, com PNG/GLB próprios e sem efeito mecânico.
> `sino_ritualistico` ocupa 1×1, bloqueia passagem e usa miniaturas PNG/GLB próprias, com campânula de bronze e suporte entalhado.
> `estatua_divindade` ocupa 1×1, é alta e sólida, sem efeito mecânico; usa miniaturas PNG/GLB próprias com figura serena em túnica, halo e pedestal de pedra.
> `monte_ossos` é decoração 1×1 baixa e atravessável, sem loot por padrão; usa
> `assets/objetos/monte_ossos.png` no editor/2D e `assets/objetos/monte_ossos.glb` no 3D.
> `bola_corrente` ocupa 1×1 e bloqueia movimento; `grilhoes_parede` é parede e
> não ocupa o chão. Ambas têm miniaturas PNG/GLB próprias.
> `tronco_musgo` ocupa 2×1, pode ser girado, bloqueia movimento e usa miniaturas
> PNG/GLB próprias para o editor/2D e o tabuleiro 3D.
> `moita_espinhosa` ocupa 1×1 e permite passagem; ao entrar, causa 1 de dano
> físico e consome 1 ponto do movimento total na primeira moita do turno
> (criaturas voadoras ignoram os espinhos). `capim_alto` ocupa 1×1 e é
> atravessável. Ambos têm miniaturas PNG/GLB próprias.
> `moita` é uma decoração verde densa de 1×1, alta e sólida, sem efeito
> mecânico; usa miniaturas PNG/GLB próprias.
> `tronco_podre_fungos` ocupa 2×1, e `tocos_alagados` ocupa 1×1; ambos bloqueiam
> movimento e têm miniaturas PNG/GLB próprias.
> `juncos` ocupa 1×1 e permite passagem; `raizes_torcidas` ocupa 2×1,
> bloqueia passagem e pode ser girada. Ambos têm miniaturas PNG/GLB próprias.
> `estalactites_estalagmites` ocupa 1×1, é alta e bloqueia passagem; `fenda_fumegante`
> ocupa 1×1, é atravessável, puramente visual e tem vapor animado em loop.
> `geiser_lava` ocupa 1×1, permite passagem e aplica 1d8 de fogo no início do turno
> de quem ainda estiver sobre a casa (heróis, monstros, servos e refém; voo ignora).
> No GLB, a cratera fica em repouso por cerca de quatro segundos entre erupções
> curtas de lava; tem miniaturas PNG/GLB próprias.
> `fumarola` ocupa 1×1, permite passagem e, no começo da vez, empurra quem estiver
> sobre ela 1 ou 2 casas a cada intervalo configurável de 1 a 12 rodadas (padrão: 2;
> criaturas voadoras ignoram). O vapor irrompe em rajadas no GLB.
> `cacto_deserto` ocupa 1×1 e bloqueia passagem; `ossos_semi_enterrados` ocupa
> 1×1 e permite passagem. Ambos têm miniaturas PNG/GLB próprias.
> `arbusto_seco` ocupa 1×1, bloqueia passagem intacto e tem miniatura visual 30% maior; `capim_amarelado` ocupa 1×1
> e permite passagem. Ambos têm miniaturas PNG/GLB próprias.
> `estatua_soterrada` ocupa 1×1, é baixa, bloqueia passagem e exibe a cabeça
> de uma estátua antiga emergindo da areia; tem miniaturas PNG/GLB próprias.
> `rochas_rachadas` ocupa 1×1, é baixa e permite passagem; reúne placas de
> pedra partidas com fissuras escuras em miniaturas PNG/GLB próprias.
> `rocha_grande` ocupa 2×2, é alta e bloqueia passagem; uma massa única de pedra
> marrom com miniaturas PNG e modelo GLB próprios.
> `ninho_abutres` ocupa 1×1, é baixo e permite passagem; mostra galhos secos,
> ovos e um abutre pousado em miniaturas PNG/GLB próprias.
> `arco_pedra_deserto` ocupa 3×3, é alto e permite passagem; forma um marco de
> arenito erodido com abertura central, cascalho e miniaturas PNG/GLB próprias.
> `pedra_sacrificio` ocupa 2×2, é alta e bloqueia passagem; traz um altar de
> granito gasto, marcas rituais, velas apagadas e uma clareira de musgo e folhas.
> `oasis_pequeno` ocupa 4×4, é alto e bloqueia passagem; reúne água, pedras e
> três palmeiras em uma única miniatura PNG/GLB.
> `acampamento_abandonado` ocupa 2×2, é alto e bloqueia passagem; mostra lona
> rasgada sobre estacas partidas e uma fogueira fria de cinzas, pedra e carvão.
> `ruinas_pedra` ocupa 2×2, é alta e bloqueia passagem; reúne colunas partidas,
> trechos de muralha e escombros em miniaturas PNG/GLB próprias.
> `esqueleto_tiranossauro` ocupa 4×2, é baixo e sólido; mostra um grande fóssil
> tombado com crânio aberto, costelas, membros e cauda em miniaturas PNG/GLB próprias.
> GLBs com terra/areia própria usam `DECOR_GLB_GROUND_Y` no cliente para alinhar
> o plano do terreno ao piso, soterrando a base inferior. O carregamento mantém
> a elevação local do placeholder; o alinhamento acompanha a escala vertical.
> Validação em `validar_dungeon`; catálogo exportado p/ o editor via
> `export_catalog.py`. Testes: `tools/test_decoracoes.py`, `tools/test_decor_roundtrip.py`.

> **Sombra dos objetos (penumbra):** o servidor não revela a casa cuja linha de visão um
> objeto corta — decoração sólida (`_decor_block_tiles`, via `_tem_linha_de_visao`), alta
> (`_tall_oclui_caminho`) ou material opaco (entulho). Antes isso ficava no mesmo preto da
> névoa de sala nunca visitada. Agora `GS.sombraDeObjetos(state, hero, raio)` (puro,
> `src/gameState.js`) devolve as casas de chão no raio do herói com visão livre **só por
> parede/porta** (`hasLineOfSight(..., ignorarObjetos=true)`, espelho de `ignorar_objetos`)
> que a visão completa ou o traçado alto barram — excluindo a própria casa do objeto, sala
> trancada e `revealed` — e qual objeto tapa cada uma (`{tipo:'decor'|'material', id}`).
> `_altoOcluiCaminho` usa `_pyRound`: o `round()` do Python arredonda .5 para o par e o
> traçado tem de bater casa a casa. `game.js`: `_sombraObjetos` (cache por estado+posição+
> raio; vazio para Mestre/mesa de teste) → `_desenharSombraObjetos2D` (logo após a névoa:
> silhueta cinza-azulada hachurada sobre o preto, escurecimento sobre casa já explorada) e
> `_renderSombraObjetos3D` (placas hachuradas em `g3.sombraGroup`, reconstruídas só quando a
> assinatura muda); tooltip "🌑 Visão bloqueada — {objeto} tapa…" (`_sombraTooltipHTML`,
> no 3D via `get3DTilePlane` porque casa nunca vista não tem malha). Mostra o formato do
> chão, nunca o conteúdo. Por herói: cada jogador vê a própria sombra. Teste de paridade
> cliente×servidor: `tools/test_sombra_objetos.py`.
>
> **Três níveis de visão por objeto (sem campo novo — derivado de `pisavel`/`alto`):**
> **livre** (pisável: fogueira, placa, brasa, chão) não bloqueia nada; **baixo** (sólido e
> não alto: barril, mesa, cama, baú, altar, trono, grades, gaiola, lápide, mesa de tortura).
> `grades_prisao` usa `assets/objetos/grades_prisao.png` com fundo transparente no editor/2D
> e `assets/objetos/grades_prisao.glb` no tabuleiro 3D.
> barra o **passo** mas NÃO a visão nem o tiro — antes `_tem_linha_de_visao` bloqueava com
> todo `_decor_block_tiles`, contra o que a doc sempre disse, e o barril fazia sombra de
> coluna; **alto** (coluna, estante, árvore, cripta, casa, lareira, carroça) bloqueia visão e
> tiro, e só ele (mais o entulho) projeta a penumbra. Cliente espelha em `_losBlocks`.
> **Meia cobertura:** `_cobertura_baixa_bonus(atacante, alvo, alvo_tile)` (`COBERTURA_BAIXA_CA`
> = +2) quando a linha supercover do ataque passa por um objeto baixo numa casa
> **intermediária** (corpo a corpo adjacente nunca tem; quem está no ar não dá nem recebe);
> aplicada em `handle_attack`, `_throw_item_alvo` e `_execute_one_monster_attack`, com a
> narração `narracao.cobertura_baixa`. Espelho `GS.coberturaBaixa` alimenta a linha "🛡️ Meia
> cobertura" no tooltip do monstro (2D/3D, `_coberturaTooltipHTML`). Reclassificados:
> `mesa_tortura` baixa, `lareira`/`carroca` altas (`editor_catalog.js` editado à mão nos 3
> campos). Teste: `tools/test_sombra_objetos.py` [2], [6]–[8].
>
> **Visão por objeto (editor):** cada decoração colocada aceita `visao` (`livre`|`baixo`|
> `alto`, `DECOR_VISAO_NIVEIS`); ausente = padrão do tipo (`decor_visao_padrao`: alto →
> alto, pisável → livre, sólido → baixo). `decor_visao(d, meta)` é o ponto único: alimenta
> `_rebuild_decor_index` (`_decor_tall_tiles` ← alto, `_decor_low_tiles` ← baixo, a cobertura
> lê este último) e o payload (`_serializar_decoracoes` manda `visao` e o `alto` **efetivo**,
> então `_losBlocks`/sombra do cliente não mudaram; `GS.coberturaBaixa` lê `visao`). **Só a
> visão muda:** `_decor_block_tiles` (movimento) segue vindo de `pisavel` do tipo. Validado em
> `validar_dungeon`, preservado em `load_authored_dungeon`. Editor (`tools/editor.js`):
> seletor "👁️ visão" no painel da decoração (fora das de parede), `VISAO_NIVEIS` salvo/
> carregado em `buildJSON`/`loadJSON`; "padrão do tipo" apaga o campo. Teste:
> `tools/test_sombra_objetos.py` [9] (inclui sincronia dos níveis editor×servidor).

### Armadilhas colocáveis (`game_state.armadilhas`)
Sistema distinto das `traps` de masmorra. Cada item: `id`, `tipo`, `pos:[x,y]`,
`icone`, `nome`, `visivel`, `ativada`, `aliada` (criador é jogador), `so_luccas`.
Tipos em `ARMADILHAS` (server.py): `buraco`, `armadilha_urso`, `fosso_estacas`,
`rede`, `armadilha_incendiaria`, `mina_terrestre`, `fosso_envenenado`, `nuvem_gas`.
Save de Reflexos (gás = Fortitude); persistência/visibilidade por tipo; dano
progressivo (incendiária) tica em `_processar_efeitos_armadilha_turno`; `fosso_envenenado`
reusa `_aplicar_veneno`; `nuvem_gas` reduz CON via `_reduzir_con_temporario`.
Na falha do save do `buraco`, o servidor continua aplicando `perder_movimento`; o
cliente anima a queda não letal e o retorno do peão em 2D/3D via
`CombatScene.startFall`/`fallPoseFor`, sem alterar HP nem morte. O servidor também
publica `armadilha_impacto`; quando o save falha, o cliente toca `buraco_queda`
sincronizado à descida, sem afetar o som de outras quedas.
No `fosso`, a falha aplica o estado `fosso_oculto` e publica `armadilha_disparo`
antes do `trap_result` privado. O cliente abre um vão vazio em 2D/3D e usa
`CombatScene.startPitFall` por 900 ms: o peão desce e some; depois os filtros mantêm a peça oculta até o
servidor limpar `fosso_oculto` no fim da rodada perdida. O cliente registra o
início por herói para `armadilha_disparo` e `trap_result` não reiniciarem a queda
quando o popup chega depois dos 900 ms; libera esse registro quando o estado do
servidor remover `fosso_oculto`. A vez perdida é consumida automaticamente em
`_activate_initiative_actor`, sem exigir encerramento manual ou abrir a fase de servos.
Na queda do fosso, `CombatScene` conserva a pose terminal invisível até
`endPitFall`, sem restaurar materiais ao expirar os 900 ms. A trava visual só
é liberada pelo primeiro `gameState` posterior ao disparo que remova `fosso_oculto`;
o próprio disparo público já confirma a queda, sem exigir estado intermediário oculto.
O `trap_result` do fosso é só informativo: não inicia/reinicia animação, inclusive no
sucesso ou em dano letal sem ocultação. Em 3D a raiz inteira é ocultada ao terminar a descida,
incluindo base e acessórios, independentemente do cache de entidades. Em 2D
a trava também cobre o intervalo entre o evento e o estado autoritativo.
Regressões: `tools/test_fosso.py` (iniciativa) e `tools/test_fosso_visual.js`
(handlers reais, queda vertical, fim da condição, sucesso e deduplicação).
Nos `fosso_estacas` e `fosso_envenenado`, o cliente anima a abertura do piso e a
subida das estacas em 2D/3D; o fosso envenenado acrescenta brilho verde nas
pontas e névoa tóxica breve. Um aviso público de impacto inicia a queda curta do
alvo apenas quando ele falha no save. Os efeitos mecânicos existentes não mudam.
Na `armadilha_urso`, as mandíbulas fecham no alvo se ele falhar, ou ao lado dele
se escapar; faíscas e a reação curta de queda comunicam o impacto sem prender
visualmente o peão após o fim do disparo.
Na `rede`, a malha sobe e se abre antes de cair sobre o alvo; na falha, fecha-se
ao redor do peão, e no sucesso cai vazia para o lado. A perda da rodada continua
sendo aplicada pelo fluxo existente da armadilha. O disparo público também toca
`rede` no impacto da animação (240 ms): estalo da mola, sopro da malha e cordas
tensionando; o som toca mesmo quando o alvo passa no teste, pois representa o
mecanismo disparando.
No `bau_engolidor`, a transição autoritativa de `bau_engolido:false` para `true`
no `game_state` toca `bau_engolir` na posição do baú: abocanhada, sucção curta e
gole grave. O som é deduplicado por herói, compartilhado pela sala via as regras
de audibilidade do SoundBank, e não substitui a dor por perda de HP.
No `teto_esmagador`, o cliente toca `teto_esmagador` no impacto da animação
(240 ms): a queda de rocha do ataque do Elemental de Pedra seguida por uma
batida seca grave, posicionada no instante em que o teto chega ao chão.

---

**Chão Ilusório (`chao_illusorio`):** armadilha autorada somente em uma casa de
ponte com `FLOOR` diretamente abaixo e pelo menos 1 nível de desnível. Guarda
`ponte_id` e `pos`; Reflexos (CD padrão 14) permite atravessar. Na falha, usa a
tabela de dano de queda do desnível real, remove a tábua da ponte naquela casa
e coloca a criatura no piso inferior. O sucesso revela, mas mantém a armadilha
ativa para as próximas passagens. O servidor serializa as casas ainda existentes
da ponte em `pontes[].tiles`; cliente e pathfinding usam essa lista para mostrar
e bloquear corretamente a parte colapsada. Editor e `validar_dungeon` verificam
ponte vinculada, tipo de piso e altura inferior.

**Grade de esgoto (`grade_esgoto`):** no editor, clicar e arrastar seleciona
uma área retangular de qualquer tamanho. A decoração cria a própria cobertura
pisável, serializada como ponte vinculada ao ID da grade; o nível é o mais alto
dos pisos no contorno e cada casa coberta precisa ter `FLOOR` inferior. O piso
original e sua elevação permanecem sob a tampa. Ao confirmar a interação, a
abertura é permanente: toda a cobertura some de uma vez, todas as casas viram
buracos e ocupantes caem para o piso de suas próprias casas, com dano calculado
por desnível individual. O pathfinding aceita entrar em qualquer casa aberta e
resolve a descida no mesmo mapa. Saves antigos que colocavam a grade sobre uma
ponte manual continuam válidos. Asset: PNG de edição, GLB de jogo e fonte
Blender em `assets/objetos/grade_esgoto*` e `tools/create_grade_esgoto.py`.

**Parede acompanha a elevação do terreno (2026-10-04):** no 3D, cada parede sobe sozinha até o
chão mais alto das 8 casas ao redor (`nivelParede3D` em `game.js`; chão/porta, chão afundado não
rebaixa) — antes um platô de nível alto passava por cima do próprio muro. A faixa de terreno é
−1 a +40; cada nível continua usando o passo visual existente de 0,24 no 3D. O limite de voo (10)
é independente. A ferramenta **altura** do editor aplica o nível selecionado a uma área retangular:
arrastar entre dois cantos e soltar pinta todos os pisos, portas e paredes elegíveis naquela área. Em parede,
0 a +40 grava em
`alturas_parede` (`"x,y"` → nível, só parede), −1 ou apagar volta ao automático; selo "▮n" no mapa
do editor. O campo é **só visual** (as regras seguem lendo `elevacoes`): validado em
`validar_dungeon`, carregado em `load_authored_dungeon`, enviado no `game_state` (o 0 vai junto —
é ele que trava a parede ao lado de um platô) e na foto da masmorra. Escala e posição da malha são
aplicadas antes de `_prepararTileProxy` (que congela a matriz). Acompanham: colunas de canto
(crescem com a parede mais alta do bloco), rodapés, tochas e enfeites de parede (`elevacaoEnfeiteParede3D`: chão à frente, sem passar da
parede). Junto: a lápide do monstro passou `x,y` ao `obterFig` (ficava enterrada no platô, a do
herói já assentava) e o anel/partículas da morte nascem no topo do terreno. A escada, a bandeira
de saída e os anéis de início dos heróis assentam no topo da casa (`topoSuperficie3D`: platô ou
ponte). Testes: `tools/test_altura_parede.py`,
`tools/test_altura_parede_cliente.js`.

**Desnível conta como distância (2026-11-08):** cada nível de terreno vale 1 quadrado de distância (2 pontos de altura, a mesma escala do voo). `_altura_efetiva` devolve `piso × ALTURA_POR_QUADRADO_ALCANCE + altura de voo`; antes somava o nível cru aos pontos de voo e 2 níveis valiam 1 quadrado. À distância (armas, magias, arremessos) a subida sai do alcance (`_custo_vertical_terreno`). Corpo a corpo: `_degraus_corpo_a_corpo` tolera 1 ponto (voo baixo) e, acima disso, conta a subida em meio-quadrados exatos; adjacente e 1 nível acima só a lança (`_haste_vence_desnivel`), monstro com `reach` 2 ou o ogro com lança alcançam. Erro `erro.desnivel_corpo_a_corpo`. Linha de visão (`_tem_linha_de_visao` e o espelho `hasLineOfSight`): o raio vai do olho de quem olha ao corpo do alvo (`ALTURA_OLHO_NIVEIS` = 1 nível acima de cada piso); rente ao chão, a borda de um platô de 1 nível escondia o alvo em cima dele e o ataque à distância era recusado. Espelho no cliente: `custoVerticalTerreno`, `degrausCorpoACorpo`, `weaponCanReachTile`. **Efeitos de chão no 3D:** as animações de magia, armadilha, fumaça e sombra montam y fixo (chão de nível 0). `_elevarEfeitosChao3D` roda por último no quadro, antes do render, e soma a elevação da casa a cada peça em coordenada de mundo dos grupos cujo nome casa `_EFEITO_CHAO_RE` (`-animation`, `-fx`, `trap-fx-`, `fumaca-`, `sombra-`, `positive-`…); guarda o y que deixou, então não acumula entre quadros. **Grupo de efeito novo precisa de nome nesse padrão**; se ele já calcula a altura sozinho (segue o peão pela posição de mundo ou usa `topoSuperficie3D`), entra em `_EFEITO_CHAO_FORA`, senão sobe duas vezes. O fogo persistente e as labaredas vivas nascem com `elevacaoChao3D`; os marcadores de armadilha usam `topoSuperficie3D`. Testes: `tools/test_desnivel_alcance.py`, `tools/test_desnivel_alcance_cliente.js` e `tools/test_efeitos_chao_elevacao.js`.

**Sala trancada sem porta (2026-11-04):** só porta destranca sala, e monstro de sala trancada dorme (`_monstro_ativo_em_combate`). Sala com `locked` que nenhuma porta controla nunca abriria: o Cais perdeu as portas na redecoração e os monstros das salas 1 e 2 ficaram parados. `_destrancar_salas_sem_porta` (por `door_rooms`) a destranca em `load_authored_dungeon` e em `_foto_aplicar_sala`, então partidas salvas se consertam ao continuar; foto sem `door_rooms` não é tocada. O editor avisa com a regra R7 em `_validarDesign`. Teste: `python -X utf8 tools/test_sala_trancada_sem_porta.py`.

**Porta só onde o autor criou (2026-10-07):** o `buildWallDetails` punha arco de pedras, pilares, folha de porta de madeira e dobradiças em toda casa de chão com parede dos dois lados ao lado de uma sala (resto da era procedural), sem olhar as portas do mapa — 53 no Calabouço da Morte. Removido: porta é só a casa `DOOR` (`doorMeshes`). Teste: `tools/test_porta_so_onde_autor.js`.

## Classes de Personagem

`warrior`, `mage`, `rogue`, `cleric`, `ranger`, `paladin` — cada uma com 3 habilidades únicas.

---

## Renderização 3D (Three.js)

### Técnicas implementadas
- **Outline escuro** — clone BackSide escalonado ×1.075 (`isOutline:true`)
- **Blob shadow** — `CircleGeometry` com `depthWrite:false`, achatado em Z (`isGroundDecal:true`)
- **Halo pulsante** — `TorusGeometry` (`isPulseRing:true`) + `PointLight` (`isHaloLight:true`), animados em `startLoop3D`
- **OrbitControls** — esq: orbitar, dir: pan, scroll: zoom; `enableDamping=true` requer `controls.update()` a cada frame
- **Reset de câmera** — botão `⌂` + tecla `R`; vista isométrica SW 225°/52°

### Limites da câmera
```javascript
controls.minZoom        = 0.28;
controls.maxZoom        = 12.0;
controls.minPolarAngle  = 8  * Math.PI / 180;   // nunca abaixo do tabuleiro
controls.maxPolarAngle  = 82 * Math.PI / 180;
```

### Drag guard
`_orbitDragMoved` — previne clique em tile após arrastar câmera.

---

## Como Rodar

```bat
iniciar.bat          # encerra porta antiga, sobe o servidor, abre index.html no browser
```

Ou manualmente:
```bash
python server.py                  # serve PÁGINA + WebSocket em 0.0.0.0:8765
# abrir http://localhost:8765/index.html
```

> **Porta única:** `server.py` serve os arquivos do cliente (index.html, game.js,
> `src/`, `assets/`) na MESMA porta 8765 via `process_request` (allow-list +
> proteção contra path traversal) — não há mais `http.server` separado. Assim um
> único túnel HTTPS cobre página + `wss` no mesmo domínio (sem mixed content). O
> cliente infere o endereço de onde a página foi servida (`defaultServerUrl()` em
> `game.js`): `wss://<host>` se https, senão `ws://localhost:8765`.

Para jogar pela **internet** (link único para os amigos):
```bat
iniciar-online.bat   # ou: python online.py
```
Sobe o servidor + um túnel HTTPS (`cloudflared` recomendado, ou `ngrok http 8765`)
e imprime UM link `https://…/index.html` para compartilhar.

---

## Estado do Projeto (2026-05-26)

- Jogo totalmente funcional: mapa procedural, fog of war, combate, habilidades, baús, armadilhas, XP/level up, narração do GM
- Visualização 2D (canvas) e 3D (Three.js) com alternância em tempo real
- Peões 3D com geometrias custom, outline, sombra blob, halo pulsante para turno ativo
- OrbitControls com limites, reset de câmera (botão + tecla R)
- Sistema de cidade e loja de itens entre dungeons

> **Ficha na cidade (autoritativa):** cada card de herói em `screen-city` mostra a
> foto do rosto (3:4, `HERO_PORTRAIT_PATHS`). Clicar abre `abrirFichaCidade(pid)` —
> painel lateral ESQUERDO deslizante (`#ficha-cidade-panel`) com atributos
> (`renderConteudoAtributosFichaJogo`) + equipamento (8 slots de `player.gear`) +
> inventário (`player.bag`). O próprio herói equipa/desequipa (botão/clique) e
> organiza a bolsa por **arrastar-e-soltar** (reordenar; arrastar item p/ um slot
> equipa; arrastar do slot p/ a bolsa desequipa); outros heróis abrem em
> **só-leitura**. Usa o modelo AUTORITATIVO do servidor:
> `equip_from_bag`/`equip_offhand`/`unequip`/`reorder_bag`, com broadcast ciente da
> fase (`push_state_or_city` → `broadcast_city_state` na cidade,
> `push_state`/`game_state` na masmorra). Cliente: `_updateCityHeroBar` (fotos +
> clique), `renderFichaCidadeBody`, `_refreshFichaCidadePanel` (re-render ao chegar
> `city_state`), `_fcDropOnGear`/`_fcDropOnBag` (drag-and-drop). Teste do servidor:
> `tools/test_ficha_cidade.py`.

> **Jogos salvos — continuar de onde parou (2026-10-01):** não existe mais jogo rápido sem
> salvamento no cliente: a tela inicial pede apelido + servidor + senha pelo botão "Acessar minha conta", e os
> jogos ficam na conta ("Meus Jogos"). O handler `create_room` segue no servidor (editor e
> testes o usam). **Continuar pula a escolha de herói:** em `add_player`, conta com personagem
> vinculado (`_classe_vinculada`) vai para `_continuar_jogo_salvo`, que copia as magias salvas
> para a casca (senão o `start_game` recusaria mago/clérigo) e chama `select_class(...,
> anunciar=False)`; no jogo **solo** (`_jogo_salvo_solo`: 1 membro ativo, sem Mestre) manda
> `lobby_state` com `auto_start:true` (o cliente aprende pid e código e `handleLobby` retorna
> sem desenhar) e inicia. Em grupo, o lobby é sala de espera com os heróis já marcados.
> **Qualquer membro abre; os outros entram pelo Continuar:** `load_savegame` primeiro procura
> `sala_aberta_do_jogo_salvo` (SAVEGAMES_IN_USE + alguém conectado) e, se houver,
> `entrar_em_jogo_salvo_aberto`: lobby → `add_player`; quem caiu → `religar_heroi`/
> `religar_mestre` (extraídos do `rejoin`, que os usa); partida na cidade →
> `entrar_com_jogo_em_andamento` (ficha por `_montar_heroi`, extraído do `start_game`); grupo
> na masmorra → chega com `fora_masmorra={"rodadas_restantes":0}` e desce na próxima rodada.
> Ao religar, o pid da conexão vira o antigo e **`ACCOUNTS_ONLINE` acompanha** (senão o
> `finally` não libera a conta). Sem anfitrião conectado, quem chega assume
> (`_assumir_anfitriao_se_vago`), exceto quando o anfitrião é o Mestre. `try_open_savegame_room`
> desliga e remove a sala velha sem ninguém do mesmo jogo. `city_state` traz `code` (quem cai
> direto na cidade grava a sessão de reconexão por ele). **A ficha só é salva na cidade:** com o
> grupo na masmorra, `_checkpoint_savegame` não grava a ficha de quem está lá dentro (só de quem
> está `fora_masmorra`), senão loot de masmorra inacabada ficava salvo e dava para repetir o
> saque. A masmorra em si é salva pela **foto** (ver abaixo), que guarda sala e fichas juntas.
> **Jogador NOVO com a partida em andamento:** `join_room` num jogo salvo em `city`/`playing`
> passa por `entrar_com_jogo_em_andamento`; sem personagem, vai para a sala de espera
> `GameRoom.aguardando` (FORA de `players`/`connections`: não recebe `game_state`/`city_state`,
> que o arrancariam da tela de heróis; `send_to` o alcança pelo `ws` guardado lá). Recebe um
> `lobby_state` só dele (`_enviar_escolha_tardia`: `entrada_tardia`, `host:null`,
> `taken_classes` = heróis na sala + membros ausentes). `select_class`/`handle_set_known_spells`
> operam sobre a casca do lobby OU da espera; com a classe (e 2 magias p/ mago/clérigo)
> `_tentar_entrada_tardia` o leva para dentro. Com votação, espera com `classe_pedida`; a
> aprovação em `handle_campaign_vote` o faz entrar, e o voto só manda `lobby_state` com
> `phase=="lobby"`. O `finally` da conexão limpa a espera. Cliente: `handleLobby` soma
> `taken_classes` e mostra `ui.selecao.entrada_tardia`; `csUpdateLobbyBar` esconde o
> botão de Mestre. Spec em
> `docs/superpowers/specs/2026-10-01-salvar-aventura-design.md`. Teste:
> `tools/test_continuar_jogo.py` (66, pelo `server.handler` real).

> **Foto da masmorra — continuar DENTRO da masmorra (Etapa 2, 2026-10-01):** a cada virada de
> rodada (`_advance_initiative` → `_gravar_foto_rodada`, via `_isolar_sync`) o jogo salvo ganha
> `dungeon_snapshot`: os campos de sala + a ficha inteira de cada herói por `class_id` + o mapa
> `pids` (pid desta sessão → classe). **Não grava** fora de jogo salvo, na sala de teste, fora
> de `playing`, com janela pendente (`_FOTO_JANELAS` + `improviso_pendente`) nem sem nenhum
> herói conectado (senão a masmorra seguiria girando e gravaria o grupo fora do tabuleiro).
> **Formato:** `foto_empacotar` = JSON etiquetado (`$set`/`$tup`/`$map`, `_foto_codificar`;
> tipo desconhecido levanta `FotoNaoSerializavel`) → gzip → base64; o resumo (`onde`,
> `rodada`, `masmorra`, `masmorra_nome`, `versao`, `gravado_em`) fica FORA da compressão para
> "Meus Jogos" ler sem abrir (`_resumo_foto` em `list_savegames`). ~16–42 KB por foto.
> **Campo novo em `GameRoom` precisa entrar em `FOTO_SALA_CATEGORIAS`** (foto / foto_pid /
> herois / jogo_salvo / derivado / conexao / janela / efemero / constante / teste) — o
> `test_salvar_masmorra` [2] varre a classe e fica vermelho com atributo sem categoria. Dict
> chaveado por pid vai em `foto_pid`; índice reconstruível é `derivado` (os `_rebuild_*`).
> **Ids:** `new_id()` recomeça a cada boot e é compartilhado por jogadores/monstros/baús, então
> `foto_renomear_ids` troca todo `id_N` (inclusive dentro de texto composto e em chaves) — pid
> antigo de herói vira o pid da conexão nova; o resto, id novo. **Retomar:**
> `try_open_savegame_room` pendura a foto em `_foto_pendente`; `start_game` despacha pelo
> `onde`. `"masmorra"` → `_retomar_masmorra`: confere a grade da masmorra autorada
> (`_foto_conferir_arquivo`; mudou/sumiu → `_descartar_foto` + `erro.foto_masmorra_descartada`),
> aplica a sala (`_foto_aplicar_sala`), sobrepõe a ficha mantendo `id`/`name`/`slot`, monta a
> iniciativa e entra pelo MESMO caminho da entrada normal (`enter_dungeon` + 3 s de transição,
> `_finalizar_intro_masmorra(..., retomada=True)`), narrando só `narracao.a_aventura_continua`
> (o `gm_log` não é salvo). **Grupo incompleto:** basta 1 herói da foto presente; o ausente
> entra como quem caiu (`connected=False`, `[-1,-1]`, conta em `account_by_pid`, casa em
> `_pos_retomada`) e `religar_heroi` o devolve à casa (`_casa_livre_retomada` se ocupada); quem
> não estava na foto chega com `fora_masmorra` 0. Nenhum da foto presente → grupo na cidade,
> foto guardada. **Quem cai na masmorra** guarda a casa em `_pos_ao_cair` (usada só pela
> retomada; o rejoin na mesma sessão a descarta e segue pela escada). **Cidade com masmorra
> aberta:** `_voltar_para_cidade` com `dungeon_generated` grava `onde="cidade_com_masmorra"`
> (`_gravar_foto_cidade`, só a sala); no Continuar, `_restaurar_masmorra_aberta` a devolve à
> memória e a próxima entrada a retoma. **A foto sai** (`_apagar_foto`) ao voltar à cidade com
> a masmorra encerrada, no `end_game`, ao emendar etapa e ao partir para outro destino.
> **Cliente:** cartão de "Meus Jogos" com "🗡️ Campo de Treinamento — rodada 4"
> (`_ondeParouHTML`); "💾 Salvar e sair" no ⚙️ (só com `tem_jogo_salvo`) → `salvar_e_sair` →
> `salvo_para_sair` → o cliente fecha a sessão e refaz o login com a senha da aba (código de
> login `em_uso` para tentar de novo enquanto a conexão velha fecha); herói que caiu com
> "⏳ aguardando {nome}…". **Aviso "💾 Progresso salvo":** `_avisar_salvo(onde)` faz broadcast
> `{type:"saved", where}` (numa tarefa à parte, porque as gravações são síncronas) no fim do
> `_checkpoint_savegame` **só com a sala na cidade** (na masmorra o checkpoint não guarda quem
> está lá dentro) e na **1ª** foto de cada visita à masmorra (`_ultima_foto is None`; na
> retomada ela já vem preenchida). O cliente mostra o selo `#aviso-salvo` no alto da tela, à
> parte do `#toast`; o da cidade (compras) no máximo 1 a cada 30 s, o da masmorra sempre.
> Provado no navegador com o servidor REINICIADO entre salvar e
> continuar: rodada, casa, PV, ouro, bolsa, 14 monstros, item no chão, baús e névoa idênticos.
> Teste: `tools/test_salvar_masmorra.py` (230; a seção [6] passa pelo `server.handler` real).
> Na conta, "Meus Jogos" separa saves em Solo/Multiplayer. Jogos novos persistem `play_mode`
> (seleção Solo/Multiplayer no formulário; Mestre força Multiplayer); saves antigos sem esse
> campo inferem Multiplayer por Mestre ou mais de uma conta vinculada, senão Solo. O botão de
> conta leva à lista privada após login; a lista mostra carregamento/erro com nova tentativa e
> saves encerrados informam o motivo e desabilitam "Continuar", deixando criar continuação.
> **Correção de visibilidade (2026-10-01):** a lista dentro de `.connect-panel` encolhia até
> altura 0 quando o formulário excedia a tela. Agora `.savegames-library` ocupa a área livre,
> separada de `.savegames-actions` (rolagem própria); listas em duas colunas no desktop e
> acima do formulário em telas pequenas. `index.html` atualiza o cache-buster do CSS.
> Reproduzido no navegador (0 px antes, 572 px após, viewport 1280×720); verificado também
> em 390×844, Continuar solo até a cidade e duas contas retomando o mesmo multiplayer,
> usando dados isolados na porta 8777, sem erros no console.

> **Capítulos e pontos de salvamento (2026-10-05):** cada jogo salvo é UM cartão em "Meus Jogos",
> com abas Solo | Multiplayer (`GS.agruparJogos`, puro; aba em `localStorage["lfh_aba_jogos"]`) e,
> em Multiplayer, "Que eu hospedo"/"Que eu participo". O documento do jogo segue sendo o estado vivo
> e guarda só o ÍNDICE `capitulos[].pontos[]`; o conteúdo de cada ponto vai para a coleção `pontos`
> da loja (`<sid>_<ptid>`, pasta `savegame_points/`) com a cópia de `CAMPOS_DO_PONTO`. Automáticos
> (`registrar_ponto(..., "auto", rotulo=…)`) na 1ª foto de cada visita à masmorra, a cada
> `PONTO_AUTO_RODADAS` (5) rodadas (no MESMO write da foto), ao voltar à cidade e no "Salvar e
> sair"; ficam os 3 mais recentes por capítulo. Manuais: `salvar_ponto {nome}` ("💾 Salvar agora"
> no ⚙️, resposta `ponto_salvo`), teto 10 por capítulo. Carregar/apagar ponto e "Novo capítulo" (o
> antigo "Continuar em sequência", que criava outro cartão) só pelo cartão, com o jogo FECHADO
> (`SAVEGAMES_IN_USE`) e só pelo anfitrião (`_anfitriao_do_jogo`: Mestre se houver, senão o dono);
> carregar guarda o estado substituído como "Antes de carregar" (`preservar` impede a rotação de
> apagar o ponto carregado). Arquivar é por conta (`arquivado_por`). Documento gravado nunca leva
> `T(...)`: o automático guarda um `rotulo` traduzido no cliente (`ui.save.ponto.<rotulo>`).
> Migração: `garantir_capitulos` (em `ensure_campaign_schema`) dá capítulo 1 + ponto "migrado" a
> jogo antigo; no boot, `migrar_continuacoes_para_capitulos` funde continuações antigas no jogo de
> origem — segue cadeias até a raiz, isola cada jogo num try/except (calcula tudo antes de gravar)
> e é idempotente mesmo após queda no meio. **Mestre fora da mesa (2026-10-06):** qualquer
participante abre um jogo com Mestre; sem ele, os monstros ficam na IA e um jogador é o anfitrião.
O Mestre que cai na cidade/masmorra passa o anfitrião a um jogador conectado
(`_mestre_saiu_passar_anfitriao`); ao voltar (`religar_mestre`) ou ao chegar a um jogo aberto sem
ele (`entrar_mestre_em_andamento`, ou o `add_player` no lobby) reassume Mestre e anfitrião. O
`game_start` enviado só a ele leva `pid` — fora do lobby o Mestre não está em `players[]` e o
cliente não acharia o próprio pid pelo nome. "Encerrar" encerra o capítulo: qualquer participante
(o Mestre inclusive) abre o próximo, e o jogo segue do Mestre; jogo encerrado não volta por ponto
de salvamento. Gerenciar pontos/capítulos com o jogo fechado continua só do Mestre. Teste:
`tools/test_mestre_substituto.py` (25). Fora de escopo: a Guilda segue por classe, sem voltar
> no tempo. Spec/plano em `docs/superpowers/{specs,plans}/2026-10-05-saves-organizados*`. Testes:
> `tools/test_pontos_salvamento.py` (79) e `tools/test_pontos_salvamento_cliente.js` (17).

> **Solo com grupo (2026-10-01):** no jogo salvo **Solo**, a tela de seleção marca de 1 a 6
> classes (`select_party`, só no lobby de um Solo novo, sem Mestre, só com a conta do dono;
> `lobby_state.grupo_solo` liga o modo) e o jogador controla todos. **Heróis por procuração:** o
> 1º herói tem o pid da conexão; os outros são entradas completas de `self.players` com pid
> próprio e `controlador` = pid da conexão — iniciativa, XP (já dividido pelos vivos), derrota,
> checkpoint e foto seguem sem mudança. **Quem age:** `GameRoom.heroi_da_acao(conexão, msg)`,
> chamado no `handler` antes do despacho: `msg.heroi` de herói desta conexão → ele; senão um
> extra desta conexão na vez → ele; senão a própria conexão. `heroi` de outro controlador →
> `erro.esse_heroi_nao_e_seu`. `MENSAGENS_DA_CONEXAO` (+ prefixos `mestre_`/`teste_`/`upload_`/
> `save_`/`load_`) nunca são traduzidas. Enquanto despacha, `pid` aponta para o herói e
> `_traduzido` guarda a conexão (restaurada no topo do laço e no `finally`). Checagem de
> anfitrião: `_eh_anfitriao(pid)` — **não a reescreva como `pid == self.host_pid`**: a forma com
> `in` existe para uma troca em massa desse padrão não a fazer chamar a si mesma. **Resposta:**
> `send_to(herói extra)` entrega na conexão do controlador, no idioma dela, e acrescenta
> `heroi: <pid do extra>` à mensagem — é assim que o cliente sabe de quem é um aviso privado.
> **Jogo salvo:** `members[conta]` mantém `class_id` (principal) e ganha `class_ids` (o grupo),
> gravados no `start_game` (`_vincular_grupo_solo`, também num Solo de 1 classe montado pelo
> `select_party`); `_continuar_jogo_salvo` recria as cascas (`_recriar_grupo_solo`, magias da
> ficha) e a foto mantém o `controlador` novo (`manter` em `_retomar_masmorra`). **Solo com
> grupo é fechado** (`_dono_grupo_solo`): outra conta não entra, e o `rejoin` ignora herói com
> `controlador` (senão quem soubesse o código tomava o "Pedro" pelo nome); Solo de 1 herói
> continua aceitando quem chega. **Queda/volta:** o `finally` derruba todos os heróis da conexão
> (extras primeiro, para o anfitrião não passar a um extra); `religar_heroi` religa os extras
> (`_religar_extras`) e põe cada um numa casa livre — `_casa_livre_retomada` procura em anéis
> uma casa de chão sem herói, monstro, baú ou objeto sólido. **Escada:** o herói que sai só
> espera — `_em_cidade` e o `skip` do `push_state` usam `_conexao_toda_fora` (todos os heróis da
> conexão fora); `_reentrar_masmorra` só manda `enter_dungeon` se a conexão inteira estava fora.
> **Cliente:** `connPid` = conexão; `myPid` = **herói em foco** (pula sozinho para o herói meu na
> vez, uma vez por turno; `GS.focarHeroi(pid)` troca à mão e emite `focoHeroi {pid, auto}`);
> `GS.meusHerois`/`temGrupo`/`ehMeuHeroi`/`cascaDaClasse`; com grupo, `send` acrescenta
> `heroi: myPid`; a sessão grava o `connPid`. Aviso que pede resposta (`_AVISOS_COM_RESPOSTA`:
> escolha de magia, Sorte, chamas, consentimentos de teleporte/metamorfose, posicionamento de
> ciclones) chegando com `heroi` de outro herói meu foca esse herói antes; enviada a resposta
> (`_RESPOSTAS_DE_AVISO`), o próximo `game_state` devolve o foco a quem estava (`_voltaFoco`,
> `focoHeroi {volta:true}`) — exceto se chegou outro aviso da fila, se o servidor recusou a
> resposta (`error`), se a vez trocou ou se o jogador trocou de herói à mão. Botões de anfitrião
> comparam `host` com a conexão (`GS.souAnfitriao(host)`), nunca com `myPid`. Cartões do HUD/
> cidade de heróis meus focam o herói (2º clique abre a ficha); `focoHeroi` centraliza a câmera;
> visão compartilhada sempre ligada no grupo. Seleção: `_csAlternarNoGrupo` (botão vira
> "Adicionar/Remover do grupo"), magias por herói via `setKnownSpells(ids, GS.cascaDaClasse(cls))`.
> Provado no navegador (servidor isolado na 8779): grupo de 3 montado pela interface, ficha do
> extra na cidade, vez passando entre os 3 com o foco junto, ação livre de outro herói fora da vez,
> Salvar e sair → Continuar de volta à masmorra com casas e PV idênticos. A escolha Solo/Multiplayer
> (`play_mode`) foi trazida do trabalho em andamento do autor só no trecho do servidor. Spec/plano
> em `docs/superpowers/{specs,plans}/2026-10-01-solo-com-grupo*`. Testes:
> `tools/test_solo_grupo.py` (72) e `tools/test_solo_grupo_cliente.js` (52).
>
> **XP e sons do grupo (2026-10-02):** o aviso de XP ao matar um monstro soma TODOS os meus heróis
> (`_ganhosXpMeusHerois`, "✨ +25 XP para cada um dos 3 heróis"), medindo em xp acumulado
> (`_xpAcumulado`, com `XP_POR_NIVEL_CLIENTE` = espelho do servidor) — antes a subida de nível
> zerava a diferença. Subir de nível de qualquer herói meu avisa (`_avisarNiveisDoGrupo`). O diff de
> sons (`_capturarSonsDeEstado`) descarta o `me` anterior quando o foco troca de herói (senão trocar
> o foco tocava equipar/moedas/nível) e toca "sua vez" quando a vez passa de um herói meu a outro.
> **Destaque do herói da vez** (todos com grupo, exceto onde dito): faixa central "Vez de Pedro" com
> o retrato quando a vez passa a um herói meu (`_destacarVezDeEstado`/`_mostrarBannerVez`,
> `#banner-vez`); cartão `.pcard.vez` com moldura dourada pulsante e rolagem até ele (em todos os
> modos); seta dourada sobre o peão da vez — no 3D um sprite PERMANENTE `g3.setaVez`, movido como a
> `haloLight` (não nasce/morre por turno), no 2D `_desenharSetaVez2D` (todos os modos, fora a mesa de
> teste); e o retrato do HUD ganha nome + "na vez"/"fora da vez — só ações livres"
> (`#my-hero-portrait-faixa`, moldura dourada quando na vez).
>
> **Escolha de magia na subida de nível com grupo (2026-10-06):** o XP é dividido num laço só,
> então mago e clérigo da mesma conexão sobem juntos — e o cliente tem UM painel de escolha
> (`#overlay-escolha-magia`): o 2º `spell_pick_prompt` apagava o 1º e o herói do aviso perdido
> ficava preso ("escolha sua nova magia antes de encerrar o turno", sem painel). Agora
> `_enviar_spell_pick_prompt` manda só o aviso do **1º herói pendente da conexão**
> (`_proximo_spell_pick`, na ordem do grupo) e `handle_escolher_magia_nivel` manda o do próximo
> quando a fila dele termina; a subida de nível só avisa se o herói que subiu é o próximo. O aviso
> leva `heroi` e `heroi_nome` (título "Lewis — SUBIU DE NÍVEL") e a resposta vai com o herói do
> **aviso**, não o do foco (`GS.escolherMagiaNivel(id, heroi)`). O aviso é reenviado no início do
> turno de quem tem escolha pendente e quando o `end_turn` é recusado por ela — recusa que agora
> vem ANTES da Dor Constante e dos eventos de fim de turno (antes cada tentativa cobrava). A volta
> do foco também roda no `city_state`. **Mesa de teste do editor:** os heróis-teste não têm conexão
> e o painel deles chega ao Mestre; `_dono_do_painel` (Mestre para `test_hero`, senão a conexão)
> põe todos na mesma fila, e a resposta vai por `teste_escolher_magia_nivel {hero_id, magia_id}`
> (`handle_teste_escolher_magia_nivel`, só o Mestre da sala descartável) — antes a escolha se
> perdia em silêncio, porque a mensagem comum caía na conexão do Mestre. O cliente escolhe o
> caminho em `GS.escolherMagiaNivel` (herói alheio + `test_mode` + sou o Mestre). Testes:
> `tools/test_escolha_magia_grupo.py` (23) e `tools/test_escolha_magia_grupo_cliente.js` (15).

> **Cidade × masmorra são exclusivos no cliente:** o handler de `city_state`
> (`gameState.js`) limpa `gameState = null` (espelhando o `enter_dungeon`, que limpa
> `cityState`). Sem isso, leitores que preferem `gameState` — como o modal de
> inventário (`InventoryModal._currentPlayer`, que lê `GS.gameState` e só cai para
> `GS.cityState`) — mostravam o paperdoll/bolsa **congelados** da última masmorra na
> cidade (bug: armadura recém-comprada aparecia ao vender, que lê `cityState`, mas
> não no boneco). Ao adicionar um novo leitor de estado, lembre que na cidade só o
> `cityState` está preenchido e na masmorra só o `gameState`.

> **Aquisição de itens — bolsa-primeiro (`_route_acquired_item`):** todo item
> adquirido por compra OU loot passa por `_route_acquired_item(p, item)` (server.py),
> que retorna `'bag' | 'equipped' | 'full'`: (1) bolsa com espaço → **bolsa** (NÃO
> auto-equipa, mesmo com o slot livre); (2) bolsa cheia + slot correspondente livre e
> compatível → **resgate-equipa** (`_rescue_equip`, que espelha `handle_equip_from_bag`
> — aplica `_apply_gear_effect` e, p/ arma, sincroniza a cópia de combate
> `p["weapon"]`); (3) bolsa cheia + slots ocupados/inequipável → `'full'` (compra
> estorna ouro; loot fica no baú/container). `_free_equip_slot_for` mapeia a categoria
> (`_slot_category_for_item`) ao slot livre e respeita restrição de classe e conflito
> de arma de 2 mãos × escudo/2ª arma. **Exceções:** munição (empilhamento próprio em
> off_hand/bolsa) e consumíveis (categoria `bag` → só a bolsa) não usam o passo 2.
> Pontos de chamada: `handle_shop_buy` (arma/armadura/escudo/anel/acessório/provisão),
> `handle_take_from_chest`, `handle_take_from_decor`. Como comprar não auto-equipa
> mais no slot vazio, o bloqueio pré-compra de arma-2-mãos × escudo foi removido (o
> item vai pra bolsa; o conflito é validado só ao equipar). Teste do servidor:
> `tools/test_roteamento_itens.py`.

> **Autoequipar flechas:** preferência por personagem `auto_equip_arrows_enabled`
> e `auto_equip_arrows_order`, incluída em `_DURABLE_FIELDS` e no snapshot da ficha.
> O jogador configura no modal de inventário (cidade ou masmorra) se deseja ativar
> e a ordem entre flechas comuns, incendiárias e de prata; o painel inicia recolhido
> e pode ser expandido/recolhido sem fechar o inventário. Ao consumir a última
> flecha equipada em arco, o servidor move da bolsa a primeira pilha disponível
> conforme a ordem, respeitando os tipos aceitos pela arma. Com aljava equipada,
> o arco consome das aljavas ou da bolsa usando a mesma ordem de preferência;
> bestas/virotes não usam essa preferência. Mensagem autoritativa de troca:
> `narracao.auto_equipou_municao`.

> **Largar/pegar itens no chão (`game_state.ground_items`):** na masmorra, o herói
> larga um item numa das 8 casas adjacentes e pega de volta — inclusive item largado
> por OUTRO herói (forma de passar itens e de descartar sem ir à cidade). Estado
> `self.ground_items` (`gid -> {id, item, pos}`) **persiste como `self.chests`**: fica
> na memória do `GameRoom` ao ir/voltar da cidade (mesmo lugar) e só é limpo no bloco
> de masmorra nova (`if nova:`, junto de corpses/chests), ou seja, após encerrar a
> missão. **Largar** (`drop_item {source:'bag'|'gear', index|slot_key}`): ação LIVRE
> a qualquer momento (sem `_is_turn`); da bolsa ou de um slot equipado (desequipa na
> hora — reverte `_apply_gear_effect` e reseta `p["weapon"]`); o servidor escolhe a
> 1ª casa livre via `_free_drop_tile_near` (chão livre de parede/porta/decoração
> sólida via `_blocks_tile`, monstro/jogador vivo, baú e outro item); sem casa → recusa.
> **Pegar** (`pickup_item {ground_id}`): ação livre, qualquer jogador, adjacente
> (Chebyshev ≤1), roteia pelo `_route_acquired_item` (bolsa-primeiro; bolsa+slot cheios
> → recusa, fica no chão). Cliente: `GS.groundItems`/`dropItem`/`pickupItem`/
> `groundItemPickable`; largar = arrastar o item pra FORA do modal (backdrop) na
> masmorra; render 2D (emoji + brilho) e 3D (`buildGroundItem3D`, sprite + brilho,
> `g3.groundItemMeshes`) espelham os baús; pegar = clicar na casa (hook unificado
> `handleTileClick`, cobre 2D e 3D). No 3D, `escudo_g` usa
> `assets/itens/escudo_grande.glb` recolorido conforme `assets/itens/escudo_g.png`,
> orientado deitado no piso; `escudo_p` mantém o modelo redondo. Teste do servidor:
> `tools/test_ground_items.py`.

> A miniatura da Cota de Malha usa `assets/itens/cota_malha.glb` para os IDs
> `chainmail` e `cota_malha` em `game.js`; a textura foi projetada de
> `assets/itens/chainmail.png` sem alterar a topologia. A fonte GLB original fica
> em Downloads e o pipeline de recoloração está em `tools/recolor_cota_malha_glb.py`.

> **Guilda dos Heróis (Fase 0):** novo prédio na cidade (hotspot `guilda` →
> `openGuild`) onde cada personagem compra aprimoramentos **permanentes**:
> **Especializações** (upgrades sempre-ativos das habilidades-base — conteúdo nas
> Fases 1+) e **Técnicas da Guilda** (habilidades ativas num **4º slot**; só 1
> equipada por vez, mago/clérigo têm 1 genérica + 1 exclusiva). Catálogo declarativo
> `GUILD_CATALOG` (server.py, estilo `GRIMORIO`/`DECOR_TYPES`); Fase 0 traz a técnica
> de referência **Brutalidade** (+2 dano de arma até o fim do turno; recarga 3
> rodadas; 🍖-2/💧-2). Dados no jogador: `guild_owned`/`guild_equip` (persistidos),
> `technique_cooldowns` (runtime). **Persistência:** save por personagem em
> `saves/<class_id>.json` (`load_guild_save`/`write_guild_save`/`apply_guild_save`,
> carregado no `start_game`; `saves/` é gitignored). **Trava de em-uso:**
> `CHARACTERS_IN_USE` impede escolher em duas salas o mesmo personagem — implicação:
> só um grupo joga cada personagem por vez no servidor (`select_class` trava;
> `release_character`/`_release_all_locks` liberam na desconexão). **Recarga:**
> `pronta_em = round_num + recarga_rodadas`; zera ao voltar à cidade
> (`_voltar_para_cidade`). Compra `handle_guild_buy` (bloco `guild` no `city_state`);
> equipar `handle_guild_equip` (na ficha); usar `handle_usar_tecnica` (4º botão no
> HUD). Cliente: `GS.guildBuy/guildEquip/usarTecnica` +
> `guildCatalogFor/guildOwnedOf/guildEquipOf/tecnicaRestante` (os getters caem para
> o player do `game_state` na masmorra, onde `cityState=null`; catálogo cacheado).
> Teste do servidor: `tools/test_guilda.py`.

> **Disparo Duplo:** especialização universal passiva da Guilda, preço 250. Só permite
> equipar uma `hand_crossbow` na mão secundária quando outra Besta de Mão está na mão
> principal e o personagem possui `disparo_duplo`. Depois do ataque principal, o
> servidor tenta um segundo disparo no mesmo monstro como ação bônus; exige alvo vivo,
> alcance ortogonal e linha de visão. Cada tiro gasta um virote mesmo quando erra; sem
> munição secundária disponível não consome ação bônus. O disparo secundário usa o
> cálculo normal de ataque/dano e os efeitos do virote escolhido. Trocar a arma principal
> enquanto a besta secundária está equipada é recusado até desequipá-la. Cliente:
> `GS.isOffhandWeapon/canPlaceItem` espelha a condição para evitar oferecer um slot
> inválido. Cobertura: `tools/test_disparo_duplo.py`.

> **Arremesso Rápido:** especialização universal passiva da Guilda, preço 250.
> Permite arremessar até dois consumíveis cadastrados em `ARREMESSAVEIS` no turno:
> o primeiro usa a ação principal e, após ele sair, o segundo pode usar a ação bônus.
> Cada item mantém seu modo normal de resolução (ataque por DES contra CA para alvo
> único; casa escolhida e saves para área), alcance e consumo; alvos/centros podem ser
> diferentes. Falha no ataque consome o item, mas uma mira inválida não gasta item ou
> ação. O limite é autoritativo por rodada e o contador é enviado no `game_state` para
> a bolsa e a mira habilitarem o segundo uso somente com talento e ação bônus livres.
> Armas equipadas arremessáveis ficam fora do talento. Cobertura:
> `tools/test_arremesso_rapido.py` e `tools/test_arremesso_rapido_cliente.js`.

> **Especializações do Guerreiro (Fase 1a):** upgrades permanentes sempre-ativos
> (não ocupam slot; sempre válidos) que aprimoram as 3 habilidades-base. **Baseline
> enfraquecido (grátis):** Mira +2 acerto, **Golpe ×1,5** (era ×2 — mudança de
> gameplay; Golpe III restaura ×2), Fúria +1 ataque extra, e **só 1 habilidade
> armada por turno**. **Compras** (`categoria:"especializacao"`, `classe:"warrior"`
> no `GUILD_CATALOG`): `guerreiro_combinar_2` (150, portão — arma 2/turno),
> `guerreiro_mestre_combate` (300, arma 3/turno), `guerreiro_mira_3` (+2 dano),
> `guerreiro_golpe_3` (×2), `guerreiro_furia_3` (2 ataques extras) — os quatro
> exigem `guerreiro_combinar_2`. Ouro é o único custo. Efeitos em `handle_attack`
> via `tem_espec` + helpers `_teto_combinacao`/`_golpe_raw`/`_furia_extras`/
> `_mira_dano_bonus`; o servidor **trunca** os `buffs` ao teto (autoritativo).
> Fúria base concede 1 ataque extra (2 ataques totais); Fúria III, 2 extras (3 totais).
> **Recargas (2026-12-27, `RECARGA_GUERREIRO`):** Fúria Berserker 10 rodadas em qualquer nível,
> Golpe Devastador 5; Mira Certeira sem recarga. Bonecos de treino não gastam recarga.
> A sequência usa ataques manuais independentes; cada extra é consumido depois
> do ataque que arma a Fúria. Se o primeiro errar, o ataque seguinte continua
> contra o mesmo alvo. Com Mestre de Combate, um abate com ataques restantes
> libera uma troca por sequência: o jogador escolhe outro inimigo cardinalmente
> adjacente ao herói e dentro do alcance/linha de visão da arma; todos os ataques
> restantes ficam nesse alvo. Se não houver alvo válido, ou se esse novo alvo
> morrer antes do fim, os ataques restantes se perdem. A Fúria não pode ser
> rearmada e bloqueia outras ações principais. A recarga fica em
> `technique_cooldowns.furia_berserker` e é validada pelo servidor. Regressão:
> `tools/test_furia_mestre_combate.py` e `tools/test_guerreiro_espec.py`.
> Refactor: Fúria virou contador `skill_ataques_extras` (antes 2 booleanos);
> `skill_bonus_dano` novo (Mira III). Cliente: `GS.warriorComboCap()` limita a
> armação e as descrições dos botões refletem o nível possuído.

> **Especializações do Clérigo (Fase 1b):** gateiam os 4 milagres do Lewis
> (baseline enfraquecido — **mudança de gameplay**: Cura 3d8→**1d8**, Cura em Massa
> raio 5→**2**). **Compras** (`categoria:"especializacao"`, `classe:"cleric"`; II=150,
> III=200, III exige II por linha): `clerigo_cura_2/3` (máx 2d8/3d8),
> `clerigo_massa_2/3` (2d8 raio 4 / 3d8 raio 6), `clerigo_purif_2/3` (+doenças /
> +maldições **e petrificação**), `clerigo_ressur_2/3` (metade PV 🍖15💧15 / PV cheio
> 🍖20💧20). Gating em `handle_cura`/`handle_cura_area`/`handle_purificacao`/
> `handle_ressurreicao` via `_cura_teto`/`_massa_nivel`/`_purif_tipos`/`_ressur_nivel`
> (+`tem_espec`). O "custo crescente" do design já vem da escala existente (💧/dado,
> 🍖4💧4/dado, custo por tipo); a Ressurreição usa custo por nível 10/15/20. Cliente:
> `GS.clericCuraTeto/clericMassaNivel/clericPurifTipos/clericRessurNivel` limitam os
> painéis do Lewis. Teste: `tools/test_clerigo_espec.py`.

> **Especializações do Paladino (Fase 1c):** gateiam as 5 habilidades de Richard
> (baseline enfraquecido — **mudança de gameplay**: Guerreiro da Luz 4→**2**
> atributos simultâneos, Cura pelas Mãos 2d6→**1d6**, Golpe Sagrado 2d8→**1d8**,
> Defensor 50/50 fixo, Regeneração só cura o próprio Richard). **Compras**
> (`categoria:"especializacao"`, `classe:"paladin"`; II=150, III=200, III exige II
> por linha, exceto `ataque_sagrado` que só tem II): `paladino_cura_maos_2/3` (2d6;
> opção +1d6 por +2🍖+2💧, até 3×), `paladino_ataque_sagrado_2` (+2d8 sagrado),
> `paladino_luz_2/3` (3/4 atributos + **detecta armadilhas** em raio 2/3 — feature
> nova, quando Visão ativa), `paladino_defensor_2/3` (raio 5; split 40%/40%, 20%
> mitigado — era 50/50), `paladino_regen_2/3` (cura +1 HP também aliados em raio
> 1/2). Gating em `handle_imposicao_maos`/`handle_attack` (bloco Golpe Sagrado)/
> `_ativar_guerreiro_luz`/`handle_protetor`+`_processar_dano_protetor`+upkeep/
> `_processar_manutencao_richard` via `tem_espec` + helpers `_cura_maos_dados`/
> `_ataque_sagrado_dados`/`_gdl_max_atributos`/`_gdl_trap_raio`/`_defensor_raio`/
> `_defensor_split`/`_regen_raio`. A detecção de armadilhas do Guerreiro da Luz
> reusa `_revelar_armadilhas_raio` — generalização de `_revelar_armadilhas_luccas`
> (Ladino) por raio parametrizado; o Ladino mantém comportamento idêntico (chama o
> mesmo método com seu próprio raio de visão). Cliente:
> `GS.paladinCuraMaosDados/paladinCuraMaosExtra/paladinAtaqueSagradoDados/
> paladinLuzMaxAtributos/paladinDefensorRaio/paladinDefensorSplit/paladinRegenRaio`
> limitam os painéis de Richard (o teto de atributos do Guerreiro da Luz é
> bloqueado no cliente E recusado pelo servidor — autoritativo). Teste:
> `tools/test_paladino_espec.py`.

> **Especializações do Ladino (Fase 1d):** gateiam as 5 linhas de Luccas —
> inclui um **redesign real** (não só números) do Ataque Furtivo e um catálogo
> **extensível** de Fórmulas de Armadilha. **Ataque Furtivo:** baseline
> enfraquecido — hoje disparava com "aliado adjacente" de graça; isso vira
> `ladino_furtivo_2` (compra); o base fica só oculto/invisível
> (`invisivel_sombras`/`oculto_vela`). `ladino_furtivo_3` (Supremo) é uma
> **mecânica nova**: reação automática — quando qualquer aliado que não seja
> Luccas acerta um inimigo vivo, Luccas desfere um furtivo nele também
> (1×/inimigo/rodada, bloqueado se Luccas estiver petrificado/paralisado/
> imobilizado). Hookado em `handle_attack` e `handle_throw` via
> `_furtivo_reativo`; **fora de escopo**: ataque de mão secundária, arremesso de
> lança, animados controlados. **Fórmulas de Armadilha:** hoje todas as 8
> armadilhas de `ARMADILHAS` eram fabricáveis de graça — agora `buraco`
> continua sempre livre e as outras 7 exigem a fórmula correspondente. O
> catálogo é **gerado dinamicamente**: cada tipo em `ARMADILHAS` ganha campos
> opcionais `formula_guild_id`/`formula_preco`; `_gerar_catalogo_formulas_armadilha()`
> lê esses campos e popula `GUILD_CATALOG.update(...)` — armadilhas futuras só
> precisam desses 2 campos para aparecerem na Guilda automaticamente, sem tocar
> em mais nada. Gate em `handle_criar_armadilha` via `_armadilhas_desbloqueadas`.
> **Desarme:** `ladino_desarme_2/3` dão +2 no teste (não soma mais no III);
> `_3` também adiciona um 2º teste que, em sucesso, devolve o `custo_ouro` da
> armadilha. **Veneno Rápido:** em armas à distância, o veneno acompanha cada projétil
> na pilha (`poison_ids`), não a arma. Cada frasco envenena até 10 flechas/virotes;
> `ladino_veneno_2` eleva esse teto a 20, reunindo munição ainda não envenenada
> de pilhas compatíveis, sem exceder 10 projéteis por pilha na bolsa. A pilha escolhida
> define tipo e atributos; munição compatível é consumida primeiro do slot escolhido,
> depois da mão esquerda e da bolsa por ordem. Quantidades abaixo do teto aplicável
> pedem confirmação com a dose perdida e consomem o frasco inteiro. `ladino_veneno_3`
> permite dois venenos distintos nos mesmos projéteis (até 10 ou 20 no total, um
> frasco por veneno). A pilha
> preparada é separada e só empilha com munição de mesmo tipo, atributos de disparo e
> combinação de venenos. O disparo consome uma unidade em acerto ou erro; no acerto,
> cada veneno faz seu próprio teste. Veneno Rápido continua ação livre e custa 1 sede
> por frasco; o frasco genérico preserva a ação bônus atual. Corpo a corpo continua
> usando `poison_slots` e `_aplicar_veneno_na_arma`: cada aplicação dura 3 acertos,
> ou 6 com `ladino_veneno_2`, e `ladino_veneno_3` mantém dois venenos distintos em
> fila FIFO (cada um com suas próprias cargas). Erros não gastam cargas corpo a corpo.
> Aplicações antigas conservam apenas as cargas restantes, sem receber cargas novas
> retroativamente. Cargas à distância já salvas continuam no fluxo antigo
> até acabarem; enquanto houver cargas, não se pode preparar munição para aquela arma.
> `handle_envenenar_municao` centraliza validação e consumo, e `_ammo_stack_key` mantém
> a assinatura durante equipar, guardar e retirar. Para combate com duas armas,
> cada item equipado armazena a própria fila `poison_slots`; a aplicação do herói
> identifica `weapon_slot` (`weapon`/`off_hand`) e cada acerto consome somente a fila
> da arma que atacou. O Mestre aplica frascos a um ataque de `attacks[]` usando
> `attack_index`; cada ataque armazena sua fila `poison_slots`, separada de `on_hit`
> nativo. Ataques manuais consomem a fila selecionada; a IA usa a primeira entrada
> elegível. Erros preservam cargas; os efeitos `on_hit` nativos continuam ativos.
> Com Veneno Rápido III, a arma aceita até dois venenos distintos; reaplicar um
> veneno já ativo renova suas cargas. Uma dose distinta que excederia esse limite
> é recusada antes de consumir o frasco ou custos, e a interface mantém a escolha
> aberta para selecionar outra arma ou um veneno já ativo.
> **Esconder nas Sombras:** `ladino_esconder_2/3` dão +2 no
> teste; `_3` também faz a ativação **deixar de gastar a ação bônus** e, ao
> quebrar a invisibilidade (`_quebrar_invisibilidade`), concede +2 de CA por 1
> rodada via `self.temp_def` (mecanismo já existente que expira sozinho).
> Cliente: `GS.ladinoArmadilhasDesbloqueadas/ladinoFurtivoNivel/
> ladinoDesarmeBonus/ladinoDesarmeRecupera/ladinoVenenoMaxHits/
> ladinoVeneno2Slots/ladinoEsconderBonus/ladinoEsconderLivre` — o painel de
> criar armadilha filtra por fórmula destravada (com dica "🔒 Compre a fórmula
> na Guilda"). Teste: `tools/test_ladino_espec.py`.

> **Especializações do Bardo (Fase 1e):** gateiam as 3 linhas de Henrique.
> **Canção Heroica:** 5 nós `bardo_cancao_{acerto,dano,ca,movimento,resistencia}`
> (100 cada) sobem aquele atributo de +1 para +2 (`_cancao_nivel_atributo` em
> `_aplicar_buffs_cancao`); `bardo_cancao_suprema` (200) reduz a manutenção em
> -1🍖/-1💧 mín 0 (`_cancao_custo_reducao`, aplicado na ativação; `cancao_custo`
> guarda o valor já reduzido, então o upkeep herda a redução). **Provocação:**
> `bardo_provocacao_2` (150) faz a desvantagem durar toda a provocação (o reset de
> `provocado_turno_efeito` nos 2 sites de ataque de monstro é pulado enquanto o
> provocador tem a espec), dá +2 CA ao bardo (`_provocacao_ca_bonus` somado à
> `effective_ac` nos 2 sites) e vantagem ao bardo contra o alvo; `bardo_provocacao_3`
> (200, requer _2) estende a vantagem a todos os aliados por 1 rodada
> (`provocado_aliados_vantagem_round == round_num`). Vantagem via
> `_provocacao_atk_vantagem` em `handle_attack`. Helpers: `_provocador` (bardo vivo
> que provocou). **Lendas:** catálogo **gerado** de `MONSTER_DEFS`
> (`_gerar_catalogo_lendas` + `GUILD_CATALOG.update`, preço por tier T1 60/T2 90/T3
> 120/T4 200) — cada `lenda_<tipo>` dá +1 de ataque (`_lenda_atk_bonus` em `eff_atk`)
> e +1 de resistência (`_lenda_resist_bonus` via novo param `fonte` de `_testar_save`,
> passado nos 6 sites de habilidade de monstro vs jogador — modular, derrubar,
> agarrar, constrição, infecção, força descomunal — e no save de escape de agarrão;
> demais saves ficam inertes com `fonte=None`) contra a espécie; só Henrique na base.
> `bardo_lendas_supremas` (300) estende ambos os bônus a todo o grupo enquanto
> Henrique vive (`_bardo_lendas`). Cliente: `GS.bardoCancaoNivel/bardoCancaoSuprema/
> bardoProvocacaoNivel/bardoLendasSupremas` — o painel da Canção mostra +1/+2 por
> atributo e a manutenção reduzida; a descrição da Provocação reflete II/III. Teste:
> `tools/test_bardo_espec.py`.

> **Especializações do Mago (Fase 1f):** gateiam a **Metamagia** de Pedro
> (Aprimorar/Estender/Fortalecer). Baseline enfraquecido (**mudança de gameplay**):
> hoje as 3 metamagias empilhavam ilimitado → **1 por lançamento**; **Fortalecer**
> ×1,5 → **×1,25**. **Compras** (`categoria:"especializacao"`, `classe:"mage"`; III
> exige II): `mago_tecelagem_2/3` (empilhar 2/3 — 150/300), `mago_fortalecer_2/3`
> (×1,5/×2 — 200/250), `mago_aprimorar_2/3` (+2/+3 CD — 150/200), `mago_estender_2/3`
> (+2/+3 rodadas — 150/200). O núcleo é `_resolver_metamagia(p, magia)` — helper puro
> que substituiu o bloco inline de `handle_magia`: reúne as metamagias armadas E
> aplicáveis (dano/duração/save), trunca ao `_teto_metamagia(p)` na ordem
> Fortalecer→Estender→Aprimorar (as excedentes não aplicam nem cobram), e aplica as
> magnitudes via `_fortalecer_mult`/`_aprimorar_bonus`/`_estender_bonus`. A metamagia
> gravada em **pergaminho** (`gerar_pergaminho`) fica inalterada (+1/×1,5/+1).
> Cliente: `GS.magoTecelagemCap/magoFortalecerMult/magoAprimorarBonus/
> magoEstenderBonus` — as descrições dos botões refletem magnitude + teto de
> empilhamento. Teste: `tools/test_mago_espec.py`.

> **Técnicas de Recarga Curta (Fase 2a):** 1º lote das **Técnicas da Guilda** (4º
> slot, genéricas — `categoria:"tecnica"`, `classe:None`, recarga 3, preço 100).
> Fase 2 organizada por **faixa de recarga** (3/5/8/10 rodadas — quanto maior a
> recarga, mais forte/cara a técnica); a aba de Técnicas da Guilda é agrupada por
> faixa (`_renderGuild`). 4 técnicas, despachadas por `efeito.tipo` em
> `handle_usar_tecnica` (que já centraliza turno/recarga/custo e **não** consome a
> ação — "buff-and-act"): **Mira Perfeita** (`mira_perfeita` — próximo ataque à
> distância com vantagem +2 dano; flag `tecnica_mira_perfeita` capturada em
> `_mira_ranged` no `handle_attack`, consumida no ataque à distância mesmo em erro,
> expira no fim do turno), **Espírito Indomável** (`remove_status`, ação livre —
> limpa medo/atordoamento/lentidão + 1 rodada `imune_silencio_ate`, lido em
> `_em_silencio`), **Grito de Guerra** (`buff_aliados_mov` — custo 2/2, recarga 4,
> preço 200; todos os aliados vivos sem Alma Quebrada recebem +2 movimento imediato
> e no reset até o fim da rodada seguinte, além de +1 iniciativa na próxima montagem
> da fila. `_grito_iniciativa_bonus` entra em `initiative_value`, então o Grito não
> reordena a fila atual; o bônus vale para a primeira montagem seguinte e expira
> antes da subsequente. Alma Quebrada
> suprime os dois bônus, inclusive o movimento imediato), **Pressa** (`mov_self_dobrar`
> — `moves_left += spd`; custo 4/4). Teste: `tools/test_tecnicas_espec.py`.
> `tools/test_tecnicas_espec.py`. Próximos lotes: 2b (5r), 2c reações
> (Contra-Ataque/Ataque Coordenado/Oportunidade/Sangue Frio — exigem framework de
> reação), 2d passivas (Último Esforço); Fase 3 exclusivas Mago/Clérigo.

> **Técnicas de Recarga Média (Fase 2b):** 2º lote das Técnicas da Guilda (recarga 5,
> preço 180, +4🍖/+4💧). **Investida Heroica** (`investida` — dobra movimento; se a
> carga for reta ≥2 casas desde a ativação e o ataque for corpo a corpo, vantagem +2
> dano; `_investida_tecnica_bonus` consumido em `handle_attack` — nome distinto do
> `_investida_bonus` do Ogro), **Defesa Impecável** (`defesa_impecavel` — passiva reativa
> oferecida antes de ataque contra o próprio herói pelo prompt comum; aceitar custa 4/4,
> ativa desvantagem até o próximo turno, concede imunidade a furtivo e inicia recarga 5;
> recusar não consome custo/recarga), **Pressão Constante** (`debuff_ca_alvo` —
> inimigo **adjacente** −2 CA por 2 rodadas via `_pressao_ca_pen` no `eff_target_ac`),
> **Tática Defensiva** (`tatica_defensiva` — passiva reativa antes de ataque de monstro
> contra aliado a até 4 casas; ao aceitar paga 4/4, entra em recarga 5 e protege o alvo
> do ataque por 1d4 rodadas, dividindo dano de ataques 50/50 via
> `_processar_dano_protetor`), **Passo Fantasma** (`passo_fantasma` — 1d4 rodadas: +2 movimento
> [compartilha `mov_bonus_*` com o Grito] + atravessa objetos em `handle_move`,
> mantendo paredes/portas/criaturas). Cliente: técnicas com campo `alvo`
> (`monstro_adjacente`/`aliado_raio4`) abrem `openTargetModal` no botão do 4º slot.
> Testes: `tools/test_tecnicas_espec.py`, `tools/test_defesa_impecavel_reacao.py` e
> `tools/test_tatica_defensiva_reacao.py`. **Foco Absoluto** adiado (vira reação
> "Resistência Absoluta" no lote de reações — resolver conflito de nome com a de 8r).

> **Técnicas de Reação (Fase 2c):** 3º lote das Técnicas da Guilda — **reações**
> que **auto-disparam** dentro de hooks de evento (sem prompt) e aplicam efeito
> **direto** (nunca re-chamam `handle_attack` → sem recursão), espelhando o
> `_furtivo_reativo` do Ladino (Fase 1d). Núcleo compartilhado
> `_ataque_basico_reativo(atacante, alvo)`: ataque fora-de-turno via `_rolar_ataque`
> vs CA do alvo, dano `roll_dice(die)+mod(stat)` (crít ×2), e — se o atacante for o
> **Ladino** e `_verificar_ataque_furtivo` passar — soma os d4 de furtivo
> (`_dados_furtivo`); mata via `_monster_dies`. 4 técnicas (recarga 5, preço 180,
> +4🍖/+4💧, salvo indicado): **Resistência Absoluta** (`buff_saves` — +2 em **todos**
> os saves por 2 rodadas; `resistencia_saves_ate`/`_val`, somado em `_testar_save`
> junto ao `_lenda_resist_bonus`), **Sangue Frio** (`sangue_frio` — arma a re-rolagem
> do **1º erro** de ataque do turno; `sangue_frio_armado` consumido em `handle_attack`
> logo após o `_rolar_ataque` do jogador, antes de limpar os flags de Mira/Investida —
> 2🍖/2💧), **Ataque Coordenado** (`ataque_coordenado`, `alvo:"aliado"` — marca um
> aliado vivo como par [`coordenado_alvo`/`coordenado_turno`]; quando **você** acerta
> um monstro no seu turno, o par desfere um `_ataque_basico_reativo` se o alvo estiver
> no alcance da arma dele [`_alvo_no_alcance_arma`]; disparado em `handle_attack` após
> o custo de sobrevivência; reset no fim do turno), **Contra-Ataque**
> (`contra_ataque`, passiva reativa, **sem recarga, um por rodada** — `contra_ataque_round`, preço 280,
> custo **4🍖/4💧 somente ao aceitar**). Quando um monstro erra um ataque contra o herói que a tem equipada, abre
> a janela comum de reação. Recusar ou deixar expirar não gasta recursos nem o uso da
> rodada. Aceitar paga o custo, sem consumir ação do turno, e executa
> `_ataque_basico_reativo`. Cada erro pode abrir uma nova janela até um ser aceito na rodada. Exige arma corpo a corpo/de alcance ou besta de mão, com o atacante
> no alcance real da arma. Besta de mão exige munição válida e consome 1 virote ao
> aceitar, usando a seleção normal de munição equipada, bolsa ou aljava; recusar mantém
> o virote. Arcos e bestas comuns não qualificam. A janela usa o timeout
> e a interface de reação das bombas e das Lâminas de Riposta. Hooks nos dois caminhos
> de erro de ataque de monstro — `_execute_one_monster_attack` e o loop legado).
> Cliente: técnica com `alvo:"aliado"` abre `openTargetModal` (par, qualquer
> distância) no 4º slot. Testes: `tools/test_tecnicas_espec.py` e
> `tools/test_contra_ataque_reacao.py`.
> **Oportunidade** (adiada desta fase) virou um mini-lote próprio — ver Fase 2d abaixo;
> deixou de ser uma reação de ordem-de-turno.

> **Oportunidade (Fase 2d):** mini-lote adiado da 2c — **redesenhado em
> brainstorming**: não é mais uma reação, é uma técnica de suporte. Tier **10**
> (novo, acima do 8 do Contra-Ataque): 350 ouro, +6🍖/+6💧, recarga 10, `alvo:"aliado"`
> (nunca você mesmo). Concede um **crédito de ação extra** reservado para o PRÓPRIO
> turno do aliado (não imediato) — expira sozinho se `round_num` avançar antes de ser
> usado (`oportunidade_credito`/`oportunidade_round`, comparado no momento do uso, sem
> precisar de reset explícito). Duas vias mutuamente exclusivas para o mesmo crédito
> booleano: **(1) ação principal extra** — unificado com o mecanismo já existente da
> magia Velocidade dentro do helper `_acao_bloqueada` (2 branches paralelos: Velocidade
> e Oportunidade, cada um consome seu próprio crédito e libera a ação); **(2) movimento
> extra** — novo handler `handle_usar_oportunidade_movimento` (`+spd` em `moves_left`).
> Para a via 1 cobrir TODAS as ações principais (não só ataque/magia, que já usavam
> `_acao_bloqueada`), migrou 9 handlers que faziam checagem crua de `action_done`
> (`handle_animar_mortos/cura/cura_area/purificacao/ressurreicao/imposicao_maos/
> criar_armadilha/desarmar_armadilha/libertar_prisioneiro`) para usar `_acao_bloqueada`
> — efeito colateral aceito: a Velocidade agora também vale nessas 9 (antes só valia em
> ataque/magia), tratado como correção de inconsistência pré-existente. Cliente:
> `GS.usarOportunidadeMovimento()` + botão no HUD condicionado a
> `me.oportunidade_credito && me.oportunidade_round === state.round` (o round-check
> foi um catch de code-review — sem ele o botão apareceria com crédito já expirado).
> Teste: `tools/test_tecnicas_espec.py` (seções [18]-[22]).

> **Reviver os Mortos (Fase 1g):** gateia a habilidade de classe de Pedro (não
> mexida nas Fases 1a–1f). Slots de Controle = mod(INT) + nível_Pedro÷2 (mín. 1;
> **mantido** o termo de nível de Pedro, ao contrário do padrão "baseline
> enfraquecido" das outras linhas). **Compras** (`categoria:"especializacao"`,
> `classe:"mage"`; III exige II): `mago_reviver_2` (200, ND passa a ocupar Slots
> fracionários **exatos** — antes toda criatura ocupava sempre 1 Slot — e chance
> de sucesso 100%−ND×15%), `mago_reviver_3` (300, +2 Slots de Controle e chance
> 100%−ND×10%). Nível I (baseline) mantém 1 Slot fixo por criatura e chance
> 100%−ND×20%. **Bônus de nível de Pedro:** todos os Níveis da Guilda somam
> +5% de chance por nível de Pedro (`p["level"]×5`, antes do teto/piso 1–99%) —
> ex. Pedro nível 3 animando ND1 no Nível II: 85%+15% = 100%→clamp 99%. **Zona hostil preservada e inalterada pelos Níveis:** a falha
> catastrófica (cadáver ressuscita vivo e hostil) continua a fórmula original —
> só existe risco quando o ND do monstro excede o teto "seguro" pro nível de
> Pedro (`nivel_max` 2/4/5 conforme nível 1-2/3-4/5+; `zona_hostil = max(0,
> (ND−nivel_max)×10)`); comprar a Guilda só melhora a chance de sucesso "normal",
> não reduz esse risco. ND agora é o CR fracionário real do monstro (`corpse["nd"]`,
> gravado em `_monster_dies`; monstros sem `cr` caem para `tier` como ND inteiro),
> distinto do `corpse["nivel"]` (inteiro, ≥1, usado só como bônus de ataque do
> animado). Helpers: `_reviver_nivel`/`_reviver_slots_max`/`_reviver_slot_custo`/
> `_reviver_chance`, usados em `handle_animar_mortos`. Cliente:
> `GS.magoReviverNivel/magoReviverSlotsExtra/magoReviverSlotCusto/magoReviverChance`
> — o duplicado de `HERO_DATA.pedro.habilidadeClasse` em `game.js` (ficha/tooltip,
> não autoritativo) chama esses getters em vez de recalcular. Teste:
> `tools/test_reviver_mortos.py`.

> **Técnicas de Recarga Longa (Fase 2e):** 4º lote das Técnicas da Guilda, tier
> **10** (350 ouro, recarga 10; +6🍖/+6💧 em três delas — **Sorte** é a exceção, só
> +2🍖/+2💧). **Instinto de Sobrevivência** (`passiva_evitar_morte`) é automática:
> segue o padrão já existente do `_player_dies` (mesmo ramo da Regeneração do
> Paladino) — se o dano zeraria o HP, sobrevive com 1 e entra em recarga. **Último
> Esforço** (`passiva_ultimo_esforco`) também é automática e sobrevive com 1 HP,
> mas além disso abre uma sub-fase de **2 mini-turnos** ("last stand"): mecanismo
> final usa `self.last_stand_pid`/`self.last_stand_event` (`asyncio.Event`),
> `_is_turn` alargado para aceitar `last_stand_pid == pid` (espelhado no cliente,
> ver abaixo), `_abrir_ultimo_esforco` (que aguarda o Event antes de deixar
> `_player_dies` prosseguir para a finalização normal da morte — não há mais
> `return` antecipado nesse ramo), e `_fechar_mini_turno_ultimo_esforco` (decrementa
> os turnos restantes e fecha o Event no fim, hookado em `handle_end_turn` e em
> `handle_disconnect_em_jogo`), com um timer de segurança dedicado
> (`_iniciar_timer_ultimo_esforco`/`_cancelar_timer_ultimo_esforco`/
> `_ultimo_esforco_timer_expira`) que espelha o timer de turno normal já existente,
> **incluindo a mesma guarda de auto-cancelamento** (`t is not
> asyncio.current_task()`) do `_cancelar_timer_turno` pré-existente. Dois
> reforços de concorrência que NÃO estavam no plano original e só surgiram em
> revisão: (a) o ramo do `_player_dies` só abre uma nova janela se
> `self.last_stand_pid is None` — evita que uma segunda morte simultânea corrompa
> uma janela já aberta (o segundo jogador simplesmente não recebe o efeito da
> técnica dessa vez, sem gastar a recarga); (b) o `_cancelar_timer_ultimo_esforco`
> tem a mesma guarda de auto-cancelamento do `_cancelar_timer_turno`. **Golpe
> Decisivo** (`golpe_decisivo`) é manual (arma-e-age): força o próximo ataque
> básico a ser crítico automático no acerto, e triplica (em vez de dobrar) num
> natural 20 enquanto armado. Isso generalizou o multiplicador de crítico de
> `handle_attack` — antes um `dmg *= 2` fixo, agora `dmg *= 3 if (_forca_critico and
> roll == 20) else 2`, onde `_forca_critico = golpe_decisivo_armado OR
> ultimo_esforco_ativo`; sem nenhuma das duas técnicas ativas o comportamento é
> byte-idêntico ao anterior (risco real de regressão, testado explicitamente).
> **Sorte** (`sorte`) é reativa — mas **diferente** do Sangue Frio (Fase 2c, que
> arma a re-rolagem ANTES do ataque): o jogador só decide gastar a Sorte DEPOIS de
> ver o erro, e a re-rolagem usa os modificadores **congelados** do ataque
> original (`ultimo_ataque_perdido`: `eff_atk`/`eff_target_ac`/`vantagem`/
> `desvantagem`/`surv_mod`/`cancao_dano`/`gl_dano`), não os recomputados ao vivo —
> distinção provada por teste dedicado (muda `atk_bonus` do jogador entre o erro e
> o reroll e confirma que o reroll ignora a mudança). O dano do reroll e do ataque
> normal agora passam pelo helper extraído `_resolver_dano_ataque_basico`, que
> preserva uma assimetria real pré-existente entre as fórmulas de dano armado/
> desarmado (o rascunho do próprio plano tinha errado esse detalhe; o
> implementador percebeu e corrigiu durante o Passo). **Auto-cura bloqueada
> durante o Último Esforço:** `handle_use_item` (poção, `effect == "heal"`),
> `handle_cura` (recusa alvo = o próprio caster) e `handle_cura_area` (pula o
> próprio caster no loop de aliados). Lacuna real encontrada e fechada em
> revisão: itens de equipamento com efeito `"maxhp"` (ex. `ring_vita`) davam
> top-up instantâneo de HP ao equipar via `_apply_gear_effect` — como equipar é
> uma ação livre e sempre disponível (nem passa por `_is_turn`), isso furava a
> regra "não pode se curar"; o fix suprime só o bump imediato de HP enquanto
> `ultimo_esforco_ativo` (o aumento de `max_hp` em si continua valendo). Também
> corrigido: uma tentativa de poção de cura recusada não gasta mais a ação
> bônus/recursos do jogador à toa. **Recusa de ativação manual de técnicas
> automáticas:** `handle_usar_tecnica` agora rejeita técnicas com
> `item.get("automatica")` antes de rodar o rodapé comum (recarga/custo) —
> corrigindo um bug pré-existente real em que tentar ativar manualmente uma
> técnica automática gastava fome/sede/recarga à toa, sem nenhum efeito. Cliente:
> `isMyTurn` (em `src/gameState.js`) alargado para aceitar `last_stand_pid ===
> myPid` (espelha o `_is_turn` do servidor); o botão do 4º slot desabilita
> técnicas `automatica` (continua visível, só não clicável) e rotula "AUTOMÁTICA" em vez de "GUILDA"; um banner de
> status ("🔥 ÚLTIMO ESFORÇO — N turno(s) restante(s)") em `renderMyPanel`,
> estilizado como a família já existente de banners de status (regeneração/
> saciado/exaustão) — colocado deliberadamente em `renderMyPanel` (agnóstico de
> classe) em vez de perto do indicador de `animados_turn` sugerido no plano
> original, porque esse indicador só aparece em painéis específicos de classe
> (Pedro/Lewis) e não seria visível para as outras classes. Teste:
> `tools/test_tecnicas_espec.py`, seções `[23]`-`[29]` (com subseções extras
> `[27b]`/`[27c]`/`[28b]`/`[28c]`/`[28d]` adicionadas em ciclos de revisão,
> incluindo um teste ponta-a-ponta do ciclo completo do Último Esforço e a prova
> congelado-vs-ao-vivo da Sorte).

> **Técnicas Exclusivas (Fase 3 — Mago/Clérigo):** primeiro uso real do 2º slot
> (`tecnica_exclusiva`), reservado desde a Fase 0 mas nunca ocupado até agora.
> 7 técnicas (`categoria:"tecnica"`, `classe:["mage","cleric"]`, `exclusiva:True`)
> que aprimoram a **próxima magia** lançada — mesmo padrão "arma e age" das
> demais técnicas, mas rodando dentro de `handle_magia` em vez de `handle_attack`.
> **Recarga 5 (180🪙/2🍖2💧, exceto Canalização Arcana 4🍖4💧):** Aprimorar Magia
> (+1 CD do save), Estender Magia (+1 duração se a magia tiver `duracao`, senão +1
> alcance), Canalização Arcana (ignora Silêncio — "não pode ser interrompida" fica
> inerte, sem mecanismo de interrupção de magia no jogo). **Recarga 8 (280🪙/4🍖4💧,
> exceto Geminada 6🍖6💧):** Empoderar Magia (×1,5 dano ofensivo), Magia Geminada
> (2º alvo escolhido **na ativação** — modal combinado aliado+monstro, `alvo:
> "qualquer_vivo"` — reexecuta o mesmo efeito nele se elegível: vivo, no alcance,
> e do tipo certo pro `tipo` da magia), Canalização Perfeita (o alvo testa
> resistência com desvantagem). **Recarga 10 (350🪙/6🍖6💧):** Magia Acelerada (a
> magia não marca `action_done` — libera a ação principal do turno). Todas
> **independentes** da Metamagia do Mago (Fase 1f, toggle permanente e gratuito):
> os bônus de Aprimorar/Estender se somam e os multiplicadores de dano
> (Empoderar/Fortalecer) multiplicam em cadeia se ambos estiverem ativos no mesmo
> lançamento — decisão de brainstorming, para não duplicar a lógica dos toggles
> existentes nem criar uma relação de exclusividade sem necessidade real de
> design. Nota: Empoderar e Geminada nunca coexistem no mesmo personagem (as duas
> são `exclusiva:True`, disputando o mesmo slot único); a combinação realmente
> alcançável em jogo — e a testada — é Fortalecer (Metamagia, sem slot) +
> Geminada, provando que a bonificação ×1,25 se aplica aos DOIS alvos. Duas
> generalizações retrocompatíveis: `classe` no catálogo passa a aceitar lista
> (`_guild_classe_ok`, usado em `guild_items_for_class`/`handle_guild_buy`;
> `guildCatalogFor` no cliente ganha o mesmo `Array.isArray`); `_testar_save`/
> `_save_mostrado` ganham `desvantagem` (rola 2d20, usa o pior — só chega a
> `_executar_raio_congelante` hoje, a única magia de alvo único com save
> implementada; os próximos executores de alvo único devem seguir o mesmo
> padrão). Interação com o Último Esforço (Fase 2e): decidido em brainstorming
> **não bloquear** — o TODO deixado em `game.js` foi resolvido sem nova
> restrição, já que `GS.isMyTurn` já cobre a janela do Último Esforço. Cliente:
> badge "★ Exclusiva Mago/Clérigo" em `_guildItemRow`; nenhuma seção nova na UI
> (as 7 técnicas caem nas faixas de recarga já existentes). Teste:
> `tools/test_guilda_fase3_espec.py`.

> **Peão vira na direção do movimento:** o peão GLB 3D (hoje só `paladin`)
> agora encara o lado do último passo dado, em incrementos de 90°. Servidor:
> `handle_move` grava `p["facing"] = [dx, dy]` a cada passo válido (mesmo
> formato/mecanismo que `m["facing"]` já usava pros monstros orientados —
> crocodilo/lagarto); `enter_dungeon` limpa esse campo ao (re)posicionar os
> jogadores na entrada, então toda masmorra começa com o peão olhando pro
> Sul. Vai automaticamente no `game_state` (serialização crua do dicionário
> do jogador, sem view filtrada). Cliente: `_facingToRotY` (`game.js`)
> converte o vetor num ângulo múltiplo de 90°; `build3DFig` reaproveita o
> parâmetro `mFacing` (já existente pros monstros orientados) pra também
> carregar a direção do peão de herói, já que nenhum herói passa pelo ramo
> de monstro orientado. Sem animação — a rotação encaixa instantaneamente a
> cada passo confirmado. Teste: `tools/test_peao_facing.py`.
>
> **Peão de herói não é mais reconstruído ao virar nem ao passar a vez (2026-09-30):**
> a assinatura do peão (`obterFig` no laço de heróis de `renderMap3D`) incluía `isCur` e
> `p.facing`, então passar o turno refazia DOIS peões (GLB clonado, contornos, materiais)
> só para ligar o anel dourado, e cada passo com mudança de direção refazia o de quem
> andou. Agora `build3DFig` cria o anel em **todo** peão de herói (`classId`), com
> `visible` só na vez (`grp.userData.turnRing`), e `_sincronizarPeaoHeroi3D(fig, isCur,
> facing, selecionado)` roda após o `obterFig`: liga/desliga o anel + `isCurrentFig` e gira
> a raiz via `_girarRaizPeao3D`. A raiz tem rotações temporárias próprias (giro do ataque,
> redemoinho, tempestade, pose de combate) que guardam uma base e a restauram ao fim — a
> direção nova vai para a **base** delas, senão o fim do efeito desfaria o giro; o peão
> **selecionado** (que gira devagar sem base) não é arrancado do giro. Só gira pela raiz
> quem tem `userData.giraRaiz` (GLB de herói sem metamorfose): billboard não tem frente e o
> metamorfoseado gira dentro do modelo de monstro (por isso a assinatura mantém `p.facing`
> **só** com `formaVisual`). O GLB que carrega depois lê `userData._facingRotY` em vez do
> `rotY` capturado. O deslize do `move_path` usa o mesmo `_girarRaizPeao3D`. Medido no
> navegador, mesmo roteiro (4 turnos andando): **20 → 0** chamadas de `build3DFig`.
> **Monstros, servos animados e herói metamorfoseado** seguem o mesmo princípio:
> `m.facing`/`a.facing`/`p.facing` saíram das assinaturas e `_setMonsterMeshFacing3D` é
> chamado após o `obterFig`. Para isso ele acha o grupo de direção **aninhado**
> (`_grupoDirecaoMonstro3D`: o wrap do GLB mora em raiz → corpo → wrap, e antes só filho
> direto era visto — por isso o deslize nunca girava GLB de monstro), guarda
> `userData._facingAtual` na raiz (o `montar` do GLB que chega depois o reaplica) e move os
> efeitos presos ao meio das 2 casas da criatura orientada (`userData._fxMeio`: fogo/gelo);
> o sprite orientado que carrega depois respeita o espelho atual. **Exceção:** o monstro
> ORIENTADO com GLB (2 casas, ex.: crocodilo) tem base/sombra dimensionadas pela direção
> (largura×comprimento trocam) e fora do grupo que gira — `_eixoDirecaoSig` põe só o
> **eixo** (h/v) na assinatura: virar 180° apenas gira, virar 90° reconstrói. Medido no
> navegador com o servidor congelado e GLBs carregados (3 monstros × 6 viradas):
> **18 → 0** reconstruções, e cada modelo girando para o ângulo certo. Teste:
> `tools/test_peao_sem_reconstrucao.js` (43).

> **Instrumentos do Bardo (Fase 1):** equipamento exclusivo do bardo (Henrique)
> que concede uma habilidade de assinatura escalável por qualidade. **Modelo
> 3-eixos:** `INSTRUMENTOS_BASE` (server.py) define 4 bases — `harpa`/`tambor`/`sino`/
> `alaude` — com `maos` (1/2, só economia de ação), `modo` (`ativada`/`passiva`),
> `habilidade_nome`, `desc`, `efeito`, custo-base e stats por qualidade
> (`velho`/`rustico`/`padrao`). Uma instância é criada por `criar_instrumento(base,
> qualidade, origem, encantamento, refinado_bonus, origem_bonus)` (item com
> `tipo_item:"instrumento"`, `name`/`emoji`/`item_slot`, `allowed_classes:["bard"]`) —
> guarda só os atributos; os números efetivos são derivados por `_instrumento_stats`
> (camadas Qualidade→Refinado→Origem→Encantamento; Origem/Encantamento plumbados mas
> não gerados na Fase 1). CD do save = `_instrumento_cd` = `8 + mod(DES)`. "Lendário"
> é só o rótulo do máximo dos 3 eixos. **Slot — mão do escudo:** o instrumento vive
> no `off_hand` (sem slot dedicado; compete com escudo/2ª arma). `_slot_category_for_item`
> mapeia `tipo_item=="instrumento"` → `off_hand`; o equipar reusa o pipeline de gear
> (`_executar_equip_from_bag`, ramo `off_hand`), com bard-only garantido por
> `allowed_classes`. Aquisição bolsa-primeiro (`_route_acquired_item`, sem
> auto-equipar); loja via `instrumento_sku` em `SHOP_MERCHANT`; loot reusa o pipeline
> de item. **Ativação:** `handle_usar_instrumento` (msg `usar_instrumento`) lê o
> `off_hand` (checando `tipo_item`), valida turno + economia de ação (flag
> `instrumento_usado`, resetada no fim do turno: 2 mãos = atacar OU tocar; 1 mão =
> atacar E tocar; máx. 1/turno) + custo 🍖/💧, e despacha por efeito:
> `_instr_nota_cortante` (Harpa, alvo único, save Reflexos meia), `_instr_acorde_trovejante`
> (Tambor, AoE raio, save + empurrão; `push=0` grava `mov_pen_*` — leitura no
> movimento do monstro é lacuna aceita da Fase 1), `_instr_ecos_dolorosos` (Sino, aura
> ativada por `duracao` rodadas; retaliação `_instr_ecos_retaliar` hookada em
> `_execute_one_monster_attack`, só melee via `not atk_def.get("range")`). **Sinfonia
> Heroica** (Alaúde) é passiva: `_cancao_nivel_atributo`/`_sinfonia_bonus` somam +1 aos
> atributos cobertos da Canção conforme a qualidade do Alaúde no `off_hand` (empilha
> com a espec. da Canção da Fase 1e). **Loadout de Henrique:** adaga real na mão
> principal + Alaúde Velho no `off_hand` (passiva → +1 Acerto na Canção);
> `test_bardo_espec` limpa o `off_hand` para isolar a base da Canção. **Cliente:**
> `game.js` `_bardInstrumentoBtn`/`acionarInstrumento` (botão no HUD só p/ instrumento
> ativado; Nota Cortante abre `openTargetModal`) + `aplicarTooltipInstrumento`/
> `_tooltipInstrumentoHTML` (quadro de hover com habilidade, `desc`, custo e stats —
> no botão do HUD e nos slots do paperdoll/bolsa, já que instrumentos não estão em
> `CATALOGO_ITENS`); `src/gameState.js` exporta `usarInstrumento`/`instrumentoBase`/
> `instrumentoEquipadoDe`/`instrumentoStatsClient`/`instrumentoDisponivel` (lêem o
> `off_hand`) e mapeia a categoria em `canPlaceItem`/`_slotCategoryForItem`; a tabela
> `INSTRUMENTOS_BASE` é enviada no `game_start`. **Fases 2–5 pendentes:** 2 Trompa/
> Lira/Flauta, 3 Réquiem Final (Violino), 4 Origens Élfica/Anã + Rúnico + Lendário +
> loot procedural, 5 Improviso/Gaita. Spec/plano em
> `docs/superpowers/{specs,plans}/2026-07-10-instrumentos-bardo-fase1*`. Teste:
> `tools/test_instrumentos_bardo.py`.

> **Fase 2 (Trompa/Lira/Flauta):** Chamado do General (Trompa, `chamado_general`) —
> cone direcional (`dir:[dx,dy]`, reusa `_cone_tiles`), Vontade → falha: medo
> (`com_medo`/`medo_rodadas`, reusa `_fugir_monstro`) + penalidade de movimento; sucesso:
> penalidade menor. A penalidade usa `_reduzir_mov_monstro`, que reusa o mecanismo da Cola
> (`mov_reduzido_orig`/`mov_reduzido_rodadas`, restaurado em `_processar_*_turno`) e **fecha
> a lacuna** do Tambor Velho da Fase 1 (o ramo `push=0` agora reduz o movimento de verdade).
> Dueto Marcial (Lira, `dueto_marcial`) — buff `dueto_marcial_ate`; o hook
> `_reacoes_instrumento_apos_ataque` (em `handle_attack`, site principal do acerto) faz o
> bardo revidar `_ataque_basico_reativo` quando um aliado adjacente ao bardo acerta um
> inimigo também adjacente; cota `_dueto_marcial_cap` = 1/rodada (2 se Rúnico — plumbado
> p/ Fase 4). Dueto Fantasma (Flauta, `dueto_fantasma`) — buff `dueto_fantasma_ate`/`_fracao`;
> o mesmo hook ecoa uma fração do dano do ataque básico do bardo no mesmo alvo (sem novo
> teste, sem recursão, só quando acerta). Guardas do Ecos (bardo vivo + instrumento ainda
> no `off_hand`) valem p/ Lira e Flauta. Cliente: `usarInstrumento(target, dir)` repassa
> direção; `acionarInstrumento` abre um seletor de 8 direções (`escolherDirecaoInstrumento`)
> p/ o Chamado; Lira/Flauta são auto-centrados. Loja: SKUs em `SHOP_MERCHANT`. Fases 3–5
> pendentes. Testes: `tools/test_instrumentos_bardo.py`.

> **Fase 3 (Réquiem Final / Violino):** habilidade sustentada de alvo único (2 mãos,
> `requiem_final`). Ativação `_instr_requiem_final` (alvo com LOS + `alcance` por qualidade;
> grava `requiem_alvo`/`requiem_contador` no bardo e `requiem_por` no monstro); toggle-off
> tratado cedo em `handle_usar_instrumento` (grátis, sempre disponível, mesmo após agir). DoT
> `_processar_requiem_turno` (no turno do alvo, junto de paralisia/veneno): contador sobe até
> o teto por qualidade (velho 3 / rústico 4 / padrão 5), Vontade → falha `contador×dado`
> (d2/d4/d6), sucesso sem dano; matar o alvo encerra. Taunt `_requiem_forca_bardo` (o alvo +
> monstros a ≤3 do bardo são forçados a atacá-lo — integrado em `_get_monster_primary_target`
> e nos 3 booleanos `forcado`). Concentração `_concentracao_requiem` (Vontade CD 8+dano ao
> sofrer dano; falha encerra) hookada no ataque de monstro + ticks de veneno/chamas/armadilha
> (todos via `_dano_em_alvo`); Origem Anã +2 plumbada p/ Fase 4. Manutenção
> `_cobrar_manutencao_requiem` (-2🍖/-2💧 no turno do bardo; sem recursos encerra).
> `_encerrar_requiem` (idempotente) chamado em morte do alvo/bardo, quebra de concentração,
> sem recursos, desequipar, recast e toggle. Cliente: mira como Nota Cortante (ou toggle-off
> se já ativo) + banner de status roxo em `renderMyPanel`. Animação visual: notas carmesim
> orbitam o alvo nos modos 2D/3D durante a sustentação; no turno em que o alvo falha Vontade,
> o enxame converge no impacto. Eventos `spell_animation` start/attack/end acompanham a ativação,
> dano e todos os caminhos de encerramento sem alterar a mecânica. Fase 4 Rúnico: Violino Rúnico dá
> -1 Vontade ao alvo. Testes: `tools/test_instrumentos_bardo.py`.

> **Fase 4a (Origens Élfica/Anã):** popula o eixo Origem (plumbado desde a Fase 1). Afixos por
> origem — Élfica {`cd`,`alcance`,`duracao`}, Anã {`fome_sede`(−1🍖−1💧),`duracao`,
> `concentracao`(+2 no Réquiem, lido em `_concentracao_requiem`)} — pré-rolados e filtrados por
> `_afixo_aplicavel`/`_afixos_validos_origem` (Élfica sem afixo aplicável, ex.: Alaúde, rebaixa
> p/ Humana). `_aplicar_afixo` ganhou `fome_sede`. `_instrumento_nome` acrescenta o adjetivo de
> origem com concordância de gênero (Élfica/Élfico, Anã/Anão). Roller procedural
> `gerar_instrumento_aleatorio` (ponderado: qualidade 35/30/25/10, origem 70/15/15; base sem
> afixo Élfico aplicável vira Humana). Loot: token autoral `{"tipo":"instrumento_aleatorio"}`
> resolvido por `_resolver_loot_instrumento` em `hidratar_itens_bau` (baús/recompensas) e na
> cadeia de loot de `_monster_dies` (drop) — designers posicionam o token; placement de
> referência no Bugbear das Sombras (3%). Loja: SKUs de origem (`instrumento_sku` com
> `origem`/`origem_bonus`; id `instrumento_{base}_{qualidade}_{origem}`) adicionados **para
> teste**. Cliente: `instrumentoStatsClient` espelha `fome_sede`/`cone`. Fase 4b: Encantamento
> Rúnico (8 efeitos) + Lendário + Rúnico no roller. Testes: `tools/test_instrumentos_bardo.py`.

> **Fase 4b (Encantamento Rúnico — framework + efeitos simples):** popula o 3º eixo. Camada
> Rúnica em `_instrumento_stats` (`_aplicar_runico` lê o dict `runico` do base quando
> `encantamento=="runico"`): Sino `dano→1d6`, Flauta `duracao +2` (3/4/5), Trompa `medo +1`
> (Amedrontado 2r). Violino Rúnico: `_processar_requiem_turno` passa `extra_mod=-1` no save de
> Vontade do alvo. Lira Rúnica: 2×/rodada (já plumbado em `_dueto_marcial_cap`). Nome
> (`_instrumento_nome`): sufixo "Rúnico/a"; **Lendário** (Refinado + origem≠Humana + Rúnico)
> substitui por "Lendária/o {Origem}" (ex.: "Harpa Lendária Élfica"). Roller sorteia Rúnico
> ~4% (independente de origem/qualidade). `instrumento_sku` ganhou `encantamento` (id
> `..._runico`); SKUs Rúnicos + 1 Lendário na loja **para teste**. Cliente:
> `instrumentoStatsClient` espelha a camada Rúnica. Fase 4c (efeitos Rúnicos bespoke): Harpa
> (Nota Cortante em linha), Tambor (Atordoa/−1 Ataque), Alaúde (+resistências na Canção) —
> uma Rúnica dessas 3 bases já pode ser gerada/comprada, mas seu efeito dedicado só chega na
> 4c. Testes: `tools/test_instrumentos_bardo.py`.

> **Fase 4c (Encantamento Rúnico — efeitos bespoke):** fecha os 8 efeitos Rúnicos. **Harpa**
> Rúnica: Nota Cortante vira reta direcional (`_nota_cortante_linha`, reusa `_caminho_relampago`;
> cada alvo Reflexos-meia); o cliente usa o seletor de direção do Chamado quando a Harpa é Rúnica.
> **Tambor** Rúnico: no Acorde, falha → `perde_turno` (Atordoado), sucesso → −1 Ataque até o
> próximo turno (`acorde_atk_pen_ate` lido por `_acorde_atk_pen`, somado ao `m_atk` no ataque
> modular `_execute_one_monster_attack` E no loop legado). **Alaúde** Rúnico:
> `_alaude_runico_resist` soma +1 em Fortitude/Vontade aos aliados sob a Canção (via `_testar_save`,
> escopo amplo; "sob a Canção" = chave `buffs_cancao` presente). Fase 5: Improviso/Gaita. Testes:
> `tools/test_instrumentos_bardo.py`.

> **Animação da Nota Cortante:** o servidor emite `spell_animation` após validar alvo/linha, sem
> interferir na resolução; `game.js` desenha a lâmina de vento atravessando o trajeto e a clave de
> sol dissonante no impacto, tanto em 2D quanto em 3D. Harpa Rúnica anima cada alvo da linha em
> sequência espacial. Testes: `tools/test_instrumentos_bardo.py`.

> **Fase 5 (Improviso/Gaita):** fecha o roadmap dos instrumentos. Base nova `gaita` (🪗, 1 mão,
> ativada, custo 3🍖/3💧) com a habilidade **Improviso**: `_instr_improviso` rola uma cascata 2d6
> (`_improviso_rolar_cascata`) numa **tabela meta** que invoca a habilidade de assinatura de outro
> instrumento **no tier da qualidade da Gaita** — sintetizando um instrumento virtual
> (`_improviso_virt_st`) e reusando os `_instr_*` existentes. Tabela: 2 Desafinado (bardo -1
> ataque/CD, `desafinado_ate`), 3 Falha, 4 Ecos/5 Dueto Marcial/6 Dueto Fantasma/10 Sinfonia
> (forçados a 1 rodada; Sinfonia via `sinfonia_temp_ate`), 8 Acorde (auto), 7 Nota Cortante/9
> Réquiem-1ª-rodada (`_improviso_requiem_tick`)/11 Chamado (enfileirados em `improviso_pendente`,
> mirados pelo cliente via `improviso_alvo`). **12 = Encore:** rola +2×; 2º 12 → **Encore Menor**
> (`_aplicar_encore_menor`: aliados em raio 5 gastam -1🍖/💧 por 1 rodada + Mago/Clérigo 1 magia
> grátis); a Gaita **Rúnica** recursa em cada 12 e um 3º 12 → **Grande Encore**
> (`_aplicar_grande_encore`: 1d4 rodadas — todos sob a Canção agem sem custo, Mago/Clérigo magias
> ilimitadas). O desconto de custo passa por um **helper central novo**
> `_pagar_fome_sede`/`_custo_fome_sede_efetivo`, para o qual os débitos de fome/sede das ações
> ativas (magia, curas, imposição, técnica, armadilha, instrumentos, manutenções Canção/Réquiem)
> foram migrados. Hooks de aura (`_instr_ecos_retaliar`, `_bardo_dueto_marcial`, Dueto Fantasma,
> `_sinfonia_bonus`) passam a aceitar `off base=="gaita"`. Aquisição: SKUs na loja + `gaita` em
> `_ROLLER_BASES` (loot procedural). Cliente: `game.js` `renderImprovisoQuadro` (quadro da
> cascata) + fila de mira; `src/gameState.js` `improvisoAlvo` + evento `improvisoResultado`.
> O instrumento virtual herda a qualidade, os bônus de refinamento e origem e o
> encantamento da gaita. O quadro mostra os valores efetivos. Nota Cortante e Chamado
> do General usam para a mira a linha e o cone calculados pelo servidor. O Réquiem
> improvisado compartilha a validação de alcance, altura e visão do Violino, e aplica
> um pulso imediato. Após cada escolha ou passo sem alvo válido, `improviso_proximo`
> envia a próxima mira com o estado atualizado.
> **Animações da Gaita:** `desafinado_gaita` desenha notas tortas tremendo e se desfazendo;
> resultado 10 reaproveita `cancao_heroica`; `gaita_encore` divide a nota em pares e, no Grande
> Encore, expande uma onda dourada até os aliados sob a Canção. Efeitos em 2D/3D, sem alterar regras.
> Spec/plano em `docs/superpowers/{specs,plans}/2026-07-12-instrumentos-bardo-fase5*`. Teste:
> `tools/test_instrumentos_bardo.py`.

### Chicote do Encore (2026-11-13)

`chicote_encore` custa 2.800 moedas, causa 1d4 cortante com Destreza, alcance 2, pode ser usado na mão secundária e é exclusivo do Bardo. Usa `assets/itens/chicote_do_encore.png`. Quando equipado junto com uma Gaita, após a rolagem inicial do Improviso, o Bardo pode uma vez a cada 10 rodadas trocar qualquer resultado que não seja 12 por um Encore (iniciando a cascata normal de dois resultados extras) ou transformar um 12 natural em Grande Encore. Manter o resultado não gasta a recarga. A opção de Grande Encore só aparece quando a Canção Heroica tem aliados ativos. O chicote não dá bônus fixo de acerto ou dano. Estado pendente via `improviso_encore_choice`; recarga `chicote_encore_ready_round` guardada na arma equipada e sincronizada à cópia de combate. Está nas cinco listas `ferreiro_weapon`, no catálogo de itens/editor e usa o quadro de escolha do cliente.

> **Modo Mestre Jogador (Fase A — núcleo de controle):** modo opcional em que um
> humano assume o papel de **mestre** (7º participante, sem herói) e controla os
> monstros já colocados. Rastreado por `self.master_pid`/`self.master_name` (NÃO
> fica em `self.players` durante a partida — extraído em `start_game` —, então todo
> laço que itera heróis segue intocado; a conexão fica em `self.connections`, então
> os broadcasts o alcançam). Assento no lobby via `claim_role` (`is_master`; teto 6
> heróis + 1 mestre; `_can_start` ignora o mestre). Cada monstro tem `control_mode`
> (`auto`/`semi`/`manual`, lido via `.get(...,"auto")`); `_mestre_ativo()` (mestre
> conectado) — quando False, todo monstro é tratado como `auto` e a partida é
> **byte-idêntica** à do jogo sem mestre. Despacho no ramo de monstro de
> `_activate_initiative_actor` (`monster_step`): **auto/semi** → `gm_phase(monster)`
> (o Semi força o alvo em `_get_monster_primary_target`, abaixo de
> réquiem/provocação/taunt); **manual** → `_master_manual_window` (janela bloqueante
> via `asyncio.Event` + timer anti-AFK de 60s que resolve via IA, espelhando o
> Último Esforço). Handlers `handle_mestre_set_modo`/`set_alvo` (guarda de fase
> `playing`) e `handle_mestre_mover_monstro`/`atacar_monstro`/`encerrar_monstro`
> (guarda `pid==master_pid` + `monster_id==master_manual_mid`; move reusa
> `_commit_monster_step`, ataque reusa `_execute_one_monster_attack` com alcance
> melee/ranged). `master_pid`/`master_manual_mid` vão nos payloads city/game_state.
> Desconexão do mestre: `_on_master_disconnect` fecha a janela Manual aberta (o
> monstro interrompido age via IA) e os monstros voltam ao auto; reconexão pelo
> `rejoin` (casado por `master_name`). Vitória/derrota do mestre saem de graça dos
> fluxos existentes (TPK / objetivo cumprido); sem métrica de Tensão (Camada D).
> Cliente da Fase A: lobby toggle + HUD do mestre + visão sem névoa. Spec/plano em
> `docs/superpowers/{specs,plans}/2026-07-13-modo-mestre-jogador-fase-a*`.
> Teste do servidor: `tools/test_modo_mestre.py`.

> **Modo Mestre — Combate ao avistar, controle manual e ficha do monstro:** camada
> seguinte à Fase A (só ativa com `_mestre_ativo()`; sem mestre, tudo byte-idêntico).
> **Despertar por avistamento:** `_verificar_avistamento` (idempotente, chamado após
> `handle_move` e `handle_open_door`) — se um herói vivo (`_ativo`) tem linha de visão
> a um monstro dormente (`_heroi_enxerga_monstro`: raio de visão do HERÓI +
> `_tem_linha_de_visao` + oclusão por objetos altos `_tall_oclui_caminho`), acorda a
> **sala inteira** dele: seta `alertado=True` e `control_mode="manual"` em cada
> monstro do grupo (por `room_id`; sem sala → só ele) e narra "⚔️ Combate!" uma vez
> por sala. **Dormência generalizada:** `_monstro_ativo_em_combate(m)` é o predicado
> único que decide se um monstro age / é controlável / é alvo — COM mestre: só se
> `alertado`; SEM mestre: ativo a menos que a sala esteja trancada (comportamento
> antigo). O despacho de iniciativa (`monster_step` em `_activate_initiative_actor`)
> e o alvo de habilidades pulam o monstro quando o predicado é falso — um monstro
> ainda não avistado fica parado e **não** abre a janela Manual quando sua iniciativa
> chega. **Cliente (puro, sem servidor):** a tela de seleção troca o carrossel de
> peões pela **imagem do mestre** (`assets/portraits/mestre_do_jogo.jpeg`) quando você
> assume o papel (`_csApplyMasterMode` cria `#cs-master-portrait`); e o mestre abre a
> **ficha do monstro** (`renderFichaMonstro` → painel `#ficha-monstro` no canto
> inferior-esquerdo: HP/CA/movimento, atributos, ataques e habilidades) clicando num
> monstro no tabuleiro (ramo de mestre em `handleTileClick` via `_monstroEmCasa`) ou
> numa linha do HUD do mestre; a ficha some ao sair da masmorra e para não-mestres.
> Os dados vêm do dict completo do monstro serializado em `game_state.monsters`
> (`push_state` faz `dict(m,…)`), cobrindo monstros de ficha nova (`attacks`/
> `special_abilities`) e legados (`atk_bonus`/`damage`). Spec/plano em
> `docs/superpowers/{specs,plans}/2026-07-14-modo-mestre-combate-controle*`.
> Teste do servidor: `tools/test_modo_mestre.py` (75 checks).

> **Modo Mestre — Camada B: Reforços do Mestre:** o autor grava
> `master_reinforcements: [{type,count}]` na masmorra (editor, seção "Reforços do
> Mestre" no painel de nível de masmorra; validado em `validar_dungeon`). Ao entrar
> na dungeon o servidor materializa `self.master_reserve` (`type→count`, via
> `_carregar_master_reserve`; inerte sem mestre). A mensagem `mestre_implantar_reforco`
> (`handle_mestre_implantar_reforco`) cria o monstro via `make_monster` numa casa livre
> (`_tile_livre_para_reforco`, espelha `_free_drop_tile_near`), `alertado`+`manual`;
> ele entra sozinho na iniciativa da próxima rodada (`_rebuild_initiative` itera
> `self.monsters` fresco). `master_reserve` vai no `game_state` enriquecido com
> name/emoji para o HUD. Cliente: `GS.mestreImplantarReforco` + seção "Reforços" no
> `renderMasterHud` com modo de clique-para-implantar (`window._modoImplantarReforco`,
> tratado no ramo de mestre de `handleTileClick`; Esc cancela). Só-mestre; sem mestre,
> byte-idêntico. Spec/plano em
> `docs/superpowers/{specs,plans}/2026-07-15-modo-mestre-camada-b-reforcos*`.
> Teste: `tools/test_modo_mestre.py`.

> **Modo Mestre — Camada C: ND unificado + Termômetro (editor) + Minimapa (mestre):**
> auxílios de dificuldade — design-time no editor + leitura só-mestre em jogo; **nada
> muda no runtime** (o `expected_party` é só referência). **ND unificado:** todo
> monstro tem `cr`; helper module-level `monster_cr(mdef)` (cr explícito, senão
> fallback `_CR_POR_TIER` por `tier`; sem tier→tier1). Os 6 legados ganharam `cr`
> (goblin .25/skeleton .5/orc .75/dark_mage .5/troll 1.5/dragon 5). **Grupo esperado:**
> campo `expected_party {heroes 1-6, level ≥1}` da masmorra (`_norm_expected_party`,
> `validar_dungeon`, default {4,1}), serializado em `game_state`. **Módulo compartilhado
> `src/difficulty.js`** (`window.Difficulty`): `crFromEntry`/`poder(h,l)=h×l`/
> `faixa(nd,pod)` (Fácil<0.4 / Equilibrada<0.8 / Difícil<1.2 / Mortal, cores) — ponto
> ÚNICO de calibração; incluído em `index.html` e `tools/editor.html`. **Termômetro no
> editor** (`tools/editor.js`, painel `!S.sel`): total + pior sala (por `room_id`) +
> preview 2/4/6. **Minimapa de CR do mestre em jogo** (`game.js`, só `GS.isMaster()`):
> o `#ficha-fab` (🎒 Inventário) vira 🗺️ "Mapa de CR" (`_atualizarFichaFab` no hook de
> `gameState`); `abrirMinimapaCR`/`renderMinimapaCR` desenham as salas de
> `game_state.rooms` coloridas pela faixa, CR por sala (`_crPorSalaMapa` de
> `monsters[].cr`/`room_id`), **CR médio = média das salas** no topo, seletor 2/4/6;
> nunca visível aos jogadores (só UI). Spec/planos em
> `docs/superpowers/{specs,plans}/2026-07-15-modo-mestre-camada-c*`. Teste servidor:
> `tools/test_modo_mestre.py` (seções [19]/[20]).

> **Camada C — ND/XP de armadilha:** cada tipo de `ARMADILHAS` tem `cr`; helpers
> module-level `trap_cr(meta)` (cr explícito, senão derivado da `dificuldade`, senão
> 0.3) e `trap_xp(cr)=round(cr×TRAP_XP_POR_CR)` (=20). Só armadilhas **autoradas**
> (não as `aliada` do Luccas nem os buracos procedurais). **XP:** `_conceder_xp_armadilha`
> concede uma vez (flag `xp_concedido`), dividido entre os heróis vivos (com
> `_check_level_up`), ao **desarmar** (`handle_desarmar_armadilha`, sucesso) OU ao
> **disparar e o herói-alvo sobreviver** (`_disparar_armadilha`, nos 3 pontos de saída:
> alvo-único, teletransporte e dardos). **cr no termômetro/minimapa:** o `cr` das
> autoradas vai em `game_state.armadilhas` (`_serializar_armadilhas`; `aliada`→0) e no
> catálogo do editor (`export_catalog.py` → `editor_catalog.js`); `_crPorSalaMapa`
> (game.js) e `_ndPorSala` (editor.js) somam as armadilhas por sala (casando `pos` à
> sala que a contém). Teste: `tools/test_modo_mestre.py` (seções [21]/[22]).

> **Camada C — Salas obrigatórias:** cada sala aceita `required` (bool) +
> `required_mode` (`visit`|`clear`, default `clear`), marcado no painel da sala do
> editor. Novo tipo de objetivo `salas_obrigatorias` (principal/secundário no dropdown
> `OBJ`): cumprido quando TODAS as salas `required` atendem sua condição — `clear` =
> sem monstros vivos com aquele `room_id` (sala vazia já conta); `visit` = um herói
> entrou (rastreado em `self.salas_visitadas`, populado em `handle_move` reusando o
> `entered = player_room(...)`). Helpers `_sala_obrigatoria_ok`/
> `_salas_obrigatorias_progresso`; o payload de status (`_objetivo_payload`) inclui
> `progresso {feitas,total}` → o HUD (`_objRow` em game.js) mostra "N/M salas".
> `validar_dungeon` rejeita `salas_obrigatorias` sem salas marcadas e `required_mode`
> inválido. Só design-time/objetivo (sem trava de encerramento extra). Teste:
> `tools/test_modo_mestre.py` (seção [23]).

> **Camada C — Validador de design (editor):** só-avisa (nunca bloqueia). Em
> `tools/editor.js`, funções `_grafoSalas` (grafo de salas via BFS nos tiles de chão:
> conectividade da entrada + adjacência parando ao entrar noutra sala + distância) +
> `_ndSalaMap` (ND por sala, reusa a lógica do termômetro) + `_validarDesign`. 5 regras
> viram avisos: **R4** conectividade (sala isolada), **R2** distância spawn→boss (nº de
> salas, mín. `VALID_MIN_SALAS`=3), **R5** descanso antes do boss (vizinha com ND ≤
> `poder×VALID_REST_FATOR` ou role `empty`), **R6** teto do ND **médio** da rota crítica
> (=salas `required`; > `poder×VALID_R6_FATOR`), **R3** picos entre salas obrigatórias
> consecutivas (Δ > `VALID_MAX_PICO`). Boss/entrada por `role`. UI: seção "⚠️ Avisos de
> design" no painel de nível de masmorra (`_avisosDesignHTML` após o termômetro), live.
> Limiares = constantes no topo do módulo (tunáveis). **R1** rota alternativa: detecção de
> gargalo/cut-vertex (`_alcancaSemSala` — remove cada sala intermediária e vê se o boss ainda
> alcança a entrada; por Menger ⇔ ≥2 caminhos vértice-disjuntos). Editor não roda no MCP (arquivos externos viram snapshot) — grafo
> validado por teste node sintético. Spec: `docs/superpowers/specs/2026-07-16-validador-masmorra-design.md`.

> **Modo Mestre — Camada B: Falas de NPC:** marcadores de fala autorados no editor
> que exibem um **balão leve** em jogo (`#fala-popup`, distinto do log `gm_narration`
> e da story de tela cheia). Cada fala = `{id, pos, falante:{nome,emoji}, texto,
> trigger}`; **3 gatilhos** (`trigger.tipo`): `proximidade` (herói a ≤`raio` Chebyshev
> do marcador), `sala` (herói entra na sala do marcador) e `manual` (botão do mestre
> no HUD). Cada uma dispara **uma vez** (flag `disparada`). Servidor: `self.falas`
> carregado na entrada da masmorra (`disparada=False`); `_verificar_falas(p, entered)`
> hookado em `handle_move` (proximidade + sala, reusa o `entered=player_room` do
> rastreio de visita); `_disparar_fala` (idempotente) → broadcast `{type:"fala",
> falante, texto, pos}`; `handle_disparar_fala`+dispatch `disparar_fala` (guarda
> `pid==master_pid` + `_mestre_ativo()` + só `manual` + não-disparada). As
> `proximidade`/`sala` disparam **com ou sem mestre** (CPU no papel); a `manual` só
> com mestre humano (ninguém clica sem ele). `push_state` serializa as `manual`
> não-disparadas em `game_state.falas` (p/ o HUD). `validar_dungeon`: texto
> não-vazio, gatilho válido, `pos` no grid. Editor (`tools/editor.js`): ferramenta
> "fala NPC" + entidade `S.falas` + painel (emoji/nome/texto/gatilho/raio) + marcador
> 💬 no mapa + seleção/mover/apagar + save/load + validação. Cliente: `game.js` balão
> com fila (auto-dismiss 5s, clique avança) + seção "💬 Falas" no `renderMasterHud`
> (dispara as manuais); `src/gameState.js` `dispararFala(id)` + evento `fala`.
> Spec: `docs/superpowers/specs/2026-07-16-falas-npc-design.md`. Teste:
> `tools/test_modo_mestre.py` (seção [24]).

> **Modo Mestre — Controle manual do monstro (SP1):** na janela Manual, o monstro
> se move como um herói — as casas alcançáveis (BFS footprint-aware sobre o
> `movement` real, autoritativo em `_master_reach_bfs`/`_master_monster_reach`,
> enviado em `game_state.master_manual_reach`) aparecem em azul; clicar numa delas
> anda até lá via `mestre_mover_monstro_para`→`handle_mestre_mover_monstro_para`
> (path-walk por `_master_path_to` + `_commit_monster_step`, gastando
> `master_moves_left`). As setas do HUD saíram. Clicar num herói no alcance ataca
> (reusa `mestre_atacar_monstro`). A ficha (`renderFichaMonstro`, agora à direita
> abaixo do HUD) ganhou seção **Ações**: habilidades ativas resolvíveis por
> `_use_monster_ability` (save+dc — as do editor de criaturas) têm botão **Ativar**
> (`mestre_usar_habilidade`→`handle_mestre_usar_habilidade`, mira um herói, consome
> a ação via `_master_acted`, mostra usos/recarga de `ability_uses`/
> `ability_cooldowns`); as demais aparecem como "IA apenas"
> (`_habilidade_ativavel_manual` é o ponto de plugagem futuro). Sem mestre,
> byte-idêntico. SP2 (pendente): inventário de itens do monstro. Spec/plano em
> `docs/superpowers/{specs,plans}/2026-07-17-modo-mestre-controle-manual-monstro-sp1*`.
> Teste: `tools/test_modo_mestre.py` (seções [25]/[26]).

> **Modo Mestre — Inventário do monstro (SP2):** o mestre usa os itens de bolsa da
> criatura e ativa TODAS as habilidades especiais dela na janela Manual. Apoia-se no
> sistema de equipamento já existente (`equipment_enabled`/`equipped_items` →
> `_aplicar_equipamentos_monstro`, que equipa arma/armadura afetando ataque/CA e
> coleta `m["equipment_consumables"]`, os itens `item_slot=="bag"`). **Itens:**
> `use_item`-do-mestre via `mestre_usar_item`→`handle_mestre_usar_item` (reusa
> `_monster_throw_item` p/ arremessáveis mirando um herói; heal/regeneration/atk_bonus/
> coat_poison/antidote/veil_shadow p/ alvo-próprio; pergaminho `scroll` só se
> `_monster_e_conjurador` via `_executar_magia_grimorio`; food/ração/vinho/cerveja
> recusados — sem efeito em monstros). Economia **espelha o jogador**: consumível de
> bolsa = ação bônus (`_master_bonus_acted`), arremesso/pergaminho = principal
> (`_master_acted`), ambos resetados na abertura da janela. Itens não usados caem no
> loot na morte (comportamento de `equipped_items` já existente). **Habilidades de
> editor (herói/guilda):** o SP1 só tornava ativáveis as save+dc; agora as derivadas
> de herói/guilda (`source in {heroi,guilda}`, ex.: Mira Certeira) também são, via o
> helper `_ativar_editor_ability` (extraído de `_monster_try_editor_ability` e
> compartilhado IA+mestre — contadores `monster_ability_uses`/`monster_ability_cooldowns`);
> `_habilidade_ativavel_manual` e `handle_mestre_usar_habilidade` ganharam o ramo (b)
> self-buff (sem alvo). Cliente: `renderFichaMonstro` ganhou seções **Itens** (botão
> Usar; arremessável/pergaminho abrem mira num herói via `_mestreUsarItemFicha`;
> food/só-conjurador rotulados) e **Equipado** (arma/armadura em leitura);
> `ativavel`/`usosRest`/`cdRest` cobrem as duas famílias de contador (`ability_*` vs
> `monster_ability_*`); `mestreUsarItem` em `gameState.js`. Monstro exemplo:
> **"soldado"** em `monstros_personalizados.json`. Sem mestre, byte-idêntico. Spec/
> plano em `docs/superpowers/{specs,plans}/2026-07-17-modo-mestre-inventario-monstro-sp2*`.
> Teste: `tools/test_modo_mestre.py` (seções [27]/[28]).

> **Simulador do editor ("🧪 Testar como Mestre") — mesma tubulação de turno do
> jogo:** a sala descartável (`_criar_sala_teste_masmorra`) tem **heróis-teste**
> (`handle_mestre_adicionar_heroi_teste` → `make_player` + `test_hero=True` +
> `_equipar_kit_heroi_teste`: mago/clérigo recebem TODAS as magias implementadas da
> classe, o ladino um frasco de veneno) e uma **fila própria** `self.test_combat`
> (`_teste_combate_fila/_preparar_ator/_proximo/_avancar/_fechar_vez_atual`),
> deliberadamente separada de `initiative_order`. As ações do herói-teste passam por
> `handle_teste_acao_heroi` (ponte com lista explícita; a ação `hero_skill` supre os
> painéis que a ficha do simulador não tem — `tipo` da Purificação inferido do alvo,
> `bonus` do Guerreiro da Luz por preset, `atributos` da Canção). **Regra:** o
> simulador NÃO tem "preparação enxuta" — cada ator passa pelos MESMOS prólogos do
> jogo real: herói = `_start_initiative_player_turn` ao abrir e
> `_reset_fim_turno_jogador` (extraído de `handle_end_turn`) ao fechar; monstro =
> `_upkeep_inicio_turno_monstro` (False = turno consumido → a fila pula o ator) +
> `_processar_onda_envolvente_turno` + `_preparar_janela_controle_monstro` +
> `_upkeep_inicio_turno_manual`; virada de rodada = `_virada_de_rodada` (extraída de
> `_advance_initiative`). Sem isso recargas, ticks de veneno/chamas, regeneração,
> manutenções de classe, buffs de turno (Golpe Devastador/metamagia viravam
> permanentes) e todo o controle de multidão ficavam congelados ali. Troll a 0 HP
> (`troll_regenerando`) continua na fila (`_teste_combate_monstro_vivo`). **Fix
> irmão na janela Manual real:** `_upkeep_inicio_turno_monstro` grava
> `_cds_antes_prologo` e `_upkeep_inicio_turno_manual` não baixa de novo a recarga
> que o prólogo de espécie já baixou (Explosão de Vapor caía 6→4 por rodada). E o
> mesmo padrão recorrente de [[modo-mestre-manual-pula-gm-phase]] fechado para mais
> espécies: Caça em Bando (`_lobo_bando_atk`) dá +1 no acerto a cada lobo quando
> existe outro lobo vivo e ativo em combate com o mesmo `room_id` (não exige
> adjacência nem alvo compartilhado). Com um Alfa ativo, Líder da Matilha acrescenta
> +1 no ataque e no dano por cada outro lobo vivo e ativo da sala, acumulando com
> Caça em Bando; Derrubar (`_lobo_derrubar`, IA+Manual),
> Mordida Corrosiva do Devorador de Metal (no ataque manual), Fúria Cega
> do orc e Concentração Sombria do necromante (snapshots de HP movidos para o
> prólogo comum; as IAs só leem `furia_cega`/`_sem_magia_turno`), e as técnicas
> `golpe_devastador_troll`/`pressao_constante_troll`/`investida_brutal_troll`
> (contador `_troll_move_count`), `arremesso` do goblin (`_goblin_arremesso_em`) e
> `dominar_morto_vivo` viraram ativáveis em `handle_mestre_usar_habilidade`
> (cliente: `_MP_HAB_EXTRAIDAS`/`_MP_HAB_SEM_MIRA`). Teste:
> `tools/test_simulador_turno.py` (66 checks, dirige a sala real sem navegador).

> **Agarrão de criatura (crocodilo/cobra) — efeito NO ACERTO mora no pipeline de
> ataque:** `agarrar` (Crocodilo, Fort CD 12) e `constricao` (Cobra, Fort CD 11)
> disparavam só dentro de `_ai_crocodilo_jovem`/`_ai_cobra_constritora`, depois da
> chamada de ataque — então sob **controle Manual** (Mestre, Comando, Dominar Mente),
> que ataca por `handle_mestre_atacar_monstro` → `_execute_one_monster_attack`, a
> mordida acertava e nada acontecia. O teste passou para `_agarrao_no_acerto`, chamado
> de dentro de `_execute_one_monster_attack` ao lado de `onda_envolvente`/`infeccao`
> (que sempre funcionaram justamente por estarem lá); a tabela `_AGARRAO_ON_HIT`
> (id → emoji/narração) é o ponto de extensão para novas espécies que agarrem, e a
> CD/save vêm da própria ficha. O dano automático em quem já está preso saiu das duas
> IAs para `_esmagar_preso` + `_preso_adjacente` (tabela `_ESMAGAR_PRESO`: dado padrão
> + narração), agora também **ativável pelo mestre** — `atq_mandibula`/`esmagar` passam
> na frente do corte de `action_type:"passiva"` em `_habilidade_ativavel_manual` e têm
> ramo próprio em `handle_mestre_usar_habilidade` (sem mira: o alvo é sempre o preso;
> custa a ação principal). **Arrastar** virou `_arrastar_preso`, chamado no fim de
> `_commit_monster_step` (comum a IA e Manual): quem está agarrado acompanha o monstro
> mantendo-se adjacente (`_casa_livre_ao_lado`, que prefere a casa recém-liberada e é
> footprint-aware); sem casa livre o agarrão se rompe, em vez de travar o preso. Isso
> substituiu o bloco da IA que teleportava o herói para CIMA do crocodilo. Cliente:
> `_MP_ESMAGAR_PRESO` em `game.js` espelha a exceção nas 3 pontas (filtro de
> `special_abilities` da ficha, `_mpAtivavel` e `_mestreAtivarHabilidade`).
> **O agarrão também prende MONSTRO, não só herói** — o gancho fica fora do ramo
> `is_player` (animados seguem de fora: usam `vida_atual`). Isso era obrigatório
> para a **mesa livre do editor** ("🧪 Testar como Mestre"), que nasce com
> `players = {}` e onde o único alvo possível é outra criatura — ali nenhum efeito
> no acerto contra herói (veneno, infecção, Onda Envolvente) é observável. Também
> cobre Comando/Dominar Mente, os outros dois casos em que `_alvo_manual_mestre`
> aceita alvo-monstro. O estado da criatura agarrada espelha o do herói:
> `_agarrados_por`/`_preso_adjacente` varrem heróis **e** monstros;
> `_commit_monster_step` recusa o passo de quem está preso (guarda `_captor_ativo`,
> que também zera as casas azuis em `_master_monster_reach`); a tentativa de escape
> entra no prólogo compartilhado `_upkeep_inicio_turno_monstro` reusando
> `_processar_escape_agarrar` (que já era genérico), e a falha zera o movimento sem
> tirar o ataque; `_monster_dies` solta heróis e criaturas. Teste:
> `tools/test_agarrao.py` (39 checks, cobre IA, Manual e mesa livre).

> **`ai_type` de espécie vale em ficha personalizada:** `_run_monster_ai` mandava
> TODA ficha com `_personalizado` para `_run_profile_ai`, o que tornava o campo
> `ai_type` inerte nelas — embora `_validate_custom_monster` valide esse campo
> justamente contra os `ai_type` existentes em `MONSTER_DEFS`. Consequência: salvar
> um nativo por cima dele mesmo no Editor de criaturas (`overwrite_native`) trocava
> a IA da espécie por "agressivo" em silêncio (o crocodilo perdia Mandíbula
> automática, arrasto e perseguição; o grotão, a Cauda Varredora; o lagarto, o Combo
> Devorador). Agora o desvio para o perfil genérico só acontece quando o `ai_type`
> é um dos **`AI_PROFILES`** (agressivo/tatico/cacador/conjurador/emboscador/
> protetor/covarde/irracional/sentinela); um `ai_type` de espécie cai na IA nativa
> daquela criatura. Inerte para as fichas existentes, que gravam `ai_type:
> "agressivo"`. **Armadilhas conhecidas do mesmo import** (dados, não código): o
> editor zera `resistances`, reescreve `weaknesses`, perde `garra_attack`/
> `loot_table`, zera `spawn_min/max`, normaliza `size` e — por ligar
> `apply_attribute_damage` mantendo o modificador embutido em `damage` — **dobra o
> bônus de atributo no dano** (o `damage` do editor é só o dado: "1d8", e o motor
> soma o modificador). Além disso `_apply_custom_monsters` força `m["movement"] = 6`
> em toda ficha personalizada, ignorando o valor do arquivo.

> **Hostilidade entre monstros no Bestiário:** cada ficha tem filtros próprios
> em `monster_hostility.json`, editados na aba Bestiário (`tools/editor_bestiary.js`)
> e validados em `server.py`. Os filtros são combinados por OU: todos os monstros,
> qualquer subtipo, ou tipos específicos pelo id estável da ficha. Sem regra,
> continua sem agressão automática entre monstros. A IA considera criaturas vivas
> da mesma sala que consiga perceber; a escolha genérica usa o executor normal de
> ataques e inclui o ataque básico das fichas legadas sem lista `attacks`. Um ataque
> tentado (mesmo se errar) dá ao alvo memória curta do agressor:
> ele prioriza a retaliação no próximo turno normal, procura a última posição
> conhecida se o agressor sair de vista, e esquece após três rodadas. Os modos do
> Mestre preservam o controle manual e os alvos forçados. Testes: `tools/test_monster_hostility.py`
> e `tools/test_modo_publico.py` (handler de gravação protegido no modo público).
> Cada monstro colocado no mapa da masmorra também pode herdar o Bestiário, desligar
> sua hostilidade ou definir filtros próprios de todos/subtipos/tipos. O override é
> salvo em `monsters[].hostility_override`, validado ao carregar a masmorra e tem
> precedência apenas para aquela colocação.

> **Campo de Treinamento — hostilidade (2026-10-08):** a ala 46–48 incorpora
> o layout de `Downloads/campo_de_treinamento (1).json`: a sala 46 ensina a
> abrir a porta, observar os monstros hostis entre si e usar a Granada Superior;
> as práticas de consumíveis ficam na 47 e as de resistência/vulnerabilidade na
> 48. `fala_hostilidade` e seus textos bilíngues vêm de
> `tools/tutorial_guia_comum.py`/`tools/gerar_guia_comum.py`. O campo opcional
> `monsters[].autonomous_hostility` preserva a luta automática ao despertar no
> Modo Mestre apenas para os monstros marcados; outras salas continuam em Manual
> quando despertadas por avistamento. O editor de masmorras mantém esse campo no
> roundtrip. Conhecimento das Lendas mostra “Hostil a todos os monstros” no
> tooltip completo do Bardo quando `hostility_override.rules.all_monsters` vale.
> **Revisão narrativa (2026-10-10):** `fala_hostilidade` avisa antes da porta que há barulho de conflito, sem dizer que os monstros estão dormentes. Ao abrir, surge o título “O inimigo do meu inimigo...” e a cena `assets/tela de transição/tutorial/mestre_inimigo_do_meu_inimigo.png`, com o Mestre orientando o grupo a observar o rato e o escorpião lutarem, acompanhar os pontos de vida e escolher quando lançar a Granada Superior. O banner só aparece após a abertura. Títulos de passo são bilíngues, passam por `_guia_payload` e são preservados pelo editor (`editor_guia_logic.js`).
> **Correção da sequência (2026-10-10):** depois de abrir a porta, o herói confirma que observou a luta; em seguida, o Mestre orienta usar os monstros contra si mesmos. O primeiro fim de turno deixa os inimigos agirem; o passo seguinte pede para acompanhar os PV e deixá-los enfraquecer. O segundo fim de turno revela a instrução da Granada Superior antes que a luta termine. O arremesso leva ao passo para finalizar sobreviventes. A tarefa exige que a sala 46 esteja limpa (`requer_sala_limpa`); `_monster_dies` verifica essa condição após cada morte e o Mestre mostra “Estratégia perfeita!” antes de concluir a lição.

> **Assassino Goblin:** ficha nativa `goblin_assassino`, com estatísticas e arte 2D
> `goblinDual` do Goblin Dual, GLB próprio `assassino_goblin.glb`, IA `goblin_assassin` e habilidades de esconder-se e
> ataque furtivo. Ao ser percebido, tenta Furtividade contra a maior Percepção dos
> heróis que o veem; se passar, fica invisível aos jogadores e espera o turno seguinte.
> Ao atacar, revela-se; o primeiro ataque recebe vantagem e, se acertar, +2d4. O
> monstro usa duas adagas (+4, 1d4+2 cada); mantém o arremesso do Goblin Dual como
> ação bônus, mas não o usa enquanto ainda está escondido. Seu saque garantido é uma
> adaga. Cada exemplar carrega um frasco de Fungo Acre, Dor Escarlate e Tinta do Polvo
> Abissal; um deles recebe ao menos uma melhoria e há 10% de chance de essa dose ter
> as três melhorias máximas (Fatal). Tem 40% de chance de soltar 10 moedas. O Mestre
> ainda vê e seleciona o peão escondido. Começa com a adaga envenenada com Fungo Acre;
> ao acertar, a IA consome a dose aplicada e prepara uma das doses restantes para o
> próximo acerto, respeitando as melhorias do frasco.
> Renderização 2D/3D e destaques de
> alvo ignoram o monstro escondido para os jogadores; o servidor também recusa um
> ataque direto enviado para esse alvo.

> **Bandido (ND 1):** ficha nativa `bandido` com IA própria, PV 9, CA 15
> (CA base 14 + Manto), movimento 7, atributos e salvamentos do Ladino e ataque
> +4. Cada exemplar tem 70% de chance de adaga ou bordão (50/50; adaga tem 50%
> de chance de uma segunda) e 30% de chance de besta com 10 virotes. Para a besta,
> há chances independentes de 10% para o lote ser incendiário e 10% para ser de
> prata; ambos podem ocorrer juntos. Virote incendiário causa +1d4 de fogo; o de
> prata causa +1 dano e conta como prata. Sem virotes, usa a coronhada 1d4+DES.
> A IA usa Esconder-se (recarga 4 rodadas) e Ataque Furtivo 1 (+2d4 no primeiro
> golpe ao sair das sombras); prepara a fórmula sorteada entre `lamina_escondida`,
> `armadilha_incendiaria` e `rede`, com 3 rodadas de recarga, evitando a própria
> armadilha. Há 20% de chance de carregar 1–2 frascos de Fungo Acre, consumidos
> no acerto após envenenar a arma. Ao
> morrer, deixa 2–10 PO. Retrato e miniatura usam `image="bandido"` e
> `portrait="bandido"` (`assets/retratos/monstros/bandido.png` e
> `assets/pawns/monstros/bandido/bandido.png`).
> Gilo Dedos Sujos (`gilo_dedos_sujos`) usa miniatura GLB própria criada a partir
> do Bandido, com roupas castanhas escuras, chapéu de couro sobre o capuz com
> textura irregular (`assets/models3d/monstros/gilo_chapeu_couro.png`) e duas bestas
> de mão; usa escala visual 0,80548125 (mais 5% menor que a anterior de 0,847875) e
> acompanha a direção do movimento. O `.blend`
> é a fonte editável; atualizar o material e exportar o GLB oficial com
> `blender --background --python tools/texture_gilo_hat.py`.

> **Editor de Itens — Fase 1 (Armas):** nova aba "Editor de itens" no editor de
> masmorras (`tools/editor.html` + `tools/editor_items_editor.js`); sub-aba
> **Armas** funcional, as outras 7 (armaduras/escudos/anéis/botas/poções/
> arremessáveis/venenos) visíveis mas desabilitadas (fases futuras). **Catálogo
> global vivo:** salvo em `itens_personalizados.json` + índice regenerado
> `tools/editor_items_custom.js` (`window.EDITOR_CUSTOM_ITEMS`), mesclado no boot
> por `_apply_custom_items` em `WEAPONS`/`SHOP_WEAPONS`/`_DUNGEON_ITEM_CATALOG`/
> `LOOT_POOL_PROCEDURAL` (server.py). Handlers WS `upload_custom_item` +
> `upload_item_art` (PNG → `assets/itens/<id>.png`). **Efeitos passivos
> funcionais** no combate (lidos de `p["weapon"]` em `handle_attack`): dado/
> categoria/stat/manejo, **alcance editável** em quadrados (`range`/`throw_range`),
> **acuidade** (`finesse` → dano usa o melhor de FOR/DES), bônus fixo
> **independentes** de ataque (`atk_bonus`) e de dano (`damage_bonus`), dano
> elemental adicional (`extra_damages`, lista de `{die,type}` em
> fire/cold/lightning/acid/holy), **munição** para armas à distância (`ammo`:
> flechas/virotes → registrado em `RANGED_AMMO` no merge), **material**
> (`material`: metal/madeira → registrado em `CORROSAO_ARMA_METAL`/`_MADEIRA`,
> define qual Devorador corrói) e **corrosão em dois eixos** — `corrosao_resistente`
> (N níveis sem penalidade) + `corrosao_niveis_penalidade` (M níveis com penalidade,
> escala −1/nível, quebra em N+M+1; lidos por `_corrosao_arma_pen`/
> `_corroer_equipamento`, byte-idêntico p/ armas base quando M=2). `granted_ability`
> (habilidade de Guilda/herói) é só **metadado** nesta fase. Compra/equipar preservam
> esses campos (whitelists de `handle_shop_buy`/`combat_fields`). **Disponibilidade**
> por item (loja/baús/loot de monstro); armas com `baus=true` aparecem no
> seletor de itens de baú/recompensa do editor (`CAT.items` em `tools/editor.js`).
> **Preço sugerido** e serialização/validação puras em
> `tools/editor_items_logic.js` (reusado pelo teste node). **Copiar-como-modelo:**
> itens base nunca são alterados; todo item salvo é sempre novo (id próprio).
> Testes: `tools/test_editor_itens.py` (servidor) e
> `tools/test_editor_items_logic.js` (node). Spec/plano em
> `docs/superpowers/{specs,plans}/2026-07-20-editor-itens-fase1-armas*`.
> Fases seguintes: as outras 7 abas + habilidades ativáveis funcionais.

> **Editor de Itens — Fase 2a (Armaduras + Escudos):** habilita as sub-abas
> **Armaduras** e **Escudos** (as outras 5 seguem 🔒). `item_type` `"armor"`/`"shield"`,
> mesmo catálogo global vivo (`itens_personalizados.json`), mesclado por
> `_apply_custom_items` (despacho por `item_type`) em `SHOP_ARMORS`/
> `_DUNGEON_ITEM_CATALOG`/`LOOT_POOL_PROCEDURAL`. Campos: `ac_bonus` (CA base) +
> **motor de multi-efeito** `bonuses:[{effect,value}]` (`def_`/`maxhp`/`spd`, via
> `_apply_single_effect` extraído de `_apply_gear_effect`), `armor_category` (só
> armadura), `granted_ability` (metadado), `allowed_classes`, disponibilidade, preço.
> **Corrosão generalizada** para os slots de defesa (armadura/escudo/elmo/botas), com
> o modelo **N/M** das armas: `_corr` ganhou trilhas por slot; `_corroer_equipamento`
> degrada UMA peça na prioridade **armadura→escudo→arma→elmo→botas** (custom corrói por
> `corrosion_materials`, base por id-set; escudos base `escudo_p`/`escudo_g` agora em
> `CORROSAO_ARMADURA_METAL`); a penalidade (`_corrosao_ca_pen` CA; `_corrosao_spd_pen`
> velocidade em `_moves_base`) lê o N/M **cacheado** em `_corr` no momento da corrosão,
> então **persiste após a destruição**. Peças base sem N/M usam N=0/M=2 → byte-idêntico
> (uma correção só na destruição: CA vira base em vez de base−1; `test_devorador` ajustado).
> Elmo/botas ficam **engine-ready** (UI de material/N/M deles na sub-aba futura; base
> não recebe material). Compra/equipar preservam os campos (ramo `ferreiro_armor` +
> whitelists). Cliente: `serializeArmor`/`validateArmorDraft`/`suggestPriceArmor` em
> `editor_items_logic.js`; formulário armadura/escudo em `editor_items_editor.js`;
> `CAT.items` do editor de masmorras inclui armaduras/escudos custom. Testes:
> `tools/test_editor_itens.py` (seções [A1]-[A6]) + `tools/test_editor_items_logic.js`.
> Spec/plano em `docs/superpowers/{specs,plans}/2026-07-21-editor-itens-fase2a-armaduras-escudos*`.
> Fases seguintes: **B** bônus de atributo (motor), **C** resistências de dano, **D**
> iniciativa; depois anéis/botas/poções/arremessáveis/venenos + habilidades ativáveis.

> **Editor de Itens — Fase B (motor de bônus de atributo):** os efeitos `str_`/`dex`/
> `con_`/`int_` na lista `bonuses` do motor de multi-efeito passam a ser **funcionais**.
> `_apply_single_effect` despacha esses efeitos para `_apply_attribute_delta(p, attr,
> delta)`, que muda o **atributo bruto** (`p[attr]`) e ajusta os derivados
> **armazenados** por Δ do modificador: **acerto** (`atk_bonus`/`base_atk_bonus`) só para
> a classe cujo atributo de ataque bate (`_CLASS_ATK_ATTR`: warrior/mage/cleric/paladin→
> `str_`, rogue/bard/ranger→`dex`); **CA** (`ac`/`ac_base`) e **Reflexos** (`ref_`) para
> DES; **Fortitude** (`fort`) e **PV máx** (`max_hp += Δ(get_bonus_constituicao)×nível`,
> com top-up de HP travado pelo Último Esforço) para CON; **Vontade** (`will`) para INT.
> **Dano, visão** (`_get_raio_visao` lê int/dex/spd) **e iniciativa** (`initiative_value`
> = dex + mod(int)) se atualizam **sozinhos** (leem o bruto). É **simétrico** e
> **independente de ordem** (o Δmod telescópica), então empilhar/remover itens sempre
> volta ao estado inicial. Validação (`_ITEM_BONUS_EFFECTS`) e editor (`BONUS_EFFECTS` +
> dropdown de bônus adicionais em `editor_items_editor.js`) ganharam as 4 opções.
> **Limitação conhecida** (aceita, igual ao veneno): subir de nível com item de +CON
> equipado pode dessincronizar o `max_hp`. Testes: `tools/test_editor_itens.py` [B1]-[B5].
> Spec/plano em `docs/superpowers/{specs,plans}/2026-07-21-editor-itens-fase-b-atributos*`.
> Fases seguintes: **C** resistências de dano do herói, **D** iniciativa como campo próprio.

> **Editor de Itens — Fase C (resistências de dano do herói):** um efeito **`resist`**
> na lista `bonuses` do motor de multi-efeito **adiciona/remove uma entrada em
> `p["resistances"]`** ao equipar/desequipar (via `_apply_resistance` no laço de
> `_apply_gear_effect`; roteado para lá em vez do `_apply_single_effect` escalar). A
> entrada carrega um `type` (um de `_RESIST_TYPES`, os 9 tipos de dano) e um modo pela
> convenção do `value`: **value≤0 → metade** (`{type,mode:"half"}`), **value>0 → redução
> fixa** (`{type,reduction:N}`). Como `_apply_damage_types` já é **genérico pelo alvo**
> (lê `target["resistances"]`) e é chamado com o jogador como alvo nos caminhos de dano
> tipado (ataque de monstro/elementais, armadilhas, gás/ácido, fogo…), a redução vale
> **automaticamente** — zero mudança nos ~24 sites. Empilha (uma entrada por item;
> desequipar remove uma igual). Validação (`_ITEM_BONUS_EFFECTS`+`resist`) **preserva o
> `type`** (descarta tipo desconhecido/ausente); cliente: `serializeArmor` preserva o
> `type` (`RESIST_TYPES`) e o editor tem um **dropdown de tipo** que só aparece quando o
> bônus é "Resistência". Testes: `tools/test_editor_itens.py` [C1]-[C3] + node. Fora de
> escopo: imunidade total e vulnerabilidade do herói. Fase seguinte: **D** iniciativa
> como campo próprio.

> **Editor de Itens — Fase D (bônus de iniciativa):** efeito escalar **`initiative`**
> no motor de multi-efeito (`_apply_single_effect`, ramo igual ao de `spd`) →
> `p["initiative_bonus"]`, somado em `initiative_value` (junto de `dex + mod(int)`).
> Vale a partir do próximo `_rebuild_initiative` (por encontro — igual ao efeito de
> DES/INT da Fase B). Valor pode ser **negativo** (armadura pesada −2). Validação
> (`_ITEM_BONUS_EFFECTS`) + cliente (`BONUS_EFFECTS` + opção "Iniciativa" no dropdown de
> bônus adicionais) ganharam o efeito; por ser escalar, cai no caminho comum do
> `serializeArmor` (sem tratamento especial como o `resist`). Fecha o trio **B/C/D** do
> Editor de Itens. Testes: `tools/test_editor_itens.py` [D1] + node. Fases seguintes: as
> outras sub-abas (anéis/botas/poções/arremessáveis/venenos) + habilidades ativáveis.

> **Coluna de iniciativa:** o cliente sobrepõe `initiative_order` à borda esquerda
> do tabuleiro, a partir de `current_actor` até o fim da rodada. Usa retratos dos
> heróis e miniaturas dos monstros, com destaque para o ator atual e nomes ao
> passar o mouse. Clicar no retrato enquadra a unidade no 2D ou no 3D.
> Para monstros,
> `monsters[].initiative_engaged` espelha `_monstro_ativo_em_combate` e a interface
> aplica a visão local do tabuleiro. O combate de teste usa sua fila própria.
>
> **Painel da vez:** o resumo acumula dano, cura e condições separadamente para cada
> herói controlado pela conexão. O resumo e as ações aparecem no painel direito
> na vez do herói em foco. Encerrar Turno e Encerramento Automático ficam no
> rodapé do painel direito.
> O cartão sobre o canto inferior esquerdo acompanha o herói da vez controlado
> pela conexão, mesmo ao consultar outro herói. Mostra retrato, PV, fome, sede,
> movimentos e ações restantes. Slots por círculo aparecem no cartão do Mago
> e do Clérigo. Os cartões à direita mostram PV e fome e mantêm os atalhos de
> ficha e foco.
> O botão Marcar fica abaixo do cartão inferior esquerdo e o menu abre para cima.
>
> **Editor de Itens — bônus de visão:** efeito escalar **`vision`** no motor de multi-efeito
> (`_apply_single_effect`, mesmo ramo de `spd`/`initiative`) → `p["vision_bonus"]`, somado em
> `_get_raio_visao` **antes** do piso `max(1, …)`, ao lado do bônus de atributos e do Guerreiro
> da Luz — vale para heróis (raio de revelação da névoa em quadrados). Aceita negativo. Está no
> allow-list `_ITEM_BONUS_EFFECTS` (server) / `BONUS_EFFECTS` (`editor_items_logic.js`) e no
> dropdown "bônus adicionais" dos 4 forms de gear (armadura/escudo/anel/bota) como "Visão
> (quadrados)". Junto veio um fix do preview de armadura, que rotulava qualquer efeito fora de
> `def_/maxhp/spd` como "Velocidade" — os dois previews agora compartilham `BONUS_LBL`/
> `bonusLabel` em `editor_items_editor.js`. Testes: `tools/test_editor_itens.py` [M1] + node.

> **Editor de Itens — Fase E (Anéis + Botas):** destrava as sub-abas **Anéis** e
> **Botas** (as outras 3 seguem 🔒). Acessórios reusam o **motor de multi-efeito**
> (`bonuses:[{effect,value}]`) — sem CA-base nem `armor_category`; todo efeito vem da
> lista `bonuses`. `item_type` `"ring"`/`"boots"`, validados por
> `_validate_custom_accessory` (dispatch em `_validate_custom_item`), mesclados por
> `_apply_custom_items` no **mercador** (`SHOP_MERCHANT` — nova linha de cleanup dos
> customs, já que nenhum outro bloco o limpava) + `_DUNGEON_ITEM_CATALOG`/
> `LOOT_POOL_PROCEDURAL` (baús/loot). `_custom_accessory_inventory_dict` gera um dict
> único p/ loja e bolsa/baú (como os anéis nativos). Acessório custom usa
> `assets/itens/<id>.png` em `icon`, preservado no catálogo, loja e inventário. O **equip já era funcional**:
> `_slot_category_for_item` mapeia `item_slot:"ring"`→`ring1`/`ring2` e
> `item_slot:"boots"`→ slot dedicado `boots`; `_apply_gear_effect` aplica a lista
> `bonuses`. **Novo efeito `atk_bonus`** (bônus fixo de acerto) adicionado a
> `_ITEM_BONUS_EFFECTS` (server) e `BONUS_EFFECTS` (cliente) — vale para anéis, botas
> **e** armaduras/escudos (motor compartilhado); `_apply_single_effect` já o tratava.
> **Botas corroem** só via `corrosion_materials` no dict (`_peca_corroivel` corrói
> peça custom por interseção de material; o slot `boots` já está no laço de
> `_corroer_equipamento`) — **não** são registradas nos sets `CORROSAO_ARMADURA_*`
> (evita poluir a detecção de metal dos monstros). **Anéis não corroem.** Cliente:
> `serializeAccessory`/`validateAccessoryDraft`/`suggestPriceAccessory` em
> `editor_items_logic.js` (filtro de bônus extraído p/ `filterBonuses`, DRY com
> `serializeArmor`); `editor_items_editor.js` destrava as sub-abas + form parametrizado
> (`renderAccessoryForm`, corrosão só em botas, rótulo "Loja (Mercador)"), com o
> template de bônus compartilhado `abonusTemplate` e a indireção `previewFn` (para as
> linhas de bônus reusarem o maquinário da armadura sem quebrar no preview de anel).
> Testes: `tools/test_editor_itens.py` [E1]–[E5] + `tools/test_editor_items_logic.js`.
> Spec/plano em `docs/superpowers/{specs,plans}/2026-07-22-editor-itens-fase-e-aneis-botas*`.
> Fases seguintes: poções/arremessáveis/venenos (subsistemas próprios) + `granted_ability`
> ativável.

> **Editor de Itens — Fase F (Poções):** destrava a sub-aba **Poções** (as outras 2 —
> arremessáveis/venenos — seguem 🔒). Poções são **consumíveis de bolsa**
> (`item_slot:"bag"`) despachados por `effect` em `handle_use_item`; os 3 efeitos do
> escopo (`heal` com multi-dose, `regeneration`, `atk_bonus`) **já estão implementados**
> para o jogador, então esta fase **não toca no motor de combate** — só validar/mesclar/UI.
> `item_type:"potion"` → `_validate_custom_potion` (dispatch em `_validate_custom_item`;
> efeito validado contra o novo set `_ITEM_POTION_EFFECTS`; `max_uses`/`uses_left` só p/
> `heal`; protege ids nativos da união `SHOP_MERCHANT ∪ SHOP_TEMPLE ∪ SHOP_TAVERN`).
> `_custom_potion_inventory_dict` = dict plano único p/ loja e bolsa/baú. Merge por
> `_apply_custom_items` no **mercador** (`SHOP_MERCHANT`) + `_DUNGEON_ITEM_CATALOG`/
> `LOOT_POOL_PROCEDURAL` — **cleanup herdado** da Fase E (a linha do `SHOP_MERCHANT` + o
> bloco genérico `prev_custom_ids`; sem código de limpeza novo). O `atk_bonus` de poção
> (buff temporário do turno via `blessed`) é distinto do `atk_bonus` de gear da Fase E
> (lista `bonuses`) — sem colisão, pois a poção é consumível por `effect`. Cliente:
> `serializePotion`/`validatePotionDraft`/`suggestPricePotion` + `POTION_EFFECTS` em
> `editor_items_logic.js`; `editor_items_editor.js` destrava a sub-aba com `renderPotionForm`
> (seletor de efeito com rótulos amigáveis; campo Doses só p/ Cura, re-render no toggle como
> o `ie-manejo` das armas; rótulo "Loja (Mercador)"). Testes: `tools/test_editor_itens.py`
> [F1]–[F4] (inclui uso ponta-a-ponta via `handle_use_item` — cura/regen/buff + multi-dose)
> + `tools/test_editor_items_logic.js`. Spec/plano em
> `docs/superpowers/{specs,plans}/2026-07-23-editor-itens-fase-f-pocoes*`. Fases seguintes:
> arremessáveis/venenos (subsistemas próprios) + antídoto/cura de status (ramo novo no
> `handle_use_item`) + `granted_ability` ativável.

> **Editor de Itens — Fase G (Arremessáveis):** destrava a sub-aba **Arremessáveis** (só
> **Venenos** segue 🔒). Cobre os **dois modos de mira** do subsistema: `ataque_alvo` (teste de
> ataque por DES vs CA) e `area` (raio + save de Reflexos, metade no sucesso), com dano+elemento
> e o status **em chamas**. `item_type:"throwable"` → `_validate_custom_throwable` (dispatch em
> `_validate_custom_item`; `alvo` em `_ITEM_THROW_TARGETS`, `elemento` em `_ITEM_THROW_ELEMENTS`,
> alcance clamp 1–12, `area_raio` 1–3 e `save {tipo:"reflexos",cd}` só na área, `chamas_dur`/
> `chamas_agua_apaga` quando `em_chamas`; protege ids nativos da união das 3 lojas **∪
> `ARREMESSAVEIS`**). `_custom_throwable_defn` gera a entrada de `ARREMESSAVEIS` no formato
> nativo (marcada `custom:True` para o **cleanup próprio** em `_apply_custom_items`, espelhando
> o `prev_weapon_ids` de `WEAPONS`); `_custom_throwable_inventory_dict` é o dict de bolsa/loja e
> **carrega os metadados de mira** (`alvo`/`alcance`/`area_raio`). Merge no mercador +
> `_DUNGEON_ITEM_CATALOG`/`LOOT_POOL_PROCEDURAL` (limpeza de loja/baús/loot herdada da Fase E).
> **`handle_throw_item`/`_throw_item_alvo`/`_throw_item_area` ficam intocados** — leem tudo do
> `defn`. **Primeira fase do Editor de Itens a tocar o cliente de jogo:** a mira é decidida por
> `CATALOGO_ITENS[item.id]` (catálogo ESTÁTICO em `src/gameState.js`, que não conhece customs),
> então dois pontos ganharam fallback para os campos do próprio item — `resolveTileClick`
> (`src/gameState.js`, ramo `pendingThrow`: `… || th.alvo || 'ataque_alvo'`) e
> `_iniciarMiraArremesso` (`game.js`: `alvoTipo`/`alcance`/`area_raio` + `alvo` no
> `GS.pendingThrow`). Itens **nativos** mantêm a precedência do `CATALOGO_ITENS` (comportamento
> inalterado). Cliente: `serializeThrowable`/`validateThrowableDraft`/`suggestPriceThrowable` +
> `THROW_TARGETS`/`THROW_ELEMENTS` em `editor_items_logic.js`; `renderThrowableForm` com campos
> condicionais (área/dano/chamas re-renderizam no toggle, padrão do `ie-manejo`). **Fora de
> escopo:** efeitos bespoke do catálogo nativo — ácido residual (`residual`/`corrosao_ac`),
> controle (`controle`, cola/rede), zonas (`zona`, fumaça) e água benta. Testes:
> `tools/test_editor_itens.py` [G1]–[G4] (inclui arremesso mirado e de área ponta-a-ponta via
> `handle_throw_item`) + `tools/test_editor_items_logic.js`. Spec/plano em
> `docs/superpowers/{specs,plans}/2026-07-26-editor-itens-fase-g-arremessaveis*`.

> **Frasco de Óleo — impacto pontual:** o arremessável nativo continua usando o fluxo `area`,
> mas `area_raio: 0` limita o dano à casa de impacto e inicia a ignição do piche nela; piche
> conectado continua se propagando pela região. A prévia verde do cliente
> deve tratar raio zero como válido (usar checagem contra `null`, não truthiness), e a mira informa
> que se escolhe uma única casa. `handle_throw_item` aceita também o payload legado
> `{target_id,target_pos}` de uma tela que já estava aberta antes da atualização; o centro é
> resolvido pela posição validada do monstro. Regressões: `tools/test_frasco_oleo_area.py` e
> `tools/test_frasco_oleo_area_cliente.js`.
>
> **Editor de Itens — Fase H (Venenos):** destrava a sub-aba **Venenos** e **fecha as 8
> sub-abas** do editor. Cobre as **5 operações** de `VENENOS`: `dano` (com os 2 modelos de
> resistência — `save_aplicacao`, testa 1× ao aplicar, ou `save_neutraliza_por_rodada`, testa a
> cada rodada), `reduzir` (atributo via `_VENENO_ATTR_MAP`; CON recalcula PV/Fortitude sozinho),
> `penalidade` (pares `[chave, valor]` em ataque/movimento/dano/ca/percepcao), `petrificar` e
> `cegar` (ambos com `duracao_falha`/`penalidade_falha` do sucesso parcial; `cegar` ainda com
> `penalidade_ataque` e `bloqueia_distancia`). **Um veneno vive em DUAS estruturas** — a entrada
> de `VENENOS` (definição do efeito) e um item de bolsa `effect:"coat_poison"` com `veneno_id`;
> nos nativos o id do item e a chave do veneno são o MESMO string, convenção mantida aqui.
> `item_type:"poison"` → `_validate_custom_poison` (sets `_ITEM_POISON_OPS`/`_ATTRS`/`_PENS`/
> `_SAVES`; CD clamp 1–40; duração/valores aceitam dado `NdX` ou int; protege ids nativos das 3
> lojas **∪ `VENENOS`**). `_custom_poison_defn` gera a entrada de `VENENOS` no formato nativo
> (`nome`/`icone`), marcada `custom:True` para o **cleanup próprio** (mesmo padrão de
> `ARREMESSAVEIS`); `_custom_poison_inventory_dict` é o frasco de bolsa/loja e carrega
> `veneno_id` + **`descricao`/`efeito {save,dificuldade,anula}`**, exatamente o que o tooltip do
> cliente já lê. **`_aplicar_veneno` fica intocado** — é data-driven nas 5 operações. **Cliente
> sem mudanças:** `coat_poison` é genérico (loja filtra por `effect`, tooltip lê do próprio
> item, uso pelo caminho comum de `use_item`). Único retoque fora da região de itens custom: a
> mensagem de `penalidade` em `_aplicar_veneno` era hardcoded ("−1 ataque e −1 movimento") e
> agora é montada dos pares reais — com valores custom ela mentia. Testes:
> `tools/test_editor_itens.py` [H1]–[H5] (inclui untar a arma → acertar → envenenar, e os ramos
> `reduzir`/`cegar`) + `tools/test_editor_items_logic.js`. Spec/plano em
> `docs/superpowers/{specs,plans}/2026-07-26-editor-itens-fase-h-venenos*`. **Com esta fase, as 8
> sub-abas do Editor de Itens estão completas**; o que resta são `granted_ability` ativável
> (habilidades concedidas por item) e antídoto/cura de status.

> **Editor de Itens — estoque por cidade (checkbox "Loja"):** com as lojas por cidade
> (`city_shops.json`), o catálogo global (`SHOP_WEAPONS`/`SHOP_ARMORS`/`SHOP_MERCHANT`) diz o que
> **existe** e a allow-list de ids de cada cidade diz o que a loja **vende** (`_city_shop_items`).
> Por isso o checkbox "Loja" sozinho não fazia o item custom aparecer em jogo. Agora o formulário
> tem um **seletor de cidades** (checkboxes na seção Disponibilidade dos 6 forms, desabilitados
> quando "Loja" está desmarcado): ao salvar, o cliente manda `cidades_loja` em `upload_custom_item`
> e `_save_custom_item(raw, city_ids)` chama `_sync_custom_item_city_stock(item, city_ids, old_id)`,
> que **retira o id de todas as lojas antes de inserir** (cobre renomear, trocar de tipo e desmarcar
> "Loja") e grava o `city_shops.json`. A loja de destino vem de `_custom_item_shop_id`
> (arma→`ferreiro_weapon`; armadura/escudo→`ferreiro_armor`; anel/bota/poção/arremessável/veneno→
> `mercador`), espelhado no cliente por `shopIdForItemType` (`editor_items_logic.js`) — há teste de
> sincronia dos dois mapas. `cidades_loja` ausente (cliente antigo) **não** mexe no estoque.
> **Fix de ordem de boot:** `_load_city_shops()` filtra os ids contra o catálogo vivo e roda antes
> de `_apply_custom_items`, então apagava todo id custom do estoque a cada boot (inclusive os
> adicionados pelo Editor de Cidades) — passou a rodar **de novo** logo após o merge dos customs.
> O `city_shops.json` continua sendo a **fonte única** do estoque: o item não guarda a lista de
> cidades; o editor lê o estoque atual para pré-marcar os checkboxes. Testes:
> `tools/test_editor_itens.py` [L1]–[L4] + `tools/test_editor_items_logic.js`.

> **Editor de Itens — Fase I (habilidades concedidas por item):** `granted_ability` deixa de ser
> metadado e vira poder real nos **5 tipos de item equipável** (arma/armadura/escudo/anel/bota).
> O núcleo é um helper module-level **`_habilidades_concedidas(player)`** (varre TODOS os slots
> de `gear` — assim elmo/acessórios futuros funcionam sem mexer aqui) + a extensão de **dois
> portões de uma linha**: `tem_espec` e `tem_tecnica_equipada` passam a aceitar
> `guild_<id>` vindo de um item. Com isso, **técnicas da Guilda** viram ativáveis (botão no HUD
> com efeito, recarga, custo e mira REAIS — reusa `handle_usar_tecnica`, sem tocar nos efeitos) e
> **especializações** viram passivas sempre-ativas. Como `technique_cooldowns` é indexado pelo id,
> ter a técnica no slot da Guilda **e** num item compartilha a mesma recarga (sem uso duplo); a
> restrição de classe da técnica é respeitada (o cliente só renderiza o que está em
> `guildCatalogFor`). **Fix necessário:** `handle_usar_tecnica` fazia a checagem **inline**
> (`tecnica_id not in (eq.get("tecnica"), eq.get("tecnica_exclusiva"))`) em vez de chamar o
> portão — sem passar a usar `tem_tecnica_equipada`, a concessão por item não chegava ao handler.
> **Amostra de 3 habilidades de herói** (`hero_<classe>_<skill>`): Detectar Armadilhas e Esconder
> nas Sombras (Ladino) e Imposição das Mãos (Paladino) — a trava de classe virou
> `class_id != X and <id> not in _habilidades_concedidas(p)`, e as mensagens que citavam
> "Richard"/"Luccas" como donos exclusivos foram generalizadas. `GRANTED_HERO_SKILLS` (mapa
> id→(classe, skill)) + `_granted_hero_skills(p)` injetado no `push_state` mandam a **definição
> real** da skill ao cliente (sem duplicar nomes/custos lá). **Por que só 3:** `handle_skill` é
> **legado e inerte** (retorna cedo; o guerreiro arma as habilidades no cliente e o efeito ocorre
> em `handle_attack` via `buffs`) — cada habilidade de classe é mensagem+handler+trava+painel
> próprios (há 24 checagens `class_id != …`), várias acopladas ao maquinário da classe. As outras
> ~17 ficam para uma **Fase J** com o padrão já validado. Validação: `_granted_ability_valida`
> rejeita ids não suportados nos 3 validadores (antes qualquer string virava metadado morto).
> Editor: o seletor "Habilidade concedida" — que só existia em armas — agora está nos 5 forms,
> com opções **filtradas e agrupadas** (Técnicas / Especializações / Herói). Cliente: técnicas
> concedidas entram no laço do 4º slot com rótulo **"ITEM"**; habilidades de herói ganham um bloco
> que reusa `_rogueSkillBtn`/`_paladinSkillBtn` (ambos agnósticos de classe). Testes:
> `tools/test_editor_itens.py` [I1]–[I6] + `tools/test_guilda.py`. Spec/plano em
> `docs/superpowers/{specs,plans}/2026-07-27-editor-itens-fase-i-habilidades-concedidas*`.

> **Fase J (habilidades de herói restantes concedidas por item):** completa o padrão da Fase I
> com mais **11 habilidades** — **14 no total**. Núcleo: **portão único**
> `_pode_hab_heroi(player, cls_id, aid)` (classe dona OU item concede) + `_tem_alguma_hab_heroi`
> (classe dona OU **qualquer** id de um conjunto — usado pelos upkeeps, que cobrem várias
> sustentadas de uma vez). As 3 travas da Fase I foram **retrofitadas** para o helper, então há um
> só padrão no código. **15 sites** tocados: clérigo (`handle_cura`, `handle_cura_area`,
> `handle_purificacao`, `handle_ressurreicao`), ladino (`handle_criar_armadilha`,
> `handle_veneno_rapido`), paladino (`handle_golpe_sagrado` + `desativar`, `handle_protetor` +
> `desativar`, `handle_acao_livre_richard`, `_processar_manutencao_richard`) e bardo
> (`handle_provocacao` + `_provocador`, que exigia `class_id=="bard"` e mataria os bônus da
> provocação concedida). Em `handle_acao_livre_richard` a trava passou a ser lida **depois** do
> `habilidade_id`, gateando por `hero_paladin_<habilidade_id>` — conceder Regeneração Divina não
> libera Guerreiro da Luz. **Fix de uma lacuna da Fase I:** os dois upkeeps
> (`_processar_inicio_turno_luccas`, `_processar_manutencao_richard`) eram travados por classe, de
> modo que uma habilidade **concedida** nunca pagava manutenção — agora pagam. A duração
> corpo a corpo foi atualizada para 3/6 acertos por aplicação em
> `_capacidade_poison_melee`; cargas já salvas não são preenchidas retroativamente. Cliente: o bloco de
> habilidades concedidas ganhou os despachos de `_clericSkillBtn`/`_bardSkillBtn` (os quatro
> helpers de botão são agnósticos de classe). Editor: `GRANTED_HERO_IDS` cresceu para 14, com um
> **teste de sincronia** ([J6]) que lê o JS e compara com `GRANTED_HERO_SKILLS` — necessário
> porque `editor_catalog.js` é gerado e não podia ser regenerado. **Fora de escopo (Tier 3):**
> Canção Heroica, Animar Mortos, metamagias, Usar Instrumento (exige instrumento no `off_hand`),
> Mira/Golpe/Fúria do guerreiro (não têm handler — são armadas no cliente e aplicadas em
> `handle_attack` via `buffs`), Ataque Furtivo (passiva) e as 3 magias de MP legadas. Testes:
> `tools/test_editor_itens.py` [J0]–[J6] + as suítes de classe (`test_guilda`,
> `test_paladino_espec`, `test_bardo_espec`, `test_ladino_espec`, `test_clerigo_espec`). Spec/plano
> em `docs/superpowers/{specs,plans}/2026-07-27-fase-j-habilidades-heroi-concedidas*`.

> **Antídotos e curas de status (consumíveis):** o Antídoto usa `assets/itens/antidote.png` e o Elixir Depurativo usa `assets/itens/elixir_depurativo.png`. Três itens que **curam um status e imunizam
> temporariamente** contra ele — **Antídoto** (veneno), **Óleo Dissolvente** (petrificação) e
> **Elixir Depurativo** (doença), todos no mercador com `imunidade_dado:"1d4"`. A lógica de cura
> vivia **inline** dentro de `handle_purificacao`; foi extraída para `_curar_veneno_status` (reverte
> `efeitos_veneno` + cegueira) e `_curar_petrificacao` (`_curar_doenca` já existia), e a Purificação
> do clérigo passou a chamá-las. **Imunidade temporária genérica:**
> `_conceder_imunidade_status(p, status, rodadas)` grava `p["imunidades_status"][status] =
> round_num + N` (rodada absoluta, como os demais buffs) e `_imune_a_status(p, status)` lê;
> `_STATUS_IMUNIZAVEIS = {veneno, petrificacao, doenca}`. São **4 pontos de bloqueio**, levantados
> das fontes reais: `_aplicar_veneno` (veneno), o ramo `petrificar` do veneno **e** a habilidade de
> monstro `effect == "petrificado"` (fonte independente — por isso a imunidade à petrificação não é
> redundante), e o topo de `_aplicar_doenca`. **Três efeitos de consumível** (`cure_poison`/
> `cure_petrification`/`cure_disease`) em `handle_use_item`, como ação bônus: curam o alvo e
> concedem a imunidade rolando `imunidade_dado`. O item **é consumido mesmo sem o status presente**
> (imunidade preventiva é uso legítimo); a narração distingue os dois casos. **Alvo:** `use_item`
> ganhou **`target_id` opcional** (ausente = quem usou, retrocompatível); com alvo, valida jogador
> vivo e **adjacente** (`_no_raio ≤1`) **antes** do bloco de ação bônus, então alvo inválido não
> gasta item nem ação. Cliente: a decisão de mira mora dentro de `useItem` (game.js) — se o efeito
> é de cura e não veio alvo, abre o `openTargetModal` com o próprio herói + aliados adjacentes (com
> só o próprio por perto, o modal é pulado); `src/ui/inventoryModal.js` **não mudou**. **Mudança de
> gameplay:** o `antidote` nativo era `effect:"heal", value:6` — curava 6 HP e **não removia veneno
> nenhum** apesar do nome; agora cura de verdade. Editor: os 3 efeitos entram em
> `_ITEM_POTION_EFFECTS`/`POTION_EFFECTS` e o form da sub-aba Poções troca "Valor/Doses" pelos
> campos do **dado de imunidade**. Testes: `tools/test_editor_itens.py` [K1]–[K6] +
> `tools/test_editor_items_logic.js`. Spec/plano em
> `docs/superpowers/{specs,plans}/2026-07-28-antidotos-cura-de-status*`.

> **Cidades editáveis (editor):** a aba "🏘️ Cidades" do editor de cidades cria cidades novas,
> edita as existentes (nome/tipo/imagem) e as exclui. As 4 originais continuam declaradas em
> `WORLD_LOCATIONS`/`WORLD_ROUTES` como base imutável (snapshot em `_BUILTIN_WORLD_LOCATIONS`/
> `_BUILTIN_WORLD_ROUTES`); `cidades_personalizadas.json` é a camada por cima
> (`cities`/`overrides`/`deleted`/`routes`), aplicada no boot e no save do editor pela MESMA
> função `_aplicar_estado_cidades` — arquivo e edição ao vivo não podem divergir. Um arquivo
> **ilegível** (≠ ausente) liga `WORLD_CITIES_OK=False` e **bloqueia salvar**, senão o save
> gravaria a perda. Lojas (`CITY_SHOPS`), pontos (`CITY_MAP_POINTS`) e cenas (`CITY_SCENES`)
> são derivados: toda cidade ganha entrada vazia e as excluídas somem
> (`_sincronizar_cidades_derivadas`; no boot cada subsistema se semeia na própria declaração,
> **antes** do seu loader — ordem load-bearing). Cidade nova nasce **vazia** (sem lojas, sem
> pontos, sem cenas — `{}`), e o editor de cenas mostra o upload de fundo e o "+ Adicionar NPC"
> também com a cena vazia. **Mudança de regra:**
> `WORLD_ROUTES` virou tabela de **preços** — par sem entrada = viagem grátis
> (`handle_world_travel`), e `broadcast_city_state`/`_city_shops_editor_payload` emitem uma rota
> para TODOS os pares via `_tabela_rotas()`, então o cliente (`game.js`) **não mudou** e nunca vê
> destino bloqueado. O handler `_save_world_cities_upload` recusa `routes` vazio (zeraria os
> custos originais). `alva_e_luz` (`CITY_INICIAL`) nunca é excluível e é o fallback das salas cuja
> cidade sumiu. x/y: das **originais** vem do arraste no mapa-múndi (`world_map_points.json`, o
> painel nem mostra os campos); das **criadas** viaja no payload. Upload da ilustração:
> `upload_city_art` → `assets/city/`. Teste: `tools/test_cidades_editor.py` (64 checks). Spec/plano
> em `docs/superpowers/{specs,plans}/2026-07-28-editor-cidades-nova-cidade*`.

> **Emboscadas e caravana nas viagens:** o custo combinado 🍖+💧 define a faixa: curta até 14,
> média de 15 a 20 e longa acima de 20; uma viagem arriscada faz uma rolagem, com 10%, 15% ou
> 20% e no máximo um encontro. `GameRoom.pending_world_travel` guarda a continuação cobrada e a
> rolagem para não duplicá-las ao retomar. A caravana só vale entre cidade/vila: cada herói paga
> passagem base 10/20/30 pela faixa + `ceil(15% do custo combinado)`, além das provisões. Em
> multiplayer, outro jogador pode pagar integralmente a passagem de um amigo; é voluntário, sem
> dívida. Sem cobertura, o anfitrião pode seguir pela estrada arriscada ou cancelar. Em solo com
> grupo, cada personagem paga a própria passagem. Após vencer a emboscada, o grupo continua
> jogando no mapa (`pending_world_travel.phase = "cleared"`, `mission_complete_pending`,
> `game_state.emboscada_vencida`) para explorar e recolher o saque; o botão "🏁 Encerrar missão"
> (`handle_encerrar_missao`, qualquer herói) fecha o mapa e abre a escolha do anfitrião: em rota
> de cidade, continuar até o destino; numa aventura do mapa-múndi, continuar até a masmorra ou
> voltar à origem sem reembolso. Derrota continua no fluxo normal e o encontro não
> dá recompensa extra.
> Na entrada do mapa, `travel_ambush` mostra a ilustração e toca uma vez `alarme_emboscada`
> (`assets/sfx/exploracao/alarme_emboscada.ogg`); entradas normais e sons de armadilha preservam
> seus fluxos próprios.
> O mapa temporário é `dungeons/estrada_floresta_emboscada.json`; a família bandoleira combina
> fichas existentes de goblins, orcs, kobolds e ogros, limitada pelo ND do grupo. Testes focados:
> `tools/test_encontros_viagem.py` e `tools/test_viagem_cliente.js`.

> **Pontos da ilustração da cidade — `CITY_MAP_POINTS` é a fonte única:** o cliente **não**
> desenha mais nenhum marcador fixo. Os hotspots nativos de `_CTY_BLDGS` e a Caravana embutida
> (`game.js`) só aparecem quando existe um ponto com o **mesmo id** em
> `game_state/city_state.city_map_points`; sem isso eles duplicavam o ponto equivalente criado no
> editor e ficavam numa posição fixa que o editor não listava nem reposicionava. Marcadores
> criados a partir de pontos do editor levam `dataset.cityExtra` e são **removidos** quando o
> ponto some (antes ficavam presos até rebuildar a cidade). Do lado do servidor,
> `_garantir_pontos_implicitos()` materializa como ponto editável tudo que a cidade mostraria
> sozinha — a **Caravana de Viagem** (sempre) e o **prédio de cada loja existente** (`_PONTO_LOJAS`,
> posições em `_PONTO_PADRAO`) — pulando o tipo que já tenha um ponto autoral (mesmo com outro id),
> para não duplicar. Roda em `_sincronizar_cidades_derivadas` (boot + save de cidades) e em
> `_save_city_shops_upload` (abrir uma loja nova numa cidade cria o ponto do prédio na hora).
> `handle_city_map_points` (ajuste "📍 Ajustar pontos" em jogo) passou a fazer `update` de x/y em
> vez de substituir o dict — antes o ajuste apagava `type`/`name` do ponto autoral. Teste:
> `tools/test_cidades_editor.py` seção [12].

> **Ponto da cidade vinculado a uma masmorra:** um ponto da ilustração pode ser uma **entrada
> de masmorra** — `type:"dungeon"` (que já existia na allow-list, sem nunca ser oferecido pelo
> editor) mais o campo novo **`aventura`**, o id de um destino do mapa-múndi (`WORLD_ADVENTURES`).
> **Nenhuma mensagem nova:** o clique confirma via `world_adventure`, o mesmo handler do
> mapa-múndi, então requisito, custo 🍖/💧, etapa encadeada, revisita, história e a trava de
> anfitrião vêm de graça. **Validação assimétrica de propósito:** `_save_city_shops_upload`
> (save do editor) só preserva `aventura` se o destino **existir** — id órfão perde o campo e o
> ponto continua salvo; `_load_city_map_points` (boot) checa **só o formato**, como já faz com
> `scene`, porque um `world_adventures.json` ausente/corrompido zeraria `WORLD_ADVENTURES` e uma
> checagem de existência ali apagaria todos os vínculos da memória — que o próximo save do
> editor gravaria em disco. **Spoiler:** `city_map_points` viaja inteiro no payload, então
> `GameRoom._city_points_payload()` (cópia rasa, usada em `_city_state_payload`) remove os pontos
> de masmorra cujo destino não passa em `_aventura_visivel` — nem o id do destino oculto chega ao
> cliente; destino visível porém bloqueado permanece e o clique explica o que falta. O payload do
> editor (`_city_shops_editor_payload`) **não** filtra e ganhou `adventures:[{id,nome,dungeons}]`
> para o `<select>`. Cliente: `pointAllowed` ganhou o ramo `dungeon` (só desenha com destino em
> `world.adventures`), `_cityHotspotClick` abre `abrirEntradaMasmorra` (overlay
> `#city-dungeon-entry`) em vez do legado `triggerDungeonEntrance` (que segue no arquivo, servindo
> o botão oculto); as regras de custo/etapa/requisito/anfitrião saíram do painel do mapa-múndi
> para `_adventureInfo`/`_adventureGoButton`, compartilhados pelas duas telas. Editor
> (`tools/editor_city.js`): **dois botões** de criar — "+ Adicionar ponto (loja/local)" e
> "+ Adicionar entrada de masmorra" —, `dungeon` **fora** do dropdown de tipo (o tipo só se obtém
> pelo botão dedicado) e formulário próprio com "Destino vinculado" + aviso quando falta destino
> ou o destino não tem masmorra. Spec/plano em
> `docs/superpowers/{specs,plans}/2026-08-04-ponto-de-cidade-vinculado-a-masmorra*`. Teste:
> `tools/test_cidades_editor.py` seções [13]-[15].

> **Masmorra sequenciada + saída individual pela escada:** duas mudanças no fluxo de
> expedição. **(1) Etapas encadeadas:** cada etapa de uma aventura do mapa-múndi
> (`WORLD_ADVENTURES[...]["dungeons"]`) aceita **string (legado) ou objeto
> `{file, encadear, intro, outro}`** — normalizado por `_etapa_obj`/`_etapa_file`, mesmo
> padrão de `_fase_obj`/`_fase_file` das campanhas. Com `encadear`, `handle_encerrar_missao`
> chama `_emendar_proxima_etapa`, que carrega a próxima masmorra e entra nela **sem** passar
> por `_voltar_para_cidade` — e como é justamente `_voltar_para_cidade` quem recarrega slots,
> zera `technique_cooldowns` e renova refeições, o "**nada se recupera**" sai de graça (HP,
> fome/sede, slots, recargas e status atravessam a emenda). O flag `self._emendando` abre a
> guarda `phase != "city"` de `enter_dungeon` (único caminho que entra numa masmorra vindo de
> `playing`) e suprime os resets "por masmorra nova" (corrosão/vinho/cerveja/chamas). A
> história da emenda vai em `game_state.story` (`self._story_encadeada`, beat
> `outro da etapa N + intro da N+1`) — o cliente **não mudou**: `_captarStory` já lê
> `msg.story` de qualquer mensagem e deduplica por `key`. **(2) Saída individual:**
> `handle_exit_dungeon` deixou de levar o grupo inteiro — agora exige turno próprio, estar em
> cima de `stairs_pos` e a masmorra permitir (`saida_permitida`, campo novo da masmorra,
> default `True`), cobra **ida e volta** (`_custo_viagem_saida` = 2× o `fome`/`sede` da
> aventura; fora de aventura é grátis) e marca
> `p["fora_masmorra"] = {rodadas_restantes, ignorar_primeiro_fecho}`. O portão é o
> **`_ativo(p)`** — que já significa "está no tabuleiro, na iniciativa e é alvo válido" —
> estendido com `and not p.get("fora_masmorra")`: os 27 sites que o consultam tratam o ausente
> como um desconectado, sem serem tocados (o peão vai para `[-1,-1]`, espelhando
> `handle_disconnect_em_jogo`). Na cidade, `_em_cidade(pid)` (= sala na cidade **ou** este
> jogador fora) substitui `phase != "city"` em `handle_shop_buy`/`handle_shop_sell`/
> `handle_guild_buy`/`handle_guild_equip`/`handle_scene_npc`; ficam **de fora** de propósito
> `world_travel`, `world_adventure`, `enter_dungeon` e `city_map_points` (ações de grupo).
> `broadcast` ganhou `skip` e `push_state` **não** manda `game_state` a quem está fora (o
> cliente prefere `gameState` a `cityState` e mostraria o paperdoll da masmorra);
> `push_state_or_city` manda `city_state` individual (`_city_state_payload`/
> `send_city_state_to`). **Espera:** `_tick_retorno_masmorra` decrementa no fecho de rodada
> (`_advance_initiative`), guardando **rodadas restantes** e não uma rodada-alvo absoluta —
> assim sobrevive à emenda, que reinicia `round_num`; `ignorar_primeiro_fecho` faz o fecho da
> rodada em que o herói saiu não contar (senão a espera valeria N ou N-1 conforme o momento da
> saída). Ao zerar ele ganha 1 rodada de tolerância e volta sozinho na seguinte;
> `voltar_masmorra` (`handle_voltar_masmorra`) antecipa. `_reentrar_masmorra` recoloca na
> escada (casa vizinha só se ocupada) com turno cheio e manda `enter_dungeon` só para ele.
> `_checar_masmorra_vazia` (chamado na saída e em `_player_dies`) devolve a sala à cidade
> quando não sobra herói ativo dentro mas há alguém vivo na cidade — não é derrota. O ausente
> **participa** da divisão de XP/ouro (`_conceder_objetivo_reward` já itera por `alive`) e vai
> junto na etapa encadeada. Editor: checkbox "⛓️ emendar na próxima" + encerramento/abertura
> por etapa e **espera de retorno** (fixa em rodadas ou fórmula `NdX`, `_clean_espera`/
> `_rolar_espera`) em `tools/editor_world.js`; checkbox "🚪 saída pela escada" no painel da
> masmorra (`tools/editor.html`/`editor.js`). Cliente: `game_state` traz
> `saida_permitida`/`custo_saida`/`espera_saida` para a confirmação no clique da escada; card
> esmaecido "🏙️ na cidade — volta em N rodada(s)" em `renderPlayers`; banner com contador e
> botão "⛓️ Voltar à masmorra" em `_renderBannerForaMasmorra`; `GS.voltarMasmorra`/
> `foraMasmorraDe`/`estouForaDaMasmorra`/`rodadasParaVoltar`. **Atenção:** `GS.isMyTurn` é uma
> **propriedade booleana**, não função — chamá-la com `()` lança `TypeError`. Spec/plano em
> `docs/superpowers/{specs,plans}/2026-07-28-masmorra-sequenciada-saida-individual*`. Teste:
> `tools/test_masmorra_sequenciada.py`.

> **História em slides nas aventuras:** o `intro`/`outro` de cada etapa de aventura aceita
> **string** (1 slide de texto) ou **`{slides:[{text,image,fit}], audio}`** — o mesmo formato
> das campanhas, já normalizado por `_story_norm`. Ao salvar, `_clean_story_field` preserva o
> objeto (antes um `str(...)` o destruía) e **restringe a mídia a `assets/story/`**
> (`_story_media_ok`, sem `..`). **Três beats**, todos no campo `story` que o cliente já
> consome sem mudança (`_captarStory` lê `msg.story` de qualquer mensagem e deduplica por
> `key`): **abertura** da etapa em `handle_world_adventure` (`aventura:<id>:<i>`, vale para
> toda etapa iniciada pelo mapa), **transição** em `_emendar_proxima_etapa`
> (`encadeada:<id>:<i>`) e **encerramento** no ramo não-encadeado de `handle_encerrar_missao`
> (`fim:<id>:<i>`), que sai no `city_state`. `_voltar_para_cidade` ganhou o parâmetro
> `story=None`: ela limpa `_story_encadeada` e faz o broadcast na mesma chamada, então gravar
> o beat antes não sobreviveria. O encerramento cobre tanto a última etapa quanto uma
> intermediária sem `encadear` — nos dois casos o grupo volta à cidade. **Editor:** o painel
> de slides (miniatura, upload de imagem/áudio para `assets/story/` via `STORY_UPLOAD`,
> reordenar, pré-visualizar) saiu de `editor_campaign.js` para **`tools/editor_story.js`**
> (`window.EDITOR_STORY`, 8 funções) e agora serve as duas abas; cada etapa do mapa-múndi tem
> "📖 abertura" e "📖 encerramento" (estado em `_introSt`/`_outroSt`, serializado por
> `storyToSaved` no salvar). Em `editor_campaign.js` os apelidos `const` do módulo precisam
> vir **antes** de `const C`, que chama `emptyStory()` na inicialização. **Cliente:**
> `hideWorldMap()` no handler de `enterDungeon` — o mapa-múndi é um overlay sobre
> `screen-city` que só sumia quando a cidade mudava, então voltar da masmorra caía nele em vez
> da ilustração da cidade (`world_location` nunca muda ao entrar numa aventura). Spec/plano em
> `docs/superpowers/{specs,plans}/2026-07-28-historia-em-slides-nas-aventuras*`. Teste:
> `tools/test_masmorra_sequenciada.py` seções [15]-[17].

> **Destino oculto no mapa-múndi:** cada destino de aventura aceita
> `oculto_ate_liberar` (bool, default `false`). Com o flag ligado, o destino **não entra**
> em `city_state.world.adventures` enquanto o requisito não é cumprido — o filtro é do
> servidor (`_aventura_visivel`, ao lado de `_avaliar_requisito`), então o cliente não muda
> e não há o que espiar no payload. `handle_world_adventure` responde **"Destino de aventura
> inválido."** (a mesma resposta de um id inexistente) quando o destino é oculto e ainda
> bloqueado; destinos visíveis mantêm a mensagem detalhada com o que falta. O payload do
> **editor** (`_world_adventures_editor_payload`) não filtra — o autor precisa enxergar o que
> criou. **Atenção:** requisito vazio **passa** em `_avaliar_requisito`, então o flag sozinho,
> sem nenhum requisito, não esconde nada; por isso o checkbox "🕵️ ocultar no mapa até liberar"
> (bloco de requisitos em `tools/editor_world.js`) fica desabilitado até haver um requisito
> preenchido, e preencher um re-renderiza o painel para habilitá-lo. Spec/plano em
> `docs/superpowers/{specs,plans}/2026-07-29-destino-oculto-ate-liberar*`. Teste:
> `tools/test_masmorra_sequenciada.py` seções [18]-[18c].
> **Só na cidade (2026-09-26):** destino com `so_na_cidade` continua no payload (o ponto de
> masmorra da cidade depende dele), mas o mapa-múndi do cliente não desenha o marcador — entra-se
> só pelo ponto da ilustração. Checkbox "🏘️ só na cidade" no `tools/editor_world.js`. O Campo de
> Treinamento usa. Teste: seção [20].

> **Fim da rota:** além do `intro`/`outro` de cada etapa, o **destino** tem um campo de
> história próprio, `outro_rota` (mesmo formato: string ou `{slides, audio}`, salvo por
> `_clean_story_field`). No ramo não-encadeado de `handle_encerrar_missao` o beat `fim:` é
> montado com duas partes — `[etapa.outro]` e, **só quando `completed_index + 1 >=
> len(stages)`** (a etapa concluída era a última), também `adventure.outro_rota`. Como
> `_story_beat` concatena na ordem e descarta as partes vazias, sai de graça: etapa
> intermediária mostra só o encerramento dela; a última mostra encerramento da etapa **e**
> fim da rota no mesmo slideshow; destino sem `outro_rota` fica idêntico ao de antes. A
> `key` do beat não muda. Editor: botão "🏁 fim da rota" no painel do destino (abaixo de
> "Renome por etapa concluída"), estado `_outroRotaSt`, mesmo painel de slides do
> `EDITOR_STORY`. Não há mudança de momento: o beat viaja no `city_state` e o slideshow é
> um overlay de tela cheia, então o jogador lê antes de ver a cidade. Spec/plano em
> `docs/superpowers/{specs,plans}/2026-07-29-fim-da-rota*`. Teste:
> `tools/test_masmorra_sequenciada.py` seções [19]/[19b].
> **Aventura na foto (2026-10-06):** `world_adventure_id`/`_index`/`_revisit` só existiam na sala
> (categoria `jogo_salvo`, mas nunca gravados); depois de "Salvar e sair" → Continuar dentro de uma
> etapa voltavam `None`, e "Encerrar missão" na última etapa caía no `end_game(victory=True)` em vez
> do fim da rota + cidade. Agora são categoria `foto`; foto antiga sem eles deduz o destino pelo
> arquivo da masmorra (`_deduzir_aventura_da_foto`, em `_foto_aplicar_sala`). Teste:
> `tools/test_aventura_retomada.py`.

> **Campanha "Sombras sob Alva e Luz" (2026-09-25):** primeira campanha de conteúdo, gerada por
> `tools/gerar_campanha_sombras.py` (reexecutável; só toca nas entradas `sombras_*`/
> `anel_garra_negra` e recusa sobrescrever masmorra editada à mão sem `--forcar`, por hash em
> `tools/.sombras_assinaturas.json`; `--simular` relata ND por sala e as artes pedidas pelos
> slides). Gancho: conversa `sombras_caravanas` do Bartender de Alva e Luz → fato → destinos
> ocultos em corrente Vau (escolta de Tomé até a saída, nível 1) → Minas (baú-chave com
> ácido/óleo e o bilhete, nível 2) → Covil (Salões com salas obrigatórias, emendados no Trono do
> Troll, nível 3). Chefe secreto: Bugbear das Sombras atrás da estante-mecanismo, guardando o
> **Anel da Garra Negra** (item custom: +1 acerto, +1 visão, concede Esconder nas Sombras).
> Achado no caminho: `load_authored_dungeon` descartava `required`/`required_mode` e o objetivo
> `salas_obrigatorias` se cumpria ao entrar — corrigido (`test_modo_mestre` [23b]). A curva de XP
> é a do master ("15 encontros por nível"); os objetivos da campanha não dão XP, e a seção [7]
> da suíte só relata o nível atingido (a fórmula dela ainda é a da curva antiga). Avisos do
> validador de design esperados: "sem boss" em Vau/Minas/Salões (sem chefe por design), "sem sala
> obrigatória" onde o objetivo é outro, e no Trono R2 (chefe perto da entrada) e R4 na sala #2 —
> o Esconderijo só se liga ao mapa quando a estante abre. Teste: `tools/test_campanha_sombras.py`.
>
> **Slides de história condicionais (2026-10-17):** cada slide de `intro`/`outro`/`outro_rota` aceita `requisito` (o mesmo vocabulário de `_clean_requirement`: item, fato, renome, nível, rota anterior) e `negar`. `_story_beat(key, parts, avaliar)` só mantém o slide quando `avaliar(requisito)` bate (ou NÃO bate, com `negar`) e remove os dois campos antes de mandar ao cliente; sem `avaliar` o slide condicional é descartado. Todos os sítios de chamada passam `self._requisito_do_slide` (= `_avaliar_requisito`, com o grupo como está no momento de montar o beat). `_story_norm`/`_clean_story_field`/`_validar_story` conservam e validam o campo, e o painel de história do editor (`tools/editor_story.js`) ganhou o seletor "mostrar sempre / só se o grupo TEM / NÃO tem o item" e conserva a condição ao salvar. Uso: o final do Covil da Garra Negra só diz que o segredo da estante "talvez ninguém tenha encontrado" quando o grupo NÃO tem o Anel da Garra Negra; "Outras estradas esperam por vocês no mapa." sai sempre. A rota termina em `_voltar_para_cidade(story=fim)`: não é fim de jogo, e o mapa-múndi segue aberto (destinos novos destravam por `requisito: {aventura_id: sombras_covil}`). O gerador `tools/gerar_campanha_sombras.py` reproduz o final e o anel (preço 1000, descrição) — rode-o com `--simular` e confira `world_adventures.json` antes de reexecutar. Testes: `tools/test_final_condicional.py` e `tools/test_editor_story_condicao.js`.

> **Campanha "A Maré do Charco" (2026-10-17):** 4 destinos e 5 masmorras ocultas em cadeia a partir da Vila dos Charcos (`charcos_bordas` → `palafitas` → `travessia` → `aldeia`, esta com duas etapas emendadas: Arredores + A Aldeia). Gerada por `tools/gerar_campanha_charcos.py` (reexecutável; `--simular` relata ND/XP/artes; mapas em `tools/charcos_mapas.py`, determinísticos por semente; só toca em `charcos_*`, nas conversas `charcos_*` da taverna da vila, em `cidade_modificadores.json` e no troféu `ferrao_do_brejo`). Gancho: a mãe Ysa (slot `npc_ms42peq8`) dá o fato `charcos_criancas_sumidas`. O chefe é o **Ferrão dos Charcos Adulto** (ND 5) preso numa cela murada DENTRO da praça (a hostilidade entre monstros só vale na mesma sala): a corrente (`aldeia_corrente`, decoração-chave) abre 3 casas da parede; ele é hostil a todos e os bruxos revidam só contra ele (`hostility_override` por tipo). O cercado das crianças abre pelo sino ritual (`aldeia_sino`) ao lado do necromante-chefe: **monstro autorado não carrega item**, por isso a "chave" é mecanismo e não item. Peças novas do motor: requisito `sem_fato` (marcador que NÃO existe; `_clean_requirement`/`_avaliar_requisito`, 3 editores); objetivo com `renome` (delta com sinal, piso zero no total) e `fato` (`_aplicar_renome_fato`); `primary.se_falhar {renome, fato}` aplicado UMA vez na morte do refém (`_consequencia_refem_aplicada`, na foto; a missão NÃO termina); `objectives.alternativo` (kill_target que vira o objetivo efetivo depois de `rescue_failed`, sem pagar o secundário do mesmo tipo nem o `renome_recompensa` da rota: final amargo); preço por marcador nas lojas da cidade (`cidade_modificadores.json`, `_itens_da_loja`/`_ajustar_preco`: o preço mostrado é o cobrado, `preco_base` vira o `buy_price` e a venda não sobe); `_resolve_reward_item` passou a olhar o catálogo mesclado (item de baú do editor sem loja não era resolvido). Se as crianças morrem: renome −5, marcador `charcos_criancas_mortas` e a vila fica hostil (conversas do gancho somem, as hostis aparecem, taverna/ferreiro +50%); matar o Ferrão conclui a missão com XP reduzido, fugir pela escada deixa a rota aberta. Final em slides condicionais por marcador (vitória / fuga / amargo). **Revisão (2026-11-07):** a Aldeia (`charcos_4b_aldeia.json`) deixou de ter o refém único "As Crianças" e o `alternativo`: são 6 crianças com nome e arte próprios (Tico, Bento, Davi, Lina, Maia, Rosa), destino na saída e resgate por faixas conforme as salvas (6: renome +8, `charcos_criancas_todas`; 4–5: +5, `charcos_criancas_salvas`; 1–3: 0 a −4, `charcos_criancas_perdidas`; 0: −8, `charcos_criancas_mortas`, vila hostil), com o Ferrão só como secundário `kill_target`; `charcos_mare` tem `renome_recompensa: 0` porque as faixas já dão o renome, o `se_falhar` não dispara mais com faixas e o `charcos_criancas_mortas` só é gravado ao encerrar com zero salvas. Ver "Vários reféns e resgate por faixas". Calibração: a curva de XP do jogo (nível N→N+1 = N×1040 por herói) faz a campanha render ~1 nível (vitória ~1850, fuga ~1600 por herói), não do 2 ao 4; para mais, suba o `xp` dos objetivos. Testes: `tools/test_requisito_sem_fato.py/.js`, `test_objetivo_renome.py`, `test_editor_objetivo.js`, `test_refem_consequencia.py`, `test_objetivo_alternativo.py`, `test_preco_por_fato.py`, `test_campanha_charcos.py`, `test_campanha_charcos_mapas.py`, `test_charcos_fluxo.py`. Spec/plano: `docs/superpowers/{specs,plans}/2026-10-17-campanha-mare-do-charco*`.

**Caminho de pedras na terra (`caminho_pedras_terra`):** decoração `special:"floor"`,
1×1, caminhável e sem loot. `assets/objetos/caminho_pedras_terra.png` é um decal
top-down de lajes irregulares sobre terra. A ferramenta **Chão** oferece o
caminho no mesmo seletor dos materiais: pintar grava terra no tile e cria a
camada visual; pintar depois outro piso ou parede remove essa camada. O editor
recalcula conexões cardinais entre `caminho_pedras_terra` ao renderizar e salvar;
`image` escolhe a forma base (isolado, ponta, reta, curva, T ou cruzamento) e
`facing` guarda o giro horário de 90°. O jogo aplica o mesmo giro no decal 2D/3D;
diagonais não conectam. A construção usa clique e arrasto com prévia do segmento
reto horizontal/vertical pelo eixo dominante até o cursor, sem modificar o mapa
durante o arrasto. Soltar confirma todas as casas; Esc/botão direito cancela.
Recuar o cursor encurta a prévia. Outro segmento em outra direção cria a curva
pela conexão automática. Referência de interação: manual SimCity 2013, p. 10,
https://eaassets-a.akamaihd.net/eahelp/manuals/simcity-manuals_PC.pdf.
O seletor de largura da ferramenta Chão oferece 1 a 5 casas (1 por padrão).
O traçado largo grava `road_wide: true` nas casas; `src/stoneRoad.js` calcula a
faixa e compõe uma textura de pedras com bordas conforme os vizinhos, usada no
editor e no cliente 2D/3D. Caminhos anteriores permanecem sem essa marca e usam
as imagens originais. Servidor e editor preservam a marca no carregamento e envio.
Texturas: `assets/objetos/caminho_pedras_terra*.png`.
`server.py:DECOR_TYPES` é a fonte autoritativa e `tools/export_catalog.py` publica
a peça no seletor de decorações.

> **Prévia fiel do editor (`index.html?preview=1`):** o botão "◈ Visualizar em 3D" do
> editor deixou de ter renderer próprio — `tools/editor_preview_3d.js` era uma
> reimplementação paralela de 183 linhas que divergia do jogo (decoração `special:floor`/
> `wall` virava caixa lisa em vez do PNG, `DECOR_GLB` incompleto, monstro sempre sprite
> chapado em vez de `MONSTER_GLB`, iluminação fixa em vez dos presets `VC.ambientes`).
> Agora ele só hospeda um `<iframe src="../index.html?preview=1">` — o **cliente real** — e
> injeta nele o `game_state` que o **servidor** monta com o **mesmo `load_authored_dungeon`**
> do jogo. Fidelidade estrutural: objeto, monstro ou material novo aparece na prévia sem
> ninguém tocar no editor. Fluxo: `EDITOR.buildJSON()` (sem gravar) → `preview_dungeon` pelo
> WebSocket (`EDITOR_SAVE.previewDungeon`, no `story_upload.js`) → `_preview_dungeon_state`
> (server.py) → `preview_state` → `postMessage` no iframe → `GS.injectPreviewState`.
> **Servidor:** `push_state` foi dividida em `_game_state_payload()` (dict puro) +
> `push_state` (await + broadcast), espelhando `_city_state_payload`/`broadcast_city_state`;
> `_preview_dungeon_state` monta um `GameRoom("PREVIEW")` descartável, marca todo o mapa
> como `explored` e usa `master_pid = PREVIEW_PID` — a **visão sem névoa sai do mecanismo já
> existente do Modo Mestre** (`isMaster()` = `master_pid == myPid`), sem caminho novo de
> render. É **tolerante**: masmorra em construção rende avisos (entrada suprida pela 1ª casa
> de chão, sala default do tabuleiro inteiro, monstro de tipo desconhecido descartado) em vez
> de recusa; só grid/tiles ausentes viram erro. **Cliente:** `GS.isPreview` (regex em
> `location.search`) faz `send()` virar no-op e expõe `injectPreviewState`, que passa pelo
> mesmo `case 'game_state'`; `game.js` pula login/lobby, vai direto a `screen-game` com
> `mode3D = true` e marca `body.preview-mode` (CSS esconde HUD/log/dados). O iframe avisa
> `preview_ready` antes de receber o estado — sem isso o `init3D` não teria onde desenhar.
> Como nada em `tools/*.js` usa mais `THREE`, o `editor.html` **deixou de carregar Three.js**.
> Prévia = só cenário (`players: []`, `current_turn: null`) e só câmera. Spec/plano em
> `docs/superpowers/{specs,plans}/2026-07-28-previa-3d-fiel-editor*`. Teste:
> `tools/test_preview_editor.py`.

> **`Connection: close` nas respostas estáticas (bug de rede do servidor):** a lib
> `websockets` FECHA a conexão TCP depois que `process_request` responde, mas o `_http`
> não declarava isso. Em HTTP/1.1 a ausência do cabeçalho significa conexão persistente:
> o navegador guardava o socket no pool e reusava numa requisição **posterior**, que
> morria na rede (XHR com `status 0`, sem resposta). Batia justamente nos pedidos
> **tardios** — os `.glb` carregados sob demanda (`_loadDecorGLB`, `_loadMonsterGLB`) —
> e não no HTML/JS/PNG do carregamento inicial. Provado com socket cru: 1ª resposta
> `200`, 2ª na mesma conexão não existe. Afeta o **jogo**, não só a prévia do editor.
> Defesa em profundidade no cliente: `GLB_TENTATIVAS`/`_glbVaiRetentar` dão **uma
> tentativa extra** só para falha de conexão (`status 0` ou sem status) — 404/403
> desistem de imediato. Sem isso a 1ª falha marcava `'erro'` no cache, que é definitivo:
> o objeto sumia até a página ser recarregada. `_glbMotivo` traduz o `ProgressEvent`
> (antes virava `"[object ProgressEvent]"`). O servidor **não responde a HEAD** (a lib
> só aceita GET), então sondar status por HEAD não é opção. Teste:
> `tools/test_preview_editor.py` seção [4b].

> **Cenas de conversa por local:** a cena da taverna (ilustração em tela cheia com
> frequentadores clicáveis) deixou de ser exclusiva da taverna e virou um recurso de
> **qualquer ponto da cidade**, com **várias cenas por cidade**. `TAVERN_SCENES[cidade]`
> (uma cena) virou **`CITY_SCENES[cidade][cena]`**, persistido em `city_scenes.json`
> (`_load_city_scenes`/`_save_city_scenes`); `_migrar_tavern_scenes` converte o
> `tavern_scenes.json` antigo uma única vez no boot, deixando o arquivo antigo intocado
> como rede de segurança. Cada cena tem `nome` além de `background`/`mask`/`mode`/`slots`;
> teto de 16 cenas/cidade (`MAX_CENAS_POR_CIDADE`), id em `CENA_ID_RE`. `CITY_SCENES` é o
> 4º derivado por cidade, ao lado de `CITY_SHOPS`/`CITY_MAP_POINTS` (mesmo
> `_sincronizar_cidades_derivadas`), então criar/excluir cidade continua correto de graça.
> **O vínculo mora no ponto**, não na cena: `CITY_MAP_POINTS[cidade][ponto]` ganhou `scene`
> (id da cena), `emoji` (livre, sobrepõe o do tipo) e o tipo novo `cena` (local que só
> existe para conversar). A direção importa — um ponto tem **no máximo uma** cena, então
> "duas cenas disputando o mesmo local" não é estado representável. `_garantir_pontos_implicitos`
> religa um ponto à cena de **mesmo id** quando ele não tem vínculo: é isso que faz a
> taverna migrada abrir sozinha, sem caso especial no runtime. **Efeito colateral aceito:**
> esse par não pode ficar sem cena (o editor mostra a opção desabilitada em vez de prometer
> algo que não gruda), e por isso o botão "+ Criar ponto para esta cena" cria o ponto com id
> **próprio** (`ponto_<cena>`), mantendo o desvincular possível nas cenas novas.
> **Conversa de uso único agora SOME do menu:** `_cenas_payload` (ex-`_tavern_payload`)
> **omite do payload** tanto a conversa bloqueada por requisito quanto a `uma_vez` já
> resolvida — os campos `disponivel`/`oculta`/`bloqueio` deixaram de existir. Isso fechou de
> quebra um vazamento real: antes o texto da conversa bloqueada viajava no `city_state` e só
> o cliente não o desenhava. Com a omissão, o filtro do cliente sumiu e o fallback que
> sintetizava `{id:'inicial'}` de `slot.dialog` foi **removido** — ele ressuscitava justamente
> a opção omitida e gerava um botão que respondia "Conversa não encontrada". `conversations: []`
> hoje significa uma coisa só: não sobrou nada que este jogador possa escolher.
> Protocolo: `city_state.tavern` → **`city_state.scenes`**; `tavern_npc` → **`scene_npc`**
> (`handle_scene_npc`); a chave de conversa concluída passou de 3 para 4 partes
> (`cidade:cena:npc:conversa`) e `_migrar_chaves_conversa` converte as antigas dos savegames
> na carga (`scene_conversations_done`, com fallback de leitura para
> `tavern_conversations_done`). **Cliente:** `openShop(pointId, type)` recebe o **id do ponto**
> (antes o tipo do prédio) e resolve cena e loja de forma independente, montando as abas como
> *[💬 nome da cena] + [abas da loja]* — a taverna perdeu a aba hardcoded e virou a primeira
> cliente da regra geral. Dentro de `_renderShopItems` o índice de aba **relativo à loja**
> (`aba = shopTabIdx - (temCena ? 1 : 0)`) é o que vale em toda comparação, senão a lista de
> itens sai trocada. Ponto do tipo `cena` **sem** cena vinculada (ou apontando para cena
> inexistente) **não** é desenhado — senão viraria um marcador que abre um modal sem abas.
> `GS.scenes/cityPoints/sceneIdOfPoint/sceneOfPoint/activeScene/talkSceneNpc` em
> `src/gameState.js`; CSS e funções renomeados de `tavern-*` para `cena-*`. **Editor:** aba
> "💬 Cenas e NPCs" (ex-"Taverna e NPCs") com lista de cenas, "+ Nova cena", nome, "Vinculada
> a" (o dropdown não oferece `dungeon`/`caravana`/`guilda`, que têm tela própria) e excluir —
> cena ausente do envio = exclusão no servidor, que também limpa o vínculo do ponto.
> Spec/plano em `docs/superpowers/{specs,plans}/2026-07-30-cenas-de-conversa-por-local*`.
> Testes: `tools/test_cenas_conversa.py` (57 checks) + `tools/test_cidades_editor.py`.

> **Idioma (i18n) — motor PT/EN:** o painel ⚙️ (o "menu geral", canto superior direito, em
> todas as telas, também por Esc) ganhou a linha **🌐 Idioma** (`<select>` Português/English)
> que troca o idioma **por jogador** — dois jogadores na mesma sala podem estar em idiomas
> diferentes. Dicionário ÚNICO em `src/lang/strings.js` (`{chave: {pt, en}}`), lido pelo
> cliente via `<script>` (síncrono: sem piscar português antes do inglês e sem depender de
> `fetch`) e pelo servidor via `json.loads` — mesmo padrão de `tools/editor_catalog.js`. Mora
> em `src/` porque a allow-list de estáticos é `("src","assets")`; na raiz daria 404. O
> recorte do objeto é ancorado por regex no **início da linha** `window.LANG_STRINGS =`, e não
> na primeira `{` do arquivo, para que comentários de seção possam conter chaves à vontade.
> **Cliente:** `src/i18n.js` é motor PURO (`I18N.t/setLang/on/lang`, zero DOM); `game.js` tem
> o atalho `t()`, a persistência (`lfh_lang` no localStorage) e `_i18nApply(root)`, que varre
> `[data-i18n]`/`[data-i18n-ph]`/`[data-i18n-title]`. **Cuidado:** só marque com `data-i18n`
> elemento cujo conteúdo INTEIRO seja o texto — `textContent` apaga filhos (por isso o rótulo
> do checkbox de Mestre em `screen-savegames` tem o texto num `<span>`). A propagação do
> idioma ao servidor é por **um ouvinte só** (`I18N.on(code => GS.setLang(code))`), que cobre
> tanto o clique no seletor quanto a restauração do localStorage no boot — fazer isso só no
> clique é um bug real já cometido: a interface ficava em inglês e a narração em português.
> **Servidor:** `T("chave", **params)` marca "texto ainda não traduzido"; `broadcast`/
> `send_to`/`err` resolvem pelo parâmetro `default` do `json.dumps`, no idioma da conexão,
> agrupando por idioma (um `json.dumps` por idioma presente na sala). Isso cobre de graça o
> `gm_log` dentro do `game_state` (que passa a guardar `T` — seguro, o log nunca vai a disco).
> **Regra de migração:** string crua continua string crua e sai em português para todos;
> migrar uma frase é envolvê-la em `T(...)` e acrescentar a chave. Sem `en` → cai no `pt`; sem
> a chave → devolve a própria chave. Idioma por conexão em `LANG_BY_PID` (dict de módulo,
> chaveado pelo `pid` do contador global `new_id()`), não na sala: vale antes de entrar em sala
> e cobre o Mestre, que sai de `self.players` no `start_game`; limpo no `finally` do `handler`.
> Ao receber `set_lang` o servidor reenvia o estado, e esse reenvio cai no caminho normal de
> render do cliente — não há função de re-render nova. **Amostra traduzida nesta etapa:** painel
> ⚙️, `screen-connect`, `screen-savegames`, a narração de abrir porta e o erro de porta
> distante. O resto (~546 `gm_say` + ~470 erros + a interface) é a etapa 2; o bloco `#hint-host`
> (que mistura `<b>`/`<code>`) e o conteúdo autoral (masmorras, campanhas, falas de NPC,
> itens/monstros custom) estão FORA de escopo. Spec/plano em
> `docs/superpowers/{specs,plans}/2026-08-10-idioma-i18n*`. Testes: `tools/test_idioma.py` (31)
> e `tools/test_idioma_cliente.js` (16, node) — os dois têm varredura estática que aponta chave
> órfã, e é ela que diz, na etapa 2, o que ainda falta.

> **Idioma — vocabulário (etapa 2 de 5):** os **397 nomes** de catálogo traduzidos —
> `item` 140, `guilda` 125, `monstro` 51, `decor` 28, `magia` 27, `armadilha` 11,
> `instrumento` 9, `classe` 6. As chaves seguem `cat.<família>.<id>.nome` e são **geradas**
> por `tools/gerar_vocabulario.py` a partir dos catálogos do `server.py` para
> `src/lang/catalogo.js` — arquivo separado do `strings.js` escrito à mão, para o gerador
> nunca sobrescrever tradução manual. O gerador é idempotente (preserva o `en`, acrescenta
> chave nova, **relata sem apagar** as órfãs) e **falha alto** se dois catálogos derem nomes
> diferentes ao mesmo id. **Rode-o depois de criar item ou monstro novo** — a saída diz o que
> falta traduzir. `_load_lang()` agora funde TODOS os `.js` de `src/lang/` (leitura de um
> arquivo isolada em `_load_lang_arquivo`); um arquivo quebrado perde só as chaves dele.
> **Cliente:** `I18N.traduzirNomes(msg)` (puro, em `src/i18n.js`) percorre cada mensagem
> recebida e troca `name`/`nome` quando o `type` ou o `id` do objeto tem chave no dicionário;
> `gameState.js` ganhou `setMessageFilter(fn)`, aplicado no `ws.onmessage` antes do `_handle`
> — ele não conhece o I18N (regra do CLAUDE.md), só chama a função que o `game.js` registrou,
> dentro de um `try` para que filtro com defeito não derrube a partida. Isso deixa os **405
> pontos de render que leem `.name` intocados**, e faz item/monstro criados no editor
> manterem o nome autoral de graça (sem chave → sem troca). Em português a função retorna na
> primeira linha: custo zero. **Servidor:** `t()` resolve parâmetro que é ele próprio um `T`
> (sem isso, frase em inglês sairia com o nome em português cravado — era o bloqueio da etapa
> de narração), e `nome_de(familia, id)` devolve esse `T`. **Nenhum payload mudou** — eles
> seguem mandando o nome em português, que é o fallback de que o filtro depende. **Etapas
> restantes:** descrições de catálogo (185), erros (470) e narração (544) do servidor,
> interface do cliente (~1.000). Spec/plano em
> `docs/superpowers/{specs,plans}/2026-08-10-idioma-etapa2-vocabulario*`. Testes:
> `tools/test_vocabulario.py` (36) e `tools/test_vocabulario_cliente.js` (16).

> **Idioma — alcance e descrições (etapa 3 de 5):** fecha três lacunas de alcance da etapa 2
> (53 nomes traduzidos que não chegavam à tela) e acrescenta as **189 descrições** de
> catálogo (`cat.<família>.<id>.desc` ao lado de `.nome`; o gerador emite `.desc` só para
> quem tem descrição). **(1) Id na chave do pai:** `lobby_state.classes` e
> `game_start.instrumentos_base` são dicionários chaveados pelo id, com o valor sem campo
> `id` dentro; o filtro passa a tentar a chave do dicionário pai como id, além dos campos
> internos. **(2) Catálogos estáticos do cliente:** `GRIMORIO_CLIENT` e `ARMADILHAS_LUCCAS`
> (`game.js`) e `CATALOGO_ITENS` (`src/gameState.js`) não vêm de payload — são reescritos
> por `I18N.aplicarCatalogo(obj, true)` no boot e a cada troca de idioma, num ouvinte
> SEPARADO do que avisa o servidor (manter aquela linha intacta preserva a checagem de
> fiação da etapa 2). O `true` é **só o nome**: a descrição que esses catálogos guardam é
> conteúdo próprio já divergente do servidor — a das magias é um card HTML com alcance e
> efeito por rodada, contra uma frase curta no servidor —, e trocá-la apagaria informação;
> esse texto é da etapa 5. `aplicarCatalogo` **não tem** a saída antecipada em português que
> o `traduzirNomes` tem, porque a volta ao português é justamente o que restaura o texto
> original; a troca é sempre por id, nunca por texto, o que a torna idempotente.
> **(3) Precedência do inventário:** `_converterBagParaInventario` fazia `cat ? {...cat}` e
> descartava o item do servidor inteiro quando o id existia nos dois catálogos (28 casos),
> devolvendo o nome ao português; virou `{ ...cat, nome: it.name || cat.nome }` — só o nome
> é sobreposto, os demais campos do catálogo do cliente seguem valendo.
> **Lição de teste:** a suíte da etapa 2 cravava contagens (`guilda: 125`, `total 397`) sobre
> um catálogo VIVO e ficou vermelha sozinha quando o autor criou duas armadilhas. As
> asserções passaram a ser de **relação** (toda entrada vira exatamente uma chave) — não
> crave tamanho de catálogo em teste. **Fora de escopo:** os 44 itens que só existem em
> `CATALOGO_ITENS`, o `resumo`/`descricao` HTML das magias e o `desc` próprio das armadilhas
> no cliente — todos etapa 5. Spec/plano em
> `docs/superpowers/{specs,plans}/2026-08-10-idioma-etapa3-descricoes*`. Testes:
> `tools/test_vocabulario.py` (37) e `tools/test_vocabulario_cliente.js` (29).

> **Idioma — erros do servidor (etapa 4a de 5):** as **471 mensagens de recusa** migradas para
> `T(...)` e traduzidas (382 chaves). A chave é o **slug do texto em português**
> (`erro.alvo_invalido`), o que **deduplica por construção**: as 390 ocorrências de texto fixo
> viraram 305 chaves, e a mesma recusa passa a sair sempre com a mesma frase — o que o jogo
> não garantia nem em português ("Alvo inválido." aparecia 18× no fonte). Dicionário em
> `src/lang/erros.js`, **mantido à mão**: depois da migração o `server.py` não tem mais o
> texto, só a chave, então não há de onde gerar de novo (ao contrário do `catalogo.js`).
> `tools/migrar_erros.py` é de uso único e fica no repositório como registro do método.
> **Duas formas de chamada** precisaram ser reconhecidas: `{"type":"error","msg":…}` e o
> atalho local `await err(…)`. **Um site serializava cru** (`ws.send(json.dumps(...))` em
> `add_player`, sem passar por `send_to`/`err`) e teria estourado `TypeError` com um `T`
> dentro — ganhou o mesmo `default=`.
>
> **A mudança estrutural desta etapa: `T` agora se comporta como o texto em português.**
> Ganhou `__str__`, `__eq__`, `__hash__`, `__contains__`, `__len__` e um `__getattr__` que
> delega ao texto. Motivo: **24 arquivos de teste** mockam `send_to` capturando
> `msg.get("msg","")` **cru**, sem passar pelo `json.dumps(default=_t_render)` real — com um
> `T` ali, `.lower()` estourava `AttributeError`. Nove suítes quebraram na hora e as outras 15
> quebrariam na migração seguinte. Fazer o `T` se disfarçar de string resolveu a família
> inteira **sem tocar em nenhum teste**, e é coerente com o fallback do projeto ("na dúvida,
> português"). **O `T` NÃO pode virar subclasse de `str`**: se virasse, o `json.dumps` pararia
> de chamar o `default` e a tradução morreria em silêncio — há teste cobrindo isso. O
> `__getattr__` precisa da guarda contra `__`/slots, senão um acesso a `key` antes do
> `__init__` recursa infinitamente. Custo aceito: o `T` esconde uso indevido em vez de falhar
> alto.
>
> **Teste novo que vale para todas as etapas:** paridade de `{parâmetros}` entre `pt` e `en`
> em TODAS as chaves de TODOS os arquivos de idioma (hoje 1.011) — é a falha mais provável
> numa tradução em lote e a mais visível para o jogador, porque o `{nome}` aparece cru na
> tela. **Detalhe que salvou duas mensagens:** algumas terminam com espaço ou `": "` porque o
> servidor concatena o motivo depois; o `en` tem de preservar isso. Testes:
> `tools/test_erros.py` (9). **Falta:** narração do servidor (544, etapa 4b) e interface do
> cliente (~1.000, etapa 5). Spec/plano em
> `docs/superpowers/{specs,plans}/2026-08-10-idioma-etapa4a-erros*`.

> **Idioma — narração do servidor, lote mecânico (etapa 4b-i de 5):** os **390 `gm_say` que
> cabem inteiros numa linha** migrados para `T(...)` e traduzidos — 380 chaves em
> `src/lang/narracao.js`. A chave é o slug do texto **sem** as interpolações
> (`narracao.abre_uma_porta`), o que a mantém legível. **Batismo determinístico dos
> parâmetros** pelo script, em três degraus: identificador simples vira ele mesmo,
> `X['name']` vira `X`, o resto vira slug da expressão — mais uma tabela mínima de apelidos
> (`p`→`heroi`, `m`→`monstro`, 30% das 764 interpolações). Difere da 4a de propósito: lá as
> 81 foram batizadas à mão pelo papel na frase; aqui, com 390 sites automáticos,
> determinismo vale mais que elegância. `tools/migrar_narracao.py` é de uso único e reusa o
> `slug()` do `migrar_erros.py`.
>
> **LACUNA CONHECIDA — nome de catálogo cru dentro da frase traduzida.** Das 325 passagens
> de `X["name"]` como parâmetro, ~140 são `p['name']` (nome de jogador, correto passar cru);
> as outras ~185 são monstro, alvo e item, cujo nome vem do catálogo. O script passou a
> expressão verbatim, então em inglês o log diz *"The adventurers leave town… Round 1 —
> **Elemental Elétrico**'s initiative"* — frase em inglês, nome em português. O
> `nome_de(familia, id)` existe desde a etapa 2 exatamente para isso (devolve o nome como
> texto TARDIO, resolvido no idioma de quem lê) e o `t()` resolve parâmetro aninhado desde
> então. Trocar esses ~185 sites é trabalho da etapa 4b-ii.
>
> **Fora de escopo (4b-ii):** 109 chamadas com o texto na linha seguinte, 28 f-strings que
> começam na linha do `gm_say(` e continuam depois, 3 concatenações com `prefix +`, 7 sites
> que recebem variável, e 6 que puxam do pool `gm(...)` — um catálogo de 30 variantes
> aleatórias de narração ambiente ("As criaturas avançam nas sombras…"), que continuam em
> português. O `tools/test_narracao.py` **conta e relata** esses restantes em vez de
> cobrá-los, para a suíte não ficar vermelha por trabalho não combinado — e o relatório é o
> placar da 4b-ii.
>
> **Armadilha de verificação:** um servidor já rodando na porta 8765 pode ser de ANTES da
> migração; a prova de dois idiomas saiu toda em português até o processo ser reiniciado.
> Sempre reinicie o servidor antes de provar mudança de servidor. Testes:
> `tools/test_narracao.py` (8). Spec/plano em
> `docs/superpowers/{specs,plans}/2026-08-10-idioma-etapa4b1-narracao*`.

> **Idioma — nomes de catálogo dentro da frase (etapa 4c de 5):** fecha a lacuna que a
> 4b-i deixou registrada — a frase traduzia mas o nome saía cru (*"Round 1 — **Elemental
> Elétrico**'s initiative"*). Dos **295 parâmetros** de nome de catálogo nas 390 narrações
> já migradas, **288 foram resolvidos**; os 158+ de nome de JOGADOR seguem crus, que é o
> certo. Três helpers novos, ao lado do `nome_de`: **`nome_cat(familia, ident, cru)`** —
> devolve `T` só quando o nome cru **ainda é o do catálogo**, e é essa **guarda de
> igualdade** que torna a etapa segura por construção para conteúdo autoral (monstro/item
> do editor não tem chave; nativo renomeado por `overwrite_native` tem chave com outro
> texto — os dois saem crus, preservando o nome do autor, sem lista de exceções para
> manter); **`nome_criatura(x)`** — despacha pela **forma do dict** (`class_id`→herói cru,
> `name_key`→nome trocado em runtime, `vida_atual`+`tipo`→servo animado, `type`→monstro),
> porque `alvo`/`target` são ora herói, ora monstro, ora servo **no mesmo parâmetro**, em
> ~45 sites, e a informação só existe em runtime; **`nome_item(it)`**.
>
> **Nomes compostos — princípio único: carregar as partes, nunca reparsear a string
> pronta.** Três mutações de `name` foram REMOVIDAS e viraram composição na hora de
> render, a partir de campo que o objeto já tinha: `(corroído)` ← `corrosao_inicial`,
> `Virotes (×N)` ← `ammo_count`, servo animado ← `tipo` + `nome_base` (campo novo). O
> **instrumento** ganhou `_instrumento_nome_T`, irmã tardia de `_instrumento_nome` (que
> segue devolvendo português puro — é ela que grava `inst["name"]`, e isso vai a disco no
> savegame): a ordem das partes é do **template** (`cat.instrumento.nome_composto`),
> porque em inglês o adjetivo vem ANTES do substantivo, e o **espaço vem embutido no lado
> certo de cada idioma** em cada adjetivo (`" Velha"` × `"Old "`), que é o que faz parte
> ausente não deixar espaço solto. O gênero só existe no `pt`. `Harpa Lendária Élfica` →
> `Legendary Elven Harp`. Chaves escritas à mão em **`src/lang/composto.js`** (o gerador
> só emite `.nome`/`.desc`, então nada disso poderia nascer dele). Para nome trocado em
> runtime, que por definição não casa a guarda, a saída é o campo **`name_key`** (hoje só
> o Elemental Descontrolado).
>
> **O cliente ganhou um compositor gêmeo** em `src/i18n.js` (`_instrumentoComposto` +
> `_comSufixos`), lendo AS MESMAS chaves: o instrumento tem id único por combinação, que
> não existe no catálogo, então o filtro não o tocava. **Atenção:** a composição tem duas
> implementações e nada além dos testes impede que divirjam — `test_narracao.py` [7] e
> `test_vocabulario_cliente.js` [N] cravam a MESMA tabela de 7 arranjos e se citam.
>
> **Três bugs pré-existentes fechados de quebra:** (1) `SHOP_AMMO` estava fora das fontes
> do `gerar_vocabulario.py` desde a etapa 2 — 6 munições sem chave nenhuma; (2) o filtro
> `traduzirNomes` do cliente comia o `(corroído)` da bolsa em inglês, e o jogador não via
> que a peça estava corroída; (3) `test_editor_itens` estava VERMELHO desde `8b5fb13`
> porque fazia `" ".join(falas)` — o `T` se disfarça de string em `__contains__`, `__len__`
> e `__getattr__`, mas **não** em `str.join`, que exige `str` de verdade.
>
> **Continua em português de propósito:** monstro/item autoral, nome de jogador, e 7
> passagens que **não são das 8 famílias** de catálogo — nome de ataque em tupla literal
> (`"Garras"`, `"Mordida"`), rótulo de status, nome de habilidade passado como parâmetro,
> `weapon_name` (já chega como string do `_resolver_dano_ataque_basico`), nome de cidade, e
> um `nomes` já unido por `" e ".join` (juntar `T`s exigiria um `T` que saiba concatenar,
> que o motor não tem). **Maldições, habilidades de monstro e nomes de aventura** também
> ficam: não são famílias de catálogo. **Falta:** a etapa **4b-ii** (153 `gm_say` ainda não
> migrados) e a etapa **5** (interface do cliente, ~1.000). Spec/plano em
> `docs/superpowers/{specs,plans}/2026-08-11-idioma-etapa4c-nomes-na-narracao*`. Testes:
> `tools/test_narracao.py` (48), `tools/test_vocabulario_cliente.js` (40).

> **Idioma — a narração que sobrou (etapa 4b-ii de 5):** fecha a narração do servidor.
> **Não há mais nenhum `gm_say` com texto em português no `server.py`** — a varredura por
> `ast` da seção `[3]` do `test_narracao.py`, que até a 4b-i só *relatava*, agora **cobra**.
> 134 sites migrados + as 30 frases do pool + os 6 que recebiam string pronta.
>
> **Migrador por `ast`, não por regex** (`tools/migrar_gm_say_ast.py`, uso único): para o
> `ast`, f-string multilinha, f-string de uma linha e concatenação implícita são a MESMA
> árvore (`JoinedStr`), então as três formas saem pela mesma máquina, sem adivinhar onde a
> string começa nem como os fragmentos se juntam. **Armadilha corrigida antes de rodar:** o
> `ast` reporta `col_offset` em **bytes UTF-8**, não em caracteres — e o `server.py` é cheio
> de emoji e acento, então fatiar por índice de caractere corromperia o arquivo em silêncio.
> Todo o corte é em bytes, de trás para frente. Três travas: forma não reconhecida é
> **pulada e relatada**; `ast.parse` **antes** de gravar; conferidor de diff estrutural.
>
> **O pool `gm(key)`** sorteia o ÍNDICE e devolve `T("narracao.gm.<pool>.<i>")`. A ordem é o
> ponto: se o idioma fosse escolhido antes do sorteio, dois jogadores na mesma sala leriam
> **variantes diferentes do mesmo evento** — e isso seria invisível num teste de uma conexão
> só. O teste abre duas conexões em idiomas diferentes e exige a mesma variante. O `GM`
> continua no `server.py` como fonte do português; as 30 chaves moram no `narracao.js`.
>
> **O motor aprendeu a juntar listas:** um parâmetro pode ser uma LISTA, e o `t()` a junta
> com `lista.separador`/`lista.ultimo` (`" e "` × `" and "`), no servidor (`_param_texto`) e
> no cliente (`_valor` em `src/i18n.js`). Cada elemento pode ser ele próprio um `T`. Isso
> fechou a limitação do `nomes = " e ".join(...)` que a 4c havia registrado.
>
> **BUG PEGO NA REVISÃO, não por teste:** ao fazer `_equip_into_slot` devolver `T`, o site da
> 2ª arma virou `gm_say(log + " (2ª arma…)")` — e **`T` não tem `__add__`**, porque
> operadores são buscados no TIPO e não passam pelo `__getattr__` que faz o `T` se disfarçar
> de string. Equipar uma 2ª arma na mão esquerda quebraria com `TypeError`, e **as 17 suítes
> passaram verdes com o bug no lugar**: nenhuma exercitava aquele caminho. A ausência de
> `__add__` é uma **feature** — transformou perda silenciosa de tradução em erro alto. Hoje
> há teste exigindo que `T + str` estoure, e uma varredura contra o padrão voltar.
>
> **As formas irregulares** (13) foram à mão, por três motivos distintos: **ternário com
> string literal dentro** (`{'arma' if novo else 'desarma'}`) vira DUAS chaves escolhidas
> pelo mesmo booleano — a ordem das palavras muda entre idiomas; **`format_spec`**
> (`{fome:.1f}`) é pré-formatado; **concatenação com sobra** vira `T` aninhado (vazio quando
> ausente) ou lista. Duas se revelaram melhores: o `prefix` das armadilhas procedurais era
> `random.choice(GM["room_trap"])` — o pool —, e o `_ESMAGAR_PRESO` guardava o TEXTO na
> tabela, que passou a guardar a CHAVE.
>
> **Continua em português de propósito:** conteúdo autoral (masmorras, campanhas, falas de
> NPC, itens e monstros do editor) e as ~6 passagens de nome que a 4c documentou como fora
> das 8 famílias de catálogo. **Falta só a etapa 5** — a interface do cliente (~1.000).
> Spec/plano em `docs/superpowers/{specs,plans}/2026-08-13-idioma-etapa4b2-narracao-restante*`.
> Testes: `tools/test_narracao.py` (67), `tools/test_vocabulario_cliente.js` (45).

> **Idioma — fichas de monstro e maldições (2026-11-17):** habilidades especiais, ataques e fraquezas/resistências das fichas NATIVAS ficam em `src/lang/monstros.js` (gerado por `tools/gerar_textos_monstros.py`, ~509 textos; `--importar <json {pt: en}>` preenche o inglês). A chave é o **texto** português (`cat.texto.<slug>_<hash>`), não o id, porque a mesma habilidade muda de texto conforme o monstro (Ferrão CD 14 × 16) e quem recebe a ficha não sabe de que monstro ela veio. A troca só acontece com texto IDÊNTICO ao nativo, a mesma guarda do `nome_cat`: habilidade do autor sai como ele escreveu. Cliente: `aplicarCatalogo` (`src/i18n.js`) troca `name/nome/desc/descricao/description/label` pelo índice `_chaveTextoFicha`; a descrição por texto vence a por id (habilidade de monstro com id igual a magia, como `bola_fogo`, não pega mais a descrição da magia); nome de herói (`class_id`) nunca troca. Servidor: `TEXTOS_FICHA_PT` e `_param_texto` traduzem o nome cru de habilidade/ataque que entra como parâmetro de narração. O editor NÃO carrega `monstros.js` (o texto lá é editável e não pode ser salvo em inglês). **Monstro nativo novo ou habilidade nova: rode o gerador e traduza** (`tools/test_textos_monstros.py` cobra). **Maldições** no servidor usam as chaves `ui.maldicao.<id>` / `.ef` do cliente via `nome_maldicao`/`efeito_maldicao`; o quadro `curse_result` (efeito, gravidade, origem, progressiva) e o da Licantropia saem por `ui.maldicao.popup.*`/`ui.maldicao.lic.*`. Testes: `tools/test_textos_monstros.py` e `tools/test_maldicoes.py`.

> **Idioma — quadros (popups) do servidor (2026-11-17):** os textos montados direto no servidor para os quadros (`trap_result`, `curse_result`, `sleep/stun/poison/petrify/freezing/mental_control/acid_spit/magic_damage_failure/equipment_damage/death_result`, prompts de Sorte e da Guarda Reflexa) viraram `T("quadro.<slug>")`, ~200 chaves em `src/lang/quadros.js` (à mão). O placar `dividas.py` não os via porque não são `gm_say` nem `err`. **Ao criar quadro novo, mande `T(...)` em `nome`, `descricao` e cada item de `efeitos_extra`**; `tools/test_quadros_traducao.py` varre os argumentos dos helpers `_enviar_resultado_*`/`_enviar_trap_result` e falha com texto acentuado cru. `_enviar_trap_result` traduz sozinho o nome e a descrição do catálogo pela guarda de igualdade (`tipo_id` em `ARMADILHAS`). Comparações seguem valendo: `T == "Sono"` compara com o português. Estado de corrosão: o valor cru continua nos dados e `estado_corrosao_T` o traduz só para exibir. Nome que fica cru nos dados porque é comparado ou vai para a foto (`Moedas de Ouro`, `armadilha de dardos`, `Nuvem de Gás`...) entra em `EXTRAS` de `tools/gerar_textos_monstros.py`, que agora também coleta a biblioteca de habilidades do editor (`_base_ability_library`) e preenche o inglês pelo dicionário existente. Fora de propósito: diário técnico do save (`journal`), avisos da prévia do editor e descrições geradas pelo validador de monstro personalizado.

> **Idioma — fundação da interface (etapa 5.0 de 5):** prepara o terreno para traduzir as
> 7 telas do cliente; **nenhuma string é traduzida aqui**. O servidor já está 100%
> traduzido; restam **636 literais** no `game.js`.
>
> **A tradução do markup gerado virou responsabilidade do observador que já existia.** O
> cliente monta HTML por template string e o insere com `innerHTML` em **163 lugares**,
> contra 4 chamadas de `_i18nApply` — sem isso, cada tela traduzida dependeria de alguém
> lembrar de aplicar, e a dívida já aparecia nos 9 `_refreshX()` que o `_setLang`
> carregava. O plano mandava criar um `MutationObserver` novo; ao escrever o teste
> descobriu-se que **já havia um** observando `document.body` com `childList`+`subtree`,
> para injetar o ícone de habilidade (`game.js:153`). Estendido em vez de duplicado — um
> observador, duas tarefas —, e o teste **exige que continue havendo um só**. O nó só é
> tocado quando realmente traz `[data-i18n]`. **Medido:** 1.000 nós com marcador custam
> 8,1 ms contra 2,8 ms dos mesmos sem marcador, ou seja **5,3 ms**, com zero nós sem
> traduzir; o teto do spec era 300 ms.
>
> **O ícone de habilidade deixou de ser achado por TEXTO.** O `replaceAbilityEmoji` varria
> o texto renderizado procurando o nome em `ABILITY_NAME_TO_ID`, tabela chaveada em
> **português**: traduzir o nome faria os ícones sumirem, em silêncio, porque nenhum teste
> olha ícone. Agora o elemento `.skill-name` traz `data-ability-id`, emitido pelo render, e
> o scan por texto é retaguarda que some sozinha conforme cada sub-etapa migra os seus
> renders. **Cada sub-etapa da 5 tem de emitir o atributo nos renders que tocar** — provado
> em navegador que nome traduzido SEM o id fica sem ícone.
>
> **Convenção de chave da interface: `ui.<área>.<slug>`** (`ui.hud.encerrar_turno`),
> espelhando `narracao.<slug>` e `erro.<slug>`. As 38 chaves `ui.*` da etapa 1 já seguem.
>
> **`tools/test_interface.py` é o placar** das 7 sub-etapas: relata quantos literais em
> português restam por área e **cobra** as que já fecharam. Ao terminar uma sub-etapa, mova
> o nome da área para o conjunto `COBRADAS` no topo do arquivo — é isso que impede a área
> de regredir. Placar inicial: hud_acoes 153, mestre 135, cidade 97, ficha 86,
> selecao_heroi 58, render3d 50, modais 29, topo 28.
>
> **ARMADILHA DE VERIFICAÇÃO, irmã da que a 4b-i registrou:** ao provar mudança de
> CLIENTE, o navegador serve o `game.js` do **cache** e a prova sai falsa — a primeira
> medição do observador deu "não funciona" por isso. Recarregue com cache-buster
> (`?v=algo`) e cheque no próprio script que a versão nova está carregada, antes de
> concluir qualquer coisa. Spec/plano em
> `docs/superpowers/{specs,plans}/2026-08-14-idioma-etapa5*`.

> **Idioma — Lote 1 da etapa 5: os catálogos estáticos do cliente.** Traduz os **131
> textos que moram em ESTRUTURA DE DADOS** do `game.js` (não em template de render).
> Placar **707 → 562**. Dicionário novo `src/lang/interface.js` (à mão, como o
> `erros.js`/`narracao.js`), convenção `ui.<área>.<slug>`.
>
> **HÁ DOIS CAMINHOS DE TRADUÇÃO NO CLIENTE, e quem decide é o servidor.** Este é o
> fato central do lote, e o que mais custou a descobrir:
> **(1) `I18N.aplicarCatalogo(obj, soNome)`** — quando existe `cat.<família>.<id>` no
> dicionário do servidor. Ele **muta o objeto**, trocando `name`/`nome` e (com
> `soNome=false`) `desc`/`descricao`. Usado pelo `GRIMORIO_CLIENT`, `ARMADILHAS_LUCCAS`
> e `CATALOGO_ITENS`.
> **(2) `_rotulo(id, prefixo, padrao)`** (`game.js`) — resolve `ui.<prefixo>.<id>` no
> **ponto de render**. É o caminho para tudo que o (1) não alcança.
> Uma chave `ui.*` **sozinha nunca é encontrada**: `_chaveBase` só fixa a base quando
> existe uma `cat.*`. Por isso `_CSD`, `_ELEMENTAL_HABILIDADES_LEWIS` e os mapas de
> rótulo foram para o `_rotulo` — inclusive os que são `{id:{objeto}}`, forma que
> *parece* servir para o `aplicarCatalogo` e não serve.
>
> **A chave `ui.*` vence a `cat.*`** quando as duas existem (`aplicarCatalogo`). Os
> catálogos do cliente guardam um card HTML com alcance e efeito por rodada, contra uma
> frase curta no servidor; a etapa 3 evitava o choque com `soNome=true`, e a chave própria
> resolve sem perder informação. As **27 magias têm `cat.magia.<id>.desc`**, então virar
> `soNome=false` ANTES de escrever as chaves `ui.magia.*.desc` substituiria os 27 cards
> pela frase curta — a ordem é load-bearing.
>
> **`_CSD` (tela de seleção):** cada skill ganhou `id` (de `ABILITY_NAME_TO_ID`, que tem
> **24** entradas) e o objeto ficou só com o que não é texto. Isso consertou o ícone na
> raiz: `abilityIconHtml` resolve por `ability?.id` e só cai no `ABILITY_NAME_TO_ID[name]`
> como retaguarda — sem `id`, a arte dependia do nome em PORTUGUÊS e sumiria em inglês.
>
> **Texto sem leitor foi REMOVIDO, não mantido como fallback** (4 casos achados por grep:
> `HERO_DATA[*].class`, os 3 campos de `habilidadeClasse`, o `resumo` das 27 magias, o
> array `skills` do mago sombreado por `selectionSkills`). Português que ninguém lê não
> tem onde chamar `t()`, e o placar não o distingue de trabalho pendente. **Grepe os
> leitores antes de traduzir qualquer estrutura.**
>
> **O placar aprendeu a não contar o `pt` load-bearing** (`tools/test_interface.py`): o
> `aplicarCatalogo` traduz mutando, então a string em português TEM de continuar no
> arquivo — ela é a fonte. A regra é **dupla**: o literal precisa ser o `pt` de uma chave
> `cat.*`/`ui.*` **e** estar em `BLOCOS_NAO_PENDENTES` (`GRIMORIO_CLIENT`,
> `ARMADILHAS_LUCCAS`, `ABILITY_NAME_TO_ID`). Só o casamento de texto produziu ~13
> exclusões indevidas, medidas — `cat.item.cleanse.nome` ("Purificação") apagava a
> HABILIDADE de mesmo nome. A anti-regressão deste lote **não é o `FECHADAS`** (que guarda
> FUNÇÕES, e aqui o escopo foi por ESTRUTURA): é a seção `[5]`, que exige que as
> estruturas continuem sem texto. Testes: `tools/test_interface.py` (22),
> `tools/test_vocabulario_cliente.js` (55). Plano em
> `docs/superpowers/plans/2026-08-14-idioma-etapa5-lote1-catalogos.md`, com a revisão de
> meio-caminho e os quatro fatos medidos que a motivaram.

> **Idioma — Lote 2 da etapa 5: as funções grandes do `game.js`.** Traduz os **203
> literais das 11 maiores funções** — e, ao contrário do Lote 1 (estrutura de dados),
> este mexe em **templates de render**: `t('chave')` dentro do template, `t('chave',
> {param})` quando há interpolação, `data-i18n` só onde o elemento inteiro é um rótulo
> FIXO (o `_i18nApply` usa `textContent`, e um elemento cujo conteúdo vem de `_rotulo`
> seria sobrescrito). Placar **396 → 350**; ao todo a etapa 5 saiu de 707 para 350.
>
> **O placar passou a atribuir cada literal à função de TOPO** (`RE_FN` ancorada na
> coluna 0). Antes, uma arrow interna de uma linha — `const L = (txt) => …` dentro de um
> render — virava "dona" dos literais da função que a contém: `L`/`add`/`mkSelect`/
> `_wToggle` levavam 51 que não eram deles. Isso tornava o recorte por tamanho de função
> um artefato E deixava o conjunto `FECHADAS` sem sentido (marcar `L` não impede
> regressão nenhuma). Hoje `FECHADAS` tem 10 funções e é a anti-regressão do lote.
>
> **`tools/js_strings.py` ignora comentário HTML dentro de template.** Um template
> multilinha conta como UM literal, então um `<!-- FOME E SEDE -->` no meio mantinha a
> função inteira no placar mesmo com todos os rótulos traduzidos. O comentário é para o
> desenvolvedor e o jogador nunca o vê.
>
> **LOOKUP POR TEXTO EM PORTUGUÊS É O DEFEITO RECORRENTE DESTA ETAPA — já apareceu
> quatro vezes.** `ABILITY_NAME_TO_ID` (5.0), as skills do `_CSD` (Lote 1), o
> `trapImages` do popup de armadilha e o `includes('não encontrada')` da tela de conta.
> O modo de falha é sempre o mesmo: **a arte some ou o ramo não dispara, em silêncio**,
> sem erro no console e sem teste que olhe imagem. **Antes de traduzir uma função,
> procure mapas e condicionais chaveados por texto.** Os consertos seguem um padrão só —
> mandar um **id** e casar por ele: `data-ability-id` nos botões de habilidade, `tipo_id`
> no `trap_result` (`_enviar_trap_result`, 16 sítios de chamada; dois deles não tinham
> `arm` em escopo e usam o literal `'buraco_escondido'`). O caso da conta **ainda não foi
> consertado**: funciona só porque `server.py:1856` devolve string crua, fora do `T()` —
> migrá-la quebra o cliente. Está comentado nos dois lados.
>
> **Duas armadilhas de execução, as duas pagas:** `renderPurchasedItems` declara `const t
> = document.createElement('div')`, que **sombreia o `t()` global** (use `_rotulo` ali); e
> o servidor rodando **trava a escrita** de `server.py`/`game.js` (`OSError: Errno 22`) —
> pare o preview antes de gravar por script, e note que um `node --check` depois de um
> write que falhou valida o arquivo ANTIGO e dá falso verde. Testes:
> `tools/test_interface.py` (24, com a checagem cruzada dos ids de `trapImages` contra o
> `ARMADILHAS` do servidor), `tools/js_strings.py` (10). Plano em
> `docs/superpowers/plans/2026-08-15-idioma-etapa5-lote2-funcoes-grandes.md`.
> **Falta o Lote 3:** 350 no `game.js`, 69 no `gameState.js`, 9 no `inventoryModal.js`.

> **Idioma — ETAPA 5 CONCLUÍDA (Lote 3): a interface do cliente.** Os **427 literais
> restantes** traduzidos — 350 no `game.js`, 67 no `src/gameState.js`, 9 no
> `src/ui/inventoryModal.js`. Com isto **o jogo inteiro está em PT/EN**: servidor
> (etapas 1–4c) e cliente (etapa 5). O dicionário tem **~3.000 chaves**, das quais
> **1.259 em `src/lang/interface.js`**.
>
> **Sobra UM literal em português no `game.js`, de propósito:** o
> `includes('não encontrada')` de `handleTileClick`, que é **chave de lógica** sobre a
> resposta do servidor — `server.py:1856` devolve aquela recusa como string crua, fora
> do `T()`, e traduzi-la quebraria em silêncio o ramo que oferece criar conta. O
> conserto certo é um **código de erro no payload**, e é trabalho próprio. O placar
> passou de relatório a **cobrança** e crava exatamente esse conjunto: qualquer outro
> literal derruba a suíte.
>
> **A grande lição do lote — `t` no lugar errado quebra de dois jeitos, e nenhum teste
> pegava:**
> - **`t` SOMBREADO.** Cinco funções declaravam `const t = …` local (`type || pointId`,
>   `getElementById('item-tooltip')`, `state.tiles[y][x]`). Chamar `t('chave')` ali dá
>   `TypeError` em runtime. As locais foram **renomeadas** (`tipo`, `tip`, `tile`), e não
>   o contrário: `t` passa a significar só o tradutor.
> - **`t` no NÍVEL DE MÓDULO (TDZ).** Um `const` de módulo inicializado com `t(...)`
>   roda no CARREGAMENTO, antes de `const t = …` existir — `ReferenceError` que **aborta
>   o resto do `game.js`**. Aconteceu com o `GUERREIRO_LUZ_BONUS_CLIENT`: o placar ficou
>   zerado, `node --check` passou (é sintaxe válida) e o jogo simplesmente não carregava.
>   **Só o console do navegador acusou.** A seção `[6]` do `tools/test_interface.py`
>   agora varre isso (ancorada na coluna 0, como a `RE_FN`), e foi negativamente testada.
>   Mapa `{id:'texto'}` de módulo vira **função** (`_labelCirculo`, `_glLabel`,
>   `_cancaoLabel`, `_predioNome`, `_csNome`) — nunca um `const` com `t()` dentro.
>
> **O placar aprendeu três categorias que NÃO são dívida** (`_pendente(linha, txt)`,
> extraída para poder ser testada com entrada sintética):
> - **literal que contém `data-i18n`** — é markup cujo português é a FONTE que o
>   `_i18nApply` substitui, como o `GRIMORIO_CLIENT` é a fonte do `aplicarCatalogo`. São
>   3 no `game.js`, e um deles é o `document.body.innerHTML` **inteiro** (13 KB num
>   literal só). A garantia de que isso não esconde trabalho é a **seção `[7]`**, que
>   varre esses literais atrás de texto acentuado FORA de um elemento marcado — foi ela
>   que apontou os 6 nós + 6 `title` que faltavam marcar.
> - **argumento de `console.*`** — diagnóstico do desenvolvedor. A faixa é a **chamada
>   inteira**, achada por parênteses casados: a 1ª versão olhava só a linha de abertura
>   e deixava passar as continuações de um `console.warn` de 5 linhas.
> - **`LITERAIS_INTENCIONAIS`** — hoje uma entrada: o `<option>` do seletor de idioma,
>   que fica sempre na própria língua.
>
> **`data-i18n-html`** (novo): para o bloco que MISTURA markup com o texto — o
> `#hint-host` tem `<b>` e `<code>` no meio da frase, e o `data-i18n` normal usa
> `textContent` e apagaria as tags. Só para texto NOSSO, nunca para conteúdo do servidor
> ou do autor. Fecha a última sobra visível, que estava fora de escopo desde a etapa 1.
>
> **`gameState.js` traduz sem conhecer o I18N.** A regra do `CLAUDE.md` proíbe
> `window`/`document` ali, e o `t` global mora em `window.I18N`. A saída é a mesma que o
> módulo já usava para o filtro de mensagens: **`GS.setTranslator(fn)`**, preenchido pelo
> `game.js` no boot, mais um `_t(chave, pt, params)` interno que cai no **português
> recebido** se ninguém registrou, se a chave falta ou se o tradutor lança. Por isso o
> português CONTINUA no `gameState.js`: ali ele é fallback, não dívida.
>
> **`_tentaFamilias` passou a aceitar `ui.<família>.<id>` além de `cat.`** — e isso era
> o que faltava para a regra "a `ui.*` vence a `cat.*`" valer de verdade. **40 dos 73
> itens do `CATALOGO_ITENS` só existem no cliente** e nunca terão uma `cat.*`; sem essa
> mudança a base ficava nula e o objeto passava intacto — o sintoma exato que o Lote 1
> registrou como "chave `ui.*` sozinha nunca é encontrada". Com ela, e com as 26
> descrições de topo já cobertas por `ui.item.<id>.desc`, a chamada virou
> `aplicarCatalogo(GS.CATALOGO_ITENS, **false**)`. **A ORDEM é load-bearing**: virar o
> `soNome` ANTES de escrever as chaves faria a `cat.item.<id>.desc` do servidor (frase
> curta) substituir o texto mais rico do cliente.
>
> **Migrar por script exige que o texto venha do PLACAR, não de heurística.** A 1ª versão
> do migrador da cauda escolhia "o maior literal da linha" e, em 6 de 72 linhas, trocou um
> **ID ou uma cor CSS** por uma chamada de tradução (`'resistencia'`, `'passiva'`,
> `'var(--orange)'`, `'btn-tile-spacing-reset'`) — `node --check` passa e o estrago é
> silencioso. Refeito lendo `test_interface._literais_pendentes()`, que já sabe qual
> literal é texto de interface, e recusando linha com mais de um candidato.
>
> **Teste de REGRA não pode depender do conteúdo que a regra mede.** A checagem "texto
> não dicionarizado continua contando" cravava a frase `"Personagem já escolhido"` e ficou
> vermelha sozinha quando o lote a traduziu. Virou entrada **sintética**, cobrindo os três
> cruzamentos de dicionário × faixa. Na mesma linha, o `test_idioma_cliente.js` carregava
> **só o `strings.js`** e acusava como órfã toda chave `data-i18n` que morasse nos outros
> cinco arquivos de `src/lang/` — passou a carregar os seis, como o `index.html` faz.
>
> **UI MONTADA UMA VEZ não acompanha a troca de idioma — a lacuna que o Lote 3
> deixou passar.** O `_i18nApply` só alcança quem tem `data-i18n`, e um render que
> roda a cada `game_state` se conserta sozinho (o `set_lang` faz o servidor reenviar
> o estado). Quem NÃO se conserta é a UI com guarda de cache: `initCityImage` tem
> `if(_cityImg) return` e assa os rótulos dos hotspots no `innerHTML`; a seleção de
> herói (`initClassSelectFull`, `if(csf) return`) assa o nome do herói numa **textura
> de canvas** na placa do peão 3D. Quem entrava na cidade em português e trocava para
> inglês continuava vendo *Taverna/Ferraria/Mercado*. O `_setLang` já mantinha uma
> lista para "rótulos montados em JS" (`_refreshTurnTimerOption`,
> `_refreshBtnReconectar`); entraram nela **`_refreshCityHotspots`** (repinta rótulo,
> `title` e `aria-label`, pulando `data-city-nome-autoral` — nome do editor não se
> traduz) e **`_refreshClassSelectLang`** (derruba e remonta a cena, única forma de
> repintar a textura; preserva seleção, travas e retrato). **Regra: UI nova com guarda
> de "monta uma vez" precisa de uma linha no `_setLang`.**
>
> **Faixas de dificuldade:** `src/difficulty.js` é compartilhado com o editor e é **puro**
> (sem DOM, sem I18N — como o `gameState.js`), então ele segue entregando `label` em
> português; quem traduz é o `game.js`, por `ui.dificuldade.<key>` no render do minimapa
> de CR do mestre (`_faixaLabel`). Achado DEPOIS do fechamento, medindo os `src/*.js` que
> o placar não cobre: `Fácil`/`Equilibrada`/`Difícil`/`Mortal` apareciam na tela do
> mestre. **O placar mede o `game.js`; os outros módulos precisam de conferência à mão.**
>
> **Fora da etapa 5, de propósito:** o **editor** (`tools/*.js` — 423 literais de
> interface real, mais 813 de catálogo GERADO e 89 de teste), o **conteúdo autoral**
> (masmorras, campanhas, falas de NPC, itens e monstros do editor) e o nome de **jogador**.
> Testes: `tools/test_interface.py` (35), `tools/js_strings.py` (10),
> `tools/test_idioma_cliente.js` (32). Plano em
> `docs/superpowers/plans/2026-08-15-idioma-etapa5-lote3-cauda.md`.

> **Etapa 5 — dois furos achados DEPOIS do fechamento, os dois estruturais.** O placar
> cravava zero e o jogo ainda tinha português na tela. As causas não eram texto
> esquecido: eram o instrumento e o gerador olhando para o lugar errado.
>
> **1) O tokenizador pulava o conteúdo de `${...}`.** `js_strings.literais()` tratava a
> interpolação como "código, não texto" — correto para `${n}`, errado para
> `${cond ? `<b>Texto</b>` : ''}`. Funções como `renderMyPanel` devolvem TEMPLATE de
> dentro de uma IIFE no `${}`, e **31 textos do `game.js` nunca foram contados** — entre
> eles os banners do HUD (`SACIADO`, `EXAUSTÃO`, `EM CHAMAS`, `ÚLTIMO ESFORÇO`,
> `RÉQUIEM`, `REGENERAÇÃO DIVINA`), que o jogador em inglês via em português. O
> tokenizador passou a **RECURSAR**: o buraco segue marcado como `${}` no texto de fora
> e o que houver de string dentro vira literal por si. O placar saltou de 1 para 32 e
> voltou a 1 depois de traduzir.
>
> **2) O gerador de vocabulário não via as habilidades de herói.** Elas vivem em
> `CLASSES[x]["skills"]`, não num catálogo de topo, então nenhuma varredura as
> alcançava: **24 habilidades, 49 chaves, zero traduzidas**. O menu de habilidades e os
> botões do HUD mostravam "Veneno Rápido / Ação livre. Unta um veneno…" em inglês.
> `gerar_vocabulario.py` ganhou a família **`habilidade`** (helper `_skills_de_classe`),
> e o `src/i18n.js` a registrou em `FAMILIAS_POR_CAMPO.id` e em `TODAS_FAMILIAS`. Foi
> preciso ainda acrescentar **`description`** a `CAMPOS_DESC`: o servidor escreve a
> descrição da habilidade nesse campo, e sem ele o nome traduzia e a descrição não.
>
> **A lição comum:** *o placar mede o que o instrumento sabe olhar.* Zero no placar não
> é prova de tradução completa — é prova de que nada do que ele enxerga sobrou. As duas
> falhas só apareceram **rodando o jogo de verdade** (subir sala, escolher classe,
> entrar na masmorra e varrer o DOM em inglês), não em suíte nenhuma.

> **Etapa 5 — a rodada de bugs relatados pelo autor (o placar mentia de novo).**
> Quinze pontos de português na tela com o placar em zero. Três causas, todas de
> instrumento:
>
> **1) O check `[7]` só olhava texto ACENTUADO.** É a mesma armadilha que o Lote 2
> registrou ("o placar zerar não prova que a função está traduzida"), mas aplicada ao
> markup: `Iniciar Jogo`, `Encerrar Turno`, `Aventureiros`, `Fechar`, `SALA`, `Loja`,
> `Meu Personagem` — nenhum tem acento, e todos ficaram sem `data-i18n` no
> `document.body.innerHTML`. **34 marcadores** acrescentados. A varredura passou a ser
> independente de acento: dentro de markup, QUALQUER texto com letra sem `data-i18n`
> é dívida.
>
> **2) Os 42 rótulos de `dice_roll` do servidor nunca foram migrados.** Não são
> `gm_say` nem `err`, então a varredura da etapa 4b-ii não os via — e o dado 3D
> mostrava `Dano`/`Golpe Sagrado`/`⚔️ Ataque (Mão Principal)` em português. Agora são
> `T("dado.<slug>")`, resolvidos pelo `default=` do `json.dumps` como todo o resto.
> **Erro cometido e desfeito no caminho:** a 1ª migração trocou TODO `"label":` do
> `server.py`, inclusive no `CANCAO_ATRIBUTOS`, que é avaliado no CARREGAMENTO — o
> módulo parou de importar com `NameError: T`. É o TDZ do lado do Python. O conserto
> restringiu a troca ao contexto `dice_roll` (3 linhas acima) e o `label` do
> `CANCAO_ATRIBUTOS` saiu da estrutura: virou `ui.cancao.atributo.<id>`, resolvido na
> narração como **lista** de `T` — o motor já sabe juntar lista, e `", ".join` exigiria
> `str` de verdade, que o `T` não é.
>
> **3) `test_idioma` [10] acusava `ui.cancao.atributo.` como chave órfã** — é o PREFIXO
> de uma chave montada em runtime. Prefixo terminado em ponto nunca é chave real; o
> scanner passou a descartá-lo.
>
> **O que continua em português DE PROPÓSITO: conteúdo autoral.** Os itens que o autor
> relatou como "ainda em português" e que NÃO são bug: `Fazenda do Leste`
> (`city_map_points.json`), `Refugio dos Heróis`/`Area compartilhada`/`Quarto do herói`
> (`city_scenes.json`), `Vila dos Charcos` (`cidades_personalizadas.json`) e
> `esconderijo de Leonel` (`world_adventures.json`) — todos criados nos editores. A
> guarda por id preserva o texto do autor de propósito; traduzi-los exigiria um campo
> de nome por idioma no editor, que é feature, não correção.

> **Idioma — placar sem acento, fumaça do handler e placar único (2026-09-14).**
> (1) `tools/js_strings.py` deixou de contar só literal COM acento: `parece_portugues()`
> usa também um **vocabulário derivado do dicionário** (palavra em algum `pt` de
> `src/lang/*.js` e em nenhum `en`, com os `{parâmetros}` removidos), descartando
> identificador, seletor CSS e texto só dentro de tag. O placar saltou de 17 para 526 —
> `⚔ Atacar`, `Rodada`, `SUA VEZ`, `FALHOU`, `Continuar`… estavam em português no HUD em
> inglês com a etapa 5 "concluída". Traduzidos até sobrar o WIP do autor. O tokenizador
> também ganhou scanner recursivo de `${}` (string, template aninhado e regex dentro do
> buraco — `.replace(/'/g, …)` dessincronizava tudo). (2) **`tools/test_handler_smoke.py`**
> dirige o `server.handler` REAL com um WebSocket falso (async iterator; passos podem ser
> funções que leem `S.rooms`): ciclo do jogador em EN com queda e rejoin + mestre EN/herói
> PT simultâneos. É a única suíte que passa pelo laço de conexão — onde morava o bug do
> idioma no rejoin (`set_lang` grava `LANG_BY_PID` sob o pid da conexão nova; o rejoin
> troca `pid` pela identidade antiga; corrigido carregando a entrada nos dois ramos). Use
> `r._liberar_intro_masmorra(True)` em vez de dormir 3 s; leia posição DURANTE o roteiro
> (a queda põe o peão em `[-1,-1]`). (3) **`tools/dividas.py`** é o placar ÚNICO das
> dívidas de idioma — erros (inclusive f-string), `gm_say` cru, rótulos de `dice_roll`
> crus, chaves órfãs, interface do `game.js` por função e chaves sem `en` — para traduzir
> ao fechar cada feature; `--json` e `--strict` (sai 1 se houver dívida, p/ pre-commit).
> Ele revelou o que nenhuma suíte cobrava: 52 rótulos de dado e 20 erros em f-string.

> **Animação de combate híbrida (3D):** o atacante **arma, espera o d20 assentar e
> golpeia**; o alvo balança (acerto) ou esquiva (erro); **crítico e morte** ganham flash
> emissivo, empurrão maior, hit-stop, shake de câmera e partículas; o peão morto **tomba**
> antes de virar lápide. Núcleo: módulo puro `src/combatScene.js` (`window.CombatScene`,
> sem DOM/THREE, testável em node) com **uma cena por `attack_id`** — fases
> `FILA→ARMANDO→ESPERANDO_DADO→GOLPE→(HOLD)→RECUPERANDO→AGUARDANDO_HANDOFF/MORRENDO→FIM`
> — que devolve **poses por chave de entidade** (`poseFor(key, now)` → `{base,dx,dz,tilt,
> tiltDir,scaleY,flash,opacity,darken,dying}`) e comandos (`impact`/`end`). **Sem mudança
> de servidor:** `attack_feedback` (start/result) já traz tudo. Sincronia: o d20 3D chama
> `CombatScene.dieSettled` ao assentar e a cena mais antiga com `result` consome o primeiro
> dado; fallbacks `waitDieMs` (3,5 s), `instant` (colapsa), `result` sem `start` (só
> impacto), `expireMs` (6 s) — **timeouts NÃO passam pela `duration` injetada** (em
> `instant` ela devolve 0,001 ms e a cena expiraria no frame seguinte; foi um defeito do
> plano pego em revisão). **Hand-off:** `_detectHpChanges` entrega o dano
> (`CombatScene.pendingFor(key, now)` → `handoff`) à cena, que solta número/cue no golpe;
> hand-offs **acumulam** (`impact.feedbacks[]`) — a morte do herói chega por
> `_capturarDerrotasERessurreicoes` e o número pelo diff de HP, no mesmo golpe; uma cena já
> golpeada recebe o hand-off tardio como comando `tardio:true` (sem repetir partículas). Sem
> cena (magia, armadilha, veneno) o caminho comum mostra o dano pela variação de HP. Os
> números ficam acima e centralizados no footprint: em 3D usam o topo real da miniatura,
> em 2D o centro e tamanho do footprint.
> **Aplicação** em `_aplicarPoseCena` (fim do laço por peão de `startLoop3D`): a base é
> **`pose.base`** (posição autoritativa que veio no `attack_feedback`), gravada em
> `userData.gridX/gridY` na trava da pose — `gridX` sozinho fica DESATUALIZADO quando um
> monstro anda (`entity_step`) e ataca sem `game_state` no meio; inclinação por
> `rotateOnWorldAxis` (Euler XYZ + facing misturaria eixos); materiais **clonados por peão**
> no primeiro flash (`_sceneMats`; o GLB é marcado `isGroundDecal` E `isGLB` — o filtro é
> `isGroundDecal && !isGLB`, senão o flash nunca alcança a miniatura; contorno recebe só
> opacidade). **Shake**: subtrai o offset antes de `controls.update()` e soma depois (senão o
> OrbitControls absorve). **Morte** reusa `_mortesVisuaisPendentes` (`_agendarFimMorteVisual`
> espera `isDying`; o comando `end` chama `rec.concluir()` **sincronamente** antes da
> travessia do mesmo frame, senão o morto reaparece em pé por alguns quadros; herói é
> reinjetado `alive:true` em `_estadoComMortosVisuais`; cadáver `visible=false` até o fim).
> Vale para **monstro e herói**; servo animado e prisioneiro ficam **fora** (não há registro
> de morte pendente para eles — o peão some no próximo `game_state`; a cena expira sozinha).
> **Ressalva:** `rec.concluir()` é síncrono EXCETO enquanto uma miniatura anda
> (`renderMap3D` retorna cedo com `estadoMovimento.emMovimento`) — por isso o ramo `end`
> esconde a fig do morto (`visible=false`) ANTES de concluir; o reconcile a descarta depois.
> **Spoiler do resultado:** com cena, o banner legado (`_attackFeedbacks`) e o cue de
> crítico/erro NÃO saem no `result` (que chega 1–3 s antes do golpe): `_receiveAttackFeedback`
> põe `resultAt=Infinity` + `cueAdiado`, e o comando `impact` (não-tardio) revela e toca;
> `end` (cena expirada) e o tick do banner (cena sumida por `reset()`) destravam por segurança.
> Um d20 descartado no ar por `_clearDiceVisuals` (novo burst) chama `dieSettled` antes de
> sumir, senão a cena esperaria o `waitDieMs`. Uma cena cujo `result` já é ERRO nunca é
> candidata a hand-off (`cenaParaHandoff`) — senão absorveria o número do acerto seguinte.
> `dispose3D` faz `CombatScene.reset()`. Números em `VC.feedback.combat.scene`. Provado no
> navegador (2026-09-11): número do acerto saiu no golpe (2,36 s), 100 ms após o dado
> assentar; morte tombou e desvaneceu antes da lápide. Teste: `tools/test_combat_scene.js`
> (204 checks: módulo + checagens estáticas de fiação). Spec/plano em
> `docs/superpowers/{specs,plans}/2026-09-10-animacao-combate-hibrida*`.

> **Sacudida Jurássica do Tiranossauro Rex (passiva) + RD 4 só contra armas comuns:**
> a ficha do T-Rex (`server.py`, bloco dos tiranossaurídeos) trocou a **ação**
> `sacudida_brutal` (recarga 5) pela **passiva** `sacudida_jurassica` (`bite_damage`/
> `extra_damage`/`wall_damage`/`throw_distance`), e a RD virou `common_weapon_only`
> como nos outros dois tiranos. Dispara em `_tirano_inicio_turno` — chamado no prólogo
> `_upkeep_inicio_turno_monstro`, comum à IA e à janela Manual do mestre — para cada
> presa adjacente: `_tirano_sacudida_jurassica` narra, rola `mordida+2d6` (físico, sem
> save, passa pela RD da vítima), solta, arremessa `throw_distance` casas na direção
> "para longe" (`_direcao_para_longe`, medida da casa do footprint 2×2 mais próxima, não
> da âncora) e, se o voo parou num **obstáculo sólido**, soma `wall_damage`. **Com a
> passiva na ficha, as Mandíbulas NÃO aplicam o `automatic_damage`** (a mordida já vem
> embutida; a regra é do código, porque o validador do editor preenche o campo com
> default). O T-Rex age normalmente depois. Tirano da Mata/Ancestral seguem com
> `sacudida_brutal`+dano automático, byte-idênticos (`_tirano_bite_expr` foi extraído
> para os dois usarem). **`_empurrar` mudou para todo mundo:** a checagem `tiles == WALL`
> virou `_blocks_tile` (parede, porta fechada, decoração sólida) e a borda do mapa
> passou a marcar `parede=True` — antes qualquer empurrão atravessava porta fechada e
> decoração. Criatura no caminho continua interrompendo sem contar como parede. Editor:
> ramo `sacudida_jurassica` no validador (2 sites) e no `editor_monster_editor.js`
> (reusa os inputs `.me-tirano-shake-*`). Chaves `narracao.sacudida_jurassica` e
> `narracao.sacudida_jurassica_colisao`. Spec em
> `docs/superpowers/specs/2026-09-13-sacudida-jurassica-tiranossauro-design.md`. Teste:
> `tools/test_tirano.py` (seções [2b]–[2g]).

> **Projéteis no 3D (frente B):** flecha/virote/lança (malha procedural orientada pela
> trajetória) e itens arremessados (PNG do item girando; emoji em canvas como fallback)
> **voam do atacante ao alvo quando o d20 assenta** e o impacto acontece **na chegada**.
> **Servidor:** `_projetil_de(defn, monstro=False)` (module-level, ao lado de `RANGED_AMMO`)
> deriva `{"kind": arrow|bolt|spear}` — herói pela arma (`_PROJETIL_POR_ARMA`, `ammo` do
> editor **ou** a família de `RANGED_AMMO`, porque a cópia de combate `p["weapon"]` não
> carrega `ammo`; arma de haste com `range` como chicote/alabarda NÃO tem projétil),
> monstro/servo por `projectile` explícito no ataque ou `range≥2` + `perfurante` (kobold
> besteiro declara `bolt`; a lança do kobold, `spear`). Vai como campo opcional
> `projectile` no `attack_feedback start` (`_emitir_feedback_ataque` descarta `None`).
> **`handle_throw_item` passou a emitir `attack_feedback`**: `ataque_alvo` = start antes do
> d20 + result (`kind:"item"` + `item_id`/`item_emoji`/`item_elemento`); `area` = alvo
> sintético `{id:None, pos:[cx,cy]}` (`target_name` vazio) com `area`/`area_raio`/`sem_dado`
> e result imediato. Lacunas aceitas: `_monster_throw_item` (mestre/IA arremessando item)
> não emite feedback; `handle_arremesso_lanca` do herói é **código morto** (sem despacho);
> o save de criatura do editor descarta `categoria`/`projectile` da ficha.
> **Cena (`src/combatScene.js`):** `projectile` normalizado na cena (`enabled:false` no cfg
> ignora o campo), `melee=false`, `travelMs = clamp(dist×msPerTile[kind])` com cadeia de
> fallback por kind (override parcial de `msPerTile` não dá NaN) e passando pela `duration`
> (é animação, não timeout); `entrarGolpe` emite o comando **`launch`**
> `{kind,item_id,item_emoji,item_elemento,from,to,dir,travelMs,flightMs,hit,fumble,crit,area,area_raio}`
> e o `GOLPE` dura `travelMs` → impacto na chegada; erro estende `to` 1 casa além na
> **velocidade efetiva** (`flightMs = travelMs×(dist+1)/dist`; impacto/esquiva na passagem
> pelo alvo); fumble encurta `to` a meio caminho e o alvo **não** esquiva; `sem_dado` pula
> `ESPERANDO_DADO` e `dieSettled` ignora a cena (senão roubaria o d20 de um save); cena de
> área não tem `targetKey` (`cenaParaHandoff` a ignora) e fecha sozinha após recuperar.
> `impact` carrega `projectile`/`area`/`area_raio`. Sem `projectile` → byte-idêntico.
> **`areaImpactAt(pos, now)`** (irmã pura de `pendingFor`): instante estimado da chegada
> de um arremesso de ÁREA que cobre `pos` — o `game_state` com o dano chega **na mesma
> rajada** do `start`, antes de qualquer `tick`, então a estimativa pré-lançamento é
> `(phaseAt se ARMANDO, senão now) + windup + travelMs` (≤1 quadro de erro; cena enfileirada atrás de outra do mesmo
> atacante subestima — aceito, igual ao portão da bola de fogo). **Render (`game.js`):**
> `_projeteis` + `_projetilLancar/_projetilUpdate3D/_projetilQuebrar/_projetilDispose3D/`
> `_projetilTickTodos/_projetilLimparTodos` (família `_bolaFogo*`; parábola `from→to`,
> `lookAt` na tangente; PNG via `TextureLoader` trocando o mapa do sprite de emoji quando
> chega — esse material NÃO é clonado, o callback escreve nele; malhas clonam materiais uma
> vez no pouso, marcados `_projOwned`; seta errada crava com guinada `atan2(dx,dz)` +
> `rotateX(+0.19π)` — sinal positivo leva a ponta (+Z local) ao chão, validado; item errado
> cai a `y=0.15`; item acertado quebra com burst na cor do elemento
> `_PROJETIL_COR_ELEMENTO` + anel expansivo de 400 ms na área); tick em `_tickCombatScene`;
> limpeza em `dispose3D`/`init3D`. Números de área esperam a chegada por
> `_projetilFeedbackStartAt` (o mais tardio entre a lista de render e
> `CombatScene.areaImpactAt`; o diff de HP usa o mais tardio dele e de
> `_bolaFogoFeedbackStartAt`). Config em `VC.feedback.combat.scene.projectile`. Provado no
> navegador (2026-09-13): flecha do herói lançou ao assentar o d20 e a morte do goblin saiu
> em `impactAt`; flecha do arqueiro errou, cravou 1 casa além e sumiu após `stickMs`;
> frasco errado caiu 1 casa além; bomba: anel + números com `startAt` ≈ chegada
> (550/671 ms vs impacto 591); `instant` sem voo e sem erro no console. **Armadilha da
> prova:** com a janela do app oculta, `requestAnimationFrame` não dispara e a cena fica
> parada em `FILA` — polyfill de rAF por `setTimeout` + `startLoop3D()` e captura por
> `renderer.render()` + `toDataURL()` em vez de screenshot. Testes: `tools/test_projeteis.py`
> (servidor, 40 checks), `tools/test_combat_scene.js` (`[35]`–`[41]` + `[33]`, 264 checks).
> Spec/plano em `docs/superpowers/{specs,plans}/2026-09-12-projeteis-3d*`.

> **Sistema de MP removido (2026-09-15):** o fluxo genérico `skill` → `handle_skill` → `_apply_skill` (18 habilidades das 6 classes genéricas originais, custo em `mp`) era código morto — toda classe tinha `mp: 0`, nada o incrementava e o HUD nunca chegava ao ramo 💙. Saíram: a mensagem `skill`, `handle_skill`/`_apply_skill`, as 3 magias de MP da ficha do Pedro (`fireball`/`ice_lance`/`magic_shield`), os campos `mp`/`max_mp` do jogador (e da whitelist `_DURABLE_FIELDS` do savegame — save antigo com `mp` é ignorado), o estado que só elas alimentavam (`self.taunted`, `self.immune`, `self.smoke`, `self.temp_def_turnos` — `self.blessed` e `self.temp_def` FICAM, têm outros escritores), o ramo `skill` da mesa livre do editor, e no cliente `GS.activateSkill`/`notifySkill`, `beginSkill`, `_aimStartPendingSkill`/`_aimHoverPendingSkill` e os ramos `enemy`/`ally` de `pendingSkill` em `resolveTileClick` (o `pendingSkill` segue vivo só para o desarme de armadilha). 56 chaves de idioma órfãs apagadas (`dividas.py` limpo). Efeito colateral no instrumento: o placar de `test_interface.py` passou a reconhecer o 3º argumento de `_rotulo(id, prefixo, padrao)` como fallback (não dívida) — a sigla `DES` só era "inglês" porque a narração removida da Chuva de Flechas a continha.

> **Handlers órfãos e fallback de turno removidos (2026-09-15):** saíram os 3 handlers de *scaffolding* nunca despachados (`handle_ataque_adaga_secundaria`, `handle_arremesso_adaga_secundaria`, `handle_arremesso_lanca` + helpers) — usavam `stats_mod`/`gear['arma']`/`_get_personagem`, nada disso existe; o arremesso real é `throw`. E saiu o bloco `# Advance turn` de `handle_end_turn` (turno por `player_order`/ `turn_index`, anterior à iniciativa): `initiative_active` liga em `enter_dungeon` e nunca desliga, então o bloco era inalcançável no jogo real. **Bug real achado ao remover:** a conversão do Fosso (`fosso_pular_proximo_turno` → `fosso_turno_perdido`, que faz o herói perder a rodada e depois REAPARECER) só existia dentro desse bloco morto — no jogo real, quem caía num fosso ficava `fosso_oculto` (invisível e intocável) para sempre. Portada para `_start_initiative_player_turn`, ao lado do `perde_turno`. `test_fosso` e `test_senhor_das_aguas` passaram a montar a fila de iniciativa (`initiative_active=True`) em vez de depender do fallback. `turn_index` continua existindo (lido pelo Ataque Coordenado e pelo fallback de `current_pid`), mas já não era incrementado por ninguém. **Regra que se repete** (ver também "Manual pula a gm_phase"): ao implementar efeito de início de turno, o lugar é `_start_initiative_player_turn` (herói) / `_upkeep_inicio_turno_monstro` (monstro) — não `handle_end_turn`.

> **Miniaturas procedurais de herói removidas (2026-09-15):** as 14 funções `_miniWarrior/_miniMage/_miniRogue/_miniCleric/_miniVictor/_miniPaladin/_miniBard/_miniGenericHero` (peão 3D da masmorra) e `_cWarrior/_cMage/_cRogue/_cCleric/_cBard/_cPaladin` (vitrine da seleção), mais as 6 fábricas de material `_cClth/_cGold/_cLth/_cWood/_cSkin/_cGlow` que só elas usavam — ~2.680 linhas de `game.js` sem nenhuma referência. O herói na masmorra é GLB (`_GLB_ENABLED_CLASSES`) ou billboard PNG (`_makeCharacterPawn`); a seleção usa `_cHeroPNG`. As `_miniGoblin/_miniSkeleton/…` de **monstro** continuam vivas como último fallback (GLB → PNG → procedural) dos 6 legados.

> **Órfãs do cliente removidas (2026-09-15):** 21 funções do `game.js` sem nenhuma referência + os helpers que só elas usavam (~890 linhas) — resquícios do **modelo client-side de loja** (`renderPurchasedItems`, `renderFichaPedro`, `renderBotoesAcaoBonus`, `onClicarTaverna/Ferreiro/Mercado`, `usarItemComprado`/`equiparComprado`/`desequiparComprado`, `GS.aplicarConsumivel`/`equiparItemComprado`/`desequiparItemComprado`/`podeEquipar`), os **ícones 2D em canvas** (`drawWeapon`/`drawArmor`/`drawLegs` + 16 `_w*`/`_a*`; o sprite 2D procedural `drawWarrior…` FICA como fallback da `frente.png`), cópias antigas de coisas vivas (`_escolherDirecaoInstrumentoLegacy` → mira no tabuleiro; `_rogueDesarmarBtn` → ramo de `_rogueSkillBtn`; `_animationDuration` → `_animationProgressDuration`; `_getDiceArea`; `_getStoneTopTex`; `_tempestadeTargetMesh`; `_addLinha`; `_monConjurador`; `isMobile`; `aplicarTooltipAoItem`/`mostrarTooltip`; `_protecaoEnergiaHash`) e o **botão oculto "Entrar na Masmorra"** (`triggerDungeonEntrance`, `#city-dungeon-bar`, CSS) — a entrada é pelo ponto de masmorra (`abrirEntradaMasmorra`); no `_cityClick` da cidade 3D (`CITY_MODE` fixo em `'image'`) o id `dungeon` passa a cair no `_cityHotspotClick`. 45 chaves `ui.*` órfãs apagadas. **Ficaram por decisão do autor** (features prontas, nunca ligadas): `_abrirEscolhaLootOuAtaque` (escolha "pegar item ou atacar" com monstro sobre item) e `playHeroHurt`/`playCreatureHit` (sons de dano distintos).

> **Ira da Rocha Ardente — 7 correções de mecânica/animação (2026-09-17):** **(1)** a
> validação da mira (centro/alcance/parede/piso) saiu do executor para um
> **`_ira_rocha_preflight`** chamado em `handle_magia` ANTES de cobrar slot/🍖💧/ação
> (espelha `_tempestade_preflight`; antes um clique atrás de uma parede gastava o slot de
> 4º círculo sem efeito) e o cliente ganhou `MAGIAS_AREA_EXIGEM_LOS` em `_specAlvoMagia`
> — só as 7 magias de área cujo executor exige LOS ao centro (Silêncio/Clarividência ficam
> de fora). **(2)** a área das Chamas Vivas é `lado + 2` (anel completo); `lado + 1` caía na
> âncora assimétrica do quadrado par e a casa extra ficava só de um lado, mudando de lado
> com o nível. **(3)** `_iraRochaUpdate3D` usava `bright`, declarado só em `_iraRochaBuild3D`
> → `ReferenceError` no exato instante do impacto em 3D (onda nunca aparecia, véus ficavam,
> e `_iraRochaRaf` guardava um id morto, então NENHUMA Ira seguinte animava na sessão).
> Paleta em `IRA_ROCHA_CORES`; `_tickIraRocha` isola o erro por animação e renova o raf num
> `finally`. **(4)** `dmg_mult` (Empoderar Magia ×1,5) agora chega à Ira e fica gravado na
> zona (`dano_lava`/`dano_mult`); `_aplicar_lava_se_pisar` consulta `_dano_lava_em(tiles)`
> — lava do mapa segue 2d6. **(5)** `_aplicar_fogueira_se_pisar` é footprint-aware (chama sob
> a casa de trás de um monstro 2×2 queima; conta 1× por criatura, vale o dado mais forte).
> **(6)** servo animado, prisioneiro e licantropo passaram a chamar a fogueira ao pisar (5
> caminhos de movimento só aplicavam lava). **(7)** portão `_iraRochaFeedbackStartAt` em
> `_detectHpChanges` (números de dano esperam a onda chegar à casa, como a Bola de Fogo) e
> crosta `IRA_ROCHA_CROSTA_OPACIDADE=0.92` com `depthTest:true` (a lava autoritativa chega no
> `game_state` junto do `start`; com 0.22 estava 78% visível desde o 1º quadro). Menores: a
> colocação das chamas revalida contra as decorações de agora; a narração cita rodadas
> RESTANTES. Testes: `tools/test_ira_rocha_ardente.py` (51, seções [6]–[11]) e
> `tools/test_ira_rocha_cliente.js` (19, node — extrai as funções do `game.js` e roda com
> stubs de THREE). **Atenção ao editar:** `game.js`, `server.py` e `CLAUDE.md` estão em
> **CRLF** — script Python com `replace("...\n...")` não casa; use a ferramenta de edição.

> **Tempestade de Ciclones — 6 correções (2026-09-17):** **(1+2)** o prólogo do monstro
> (`_upkeep_inicio_turno_monstro`) consome `turbilhao_perde_movimento` com **`pop`** — com
> `get`, o `return False` da perda de ação pulava os `pop` tardios de `gm_phase` e o monstro
> que falhava o Reflexos perdia o movimento em DOIS turnos; e o caminho legado da IA (fichas
> sem `ai_type`: skeleton/orc/dark_mage/dragon/pombo/rato/gato/ovelha) não tinha `pop`
> nenhum — um esqueleto atingido uma vez ficava imóvel para sempre. **(3)** o BFS de alcance
> do cliente cobra o vento: `terrainMoveCost` (`src/gameState.js`) soma
> `_custoVentoTempestade` (2 por casa de tempestade confirmada, também para voadores — a
> prévia com `ciclones_pendentes` não conta), espelhando `_water_step_cost`; antes as casas
> azuis mostravam o dobro do alcance e o caminho parava no meio com erro do servidor.
> **(6)** `handle_comandar_animados`, `_animado_ataca_jogador` e `_turno_licantropo` chamam
> `_tempestade_verificar_entrada` ao pisar (só os caminhos manuais chamavam). **(4+5,
> só no cliente e dependentes do WIP da reconciliação de ciclones):** a prévia pendente
> entra em `ativos` no `_tempestadeSyncFromState` (a anim do `start` era morta pelo
> `game_state` que chega junto dele) e `_tempestadeUpdate3D` refaz o grupo quando
> `cycloneMeshes` não bate com `anim.ciclones` (as malhas nasciam com 0 ciclones e o
> resolve nunca as criava — tempestade sem tornado em 3D); `_tempestadeBuild3D` zera as
> 8 listas, não 4 (rebuild acumulava malhas do grupo descartado). Testes:
> `tools/test_tempestade_correcoes.py` (15) e `tools/test_tempestade_cliente.js` (12; as
> seções [1]/[2] se pulam num checkout sem a reconciliação).

> **Prisão de Chamas — 4 correções (2026-09-17):** **(1)** `_prisao_chamas_preflight`
> (lado ∈ {2,3,4}, centro, alcance, LOS, chão) chamado em `handle_magia` ANTES de cobrar
> slot/🍖💧/ação — e antes de consumir as técnicas armadas: uma mira inválida desarmava o
> Empoderar de graça. **(2)** `dano_mult` gravado na zona e lido ao pisar e no início do
> turno (Empoderar ×1,5 / Fortalecer ×1,25 valiam só no impacto), igual à lava da Ira.
> **(3)** portão único `_zonaFogoLiberada(z)` (despacha por tipo: Bola de Fogo →
> `_bolaFogoZonaLiberada`, Prisão → `_prisaoChamasZonaLiberada`) nos 3 pontos de render
> das zonas de fogo — a parede persistente (`spellLivingFlameFx`/overlay 2D) acendia com o
> projétil ainda no ar, porque o portão antigo só olhava as anims da Bola de Fogo; o tick
> da Prisão faz `renderMap3D` no impacto para reavaliar o portão (como o da Bola de Fogo).
> Portão de feedback `_prisaoChamasFeedbackStartAt` (chama e calor a ≤1 casa) em
> `_detectHpChanges`. **(4)** o `motivo` do rótulo do dado era texto cru em português
> dentro de um `T()` (em EN saía "Prison of Flames — calor no início do turno") — virou
> 5 chaves `dado.prisao_de_chamas.<motivo>` resolvidas por `T` aninhado. Regra que fica:
> **parâmetro de `T()` que é frase também tem de ser `T`** — o `dividas.py` não vê
> literal passado como parâmetro. Testes: `tools/test_prisao_chamas.py` (14→30, seções
> [2]–[4]) e `tools/test_prisao_chamas_cliente.js` (12).

> **Senhor das Águas — 3 correções (2026-09-17):** **(1)** quem estava preso num
> redemoinho continuava preso depois que a água sumia — expirada ou cancelada por Ira/
> Chamado — e, no profundo, **afogava em chão seco** (1d6 + −1🍖/💧 por turno, sem movimento
> nem ação, até passar Reflexos 18). Raiz: `_testar_rodamoinho_inicio_turno` e
> `_testar_rodamoinho_profundo_inicio_turno` não conferiam se a criatura ainda está sobre
> uma casa de redemoinho; agora liberam quando `_rodamoinho(_profundo)_tiles_of` é vazio
> (cobre também arrasto/teleporte). Varredura `_liberar_presos_sem_rodamoinho` em
> `_expirar_terrenos_inverno` e `_cancelar_magias_terreno_exclusivas` para o estado não
> ficar "preso" até o turno da vítima. **(2)** `_senhor_das_aguas_preflight` em `handle_magia`
> (só o `terreno` era pré-validado; alcance/parede/chão cobravam o slot de 3º círculo).
> **(3)** véu `TERRENO_MAGIA_VEU_OPACIDADE`/`_COR` por casa na animação compartilhada com o
> Chamado do Inverno (3D com `depthTest`, 2D em `source-over` dentro do `lighter`), que
> desvanece com o `reveal` da frente — a água/gelo chegava no `game_state` junto do `start`.
> Só no cast; a marcação de redemoinhos não tem véu. **As 4 magias de terreno/área do
> clérigo e do mago agora seguem o mesmo molde:** preflight em `handle_magia` antes de
> cobrar; multiplicador de dano gravado na zona; véu/portão visual até a chegada. Testes:
> `tools/test_senhor_das_aguas.py` (30→51, seções [R1]–[R3]) e
> `tools/test_senhor_aguas_cliente.js` (36→43, seção [V]).

> **Chamado do Inverno — 3 correções (2026-09-17):** **(1)** `_chamado_inverno_preflight`
> em `handle_magia` (terreno, custo do permanente, alcance, parede, chão) antes de cobrar —
> o pré-check antigo só via terreno e o +20/+20; alcance/parede/chão cobravam o slot de 2º
> círculo. Com isto **as cinco magias de terreno/área** (Ira, Tempestade, Prisão, Senhor,
> Chamado) seguem o mesmo molde. **(2)** `handle_mover_prisioneiro` chama
> `_aplicar_piso_congelado_se_pisar` (era o único caminho de movimento sem o gelo; o hook já
> roda os dois de redemoinho por dentro, que estavam ali soltos). **(3)** o BFS de alcance do
> cliente e o `findPath` (`src/gameState.js`) modelam a neve: entrar na Planície Nevada
> divide pela metade o movimento RESTANTE (espelho de `_apply_snow_entry_penalty`), então cada
> nó carrega um **teto efetivo** por caminho e o "melhor por casa" passou a ser medido em
> movimento restante, não em custo gasto (um caminho que pisou a neve mais tarde tem mais
> sobra); quem começa o turno na neve (ou já tem `_snow_movement_reduced`) não divide de
> novo, porque o `moves_left` do servidor já veio reduzido. Medido: com 6 de movimento o
> servidor anda 3 casas de neve; o cliente mostrava 6 e o caminho parava no meio com erro —
> mesma classe do vento da Tempestade. Vale para neve autoral também. Testes:
> `tools/test_chamado_inverno.py` (17) e `tools/test_chamado_inverno_cliente.js` (9, extrai
> `bfsReachable`/`findPath` reais com stubs de `_walkable`).

> **Cajado Arcano nas 5 magias de terreno (2026-09-17):** o `staff` promete "+1 quadrado em
> cada dimensão" a toda magia de área, mas Ira da Rocha Ardente, Tempestade de Ciclones,
> Definhar, Senhor das Águas e Prisão de Chamas o ignoravam no servidor — e a prévia verde do
> cliente, com o cajado equipado, usava `_cajadoArcanoAreaLado` (`area_lado + 1`, cego ao
> nível) em vez do lado por nível: a lava da Ira crescia e a prévia ficava em 4x4. Agora há
> **dois helpers** no servidor: `_cajado_arcano_area_lado` (devolve o lado inteiro — Manto,
> Clarividência, Silêncio, Chamado do Inverno e as magias de `area_raio`) e
> `_cajado_arcano_area_bonus` (0/1 **aditivo** ao lado por nível/escolha — os 5 preflights de
> terreno; na Prisão soma DEPOIS de validar o 2/3/4 escolhido, que é o que o cliente envia via
> `_prisaoChamasLadoEscolhido`, nunca `mode.areaLado`). Cliente: `_areaLadoMiraMagia` (puro,
> extraído de `_iniciarModoMagia`) + `MAGIAS_AREA_CAJADO_ADITIVO` + `_cajadoArcanoAreaBonus`
> (espelho só pelo `tipo`, porque a Prisão não tem `area_lado` no catálogo). Magia de área
> nova: somar o bônus no preflight E na prévia. Testes: `tools/test_ira_rocha_ardente.py`
> [12] e `tools/test_ira_rocha_cliente.js` [6].

> **Ataque Giratório da Guilda (2026-09-21):** nova técnica universal de recarga de 6
> rodadas, custo extra de 4🍖/4💧 e preço intermediário 220 (entre os tiers de 5 e 8
> rodadas). Consome a ação principal, faz um único d20 compartilhado pelos alvos e rola
> o dano separadamente por inimigo nos quatro quadrados ortogonais adjacentes, incluindo
> footprints grandes uma única vez. Permite desarmado e armas arremessáveis sem arremessá-las;
> rejeita arcos/bestas e outros projéteis. Executor autoritativo em `server.py`, catálogo e
> traduções gerados, com regressão em `tools/test_ataque_giratorio.py`.

> **Redemoinho da Morte (2026-09-21):** técnica exclusiva do Guerreiro, exige a especialização
> `guerreiro_furia_3` (Fúria Berserker II) e a técnica `tecnica_ataque_giratorio`. Na árvore,
> segue o ramo da Fúria e mostra Ataque Giratório como requisito externo com estado comprado.
> O menu permite escolher 1 giro (4🍖/4💧, recarga 6), 2 giros (8🍖/8💧, recarga 8) ou
> 3 giros (14🍖/14💧, recarga 10). A sequência consome uma única
> ação e reavalia os inimigos adjacentes a cada giro. Preço: 350🪙, igual ao tier de 10
> rodadas. Novas compras validam os requisitos entre listas de especializações e técnicas.
> Saves antigos que já têm Redemoinho não perdem a compra; a opção de 3 giros continua
> validando Fúria Berserker II no servidor. Cliente envia a quantidade em `usar_tecnica.ataques`.

> **Animação do giro (2026-09-21):** `attack_feedback` de Ataque Giratório/Redemoinho
> carrega `spin_id`, `spin_index`, `spin_count` e `ability_id`; o cliente agrupa os alvos
> pelo `spin_id` para girar o peão uma única vez por varredura. O 3D aplica 360° ao peão
> após a pose do `CombatScene`, com anel e quatro rastros radiais; o 2D gira o sprite e
> desenha cortes/anel equivalentes. Redemoinho da Morte usa aura vermelho-sangue distinta.

> **Golpe Sagrado — corte de luz no ataque 3D:** o `attack_feedback start` de um ataque
> corpo a corpo carrega `holy_strike` quando o buff está ativo. O corte inicia ao entrar
> na fase `GOLPE` da `CombatScene`, junto do avanço do peão; `impact` é fallback. O acerto mostra glifo no alvo, enquanto o erro só mostra o
> arco. O nível vai no feedback visual: nível 2 aumenta faixa/brilho em 20%, nível 3 em
> 40%, nos renderizadores 2D/3D. Após acerto no nível 3, o prenúncio visual do Raio Divino
> começa 84 ms após o início do arco e o feixe chega ao alvo em 210 ms (metade do arco),
> sem disparar magia, dano ou dado. As faixas 3D
> usam geometria dinâmica com `frustumCulled=false` e atualizam a bounding sphere; não
> deixar geometrias vazias serem renderizadas antes do golpe e depois
> mudar seus vértices sem invalidar os limites, pois o frustum pode ocultá-las no tabuleiro.

> **Cores semânticas dos dados de dano (2026-09-22):** `dice_roll.damage_type` escolhe a
> paleta em `VC.dice.damageTypeVariants` (`src/visualConfig.js`), compartilhada pela rolagem
> 2D/3D. Físico usa grafite/preto com números marfim e contorno escuro; fogo vermelho, frio
> azul, ácido verde, veneno roxo, eletricidade amarela e sagrado/luz dourado. D20 de ataque,
> cura, regeneração e dano sem um dos tipos mapeados mantêm o tema anterior; rótulos e ícones
> permanecem. Ao acrescentar rolagem de dano, enviar `damage_type` canônico no `dice_roll`;
> não inferir pelo texto localizado do rótulo. Tipos ainda sem paleta (ex.: água/som) caem na
> cor do formato do dado.

> **Sons e efeitos sonoros (2026-09-24):** 68 amostras CC0 em `assets/sfx/<grupo>/`
> (`combate`, `exploracao`, `criaturas`, `interface`, `ambiente`; origem e licença de cada
> arquivo em `assets/sfx/LICENCAS.md`) para combate físico, exploração/loot, criaturas,
> interface e ambiente; as magias seguem sintetizadas. **`src/soundBank.js`** (puro,
> `window.SoundBank`) guarda o catálogo `SFX` (`evento → {arquivos, volume, intervaloMs,
> pitchJitter, volJitter, canal}`), `familiaDe` (tipo de monstro → humanoide/fera/morto_vivo/
> reptil_inseto/grande; `null` = sem voz, ex. elementais e bonecos), `audibilidade` (fora da
> visão: 0,35, abafado, sem pan; mestre nunca abafado; `visao=null` = sem névoa, Set vazio =
> tudo na névoa), `escolherVariante`, `criarLimitador` (intervalo por evento, teto 8
> simultâneos — o novo é descartado) e `diffSons` (porta/ouro/bolsa/equipar/poção/nível/
> turno/objetivo/rugido por diferença de estado; o chamador passa `prev=null` a cada
> masmorra nova; largar poção no chão toca "beber" — falso positivo aceito). No `game.js`,
> **`sfx(evento, {pos})`** devolve `true` quando tratou o som e `false` quando não há
> amostra pronta — aí o chamador toca a síntese antiga (`_playCombatCue`,
> `_playDefeatSound`): nada fica mudo. Variante não carregada cai numa irmã já pronta. O pan
> é pela projeção na câmera (a câmera orbita). Ganchos: golpe/erro/escudo/dor no `impact`
> da `CombatScene` (e no `result` sem cena), dor também no dano físico sem cena
> (`_detectHpChanges`), morte em `_somMorteMonstro`, estado em `_capturarSonsDeEstado`
> (dentro de try/catch — som nunca pode derrubar a atualização de estado), clique delegado
> em botões, recusa no `serverError`. Ambiente: `_ambienciaGarantir(state)` (idempotente, a
> cada `game_state`, só com `#screen-game` ativo) toca o loop do preset `ambiente`;
> `_ambienciaParar` em `cityState`, `showScreen` fora da masmorra, `handleGameOver` e
> `reconnectFailed`. Servidor: campos opcionais **`impacto`** (`cortante|perfurante|
> contundente|natural`) e **`impact_weapon_id`** no `attack_feedback start`, por `_impacto_de` ao lado de
> `_projetil_de` (herói pela `categoria` da arma, desarmado/sem categoria → `contundente`;
> monstro: nome natural > categoria > nome da arma > `contundente`), inclusive no Ataque
> Giratório. O ID permite ajustes de áudio específicos sem alterar outras armas da categoria;
> a Marreta (`marreta` e `marreta_prata`) usa ganho ×1,15 no impacto normal. Todos os acertos
> críticos usam ganho ×1,30 no impacto da categoria e no cue crítico, inclusive no recuo
> sintetizado. **Ausência do campo `impacto` = "não é golpe físico"** (só ataque elemental de monstro e
> item arremessado): o cliente então não toca golpe nem *whoosh* e deixa a síntese do
> elemento. Golpe que mata não toca dor (a morte toca no lugar); falha de rede no carregar
> tem 1 nova tentativa (404 não). **`GS.on`
> substitui o ouvinte anterior** — havia dois `GS.on('serverError')` e o primeiro (limpar a
> prévia do Ataque Giratório) nunca rodava; foram fundidos, e `tools/test_sons_cliente.js`
> [10] proíbe `GS.on` duplicado. Trocar um som = trocar o arquivo; volume = número no
> catálogo; preparar um arquivo novo: `python tools/preparar_sfx.py <origem> <destino>`
> (`--loop`, `--ss/--to`, `--pitch`). Provado em partida (sala de teste do editor):
> ambiente, golpe, erro, crítico, dor, morte, clique e recusa tocam uma vez cada; 68
> arquivos decodificam sem erro. Testes: `tools/test_sound_bank.js`,
> `tools/test_sons_cliente.js`, `tools/test_sons_impacto.py`, `tools/test_sfx_arquivos.js`.
> Spec/plano em `docs/superpowers/{specs,plans}/2026-09-23-sons-efeitos-sonoros*`.
> **Ajuda de jogo no menu (2026-10-11):** a seção “📖 Como jogar” do painel ⚙️ reúne os textos
> `ui.ajuda.*` de turno, objetivo, dados, fome/sede, câmera e controle, mais a legenda de cores,
> resistências e vulnerabilidades (`ui.menu.dano_cores`). O botão ❓ abre o painel e expande a
> seção; ela também é navegável pelo gamepad. “Configurações de jogo” fica só com opções da
> partida. A antiga janela modal de ajuda foi removida.
> **Passos dos peões:** o som sintetizado `tocarSomPasso` ganhou canal próprio (`_stepsBus`,
> slider "👣 Movimento dos peões" no painel ⚙️, salvo como `steps` em `lfh_audio`) e ganho de
> saída ×6 **depois** do compressor (medido: o pico era 0,05, abaixo do clique, e sumia sob o
> ambiente). Soa para todos os peões: o seu no 3D pela animação (`_animarPasso`); monstros e
> servos auto-comandados no pouso de cada `entity_step` (`_onEntityStep`, exceto `kind:'player'`);
> os outros heróis — que no movimento comum não recebem `entity_step`, só mudam de casa entre
> dois `game_state` — por diff de posição (`_sonsPassosDeEstado`, um passo por casa, espaçado
> em `DURACAO_PASSO_MS`; salto >4 casas = teleporte, sem som; o seu peão entra aqui só no 2D; a
> mesa de teste do editor fica de fora). Passo em casa fora da sua visão não soa
> (`_somPassoEm`). Teste: `tools/test_sons_cliente.js` [11].
> **Passo em água/pântano:** casa de chegada com `materiais` em `agua`/`agua_profunda`/
> `rodamoinho`/`rodamoinho_profundo`/`pantano` (e sem ponte — `baseSuperficiePonte3D`) toca
> `passo_agua` (3 versões em `exploracao/passo_agua_*`: passo molhado + borbulha curta) em vez da
> batida sintetizada. O evento é do canal **`passos`** — o `sfx()` só toca `efeitos`, então quem
> toca é o próprio `tocarSomPasso` (`_passoMolhadoEm` + `_tocarPassoAgua`, direto no `_stepsBus`,
> slider "Movimento dos peões"); sem amostra pronta, cai na batida. O seu peão no 3D passa a
> casa por `opts.casa` (sem pan, como antes); os demais já passavam `pos`. Pico medido 0,37 contra
> 0,28–0,36 do passo seco. Teste: `tools/test_sons_cliente.js` [22].
> **Morte Explosiva do Elemental de Fogo invocado:** `_executar_conjurar_elemental` copia a
> ficha do Bestiário para o servo. Em `_animado_morre`, a passiva `morte_explosiva` usa
> `_morte_explosiva` (4d6, raio 1, Reflexos CD 13 e chamas persistentes conforme a ficha),
> igual à morte do monstro. O servidor emite `explosion_area`; o cliente destaca a área, toca
> `sfx('explosao')` no centro e inicia a animação 2D/3D da Mina Terrestre. O legado
> `especial: explosao_6d6` continua no caminho antigo.
> **Voz dos elementais:** os 6 elementais (`elemental_fogo|ar|agua|pedra|eletrico|gelo`) têm
> família própria `elem_<elemento>` (`FAMILIAS_ELEMENTO` em `src/soundBank.js`; `familiaDe`
> casa `^elemental_<x>$` ANTES das regras — os demais `elemental_*`, como o Descontrolado,
> seguem sem voz). Cada família tem `rugido_`/`dor_`/`morte_` (2 versões, 36 arquivos em
> `assets/sfx/criaturas/*_elem_*`): labareda, ventania, correnteza, desmoronamento,
> faíscas/trovão e gelo rachando. A dor de elemental vale para **qualquer** tipo de dano (a
> magia que o acerta também soa nele), via `_familiaElementalDaChave` em `_somDor`; os outros
> monstros seguem com dor só no dano físico. `tools/preparar_sfx.py` ganhou `--fade=S` (rampa
> de entrada/saída para trechos cortados de som contínuo).
> **Correções achadas na mesa do editor (2026-09-24):** (1) a dor do elemental toca
> `ATRASO_DOR_ELEMENTAL_MS` (90 ms) depois do golpe — no mesmo instante a batida e o crítico a
> encobriam; decide-se na hora por `_sfxPronto` (amostra decodificada?) para o recuo continuar
> funcionando. (2) Golpe de elemental soa o próprio elemento: `ataque_elem_<x>` (mesmos arquivos
> da aparição) no `impact` da cena e no `result` sem cena, por `_somAtaqueElemental`; o elemental
> não tem `impacto` físico, então antes só soava o genérico. (3) **Rugido na primeira ação**
> (`_somRugidoAoAgir`, no `start` do `attack_feedback`): o rugido "ao entrar na visão" nunca
> dispara para quem já estava à vista no 1º estado (linha de base) — a mesa de teste e a visão
> total do mestre começam assim; conjunto `_rugiram` (zerado em `_sonsReset`, alimentado pelo `id`
> que o `diffSons` passou a mandar no rugido) garante 1 rugido por monstro; elemental não ruge ao
> agir. (4) `_familiaElementalDaChave` reconhece também o elemental **invocado** (`a:<id>`, servo
> com `tipo:'elemental'` + `tipo_elemental`). (5) O raio do Elemental Elétrico em linha
> (`spell_animation` `elemental_raio`) toca `relampago` (estalo de trovão) ao sair.
> **Vozes das criaturas ampliadas (2026-09-24):** cada família (`humanoide`, `fera`,
> `morto_vivo`, `reptil_inseto`, `grande`) tem 4 aparições, 3 mortes e — novo — **3 gemidos de
> dano próprios** (`dor_<família>`; antes todo monstro gemia com o mesmo `dor_criatura`). A fera
> usa os rosnados guturais do RPG Sound Pack (`NPC/gutteral beast`), o morto-vivo os lamentos das
> sombras (`NPC/shade`), o grande ogro/gigante, o inseto chiados/estalos, o humanoide gemidos
> humanos. `_somDor` resolve a família por `_familiaDaChave` e toca 90 ms depois do golpe (mesmo
> motivo do elemental: no mesmo instante era encoberto); sem família (boneco) ou sem amostra,
> `dor_criatura`. Teste: `tools/test_sons_cliente.js` [20].
> **Subir de nível e objetivo — fanfarras (2026-09-24):** as vinhetas antigas (Kenney Music
> Jingles PIZZI07/PIZZI03) terminavam em acorde **menor** e a de nível ainda descia 3,5 st —
> soavam como falha. Trocadas por fanfarras CC0 medidas (contorno melódico + acorde final por
> cromagrama): `nivel_1` = abertura da *Victory Fanfare Short* (cynicmusic; sobe 19 st, termina
> no topo em Mi maior, 2,2 s); `objetivo_1` = trecho da *Just a random fanfare* (Spring Spring;
> metais e pratos, sobe 24 st, Dó maior, 2,9 s). **Critério para som de "vitória":** ascendente
> e acorde final maior — conferir antes de trocar, sem depender de ouvir.
> **Manto da Escuridão — nuvem de sombras (2026-09-24):** irmã da nuvem da bomba de fumaça,
> em tom enegrecido, para TODA zona `escuridao` que não seja fumaça (`_ehZonaSombra`): o Manto
> do herói e o do monstro (Bugbear das Sombras, que antes só tinha o véu por casa). Substituiu a
> animação antiga do Manto (anéis roxo/ciano, faíscas, halo — removida) e o véu roxo por casa
> dessas zonas; o som grave do Manto ficou (`_tocarSomMantoEscuridao`, ligado ao nascimento e à
> dissipação da nuvem). `_sombrasSync` distribui os novelos pelas casas REAIS da zona
> (`_sombraCasasRelativas`, mesmas `_addQuadrado`/`_addCheb` do realce — com Cajado Arcano o
> lado 8 usa a âncora assimétrica), nasce em onda do centro para fora (só se criada nesta rodada;
> `visual_id manto_escuridao_<c>_<rodada>_<x>_<y>` ou id `escuridao_<m>_<rodada>`), acompanha o
> conjurador deslizando (`_sombraCentro`; salto > 3 casas encaixa) e alguns novelos são fios que
> sobem. 3D: sprites com a textura da fumaça, `toneMapped:false` (o ACES acinzentava o preto).
> 2D: o piso é escuro (luminância ~30/255, medido), então preto não se lê — cada novelo tem uma
> orla violeta-acinzentada (contorno) e um miolo escuro com teto baixo (o peão fica meio
> encoberto). Teste: `tools/test_manto_sombras_cliente.js`.
> **Incendiários (Fogo Grego, Frasco de Óleo, Bomba Incendiária):** evento `incendio` (3 versões
> em `combate/incendio_*`: estouro curto e grave + "vuuush" de ignição + labaredas crepitando que
> somem em ~1,6 s; montado de explosões da Kenney Sci-Fi + `air_02` + `fire-1`). O mapa
> `SOM_IMPACTO_ITEM` (game.js, `item_id → evento`) substituiu o conjunto das granadas; área soa
> sempre, acerto em alvo (óleo, fogo grego) só no **acerto** (`c.area || c.hit` no impact;
> `f.area || msg.hit` no `result` sem cena, que agora guarda `itemId` — antes a granada ficava
> muda no 2D). O arremesso de monstro com item de alvo também manda `item_impacto` com `hit`.
> **Bomba de fumaça — nuvem (2026-09-24):** a zona continua sendo a `escuridao` de sempre
> (mecânica intocada); o servidor só passa `visual_id="fumaca_<quem>_<rodada>_<cx>_<cy>"` nos dois
> arremessos (`_throw_item_area` do herói e `_monster_throw_item` do Soldado). No cliente,
> `_ehZonaFumaca` tira essas zonas da névoa roxa do Manto e `_fumacaSync` (no topo do
> `renderMap`, 2D e 3D) mantém `_fumacaNuvens`: nasce na chegada do frasco
> (`CombatScene.areaImpactAt`) com anel rente ao chão + 16 novelos (sprites com textura de canvas)
> que incham, toca `fumaca_puff` e `fumaca_chiado` (+120 ms), fica viva enquanto a zona existir,
> afina na última rodada (`duracao <= 1`) e se desfaz para cima em 1,6 s quando a zona some.
> Zona já ativa no 1º estado ou de rodada anterior (entrar/reconectar) nasce pronta e muda
> (`_fumacaBaseline` + rodada do `visual_id`). 3D em `_updateFumaca3D` (laço do `startLoop3D`);
> 2D em `_fumacaDraw2D` (disco com borda esfumaçada, máx. ~65% no miolo), com tick a ~8 quadros/s
> quando parada. Opacidade calibrada **medindo** o render (a 1ª versão só escurecia o piso claro
> em 13 níveis). Nota: no 2D, monstro dentro de zona de escuridão já não era desenhado (regra
> antiga, vale também para o Manto); no 3D ele aparece meio encoberto pela nuvem. Testes:
> `tools/test_sons_cliente.js` [19], `tools/test_som_armadilha.py` [6].
> **Armadilhas de gás:** reutilizam a textura volumétrica da bomba em paleta verde-amarelada.
> `nuvem_gas` nasce pelo aviso público `armadilha_disparo`, cobre apenas pisos visíveis no
> raio afetado e se dissipa; `camara_gas` nasce/some sincronizada à zona autoritativa e
> distribui os novelos pelas casas de piso/porta da sala (`room_id`). A fumaça é visual;
> saves, dano e duração continuam autoritativos no servidor. A névoa verde plana antiga da
> Câmara foi removida para não competir com a fumaça.
> **Choque da aura (Dano de Retaliação):** `_dano_retaliacao` manda no `dice_roll` também
> `retaliacao_tipo` (tipo da criatura que retaliou) e `retaliacao_pos` (casa de quem levou o
> choque). No cliente, `_somRetaliacao` (no `GS.on('diceRoll')`) toca `ataque_elem_<x>` quando
> quem retaliou é elemental — faísca do Elétrico, labareda do de Fogo; outras criaturas seguem
> com o som de dano. **Tempo:** o dado chega quando o servidor resolve o ataque, 1–3 s antes do
> golpe aparecer (a cena espera o d20); por isso o choque espera a dor do elemental
> (`_retaliacaoAposDor`, chamado de `_somDor`) e soa 120 ms depois dela; se a dor tocou há
> <600 ms (sem cena), sai já; se nada vier, rede de segurança em 3,5 s. Testes:
> `tools/test_som_armadilha.py` [5], `tools/test_sons_cliente.js` [18].
> **Teste de som** (⚙️ → Áudio → "🎧 Teste de som", `abrirSoundTest`): overlay `#som-teste`
> que lista TODO o `SoundBank.SFX`, agrupado pela pasta do 1º arquivo (combate/exploracao/
> criaturas/interface/ambiente), com um ▶ por versão (tooltip = caminho do arquivo) + os sons
> gerados (`_SOMTESTE_SINTETIZADOS`: passo, arpejo do baú, armadilha). Toca direto no canal do
> evento, sem limitador/névoa/sorteio, um por vez (`_somTesteAtual`, botão Parar; fechar para).
> Nomes: `ui.somteste.ev.<evento>` ou, para criatura, `ui.somteste.acao.<rugido|ataque|dor|morte>`
> + `ui.somteste.familia.<família>`. **Evento novo no catálogo precisa de nome** — o
> `test_sons_cliente.js` [17] cobra pt/en de todo nome que o painel pede. O clique delegado de
> botões ignora `#som-teste` (senão o clique se misturaria ao som ouvido).
> **Armadilha de prova:** com o painel do navegador oculto o `requestAnimationFrame` não roda e
> a CombatScene nunca chega ao `impact` — nenhum som de golpe sai. Troque o rAF por
> `setTimeout` antes de medir.
> **Baú velho:** `openChestWindow` toca `bau_abre` (3 versões em `exploracao/bau_abre_*`: dobradiça
> rangendo em tom grave + tampa de madeira batendo, montadas de rangidos da Kenney com batidas de
> madeira) e só cai no arpejo sintetizado `tocarSomBau` sem amostra pronta.
> **Corrosão por ácido:** evento `acido` (3 versões em `combate/acido_*`: respingo viscoso +
> borbulha + chiado de fritura — o crepitar do `fire-1` em passa-alta 2,2 kHz — que some em
> ~1,5 s). Toca em três pontos: (1) **Frasco de Ácido / Vidro de Ácido Grande** no acerto, pelo
> `SOM_IMPACTO_ITEM`; (2) **cuspe do Grotão** no impacto da animação (`_tocarSomCuspeAcidoImpacto(anim)`,
> na casa atingida; o baque sintetizado ficou de recuo); (3) **equipamento de herói corroído**
> (Devorador, cuspe, Maldição da Ferrugem) — sem mensagem pública (o `equipment_damage_result` é
> privado), então vem do estado: `_sonsCorrosaoDeEstado` soma os `*_lvl` de `player.corrosao` e
> toca quando sobe. Como o `game_state` chega antes do golpe aparecer, o chiado espera a dor do
> herói (`_corrosaoAposDor`, chamado em `_somDor`) se `CombatScene.awaitingHit(chave)` diz que há
> golpe ainda não desferido (rede de segurança 3,5 s); sem golpe pendente toca já; com cuspe em voo
> no herói não repete. A **armadilha Jato de Ácido** (`jato_acido`) toca `acido` no disparo
> (`SOM_DISPARO_ARMADILHA`) e marca os atingidos em `_acidoArmadilhaAte` (4 s), para a corrosão
> que ela causa não repetir o chiado. Testes: `tools/test_sons_cliente.js` [21], `tools/test_combat_scene.js` [12].
> **Chamas vivas no peão (status `em_chamas_rodadas`):** o 🔥 parado sobre a cabeça virou fogo
> animado no corpo. 3D: `_makeChamasFx3D(raio)` (7 labaredas-sprite com textura de gota de fogo
> + 7 brasas subindo, texturas compartilhadas não `_owned`) em `build3DFig` e em
> `_buildOrientedCreature3D`; `_updateChamasFx3D` (laço do `startLoop3D`) tremula, sobe as brasas e
> **puxa o anel para o lado da câmera** (no espaço local do grupo, 1,4× o raio) — sem isso o próprio
> modelo escondia ~60% do fogo; solta do registro a figura fora da cena há >1 s. Medido na mesa de
> teste: mistura **aditiva** sumia sobre piso claro (fogo + branco = branco) e o **tone mapping**
> ACES (exposição 1,55) desbotava o laranja — por isso mistura normal e `toneMapped:false`. 2D:
> `_desenharChamasPeao2D` (3 labaredas + brasas aos pés), que agenda um redesenho a ~12 quadros/s
> (`_agendarChamas2D`) enquanto houver alguém em chamas à vista. O ícone 🔥 da fileira de status
> 2D continua. Teste: `tools/test_chamas_peao.js`.
> **Todo fogo contínuo acende o peão (2026-09-26):** as chamas vivas passaram a seguir o campo
> `queimando` do `game_state` (herói e monstro), calculado no servidor por `_queimando(ent)` —
> SÓ LEITURA, com a mesma regra de quem sofre o dano: status em chamas, fogo progressivo da
> Armadilha Incendiária (`efeitos_ativos` da armadilha), lava sob os pés (`_lava_tiles_of`),
> parede da Prisão de Chamas (`_prisao_chamas_relacao == "chamas"`; o calor ao lado não conta),
> chamas residuais da Bola de Fogo (no chão) e do Molochus. A fogueira fica de fora (só queima ao
> pisar). Cliente: helper `_queimando(x)` (recua para `em_chamas_rodadas` se o campo faltar) no 2D
> e nas 6 linhas do 3D (assinatura, chave e argumento do `build3DFig`); o ícone 🔥, o banner "EM
> CHAMAS" e o botão "Apagar chamas" seguem no STATUS, que é o que se apaga. **Bug corrigido junto:**
> o arremesso de ÁREA do monstro (Bomba Incendiária do Soldado) só dava o dano da explosão e nunca
> aplicava o status em chamas — o do herói aplicava. Teste: `tools/test_queimando.py`.
> **Armadilhas — gemido de quem foi atingido (2026-09-24):** `_somDisparoArmadilha` marca cada
> chave de `alvos` em `_dorArmadilha` (validade 4 s); quando a vida dela cai, `_somDor` consulta
> `_somDorArmadilha` ANTES do filtro de dano físico e toca o gemido do atingido (`dor_heroi`,
> `dor_<família>`, elemental, ou `dor_criatura`) depois do som do disparo, para **qualquer** tipo
> de dano (fogo/ácido caíam no som gerado). O popup "atingido" não toca mais o aviso dissonante
> `tocarSomArmadilha`. Som do disparo em `SOM_DISPARO_ARMADILHA`: mina → `explosao` (volume 1,75 — o mesmo das granadas; `incendio` 1,6; picos medidos 0,79–0,94, logo abaixo do corte;
> antes 1,3/0,63), incendiária → `incendio`, lâmina escondida/guilhotina → `armadilha_lamina`
> (= `golpe_cortante_1`). Testes: `tools/test_sons_cliente.js` [13], `tools/test_som_armadilha.py` [8].
> **Explosão da mina:** `GS.on('armadilhaDisparo')` → `_somDisparoArmadilha` toca `explosao`
> (3 versões em `combate/explosao_*`, baque grave + estrondo da Kenney Sci-Fi Sounds) na casa da
> mina, 240 ms depois (impacto da animação de armadilha), para toda a sala — inclusive quando
> quem pisa é monstro e mesmo que o herói passe no save. Mapa `SOM_DISPARO_ARMADILHA` (só
> `mina_terrestre` hoje). Testes: `tools/test_som_armadilha.py`, `tools/test_sons_cliente.js` [13].
> **Explosão das granadas** (`granada`, `granada_superior` — `ITENS_EXPLOSIVOS`): o mesmo `explosao`,
> por `_somExplosaoItem`. Arremesso do herói: no comando `impact` não-tardio da CombatScene, que
> passou a carregar `item_id` (toca quando o frasco chega à casa). Arremesso do Soldado: pela
> mensagem `item_impacto`, na hora. Testes: `tools/test_som_armadilha.py` [3]/[4],
> `tools/test_sons_cliente.js` [14].

> **Perseguição dos monstros (2026-09-26):** a memória que já existia (`ai_last_seen`,
> `_monster_remember_visible_targets`, `_monster_register_attack_alert`,
> `_monster_search_last_seen`: ver o herói ou ser atacado → busca a última posição por 3
> rodadas, alerta compartilhado com a sala de origem) ganhou dois acréscimos. **Todo dano
> alerta:** o `handler` tira uma foto do HP dos monstros (`_hp_monstros`) antes de cada mensagem
> de herói na masmorra e chama `_alertar_monstros_feridos` depois — magia, arremesso,
> instrumento e técnica passam a gravar a origem do ataque sem gancho por executor. Ficam de
> fora (`_MENSAGENS_SEM_ALERTA_DE_DANO`) o `end_turn`, porque o turno dos monstros roda dentro
> dele, e o controle de servos, que já grava a posição do servo. **Rastro:** ao chegar à última
> posição sem ver o herói, `_monster_tentar_rastro` testa `d20 + distância÷2 ≤ Percepção` da
> ficha; no sucesso a pista vira a posição atual do herói (sem renovar o prazo), uma vez por
> chegada, por monstro. Invisível não deixa rastro, salvo Faro Implacável. **"!" vermelho:**
> cada monstro do `game_state` traz `procurando` (`_monstro_procurando`, SÓ LEITURA: pista
> válida há ≤3 rodadas e nenhum alvo à vista — liga logo após um ataque de longe, desliga ao
> ver o herói ou esquecer). Cliente: `_drawProcurandoBadge2D` (acima do nome) e
> `_makeProcurandoSprite3D`/`_syncProcurandoMark3D`/`_atualizarProcurandoMarks3D`, espelhando a
> marca 😠 da Provocação; com os dois ativos o "!" vai para o lado. O campo entra na assinatura
> de entidades do 3D, senão o sprite não troca. Teste: `tools/test_perseguicao.py`. Spec/plano em
> `docs/superpowers/{specs,plans}/2026-09-26-perseguicao-monstros*`.

> **Volume do `game_state` e envio (2026-10-15):** investigado o lag online com vários jogadores (medido com 5 heróis,
> `calabouco_morte`, 60% explorado). O `game_state` pesa ~250–290 KB e ia inteiro a cada ação, a cada jogador, com CPU de
> ~28 ms por `push_state`. Três correções de CPU/envio em `broadcast`/`push_state`: `_cooperative_markers_for_pid` devolve
> `[]` sem marcadores (antes varria todas as casas exploradas com linha de visão por destinatário); `broadcast` serializa
> **uma vez por (idioma, objeto)** — `personalize` pode devolver o próprio `msg` ou um derivado compartilhado (memoizado) para
> dividir o JSON; e o envio é **em paralelo** (`asyncio.gather`), então um cliente lento não segura os outros (a ordem por
> conexão se mantém porque o broadcast seguinte só começa depois). Resultado: 27,6 → 5,3 ms. **Estado diferido:**
> `ESTADO_DIFERIVEL` (`tiles`, `rooms`, `materiais`, `decorations`, `secret_passages`, `elevacoes`, `alturas_parede`,
> `pontes`, `door_conditions`, `hero_spawns`) só viaja a quem ainda não recebeu a versão atual. O servidor guarda por
> conexão (`_diferidos_enviados[ws]`) a assinatura `(idioma, hash do JSON)` de cada campo; igual = omitido, e a mensagem
> traz `diferidos: [chaves omitidas]`. O cliente (`_completarDiferidos` em `gameState.js`) preenche essas chaves com o
> `gameState` anterior; sem cópia anterior envia `pedir_estado_completo` (o servidor descarta o cache daquela conexão e
> reenvia) e descarta a mensagem. Mensagem **sem** `diferidos` age como antes (prévia do editor, testes). O cache é
> descartado ao sair da masmorra (quem não recebe `game_state`), em `broadcast_city_state` e em conexão nova (o `ws` é a
> chave); trocar de idioma reenvia porque o idioma entra na assinatura. Efeito: ~1730 → ~1005 KB brutos por push. **Campo
> grande novo e quase estático:** acrescente-o a `ESTADO_DIFERIVEL` (servidor) — o cliente não precisa mudar, ele só
> obedece `diferidos`; campo que muda a cada ação não deve entrar (a assinatura custa um `dumps`). **Deltas
> (2026-10-15):** as listas de `ESTADO_LISTAS_DELTA` (`monsters`, `players`, `chests`, `corpses`, `armadilhas`; todas com
> `id` único, senão vão inteiras) só levam as entradas que mudaram **para aquela conexão**: o servidor guarda por `ws`
> o hash do JSON de cada entrada (`("L", lista)` em `_diferidos_enviados`) e manda `deltas[lista] = {orden: [ids na ordem],
> mudou: [entradas novas/alteradas]}`; `explored` manda só as casas novas (`deltas.explored.add`) enquanto o conjunto só
> crescer (se encolher, vai inteiro). O cliente (`_completarDiferidos`) reconstrói a lista pela `orden`, copiando de forma
> rasa as entradas iguais do estado anterior (o estado antigo não é compartilhado) e, se faltar qualquer id ou a lista
> anterior, pede `pedir_estado_completo`. Troca de idioma reenvia as listas (o hash vale por idioma); lista com menos de
> ~1,5 KB não compensa e vai inteira; `chests` fica de fora em treinamento (personalizados por jogador). O filtro de
> tradução do cliente alcança as entradas dentro de `deltas` sem mudança. Medido (5 heróis, `calabouco_morte`): ~1730 KB
> → ~18 KB por push (≈3,6 KB por jogador) com ~7 ms de CPU. **Para o cliente ler campo novo** não há nada a fazer: o
> `gameState` já chega reconstruído. **Cuidado:** código novo que *mute* uma entrada de `monsters`/`players` no lugar
> não vê a mutação no próximo estado (as entradas iguais são recopiadas do anterior, como antes eram objetos novos).
> **Continuidade pendente:** `gm_log` e `chests` em treinamento. Testes: `tools/test_broadcast_otimizado.py`,
> `tools/test_estado_diferido.py`,
> `tools/test_estado_diferido_cliente.js`, `tools/test_estado_delta.py` (usa o `gameState.js` real via node) e
> `tools/test_estado_delta_cliente.js`.

> **Otimização Render (2026-12-06):** `push_state` calcula hashes das listas de delta num único percurso,
> evitando listas temporárias de JSON e varreduras separadas para ids, duplicatas e tamanho. A assinatura do
> `guild_catalog` é calculada uma vez por processo, pois o catálogo é estático durante a partida. Com
> `LFH_ASSET_BASE_URL`, a inicialização não percorre nem pré-aquece miniaturas locais: imagens de assets vêm do CDN e
> mídias de história continuam sendo reduzidas sob demanda pelo HTTP. Nesse modo, o cache de gzip tem teto de
> 8 MiB (32 MiB no modo local), preservando margem de memória sem alterar o protocolo WebSocket.

> **Perfil de `push_state` (2026-12-07):** habilitar temporariamente com `LFH_PROFILE_PUSH_STATE=1`.
> Amostra 1 em cada 10 chamadas (ajustável por `LFH_PROFILE_PUSH_STATE_EVERY`) e agrega por até 60 s
> (`LFH_PROFILE_PUSH_STATE_INTERVAL_S`): duração média/máxima de preparo, payload, hashes/deltas,
> broadcast e avisos, além da média de jogadores, monstros, decorações e destinatários. Só grava uma linha
> `[perf push_state]` por janela com amostras; não registra mensagens, nomes ou estado da partida. Sem a chave
> ligada, nenhuma amostra é coletada e as funções de medição retornam sem ler o estado do jogo.

> **Intenção dos monstros (2026-10-12):** na vez do herói, setas que mostram qual alvo cada
> monstro visível atacaria **no próximo turno dele**. Cliente pede `prever_intencoes` (sem
> campos) e recebe, **só ele**, `intencoes_monstros {rodada, vez, itens}` (`vez` =
> `current_pid()`, o mesmo `current_turn` do `game_state`); cada item: `monstro_id, alvo_id,
> alvo_tipo (heroi|animado), alvo_pos, acao, alcanca, casa_ataque, certeza`. Limite de 150 ms
> por herói (`_intent_ultimo`) e cache por assinatura (`_intent_cache`, `_intent_assinatura`):
> rodada, vez, posições e os campos de `INTENT_CAMPOS_ALVO`/`INTENT_CAMPOS_MONSTRO`
> (monster_intent.py: vida, invisibilidade, controle, altura/voo, engolido, estados que tiram
> o turno, compulsões, movimento, adaptação) + zonas especiais. **Campo novo que muda a
> previsão entra nessas tuplas.** **Servidor:** mixin `monster_intent.py`, SÓ LEITURA —
> reaproveita a escolha de alvo da IA como a iniciativa a roda (um `gm_phase(m)` por monstro):
> o **foco é zerado antes de cada monstro** (não há foco coletivo na masmorra — cada gm_phase
> o zera), as casas reservadas acumulam entre monstros (aproxima onde os anteriores pararão);
> o **orçamento de movimento** é o do próximo turno (`_water_turn_moves` numa cópia do
> monstro; 0 com perda de movimento da Tempestade ou agarrado), posto em `_water_moves_left`
> só durante o cálculo (o valor guardado é o do turno passado); ficha **sem `ai_type`**
> (caminho legado da gm_phase) só "alcança" se já estiver ao alcance — anda 1 casa e não
> ataca. Monstro que perde o turno não ganha seta (`_intent_perde_turno`: Comando/Dominar
> pendentes, petrificado, perda de ação, atordoado, rede, paralisado, enredado, sono/medo com
> rodadas, comandado, dominado, lentidão no turno perdido). Tudo restaurado num `finally`;
> exceção interna vira lista vazia. **Cliente:** módulo puro `src/intencaoMonstros.js`
> (`valida`/`descartar` por rodada **e** vez, modo/seleção/estilo); `GS.intencoes()` aplica a
> mesma regra (fora da minha vez ou na fase dos monstros devolve `[]`) e o desenho ainda
> exige `GS.isMyTurn` (propriedade, não função). Desenho em `game.js`
> (`_intencoesDesenhar2D`, `_intencoesAtualizar3D` com pool fixo de 16 slots). Pedido
> agrupado em 250 ms com pedido de cauda (`setTimeout`), não descartado. Modos `off | grupo`
> (padrão: só monstros que alcançam alguém) `| todas`; ao passar o mouse no monstro a seta
> engrossa e o tooltip ganha "⚔️ Vai atacar X" mesmo sem alcance (nada no modo off).
> Preferência em `localStorage["lfh_intencoes"]` (select do ⚙️), tecla **T** alterna (ignora
> repeat, campos de texto/select e a mesa de teste). **Limites da v1:** `certeza` só é
> `firme` se o monstro é compelido ou há um único alvo ao alcance; habilidade especial é
> aproximada pelo papel; monstros Manual do Mestre são pulados; hostilidade monstro×monstro e
> prisioneiro não são previstos. **Evolução B:** a IA gravaria o mesmo item em
> `m["intencao"]`. **Armadilha:** o pedido mora dentro do ÚNICO `GS.on('gameState')`
> (um segundo ouvinte apagaria o primeiro). Testes: `tools/test_monster_intent.py` ([6c]
> roda a IA real — `gm_phase` por monstro — e compara com a previsão tirada antes; inclui o
> `server.handler` real) e `tools/test_intencoes_cliente.js` ([10] carrega o `gameState.js`
> de verdade). Spec/plano em `docs/superpowers/{specs,plans}/2026-10-12-intencao-dos-monstros*`.

> **Reações elementais (2026-10-13):** terreno × elemento. Fogo, frio e eletricidade, de **qualquer
> fonte** (herói, monstro, armadilha), reagem ao material da casa. Mixin `terrain_reactions.py`
> (`TerrainReactions`, base de `GameRoom`): tabela de dados `REACOES` (elemento × estado × método
> `_rx_*`; fogo+gelo existe desligada) e `evento_elemental(origem)`, escopo POR AÇÃO (aninhado
> reaproveita o aberto). A fonte só diz "este elemento atingiu estas casas" via `_rx_registrar`
> (ou `_rx_registrar_alvo`, nos funis `_aplicar_dano_alvo`/`_dano_em_alvo`); ao fim da ação o escopo
> resolve cada linha UMA vez sobre a união das casas (dedupe), com `profundidade` máx. 2 e
> `_rx_em_reacao` impedindo reentrada. Funil só vale na chamada original (`not _protetor_bypass`, e
> dano > 0 em `_dano_em_alvo`): a repartição do Protetor não repete o choque. Fonte sem escopo aberto
> resolve na hora (ignição imediata). **Reações:** ⚡ água rasa: choque na poça (região conectada,
> teto 24 casas, raio 6; metade do dano da fonte, mín. 1; Reflexos metade, CD da fonte ou 12; quem
> levou o golpe não repete); 🔥 piche: `_rx_incendiar_piche` inflama a mancha (teto 40) em zona
> `chamas_piche` com lista de casas, 3 rodadas, 1d6 de fogo ao entrar/início do turno + em chamas
> (só piso), ao fim `_consumir_piche`; criatura em chamas que termina passo no piche inflama (gancho
> em `_aplicar_lava_se_pisar`); ❄️ água rasa: `piso_congelado` por 3 rodadas, Reflexos, falha =
> imobilizado 1 rodada; ❄️ lava (inclusive a da Ira, que é material): `lava_solidificada` (crosta)
> por 3 rodadas, sem dano, aviso 1 rodada antes (`_rx_avisou_crosta`) e dano de lava normal ao
> voltar. **Piche:** ao entrar numa casa coberta, o movimento termina nela; quem começa o turno
> sobre o piche pode dar só um passo. Voo acima do chão e ponte preservam as exceções de terreno;
> vale para heróis, monstros, servos e prisioneiro liberto. `custo_mov` é só metadado;
> `frasco_piche` arremessável 3×3, 4 rodadas, sem dano, pelas camadas temporárias do Chamado do
> Inverno; ícone explícito compartilhado entre loja e inventário em `assets/itens/frasco_piche.png`.
> **Cliente:** `reacao_elemental {tipo, casas, origem}` (público, anima só casas visíveis;
> `src/reacoesElementais.js` puro: `estilo`, `crostasAcabando`, `descreverCasa`), `terrenos_temp` no
> `game_state` (camadas temporárias + crostas) e tooltip por material. Estado `_rx_*` é "efemero"
> na foto; `_terrenos_inverno`/`zonas_especiais`/`materiais` já persistem. **Revisão final:** choque sem acerto
> rola um dano base da fonte; congelar grava `turbilhao_perde_movimento`; a ignição marca quem já levou o fogo
> (`zona.ignicao`) para a entrada do mesmo passo não repetir; `_tempestade_descarga` e `_processar_zonas_turno`
> rodam em escopo próprio; a ignição estende a camada de piche até o fim da zona; `chamas_piche` aparece no
> fogo persistente do cliente, em `_queimando` e no tooltip. **Nova fonte:** registrar
> as casas dentro do escopo e entrar em `FONTES_COM_REGISTRO` (teste por AST). **Nova reação:** linha
> em `REACOES` + método `_rx_*`. **Fora de escopo:** água profunda/redemoinho, fogo+gelo, fogo+gás,
> destaque de mira, tutorial; o frasco de óleo não muda. Testes: `tools/test_terrain_reactions.py`
> e `tools/test_reacoes_cliente.js`. Spec: `docs/superpowers/specs/2026-10-13-reacoes-elementais-design.md`.

> **Água protege do fogo (2026-10-13):** `_agua_protege(criatura, pantano=False)` (em `terrain_reactions.py`) é
> verdadeiro quando TODAS as casas do footprint são água/redemoinho (sem ponte) e a criatura não voa acima
> do chão; com `pantano=True` o pântano também conta, só para o status. Três pontos: `_apply_damage_types`
> injeta uma resistência de metade a fogo (soma com as existentes); `_aplicar_em_chamas` devolve bool e
> recusa o status na água/pântano quando as chamas são apagáveis; `_apagar_chamas_na_agua` roda no gancho
> `_aplicar_lava_se_pisar` e como rede de segurança em `_processar_em_chamas_turno`. **Fogo Grego**
> (`chamas_agua_apaga` falso): `_escopo_fogo_grego` nos wrappers `_throw_item_*`/`_monster_throw_item`
> liga `_fogo_ignora_agua` durante o dano, e o tick lê a flag do alvo. **Limites conhecidos:** enquanto
> o alvo queima com Fogo Grego a água não protege de NENHUM dano de fogo (inclui Bola de Fogo); armas com
> `ignora_resistencia_fisica` pulam resistências, a da água inclusive; o servo animado (`vida_atual`) toma
> fogo por `_ajustar_dano_elemental` e recebe a metade só em ALGUNS caminhos (os que chamam `_apply_damage_types`, p.ex. zona
> de fogo e arremessos de monstro; nos demais não); o Protetor corta ANTES de repartir (a parte do Richard já vem reduzida;
> comportamento aceito); as cascatas de morte (`_monster_dies`, `_player_dies`, `_animado_morre`) rodam sob
> `_sem_fogo_grego()`, então a explosão/Último Esforço de dentro de um Fogo Grego não herdam a flag; as fontes que chegam
> ao ramo de herói/prisioneiro de `_aplicar_dano_alvo`/`_dano_em_alvo` sem `_apply_damage_types` (Bola de
> Fogo e zona residual, explosão do Elemental de Fogo, arremesso de área em aliado, armadilhas de fogo)
> chamam `_dano_fogo_na_agua` (monstro só com `incluir_monstro`; regra única `_agua_reduz_fogo`, uma só metade; nunca chame depois de
> `_apply_damage_types`). Fora de escopo: IA preferir água. Testes:
> `tools/test_agua_protege_fogo.py` e `tools/test_reacoes_cliente.js`.

> **Fogo + gás (2026-10-14):** quinta reação do motor (`explodir_gas` em `REACOES`, estado
> `gas`). Fogo que atinge casas cobertas por uma zona de gás ativa — `camara_gas` (piso da
> sala, `_rx_gas_tiles`) ou `nuvem_gas` — faz a zona **inteira** explodir: `_rx_explodir_gas`
> consome a zona (`ativa=False`, não detona duas vezes), anuncia `reacao_elemental
> {tipo:"explosao_gas"}`, rola **2d6 de fogo uma vez** e cada criatura nas casas (heróis,
> monstros, servos, refém; voadores também, o gás ocupa o ar) testa Reflexos **CD 17 fixa** (a
> CD do ataque original não vale): passou = metade. O dano passa por `_apply_damage_types`, então
> resistência a fogo e **água protege do fogo** valem; depois encadeia fogo nas casas do gás
> (piche da sala acende). **A Nuvem de Gás agora é zona do servidor** (`_aplicar_armadilha_area`
> grava `zonas_especiais` tipo `nuvem_gas` com `tiles`, `duracao` 3 = a do efeito, e
> `_processar_zonas_turno_impl` a dissipa); antes só existia o efeito instantâneo e uma nuvem
> visual de 2,5 s no cliente, que foi removida: `_fumacaSync` desenha a nuvem persistente pelas
> mesmas zonas (`_ehZonaFumaca` inclui `nuvem_gas`, casas vindas de `z.tiles`). Cliente: estilo
> `explosao_gas` em `src/reacoesElementais.js`, efeito 2D/3D em `_reacoesDesenhar2D`/
> `_reacoes3DAtualizar`: começa no impacto e percorre as casas visíveis como uma onda de fogo,
> terminando em fumaça e brasas. O 3D usa núcleo claro e anéis por casa visível, preservando a névoa;
> depois deixa fuligem irregular no chão por 30 segundos, também limitada às casas visíveis.
> Água rasa/profunda e redemoinhos não recebem fuligem (pontes sobre água conservam a marca no deck);
> 2D/3D consultam o material atual, inclusive se o terreno virar água após a explosão.
> A previsão de reação (`_spellHL.reage`) é limpa por `_limparSpellHLMira` ao concluir/cancelar
> a mira; deixá-la ativa mantém a camada amarela da previsão de gás sobre toda a sala, inclusive água.
> O som continua `explosao`. Provado no navegador em servidor isolado (explosão 3D
> sobre as 98 casas da sala, gás consumido). O 2D só passou em checagem de sintaxe. Testes:
> `tools/test_fogo_gas.py` (27), `tools/test_terrain_reactions.py`.

> **Fogo + gelo (2026-10-14):** sexta reação do motor (`derreter_gelo` em `REACOES`, ligada; estado `gelo` =
> `piso_congelado`/`planicie_nevada` fora de ponte). Fogo de qualquer fonte atingindo uma casa de gelo ou neve
> derrete o gelo **conectado** (`_rx_regiao`, raio `RX_DERRETER_RAIO`=4 do ponto atingido, teto
> `RX_DERRETER_TETO`=24), **sem dano**. `_rx_derreter_casa`: camada temporária (reação água + frio, Chamado do
> Inverno temporário) sai e a casa volta ao que havia embaixo (poça congelada volta a ser água, chão comum volta
> a chão); gelo **permanente ou do mapa** (sem registro em `_terrenos_inverno`), ou temporário cujo chão original
> também era gelo, vira **água rasa permanente** pelo resto da missão. Quem estava em chamas apagáveis na região
> derretida se apaga (`_apagar_chamas_na_agua`; Fogo Grego não); a água nova conduz choque e protege do fogo.
> Como toda reação, resolve ao fim do escopo da ação — o golpe da própria explosão sai cheio, a proteção da água
> só vale dali em diante (`test_agua_protege_fogo` roda a Bola de Fogo dentro de `evento_elemental` por isso).
> Cliente: estilo `derreter` em `src/reacoesElementais.js`, desenho 2D (calor laranja virando água clara) e flash
> 3D por casa em `_reacoesDesenhar2D`/`_reacoes3DAtualizar`, som reaproveitado `fumaca_chiado`, tooltip
> `ui.reacao.casa.gelo` em gelo/neve, narração `narracao.reacao.derreter`. **Limite conhecido:** cancelar depois
> um Chamado do Inverno permanente cujas casas já derreteram restaura o material-base original por cima da água.
> Provado no navegador em servidor isolado (20 casas de gelo e neve viraram água, clarão sobre a região). O
> desenho 2D só passou em checagem de sintaxe. Testes: `tools/test_fogo_gelo.py` (32).

> **Fogo + feno (2026-10-17):** sétima reação do motor (`incendiar_feno` em `REACOES`, estado `feno` = casa de um `monte_feno` intacto, `_rx_feno_em`). Fogo direto numa casa de feno o acende, junto com os montes encostados (4 vizinhos, teto `RX_FENO_TETO`=24); uma zona persistente de fogo ortogonalmente adjacente também o acende na rodada seguinte. A carroça com feno é excluída como fonte para preservar sua regra de não incendiar outras decorações. O feno queima como o piche: cria uma zona `chamas_piche` com `feno: true`, `dado: "1d4"` (dano de fogueira, sem pôr ninguém em chamas) e `expira_em = rodada + RX_DURACAO_FENO` (3), então valem as mesmas chamas vivas, o `spell_animation` `ignicao_piche`, o clarão `incendio` e os ganchos de entrada/início de turno do piche (`_rx_fogo_piche` lê `zona["dado"]`). Quem está no monte recebe 1d4 na ignição, ao entrar ou no início do turno; criaturas terrestres no anel de oito casas adjacentes recebem também 1 de dano de fogo no início do turno enquanto o feno queima. O monte **mantém a imagem** (nada de trocar por fogueira); `queimando` só o deixa de barrar o passo. Ao fim (`_rx_feno_acabou`, chamado no ramo `chamas_piche` de `_processar_zonas_turno`) os montes queimados somem e o servidor manda `reacao_elemental` `fuligem`, que o cliente trata como a marca da explosão de gás (`_reacoesFuligens`, ~30 s, só no cliente). `queimando` e a zona vão na foto. Testes: `tools/test_feno_fogo.py`.
> **Chão de Palha (2026-11-30; Capim Amarelado integrado em 2026-12-02):** Chão de Palha e Capim Amarelado são decorações 1×1 passáveis. Reagem a qualquer fonte de fogo com 1d4 de dano na ignição/entrada/início de turno, chamas por 2 rodadas contando a ignição e sem condição "em chamas". Cada foco propaga para palha e capim ortogonalmente adjacentes na rodada seguinte, com limite de 24 peças por leva. Cada leva remove as peças queimadas e anuncia a fuligem temporária padrão; enquanto queima, continuam passáveis. A regra é separada da propagação simultânea do Monte de Feno. Assets: `assets/objetos/{chao_palha,capim_amarelado}.{blend,glb,png}`.
> **Arbusto Seco (2026-12-02):** decoração 1×1 intransponível intacta, com miniatura visual ampliada em 30% (serializada por `vscale`, sem aumentar a pegada). Qualquer fonte de fogo acende o arbusto e os arbustos ortogonalmente conectados (até 24 por leva). Queima por 3 rodadas contando a ignição, usa a animação de fogo do piche e a regra do Monte de Feno: 1d4 de dano na ignição/entrada/início do turno dentro da pegada, 1 de dano de fogo no início do turno às criaturas terrestres nas oito casas ao redor, fica passável enquanto queima e depois é removido, deixando fuligem temporária. Zonas persistentes adjacentes também o acendem na rodada seguinte. Asset transparente sem base: `assets/objetos/arbusto_seco.{blend,glb,png}`; fonte: `tools/create_arbusto_seco_assets.py`.
> **Árvore Seca, Choupana de Palha Escura e Cabana de Palha Velha em chamas (2026-12-02):** qualquer fonte de fogo inicia uma queima gradual nessas decorações, sem deixá-las transitáveis. A rodada da ignição conta como 1: fogo pequeno nas rodadas 1–4, médio nas rodadas 5–8 e total nas rodadas 9–16; a cada início de turno, criaturas terrestres em qualquer casa do anel de 8 adjacentes à pegada recebem 2 de dano de fogo durante o estágio total. No início da 17ª rodada a decoração é removida e deixa cinzas estruturais com opacidade máxima 0,50 por 90 segundos. A arte de fogo é animada no cliente 2D/3D e escala junto com o tamanho visual e a pegada da miniatura. A Cabana de Palha Velha usa 15% menos largura que a escala ampliada comum; a Choupana de Palha Escura usa 15% mais altura. Ondas de palha seca também podem acendê-las na rodada seguinte.
> **Carroça com feno e espantalho (2026-10-30; calor adjacente e ignição ambiental em 2026-12-02):** decorações próprias em `DECOR_TYPES`; a carroça usa o modelo da carroça-base com fardos de feno. `incendiar_carroca_feno` conserva o dano de contato de feno (`1d4`) e o bloqueio do objeto. Fogo direto ou uma zona de chamas ortogonalmente adjacente por uma rodada acende a carroça; ela não espalha fogo para outras decorações. A zona `chamas_piche` marcada `carroca_feno` troca `image`/`model3d` ao passar da etapa de feno (rodadas 1–2) para fogo total (rodadas 3–4), quando causa 2 de dano de fogo a cada criatura terrestre em qualquer uma das oito casas ao redor da pegada, uma vez no início do turno da criatura. No começo da rodada 5 remove a carroça e anuncia `fuligem`. Assets/fonte Blender: `assets/objetos/{espantalho,carroca_feno}.*` e `tools/create_espantalho_carroca_feno.py`.
> **Fontes de fogo em decorações (2026-12-02):** `chama_viva`, `geiser_lava`, `fogueira`, `pira_chamas` e `brasa_chao` acendem decorações inflamáveis nas quatro casas ortogonais ao redor: monte de feno, chão de palha/capim amarelado, arbusto seco, árvore seca, choupana/cabana de palha e carroça com feno. Cada combustível usa a própria reação de fogo existente; o dano atual dessas fontes às criaturas não muda.

> **Fogo em cercas e objetos de madeira/tecido (2026-12-09):** cercas (`cerca_reta`, `cerca_curva`, `cerca_quebrada`), porteiras abertas/fechadas, barril comum/de cerveja, carroça, carrinho de entregas, caixa de ferramentas, saco de grãos, cestos e barraca de mercador queimam por estágios durante 4 rodadas (cestos/saco/caixa), 6 rodadas (cercas/porteiras/barris/carros) ou 8 rodadas (barraca). Fogo direto, fonte decorativa adjacente ou chama persistente pode iniciar a queima; objetos adjacentes podem pegar fogo na rodada seguinte. Cada peça conserva sua regra de passagem enquanto arde; ao ser consumida, some e deixa fuligem. Qualquer loot é apagado na ignição. Barris de piche/pólvora/destilado e carroça com feno mantêm suas regras próprias.

> **Mesa de química (2026-12-09; explosões externas em 2026-12-29):** fogo direto, fonte decorativa ortogonalmente adjacente ou zona persistente tocando `mesa_quimica` detona a decoração. Qualquer explosão registrada cuja área cubra a mesa também a detona. A explosão usa o centro da mesa, raio quadrado 2, dano físico `2d8` e Reflexos CD 15 para metade; remove a mesa, mostra a explosão e deixa fuligem, seguindo o padrão do barril de pólvora. Explosões encadeadas respeitam o limite de profundidade 2.
> **Barril de Piche (2026-12-02):** novo tipo independente do barril comum, com madeira enegrecida e brilhante. Fogo direto ou fogo na casa lateral detona imediatamente (3d6, área quadrada 5×5, Reflexos CD 15 para metade), consome o barril e cria uma zona `chamas_piche`. A zona começa a causar dano e aplicar a condição normal de piche em chamas na rodada seguinte, e dura quatro rodadas completas, igual à duração do piche deixado pelo Frasco de Piche. Barris adjacentes ao fogo de decorações e a zonas persistentes também detonam. Desde 2026-12-29, qualquer explosão registrada que cubra sua casa e Relâmpago que atinja diretamente a casa do barril também o detonam; explosões encadeiam outras reações de fogo. A área em chamas não duplica dano em casas já cobertas por outra zona ativa. Arte 2D e modelo 3D: `assets/objetos/barril_piche.{png,glb}`; arquivo editável e textura projetada: `assets/objetos/barril_piche.blend` e `assets/objetos/barril_piche_albedo.png`.
> **Barril de Pólvora (2026-12-02):** variante cinza e sólida 1×1. Fogo direto ou nas quatro casas laterais o detona; fontes decorativas e zonas persistentes também o acendem ao encostar. A partir de 2026-12-29, explosões explícitas cuja área cobre o barril e Relâmpago que o atinja diretamente também o detonam; barris dentro da onda podem explodir em cadeia (profundidade máxima 2). Explode com 6d6 de dano físico em área quadrada 9×9 (raio 4), Reflexos CD 15 para metade, consome o barril e deixa fuligem visual temporária na área; não deixa fogo nem causa reações de fogo encadeadas. Arte 2D/3D e fonte editável: `assets/objetos/barril_polvora.{png,glb,blend}`; textura: `assets/objetos/barril_polvora_albedo.png`.
> **Barril de Destilado (2026-12-02):** decoração sólida 1×1 com a arte/modelo normal de barril e loot interativo pelo painel de containers. Cada instância começa com 10 frascos do mesmo tipo (rum, hidromel ou absinto); item de bebida em loot autorado escolhe o tipo e sem escolha há sorteio. O fogo que atinge o barril ou encosta nas casas laterais (incluindo fontes fixas e zonas persistentes) o consome e detona: com 6–10 itens restantes, 2d6 de fogo em 5×5; com 1–5, 1d6; Reflexos CD 15 para metade. Barril vazio é inerte. Desde 2026-12-29, qualquer explosão registrada e Relâmpago que atinja diretamente a casa do barril também o ativam, mantendo as mesmas faixas. A explosão destrói o loot restante e encadeia as reações de fogo na área. Usa `assets/objetos/barril.png` e `assets/objetos/barril.glb`.
> **Espantalho em chamas (2026-12-02):** fogo direto, fontes decorativas de fogo ou zonas persistentes adjacentes acendem o espantalho. A rodada da ignição conta como a primeira de duas; no início da terceira ele é removido e deixa `fuligem_estrutura`. O efeito visual reutiliza a animação de chamas da árvore seca, sem causar dano a criaturas nem propagar fogo.

> **Templo de Alva e Luz (2026-11-03):** decoração 6×6, sólida e girável, inspirada na referência do pátio de Alva e Luz. O servidor registra PNG e GLB em `DECOR_TYPES`/`DECOR_MODEL3D`, e o catálogo do editor é gerado por `tools/export_catalog.py`. Arquivos de origem e assets: `tools/create_templo_alva_e_luz.py` e `assets/objetos/templo_alva_e_luz.{blend,glb,png}`; a prévia transparente fica em `templo_alva_e_luz_preview.png`.

> **Mesa de banquete luxuosa (2026-11-03):** decoração 2×3 girável e alta, com oito cadeiras estofadas, toalha bordô e azul, louça, talheres e três castiçais. O GLB de jogo combina a geometria em um objeto com materiais separados para reduzir draw calls; o `.blend` conserva as peças editáveis. Assets/fonte: `assets/objetos/mesa_banquete_luxo.{blend,glb,png}` e `tools/create_mesa_banquete_luxo.py`.

> **Espelho dourado (2026-11-03):** decoração de parede 1×1, girável e sem footprint caminhável. Usa moldura oval dourada com entalhes, reflexo prateado azulado e pequenos detalhes de lápis-lazúli. Arquivos: `assets/objetos/espelho_dourado.{blend,glb,png}` e `tools/create_espelho_dourado.py`; o modelo fica apoiado na face da parede pelo fluxo `special:wall`.

> **Sofá e poltrona de luxo (2026-11-03):** tipos separados e giráveis, cada um 1×2, com estrutura de nogueira, veludo bordô e filetes dourados. O sofá tem dois assentos; a poltrona inclui apoio para os pés no segundo tile. PNG e GLB são gerados pelo script `tools/create_sofa_poltrona_luxo.py`; cada GLB exporta a geometria consolidada com materiais separados.

> **Poste de iluminação (2026-11-03):** decoração 1×1, alta e girável, com base de ferro, haste forjada, lanterna âmbar e chama emissiva estática. Usa PNG/GLB próprios em `assets/objetos/poste_iluminacao.*`, gerados por `tools/create_poste_iluminacao.py`.

> **Banca de flores (2026-11-03):** decoração 1×1, alta e girável, com toldo listrado, balcão de madeira e vasos ornamentais com flores coloridas. PNG e GLB consolidados são gerados por `tools/create_banca_flores.py` em `assets/objetos/banca_flores.*`.

> **Carrinho de entregas (2026-11-03):** decoração 1×2, alta e girável, distinta da carroça 2×2. Tem duas rodas, cabos para puxar, sacos, lenha e jarro de cerâmica. Arquivos de origem e miniaturas: `tools/create_carrinho_entregas.py` e `assets/objetos/carrinho_entregas.{blend,glb,png}`.

> **Sino de anúncio (2026-11-03):** decoração 1×1, alta e girável, numa armação de madeira com telhado, campana de bronze e corda de puxar. É estático e distinto do sino ritualístico; usa `assets/objetos/sino_anuncio.{blend,glb,png}` e `tools/create_sino_anuncio.py`.

> **Igreja de Corvin (2026-11-03):** decoração 3×3, alta e girável, baseada na igreja rústica da imagem da vila: nave de pedra, telhado escuro, torre quadrada e campanário. O servidor registra PNG e GLB em `DECOR_TYPES`/`DECOR_MODEL3D`; os arquivos são gerados por `tools/create_igreja_corvin.py` em `assets/objetos/igreja_corvin.{blend,glb,png}`.

> **Quartel medieval (2026-11-03):** decoração 3×3, alta e girável, com base de pedra, enxaimel, telhado de duas águas, porta reforçada, escudo com espadas cruzadas e bandeira vermelha. O servidor registra PNG e GLB em `DECOR_TYPES`/`DECOR_MODEL3D`; os arquivos são gerados por `tools/create_quartel_medieval.py` em `assets/objetos/quartel_medieval.{blend,glb,png}`.

> **Escadaria luxuosa (2026-11-05):** decoração sólida e girável de 4×4 casas, com dois voos paralelos de degraus em mármore claro, passadeiras vinho, patamar comum e corrimões dourados; a fonte Blender `tools/create_escadaria_luxuosa.py` gera `.blend`, `.glb`, PNG de catálogo e prévia em `assets/objetos/`.

> **Torre de Alva e Luz (2026-11-03; arte 3D revisada em 2026-11-04):** decoração 2×2, alta e girável, inspirada na torre cilíndrica de pedra escura da imagem da cidade, com frestas de vigia e coroamento aberto com ameias. A revisão baseada na nova arte usa `torre_alva_e_luz_v2.png` e `torre_alva_e_luz_v2.glb`, gerados a partir da cena Blender anterior por `tools/create_torre_alva_e_luz_v2.py`; o servidor e o cliente resolvem o modelo em `DECOR_MODEL3D`/`DECOR_GLB_TYPES` e o catálogo do editor usa o PNG v2. A textura PBR está em `torre_alva_e_luz_v2_basecolor.png`; a cena original permanece preservada.

> **Água profunda e redemoinho nas reações (2026-10-14):** o estado `agua` (`_rx_estado`, qualquer
> `_water_tile_kind` fora de ponte: `agua`, `agua_profunda`, `rodamoinho`, `rodamoinho_profundo`) substituiu
> `agua_rasa` nas linhas `choque_na_poca` e `congelar_agua` (o estado `agua_rasa` segue existindo, sem uso).
> **Eletricidade** conduz pelo corpo d'água conectado inteiro (rasa + profunda + redemoinhos na mesma região;
> raio 6, teto 24, regras do choque inalteradas). **Frio** congela água profunda e redemoinho como a rasa
> (`piso_congelado`, 3 rodadas, Reflexos; a camada guarda o material de baixo e a casa volta a ele no fim), e
> `_rx_congelar_agua` chama `_liberar_presos_sem_rodamoinho()` — **congelar um redemoinho liberta quem estava
> preso** nele. Fogo derretendo esse gelo devolve a água profunda/redemoinho (a camada some). Cliente: toda água
> usa o tooltip `ui.reacao.casa.agua` (a chave `agua_fogo` saiu; o texto agora cita eletricidade e frio).
> Provado com o servidor real (raio congelante num goblin na água profunda; relâmpago por cima de rasa +
> profunda + redemoinho). Testes: `tools/test_agua_profunda_reacoes.py` (26).

> **Destaque de mira das reações (2026-10-14):** ao mirar, o mapa mostra o que VAI reagir. Módulo puro
> `ReacoesElementais.preverReacoes(state, elemento, casas)` (`src/reacoesElementais.js`) devolve, por tipo
> (`choque`, `ignicao`, `congelar`, `gas`, `derreter`), as casas da reação — ESPELHO das regras de
> `terrain_reactions.py` (`_rx_regiao` com a mesma ordem de visita, raios e tetos; zonas de gás; piche já em
> chamas não conta), e `alvosDasReacoes` devolve as casas das criaturas que sofreriam dano (choque exclui quem
> levou o golpe e quem voa; gás atinge quem voa também; degelo não machuca). **Regra de manutenção: mudou uma
> reação no servidor, mude o módulo** — `tools/test_destaque_mira.py` roda 21 cenários no motor real e no JS
> (via node) e compara as casas, inclusive nos tetos. `game.js`: `_reagePrever(casas)` (elemento por
> `_ELEMENTO_MIRA_MAGIA`: Relâmpago, Bola de Fogo, Prisão de Chamas — só a borda —, Raio Congelante; e
> `_ELEMENTO_MIRA_ITEM`: óleo, Fogo Grego, Bomba Incendiária; o Frasco de Piche não tem elemento) roda no fim de
> `_recomputarAreaMagia`, `_recomputarAreaThrow` e, para arremesso de alvo único, no hover (`_aimHoverThrow`);
> guarda `window._spellHL.reage = {tipos, alvos, texto}` (zerado em `_aimSetHighlights` e na limpeza geral). 3D:
> um pool de planos por tipo (`spellReageMeshes`, cores em `_REAGE_HEX_3D`) e um pool de anéis vermelhos
> (`spellReageAlvoMeshes`) alternados em `_aplicarSpellHL3D` — **`toggle` não aceita `null`**, passe lista
> vazia. 2D: cor, moldura pulsante, ícone e anel em `_desenharSpellHL2D`. Texto na linha de status da mira
> (`ui.mira.reage.*`, ex.: "⚡ Choque: conduz pela água (9 casas)"). Fora de escopo: ataque com arma e flecha
> incendiária. Provado no navegador (servidor isolado, piso escuro e claro). Testes:
> `tools/test_destaque_mira.py` (21) e `tools/test_destaque_mira_cliente.js` (40).

> **Tempestade de Ciclones — posicionamento por levas (2026-09-27):** o clérigo pode
> confirmar de 1 até o número de ciclones restantes em cada seleção. A primeira leva
> ativa a tempestade e inicia duração/descargas; `ciclones_pendentes` conserva a cota
> **Animação das chamas na ignição do piche (2026-10-14):** `_rx_incendiar_piche` volta a mandar o
> `spell_animation` `ignicao_piche` (`one_shot`, `tiles` = a mancha inteira, `center`/`origin` = o ponto atingido,
> `animation_id` único por ignição), que o `game.js` já desenhava por `_receberAnimacaoPrisaoChamas`
> (chamas subindo casa a casa a partir do impacto, ~1 s). Convive com o clarão `reacao_elemental` `incendio`
> (que também toca o som) e com a zona persistente `chamas_piche`. **Chamas acesas enquanto queima:** no 3D,
> `_aplicarSpellHL3D` manda as casas da zona `chamas_piche` também para `chamasVivasSet`, o pool de labaredas
> vivas (GLB Chama Viva) que a Prisão de Chamas já usava, por cima da brasa procedural do fogo persistente
> (`spellFireFx`, aditiva: sobre piso muito claro quase não aparece, por isso a labareda viva); somem quando a
> zona expira. O 2D já desenhava chamas na zona (`_desenharFogoPersistente2D`). Testes:
> `tools/test_terrain_reactions.py` [13] e `tools/test_reacoes_cliente.js`.

> **Estado publicado depois das reações (2026-10-15):** a reação só resolve ao SAIR do escopo `evento_elemental`,
> e a própria ação (arremesso, ataque, magia) manda o `game_state` ao terminar, ANTES disso: a zona de chamas do
> piche (e o terreno novo de gelo derretido, crosta, gás consumido) só chegava ao cliente no envio seguinte — o
> fogo "só aparecia depois que o herói andava". `_rx_resolver` marca `esc["mudou"]` quando um efeito rodou (a
> reação encadeada propaga ao escopo pai) e `evento_elemental` chama `_rx_publicar(esc)` ao sair: UM `push_state`
> extra, só se algo mudou, e falha de envio não derruba a ação. Só o escopo de saída publica; o caminho
> implícito (`_rx_registrar` sem escopo) não. Teste: `tools/test_terrain_reactions.py` [14].

> **Chão em chamas da Bola de Fogo com labaredas vivas (2026-10-15):** a zona residual `bola_fogo` (dano nas
> rodadas seguintes) também acende as labaredas vivas (GLB Chama Viva), porém **mais baixas** que as do piche e da
> Prisão. A fábrica do pool virou `_mkFogoVivoPool(alturaMul)`: `spellLivingFlameFx` (altura 1: piche, Prisão) e
> `spellLivingFlameBaixoFx` (altura `BOLA_FOGO_ALTURA_CHAMA` = 0,55, ajuste fino em UM número). `fx.alturaMul`
> escala o pulso do GLB, a subida das brasas e a altura das línguas em `_animarChamasVivasPersistentes3D` (que
> percorre os dois pools). Casa que já tem labareda cheia (piche sob a Bola) não duplica com a baixa. A brasa
> procedural (`spellFireFx`) continua por baixo. 3D só; o 2D já desenhava chamas nessa zona. Teste estático em
> `tools/test_reacoes_cliente.js`.

> restante para os próximos turnos, acessível no painel de ações e na aba Magias. Cada
> leva soma ciclones à zona, preserva os IDs já colocados e rejeita footprints ocupados.
> A tempestade parcialmente posicionada continua ativa, pode ser movida/encerrada e
> expira normalmente; a prévia sem nenhuma colocação ainda exige uma leva inicial.

> **Tempestade de Ciclones — criaturas grandes (2026-09-27):**
> `_tempestade_aplicar_ciclone` resolve cada ciclone que cruza qualquer casa do footprint
> do alvo, com um teste de Reflexos e dano por ciclone a cada rodada. Perda de movimento
> **Estado publicado depois das reações (2026-10-15):** a reação só resolve ao SAIR do escopo `evento_elemental`,
> e a própria ação (arremesso, ataque, magia) manda o `game_state` ao terminar, ANTES disso: a zona de chamas do
> piche (e o terreno novo de gelo derretido, crosta, gás consumido) só chegava ao cliente no envio seguinte — o
> fogo "só aparecia depois que o herói andava". `_rx_resolver` marca `esc["mudou"]` quando um efeito rodou (a
> reação encadeada propaga ao escopo pai) e `evento_elemental` chama `_rx_publicar(esc)` ao sair: UM `push_state`
> extra, só se algo mudou, e falha de envio não derruba a ação. Só o escopo de saída publica; o caminho
> implícito (`_rx_registrar` sem escopo) não. Teste: `tools/test_terrain_reactions.py` [14].

> **Chão em chamas da Bola de Fogo com labaredas vivas (2026-10-15):** a zona residual `bola_fogo` (dano nas
> rodadas seguintes) também acende as labaredas vivas (GLB Chama Viva), porém **mais baixas** que as do piche e da
> Prisão. A fábrica do pool virou `_mkFogoVivoPool(alturaMul)`: `spellLivingFlameFx` (altura 1: piche, Prisão) e
> `spellLivingFlameBaixoFx` (altura `BOLA_FOGO_ALTURA_CHAMA` = 0,55, ajuste fino em UM número). `fx.alturaMul`
> escala o pulso do GLB, a subida das brasas e a altura das línguas em `_animarChamasVivasPersistentes3D` (que
> percorre os dois pools). Casa que já tem labareda cheia (piche sob a Bola) não duplica com a baixa. A brasa
> procedural (`spellFireFx`) continua por baixo. 3D só; o 2D já desenhava chamas nessa zona. Teste estático em
> `tools/test_reacoes_cliente.js`.

> **Estado publicado depois das reações (2026-10-15):** a reação só resolve ao SAIR do escopo `evento_elemental`,
> e a própria ação (arremesso, ataque, magia) manda o `game_state` ao terminar, ANTES disso: a zona de chamas do
> piche (e o terreno novo de gelo derretido, crosta, gás consumido) só chegava ao cliente no envio seguinte — o
> fogo "só aparecia depois que o herói andava". `_rx_resolver` marca `esc["mudou"]` quando um efeito rodou (a
> reação encadeada propaga ao escopo pai) e `evento_elemental` chama `_rx_publicar(esc)` ao sair: UM `push_state`
> extra, só se algo mudou, e falha de envio não derruba a ação. Só o escopo de saída publica; o caminho
> implícito (`_rx_registrar` sem escopo) não. Teste: `tools/test_terrain_reactions.py` [14].

> **Chão em chamas da Bola de Fogo com labaredas vivas (2026-10-15):** a zona residual `bola_fogo` (dano nas
> rodadas seguintes) também acende as labaredas vivas (GLB Chama Viva), porém **mais baixas** que as do piche e da
> Prisão. A fábrica do pool virou `_mkFogoVivoPool(alturaMul)`: `spellLivingFlameFx` (altura 1: piche, Prisão) e
> `spellLivingFlameBaixoFx` (altura `BOLA_FOGO_ALTURA_CHAMA` = 0,55, ajuste fino em UM número). `fx.alturaMul`
> escala o pulso do GLB, a subida das brasas e a altura das línguas em `_animarChamasVivasPersistentes3D` (que
> percorre os dois pools). Casa que já tem labareda cheia (piche sob a Bola) não duplica com a baixa. A brasa
> procedural (`spellFireFx`) continua por baixo. 3D só; o 2D já desenhava chamas nessa zona. Teste estático em
> `tools/test_reacoes_cliente.js`.

> e de ação permanece agregada; uma falha preserva a perda de ação mesmo se outro ciclone
> for evitado na mesma rodada.

> **Ferrão dos Charcos — pântano (2026-09-27):** Jovem, Adulto e Ancião carregam
> `ignora_pantano` na passiva `movimento_aquatico`. O servidor consulta a exceção ao
> montar movimento no início do turno e ao entrar no pântano; `src/gameState.js` também
> a espelha no alcance/caminho previsto. Água e água profunda continuam usando a regra
> existente de movimento aquático. Catálogo do editor sincronizado em
> `tools/editor_catalog.js`.

> **Crocodilo Jovem — deslocamento aquático (2026-09-27):** habilidade passiva
> `movimento_agua_sem_penalidade` marca `ignora_penalidade_agua`; servidor e previsão
> do cliente cobram custo normal em Água e Água Profunda. O ID não ativa a imunidade
> separada a redemoinhos (`_ignora_rodamoinho`).

> **Jacaré (ND 2):** ficha nativa em `MONSTER_DEFS` reutiliza a IA específica
> `crocodilo_jovem` para perseguição, agarrão, mandíbula automática e arrasto; seu
> dano automático vem de `special_abilities[].damage`. `image: "jacare"` seleciona
> `assets/pawns/monstros/jacare/jacare.png` em 2D e
> `assets/models3d/monstros/jacare.glb` em 3D. Catálogo sincronizado com
> `python tools/export_catalog.py`.

> **Veneno Ensaio sobre a Cegueira — alvos monstros (2026-09-27):** cegueira parcial
> e total agora afetam a percepção e o raio de visão dos monstros através dos mesmos
> campos de efeito usados para heróis; a IA também recusa ataques marcados à distância
> enquanto estiver cega. A cegueira reaplicada após falha no reteste de Fortitude começa
> a contar no próximo turno do alvo, sem perder uma rodada no mesmo processamento.

> **Editor em inglês — Fase 0 (infraestrutura, 2026-09-28):** o editor (`tools/editor.html`)
> carrega o motor de idioma do jogo (`src/lang/*.js` + `src/i18n.js`) e a cola
> **`tools/editor_i18n.js`**: `t()` global, `nomeCat(família, id, padrão)` (nome de catálogo
> pelo id; sem chave → nome do autor), `data-i18n`/`-title`/`-ph` na moldura, idioma em
> `localStorage["lfh_lang"]` (a MESMA chave do jogo — só compartilha se o editor for aberto pelo
> servidor, não por `file://`) e `trocarIdioma`, que reaplica a moldura e chama
> `setTab(window._abaAtualEditor, true)`. O 2º argumento (`soRedesenhar`) faz a aba Cenas
> redesenhar sem recarregar do servidor e chama o `sincronizar()` dos editores de Criaturas e
> Itens antes do `render()` — eles guardam texto digitado só no DOM até salvar, e o redesenho o
> apagaria. **Aba nova com formulário que só lê os campos ao salvar precisa de um
> `sincronizar()` do mesmo jeito.** Seletor 🌐 `#ed-lang` na barra. Dicionário à mão
> **`src/lang/editor.js`** (`ui.editor.<aba>.<slug>`; moldura em `ui.editor.topo.*`). Rótulo
> com campo dentro leva o texto num `<span data-i18n>` (há checagem de `data-i18n` com filhos).
> Texto que o código troca em runtime também usa `t()` (o botão "Testar como Mestre").
> **Placar:** `tools/test_editor_idioma.py` ([4] por arquivo/função, `FECHADAS` cobradas —
> hoje 1.204 textos; [5] `t` local que sombreia o global — renomeie antes de migrar o arquivo).
> Cola testada em `tools/test_editor_i18n.js`. Próximas fases, uma aba por vez: Masmorra (a
> barra de ferramentas é montada uma vez por `buildToolbar()` e precisa ser remontada na troca)
> → Criaturas → Itens → Cidade → pequenas; por último as mensagens do servidor ao editor.
> Spec/plano em `docs/superpowers/{specs,plans}/2026-09-28-editor-em-ingles*`.

> **Editor em inglês — Fase 1 (aba Masmorra, 2026-09-28):** `tools/editor.js` fechado no placar
> (`FECHADAS = {"editor.js"}` em `tools/test_editor_idioma.py`; 304 textos → 0). Chaves em
> `src/lang/editor.js` sob `ui.editor.masmorra.<área>.<slug>` (`barra`, `painel`, `valid`,
> `armadilha`, `design`, `salvar`, `status`…) + `ui.editor.material.*` e `ui.editor.masmorra.direcao.*`.
> **Estruturas de módulo guardam id, não texto:** `TOOLS` (grupos `tiles`/`entidades`/`acoes`),
> `LOOT_ITEM_GROUPS` (o agrupamento de `lootItemCategory` decidia por texto em português — agora
> por id, com `semAcento`), `HERO_SPAWN_META`, `LICAO_VERBOS` (só `{v}`), `CURSE_CATEGORIES` e o
> rótulo de visão (`visaoRotulo`) resolvem o texto na hora de desenhar. Nome de catálogo por
> `nomeCat(família, id, padrão)` (armadilhas, itens de loot/recompensa, venenos, classes);
> descrição por `descCat` (novo, em `editor.js`); material por `nomeMaterial`. A barra é montada
> uma vez, então `setTab(tab, true)` chama `buildToolbar()` antes do redesenho. 50 `t` locais que
> sombreavam o tradutor foram renomeados. **Fica em português de propósito:** conteúdo autoral
> (nomes de sala, textos de fala, itens/monstros do editor) e os nomes de catálogo que não têm
> chave nenhuma no dicionário do jogo (ex.: armas colossais, Armadura Rúnica, Grotão) — lacuna do
> `gerar_vocabulario.py`, não do editor. Conferido no navegador em inglês: 136 painéis de
> entidade sem erro; trocar o idioma preserva a seleção e o texto digitado. Plano em
> `docs/superpowers/plans/2026-09-28-editor-em-ingles-fase1-masmorra.md`.

> **Visão compartilhada entre heróis (2026-09-30):** opção para cada jogador ver também o que os
> outros heróis do grupo enxergam. **Duas chaves:** o anfitrião **permite** (campo da sala
> `visao_compartilhada_permitida`, padrão `True`, mensagem `set_visao_compartilhada {enabled}` só
> do anfitrião — molde do limite de tempo por turno; salvo no jogo salvo e enviado no `game_state`
> e no `city_state`) e cada jogador **liga** a sua no painel ⚙️ → **Configurações de jogo** (caixa "👁️ Visão compartilhada",
> seção expansível que também contém o limite de tempo por turno e `Atravessar aliados` (opção da sala, só o anfitrião altera); preferência pessoal em
> `localStorage["lfh_visao_compartilhada"]`, padrão desligada; botão do anfitrião logo abaixo,
> `_refreshVisaoCompartilhadaOption`, chamada onde o limite de tempo já se atualiza). **Cálculo num
> ponto só:** `computeVisionSet` (`game.js`) soma, com o raio e a linha de visão de cada um, os
> heróis de `GS.heroisVisaoCompartilhada(state, myPid, ativa)` (puro): vivos, dentro da masmorra,
> fora o próprio; nada se o **seu** herói estiver cego. `_sombraObjetos` tira da penumbra as casas
> que um aliado vê. **Só a visão muda:** atacar/mirar seguem exigindo a linha de visão do seu
> herói (servidor); monstro escondido segue escondido. Servos e elemental **já** compartilhavam
> visão com todos (`_live_reveal_tiles`, raio 2, campo `revealed`) e seguem assim; o **prisioneiro
> resgatado** passou a entrar nessa mesma soma. Provado no navegador com dois jogadores (54 → 109
> casas visíveis para a Ana com a Bia a 29 casas). Testes: `tools/test_visao_compartilhada.py` (14)
> e `tools/test_visao_compartilhada_cliente.js` (15, roda o `computeVisionSet` real). Spec em
> `docs/superpowers/specs/2026-09-30-visao-compartilhada-design.md`.

> **Voar por cima depende do porte (2026-09-30):** a altura mínima para passar (e parar) por
> cima de algo deixou de ser fixa em 2 quadrados e passou a seguir o **porte de quem está
> embaixo** — `ALTURA_SOBREPOR_POR_PORTE`/`altura_para_sobrepor(porte)` (server.py, ao lado das
> constantes de altura; 2 pontos = 1 quadrado): minúsculo/pequeno/médio **1 quadrado**, grande
> **2**, enorme **3**; herói e porte ausente contam como médio. O campo `porte` é o MESMO que já
> escalava a miniatura (Editor de Criaturas). A diferença é medida contra a altura de quem está
> embaixo (se também voa), nos dois sentidos, em `_pode_compartilhar_casa_voando`. **Servos
> animados** deixaram de bloquear sempre (`_animado_em(..., actor=)`). **Objetos:** sem campo
> novo — objeto **baixo** conta como médio e **alto** como grande (`_voo_sobre_objeto`, lendo
> `_decor_tall_tiles`); vale em `handle_move` e `_monster_can_occupy` mesmo sem "ignora
> obstáculos em voo", que continua sendo a única forma de atravessar parede, porta e escombros.
> **Descer** sobre algo que deixaria de ser sobrevoado é recusado em `handle_alterar_altura`
> (`_pode_descer_ate`/`_sobreposicao_valida`, erro `erro.algo_embaixo_impede_descer`) — antes era
> possível pousar dentro de outra criatura. Cliente (`src/gameState.js`) espelha a tabela
> (`alturaParaSobrepor`, `_vooSobreObjeto`) nas casas azuis e no caminho; de quebra o
> `bfsReachable` passou a mandar o ator a `_occupiedSet` — sem isso as casas azuis nunca
> mostravam o caminho por cima de criaturas, embora o `findPath` aceitasse. Testes:
> `tools/test_voo_por_cima.py` (43) e `tools/test_voo_por_cima_cliente.js` (44), com a mesma
> tabela de casos; `test_voo_altura` atualizado para a regra nova.

> **Atravessar aliados (2026-09-30):** opção da sala que **só o anfitrião** liga (painel ⚙️,
> botão "🚶 Atravessar aliados", `_refreshAtravessarOption` chamada junto da visão
> compartilhada; campo `atravessar_aliados`, padrão desligado, no `game_state`/`city_state` e no
> jogo salvo; mensagem `set_atravessar_aliados`). Ligada, um **caminho** — `move_path` do herói e
> as novas `mover_animado_caminho`/`mover_prisioneiro_caminho` — pode cruzar a casa de herói,
> servo animado/elemental ou prisioneiro liberto, mas **nunca terminar** nela:
> `_destino_livre_ou_avisa` confere a última casa antes de andar (`erro.o_destino_esta_ocupado`),
> cada passo vai pelo handler de 1 casa com `_atravessar=True`, e um caminho interrompido em cima
> de alguém (armadilha, movimento acabou, queda) volta à última casa livre (`_recuar_para`, com
> `entity_step`). Passo isolado (setas) para dentro de aliado segue recusado. O "comandar" dos
> servos (passo a passo, guloso) só entra em casa de aliado com mais de 1 de movimento e recua se
> terminar em cima. Ocupante do grupo = `_ocupante_do_grupo_em` (respeita o sobrevoo por porte).
> Monstros — inclusive sob Comando/Dominar — e o prisioneiro **ainda preso** bloqueiam sempre.
> **Correção junto:** o prisioneiro passou a ocupar a casa também para os heróis (antes um herói
> podia parar em cima dele) e para a colocação de servos (`_tile_livre_para_animado`). Cliente:
> `_occupiedSet` põe as casas de aliado em `occ.aliados` com a opção ligada — `_walkable` as
> cruza, `bfsReachable` não as pinta de azul e `findPath` nunca termina nelas (nem no parcial);
> os cliques de servo/prisioneiro mandam o caminho inteiro (`GS.moverAnimadoCaminho`/
> `moverPrisioneiroCaminho`). Provado no navegador com duas jogadoras: desligada, o caminho da Bia
> contorna a Ana (4 passos); ligada, passa por ela (2 passos) e terminar em cima é recusado.
> Testes: `tools/test_atravessar_aliados.py` (28) e `tools/test_atravessar_aliados_cliente.js`
> (29). Spec em `docs/superpowers/specs/2026-09-30-atravessar-aliados-design.md`.

> **Animação da armadilha de teletransporte (2026-09-30):** `server.py` emite
> `armadilha_teleporte` com origem, alvo e resultado efetivo (resistiu/saída bloqueada ou
> teleportado e destino); `src/gameState.js` encaminha como `armadilhaTeleporte`. No cliente,
> `_receberDisparoTeletransporte` inicia o glifo na origem a partir de `armadilhaDisparo` e
> `_receberResultadoTeletransporteArmadilha` resolve o efeito: falha/resistência desfaz o glifo;
> sucesso desenha recomposição arcana e partículas no destino. Em 2D e 3D, o caminho entre as
> casas só aparece quando ambas são visíveis para aquele cliente; origem e destino são filtrados
> separadamente pela visão atual. Regras de save, saída e movimento permanecem no servidor.
> O sucesso agenda `sfx('teleporte')` para acompanhar a chegada; resistência e saída bloqueada
> ficam sem efeito sonoro de teletransporte. A amostra original `assets/sfx/combate/teleporte.ogg`
> foi criada por síntese procedural e está registrada em `assets/sfx/LICENCAS.md`.

> **Animação da Armadilha de Maldição:** `armadilha_disparo` inicia uma runa violeta
> na casa visível e elos que sobem em espiral ao redor do peão, em 2D e 3D. Após o
> teste autoritativo, `armadilha_impacto` informa `sucesso` e se a maldição foi
> aplicada: resistência (ou falha sem efeito aplicável) rompe os elos em partículas
> claras; maldição aplicada fecha os elos e revela uma caveira breve. O resultado
> visual é público, mas não contém o tipo de maldição. Mecânica, save e estado da
> maldição continuam no servidor; o renderer respeita a visão de cada cliente.

> **Botas Velozes no inventário:** `SHOP_MERCHANT` declara o item `boots` no
> slot `boots`, e `_slot_category_for_item`/`_slotCategoryForItem` reconhecem
> seu ID mesmo em cópias legadas com `item_slot="item"`. `restore_character`
> migra Botas Velozes já equipadas em `item1`/`item2` para `gear.boots` se o
> espaço estiver livre; assim o slot genérico volta a ficar disponível. O
> bônus de velocidade continua sendo aplicado pelo efeito `spd` do equipamento.

> **Seleção retangular no editor de masmorras:** `tools/editor.js` permite
> arrastar uma moldura na ferramenta Selecionar; `Shift` inicia a moldura mesmo
> sobre um objeto. Arrastar dentro da moldura move o bloco. O menu contextual e
> Ctrl+C/X/V copiam, recortam e colam terreno, materiais, elevações, salas e
> entidades inteiras, preservando offsets e remapeando IDs e vínculos internos.
> Recortes parciais de salas/footprints e destinos fora do mapa ou ocupados são
> recusados. O menu contextual oferece Apagar área selecionada quando o clique direito
> ocorre dentro da seleção; a ação apaga terreno e entidades inteiras contidas nela. Após
> colar por menu ou Ctrl+V, a seleção e a prancheta são limpas e a moldura some. A região copiada leva também as alturas manuais de parede (`alturas_parede`), no deslocamento certo.

> **Quadro das lições de resistência e vulnerabilidade:** `fala_res` e `fala_vuln`
> usam a cena ilustrada `assets/tela de transição/tutorial/mestre_resistencia_vulnerabilidade.png`.
> A janela mantém a largura normal de 330 px e a área de cena padrão de 126 px; a classe
> `aula-dano` só ajusta o enquadramento vertical da imagem. Não reutilizar a antiga classe
> `cena-esqueletos`, que ampliava essas lições para 620 px sem necessidade.

> **Diário dos Aventureiros (2026-10-11):** cada save de campanha tem
> `adventurer_journal = {missions:[], items:[]}`. A chave de missão é o par
> `(adventure_id, stage_index)`; saídas descobertas entram em `exit_ids` sem duplicar,
> e `complete` só muda depois de `handle_encerrar_missao` passar pelas guardas
> autoritativas. `_discover_route_exits` registra rotas parciais. Itens só entram no
> diário quando uma campanha autoriza explicitamente o evento
> `_trigger_campaign_scene("key_item_obtained", item_id)`. Não reconstruir datas ou
> aquisições que o save antigo não comprova. A migração `ensure_campaign_schema`
> reconstrói progresso confirmado de missão/rota e inclui o diário nos checkpoints;
> não confundir com o `journal` técnico da campanha.
>
> O painel de Refúgio (`_renderRefugioPainel`) oferece o botão nativo do livro. O
> payload `refugio_state` contém o histórico compartilhado em `adventurer_journal`,
> sem dados de bestiário. `open_adventurer_diary` exige jogador membro, na cidade e
> Refúgio desbloqueado, e responde apenas ao PID solicitante com missões, itens e o
> bestiário individual. O perfil de conta guarda os abates por tipo; cada morte
> confirmada é creditada uma vez por participante, excluindo treino/teste. Nenhum
> contador ou nível do bestiário entra em `game_state` ou em broadcasts. O clique
> direito pede explicitamente o nível de conhecimento do monstro; o
> servidor valida a visibilidade e responde só ao PID solicitante.
>
> Política de conhecimento canônica: `_bestiary_reveal_entry` retorna só dados
> permitidos. Com 15 abates, resistências/imunidades/vulnerabilidades/redução; com
> 30, ataques, tipos/alcances, atributos e testes; com 50, habilidades especiais e
> CDs. Enquanto houver um Bardo vivo dentro da masmorra, qualquer jogador pode
> inspecionar monstros visíveis com clique direito e receber a ficha completa
> (nível 3); Bardos mortos ou fora da masmorra não concedem o benefício. A inspeção
> continua sujeita à visibilidade do grupo e responde ao PID solicitante. Em 2D e
> 3D, o pointerup direito sem arrasto identifica o modelo do monstro por raycast;
> arrastar continua movendo a câmera. Hover continua compacto. Áreas efetivamente atacáveis
> ficam vermelhas e as que exigem movimento ficam verdes, filtradas pela visão.
> Ficha do diário e inspetor não devem reimplementar os marcos nem mostrar campos
> ocultos antes da autorização.

### Grimório do Mago (2026-10-17)

`effect: "grimoire"` ocupa `gear.off_hand`, aceita somente `mage` e guarda IDs
fixos em `magic_ids`. O servidor une esses IDs às magias visíveis enquanto o
livro está equipado, sem gravá-los em `magias_conhecidas`; `handle_magia` ainda
exige círculo disponível, implementação ativa e um slot normal livre. A ficha
marca as cartas de grimório e deixa desativadas as magias sem slot ou ainda em
desenvolvimento. O mercador vende um livro de 1º círculo por magia de Mago, a
75 moedas cada; grimórios de 2–3 magias são achados raros em baús (6% no baú
procedural), com preço de referência de 75 moedas por magia de 1º círculo,
dobrado a cada círculo. O molde `grimorio_bau` é materializado com conteúdo
aleatório fixo ao criar o baú; o editor o recebe pelo catálogo exportado.
Ícone: `assets/itens/grimorio.png`. Regressões: `tools/test_grimorio.py` e
`tools/test_grimorio_cliente.js`.

**Breviário Sagrado (2026-12-08):** usa `effect: "grimoire"` e `gear.off_hand`,
mas é exclusivo do Clérigo e só libera magias cujo catálogo inclui `cleric`.
Há uma oferta individual por magia de 1º, 2º e 3º círculos, com os preços
comuns por círculo (75/300/1.000 moedas). Os de 1º círculo entram na aba
Livros de Magia de todos os mercados; os de 2º e 3º círculos ficam na aba
Equipamentos do Templo de Alva e Luz. Todos os templos mostram a aba
Equipamentos, que lista itens com `item_slot` no estoque local; serviços ficam
na terceira aba. Ícone: `assets/itens/breviario_sagrado.png`. O livro equipado
concede apenas a magia fixa listada e usa espaços normais de conjuração.

### Poção de Invisibilidade (2026-10-17)

`pocao_invisibilidade` é vendida por 60 moedas nos quatro templos. Beber usa
ação bônus e consome o frasco; a invisibilidade dura 6 rodadas fixas. O efeito
usa `_executar_invisibilidade` e os mesmos estados/regras da magia: atacar ou
lançar outra magia quebra a invisibilidade, e o efeito expira no início do
sexto turno do usuário. Beber outra poção durante o efeito reinicia os 6 turnos,
como recastar a magia. Ícone: `assets/itens/pocao_invisibilidade.png`.
Regressão: `python -X utf8 tools/test_potions.py`.

### Bote da Serpente (2026-10-17)

`bote_da_serpente` é vendido por 150 moedas nos quatro templos e usa ação
bônus. Qualquer herói recebe `1d4+1` de Destreza por `1d6+4` rodadas. O servidor
usa `_apply_attribute_delta`, atualizando os derivados armazenados (CA, Reflexos
e ataque das classes de Destreza); dano, finesse, iniciativa, visão e testes
consultam a Destreza atual. A ordem de iniciativa da rodada já montada permanece
fixa; a pontuação atualizada vale quando a iniciativa for calculada novamente.
Ao expirar, o delta é removido. Repetir a poção renova a duração sem rerrolar
nem acumular o bônus. Ícone transparente: `assets/itens/bote_da_serpente.png`.
Regressão: `python -X utf8 tools/test_potions.py`.

### Elixir do Cavalo de Ferro (2026-10-17)

`elixir_cavalo_ferro` é vendido por 180 moedas nos quatro templos e usa ação
bônus. Qualquer herói recebe `1d4+1` de Constituição por `1d6+4` rodadas. O
servidor usa `_apply_attribute_delta`, atualizando Fortitude e PV máximos por
nível; o aumento positivo do máximo pode repor PV atuais, salvo quando Último
Esforço bloqueia esse top-up, e a expiração limita PV ao novo máximo. Repetir o
elixir renova a duração sem rerrolar nem acumular o bônus. Ícone transparente:
`assets/itens/elixir_cavalo_ferro.png`.
Regressão: `python -X utf8 tools/test_potions.py`.

### Sabedoria Líquida (2026-10-17)

`sabedoria_liquida` é vendida por 200 moedas nos quatro templos e usa ação
bônus. Qualquer herói recebe `1d4+1` de Inteligência por `1d6+4` rodadas. O
servidor usa `_apply_attribute_delta`, atualizando Vontade; CD das magias,
iniciativa, visão, curas que usam INT e slots de controle do Reviver quando
aplicável consultam o atributo atual. A fila de iniciativa já montada permanece
fixa até a próxima recalculação. Não concede slots normais nem magias
conhecidas. Repetir a poção renova a duração sem rerrolar nem acumular o bônus.
Ícone transparente: `assets/itens/sabedoria_liquida.png`. Regressão:
`python -X utf8 tools/test_potions.py`.

### Poção do Manto da Escuridão (2026-10-17)

`pocao_manto_escuridao` é vendida por 90 moedas nos quatro templos, usa ação
bônus e não gasta espaço de magia. Qualquer herói pode bebê-la; a duração é
`1d4` rodadas. O executor compartilhado cria a zona de raio 3 que acompanha o
usuário, concede visão no escuro a ele e usa a animação e expiração do Manto.
A poção não recebe o bônus de área do Cajado Arcano. Ícone:
`assets/itens/pocao_manto_escuridao.png`. Regressão:
`python -X utf8 tools/test_potions.py`.

### Poção de Velocidade (2026-10-17)

`pocao_velocidade` é vendida por 120 moedas nos quatro templos e usa ação
bônus. Ao beber, consome o frasco e chama `_executar_velocidade` com duração
`1d4+1`, compartilhando com a magia o movimento dobrado, uma ação principal
extra por turno, animação e expiração. A ação extra renova no turno seguinte;
cada ação ainda paga seu custo normal. Ícone: `assets/itens/pocao_velocidade.png`. **Ação extra no cliente:** o cliente só libera ataque e habilidades quando `action_done` é falso, então `_game_state_payload` envia `action_done: false` e `acao_extra_disponivel: true` enquanto a ação extra de Velocidade ou Oportunidade ainda não foi gasta (o estado do servidor não muda; `_acao_bloqueada` a consome na ação seguinte). Teste: `python -X utf8 tools/test_acao_extra_estado.py`. **Duração e movimento (2026-11-25):** a rodada do cast não conta (`velocidade_nova` impede que o 1º início de turno seguinte desconte a duração), então `dur` rodadas valem `dur` turnos com o efeito, e o movimento que resta no turno do cast também dobra (só se o efeito não estava ativo; recast não dobra de novo). Vale para a magia Velocidade e para a poção (`_executar_velocidade`). Teste: `python -X utf8 tools/test_velocidade_duracao.py`.
Regressão: `python -X utf8 tools/test_potions.py`.

### Poção de Voo (2026-10-17)

`pocao_voo` é vendida por 220 moedas nos quatro templos e usa ação bônus. Dá
controle de voo até altura 10 por 10 rodadas e usa a animação existente de Voo.
Ao expirar, se o herói mantiver o controle, pousa na casa segura mais próxima
sem dano; se estiver sem controle ou não houver piso seguro, usa a tabela de
queda existente. Magia Voo ou Bota Alada continuam sendo fontes independentes;
o descanso encerra a duração da poção. O painel de status mostra as rodadas
restantes. Ícone transparente: `assets/itens/pocao_voo.png`. Regressão:
`python -X utf8 tools/test_potions.py`.

### Lágrima da Última Luz (2026-10-26)

`lagrima_ultima_luz` é consumível de `SHOP_TEMPLE` por 120 moedas, com ícone
`assets/itens/lagrima_ultima_luz.png`. `use_item` exige o alvo morto ser um herói
aliado adjacente e a ação principal ainda disponível; o item é consumido, o alvo
volta com 1 PV, limpa petrificação/veneno/fogo, e não age nesse turno. O cliente
abre a mira apenas para aliados mortos adjacentes. A ressurreição em serviço do
templo continua sendo uma opção separada na cidade.

### Poções de Resistência Elemental (2026-10-17)

São seis frascos vendidos por 80 moedas nos quatro templos: fogo, gelo,
eletricidade, ácido, água e sagrado. Qualquer herói pode beber por ação bônus;
cada frasco absorve até 10 pontos do próprio elemento por rodada durante
`1d6+4` rodadas. Elementos diferentes mantêm limites independentes; repetir o
mesmo renova a duração sem restaurar o limite já gasto naquela rodada. Quando
Proteção contra Energia cobre o mesmo elemento, magia e poção compartilham o
limite de 10 por rodada. Os limites renovam no início do turno e cada duração
expira separadamente. Ícones: `assets/itens/pocao_resistencia_<elemento>.png`.
Regressão: `python -X utf8 tools/test_potions.py`.

### Poção de Barreira Arcana (2026-10-17)

`pocao_barreira_arcana` é vendida por 110 moedas nos quatro templos e usa ação
bônus. Qualquer herói pode bebê-la; reduz 5 pontos de cada dano recebido por
`1d6+2` rodadas, sem bônus de nível. O executor, animação e expiração são os da
magia Barreira Arcana; consumir enquanto ela está ativa renova sua duração sem
acumular a redução. Pode coexistir com uma poção elemental: primeiro aplica-se
o limite elemental por rodada, depois a barreira reduz até 5 do dano restante.
Ícone: `assets/itens/pocao_barreira_arcana.png`. Regressão:
`python -X utf8 tools/test_potions.py`.

### Barreira Arcana em monstros

O Mago das Trevas pode conjurar Barreira Arcana pela IA. A redução de 5 pontos
vale para qualquer criatura com `barreira_arcana_rodadas` ativa, incluindo
monstros; o dano não pode ficar negativo. A duração avança no início do turno
do protegido tanto para heróis quanto para monstros, e ao chegar a zero remove
também `barreira_arcana_reducao`. Os funis gerais e os ataques diretos de armas
aplicam a redução antes de registrar e subtrair o dano. O efeito visual localiza
monstros pelo mesmo `target_id`. A IA prioriza erguer a barreira quando está com
metade dos PV ou menos ou quando um inimigo está adjacente, e não gasta outro
espaço enquanto ela permanece ativa. Regressão:
`python -X utf8 tools/test_barreira_arcana_monstros.py`.

### Elixir da Mira do Falcão (2026-10-17)

`mira_do_falcao` é vendido por 120 moedas nos quatro templos e usa ação
bônus. Dura `1d4+1` rodadas e concede +2 somente ao acerto com arcos e armas
arremessadas; não aumenta dano nem afeta ataques corpo a corpo ou consumíveis
arremessáveis. `_modificadores_ataque_heroi` aplica o bônus a projéteis de arco,
e `_executar_arremesso` aos arremessos de armas equipadas. Beber outra poção
renova a duração sem acumular bônus. A ficha mostra o efeito e as rodadas
restantes. Ícone transparente: `assets/itens/mira_do_falcao.png`. Regressão:
`python -X utf8 tools/test_potions.py`.

### Essência do Vento Favorável (2026-10-17)

`essencia_vento_favoravel` custa 100 moedas nos quatro templos e usa ação
bônus. Aumenta em 2 casas o alcance de arcos/bestas, armas arremessadas e
consumíveis arremessáveis por `1d6+2` rodadas. Não altera acerto ou dano; as
regras de linha de tiro, diagonal e altura continuam valendo, e a escuridão
continua limitando o alcance efetivo. Beber outra renova a duração sem acumular
alcance. Servidor e cliente mostram o alcance ampliado nos ataques e nas miras.
Ícone transparente: `assets/itens/essencia_vento_favoravel.png`. Regressões:
`python -X utf8 tools/test_potions.py`,
`node tools/test_essencia_vento_cliente.js` e
`python -X utf8 tools/test_arremessaveis_tatico.py`.

### Gole do Gigante (2026-10-17)

`gole_do_gigante` é vendido por 150 moedas nos quatro templos e usa ação
bônus. Qualquer herói recebe `1d4+1` de Força por `1d6+4` rodadas; o servidor
aplica `_apply_attribute_delta`, então acerto, dano e testes que leem Força usam
os modificadores normais enquanto a pontuação está aumentada. No início do
turno, a duração cai; ao expirar, o delta é removido e os bônus derivados são
restaurados. Beber outro durante o efeito renova a duração sem rerrolar nem
acumular o aumento. O estado é independente das proteções elementais e pode
coexistir com elas. Ícone transparente: `assets/itens/gole_do_gigante.png`.
Regressão: `python -X utf8 tools/test_potions.py`.

### Solução do Mecanismo (2026-10-18)

`solucao_mecanismo` custa 250 moedas nos mercadores e usa ação bônus. Selecionar
o item abre uma confirmação com o raio Chebyshev de 3 casas destacado em 2D/3D;
cancelar preserva item e ação. Ao confirmar, o servidor desarma sem teste as
armadilhas ativas dentro da área, incluindo as procedurais, colocáveis e as
presas a decorações/baús. O desarme concede XP normal ao grupo (dobrado para
armadilhas permanentes) e não recupera ouro nem dispara armadilhas. PNG:
`assets/itens/solucao_mecanismo.png`. Regressões:
`python tools/test_solucao_mecanismo.py` e
`node tools/test_solucao_mecanismo_cliente.js`.


### Último Suspiro (2026-10-26)

`ultimo_suspiro` custa 500 moedas, usa `assets/itens/ultimo_suspiro.png` e ocupa um dos slots `item1`/`item2`. Cada cópia equipada previne uma morte ao deixar o herói com 1 PV e consumir a cópia; duas equipadas acumulam duas proteções, consumidas uma por evento letal. Cópias na bolsa não ativam. A checagem ocorre depois da regeneração e antes de Instinto de Sobrevivência e Último Esforço; mortes forçadas ignoram a proteção. `tecnica_ultimo_esforco` passa a custar 700 moedas; a mecânica e recarga permanecem iguais.

### Refeições de grupo na taverna (2026-10-27)

`banquete_comemoracao` restaura 40 de fome e sede para cada herói por 5 moedas por herói; `grande_celebracao` restaura 75 por recurso por 12 moedas por herói. São refeições imediatas de grupo, sem limite de pedidos. O servidor calcula o total pelo número de fichas de herói (`class_id`, sem Mestre ou heróis de teste), cobra o comprador e restaura cada ficha até seu máximo normal; procurações do Solo contam separadamente. Os preços unitários são fixos e ignoram modificadores de preço da cidade. Ambas estão nas cinco tavernas.

### Portão levadiço nativo (2026-10-30)

Uma porta nativa pode receber `door_styles["x,y"] = "portao_levadico"` no mapa autorado. O estilo permanece em `DOOR`, aproveita orientação e condições existentes e não é uma decoração de chão. Para um vão com largura ajustável, `portcullis_groups["anchor_x,anchor_y"]` lista em ordem canônica `(y,x)` as casas `DOOR` contíguas do grupo, incluindo a âncora; ausência do grupo mantém compatibilidade com portões antigos de uma casa. O editor seleciona o vão arrastando pelas portas alinhadas e só aceita casas com a mesma orientação, salas e condição de abertura. `portcullis_raised` guarda uma única coordenada âncora por portão. O conjunto inteiro abre/fecha, bloqueia movimento e linha de visão, e aceita interação por qualquer trecho. Ao abaixar sobre criaturas vivas, cada criatura cujo footprint toca o vão faz Reflexos CD 13 contra 4d6 físico uma vez: sucesso recebe metade e tenta sair para um dos lados; falha recebe dano integral e fica presa. No início de cada turno preso, a criatura gasta sua ação tentando Força CD 16; sucesso escapa para um lado livre, falha causa 1d6 físico e mantém a prisão para nova tentativa no turno seguinte. A resolução considera o footprint completo e não soma dano de colisão. A primeira elevação ainda passa pela abertura nativa para destrancar/revelar a sala e despertar monstros. PNG e GLB: `assets/objetos/portao_levadico_{baixado,levantado}`; fonte Blender: `assets/objetos/portao_levadico.blend`.

O editor também oferece a ferramenta **portão**: escolha o número de casas e a direção horizontal/vertical e clique na primeira casa; uma prévia mostra o vão. `placePortcullis` cria as portas nativas e o grupo, rejeitando limites, portões existentes e trechos com salas ou condições incompatíveis. Teste: `node tools/test_portao_ferramenta.js`.

### Aba Arcos e Bestas do Ferreiro (2026-11-13)

O ferreiro exibe **Armas**, **Arcos e Bestas**, **Armaduras**, **Munição**, **Reparar** e **Vender**, nessa ordem. A aba de arcos/bestas filtra o catálogo já recebido por IDs-base: `arco_curto`, `arco_composto_curto`, `longbow`, `arco_composto_longo`, `arco_bruto_combatente`, `hand_crossbow`, `besta_duelista`, `besta`, `besta_pesada`, `besta_repetidora_patrulha` e `besta_repetidora_guerra`, incluindo IDs que começam com cada base e `_`. As 11 armas-base e suas 33 variantes de materiais ficam nessa aba; munição segue separada. As compras continuam usando `ferreiro_weapon`, sem alteração de `city_shops.json` ou do servidor. Com cenas de loja, o offset de uma aba de conversas continua aplicado a todos os índices.

### Aba Escudos do Ferreiro (2026-11-13)

O ferreiro exibe **Armaduras** e **Escudos** em abas separadas; a lista de escudos filtra `shops.ferreiro.armors` por `kind === "shield"` e inclui os 23 itens atuais: quatro bases, sete especiais e doze variantes de materiais. Armaduras filtra `kind !== "shield"`. Ambos mantêm `ferreiro_armor` como chave de compra e preservam `city_shops.json`; munição, reparo e venda seguem nos índices seguintes. Com cenas de loja, subtrair o offset da aba de conversas antes de comparar os índices relativos.

### Goblin Dual — equipamento sorteado (2026-11-16)

Ao nascer, sorteia mão principal: bordão 20%, espada curta 25%, espada longa 15%, serrilhada 10%, martelo de guerra 15%, maça 15%; secundária: adaga 90%, chicote 10%. Armadura: nenhuma 85%, couro 10%, malha 5%. Cada arma elegível rola material especial 30% separadamente (somente variantes existentes); depois cada mão rola encantamento +1 no acerto/dano com 0,5%, acumulável com material. Variantes mágicas mantêm o tipo, preço-base +500 e ficam no catálogo de loot, sem venda automática. `_configurar_goblin_dual_ataques` aplica bônus por mão, inclusive o `dmg_bonus` da serrilhada, sem somar o material das duas armas em ambos os ataques. Arremesso exclusivo da adaga usa seus bônus; 1 natural destrói a adaga e a remove dos ataques e loot. Corrosão preserva a outra mão. Equipamento sobrevivente cai no loot, preservando desgaste, material e magia; moedas mantêm 40% nenhuma, 50% duas, 10% três. Teste: `python -X utf8 tools/test_goblin_dual_equipamento.py`.

### Serrilhada em monstros (2026-11-16)

Goblin Combatente, Esqueleto Humano e Esqueleto Armadurado têm 10% de chance da arma-base `sword`. Goblin mantém as opções anteriores nos 90% restantes e reutiliza a miniatura da espada curta. Humano reduz a faixa de espada curta sem escudo de 30% para 20%; armadurado de 28% para 18%; serrilhada ocupa os 10% liberados sem escudo. As demais faixas permanecem. Goblin e armadurado conservam seus sorteios de material e o armadurado admite a serrilhada mágica +1. `_aplicar_equipamentos_monstro` soma também `dmg_bonus` para aplicar o +2 da serrilha. Humano usa seu fluxo legado com +2 no ataque correspondente e instancia a arma para corrosão/loot.

### Kobold Lanceiro — armas raras e venenos (2026-11-16)

Armas-base: lança curta 20%, adaga 20%, espada curta + escudo pequeno 20%, bordão 20%, alabarda sem escudo 10%, serrilhada + escudo pequeno 10%. Mantém 30% de material especial nas armas elegíveis. Sorteia um tipo de veneno por instância para seus 1–3 frascos: Aranha Sombria 55%, Fungo Acre 30%, Dor Escarlate 10%, Tinta do Polvo Abissal 5%. `kobold_poison_id` guarda a escolha; começa sem veneno aplicado e a IA usa os frascos pela habilidade normal. Loot de `_kobold_loot` copia o equipamento sobrevivente com material/desgaste e os frascos restantes, sem recriar a arma comum; o extra de veneno de 20% segue o tipo sorteado. Lança arremessada permanece no chão; `kobold_lance_item` começa como cópia da arma efetivamente equipada. Moedas preservadas. Conferidos 5000 spawns e os fluxos de aplicação de veneno, consumo e loot.

### Kobold Besteiro — bestas, frascos e elmo (2026-11-16)

`_configurar_kobold_besteiro_spawn` sorteia Besta de Mão 50%; Besta, Pesada, Duelista, Repetidora da Patrulha e Repetidora de Guerra 10% cada. Equipamento real comum com BAB 2 + DES 2, dano/alcance da besta; elmo de ferro independente 10% (+1 CA, loot). Carrega 1–3 frascos de um tipo sorteado por instância: Aranha Sombria 55%, Cobra Cuspidora 30%, Dor Escarlate 15%. Envenenar Virotes é ação livre: consome frasco e prepara até 10 virotes, com consumo por disparo inclusive erro; não usa as três cargas de veneno corpo a corpo. Mantém 10 virotes totais e 5% de 1d4 incendiários. `_kobold_besteiro_disparar` atende IA e Mestre: disparos separados, munição real, Disparo Duplo das repetidoras recarga absoluta 10 rodadas; ação manual `kobold_disparo_duplo` também é aceita no cliente. Bestas têm `range_shape: orthogonal`. Loot copia equipamento sobrevivente, frascos restantes e pilhas de virotes separadas por fogo/veneno (`poison_ids`), com quantidades reais; extras de 5% veneno do tipo sorteado e 5% de 1d6 incendiários preservados, moedas sem mudança. Validados 5000 spawns, erros consumindo munição, recarga no limite de rodada, uso de frascos e contagem de loot.

### Munição na mão secundária (2026-11-16)

Flechas e virotes, incluindo prata, incendiários, explosivos, mágicos e envenenados, comportam 20 unidades por pilha na mão secundária como na bolsa. `_max_ammo_stack_for` e `GS.maxAmmoStackFor` espelham o limite para esses `ammo_type`. `MAX_AMMO_STACK` continua 10 para recipientes e regras que usam essa constante (inclusive capacidade por frasco de veneno); aljavas mantêm seus limites próprios. Compra/equipar/juntar/coleta/preparo de veneno usam o helper autoritativo.

### Xamã Goblin com Maça do Voto Guardião (2026-11-16)

`_configurar_xama_voto_guardiao_spawn`: 1% de chance de substituir apenas a arma principal pela maça, preservando o restante do equipamento personalizado. Por maça sorteada: 70% comum, 9% damasco, 9% obsidiana, 10% titânio, 2% prata. Mantém BAB da ficha. `_xama_suplica_vital_apos_acerto`, chamado pelo executor comum de ataque (IA/Mestre), verifica o ID da arma efetivamente usada, posse e ausência de destruição. Após acerto, cura 1d6 no próprio xamã ou monstro aliado vivo ferido a até 2 casas com mais PV faltando; não cura criaturas hostis, mortas ou de lado diferente por dominação. Não consome recarga se ninguém precisar. Recarga absoluta 10 rodadas gravada na arma, preservada no loot com material/desgaste. Heróis continuam sujeitos à restrição de Clérigo e à escolha opcional original. Teste: `python -X utf8 tools/test_xama_voto_guardiao.py`.

### Variantes da Machadinha de Arremesso Anã (2026-11-25)

`machadinha_arremesso_ana` custa 35 moedas e mantém seu perfil: 1d6, Arremesso Bruto, alcance 3, mão secundária e uso exclusivo de Guerreiro. Variantes vendidas nos cinco ferreiros: Aço Damasco (`machadinha_arremesso_ana_aco_damasco`, 55 moedas, +1 no acerto e N=1/M=2 contra corrosão); Obsidiana de Ferro (`machadinha_arremesso_ana_obsidiana_ferro`, 55, +1 no dano e quebra no primeiro golpe corrosivo); Liga de Titânio (`machadinha_arremesso_ana_liga_titanio`, 65, sem bônus ofensivo e N=2/M=3 contra corrosão). A versão de prata já existente (`machadinha_ana_prata`) permanece a 350 moedas. PNGs: `assets/itens/machadinha_arremesso_ana_aco_damasco.png`, `assets/itens/machadinha_arremesso_ana_obsidiana_ferro.png` e `assets/itens/machadinha_arremesso_ana_liga_titanio.png`.

### Cristal Actus e Basalto Óxis (2026-12-01)

As 18 armas cortantes/perfurantes de mão têm variantes **Cristal Actus**; as 7 armas contundentes têm variantes **Basalto Óxis**. Cada variante herda o perfil e poderes da arma-base, mantém a exposição à corrosão correspondente à base e custa **300 moedas a mais**. Ambos os materiais ampliam a margem de ameaça de crítico em 1: armas de crítico natural 20 passam a 19–20; as de 19–20 passam a 18–20. Multiplicadores de crítico da arma continuam aplicados a toda a faixa. Cristal Actus usa bordas cristalinas quase transparentes fundidas ao metal; Basalto Óxis usa pedra negra polida como ônix. Há um PNG próprio para cada arma em `assets/itens/*_cristal_actus.png` ou `assets/itens/*_basalto_oxis.png`. Todas as 25 variantes estão no estoque dos cinco ferreiros e no catálogo do editor. Arcos, bestas e munição não recebem essas variantes.

### Flechas e Virotes de Cristal Actus (2026-12-01)

`flechas_cristal_actus` e `virotes_cristal_actus` são pacotes de 10, custam **60 moedas** cada e usam PNGs próprios em `assets/itens/`. O ferreiro os vende pela fonte comum `SHOP_AMMO`. Arcos aceitam as flechas; bestas aceitam os virotes, inclusive ataques de mão secundária e disparos de bestas repetidoras. Cada ataque consome um projétil mesmo quando erra. Um acerto com resultado natural 19 ou 20 é crítico; se a arma já tiver uma faixa mais ampla, vale a faixa mais ampla (menor limite natural), sem somar faixas. Efeitos que dependem especificamente de 20 natural continuam dependendo de 20. A prévia de ataque mostra a faixa crítica vigente e uma rerrolagem da Sorte preserva o limite da arma e da munição originalmente disparada. O limite do projétil é metadado `crit_min_nat_roll`, incluído na identidade de empilhamento para impedir mistura com munições de propriedades diferentes. Flechas Actus entram como última prioridade automática, para não consumir a munição especial antes das comuns; o jogador pode reordená-las no painel de autoequipar.

### Munição de Cristal de Fragmentação (2026-12-01)

`flechas_cristal_fragmentacao` e `virotes_cristal_fragmentacao` são pacotes de 10, custam **100 moedas** cada e ficam à venda em `SHOP_AMMO`. Não ampliam a margem crítica. Em um crítico, o efeito usa multiplicador **×3** na mesma parcela já multiplicada pelo crítico — dado da arma + modificador de atributo — substituindo, sem acumular, o multiplicador crítico normal da arma. Bônus fixos e dano separado (furtivo, fogo, veneno, munição) permanecem aditivos, sem multiplicação. Cada disparo consome uma unidade mesmo quando erra. `crit_damage_multiplier` fica na identidade de empilhamento e é encaminhado como `crit_multiplier_override` somente no dano do ataque crítico; a prévia indica ×3 e a Sorte preserva o modificador da munição originalmente consumida. Os PNGs transparentes mostram pontas rubi facetadas estilhaçando após perfurar: `assets/itens/flechas_cristal_fragmentacao.png` e `assets/itens/virotes_cristal_fragmentacao.png`. Flechas entram como última prioridade do autoequipar.

### Equipamento aleatório do Vampiro Jovem (2026-12-03)

O Vampiro Jovem permanece CR 5. Ao surgir, sorteia Espada Longa, Espada Bastarda ou Machado Duplo em pesos iguais; armadura: Cota de Malha 50%, Armadura de Bronze 30% ou Couro Revestido com Malha 20%; e Chicote na mão secundária com 10% independente. Cada arma/chicote/armadura rola independentemente 20% de material especial não prateado e 1% de magia +1, com os resultados cumulativos. Materiais de arma compatíveis dividem o peso igualmente entre Aço Damasco, Obsidiana de Ferro, Liga de Titânio e Cristal Actus; armaduras usam 40/40/20. O encantamento +1 é genérico e conserva perfil e material.

A CA parte de 14 (10 + DES +4) e soma a proteção equipada. Os ataques saem do item: arma principal, Chicote se houver, Mordida. Bônus de arma são aplicados apenas ao ataque correspondente; a Mordida e Drenar Vida permanecem como estavam. Espadas ameaçam crítico conforme a margem do item (19–20 na base; o Cristal Actus aumenta a margem em 1). Machado Duplo pode conceder um golpe extra em 19–20 naturais mesmo se errar; o Mestre recebe uma carga extra e a IA o executa contra o mesmo alvo se ele continuar vivo. O golpe extra não encadeia. Ao morrer, o Vampiro Jovem solta todo equipamento intacto e 30–50 moedas. Catálogo e cópias de itens por instância usam `_DUNGEON_ITEM_CATALOG` e `_aplicar_equipamentos_monstro`.

### Equipamento aleatório do Vampiro Ancião (2026-12-03)

O Vampiro Ancião permanece CR 7. Ao surgir, sorteia Espada Bastarda ou Machado Duplo em pesos iguais; armadura: Cota de Malha 50%, Armadura de Bronze 30% ou Armadura de Couro e Placas 20%. Há 20% de chance de uma peça secundária, com escolha equiprovável entre Chicote, Escudo Pequeno e Escudo Grande. Arma principal: 50% de material especial não prateado e 15% de magia +1; secundário: 30% e 10%; armadura: 20% e 5%. As rolagens são independentes, então material e magia podem coexistir. Os compostos preservam ambos os efeitos; o +1 dá +1 no acerto e dano da arma e +1 CA em armadura/escudo. A arma usa BBA +5 e Força +4; o Chicote usa o atributo declarado no item (Força +5 no catálogo atual), soma os bônus do próprio item e mantém alcance e características. A Mordida continua +8, 1d8+5, com Drenar Vida e sem bônus do equipamento. Machado Duplo mantém o ataque adicional em 19–20 natural, inclusive quando a primeira jogada erra; o ataque extra não encadeia. A CA parte de 15 (10 + DES +5) e soma os bônus da armadura e do escudo. Escudos também reduzem cada instância de dano conforme o valor e material do item, uma única vez. Ao morrer, deixa o equipamento intacto e 80–150 moedas, sorteadas uniformemente com extremos inclusivos. A ficha, PV, habilidades, salvaguardas e CR permanecem inalterados.

### Equipamento aleatório do Lorde Vampiro (2026-12-03)

O Lorde permanece CR 9 e 60 PV. Cada surgimento sorteia igualmente uma entre Cinzas Ardentes +1, +2 ou +3, Lâmina Trovejante, Espada Bastarda da Ruptura, Alabarda do Vendaval, Espada Longa comum, Espada Longa do Sangramento e Espada Bastarda do Sangramento. A variante Cinzas Ardentes +2 é registrada no catálogo e conserva os efeitos de fogo da +1, com +2 no acerto e no dano. A proteção é sorteada igualmente entre Armadura Rúnica, Armadura Completa e Armadura de Bronze da Brasa. A CA parte de 16 (10 + DES +6) e soma cada bônus equipado uma vez; a arma de duas mãos não recebe escudo. Para arma compatível, há 20% de chance de Escudo Grande da Retaliação Trovejante ou Escudo Grande do Vínculo Espinhoso, equiprováveis. O ataque de arma usa BBA +6, Força +5 e os bônus da arma; a Mordida mantém o perfil da ficha e não recebe esses bônus. A margem crítica e efeitos de sangramento, fogo, raio e ruptura pertencem ao ataque da arma equipada. A IA usa a Rajada do Vendaval se puder atingir pelo menos dois heróis alinhados; ativa a Barreira Arcana da Armadura Rúnica quando chega a 60% dos PV ou menos e sem proteção ativa; usa o Manto de Raios quando há herói ao alcance; e o Vínculo do escudo testa Vontade CD 14, transferindo 25% do dano recebido pelo Lorde ao herói que falhar durante cinco rodadas e impondo -1 ao próximo ataque desse herói. Cada habilidade usa a recarga inscrita no item e consome a ação do turno. Ao morrer, o Lorde deixa cada peça equipada intacta e exatamente 250 moedas. O escudo reduz cada instância de dano conforme seu valor, sem duplicação; CR e PV não mudam.

### Persistência durável de contas e campanhas (2026-12-07)

`LOJA` em `server.py` usa apenas arquivos locais transitórios no processo do servidor. A cópia durável da conta, conquistas, grupos, campanhas e pontos fica criptografada em IndexedDB no navegador, protegida pela senha da conta; senha e hash nunca são persistidos em claro. No login, o navegador restaura os documentos ausentes e recebe uma cópia atualizada; alterações são espelhadas às sessões autenticadas participantes. Não configurar conexão, credenciais, driver ou variável de banco no Render. Para uma conta existente, importar o backup `.json.gz` na tela inicial usando o mesmo apelido e senha. A cópia não sincroniza entre dispositivos; manter o arquivo original privado como backup.

O processo online deve permanecer com uma única instância: caches e salas ao vivo são transitórios e pertencem ao processo. Reinícios encerram salas, mas o navegador pode reconstruir a conta na próxima autenticação.

### Bolsa de Bugigangas Mortais (2026-12-09)

As quatro bolsas são itens do Ladino, ocupam `item1` ou `item2` e são vendidas nos Mercadores. `bolsa_bugigangas_pequena` custa 300 (1 tipo, até 2); `bolsa_bugigangas_simples` custa 900 (2 tipos, até 4 de cada); `bolsa_bugigangas_intermediaria` custa 1.800 (4 tipos, até 4 de cada); `bolsa_bugigangas_avancada` custa 3.000 (6 tipos, até 6 de cada). Ao desarmar com sucesso uma armadilha fabricável (`buraco` ou tipo com `formula_guild_id`), a bolsa equipada armazena uma unidade automaticamente se houver capacidade; falha crítica, baús-armadilha e mecanismos sem fórmula não entram. O estoque fica em `gear.item1/item2.trap_stock`, persiste na ficha e é mostrado no painel Criar Armadilha como `×N`. Uma carga armazenada libera o tipo mesmo sem fórmula de Guilda, custa 0 ouro e só é consumida depois da validação bem-sucedida da colocação; ação principal e custos normais de fome/sede continuam valendo. Venenos ainda são consumidos normalmente. Bolsas equipadas em ambos os slots mantêm estoques separados e somam capacidade. PNGs: `assets/itens/bolsa_bugigangas_pequena.png`, `assets/itens/bolsa_bugigangas_simples.png`, `assets/itens/bolsa_bugigangas_intermediaria.png`, `assets/itens/bolsa_bugigangas_avancada.png`.


### Sapatos do Compasso Heroico

`sapatos_compasso_heroico` custa 1.500 moedas, ocupa o slot de botas e é exclusivo do Bardo. Com a Canção Heroica ativa, concede +1 de movimento ao Bardo e amplia em 1 casa o raio da canção, tanto no alcance dos aliados quanto nas auras exibidas em 2D e 3D. Está à venda nos oito mercadores. Arte em `assets/itens/sapatos_compasso_heroico.png`.


### Botas da Mira Mortal

`botas_mira_mortal` custa 1.500 moedas e `botas_mira_mortal_superior` custa 2.500. Ambas ocupam `gear.boots`, são exclusivas do Guerreiro e concedem +1 de movimento. Quando a Mira Certeira acertar, a versão básica causa +1d4 e a Superior +2d4 de dano físico adicional, uma vez a cada 5 rodadas; a recarga só é consumida em acerto. Ambas usam `assets/itens/botas_mira_mortal.png` e estão nos oito Mercadores.


### Botas da Luz Vigilante e Botas da Guarda Radiante

As duas são exclusivas do Paladino, ocupam `gear.boots`, concedem +1 de movimento e estão nos oito Mercadores. `botas_luz_vigilante` custa 1.000 moedas e, enquanto Guerreiro da Luz estiver ativo, acrescenta +1 ao raio de visão. `botas_guarda_radiante` custa 1.800 e também acrescenta +1 de CA. Os bônus condicionais independem da distribuição da habilidade, não ocupam seus espaços de atributos nem aumentam a manutenção. Ambas usam `assets/itens/botas_guardia_radiante.png`, com bota e perneira metálica.
# Lápides de heróis mortos

Ao morrer, o servidor registra a posição da lápide em `hero_corpses` e marca
essa casa em `explored`, para que a morte deixe uma localização rastreável.
`game.js` mantém a lápide visível em 2D e 3D, mostra nome/cor nos marcadores
2D e nas placas flutuantes 3D, e oferece o botão de heróis caídos no cabeçalho. A lista separa cada herói,
mesmo quando lápides compartilham a casa, e centraliza a câmera na posição
escolhida. Ressurreição continua removendo o registro autoritativo da lápide.
A narração de morte informa coordenadas de mapa baseadas em 1. Testes de
sintaxe: `node --check game.js` e `python -X utf8 -m py_compile server.py`.
# Árvore de Folhas Secas

`arvore_folhas_secas` ocupa 1×1 e compartilha bloqueio e altura com `arvore`.
O PNG `assets/objetos/arvore_folhas_secas.png` mantém exatamente a silhueta da
miniatura original e colore as folhas em oliva/âmbar. No 3D, usa o GLB próprio
`assets/objetos/arvore_folhas_secas.glb`, derivado da árvore normal com a
textura da copa recolorida para tons marrons. Para regenerá-lo, rode
`python -X utf8 tools/create_arvore_folhas_secas_glb.py`. O motor de
reações trata o tipo com o mesmo ciclo de `arvore_seca`: ignição por fogo e
propagação, estágios 1/2/3, calor adjacente no estágio final e remoção com
fuligem após 16 rodadas. A inclusão no grupo `_rx_arvore_seca_em` faz a regra
valer também para propagação de fogo e fontes decorativas. Catálogo do editor
gerado por `tools/export_catalog.py`. Testes: `python -X utf8
tools/test_decoracoes.py` e `python -X utf8 tools/test_terrain_reactions.py`.
