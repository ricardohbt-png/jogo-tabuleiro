// Redemoinho da Morte tem ícone próprio. Roda da raiz: node tools/test_icone_redemoinho.js
const fs = require('fs'), path = require('path');
const raiz = path.join(__dirname, '..');
const src = fs.readFileSync(path.join(raiz, 'game.js'), 'utf8');
const ok = src.includes("tecnica_redemoinho_morte: 'assets/habilidades/redemoinho_da_morte.png'")
  && fs.existsSync(path.join(raiz, 'assets', 'habilidades', 'redemoinho_da_morte.png'));
console.log((ok ? '  ✅ ' : '  ❌ ') + 'o ícone está ligado à técnica e o arquivo existe');
process.exit(ok ? 0 : 1);
