// ── Shared Components ──
const { useState, useEffect, useRef } = React;
var h = React.createElement;

/* ── Toast Notification ── */
window.Toast = function() {
  const { toast } = useApp();
  if (!toast) return null;
  const icons = { success: Icons.Check, error: Icons.X, info: Icons.Bell, warning: Icons.AlertTriangle };
  const Icon = icons[toast.type] || Icons.Check;
  return h('div', { className: 'toast-wrap', key: toast.id },
    h('div', { className: 'toast' },
      h('div', { className: `toast-icon ${toast.type}` }, h(Icon, { width: 13, height: 13 })),
      h('span', null, toast.message)
    )
  );
};

/* ── Status Badge ── */
window.StatusBadge = function({ status }) {
  const map = {
    confirmed: { label: 'Pago', cls: 'badge-success' },
    pending:   { label: 'Pendente', cls: 'badge-warning' },
    divergent: { label: 'Divergente', cls: 'badge-danger' },
  };
  const s = map[status] || map.pending;
  return h('span', { className: `badge ${s.cls}` },
    h('span', { className: 'badge-dot' }), s.label
  );
};

/* ── Sidebar ── */
window.Sidebar = function() {
  const { page, navigate, unreadCount, sidebarOpen, setSidebarOpen, user, logout } = useApp();
  const initials = user ? user.name.split(' ').map(w => w[0]).slice(0,2).join('').toUpperCase() : '??';

  const nav = [
    { id: 'dashboard',    icon: Icons.Home,      label: 'Dashboard' },
    { id: 'register',     icon: Icons.Plus,      label: 'Registrar' },
    { id: 'activities',   icon: Icons.List,      label: 'Atividades' },
    { id: 'audit',        icon: Icons.Shield,    label: 'Auditoria' },
    { id: 'reports',      icon: Icons.FileText,  label: 'Relatórios' },
  ];
  const bottom = [
    { id: 'notifications', icon: Icons.Bell,     label: 'Notificações', badge: unreadCount > 0 ? unreadCount : null },
    { id: 'profile',       icon: Icons.User,      label: 'Perfil' },
    { id: 'settings',      icon: Icons.Settings,  label: 'Configurações' },
  ];

  return h(React.Fragment, null,
    sidebarOpen && h('div', { className: 'sidebar-overlay', onClick: () => setSidebarOpen(false) }),
    h('aside', { className: `sidebar ${sidebarOpen ? 'open' : ''}` },
      h('div', { className: 'sidebar-brand' },
        h('div', { className: 'brand-mark' }, h(Icons.Shield, { width: 18, height: 18 })),
        h('div', { className: 'brand-text' },
          h('div', { className: 'brand-name' }, 'MedControl'),
          h('div', { className: 'brand-tag' }, 'Proteção Financeira')
        )
      ),
      h('nav', { className: 'sidebar-nav' },
        h('div', { className: 'sidebar-section-label' }, 'Principal'),
        nav.map(item => h('button', {
          key: item.id, className: `nav-item ${page === item.id ? 'active' : ''}`,
          onClick: () => navigate(item.id)
        },
          h(item.icon, { width: 17, height: 17 }),
          item.label,
          item.badge && h('span', { className: 'nav-badge' }, item.badge)
        )),
        h('div', { className: 'sidebar-section-label' }, 'Conta'),
        bottom.map(item => h('button', {
          key: item.id, className: `nav-item ${page === item.id ? 'active' : ''}`,
          onClick: () => navigate(item.id)
        },
          h(item.icon, { width: 17, height: 17 }),
          item.label,
          item.badge && h('span', { className: 'nav-badge' }, item.badge)
        ))
      ),
      h('div', { className: 'sidebar-footer' },
        h('div', { className: 'user-avatar' }, initials),
        h('div', { className: 'user-info' },
          h('div', { className: 'user-name' }, user?.name || 'Usuário'),
          h('div', { className: 'user-role' }, user?.specialty || 'Médico')
        ),
        h('button', { className: 'btn btn-ghost btn-sm btn-icon', onClick: logout, title: 'Sair' },
          h(Icons.LogIn || Icons.Activity, { width: 16, height: 16 })
        )
      )
    )
  );
};

