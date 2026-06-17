import { useState, useMemo } from 'react';
import { TrendingUp, DollarSign, Users, Zap } from 'lucide-react';

const ROICalculator = () => {
  const [leadsPerDay, setLeadsPerDay] = useState(20);
  const [avgTicket, setAvgTicket] = useState(300);
  const [currentConversion, setCurrentConversion] = useState(10);

  const results = useMemo(() => {
    const leadsPerMonth = leadsPerDay * 30;
    // Kronyx melhora a conversão em 35% pela velocidade e follow-up automático
    const kronyxConversionBoost = 35;
    const newConversionRate = Math.min(currentConversion + kronyxConversionBoost, 90);

    const currentSales = leadsPerMonth * (currentConversion / 100);
    const kronyxSales = leadsPerMonth * (newConversionRate / 100);

    const currentRevenue = currentSales * avgTicket;
    const kronyxRevenue = kronyxSales * avgTicket;
    const extraRevenue = kronyxRevenue - currentRevenue;

    // ROI: considerando o plano Starter (R$297/mês)
    const planCost = 297;
    const roi = ((extraRevenue - planCost) / planCost) * 100;

    return {
      leadsPerMonth,
      currentSales: Math.round(currentSales),
      kronyxSales: Math.round(kronyxSales),
      currentRevenue: Math.round(currentRevenue),
      kronyxRevenue: Math.round(kronyxRevenue),
      extraRevenue: Math.round(extraRevenue),
      roi: Math.round(roi),
      newConversionRate: Math.round(newConversionRate),
    };
  }, [leadsPerDay, avgTicket, currentConversion]);

  const formatCurrency = (value: number) =>
    value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 });

  const sliders = [
    {
      label: 'Quantos leads você recebe por dia?',
      value: leadsPerDay,
      min: 1,
      max: 200,
      step: 1,
      suffix: ' leads/dia',
      onChange: setLeadsPerDay,
      color: '#0072C6',
    },
    {
      label: 'Qual é o seu ticket médio?',
      value: avgTicket,
      min: 50,
      max: 10000,
      step: 50,
      prefix: 'R$ ',
      suffix: '',
      onChange: setAvgTicket,
      color: '#7C3AED',
    },
    {
      label: 'Sua taxa de conversão atual?',
      value: currentConversion,
      min: 1,
      max: 50,
      step: 1,
      suffix: '%',
      onChange: setCurrentConversion,
      color: '#10B981',
    },
  ];

  return (
    <section
      id="roi"
      style={{
        background: 'var(--bg-lighter)',
        padding: '6rem 0',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* BG glow */}
      <div style={{
        position: 'absolute',
        bottom: '-10%',
        left: '-5%',
        width: '500px',
        height: '500px',
        background: 'radial-gradient(circle, rgba(0, 114, 198, 0.08) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div className="container">
        {/* Header */}
        <div className="reveal" style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <div className="section-badge">💰 Calculadora de ROI</div>
          <h2 style={{ fontSize: 'clamp(2rem, 4vw, 2.5rem)', color: 'var(--text-dark)', marginBottom: '1rem' }}>
            Quanto Você Pode{' '}
            <span style={{ color: 'var(--primary)' }}>Ganhar a Mais com a Kronyx?</span>
          </h2>
          <p style={{ color: '#94a3b8', maxWidth: '580px', margin: '0 auto', fontSize: '1.05rem' }}>
            Ajuste os valores abaixo com a realidade do seu negócio e veja o impacto real no seu faturamento.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gap: '2rem',
            gridTemplateColumns: '1fr',
            maxWidth: '1000px',
            margin: '0 auto',
          }}
          className="roi-grid"
        >
          {/* Sliders */}
          <div
            style={{
              background: 'var(--bg-light)',
              borderRadius: '20px',
              padding: '2.5rem',
              border: '1px solid rgba(255,255,255,0.05)',
            }}
          >
            <p style={{ fontWeight: 700, color: 'var(--text-dark)', marginBottom: '2rem', fontSize: '1.05rem' }}>
              ⚙️ Configure seu cenário
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2.25rem' }}>
              {sliders.map((s) => (
                <div key={s.label}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                    <label style={{ fontSize: '0.9rem', color: '#94a3b8', fontWeight: 500 }}>{s.label}</label>
                    <span style={{ fontWeight: 800, color: s.color, fontSize: '1.05rem' }}>
                      {s.prefix || ''}{s.value.toLocaleString('pt-BR')}{s.suffix}
                    </span>
                  </div>
                  <div style={{ position: 'relative' }}>
                    <input
                      type="range"
                      min={s.min}
                      max={s.max}
                      step={s.step}
                      value={s.value}
                      onChange={(e) => s.onChange(Number(e.target.value))}
                      style={{
                        width: '100%',
                        height: '6px',
                        borderRadius: '999px',
                        appearance: 'none',
                        background: `linear-gradient(to right, ${s.color} 0%, ${s.color} ${((s.value - s.min) / (s.max - s.min)) * 100}%, rgba(255,255,255,0.1) ${((s.value - s.min) / (s.max - s.min)) * 100}%, rgba(255,255,255,0.1) 100%)`,
                        cursor: 'pointer',
                        outline: 'none',
                      }}
                    />
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.3rem' }}>
                    <span style={{ fontSize: '0.75rem', color: '#475569' }}>{s.prefix || ''}{s.min}{s.suffix}</span>
                    <span style={{ fontSize: '0.75rem', color: '#475569' }}>{s.prefix || ''}{s.max.toLocaleString('pt-BR')}{s.suffix}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Resultados */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            {/* Comparativo principal */}
            <div
              style={{
                background: 'var(--bg-light)',
                borderRadius: '20px',
                padding: '2rem',
                border: '1px solid rgba(255,255,255,0.05)',
              }}
            >
              <p style={{ fontWeight: 700, color: 'var(--text-dark)', marginBottom: '1.5rem', fontSize: '1rem' }}>
                📊 Comparativo Mensal
              </p>
              <div className="roi-results-grid" style={{ display: 'grid', gap: '1rem' }}>
                {/* Sem Kronyx */}
                <div style={{
                  background: 'rgba(239,68,68,0.05)',
                  border: '1px solid rgba(239,68,68,0.15)',
                  borderRadius: '14px',
                  padding: '1.25rem',
                  textAlign: 'center',
                }}>
                  <p style={{ fontSize: '0.75rem', color: '#ef4444', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.5rem' }}>
                    Sem Kronyx
                  </p>
                  <p style={{ fontSize: '1.6rem', fontWeight: 900, color: '#ef4444', lineHeight: 1 }}>
                    {formatCurrency(results.currentRevenue)}
                  </p>
                  <p style={{ fontSize: '0.8rem', color: '#64748b', marginTop: '0.4rem' }}>
                    {results.currentSales} vendas/mês
                  </p>
                  <p style={{ fontSize: '0.8rem', color: '#64748b' }}>
                    {currentConversion}% de conversão
                  </p>
                </div>

                {/* Com Kronyx */}
                <div style={{
                  background: 'rgba(0, 114, 198, 0.07)',
                  border: '1px solid rgba(0, 114, 198, 0.25)',
                  borderRadius: '14px',
                  padding: '1.25rem',
                  textAlign: 'center',
                  position: 'relative',
                  overflow: 'hidden',
                }}>
                  <div style={{
                    position: 'absolute',
                    top: 0, left: 0, right: 0,
                    height: '3px',
                    background: 'linear-gradient(90deg, #0072C6, #00B3AC)',
                  }} />
                  <p style={{ fontSize: '0.75rem', color: '#0072C6', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.5rem' }}>
                    Com Kronyx
                  </p>
                  <p style={{ fontSize: '1.6rem', fontWeight: 900, color: '#0072C6', lineHeight: 1 }}>
                    {formatCurrency(results.kronyxRevenue)}
                  </p>
                  <p style={{ fontSize: '0.8rem', color: '#64748b', marginTop: '0.4rem' }}>
                    {results.kronyxSales} vendas/mês
                  </p>
                  <p style={{ fontSize: '0.8rem', color: '#64748b' }}>
                    {results.newConversionRate}% de conversão
                  </p>
                </div>
              </div>
            </div>

            {/* Métricas de resultado */}
            <div className="roi-results-grid" style={{ display: 'grid', gap: '1rem' }}>
              <div style={{
                background: 'linear-gradient(135deg, rgba(0,114,198,0.12) 0%, rgba(0,179,172,0.08) 100%)',
                border: '1px solid rgba(0,114,198,0.2)',
                borderRadius: '16px',
                padding: '1.5rem',
                textAlign: 'center',
              }}>
                <DollarSign size={22} style={{ color: '#00B3AC', margin: '0 auto 0.5rem' }} />
                <p style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 600, marginBottom: '0.25rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Extra por Mês</p>
                <p style={{ fontSize: '1.5rem', fontWeight: 900, color: '#00B3AC' }}>
                  +{formatCurrency(results.extraRevenue)}
                </p>
              </div>

              <div style={{
                background: 'rgba(16, 185, 129, 0.08)',
                border: '1px solid rgba(16, 185, 129, 0.2)',
                borderRadius: '16px',
                padding: '1.5rem',
                textAlign: 'center',
              }}>
                <TrendingUp size={22} style={{ color: '#10B981', margin: '0 auto 0.5rem' }} />
                <p style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 600, marginBottom: '0.25rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>ROI da Ferramenta</p>
                <p style={{ fontSize: '1.5rem', fontWeight: 900, color: '#10B981' }}>
                  {results.roi > 0 ? '+' : ''}{results.roi.toLocaleString('pt-BR')}%
                </p>
              </div>

              <div style={{
                background: 'rgba(124, 58, 237, 0.08)',
                border: '1px solid rgba(124, 58, 237, 0.2)',
                borderRadius: '16px',
                padding: '1.5rem',
                textAlign: 'center',
              }}>
                <Users size={22} style={{ color: '#7C3AED', margin: '0 auto 0.5rem' }} />
                <p style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 600, marginBottom: '0.25rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Leads/Mês</p>
                <p style={{ fontSize: '1.5rem', fontWeight: 900, color: '#7C3AED' }}>
                  {results.leadsPerMonth.toLocaleString('pt-BR')}
                </p>
              </div>

              <div style={{
                background: 'rgba(245, 158, 11, 0.08)',
                border: '1px solid rgba(245, 158, 11, 0.2)',
                borderRadius: '16px',
                padding: '1.5rem',
                textAlign: 'center',
              }}>
                <Zap size={22} style={{ color: '#F59E0B', margin: '0 auto 0.5rem' }} />
                <p style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 600, marginBottom: '0.25rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Boost Conversão</p>
                <p style={{ fontSize: '1.5rem', fontWeight: 900, color: '#F59E0B' }}>
                  +35%
                </p>
              </div>
            </div>

            {/* CTA */}
            <div style={{
              background: 'linear-gradient(135deg, #0072C6 0%, #00B3AC 100%)',
              borderRadius: '16px',
              padding: '1.5rem 2rem',
              textAlign: 'center',
            }}>
              <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: '0.9rem', marginBottom: '0.4rem' }}>
                Com a Kronyx você pode faturar
              </p>
              <p style={{ color: 'white', fontWeight: 900, fontSize: '1.75rem', marginBottom: '1rem' }}>
                +{formatCurrency(results.extraRevenue * 12)}/ano
              </p>
              <a
                href="#planos"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  padding: '0.75rem 2rem',
                  background: 'white',
                  color: '#0072C6',
                  borderRadius: '10px',
                  fontWeight: 800,
                  fontSize: '0.95rem',
                  textDecoration: 'none',
                  transition: 'all 0.3s ease',
                }}
              >
                Solicitar análise gratuita →
              </a>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        input[type="range"]::-webkit-slider-thumb {
          appearance: none;
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: white;
          border: 3px solid #0072C6;
          cursor: pointer;
          box-shadow: 0 2px 8px rgba(0,0,0,0.3);
          transition: transform 0.2s ease;
        }
        input[type="range"]::-webkit-slider-thumb:hover {
          transform: scale(1.2);
        }
        input[type="range"]::-moz-range-thumb {
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: white;
          border: 3px solid #0072C6;
          cursor: pointer;
          box-shadow: 0 2px 8px rgba(0,0,0,0.3);
        }
        .roi-results-grid {
          grid-template-columns: 1fr;
        }
        @media (min-width: 768px) {
          .roi-grid {
            grid-template-columns: 1fr 1fr !important;
          }
          .roi-results-grid {
            grid-template-columns: 1fr 1fr !important;
          }
        }
      `}</style>
    </section>
  );
};

export default ROICalculator;
