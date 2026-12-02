# Chão de Palha Implementation Plan

> **For agentic workers:** execute tasks in order and preserve unrelated working-tree changes.

**Goal:** Add a passable dry-straw floor decoration that burns for two rounds, spreads to adjacent patches one round later, deals 1d4 fire damage, and leaves the existing temporary ash effect.

**Architecture:** Add an independent decoration type and fire-reaction state alongside (not by changing) the existing haystack rules. Use delayed propagation metadata on the straw fire zone, retain the shared flame/damage/ash visuals, and give the decoration its own 2D/3D art.

**Tech Stack:** Python game server and terrain reaction mixin, JavaScript dungeon editor/catalog, Blender GLB and PNG assets, existing client decoration/elemental rendering.

**Spec:** `docs/superpowers/specs/2026-11-30-chao-de-palha-design.md`

## Global Constraints
- Footprint is 1×1 and passable (`pisavel=true`); height is zero, visual occlusion is `livre`, and it grants no low cover.
- Ignition applies 1d4 fire damage; each focus burns for two rounds including its ignition round.
- Only orthogonally adjacent intact straw catches, one round after the adjacent burning focus begins; waves can continue, with a 24-decoration cap per wave.
- Burned decoration is removed and the server announces the existing temporary `fuligem` effect.
- Preserve all Monte de feno and Carroça com feno behavior and art.

## Review Focus
- An unlit Chão de Palha is walkable and absent from both low-cover and vision-blocking indexes.
- Burning one tile schedules its adjacent straw for the next round without burning it immediately; a later wave propagates again.
- Ignition and spread apply fire damage once on ignition; ongoing flames retain existing entry/start-of-turn damage handling.
- Expiration removes only the straw burned by that wave and emits fuligem for its exact tiles.
- Existing haystack and hay-cart zones keep their current duration, propagation, damage, and cleanup.

---

### Task 1: Register the floor decoration and its independent reaction

**Files:**
- Modify: `terrain_reactions.py`
- Modify: `server.py`
- Modify: `src/lang/narracao.js`

**Interfaces:** consume `REACOES`, `_rx_regiao`, `_rx_fogo_piche`, `_rx_anunciar`, and existing `chamas_piche` zone handling; produce a new `chao_palha` state lookup, an ignition handler, a delayed-wave handler, and an expiration handler.

- [x] Add `RX_DURACAO_PALHA = 2`, damage `1d4`, and a wave cap of 24 without changing hay constants.
- [x] Register a fire reaction for intact `chao_palha`; use four-neighbor adjacency, set the burning state, create a shared fire zone for each wave, broadcast the existing ignition animation, and apply 1d4 on ignition.
- [x] At the next round, ignite only intact orthogonal neighbors of that wave; mark their decoration IDs in the new zone, and let each new wave schedule its own next-round propagation.
- [x] Expire each wave independently, remove only its burnt decorations, rebuild the decoration index, and announce the existing `fuligem` effect over that wave's tiles.
- [x] Add Portuguese narration for ignition/consumption only if reusing existing hay narration would misname straw; keep all existing hay narration and handlers intact.
- [x] Review round processing order to ensure a wave scheduled for round N+1 cannot propagate or expire in round N.

### Task 2: Create and register the 2D/3D art

**Files:**
- Create: `tools/create_chao_palha_glb.py`
- Create: `assets/objetos/chao_palha.blend`
- Create: `assets/objetos/chao_palha.glb`
- Create: `assets/objetos/chao_palha.png`

- [x] Build a low, irregular mat of dry straw lying directly on the floor, sized for a 1×1 map tile; keep its top well below the height of a creature miniature.
- [x] Render a transparent PNG fallback/catalog icon in the game's established decoration style and export a lightweight GLB for 3D maps.
- [x] Register `chao_palha` in `DECOR_MODEL3D` and `DECOR_TYPES` with `size=[1,1]`, `alto=false`, `pisavel=true`, no special cover, PNG and GLB paths.

### Task 3: Expose the decoration in the dungeon editor and document it

**Files:**
- Modify: `tools/editor.js`
- Regenerate/update: `tools/editor_catalog.js`
- Modify: `src/lang/catalogo.js`
- Modify: `CLAUDE.md`

- [x] Add the catalog entry with localized name `Chão de Palha`, icon `🟨` or `🌾`, 1×1 footprint, and `pisavel=true`.
- [x] Regenerate the editor catalog through the established export workflow while preserving unrelated local edits in that generated file.
- [x] Add the Portuguese decoration name to the catalog localization.
- [x] Record reaction timing, wave behavior, 24-piece cap, shared visuals, and the new asset source in `CLAUDE.md`.

## Verification limits
Do not add or run tests in this change unless explicitly requested. Review the implementation diff and generated asset/catalog metadata for the constraints above; if a live session is available, report separately whether gameplay behavior was observed there.
