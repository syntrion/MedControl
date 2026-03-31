// ── Reports Page ──
const { useMemo } = React;
const h = React.createElement;

window.ReportsPage = function() {
  const { activities, totals, insuranceRanking, fmtCurrency } = useApp();

  return h('div', { className: 'page-content fade-in' },
    h('div', { className: 'section-header' },
      h('div', null,
        h('div', { className: 'section-title' }, 'Relatórios Consolidados'),
        h('div', { className: 'section-sub' }, 'Análise de performance por convênio')
      ),
      h('button', { className: 'btn btn-secondary btn-sm', onClick: () => window.print() },
        h(Icons.Download, { width: 14, height: 14 }), 'Exportar PDF'
      )
    ),

    h('div', { className: 'report-table' },
      h('div', { className: 'report-table-header' },
        h('div', null, 'Convênio'),
        h('div', null, 'Qtde'),
        h('div', null, 'Esperado'),
        h('div', null, 'Recebido'),
        h('div', null, 'Taxa de Glosa')
      ),
      insuranceRanking.length === 0
        ? h('div', { className: 'card', style: { textAlign: 'center', padding: 'var(--sp-10)' } }, 'Nenhum dado disponível')
        : insuranceRanking.map(r => {
            const glosa = 100 - r.rate;
            return h('div', { key: r.name, className: 'report-table-row' },
              h('div', { className: 'report-name' }, r.name),
              h('div', null, h('span', { className: 'report-count' }, r.count)),
              h('div', null, fmtCurrency(r.expected)),
              h('div', null, fmtCurrency(r.received)),
              h('div', { className: 'rate-bar' },
                h('div', { className: 'rate-bg' }, h('div', { className: 'rate-fill', style: { width: `${glosa}%`, background: glosa > 10 ? 'var(--danger)' : glosa > 2 ? 'var(--warning)' : 'var(--accent)' } })),
                h('div', { className: 'rate-label', style: { color: glosa > 5 ? 'var(--danger)' : 'var(--text-secondary)' } }, `${glosa.toFixed(1)}%`)
              )
            );
          })
    ),

    h('div', { className: 'card', style: { marginTop: 'var(--sp-6)' } },
      h('div', { className: 'form-section-title' }, 'Resumo Geral'),
      h('div', { className: 'detail-grid' },
        h('div', { className: 'detail-field' }, h('span', { className: 'detail-label' }, 'Total de Atendimentos'), h('span', { className: 'detail-value' }, totals.total)),
        h('div', { className: 'detail-field' }, h('span', { className: 'detail-label' }, 'Ticket Médio'), h('span', { className: 'detail-value' }, fmtCurrency(totals.expected / (totals.total || 1)))),
        h('div', { className: 'detail-field' }, h('span', { className: 'detail-label' }, 'Eficiência de Recebimento'), h('span', { className: 'detail-value', style: { color: 'var(--accent)' } }, `${(totals.expected > 0 ? (totals.received/totals.expected)*100 : 100).toFixed(1)}%`)),
        h('div', { className: 'detail-field' }, h('span', { className: 'detail-label' }, 'Divergência Total'), h('span', { className: 'detail-value', style: { color: 'var(--danger)' } }, fmtCurrency(totals.lost))),
      )
    )
  );
};
