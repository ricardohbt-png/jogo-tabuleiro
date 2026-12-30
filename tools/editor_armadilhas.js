// Painel "Armadilhas sorteadas": a receita que o jogo distribui pelo mapa e nos tesouros.
// `normalizar` e TIPOS espelham armadilhas_sorteio.py.
(function (global) {
  "use strict";
  const TIPOS = ["buraco", "armadilha_urso", "fosso_estacas", "fosso", "rede", "armadilha_incendiaria",
    "mina_terrestre", "armadilha_sono", "lamina_escondida", "lamina_pendulo", "guilhotina", "nuvem_gas",
    "jato_acido", "armadilha_raio_congelante", "bau_engolidor"];
  const MODOS = ["grupo", "sempre"], FORCAS = ["fraca", "normal", "forte"], MAX = 30;

  const inteiro = v => Number.isInteger(v) ? Math.min(MAX, Math.max(0, v)) : 0;

  function normalizar(raw) {
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
    const chao = inteiro(raw.chao), protecao = inteiro(raw.protecao);
    if (!chao && !protecao) return null;
    const escolhidos = Array.isArray(raw.tipos) ? raw.tipos : [];
    return { chao, protecao,
      modo: MODOS.includes(raw.modo) ? raw.modo : "grupo",
      forca: FORCAS.includes(raw.forca) ? raw.forca : "normal",
      tipos: TIPOS.filter(x => escolhidos.includes(x)) };
  }

  // O trecho que entra no JSON da masmorra (nada quando não há o que colocar).
  const campo = receita => { const r = normalizar(receita); return r ? { armadilhas_sorteadas: r } : {}; };

  const esc = v => String(v == null ? "" : v).replace(/&/g, "&amp;").replace(/</g, "&lt;")
    .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const nome = id => nomeCat("armadilha", id, id);

  function html(p, receita) {
    const ligar = `<label><input type="checkbox" id="${p}-on"${receita ? " checked" : ""}> ${t("ui.editor.armadilhas.ligar")}</label>`;
    if (!receita) return ligar;
    const r = receita;
    const opcoes = (lista, atual, prefixo) => lista.map(v =>
      `<option value="${v}"${atual === v ? " selected" : ""}>${t(prefixo + v)}</option>`).join("");
    const tipos = TIPOS.map(x => `<label style="margin-right:6px;display:inline-block"><input type="checkbox" data-${p}-tipo="${x}"${
      (r.tipos || []).includes(x) ? " checked" : ""}> ${esc(nome(x))}</label>`).join("");
    return ligar + `<p style="opacity:.75;margin:4px 0">${t("ui.editor.armadilhas.mantem")}</p>
      <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap">
        <span>${t("ui.editor.armadilhas.chao")}</span><input id="${p}-chao" type="number" min="0" max="${MAX}" value="${r.chao || 0}" style="width:56px">
        <span>${t("ui.editor.armadilhas.protecao")}</span><input id="${p}-protecao" type="number" min="0" max="${MAX}" value="${r.protecao || 0}" style="width:56px"></div>
      <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap">
        <span>${t("ui.editor.armadilhas.sortear")}</span><select id="${p}-modo">${opcoes(MODOS, r.modo || "grupo", "ui.editor.armadilhas.modo_")}</select>
        <span>${t("ui.editor.armadilhas.forca")}</span><select id="${p}-forca">${opcoes(FORCAS, r.forca || "normal", "ui.editor.armadilhas.forca_")}</select></div>
      <details><summary>${t("ui.editor.armadilhas.tipos")}</summary>${tipos}</details>
      <button type="button" id="${p}-ver">🎲 ${t("ui.editor.armadilhas.ver")}</button>
      <button type="button" id="${p}-fixar">📌 ${t("ui.editor.armadilhas.fixar")}</button>
      <div id="${p}-res"></div>`;
  }

  function resumoHTML(res) {
    const linhas = [t("ui.editor.armadilhas.resumo", { chao: res.chao, baus: res.baus, objetos: res.objetos })];
    const cats = Object.entries(res.por_categoria || {})
      .map(([c, n]) => `${t("ui.editor.armadilhas.cat_" + c)}: ${n}`).join(" · ");
    if (cats) linhas.push(cats);
    if (res.sobra) linhas.push(t("ui.editor.armadilhas.sobra", { n: res.sobra }));
    return linhas.map(l => `<div>${esc(l)}</div>`).join("");
  }

  // Liga os controles. `op`: { aoMudar(receita|null, redesenhar), sortear(receita) -> Promise<{plano, resumo}>,
  // fixar(plano), confirmar(texto) -> bool }. Campo digitado não redesenha.
  function ligar(raiz, p, receita, op) {
    const el = id => raiz.querySelector("#" + p + "-" + id);
    const todos = () => raiz.querySelectorAll("[data-" + p + "-tipo]");
    const nova = () => Object.assign({ chao: 4, protecao: 0, modo: "grupo", forca: "normal", tipos: [] },
      JSON.parse(JSON.stringify(receita || {})));
    el("on").onchange = e => op.aoMudar(e.target.checked ? nova() : null);
    if (!receita) return;
    const digitado = campoR => e => { receita[campoR] = inteiro(parseInt(e.target.value, 10)); op.aoMudar(receita, false); };
    el("chao").onchange = digitado("chao");
    el("protecao").onchange = digitado("protecao");
    el("modo").onchange = e => { receita.modo = e.target.value; op.aoMudar(receita, false); };
    el("forca").onchange = e => { receita.forca = e.target.value; op.aoMudar(receita, false); };
    todos().forEach(c => c.onchange = () => {
      receita.tipos = Array.from(todos()).filter(x => x.checked).map(x => x.getAttribute("data-" + p + "-tipo"));
      op.aoMudar(receita, false);
    });
    const sortear = depois => () => {
      const saida = el("res");
      if (!op.sortear) { saida.textContent = t("ui.editor.tesouro.sem_servidor"); return; }
      const r = normalizar(receita);
      if (!r) { saida.textContent = t("ui.editor.armadilhas.vazio"); return; }
      op.sortear(r).then(res => depois(res, saida)).catch(e => { saida.textContent = e.message; });
    };
    el("ver").onclick = sortear((res, saida) => { saida.innerHTML = resumoHTML(res.resumo); });
    el("fixar").onclick = sortear(res => {
      const total = res.resumo.chao + res.resumo.baus + res.resumo.objetos;
      if (op.confirmar(t("ui.editor.armadilhas.confirmar", { n: total }))) op.fixar(res.plano);
    });
  }

  // Grava o plano no estado do editor como armadilhas comuns e desliga o sorteio.
  function fixar(estado, plano) {
    for (const a of plano.chao || [])
      estado.traps.push({ id: "trap_" + estado.nextTrapId++, tipo: a.tipo, pos: a.pos.slice() });
    for (const b of plano.baus || [])
      if (estado.chests[b.ref]) estado.chests[b.ref].trap = { tipo: b.tipo };
    for (const o of plano.decor || []) {
      const d = estado.decorations.find(x => x.id === o.ref);
      if (d) d.trap = { tipo: o.tipo };
    }
    estado.armadilhas = null;
  }

  const api = { TIPOS, normalizar, campo, html, resumoHTML, ligar, fixar };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else global.EDITOR_ARMADILHAS = api;
})(typeof window !== "undefined" ? window : this);
