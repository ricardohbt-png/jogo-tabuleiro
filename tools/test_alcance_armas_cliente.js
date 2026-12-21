// Alcance das armas no cliente × servidor. Dois defeitos achados comparando
// `weaponCanReachTile` com `_alvo_no_alcance_arma` em 378 armas × criaturas 1×1 e 2×2:
//  1. `armaBaseId` não conhecia `_magica`, `_cristal_actus` nem `_basalto_oxis`, então a
//     Lança Curta mágica/Cristal Actus perdia a diagonal que o servidor concede;
//  2. o Mangual do Elo Astral (corrente de até 4 casas em linha) só alcançava 1 casa.
// Roda da raiz: node tools/test_alcance_armas_cliente.js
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

function mundo(paredes = []) {
  const W = 20, H = 20;
  const tiles = Array.from({ length: H }, () => Array.from({ length: W }, () => 1));
  for (const [x, y] of paredes) tiles[y][x] = 0;
  const explored = []; for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) explored.push([x, y]);
  sock.onmessage({ data: JSON.stringify({ type: "game_state", tiles, materiais: {}, explored, decorations: [],
    players: [], monsters: [], rooms: [], round: 1, phase: "playing", current_turn: "h" }) });
}
const heroi = (weapon, pos = [10, 10]) => ({ id: "h", alive: true, pos, altura: 0, weapon });
const alcanca = (w, alvo, paredes) => { mundo(paredes); return GS.weaponCanReachTile(heroi(w), alvo[0], alvo[1], 0); };

console.log("\n[1] armaBaseId segue o servidor (_arma_base_id)");
for (const [id, base] of [["lanca_curta_magica", "lanca_curta"], ["lanca_curta_cristal_actus", "lanca_curta"],
    ["lanca_curta_aco_damasco_magica", "lanca_curta"], ["sword_basalto_oxis", "sword"],
    ["lanca_curta", "lanca_curta"], ["escudo_prata", "escudo"], ["_prata", "_prata"]])
  check(`${id} → ${base}`, GS.armaBaseId(id) === base);

console.log("\n[2] Lança Curta (e variantes) acerta a diagonal; espada não");
for (const id of ["lanca_curta", "lanca_curta_magica", "lanca_curta_cristal_actus", "lanca_curta_aco_damasco_magica"])
  check(`${id}: diagonal alcança`, alcanca({ id }, [11, 11]));
check("espada mágica: diagonal não", !alcanca({ id: "shortsword_magica" }, [11, 11]));
check("espada mágica: ortogonal sim", alcanca({ id: "shortsword_magica" }, [11, 10]));

console.log("\n[3] Mangual do Elo Astral: corrente de 4 casas em linha, com visão");
const astral = { id: "mangual_elo_astral", reach: "mangual", astral_chain_reach: 4 };
check("reta a 4 casas", alcanca(astral, [14, 10]) && alcanca(astral, [10, 6]));
check("diagonal a 4 casas", alcanca(astral, [14, 14]) && alcanca(astral, [6, 6]));
check("5 casas fora", !alcanca(astral, [15, 10]));
check("salto de cavalo (2,1) fora", !alcanca(astral, [12, 11]));
check("parede no caminho bloqueia", !alcanca(astral, [14, 10], [[12, 10]]));
check("mangual comum segue com 1 casa", alcanca({ id: "mangual", reach: "mangual" }, [11, 11])
  && !alcanca({ id: "mangual", reach: "mangual" }, [12, 10]));

console.log("\n[4] desnível: o corpo a corpo mede até a ÂNCORA da criatura (como o servidor)");
function mundoElev(elevacoes, monstros) {
  const W = 20, H = 20;
  const tiles = Array.from({ length: H }, () => Array.from({ length: W }, () => 1));
  const explored = []; for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) explored.push([x, y]);
  sock.onmessage({ data: JSON.stringify({ type: "game_state", tiles, materiais: {}, explored, decorations: [],
    elevacoes, players: [], monsters: monstros, rooms: [], round: 1, phase: "playing", current_turn: "h" }) });
}
{
  // Criatura 2×2 com âncora em (10,10) no nível 0; o quadrado (11,11) está no nível 2.
  const ciclope = { id: "m", hp: 20, pos: [10, 10], size: [2, 2], altura: 0 };
  mundoElev({ "11,11": 2 }, [ciclope]);
  const h = heroi({ id: "shortsword" }, [12, 11]);                 // colado a (11,11), no nível 0
  check("espada alcança o quadrado alto (a âncora está no nível do herói)",
    GS.weaponCanReachTile(h, 11, 11, 0));
  // Criatura 1×1 no nível 2: sem âncora diferente, o desnível vale e bloqueia.
  const goblin = { id: "g", hp: 5, pos: [11, 11], size: [1, 1], altura: 0 };
  mundoElev({ "11,11": 2 }, [goblin]);
  check("criatura 1×1 em nível 2 segue fora do alcance da espada", !GS.weaponCanReachTile(h, 11, 11, 0));
}

console.log("\n[5] Elo Astral: até a casa adjacente precisa de visão (canto elevado bloqueia a diagonal)");
{
  const goblin = { id: "g", hp: 5, pos: [11, 11], size: [1, 1], altura: 0 };
  mundoElev({ "11,10": 3 }, [goblin]);
  check("diagonal adjacente com canto elevado: sem alcance", !GS.weaponCanReachTile(heroi(astral), 11, 11, 0));
  mundoElev({}, [goblin]);
  check("sem o canto elevado: alcança", GS.weaponCanReachTile(heroi(astral), 11, 11, 0));
}

console.log(`\n${PASS} ok, ${FAIL} falhas`);
process.exit(FAIL ? 1 : 0);
