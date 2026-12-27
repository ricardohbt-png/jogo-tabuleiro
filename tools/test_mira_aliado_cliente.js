// Habilidades miradas no tabuleiro (Cura, Imposição, Purificação, Ressurreição): o que se pode clicar,
// o que o clique envia e quando a mira fecha. Executa o bloco REAL do game.js com o gameState.js real.
// Roda da raiz: node tools/test_mira_aliado_cliente.js
const fs = require("fs"), path = require("path");
const { funcao } = require("./js_teste_util");
const raiz = path.join(__dirname, "..");
let FAIL = 0;
const check = (n, c) => { if (c) console.log("  ✅ " + n); else { FAIL++; console.log("  ❌ " + n); } };
let sock = null;
global.WebSocket = class { constructor() { this.readyState = 1; sock = this; } send() {} close() {} };
global.localStorage = { getItem: () => null, setItem: () => {}, removeItem: () => {} };
global.location = { search: "", protocol: "http:", host: "x" };
global.setTimeout = () => 0; global.clearTimeout = () => {};
const GS = eval(fs.readFileSync(path.join(raiz, "src", "gameState.js"), "utf8") + "; GS");
GS.connect("ws://x", "Ana", "create");

const src = fs.readFileSync(path.join(raiz, "game.js"), "utf8").split("\r\n").join("\n");
const ini = src.indexOf("const _ALIADO_CORES"), fim = src.indexOf("// ── Cura em área — painel");
if (ini < 0 || fim < 0) { console.log("  ❌ bloco da mira não encontrado"); process.exit(1); }
const tipos = src.slice(src.indexOf("const PURIFICACAO_TIPOS_LEWIS"), src.indexOf("];", src.indexOf("const PURIFICACAO_TIPOS_LEWIS")) + 2);
const codigo = [tipos, funcao(src, "_podeHabHeroi"), funcao(src, "_clericPodeAgir"), funcao(src, "_tipoPurificacaoRotulo"),
  funcao(src, "_abrirPainelEscolhaPurificacao"), src.slice(ini, fim),
  funcao(src, "ativarHabilidadeDoMenu"),
  "const CURA_STATUS_EFFECTS = ['cure_poison', 'cure_petrification', 'cure_disease'];", funcao(src, "useItem")].join("\n");

