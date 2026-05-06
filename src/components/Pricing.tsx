import { Check } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Pricing = () => {
  const navigate = useNavigate();

  const handleSubscribe = (url: string) => {
    window.location.href = url;
  };

  return (
    <section id="planos" className="tech-grid-bg" style={{ background: 'var(--bg-lighter)', padding: '6rem 0' }}>
      <div className="container">
        
        <div className="reveal" style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <div className="section-badge">💎 Planos</div>
          <h2 style={{ fontSize: 'clamp(2rem, 4vw, 2.5rem)', color: 'var(--text-dark)', marginBottom: '1rem' }}>
            Escolha o Plano Ideal para <span style={{ color: 'var(--accent)' }}>Escalar Seu Faturamento</span>
          </h2>
          <p style={{ color: '#94a3b8', maxWidth: '600px', margin: '0 auto', fontSize: '1.1rem' }}>
            Comece pequeno e cresça conforme seus resultados. Cancele quando quiser, sem burocracia.
          </p>
        </div>

        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          
          <div className="pricing-grid" style={{ display: 'grid', gap: '1.5rem', gridTemplateColumns: '1fr' }}>
            
            {/* Plano Starter */}
            <div className="pricing-card pricing-card-starter" style={{ 
              background: 'var(--bg-white)', 
              borderRadius: '12px', 
              padding: '2.5rem 1.5rem', 
              textAlign: 'center',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'flex-start',
              boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
              position: 'relative'
            }}>
              <div style={{ 
                position: 'absolute', 
                top: '-14px', 
                left: '50%', 
                transform: 'translateX(-50%)', 
                background: '#64748b', 
                color: 'white', 
                padding: '0.4rem 1.25rem', 
                borderRadius: '999px', 
                fontSize: '0.75rem', 
                fontWeight: '700', 
                letterSpacing: '0.05em',
                textTransform: 'uppercase',
                whiteSpace: 'nowrap',
                boxShadow: '0 4px 10px rgba(100, 116, 139, 0.3)'
              }}>
                Entrada
              </div>
              <h3 style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--text-dark)', marginBottom: '1.5rem' }}>Starter</h3>
              <div style={{ marginBottom: '1.5rem', color: 'var(--text-dark)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.25rem' }}>
                <span style={{ fontSize: '1.25rem', fontWeight: '600' }}>R$</span>
                <span style={{ fontSize: '3.5rem', fontWeight: '800', lineHeight: 1 }}>247</span>
                <span style={{ fontSize: '1rem', color: '#94a3b8', alignSelf: 'flex-end', paddingBottom: '0.5rem' }}>/mês</span>
              </div>
              <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 2rem 0', textAlign: 'left', display: 'flex', flexDirection: 'column', gap: '1rem', color: '#cbd5e1', fontSize: '0.95rem', flexGrow: 1 }}>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                  <Check size={18} style={{ color: '#00C2A8', flexShrink: 0, marginTop: '2px' }} />
                  <span style={{ lineHeight: 1.4 }}><strong>30.000</strong> créditos de mensagem por mês (1 por mensagem)</span>
                </li>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                  <Check size={18} style={{ color: '#00C2A8', flexShrink: 0, marginTop: '2px' }} />
                  <span style={{ lineHeight: 1.4 }}><strong>30.000</strong> créditos de prospecção de clientes (3.000 clientes por mês)</span>
                </li>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                  <Check size={18} style={{ color: '#00C2A8', flexShrink: 0, marginTop: '2px' }} />
                  <span style={{ lineHeight: 1.4 }}><strong>1</strong> Conexão WhatsApp</span>
                </li>
              </ul>
              <button 
                onClick={() => handleSubscribe('https://www.asaas.com/c/zpri7gcgd44gz5ea')}
                className="pricing-btn-starter"
                style={{ 
                  width: '100%', 
                  padding: '1rem', 
                  fontSize: '1rem', 
                  fontWeight: 600,
                  background: '#1e293b',
                  color: '#f8fafc',
                  border: '1px solid #334155',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease'
                }}
              >
                Assinar Starter
              </button>
            </div>

            {/* Plano Pro */}
            <div className="pricing-card pricing-card-pro" style={{ 
              background: 'var(--bg-white)', 
              borderRadius: '12px', 
              padding: '2.5rem 1.5rem', 
              textAlign: 'center',
              position: 'relative',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'flex-start',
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
                textTransform: 'uppercase',
                whiteSpace: 'nowrap',
                boxShadow: '0 4px 10px rgba(0, 194, 168, 0.4)'
              }}>
                Mais Popular
              </div>
              <h3 style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--text-dark)', marginBottom: '1.5rem' }}>Pro</h3>
              <div style={{ marginBottom: '1.5rem', color: 'var(--text-dark)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.25rem' }}>
                <span style={{ fontSize: '1.25rem', fontWeight: '600' }}>R$</span>
                <span style={{ fontSize: '3.5rem', fontWeight: '800', lineHeight: 1 }}>397</span>
                <span style={{ fontSize: '1rem', color: '#94a3b8', alignSelf: 'flex-end', paddingBottom: '0.5rem' }}>/mês</span>
              </div>
              <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 2rem 0', textAlign: 'left', display: 'flex', flexDirection: 'column', gap: '1rem', color: '#cbd5e1', fontSize: '0.95rem', flexGrow: 1 }}>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                  <Check size={18} style={{ color: '#00C2A8', flexShrink: 0, marginTop: '2px' }} />
                  <span style={{ lineHeight: 1.4 }}><strong>35.000</strong> créditos de mensagem por mês (1 por mensagem)</span>
                </li>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                  <Check size={18} style={{ color: '#00C2A8', flexShrink: 0, marginTop: '2px' }} />
                  <span style={{ lineHeight: 1.4 }}><strong>35.000</strong> créditos de prospecção de clientes (3.500 clientes por mês)</span>
                </li>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                  <Check size={18} style={{ color: '#00C2A8', flexShrink: 0, marginTop: '2px' }} />
                  <span style={{ lineHeight: 1.4 }}><strong>2</strong> Conexões WhatsApp</span>
                </li>
              </ul>
              <button 
                onClick={() => handleSubscribe('https://www.asaas.com/c/gwuw7bgxmf4fciit')}
                className="pricing-btn-pro"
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
                  transition: 'all 0.3s ease',
                  boxShadow: '0 4px 10px rgba(0, 194, 168, 0.3)'
                }}
              >
                Assinar Pro
              </button>
            </div>

            {/* Plano Business */}
            <div className="pricing-card pricing-card-business" style={{ 
              background: 'var(--bg-white)', 
              borderRadius: '12px', 
              padding: '2.5rem 1.5rem', 
              textAlign: 'center',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'flex-start',
              boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
              position: 'relative'
            }}>
              <div style={{ 
                position: 'absolute', 
                top: '-14px', 
                left: '50%', 
                transform: 'translateX(-50%)', 
                background: '#3b82f6', 
                color: 'white', 
                padding: '0.4rem 1.25rem', 
                borderRadius: '999px', 
                fontSize: '0.75rem', 
                fontWeight: '700', 
                letterSpacing: '0.05em',
                textTransform: 'uppercase',
                whiteSpace: 'nowrap',
                boxShadow: '0 4px 10px rgba(59, 130, 246, 0.3)'
              }}>
                Crescimento
              </div>
              <h3 style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--text-dark)', marginBottom: '1.5rem' }}>Business</h3>
              <div style={{ marginBottom: '1.5rem', color: 'var(--text-dark)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.25rem' }}>
                <span style={{ fontSize: '1.25rem', fontWeight: '600' }}>R$</span>
                <span style={{ fontSize: '3.5rem', fontWeight: '800', lineHeight: 1 }}>597</span>
                <span style={{ fontSize: '1rem', color: '#94a3b8', alignSelf: 'flex-end', paddingBottom: '0.5rem' }}>/mês</span>
              </div>
              <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 2rem 0', textAlign: 'left', display: 'flex', flexDirection: 'column', gap: '1rem', color: '#cbd5e1', fontSize: '0.95rem', flexGrow: 1 }}>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                  <Check size={18} style={{ color: '#00C2A8', flexShrink: 0, marginTop: '2px' }} />
                  <span style={{ lineHeight: 1.4 }}><strong>35.000</strong> créditos de mensagem por mês (1 por mensagem)</span>
                </li>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                  <Check size={18} style={{ color: '#00C2A8', flexShrink: 0, marginTop: '2px' }} />
                  <span style={{ lineHeight: 1.4 }}><strong>35.000</strong> créditos de prospecção de clientes (3.500 clientes por mês)</span>
                </li>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                  <Check size={18} style={{ color: '#00C2A8', flexShrink: 0, marginTop: '2px' }} />
                  <span style={{ lineHeight: 1.4 }}><strong>3</strong> Conexões WhatsApp</span>
                </li>
              </ul>
              <button 
                onClick={() => handleSubscribe('https://www.asaas.com/c/wy7pd522h06cmla8')}
                className="pricing-btn-business"
                style={{ 
                  width: '100%', 
                  padding: '1rem', 
                  fontSize: '1rem', 
                  fontWeight: 600,
                  background: '#1e293b',
                  color: '#f8fafc',
                  border: '1px solid #334155',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease'
                }}
              >
                Assinar Business
              </button>
            </div>

            {/* Plano Agency */}
            <div className="pricing-card pricing-card-agency" style={{ 
              background: 'var(--bg-white)', 
              borderRadius: '12px', 
              padding: '2.5rem 1.5rem', 
              textAlign: 'center',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'flex-start',
              boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
              position: 'relative'
            }}>
              <div style={{ 
                position: 'absolute', 
                top: '-14px', 
                left: '50%', 
                transform: 'translateX(-50%)', 
                background: '#8b5cf6', 
                color: 'white', 
                padding: '0.4rem 1.25rem', 
                borderRadius: '999px', 
                fontSize: '0.75rem', 
                fontWeight: '700', 
                letterSpacing: '0.05em',
                textTransform: 'uppercase',
                whiteSpace: 'nowrap',
                boxShadow: '0 4px 10px rgba(139, 92, 246, 0.3)'
              }}>
                Escala
              </div>
              <h3 style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--text-dark)', marginBottom: '1.5rem' }}>Agency</h3>
              <div style={{ marginBottom: '1.5rem', color: 'var(--text-dark)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.25rem' }}>
                <span style={{ fontSize: '1.25rem', fontWeight: '600' }}>R$</span>
                <span style={{ fontSize: '3.5rem', fontWeight: '800', lineHeight: 1 }}>1.197</span>
                <span style={{ fontSize: '1rem', color: '#94a3b8', alignSelf: 'flex-end', paddingBottom: '0.5rem' }}>/mês</span>
              </div>
              <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 2rem 0', textAlign: 'left', display: 'flex', flexDirection: 'column', gap: '1rem', color: '#cbd5e1', fontSize: '0.95rem', flexGrow: 1 }}>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                  <Check size={18} style={{ color: '#00C2A8', flexShrink: 0, marginTop: '2px' }} />
                  <span style={{ lineHeight: 1.4 }}><strong>35.000</strong> créditos de mensagem por mês (1 por mensagem)</span>
                </li>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                  <Check size={18} style={{ color: '#00C2A8', flexShrink: 0, marginTop: '2px' }} />
                  <span style={{ lineHeight: 1.4 }}><strong>35.000</strong> créditos de prospecção de clientes (3.500 clientes por mês)</span>
                </li>
                <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                  <Check size={18} style={{ color: '#00C2A8', flexShrink: 0, marginTop: '2px' }} />
                  <span style={{ lineHeight: 1.4 }}><strong>5</strong> Conexões WhatsApp</span>
                </li>
              </ul>
              <button 
                onClick={() => handleSubscribe('https://www.asaas.com/c/hony7ei7173xce8f')}
                className="pricing-btn-agency"
                style={{ 
                  width: '100%', 
                  padding: '1rem', 
                  fontSize: '1rem', 
                  fontWeight: 600,
                  background: '#1e293b',
                  color: '#f8fafc',
                  border: '1px solid #334155',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease'
                }}
              >
                Assinar Agency
              </button>
            </div>

          </div>

          <div style={{ textAlign: 'center', color: '#cbd5e1', marginTop: '1.5rem', fontSize: '0.95rem' }}>
            Escolha o plano que melhor se adequa às suas necessidades e comece a escalar suas vendas.
          </div>
        </div>
      </div>
      <style>{`
        @media (min-width: 768px) {
          .pricing-grid { grid-template-columns: 1fr 1fr !important; }
        }
        @media (min-width: 1024px) {
          .pricing-grid { grid-template-columns: repeat(4, 1fr) !important; }
        }
        .pricing-card {
          transition: transform 0.3s ease, box-shadow 0.3s ease !important;
        }
        .pricing-card:hover {
          transform: translateY(-8px);
        }
        .pricing-card-starter:hover {
          box-shadow: 0 12px 30px rgba(100, 116, 139, 0.15) !important;
        }
        .pricing-card-pro:hover {
          box-shadow: 0 0 0 3px #00C2A8, 0 15px 40px rgba(0, 194, 168, 0.3) !important;
        }
        .pricing-card-business:hover {
          box-shadow: 0 12px 30px rgba(59, 130, 246, 0.15) !important;
        }
        .pricing-card-agency:hover {
          box-shadow: 0 12px 30px rgba(139, 92, 246, 0.15) !important;
        }
        .pricing-btn-starter:hover, .pricing-btn-business:hover, .pricing-btn-agency:hover {
          background: #334155 !important;
          border-color: #475569 !important;
        }
        .pricing-btn-pro:hover {
          background: #00a38d !important;
          transform: scale(1.02);
        }
      `}</style>
    </section>
  );
};

export default Pricing;
