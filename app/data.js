// ── Mock Data for MedControl ──
window.MOCK_USER = {
  name: 'Dr. Rafael Mendes',
  initials: 'RM',
  crm: 'CRM/SP 182.456',
  specialty: 'Ortopedia',
  email: 'rafael.mendes@med.com',
  plan: 'Premium'
};

window.LOCATIONS = [
  'Hospital Albert Einstein', 'Hospital Sírio-Libanês', 'Clínica São Lucas',
  'Hospital Santa Catarina', 'Consultório Particular', 'Hospital Beneficência Portuguesa'
];

window.INSURANCES = [
  'Particular', 'Unimed', 'Bradesco Saúde', 'SulAmérica', 'Amil', 'Porto Seguro Saúde', 'Hapvida'
];

window.MOCK_ACTIVITIES = [
  { id: 1, type: 'consulta', date: '2026-03-25', location: 'Hospital Albert Einstein', insurance: 'Unimed', expectedValue: 350, receivedValue: 350, status: 'confirmed', patient: 'Maria S.' },
  { id: 2, type: 'procedimento', date: '2026-03-25', location: 'Clínica São Lucas', insurance: 'Bradesco Saúde', expectedValue: 1200, receivedValue: 900, status: 'divergent', patient: 'João P.' },
  { id: 3, type: 'cirurgia', date: '2026-03-24', location: 'Hospital Sírio-Libanês', insurance: 'SulAmérica', expectedValue: 8500, receivedValue: 8500, status: 'confirmed', patient: 'Ana L.' },
  { id: 4, type: 'consulta', date: '2026-03-24', location: 'Consultório Particular', insurance: 'Particular', expectedValue: 600, receivedValue: 600, status: 'confirmed', patient: 'Carlos M.' },
  { id: 5, type: 'consulta', date: '2026-03-23', location: 'Hospital Albert Einstein', insurance: 'Amil', expectedValue: 350, receivedValue: 0, status: 'pending', patient: 'Lucia R.' },
  { id: 6, type: 'procedimento', date: '2026-03-23', location: 'Hospital Santa Catarina', insurance: 'Porto Seguro Saúde', expectedValue: 2800, receivedValue: 2800, status: 'confirmed', patient: 'Roberto F.' },
  { id: 7, type: 'consulta', date: '2026-03-22', location: 'Clínica São Lucas', insurance: 'Hapvida', expectedValue: 280, receivedValue: 200, status: 'divergent', patient: 'Fernanda G.' },
  { id: 8, type: 'cirurgia', date: '2026-03-21', location: 'Hospital Beneficência Portuguesa', insurance: 'Unimed', expectedValue: 12000, receivedValue: 0, status: 'pending', patient: 'Pedro A.' },
  { id: 9, type: 'consulta', date: '2026-03-21', location: 'Consultório Particular', insurance: 'Particular', expectedValue: 600, receivedValue: 600, status: 'confirmed', patient: 'Sandra V.' },
  { id: 10, type: 'procedimento', date: '2026-03-20', location: 'Hospital Albert Einstein', insurance: 'Bradesco Saúde', expectedValue: 1800, receivedValue: 1500, status: 'divergent', patient: 'Marcos T.' },
  { id: 11, type: 'consulta', date: '2026-03-19', location: 'Hospital Sírio-Libanês', insurance: 'SulAmérica', expectedValue: 400, receivedValue: 400, status: 'confirmed', patient: 'Juliana B.' },
  { id: 12, type: 'procedimento', date: '2026-03-18', location: 'Clínica São Lucas', insurance: 'Amil', expectedValue: 950, receivedValue: 950, status: 'confirmed', patient: 'Ricardo N.' },
  { id: 13, type: 'consulta', date: '2026-03-17', location: 'Hospital Albert Einstein', insurance: 'Unimed', expectedValue: 350, receivedValue: 350, status: 'confirmed', patient: 'Tatiana D.' },
  { id: 14, type: 'cirurgia', date: '2026-03-15', location: 'Hospital Sírio-Libanês', insurance: 'Bradesco Saúde', expectedValue: 15000, receivedValue: 13500, status: 'divergent', patient: 'Henrique C.' },
  { id: 15, type: 'consulta', date: '2026-03-14', location: 'Consultório Particular', insurance: 'Particular', expectedValue: 600, receivedValue: 600, status: 'confirmed', patient: 'Camila O.' },
];

window.MOCK_NOTIFICATIONS = [
  { id: 1, type: 'alert', title: 'Divergência detectada', text: 'O procedimento de João P. no dia 25/03 teve valor divergente: esperado R$1.200, recebido R$900.', time: '2h atrás', read: false },
  { id: 2, type: 'alert', title: 'Pagamento pendente', text: 'A cirurgia de Pedro A. no Hospital Beneficência Portuguesa (R$12.000) ainda não foi paga.', time: '5h atrás', read: false },
  { id: 3, type: 'reminder', title: 'Lembrete de registro', text: 'Você teve consultas hoje? Não esqueça de registrar suas atividades.', time: '8h atrás', read: false },
  { id: 4, type: 'info', title: 'Relatório mensal disponível', text: 'O relatório de fevereiro/2026 está pronto para download.', time: '1 dia atrás', read: true },
  { id: 5, type: 'success', title: 'Pagamento confirmado', text: 'O pagamento de R$8.500 referente à cirurgia de Ana L. foi confirmado.', time: '1 dia atrás', read: true },
  { id: 6, type: 'alert', title: 'Divergência detectada', text: 'A consulta de Fernanda G. no dia 22/03 teve valor divergente: esperado R$280, recebido R$200.', time: '2 dias atrás', read: true },
];

window.MOCK_UPLOADS = [
  { id: 1, name: 'Relatório_Unimed_Mar2026.pdf', size: '2.4 MB', date: '25/03/2026', status: 'processing' },
  { id: 2, name: 'Demonstrativo_Bradesco_Fev2026.pdf', size: '1.8 MB', date: '20/03/2026', status: 'confirmed' },
  { id: 3, name: 'Nota_Hospital_Einstein_Mar2026.pdf', size: '890 KB', date: '18/03/2026', status: 'confirmed' },
];

window.MONTHLY_DATA = {
  labels: ['Out', 'Nov', 'Dez', 'Jan', 'Fev', 'Mar'],
  expected: [42000, 38000, 51000, 44000, 47000, 45880],
  received: [39500, 37200, 48000, 42800, 45100, 30800]
};

window.SOURCE_DATA = {
  labels: ['H. Einstein', 'H. Sírio', 'Clínica S. Lucas', 'Particular', 'Outros'],
  values: [12500, 23900, 4430, 1800, 3250],
  colors: ['#3B82F6', '#8B5CF6', '#06B6D4', '#10B981', '#F59E0B']
};

// Helper functions
window.formatCurrency = (v) => 'R$ ' + Number(v).toLocaleString('pt-BR', { minimumFractionDigits: 2 });
window.formatDate = (d) => {
  const parts = d.split('-');
  return parts[2] + '/' + parts[1];
};
window.typeLabel = (t) => t === 'consulta' ? 'Consulta' : t === 'procedimento' ? 'Procedimento' : 'Cirurgia';
window.statusLabel = (s) => s === 'confirmed' ? 'Confirmado' : s === 'pending' ? 'Pendente' : 'Divergente';
