// Livro da Campanha: aba do editor que mostra a campanha por capítulos, o mapa de
// caminhos e os alertas. Só lê o conteúdo do jogo; grava apenas o agrupamento.
// O que cada condição significa vem pronto do servidor (campaign_book.py).
(function () {
  "use strict";
  const est = { dados: null, carregando: false, erro: "", campanha: null, visao: "livro",
                capitulo: null, versao: 0, seta: null, zoom: 1, form: null, pedido: 0 };

  const esc = v => String(v == null ? "" : v).replace(/[&<>"']/g,
    c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" }[c]));
  const $ = sel => document.querySelector(sel);
  const logica = () => window.EDITOR_BOOK_LOGIC;
  const idioma = () => (window.I18N && window.I18N.lang) || "pt";
  const src = (midia, largura) => "../" + encodeURI(midia) + (largura ? "?w=" + largura : "");
  const campanhaAtual = () => {
    const lista = (est.dados && est.dados.campanhas) || [];
    return lista.find(c => c.id === est.campanha) || lista[0] || null;
  };

  // ── Dados ─────────────────────────────────────────────────────────────────
  function carregar() {
    if (!window.EDITOR_SAVE || !window.EDITOR_SAVE.loadCampaignBook) {
      est.erro = t("ui.editor.livro.sem_servidor"); pintar(); return Promise.resolve();
    }
    const pedido = ++est.pedido;
    est.carregando = true; est.erro = ""; pintar();
    return window.EDITOR_SAVE.loadCampaignBook(idioma())
      .then(d => { if (pedido === est.pedido) { est.dados = d; est.seta = null; } })
      .catch(e => { if (pedido === est.pedido) est.erro = t("ui.editor.livro.erro", { erro: e.message }); })
      .then(() => { if (pedido === est.pedido) { est.carregando = false; pintar(); } });
  }

  function render() { carregar(); }

  // ── Livro ─────────────────────────────────────────────────────────────────
  function miniatura(s, i) {
    const conteudo = s.tipo === "imagem"
      ? `<img src="${esc(src(s.midia, 192))}" alt="" loading="lazy">`
      : s.tipo === "video" ? `<span class="liv-icone">🎬</span>`
      : s.tipo === "cinematica" ? `<span class="liv-icone">🎭</span>`
      : `<span class="liv-so-texto">${esc(s.texto.slice(0, 48))}</span>`;
    const selo = s.condicional ? `<span class="liv-selo" title="${esc(t("ui.editor.livro.condicional"))}">?</span>` : "";
    return `<button type="button" class="liv-mini" data-tipo="${esc(s.tipo)}" data-midia="${esc(s.midia || "")}" data-texto="${esc(s.texto)}">`
      + conteudo + `<span class="liv-num">${i + 1}</span>${selo}</button>`;
  }

  function faixa(titulo, slides) {
    if (!slides.length) return "";
    return `<div class="liv-cartao"><div class="liv-cartao-topo">${esc(titulo)} <small>${esc(t("ui.editor.livro.slides", { n: slides.length }))}</small></div>`
      + `<div class="liv-faixa">${slides.map(miniatura).join("")}</div></div>`;
  }

  function botaoAbrir(abrirDados) {
    return abrirDados
      ? `<button type="button" class="liv-abrir" data-abrir="${esc(JSON.stringify(abrirDados))}">${esc(t("ui.editor.livro.abrir"))}</button>`
      : "";
  }

  function linhaEvento(e) {
    const chave = "ui.editor.livro.evento." + e.tipo;
    return `<li><span>${esc(t(chave, { onde: e.onde, texto: e.texto, fato: e.fato }))}</span> ${botaoAbrir(e.abrir)}</li>`;
  }

  function condicoes(req) {
    const partes = [];
    ["fato", "tambem_fato", "sem_fato", "aventura_id", "item_id", "renome_min", "nivel_grupo_min", "heroi_no_grupo"]
      .forEach(k => { if (req[k]) partes.push(t("ui.editor.livro.cond." + k, { valor: req[k] })); });
    return partes;
  }

  function htmlCapitulo(cap, campanha, indiceVersao) {
    const v = cap.versoes[indiceVersao] || cap.versoes[0];
    const nome = id => (campanha.capitulos.find(c => c.id === id) || { nome: id }).nome;
    const marcas = (cap.final ? " 🏁" : "") + (cap.opcional ? " " + esc(t("ui.editor.livro.opcional")) : "");
    let html = `<div class="liv-titulo"><h2>${esc(cap.nome)}${marcas}</h2>`
      + botaoAbrir({ aba: "mapa_mundi", destino: v.destino }) + `</div>`;
    if (cap.versoes.length > 1) {
      html += `<div class="liv-versoes">` + cap.versoes.map((x, i) =>
        `<button type="button" data-versao="${i}" class="${x === v ? "active" : ""}">${esc(t("ui.editor.livro.versao", { n: i + 1 }))}</button>`).join("") + `</div>`;
    }
    const cond = condicoes(v.requisito);
    html += `<section class="liv-bloco"><h3>${esc(t("ui.editor.livro.como_chega"))}</h3>`
      + `<p>${cond.length ? cond.map(esc).join(" · ") : esc(t("ui.editor.livro.livre"))}</p>`
      + (cap.chega.length ? `<ul>${cap.chega.map(linhaEvento).join("")}</ul>` : "") + `</section>`;
    v.etapas.forEach((et, i) => {
      if (et.cena_entrada) html += `<div class="liv-cartao">🎭 ${esc(t("ui.editor.livro.cena_entrada", { cena: et.cena_entrada }))} ${botaoAbrir({ aba: "cenas" })}</div>`;
      html += faixa(t("ui.editor.livro.abertura", { n: i + 1 }), et.intro);
      html += `<div class="liv-cartao liv-masmorra">🗺️ ${esc(t("ui.editor.livro.masmorra", { n: i + 1, nome: et.nome }))} ${botaoAbrir({ aba: "masmorra", file: et.file })}</div>`;
      html += faixa(t("ui.editor.livro.encerramento", { n: i + 1 }), et.outro);
    });
    html += faixa(t("ui.editor.livro.fim_rota"), v.fim_rota);
    html += `<section class="liv-bloco"><h3>${esc(t("ui.editor.livro.libera"))}</h3><p>`
      + (cap.libera.length
        ? cap.libera.map(id => `<button type="button" data-capitulo="${esc(id)}">${esc(nome(id))}</button>`).join(" ")
        : esc(t("ui.editor.livro.nada")))
      + `</p></section>`;
    return html;
  }

  function htmlLivro(campanha) {
    if (!campanha.capitulos.length) return `<p>${esc(t("ui.editor.livro.vazia"))}</p>`;
    const cap = campanha.capitulos.find(c => c.id === est.capitulo) || campanha.capitulos[0];
    est.capitulo = cap.id;
    let secao = null;
    const lista = campanha.capitulos.map((c, i) => {
      const titulo = c.secao !== secao ? (secao = c.secao, c.secao ? `<div class="liv-secao">${esc(c.secao)}</div>` : "") : "";
      return titulo + `<button type="button" data-capitulo="${esc(c.id)}" class="${c.id === cap.id ? "active" : ""}">${i + 1}. ${esc(c.nome)}${c.final ? " 🏁" : ""}</button>`;
    }).join("");
    return `<div class="liv-colunas"><nav class="liv-lista">${lista}</nav><article class="liv-capitulo">${htmlCapitulo(cap, campanha, est.versao)}</article></div>`;
  }

  // ── Mapa ──────────────────────────────────────────────────────────────────
  const CX = 180, CY = 54, VX = 24, VY = 80;

  function htmlMapa(campanha) {
    const caps = campanha.capitulos;
    if (!caps.length) return `<p>${esc(t("ui.editor.livro.vazia"))}</p>`;
    const pos = logica().camadas(caps.map(c => c.id), campanha.setas);
    const porCamada = {};
    caps.forEach(c => { porCamada[pos[c.id].camada] = (porCamada[pos[c.id].camada] || 0) + 1; });
    const largura = Math.max(...Object.values(porCamada)) * (CX + VX) + VX;
    const altura = Object.keys(porCamada).length * (CY + VY) + VY;
    const canto = id => {
      const p = pos[id], n = porCamada[p.camada];
      return { x: (largura - n * (CX + VX) + VX) / 2 + p.ordem * (CX + VX), y: 24 + p.camada * (CY + VY) };
    };
    const chegadas = {};           // rótulos de setas que chegam na mesma caixa descem em degraus
    const setas = campanha.setas.map((s, i) => {
      if (!pos[s.de] || !pos[s.para]) return "";
      const a = canto(s.de), b = canto(s.para);
      const x1 = a.x + CX / 2, y1 = a.y + CY, x2 = b.x + CX / 2, y2 = b.y;
      const d = `M${x1} ${y1} C${x1} ${y1 + VY / 2} ${x2} ${y2 - VY / 2} ${x2} ${y2}`;
      const rotulo = s.rotulo || t("ui.editor.livro.mapa.ao_concluir");
      const curto = rotulo.length > 24 ? rotulo.slice(0, 23) + "…" : rotulo;
      const degrau = (chegadas[s.para] = (chegadas[s.para] || 0) + 1) - 1;
      return `<g class="liv-seta${est.seta === i ? " sel" : ""}" data-seta="${i}"><path class="liv-alvo" d="${d}"/><path class="liv-linha" d="${d}" marker-end="url(#liv-ponta)"/>`
        + `<text x="${x1 * 0.3 + x2 * 0.7}" y="${(y1 + y2) / 2 - 10 + (degrau % 3) * 13}" text-anchor="middle">${esc(curto)}</text></g>`;
    }).join("");
    const caixas = caps.map(c => {
      const p = canto(c.id);
      const nome = c.nome.length > 24 ? c.nome.slice(0, 23) + "…" : c.nome;
      const sub = (c.versoes.length > 1 ? t("ui.editor.livro.mapa.versoes", { n: c.versoes.length }) : c.secao) || "";
      return `<g class="liv-caixa${c.opcional ? " opcional" : ""}" data-capitulo="${esc(c.id)}"><title>${esc(c.nome)}</title>`
        + `<rect x="${p.x}" y="${p.y}" width="${CX}" height="${CY}" rx="8"/>`
        + `<text x="${p.x + CX / 2}" y="${p.y + 22}" text-anchor="middle">${c.final ? "🏁 " : ""}${esc(nome)}</text>`
        + `<text class="liv-sub" x="${p.x + CX / 2}" y="${p.y + 40}" text-anchor="middle">${esc(sub.slice(0, 30))}</text></g>`;
    }).join("");
    const s = campanha.setas[est.seta];
    const nome = id => (caps.find(c => c.id === id) || { nome: id }).nome;
    const detalhe = s
      ? `<div class="liv-detalhe"><h3>${esc(nome(s.de))} → ${esc(nome(s.para))}</h3><ul>${s.eventos.map(linhaEvento).join("")}</ul>`
        + (s.bloqueios.length ? `<p>${esc(t("ui.editor.livro.mapa.bloqueado", { fatos: s.bloqueios.join(", ") }))}</p>` : "") + `</div>`
      : `<p class="liv-dica">${esc(t("ui.editor.livro.mapa.dica"))}</p>`;
    return `<div class="liv-zoom"><button type="button" data-zoom="-1">−</button><button type="button" data-zoom="1">+</button></div>`
      + `<div class="liv-mapa"><svg width="${largura * est.zoom}" height="${altura * est.zoom}" viewBox="0 0 ${largura} ${altura}">`
      + `<defs><marker id="liv-ponta" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="9" markerHeight="9" markerUnits="userSpaceOnUse" orient="auto"><path d="M0 0 L10 5 L0 10 z"/></marker></defs>`
      + setas + caixas + `</svg></div>` + detalhe;
  }

  // ── Alertas ───────────────────────────────────────────────────────────────
  function htmlAlertas(campanha) {
    if (!campanha.alertas.length) return `<p>${esc(t("ui.editor.livro.sem_alertas"))}</p>`;
    return ["erro", "aviso", "info"].map(nivel => {
      const lista = campanha.alertas.filter(a => a.nivel === nivel);
      if (!lista.length) return "";
      return `<section class="liv-bloco liv-${nivel}"><h3>${esc(t("ui.editor.livro.nivel." + nivel))} (${lista.length})</h3><ul>`
        + lista.map(a => `<li><span>${esc(t("ui.editor.livro.alerta." + a.codigo, a.params))}</span> ${botaoAbrir(a.abrir)}</li>`).join("")
        + `</ul></section>`;
    }).join("");
  }

  // ── Organizar campanha ────────────────────────────────────────────────────
  function novoForm(grupo) {
    const destinos = est.dados.destinos;
    const dentro = grupo ? [].concat(...grupo.secoes.map(s => s.destinos)) : [];
    const marcados = {};
    if (grupo) grupo.secoes.forEach((s, i) => s.destinos.forEach(d => {
      marcados[d] = { secao: i, final: grupo.finais.includes(d), opcional: grupo.opcionais.includes(d) };
    }));
    return {
      id: grupo ? grupo.id : "", nome: grupo ? grupo.nome : "",
      secoes: grupo && grupo.secoes.length ? grupo.secoes.map(s => s.titulo) : [""],
      marcados, ordem: dentro.concat(destinos.map(d => d.id).filter(id => !dentro.includes(id))), erro: "",
    };
  }

  function htmlForm() {
    const f = est.form;
    const nomes = Object.fromEntries(est.dados.destinos.map(d => [d.id, d.nome]));
    const secoes = f.secoes.map((titulo, i) =>
      `<div class="liv-linha"><input data-secao-titulo="${i}" value="${esc(titulo)}" placeholder="${esc(t("ui.editor.livro.org.secao_n", { n: i + 1 }))}">`
      + (f.secoes.length > 1 ? `<button type="button" data-secao-del="${i}">×</button>` : "") + `</div>`).join("");
    const linhas = f.ordem.map(id => {
      const m = f.marcados[id];
      const extras = !m ? "" :
        `<select data-d-secao="${esc(id)}">${f.secoes.map((x, i) => `<option value="${i}"${m.secao === i ? " selected" : ""}>${esc(x || t("ui.editor.livro.org.secao_n", { n: i + 1 }))}</option>`).join("")}</select>`
        + `<label><input type="checkbox" data-d-final="${esc(id)}"${m.final ? " checked" : ""}> ${esc(t("ui.editor.livro.org.final"))}</label>`
        + `<label><input type="checkbox" data-d-opcional="${esc(id)}"${m.opcional ? " checked" : ""}> ${esc(t("ui.editor.livro.org.opcional"))}</label>`;
      return `<div class="liv-linha"><label class="liv-destino"><input type="checkbox" data-d="${esc(id)}"${m ? " checked" : ""}> ${esc(nomes[id] || id)} <small>${esc(id)}</small></label>${extras}</div>`;
    }).join("");
    return `<div class="liv-form"><h2>${esc(t("ui.editor.livro.organizar"))}</h2>`
      + `<label>${esc(t("ui.editor.livro.org.nome"))} <input id="liv-nome" value="${esc(f.nome)}"></label>`
      + (f.id ? "" : `<div class="liv-linha"><input id="liv-prefixo" placeholder="${esc(t("ui.editor.livro.org.prefixo"))}"><button type="button" id="liv-sugerir">${esc(t("ui.editor.livro.org.sugerir"))}</button></div>`)
      + `<h3>${esc(t("ui.editor.livro.org.secoes"))}</h3>${secoes}<button type="button" id="liv-secao-add">${esc(t("ui.editor.livro.org.secao_add"))}</button>`
      + `<h3>${esc(t("ui.editor.livro.org.destinos"))}</h3><div class="liv-destinos">${linhas}</div>`
      + (f.erro ? `<p class="liv-erro-texto">${esc(f.erro)}</p>` : "")
      + `<div class="liv-linha"><button type="button" id="liv-salvar">${esc(t("ui.editor.livro.org.salvar"))}</button>`
      + `<button type="button" id="liv-cancelar">${esc(t("ui.editor.livro.org.cancelar"))}</button>`
      + (f.id ? `<button type="button" id="liv-excluir">${esc(t("ui.editor.livro.org.excluir"))}</button>` : "") + `</div></div>`;
  }

  function salvar(grupos) {
    return window.EDITOR_SAVE.saveCampaignGroups(grupos, est.dados.versao, idioma()).then(d => {
      est.dados = d; est.form = null; est.seta = null; pintar();
    }).catch(e => {
      const msg = t("ui.editor.livro.erro", { erro: e.message });
      if (est.form) est.form.erro = msg; else est.erro = msg;
      // Relê o arquivo (pode ter mudado) sem perder o que está preenchido.
      return window.EDITOR_SAVE.loadCampaignBook(idioma()).then(d => { est.dados = d; pintar(); }, pintar);
    });
  }

  function salvarForm() {
    const f = est.form;
    const nome = f.nome.trim();
    if (!nome) { f.erro = t("ui.editor.livro.org.sem_nome"); pintar(); return; }
    const outros = est.dados.grupos.filter(g => g.id !== f.id);
    const id = f.id || logica().idDaCampanha(nome, outros.map(g => g.id));
    const grupo = logica().montarGrupo(Object.assign({}, f, { id, nome }));
    const i = est.dados.grupos.findIndex(g => g.id === f.id);
    const grupos = i < 0 ? outros.concat(grupo) : est.dados.grupos.map((g, j) => (j === i ? grupo : g));
    est.campanha = id;
    salvar(grupos);
  }

  function ligarForm(raiz) {
    const f = est.form;
    raiz.querySelector("#liv-nome").oninput = e => { f.nome = e.target.value; };
    // Sem redesenhar aqui: o botão que o autor está clicando seria trocado sob o cursor.
    raiz.querySelectorAll("[data-secao-titulo]").forEach(el => el.oninput = () => {
      const i = Number(el.dataset.secaoTitulo);
      f.secoes[i] = el.value;
      raiz.querySelectorAll(`[data-d-secao] option[value="${i}"]`).forEach(o => {
        o.textContent = el.value || t("ui.editor.livro.org.secao_n", { n: i + 1 });
      });
    });
    raiz.querySelectorAll("[data-secao-del]").forEach(el => el.onclick = () => {
      const i = Number(el.dataset.secaoDel);
      f.secoes.splice(i, 1);
      Object.values(f.marcados).forEach(m => { if (m.secao === i) m.secao = 0; else if (m.secao > i) m.secao--; });
      pintar();
    });
    raiz.querySelector("#liv-secao-add").onclick = () => { f.secoes.push(""); pintar(); };
    const sugerir = raiz.querySelector("#liv-sugerir");
    if (sugerir) sugerir.onclick = () => {
      logica().sugerirDestinos(est.dados.destinos, raiz.querySelector("#liv-prefixo").value.trim())
        .forEach(d => { f.marcados[d] = f.marcados[d] || { secao: 0 }; });
      pintar();
    };
    raiz.querySelectorAll("[data-d]").forEach(el => el.onchange = () => {
      if (el.checked) f.marcados[el.dataset.d] = { secao: 0 }; else delete f.marcados[el.dataset.d];
      pintar();
    });
    raiz.querySelectorAll("[data-d-secao]").forEach(el => el.onchange = () => { f.marcados[el.dataset.dSecao].secao = Number(el.value); });
    raiz.querySelectorAll("[data-d-final]").forEach(el => el.onchange = () => { f.marcados[el.dataset.dFinal].final = el.checked; });
    raiz.querySelectorAll("[data-d-opcional]").forEach(el => el.onchange = () => { f.marcados[el.dataset.dOpcional].opcional = el.checked; });
    raiz.querySelector("#liv-salvar").onclick = salvarForm;
    raiz.querySelector("#liv-cancelar").onclick = () => { est.form = null; pintar(); };
    const excluir = raiz.querySelector("#liv-excluir");
    if (excluir) excluir.onclick = () => {
      if (window.confirm(t("ui.editor.livro.org.confirma_excluir"))) salvar(est.dados.grupos.filter(g => g.id !== f.id));
    };
  }

  // ── Abrir na aba certa ────────────────────────────────────────────────────
  function abrir(a) {
    if (a.aba === "masmorra") {
      const entrada = (window.EDITOR_DUNGEONS || []).find(d => d.file === a.file);
      if (!entrada || !entrada.defn) { window.alert(t("ui.editor.livro.abrir_sem_arquivo", { arquivo: a.file })); return; }
      if (!window.confirm(t("ui.editor.livro.abrir_confirma", { arquivo: a.file }))) return;
      window.setTab("masmorra");
      window.EDITOR.loadJSON(JSON.parse(JSON.stringify(entrada.defn)));   // cópia: editar não suja o catálogo
      return;
    }
    if (a.aba === "mapa_mundi" && window.EDITOR_WORLD) window.EDITOR_WORLD.selecionar(a.destino);
    if (a.aba === "cidade" && window.EDITOR_CITY) window.EDITOR_CITY.abrirCena(a.cidade, a.cena);
    window.setTab(a.aba);
  }

  function ampliar(el) {
    const ov = document.createElement("div");
    ov.className = "liv-ampliado";
    const midia = el.dataset.midia;
    ov.innerHTML = `<div>`
      + (el.dataset.tipo === "video" ? `<video src="${esc(src(midia))}" controls autoplay></video>`
        : midia ? `<img src="${esc(src(midia, 768))}" alt="">` : "")
      + `<p>${esc(el.dataset.texto)}</p></div>`;
    const fechar = () => { ov.remove(); document.removeEventListener("keydown", tecla); };
    const tecla = e => { if (e.key === "Escape") fechar(); };
    ov.onclick = e => { if (e.target === ov) fechar(); };
    document.addEventListener("keydown", tecla);
    document.body.appendChild(ov);
  }

  // ── Desenho ───────────────────────────────────────────────────────────────
  function pintar() {
    const raiz = $("#livro-editor-view");
    if (!raiz) return;
    const aviso = est.erro ? `<p class="liv-erro-texto">${esc(est.erro)}</p>`
      : est.carregando ? `<p class="liv-dica">${esc(t("ui.editor.livro.carregando"))}</p>` : "";
    if (!est.dados) { raiz.innerHTML = aviso; return; }
    if (est.form) {
      const lista = raiz.querySelector(".liv-destinos");
      const rolagem = lista ? lista.scrollTop : 0;
      raiz.innerHTML = htmlForm(); ligarForm(raiz);
      raiz.querySelector(".liv-destinos").scrollTop = rolagem;
      return;
    }
    const campanha = campanhaAtual();
    const ilegivel = est.dados.grupos_ok ? "" : `<p class="liv-erro-texto">${esc(t("ui.editor.livro.arquivo_ilegivel"))}</p>`;
    if (!campanha) {
      raiz.innerHTML = aviso + ilegivel + `<p>${esc(t("ui.editor.livro.nenhuma"))}</p>`
        + `<button type="button" id="liv-nova">${esc(t("ui.editor.livro.criar"))}</button>`;
    } else {
      est.campanha = campanha.id;
      const visoes = ["livro", "mapa", "alertas"].map(v =>
        `<button type="button" data-visao="${v}" class="${est.visao === v ? "active" : ""}">${esc(t("ui.editor.livro.visao." + v))}${v === "alertas" ? " (" + campanha.alertas.length + ")" : ""}</button>`).join("");
      raiz.innerHTML = aviso + ilegivel + `<div class="liv-topo">`
        + `<select id="liv-campanha">${est.dados.campanhas.map(c => `<option value="${esc(c.id)}"${c.id === campanha.id ? " selected" : ""}>${esc(c.nome)}</option>`).join("")}</select>`
        + `<button type="button" id="liv-nova">${esc(t("ui.editor.livro.criar"))}</button>`
        + `<button type="button" id="liv-organizar">${esc(t("ui.editor.livro.organizar"))}</button>`
        + `<button type="button" id="liv-atualizar">${esc(t("ui.editor.livro.atualizar"))}</button>`
        + `<span class="liv-visoes">${visoes}</span></div>`
        + (est.visao === "mapa" ? htmlMapa(campanha) : est.visao === "alertas" ? htmlAlertas(campanha) : htmlLivro(campanha));
    }
    ligar(raiz);
  }

  function ligar(raiz) {
    const clique = (sel, fn) => raiz.querySelectorAll(sel).forEach(el => el.onclick = () => fn(el));
    const sel = raiz.querySelector("#liv-campanha");
    if (sel) sel.onchange = () => { est.campanha = sel.value; est.capitulo = null; est.versao = 0; est.seta = null; pintar(); };
    clique("#liv-nova", () => { est.form = novoForm(null); pintar(); });
    clique("#liv-organizar", () => { est.form = novoForm(est.dados.grupos.find(g => g.id === est.campanha)); pintar(); });
    clique("#liv-atualizar", () => carregar());
    clique("[data-visao]", el => { est.visao = el.dataset.visao; pintar(); });
    clique("[data-capitulo]", el => { est.capitulo = el.dataset.capitulo; est.versao = 0; est.visao = "livro"; pintar(); });
    clique("[data-versao]", el => { est.versao = Number(el.dataset.versao); pintar(); });
    clique("[data-seta]", el => { est.seta = Number(el.dataset.seta); pintar(); });
    clique("[data-zoom]", el => { est.zoom = Math.max(0.4, Math.min(2, est.zoom + 0.15 * Number(el.dataset.zoom))); pintar(); });
    clique("[data-abrir]", el => abrir(JSON.parse(el.dataset.abrir)));
    clique(".liv-mini", ampliar);
  }

  window.EDITOR_BOOK = { render, htmlCapitulo, abrir };
})();
