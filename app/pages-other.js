// ── Additional Pages (Login, Onboarding, Profile, Settings, Notifications) ──
const { useState, useMemo } = React;
const h = React.createElement;

/* ── Login Page ── */
window.LoginPage = function() {
  const { login } = useApp();
  const [email, setEmail] = useState('');
  const [pass, setPass] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async (e) => {
    if (e) e.preventDefault();
    setError(''); setLoading(true);
    try { await login(email || 'demo@medcontrol.com', pass || '123456'); }
    catch (e) { setError(e.message); }
    setLoading(false);
  };

  return h('div', { className: 'login-wrap' },
    h('div', { className: 'login-card' },
      h('div', { className: 'login-brand' },
        h('div', { className: 'login-logo' }, h(Icons.Shield, { width: 26, height: 26 })),
        h('div', { className: 'login-title' }, 'MedControl'),
        h('div', { className: 'login-sub' }, 'Proteção financeira do médico')
      ),
      h('form', { className: 'login-form', onSubmit: handleLogin },
        error && h('div', { style: { background: 'var(--danger-light)', border: '1px solid var(--danger-border)', borderRadius: 'var(--r-md)', padding: 'var(--sp-3) var(--sp-4)', fontSize: 'var(--fs-sm)', color: 'var(--danger)' } }, error),
        h('div', { className: 'form-group' },
          h('label', { className: 'form-label' }, 'E-mail'),
          h('input', { className: 'form-input', type: 'email', placeholder: 'seu@email.com', value: email, onChange: e => setEmail(e.target.value) })
        ),
        h('div', { className: 'form-group' },
          h('label', { className: 'form-label' }, 'Senha'),
          h('input', { className: 'form-input', type: 'password', placeholder: '••••••••', value: pass, onChange: e => setPass(e.target.value) })
        ),
        h('button', { className: `btn btn-primary btn-lg btn-block ${loading ? 'loading' : ''}`, type: 'submit' },
          loading ? h('div', { className: 'btn-spinner' }) : h(Icons.LogIn || Icons.Activity, { width: 18, height: 18 }),
          loading ? 'Entrando...' : 'Entrar'
        ),
        h('div', { className: 'demo-hint' }, 'Use qualquer e-mail e senha para demonstração')
      )
    )
  );
};

/* ── Onboarding Flow ── */
window.OnboardingFlow = function() {
  const { setOnboarding } = useApp();
  const [step, setStep] = useState(0);
  const steps = [
    {
      title: 'Sua proteção financeira',
      desc: 'O MedControl monitora cada atendimento para garantir que você receba exatamente o que merece — sem surpresas.',
      features: [
        { icon: Icons.Shield, cls: 'teal', text: 'Rastreamento automático de pagamentos', sub: 'Detecta divergências na hora' },
        { icon: Icons.AlertTriangle, cls: 'red', text: 'Alertas de divergência', sub: 'Notificação imediata quando algo está errado' },
        { icon: Icons.TrendingUp, cls: 'blue', text: 'Dashboard financeiro completo', sub: 'Visão clara do seu dinheiro' },
      ]
    },
    {
      title: 'Como funciona',
      desc: 'Em 3 passos simples você mantém controle total das suas finanças médicas.',
      features: [
        { icon: Icons.Plus, cls: 'teal', text: '1. Registre cada atendimento', sub: 'Consulta, procedimento ou cirurgia' },
        { icon: Icons.DollarSign, cls: 'blue', text: '2. Informe o que recebeu', sub: 'Sistema calcula a divergência automaticamente' },
        { icon: Icons.Scale, cls: 'red', text: '3. Acompanhe o ranking', sub: 'Veja quais convênios pagam menos' },
      ]
    },
    {
      title: 'Pronto para começar',
      desc: 'Você está protegido. Registre seu primeiro atendimento e o sistema começa a trabalhar por você.',
      features: [
        { icon: Icons.Sparkles, cls: 'teal', text: 'IA para sugestões financeiras', sub: 'Alertas inteligentes baseados no seu histórico' },
        { icon: Icons.Wallet, cls: 'blue', text: 'Relatórios exportáveis', sub: 'Histórico completo quando precisar' },
        { icon: Icons.Activity, cls: 'red', text: 'Análise por convênio e local', sub: 'Saiba onde perder menos dinheiro' },
      ]
    },
  ];
  const s = steps[step];

  return h('div', { className: 'onboarding-wrap' },
    h('div', { className: 'onboarding-card' },
      h('div', { className: 'ob-header' },
        h('div', { className: 'ob-logo' }, h(Icons.Shield, { width: 28, height: 28 })),
        h('div', { className: 'ob-title' }, 'MedControl'),
        h('div', { className: 'ob-subtitle' }, 'Proteção financeira para médicos')
      ),
      h('div', { className: 'ob-steps' },
        steps.map((_, i) => h('div', { key: i, className: `ob-step-dot ${i === step ? 'active' : ''}` }))
      ),
      h('div', { className: 'ob-step-content', key: step },
        h('div', { className: 'ob-step-title' }, s.title),
        h('div', { className: 'ob-step-desc' }, s.desc),
        h('div', { className: 'ob-features' },
          s.features.map((f, i) => h('div', { key: i, className: 'ob-feature' },
            h('div', { className: `ob-feat-icon ${f.cls}` }, h(f.icon, { width: 18, height: 18 })),
            h('div', null,
              h('div', { className: 'ob-feat-text' }, f.text),
              h('div', { className: 'ob-feat-sub' }, f.sub)
            )
          ))
        )
      ),
      h('div', { style: { display: 'flex', gap: 'var(--sp-3)' } },
        step > 0 && h('button', { className: 'btn btn-secondary', style: { flex: 1 }, onClick: () => setStep(s => s - 1) }, 'Voltar'),
        h('button', {
          className: 'btn btn-primary', style: { flex: 2 },
          onClick: () => step < 2 ? setStep(s => s + 1) : setOnboarding(false)
        }, step < 2 ? 'Continuar' : 'Começar agora', step === 2 && h(Icons.ChevronRight, { width: 16, height: 16 }))
      )
    )
  );
};

