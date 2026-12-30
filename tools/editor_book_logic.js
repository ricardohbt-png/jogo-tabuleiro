// Lógica pura do Livro da Campanha (sem DOM): camadas do mapa e agrupamento.
(function (global) {
  "use strict";

  // Profundidade máxima de cada capítulo (com teto, para um ciclo não travar).
  function camadas(ids, setas) {
    const prof = {};
    ids.forEach(id => { prof[id] = 0; });
    for (let i = 0; i < ids.length; i++) {
      setas.forEach(s => {
        if (s.de in prof && s.para in prof) {
          prof[s.para] = Math.max(prof[s.para], Math.min(prof[s.de] + 1, ids.length - 1));
        }
      });
    }
    const usados = {}, out = {};
    ids.forEach(id => {
      const c = prof[id];
      usados[c] = usados[c] || 0;
      out[id] = { camada: c, ordem: usados[c]++ };
    });
    return out;
  }

  function sugerirDestinos(destinos, prefixo) {
    return prefixo ? destinos.filter(d => d.id.startsWith(prefixo)).map(d => d.id) : [];
  }

  function idDaCampanha(nome, existentes) {
    const base = String(nome).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()
      .replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "").slice(0, 44) || "campanha";
    let id = base, n = 2;
    while (existentes.includes(id)) id = base + "_" + n++;
    return id;
  }

  // form: {id, nome, secoes:[titulo], marcados:{destino:{secao,final,opcional}}, ordem:[destino]}
  function montarGrupo(form) {
    const marcados = form.ordem.filter(d => form.marcados[d]);
    return {
      id: form.id,
      nome: form.nome,
      secoes: form.secoes.map((titulo, i) => ({
        titulo, destinos: marcados.filter(d => (form.marcados[d].secao || 0) === i),
      })),
      finais: marcados.filter(d => form.marcados[d].final),
      opcionais: marcados.filter(d => form.marcados[d].opcional),
    };
  }

  // ── Rascunho das histórias ────────────────────────────────────────────────
  // h = { destino: { etapas:[{file,nome,intro,outro}], outro_rota } }. Toda
  // operação devolve uma cópia. Um bloco é texto puro ou {slides, audio}.
  const copia = v => JSON.parse(JSON.stringify(v));

  function slidesDe(bloco) {
    if (typeof bloco === "string") return bloco.trim() ? [{ text: bloco }] : [];
    return copia((bloco && bloco.slides) || []);
  }

  function comSlides(bloco, slides) {
    const audio = bloco && typeof bloco === "object" ? bloco.audio : null;
    if (!slides.length && !audio) return "";
    return audio ? { slides, audio } : { slides };
  }

  const lerBloco = (h, p) => p.bloco === "rota" ? h[p.destino].outro_rota : h[p.destino].etapas[p.etapa][p.bloco];
  function gravarBloco(h, p, slides) {
    const novo = comSlides(lerBloco(h, p), slides);
    if (p.bloco === "rota") h[p.destino].outro_rota = novo; else h[p.destino].etapas[p.etapa][p.bloco] = novo;
  }

  function mudarSlides(h, p, fn) {
    const r = copia(h), slides = slidesDe(lerBloco(r, p));
    fn(slides);
    gravarBloco(r, p, slides);
    return r;
  }

  const MAX_SLIDES = 20;            // o servidor recusa mais; nada pode sumir por isso
  const cheio = (h, p) => slidesDe(lerBloco(h, p)).length >= MAX_SLIDES;
  const mesmoBloco = (a, b) => a.destino === b.destino && a.bloco === b.bloco && (a.bloco === "rota" || a.etapa === b.etapa);

  // para.i é a posição final do slide no bloco de destino.
  function moverSlide(h, de, para) {
    const r = copia(h), origem = slidesDe(lerBloco(r, de));
    const [slide] = origem.splice(de.i, 1);
    if (!slide || (!mesmoBloco(de, para) && cheio(h, para))) return copia(h);
    gravarBloco(r, de, origem);
    const alvo = slidesDe(lerBloco(r, para));
    alvo.splice(Math.max(0, Math.min(para.i, alvo.length)), 0, slide);
    gravarBloco(r, para, alvo);
    return r;
  }

  const inserirSlide = (h, p, slide) => mudarSlides(h, p, l => { if (l.length < MAX_SLIDES) l.splice(Math.min(p.i, l.length), 0, copia(slide)); });
  const apagarSlide = (h, p) => mudarSlides(h, p, l => l.splice(p.i, 1));
  const duplicarSlide = (h, p) => mudarSlides(h, p, l => { if (l[p.i] && l.length < MAX_SLIDES) l.splice(p.i + 1, 0, copia(l[p.i])); });
  const editarSlide = (h, p, campos) => mudarSlides(h, p, l => {
    const s = l[p.i];
    if (!s) return;
    Object.keys(campos).forEach(k => {
      if (campos[k] === null || campos[k] === "" || campos[k] === false) delete s[k]; else s[k] = campos[k];
    });
  });

  // Soltar um arquivo da biblioteca: sobre um slide troca, entre slides cria um.
  // Cinemática não mostra imagem, então ali o arquivo entra ao lado.
  function aplicarMidia(h, p, substituir, midia) {
    const slide = slidesDe(lerBloco(h, p))[p.i];
    const video = midia.tipo === "video";
    if (substituir && slide && !slide.cinematica) {
      return editarSlide(h, p, video ? { video: midia.caminho } : { image: midia.caminho, video: "" });
    }
    const onde = substituir && slide ? Object.assign({}, p, { i: p.i + 1 }) : p;
    return inserirSlide(h, onde, video ? { video: midia.caminho } : { image: midia.caminho });
  }

  function moverEtapa(h, destino, de, para) {
    const r = copia(h), etapas = r[destino].etapas;
    if (de < 0 || de >= etapas.length || para < 0 || para >= etapas.length) return r;
    etapas.splice(para, 0, etapas.splice(de, 1)[0]);
    return r;
  }

  // ── Tesouro e prêmio da etapa ──
  const temTesouro = r => !!r && (((r.fixos || []).length > 0) || r.achados > 0 || r.moedas > 0);

  function definirTesouro(h, destino, etapa, campo, receita) {
    const r = copia(h);
    r[destino].etapas[etapa][campo] = receita ? copia(receita) : null;
    return r;
  }

  // O que a campanha distribui: o da etapa (senão o do mapa) mais o prêmio.
  function totalTesouro(h, destinos) {
    const total = { achados: 0, moedas: 0, fixos: 0 };
    destinos.forEach(id => ((h[id] && h[id].etapas) || []).forEach(e => {
      [temTesouro(e.tesouro) ? e.tesouro : e.tesouro_do_mapa, e.premio].filter(temTesouro).forEach(r => {
        total.achados += r.achados || 0;
        total.moedas += r.moedas || 0;
        total.fixos += (r.fixos || []).length;
      });
    }));
    return total;
  }

  // Forma comparável: só o que o jogo mostraria.
  function ordenado(v) {
    if (Array.isArray(v)) return v.map(ordenado);
    if (!v || typeof v !== "object") return v;
    const o = {};
    Object.keys(v).sort().forEach(k => { if (v[k] !== "" && v[k] !== 0 && v[k] !== false && v[k] != null) o[k] = ordenado(v[k]); });
    return o;
  }
  function canonBloco(bloco) {
    const slides = slidesDe(bloco).map(s => { if (s.fit !== "contain") delete s.fit; return ordenado(s); });
    return { slides, audio: (bloco && typeof bloco === "object" && bloco.audio) || null };
  }
  const canon = d => d ? JSON.stringify({
    etapas: d.etapas.map(e => [e.file, canonBloco(e.intro), canonBloco(e.outro)]
      .concat([e.tesouro, e.premio].map(r => temTesouro(r) ? ordenado(r) : null))), rota: canonBloco(d.outro_rota),
  }) : "";

  function alteracoes(originais, rascunho) {
    const out = {};
    Object.keys(rascunho).forEach(id => {
      if (canon(originais[id]) === canon(rascunho[id])) return;
      out[id] = { etapas: rascunho[id].etapas.map(e => ({ file: e.file, intro: e.intro, outro: e.outro,
                    tesouro: e.tesouro || null, premio: e.premio || null })),
                  outro_rota: rascunho[id].outro_rota };
    });
    return out;
  }

  // Uma leitura nova chegou com mudanças pendentes: o que não foi mexido vem
  // novo; o que mudou dos dois lados é conflito e a base antiga fica.
  function rebasear(base, rascunho, novas) {
    const meus = alteracoes(base, rascunho), conflitos = [];
    const b = copia(novas), r = copia(novas);
    Object.keys(meus).forEach(id => {
      if (canon(novas[id]) === canon(rascunho[id])) return;        // já gravado (resposta que se perdeu)
      if (canon(novas[id]) !== canon(base[id])) { conflitos.push(id); b[id] = copia(base[id]); }
      r[id] = copia(rascunho[id]);
    });
    return { base: b, rascunho: r, conflitos };
  }

  const api = { camadas, sugerirDestinos, idDaCampanha, montarGrupo,
    MAX_SLIDES, mesmoBloco, cheio, slidesDe, comSlides, lerBloco, moverSlide, inserirSlide, apagarSlide, duplicarSlide, editarSlide, aplicarMidia,
    moverEtapa, alteracoes, rebasear, temTesouro, definirTesouro, totalTesouro };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else global.EDITOR_BOOK_LOGIC = api;
})(typeof window !== "undefined" ? window : this);
