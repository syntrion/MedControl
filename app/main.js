// ── Main App Entry Point ──
var h = React.createElement;

function App() {
  const { user, onboarding, page, toast, sidebarOpen, notifPanelOpen, activityDetailOpen } = useApp();

  // Se deslogado, mostra login
  if (!user) return h(LoginPage);
  
  // Se onboarding ativo, mostra onboarding
  if (onboarding) return h(OnboardingFlow);

  const pageMap = {
    dashboard:     { component: DashboardPage,     title: 'Dashboard',    subtitle: 'Visão geral' },
    register:      { component: RegisterPage,      title: 'Novo Registro', subtitle: 'Lançamento financeiro' },
    activities:    { component: ActivitiesPage,    title: 'Atividades',    subtitle: 'Histórico completo' },
    audit:         { component: AuditPage,         title: 'Auditoria',     subtitle: 'Divergências e perdas' },
    reports:       { component: ReportsPage,       title: 'Relatórios',    subtitle: 'Performance mensal' },
    notifications: { component: NotificationsPage, title: 'Alertas',       subtitle: 'Avisos do sistema' },
    profile:       { component: ProfilePage,       title: 'Meu Perfil',    subtitle: user.email },
    settings:      { component: SettingsPage,      title: 'Ajustes',       subtitle: 'Preferências da conta' },
  };

  const current = pageMap[page] || pageMap.dashboard;
  const PageComponent = current.component;

  return h('div', { className: 'app-layout' },
    h(Sidebar),
    h('div', { className: 'main-content' },
      h(Topbar, { title: current.title, subtitle: current.subtitle }),
      h(PageComponent),
    ),
    h(MobileNav),
    h(NotificationPanel),
    h(ActivityDetailModal),
    h(Toast),
  );
}

if (rootEl) {
  try {
    const root = ReactDOM.createRoot(rootEl);
    root.render(
      h(window.AppProvider, null,
        h(App)
      )
    );
  } catch (err) {
    console.error('Failed to mount React app:', err);
    rootEl.innerHTML = '<div style="color:red;padding:20px;background:#000;min-height:100vh"><h3>Erro ao carregar App</h3><p>' + err.message + '</p><p>Verifique o console para mais detalhes.</p></div>';
  }
}
