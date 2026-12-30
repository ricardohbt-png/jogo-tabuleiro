"""Árvore da Guilda × catálogo real: toda especialização tem lugar.
Roda da raiz: python -X utf8 tools/test_arvore_habilidades.py"""
import contextlib, io, json, os, re, subprocess, sys

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, RAIZ)
with contextlib.redirect_stdout(io.StringIO()):
    import server as S

catalogo = [{k: v.get(k) for k in ("id", "classe", "categoria", "requer", "requer_tambem", "secao", "linha", "preco")}
            for v in S.GUILD_CATALOG.values()]
JS = r"""
const A = require(process.argv[1]);
const cat = JSON.parse(require('fs').readFileSync(0, 'utf8'));
const erros = [];
const classes = [null, ...new Set(cat.map(i => i.classe).filter(c => typeof c === 'string'))];
for (const classe of classes) {
  const m = A.montar(cat, classe);
  const nome = classe || 'gerais';
  for (const i of m.fora) erros.push(`${nome}: sem coluna: ${i.id}`);
  const postos = {};
  for (const col of m.colunas) {
    const linhas = new Set();
    for (const n of col.nos) {
      if (linhas.has(n.linha)) erros.push(`${nome}/${col.id}: duas na linha ${n.linha}`);
      linhas.add(n.linha); postos[n.id] = n.linha;
    }
  }
  const por = A.indice(cat);
  for (const id of Object.keys(postos))
    for (const r of A.requisitos(por[id]))
      if (!(r in postos) && !(por[r]?.categoria === 'tecnica' && !por[r]?.classe))
        erros.push(`${nome}: ${id} exige ${r}, fora da árvore e sem referência externa`);
}
const mt = A.montarTecnicas(cat), por = A.indice(cat);
const gritoCol = id => mt.colunas.find(c => c.nos.some(n => n.id === id));
const warCol = gritoCol('tecnica_grito_guerra');
const cmdNode = gritoCol('tecnica_grito_comandante')?.nos.find(n => n.id === 'tecnica_grito_comandante');
if (!warCol || !warCol.nos.some(n => n.id === 'tecnica_grito_comandante' && n.linha === 2))
  erros.push('Comandante não forma evolução abaixo do Grito de Guerra');
if (!gritoCol('tecnica_grito_vanguarda') || !gritoCol('tecnica_grito_furia'))
  erros.push('Vanguarda/Fúria não aparecem como ramos paralelos');
if (cmdNode && JSON.stringify(A.requisitos(por.tecnica_grito_comandante)) !==
    '["tecnica_grito_guerra","tecnica_grito_vanguarda","tecnica_grito_furia"]')
  erros.push('Grito do Comandante não mantém os três pré-requisitos');
const miraCol = mt.colunas.find(c => c.nos.some(n => n.id === 'tecnica_mira_perfeita'));
const linhaDe = (col, id) => col?.nos.find(n => n.id === id)?.linha;
if (!miraCol || linhaDe(miraCol, 'tecnica_mira_perfeita') !== 1
    || linhaDe(miraCol, 'tecnica_sangue_frio') !== 2)
  erros.push('Sangue Frio não está abaixo de Mira Perfeita na mesma coluna');
const colIndex = id => mt.colunas.findIndex(c => c.nos.some(n => n.id === id));
if (!(colIndex('tecnica_mira_perfeita') < colIndex('tecnica_grito_guerra')
      && colIndex('tecnica_mira_perfeita') < colIndex('tecnica_grito_vanguarda')
      && colIndex('tecnica_mira_perfeita') < colIndex('tecnica_grito_furia')))
  erros.push('os ramos de gritos empurram Mira Perfeita para trás na grade');
const pressaCol = mt.colunas.find(c => c.nos.some(n => n.id === 'tecnica_pressa'));
const fantasmaCol = mt.colunas.find(c => c.nos.some(n => n.id === 'tecnica_passo_fantasma'));
if (!pressaCol || !fantasmaCol || Math.abs(colIndex('tecnica_pressa') - colIndex('tecnica_passo_fantasma')) !== 1)
  erros.push('Passo Fantasma não está junto do ramo de Pressa');
if (linhaDe(fantasmaCol, 'tecnica_passo_fantasma') !== 2
    || linhaDe(pressaCol, 'tecnica_investida') !== 2
    || Math.abs(colIndex('tecnica_passo_fantasma') - colIndex('tecnica_investida')) !== 1)
  erros.push('Passo Fantasma e Investida não aparecem lado a lado como evoluções de Pressa');
const oportunidadeCol = mt.colunas.find(c => c.nos.some(n => n.id === 'tecnica_oportunidade'));
const taticaCol = mt.colunas.find(c => c.nos.some(n => n.id === 'tecnica_tatica_defensiva'));
if (!oportunidadeCol || !taticaCol || Math.abs(colIndex('tecnica_oportunidade') - colIndex('tecnica_tatica_defensiva')) !== 1)
  erros.push('Tática Defensiva não está junto do ramo de Oportunidade');
if (linhaDe(oportunidadeCol, 'tecnica_oportunidade') !== 2)
  erros.push('Oportunidade não aparece como evolução dos dois requisitos');
const sobrevivenciaCol = mt.colunas.find(c => c.nos.some(n => n.id === 'tecnica_sorte'));
if (!sobrevivenciaCol || linhaDe(sobrevivenciaCol, 'tecnica_sorte') !== 1
    || linhaDe(sobrevivenciaCol, 'tecnica_instinto_sobrevivencia') !== 2
    || linhaDe(sobrevivenciaCol, 'tecnica_ultimo_esforco') !== 3)
  erros.push('Sorte, Instinto e Último Esforço não formam a cadeia visual esperada');
const decisivoCol = mt.colunas.find(c => c.nos.some(n => n.id === 'tecnica_golpe_decisivo'));
if (linhaDe(decisivoCol, 'tecnica_golpe_decisivo') !== 3)
  erros.push('Golpe Decisivo não está na terceira camada após requerer Sangue Frio');
const brutalidadeCol = mt.colunas.find(c => c.nos.some(n => n.id === 'brutalidade'));
const giroCol = mt.colunas.find(c => c.nos.some(n => n.id === 'tecnica_ataque_giratorio'));
if (!brutalidadeCol || !giroCol || linhaDe(brutalidadeCol, 'brutalidade') !== 1
    || linhaDe(giroCol, 'tecnica_ataque_giratorio') !== 2
    || Math.abs(colIndex('brutalidade') - colIndex('tecnica_ataque_giratorio')) !== 1)
  erros.push('Ataque Giratório não está ao lado de Brutalidade como evolução');
const arvoreWarrior = A.montar(cat, 'warrior');
const furiaWarriorCol = arvoreWarrior.colunas.find(c => c.nos.some(n => n.id === 'guerreiro_furia_3'));
if (!furiaWarriorCol || linhaDe(furiaWarriorCol, 'guerreiro_furia_3') !== 2
    || linhaDe(furiaWarriorCol, 'tecnica_redemoinho_morte') !== 3)
  erros.push('Redemoinho da Morte não continua o ramo de Fúria Berserker II');
if (A.montarExclusivas(cat, 'warrior').fora.some(i => i.id === 'tecnica_redemoinho_morte'))
  erros.push('Redemoinho da Morte ainda aparece avulso na árvore do Guerreiro');
const naColuna = new Set(mt.colunas.flatMap(c => c.nos.map(n => n.id)));
for (const i of cat.filter(x => !x.classe && x.categoria === 'tecnica')) {
  for (const r of A.requisitos(i)) {
    if (!naColuna.has(i.id)) erros.push(`técnicas: ${i.id} tem requisito e está fora das colunas`);
    if (!naColuna.has(r)) erros.push(`técnicas: ${i.id} exige ${r}, fora das colunas`);
  }
}
for (const [id, reqs] of Object.entries({
  tecnica_investida: ['tecnica_pressa'], tecnica_passo_fantasma: ['tecnica_pressa'],
  tecnica_contra_ataque: ['tecnica_defesa_impecavel'],
  tecnica_oportunidade: ['tecnica_ataque_coordenado', 'tecnica_tatica_defensiva'],
  tecnica_instinto_sobrevivencia: ['tecnica_sorte'], tecnica_ultimo_esforco: ['tecnica_instinto_sobrevivencia'],
  tecnica_espirito_indomavel: ['tecnica_resistencia_absoluta'],
  tecnica_ataque_giratorio: ['brutalidade'],
  tecnica_redemoinho_morte: ['guerreiro_furia_3', 'tecnica_ataque_giratorio'],
  tecnica_grito_comandante: ['tecnica_grito_guerra', 'tecnica_grito_vanguarda', 'tecnica_grito_furia'],
  tecnica_sangue_frio: ['tecnica_mira_perfeita'],
  tecnica_golpe_decisivo: ['tecnica_mira_perfeita', 'brutalidade', 'tecnica_pressao_constante', 'tecnica_sangue_frio'] }))
  if (JSON.stringify(A.requisitos(por[id])) !== JSON.stringify(reqs)) erros.push(`cadeia errada: ${id}`);
for (const classe of ['mage', 'cleric']) {
  const ex = A.montarExclusivas(cat, classe);
  const col = ex.colunas.find(c => c.id === 'canalizacao');
  const ids = col ? col.nos.map(n => `${n.id}:${n.linha}`).join(',') : '';
  if (ids !== 'tec_ex_canalizacao_perfeita:1,tec_ex_magia_geminada:2,tec_ex_magia_acelerada:3')
    erros.push(`${classe}: cadeia da canalização errada: ${ids}`);
}
if (JSON.stringify(A.requisitos(por.tec_ex_magia_acelerada)) !== '["tec_ex_magia_geminada"]') erros.push('acelerada sem requisito');
console.log(JSON.stringify(erros));
"""
r = subprocess.run(["node", "-e", JS, os.path.join(RAIZ, "src", "arvoreHabilidades.js")],
                   input=json.dumps(catalogo), capture_output=True, text=True, encoding="utf-8")