// Mundo 14×5; o dono da habilidade fica em (3,2).
function mundo({ classe = "cleric", eu = {}, outros = [], refens = [], monstros = [], vistas = null, ocultos = [],
  extraMaos = false, coarse = false, tecnica = null, restante = 0, pendente = false } = {}) {
  const tiles = Array.from({ length: 5 }, (_, y) => Array.from({ length: 14 }, (_, x) => (y > 0 && y < 4 && x > 0 ? 1 : 0)));
  const heroi = (id, pos, extra) => ({ id, name: id, alive: true, pos, altura: 0, hp: 5, max_hp: 10, ...extra });
  const estado = { type: "game_state", tiles, explored: [], materiais: {}, rooms: [], round: 1,
    monsters: monstros.map(m => ({ name: m.id, hp: 8, max_hp: 8, altura: 0, ...m })),
    phase: "playing", current_turn: "eu", prisoners: refens,
    players: [heroi("eu", [3, 2], { class_id: classe, fome: 30, sede: 30, str_: 14, int_: 16, ...eu }),
      ...outros.map(o => heroi(o.id, o.pos, o))] };
  sock.onmessage({ data: JSON.stringify(estado) });
  const log = { envios: [], toasts: [], modais: [], status: [], sessao: null };
  const win = { matchMedia: () => ({ matches: coarse }), _spellHL: {} };
  const G = { get gameState() { return GS.gameState; }, get me() { return GS.gameState.players[0]; }, isMyTurn: true, myPid: 'eu', hasLineOfSight: GS.hasLineOfSight,
    planoCura: GS.planoCura, previsaoGraca: GS.previsaoGraca, planoAliado: GS.planoAliado, purificacaoTipos: GS.purificacaoTipos,
    custoEfetivo: GS.custoEfetivo, refensNoMapa: GS.refensNoMapa, planoInimigo: GS.planoInimigo, vinculosAtivos: GS.vinculosAtivos, paladinDefensorRaio: () => 4,
    guildCatalogFor: () => (tecnica ? [tecnica] : []), tecnicaRestante: () => restante, tecnicaPendente: () => pendente,
    itemSourceFields: o => (o ? { source: o.source } : {}),
    usarTecnica: (tid, alvo) => log.envios.push({ type: "usar_tecnica", tecnica_id: tid, target_id: alvo }), clericCuraTeto: () => 3,
    clericPurifTipos: () => ["veneno", "doenca", "maldicao", "petrificacao"], clericRessurNivel: () => 1,
    paladinCuraMaosExtra: () => extraMaos, paladinCuraMaosDados: () => 1 };
  const painel = [];
  const todas = new Set(tiles.flatMap((l, y) => l.map((_, x) => `${x},${y}`)));
  const ctx = {
    _fcPanelPid: null, fecharFichaCidade: () => {}, fecharMenuHabilidades: () => {}, fecharMenuMagias: () => {},
    computeVisionSet: () => (vistas ? new Set(vistas) : todas),
    _monstroOcultadoParaJogador: m => ocultos.includes(m.id),
    _custoFomeSedeVisivel: (p, fome, sede) => ({ fome, sede }),
    window: win, GS: G, mode3D: true, g3: null,
    t: k => k, toast: m => log.toasts.push(m), send: m => log.envios.push(m),
    _aimStart: cfg => { log.sessao = cfg; }, _aimEnd: () => { const s = log.sessao; log.sessao = null; s?.cleanup(); },
    _aimSetHover: () => {}, _aimSetStatus: m => log.status.push(m), _aplicarSpellHL: () => {}, renderMap: () => {},
    openTargetModal: (titulo, alvos, tipo, cb) => log.modais.push({ alvos, cb }),
    getBonusAtributo: v => Math.floor((v - 10) / 2), _rotulo: (id) => id, _rotuloRefem: pr => 'refém ' + pr.nome, _esc: s => s,
    document: { querySelector: () => null, getElementById: () => null, body: { appendChild: p => painel.push(p) },
      createElement: () => ({ style: {}, dataset: {}, querySelectorAll: () => [], querySelector: () => ({}), remove: () => {} }) },
  };
  const api = new Function(...Object.keys(ctx).filter(k => k !== "GS"), "GS",
    codigo + "\nreturn {abrirMiraAliado, _clickTileAliado, _aliadoAoMudarEstado, _ALIADO_HABILIDADES, useItem, ativarHabilidadeDoMenu};")(
    ...Object.keys(ctx).filter(k => k !== "GS").map(k => ctx[k]), G);
  const clicar = (x, y, vezes = 1) => { for (let i = 0; i < vezes; i++) api._clickTileAliado(x, y); };
  return { ...api, log, win, painel, clicar, estado, G };
}
const veneno = { efeitos_veneno: [{ id: "v" }] };

