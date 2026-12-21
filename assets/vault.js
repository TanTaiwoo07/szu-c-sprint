(() => {
  'use strict';
  const ns = 'szu-c-sprint:vault:v1', slot = ns + ':tab', store = 'sessions';
  const utf8 = s => new TextEncoder().encode(s);
  const hex = bytes => Array.from(new Uint8Array(bytes), x => x.toString(16).padStart(2, '0')).join('');
  const random = n => crypto.getRandomValues(new Uint8Array(n));
  const aes = {name:'AES-GCM', length:256};
  const ops = ['encrypt','decrypt'];

  // name is the account's canonical login name. Preserve the password exactly.
  async function derive(name, password) {
    if (!name || !password || typeof name !== 'string' || typeof password !== 'string')
      throw new TypeError('账号和密码不能为空。');
    const subtle = crypto.subtle;
    const base = await subtle.importKey('raw', utf8(password), 'PBKDF2', false, ['deriveBits']);
    const material = new Uint8Array(await subtle.deriveBits({
      name:'PBKDF2', hash:'SHA-256', iterations:600000, salt:utf8(ns + ':password:' + name)
    }, base, 256));
    let root;
    try { root = await subtle.importKey('raw', material, 'HKDF', false, ['deriveBits','deriveKey']); }
    finally { material.fill(0); }
    const context = purpose => ({
      name:'HKDF', hash:'SHA-256', salt:utf8(ns + ':account:' + name), info:utf8(ns + ':' + purpose)
    });
    const proof = hex(await subtle.deriveBits(context('login'), root, 256));
    const key = await subtle.deriveKey(context('progress'), root, aes, false, ops);
    return {proof, key};
  }

  function base64(bytes) {
    let s = '';
    for (let i=0; i<bytes.length; i+=8192) s += String.fromCharCode(...bytes.subarray(i,i+8192));
    return btoa(s);
  }
  // Envelope = 12-byte random nonce || ciphertext || 16-byte authentication tag.
  async function encrypt(key, text, label) {
    const iv = random(12);
    const cipher = await crypto.subtle.encrypt({name:aes.name, iv, additionalData:utf8(label)}, key, utf8(text));
    const bytes = new Uint8Array(12 + cipher.byteLength);
    bytes.set(iv);
    bytes.set(new Uint8Array(cipher), 12);
    return base64(bytes);
  }
  async function decrypt(key, encoded, label) {
    const bytes = Uint8Array.from(atob(encoded), c => c.charCodeAt(0));
    if (bytes.length < 28) throw new Error('密文不完整。');
    const plain = await crypto.subtle.decrypt({
      name:aes.name, iv:bytes.subarray(0,12), additionalData:utf8(label)
    }, key, bytes.subarray(12));
    return new TextDecoder('utf-8', {fatal:true, ignoreBOM:true}).decode(plain);
  }
  const scope = document.documentElement.dataset.course;
  const labelFor = subject => ns + ':progress' + (subject && subject !== 'c' ? ':' + subject : '');
  const seal = (key, text) => encrypt(key, text, labelFor(scope));
  const open = (key, encoded, subject=scope) => decrypt(key, encoded, labelFor(subject));

  // Persist only a random per-tab handle in sessionStorage. The database uses
  // its digest. Session decryption also requires the original handle as AAD.
  const idOf = async ref => hex(await crypto.subtle.digest('SHA-256', utf8(ref)));
  function transaction(work, sweep=false) {
    return new Promise((resolve,reject) => {
      const request = indexedDB.open(ns, 1);
      request.onupgradeneeded = () => request.result.createObjectStore(store, {keyPath:'id'});
      request.onerror = () => reject(request.error);
      request.onsuccess = () => {
        const db = request.result;
        try {
          const tx = db.transaction(store, 'readwrite'), records = tx.objectStore(store);
          tx.onabort = () => reject(tx.error || new Error('无法保存登录状态。'));
          if (sweep) {
            const now = Date.now(), cursor = records.openCursor();
            cursor.onsuccess = () => {
              const item = cursor.result;
              if (!item) return;
              if (!(item.value.expires > now)) item.delete();
              item.continue();
            };
          }
          const result = work(records);
          tx.oncomplete = () => resolve(result?.result);
        } catch (err) { reject(err); }
        finally { db.close(); }
      };
    });
  }

  let held, timer;
  function release() {
    clearTimeout(timer);
    held?.unlock();
    held = null;
  }
  // Some browsers copy sessionStorage when opening or duplicating a tab.
  // Never delete the original tab's session when a copied handle is in use.
  async function claim(ref) {
    if (held?.ref === ref) return true;
    release();
    if (!navigator.locks) return true;
    const name = slot + ':' + await idOf(ref);
    return new Promise((resolve, reject) => {
      navigator.locks.request(name, {ifAvailable:true}, lock => {
        if (!lock) return resolve(false);
        return new Promise(unlock => {
          held = {ref, unlock};
          resolve(true);
        });
      }).catch(reject);
    });
  }
  addEventListener('pagehide', release);
  function schedule(ref, expires) {
    clearTimeout(timer);
    timer = setTimeout(() => {
      if (Date.now() < expires) return schedule(ref, expires);
      serial(async () => {
        if (sessionStorage.getItem(slot) === ref) await forget();
      }).catch(() => {});
    }, Math.min(2147483647, Math.max(0, expires - Date.now())));
  }

  async function forget() {
    const ref = sessionStorage.getItem(slot);
    sessionStorage.removeItem(slot);
    try {
      if (ref && await claim(ref)) {
        const id = await idOf(ref);
        await transaction(records => records.delete(id));
      }
    } finally { release(); }
  }
  async function remember({name, token, key, expires}) {
    if (!token || !name || !key || key.extractable !== false || key.algorithm.name !== aes.name ||
        !Number.isSafeInteger(expires) || expires <= Date.now())
      throw new Error('登录状态无效或已过期。');
    const ref = hex(random(32)), id = await idOf(ref);
    const wrap = await crypto.subtle.generateKey(aes, false, ops);
    const box = await encrypt(wrap, JSON.stringify({name,token}), slot + ':' + ref + ':' + expires);
    await forget();
    if (!await claim(ref)) throw new Error('无法创建独立的标签页会话。');
    try {
      await transaction(records => records.add({id,key,wrap,box,expires}), true);
      sessionStorage.setItem(slot, ref);
      schedule(ref, expires);
    } catch (err) {
      release();
      await transaction(records => records.delete(id)).catch(() => {});
      throw err;
    }
  }
  async function recall() {
    const ref = sessionStorage.getItem(slot);
    if (!ref) {
      await transaction(() => {}, true);
      return null;
    }
    if (!await claim(ref)) {
      sessionStorage.removeItem(slot);
      return null;
    }
    const id = await idOf(ref);
    const saved = await transaction(records => records.get(id), true);
    if (saved?.expires > Date.now()) {
      const {key,wrap,box,expires} = saved;
      try {
        const {name, token} = JSON.parse(await decrypt(wrap, box, slot + ':' + ref + ':' + expires));
        if (name && token && key?.extractable === false && expires > Date.now()) {
          schedule(ref, expires);
          return {name,token,key,expires};
        }
      } catch { /* Drop only this tab's unreadable record. */ }
    }
    await forget();
    return null;
  }
  let pending = Promise.resolve();
  function serial(fn) {
    const next = pending.then(fn);
    pending = next.catch(() => {});
    return next;
  }
  window.vault = Object.freeze({
    derive, seal, open,
    remember: session => serial(() => remember(session)),
    recall: () => serial(recall),
    forget: () => serial(forget)
  });
})();
