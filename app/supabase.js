// ── Supabase: mesma origem que supabase-config.js (copiar de supabase-config.example.js) ──
// context.js usa window.supabase como cliente (instância retornada por createClient).
const cfg = typeof window !== 'undefined' ? window.__MEDCONTROL_SUPABASE__ : null;
const sbLib = typeof supabase !== 'undefined' ? supabase : (typeof window !== 'undefined' && window.supabase);
if (cfg && cfg.url && cfg.anonKey && sbLib && typeof sbLib.createClient === 'function') {
  window.supabase = sbLib.createClient(cfg.url, cfg.anonKey);
}
