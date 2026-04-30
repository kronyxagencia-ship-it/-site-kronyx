import { XCircle, CheckCircle2 } from 'lucide-react';

const Comparison = () => {
  return (
    <section id="solucao" className="section" style={{ background: 'var(--color-bg-surface)' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>Por que escolher o <span className="text-gradient-primary">KRONYX?</span></h2>
          <p style={{ color: 'var(--color-text-muted)', maxWidth: '600px', margin: '0 auto', fontSize: '1.1rem' }}>
            Chega de quebrar a cabeça com fluxos complexos e horas de programação. Foque apenas em vender e faturar.
          </p>
        </div>

        <div className="grid grid-2" style={{ gap: '2rem' }}>
          
          {/* O Velho Jeito (n8n, código) */}
          <div className="glass-panel" style={{ padding: '2.5rem', background: 'rgba(255, 50, 50, 0.05)', borderColor: 'rgba(255, 50, 50, 0.1)' }}>
            <h3 style={{ fontSize: '1.5rem', color: '#ff5f56', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
              <XCircle size={28} /> O Antigo Jeito (n8n / Código)
            </h3>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {[
                'Fluxos complexos que quebram facilmente',
                'Curva de aprendizado demorada (Semanas para dominar)',
                'Necessidade de contratar programadores',
                'Horas perdidas configurando webhooks e APIs',
                'Difícil de escalar para dezenas de clientes ao mesmo tempo'
              ].map((item, i) => (
                <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', color: 'var(--color-text-muted)' }}>
                  <XCircle size={20} style={{ color: '#ff5f56', flexShrink: 0, marginTop: '2px' }} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* O Novo Jeito (Kronyx) */}
          <div className="glass-panel" style={{ padding: '2.5rem', background: 'rgba(0, 210, 255, 0.05)', borderColor: 'var(--color-primary-light)', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: 0, right: 0, width: '150px', height: '150px', background: 'var(--color-primary)', filter: 'blur(70px)', opacity: '0.2' }}></div>
            
            <h3 style={{ fontSize: '1.5rem', color: 'var(--color-accent)', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem', position: 'relative', zIndex: 1 }}>
              <CheckCircle2 size={28} /> O Jeito KRONYX
            </h3>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '1rem', position: 'relative', zIndex: 1 }}>
              {[
                'Agentes criados apenas escrevendo Prompts',
                'Pronto em minutos (Curva de aprendizado zero)',
                'Sistema focado em captação e disparos em massa',
                'Plataforma white-label visual para você focar na venda',
                'Fácil de escalar: Venda para 10, 50, 100 clientes rapidamente'
              ].map((item, i) => (
                <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                  <CheckCircle2 size={20} style={{ color: 'var(--color-accent)', flexShrink: 0, marginTop: '2px' }} />
                  <span style={{ color: 'white', fontWeight: '500' }}>{item}</span>
                </li>
              ))}
            </ul>
            
            <div style={{ marginTop: '2rem', paddingTop: '1.5rem', borderTop: '1px solid rgba(255,255,255,0.1)', textAlign: 'center', position: 'relative', zIndex: 1 }}>
              <a href="#planos" className="text-gradient" style={{ fontWeight: '700', fontSize: '1.1rem', display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                Conhecer a Automação do Futuro &rarr;
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Comparison;
