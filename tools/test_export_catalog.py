"""Teste do gerador de catálogo do editor (Fase 2).
Roda da raiz: python tools/test_export_catalog.py"""
import sys, os, json, re
try:
    sys.stdout.reconfigure(encoding="utf-8")
except Exception:
    pass
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import server
import tools.export_catalog as ec

PASS = 0; FAIL = 0
def check(name, cond):
    global PASS, FAIL
    if cond: PASS += 1; print(f"  ✅ {name}")
    else:    FAIL += 1; print(f"  ❌ {name}")

def main():
    print("\n[1] build_catalog")
    cat = ec.build_catalog()
    tipos_srv = {m["type"] for m in server.MONSTER_DEFS}
    ids_srv   = set(server._DUNGEON_ITEM_CATALOG)
    check("todo monstro exportado existe no servidor",
          all(m["type"] in tipos_srv for m in cat["monsters"]))
    check("exporta todos os monstros nativos", len(cat["monsters"]) ==
          sum(1 for m in server.MONSTER_DEFS if not m.get("_personalizado")))
    check("monstro tem type/name/emoji",
          all(all(k in m for k in ("type", "name", "emoji")) for m in cat["monsters"]))
    maiores = {m["type"]: m for m in cat["monsters"]
               if m["type"].startswith("elemental_") and m["type"].endswith("_maior")}
    check("exporta os seis Elementais Maiores para o editor",
          {f"elemental_{e}_maior" for e in ("fogo", "gelo", "pedra", "eletrico", "ar", "agua")} <= set(maiores))
    check("exporta escala visual 1.2 das miniaturas maiores",
          all(maiores.get(f"elemental_{e}_maior", {}).get("vscale") == [1.2, 1.2]
              for e in ("fogo", "gelo", "pedra", "eletrico", "ar", "agua")))
    devorador_maior = next((m for m in cat["monsters"]
                            if m["type"] == "devorador_organico_maior"), None)
    check("exporta Devorador Orgânico Maior com miniatura 30% maior",
          bool(devorador_maior)
          and devorador_maior.get("image") == "devoradorOrganico"
          and devorador_maior.get("vscale") == [1.3, 1.3]
          and devorador_maior.get("cr") == 4)
    devorador_metal_maior = next((m for m in cat["monsters"]
                                  if m["type"] == "devorador_metal_maior"), None)
    check("exporta Devorador de Metal Maior com miniatura 30% maior",
          bool(devorador_metal_maior)
          and devorador_metal_maior.get("image") == "devoradordemetal"
          and devorador_metal_maior.get("vscale") == [1.3, 1.3]
          and devorador_metal_maior.get("cr") == 5)
    if server.listar_dungeons():
        sample = server.carregar_dungeon(server.listar_dungeons()[0]["file"])
        placement_ok = True
        for typ in sorted(maiores):
            draft = json.loads(json.dumps(sample))
            if not draft.get("monsters"):
                placement_ok = False
                break
            draft["monsters"][0]["type"] = typ
            if not server.validar_dungeon(draft)[0]:
                placement_ok = False
                break
        check("editor aceita colocar cada Elemental Maior na masmorra", placement_ok)
        devorador_draft = json.loads(json.dumps(sample))
        devorador_placement_ok = False
        if devorador_draft.get("monsters"):
            devorador_draft["monsters"][0]["type"] = "devorador_organico_maior"
            devorador_placement_ok = server.validar_dungeon(devorador_draft)[0]
        check("editor aceita colocar o Devorador Orgânico Maior na masmorra",
              devorador_placement_ok)
        metal_draft = json.loads(json.dumps(sample))
        metal_placement_ok = False
        if metal_draft.get("monsters"):
            metal_draft["monsters"][0]["type"] = "devorador_metal_maior"
            metal_placement_ok = server.validar_dungeon(metal_draft)[0]
        check("editor aceita colocar o Devorador de Metal Maior na masmorra",
              metal_placement_ok)
    check("dragon marcado como boss",
          any(m["type"] == "dragon" and m.get("boss") for m in cat["monsters"]))
    check("todo item exportado existe no servidor",
          all(i["id"] in ids_srv for i in cat["items"]))
    lojas = (server.SHOP_WEAPONS + server.SHOP_ARMORS + server.SHOP_AMMO + server.SHOP_MERCHANT
             + server.SHOP_TAVERN + server.SHOP_TEMPLE)
    # Itens CUSTOM (Editor de Itens) têm disponibilidade por item: quem está com
    # `disponibilidade.baus` desmarcado é vendido na loja mas NÃO entra no loot —
    # por isso a invariante vale só para os nativos.
    custom_ids = {r.get("id") for r in server._read_custom_items() if isinstance(r, dict)}
    portateis_nativos = [i for i in lojas
                         if (i.get("item_slot") or i.get("die") or i.get("kind"))
                         and i["id"] not in custom_ids]
    check("itens portáteis nativos das lojas entram no loot",
          all(i["id"] in ids_srv for i in portateis_nativos))
    # E o custom com `baus` desmarcado fica mesmo de fora do catálogo de loot.
    fora = [r for r in server._read_custom_items()
            if isinstance(r, dict) and not (r.get("disponibilidade") or {}).get("baus")]
    check("custom sem 'baus' não entra no loot",
          all(r.get("id") not in ids_srv for r in fora))
    check("toda armadilha exportada existe no servidor",
          all(t["tipo"] in server.ARMADILHAS for t in cat["traps"]))
    check("fosso_envenenado precisa_veneno=True",
          any(t["tipo"] == "fosso_envenenado" and t["precisa_veneno"] for t in cat["traps"]))
    check("todo veneno exportado existe no servidor",
          all(v["id"] in server.VENENOS for v in cat["venoms"]))
    check("veneno tem name", all(v.get("name") for v in cat["venoms"]))

    print("\n[2] write_catalog_js")
    destino = os.path.join(os.path.dirname(os.path.abspath(__file__)), "editor_catalog.js")
    ec.write_catalog_js(destino)
    with open(destino, encoding="utf-8") as f:
        txt = f.read()
    check("arquivo começa com a atribuição global",
          txt.lstrip().startswith("window.EDITOR_CATALOG"))
    m = re.search(r"window\.EDITOR_CATALOG\s*=\s*(\{.*\});", txt, re.S)
    check("payload é JSON válido", bool(m) and isinstance(json.loads(m.group(1)), dict))

    print("\n[decor] decorações exportadas")
    check("catálogo tem 'decorations'", "decorations" in cat)
    check("todas as decorações", len(cat.get("decorations", [])) == len(server.DECOR_TYPES))
    check("toda decoração tem type/nome/emoji/size/gira/alto/pisavel/loot_capaz/special",
          all(set(("type", "nome", "emoji", "size", "gira", "alto", "pisavel", "loot_capaz", "special")) <= set(d)
              for d in cat.get("decorations", [])))
    check("fonte exportada como fountain",
          any(d["type"] == "fonte" and d["special"] == "fountain" for d in cat.get("decorations", [])))

    test_dungeons_index()

    print(f"\n=== {PASS} passou, {FAIL} falhou ===")
    sys.exit(1 if FAIL else 0)

