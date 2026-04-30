import { Megaphone, CheckCircle2 } from 'lucide-react';

const FeatureCampanhas = () => {
  return (
    <section className="section section--alt">
      <div className="container">
        <div className="feature-row feature-row--reverse">
          <div className="feature-row__content">
            <div className="feature-row__badge">
              <Megaphone size={14} /> Campanhas Inteligentes
            </div>
            <h2 className="feature-row__title">
              Segmente, Dispare e <span style={{ color: 'var(--primary)' }}>Acompanhe</span>
            </h2>
            <p className="feature-row__desc">
              Crie uma campanha para disparar tanto para a sua lista do funil do CRM quanto para a lista que você gerou na Extração de Leads. Crie também variações automáticas de mensagens para não tomar banimento no WhatsApp.
            </p>
            <div className="feature-row__list">
              <div className="feature-row__list-item">
                <CheckCircle2 size={18} />
                <span>Segmentação por tags, status e comportamento</span>
              </div>
              <div className="feature-row__list-item">
                <CheckCircle2 size={18} />
                <span>Templates pré-prontos para cada nicho</span>
              </div>
              <div className="feature-row__list-item">
                <CheckCircle2 size={18} />
                <span>Métricas de abertura, resposta e conversão</span>
              </div>
            </div>
          </div>

          <div className="feature-row__image">
            <img 
              src="/campanha.png" 
              alt="Campanhas Inteligentes Kronyx" 
              className="feature-row__mockup-img" 
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeatureCampanhas;