console.log("\n[1] Cura: o alcance sai da distância do clique");
{
  const m = mundo({ outros: [{ id: "perto", pos: [4, 2] }, { id: "meio", pos: [7, 2] }] });
  m.abrirMiraAliado("cura");
  check("abre a mira", !!m.log.sessao && !!m.win._modoAliado);
  m.clicar(7, 2);
  check("4 casas → alcance_extra 1 e a mira fecha", m.log.envios[0]?.type === "cura" && m.log.envios[0].alcance_extra === 1
    && m.log.envios[0].target_id === "meio" && !m.win._modoAliado);
}
console.log("\n[2] Imposição das Mãos");
{
  const m = mundo({ classe: "paladin", outros: [{ id: "perto", pos: [4, 2] }, { id: "longe", pos: [6, 2] }] });
  m.abrirMiraAliado("imposicao");
  check("o próprio paladino não é alvo", !m.win._modoAliado.plano.alvos.some(a => a.id === "eu"));
  check("casa do paladino não é pintada", !m.win._spellHL.aliado.flat().includes("3,2"));
  m.clicar(3, 2); m.clicar(6, 2);
  check("clicar em si ou longe não envia", m.log.envios.length === 0 && !!m.win._modoAliado);
  m.clicar(4, 2);
  check("clicar no vizinho envia", JSON.stringify(m.log.envios) === '[{"type":"imposicao_maos","target_id":"perto","extra_d6":0}]');
  const e = mundo({ classe: "paladin", extraMaos: true, eu: { fome: 5, sede: 4 }, outros: [{ id: "perto", pos: [4, 2] }] });
  e.abrirMiraAliado("imposicao");
  const botoes = [];
  e._ALIADO_HABILIDADES.imposicao.opcoes(e.win._modoAliado, e.G.me, (texto, a, d, f) => botoes.push({ texto, f }));
  check("com a especialização há botões +0 a +3 d6", botoes.map(b => b.texto).join() === "+0d6,+1d6,+2d6,+3d6");
  botoes[2].f(); e.clicar(4, 2);
  check("+2d6 sem recursos não envia", e.log.envios.length === 0);
  botoes[1].f(); e.clicar(4, 2);
  check("+1d6 (fome 5, sede 4) envia extra_d6 1", e.log.envios[0]?.extra_d6 === 1);
  const r = mundo({ classe: "paladin", refens: [{ id: "refem_1", nome: "Tico", pos: [3, 3], freed: true, alive: true, hp: 1, max_hp: 7 }] });
  r.abrirMiraAliado("imposicao"); r.clicar(3, 3);
  check("refém libertado é alvo", r.log.envios[0]?.target_id === "refem_1");
  for(const hab of ["imposicao", "protetor"]){
    const n = mundo({ classe: "paladin", refens: [{ id: "refem_1", nome: "Tico", pos: [3, 3], freed: true, alive: true, hp: 1, max_hp: 7 }] });
    n.abrirMiraAliado(hab);
    check(`${hab}: o refém aparece com o rótulo de refém`, n.win._modoAliado.plano.alvos[0].name === "refém Tico");
  }
  const p = mundo({ classe: "paladin", refens: [{ id: "refem_1", pos: [3, 3], freed: false, alive: true, hp: 1, max_hp: 7 }] });
  p.abrirMiraAliado("imposicao");
  check("refém preso não: avisa que não há ninguém", !p.win._modoAliado && p.log.toasts.length === 1);
}
console.log("\n[3] Purificação");
{
  const m = mundo({ outros: [{ id: "perto", pos: [4, 2], ...veneno }, { id: "sadio", pos: [2, 2] }] });
  m.abrirMiraAliado("purificacao");
  m.clicar(2, 2);
  check("quem não tem aflição não é alvo", m.log.envios.length === 0);
  m.clicar(4, 2);
  check("uma aflição envia direto o tipo", m.log.envios[0]?.tipo === "veneno" && m.log.envios[0].target_id === "perto");
  const d = mundo({ eu: { ...veneno } });
  d.abrirMiraAliado("purificacao"); d.clicar(3, 2);
  check("o próprio clérigo pode", d.log.envios[0]?.target_id === "eu");
  const v = mundo({ outros: [{ id: "perto", pos: [4, 2], ...veneno, doente: { id: "x" } }] });
  v.abrirMiraAliado("purificacao"); v.clicar(4, 2);
  check("duas aflições abrem o painel de tipo sem enviar", v.log.envios.length === 0 && v.painel.length === 1
    && /data-tipo="veneno"/.test(v.painel[0].innerHTML) && /data-tipo="doenca"/.test(v.painel[0].innerHTML));
  const s = mundo({ outros: [{ id: "sadio", pos: [4, 2] }] });
  s.abrirMiraAliado("purificacao");
  check("ninguém afligido: avisa e não abre", !s.win._modoAliado && s.log.toasts.length === 1);
  const f = mundo({ eu: { fome: 0 }, outros: [{ id: "perto", pos: [4, 2], ...veneno }] });
  f.abrirMiraAliado("purificacao");
  check("sem fome: avisa e não abre", !f.win._modoAliado && f.log.toasts.length === 1);
}
console.log("\n[4] Ressurreição");
{
  const morto = id => ({ id, pos: [4, 2], alive: false, hp: 0 });
  const m = mundo({ outros: [morto("caido"), { id: "vivo", pos: [2, 2] }] });
  m.abrirMiraAliado("ressurreicao");
  m.clicar(2, 2);
  check("vivo não é alvo", m.log.envios.length === 0);
  m.clicar(4, 2);
  check("clicar na lápide envia", m.log.envios[0]?.type === "ressurreicao" && m.log.envios[0].target_id === "caido");
  const d = mundo({ outros: [morto("um"), morto("dois")] });
  d.abrirMiraAliado("ressurreicao"); d.clicar(4, 2);
  check("duas lápides na casa: pergunta qual", d.log.envios.length === 0 && d.log.modais[0]?.alvos.length === 2);
  d.log.modais[0].cb("dois");
  check("e envia o escolhido", d.log.envios[0]?.target_id === "dois");
}
console.log("\n[5] abrir, fechar e o que muda com a mira aberta");
{
  const base = () => mundo({ outros: [{ id: "perto", pos: [4, 2] }] });
  let m = base(); m.abrirMiraAliado("cura"); m.abrirMiraAliado("cura");
  check("o mesmo botão de novo cancela", !m.win._modoAliado && !m.log.sessao);
  m = mundo({ outros: [{ id: "caido", pos: [4, 2], alive: false, hp: 0 }] });
  m.abrirMiraAliado("cura"); m.abrirMiraAliado("ressurreicao");
  check("trocar de habilidade troca a mira", m.win._modoAliado?.hab === "ressurreicao" && !!m.log.sessao);
  m = base(); m.abrirMiraAliado("cura"); m.G.me.action_done = true; m._aliadoAoMudarEstado();
  check("ação gasta fecha a mira", !m.win._modoAliado);
  m = base(); m.abrirMiraAliado("cura"); m.G.gameState.players[1].pos = [12, 2]; m._aliadoAoMudarEstado();
  check("aliado que se afastou sai dos realces", !m.win._modoAliado.plano.alvos.some(a => a.id === "perto"));
  m = mundo({ coarse: true, outros: [{ id: "perto", pos: [4, 2] }] });
  m.abrirMiraAliado("cura"); m.clicar(4, 2);
  check("no toque, o 1º toque só mostra", m.log.envios.length === 0);
  m.clicar(4, 2);
  check("o 2º confirma", m.log.envios.length === 1);
}
console.log("\n[6] quem pode usar");
{
  let m = mundo({ classe: "warrior", outros: [{ id: "perto", pos: [4, 2] }] });
  m.abrirMiraAliado("imposicao");
  check("guerreiro sem item não abre", !m.win._modoAliado);
  m = mundo({ classe: "warrior", eu: { granted_hero_skills: [{ id: "imposicao_maos" }] }, outros: [{ id: "perto", pos: [4, 2] }] });
  m.abrirMiraAliado("imposicao"); m.clicar(4, 2);
  check("habilidade ganha por item funciona", m.log.envios[0]?.type === "imposicao_maos");
  m = base2(); m.abrirMiraAliado("cura");
  check("fora da vez não abre", !m.win._modoAliado);
  function base2() { const x = mundo({ outros: [{ id: "perto", pos: [4, 2] }] }); x.G.isMyTurn = false; return x; }
}
console.log("\n[7] Protetor");
{
  const m = mundo({ classe: "paladin", outros: [{ id: "quatro", pos: [7, 2] }, { id: "cinco", pos: [8, 2] }] });
  m.abrirMiraAliado("protetor");
  check("alcança 4 casas, não 5", m.win._modoAliado.plano.alvos.map(a => a.id).join() === "quatro");
  m.clicar(7, 2);
  check("envia o protetor", m.log.envios[0]?.type === "protetor" && m.log.envios[0].target_id === "quatro");
  const g = mundo({ classe: "paladin", eu: { action_done: true }, outros: [{ id: "perto", pos: [4, 2] }] });
  g.abrirMiraAliado("protetor");
  check("é ação bônus: abre mesmo com a principal gasta", !!g.win._modoAliado);
  g.G.me.bonus_action_used = true; g._aliadoAoMudarEstado();
  check("e fecha quando a bônus é gasta", !g.win._modoAliado);
}
console.log("\n[8] Provocação");
{
  const base = extra => mundo({ classe: "bard", monstros: [{ id: "gob", pos: [5, 2] }, { id: "longe", pos: [9, 2] }], ...extra });
  let m = base();
  m.abrirMiraAliado("provocacao");
  check("só o inimigo a até 3 casas", m.win._modoAliado.plano.alvos.map(a => a.id).join() === "gob");
  check("marca o inimigo como alvo, não como beneficiado",
    m.win._spellHL.atingidos.inimigos.join() === "5,2" && m.win._spellHL.atingidos.beneficiadosCasas.length === 0);
  m.clicar(5, 2);
  check("envia a provocação", m.log.envios[0]?.type === "provocacao" && m.log.envios[0].target_id === "gob");
  m = base({ vistas: ["3,2", "4,2"] }); m.abrirMiraAliado("provocacao");
  check("inimigo fora da visão não aparece", !m.win._modoAliado && m.log.toasts.length === 1);
  m = base({ ocultos: ["gob"] }); m.abrirMiraAliado("provocacao");
  check("inimigo escondido não aparece", !m.win._modoAliado);
  m = mundo({ classe: "bard", monstros: [{ id: "grande", pos: [5, 2], size: [2, 2] }] });
  m.abrirMiraAliado("provocacao"); m.clicar(6, 3);
  check("num monstro grande, qualquer quadrado vale", m.log.envios[0]?.target_id === "grande");
}
console.log("\n[9] técnicas da Guilda");
{
  const tec = (alvo, extra = {}) => ({ id: "tec", nome: "Técnica", alvo, custo_fome: 4, custo_sede: 4, ...extra });
  const cena = (alvo, extra = {}) => mundo({ classe: "warrior", tecnica: tec(alvo),
    outros: [{ id: "perto", pos: [4, 2] }, { id: "longe", pos: [12, 2] }, { id: "aprendiz", pos: [2, 2], training_ally: true }],
    monstros: [{ id: "colado", pos: [3, 3], altura: 4 }, { id: "distante", pos: [10, 2] }], ...extra });
  const ids = m => m.win._modoAliado.plano.alvos.map(a => a.id).sort().join();
  let m = cena("monstro_adjacente"); m.abrirMiraAliado("tecnica:tec");
  check("inimigo adjacente vale mesmo voando", ids(m) === "colado");
  m.clicar(3, 3);
  check("e envia usar_tecnica", m.log.envios[0]?.tecnica_id === "tec" && m.log.envios[0].target_id === "colado");
  m = cena("aliado_raio4"); m.abrirMiraAliado("tecnica:tec");
  check("aliado a até 4, sem o aprendiz", ids(m) === "perto");
  m = cena("aliado"); m.abrirMiraAliado("tecnica:tec");
  check("qualquer distância: os dois aliados", ids(m) === "longe,perto");
  check("sem pintar o mapa inteiro", m.win._spellHL.aliado[0].length === 2);
  m.clicar(12, 2);
  check("aliado distante é escolhido no clique", m.log.envios[0]?.target_id === "longe");
  m = cena("qualquer_vivo"); m.abrirMiraAliado("tecnica:tec");
  check("2º alvo da Geminada: aliados e inimigos", ids(m) === "colado,distante,longe,perto");
  check("inimigo marcado como alvo, aliado como beneficiado",
    m.win._spellHL.atingidos.inimigos.length === 2 && m.win._spellHL.atingidos.beneficiadosCasas.length === 2);
  m = cena("aliado", { restante: 3 }); m.abrirMiraAliado("tecnica:tec");
  check("em recarga não abre", !m.win._modoAliado && m.log.toasts.length === 1);
  m = cena("aliado", { eu: { fome: 3 } }); m.abrirMiraAliado("tecnica:tec");
  check("sem fome não abre", !m.win._modoAliado && m.log.toasts.length === 1);
  m = cena("aliado", { eu: { action_done: true, bonus_action_used: true } }); m.abrirMiraAliado("tecnica:tec");
  check("técnica não depende das ações do turno", !!m.win._modoAliado);
  m.abrirMiraAliado("tecnica:tec");
  check("o mesmo botão cancela", !m.win._modoAliado);
}
console.log("\n[10] poções em aliados (pelo useItem da bolsa)");
{
  const antidoto = { id: "antidoto", name: "Antídoto", effect: "cure_poison" };
  const lagrima = { id: "lagrima", name: "Lágrima", effect: "revive_ally" };
  let m = mundo({ classe: "warrior", eu: { bag: [antidoto] }, outros: [{ id: "perto", pos: [4, 2] }] });
  m.useItem("antidoto");
  check("com aliado ao lado, abre a mira sem enviar", !!m.win._modoAliado && m.log.envios.length === 0);
  m.clicar(4, 2);
  check("o clique no aliado envia o item", m.log.envios[0]?.type === "use_item" && m.log.envios[0].target_id === "perto");
  m = mundo({ classe: "warrior", eu: { bag: [antidoto] }, outros: [{ id: "perto", pos: [4, 2] }] });
  m.useItem("antidoto"); m.clicar(3, 2);
  check("clicar em si também vale", m.log.envios[0]?.target_id === "eu");
  m = mundo({ classe: "warrior", eu: { bag: [antidoto] }, outros: [{ id: "longe", pos: [8, 2] }] });
  m.useItem("antidoto");
  check("sozinho, usa direto como antes", !m.win._modoAliado && m.log.envios[0]?.item_id === "antidoto");
  m = mundo({ classe: "warrior", eu: { bag: [antidoto], bonus_action_used: true }, outros: [{ id: "perto", pos: [4, 2] }] });
  m.useItem("antidoto");
  check("bônus gasta: avisa e não abre", !m.win._modoAliado && m.log.toasts.length === 1 && m.log.envios.length === 0);
  m = mundo({ classe: "warrior", eu: { bag: [lagrima] },
    outros: [{ id: "caido", pos: [4, 2], alive: false, hp: 0, class_id: "mage" }, { id: "vivo", pos: [2, 2], class_id: "bard" }] });
  m.useItem("lagrima"); m.clicar(2, 2);
  check("Lágrima: vivo não é alvo", m.log.envios.length === 0);
  m.clicar(4, 2);
  check("Lágrima: clicar na lápide envia", m.log.envios[0]?.target_id === "caido");
  m = mundo({ classe: "warrior", eu: { bag: [lagrima] } });
  m.useItem("lagrima");
  check("Lágrima sem caído: avisa", !m.win._modoAliado && m.log.toasts.length === 1 && m.log.envios.length === 0);
  m = mundo({ classe: "warrior", eu: { bag: [antidoto] }, outros: [{ id: "perto", pos: [4, 2] }] });
  m.useItem("antidoto"); m.G.me.bag = []; m._aliadoAoMudarEstado();
  check("item que saiu da bolsa fecha a mira", !m.win._modoAliado);
}
console.log("\n[11] Vínculo Maldito da Dor do escudo (pelo botão da habilidade)");
{
  const escudo = { id: "escudo", thorn_bond_shield: true, thorn_bond_ready_round: 0 };
  const cena = (extra = {}) => mundo({ classe: "warrior", eu: { gear: { off_hand: { ...escudo } } },
    monstros: [{ id: "a", pos: [6, 2] }, { id: "b", pos: [10, 2] }, { id: "oculto", pos: [4, 2] }],
    ocultos: ["oculto"], ...extra });
  const ids = m => m.win._modoAliado.plano.alvos.map(a => a.id).sort().join();
  const usar = m => m.ativarHabilidadeDoMenu("usar_vinculo_escudo_espinhoso");
  let m = cena(); usar(m);
  check("abre a mira sem lista, sem o escondido", !!m.win._modoAliado && m.log.modais.length === 0 && ids(m) === "a,b");
  m.clicar(10, 2);
  check("o clique envia use_thorn_bond_shield",
    JSON.stringify(m.log.envios) === '[{"type":"use_thorn_bond_shield","target_id":"b"}]' && !m.win._modoAliado);
  m = cena({ monstros: [{ id: "a", pos: [6, 2] }] }); usar(m);
  check("com um só alvo também espera o clique", !!m.win._modoAliado && m.log.envios.length === 0);
  usar(m);
  check("o mesmo botão cancela", !m.win._modoAliado);
  m = cena({ eu: { gear: { off_hand: { ...escudo, thorn_bond_ready_round: 9 } } } }); usar(m);
  check("em recarga: avisa e não abre", !m.win._modoAliado && m.log.toasts.length === 1);
  m = cena({ eu: { gear: { off_hand: { ...escudo } }, action_done: true } }); usar(m);
  check("ação gasta: avisa e não abre", !m.win._modoAliado && m.log.toasts.length === 1);
  m = cena({ vistas: ["3,2"] }); usar(m);
  check("fora da visão não é alvo", !m.win._modoAliado && m.log.toasts.length === 1);
  const quatro = ["w", "x", "y", "z"].map(id => ({ target_id: id, expira_em: 9 }));
  m = cena({ eu: { gear: { off_hand: { ...escudo } }, vinculos_malditos_dor: quatro },
    monstros: [{ id: "a", pos: [6, 2] }, ...["w", "x", "y", "z"].map((id, i) => ({ id, pos: [8 + i, 1] }))] });
  usar(m);
  check("quatro vínculos: avisa o limite", !m.win._modoAliado && /ja_ligado_a_n/.test(m.log.toasts[0]));
  m = cena(); usar(m); m.G.me.gear = {}; m._aliadoAoMudarEstado();
  check("escudo desequipado fecha a mira", !m.win._modoAliado);
}
process.exit(FAIL ? 1 : 0);
