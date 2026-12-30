// Painel "Tesouro": a receita que o jogo distribui pelos baús e objetos vazios.
// Usado pelo editor de masmorra (e pelo Livro da Campanha). `normalizar` espelha
// normalizar_receita de tesouro.py.
(function (global) {
  "use strict";
  const CATEGORIAS = ["magicos", "pocoes", "comida", "equipamento"];
  const GENEROSIDADES = ["pouco", "normal", "generoso"];
  const MAX_ACHADOS = 30, MAX_FIXOS = 30, MAX_MOEDAS = 99999;
  const PROIBIDOS = ["olho_de_arveluz", "carta", "grimorio_bau"];

  const inteiro = (v, teto) => Number.isInteger(v) ? Math.min(teto, Math.max(0, v)) : 0;

  function normalizar(raw) {
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
    const fixos = (Array.isArray(raw.fixos) ? raw.fixos : [])
      .filter(f => f && typeof f.id === "string" && f.id)
      .map(f => ({ id: f.id, escondido: f.escondido === true }));
    const achados = inteiro(raw.achados, MAX_ACHADOS), moedas = inteiro(raw.moedas, MAX_MOEDAS);
    if (!fixos.length && !achados && !moedas) return null;
    const escolhidas = Array.isArray(raw.categorias) ? raw.categorias : [];
    const cats = CATEGORIAS.filter(c => escolhidas.includes(c));
    return { fixos: fixos.slice(0, MAX_FIXOS), achados, moedas,
      categorias: cats.length ? cats : CATEGORIAS.slice(),
      generosidade: GENEROSIDADES.includes(raw.generosidade) ? raw.generosidade : "normal" };
  }

  // O trecho que entra no JSON da masmorra (nada quando não há o que dar).
  const campo = receita => { const r = normalizar(receita); return r ? { tesouro: r } : {}; };

  const esc = v => String(v == null ? "" : v).replace(/&/g, "&amp;").replace(/</g, "&lt;")
    .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const nomeDe = (itens, id) => {
    const it = itens.find(x => x.id === id);
    return nomeCat("item", id, (it && it.name) || id);
  };

  function html(p, receita, itens, rotulo) {
    const ligar = `<label><input type="checkbox" id="${p}-on"${receita ? " checked" : ""}> ${rotulo || t("ui.editor.tesouro.ligar")}</label>`;
    if (!receita) return ligar;
    const r = receita;
    const oferta = itens.filter(it => !PROIBIDOS.includes(it.id))
      .map(it => [nomeDe(itens, it.id), it.id]).sort((a, b) => String(a[0]).localeCompare(String(b[0])))
      .map(([nome, id]) => `<option value="${esc(id)}">${esc(nome)}</option>`).join("");
    const fixos = (r.fixos || []).map((f, i) => `<div style="display:flex;gap:6px;align-items:center">
        <span style="flex:1">${esc(nomeDe(itens, f.id))}</span>
        <label><input type="checkbox" data-${p}-esc="${i}"${f.escondido ? " checked" : ""}> ${t("ui.editor.tesouro.escondido")}</label>
        <button type="button" data-${p}-rm="${i}" title="${esc(t("ui.editor.tesouro.remover"))}">×</button></div>`).join("");
    const cats = CATEGORIAS.map(c => `<label style="margin-right:6px"><input type="checkbox" data-${p}-cat="${c}"${
      (r.categorias || CATEGORIAS).includes(c) ? " checked" : ""}> ${t("ui.editor.tesouro.cat_" + c)}</label>`).join("");
    const gens = GENEROSIDADES.map(g => `<option value="${g}"${(r.generosidade || "normal") === g ? " selected" : ""}>${t("ui.editor.tesouro." + g)}</option>`).join("");
    return ligar + `<p style="opacity:.75;margin:4px 0">${t("ui.editor.tesouro.mantem")}</p>
      <b>${t("ui.editor.tesouro.sempre")}</b>${fixos}
      <div style="display:flex;gap:6px"><select id="${p}-add" style="flex:1">${oferta}</select>
        <button type="button" id="${p}-add-btn">${t("ui.editor.tesouro.adicionar")}</button></div>
      <b>${t("ui.editor.tesouro.sortear")}</b>
      <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap">
        <span>${t("ui.editor.tesouro.achados")}</span><input id="${p}-achados" type="number" min="0" max="${MAX_ACHADOS}" value="${r.achados || 0}" style="width:56px">
        <span>${t("ui.editor.tesouro.moedas")}</span><input id="${p}-moedas" type="number" min="0" max="${MAX_MOEDAS}" value="${r.moedas || 0}" style="width:72px">
        <span>${t("ui.editor.tesouro.generosidade")}</span><select id="${p}-gen">${gens}</select></div>
      <div>${cats}</div>
      <button type="button" id="${p}-ver">🎲 ${t("ui.editor.tesouro.ver")}</button>
      <div id="${p}-res"></div>`;
  }

  function resumoHTML(res, itens) {
    const linhas = [t("ui.editor.tesouro.resumo", { achados: res.achados, escondidos: res.escondidos, moedas: res.moedas, valor: res.valor })
      ].concat(res.capacidade == null ? [] : [t("ui.editor.tesouro.capacidade", { n: res.capacidade })]);
    if (res.sobra) linhas.push(t("ui.editor.tesouro.sobra", { n: res.sobra }));
    const nomes = (res.itens || []).map(id => nomeDe(itens, id)).join(", ");
    return linhas.map(l => `<div>${esc(l)}</div>`).join("") + (nomes ? `<div>${esc(nomes)}</div>` : "");
  }

  // Liga os controles. `op`: { itens, aoMudar(receita|null, redesenhar), ver(receita) -> Promise<resumo> }.
  // Campo digitado não redesenha: o botão clicado em seguida seria trocado antes do clique.
  function ligar(raiz, p, receita, op) {
    const el = id => raiz.querySelector("#" + p + "-" + id);
    const todos = sel => raiz.querySelectorAll("[data-" + p + "-" + sel + "]");
    const nova = () => Object.assign({ fixos: [], achados: 0, moedas: 0, categorias: CATEGORIAS.slice(), generosidade: "normal" },
      JSON.parse(JSON.stringify(receita || {})));
    const mudar = fn => { const r = nova(); fn(r); op.aoMudar(r); };
    el("on").onchange = e => op.aoMudar(e.target.checked ? nova() : null);
    if (!receita) return;
    el("add-btn").onclick = () => mudar(r => { const id = el("add").value; if (id) r.fixos.push({ id, escondido: false }); });
    todos("rm").forEach(b => b.onclick = () => mudar(r => r.fixos.splice(Number(b.getAttribute("data-" + p + "-rm")), 1)));
    todos("esc").forEach(c => c.onchange = () => mudar(r => { r.fixos[Number(c.getAttribute("data-" + p + "-esc"))].escondido = c.checked; }));
    todos("cat").forEach(c => c.onchange = () => mudar(r => {
      r.categorias = Array.from(todos("cat")).filter(x => x.checked).map(x => x.getAttribute("data-" + p + "-cat"));
    }));
    const digitado = (campo, teto) => e => {
      receita[campo] = inteiro(parseInt(e.target.value, 10), teto);
      op.aoMudar(receita, false);
    };
    el("achados").onchange = digitado("achados", MAX_ACHADOS);
    el("moedas").onchange = digitado("moedas", MAX_MOEDAS);
    el("gen").onchange = e => mudar(r => { r.generosidade = e.target.value; });
    el("ver").onclick = () => {
      const saida = el("res");
      if (!op.ver) { saida.textContent = t("ui.editor.tesouro.sem_servidor"); return; }
      const r = normalizar(receita);
      if (!r) { saida.textContent = t("ui.editor.tesouro.vazio"); return; }
      op.ver(r).then(res => { saida.innerHTML = resumoHTML(res, op.itens); })
        .catch(e => { saida.textContent = e.message; });
    };
  }

  const api = { normalizar, campo, html, resumoHTML, ligar };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else global.EDITOR_TESOURO = api;
})(typeof window !== "undefined" ? window : this);
