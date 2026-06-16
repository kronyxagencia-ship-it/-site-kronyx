import { ArrowRight, Zap } from 'lucide-react';

const CTA = () => {
  return (
    <section className="cta-section">
      <div className="container reveal">
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.375rem 1rem', background: 'rgba(255,255,255,0.15)', borderRadius: 'var(--radius-full)', fontSize: '0.875rem', fontWeight: 600, marginBottom: '1.5rem', backdropFilter: 'blur(8px)' }}>
          <Zap size={16} />
          Vagas Limitadas
        </div>
        <h2>Pare de Perder Clientes. <br />Comece a Lucrar com IA Hoje.</h2>
        <p>
          Entre para a nova geração de empresas que usam agentes de IA para automatizar atendimento, qualificar leads e aumentar vendas sem aumentar equipe, gerando eficiência para o seu negócio.
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '1rem' }}>
          <a href="#planos" className="btn btn--white btn--lg">
            Solicitar análise gratuita <ArrowRight size={20} />
          </a>
          <a href="https://wa.me/5527998684370?text=Ol%C3%A1%2C%20quero%20saber%20mais%20sobre%20a%20plataforma%20Kronyx%20e%20solicitar%20um%20or%C3%A7amento%20personalizado." target="_blank" rel="noopener noreferrer" className="btn btn--lg" style={{ background: 'rgba(255,255,255,0.15)', color: 'white', border: '2px solid rgba(255,255,255,0.3)', backdropFilter: 'blur(8px)' }}>
            Falar com Consultor
          </a>
        </div>
      </div>
    </section>
  );
};

export default CTA;
