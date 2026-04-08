-- ── SETUP MEDCONTROL — SUPABASE ──
-- Execute este script no SQL Editor do seu projeto Supabase

-- 1. Criar tabela de perfis (estende a auth.users)
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID REFERENCES auth.users NOT NULL PRIMARY KEY,
  name TEXT,
  crm TEXT,
  specialty TEXT,
  email TEXT
);

-- 2. Criar tabela de atividades
CREATE TABLE IF NOT EXISTS public.activities (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users NOT NULL,
  patient TEXT,
  type TEXT, -- consulta, procedimento, cirurgia
  insurance TEXT,
  location TEXT,
  date DATE,
  expected_value NUMERIC,
  received_value NUMERIC DEFAULT 0,
  status TEXT, -- pending, divergent, confirmed
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 3. Habilitar RLS (Row Level Security)
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.activities ENABLE ROW LEVEL SECURITY;

-- 4. Criar Políticas de Segurança (O usuário só vê o que é dele)
DROP POLICY IF EXISTS "Usuários veem o próprio perfil" ON profiles;
CREATE POLICY "Usuários veem o próprio perfil" ON profiles FOR SELECT USING (auth.uid() = id);

DROP POLICY IF EXISTS "Usuários editam o próprio perfil" ON profiles;
CREATE POLICY "Usuários editam o próprio perfil" ON profiles FOR UPDATE USING (auth.uid() = id);

DROP POLICY IF EXISTS "Usuários veem suas atividades" ON activities;
CREATE POLICY "Usuários veem suas atividades" ON activities FOR SELECT USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Usuários inserem suas atividades" ON activities;
CREATE POLICY "Usuários inserem suas atividades" ON activities FOR INSERT WITH CHECK (auth.uid() = user_id);

-- 45. Usuários atualizam suas atividades
DROP POLICY IF EXISTS "Usuários atualizam suas atividades" ON activities;
CREATE POLICY "Usuários atualizam suas atividades" ON activities FOR UPDATE USING (auth.uid() = user_id);

-- 5. Tabelas MCP (Modelo Context Protocol)
-- Tabela para guardar contexto do projeto (Memory MCP)
CREATE TABLE IF NOT EXISTS public.mcp_project_memory (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users NOT NULL,
  context_key TEXT NOT NULL,
  context_value JSONB NOT NULL,
  relevance INTEGER DEFAULT 1,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Tabela para gerenciar conexões externas (Integration MCP)
CREATE TABLE IF NOT EXISTS public.mcp_integration_configs (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users NOT NULL,
  service_name TEXT NOT NULL,
  config_data JSONB NOT NULL,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- RLS para as novas tabelas
ALTER TABLE public.mcp_project_memory ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.mcp_integration_configs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Usuários veem sua própria memória" ON mcp_project_memory FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Usuários inserem sua própria memória" ON mcp_project_memory FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Usuários atualizam sua própria memória" ON mcp_project_memory FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Usuários veem suas integrações" ON mcp_integration_configs FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Usuários inserem suas integrações" ON mcp_integration_configs FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Usuários atualizam suas integrações" ON mcp_integration_configs FOR UPDATE USING (auth.uid() = user_id);
