// ── Memory MCP Service ──
// Responsável por gerenciar o contexto do projeto e evitar repetição de instruções

const MemoryMCP = {
  /**
   * Salva um fragmento de contexto no banco de dados
   */
  async saveContext(key, value, relevance = 1) {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error("Usuário não autenticado");

      const { data, error } = await supabase
        .from('mcp_project_memory')
        .upsert({
          user_id: user.id,
          context_key: key,
          context_value: value,
          relevance: relevance
        }, { onConflict: 'user_id, context_key' });

      if (error) throw error;
      return data;
    } catch (err) {
      console.error("Erro ao salvar Memória MCP:", err);
      return null;
    }
  },

  /**
   * Busca todo o contexto salvo para alimentar a IA
   */
  async getFullContext() {
    try {
      const { data, error } = await supabase
        .from('mcp_project_memory')
        .select('*')
        .order('relevance', { ascending: false });

      if (error) throw error;
      return data;
    } catch (err) {
      console.error("Erro ao buscar Memória MCP:", err);
      return [];
    }
  },

  /**
   * Limpa uma instrução específica
   */
  async forgetContext(key) {
    try {
      const { error } = await supabase
        .from('mcp_project_memory')
        .delete()
        .eq('context_key', key);

      if (error) throw error;
      return true;
    } catch (err) {
      console.error("Erro ao deletar Memória MCP:", err);
      return false;
    }
  }
};

window.MemoryMCP = MemoryMCP;
