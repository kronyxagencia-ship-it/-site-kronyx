import { Megaphone, CheckCircle2 } from 'lucide-react';

const FeatureCampanhas = () => {
  return (
    <section className="section section--alt">
      <div className="container">
        <div className="feature-row feature-row--reverse">
          <div className="feature-row__content reveal">
            <div className="feature-row__badge">
              <Megaphone size={14} /> Campanhas Inteligentes
            </div>
            <h2 className="feature-row__title">
              Segmente, Dispare e <span style={{ color: 'var(--accent)' }}>Acompanhe os Resultados</span>
            </h2>
            <p className="feature-row__desc">
              Crie campanhas para a sua lista do CRM ou para leads extraídos da plataforma. Variações automáticas de mensagens protegem seu número contra banimentos no WhatsApp.
            </p>
            <div className="feature-row__list">
              <div className="feature-row__list-item">
                <CheckCircle2 size={18} />
                <span>Segmentação por tags, status e comportamento</span>
              </div>
              <div className="feature-row__list-item">
                <CheckCircle2 size={18} />
                <span>Templates pré-prontos para cada nicho de mercado</span>
              </div>
              <div className="feature-row__list-item">
                <CheckCircle2 size={18} />
                <span>Métricas de abertura, resposta e conversão em tempo real</span>
              </div>
            </div>
          </div>
          <div className="feature-row__image reveal" style={{ transitionDelay: '0.2s' }}>
            <img src="/campanha.png" alt="Campanhas Inteligentes Kronyx" className="feature-row__mockup-img" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeatureCampanhas;
