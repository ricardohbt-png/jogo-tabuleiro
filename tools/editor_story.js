"use strict";
// Editor de história em slides — compartilhado pela aba Campanha e pelo editor
// de mapa-múndi. Extraído de editor_campaign.js sem mudança de comportamento.
// O upload de mídia continua sendo window.STORY_UPLOAD (tools/story_upload.js).
(function () {

  function emptyStory() { return { slides: [], audio: null, _audioUrl: null }; }

  // string | objeto | undefined -> {slides:[{text,image,fit}], audio, _audioUrl}
  function storyFromSaved(val) {
    if (!val) return emptyStory();
    if (typeof val === "string")
      return { slides: [{ text: val, image: "", fit: "cover" }], audio: null, _audioUrl: null };
    const slides = (val.slides || []).map(s => ({
      text: s.text || "", image: s.image || "",
      fit: s.fit === "contain" ? "contain" : "cover", _url: "",
      // condição do slide (item/fato/...): o painel só edita o item, mas conserva o resto
      requisito: s.requisito && typeof s.requisito === "object" ? s.requisito : null,
      cinematica: typeof s.cinematica === "string" ? s.cinematica : "",
      video: typeof s.video === "string" ? s.video : "",
      negar: s.negar === true }));
    return { slides, audio: val.audio || null, _audioUrl: null };
  }
  // Um slide tem condição quando o requisito traz algum campo preenchido.
  function condicaoAtiva(s) {
    const r = s && s.requisito;
    return !!r && ["item_id", "fato", "sem_fato", "aventura_id", "heroi_no_grupo", "tambem_fato"].some(k => r[k]) ||
      !!r && (+r.renome_min > 0 || +r.nivel_grupo_min > 0);
  }
  // -> string (1 slide só-texto, sem áudio) | objeto | undefined (vazio)
  function storyToSaved(st) {
    const slides = (st.slides || []).filter(s => (s.text && s.text.trim()) || s.image || s.cinematica || s.video);
    if (!slides.length) return st.audio ? { slides: [], audio: st.audio } : undefined;
    if (slides.length === 1 && slides[0].text && slides[0].text.trim()
        && !slides[0].image && !slides[0].cinematica && !slides[0].video && !st.audio && !condicaoAtiva(slides[0]))
      return slides[0].text;
    const out = { slides: slides.map(s => {
      const o = {};
      if (s.text && s.text.trim()) o.text = s.text;
      if (s.image) o.image = s.image;
      if (s.cinematica) o.cinematica = s.cinematica;
      if (s.video) o.video = s.video;
      if (s.fit === "contain") o.fit = "contain";
      if (condicaoAtiva(s)) { o.requisito = s.requisito; if (s.negar) o.negar = true; }
      return o;
    }) };
    if (st.audio) out.audio = st.audio;
    return out;
  }
  function storyCount(st) { return (st.slides || []).filter(s => (s.text && s.text.trim()) || s.image || s.video).length; }

  // ── Botão de história + painel de slides ─────────────────────────────────
  function histButtonHTML(cls, st) {
    const n = storyCount(st);
    return `<button class="hist-btn ${cls}">📖 história${n ? " (" + n + ")" : ""}</button>`;
  }

  function pickFile(accept, cb) {
    const inp = document.createElement("input");
    inp.type = "file"; inp.accept = accept;
    inp.onchange = () => { const f = inp.files[0]; if (f) cb(f); };
    inp.click();
  }

  function esc(v) {
    return String(v == null ? "" : v).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function openHistoryEditor(st, ctxLabel, onChange) {
    const ov = document.createElement("div"); ov.className = "hist-overlay";
    function close() { ov.remove(); onChange(); }
    function render() {
      const n = storyCount(st);
      const audioName = st._audioFile || (st.audio ? st.audio.split("/").pop() : "");
      ov.innerHTML =
        `<div class="hist-panel">
           <div class="hist-head">
             <span class="hist-title">📖 História — ${esc(ctxLabel)}</span>
             <span class="hist-spacer"></span>
             <span class="hist-count">${n} slide${n === 1 ? "" : "s"}</span>
             <button class="hist-preview">▶ pré-visualizar</button>
           </div>
           <div class="hist-audio">
             🎵 áudio (loop)
             <button class="hist-audio-pick">${audioName ? "trocar" : "escolher"}</button>
             ${audioName ? `<span class="hist-audio-name">${esc(audioName)}</span><span class="hist-audio-x">✕</span>` : ""}
             ${st._audioStatus ? `<span class="hist-up-status">${esc(st._audioStatus)}</span>` : ""}
             <span class="hist-audio-hint">toca em loop durante a história</span>
           </div>
           <div class="hist-slides"></div>
           <button class="hist-add">＋ adicionar slide</button>
           <div class="hist-foot">
             <span class="hist-note">imagens, vídeos e áudios precisam estar na pasta <code>assets/story/</code></span>
             <button class="hist-close">fechar</button>
           </div>
         </div>`;
      const slidesHost = ov.querySelector(".hist-slides");
      st.slides.forEach((s, i) => slidesHost.appendChild(slideCard(s, i)));
      ov.querySelector(".hist-add").onclick = () => { st.slides.push({ text: "", image: "", fit: "cover", _url: "" }); render(); };
      ov.querySelector(".hist-close").onclick = close;
      ov.querySelector(".hist-preview").onclick = () => previewStory(st);
      ov.querySelector(".hist-audio-pick").onclick = () => pickFile("audio/*", f => {
        if (st._audioUrl) URL.revokeObjectURL(st._audioUrl);
        st._audioUrl = URL.createObjectURL(f); st._audioFile = f.name;
        st.audio = "assets/story/" + f.name;
        st._audioStatus = "enviando…"; render();
        window.STORY_UPLOAD.upload(f)
          .then(() => { st._audioStatus = "✓ enviado"; render(); })
          .catch(err => { st._audioStatus = "✗ " + err.message; render(); });
      });
      const ax = ov.querySelector(".hist-audio-x");
      if (ax) ax.onclick = () => {
        if (st._audioUrl) URL.revokeObjectURL(st._audioUrl);
        st._audioUrl = null; st._audioFile = ""; st.audio = null; render();
      };
    }
    function slideCard(s, i) {
      const card = document.createElement("div"); card.className = "hist-slide";
      const imgName = s._imgFile || (s.image ? s.image.split("/").pop() : "");
      const videoName = s._videoFile || (s.video ? s.video.split("/").pop() : "");
      card.innerHTML =
        `<div class="hist-thumb">${(s._url || s.image)
            ? `<img src="${esc(s._url || s.image)}" alt="">` : `<span class="hist-noimg">sem imagem</span>`}
           <div class="hist-imgname">${esc(imgName)}</div>
           ${s._upStatus ? `<div class="hist-up-status">${esc(s._upStatus)}</div>` : ""}</div>
         <div class="hist-fields">
           <div class="hist-row1">
             <button class="hist-img-pick">${imgName ? "trocar imagem" : "escolher imagem"}</button>
             <button class="hist-video-pick">${videoName ? "trocar vídeo" : "escolher vídeo"}</button>
             ${videoName ? `<span class="hist-audio-name">🎬 ${esc(videoName)}</span><span class="hist-video-x">✕</span>` : ""}
             <span class="hist-fit">
               <span class="fit-opt ${s.fit !== "contain" ? "on" : ""}" data-fit="cover">cobrir</span>
               <span class="fit-opt ${s.fit === "contain" ? "on" : ""}" data-fit="contain">inteira</span>
             </span>
           </div>
           <textarea class="hist-text" placeholder="texto do slide">${s.text || ""}</textarea>
           <div class="hist-cond" title="Deixe em 'sempre' para o slide aparecer para todos.">
             <select class="hist-cond-modo">
               <option value="">mostrar sempre</option>
               <option value="tem">só se o grupo TEM o item</option>
               <option value="nao">só se o grupo NÃO tem o item</option>
             </select>
             <input class="hist-cond-item" placeholder="id do item (ex.: anel_garra_negra)" value="${(s.requisito && s.requisito.item_id) || ""}">
           </div>
         </div>
         <div class="hist-ops">
           <span class="op-up">▲</span><span class="op-down">▼</span><span class="op-dup" title="Duplicar como próximo slide">⧉</span><span class="op-del">✕</span>
         </div>`;
      card.querySelector(".hist-img-pick").onclick = () => pickFile("image/*", f => {
        if (s._url) URL.revokeObjectURL(s._url);
        if (/\.(mp4|webm)$/i.test(f.name)) {          // vídeo escolhido no botão de imagem
          s._url = ""; s._videoUrl = URL.createObjectURL(f); s._videoFile = f.name; s.video = "assets/story/" + f.name;
        } else { s._url = URL.createObjectURL(f); s._imgFile = f.name; s.image = "assets/story/" + f.name; }
        s._upStatus = "enviando…"; render();
        window.STORY_UPLOAD.upload(f)
          .then(() => { s._upStatus = "✓ enviado"; render(); })
          .catch(err => { s._upStatus = "✗ " + err.message; render(); });
      });
      card.querySelector(".hist-video-pick").onclick = () => pickFile("video/mp4,video/webm", f => {
        if (s._videoUrl) URL.revokeObjectURL(s._videoUrl);
        s._videoUrl = URL.createObjectURL(f); s._videoFile = f.name;
        s.video = "assets/story/" + f.name;
        s._upStatus = "enviando…"; render();
        window.STORY_UPLOAD.upload(f)
          .then(() => { s._upStatus = "✓ enviado"; render(); })
          .catch(err => { s._upStatus = "✗ " + err.message; render(); });
      });
      const videoX = card.querySelector(".hist-video-x");
      if (videoX) videoX.onclick = () => {
        if (s._videoUrl) URL.revokeObjectURL(s._videoUrl);
        s._videoUrl = ""; s._videoFile = ""; s.video = ""; render();
      };
      card.querySelectorAll(".fit-opt").forEach(el => el.onclick = () => { s.fit = el.dataset.fit; render(); });
      card.querySelector(".hist-text").oninput = e => { s.text = e.target.value; };
      const condModo = card.querySelector(".hist-cond-modo"), condItem = card.querySelector(".hist-cond-item");
      condModo.value = !condicaoAtiva(s) ? "" : (s.negar ? "nao" : "tem");
      const aplicarCondicao = () => {
        const id = condItem.value.trim();
        if (!condModo.value || !id) { s.requisito = null; s.negar = false; return; }
        s.requisito = Object.assign({ renome_min: 0, nivel_grupo_min: 0, fato: "", sem_fato: "", aventura_id: "", heroi_no_grupo: "", tambem_fato: "" }, s.requisito || {}, { item_id: id });
        s.negar = condModo.value === "nao";
      };
      condModo.onchange = aplicarCondicao; condItem.oninput = aplicarCondicao;
      card.querySelector(".op-up").onclick = () => { if (i > 0) { st.slides.splice(i - 1, 0, st.slides.splice(i, 1)[0]); render(); } };
      card.querySelector(".op-down").onclick = () => { if (i < st.slides.length - 1) { st.slides.splice(i + 1, 0, st.slides.splice(i, 1)[0]); render(); } };
      card.querySelector(".op-dup").onclick = () => {
        // A cópia usa o mesmo arquivo de imagem, sem novo upload. Não copiamos
        // _url (Object URL temporária), pois ele pertence ao card original e
        // poderia ser revogado ao excluir um dos dois slides.
        st.slides.splice(i + 1, 0, {
          text: s.text || "", image: s.image || "", fit: s.fit === "contain" ? "contain" : "cover",
          _url: "", _imgFile: s._imgFile || "",
          cinematica: s.cinematica || "", video: s.video || "", _videoFile: s._videoFile || "", requisito: s.requisito ? Object.assign({}, s.requisito) : null, negar: !!s.negar
        });
        render();
      };
      card.querySelector(".op-del").onclick = () => { if (s._url) URL.revokeObjectURL(s._url); st.slides.splice(i, 1); render(); };
      return card;
    }
    render();
    document.body.appendChild(ov);
  }

  function previewStory(st) {
    const slides = (st.slides || []).filter(s => (s.text && s.text.trim()) || s.image || s.video);
    if (!slides.length) { alert("Adicione ao menos um slide com texto, imagem ou vídeo."); return; }
    let idx = 0, muted = false, audioEl = null;
    const ov = document.createElement("div"); ov.className = "spv-overlay";
    ov.innerHTML =
      `<div class="spv-img"></div><div class="spv-scrim"></div>
       <button class="spv-mute">🔊</button>
       <div class="spv-box"><div class="spv-text"></div>
         <div class="spv-nav"><button class="spv-prev">‹ Voltar</button>
           <div class="spv-dots"></div>
           <button class="spv-next">Continuar →</button></div></div>`;
    function stop() {
      if (audioEl) { try { audioEl.pause(); } catch (e) {} audioEl = null; }
      const v = ov.querySelector("video"); if (v) v.pause();
    }
    function paint() {
      const s = slides[idx] || {};
      const img = ov.querySelector(".spv-img");
      const src = s._url || s.image;
      if (src) { img.style.backgroundImage = `url("${src}")`; img.style.backgroundSize = s.fit === "contain" ? "contain" : "cover"; }
      else { img.style.backgroundImage = "none"; }
      img.innerHTML = "";
      if (s.video) {
        const v = document.createElement("video");
        v.src = s._videoUrl || "../" + s.video; v.autoplay = true; v.muted = muted; v.playsInline = true;
        v.style.cssText = `width:100%;height:100%;object-fit:${s.fit === "contain" ? "contain" : "cover"}`;
        img.appendChild(v);
      }
      const t = ov.querySelector(".spv-text"); t.textContent = s.text || ""; t.style.display = s.text ? "block" : "none";
      const dots = ov.querySelector(".spv-dots"); dots.innerHTML = "";
      slides.forEach((_, i) => { const d = document.createElement("span"); d.className = "spv-dot" + (i === idx ? " on" : ""); dots.appendChild(d); });
      ov.querySelector(".spv-prev").style.visibility = idx > 0 ? "visible" : "hidden";
      ov.querySelector(".spv-next").textContent = idx < slides.length - 1 ? "Continuar →" : "Fechar";
      ov.querySelector(".spv-mute").textContent = muted ? "🔇" : "🔊";
    }
    ov.querySelector(".spv-prev").onclick = () => { if (idx > 0) { idx--; paint(); } };
    ov.querySelector(".spv-next").onclick = () => { if (idx < slides.length - 1) { idx++; paint(); } else { stop(); ov.remove(); } };
    ov.querySelector(".spv-mute").onclick = () => { muted = !muted; if (audioEl) audioEl.muted = muted; paint(); };
    const asrc = st._audioUrl || st.audio;
    if (asrc) { audioEl = new Audio(asrc); audioEl.loop = true; audioEl.volume = 0.6; audioEl.play().catch(() => {}); }
    document.body.appendChild(ov); paint();
  }

  window.EDITOR_STORY = { emptyStory, storyFromSaved, storyToSaved, storyCount,
                          histButtonHTML, pickFile, openHistoryEditor, previewStory };
})();
