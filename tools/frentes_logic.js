// Lógica pura da ferramenta de frente dos modelos 3D (sem DOM nem Three.js).
// Usada por tools/frentes.js e testada por tools/test_frentes_modelos_cliente.js.
(function (raiz) {
  const GRAUS = [0, 90, 180, 270];
  const FRENTE_PADRAO_GRAUS = 90;   // espelho de game.js (arquivo sem entrada)

  // Soma `delta` graus e volta ao intervalo 0..270.
  function girar(graus, delta) {
    return (((Number(graus) || 0) + (Number(delta) || 0)) % 360 + 360) % 360;
  }

  // Espelho de _facingToRotY + _monsterFacingToRotY do game.js: o mesmo giro
  // que o modelo recebe no tabuleiro para a direção `facing`.
  function rotY(facing, graus) {
    const [fx, fy] = facing || [0, 1];
    let base;
    if (fy > 0) base = 0;
    else if (fy < 0) base = Math.PI;
    else base = fx > 0 ? Math.PI / 2 : -Math.PI / 2;
    return base + (Number(graus) || 0) * Math.PI / 180;
  }

  // Giro efetivo de um modelo: o salvo, senão o padrão do jogo.
  function grausEfetivos(modelo) {
    return GRAUS.includes(modelo && modelo.graus) ? modelo.graus : FRENTE_PADRAO_GRAUS;
  }

  function semAcento(s) {
    return String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  }

  function filtrar(modelos, texto, soPendentes) {
    const q = semAcento(texto).trim();
    return (modelos || []).filter(m => {
      if (soPendentes && GRAUS.includes(m.graus)) return false;
      if (!q) return true;
      return semAcento(m.arquivo).includes(q)
        || (m.usado_por || []).some(n => semAcento(n).includes(q));
    });
  }

  // Mesmo servidor que serviu a página (como o editor); arquivo local cai na 8765.
  function servidorUrl(loc) {
    if (!loc || !/^https?:$/.test(loc.protocol)) return 'ws://localhost:8765';
    return (loc.protocol === 'https:' ? 'wss://' : 'ws://') + loc.host;
  }

  // Modelo a abrir quando a página vem de um link (ex.: Bestiário):
  // ?modelo=<arquivo .glb> vence; senão ?tipo=<tipo da criatura> pelo modelo principal.
  function escolherInicial(modelos, busca) {
    const p = new URLSearchParams(busca || '');
    const norm = s => String(s || '').split('?')[0].replace(/\\/g, '/').replace(/^(\.\.\/)+/, '').replace(/^\.?\//, '');
    const modelo = norm(p.get('modelo'));
    const tipo = p.get('tipo');
    if (modelo) {
      const m = (modelos || []).find(x => x.arquivo === modelo);
      if (m) return m;
    }
    if (tipo) return (modelos || []).find(x => (x.tipos || []).includes(tipo)) || null;
    return null;
  }

  const api = { GRAUS, FRENTE_PADRAO_GRAUS, girar, rotY, grausEfetivos, filtrar, servidorUrl, escolherInicial };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else raiz.FRENTES_LOGIC = api;
})(typeof window !== 'undefined' ? window : globalThis);
