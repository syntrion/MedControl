// ── Register Page ──
const { useState, useMemo } = React;
const h = React.createElement;

window.RegisterPage = function() {
  const { addActivity, locations, INSURANCES, fmtCurrency, typeLabel } = useApp();
  const [form, setForm] = useState({
    patient: '',
    type: 'consulta',
    date: new Date().toISOString().split('T')[0],
    insurance: INSURANCES[0],
    location: locations[0],
    expectedValue: '',
    receivedValue: '0',
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.patient || !form.expectedValue) return;
    setLoading(true);
    await addActivity({ ...form, expectedValue: parseFloat(form.expectedValue), receivedValue: parseFloat(form.receivedValue) || 0 });
    setForm({ ...form, patient: '', expectedValue: '', receivedValue: '0' });
    setLoading(true); // stay loading for a bit to show feedback
    setTimeout(() => setLoading(false), 500);
  };

  return h('div', { className: 'page-content fade-in' },
    h('div', { className: 'register-layout' },
      h('div', { className: 'register-main' },
        h('form', { className: 'register-form', onSubmit: handleSubmit },
          h('div', { className: 'form-section-title' }, 'Dados do Atendimento'),
          h('div', { className: 'form-group', style: { marginBottom: 'var(--sp-4)' } },
            h('label', { className: 'form-label' }, 'Nome do Paciente'),
            h('input', {
              className: 'form-input', placeholder: 'Ex: João Silva',
              value: form.patient, onChange: e => setForm({ ...form, patient: e.target.value })
            })
          ),
          h('div', { className: 'form-grid', style: { marginBottom: 'var(--sp-4)' } },
            h('div', { className: 'form-group' },
              h('label', { className: 'form-label' }, 'Tipo'),
              h('div', { className: 'type-selector' },
                ['consulta', 'procedimento', 'cirurgia'].map(t => h('button', {
                  key: t, type: 'button',
                  className: `type-btn ${t} ${form.type === t ? 'selected' : ''}`,
                  onClick: () => setForm({ ...form, type: t })
                },
                  h(Icons[t === 'consulta' ? 'Stethoscope' : t === 'procedimento' ? 'Zap' : 'Scissors'], { width: 18, height: 18 }),
                  typeLabel(t)
                ))
              )
            ),
            h('div', { className: 'form-group' },
              h('label', { className: 'form-label' }, 'Data'),
              h('input', {
                className: 'form-input', type: 'date',
                value: form.date, onChange: e => setForm({ ...form, date: e.target.value })
              })
            )
          ),
          h('div', { className: 'form-grid', style: { marginBottom: 'var(--sp-4)' } },
            h('div', { className: 'form-group' },
              h('label', { className: 'form-label' }, 'Convênio'),
              h('select', {
                className: 'form-select',
                value: form.insurance, onChange: e => setForm({ ...form, insurance: e.target.value })
              }, INSURANCES.map(i => h('option', { key: i, value: i }, i)))
            ),
            h('div', { className: 'form-group' },
              h('label', { className: 'form-label' }, 'Local'),
              h('select', {
                className: 'form-select',
                value: form.location, onChange: e => setForm({ ...form, location: e.target.value })
              }, locations.map(l => h('option', { key: l, value: l }, l)))
            )
          ),
          h('div', { className: 'form-section-title', style: { marginTop: 'var(--sp-6)' } }, 'Financeiro'),
          h('div', { className: 'form-grid', style: { marginBottom: 'var(--sp-6)' } },
            h('div', { className: 'form-group' },
              h('label', { className: 'form-label' }, 'Valor Esperado (R$)'),
              h('input', {
                className: 'form-input', type: 'number', step: '0.01', placeholder: '0,00',
                value: form.expectedValue, onChange: e => setForm({ ...form, expectedValue: e.target.value })
              })
            ),
            h('div', { className: 'form-group' },
              h('label', { className: 'form-label' }, 'Valor Recebido (R$)'),
              h('input', {
                className: 'form-input', type: 'number', step: '0.01', placeholder: '0,00',
                value: form.receivedValue, onChange: e => setForm({ ...form, receivedValue: e.target.value })
              }),
              h('div', { className: 'form-helper' }, 'Deixe 0 se ainda não recebeu')
            )
          ),
          h('button', { className: `btn btn-primary btn-lg btn-block ${loading ? 'loading' : ''}`, type: 'submit' },
            loading ? h('div', { className: 'btn-spinner' }) : h(Icons.Plus, { width: 17, height: 17 }),
            loading ? 'Salvando...' : 'Registrar Atendimento'
          )
        )
      ),
      h('div', { className: 'register-sidebar' },
        h('div', { className: 'summary-card' },
          h('div', { className: 'form-section-title', style: { border: 'none', marginBottom: 'var(--sp-2)' } }, 'Resumo do Lançamento'),
          h('div', { className: 'summary-row' }, h('span', { className: 'summary-label' }, 'Tipo'), h('span', { className: 'summary-value' }, typeLabel(form.type))),
          h('div', { className: 'summary-row' }, h('span', { className: 'summary-label' }, 'Convênio'), h('span', { className: 'summary-value' }, form.insurance)),
          h('div', { className: 'summary-row' }, h('span', { className: 'summary-label' }, 'Líquido Esperado'), h('span', { className: 'summary-value', style: { color: 'var(--info)' } }, fmtCurrency(form.expectedValue))),
          h('div', { className: 'value-compare' },
            h('div', { className: 'vc-label' }, 'Status Inicial'),
            h('div', { className: 'vc-bar-bg' },
              h('div', { className: 'vc-bar-expected', style: { width: '100%' } }),
              h('div', { className: 'vc-bar-received', style: { width: (parseFloat(form.receivedValue) / (parseFloat(form.expectedValue) || 1)) * 100 + '%' } })
            ),
            h('div', { className: 'vc-pct' }, form.receivedValue > 0 ? 'Divergência calculada' : 'Aguardando pagamento')
          )
        ),
        h('div', { className: 'ai-suggestion' },
          h('div', { className: 'ai-icon' }, h(Icons.Sparkles, { width: 17, height: 17 })),
          h('div', { className: 'ai-text' },
            h('div', { className: 'ai-label' }, 'Dica MedControl'),
            h('div', { className: 'ai-msg' }, `Para ${form.insurance}, o tempo médio de repasse em ${form.location} é de 45 dias.`)
          )
        )
      )
    )
  );
};