/* ── Topbar ── */
window.Topbar = function({ title, subtitle }) {
  const { setSidebarOpen, unreadCount } = useApp();
  return h('header', { className: 'topbar' },
    h('div', { className: 'topbar-left' },
      h('button', { className: 'topbar-btn menu-btn', onClick: () => setSidebarOpen(v => !v) },
        h(Icons.Menu, { width: 17, height: 17 })
      ),
      h('div', { className: 'topbar-titles' },
        h('div', { className: 'topbar-title' }, title),
        subtitle && h('div', { className: 'topbar-subtitle' }, subtitle)
      )
    ),
    h('div', { className: 'topbar-right' },
      h('button', { className: 'topbar-btn', onClick: () => window.useApp().setNotifPanelOpen(v => !v) },
        h(Icons.Bell, { width: 17, height: 17 }),
        unreadCount > 0 && h('span', { className: 'notif-dot' })
      )
    )
  );
};

/* ── Mobile Nav ── */
window.MobileNav = function() {
  const { page, navigate, unreadCount } = useApp();
  const items = [
    { id: 'dashboard',  icon: Icons.Home,    label: 'Início' },
    { id: 'activities', icon: Icons.List,    label: 'Lista' },
    { id: 'register',   icon: Icons.Plus,    label: 'Registrar' },
    { id: 'audit',      icon: Icons.Shield,  label: 'Auditoria' },
    { id: 'notifications', icon: Icons.Bell, label: 'Alertas', badge: unreadCount > 0 },
  ];
  return h('nav', { className: 'mobile-nav' },
    h('div', { className: 'mobile-nav-inner' },
      items.map(item => h('button', {
        key: item.id,
        className: `mobile-nav-item ${page === item.id ? 'active' : ''}`,
        onClick: () => navigate(item.id)
      },
        h('span', { className: 'mn-pip' }),
        h(item.icon, { width: 22, height: 22 }),
        h('span', { style: { fontSize: '10px' } }, item.label),
        item.badge && h('span', { className: 'mobile-badge' })
      ))
    )
  );
};

/* ── Notification Panel ── */
window.NotificationPanel = function() {
  const { notifPanelOpen, setNotifPanelOpen, notifications, unreadCount, markAllRead } = useApp();
  if (!notifPanelOpen) return null;
  const typeIcon = t => t === 'alert' ? Icons.AlertTriangle : t === 'success' ? Icons.Check : Icons.Bell;
  const typeClass = t => t === 'alert' ? 'danger' : t === 'success' ? 'success' : 'info';
  return h(React.Fragment, null,
    h('div', { className: 'notif-overlay', onClick: () => setNotifPanelOpen(false) }),
    h('div', { className: 'notif-panel' },
      h('div', { className: 'notif-panel-header' },
        h('span', { className: 'notif-panel-title' }, 'Notificações'),
        unreadCount > 0 && h('button', { className: 'btn btn-ghost btn-sm', onClick: markAllRead },
          h(Icons.Check, { width: 13, height: 13 }), 'Marcar lidas'
        )
      ),
      notifications.length === 0
        ? h('div', { style: { padding: 'var(--sp-6)', textAlign: 'center', color: 'var(--text-muted)', fontSize: 'var(--fs-sm)' } }, 'Nenhuma notificação')
        : h('div', { className: 'notif-list' },
          notifications.slice(0, 8).map(n => {
            const Ic = typeIcon(n.type);
            return h('div', { key: n.id, className: `notif-item ${!n.read ? 'unread' : ''}` },
              h('div', { className: `notif-icon-sm ${typeClass(n.type)}` }, h(Ic, { width: 14, height: 14 })),
              h('div', { className: 'notif-content-text' },
                h('div', { className: 'notif-item-title' }, n.title),
                h('div', { className: 'notif-item-body' }, n.text),
                h('div', { className: 'notif-item-time' }, n.time)
              ),
              !n.read && h('div', { className: 'notif-unread-dot' })
            );
          })
        )
    )
  );
};

