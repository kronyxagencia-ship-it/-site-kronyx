import { BarChart3, CheckCircle2 } from 'lucide-react';

const FeatureCRM = () => {
  return (
    <section className="section" id="crm">
      <div className="container">
        <div className="feature-row">
          <div className="feature-row__content reveal">
            <div className="feature-row__badge">
              <BarChart3 size={14} /> CRM Integrado
            </div>
            <h2 className="feature-row__title">
              Controle Total dos Seus Leads em um <span style={{ color: 'var(--accent)' }}>Painel Único</span>
            </h2>
            <p className="feature-row__desc">
              Organize leads por etapas do funil com visão completa de cada negociação. O CRM do Kronyx é automatizado pela IA — menos trabalho manual, mais conversões.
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
          <div className="feature-row__image reveal" style={{ transitionDelay: '0.2s' }}>
            <img src="/crm.png" alt="CRM Automatizado Kronyx" className="feature-row__mockup-img" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeatureCRM;
