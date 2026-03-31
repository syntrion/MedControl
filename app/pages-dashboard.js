// ── Dashboard Page ──
const { useEffect, useMemo, useRef } = React;
const h = React.createElement;

window.DashboardPage = function() {
  const { totals, activities, insuranceRanking, navigate, user, fmtCurrency } = useApp();
  const chartRef = useRef(null);
  const chartInstanceRef = useRef(null);
  const donutRef = useRef(null);
  const donutInstanceRef = useRef(null);

  const hasData = activities.length > 0;

  // Dados do gráfico de barras mensais
  const monthlyData = useMemo(() => {
    const months = {};
    activities.forEach(a => {
      const m = a.date ? a.date.slice(0, 7) : 'N/A';
      if (!months[m]) months[m] = { expected: 0, received: 0 };
      months[m].expected += a.expectedValue || 0;
      months[m].received += a.receivedValue || 0;
    });
    const keys = Object.keys(months).sort().slice(-6);
    return {
      labels: keys.map(k => { const [y, m] = k.split('-'); return `${m}/${y.slice(2)}`; }),
      expected: keys.map(k => months[k].expected),
      received: keys.map(k => months[k].received),
    };
  }, [activities]);

  // Donut por tipo
  const typeData = useMemo(() => {
    const counts = { consulta: 0, procedimento: 0, cirurgia: 0 };
    activities.forEach(a => { if (counts[a.type] !== undefined) counts[a.type]++; });
    return counts;
  }, [activities]);

  useEffect(() => {
    if (!hasData) return;
    if (chartInstanceRef.current) chartInstanceRef.current.destroy();
    if (!chartRef.current) return;
    chartInstanceRef.current = new Chart(chartRef.current, {
      type: 'bar',
      data: {
        labels: monthlyData.labels,
        datasets: [
          { label: 'Esperado', data: monthlyData.expected, backgroundColor: 'rgba(77,159,255,0.25)', borderColor: '#4D9FFF', borderWidth: 2, borderRadius: 6 },
          { label: 'Recebido', data: monthlyData.received, backgroundColor: 'rgba(0,212,170,0.30)', borderColor: '#00D4AA', borderWidth: 2, borderRadius: 6 },
        ]
      },
      options: {
        responsive: true,
        animation: { duration: 1200, easing: 'easeOutQuart' },
        maintainAspectRatio: false,
        plugins: { legend: { labels: { color: '#8896B3', font: { family: 'DM Sans', size: 12 }, boxWidth: 10 } } },
        scales: {
          x: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: '#4A5578', font: { family: 'DM Sans', size: 11 } } },
          y: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: '#4A5578', font: { family: 'DM Sans', size: 11 }, callback: v => 'R$' + (v/1000).toFixed(0) + 'k' } },
        }
      }
    });
    return () => { if (chartInstanceRef.current) chartInstanceRef.current.destroy(); };
  }, [monthlyData, hasData]);

  useEffect(() => {
    if (!hasData) return;
    if (donutInstanceRef.current) donutInstanceRef.current.destroy();
    if (!donutRef.current) return;
    donutInstanceRef.current = new Chart(donutRef.current, {
      type: 'doughnut',
      data: {
        labels: ['Consultas', 'Procedimentos', 'Cirurgias'],
        datasets: [{ data: [typeData.consulta, typeData.procedimento, typeData.cirurgia], backgroundColor: ['#4D9FFF','#9D7AFF','#FFB020'], borderWidth: 0, hoverOffset: 4 }]
      },
      options: {
        responsive: true, maintainAspectRatio: false, cutout: '72%',
        plugins: { legend: { position: 'bottom', labels: { color: '#8896B3', font: { family: 'DM Sans', size: 11 }, boxWidth: 8, padding: 12 } } }
      }
    });
    return () => { if (donutInstanceRef.current) donutInstanceRef.current.destroy(); };
  }, [typeData, hasData]);

  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Bom dia' : hour < 18 ? 'Boa tarde' : 'Boa noite';

  return h('div', { className: 'page-content fade-in' },
    h('div', { style: { marginBottom: 'var(--sp-6)' } },
      h('div', { style: { fontSize: 'var(--fs-sm)', color: 'var(--text-muted)', marginBottom: 4 } }, `${greeting}, ${user?.name?.split('@')[0] || 'doutor'}!`),
      h('div', { style: { fontFamily: 'var(--font-display)', fontSize: 'var(--fs-2xl)', fontWeight: 800, letterSpacing: '-0.03em' } },
        hasData ? 'Resumo do período' : 'Comece registrando'
      )
    ),

    h('div', { className: 'kpi-grid' },
      h('div', { className: 'kpi-card teal' },
        h('div', { className: 'kpi-icon teal' }, h(Icons.TrendingUp, { width: 17, height: 17 })),
        h('div', { className: 'kpi-label' }, 'Total esperado'),
        h('div', { className: 'kpi-value' }, fmtCurrency(totals.expected)),
        h('div', { className: 'kpi-sub up' }, `${totals.total} atend.`)
      ),
      h('div', { className: 'kpi-card blue' },
        h('div', { className: 'kpi-icon blue' }, h(Icons.DollarSign, { width: 17, height: 17 })),
        h('div', { className: 'kpi-label' }, 'Total recebido'),
        h('div', { className: 'kpi-value' }, fmtCurrency(totals.received)),
        totals.expected > 0 && h('div', { className: `kpi-sub ${totals.received >= totals.expected ? 'up' : 'down'}` },
          `${totals.expected > 0 ? Math.round((totals.received/totals.expected)*100) : 0}% do esperado`
        )
      ),
      h('div', { className: 'kpi-card red' },
        h('div', { className: 'kpi-icon red' }, h(Icons.AlertTriangle, { width: 17, height: 17 })),
        h('div', { className: 'kpi-label' }, 'Prejuízo total'),
        h('div', { className: 'kpi-value', style: { color: totals.lost > 0 ? 'var(--danger)' : 'var(--accent)' } }, fmtCurrency(totals.lost)),
        h('div', { className: `kpi-sub ${totals.divergentCount > 0 ? 'down' : 'up'}` }, `${totals.divergentCount} divergentes`)
      ),
      h('div', { className: 'kpi-card amber' },
        h('div', { className: 'kpi-icon amber' }, h(Icons.Activity, { width: 17, height: 17 })),
        h('div', { className: 'kpi-label' }, 'Pendentes'),
        h('div', { className: 'kpi-value' }, totals.pendingCount),
        h('div', { className: `kpi-sub ${totals.pendingCount > 0 ? 'warn' : 'up'}` },
          totals.pendingCount > 0 ? `${fmtCurrency(activities.filter(a => a.status === 'pending').reduce((s,a) => s + a.expectedValue, 0))} a receber` : 'Tudo recebido'
        )
      )
    ),

    totals.lost > 0 && h('div', { className: 'alert-loss' },
      h('div', { className: 'alert-loss-icon' }, h(Icons.AlertTriangle, { width: 21, height: 21 })),
      h('div', { className: 'alert-loss-body' },
        h('div', { className: 'alert-loss-title' }, 'Atenção: você está perdendo dinheiro'),
        h('div', { className: 'alert-loss-desc' }, `${totals.divergentCount} atendimento(s) com valor divergente. Reivindique o que é seu.`)
      ),
      h('div', { className: 'alert-loss-value' }, `- ${fmtCurrency(totals.lost)}`),
      h('button', { className: 'btn btn-danger btn-sm', style: { flexShrink: 0 }, onClick: () => navigate('audit') }, 'Ver auditoria')
    ),

    hasData ? h('div', { className: 'charts-grid' },
      h('div', { className: 'chart-card' },
        h('div', { className: 'chart-header' },
          h('div', { className: 'chart-title' }, 'Evolução Financeira'),
          h('div', { className: 'badge badge-info' }, 'Últimos 6 meses')
        ),
        h('div', { className: 'chart-container' }, h('canvas', { ref: chartRef }))
      ),
      h('div', { className: 'chart-card' },
        h('div', { className: 'chart-header' },
          h('div', { className: 'chart-title' }, 'Por Tipo')
        ),
        h('div', { className: 'chart-container' }, h('canvas', { ref: donutRef }))
      )
    ) : h('div', { className: 'empty-state card fade-in' },
      h('div', { className: 'empty-icon' }, h(Icons.List, { width: 28, height: 28 })),
      h('div', { className: 'empty-title' }, 'Nenhuma atividade registrada'),
      h('div', { className: 'empty-desc' }, 'Registre suas consultas e procedimentos para visualizar os gráficos e análises financeiras.'),
      h('button', { className: 'btn btn-primary', onClick: () => navigate('register') },
        h(Icons.Plus, { width: 16, height: 16 }), 'Registrar primeiro atendimento'
      )
    )
  );
};
