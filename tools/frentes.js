// Ferramenta de frente dos modelos 3D: mostra cada .glb de criatura sobre o chão
// com uma seta na direção do movimento; o autor gira até o rosto acompanhar a
// seta e salva. Grava em src/frentesModelos.js pela mensagem save_model_front.
(function () {
  const L = window.FRENTES_LOGIC;
  const T = window.THREE;
  const $ = id => document.getElementById(id);

  let ws = null, modelos = [], selecionado = null, grausAtuais = 0, salvos = 0;
  let andando = false, cena, camera, render, controles, wrap = null, seta, relogio = 0;
  const cache = {};

  function status(texto, tipo) {
    const el = $('status');
    el.textContent = texto || '';
    el.className = tipo || '';
  }

  // ── Conexão ────────────────────────────────────────────────────────────────
  function conectar() {
    ws = new WebSocket(L.servidorUrl(location));
    ws.onopen = () => {
      ws.send(JSON.stringify({ type: 'list_model_fronts' }));
      // Servidor iniciado antes desta ferramenta existir ignora a mensagem em
      // silêncio: sem este aviso a lista fica vazia e nada pode ser escolhido.
      setTimeout(() => {
        if (!modelos.length) {
          $('info').textContent = 'O servidor não respondeu com a lista de modelos. Ele provavelmente foi '
            + 'iniciado antes desta ferramenta existir: feche-o e abra de novo (iniciar.bat), depois recarregue esta página.';
          $('info').style.color = '#f0a070';
        }
      }, 4000);
    };
    ws.onclose = () => { $('info').textContent = 'Sem conexão com o servidor. Abra esta página pelo servidor do jogo.'; };
    ws.onmessage = ev => {
      let msg; try { msg = JSON.parse(ev.data); } catch (e) { return; }
      if (msg.type === 'model_fronts') {
        modelos = msg.modelos || [];
        desenharLista();
        if (!selecionado && modelos.length) {
          const pedido = L.escolherInicial(modelos, location.search);
          const tipo = new URLSearchParams(location.search).get('tipo');
          selecionar(pedido || L.filtrar(modelos, '', true)[0] || modelos[0]);
          if (pedido) {
            const el = document.querySelector('.item.sel');
            if (el) el.scrollIntoView({ block: 'center' });
          } else if (tipo) {
            // No quadro de informações (a linha de status é limpa quando o modelo carrega).
            const aviso = document.createElement('div');
            aviso.style.color = '#f0a070';
            aviso.textContent = `A criatura "${tipo}" não tem um modelo 3D próprio; mostrando outro modelo.`;
            $('info').prepend(aviso);
          }
        }
      } else if (msg.type === 'model_front_saved') {
        if (msg.ok) {
          const m = modelos.find(x => x.arquivo === msg.arquivo);
          if (m) m.graus = msg.graus;
          salvos++;
          status(`✔ Salvo: ${msg.graus}°. Recarregue o jogo para ver a mudança.`, 'ok');
          desenharLista();
          atualizarBotoes();
        } else {
          status(`✖ ${msg.error || 'Não foi possível salvar.'}`, 'erro');
        }
      }
    };
  }

  // ── Lista ──────────────────────────────────────────────────────────────────
  function desenharLista() {
    const lista = L.filtrar(modelos, $('filtro').value, $('so-pendentes').checked);
    const box = $('itens');
    box.innerHTML = '';
    for (const m of lista) {
      const div = document.createElement('div');
      const definido = L.GRAUS.includes(m.graus);
      div.className = 'item' + (definido ? '' : ' padrao') + (selecionado && selecionado.arquivo === m.arquivo ? ' sel' : '');
      const nome = document.createElement('span');
      nome.className = 'nome';
      nome.textContent = m.arquivo.replace(/^assets\/(models3d\/)?/, '');
      nome.title = m.arquivo + (m.usado_por && m.usado_por.length ? '\nUsado por: ' + m.usado_por.join(', ') : '');
      const g = document.createElement('span');
      g.className = 'graus';
      g.textContent = definido ? `${m.graus}°` : `padrão ${L.FRENTE_PADRAO_GRAUS}°`;
      div.append(nome, g);
      div.onclick = () => selecionar(m);
      box.appendChild(div);
    }
  }

  function selecionar(m) {
    if (!m) return;
    selecionado = m;
    grausAtuais = L.grausEfetivos(m);
    status('');
    $('info').innerHTML = '';
    const b = document.createElement('b'); b.textContent = m.arquivo;
    $('info').append(b, document.createElement('br'),
      document.createTextNode(m.usado_por && m.usado_por.length ? 'Usado por: ' + m.usado_por.join(', ') : 'Nenhuma ficha usa este modelo diretamente.'),
      document.createElement('br'),
      document.createTextNode(L.GRAUS.includes(m.graus) ? `Frente salva: ${m.graus}°` : `Sem frente salva — o jogo usa o padrão de ${L.FRENTE_PADRAO_GRAUS}°`));
    desenharLista();
    carregarModelo(m.arquivo);
    atualizarBotoes();
  }

  function atualizarBotoes() {
    const mudou = selecionado && grausAtuais !== selecionado.graus;
    $('btn-salvar').disabled = !selecionado || !mudou;
    $('btn-salvar').textContent = mudou ? `💾 Salvar ${grausAtuais}°` : '💾 Salvo';
  }

  function girar(delta) {
    if (!selecionado) return;
    grausAtuais = L.girar(grausAtuais, delta);
    status(`Giro: ${grausAtuais}° (não salvo)`);
    atualizarBotoes();
  }

  function salvar() {
    if (!selecionado || !ws || ws.readyState !== 1) return;
    ws.send(JSON.stringify({ type: 'save_model_front', arquivo: selecionado.arquivo, graus: grausAtuais }));
    status('Salvando…');
  }

  // ── Cena 3D ────────────────────────────────────────────────────────────────
  function iniciarCena() {
    const palco = $('palco');
    render = new T.WebGLRenderer({ antialias: true });
    render.setPixelRatio(window.devicePixelRatio || 1);
    palco.prepend(render.domElement);
    cena = new T.Scene();
    cena.background = new T.Color(0x14110c);
    camera = new T.PerspectiveCamera(40, 1, 0.1, 100);
    camera.position.set(5.2, 3.0, 2.2);   // de lado: o perfil mostra para onde o rosto aponta
    controles = new T.OrbitControls(camera, render.domElement);
    controles.target.set(0, 0.7, 0);
    controles.update();
    cena.add(new T.HemisphereLight(0xfff2dd, 0x3a3020, 1.0));
    const sol = new T.DirectionalLight(0xffffff, 0.9); sol.position.set(3, 6, 4); cena.add(sol);
    // Chão em casas (1 casa = 1 unidade), como o tabuleiro.
    const grade = new T.GridHelper(5, 5, 0x6a5a3a, 0x3a3020);
    grade.position.y = 0.001;
    cena.add(grade);
    const chao = new T.Mesh(new T.PlaneGeometry(5, 5), new T.MeshStandardMaterial({ color: 0x2a2418 }));
    chao.rotation.x = -Math.PI / 2;
    cena.add(chao);
    // Seta da direção do movimento (Sul do tabuleiro = +Z).
    seta = new T.ArrowHelper(new T.Vector3(0, 0, 1), new T.Vector3(0, 0.05, 0.9), 1.3, 0xffcc33, 0.45, 0.3);
    cena.add(seta);
    window.addEventListener('resize', redimensionar);
    redimensionar();
    requestAnimationFrame(quadro);
  }

  function redimensionar() {
    const palco = $('palco');
    render.setSize(palco.clientWidth, palco.clientHeight);
    camera.aspect = palco.clientWidth / Math.max(1, palco.clientHeight);
    camera.updateProjectionMatrix();
  }

  function carregarModelo(arquivo) {
    if (wrap) { cena.remove(wrap); wrap = null; }
    const montar = template => {
      if (!selecionado || selecionado.arquivo !== arquivo) return;
      const inst = template.clone();
      const box = new T.Box3().setFromObject(inst);
      const tam = box.getSize(new T.Vector3());
      const escala = Math.min(1.6 / Math.max(tam.y, 1e-3), 1.6 / Math.max(tam.x, tam.z, 1e-3));
      inst.position.set(-(box.min.x + box.max.x) / 2, -box.min.y, -(box.min.z + box.max.z) / 2);
      wrap = new T.Group();
      wrap.add(inst);
      wrap.scale.setScalar(escala);
      cena.add(wrap);
    };
    if (cache[arquivo]) { montar(cache[arquivo]); return; }
    status('Carregando modelo…');
    new T.GLTFLoader().load('../' + arquivo.split('/').map(encodeURIComponent).join('/'),
      gltf => { cache[arquivo] = gltf.scene; status(''); montar(gltf.scene); },
      undefined,
      () => status('✖ Não foi possível carregar o modelo.', 'erro'));
  }

  // Percurso do "ver andando": volta num quadrado, uma direção por lado.
  const PERCURSO = [[[-1, -1], [1, -1]], [[1, -1], [1, 1]], [[1, 1], [-1, 1]], [[-1, 1], [-1, -1]]];
  function quadro(t) {
    requestAnimationFrame(quadro);
    if (wrap) {
      if (andando) {
        relogio += 1 / 60;
        const fase = (relogio / 1.6) % PERCURSO.length;
        const [a, b] = PERCURSO[Math.floor(fase)];
        const f = fase - Math.floor(fase);
        const dir = [Math.sign(b[0] - a[0]), Math.sign(b[1] - a[1])];
        wrap.position.set(a[0] + (b[0] - a[0]) * f, 0, a[1] + (b[1] - a[1]) * f);
        wrap.rotation.y = L.rotY(dir, grausAtuais);
        seta.position.set(wrap.position.x + dir[0] * 0.9, 0.05, wrap.position.z + dir[1] * 0.9);
        seta.setDirection(new T.Vector3(dir[0], 0, dir[1]));
      } else {
        wrap.position.set(0, 0, 0);
        wrap.rotation.y = L.rotY([0, 1], grausAtuais);
        seta.position.set(0, 0.05, 0.9);
        seta.setDirection(new T.Vector3(0, 0, 1));
      }
    }
    controles.update();
    render.render(cena, camera);
  }

  // ── Controles ──────────────────────────────────────────────────────────────
  $('btn-esq').onclick = () => girar(-90);
  $('btn-dir').onclick = () => girar(90);
  $('btn-180').onclick = () => girar(180);
  $('btn-salvar').onclick = salvar;
  $('btn-andar').onclick = () => {
    andando = !andando; relogio = 0;
    $('btn-andar').textContent = andando ? '⏸ Parar' : '▶ Ver andando';
  };
  $('filtro').oninput = desenharLista;
  $('so-pendentes').onchange = desenharLista;
  document.addEventListener('keydown', e => {
    if (e.target && e.target.tagName === 'INPUT' && e.target.type === 'text') return;
    if (e.key === 'ArrowLeft') { girar(-90); e.preventDefault(); }
    else if (e.key === 'ArrowRight') { girar(90); e.preventDefault(); }
    else if (e.key === 'Enter') { salvar(); e.preventDefault(); }
    else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      const lista = L.filtrar(modelos, $('filtro').value, $('so-pendentes').checked);
      const i = lista.findIndex(m => selecionado && m.arquivo === selecionado.arquivo);
      const prox = lista[Math.max(0, Math.min(lista.length - 1, i + (e.key === 'ArrowDown' ? 1 : -1)))];
      if (prox) selecionar(prox);
      e.preventDefault();
    }
  });

  iniciarCena();
  conectar();
})();
