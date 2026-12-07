(function (global) {
  'use strict';
  const DB_NAME = 'lfh-local-vault';
  const DB_VERSION = 1;
  const STORE = 'profiles';
  const FORMAT_BACKUP = 'legends-for-hire-documents-v1';
  const FORMAT_LOCAL = 'legends-for-hire-local-v1';
  const COLLECTIONS = ['contas', 'savegames', 'grupos', 'pontos'];
  const ITERATIONS = 250000;
  const keys = new Map(); // CryptoKeys live only for this page session.
  const salts = new Map();
  const writes = new Map();
  let dbPromise;
  const norm = value => String(value || '').trim().toLowerCase();
  const object = value => !!value && typeof value === 'object' && !Array.isArray(value);
  const bytesToB64 = bytes => {
    const data = new Uint8Array(bytes), chunks = [];
    for (let i = 0; i < data.length; i += 0x8000)
      chunks.push(String.fromCharCode(...data.subarray(i, Math.min(i + 0x8000, data.length))));
    return btoa(chunks.join(''));
  };
  const b64ToBytes = value => Uint8Array.from(atob(value), c => c.charCodeAt(0));
  const randomBytes = n => crypto.getRandomValues(new Uint8Array(n));
  function serializeWrite(username, work) {
    const previous = writes.get(username) || Promise.resolve();
    const current = previous.catch(() => {}).then(work);
    writes.set(username, current);
    return current.finally(() => { if (writes.get(username) === current) writes.delete(username); });
  }

  function openDb() {
    if (dbPromise) return dbPromise;
    dbPromise = new Promise((resolve, reject) => {
      if (!global.indexedDB || !global.crypto?.subtle) return reject(new Error('indexeddb_unavailable'));
      const request = indexedDB.open(DB_NAME, DB_VERSION);
      request.onupgradeneeded = () => {
        if (!request.result.objectStoreNames.contains(STORE))
          request.result.createObjectStore(STORE, { keyPath: 'username' });
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error || new Error('indexeddb_open_failed'));
      request.onblocked = () => reject(new Error('indexeddb_blocked'));
    });
    return dbPromise;
  }
  function done(tx) {
    return new Promise((resolve, reject) => {
      tx.oncomplete = resolve;
      tx.onerror = tx.onabort = () => reject(tx.error || new Error('indexeddb_transaction_failed'));
    });
  }
  async function deriveKey(password, salt) {
    const material = await crypto.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveKey']);
    return crypto.subtle.deriveKey({ name: 'PBKDF2', salt, iterations: ITERATIONS, hash: 'SHA-256' },
      material, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
  }
  async function verifyPassword(password, stored) {
    try {
      const [algo, iterText, saltText, hashText] = stored.split('$');
      const iterations = Number(iterText);
      if (algo !== 'pbkdf2_sha256' || !Number.isInteger(iterations) || iterations < 10000 || iterations > 2000000) return false;
      const material = await crypto.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveBits']);
      const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', salt: b64ToBytes(saltText), iterations, hash: 'SHA-256' }, material, 256);
      const a = new Uint8Array(bits), b = b64ToBytes(hashText);
      return a.length === b.length && a.every((v, i) => v === b[i]);
    } catch (_) { return false; }
  }
  async function getRow(username) {
    const db = await openDb(), tx = db.transaction(STORE, 'readonly');
    const result = await new Promise((resolve, reject) => {
      const req = tx.objectStore(STORE).get(username);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => reject(req.error || new Error('indexeddb_read_failed'));
    });
    await done(tx);
    return result;
  }
  function validBundle(username, bundle) {
    if (!object(bundle) || bundle.format !== FORMAT_LOCAL || norm(bundle.username) !== username
        || !object(bundle.account) || norm(bundle.account.username) !== username
        || typeof bundle.account.password_hash !== 'string'
        || !object(bundle.savegames) || !object(bundle.groups) || !object(bundle.points)) throw new Error('backup_invalid');
    for (const name of ['savegames', 'groups', 'points'])
      for (const item of Object.values(bundle[name])) if (!object(item)) throw new Error('backup_invalid');
    return bundle;
  }
  async function storeEncrypted(username, bundle, key, salt) {
    validBundle(username, bundle);
    const iv = randomBytes(12);
    const ciphertext = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key,
      new TextEncoder().encode(JSON.stringify(bundle)));
    const row = { username, salt: bytesToB64(salt), iv: bytesToB64(iv), ciphertext: bytesToB64(ciphertext), updated: Date.now() };
    const db = await openDb(), tx = db.transaction(STORE, 'readwrite');
    tx.objectStore(STORE).put(row);
    await done(tx);
    keys.set(username, key);
    salts.set(username, salt);
  }
  async function unlock(rawUsername, password) {
    const username = norm(rawUsername);
    if (!username || typeof password !== 'string') throw new Error('backup_invalid');
    const row = await getRow(username);
    if (!row) {
      const salt = randomBytes(16), key = await deriveKey(password, salt);
      keys.set(username, key);
      salts.set(username, salt);
      return null;
    }
    try {
      const salt = b64ToBytes(row.salt), key = await deriveKey(password, salt);
      const plaintext = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b64ToBytes(row.iv) }, key, b64ToBytes(row.ciphertext));
      const bundle = validBundle(username, JSON.parse(new TextDecoder().decode(plaintext)));
      keys.set(username, key);
      salts.set(username, salt);
      return bundle;
    } catch (_) { keys.delete(username); throw new Error('backup_senha'); }
  }
  function applySnapshot(rawUsername, bundle) {
    const username = norm(rawUsername);
    return serializeWrite(username, async () => {
      const key = keys.get(username);
      if (!key) throw new Error('vault_locked');
      const row = await getRow(username);
      const salt = row ? b64ToBytes(row.salt) : salts.get(username);
      if (!salt) throw new Error('vault_locked');
      await storeEncrypted(username, validBundle(username, bundle), key, salt);
      return true;
    });
  }
  function applyDocument(rawUsername, update) {
    const username = norm(rawUsername);
    return serializeWrite(username, async () => {
      const key = keys.get(username);
      if (!key || !object(update) || !['contas', 'savegames', 'grupos', 'pontos'].includes(update.collection)
          || typeof update.key !== 'string' || !update.key || update.key.length > 120) throw new Error('document_invalid');
      const row = await getRow(username);
      if (!row) throw new Error('vault_locked');
      let bundle;
      try {
        const plain = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b64ToBytes(row.iv) }, key, b64ToBytes(row.ciphertext));
        bundle = validBundle(username, JSON.parse(new TextDecoder().decode(plain)));
      } catch (_) { throw new Error('vault_locked'); }
      const target = update.collection === 'contas' ? null : bundle[{ savegames: 'savegames', grupos: 'groups', pontos: 'points' }[update.collection]];
      if (update.collection === 'contas') {
        if (update.key !== username || update.document === null || !object(update.document)
            || typeof update.document.password_hash !== 'string') throw new Error('document_invalid');
        bundle.account = update.document;
      } else if (update.document === null) {
        delete target[update.key];
        if (update.collection === 'savegames')
          for (const pointKey of Object.keys(bundle.points)) if (pointKey.startsWith(`${update.key}_`)) delete bundle.points[pointKey];
      }
      else if (object(update.document)) target[update.key] = update.document;
      else throw new Error('document_invalid');
      await storeEncrypted(username, bundle, key, b64ToBytes(row.salt));
      return true;
    });
  }
  async function readLocalFile(file) {
    if (!file || file.size > 50 * 1024 * 1024) throw new Error('backup_too_large');
    const bytes = await file.arrayBuffer(), view = new Uint8Array(bytes);
    let data = bytes;
    if ((view[0] === 0x1f && view[1] === 0x8b) || /\.gz$/i.test(file.name || '')) {
      if (typeof DecompressionStream !== 'function') throw new Error('gzip_unsupported');
      data = await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
      if (data.byteLength > 100 * 1024 * 1024) throw new Error('backup_too_large');
    }
    let parsed;
    try { parsed = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(data)); } catch (_) { throw new Error('backup_invalid'); }
    if (!object(parsed) || parsed.format !== FORMAT_BACKUP || !object(parsed.collections)) throw new Error('backup_invalid');
    for (const collection of COLLECTIONS) if (!object(parsed.collections[collection])) throw new Error('backup_invalid');
    return parsed.collections;
  }
  async function importBackup(file, rawUsername, password) {
    const username = norm(rawUsername), source = await readLocalFile(file), account = source.contas[username];
    if (!account || norm(account.username) !== username || typeof account.password_hash !== 'string') throw new Error('backup_no_account');
    if (!(await verifyPassword(password, account.password_hash))) throw new Error('backup_senha');
    const savegames = {}, groups = {}, points = {};
    for (const [sid, sg] of Object.entries(source.savegames)) {
      if (!object(sg) || sg.id !== sid || !object(sg.members)) continue;
      const participants = [norm(sg.owner), norm(sg.master_account), ...Object.keys(sg.members).map(norm)];
      if (participants.includes(username)) savegames[sid] = sg;
    }
    const groupIds = new Set(Object.values(savegames).map(sg => sg.group_id).filter(Boolean));
    for (const [gid, group] of Object.entries(source.grupos)) {
      const members = object(group?.members) ? group.members : {};
      if (object(group) && (group.owner === username || Object.keys(members).map(norm).includes(username) || groupIds.has(gid))) groups[gid] = group;
    }
    const ids = Object.keys(savegames);
    for (const [id, point] of Object.entries(source.pontos))
      if (object(point) && ids.some(sid => id.startsWith(`${sid}_`))) points[id] = point;
    let bundle = { format: FORMAT_LOCAL, username, account, savegames, groups, points };
    const existing = await unlock(username, password);
    let salt;
    let key;
    if (existing) {
      const row = await getRow(username);
      salt = b64ToBytes(row.salt);
      key = keys.get(username);
      for (const [id, sg] of Object.entries(bundle.savegames)) {
        const old = existing.savegames[id];
        if (!old || String(sg.updated || '') > String(old.updated || '')) existing.savegames[id] = sg;
      }
      for (const [id, group] of Object.entries(bundle.groups))
        if (!existing.groups[id]) existing.groups[id] = group;
      for (const [id, point] of Object.entries(bundle.points))
        if (!existing.points[id]) existing.points[id] = point;
      bundle = existing;
    } else {
      salt = randomBytes(16);
      key = await deriveKey(password, salt);
    }
    await storeEncrypted(username, bundle, key, salt);
    return { documents: Object.keys(savegames).length + Object.keys(groups).length + Object.keys(points).length + 1, accounts: 1, account: username };
  }
  global.LFHLocalDocs = Object.freeze({ unlock, importBackup, applySnapshot, applyDocument });
})(window);
