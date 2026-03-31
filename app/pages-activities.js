// ── Activities Page ──
const { useState, useMemo } = React;
const h = React.createElement;

window.ActivitiesPage = function() {
  const { activities, openActivityDetail, INSURANCES, locations, fmtCurrency, fmtDate, typeLabel } = useApp();
  const [filter, setFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const filtered = useMemo(() => {
    return activities.filter(a => {
      const matchText = (a.patient || '').toLowerCase().includes(filter.toLowerCase()) || 
                       (a.insurance || '').toLowerCase().includes(filter.toLowerCase());
      const matchStatus = statusFilter === 'all' || a.status === statusFilter;
      return matchText && matchStatus;
    });
  }, [activities, filter, statusFilter]);

  return h('div', { className: 'page-content fade-in' },
    h('div', { className: 'section-header' },
      h('div', null,
        h('div', { className: 'section-title' }, 'Histórico de Atividades'),
        h('div', { className: 'section-sub' }, `${filtered.length} registro(s) encontrado(s)`)
      )
    ),

    h('div', { className: 'filters-bar' },
      h('div', { className: 'search-box' },
        h(Icons.Search, { width: 16, height: 16 }),
        h('input', {
          placeholder: 'Buscar paciente ou convênio...',
          value: filter, onChange: e => setFilter(e.target.value)
        })
      ),
      h('select', {
        className: 'filter-select',
        value: statusFilter, onChange: e => setStatusFilter(e.target.value)
      },
        h('option', { value: 'all' }, 'Todos os Status'),
        h('option', { value: 'confirmed' }, 'Confirmados'),
        h('option', { value: 'pending' }, 'Pendentes'),
        h('option', { value: 'divergent' }, 'Divergentes'),
      )
    ),

    filtered.length === 0 
      ? h('div', { className: 'empty-state card' },
          h('div', { className: 'empty-icon' }, h(Icons.Search, { width: 28, height: 28 })),
          h('div', { className: 'empty-title' }, 'Nenhuma atividade encontrada'),
          h('div', { className: 'empty-desc' }, 'Tente ajustar os filtros ou pesquisar por outro termo.')
        )
      : h('div', { className: 'activity-list' },
          filtered.map(a => {
            const diff = (a.receivedValue || 0) - (a.expectedValue || 0);
            return h('div', { key: a.id, className: 'activity-item', onClick: () => openActivityDetail(a) },
              h('div', { className: `activity-type-icon ${a.type}` }, h(Icons[a.type === 'consulta' ? 'Stethoscope' : a.type === 'procedimento' ? 'Zap' : 'Scissors'], { width: 19, height: 19 })),
              h('div', { className: 'activity-info' },
                h('div', { className: 'activity-title' }, a.patient || 'Paciente não identificado'),
                h('div', { className: 'activity-meta' },
                  h('span', null, typeLabel(a.type)),
                  h('span', { className: 'activity-meta-dot' }),
                  h('span', null, fmtDate(a.date)),
                  h('span', { className: 'activity-meta-dot' }),
                  h('span', null, a.insurance)
                )
              ),
              h('div', { className: 'activity-values' },
                h('div', { className: 'activity-expected' }, fmtCurrency(a.expectedValue)),
                a.status !== 'pending' && h('div', { className: `activity-diff ${diff === 0 ? 'zero' : diff > 0 ? 'pos' : 'neg'}` },
                  diff === 0 ? 'Pago integral' : `${diff > 0 ? '+' : ''}${fmtCurrency(diff)}`
                )
              ),
              h(StatusBadge, { status: a.status })
            );
          })
        )
  );
};
