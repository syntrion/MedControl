// ── Audit Page ──
const { useMemo } = React;
const h = React.createElement;

window.AuditPage = function() {
  const { activities, totals, insuranceRanking, openActivityDetail, fmtCurrency, fmtDate, typeLabel } = useApp();

  const divergent = useMemo(() => activities.filter(a => a.status === 'divergent'), [activities]);
  const pending = useMemo(() => activities.filter(a => a.status === 'pending'), [activities]);

  return h('div', { className: 'page-content fade-in' },
    h('div', { className: 'audit-header' },
      h('div', { className: 'audit-kpis' },
        h('div', { className: 'audit-kpi' },
          h('div', { className: 'audit-kpi-value', style: { color: 'var(--danger)' } }, fmtCurrency(totals.lost)),
          h('div', { className: 'audit-kpi-label' }, 'Recuperável')
        ),
        h('div', { className: 'audit-kpi' },
          h('div', { className: 'audit-kpi-value' }, divergent.length),
          h('div', { className: 'audit-kpi-label' }, 'Divergências')
        ),
        h('div', { className: 'audit-kpi' },
          h('div', { className: 'audit-kpi-value' }, pending.length),
          h('div', { className: 'audit-kpi-label' }, 'Pendentes')
        )
      )
    ),

    h('div', { className: 'section-header' },
      h('div', { className: 'section-title' }, 'Divergências Críticas')
    ),

    divergent.length === 0 
      ? h('div', { className: 'alert-ok' }, 
          h(Icons.Check, { width: 18, height: 18, style: { color: 'var(--accent)' } }),
          h('span', { style: { fontSize: 'var(--fs-sm)', fontWeight: 600 } }, 'Nenhum valor divergente encontrado no momento.')
        )
      : h('div', { className: 'activity-list', style: { marginBottom: 'var(--sp-8)' } },
          divergent.map(a => {
            const diff = (a.expectedValue || 0) - (a.receivedValue || 0);
            return h('div', { key: a.id, className: 'activity-item', onClick: () => openActivityDetail(a) },
              h('div', { className: `activity-type-icon ${a.type}` }, h(Icons.AlertTriangle, { width: 19, height: 19 })),
              h('div', { className: 'activity-info' },
                h('div', { className: 'activity-title' }, a.patient),
                h('div', { className: 'activity-meta' }, h('span', null, a.insurance), h('span', { className: 'activity-meta-dot' }), h('span', null, fmtDate(a.date)))
              ),
              h('div', { className: 'activity-values' },
                h('div', { className: 'activity-expected', style: { color: 'var(--danger)' } }, `- ${fmtCurrency(diff)}`),
                h('div', { className: 'activity-meta' }, 'perda detectada')
              ),
              h(Icons.ChevronRight, { width: 16, height: 16 })
            );
          })
        ),

    h('div', { className: 'section-header' },
      h('div', { className: 'section-title' }, 'Ranking de Perdas por Convênio')
    ),
    h('div', { className: 'insurance-rank card' },
      insuranceRanking.length === 0 
        ? h('div', { style: { textAlign: 'center', color: 'var(--text-muted)' } }, 'Sem dados para o ranking')
        : insuranceRanking.slice(0, 5).map((r, i) => h('div', { key: r.name, className: 'rank-item' },
            h('div', { className: `rank-pos ${r.rate < 90 ? 'bad' : r.rate < 98 ? 'warn' : 'ok'}` }, i + 1),
            h('div', { className: 'rank-name' }, r.name),
            h('div', { className: 'rank-bar-wrap' },
              h('div', { className: 'rank-bar-bg' }, h('div', { className: 'rank-bar-fill', style: { width: `${r.rate}%`, background: r.rate < 90 ? 'var(--danger)' : r.rate < 98 ? 'var(--warning)' : 'var(--accent)' } })),
              h('div', { className: 'rank-pct' }, `${Math.round(r.rate)}% pago`)
            ),
            r.lost > 0 && h('div', { className: 'rank-lost' }, `- ${fmtCurrency(r.lost)}`)
          ))
    )
  );
};
