// Livro da Campanha no editor. Roda da raiz: node tools/test_editor_livro_cliente.js
"use strict";
const path = require("path");
const fs = require("fs");
const raiz = path.join(__dirname, "..");

let PASS = 0, FAIL = 0;
const check = (nome, cond) => { if (cond) { PASS++; console.log("  ✅ " + nome); }
                                else { FAIL++; console.log("  ❌ " + nome); } };

const chamadas = [];
let resposta = false, ultimaDefn = null;
global.window = {
  t: k => k,
  confirm: () => resposta,
  alert: m => chamadas.push(["alert", m]),
  setTab: tab => chamadas.push(["setTab", tab]),
  EDITOR: { loadJSON: d => { ultimaDefn = d; chamadas.push(["loadJSON", d.id]); } },
  EDITOR_DUNGEONS: [{ file: "a.json", defn: { id: "a" } }],
  EDITOR_WORLD: { selecionar: id => chamadas.push(["selecionar", id]) },
  EDITOR_CITY: { abrirCena: (c, s) => chamadas.push(["abrirCena", c, s]) },
};
global.t = global.window.t;
const L = require("./editor_book_logic.js");
window.EDITOR_BOOK_LOGIC = L;
require("./editor_book.js");
const B = window.EDITOR_BOOK;

console.log("\n[1] camadas do mapa");
const setas = [{ de: "p", para: "a" }, { de: "p", para: "b" }, { de: "a", para: "g" }, { de: "b", para: "g" }];
const c = L.camadas(["p", "a", "b", "g"], setas);
check("profundidade", c.p.camada === 0 && c.a.camada === 1 && c.b.camada === 1 && c.g.camada === 2);
check("ordem dentro da camada", c.a.ordem !== c.b.ordem);
check("ciclo não trava", !!L.camadas(["x", "y"], [{ de: "x", para: "y" }, { de: "y", para: "x" }]).y);

console.log("\n[2] organizar campanha");
check("sugere pelo prefixo",
  JSON.stringify(L.sugerirDestinos([{ id: "elara_a" }, { id: "sombras_x" }], "elara_")) === '["elara_a"]');
const g = L.montarGrupo({ id: "e", nome: "E", secoes: ["A", "B"],
  marcados: { x: { secao: 1, final: true }, y: { secao: 0, opcional: true }, z: { secao: 0 } },
  ordem: ["x", "y", "z"] });
check("seções na ordem", g.secoes[0].titulo === "A" && g.secoes[0].destinos.join() === "y,z"
  && g.secoes[1].destinos.join() === "x");
check("finais e opcionais", g.finais.join() === "x" && g.opcionais.join() === "y");
check("id novo a partir do nome, sem repetir",
  L.idDaCampanha("O Resgate de Elara!", []) === "o_resgate_de_elara"
  && L.idDaCampanha("Elara", ["elara"]) === "elara_2");

console.log("\n[3] nome com HTML aparece como texto");
const html = B.htmlCapitulo({ id: "c", nome: "<img onerror=x>", chega: [], libera: [], versoes: [{
  destino: "c", requisito: { fato: "<b>" }, fim_rota: [], etapas: [] }] },
  { capitulos: [] }, 0, { outro_rota: "", etapas: [{ file: "a.json", nome: "\"<script>", outro: "",
    intro: { slides: [{ image: "assets/story/a b.png", text: "<i>", requisito: { item_id: "x" } }] } }] });
const minusculo = html.toLowerCase();
const injetadas = ["<img onerror", "<script", "<b>", "<i>"].filter(tag => minusculo.includes(tag));
check("sem tag injetada", injetadas.length === 0);
check("miniatura pede a versão reduzida", html.includes("../assets/story/a%20b.png?w=192"));

console.log("\n[4] botões Abrir");
resposta = false; chamadas.length = 0;
B.abrir({ aba: "masmorra", file: "a.json" });
check("recusou: não carrega", !chamadas.some(x => x[0] === "loadJSON"));
resposta = true; chamadas.length = 0;
B.abrir({ aba: "masmorra", file: "a.json" });
check("o editor recebe uma cópia, não o catálogo", ultimaDefn !== window.EDITOR_DUNGEONS[0].defn);
check("aceitou: carrega a definição e troca de aba",
  JSON.stringify(chamadas) === '[["setTab","masmorra"],["loadJSON","a"]]');
