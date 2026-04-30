import { ArrowRight } from 'lucide-react';

const Hero = () => {
  return (
    <section className="hero">
      <div className="container">
        


        <h1 className="animate-in animate-delay-1">
          Crie Agentes de IA e <span className="hero__highlight">Venda para Negócios Locais</span> Apenas com Prompts
        </h1>

        <p className="hero__subtitle animate-in animate-delay-2">
          Esqueça fluxos confusos no n8n. Com o Kronyx, você constrói agentes inteligentes para WhatsApp, faz disparos em massa e lucra vendendo automação para clínicas, deliveries e empresas — tudo sem digitar uma linha de código.
        </p>

        <div className="hero__actions animate-in animate-delay-3">
          <a href="#planos" className="btn btn--primary btn--lg">
            Começar Agora <ArrowRight size={20} />
          </a>
          <a href="#funcionalidades" className="btn btn--outline btn--lg">
            Ver Funcionalidades
          </a>
        </div>

        {/* Dashboard Mockup */}
        <div className="hero__mockup animate-in animate-delay-3">
          <div className="mockup-window">
            <div className="mockup-window__bar">
              <div className="mockup-dot mockup-dot--red"></div>
              <div className="mockup-dot mockup-dot--yellow"></div>
              <div className="mockup-dot mockup-dot--green"></div>
              <span style={{ flex: 1, textAlign: 'center', fontSize: '0.8125rem', color: 'var(--text-muted)' }}>
                app.kronyx.com.br — Painel de Controle
              </span>
            </div>
            <div className="mockup-window__content">
              {/* Simulated Dashboard Content */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem', marginBottom: '1.5rem' }}>
                {[
                  { label: 'Agentes Ativos', value: '12', color: 'var(--primary)' },
                  { label: 'Mensagens Hoje', value: '2.847', color: 'var(--accent)' },
                  { label: 'Leads Capturados', value: '384', color: '#7C3AED' },
                  { label: 'Faturamento', value: 'R$ 8.400', color: '#10B981' },
                ].map((stat, i) => (
                  <div key={i} style={{ background: 'var(--bg-white)', borderRadius: '12px', padding: '1.25rem', border: '1px solid var(--border)' }}>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.5rem', fontWeight: 500 }}>{stat.label}</div>
                    <div style={{ fontSize: '1.5rem', fontWeight: 800, color: stat.color }}>{stat.value}</div>
                  </div>
                ))}
              </div>
              <div style={{ background: 'var(--bg-white)', borderRadius: '12px', padding: '1.25rem', border: '1px solid var(--border)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                  <span style={{ fontWeight: 700, fontSize: '0.9375rem', color: 'var(--text-dark)' }}>Últimos Agentes Criados</span>
                  <span style={{ fontSize: '0.75rem', color: 'var(--primary)', fontWeight: 600 }}>Ver todos →</span>
                </div>
                {[
                  { name: 'Clínica Odonto AI', status: 'Online', msgs: '423 msgs' },
                  { name: 'Delivery Sabor Real', status: 'Online', msgs: '291 msgs' },
                  { name: 'Imobiliária Central', status: 'Online', msgs: '187 msgs' },
                ].map((agent, i) => (
                  <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.75rem 0', borderTop: i ? '1px solid var(--border)' : 'none' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: 'var(--primary-bg)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.875rem' }}>🤖</div>
                      <div>
                        <div style={{ fontWeight: 600, fontSize: '0.875rem', color: 'var(--text-dark)' }}>{agent.name}</div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{agent.msgs}</div>
                      </div>
                    </div>
                    <span style={{ fontSize: '0.75rem', color: '#10B981', fontWeight: 600, background: 'rgba(16,185,129,0.1)', padding: '0.125rem 0.625rem', borderRadius: '999px' }}>{agent.status}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;
