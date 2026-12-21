// Casas azuis do movimento: o -1 do pântano é cobrado DEPOIS do passo (server.py
// `_apply_swamp_entry_penalty`, com piso em zero). Antes o cliente somava esse 1 ao
// custo de ENTRADA, então uma casa de pântano no limite do movimento ficava sem
// o quadrado azul embora o servidor deixasse entrar.
// Roda da raiz: node tools/test_alcance_pantano_cliente.js
const fs = require("fs"), path = require("path");
const raiz = path.join(__dirname, "..");
let PASS = 0, FAIL = 0;
const check = (n, c) => { if (c) { PASS++; console.log("  ✅ " + n); } else { FAIL++; console.log("  ❌ " + n); } };
let sock = null;
global.WebSocket = class { constructor() { this.readyState = 1; sock = this; } send() {} close() {} };
global.localStorage = { getItem: () => null, setItem: () => {}, removeItem: () => {} };
global.location = { search: "", protocol: "http:", host: "x" };
global.setTimeout = () => 0; global.clearTimeout = () => {};
const GS = eval(fs.readFileSync(path.join(raiz, "src", "gameState.js"), "utf8") + "; GS");
GS.connect("ws://x", "Ana", "create");

// Corredor 1×12 (y = 1) de chão, parede em volta; `pantano` = x das casas de pântano.
function mundo(pantano) {
  const W = 12, H = 3;
  const tiles = Array.from({ length: H }, (_, y) => Array.from({ length: W }, () => (y === 1 ? 1 : 0)));
  const materiais = {};
  for (const x of pantano) materiais[`${x},1`] = "pantano";
  const explored = []; for (let x = 0; x < W; x++) explored.push([x, 1]);
  const heroi = { id: "h", class_id: "warrior", alive: true, pos: [0, 1], moves_left: 6, hp: 10, altura: 0 };
  sock.onmessage({ data: JSON.stringify({ type: "game_state", tiles, materiais, explored, players: [heroi],
    monsters: [], rooms: [], round: 1, phase: "playing", current_turn: "h" }) });
  const gs = GS.gameState;
  return { gs, ex: new Set(explored.map(([x, y]) => `${x},${y}`)) };
}
const alcance = (m, n = 6, x0 = 0) => { const r = new Set(); GS.bfsReachable(m.gs.tiles, m.ex, x0, 1, n, r); return r; };
const xs = r => [...r].map(k => +k.split(",")[0]).sort((a, b) => a - b);

console.log("\n[1] pântano exatamente no limite do movimento continua azul");
{
  const m = mundo([6]);
  check("casa x=6 (6 passos) é alcançável", alcance(m).has("6,1"));
  check("a casa seguinte não", !alcance(m).has("7,1"));
  const p = GS.findPath(m.gs.tiles, m.ex, 0, 1, 6, 1, 6, false, { state: m.gs, materiais: m.gs.materiais, actor: m.gs.players[0] });
  check("o caminho até ela existe (clicar leva até lá)", Array.isArray(p) && p.length === 6);
}

console.log("\n[2] pântano no meio custa 1 a mais para quem segue adiante");
{
  const m = mundo([2]);
  check("passa do pântano mas perde 1 casa de alcance", Math.max(...xs(alcance(m))) === 5);
}

console.log("\n[3] pântano antes do limite não esconde nada além do -1 esperado");
{
  const m = mundo([1, 2, 3, 4, 5, 6, 7, 8]);
  check("pântano contínuo: 1º passo custa 2 no total, depois 1 por casa (5 casas)", Math.max(...xs(alcance(m))) === 5);
}

console.log("\n[4] sem pântano nada muda");
{
  const m = mundo([]);
  check("6 casas livres", Math.max(...xs(alcance(m))) === 6);
}

console.log(`\n${PASS} ok, ${FAIL} falhas`);
process.exit(FAIL ? 1 : 0);
