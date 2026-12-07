# Salvamento local no navegador Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans when implementing this plan. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Keep account profiles, achievements and savegames in each player's browser while Render coordinates live play without a database.

**Architecture:** Store an AES-GCM encrypted per-account document bundle in IndexedDB; derive a non-exportable key from the player's password and keep neither password nor hash in clear text. Restore missing documents before login; after login, send authoritative snapshots and incremental document changes to that account's active browser. Render uses JSON files only as transient process storage.

**Tech Stack:** Python `aiohttp` WebSocket server; browser ES modules; IndexedDB; native `DecompressionStream` for the existing gzip backup format.

**Spec:** `docs/superpowers/specs/2026-12-07-salvamento-local-no-navegador-design.md`

## Global Constraints

- No PostgreSQL URL, driver, or connection is used by the deployed game.
- No password or unencrypted password hash is stored in IndexedDB.
- A device can restore only its own browser copy; there is no cross-device sync.
- Keep one Render instance for the server's in-memory cache and live multiplayer.
- Preserve the user's local `.json.gz` backup and require its import before relying on browser-only saves.

## Review Focus

- Empty or malformed backup files must leave IndexedDB unchanged.
- A player with a local profile but no in-memory server account must be able to restore, then log in with the entered password.
- A server account already in memory must not be overwritten by an older browser copy.
- Shared savegame updates and deletions must propagate to every authenticated member browser.
- Restarted server must be repopulated from the local browser bundle without Neon access.

---

### Task 1: Browser document store and backup import

**Files:**
- Create: `src/localDocuments.js`
- Modify: `index.html` or the account screen markup in `game.js` to add a private local backup file picker and status.

**Interfaces:**
- Produces `unlock(username, password)`, `importBackup(file, username, password)`, `applySnapshot(username, bundle)`, and `applyDocument(username, update)` backed by IndexedDB.
- Imports `legends-for-hire-documents-v1`, verifies the selected account's PBKDF2 hash against the password typed into the login form, partitions only that account's owned/member/master savegames plus related groups and points, and encrypts the package with AES-GCM. The password-derived key exists only in page memory.

- [ ] Add IndexedDB schema versioning and a transaction that replaces all imported records only after the full file validates.
- [ ] Parse `.json` and gzip `.json.gz` locally; verify the selected account password, reject unsupported format, oversized package, invalid collection shapes, or browser storage failure with localized status text.
- [ ] Add a file control in the login/account screen and expose success/failure without showing document contents.
- [ ] Review that no plaintext password or password hash is written to IndexedDB.

### Task 2: Transient server restore and authenticated document sync

**Files:**
- Modify: `server.py`

**Interfaces:**
- Incoming messages: `local_restore {username, password, bundle}` before `login`; `local_sync_request` after successful login.
- Outgoing messages: `local_restore_result`, `local_snapshot {bundle}` (including password hash over TLS for local encryption), and `local_document {collection, key, document|null}`.
- A bundle has `format: "legends-for-hire-local-v1"`, `account`, `savegames`, `groups`, and `points` maps.

- [ ] Validate username, password length, account profile, document IDs/shapes and owner/member relationships before restoring; generate a fresh PBKDF2 hash on the server.
- [ ] Restore only absent account/doc keys; when a savegame key exists, replace only if incoming `updated` is newer. Never overwrite account docs from client.
- [ ] Build an account-scoped snapshot using participation, linked group IDs and savegame point prefixes.
- [ ] Register authenticated WebSockets by account and send changed documents to participating accounts after writes; send tombstones after deletes.
- [ ] Ensure disconnected sockets are removed and snapshots are not sent to unauthenticated connections.

### Task 3: Login and IndexedDB synchronization

**Files:**
- Modify: `src/gameState.js`, `game.js`

**Interfaces:**
- `loginConta`/`criarConta` load a browser bundle before sending login and restore it first when present.
- `local_snapshot` and `local_document` messages update IndexedDB; `savegames_list` remains the authoritative live UI list.

- [ ] Send a local bundle before login without retaining the typed password after the request completes.
- [ ] Handle restore success/failure and only proceed with login after the server acknowledges the restore attempt.
- [ ] Save authoritative snapshots and incremental updates; show a clear warning if IndexedDB cannot commit.
- [ ] On delete, remove the item locally; on logout, retain the local bundle but clear only the active session.

### Task 4: Remove Postgres runtime and update project guidance

**Files:**
- Modify: `server.py`, `requirements.txt`, `tools/persistencia_postgres.py`, `README.md`, `CLAUDE.md`

- [ ] Remove `AdaptadorPostgres`, `LFH_DB_URL` selection and the psycopg dependency so this server has no database connection path.
- [ ] Keep the existing backup file intact and document that it can be imported in the browser.
- [ ] Document local-only scope, restart behavior and the one-instance constraint for Render Free.
- [ ] Run Python and JavaScript syntax checks and inspect the final diff for password/hash storage and unauthorized bundle exposure.

### Task 5: Deploy and migrate the existing browser copy

- [ ] Deploy the no-database build while keeping the local backup file untouched.
- [ ] Remove the now-unused `LFH_DB_URL` secret from Render after the browser import path is available.
- [ ] Ask the user to import `persistencia-20261207T202517Z.json.gz` in the game browser and log in; verify the UI shows the existing savegames.
- [ ] Do not claim the old game data is migrated until the account's local import and post-login save list are confirmed.
