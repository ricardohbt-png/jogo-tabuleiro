"""Árvore da Guilda × catálogo real: toda especialização tem lugar.
Roda da raiz: python -X utf8 tools/test_arvore_habilidades.py"""
import contextlib, io, json, os, subprocess, sys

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
      if (!(r in postos)) erros.push(`${nome}: ${id} exige ${r}, fora da árvore`);
}
const mt = A.montarTecnicas(cat), por = A.indice(cat);
const naColuna = new Set(mt.colunas.flatMap(c => c.nos.map(n => n.id)));
for (const i of cat.filter(x => !x.classe && x.categoria === 'tecnica')) {
  for (const r of A.requisitos(i)) {
    if (!naColuna.has(i.id)) erros.push(`técnicas: ${i.id} tem requisito e está fora das colunas`);
    if (!naColuna.has(r)) erros.push(`técnicas: ${i.id} exige ${r}, fora das colunas`);
  }
}
for (const [id, reqs] of Object.entries({
  tecnica_investida: ['tecnica_pressa'], tecnica_contra_ataque: ['tecnica_defesa_impecavel'],
  tecnica_oportunidade: ['tecnica_ataque_coordenado'], tecnica_ultimo_esforco: ['tecnica_instinto_sobrevivencia'],
  tecnica_espirito_indomavel: ['tecnica_resistencia_absoluta'],
  tecnica_golpe_decisivo: ['tecnica_mira_perfeita', 'brutalidade', 'tecnica_pressao_constante'] }))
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
sys.exit(1 if erros else 0)
