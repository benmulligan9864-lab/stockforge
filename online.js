/* StockForge online connection.
   The game (app.js) talks to a small shared database through `claude.use("db")` and
   `claude.use("user")`. On the website this file provides those two things, backed by
   server.py: accounts, a shared store of documents, and a poll for live changes. */
"use strict";
(function(){
  const cache = {};          // collection -> Map(id -> data)
  const listeners = {};      // collection -> Set(callback)
  let rev = 0, me = null, polling = false, synced = false;

  async function api(path, body){
    const r = await fetch(path, body === undefined ? {credentials:"same-origin"} : {
      method:"POST", credentials:"same-origin", headers:{"Content-Type":"application/json"}, body:JSON.stringify(body)});
    let data = {}; try{ data = await r.json(); }catch(e){}
    if(!r.ok){ const err = new Error(data.error || ("Server error " + r.status)); err.code = data.code || "unavailable"; throw err; }
    return data;
  }

  function snap(id, data){ return {id, exists: data != null, data: () => data == null ? undefined : JSON.parse(JSON.stringify(data)), metadata:{fromCache:false,hasPendingWrites:false}}; }
  function colMap(col){ return cache[col] || (cache[col] = new Map()); }
  function emit(col){
    const docs = [...colMap(col)].map(([id, d]) => snap(id, d));
    for(const cb of (listeners[col] || [])){ try{ cb({docs, size:docs.length, empty:!docs.length, docChanges:()=>[], metadata:{fromCache:false,hasPendingWrites:false}}); }catch(e){ console.error(e); } }
  }
  function apply(list){
    const touched = new Set();
    for(const d of list){
      const m = colMap(d.col);
      if(d.data == null) m.delete(d.id); else m.set(d.id, d.data);
      touched.add(d.col);
      if(d.rev > rev) rev = d.rev;
    }
    touched.forEach(emit);
  }
  async function poll(){
    try{
      const r = await api("/api/sync?since=" + rev);
      if(!synced){
        for(const d of r.docs){ const m = colMap(d.col); if(d.data == null) m.delete(d.id); else m.set(d.id, d.data); }
        synced = true; Object.keys(listeners).forEach(emit);
      } else apply(r.docs);
      if(r.rev > rev) rev = r.rev;
    }
    catch(e){}
    setTimeout(poll, 1500);
  }

  function docRef(col, id){
    return {
      id, path: col + "/" + id,
      async get(){ const r = await api("/api/doc?col=" + encodeURIComponent(col) + "&id=" + encodeURIComponent(id)); if(r.doc) apply([r.doc]); return snap(id, r.doc ? r.doc.data : null); },
      async set(data){ const r = await api("/api/write", {op:"set", col, id, data}); apply([r.doc]); },
      async update(data){ const r = await api("/api/write", {op:"update", col, id, data}); apply([r.doc]); },
      async delete(){ const r = await api("/api/write", {op:"delete", col, id}); apply([r.doc]); },
      async acquire(o){ return api("/api/acquire", {col, id, ttlMs:(o && o.ttlMs) || 20000}); },
      onSnapshot(next){ const f = s => { const d = s.docs.find(x => x.id === id); next(d || snap(id, null)); }; return addListener(col, f); }
    };
  }
  function addListener(col, cb){
    (listeners[col] || (listeners[col] = new Set())).add(cb);
    if(!polling){ polling = true; poll(); } else if(synced) setTimeout(() => emit(col), 0);
    return () => listeners[col].delete(cb);
  }
  function query(col){
    const q = {
      path: col,
      where(){ return q; }, orderBy(){ return q; }, limit(){ return q; },
      async get(){ const docs = [...colMap(col)].map(([id, d]) => snap(id, d)); return {docs, size:docs.length, empty:!docs.length, docChanges:()=>[]}; },
      onSnapshot(next){ return addListener(col, next); },
      doc(id){ return docRef(col, id || Math.random().toString(36).slice(2, 12)); },
      async add(data){ const r = await api("/api/write", {op:"add", col, data}); apply([r.doc]); return docRef(col, r.doc.id); }
    };
    return q;
  }
  const db = {
    collection: query,
    doc(path){ const i = path.lastIndexOf("/"); return docRef(path.slice(0, i), path.slice(i + 1)); }
  };
  const user = {
    async id(){ return me ? me.id : null; },
    async me(){ return {id: me ? me.id : null, name: me ? me.username : "", email: null}; },
    async isOwner(){ return false; }, async canEdit(){ return false; }, async can(){ return null; },
    async profiles(ids){ return {}; }
  };

  /* ---- sign-in screen ---- */
  let decide;
  const decided = new Promise(r => decide = r);
  let mode = "login";
  function $(id){ return document.getElementById(id); }
  function setMode(m){
    mode = m;
    document.querySelectorAll("[data-auth]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.auth === m)));
    $("a-go").textContent = m === "login" ? "Log in" : "Create account";
    $("a-pass").autocomplete = m === "login" ? "current-password" : "new-password";
    $("a-msg").textContent = "";
  }
  function wire(){
    document.querySelectorAll("[data-auth]").forEach(b => b.addEventListener("click", () => setMode(b.dataset.auth)));
    $("a-form").addEventListener("submit", async e => {
      e.preventDefault();
      const btn = $("a-go"); btn.disabled = true;
      try{
        const r = await api("/api/" + mode, {username: $("a-user").value.trim(), password: $("a-pass").value});
        me = r.user; $("auth").hidden = true; $("logout").hidden = false; decide(true);
      }catch(err){ $("a-msg").textContent = err.message; }
      btn.disabled = false;
    });
    $("a-solo").addEventListener("click", () => { $("auth").hidden = true; decide(false); });
    $("logout").addEventListener("click", async () => { try{ await api("/api/logout", {}); }catch(e){} location.reload(); });
  }
  async function start(){
    wire();
    try{ const r = await api("/api/me"); me = r.user; }catch(e){ me = null; }
    if(me){ $("logout").hidden = false; decide(true); }
    else { $("auth").hidden = false; $("a-user").focus(); }
  }
  if(document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();

  window.claude = {
    async use(name){
      const online = await decided;
      if(!online) return null;
      if(name === "db") return db;
      if(name === "user") return user;
      return null;
    }
  };
})();
