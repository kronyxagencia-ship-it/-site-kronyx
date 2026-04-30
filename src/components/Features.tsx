import { Bot, Send, Zap, TrendingUp, Users, MessageSquare } from 'lucide-react';

const Features = () => {
  const features = [
    {
      icon: <Bot size={32} />,
      title: "Agentes por Prompts",
      desc: "Descreva o que você quer que o assistente faça e a IA do Kronyx constrói tudo nos bastidores. Zero código."
    },
    {
      icon: <Send size={32} />,
      title: "Disparos em Massa",
      desc: "Automatize a captação de clientes. Importe listas e dispare campanhas diretamente pelo WhatsApp."
    },
    {
      icon: <MessageSquare size={32} />,
      title: "CRM Integrado",
      desc: "Acompanhe todas as conversas, classifique leads e veja o status de agendamentos em um painel único."
    },
    {
      icon: <Zap size={32} />,
      title: "Automação Imediata",
      desc: "Seu agente virtual atende 24 horas por dia, 7 dias por semana, respondendo dúvidas e marcando horários."
    },
    {
      icon: <Users size={32} />,
      title: "Múltiplos Clientes",
      desc: "Crie workspaces isolados para cada negócio local que você vender a solução."
    },
    {
      icon: <TrendingUp size={32} />,
      title: "Alta Lucratividade",
      desc: "Baixo custo de assinatura para você e alto valor percebido pelas clínicas e lojas que compram o robô."
    }
  ];

  return (
    <section id="funcionalidades" className="section" style={{ position: 'relative' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>Recursos Pensados para <span className="text-gradient">Lucrar</span></h2>
          <p style={{ color: 'var(--color-text-muted)', maxWidth: '600px', margin: '0 auto', fontSize: '1.1rem' }}>
            Tudo o que você precisa para estruturar seu serviço de IA e vender todos os dias.
          </p>
        </div>

        <div className="grid grid-3">
          {features.map((item, idx) => (
            <div key={idx} className="glass-panel" style={{ padding: '2rem', transition: 'transform 0.3s' }} onMouseOver={e => e.currentTarget.style.transform = 'translateY(-5px)'} onMouseOut={e => e.currentTarget.style.transform = 'translateY(0)'}>
              <div style={{ width: '60px', height: '60px', borderRadius: '1rem', background: 'rgba(0, 95, 163, 0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-accent)', marginBottom: '1.5rem', border: '1px solid rgba(0, 95, 163, 0.4)' }}>
                {item.icon}
              </div>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '0.75rem' }}>{item.title}</h3>
              <p style={{ color: 'var(--color-text-muted)' }}>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
