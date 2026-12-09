// Painel do Mestre flutuante — lógica PURA (sem DOM). O game.js só liga eventos
// e aplica o resultado. Spec: docs/superpowers/specs/2026-12-09-mestre-painel-flutuante-design.md
(function () {
  const LIMITES = { minW: 260, minH: 180, margem: 8, barra: 38, opacMin: 0.25, opacMax: 1, fonteMin: 1, fonteMax: 1.6, fontePasso: 0.1 };
  const ESTADOS = ['aberto', 'min', 'oculto'];
  const OPAC_PADRAO = 0.6;
  const FONTE_PADRAO = 1.3;

  const num = (v, f) => (typeof v === 'number' && isFinite(v) ? v : f);
  const entre = (v, a, b) => Math.min(Math.max(v, a), Math.max(a, b));

  function padrao(vw, vh) {
    const w = 400;
    return ajustar({ x: vw - w - 12, y: 56, w, h: vh - 68, estado: 'aberto', opac: OPAC_PADRAO, fonte: FONTE_PADRAO }, vw, vh);
  }

  // Mantém a janela inteira dentro da tela (minimizada: só a barra precisa caber).
  function ajustar(j, vw, vh) {
    const m = LIMITES.margem;
    const estado = ESTADOS.includes(j && j.estado) ? j.estado : 'aberto';
    const maxW = Math.max(1, vw - 2 * m), maxH = Math.max(1, vh - 2 * m);
    const w = Math.min(Math.max(num(j && j.w, 340), LIMITES.minW), maxW);
    const h = Math.min(Math.max(num(j && j.h, 400), LIMITES.minH), maxH);
    const altura = estado === 'min' ? LIMITES.barra : h;
    const x = entre(num(j && j.x, m), m, vw - w - m);
    const y = entre(num(j && j.y, m), m, vh - altura - m);
    const opac = entre(num(j && j.opac, OPAC_PADRAO), LIMITES.opacMin, LIMITES.opacMax);
    const fonte = Math.round(entre(num(j && j.fonte, FONTE_PADRAO), LIMITES.fonteMin, LIMITES.fonteMax) * 100) / 100;
    return { x: Math.round(x), y: Math.round(y), w: Math.round(w), h: Math.round(h), estado, opac, fonte };
  }

  function ler(raw, vw, vh) {
    let o = raw;
    if (typeof raw === 'string') { try { o = JSON.parse(raw); } catch (e) { o = null; } }
    if (!o || typeof o !== 'object') return padrao(vw, vh);
    const base = padrao(vw, vh);
    return ajustar({ ...base, ...o }, vw, vh);
  }

  function serializar(j) {
    const { x, y, w, h, estado, opac, fonte } = j;
    return JSON.stringify({ x, y, w, h, estado, opac, fonte });
  }

  // Um passo de A−/A+: sempre dentro dos limites, sem erro de ponto flutuante.
  const mudarFonte = (fonte, sentido) => Math.round(entre(fonte + sentido * LIMITES.fontePasso, LIMITES.fonteMin, LIMITES.fonteMax) * 100) / 100;

  const alternarG = (estado) => (estado === 'aberto' ? 'oculto' : 'aberto');
  const alternarMin = (estado) => (estado === 'min' ? 'aberto' : 'min');

  window.MestrePainel = { LIMITES, ESTADOS, padrao, ajustar, ler, serializar, alternarG, alternarMin, mudarFonte };
})();