def test_dungeons_index():
    print("\n[3] índice de masmorras")
    idx = ec.build_dungeons_index()
    check("inclui test_camp_a.json", any(d["file"] == "test_camp_a.json" for d in idx))
    check("itens têm file/id/name/defn",
          all(all(k in d for k in ("file", "id", "name", "defn")) for d in idx))
    check("defn é a masmorra (tem grid/tiles)",
          all("grid" in d["defn"] and "tiles" in d["defn"] for d in idx))
    # só válidas
    for d in idx:
        ok, _ = server.validar_dungeon(d["defn"]);
        if not ok: check("masmorra do índice válida", False); break
    else:
        check("todas do índice são válidas", True)
    destino = os.path.join(os.path.dirname(os.path.abspath(__file__)), "editor_dungeons.js")
    ec.write_dungeons_js(destino)
    with open(destino, encoding="utf-8") as f: txt = f.read()
    check("começa com window.EDITOR_DUNGEONS",
          txt.lstrip().startswith("window.EDITOR_DUNGEONS"))
    m = re.search(r"window\.EDITOR_DUNGEONS\s*=\s*(\[.*\]);", txt, re.S)
    check("payload é JSON válido", bool(m) and isinstance(json.loads(m.group(1)), list))

if __name__ == "__main__":
    main()
