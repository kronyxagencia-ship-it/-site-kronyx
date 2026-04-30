import { MessageCircle, CheckCircle2 } from 'lucide-react';

const FeatureConversas = () => {
  return (
    <section className="section section--alt">
      <div className="container">
        <div className="feature-row feature-row--reverse">
          <div className="feature-row__content">
            <div className="feature-row__badge">
              <MessageCircle size={14} /> Atendimento 24/7
            </div>
            <h2 className="feature-row__title">
              Conversas Naturais que <span style={{ color: 'var(--primary)' }}>Convertem</span>
            </h2>
            <p className="feature-row__desc">
              Seu agente virtual atende como um humano real — tira dúvidas, faz agendamentos e conduz o lead até a conversão, mesmo de madrugada. Sem pausas, sem faltas.
            </p>
            <div className="feature-row__list">
              <div className="feature-row__list-item">
                <CheckCircle2 size={18} />
                <span>Respostas inteligentes e contextuais</span>
              </div>
              <div className="feature-row__list-item">
                <CheckCircle2 size={18} />
                <span>Transferência para humano quando necessário</span>
              </div>
              <div className="feature-row__list-item">
                <CheckCircle2 size={18} />
                <span>Funciona 24 horas, inclusive fins de semana</span>
              </div>
            </div>
          </div>

          <div className="feature-row__image">
            <img 
              src="/conversa.png" 
              alt="Conversas Naturais Kronyx" 
              className="feature-row__mockup-img" 
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeatureConversas;
