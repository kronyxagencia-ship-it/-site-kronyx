import { Search, CheckCircle2 } from 'lucide-react';

const FeatureDisparos = () => {
  return (
    <section className="section section--alt">
      <div className="container">
        <div className="feature-row feature-row--reverse">
          <div className="feature-row__content">
            <div className="feature-row__badge">
              <Search size={14} /> Prospecção Inteligente
            </div>
            <h2 className="feature-row__title">
              Extraia Leads de Qualquer <span style={{ color: 'var(--primary)' }}>Lugar do Brasil</span>
            </h2>
            <p className="feature-row__desc">
              Não dependa mais de listas compradas e desatualizadas. Digite o segmento (Ex: Clínicas, Restaurantes ou Concessionárias) e a cidade desejada para extrair milhares de contatos direto da nossa plataforma.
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

          <div className="feature-row__image">
            <img 
              src="/cap-leads.png" 
              alt="Extração de Leads Kronyx" 
              className="feature-row__mockup-img" 
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeatureDisparos;
