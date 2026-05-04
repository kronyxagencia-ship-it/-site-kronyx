import { Search, CheckCircle2 } from 'lucide-react';

const FeatureDisparos = () => {
  return (
    <section className="section section--alt" id="disparos">
      <div className="container">
        <div className="feature-row feature-row--reverse">
          <div className="feature-row__content reveal">
            <div className="feature-row__badge">
              <Search size={14} /> Prospecção Inteligente
            </div>
            <h2 className="feature-row__title">
              Extraia Leads Reais de Qualquer <span style={{ color: 'var(--accent)' }}>Cidade do Brasil</span>
            </h2>
            <p className="feature-row__desc">
              Chega de listas compradas e desatualizadas. Digite o segmento e a cidade — clínicas, restaurantes, concessionárias — e extraia milhares de contatos verificados direto da plataforma.
            </p>
            <div className="feature-row__list">
              <div className="feature-row__list-item">
                <CheckCircle2 size={18} />
                <span>Busca segmentada por nicho e localização exata</span>
              </div>
              <div className="feature-row__list-item">
                <CheckCircle2 size={18} />
                <span>Extração de contatos reais e atualizados em segundos</span>
              </div>
              <div className="feature-row__list-item">
                <CheckCircle2 size={18} />
                <span>Integração imediata com o sistema de disparos em massa</span>
              </div>
            </div>
          </div>
          <div className="feature-row__image reveal" style={{ transitionDelay: '0.2s' }}>
            <img src="/cap-leads.png" alt="Extração de Leads Kronyx" className="feature-row__mockup-img" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeatureDisparos;
