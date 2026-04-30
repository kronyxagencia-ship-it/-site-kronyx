import { Bot, Send, MessageCircle, BarChart3, Calendar, Megaphone } from 'lucide-react';

const features = [
  {
    icon: <Bot size={24} />,
    title: 'Agentes de IA por Prompt',
    desc: 'Descreva o que quer, gere o agente e coloque pra rodar. Sem fluxos, sem código.',
    colorClass: 'feature-card__icon--primary',
  },
  {
    icon: <Send size={24} />,
    title: 'Disparos em Massa',
    desc: 'Importe listas e dispare campanhas automatizadas pelo WhatsApp para captar leads.',
    colorClass: 'feature-card__icon--accent',
  },
  {
    icon: <MessageCircle size={24} />,
    title: 'Atendimento 24/7',
    desc: 'Agente virtual atende, tira dúvidas e converte leads mesmo de madrugada.',
    colorClass: 'feature-card__icon--purple',
  },
  {
    icon: <BarChart3 size={24} />,
    title: 'CRM e Gestão de Leads',
    desc: 'Acompanhe todo o funil: mensagens enviadas, conversas ativas, clientes convertidos.',
    colorClass: 'feature-card__icon--orange',
  },
  {
    icon: <Calendar size={24} />,
    title: 'Agendamento Automático',
    desc: 'Integre agendamentos diretamente pelo chat. Sem idas e vindas no WhatsApp.',
    colorClass: 'feature-card__icon--pink',
  },
  {
    icon: <Megaphone size={24} />,
    title: 'Campanhas Inteligentes',
    desc: 'Segmente sua base, programe envios e acompanhe a taxa de abertura e resposta.',
    colorClass: 'feature-card__icon--green',
  },
];

const FeaturesGrid = () => {
  return (
    <section id="funcionalidades" className="section section--alt">
      <div className="container">
        <div className="text-center" style={{ marginBottom: '3.5rem' }}>
          <div className="section-badge">🚀 Funcionalidades</div>
          <h2 className="section-title">Tudo que você precisa para lucrar com IA</h2>
          <p className="section-subtitle">
            Uma plataforma completa de criação, gerenciamento e venda de agentes de inteligência artificial.
          </p>
        </div>

        <div className="grid grid--3">
          {features.map((f, i) => (
            <div className="feature-card" key={i}>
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
