import { Bot, Send, MessageCircle, BarChart3, Calendar, Megaphone } from 'lucide-react';

const features = [
  {
    icon: <Bot size={24} />,
    title: 'Agentes de IA por Prompt',
    desc: 'Descreva o comportamento, a IA monta tudo. Sem fluxos, sem código — atendendo no WhatsApp em minutos.',
    colorClass: 'feature-card__icon--primary',
  },
  {
    icon: <Send size={24} />,
    title: 'Disparos em Massa',
    desc: 'Importe listas ou extraia leads da plataforma e dispare campanhas automatizadas pelo WhatsApp.',
    colorClass: 'feature-card__icon--accent',
  },
  {
    icon: <MessageCircle size={24} />,
    title: 'Atendimento 24/7',
    desc: 'Seu agente atende, qualifica e converte leads mesmo de madrugada. Zero pausas, zero faltas.',
    colorClass: 'feature-card__icon--purple',
  },
  {
    icon: <BarChart3 size={24} />,
    title: 'CRM Inteligente',
    desc: 'Funil visual, histórico de conversas e tags automáticas. Saiba exatamente onde cada lead está.',
    colorClass: 'feature-card__icon--orange',
  },
  {
    icon: <Calendar size={24} />,
    title: 'Agendamento Automático',
    desc: 'O agente consulta horários, agenda e envia lembretes — eliminando faltas e no-shows.',
    colorClass: 'feature-card__icon--pink',
  },
  {
    icon: <Megaphone size={24} />,
    title: 'Campanhas Inteligentes',
    desc: 'Segmente, programe e acompanhe taxa de abertura e conversão em tempo real.',
    colorClass: 'feature-card__icon--green',
  },
];

const FeaturesGrid = () => {
  return (
    <section id="funcionalidades" className="section section--alt tech-grid-bg">
      <div className="container">
        <div className="text-center reveal" style={{ marginBottom: '3.5rem' }}>
          <div className="section-badge">🚀 Funcionalidades</div>
          <h2 className="section-title">Tudo que Você Precisa para <span style={{ color: 'var(--accent)' }}>Lucrar com IA</span></h2>
          <p className="section-subtitle">
            Uma plataforma completa de criação, prospecção e venda de agentes de inteligência artificial.
          </p>
        </div>

        <div className="grid grid--3">
          {features.map((f, i) => (
            <div className="feature-card reveal" key={i} style={{ transitionDelay: `${i * 0.1}s` }}>
              <div className={`feature-card__icon ${f.colorClass}`}>{f.icon}</div>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesGrid;
