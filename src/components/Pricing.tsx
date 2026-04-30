import { Check } from 'lucide-react';

const Pricing = () => {
  return (
    <section id="planos" style={{ background: 'var(--bg-lighter)', padding: '6rem 0' }}>
      <div className="container">
        
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h2 style={{ fontSize: 'clamp(2rem, 4vw, 2.5rem)', color: 'var(--text-dark)', marginBottom: '1rem' }}>
            Planos Simples e Transparentes
          </h2>
          <p style={{ color: '#94a3b8', maxWidth: '600px', margin: '0 auto', fontSize: '1.1rem' }}>
            Comece agora e escale suas vendas com a nossa inteligência artificial.
          </p>
        </div>

        <div style={{ maxWidth: '900px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          
          <div className="pricing-grid" style={{ display: 'grid', gap: '2rem', gridTemplateColumns: '1fr' }}>
            
            {/* Plano Mensal */}
            <div style={{ 
              background: 'var(--bg-white)', 
              borderRadius: '12px', 
              padding: '3rem 2rem', 
              textAlign: 'center',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
            }}>
              <h3 style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--text-dark)', marginBottom: '1.5rem' }}>Plano Mensal</h3>
              <div style={{ marginBottom: '1.5rem', color: 'var(--text-dark)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.25rem' }}>
                <span style={{ fontSize: '1.25rem', fontWeight: '600' }}>R$</span>
                <span style={{ fontSize: '4rem', fontWeight: '800', lineHeight: 1 }}>197</span>
                <span style={{ fontSize: '1rem', color: '#64748b', alignSelf: 'flex-end', paddingBottom: '0.5rem' }}>/mês</span>
              </div>
              <p style={{ color: '#64748b', fontSize: '1rem', marginBottom: '1.5rem' }}>
                Flexibilidade para cancelar quando quiser
              </p>
              <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 2rem 0', textAlign: 'left', display: 'flex', flexDirection: 'column', gap: '1rem', color: '#334155', fontSize: '0.95rem' }}>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                  <Check size={18} style={{ color: '#00C2A8', flexShrink: 0, marginTop: '2px' }} />
                  <span style={{ lineHeight: 1.4 }}>30.000 creditos de mensagem (1 credito por mensagem)</span>
                </li>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                  <Check size={18} style={{ color: '#00C2A8', flexShrink: 0, marginTop: '2px' }} />
                  <span style={{ lineHeight: 1.4 }}>30.000 créditos de prospecção (3.000 leads por mês)</span>
                </li>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                  <Check size={18} style={{ color: '#00C2A8', flexShrink: 0, marginTop: '2px' }} />
                  <span style={{ lineHeight: 1.4 }}>Acesso a todo ecossistema da ferramenta</span>
                </li>
              </ul>
              <button 
                style={{ 
                  width: '100%', 
                  padding: '1rem', 
                  fontSize: '1rem', 
                  fontWeight: 600,
                  background: '#f8fafc',
                  color: '#0f172a',
                  border: '1px solid #cbd5e1',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  transition: 'background 0.2s'
                }}
                onMouseEnter={(e) => e.currentTarget.style.background = '#f1f5f9'}
                onMouseLeave={(e) => e.currentTarget.style.background = '#f8fafc'}
              >
                Começar Plano Mensal
              </button>
            </div>

            {/* Plano Anual */}
            <div style={{ 
              background: 'var(--bg-white)', 
              borderRadius: '12px', 
              padding: '3rem 2rem', 
              textAlign: 'center',
              position: 'relative',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              boxShadow: '0 0 0 3px #00C2A8, 0 10px 25px rgba(0, 194, 168, 0.2)'
            }}>
              <div style={{ 
                position: 'absolute', 
                top: '-14px', 
                left: '50%', 
                transform: 'translateX(-50%)', 
                background: '#00C2A8', 
                color: 'white', 
                padding: '0.4rem 1.25rem', 
                borderRadius: '999px', 
                fontSize: '0.75rem', 
                fontWeight: '700', 
                letterSpacing: '0.05em',
                textTransform: 'uppercase'
              }}>
                Mais Popular
              </div>
              <h3 style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--text-dark)', marginBottom: '1.5rem' }}>Plano Anual</h3>
              <div style={{ marginBottom: '1.5rem', color: 'var(--text-dark)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.25rem' }}>
                <span style={{ fontSize: '1.25rem', fontWeight: '600' }}>R$</span>
                <span style={{ fontSize: '4rem', fontWeight: '800', lineHeight: 1 }}>147</span>
                <span style={{ fontSize: '1rem', color: '#64748b', alignSelf: 'flex-end', paddingBottom: '0.5rem' }}>/mês</span>
              </div>
              <p style={{ color: '#64748b', fontSize: '1rem', marginBottom: '1.5rem' }}>
                R$ 1.764/ano • Economize R$ 600
              </p>
              <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 2rem 0', textAlign: 'left', display: 'flex', flexDirection: 'column', gap: '1rem', color: '#334155', fontSize: '0.95rem' }}>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                  <Check size={18} style={{ color: '#00C2A8', flexShrink: 0, marginTop: '2px' }} />
                  <span style={{ lineHeight: 1.4 }}>30.000 creditos de mensagem (1 credito por mensagem)</span>
                </li>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                  <Check size={18} style={{ color: '#00C2A8', flexShrink: 0, marginTop: '2px' }} />
                  <span style={{ lineHeight: 1.4 }}>30.000 créditos de prospecção (3.000 leads por mês)</span>
                </li>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                  <Check size={18} style={{ color: '#00C2A8', flexShrink: 0, marginTop: '2px' }} />
                  <span style={{ lineHeight: 1.4 }}>Acesso a todo ecossistema da ferramenta</span>
                </li>
              </ul>
              <button 
                style={{ 
                  width: '100%', 
                  padding: '1rem', 
                  fontSize: '1rem', 
                  fontWeight: 600, 
                  background: '#00C2A8', 
                  color: 'white', 
                  border: 'none',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  transition: 'background 0.2s',
                  boxShadow: '0 4px 10px rgba(0, 194, 168, 0.3)'
                }}
                onMouseEnter={(e) => e.currentTarget.style.background = '#00a38d'}
                onMouseLeave={(e) => e.currentTarget.style.background = '#00C2A8'}
              >
                Começar Plano Anual
              </button>
            </div>

          </div>

          <div style={{ textAlign: 'center', color: '#e2e8f0', marginTop: '1.5rem', fontSize: '0.95rem' }}>
            Escolha o plano que melhor se adequa às suas necessidades e comece a escalar suas vendas.
          </div>
        </div>
      </div>
      <style>{`
        @media (min-width: 768px) {
          .pricing-grid { grid-template-columns: 1fr 1fr !important; }
        }
      `}</style>
    </section>
  );
};

export default Pricing;
