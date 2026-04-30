import { Calendar, CheckCircle2 } from 'lucide-react';

const FeatureAgendamentos = () => {
  return (
    <section className="section">
      <div className="container">
        <div className="feature-row">
          <div className="feature-row__content">
            <div className="feature-row__badge">
              <Calendar size={14} /> Agendamento Automático
            </div>
            <h2 className="feature-row__title">
              Agendamentos Automáticos pela <span style={{ color: 'var(--primary)' }}>IA</span>
            </h2>
            <p className="feature-row__desc">
              O agente consulta horários disponíveis, agenda automaticamente e envia lembretes de confirmação — eliminando faltas e otimizando a agenda dos seus clientes.
            </p>
            <div className="feature-row__list">
              <div className="feature-row__list-item">
                <CheckCircle2 size={18} />
                <span>Agendamento direto pelo WhatsApp</span>
              </div>
              <div className="feature-row__list-item">
                <CheckCircle2 size={18} />
                <span>Lembretes automáticos de confirmação</span>
              </div>
              <div className="feature-row__list-item">
                <CheckCircle2 size={18} />
                <span>Reagendamentos e cancelamentos inteligentes</span>
              </div>
            </div>
          </div>

          <div className="feature-row__image">
            <img 
              src="/agendamento.png" 
              alt="Agendamento Automático Kronyx" 
              className="feature-row__mockup-img" 
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeatureAgendamentos;
