// ── Supabase Initialization ──
// Para ativar o Supabase: 
// 1. Instale o pacote @supabase/supabase-js via CDN ou npm
// 2. Coloque sua URL e KEY aqui
// 3. Atualize o api no context.js para usar o supabase client

const SUPABASE_URL = 'https://vmldllxxoleuxneehqqw.supabase.co';
const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZtbGRsbHh4b2xldXhuZWVocXF3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzQ5OTQzMzAsImV4cCI6MjA5MDU3MDMzMH0.d2JHgTWEwJHp5OOLS4GMqC9Lgn91Ax-qO2cj6S0OWpo';

window.supabase = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
