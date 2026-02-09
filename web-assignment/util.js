// Query helpers
export const $ = (sel, ctx=document) => ctx.querySelector(sel);
export const $$ = (sel, ctx=document) => [...ctx.querySelectorAll(sel)];

// Storage helpers (namespaced)
const NS = "readify";
export const save = (key, value) => localStorage.setItem(`${NS}:${key}`, JSON.stringify(value));
export const load = (key, fallback=null) => {
  const raw = localStorage.getItem(`${NS}:${key}`);
  try { return raw ? JSON.parse(raw) : fallback; } catch { return fallback; }
};
export const remove = (key) => localStorage.removeItem(`${NS}:${key}`);

// Small utils
export const fmtPct = (n) => `${Math.max(0, Math.min(100, Math.round(n)))}%`;
export const debounce = (fn, wait=250) => {
  let t; return (...args) => { clearTimeout(t); t=setTimeout(()=>fn(...args), wait); };
};
export const todayISO = () => new Date().toISOString().slice(0,10);
export const byId = (arr, id) => arr.find(x => x.id === id);
