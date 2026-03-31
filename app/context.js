const { createContext, useContext, useState, useCallback, useMemo, useEffect, useRef } = React;
var h = React.createElement;

const INSURANCES = [
  'Particular','Unimed','Bradesco Saúde','SulAmérica',
  'Amil','Porto Seguro Saúde','Hapvida','Notredame','Prevent Senior','Cassi'
];
const LOCATIONS_DEFAULT = [
  'Hospital Albert Einstein','Hospital Sírio-Libanês','Clínica São Lucas',
  'Hospital Santa Catarina','Consultório Particular','Hospital Beneficência Portuguesa'
];

const fmtCurrency = v => 'R$\u00A0' + Number(v || 0).toLocaleString('pt-BR', { minimumFractionDigits: 2 });
const fmtDate = d => {
  if (!d) return '';
  const [y, m, day] = d.split('-');
  return `${day}/${m}/${y}`;
};
const typeLabel = t => ({ consulta:'Consulta', procedimento:'Procedimento', cirurgia:'Cirurgia' })[t] || t;
const statusAuto = (expected, received) => {
  if (received === 0 || received === undefined) return 'pending';
  if (Math.abs(expected - received) < 0.01) return 'confirmed';
  return 'divergent';
};

const AppContext = createContext(null);

const api = {
  fetchActivities: async () => [],
  createActivity: async (act) => ({ ...act, id: Date.now() }),
  updateActivity: async (id, data) => ({ id, ...data }),
  login: async (email, pass) => {
    await new Promise(r => setTimeout(r, 900));
    if (!email || !pass) throw new Error('Preencha todos os campos');
    return { id: '1', name: email.split('@')[0], email, specialty: 'Médico', crm: 'CRM/XX 000000' };
  },
};

window.AppProvider = function AppProvider({ children }) {
  const [user, setUser] = useState(null);
  const [onboarding, setOnboarding] = useState(false);
  const [page, setPage] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notifPanelOpen, setNotifPanelOpen] = useState(false);
  const [activities, setActivities] = useState([]);
  const [locations, setLocations] = useState(LOCATIONS_DEFAULT);
  const [notifications, setNotifications] = useState([]);
  const [selectedActivity, setSelectedActivity] = useState(null);
  const [activityDetailOpen, setActivityDetailOpen] = useState(false);
  const [toast, setToast] = useState(null);

  const unreadCount = useMemo(() => notifications.filter(n => !n.read).length, [notifications]);

  const totals = useMemo(() => {
    const expected  = activities.reduce((s, a) => s + (a.expectedValue || 0), 0);
    const received  = activities.reduce((s, a) => s + (a.receivedValue || 0), 0);
    const divergent = activities.filter(a => a.status === 'divergent');
    const pending   = activities.filter(a => a.status === 'pending');
    return {
      expected, received,
      lost: expected - received,
      divergentCount: divergent.length,
      pendingCount:   pending.length,
      total:          activities.length,
    };
  }, [activities]);

  const insuranceRanking = useMemo(() => {
    const map = {};
    activities.forEach(a => {
      if (!map[a.insurance]) map[a.insurance] = { name: a.insurance, expected: 0, received: 0, count: 0 };
      map[a.insurance].expected += a.expectedValue || 0;
      map[a.insurance].received += a.receivedValue || 0;
      map[a.insurance].count++;
    });
    return Object.values(map)
      .map(r => ({ ...r, lost: r.expected - r.received, rate: r.expected > 0 ? (r.received / r.expected) * 100 : 100 }))
      .sort((a, b) => a.rate - b.rate);
  }, [activities]);

  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type, id: Date.now() });
    setTimeout(() => setToast(null), 3500);
  }, []);

  const navigate = useCallback((p) => {
    setPage(p); setSidebarOpen(false); setNotifPanelOpen(false);
  }, []);

  const login = useCallback(async (email, pass) => {
    const u = await api.login(email, pass);
    setUser(u);
    const seen = localStorage.getItem('mc_onb_seen');
    if (!seen) { setOnboarding(true); localStorage.setItem('mc_onb_seen', '1'); }
  }, []);

  const logout = useCallback(() => {
    setUser(null); setActivities([]); setNotifications([]);
    setPage('dashboard');
  }, []);

  const addActivity = useCallback(async (form) => {
    const status = statusAuto(form.expectedValue, form.receivedValue);
    const act = await api.createActivity({ ...form, status });
    setActivities(prev => [act, ...prev]);
    if (status === 'divergent') {
      const diff = (form.expectedValue || 0) - (form.receivedValue || 0);
      setNotifications(prev => [{
        id: Date.now(), type: 'alert',
        title: 'Divergência detectada',
        text: `${typeLabel(form.type)} de ${form.patient || 'paciente'} — diferença de ${fmtCurrency(diff)}.`,
        time: 'agora', read: false,
      }, ...prev]);
    } else if (status === 'pending') {
      setNotifications(prev => [{
        id: Date.now(), type: 'reminder',
        title: 'Pagamento pendente',
        text: `${typeLabel(form.type)} de ${form.patient || 'paciente'} aguarda pagamento de ${fmtCurrency(form.expectedValue)}.`,
        time: 'agora', read: false,
      }, ...prev]);
    }
    showToast('Atividade registrada!');
  }, [showToast]);

  const updateActivityValues = useCallback(async (id, receivedValue) => {
    setActivities(prev => prev.map(a => {
      if (a.id !== id) return a;
      const status = statusAuto(a.expectedValue, receivedValue);
      return { ...a, receivedValue, status };
    }));
    showToast('Valores atualizados!');
  }, [showToast]);

  const markAllRead = useCallback(() => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  }, []);

  const openActivityDetail = useCallback((a) => {
    setSelectedActivity(a); setActivityDetailOpen(true);
  }, []);
  const closeActivityDetail = useCallback(() => {
    setActivityDetailOpen(false); setTimeout(() => setSelectedActivity(null), 300);
  }, []);

  return h(AppContext.Provider, {
    value: {
      user, login, logout,
      onboarding, setOnboarding,
      page, navigate,
      activities, addActivity, updateActivityValues,
      notifications, unreadCount, markAllRead,
      sidebarOpen, setSidebarOpen,
      notifPanelOpen, setNotifPanelOpen,
      selectedActivity, activityDetailOpen, openActivityDetail, closeActivityDetail,
      toast, showToast,
      totals, insuranceRanking,
      locations, setLocations,
      INSURANCES, fmtCurrency, fmtDate, typeLabel
    }
  }, children);
}

window.useApp = function useApp() { return useContext(AppContext); };