chamadas.length = 0;
B.abrir({ aba: "mapa_mundi", destino: "d1" });
check("destino selecionado no mapa-múndi",
  JSON.stringify(chamadas) === '[["selecionar","d1"],["setTab","mapa_mundi"]]');
chamadas.length = 0;
B.abrir({ aba: "cidade", cidade: "vila", cena: "taverna" });
check("cena da cidade", JSON.stringify(chamadas) === '[["abrirCena","vila","taverna"],["setTab","cidade"]]');

console.log("\n[4b] o envio aceita vídeo");
{
  const antes = global.window.STORY_UPLOAD;
  const src = fs.readFileSync(path.join(raiz, "tools", "story_upload.js"), "utf8");
  const listas = ["IMG", "AUD", "VID", "OK_EXT"].map(n => (src.match(new RegExp("const " + n + " = [^\\n]+")) || [""])[0]).join("\n");
  const ok = new Function(listas + "\nreturn OK_EXT;")();
  check("mp4 e webm na lista de envio", ok.includes(".mp4") && ok.includes(".webm"));
  global.window.STORY_UPLOAD = antes;
}

console.log("\n[5] todo alerta do servidor tem texto nos dois idiomas");
global.window.LANG_STRINGS = {};
require(path.join(raiz, "src", "lang", "editor.js"));
const py = fs.readFileSync(path.join(raiz, "campaign_book.py"), "utf8");
const codigos = [...py.matchAll(/alerta\("(?:erro|aviso|info)", "(\w+)"/g)].map(m => m[1]);
check("achou os códigos", new Set(codigos).size >= 9);
for (const cod of new Set(codigos)) {
  const e = window.LANG_STRINGS["ui.editor.livro.alerta." + cod];
  check("alerta " + cod, !!(e && e.pt && e.en));
}

(async () => {
  const copia = v => JSON.parse(JSON.stringify(v));
  const dados = (versao, mais) => Object.assign({
    versao_mundo: versao, versao: "g", grupos_ok: true, destinos: [],
    grupos: [{ id: "camp", nome: "C", secoes: [{ titulo: "", destinos: ["d", "e"] }], finais: [], opcionais: [] }],
    campanhas: [{ id: "camp", nome: "C", setas: [], alertas: [], capitulos: [
      { id: "cap", nome: "Cap", chega: [], libera: [], versoes: [{ destino: "d", requisito: {}, etapas: [] }] }] }],
    historias: {
      d: { outro_rota: "", etapas: [{ file: "a.json", nome: "A", intro: "um", outro: "" }, { file: "b.json", nome: "B", intro: "", outro: "" }] },
      e: { outro_rota: "fim", etapas: [] },
      fora: { outro_rota: "z", etapas: [] },
    } }, mais || {});
  const editar = texto => B.mudar(h => L.editarSlide(h, { destino: "d", bloco: "intro", etapa: 0, i: 0 }, { text: texto }));
  const desenho = () => B.htmlCapitulo(dados("v1").campanhas[0].capitulos[0], dados("v1").campanhas[0], 0, B.estado.rascunho.d);
  const pendentes = () => Object.keys(L.alteracoes(B.estado.base, B.estado.rascunho));
  window.confirm = () => resposta;

  console.log("\n[6] rascunho na tela");
  B.receber(dados("v1"));
  check("sem mudança não há barra", B.htmlBarra() === "");
  editar("novo texto");
  check("o capítulo mostra o rascunho", desenho().includes("novo texto"));
  check("a barra aparece", B.htmlBarra().includes("liv-barra"));
  check("todo bloco tem onde soltar e adicionar", (desenho().match(/data-bloco=/g) || []).length === 5);
  B.desfazer();
  check("desfazer volta", pendentes().length === 0 && B.htmlBarra() === "");

  console.log("\n[7] leitura nova não apaga o rascunho");
  editar("meu");
  B.receber(dados("v1"));
  check("mesma leitura: rascunho fica", pendentes().join() === "d");
  const outro = dados("v2"); outro.historias.e.outro_rota = "mudou fora";
  B.receber(outro);
  check("mudança em outro destino: aceita a versão nova", pendentes().join() === "d" && B.estado.versaoBase === "v2"
    && B.estado.rascunho.e.outro_rota === "mudou fora" && !B.estado.conflitos.length);
  const mesmoDestino = dados("v3"); mesmoDestino.historias.d.outro_rota = "outra aba";
  B.receber(mesmoDestino);
  check("mudança no mesmo destino: conflito, não sobrescreve", B.estado.conflitos.join() === "d" && B.estado.versaoBase === "v2");

  console.log("\n[8] salvar");
  const envios = [];
  let falhar = true;
  window.EDITOR_SAVE = {
    loadCampaignBook: () => Promise.resolve(dados("v1")),
    saveCampaignContent: (alt, versao) => { envios.push([copia(alt), versao]);
      return falhar ? Promise.reject(new Error("recusado")) : Promise.resolve(dados("v9")); },
    restoreCampaignVersion: (id, destinos, versao) => { envios.push([id, destinos, versao]); return Promise.resolve(dados("v10")); },
    loadCampaignVersions: () => Promise.resolve({ versoes: [] }),
  };
  B.estado.rascunho = null; B.receber(dados("v1")); editar("salvar isto");
  await B.salvarRascunho();
  check("só o destino alterado, com a versão lida", Object.keys(envios[0][0]).join() === "d" && envios[0][1] === "v1");
  check("recusa conserva o rascunho", pendentes().join() === "d" && !!B.estado.erro);
  falhar = false;
  await B.salvarRascunho();
  check("sucesso limpa a barra", B.htmlBarra() === "" && B.estado.versaoBase === "v9");

  console.log("\n[9] restaurar versão");
  envios.length = 0; resposta = false;
  await B.restaurar("20261229-120000__livro");
  check("recusar não envia", envios.length === 0);
  resposta = true;
  await B.restaurar("20261229-120000__livro");
  check("só os destinos da campanha", envios.length === 1 && envios[0][1].join() === "d,e" && envios[0][2] === "v9");

  console.log("\n[9b] erro ao restaurar e Mapa do Mundo");
  window.EDITOR_SAVE.restoreCampaignVersion = () => Promise.reject(new Error("sumiu"));
  await B.restaurar("20261229-120000__livro");
  check("o erro aparece", !!B.estado.erro);
  let avisou = 0;
  window.EDITOR_WORLD.desatualizar = () => { avisou++; };
  editar("outra vez");
  await B.salvarRascunho();
  check("salvar no Livro avisa o Mapa do Mundo", avisou === 1);

  console.log("\n[11] biblioteca");
  const midia = [
    { caminho: "assets/story/nova.png", tipo: "imagem", usada: false },
    { caminho: "assets/story/cidade.png", tipo: "imagem", usada: true },
    { caminho: "assets/story/velha.png", tipo: "imagem", usada: false, antiga: true },
    { caminho: "assets/story/\"<x>#.mp4", tipo: "video", usada: false }];
  B.estado.rascunho = null; B.receber(dados("v1"));
  B.estado.bib.midia = midia; B.estado.bib.aberta = true;
  const nomes = () => B.listaBiblioteca().map(m => m.caminho.split("/")[2]);
  B.estado.bib.semUso = true;
  check("sem uso: nem o jogo salvo nem o rascunho", nomes().join() === 'nova.png,velha.png,"<x>#.mp4');
  check("o que uma versão antiga usa vem avisado", B.htmlBiblioteca().includes("ui.editor.livro.bib.antiga"));
  const b0 = { destino: "d", bloco: "intro", etapa: 0 };
  const primeiro = () => L.slidesDe(B.estado.rascunho.d.etapas[0].intro);
  B.soltarMidia(b0, 0, true, midia[0]);
  check("sobre um slide de texto: ganha a imagem e mantém o texto", primeiro()[0].image === midia[0].caminho && primeiro()[0].text === "um");
  check("o rascunho conta como uso", !nomes().includes("nova.png"));
  B.estado.bib.semUso = false; B.estado.bib.busca = "CID";
  check("busca pelo nome", nomes().join() === "cidade.png");
  B.estado.bib.busca = "";
  check("nome com HTML não vira tag", !B.htmlBiblioteca().includes("<x>"));
  B.soltarMidia(b0, 1, false, midia[3]);
  check("entre slides cria um; vídeo vira video", primeiro().length === 2 && primeiro()[1].video === midia[3].caminho && !primeiro()[1].image);
  B.soltarMidia(b0, 1, true, midia[1]);
  check("imagem sobre um vídeo tira o vídeo", primeiro()[1].image === midia[1].caminho && !primeiro()[1].video);
  B.mudar(h => L.editarSlide(h, Object.assign({ i: 1 }, b0), { cinematica: "gilo_morte", image: "" }));
  B.soltarMidia(b0, 1, true, midia[0]);
  check("sobre uma cinemática insere ao lado, sem apagá-la", primeiro().length === 3 && primeiro()[1].cinematica === "gilo_morte"
    && primeiro()[2].image === midia[0].caminho);
  B.mudar(h => { const r = copia(h); r.d.etapas[0].outro = { slides: Array.from({ length: 20 }, (_, i) => ({ text: "s" + i })) }; return r; });
  B.soltarMidia({ destino: "d", bloco: "outro", etapa: 0 }, 20, false, midia[0]);
  check("bloco cheio avisa", !!B.estado.erro);

  console.log("\n[12] envio pela biblioteca");
  let enviados = 0;
  window.STORY_UPLOAD = { upload: f => { enviados++; return Promise.resolve(f.name); } };
  window.EDITOR_SAVE.listStoryMedia = () => Promise.resolve({ midia });
  global.fetch = () => Promise.resolve({ ok: true });
  resposta = false;
  await B.enviar({ name: "cidade.png" });
  check("nome repetido sem confirmação não envia", enviados === 0);
  resposta = true;
  await B.enviar({ name: "cidade.png" });
  check("confirmado, envia", enviados === 1);
  global.fetch = () => Promise.reject(new Error("file://"));
  resposta = false;
  await B.enviar({ name: "cidade.png" });
  check("sem conseguir conferir, pergunta antes", enviados === 1);
  delete global.fetch;

  console.log("\n[13] releitura");
  let listou = 0;
  window.EDITOR_SAVE.listStoryMedia = () => { listou++; return Promise.resolve({ midia }); };
  window.EDITOR_SAVE.loadCampaignBook = () => Promise.resolve(dados("v1"));
  B.render();
  await new Promise(r => setTimeout(r, 10));
  check("Atualizar e voltar à aba releem o uso", listou === 1);

  console.log("\n[10] onde o slide cai ao soltar");
  const p = (etapa, i) => ({ destino: "d", bloco: "intro", etapa, i });
  check("para a frente no mesmo bloco desconta o que saiu", B.posicaoFinal(p(0, 0), p(0, 3)) === 2);
  check("para trás fica", B.posicaoFinal(p(0, 3), p(0, 1)) === 1);
  check("outro bloco fica", B.posicaoFinal(p(0, 0), p(1, 2)) === 2);

  console.log("\n[11] tesouro por etapa");
  const capT = { id: "c", nome: "C", chega: [], libera: [], versoes: [{ destino: "c", requisito: {}, fim_rota: [], etapas: [] }] };
  const htmlT = B.htmlCapitulo(capT, { capitulos: [] }, 0, { outro_rota: "", etapas: [
    { file: "a.json", nome: "A", intro: "", outro: "" },
    { file: "b.json", nome: "B", intro: "", outro: "", premio: { fixos: [], achados: 1, moedas: 0 } }] });
  check("um botão de tesouro por etapa", (htmlT.match(/data-tesouro=/g) || []).length === 2);
  check("marca a etapa que já tem definição", (htmlT.match(/liv-tesouro definido/g) || []).length === 1);

  console.log("\n[14] referência das cenas");
  const comCenas = () => {
    const d = dados("v1");
    d.herois = { mage: "Pedro" };
    d.grupos[0].nomes = { "elara_morta": "<b>morta</b>", "!elara_morta": "Elara viva" };
    Object.assign(d.campanhas[0], { nomes: d.grupos[0].nomes, fatos: {
      elara_ajudou: [{ tipo: "conversa", onde: "Graciero <x>", texto: "oi", abrir: { aba: "cidade", cidade: "g" }, exige: ["elara_poupado"], proibe: ["elara_maltratado"] }],
      elara_poupado: [] } });
    d.campanhas[0].capitulos[0].versoes[0].requisito = { fato: "elara_pediu" };
    d.campanhas[0].capitulos.push({ id: "z", nome: "Z", chega: [], libera: [], versoes: [{ destino: "elara_z", requisito: {}, etapas: [] }] });
    d.historias.d = { etapas: [{ file: "a.json", nome: "A",
        intro: { slides: [{ text: "a" }, { text: "viu", requisito: { fato: "elara_viu" } }, { text: "nao viu", requisito: { sem_fato: "elara_viu" } }] },
        outro: { slides: [{ text: "mago", requisito: { heroi_no_grupo: "mage" } }, { text: "viva", requisito: { sem_fato: "elara_morta" } }, { text: "fim" }] } }],
      outro_rota: "" };
    return d;
  };
  B.estado.rascunho = null; B.receber(comCenas());
  const camp = () => B.estado.dados.campanhas[0];
  const tela = B.htmlCapitulo(camp().capitulos[0], camp(), 0, B.estado.rascunho.d);
  const rotulos = [...tela.matchAll(/class="liv-rotulo">([^<]*)</g)].map(m => m[1]);
  check("numeração atravessa abertura e encerramento", rotulos.join() === "1,2a,2b,+,+,3");
  check("o ? saiu", !tela.includes("liv-selo") && !tela.includes(">?<"));
  check("etiquetas: nome sugerido, herói e forma negativa própria",
    tela.includes(">viu</button>") && tela.includes("ui.editor.livro.etq.heroi") && tela.includes(">Elara viva</button>"));
  check("o capítulo mostra o que o abre", tela.includes('data-porque="elara_pediu"'));
  const porque = B.htmlPorque("elara_ajudou", true);
  check("cadeia: o exigido vem antes", porque.indexOf("elara_poupado") >= 0 && porque.indexOf("elara_poupado") < porque.lastIndexOf("elara_ajudou"));
  check("origem com botão de abrir", porque.includes("data-abrir="));
  check("marcador sem origem avisa", porque.includes("ui.editor.livro.porque.sem_origem"));
  check("nome e texto com HTML saem escapados", !porque.includes("<x>") && !B.htmlPorque("elara_morta", true).includes("<b>morta"));

  const longa = {};
  for (let n = 1; n <= 6; n++) longa["elara_p" + n] = [{ tipo: "conversa", onde: "o", texto: "t", exige: n > 1 ? ["elara_p" + (n - 1)] : [], proibe: ["elara_p" + n] }];
  camp().fatos = longa;
  const grande = B.htmlPorque("elara_p6", true);
  const antes = grande.slice(grande.indexOf("<details"), grande.indexOf("</details>"));
  check("cadeia longa: só os três últimos à mostra", antes.includes("elara_p3") && !antes.includes("elara_p4")
    && grande.indexOf("elara_p4") > grande.indexOf("</details>") && grande.includes('start="4"'));
  check("uso único não vira 'não pode ter' de si mesmo", !grande.includes("ui.editor.livro.porque.proibe"));
  camp().fatos = { elara_p1: longa.elara_p1 };
  check("cadeia curta não recolhe nada", !B.htmlPorque("elara_p1", true).includes("<details"));

  editar("pendente");
  const gravados = [];
  window.EDITOR_SAVE.saveCampaignGroups = grupos => { gravados.push(copia(grupos));
    const d = comCenas(); d.grupos = grupos; return Promise.resolve(d); };
  await B.salvarNomes("elara_viu", "viu o Gilo", "");
  check("grava o nome sem apagar os outros", gravados[0][0].nomes.elara_viu === "viu o Gilo" && gravados[0][0].nomes["!elara_morta"] === "Elara viva");
  check("renomear não apaga o rascunho", pendentes().join() === "d");
  await B.salvarNomes("elara_morta", "", "");
  check("nome vazio apaga a entrada", !("elara_morta" in gravados[1][0].nomes) && !("!elara_morta" in gravados[1][0].nomes));
  B.estado.rascunho = null; B.receber(comCenas());
  B.estado.form = B.novoForm(B.estado.dados.grupos[0]);
  B.estado.dados.grupos[0].nomes = { elara_y: "de outra aba" };     // releitura depois de um conflito
  await B.salvarForm();
  check("organizar leva os nomes atuais, não os de quando o formulário abriu", gravados[2][0].nomes.elara_y === "de outra aba");

  B.estado.rascunho = null; B.receber(comCenas());
  const gravaBem = window.EDITOR_SAVE.saveCampaignGroups;
  window.EDITOR_SAVE.saveCampaignGroups = () => Promise.reject(new Error("conflito"));
  window.EDITOR_SAVE.loadCampaignBook = () => Promise.resolve(comCenas());
  await B.salvarNomes("elara_ajudou", "digitado", "");
  const reaberta = B.htmlPorque("elara_ajudou", true, { positivo: "digitado", negativo: "" });
  check("conflito: a janela volta com o que foi digitado e o erro", reaberta.includes('value="digitado"') && reaberta.includes("ui.editor.livro.erro"));
  window.EDITOR_SAVE.saveCampaignGroups = gravaBem;
  await B.salvarNomes("elara_ajudou", "digitado", "");
  check("salvou: o erro antigo some", !B.estado.erro);

  camp().fatos = { elara_ajudou: [{ tipo: "conversa", onde: "o", texto: "t", exige: [], proibe: [], antes: [],
    requisito: { aventura_id: "d1", heroi_no_grupo: "mage" } }] };
  const semValores = global.t;
  global.t = (k, p) => k + JSON.stringify(p || {});        // para ver o que entra na frase
  const pede = B.htmlPorque("elara_ajudou", true);
  check("a origem mostra o que não é marcador", pede.includes("ui.editor.livro.etq.destino") && pede.includes("ui.editor.livro.etq.heroi"));

  camp().setas = [{ de: "cap", para: "z", rotulo: "", bloqueios: [], eventos: [{ tipo: "conversa", onde: "o", texto: "t", fato: "elara_morta" }] }];
  B.estado.seta = 0;
  camp().nomes = { elara_morta: "morta de verdade" };
  check("o mapa usa o nome do autor", B.htmlMapa(camp()).includes("morta de verdade"));
  global.t = semValores;

  console.log("\n[15] vídeo na janela do slide");
  const inputs = [];
  let janelaHtml = "", botoes = {};
  global.document = {
    createElement: tag => {
      if (tag === "input") { const i = { files: [], click() {} }; inputs.push(i); return i; }
      botoes = {};
      return { set innerHTML(v) { janelaHtml = v; },
        querySelector: id => janelaHtml.includes(`id="${id.slice(1)}"`) ? (botoes[id] = botoes[id] || {}) : null };
    },
    querySelector: () => null, querySelectorAll: () => [], body: { appendChild() {} },
  };
  global.fetch = () => Promise.resolve({ ok: false });
  window.STORY_UPLOAD = { upload: f => Promise.resolve(f.name) };
  B.estado.rascunho = null; B.receber(dados("v1"));
  const no = { destino: "d", bloco: "intro", etapa: 0, i: 0 };
  const slide = () => L.slidesDe(B.estado.rascunho.d.etapas[0].intro)[0];
  B.abrirSlide(no);
  check("há botão de vídeo e nada para tirar", !!botoes["#liv-s-video"] && !botoes["#liv-s-semvideo"]);
  botoes["#liv-s-video"].onclick();
  const inp = inputs[inputs.length - 1];
  check("o seletor só aceita mp4 e webm", inp.accept === "video/mp4,video/webm");
  inp.files = [{ name: "bardo.mp4" }];
  await inp.onchange();
  check("o vídeo entra no slide e o texto fica", slide().video === "assets/story/bardo.mp4" && slide().text === "um");
  check("a janela mostra o vídeo", janelaHtml.includes("<video") && !!botoes["#liv-s-semvideo"]);
  botoes["#liv-s-semvideo"].onclick();
  check("tirar o vídeo", !slide().video && !janelaHtml.includes("<video"));
  B.mudar(h => L.editarSlide(h, no, { cinematica: "gilo_morte" }));
  B.abrirSlide(no);
  check("cinemática não oferece vídeo", !botoes["#liv-s-video"]);
  console.log("\n[16] quando a cena aparece");
  B.estado.rascunho = null;
  const comMarcas = dados("v1");
  Object.assign(comMarcas.campanhas[0], { nomes: { d_ajudou: "O bardo ajudou" }, fatos: { d_ajudou: [], d_traiu: [] } });
  B.receber(comMarcas);
  const escolhe = (modo, oque) => {
    botoes["#liv-s-cond"].value = modo; botoes["#liv-s-oque"].value = oque;
    botoes["#liv-s-cond"].onchange();
  };
  B.abrirSlide(no);
  check("a lista mostra os marcadores pelo nome", janelaHtml.includes('value="f:d_ajudou"') && janelaHtml.includes(">O bardo ajudou</option>"));
  escolhe("tem", "f:d_ajudou");
  check("só se: grava o marcador", slide().requisito.fato === "d_ajudou" && !slide().negar);
  check("a frase e o porquê acompanham", botoes["#liv-s-frase"].textContent.includes("ui.editor.livro.slide.aparece_so")
    && botoes["#liv-s-porque"].hidden === false);
  escolhe("nao", "f:d_ajudou");
  check("só se NÃO: grava sem_fato", slide().requisito.sem_fato === "d_ajudou" && !slide().requisito.fato && !slide().negar);
  escolhe("tem", "");
  check("sem escolher o quê, não cria condição e avisa", !slide().requisito && botoes["#liv-s-falta"].hidden === false);
  escolhe("", "f:d_ajudou");
  check("sempre tira a condição", !slide().requisito);
  botoes["#liv-s-item"].value = "anel";
  escolhe("nao", "__item");
  check("item continua funcionando", slide().requisito.item_id === "anel" && slide().negar === true);
  B.abrirSlide(no);
  check("reabrir mostra o que está gravado", /value="nao" selected/.test(janelaHtml) && /value="__item" selected/.test(janelaHtml));
  B.mudar(h => L.editarSlide(h, no, { requisito: { fato: "d_sumido" }, negar: false }));
  B.abrirSlide(no);
  check("marcador fora da lista não se perde", /value="f:d_sumido" selected/.test(janelaHtml));
  B.mudar(h => L.editarSlide(h, no, { requisito: { fato: "d_ajudou", heroi_no_grupo: "mage" } }));
  B.abrirSlide(no);
  check("condição composta é conservada", !botoes["#liv-s-cond"] && janelaHtml.includes("ui.editor.livro.slide.cond_outra"));

  console.log("\n[17] vídeo no botão de imagem");
  B.mudar(h => L.editarSlide(h, no, { requisito: null }));
  const envia = async (botao, nome) => {
    B.abrirSlide(no); botoes[botao].onclick();
    const i = inputs[inputs.length - 1]; i.files = [{ name: nome }]; await i.onchange();
  };
  await envia("#liv-s-img", "cena.MP4");
  check("mp4 escolhido como imagem vira vídeo", slide().video === "assets/story/cena.MP4" && slide().image !== "assets/story/cena.MP4");
  await envia("#liv-s-video", "quadro.png");
  check("imagem escolhida como vídeo vira imagem", slide().image === "assets/story/quadro.png");
  delete global.document; delete global.fetch;

  console.log("\n[18] assistir com \"E se…?\"");
  const pedidos = [], quadros = [], ouvintes = [];
  let caixas = [], cineBotoes = {};
  global.document = {
    createElement: tag => {
      const el = { querySelector: id => (botoes[id] = botoes[id] || {}), querySelectorAll: sel => sel === "[data-pergunta]" ? caixas : [],
        remove() { el.removido = true; } };
      Object.defineProperty(el, "innerHTML", { set(v) {
        if (el.className === "liv-cine") { quadros.push(el); el.html = v; el.querySelector = id => id === "iframe" ? (el.quadro = el.quadro || { contentWindow: { postMessage: m => el.enviado = m } }) : (cineBotoes[id] = cineBotoes[id] || {}); return; }
        janelaHtml = v; botoes = {};
        caixas = [...v.matchAll(/data-pergunta="([^"]*)"( checked)?/g)].map(m => ({ dataset: { pergunta: m[1].replace(/&quot;/g, '"') }, checked: !!m[2] }));
      } });
      return el;
    },
    querySelector: () => null, querySelectorAll: () => [], body: { appendChild() {} },
  };
  window.addEventListener = (tipo, fn) => { if (tipo === "message") ouvintes.push(fn); };
  window.removeEventListener = (tipo, fn) => { const i = ouvintes.indexOf(fn); if (i >= 0) ouvintes.splice(i, 1); };
  window.EDITOR_CLIENTE = { url: q => "../index.html" + q };
  window.EDITOR_SAVE.previewStory = (blocos, cen) => { pedidos.push([copia(blocos), copia(cen)]);
    const morta = cen.fatos.includes("d_morta");
    return Promise.resolve({ mantidos: [true, morta], beat: { key: "previa:" + pedidos.length, slides: [{ text: "sempre" }].concat(morta ? [{ text: "luto" }] : []) } }); };
  const comFim = dados("v1");
  comFim.historias.d.etapas = [{ file: "a.json", nome: "A", intro: "", outro: { slides: [{ text: "sempre" }] } }];
  comFim.historias.d.outro_rota = { slides: [{ text: "luto", requisito: { fato: "d_morta" } }] };
  comFim.campanhas[0].capitulos[0].versoes = [{ destino: "d", requisito: {}, etapas: [{ file: "a.json" }] }];
  B.estado.rascunho = null; B.receber(comFim);
  check("cada bloco tem o botão de assistir", B.htmlCapitulo(comFim.campanhas[0].capitulos[0], comFim.campanhas[0], 0, B.estado.rascunho.d).split("data-assistir=").length === 4);
  await B.assistir({ destino: "d", bloco: "rota", etapa: 0 });
  check("toca o encerramento da última etapa com o fim da rota", pedidos[0][0].length === 2 && pedidos[0][1].fatos.length === 0);
  check("pergunta o que muda a cena", caixas.length === 1 && caixas[0].dataset.pergunta === 'fato:"d_morta"');
  check("lista o que aparece e o que fica de fora", janelaHtml.includes("ui.editor.livro.ese.aparece") && janelaHtml.includes("ui.editor.livro.ese.fora"));
  caixas[0].checked = true; await caixas[0].onchange();
  check("marcar refaz a conta", pedidos.length === 2 && pedidos[1][1].fatos.join() === "d_morta" && caixas[0].checked);
  botoes["#liv-ese-tocar"].onclick();
  const cine = quadros[0];
  check("abre o cliente do jogo em modo prévia", cine.html.includes("index.html?preview=1"));
  ouvintes.slice().forEach(f => f({ source: {}, data: { type: "preview_ready" } }));
  check("ignora aviso de outra moldura", !cine.enviado);
  ouvintes.slice().forEach(f => f({ source: cine.quadro.contentWindow, data: { type: "preview_ready" } }));
  check("manda a cena ao jogo", cine.enviado.type === "preview_story" && cine.enviado.beat.slides.length === 2 && cine.enviado.inicio === 0);
  ouvintes.slice().forEach(f => f({ source: cine.quadro.contentWindow, data: { type: "preview_story_fim" } }));
  check("o fim fecha o reprodutor e solta o ouvinte", cine.removido && ouvintes.length === 0);
  botoes["#liv-ese-tocar"].onclick(); botoes["#liv-ese-tocar"].onclick();
  check("Enter no botão não abre um segundo reprodutor", quadros.length === 2);
  let barrou = 0;
  const tecla = (key, mais) => B.tecla(Object.assign({ key, target: { tagName: "BUTTON" }, preventDefault() { barrou++; } }, mais));
  tecla("z", { ctrlKey: true });
  check("Ctrl+Z não mexe atrás do reprodutor", !!B.estado.ese && !quadros[1].removido);
  tecla("Escape");
  check("Esc fecha só o reprodutor e guarda as respostas", quadros[1].removido && !!B.estado.ese && B.estado.ese.marcadas.has('fato:"d_morta"') && barrou > 0);
  const bom = window.EDITOR_SAVE.previewStory;
  let falha;
  window.EDITOR_SAVE.previewStory = () => new Promise((_, rej) => { falha = rej; });
  const velho = caixas[0].onchange();
  window.EDITOR_SAVE.previewStory = bom;
  await caixas[0].onchange();
  falha(new Error("velho")); await velho;
  check("erro antigo não fecha a janela nova", !!B.estado.ese && !B.estado.erro);
  let responde;
  window.EDITOR_SAVE.previewStory = () => new Promise(ok => { responde = ok; });
  const atrasado = B.assistir({ destino: "d", bloco: "rota", etapa: 0 });
  B.abrirSlide({ destino: "d", bloco: "intro", etapa: 0, i: 0 });
  B.abrirSlide({ destino: "d", bloco: "rota", etapa: 0, i: 0 });
  const doSlide = janelaHtml;
  responde({ mantidos: [true, true], beat: null }); await atrasado;
  check("resposta atrasada não passa por cima de outra janela", janelaHtml === doSlide && !B.estado.ese);
  window.EDITOR_SAVE.previewStory = bom;
  const rota = dados("v1");
  rota.historias.d.etapas = [{ file: "a.json", nome: "A", intro: "", outro: "" }];
  rota.historias.d.outro_rota = { slides: [{ text: "fim", requisito: { aventura_id: "d" } }] };
  B.estado.rascunho = null; B.receber(rota);
  await B.assistir({ destino: "d", bloco: "rota", etapa: 0 });
  check("no fim da rota a própria rota já conta como concluída", pedidos[pedidos.length - 1][1].destinos.join() === "d");
  delete global.document;

  console.log(`\n  ${PASS} passaram, ${FAIL} falharam`);
  process.exit(FAIL ? 1 : 0);
})();
