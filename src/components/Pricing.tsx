import { MessageCircle } from 'lucide-react';

const Pricing = () => {

  const handleWhatsApp = () => {
    const message = encodeURIComponent('Olá, quero saber mais sobre a plataforma Kronyx e solicitar um orçamento personalizado.');
    window.open(`https://wa.me/5527998684370?text=${message}`, '_blank');
  };

  return (
    <section id="planos" className="tech-grid-bg" style={{ background: 'var(--bg-lighter)', padding: '6rem 0' }}>
      <div className="container">
        
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <div className="section-badge">✨ Solicite um Orçamento</div>
          <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', color: 'var(--text-dark)', lineHeight: 1.2, maxWidth: '850px', margin: '0 auto' }}>
            Uma plataforma completa para o atendimento do <span style={{ color: 'var(--accent)' }}>seu negócio.</span>
          </h2>
        </div>

        <div style={{ maxWidth: '1000px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '3rem' }}>
          
          <div className="pricing-cta-card" style={{ 
            background: 'linear-gradient(135deg, rgba(30, 41, 59, 0.8) 0%, rgba(15, 23, 42, 0.9) 100%)',
            border: '1px solid rgba(0, 194, 168, 0.2)',
            borderRadius: '16px',
            textAlign: 'center',
            boxShadow: '0 10px 40px rgba(0,0,0,0.4)',
            position: 'relative',
            overflow: 'hidden'
          }}>
            {/* Background glow */}
            <div style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              width: '100%',
              height: '100%',
              background: 'radial-gradient(circle at center, rgba(0, 194, 168, 0.15) 0%, transparent 70%)',
              pointerEvents: 'none'
            }}></div>

            <h3 style={{ color: 'white', fontSize: '1.5rem', marginBottom: '2.5rem', position: 'relative', zIndex: 1, maxWidth: '600px', margin: '0 auto 2.5rem', lineHeight: 1.5 }}>
              Solicite uma análise gratuita e veja como a Kronyx pode ser aplicada no seu negócio.
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.25rem', position: 'relative', zIndex: 1 }}>
              <button 
                onClick={handleWhatsApp}
                className="whatsapp-cta-btn"
                style={{ 
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.75rem',
                  width: '100%',
                  maxWidth: '380px',
                  padding: '1.25rem', 
                  fontSize: '1.15rem', 
                  fontWeight: 600, 
                  background: '#25D366',
                  color: 'white', 
                  border: 'none',
                  borderRadius: '12px',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  boxShadow: '0 4px 20px rgba(37, 211, 102, 0.3)'
                }}
              >
                <MessageCircle size={24} />
                Solicitar orçamento no WhatsApp
              </button>

              <p style={{ color: '#94a3b8', fontSize: '1rem', marginTop: '0.5rem', fontWeight: 400 }}>
                Fale com um especialista e descubra a melhor solução para sua operação.
              </p>
            </div>
          </div>

        </div>
      </div>
      <style>{`
        .whatsapp-cta-btn:hover {
          background: #20ba56 !important;
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(37, 211, 102, 0.4) !important;
        }
        .whatsapp-cta-btn:active {
          transform: translateY(0);
        }
        .pricing-cta-card {
          padding: 2rem 1.5rem;
        }
        @media (min-width: 768px) {
          .pricing-cta-card {
            padding: 3.5rem 2rem;
          }
        }
      `}</style>
    </section>
  );
};

export default Pricing;
