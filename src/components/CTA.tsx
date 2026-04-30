import { ArrowRight, Zap } from 'lucide-react';

const CTA = () => {
  return (
    <section className="cta-section">
      <div className="container">
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.375rem 1rem', background: 'rgba(255,255,255,0.15)', borderRadius: 'var(--radius-full)', fontSize: '0.875rem', fontWeight: 600, marginBottom: '1.5rem' }}>
          <Zap size={16} />
          Oferta por Tempo Limitado
        </div>
        <h2>Comece a Lucrar com IA Hoje Mesmo</h2>
        <p>
          Junte-se a centenas de empreendedores que já estão faturando vendendo automação
          para negócios locais. Comece hoje mesmo.
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '1rem' }}>
          <a href="#planos" className="btn btn--white btn--lg">
            Assinar Agora <ArrowRight size={20} />
          </a>
          <a href="https://wa.me/5511999999999" target="_blank" rel="noopener noreferrer" className="btn btn--lg" style={{ background: 'rgba(255,255,255,0.15)', color: 'white', border: '2px solid rgba(255,255,255,0.3)' }}>
            Falar com Consultor
          </a>
        </div>
      </div>
    </section>
  );
};

export default CTA;
