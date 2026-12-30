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
      nomes: form.nomes || {},
    };
  }

  // ── Referência das cenas ──────────────────────────────────────────────────
  // Uma condição vira literais {tipo, valor, sim}; [] quer dizer "sempre".
  const CAMPOS = [["fato", "fato", true], ["tambem_fato", "fato", true], ["sem_fato", "fato", false],
                  ["heroi_no_grupo", "heroi", true], ["item_id", "item", true], ["aventura_id", "destino", true],
                  ["renome_min", "renome", true], ["nivel_grupo_min", "nivel", true]];

  function literais(requisito, negar) {
    const lista = [];
    CAMPOS.forEach(([campo, tipo, sim]) => {
      if (requisito && requisito[campo]) lista.push({ tipo, valor: requisito[campo], sim });
    });
    if (!negar || !lista.length) return lista;
    if (lista.length === 1) return [Object.assign({}, lista[0], { sim: !lista[0].sim })];
    return [{ tipo: "composto", valor: lista, sim: false }];
  }

  const assinatura = l => l.tipo + ":" + JSON.stringify(l.valor);
  const exclui = (a, b) => a.some(x => b.some(y => x.sim !== y.sim && assinatura(x) === assinatura(y)));
  const contem = (maior, menor) => menor.every(x => maior.some(y => y.sim === x.sim && assinatura(y) === assinatura(x)));
  const LETRAS = "abcdefghijklmnopqrst";

  // Numera um bloco: sem condição ganha número; as que se excluem dividem o
  // número (2a, 2b); o resto é extra ("+"), que não consome número.
  function roteiro(slides, inicio) {
    const lits = slides.map(s => literais(s.requisito, s.negar));
    const linhas = slides.map(() => ({ rotulo: "+", extra: true }));
    let numero = inicio;
    for (let i = 0; i < slides.length;) {
      if (!lits[i].length) { linhas[i] = { rotulo: String(numero++), extra: false }; i++; continue; }
      let fim = i;
      while (fim < slides.length && lits[fim].length) fim++;
      // As cenas mais gerais (menos condições) formam as alternativas; quem só
      // acrescenta condição a uma alternativa já formada é extra dela.
      const ordem = [];
      for (let k = i; k < fim; k++) ordem.push(k);
      ordem.sort((a, b) => lits[a].length - lits[b].length || a - b);
      const grupos = [];
      ordem.forEach(k => {
        if (grupos.some(g => g.length > 1 && g.some(m => contem(lits[k], lits[m])))) return;
        const g = grupos.find(x => x.every(m => exclui(lits[k], lits[m])));
        if (g) g.push(k); else grupos.push([k]);
      });
      const pares = grupos.filter(g => g.length > 1).map(g => g.sort((a, b) => a - b)).sort((a, b) => a[0] - b[0]);
      pares.forEach(g => {
        g.forEach((k, n) => { linhas[k] = { rotulo: numero + LETRAS[n], extra: false }; });
        numero++;
      });
      i = fim;
    }
    return { linhas, proximo: numero };
  }

  // Soltou entre as linhas: entra antes da primeira cujo meio está abaixo do ponteiro.
  const indiceDeSoltar = (meios, y) => meios.filter(meio => meio < y).length;

  function nomeDoFato(fato, sim, nomes, prefixos) {
    nomes = nomes || {};
    const proprio = !sim && !!nomes["!" + fato];
    if (proprio) return { nome: nomes["!" + fato], proprio: true };
    if (nomes[fato]) return { nome: nomes[fato], proprio: false };
    const prefixo = (prefixos || []).find(p => fato.startsWith(p)) || "";
    return { nome: fato.slice(prefixo.length).replace(/_/g, " "), proprio: false };
  }

  const corDoFato = (fato, n) => Array.from(String(fato)).reduce((soma, c) => (soma * 31 + c.charCodeAt(0)) % 9973, 7) % (n || 5);

  // Cadeia de um marcador: o que ele exige vem antes; cada um aparece uma vez.
  function passos(fatos, fato) {
    const vistos = new Set(), out = [];
    (function visitar(f) {
      if (vistos.has(f)) return;
      vistos.add(f);
      const fontes = (fatos && fatos[f]) || [];
      fontes.forEach(x => (x.exige || []).concat(x.antes || []).forEach(visitar));
      out.push({ fato: f, fontes });
    })(fato);
    return out;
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

  // O que o jogo mostra naquele momento: a transição emendada junta o encerramento com a
  // abertura seguinte, e a última etapa junta o encerramento com o fim da rota.
  function cenaDoMomento(h, encadeadas, onde) {
    const ets = h.etapas || [], ultima = ets.length - 1, i = onde.etapa;
    const emenda = k => k >= 0 && k < ultima && !!(encadeadas || {})[ets[k].file];
    if (onde.bloco === "intro") return emenda(i - 1) ? [ets[i - 1].outro, ets[i].intro] : [ets[i].intro];
    if (onde.bloco === "outro") {
      if (emenda(i)) return [ets[i].outro, ets[i + 1].intro];
      return i === ultima ? [ets[i].outro, h.outro_rota] : [ets[i].outro];
    }
    return ultima >= 0 ? [ets[ultima].outro, h.outro_rota] : [h.outro_rota];
  }

  // Uma pergunta por coisa citada nas condições, sempre no afirmativo ("aconteceu?").
  function perguntas(slides) {
    const vistas = new Map();
    const olhar = l => {
      if (l.tipo === "composto") return l.valor.forEach(olhar);
      const chave = assinatura(l);
      if (!vistas.has(chave)) vistas.set(chave, { chave, tipo: l.tipo, valor: l.valor, sim: true });
    };
    (slides || []).forEach(s => literais(s.requisito, s.negar).forEach(olhar));
    return [...vistas.values()];
  }

  function cenario(lista, marcadas) {
    const c = { fatos: [], itens: [], herois: [], destinos: [], renome: 0, nivel: 0 };
    const listas = { fato: "fatos", item: "itens", heroi: "herois", destino: "destinos" };
    lista.filter(p => marcadas.has(p.chave)).forEach(p => {
      if (listas[p.tipo]) c[listas[p.tipo]].push(p.valor); else c[p.tipo] = Math.max(c[p.tipo], p.valor);
    });
    return c;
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
    literais, roteiro, cenaDoMomento, perguntas, cenario, indiceDeSoltar, nomeDoFato, corDoFato, passos, moverEtapa, alteracoes, rebasear, temTesouro, definirTesouro, totalTesouro };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else global.EDITOR_BOOK_LOGIC = api;
})(typeof window !== "undefined" ? window : this);
