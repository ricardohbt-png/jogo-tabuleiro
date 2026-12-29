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

  const api = { camadas, sugerirDestinos, idDaCampanha, montarGrupo };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else global.EDITOR_BOOK_LOGIC = api;
})(typeof window !== "undefined" ? window : this);
