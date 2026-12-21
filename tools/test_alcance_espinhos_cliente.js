// Casas azuis: a moita espinhosa tira 1 do movimento no primeiro contato do turno,
// DEPOIS do passo (server.py `_apply_thorn_bush_entry_penalty`, piso em zero), como o
// pântano. O cliente ignorava os espinhos e pintava de azul uma casa que o servidor
// recusa. Roda da raiz: node tools/test_alcance_espinhos_cliente.js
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

// Corredor 1×12 (y = 1); `moitas` = x das moitas espinhosas; `extra` mexe no herói.
function mundo(moitas, extra = {}) {
  const W = 12, H = 3;
  const tiles = Array.from({ length: H }, (_, y) => Array.from({ length: W }, () => (y === 1 ? 1 : 0)));
  const explored = []; for (let x = 0; x < W; x++) explored.push([x, 1]);
  const decorations = moitas.map((x, i) => ({ id: "moita" + i, type: "moita_espinhosa", pos: [x, 1],
    tiles: [[x, 1]], size: [1, 1], pisavel: true, alto: false }));
  const heroi = Object.assign({ id: "h", class_id: "warrior", alive: true, pos: [0, 1], moves_left: 6, hp: 10, altura: 0 }, extra);
  sock.onmessage({ data: JSON.stringify({ type: "game_state", tiles, materiais: {}, explored, decorations,
    players: [heroi], monsters: [], rooms: [], round: 1, phase: "playing", current_turn: "h" }) });
  return { gs: GS.gameState, ex: new Set(explored.map(([x, y]) => `${x},${y}`)) };
}
const alcance = (m, n = 6, x0 = 0) => { const r = new Set(); GS.bfsReachable(m.gs.tiles, m.ex, x0, 1, n, r); return r; };
const maxX = r => Math.max(...[...r].map(k => +k.split(",")[0]));

console.log("\n[1] espinhos no limite do movimento continuam azuis");
{
  const m = mundo([6]);
  check("casa x=6 (6 passos) é alcançável", alcance(m).has("6,1"));
}

console.log("\n[2] espinhos no meio custam 1 a mais para quem segue adiante");
{
  check("moita em x=2: alcance cai de 6 para 5", maxX(alcance(mundo([2]))) === 5);
  check("só a PRIMEIRA moita cobra (duas moitas = mesmo -1)", maxX(alcance(mundo([2, 3]))) === 5);
  const m = mundo([2]);
  const p = GS.findPath(m.gs.tiles, m.ex, 0, 1, 5, 1, 6, false, { state: m.gs, materiais: {}, actor: m.gs.players[0] });
  check("o caminho do clique acompanha (5 passos até x=5)", Array.isArray(p) && p.length === 5);
  const q = GS.findPath(m.gs.tiles, m.ex, 0, 1, 6, 1, 6, false, { state: m.gs, materiais: {}, actor: m.gs.players[0] });
  check("e não promete x=6", q === null);
}

console.log("\n[3] voo acima do chão ignora os espinhos");
check("voando: alcance cheio", maxX(alcance(mundo([2], { voo: true, altura: 2 }))) === 6);

console.log("\n[4] já cobrado no turno (ou começando em cima da moita): sem novo -1");
check("marca do servidor `_thorn_bush_penalty_applied`", maxX(alcance(mundo([2], { _thorn_bush_penalty_applied: true }))) === 6);
check("começando sobre a moita", maxX(alcance(mundo([0]), 6, 0)) === 6);

console.log("\n[5] sem moita nada muda");
check("6 casas livres", maxX(alcance(mundo([]))) === 6);

console.log(`\n${PASS} ok, ${FAIL} falhas`);
process.exit(FAIL ? 1 : 0);