/* ── Activity Detail Modal ── */
window.ActivityDetailModal = function() {
  const { selectedActivity: a, activityDetailOpen, closeActivityDetail, updateActivityValues, fmtCurrency, fmtDate, typeLabel } = useApp();
  const [editReceived, setEditReceived] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (a) setEditReceived(a.receivedValue != null ? String(a.receivedValue) : '');
  }, [a]);

  if (!activityDetailOpen || !a) return null;

  const diff = (a.expectedValue || 0) - (parseFloat(editReceived) || 0);
  const isDivergent = Math.abs(diff) > 0.01 && parseFloat(editReceived) > 0;

  const handleSave = async () => {
    setSaving(true);
    await updateActivityValues(a.id, parseFloat(editReceived) || 0);
    setSaving(false);
    closeActivityDetail();
  };

  return h('div', { className: 'modal-backdrop', onClick: closeActivityDetail },
    h('div', { className: 'modal-sheet', onClick: e => e.stopPropagation() },
      h('div', { className: 'modal-handle' }),
      h('div', { className: 'modal-header' },
        h('div', null,
          h('div', { className: 'modal-title' }, typeLabel(a.type)),
          h('div', { style: { marginTop: 4 } }, h(StatusBadge, { status: a.status }))
        ),
        h('button', { className: 'modal-close', onClick: closeActivityDetail }, h(Icons.X, { width: 16, height: 16 }))
      ),
      h('div', { className: 'detail-grid' },
        h('div', { className: 'detail-field' }, h('span', { className: 'detail-label' }, 'Paciente'), h('span', { className: 'detail-value' }, a.patient || '—')),
        h('div', { className: 'detail-field' }, h('span', { className: 'detail-label' }, 'Data'), h('span', { className: 'detail-value' }, fmtDate(a.date))),
        h('div', { className: 'detail-field' }, h('span', { className: 'detail-label' }, 'Convênio'), h('span', { className: 'detail-value' }, a.insurance)),
        h('div', { className: 'detail-field' }, h('span', { className: 'detail-label' }, 'Local'), h('span', { className: 'detail-value' }, a.location)),
        h('div', { className: 'detail-field' }, h('span', { className: 'detail-label' }, 'Valor esperado'), h('span', { className: 'detail-value', style: { color: 'var(--info)' } }, fmtCurrency(a.expectedValue))),
      ),
      a.status === 'divergent' && h('div', { className: 'divergence-box' },
        h('div', { className: 'divergence-label' }, '⚠ Divergência detectada'),
        h('div', { className: 'divergence-row' }, h('span', null, 'Esperado'), h('span', { style: { fontWeight: 700 } }, fmtCurrency(a.expectedValue))),
        h('div', { className: 'divergence-row' }, h('span', null, 'Recebido'), h('span', { style: { fontWeight: 700 } }, fmtCurrency(a.receivedValue))),
        h('div', { className: 'divergence-loss' }, `- ${fmtCurrency(Math.abs(a.receivedValue - a.expectedValue))}`)
      ),
      h('div', { className: 'form-group', style: { marginBottom: 'var(--sp-5)' } },
        h('label', { className: 'form-label' }, 'Atualizar valor recebido (R$)'),
        h('input', {
          className: 'form-input', type: 'number', min: 0, step: '0.01',
          value: editReceived, placeholder: '0,00',
          onChange: e => setEditReceived(e.target.value)
        }),
        isDivergent && h('div', { className: 'form-helper', style: { color: 'var(--danger)' } }, `Diferença: - ${fmtCurrency(diff)}`)
      ),
      h('button', {
        className: `btn btn-primary btn-block btn-lg ${saving ? 'loading' : ''}`,
        onClick: handleSave,
      },
        saving ? h('div', { className: 'btn-spinner' }) : h(Icons.Check, { width: 17, height: 17 }),
        saving ? 'Salvando...' : 'Salvar alterações'
      )
    )
  );
};
