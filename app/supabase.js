// ── Supabase Initialization ──
// Para ativar o Supabase: 
// 1. Instale o pacote @supabase/supabase-js via CDN ou npm
// 2. Coloque sua URL e KEY aqui
// 3. Atualize o api no context.js para usar o supabase client

const SUPABASE_URL = 'https://your-project.supabase.co';
const SUPABASE_KEY = 'your-anon-key';

window.supabase = null; // window.supabaseClient.createClient(SUPABASE_URL, SUPABASE_KEY);
