// Editor visual de cidades e entradas de masmorra no mapa-múndi.
(function () {
  let config = null, loading = null, selected = null, dragging = null, scenesLoading = false, scenesLoaded = false;
  const $ = (sel, root) => (root || document).querySelector(sel);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  function fallbackConfig() {
    const catalog = window.EDITOR_DUNGEONS || [];
    return { map_image:'assets/city/varluzia - Copia.png', locations:[
      {id:'alva_e_luz', nome:'Alva e Luz', x:47.5, y:51.2}, {id:'vila_riacho', nome:'Vila do Riacho', x:45, y:42.5},
      {id:'vila_corvin', nome:'Vila de Corvin', x:55.8, y:30.8}, {id:'graciero', nome:'Graciero', x:40.3, y:31}
    ], adventures:[], dungeons:catalog.map(d => ({file:d.file, name:d.name || d.file}))};
  }
  function load() {
    if (config) return Promise.resolve(config); if (loading) return loading;
    config = fallbackConfig();
    if (!window.EDITOR_SAVE || !window.EDITOR_SAVE.loadWorldAdventures) return Promise.resolve(config);
    loading = window.EDITOR_SAVE.loadWorldAdventures().then(c => { if (c && c.locations) config = c; return config; }).catch(() => config).finally(() => loading = null);
    return loading;
  }
  const current = () => (config.adventures || []).find(x => x.id === selected) || null;
  // `sujo`: há mudança aqui ainda não salva. `velho`: o Livro gravou depois da leitura.
  let sujo = false, velho = false;
  function vigiar(root) {
    if (root._vigiado || !root.addEventListener) return;
    root._vigiado = true;
    const marcar = () => { sujo = true; };
    root.addEventListener('input', marcar); root.addEventListener('change', marcar);
    root.addEventListener('click', e => {
      const b = e.target.closest && e.target.closest('button');
      if (b && b.id !== 'worlded-save' && !b.classList.contains('worlded-marker')) marcar();
    });
  }
  function render() {
    const root = $('#world-editor-view'); if (!root) return;
    vigiar(root);
    if (velho && !sujo) { config = null; velho = false; }
    if (!config) { root.innerHTML='<p>Carregando mapa-múndi…</p>'; load().then(render); return; }
    if (!scenesLoaded && !scenesLoading && window.EDITOR_SCENES && window.EDITOR_SCENES.load) {
      scenesLoading = true;
      window.EDITOR_SCENES.load().then(()=>{scenesLoaded=true;}).catch(()=>{scenesLoaded=true;}).finally(()=>{scenesLoading=false;render();});
    }
    const a=current();
    root.innerHTML='<section class="worlded"><div class="worlded-head"><h2>🧭 Mapa do Mundo — Varlúzia</h2><p>Arraste cidades e destinos até a coordenada correta.</p></div><div class="worlded-layout"><div id="worlded-map" class="worlded-map"><img src="../'+esc(config.map_image)+'" alt="Mapa de Varlúzia"></div><aside class="worlded-panel"><button id="worlded-add" type="button">+ Adicionar destino</button><div id="worlded-form"></div><button id="worlded-save" type="button">Salvar mapa do mundo</button><div id="worlded-status"></div></aside></div></section>';
    const map=$('#worlded-map',root); (config.locations||[]).forEach(x=>marker(map,x,'city')); (config.adventures||[]).forEach(x=>marker(map,x,'adventure'));
    $('#worlded-add',root).onclick=()=>{let n=1,id; do{id='destino_'+n++;}while(config.adventures.some(x=>x.id===id)); config.adventures.push({id:id,nome:'Novo destino',x:50,y:50,fome:0,sede:0,dungeons:[],espera_retorno:{modo:'fixa',rodadas:0,dados:''},oculto_ate_liberar:false,ocultar_apos_concluir:false,revisitavel:false,outro_rota:'',requisito:{tipo:'nenhum',valor:''}});selected=id;render();};
    $('#worlded-save',root).onclick=async()=>{const status=$('#worlded-status',root);if(!window.EDITOR_SAVE||!window.EDITOR_SAVE.saveWorldAdventures){status.textContent='Ligue o servidor para salvar.';return;}status.textContent='Salvando…';
      const ES=window.EDITOR_STORY;
      // Envia a forma mínima da história (string quando é 1 slide só-texto).
      const aventuras=config.adventures.map(av=>Object.assign({},av,{
        outro_rota: av._outroRotaSt ? (ES.storyToSaved(av._outroRotaSt)||'') : (av.outro_rota||''),
        dungeons:(av.dungeons||[]).map(s=>etapaParaSalvar(s,ES))}));
      try{config=await window.EDITOR_SAVE.saveWorldAdventures(config.locations,aventuras,config.versao);sujo=false;velho=false;status.textContent='✓ Mapa salvo.';render();}catch(e){status.textContent='Erro ao salvar: '+e.message;}};
    form(root,a);
  }
  // Forma mínima de uma etapa: o que não estiver aqui se perde ao salvar o mapa.
  function etapaParaSalvar(s,ES) {
    if(typeof s==='string') return s;
    const o={file:s.file,encadear:!!s.encadear};
    if(s.completion_mode==='route_exits') { o.completion_mode='route_exits'; o.required_exit_ids=(s.required_exit_ids||[]).slice(); }
    const req=s.requisito||{};
    if(Number(req.renome_min)>0||Number(req.nivel_grupo_min)>0||String(req.item_id||'').trim()||String(req.fato||'').trim()||String(req.sem_fato||'').trim()||String(req.aventura_id||'').trim()||String(req.heroi_no_grupo||'').trim()||String(req.tambem_fato||'').trim())
      o.requisito={renome_min:Number(req.renome_min)||0,nivel_grupo_min:Number(req.nivel_grupo_min)||0,item_id:req.item_id||'',fato:req.fato||'',sem_fato:req.sem_fato||'',aventura_id:req.aventura_id||'',heroi_no_grupo:req.heroi_no_grupo||'',tambem_fato:req.tambem_fato||''};
    const i=s._introSt?ES.storyToSaved(s._introSt):s.intro;
    const u=s._outroSt?ES.storyToSaved(s._outroSt):s.outro;
    if(i) o.intro=i; if(u) o.outro=u;
    const trigger=s.scene_trigger;
    if(trigger && String(trigger.scene_id||'').trim()) o.scene_trigger={scene_id:String(trigger.scene_id).trim(),once:trigger.once!==false,requires:trigger.requires||{}};
    if(s.tesouro) o.tesouro=s.tesouro;
    if(s.premio) o.premio=s.premio;
    return o;
  }
  function marker(map,item,kind) {
    const el=document.createElement('button'), x=Number(item.x)||0,y=Number(item.y)||0; el.type='button';el.className='worlded-marker '+kind+(selected===item.id?' selected':'');el.style.left=x+'%';el.style.top=y+'%';el.innerHTML='<span>✦</span><small>'+esc(item.nome)+'</small>';el.title=item.nome;
    el.onpointerdown=e=>{dragging={item:item,el:el};el.setPointerCapture&&el.setPointerCapture(e.pointerId);e.preventDefault();};el.onclick=()=>{if(kind==='adventure'){selected=item.id;render();}};map.appendChild(el);
  }
  document.addEventListener('pointermove',e=>{if(!dragging)return;sujo=true;const map=$('#worlded-map');if(!map)return;const r=map.getBoundingClientRect(),x=Math.max(0,Math.min(100,(e.clientX-r.left)*100/r.width)),y=Math.max(0,Math.min(100,(e.clientY-r.top)*100/r.height));dragging.item.x=Math.round(x*100)/100;dragging.item.y=Math.round(y*100)/100;dragging.el.style.left=x+'%';dragging.el.style.top=y+'%';});document.addEventListener('pointerup',()=>dragging=null);
  function form(root,a) {
    const host=$('#worlded-form',root);if(!a){host.innerHTML='<p>As cidades já estão marcadas. Selecione “Adicionar destino” para criar uma entrada de masmorra.</p>';return;}
    a.dungeons=Array.isArray(a.dungeons)?a.dungeons:[];
    // Etapa: string (formato antigo) ou {file,encadear,intro,outro}. `intro`/`outro`
    // viram objetos de slides em memória (_introSt/_outroSt) e voltam à forma
    // mínima no salvar, via EDITOR_STORY.
    const ES=window.EDITOR_STORY;
    a.dungeons=a.dungeons.map(d=>{
      const st=(typeof d==='string')?{file:d,encadear:false,intro:'',outro:'',scene_trigger:null,completion_mode:'primary',required_exit_ids:[],requisito:{}}
                                    :{file:d.file,encadear:!!d.encadear,intro:d.intro||'',outro:d.outro||'',
                                      scene_trigger:d.scene_trigger&&typeof d.scene_trigger==='object'?Object.assign({},d.scene_trigger):null,
                                      completion_mode:d.completion_mode==='route_exits'?'route_exits':'primary',
                                      required_exit_ids:Array.isArray(d.required_exit_ids)?d.required_exit_ids.slice():[],
                                      requisito:Object.assign({renome_min:0,nivel_grupo_min:0,item_id:'',fato:'',sem_fato:'',aventura_id:''},d.requisito||{}),
                                      tesouro:d.tesouro,premio:d.premio,
                                      _introSt:d._introSt,_outroSt:d._outroSt};
      if(!st._introSt) st._introSt=ES.storyFromSaved(st.intro);
      if(!st._outroSt) st._outroSt=ES.storyFromSaved(st.outro);
      return st;
    });
    a.espera_retorno=Object.assign({modo:'fixa',rodadas:0,dados:''},a.espera_retorno||{});
    // História de fim de rota: objeto de slides em memória, forma mínima ao salvar.
    if(!a._outroRotaSt) a._outroRotaSt=ES.storyFromSaved(a.outro_rota);
    const catalog=config.dungeons||[];
    const dungeonName=file=>{const d=catalog.find(x=>x.file===file);return d?(d.name||d.file):file;};
    const available=catalog.filter(d=>!a.dungeons.some(s=>s.file===d.file));
    const req=a.requisito||(a.requisito={});
    const options=available.map(d=>'<option value="'+esc(d.file)+'">'+esc(d.name||d.file)+'</option>').join('')||'<option value="">Nenhuma masmorra disponível</option>';
    // Sem nenhum requisito preenchido, ocultar não faria efeito: requisito vazio
    // passa em _avaliar_requisito, então o ponto continuaria visível.
    const temReq = Number(req.renome_min)>0 || Number(req.nivel_grupo_min)>0
                || !!(req.item_id||'').trim() || !!(req.fato||'').trim() || !!(req.sem_fato||'').trim()
                || !!(req.aventura_id||'').trim() || !!(req.heroi_no_grupo||'').trim() || !!(req.tambem_fato||'').trim();
    // Rota anterior exigida: dropdown dos OUTROS destinos (mostra o nome, salva o id
    // do ponto do mapa — é o id que _avaliar_requisito procura em WORLD_ADVENTURES).
    // Um id órfão (destino removido/renomeado, ou nome digitado à mão no formato
    // antigo de texto livre) vira uma opção marcada, para não sumir em silêncio.
    const reqRota=String(req.aventura_id||'').trim();
    const outrosDest=(config.adventures||[]).filter(x=>x.id!==a.id);
    const rotaOpts=['<option value="">— nenhuma —</option>'].concat(
      outrosDest.map(x=>'<option value="'+esc(x.id)+'"'+(reqRota===x.id?' selected':'')+'>'+esc(x.nome||x.id)+' ('+esc(x.id)+')</option>'));
    if(reqRota && !outrosDest.some(x=>x.id===reqRota))
      rotaOpts.push('<option value="'+esc(reqRota)+'" selected>⚠️ '+esc(reqRota)+' — destino inexistente</option>');
    const reqRotaHTML='<label title="O ponto só libera quando TODAS as etapas do destino escolhido forem concluídas.">Rota anterior concluída<select id="we-req-adventure">'+rotaOpts.join('')+'</select></label>';
    const sceneData=window.EDITOR_SCENES&&window.EDITOR_SCENES.getData?window.EDITOR_SCENES.getData():{scenes:{}};
    const sceneOptions=Object.entries(sceneData.scenes||{}).map(([id,s])=>'<option value="'+esc(id)+'">'+esc((s&&s.name)||id)+'</option>').join('');
    const sceneList='<datalist id="worlded-scene-ids">'+sceneOptions+'</datalist>';
    const sequence=a.dungeons.map((stage,index)=>'<div class="worlded-sequence-row"><b>'+String(index+1)+'ª</b><span>'+esc(dungeonName(stage.file))+'</span><button type="button" data-stage-up="'+index+'"'+(index===0?' disabled':'')+' title="Mover para cima">↑</button><button type="button" data-stage-down="'+index+'"'+(index===a.dungeons.length-1?' disabled':'')+' title="Mover para baixo">↓</button><button type="button" data-stage-remove="'+index+'" title="Remover">×</button>'
      +'<label title="A próxima etapa começa imediatamente, sem voltar ao mapa-múndi"><input type="checkbox" data-stage-chain="'+index+'"'+(stage.encadear?' checked':'')+(index===a.dungeons.length-1?' disabled':'')+'> ⛓️ emendar na próxima</label>'
      +'<label title="Cena narrativa exibida antes de entrar nesta etapa"><input data-stage-scene="'+index+'" list="worlded-scene-ids" value="'+esc(stage.scene_trigger&&stage.scene_trigger.scene_id||'')+'" placeholder="ID da cena"> 🎬 cena de entrada</label>'
      +'<span class="worlded-stage-hist">'
      +  ES.histButtonHTML('stage-intro-'+index, stage._introSt).replace('história','abertura')
      +  ES.histButtonHTML('stage-outro-'+index, stage._outroSt).replace('história','encerramento')
      +'</span>'
      +'</div>').join('')||'<small>Nenhuma masmorra vinculada. Adicione a primeira etapa abaixo.</small>';
    const stageCompletion=a.dungeons.map((stage,index)=>{
      const dungeon=catalog.find(d=>d.file===stage.file)||{}, exits=Array.isArray(dungeon.route_exits)?dungeon.route_exits:[], selected=new Set(stage.required_exit_ids||[]);
      const req=stage.requisito||{};
      return '<div class="worlded-sequence-row"><b>Conclusão '+(index+1)+'ª etapa</b><select data-stage-mode="'+index+'"><option value="primary"'+(stage.completion_mode!=='route_exits'?' selected':'')+'>Objetivo principal</option><option value="route_exits"'+(stage.completion_mode==='route_exits'?' selected':'')+'>Objetivo + saídas obrigatórias</option></select>'
        +(stage.completion_mode==='route_exits'?'<div>'+(exits.map(ex=>'<label><input type="checkbox" data-stage-exit="'+index+'" data-exit-id="'+esc(ex.id)+'"'+(selected.has(ex.id)?' checked':'')+'> '+esc(ex.name||ex.id)+'</label>').join('')||'<small>Sem saídas configuradas; adicione-as no editor de masmorras.</small>')+'</div>':'')
        +'<details><summary>Condições para liberar esta etapa</summary><small>Todos os campos preenchidos precisam ser atendidos no mapa-múndi.</small>'
        +'<label>Renome mínimo <input type="number" min="0" data-stage-req="'+index+'" data-req-key="renome_min" value="'+Number(req.renome_min||0)+'"></label>'
        +'<label>Nível mínimo do grupo <input type="number" min="0" data-stage-req="'+index+'" data-req-key="nivel_grupo_min" value="'+Number(req.nivel_grupo_min||0)+'"></label>'
        +'<label>Item-chave (id) <input data-stage-req="'+index+'" data-req-key="item_id" value="'+esc(req.item_id||'')+'"></label>'
        +'<label>Fato/conversa <input data-stage-req="'+index+'" data-req-key="fato" value="'+esc(req.fato||'')+'"></label>'
        +'<label>Sem o fato <input data-stage-req="'+index+'" data-req-key="sem_fato" value="'+esc(req.sem_fato||'')+'"></label>'
        +'<label>Aventura concluída (id) <input data-stage-req="'+index+'" data-req-key="aventura_id" value="'+esc(req.aventura_id||'')+'"></label>'
        +'<label>Também o fato <input data-stage-req="'+index+'" data-req-key="tambem_fato" value="'+esc(req.tambem_fato||'')+'"></label>'
        +'<label>Herói no grupo <select data-stage-req="'+index+'" data-req-key="heroi_no_grupo"><option value="">(qualquer)</option>'+['warrior','mage','rogue','cleric','paladin','bard'].map(c=>'<option value="'+c+'"'+(req.heroi_no_grupo===c?' selected':'')+'>'+c+'</option>').join('')+'</select></label>'+'</details></div>';
    }).join('');
    host.innerHTML='<h3>Destino</h3><label>Nome<input id="we-name" value="'+esc(a.nome)+'"></label><div class="worlded-cost"><label>🍖 Fome<input id="we-hunger" type="number" min="0" value="'+Number(a.fome||0)+'"></label><label>💧 Sede<input id="we-thirst" type="number" min="0" value="'+Number(a.sede||0)+'"></label></div><div class="worlded-cost"><label>Espera para retornar<select id="we-wait-mode"><option value="fixa"'+(a.espera_retorno.modo==='fixa'?' selected':'')+'>Fixa (rodadas)</option><option value="dados"'+(a.espera_retorno.modo==='dados'?' selected':'')+'>Dados</option></select></label><label>Rodadas<input id="we-wait-rounds" type="number" min="0" max="99" value="'+Number(a.espera_retorno.rodadas||0)+'"></label><label>Fórmula<input id="we-wait-dice" value="'+esc(a.espera_retorno.dados||'')+'" placeholder="1d4"></label></div><label>Renome por etapa concluída<input id="we-renome-reward" type="number" min="0" value="'+Number(a.renome_recompensa==null?1:a.renome_recompensa)+'"></label><label title="Após concluir a rota, permite revisitar a última masmorra."><input id="we-revisit" type="checkbox"'+(a.revisitavel?' checked':'')+'> manter a última masmorra visitável após concluir</label><label title="Não aparece no mapa-múndi; entra-se só pelo ponto de masmorra da ilustração da cidade."><input id="we-city-only" type="checkbox"'+(a.so_na_cidade?' checked':'')+'> 🏘️ só na cidade (fora do mapa-múndi)</label><label title="Quando a última etapa for concluída, o destino some do mapa-múndi e de todas as entradas de cidade vinculadas."><input id="we-hide-completed" type="checkbox"'+(a.ocultar_apos_concluir?' checked':'')+'> 🏁 ocultar destino após concluir a rota</label><div class="worlded-cost"><span title="Aparece ao concluir la última etapa, depois do encerramento dela.">'+ES.histButtonHTML('we-outro-rota', a._outroRotaSt).replace('história','fim da rota').replace('📖','🏁')+'</span></div><div class="worlded-sequence"><b>Requisitos para iniciar a rota</b><small>Todos os requisitos preenchidos devem ser atendidos.</small><label>Renome mínimo<input id="we-req-renome" type="number" min="0" value="'+Number(req.renome_min||0)+'"></label><label>Nível mínimo do grupo<input id="we-req-level" type="number" min="0" value="'+Number(req.nivel_grupo_min||0)+'"></label><label>Item-chave (id)<input id="we-req-item" value="'+esc(req.item_id||'')+'"></label><label>Fato/conversa exigida<input id="we-req-fact" value="'+esc(req.fato||'')+'"></label><label>Sem o fato (marcador que NÃO pode existir)<input id="we-req-nofact" value="'+esc(req.sem_fato||'')+'"></label><label>Também o fato (segundo fato exigido)<input id="we-req-also" value="'+esc(req.tambem_fato||'')+'"></label>'+reqRotaHTML+'<label title="'+(temReq?'O ponto só aparece no mapa quando o requisito for cumprido.':'Preencha um requisito para poder ocultar.')+'"><input type="checkbox" id="we-hidden"'+(a.oculto_ate_liberar?' checked':'')+(temReq?'':' disabled')+'> 🕵️ ocultar no mapa até liberar</label></div><div class="worlded-sequence"><b>Rota de masmorras</b><small>A etapa 1 fica disponível. Cada etapa seguinte só libera ao concluir a anterior.</small>'+sequence+'</div>'+stageCompletion+sceneList+'<label>Adicionar masmorra<select id="we-dungeon-catalog">'+options+'</select></label><button id="we-add-dungeon" type="button"'+(available.length?'':' disabled')+'>+ Adicionar à sequência</button><button id="we-delete" type="button">Remover destino</button>';
    const sync=()=>{a.nome=$('#we-name',host).value;a.fome=Math.max(0,Number($('#we-hunger',host).value)||0);a.sede=Math.max(0,Number($('#we-thirst',host).value)||0);a.renome_recompensa=Math.max(0,Number($('#we-renome-reward',host).value)||0);a.requisito={renome_min:Math.max(0,Number($('#we-req-renome',host).value)||0),nivel_grupo_min:Math.max(0,Number($('#we-req-level',host).value)||0),item_id:$('#we-req-item',host).value,fato:$('#we-req-fact',host).value,sem_fato:$('#we-req-nofact',host).value,aventura_id:$('#we-req-adventure',host).value,tambem_fato:$('#we-req-also',host).value,heroi_no_grupo:(a.requisito&&a.requisito.heroi_no_grupo)||''};
      a.espera_retorno={modo:$('#we-wait-mode',host).value==='dados'?'dados':'fixa',rodadas:Math.max(0,Math.min(99,Number($('#we-wait-rounds',host).value)||0)),dados:$('#we-wait-dice',host).value.trim()};
      const cbH=$('#we-hidden',host); a.oculto_ate_liberar=!!(cbH&&cbH.checked&&!cbH.disabled);a.ocultar_apos_concluir=!!$('#we-hide-completed',host).checked;a.revisitavel=!!$('#we-revisit',host).checked;a.so_na_cidade=!!$('#we-city-only',host).checked;};
    host.querySelectorAll('input').forEach(x=>x.onchange=sync);
    // Preencher um requisito habilita o checkbox de ocultar na hora.
    ['#we-req-renome','#we-req-level','#we-req-item','#we-req-fact','#we-req-also','#we-req-adventure']
      .forEach(sel=>{const el=$(sel,host); if(el) el.onchange=()=>{sync();render();};});
    $('#we-wait-mode',host).onchange=sync;
    const bFim=host.querySelector('.we-outro-rota');
    if(bFim) bFim.onclick=()=>ES.openHistoryEditor(a._outroRotaSt, 'fim da rota — '+(a.nome||''), render);
    $('#we-add-dungeon',host).onclick=()=>{const file=$('#we-dungeon-catalog',host).value;if(file&&!a.dungeons.some(s=>s.file===file)){a.dungeons.push({file:file,encadear:false,intro:'',outro:'',completion_mode:'primary',required_exit_ids:[]});render();}};
    host.querySelectorAll('[data-stage-up]').forEach(btn=>btn.onclick=()=>{const i=Number(btn.dataset.stageUp);if(i>0){[a.dungeons[i-1],a.dungeons[i]]=[a.dungeons[i],a.dungeons[i-1]];render();}});
    host.querySelectorAll('[data-stage-down]').forEach(btn=>btn.onclick=()=>{const i=Number(btn.dataset.stageDown);if(i<a.dungeons.length-1){[a.dungeons[i+1],a.dungeons[i]]=[a.dungeons[i],a.dungeons[i+1]];render();}});
    host.querySelectorAll('[data-stage-remove]').forEach(btn=>btn.onclick=()=>{a.dungeons.splice(Number(btn.dataset.stageRemove),1);render();});
    host.querySelectorAll('[data-stage-chain]').forEach(cb=>cb.onchange=()=>{a.dungeons[Number(cb.dataset.stageChain)].encadear=cb.checked;});
    host.querySelectorAll('[data-stage-mode]').forEach(sel=>sel.onchange=()=>{const stage=a.dungeons[Number(sel.dataset.stageMode)];stage.completion_mode=sel.value==='route_exits'?'route_exits':'primary';if(stage.completion_mode!=='route_exits')stage.required_exit_ids=[];render();});
    host.querySelectorAll('[data-stage-exit]').forEach(cb=>cb.onchange=()=>{const stage=a.dungeons[Number(cb.dataset.stageExit)],ids=new Set(stage.required_exit_ids||[]);if(cb.checked)ids.add(cb.dataset.exitId);else ids.delete(cb.dataset.exitId);stage.required_exit_ids=Array.from(ids);});
    host.querySelectorAll('[data-stage-req]').forEach(inp=>inp.onchange=()=>{const stage=a.dungeons[Number(inp.dataset.stageReq)];if(!stage)return;stage.requisito=stage.requisito||{};const key=inp.dataset.reqKey;stage.requisito[key]=['renome_min','nivel_grupo_min'].includes(key)?Math.max(0,Number(inp.value)||0):inp.value.trim();});
    host.querySelectorAll('[data-stage-scene]').forEach(inp=>inp.onchange=()=>{
      const stage=a.dungeons[Number(inp.dataset.stageScene)], sid=inp.value.trim();
      if(!stage) return;
      if(sid) stage.scene_trigger=Object.assign({},stage.scene_trigger||{}, {scene_id:sid,once:stage.scene_trigger&&stage.scene_trigger.once!==false,requires:(stage.scene_trigger&&stage.scene_trigger.requires)||{}});
      else delete stage.scene_trigger;
    });
    a.dungeons.forEach((stage,index)=>{
      const bi=host.querySelector('.stage-intro-'+index), bo=host.querySelector('.stage-outro-'+index);
      if(bi) bi.onclick=()=>ES.openHistoryEditor(stage._introSt, 'abertura da etapa '+(index+1), render);
      if(bo) bo.onclick=()=>ES.openHistoryEditor(stage._outroSt, 'encerramento da etapa '+(index+1), render);
    });
    $('#we-delete',host).onclick=()=>{config.adventures=config.adventures.filter(x=>x.id!==a.id);selected=null;render();};
  }
  window.EDITOR_WORLD={render:render,selecionar:id=>{selected=id;},desatualizar:()=>{velho=true;},reload:()=>{config=null;sujo=false;velho=false;return load().then(render);}};
})();
