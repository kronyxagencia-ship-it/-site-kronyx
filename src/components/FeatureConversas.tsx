import { MessageCircle, CheckCircle2 } from 'lucide-react';

const FeatureConversas = () => {
  return (
    <section className="section section--alt">
      <div className="container">
        <div className="feature-row feature-row--reverse">
          <div className="feature-row__content reveal">
            <div className="feature-row__badge">
              <MessageCircle size={14} /> Atendimento 24/7
            </div>
            <h2 className="feature-row__title">
              Conversas Naturais que <span style={{ color: 'var(--accent)' }}>Convertem em Vendas</span>
            </h2>
            <p className="feature-row__desc">
              Seu agente virtual atende como um humano real — tira dúvidas, conduz o lead até a conversão e fecha vendas mesmo de madrugada. Sem pausas, sem faltas, sem perder oportunidades.
            </p>
            <div className="feature-row__list">
              <div className="feature-row__list-item">
                <CheckCircle2 size={18} />
                <span>Respostas inteligentes e contextuais em tempo real</span>
              </div>
              <div className="feature-row__list-item">
                <CheckCircle2 size={18} />
                <span>Transferência para humano quando necessário</span>
              </div>
              <div className="feature-row__list-item">
                <CheckCircle2 size={18} />
                <span>Funciona 24 horas, inclusive fins de semana e feriados</span>
              </div>
            </div>
          </div>
          <div className="feature-row__image reveal" style={{ transitionDelay: '0.2s' }}>
            <img src="/conversa.png" alt="Conversas Naturais Kronyx" className="feature-row__mockup-img" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeatureConversas;
