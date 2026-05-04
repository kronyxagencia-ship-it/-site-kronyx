import { Bot, CheckCircle2 } from 'lucide-react';

const FeatureAgents = () => {
  return (
    <section className="section" id="agentes">
      <div className="container">
        <div className="feature-row">
          <div className="feature-row__content reveal">
            <div className="feature-row__badge">
              <Bot size={14} /> Agentes de IA
            </div>
            <h2 className="feature-row__title">
              Crie Agentes Inteligentes Apenas com <span style={{ color: 'var(--accent)' }}>Prompts</span>
            </h2>
            <p className="feature-row__desc">
              Esqueça fluxos intermináveis do n8n. Descreva em texto o comportamento do agente, e a IA do Kronyx monta toda a lógica de atendimento — pronto para vender no WhatsApp em minutos.
            </p>
            <div className="feature-row__list">
              <div className="feature-row__list-item">
                <CheckCircle2 size={18} />
                <span>Sem código, sem fluxos — apenas prompts em português</span>
              </div>
              <div className="feature-row__list-item">
                <CheckCircle2 size={18} />
                <span>Personalidade, tom de voz e regras de negócio configuráveis</span>
              </div>
              <div className="feature-row__list-item">
                <CheckCircle2 size={18} />
                <span>Agente pronto para atender em menos de 5 minutos</span>
              </div>
            </div>
          </div>
          <div className="feature-row__image reveal" style={{ transitionDelay: '0.2s' }}>
            <img src="/gerador-agente.png" alt="Gerador de Agente com IA" className="feature-row__mockup-img" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeatureAgents;
