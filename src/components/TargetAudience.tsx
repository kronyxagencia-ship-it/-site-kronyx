import { Target, Briefcase, Rocket } from 'lucide-react';

const TargetAudience = () => {
  return (
    <section className="section" style={{ background: 'linear-gradient(to bottom, var(--color-bg-base), var(--color-bg-surface))' }}>
      <div className="container">
        
        <div className="glass-panel" style={{ padding: '4rem 2rem', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', top: '-50%', left: '50%', transform: 'translateX(-50%)', width: '100%', height: '100%', background: 'radial-gradient(ellipse at top, rgba(0, 95, 163, 0.3) 0%, transparent 70%)', zIndex: 0 }}></div>
          
          <div style={{ position: 'relative', zIndex: 1 }}>
            <h2 style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', marginBottom: '1.5rem' }}>A Oportunidade do Ano no Digital</h2>
            <p style={{ fontSize: '1.1rem', color: 'var(--color-text-muted)', maxWidth: '800px', margin: '0 auto 3rem auto' }}>
              Negócios locais estão desesperados por atendimento automatizado que funcione de verdade. O Kronyx te dá a ferramenta. Você só precisa vender e lucrar.
            </p>

            <div className="grid grid-3" style={{ textAlign: 'left' }}>
              
              <div style={{ padding: '2rem', background: 'rgba(0,0,0,0.2)', borderRadius: '1rem', border: '1px solid rgba(255,255,255,0.05)' }}>
                <Rocket size={32} style={{ color: 'var(--color-accent)', marginBottom: '1rem' }} />
                <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>Iniciantes no Digital</h3>
                <p style={{ color: 'var(--color-text-muted)', fontSize: '0.95rem' }}>Não sabe programar? Sem problema. Conquiste sua primeira fonte de renda extra usando inteligência artificial fácil e intuitiva.</p>
              </div>

              <div style={{ padding: '2rem', background: 'rgba(0,0,0,0.2)', borderRadius: '1rem', border: '1px solid rgba(255,255,255,0.05)' }}>
                <Briefcase size={32} style={{ color: 'var(--color-accent)', marginBottom: '1rem' }} />
                <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>Agências e Freelancers</h3>
                <p style={{ color: 'var(--color-text-muted)', fontSize: '0.95rem' }}>Adicione mais um serviço de alto valor no seu portfólio. Venda automações de atendimento e dispare seu ticket médio.</p>
              </div>

              <div style={{ padding: '2rem', background: 'rgba(0,0,0,0.2)', borderRadius: '1rem', border: '1px solid rgba(255,255,255,0.05)' }}>
                <Target size={32} style={{ color: 'var(--color-accent)', marginBottom: '1rem' }} />
                <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>Negócios Locais</h3>
                <p style={{ color: 'var(--color-text-muted)', fontSize: '0.95rem' }}>Donos de clínicas, deliveries e lojas que querem fzr os seus próprios robôs para economizar com atendentes e captar mais.</p>
              </div>

            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default TargetAudience;
