# Marcas de pista (etapa 1) — plano

**Spec:** `docs/superpowers/specs/2026-12-17-marcas-de-pista-design.md`

1. Servidor: `_clean_scene_conversations` preserva `pista` (`sempre`|`nunca`); `_fatos_que_abrem()`;
   `_cenas_payload` marca `tem_pista` em conversa e personagem; `locations` leva `tem_pista` por cidade.
   Teste: `python -X utf8 tools/test_marcas_de_pista.py`.
2. Cliente: ❗ no ponto da cidade, no personagem, no botão da conversa e no mapa-múndi.
   Teste: `node tools/test_marcas_de_pista_cliente.js`.
3. Editor: seletor "Marca de pista" em `tools/editor_city.js`; textos em `src/lang/interface.js`; CLAUDE.md.
4. Conferir no navegador (porta 8793).
