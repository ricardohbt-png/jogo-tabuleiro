# Vórtice das Marés — plano de implementação

> **For Codex:** Implementação aprovada pelo usuário. Executar e validar cada etapa.

**Objetivo:** adicionar Vórtice das Marés ao Elemental de Água inimigo e controlável, reutilizando a mecânica existente de redemoinhos.

**Abordagem:** servidor autoritativo valida o terreno e escolhe até duas casas hostis de água elegíveis. O cliente lista a habilidade no painel do servo como ação sem alvo. Os redemoinhos e sua expiração usam camadas de terreno existentes. A recarga do servo fica no dono para persistir entre invocações.

**Arquivos:** `server.py`, `src/gameState.js`, `tools/test_vortice_mareas.py`, `CLAUDE.md`.

## Etapas

1. Adicionar habilidade à ficha, validador de terreno/alcance/área, aplicação dos redemoinhos, expiração e recargas de inimigo e servo.
2. Expor o poder como ação sem alvo no painel de habilidades do servo.
3. Cobrir elegibilidade, tipo de água, limite de duas casas, duração e recarga em testes.
4. Rodar teste focado, regressão dos elementais, verificação de sintaxe e whitespace.

## Resultado

Implementado. Ver `docs/superpowers/specs/2026-12-23-elemental-agua-vortice-design.md`.