/* ── Profile Page ── */
window.ProfilePage = function() {
  const { user, logout } = useApp();
  if (!user) return null;
  const initials = user.name.split(' ').map(w => w[0]).slice(0,2).join('').toUpperCase();

  return h('div', { className: 'page-content fade-in' },
    h('div', { className: 'profile-hero' },
      h('div', { className: 'profile-avatar-lg' }, initials),
      h('div', { className: 'profile-name' }, user.name),
      h('div', { className: 'profile-role' }, user.specialty),
      h('div', { className: 'plan-badge' }, h(Icons.Shield, { width: 12, height: 12 }), 'Plano Premium')
    ),
    h('div', { className: 'card' },
      h('div', { className: 'form-section-title' }, 'Dados Profissionais'),
      h('div', { className: 'profile-fields' },
        h('div', { className: 'profile-field' }, h('span', { className: 'summary-label' }, 'E-mail'), h('span', { className: 'profile-field-value' }, user.email)),
        h('div', { className: 'profile-field' }, h('span', { className: 'summary-label' }, 'CRM'), h('span', { className: 'profile-field-value' }, user.crm || 'CRM/SP 123456')),
        h('div', { className: 'profile-field' }, h('span', { className: 'summary-label' }, 'Especialidade'), h('span', { className: 'profile-field-value' }, user.specialty)),
      ),
      h('button', { className: 'btn btn-secondary btn-block', style: { marginTop: 'var(--sp-6)', color: 'var(--danger)' }, onClick: logout }, 'Sair da Conta')
    )
  );
};

/* ── Settings Page ── */
window.SettingsPage = function() {
  const [dark, setDark] = useState(true);
  const [notifs, setNotifs] = useState(true);

  return h('div', { className: 'page-content fade-in' },
    h('div', { className: 'card', style: { marginBottom: 'var(--sp-4)' } },
      h('div', { className: 'form-section-title' }, 'Preferências'),
      h('div', { className: 'settings-list' },
        h('div', { className: 'settings-item' },
          h('div', null, h('div', { className: 'activity-title' }, 'Modo Escuro'), h('div', { className: 'section-sub' }, 'Otimizado para ambientes clínicos')),
          h('div', { className: `toggle ${dark ? 'on' : ''}`, onClick: () => setDark(!dark) }, h('div', { className: 'toggle-thumb' }))
        ),
        h('div', { className: 'settings-item' },
          h('div', null, h('div', { className: 'activity-title' }, 'Notificações Push'), h('div', { className: 'section-sub' }, 'Alertas de divergência em tempo real')),
          h('div', { className: `toggle ${notifs ? 'on' : ''}`, onClick: () => setNotifs(!notifs) }, h('div', { className: 'toggle-thumb' }))
        )
      )
    ),
    h('div', { className: 'card' },
      h('div', { className: 'form-section-title' }, 'Sobre o MedControl'),
      h('div', { className: 'profile-field' }, h('span', { className: 'summary-label' }, 'Versão'), h('span', { className: 'profile-field-value' }, '3.0.0 "Clinical Dark"')),
      h('div', { className: 'profile-field' }, h('span', { className: 'summary-label' }, 'Suporte'), h('button', { className: 'btn btn-ghost btn-sm' }, 'Contatar suporte'))
    )
  );
};

/* ── Notifications Page ── */
window.NotificationsPage = function() {
  const { notifications, markAllRead, unreadCount } = useApp();
  const typeIcon = t => t === 'alert' ? Icons.AlertTriangle : t === 'success' ? Icons.Check : Icons.Bell;
  const typeClass = t => t === 'alert' ? 'danger' : t === 'success' ? 'success' : 'info';

  return h('div', { className: 'page-content fade-in' },
    h('div', { className: 'section-header' },
      h('div', null,
        h('div', { className: 'section-title' }, 'Centro de Notificações'),
        h('div', { className: 'section-sub' }, `Você tem ${unreadCount} avisos não lidos`)
      ),
      unreadCount > 0 && h('button', { className: 'btn btn-secondary btn-sm', onClick: markAllRead }, 'Marcar todas como lidas')
    ),
    notifications.length === 0 
      ? h('div', { className: 'empty-state card' },
          h('div', { className: 'empty-icon' }, h(Icons.Bell, { width: 28, height: 28 })),
          h('div', { className: 'empty-title' }, 'Tudo em dia'),
          h('div', { className: 'empty-desc' }, 'Você não tem notificações no momento.')
        )
      : h('div', { className: 'notif-page-list' },
          notifications.map(n => h('div', { key: n.id, className: `notif-page-item ${!n.read ? 'unread' : ''}` },
            h('div', { className: `notif-icon-md ${typeClass(n.type)}` }, h(typeIcon(n.type), { width: 18, height: 18 })),
            h('div', { className: 'notif-content-text' },
              h('div', { className: 'notif-item-title' }, n.title),
              h('div', { className: 'notif-item-body' }, n.text),
              h('div', { className: 'notif-item-time' }, n.time)
            ),
            !n.read && h('div', { className: 'notif-unread-dot' })
          ))
        )
  );
};
