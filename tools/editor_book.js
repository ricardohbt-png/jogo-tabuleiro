// Livro da Campanha: aba do editor que mostra a campanha por capítulos, o mapa de
// caminhos e os alertas. Organiza slides e a ordem das masmorras num rascunho, que
// só vai para o jogo no botão Salvar.
// O que cada condição significa vem pronto do servidor (campaign_book.py).
(function () {
  "use strict";
  const est = { dados: null, carregando: false, erro: "", campanha: null, visao: "livro",
                capitulo: null, versao: 0, seta: null, zoom: 1, form: null, pedido: 0,
                // rascunho das histórias: base é o que foi lido, rascunho é o que o autor está mudando
                base: null, rascunho: null, versaoBase: "", pilha: [], conflitos: [], salvando: false,
                editor: null, versoes: null, arrasto: null,
                bib: { aberta: false, midia: null, busca: "", semUso: false, erro: "" } };

  const esc = v => String(v == null ? "" : v).replace(/[&<>"']/g,
    c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" }[c]));
  const $ = sel => document.querySelector(sel);
  const logica = () => window.EDITOR_BOOK_LOGIC;
  const idioma = () => (window.I18N && window.I18N.lang) || "pt";
  const src = (midia, largura) => "../" + encodeURI(midia).replace(/#/g, "%23") + (largura ? "?w=" + largura : "");
  const temTela = () => typeof document !== "undefined";
  const pendentes = () => est.rascunho ? Object.keys(logica().alteracoes(est.base, est.rascunho)) : [];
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
    if (est.bib.aberta) carregarMidia();    // o uso pode ter mudado em outra aba
    return window.EDITOR_SAVE.loadCampaignBook(idioma())
      .then(d => { if (pedido === est.pedido) receber(d); })
      .catch(e => { if (pedido === est.pedido) est.erro = t("ui.editor.livro.erro", { erro: e.message }); })
      .then(() => { if (pedido === est.pedido) { est.carregando = false; pintar(); } });
  }

  function render() { carregar(); }

  // Toda leitura do servidor passa por aqui: o que o autor ainda não salvou nunca é apagado.
  function receber(d) {
    est.dados = d; est.seta = null;
    const novas = d.historias || {};
    if (!pendentes().length) {
      est.base = copia(novas); est.rascunho = copia(novas); est.versaoBase = d.versao_mundo;
      est.pilha = []; est.conflitos = [];
      return;
    }
    if (d.versao_mundo === est.versaoBase) return;
    const r = logica().rebasear(est.base, est.rascunho, novas);
    est.base = r.base; est.rascunho = r.rascunho; est.conflitos = r.conflitos; est.pilha = [];
    if (!r.conflitos.length) est.versaoBase = d.versao_mundo;
  }

  const copia = v => JSON.parse(JSON.stringify(v));

  function mudar(fn) {
    if (est.salvando || !est.rascunho) return;
    const antes = est.rascunho, depois = fn(antes);
    if (JSON.stringify(depois) === JSON.stringify(antes)) return;
    est.erro = "";
    est.pilha.push(antes);
    if (est.pilha.length > 50) est.pilha.shift();
    est.rascunho = depois;
    pintar();
  }

  function desfazer() {
    if (est.salvando || !est.pilha.length) return;
    est.rascunho = est.pilha.pop(); est.editor = null;
    pintar();
  }

  function descartar() {
    if (est.salvando) return false;
    if (!window.confirm(t("ui.editor.livro.descartar_confirma"))) return false;
    est.rascunho = null;
    receber(est.dados);
    est.erro = ""; pintar();
    return true;
  }

  function salvarRascunho() {
    if (est.salvando || !pendentes().length || est.conflitos.length) return Promise.resolve();
    est.salvando = true; est.erro = ""; pintar();
    const alteracoes = logica().alteracoes(est.base, est.rascunho);
    return window.EDITOR_SAVE.saveCampaignContent(alteracoes, est.versaoBase, idioma()).then(d => {
      est.salvando = false; est.rascunho = null; receber(d); avisarMapa(); pintar();
      if (est.bib.aberta) carregarMidia();
    }, e => {
      est.salvando = false;
      const msg = t("ui.editor.livro.erro", { erro: e.message });
      // Relê (o arquivo pode ter mudado) sem perder o rascunho.
      return window.EDITOR_SAVE.loadCampaignBook(idioma())
        .then(receber, () => {}).then(() => { est.erro = msg; pintar(); });
    });
  }

  // O Mapa do Mundo guarda a sua leitura; depois de gravar aqui ela fica velha.
  function avisarMapa() {
    if (window.EDITOR_WORLD && window.EDITOR_WORLD.desatualizar) window.EDITOR_WORLD.desatualizar();
  }

  function nomeDestino(id) {
    const d = (est.dados.destinos || []).find(x => x.id === id);
    return d ? d.nome : id;
  }

  function htmlBarra() {
    const n = pendentes().length;
    if (!n) return "";
    const ordem = Object.keys(logica().alteracoes(est.base, est.rascunho)).some(id =>
      (est.base[id] ? est.base[id].etapas.map(e => e.file).join() : "") !== est.rascunho[id].etapas.map(e => e.file).join());
    return `<div class="liv-barra"><b>${esc(t("ui.editor.livro.barra.alterados", { n }))}</b>`
      + `<button type="button" id="liv-gravar"${est.salvando || est.conflitos.length ? " disabled" : ""}>${esc(t(est.salvando ? "ui.editor.livro.barra.salvando" : "ui.editor.livro.barra.salvar"))}</button>`
      + `<button type="button" id="liv-descartar">${esc(t("ui.editor.livro.barra.descartar"))}</button>`
      + `<button type="button" id="liv-desfazer"${est.pilha.length ? "" : " disabled"}>${esc(t("ui.editor.livro.barra.desfazer"))}</button>`
      + (ordem ? `<p class="liv-aviso-texto">${esc(t("ui.editor.livro.barra.ordem"))}</p>` : "")
      + (est.conflitos.length ? `<p class="liv-erro-texto">${esc(t("ui.editor.livro.barra.conflito", { destinos: est.conflitos.map(nomeDestino).join(", ") }))}</p>` : "")
      + `</div>`;
  }

  // ── Livro ─────────────────────────────────────────────────────────────────
  const tipoDe = s => s.video ? "video" : s.image ? "imagem" : s.cinematica ? "cinematica" : "texto";

  // ── Etiquetas: o nome de cada condição ────────────────────────────────────
  const prefixosDe = campanha => [...new Set((campanha.capitulos || []).flatMap(c => c.versoes.map(v => v.destino))
    .filter(d => String(d).includes("_")).map(d => d.split("_")[0] + "_").concat((campanha.id || "") + "_"))];

  function nomeFato(campanha, fato, sim) {
    return logica().nomeDoFato(fato, sim, campanha.nomes, prefixosDe(campanha));
  }

  function textoLiteral(campanha, l) {
    if (l.tipo === "composto") {
      return t("ui.editor.livro.etq.exceto", { lista: l.valor.map(x => textoLiteral(campanha, x)).join(" + ") });
    }
    if (l.tipo === "fato") {
      const n = nomeFato(campanha, l.valor, l.sim);
      return l.sim || n.proprio ? n.nome : t("ui.editor.livro.etq.nao", { nome: n.nome });
    }
    if (l.tipo === "heroi") {
      const nome = ((est.dados && est.dados.herois) || {})[l.valor] || l.valor;
      return t(l.sim ? "ui.editor.livro.etq.heroi" : "ui.editor.livro.etq.sem_heroi", { nome });
    }
    if (l.tipo === "item") {
      const achado = itensDoJogo().find(x => x.id === l.valor);
      return t(l.sim ? "ui.editor.livro.etq.item" : "ui.editor.livro.etq.sem_item", { nome: (achado && achado.name) || l.valor });
    }
    if (l.tipo === "destino") {
      return t(l.sim ? "ui.editor.livro.etq.destino" : "ui.editor.livro.etq.sem_destino", { nome: nomeDestino(l.valor) });
    }
    const texto = t("ui.editor.livro.cond." + (l.tipo === "renome" ? "renome_min" : "nivel_grupo_min"), { valor: l.valor });
    return l.sim ? texto : t("ui.editor.livro.etq.nao", { nome: texto });
  }

  // Marcador vira botão ("Por que aparece?"); o resto é só texto.
  function etiqueta(campanha, l) {
    const texto = esc(textoLiteral(campanha, l));
    return l.tipo === "fato"
      ? `<button type="button" class="liv-etq liv-cor${logica().corDoFato(l.valor, 5)}" data-porque="${esc(l.valor)}" data-sim="${l.sim ? 1 : 0}" title="${esc(t("ui.editor.livro.porque.botao"))}">${texto}</button>`
      : `<span class="liv-etq">${texto}</span>`;
  }

  const etiquetas = (campanha, lits) => lits.length
    ? lits.map(l => etiqueta(campanha, l)).join("")
    : `<span class="liv-etq liv-sempre">${esc(t("ui.editor.livro.etq.sempre"))}</span>`;

  // ── Roteiro ───────────────────────────────────────────────────────────────
  function miniatura(campanha, s, i, linha) {
    const tipo = tipoDe(s), texto = s.text || "";
    const conteudo = tipo === "imagem"
      ? `<img src="${esc(src(s.image, 192))}" alt="" loading="lazy" draggable="false">`
      : tipo === "video" ? `<span class="liv-icone">🎬</span>`
      : tipo === "cinematica" ? `<span class="liv-icone">🎭</span>`
      : `<span class="liv-so-texto">${esc(texto.slice(0, 48))}</span>`;
    return `<div class="liv-slide${linha.extra ? " liv-extra" : ""}" draggable="true" data-i="${i}">`
      + `<span class="liv-rotulo">${linha.rotulo}</span>`
      + `<button type="button" class="liv-mini" data-tipo="${tipo}" title="${esc(texto)}">${conteudo}</button>`
      + `<span class="liv-corpo"><span class="liv-texto">${esc(texto)}</span>`
      + `<span class="liv-etqs">${etiquetas(campanha, logica().literais(s.requisito, s.negar))}</span></span>`
      + `<span class="liv-mov"><button type="button" data-mover="-1" title="${esc(t("ui.editor.livro.mover_antes"))}">▲</button>`
      + `<button type="button" data-mover="1" title="${esc(t("ui.editor.livro.mover_depois"))}">▼</button></span></div>`;
  }

  // `conta.n` é o próximo número do capítulo: segue de um bloco para o outro.
  function faixa(campanha, conta, titulo, bloco, onde) {
    const slides = logica().slidesDe(bloco);
    const cheio = slides.length >= logica().MAX_SLIDES ? " disabled" : "";
    const roteiro = logica().roteiro(slides, conta.n);
    conta.n = roteiro.proximo;
    return `<div class="liv-cartao"><div class="liv-cartao-topo">${esc(titulo)} <small>${esc(t("ui.editor.livro.slides", { n: slides.length }))}</small>`
      + ` <button type="button" class="liv-assistir" data-assistir="${esc(JSON.stringify(onde))}">🎬 ${esc(t("ui.editor.livro.ese.botao"))}</button></div>`
      + `<div class="liv-faixa" data-bloco="${esc(JSON.stringify(onde))}">${slides.map((s, i) => miniatura(campanha, s, i, roteiro.linhas[i])).join("")}`
      + `<button type="button" class="liv-add" title="${esc(t("ui.editor.livro.add_slide"))}"${cheio}>＋</button></div></div>`;
  }

  function botaoAbrir(abrirDados) {
    return abrirDados
      ? `<button type="button" class="liv-abrir" data-abrir="${esc(JSON.stringify(abrirDados))}">${esc(t("ui.editor.livro.abrir"))}</button>`
      : "";
  }

  function linhaEvento(e, campanha) {
    const chave = "ui.editor.livro.evento." + e.tipo;
    const fato = e.fato ? nomeFato(campanha, e.fato, true).nome : e.fato;
    return `<li><span>${esc(t(chave, { onde: e.onde, texto: e.texto, fato }))}</span> ${botaoAbrir(e.abrir)}</li>`;
  }

  function botaoTesouro(destino, etapa, et) {
    const definido = logica().temTesouro(et.tesouro) || logica().temTesouro(et.premio);
    return `<button type="button" class="liv-tesouro${definido ? " definido" : ""}" data-tesouro="${esc(JSON.stringify({ destino, etapa }))}">`
      + `💰 ${esc(t("ui.editor.livro.tesouro.botao"))}${definido ? " ✓" : ""}</button>`;
  }

  function htmlTotalTesouro(campanha) {
    if (!est.rascunho) return "";
    const n = logica().totalTesouro(est.rascunho, campanha.capitulos.map(c => c.versoes[0].destino));
    return n.achados || n.moedas || n.fixos
      ? `<p class="liv-dica">💰 ${esc(t("ui.editor.livro.tesouro.total", n))}</p>` : "";
  }

  function htmlCapitulo(cap, campanha, indiceVersao, historia) {
    const v = cap.versoes[indiceVersao] || cap.versoes[0];
    const h = historia || { etapas: [], outro_rota: "" };
    const nome = id => (campanha.capitulos.find(c => c.id === id) || { nome: id }).nome;
    const marcas = (cap.final ? " 🏁" : "") + (cap.opcional ? " " + esc(t("ui.editor.livro.opcional")) : "");
    let html = `<div class="liv-titulo"><h2>${esc(cap.nome)}${marcas}</h2>`
      + botaoAbrir({ aba: "mapa_mundi", destino: v.destino }) + `</div>`;
    if (cap.versoes.length > 1) {
      html += `<div class="liv-versoes">` + cap.versoes.map((x, i) =>
        `<button type="button" data-versao="${i}" class="${x === v ? "active" : ""}">${esc(t("ui.editor.livro.versao", { n: i + 1 }))}</button>`).join("") + `</div>`;
    }
    const conta = { n: 1 };
    html += `<section class="liv-bloco"><h3>${esc(t("ui.editor.livro.como_chega"))}</h3>`
      + `<p class="liv-etqs">${logica().literais(v.requisito).length ? etiquetas(campanha, logica().literais(v.requisito)) : esc(t("ui.editor.livro.livre"))}</p>`
      + (cap.chega.length ? `<ul>${cap.chega.map(e => linhaEvento(e, campanha)).join("")}</ul>` : "") + `</section>`;
    const varias = h.etapas.length > 1;
    h.etapas.forEach((et, i) => {
      const cena = ((v.etapas || []).find(x => x.file === et.file) || {}).cena_entrada;
      if (cena) html += `<div class="liv-cartao">🎭 ${esc(t("ui.editor.livro.cena_entrada", { cena }))} ${botaoAbrir({ aba: "cenas" })}</div>`;
      const onde = bloco => ({ destino: v.destino, bloco, etapa: i });
      html += faixa(campanha, conta, t("ui.editor.livro.abertura", { n: i + 1 }), et.intro, onde("intro"));
      html += (varias
        ? `<div class="liv-cartao liv-masmorra" draggable="true" data-etapa="${i}" data-destino="${esc(v.destino)}">`
        : `<div class="liv-cartao liv-masmorra">`)
        + (varias ? `<span class="liv-alca">⠿</span> ` : "")
        + `🗺️ ${esc(t("ui.editor.livro.masmorra", { n: i + 1, nome: et.nome }))} ${botaoAbrir({ aba: "masmorra", file: et.file })}`
        + ` ${botaoTesouro(v.destino, i, et)}`
        + (varias ? ` <button type="button" data-etapa-mover="-1" data-etapa="${i}" data-destino="${esc(v.destino)}" title="${esc(t("ui.editor.livro.mover_antes"))}">▲</button>`
          + `<button type="button" data-etapa-mover="1" data-etapa="${i}" data-destino="${esc(v.destino)}" title="${esc(t("ui.editor.livro.mover_depois"))}">▼</button>` : "")
        + `</div>`;
      html += faixa(campanha, conta, t("ui.editor.livro.encerramento", { n: i + 1 }), et.outro, onde("outro"));
    });
    html += faixa(campanha, conta, t("ui.editor.livro.fim_rota"), h.outro_rota, { destino: v.destino, bloco: "rota", etapa: 0 });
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
    return htmlTotalTesouro(campanha) + `<div class="liv-colunas"><nav class="liv-lista">${lista}</nav><article class="liv-capitulo">${htmlCapitulo(cap, campanha, est.versao,
      est.rascunho && est.rascunho[(cap.versoes[est.versao] || cap.versoes[0]).destino])}</article></div>`;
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
      ? `<div class="liv-detalhe"><h3>${esc(nome(s.de))} → ${esc(nome(s.para))}</h3><ul>${s.eventos.map(e => linhaEvento(e, campanha)).join("")}</ul>`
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
      est.form = null; est.erro = ""; receber(d); pintar();
    }).catch(e => {
      const msg = t("ui.editor.livro.erro", { erro: e.message });
      if (est.form) est.form.erro = msg; else est.erro = msg;
      // Relê o arquivo (pode ter mudado) sem perder o que está preenchido.
      return window.EDITOR_SAVE.loadCampaignBook(idioma()).then(d => { receber(d); pintar(); }, pintar);
    });
  }

  function salvarForm() {
    const f = est.form;
    const nome = f.nome.trim();
    if (!nome) { f.erro = t("ui.editor.livro.org.sem_nome"); pintar(); return; }
    const outros = est.dados.grupos.filter(g => g.id !== f.id);
    const id = f.id || logica().idDaCampanha(nome, outros.map(g => g.id));
    // Os nomes são lidos agora: o formulário pode ter sido aberto antes de outra gravação.
    const atual = est.dados.grupos.find(g => g.id === f.id);
    const grupo = logica().montarGrupo(Object.assign({}, f, { id, nome, nomes: (atual && atual.nomes) || {} }));
    const i = est.dados.grupos.findIndex(g => g.id === f.id);
    const grupos = i < 0 ? outros.concat(grupo) : est.dados.grupos.map((g, j) => (j === i ? grupo : g));
    est.campanha = id;
    return salvar(grupos);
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

  // ── Onde as coisas estão ──────────────────────────────────────────────────
  // Todos os blocos da campanha aberta, para "mover para…".
  function blocosDaCampanha() {
    const campanha = campanhaAtual(), lista = [];
    campanha.capitulos.forEach(cap => cap.versoes.forEach((v, n) => {
      const h = est.rascunho[v.destino];
      if (!h) return;
      const nome = cap.nome + (cap.versoes.length > 1 ? " (" + t("ui.editor.livro.versao", { n: n + 1 }) + ")" : "");
      h.etapas.forEach((et, i) => ["intro", "outro"].forEach(bloco => lista.push({
        destino: v.destino, bloco, etapa: i,
        rotulo: nome + " · " + t(bloco === "intro" ? "ui.editor.livro.abertura" : "ui.editor.livro.encerramento", { n: i + 1 }),
      })));
      lista.push({ destino: v.destino, bloco: "rota", etapa: 0, rotulo: nome + " · " + t("ui.editor.livro.fim_rota") });
    }));
    return lista;
  }

  const mesmoBloco = (a, b) => logica().mesmoBloco(a, b);
  function blocoCheio(de, para) {
    if (mesmoBloco(de, para) || !logica().cheio(est.rascunho, para)) return false;
    est.erro = t("ui.editor.livro.bloco_cheio", { n: logica().MAX_SLIDES });
    pintar();
    return true;
  }

  // `para.i` é o índice de inserção na tela (antes de qual slide); devolve a posição final.
  const posicaoFinal = (de, para) => (mesmoBloco(de, para) && de.i < para.i ? para.i - 1 : para.i);

  function soltarSlide(de, para) {
    if (blocoCheio(de, para)) return;
    mudar(h => logica().moverSlide(h, de, Object.assign({}, para, { i: posicaoFinal(de, para) })));
  }

  // ◀ ▶: dentro do bloco; na ponta, passa para o bloco vizinho do mesmo destino.
  function passo(de, sentido) {
    const total = logica().slidesDe(logica().lerBloco(est.rascunho, de)).length;
    const novo = de.i + sentido;
    if (novo >= 0 && novo < total) { mudar(h => logica().moverSlide(h, de, Object.assign({}, de, { i: novo }))); return; }
    const blocos = blocosDaCampanha().filter(b => b.destino === de.destino);
    const alvo = blocos[blocos.findIndex(b => mesmoBloco(b, de)) + sentido];
    if (alvo && !blocoCheio(de, alvo)) mudar(h => logica().moverSlide(h, de, Object.assign({}, alvo, { i: sentido < 0 ? 999 : 0 })));
  }

  // ── Janela do slide ───────────────────────────────────────────────────────
  const slideEm = p => logica().slidesDe(logica().lerBloco(est.rascunho, p))[p.i];

  function fecharJanela() {
    est.editor = null; est.versoes = null; est.tes = null; est.ese = null;
    if (temTela()) document.querySelectorAll(".liv-ampliado").forEach(e => e.remove());
  }

  function janela(html, doEse) {
    if (!doEse) est.ese = null;           // resposta atrasada não passa por cima de outra janela
    document.querySelectorAll(".liv-ampliado").forEach(e => e.remove());
    const ov = document.createElement("div");
    ov.className = "liv-ampliado";
    ov.innerHTML = `<div class="liv-janela">${html}</div>`;
    ov.onclick = e => { if (e.target === ov) { fecharJanela(); pintar(); } };
    document.body.appendChild(ov);
    return ov;
  }

  // ── "Por que aparece?" ────────────────────────────────────────────────────
  function htmlPorque(fato, sim, digitado) {
    const campanha = campanhaAtual(), nomes = campanha.nomes || {};
    const nome = f => nomeFato(campanha, f, true).nome;
    const lista = (chave, fatos) => fatos.length
      ? `<small class="liv-pede">${esc(t(chave, { lista: fatos.map(nome).join(", ") }))}</small>` : "";
    const pede = req => {
      const outros = logica().literais(req).filter(l => l.tipo !== "fato");
      return outros.length ? `<small class="liv-pede">${esc(t("ui.editor.livro.porque.tambem", { lista: outros.map(l => textoLiteral(campanha, l)).join(", ") }))}</small>` : "";
    };
    const passos = logica().passos(campanha.fatos, fato);
    const itens = passos.map(p => {
      const fontes = p.fontes.map(f => `<li>${esc(t("ui.editor.livro.evento." + f.tipo, { onde: f.onde, texto: f.texto, fato: nome(p.fato) }))}`
        + ` ${botaoAbrir(f.abrir)}${lista("ui.editor.livro.porque.exige", f.exige || [])}${pede(f.requisito)}${lista("ui.editor.livro.porque.proibe", (f.proibe || []).filter(x => x !== p.fato))}</li>`).join("");
      return `<li><b>${esc(nome(p.fato))}</b> <small>${esc(p.fato)}</small>`
        + (p.fontes.length > 1 ? `<p class="liv-dica">${esc(t("ui.editor.livro.porque.um_destes"))}</p>` : "")
        + (fontes ? `<ul>${fontes}</ul>` : `<p class="liv-erro-texto">${esc(t("ui.editor.livro.porque.sem_origem"))}</p>`) + `</li>`;
    });
    // Com os dados reais a cadeia chega a vinte passos: o que veio antes fica recolhido.
    const corte = itens.length > 4 ? itens.length - 3 : 0;
    const caminho = (corte ? `<details><summary>${esc(t("ui.editor.livro.porque.antes", { n: corte }))}</summary>`
        + `<ol class="liv-passos">${itens.slice(0, corte).join("")}</ol></details>` : "")
      + `<ol class="liv-passos" start="${corte + 1}">${itens.slice(corte).join("")}</ol>`;
    const campo = (id, chave, valor, dica) => `<label>${esc(t(chave))} <input id="${id}" maxlength="60" value="${esc(valor || "")}" placeholder="${esc(dica)}"></label>`;
    return `<h3>${esc(t(sim ? "ui.editor.livro.porque.titulo" : "ui.editor.livro.porque.titulo_nao", { nome: nomeFato(campanha, fato, sim).nome }))}</h3>`
      + caminho
      + `<h3>${esc(t("ui.editor.livro.porque.nomes"))}</h3><div class="liv-linha">`
      + campo("liv-n-sim", "ui.editor.livro.porque.nome_sim", digitado ? digitado.positivo : nomes[fato], nome(fato))
      + campo("liv-n-nao", "ui.editor.livro.porque.nome_nao", digitado ? digitado.negativo : nomes["!" + fato], t("ui.editor.livro.etq.nao", { nome: nome(fato) }))
      + `</div>` + (digitado && est.erro ? `<p class="liv-erro-texto">${esc(est.erro)}</p>` : "")
      + `<div class="liv-linha"><button type="button" id="liv-n-salvar">${esc(t("ui.editor.livro.porque.salvar"))}</button>`
      + `<button type="button" id="liv-n-fechar">${esc(t("ui.editor.livro.porque.fechar"))}</button></div>`;
  }

  function abrirPorque(fato, sim, digitado) {
    const ov = janela(htmlPorque(fato, sim, digitado));
    ov.querySelectorAll("[data-abrir]").forEach(el => el.onclick = () => { fecharJanela(); abrir(JSON.parse(el.dataset.abrir)); });
    ov.querySelector("#liv-n-fechar").onclick = () => { fecharJanela(); pintar(); };
    ov.querySelector("#liv-n-salvar").onclick = () => {
      const positivo = ov.querySelector("#liv-n-sim").value, negativo = ov.querySelector("#liv-n-nao").value;
      fecharJanela();
      // Recusado (arquivo mudou em outro lugar): reabre com o que foi digitado.
      salvarNomes(fato, positivo, negativo).then(() => { if (est.erro) abrirPorque(fato, sim, { positivo, negativo }); });
    };
  }

  // Os nomes moram na organização da campanha; o rascunho dos slides não é tocado.
  function salvarNomes(fato, positivo, negativo) {
    const id = campanhaAtual().id;
    const grupos = est.dados.grupos.map(g => {
      if (g.id !== id) return g;
      const nomes = Object.assign({}, g.nomes);
      [[fato, positivo], ["!" + fato, negativo]].forEach(([chave, valor]) => {
        if (String(valor || "").trim()) nomes[chave] = String(valor).trim(); else delete nomes[chave];
      });
      return Object.assign({}, g, { nomes });
    });
    return salvar(grupos);
  }

  function abrirSlide(p) {
    if (est.salvando || !slideEm(p)) return;
    est.editor = { p, guardado: false, status: "" };
    pintarSlide();
  }

  // Edição dentro da janela: um passo de Desfazer por janela, sem redesenhar o livro a cada tecla.
  function editarAberto(campos, redesenhar) {
    const ed = est.editor;
    if (!ed || est.salvando) return;
    if (!ed.guardado) { est.pilha.push(est.rascunho); ed.guardado = true; }
    est.rascunho = logica().editarSlide(est.rascunho, ed.p, campos);
    if (redesenhar) pintarSlide();
  }

  // ── Assistir com "E se…?" ─────────────────────────────────────────────────
  // Quem decide o que aparece é o servidor, com a regra do jogo; aqui só se pergunta e se mostra.
  function encadeadasDe(destino) {
    const out = {};
    campanhaAtual().capitulos.forEach(c => c.versoes.forEach(v => {
      if (v.destino === destino) (v.etapas || []).forEach(e => { if (e.encadear) out[e.file] = true; });
    }));
    return out;
  }

  function assistir(onde) {
    const blocos = logica().cenaDoMomento(est.rascunho[onde.destino], encadeadasDe(onde.destino), onde);
    const slides = blocos.reduce((lista, b) => lista.concat(logica().slidesDe(b)), []);
    // No momento que inclui o fim da rota, o jogo já deu a própria rota por concluída.
    const h = est.rascunho[onde.destino];
    const marcadas = new Set(blocos.includes(h.outro_rota) ? ["destino:" + JSON.stringify(onde.destino)] : []);
    est.ese = { blocos, slides, perguntas: logica().perguntas(slides), marcadas, res: null, pedido: 0 };
    return atualizarEse();
  }

  function atualizarEse() {
    const ese = est.ese, pedido = ++ese.pedido;
    return window.EDITOR_SAVE.previewStory(ese.blocos, logica().cenario(ese.perguntas, ese.marcadas)).then(res => {
      if (est.ese !== ese || pedido !== ese.pedido) return;           // resposta de uma marcação antiga
      const raiz = temTela() ? $("#livro-editor-view") : null;
      if (raiz && raiz.style.display === "none") { est.ese = null; return; }   // saiu da aba
      ese.res = res; pintarEse();
    }, e => {
      if (est.ese === ese && pedido === ese.pedido) { est.ese = null; est.erro = t("ui.editor.livro.erro", { erro: e.message }); fecharJanela(); pintar(); }
    });
  }

  function htmlEse() {
    const ese = est.ese, campanha = campanhaAtual();
    const caixas = ese.perguntas.map(p => `<label class="liv-ese-caixa"><input type="checkbox" data-pergunta="${esc(p.chave)}"${ese.marcadas.has(p.chave) ? " checked" : ""}> `
      + `${esc(textoLiteral(campanha, p))}</label>`).join("");
    let visivel = 0;
    const linhas = ese.slides.map((s, i) => {
      const aparece = !!ese.res.mantidos[i], lits = logica().literais(s.requisito, s.negar);
      const quando = lits.length ? lits.map(l => textoLiteral(campanha, l)).join(" + ") : t("ui.editor.livro.etq.sempre");
      const vazio = !aparece && !(s.text || "").trim() && !s.image && !s.video && !s.cinematica;
      const miolo = `<b>${i + 1}</b> ${esc((s.text || "").slice(0, 70) || (s.video ? "🎬" : s.cinematica ? "🎭" : "🖼"))} <small>${esc(vazio ? t("ui.editor.livro.ese.vazio") : quando)}</small>`;
      return { aparece, html: aparece ? `<li><button type="button" data-de="${visivel++}">▶ ${miolo}</button></li>` : `<li>${miolo}</li>` };
    });
    const lista = (chave, quais) => quais.length ? `<h4>${esc(t(chave))}</h4><ul class="liv-ese-lista">${quais.map(l => l.html).join("")}</ul>` : "";
    return `<h3>${esc(t("ui.editor.livro.ese.titulo"))}</h3>`
      + (caixas ? `<p class="liv-dica">${esc(t("ui.editor.livro.ese.aconteceu"))}</p><div class="liv-linha">${caixas}</div>` : "")
      + lista("ui.editor.livro.ese.aparece", linhas.filter(l => l.aparece))
      + lista("ui.editor.livro.ese.fora", linhas.filter(l => !l.aparece))
      + (visivel ? "" : `<p class="liv-aviso-texto">${esc(t("ui.editor.livro.ese.nada"))}</p>`)
      + `<div class="liv-linha"><button type="button" id="liv-ese-tocar"${visivel ? "" : " disabled"}>▶ ${esc(t("ui.editor.livro.ese.botao"))}</button>`
      + `<button type="button" id="liv-ese-fechar">${esc(t("ui.editor.livro.slide.fechar"))}</button></div>`;
  }

  function pintarEse() {
    const ese = est.ese, ov = janela(htmlEse(), true);
    ov.onclick = e => { if (e.target === ov) { fecharJanela(); pintar(); } };
    ov.querySelectorAll("[data-pergunta]").forEach(el => el.onchange = () => {
      if (el.checked) ese.marcadas.add(el.dataset.pergunta); else ese.marcadas.delete(el.dataset.pergunta);
      return atualizarEse();
    });
    ov.querySelectorAll("[data-de]").forEach(el => el.onclick = () => tocar(ese.res.beat, Number(el.dataset.de)));
    ov.querySelector("#liv-ese-tocar").onclick = () => tocar(ese.res.beat, 0);
    ov.querySelector("#liv-ese-fechar").onclick = () => { fecharJanela(); pintar(); };
  }

  // O reprodutor é o próprio jogo em modo prévia, numa moldura sobre o editor.
  function tocar(beat, inicio) {
    if (!beat || est.cine) return;        // Enter sobre o botão escondido não abre outro
    if (temTela() && document.activeElement && document.activeElement.blur) document.activeElement.blur();
    const tela = document.createElement("div");
    tela.className = "liv-cine";
    const url = window.EDITOR_CLIENTE ? window.EDITOR_CLIENTE.url("?preview=1") : "../index.html?preview=1";
    tela.innerHTML = `<button type="button" id="liv-cine-fechar">✕ ${esc(t("ui.editor.livro.slide.fechar"))}</button>`
      + `<iframe src="${esc(url)}" allow="autoplay"></iframe>`;
    const quadro = tela.querySelector("iframe");
    const fechar = est.cine = () => { est.cine = null; window.removeEventListener("message", ouvir); tela.remove(); };
    const ouvir = e => {
      if (e.source !== quadro.contentWindow || !e.data) return;
      if (e.data.type === "preview_ready") {
        quadro.contentWindow.postMessage({ type: "preview_story", beat, inicio }, "*");
        if (quadro.focus) quadro.focus();
      }
      if (e.data.type === "preview_story_fim") fechar();
    };
    window.addEventListener("message", ouvir);
    tela.querySelector("#liv-cine-fechar").onclick = fechar;
    document.body.appendChild(tela);
  }

  // ── Janela do tesouro ─────────────────────────────────────────────────────
  const itensDoJogo = () => (window.EDITOR && window.EDITOR.itensTesouro && window.EDITOR.itensTesouro())
    || (window.EDITOR_CATALOG || {}).items || [];

  function abrirTesouro(p) {
    if (est.salvando || !window.EDITOR_TESOURO) return;
    est.tes = { destino: p.destino, etapa: p.etapa, guardado: false };
    pintarTesouro();
  }

  function pintarTesouro() {
    const p = est.tes;
    const et = p && est.rascunho[p.destino] && est.rascunho[p.destino].etapas[p.etapa];
    if (!et) return;
    const comp = window.EDITOR_TESOURO, itens = itensDoJogo();
    const anterior = document.querySelector(".liv-janela");
    const rolagem = anterior ? anterior.scrollTop : 0;
    const mapa = et.tesouro_do_mapa;
    const doMapa = logica().temTesouro(et.tesouro) ? "" : `<p class="liv-dica">${esc(mapa
      ? t("ui.editor.livro.tesouro.do_mapa", { achados: mapa.achados, moedas: mapa.moedas, fixos: mapa.fixos.length })
      : t("ui.editor.livro.tesouro.mapa_sem"))}</p>`;
    const partes = [["tesouro", "lt", "tabuleiro", "ui.editor.livro.tesouro.definir"],
                    ["premio", "lp", "premio", "ui.editor.livro.tesouro.dar_premio"]];
    const receitaDe = campo => et[campo] ? copia(et[campo]) : null;
    const ov = janela(`<h3>💰 ${esc(t("ui.editor.livro.masmorra", { n: p.etapa + 1, nome: et.nome }))}</h3>`
      + partes.map(([campo, pre, tipo, rotulo]) => `<section class="liv-bloco"><h4>${esc(t("ui.editor.livro.tesouro." + tipo))}</h4>`
        + (campo === "tesouro" ? doMapa : "")
        + `<div id="liv-tes-${campo}">${comp.html(pre, receitaDe(campo), itens, t(rotulo))}</div></section>`).join("")
      + `<button type="button" id="liv-t-ok">${esc(t("ui.editor.livro.slide.fechar"))}</button>`);
    const janelaNova = ov.querySelector(".liv-janela");
    if (janelaNova) janelaNova.scrollTop = rolagem;
    ov.querySelector("#liv-t-ok").onclick = () => { fecharJanela(); pintar(); };
    partes.forEach(([campo, pre, tipo]) => {
      const receita = receitaDe(campo);
      const previa = window.EDITOR_SAVE && window.EDITOR_SAVE.previewTesouro;
      comp.ligar(ov.querySelector("#liv-tes-" + campo), pre, receita, {
        itens,
        aoMudar: (nova, redesenhar) => {
          if (est.salvando || est.tes !== p) return;
          if (!p.guardado) { est.pilha.push(est.rascunho); p.guardado = true; }
          est.rascunho = logica().definirTesouro(est.rascunho, p.destino, p.etapa, campo, nova);
          if (redesenhar !== false) pintarTesouro();
        },
        ver: previa ? r => window.EDITOR_SAVE.previewTesouro({ file: et.file, receita: r, tipo }) : null,
      });
    });
  }

  // O que a janela sabe editar: nenhuma condição, ou uma só (marcador ou item).
  function condicaoSimples(s) {
    const lits = logica().literais(s.requisito, s.negar);
    if (!lits.length) return { modo: "", oque: "" };
    const l = lits[0];
    if (lits.length > 1 || (l.tipo !== "fato" && l.tipo !== "item")) return null;
    return { modo: l.sim ? "tem" : "nao", oque: l.tipo === "item" ? "__item" : "f:" + l.valor };
  }

  function fraseCondicao(campanha, s) {
    const lits = logica().literais(s.requisito, s.negar);
    return lits.length ? t("ui.editor.livro.slide.aparece_so", { x: lits.map(l => textoLiteral(campanha, l)).join(" + ") })
      : t("ui.editor.livro.slide.aparece_sempre");
  }

  function htmlCondicao(s) {
    const campanha = campanhaAtual(), c = condicaoSimples(s);
    const frase = `<p class="liv-dica" id="liv-s-frase">${esc(fraseCondicao(campanha, s))}</p>`;
    if (!c) return frase + `<p class="liv-dica">${esc(t("ui.editor.livro.slide.cond_outra"))}</p>`;
    const opcao = (v, texto, atual) => `<option value="${esc(v)}"${v === atual ? " selected" : ""}>${esc(texto)}</option>`;
    const atual = c.oque.startsWith("f:") ? c.oque.slice(2) : "";
    const marcadores = [...new Set(Object.keys(campanha.fatos || {}).concat(atual || []))]
      .map(f => [f, nomeFato(campanha, f, true).nome]).sort((a, b) => a[1].localeCompare(b[1]));
    return `<div class="liv-linha"><label>${esc(t("ui.editor.livro.slide.quando"))} <select id="liv-s-cond">`
      + opcao("", t("ui.editor.livro.slide.sempre"), c.modo) + opcao("tem", t("ui.editor.livro.slide.se"), c.modo)
      + opcao("nao", t("ui.editor.livro.slide.se_nao"), c.modo) + `</select></label>`
      + `<select id="liv-s-oque"${c.modo ? "" : " hidden"}>` + opcao("", t("ui.editor.livro.slide.escolha"), c.oque)
      + marcadores.map(([f, nome]) => opcao("f:" + f, nome, c.oque)).join("")
      + opcao("__item", t("ui.editor.livro.slide.um_item"), c.oque) + `</select>`
      + `<input id="liv-s-item" value="${esc((s.requisito && s.requisito.item_id) || "")}" placeholder="${esc(t("ui.editor.livro.slide.item"))}"${c.oque === "__item" ? "" : " hidden"}></div>`
      + frase
      + `<p id="liv-s-falta" class="liv-aviso-texto" hidden>${esc(t("ui.editor.livro.slide.falta"))}</p>`
      + `<button type="button" id="liv-s-porque"${atual ? "" : " hidden"}>${esc(t("ui.editor.livro.porque.botao"))}</button>`;
  }

  function ligarCondicao(q) {
    const cond = q("#liv-s-cond"), oque = q("#liv-s-oque"), item = q("#liv-s-item"), porque = q("#liv-s-porque");
    if (!cond) return;
    const aplicar = () => {
      const modo = cond.value, escolha = oque.value, id = (item.value || "").trim(), nao = modo === "nao";
      let campos = { requisito: null, negar: false };
      if (modo && escolha === "__item" && id) campos = { requisito: { item_id: id }, negar: nao };
      else if (modo && escolha.startsWith("f:")) campos = { requisito: { [nao ? "sem_fato" : "fato"]: escolha.slice(2) }, negar: false };
      editarAberto(campos);
      oque.hidden = !modo;
      item.hidden = !modo || escolha !== "__item";
      q("#liv-s-falta").hidden = !modo || !!campos.requisito;
      porque.hidden = !(campos.requisito && escolha.startsWith("f:"));
      q("#liv-s-frase").textContent = fraseCondicao(campanhaAtual(), slideEm(est.editor.p));
    };
    cond.onchange = aplicar; oque.onchange = aplicar; item.oninput = aplicar;
    porque.onclick = () => abrirPorque(oque.value.slice(2), cond.value !== "nao");
  }

  function pintarSlide() {
    const ed = est.editor, s = ed && slideEm(ed.p);
    if (!s) { fecharJanela(); pintar(); return; }
    const destinos = blocosDaCampanha().map((b, i) =>
      `<option value="${i}"${mesmoBloco(b, ed.p) ? " selected" : ""}>${esc(b.rotulo)}</option>`).join("");
    const midia = s.video ? `<video src="${esc(src(s.video))}" controls></video>`
      : s.image ? `<img src="${esc(src(s.image, 768))}" alt="">`
      : s.cinematica ? `<p>🎭 ${esc(t("ui.editor.livro.slide.cinematica", { id: s.cinematica }))}</p>` : "";
    const ov = janela(
      `<h3>${esc(t("ui.editor.livro.slide.titulo", { n: ed.p.i + 1 }))}</h3>${midia}`
      + `<div class="liv-linha"><button type="button" id="liv-s-img">${esc(t("ui.editor.livro.slide.trocar"))}</button>`
      + (s.image ? `<button type="button" id="liv-s-semimg">${esc(t("ui.editor.livro.slide.tirar"))}</button>`
        + `<select id="liv-s-fit"><option value="">${esc(t("ui.editor.livro.slide.cobrir"))}</option><option value="contain"${s.fit === "contain" ? " selected" : ""}>${esc(t("ui.editor.livro.slide.inteira"))}</option></select>` : "")
      + (s.cinematica ? "" : `<button type="button" id="liv-s-video">${esc(t("ui.editor.livro.slide." + (s.video ? "trocar_video" : "escolher_video")))}</button>`)
      + (s.video ? `<button type="button" id="liv-s-semvideo">${esc(t("ui.editor.livro.slide.tirar_video"))}</button>` : "")
      + (ed.status ? `<span class="liv-dica">${esc(ed.status)}</span>` : "") + `</div>`
      + (s.video ? `<p class="liv-dica">${esc(t("ui.editor.livro.slide.video_dica"))}</p>` : "")
      + `<textarea id="liv-s-texto" maxlength="2000" rows="6" placeholder="${esc(t("ui.editor.livro.slide.texto"))}">\n${esc(s.text || "")}</textarea>`
      + htmlCondicao(s)
      + `<div class="liv-linha"><label>${esc(t("ui.editor.livro.slide.mover_para"))} <select id="liv-s-mover">${destinos}</select></label></div>`
      + `<div class="liv-linha"><button type="button" id="liv-s-dup">${esc(t("ui.editor.livro.slide.duplicar"))}</button>`
      + `<button type="button" id="liv-s-del">${esc(t("ui.editor.livro.slide.apagar"))}</button>`
      + `<button type="button" id="liv-s-ok">${esc(t("ui.editor.livro.slide.fechar"))}</button></div>`);
    const q = id => ov.querySelector(id);
    q("#liv-s-texto").oninput = e => editarAberto({ text: e.target.value });
    q("#liv-s-img").onclick = () => escolherMidia("image", "image/*");
    if (q("#liv-s-video")) q("#liv-s-video").onclick = () => escolherMidia("video", "video/mp4,video/webm");
    if (q("#liv-s-semvideo")) q("#liv-s-semvideo").onclick = () => editarAberto({ video: "" }, true);
    if (q("#liv-s-semimg")) q("#liv-s-semimg").onclick = () => editarAberto({ image: "" }, true);
    if (q("#liv-s-fit")) q("#liv-s-fit").onchange = e => editarAberto({ fit: e.target.value });
    ligarCondicao(q);
    q("#liv-s-mover").onchange = e => {
      const alvo = blocosDaCampanha()[Number(e.target.value)];
      const de = ed.p;
      fecharJanela();
      if (!blocoCheio(de, alvo)) mudar(h => logica().moverSlide(h, de, Object.assign({}, alvo, { i: 999 })));
      pintar();
    };
    q("#liv-s-dup").onclick = () => { const p = ed.p; fecharJanela(); mudar(h => logica().duplicarSlide(h, p)); pintar(); };
    q("#liv-s-del").onclick = () => { const p = ed.p; fecharJanela(); mudar(h => logica().apagarSlide(h, p)); };
    q("#liv-s-ok").onclick = () => { fecharJanela(); pintar(); };
  }

  // O envio grava por cima de um arquivo de mesmo nome: perguntar antes.
  async function podeEnviar(nome) {
    let existe;
    try { existe = (await fetch("../assets/story/" + encodeURIComponent(nome), { cache: "no-store" })).ok; }
    // Aberto por duplo clique, o navegador não deixa conferir, mas o envio funciona.
    catch (_e) { return window.confirm(t("ui.editor.livro.slide.nao_conferi", { nome })); }
    return !existe || window.confirm(t("ui.editor.livro.slide.substituir", { nome }));
  }

  function escolherMidia(campo, aceita) {
    const sessao = est.editor;
    const inp = document.createElement("input");
    inp.type = "file"; inp.accept = aceita;
    inp.onchange = async () => {
      const f = inp.files[0];
      if (!f || est.editor !== sessao || !(await podeEnviar(f.name))) return;
      sessao.status = t("ui.editor.livro.slide.enviando"); pintarSlide();
      try {
        const nome = await window.STORY_UPLOAD.upload(f);
        sessao.status = "";
        // Quem decide o campo é o arquivo: um .mp4 no campo de imagem não toca no jogo.
        const destino = /\.(mp4|webm)$/i.test(nome) ? "video" : campo === "video" ? "image" : campo;
        if (est.editor === sessao) editarAberto({ [destino]: "assets/story/" + nome }, true);
      } catch (e) {
        sessao.status = t("ui.editor.livro.erro", { erro: e.message });
        if (est.editor === sessao) pintarSlide();
      }
    };
    inp.click();
  }

  // ── Versões anteriores ────────────────────────────────────────────────────
  const destinosDaCampanha = () => {
    const g = (est.dados.grupos || []).find(x => x.id === (campanhaAtual() || {}).id);
    return g ? [].concat(...g.secoes.map(s => s.destinos)) : [];
  };

  function restaurar(id) {
    if (est.salvando) return Promise.resolve();
    if (pendentes().length && !descartar()) return Promise.resolve();
    if (!window.confirm(t("ui.editor.livro.versoes.confirma"))) return Promise.resolve();
    return window.EDITOR_SAVE.restoreCampaignVersion(id, destinosDaCampanha(), est.dados.versao_mundo, idioma())
      .then(d => {
        fecharJanela(); est.rascunho = null; receber(d); avisarMapa(); est.erro = ""; pintar();
        if (est.bib.aberta) carregarMidia();
      },
        e => {
          fecharJanela();
          const msg = t("ui.editor.livro.erro", { erro: e.message });
          return carregar().then(() => { est.erro = msg; pintar(); });
        });
  }

  function abrirVersoes() {
    return window.EDITOR_SAVE.loadCampaignVersions(idioma()).then(r => {
      est.versoes = r.versoes;
      const daqui = destinosDaCampanha();
      const linhas = r.versoes.map(v => {
        const meus = v.mudados.filter(d => daqui.includes(d));
        const resto = v.mudados.length - meus.length;
        const quais = (meus.length ? meus.map(nomeDestino).join(", ") : t("ui.editor.livro.versoes.nada"))
          + (resto ? " " + t("ui.editor.livro.versoes.outros", { n: resto }) : "");
        return `<li><span><b>${esc(v.quando)}</b> · ${esc(t("ui.editor.livro.versoes.origem." + v.origem))}<br><small>${esc(quais)}</small></span>`
          + `<button type="button" data-restaurar="${esc(v.id)}"${meus.length ? "" : " disabled"}>${esc(t("ui.editor.livro.versoes.restaurar"))}</button></li>`;
      }).join("");
      const ov = janela(`<h3>${esc(t("ui.editor.livro.versoes.titulo"))}</h3>`
        + (linhas ? `<ul class="liv-lista-versoes">${linhas}</ul>` : `<p>${esc(t("ui.editor.livro.versoes.vazio"))}</p>`)
        + `<button type="button" id="liv-v-fechar">${esc(t("ui.editor.livro.slide.fechar"))}</button>`);
      ov.querySelectorAll("[data-restaurar]").forEach(el => el.onclick = () => restaurar(el.dataset.restaurar));
      ov.querySelector("#liv-v-fechar").onclick = () => fecharJanela();
    }).catch(e => { est.erro = t("ui.editor.livro.erro", { erro: e.message }); pintar(); });
  }

  // ── Biblioteca ────────────────────────────────────────────────────────────
  // O uso dentro dos destinos vem do rascunho (o que o autor vê), não do disco.
  function emUsoNoRascunho() {
    const usados = new Set();
    Object.values(est.rascunho || {}).forEach(h =>
      [h.outro_rota].concat(...h.etapas.map(e => [e.intro, e.outro])).forEach(bloco =>
        logica().slidesDe(bloco).forEach(s => { if (s.image) usados.add(s.image); if (s.video) usados.add(s.video); })));
    return usados;
  }

  const nomeArquivo = m => m.caminho.slice(m.caminho.lastIndexOf("/") + 1);

  function listaBiblioteca() {
    const usados = emUsoNoRascunho(), busca = est.bib.busca.trim().toLowerCase();
    return (est.bib.midia || []).filter(m =>
      (!est.bib.semUso || (!m.usada && !usados.has(m.caminho)))
      && (!busca || nomeArquivo(m).toLowerCase().includes(busca)));
  }

  function htmlGrade() {
    if (!est.bib.midia) return est.bib.erro ? "" : `<p class="liv-dica">${esc(t("ui.editor.livro.carregando"))}</p>`;
    const lista = listaBiblioteca();
    if (!lista.length) return `<p class="liv-dica">${esc(t("ui.editor.livro.bib.nada"))}</p>`;
    return lista.map(m => `<div class="liv-arquivo" draggable="true" data-caminho="${esc(m.caminho)}" title="${esc(nomeArquivo(m))}">`
      + (m.tipo === "video" ? `<span class="liv-icone">🎬</span>`
        : `<img src="${esc(src(m.caminho, 192))}" alt="" loading="lazy" draggable="false">`)
      + `<small>${esc(nomeArquivo(m))}</small>`
      + (m.antiga ? `<small class="liv-aviso-texto">${esc(t("ui.editor.livro.bib.antiga"))}</small>` : "")
      + `</div>`).join("");
  }

  function htmlBiblioteca() {
    return `<aside class="liv-bib"><h3>${esc(t("ui.editor.livro.bib.titulo"))}</h3>`
      + `<input id="liv-bib-busca" type="search" value="${esc(est.bib.busca)}" placeholder="${esc(t("ui.editor.livro.bib.busca"))}">`
      + `<label><input type="checkbox" id="liv-bib-semuso"${est.bib.semUso ? " checked" : ""}> ${esc(t("ui.editor.livro.bib.sem_uso"))}</label>`
      + `<button type="button" id="liv-bib-enviar">${esc(t("ui.editor.livro.bib.enviar"))}</button>`
      + (est.bib.erro ? `<p class="liv-erro-texto">${esc(est.bib.erro)}</p>` : "")
      + `<p class="liv-dica">${esc(t("ui.editor.livro.bib.dica"))}</p>`
      + `<div class="liv-grade">${htmlGrade()}</div></aside>`;
  }

  function carregarMidia() {
    return window.EDITOR_SAVE.listStoryMedia().then(r => { est.bib.midia = r.midia; est.bib.erro = ""; },
      e => { est.bib.erro = t("ui.editor.livro.erro", { erro: e.message }); }).then(pintar);
  }

  function alternarBiblioteca() {
    est.bib.aberta = !est.bib.aberta; est.bib.erro = "";
    pintar();
    if (est.bib.aberta) carregarMidia();
  }

  async function enviar(f) {
    if (!(await podeEnviar(f.name))) return;
    est.bib.erro = "";
    try { await window.STORY_UPLOAD.upload(f); }
    catch (e) { est.bib.erro = t("ui.editor.livro.erro", { erro: e.message }); }
    await carregarMidia();
  }

  function soltarMidia(bloco, i, substituir, midia) {
    const p = Object.assign({}, bloco, { i });
    const slide = logica().slidesDe(logica().lerBloco(est.rascunho, p))[i];
    const cria = !(substituir && slide && !slide.cinematica);
    if (cria && logica().cheio(est.rascunho, p)) {
      est.erro = t("ui.editor.livro.bloco_cheio", { n: logica().MAX_SLIDES });
      pintar();
      return;
    }
    mudar(h => logica().aplicarMidia(h, p, substituir, midia));
  }

  function ligarBiblioteca(raiz) {
    const painel = raiz.querySelector(".liv-bib");
    if (!painel) return;
    const ligarGrade = () => painel.querySelectorAll(".liv-arquivo").forEach(el => el.ondragstart = e => {
      est.arrasto = { tipo: "midia", midia: est.bib.midia.find(m => m.caminho === el.dataset.caminho) };
      e.dataTransfer.effectAllowed = "copy"; e.dataTransfer.setData("text/plain", "liv");
    });
    const refazerGrade = () => { painel.querySelector(".liv-grade").innerHTML = htmlGrade(); ligarGrade(); };
    painel.querySelector("#liv-bib-busca").oninput = e => { est.bib.busca = e.target.value; refazerGrade(); };
    painel.querySelector("#liv-bib-semuso").onchange = e => { est.bib.semUso = e.target.checked; refazerGrade(); };
    painel.querySelector("#liv-bib-enviar").onclick = () => {
      const inp = document.createElement("input");
      inp.type = "file"; inp.accept = "image/*,video/mp4,video/webm";
      inp.onchange = () => { if (inp.files[0]) enviar(inp.files[0]); };
      inp.click();
    };
    ligarGrade();
  }

  // ── Arrastar ──────────────────────────────────────────────────────────────
  const ondeEsta = el => Object.assign(JSON.parse(el.closest("[data-bloco]").dataset.bloco),
    { i: Number(el.closest(".liv-slide").dataset.i) });

  function ligarArrasto(raiz) {
    const iniciar = (e, dados) => { est.arrasto = dados; e.dataTransfer.effectAllowed = "move"; e.dataTransfer.setData("text/plain", "liv"); };
    raiz.querySelectorAll(".liv-slide").forEach(el => el.ondragstart = e => iniciar(e, { tipo: "slide", de: ondeEsta(el) }));
    // Arrasto cancelado não pode ficar armado (soltar um arquivo depois moveria o slide).
    raiz.ondragend = () => { est.arrasto = null; };
    raiz.querySelectorAll(".liv-faixa").forEach(faixaEl => {
      const aceita = () => est.arrasto && (est.arrasto.tipo === "slide" || est.arrasto.tipo === "midia");
      faixaEl.ondragover = e => { if (aceita()) e.preventDefault(); };
      faixaEl.ondrop = e => {
        if (!aceita()) return;
        const a = est.arrasto; est.arrasto = null;
        e.preventDefault();
        const sobre = e.target.closest(".liv-slide");
        const linhas = [...faixaEl.querySelectorAll(".liv-slide")];
        let i = logica().indiceDeSoltar(linhas.map(l => { const r = l.getBoundingClientRect(); return r.top + r.height / 2; }), e.clientY);
        if (a.tipo === "midia") {
          // nas bordas do slide entra ao lado; no miolo troca o arquivo dele
          const trocar = !!(sobre && e.target.closest(".liv-mini"));
          if (sobre) {
            const r = sobre.getBoundingClientRect();
            i = Number(sobre.dataset.i) + (!trocar && e.clientY > r.top + r.height / 2 ? 1 : 0);
          }
          soltarMidia(JSON.parse(faixaEl.dataset.bloco), i, trocar, a.midia);
          return;
        }
        if (sobre) {
          const r = sobre.getBoundingClientRect();
          i = Number(sobre.dataset.i) + (e.clientY > r.top + r.height / 2 ? 1 : 0);
        }
        soltarSlide(a.de, Object.assign(JSON.parse(faixaEl.dataset.bloco), { i }));
      };
    });
    raiz.querySelectorAll(".liv-masmorra[data-etapa]").forEach(el => {
      el.ondragstart = e => iniciar(e, { tipo: "etapa", destino: el.dataset.destino, de: Number(el.dataset.etapa) });
      el.ondragover = e => { if (est.arrasto && est.arrasto.tipo === "etapa") e.preventDefault(); };
      el.ondrop = e => {
        const a = est.arrasto; est.arrasto = null;
        if (!a || a.tipo !== "etapa" || a.destino !== el.dataset.destino) return;
        e.preventDefault();
        mudar(h => logica().moverEtapa(h, a.destino, a.de, Number(el.dataset.etapa)));
      };
    });
    // Parar um instante sobre um capítulo da lista o abre, para soltar o slide lá.
    let espera = null;
    raiz.querySelectorAll(".liv-lista [data-capitulo]").forEach(el => {
      el.ondragenter = () => {
        if (!est.arrasto || est.arrasto.tipo === "etapa") return;
        clearTimeout(espera);
        espera = setTimeout(() => { if (est.arrasto) { est.capitulo = el.dataset.capitulo; est.versao = 0; pintar(); } }, 600);
      };
      el.ondragleave = () => clearTimeout(espera);
    });
  }

  // ── Desenho ───────────────────────────────────────────────────────────────
  function pintar() {
    if (!temTela()) return;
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
    const grade = raiz.querySelector(".liv-grade");
    const rolagemGrade = grade ? grade.scrollTop : 0;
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
        + `<button type="button" id="liv-biblioteca" class="${est.bib.aberta ? "active" : ""}">${esc(t("ui.editor.livro.bib.botao"))}</button>`
        + `<button type="button" id="liv-historico">${esc(t("ui.editor.livro.versoes.botao"))}</button>`
        + `<span class="liv-visoes">${visoes}</span></div>` + htmlBarra()
        + (est.visao === "mapa" ? htmlMapa(campanha) : est.visao === "alertas" ? htmlAlertas(campanha)
          : est.bib.aberta ? `<div class="liv-com-bib">${htmlLivro(campanha)}${htmlBiblioteca()}</div>` : htmlLivro(campanha));
    }
    ligar(raiz);
    const novaGrade = raiz.querySelector(".liv-grade");
    if (novaGrade) novaGrade.scrollTop = rolagemGrade;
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
    clique("[data-assistir]", el => assistir(JSON.parse(el.dataset.assistir)));
    clique(".liv-mini", el => abrirSlide(ondeEsta(el)));
    clique("[data-mover]", el => passo(ondeEsta(el), Number(el.dataset.mover)));
    clique(".liv-add", el => {
      const onde = JSON.parse(el.closest("[data-bloco]").dataset.bloco);
      const i = logica().slidesDe(logica().lerBloco(est.rascunho, onde)).length;
      const p = Object.assign(onde, { i });
      mudar(h => logica().inserirSlide(h, p, { text: "" }));
      abrirSlide(p);
    });
    clique("[data-porque]", el => abrirPorque(el.dataset.porque, el.dataset.sim === "1"));
    clique("[data-tesouro]", el => abrirTesouro(JSON.parse(el.dataset.tesouro)));
    clique("[data-etapa-mover]", el => mudar(h => logica().moverEtapa(h, el.dataset.destino,
      Number(el.dataset.etapa), Number(el.dataset.etapa) + Number(el.dataset.etapaMover))));
    clique("#liv-gravar", salvarRascunho);
    clique("#liv-descartar", descartar);
    clique("#liv-desfazer", desfazer);
    clique("#liv-historico", abrirVersoes);
    clique("#liv-biblioteca", () => { est.visao = "livro"; alternarBiblioteca(); });
    ligarBiblioteca(raiz);
    ligarArrasto(raiz);
  }

  if (window.addEventListener) window.addEventListener("beforeunload", e => {
    if (pendentes().length) { e.preventDefault(); e.returnValue = ""; }
  });
  function tecla(e) {
    // Com o reprodutor aberto, o teclado é dele: Esc o fecha e o resto não mexe atrás.
    if (est.cine) {
      if (e.key === "Escape") { e.preventDefault(); est.cine(); }
      else if (e.ctrlKey || e.metaKey) e.preventDefault();
      return;
    }
    const raiz = $("#livro-editor-view");
    if (!raiz || raiz.style.display === "none") return;
    if (e.key === "Escape" && document.querySelector(".liv-ampliado")) { fecharJanela(); pintar(); return; }
    if ((e.ctrlKey || e.metaKey) && !e.shiftKey && e.key.toLowerCase() === "z"
        && !/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) { e.preventDefault(); fecharJanela(); desfazer(); }
  }
  if (temTela() && document.addEventListener) document.addEventListener("keydown", tecla);

  window.EDITOR_BOOK = { render, htmlCapitulo, abrir, receber, mudar, desfazer, salvarRascunho, restaurar,
                         htmlBarra, posicaoFinal, listaBiblioteca, htmlBiblioteca, soltarMidia, enviar,
                         assistir, tecla, abrirSlide, htmlPorque, abrirPorque, salvarNomes, novoForm, salvarForm, htmlMapa, estado: est };
})();
