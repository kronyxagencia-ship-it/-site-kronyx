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
          Junte-se a centenas de empreendedores que já faturam vendendo automação
          para negócios locais. Com 1 cliente você já paga a ferramenta.
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '1rem' }}>
          <a href="#planos" className="btn btn--white btn--lg">
            Assinar Agora <ArrowRight size={20} />
          </a>
          <a href="https://wa.me/5511999999999" target="_blank" rel="noopener noreferrer" className="btn btn--lg" style={{ background: 'rgba(255,255,255,0.15)', color: 'white', border: '2px solid rgba(255,255,255,0.3)', backdropFilter: 'blur(8px)' }}>
            Falar com Consultor
          </a>
        </div>
      </div>
    </section>
  );
};

export default CTA;
