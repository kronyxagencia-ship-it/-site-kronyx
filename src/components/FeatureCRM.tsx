import { BarChart3, CheckCircle2 } from 'lucide-react';

const FeatureCRM = () => {
  return (
    <section className="section">
      <div className="container">
        <div className="feature-row">
          <div className="feature-row__content">
            <div className="feature-row__badge">
              <BarChart3 size={14} /> CRM Integrado
            </div>
            <h2 className="feature-row__title">
              Gerencie Seus Leads em um <span style={{ color: 'var(--primary)' }}>Painel Único</span>
            </h2>
            <p className="feature-row__desc">
              Organize os seus leads por etapas no funil de atendimento tendo uma visão completa do andamento das negociações com CRM automatizado pela IA.
            </p>
            <div className="feature-row__list">
              <div className="feature-row__list-item">
                <CheckCircle2 size={18} />
                <span>Funil visual com etapas personalizáveis</span>
              </div>
              <div className="feature-row__list-item">
                <CheckCircle2 size={18} />
                <span>Histórico completo de conversas por lead</span>
              </div>
              <div className="feature-row__list-item">
                <CheckCircle2 size={18} />
                <span>Tags, filtros e busca inteligente</span>
              </div>
            </div>
          </div>

          <div className="feature-row__image">
            <img 
              src="/crm.png" 
              alt="CRM Automatizado Kronyx" 
              className="feature-row__mockup-img" 
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeatureCRM;