if r.returncode:
    print(r.stderr); sys.exit(1)
erros = json.loads(r.stdout)
for e in erros:
    print("  ❌", e)
if not erros:
    print("  ✅ toda especialização tem coluna, sem sobreposição e com os requisitos visíveis")
CSS = open(os.path.join(RAIZ, "game.css"), encoding="utf-8").read()
guild_scroll = re.search(r"\.guild-arvore\s*\{([^}]*)\}", CSS)
if (not guild_scroll or "max-height: min(50vh, 390px)" not in guild_scroll.group(1)
        or "overflow-x: auto" not in guild_scroll.group(1)
        or "overflow-y: auto" not in guild_scroll.group(1)):
    print("  ❌ a grade da Guilda não tem rolagem interna horizontal/vertical")
    erros.append("rolagem da grade")
else:
    print("  ✅ a grade tem rolagem interna horizontal e vertical")
req_tile = re.search(r"\.guild-no\.has-extra-req\s*\{([^}]*)\}", CSS)
req_badge = re.search(r"\.guild-no-extra-req\s*\{([^}]*)\}", CSS)
if (not req_tile or "height: 108px" not in req_tile.group(1)
        or not req_badge or "overflow-wrap: anywhere" not in req_badge.group(1)):
    print("  ❌ o marcador de requisito externo não tem espaço/ajuste responsivo")
    erros.append("marcador de requisito externo")
else:
    print("  ✅ o marcador de requisito externo cabe no nó e quebra o nome longo")
GAME = open(os.path.join(RAIZ, "game.js"), encoding="utf-8").read()
if ("grade.scrollTop = rolagem[2]" not in GAME
        or "novaArvore.scrollTop = rolagemArvore[1]" not in GAME):
    print("  ❌ a rolagem vertical da grade não é preservada ao atualizar a interface")
    erros.append("preservação da rolagem vertical")
else:
    print("  ✅ a Guilda e o Menu H preservam a rolagem vertical da grade")
sys.exit(1 if erros else 0)
