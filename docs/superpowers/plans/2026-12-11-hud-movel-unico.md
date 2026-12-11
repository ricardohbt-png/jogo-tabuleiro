# HUD móvel único Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Reunir o HUD móvel num único painel recolhível no canto inferior esquerdo.

**Architecture:** CSS posiciona e recolhe os elementos existentes dentro de `#battlefield-left-hud`; o botão já existente continua sendo o único controle de abrir/fechar. A alteração permanece no cliente e nas notas arquiteturais.

**Tech Stack:** CSS, JavaScript e documentação Markdown.

**Spec:** `docs/superpowers/specs/2026-12-11-hud-movel-unico-design.md`

## Global Constraints

- Em dispositivos móveis, o painel começa fechado e o botão fica no canto inferior esquerdo.
- O painel aberto cresce para cima, rola sem ultrapassar a tela e respeita áreas seguras.
- Não duplicar o controle de ocultar nem modificar ações, regras ou estado do servidor.
- Desktop permanece inalterado.

## Review Focus

- Retrato: painel fechado não cobre o tabuleiro; ao abrir, conteúdo rola para cima.
- Paisagem baixa: painel permanece visível e limitado à altura disponível.
- Ajuda e iniciativa somem junto ao painel fechado e voltam ao expandir.
- Bússola central e botões à direita continuam livres.
- Desktop mantém o HUD e controles atuais.

---

### Task 1: Posicionar e recolher o HUD móvel inteiro

**Files:**
- Modify: `game.css`
- Modify: `game.js` (associação de acessibilidade do botão)
- Modify: `CLAUDE.md` (registro da arquitetura móvel)

- [x] Ancorar o HUD na parte inferior esquerda em retrato e paisagem baixa, com `column-reverse` para o painel crescer para cima.
- [x] No estado recolhido, ocultar iniciativa, ajuda e ferramentas; manter somente o botão de alternância.
- [x] No estado expandido, limitar altura e rolar conteúdo internamente.
- [x] Fazer popups de Magias/Habilidades rolarem dentro da viewport, preservando o scroll da lista entre sincronizações.
- [x] Atualizar `aria-controls` para refletir os elementos que o botão abre/recolhe.
- [x] Registrar comportamento em `CLAUDE.md` e revisar o diff.
