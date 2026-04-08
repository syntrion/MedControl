-- ═══════════════════════════════════════════════════════════════════════════
-- MedControl — próximo passo no Supabase (SQL Editor → New query → Run)
--
-- Este arquivo repete o conteúdo de setup.sql de forma idempotente (pode rodar
-- de novo sem erro). Use se o projeto já existia e você só precisa alinhar o banco.
--
-- Depois do Run com sucesso, no painel:
-- Authentication → Providers → Email: confirme que está habilitado.
-- Authentication → Sign In / Providers → "Confirm email": desligue só para testes
--   locais; em produção mantenha ligado e configure SMTP (Project Settings → Auth).
-- Authentication → URL Configuration: adicione http://localhost e a URL do deploy
--   em "Redirect URLs" se usar confirmação de e-mail ou recovery.
-- ═══════════════════════════════════════════════════════════════════════════

-- 1. Tabelas base
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID REFERENCES auth.users NOT NULL PRIMARY KEY,
  name TEXT,
  crm TEXT,
  specialty TEXT,
  email TEXT
);

CREATE TABLE IF NOT EXISTS public.activities (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users NOT NULL,
  patient TEXT,
  type TEXT,
  insurance TEXT,
  location TEXT,
  date DATE,
  expected_value NUMERIC,
  received_value NUMERIC DEFAULT 0,
  status TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.activities ENABLE ROW LEVEL SECURITY;

-- Políticas profiles + activities
DROP POLICY IF EXISTS "Usuários veem o próprio perfil" ON profiles;
CREATE POLICY "Usuários veem o próprio perfil" ON profiles FOR SELECT USING (auth.uid() = id);
DROP POLICY IF EXISTS "Usuários editam o próprio perfil" ON profiles;
CREATE POLICY "Usuários editam o próprio perfil" ON profiles FOR UPDATE USING (auth.uid() = id);
DROP POLICY IF EXISTS "Usuários inserem o próprio perfil" ON profiles;
CREATE POLICY "Usuários inserem o próprio perfil" ON profiles FOR INSERT WITH CHECK (auth.uid() = id);

DROP POLICY IF EXISTS "Usuários veem suas atividades" ON activities;
CREATE POLICY "Usuários veem suas atividades" ON activities FOR SELECT USING (auth.uid() = user_id);
DROP POLICY IF EXISTS "Usuários inserem suas atividades" ON activities;
CREATE POLICY "Usuários inserem suas atividades" ON activities FOR INSERT WITH CHECK (auth.uid() = user_id);
DROP POLICY IF EXISTS "Usuários atualizam suas atividades" ON activities;
CREATE POLICY "Usuários atualizam suas atividades" ON activities FOR UPDATE USING (auth.uid() = user_id);
DROP POLICY IF EXISTS "Usuários excluem suas atividades" ON activities;
CREATE POLICY "Usuários excluem suas atividades" ON activities FOR DELETE USING (auth.uid() = user_id);

-- 2. MCP
CREATE TABLE IF NOT EXISTS public.mcp_project_memory (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users NOT NULL,
  context_key TEXT NOT NULL,
  context_value JSONB NOT NULL,
  relevance INTEGER DEFAULT 1,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

CREATE TABLE IF NOT EXISTS public.mcp_integration_configs (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users NOT NULL,
  service_name TEXT NOT NULL,
  config_data JSONB NOT NULL,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

ALTER TABLE public.mcp_project_memory ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.mcp_integration_configs ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Usuários veem sua própria memória" ON mcp_project_memory;
CREATE POLICY "Usuários veem sua própria memória" ON mcp_project_memory FOR SELECT USING (auth.uid() = user_id);
DROP POLICY IF EXISTS "Usuários inserem sua própria memória" ON mcp_project_memory;
CREATE POLICY "Usuários inserem sua própria memória" ON mcp_project_memory FOR INSERT WITH CHECK (auth.uid() = user_id);
DROP POLICY IF EXISTS "Usuários atualizam sua própria memória" ON mcp_project_memory;
CREATE POLICY "Usuários atualizam sua própria memória" ON mcp_project_memory FOR UPDATE USING (auth.uid() = user_id);
DROP POLICY IF EXISTS "Usuários excluem sua própria memória" ON mcp_project_memory;
CREATE POLICY "Usuários excluem sua própria memória" ON mcp_project_memory FOR DELETE USING (auth.uid() = user_id);

CREATE UNIQUE INDEX IF NOT EXISTS mcp_project_memory_user_context_key ON public.mcp_project_memory (user_id, context_key);

DROP POLICY IF EXISTS "Usuários veem suas integrações" ON mcp_integration_configs;
CREATE POLICY "Usuários veem suas integrações" ON mcp_integration_configs FOR SELECT USING (auth.uid() = user_id);
DROP POLICY IF EXISTS "Usuários inserem suas integrações" ON mcp_integration_configs;
CREATE POLICY "Usuários inserem suas integrações" ON mcp_integration_configs FOR INSERT WITH CHECK (auth.uid() = user_id);
DROP POLICY IF EXISTS "Usuários atualizam suas integrações" ON mcp_integration_configs;
CREATE POLICY "Usuários atualizam suas integrações" ON mcp_integration_configs FOR UPDATE USING (auth.uid() = user_id);

-- 3. Perfil ao registrar (trigger em auth.users)
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, name, email, crm)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'name', split_part(NEW.email, '@', 1)),
    NEW.email,
    NULLIF(TRIM(NEW.raw_user_meta_data->>'crm'), '')
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();
