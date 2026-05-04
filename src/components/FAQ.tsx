import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const FAQ = () => {
  const faqs = [
    {
      question: "Preciso saber programar para usar o Kronyx?",
      answer: "Definitivamente não. O Kronyx foi criado justamente para que qualquer pessoa crie agentes de IA apenas descrevendo o que deseja em texto (prompts). A IA faz todo o trabalho técnico para você."
    },
    {
      question: "O Kronyx substitui o n8n e o Make?",
      answer: "Sim! Para o objetivo de captação e atendimento via agentes de IA, nós eliminamos a complexidade do n8n. Você não precisa montar fluxos, plugar nodes ou entender de webhooks."
    },
    {
      question: "Como funciona o sistema de Disparo em Massa?",
      answer: "Você pode importar sua lista de contatos diretamente no sistema e programar mensagens automáticas via WhatsApp. Diferente de outras plataformas, nosso agente de IA pode assumir as conversas assim que o cliente responder ao disparo."
    },
    {
      question: "Posso vender os agentes para empresas da minha cidade?",
      answer: "Esse é o principal objetivo! Nossos clientes cobram mensalidades de R$ 500 a R$ 2.000 para clínica odonto, imobiliárias e deliveries por fornecer esse atendimento automatizado. Com um cliente você paga a ferramenta."
    },
    {
      question: "Existe fidelidade ou posso cancelar quando quiser?",
      answer: "Não há fidelidade nos planos mensais. Você pode cancelar sua assinatura diretamente no painel quando quiser, sem burocracias."
    }
  ];

  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="section" style={{ background: 'var(--bg-white)' }}>
      <div className="container" style={{ maxWidth: '800px' }}>
        <div className="reveal" style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <div className="section-badge">❓ FAQ</div>
          <h2 style={{ fontSize: 'clamp(2rem, 3vw, 2.5rem)', marginBottom: '1rem' }}>Perguntas Frequentes</h2>
          <p style={{ color: 'var(--text-muted)' }}>Tire suas dúvidas antes de começar.</p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {faqs.map((faq, idx) => (
            <div 
              key={idx} 
              className="glass-panel reveal" 
              style={{ padding: '1.5rem', cursor: 'pointer', transition: 'all 0.3s', transitionDelay: `${idx * 0.08}s` }}
              onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3 style={{ fontSize: '1.1rem', fontWeight: openIndex === idx ? '600' : '500', margin: 0, color: openIndex === idx ? 'var(--accent)' : 'var(--text-dark)' }}>
                  {faq.question}
                </h3>
                <ChevronDown 
                  size={20} 
                  style={{ 
                    color: openIndex === idx ? 'var(--accent)' : 'var(--text-muted)',
                    transform: openIndex === idx ? 'rotate(180deg)' : 'rotate(0)',
                    transition: 'transform 0.3s'
                  }} 
                />
              </div>
              <div style={{ 
                maxHeight: openIndex === idx ? '200px' : '0', 
                overflow: 'hidden', 
                transition: 'max-height 0.3s ease-in-out, opacity 0.3s',
                opacity: openIndex === idx ? 1 : 0
              }}>
                <p style={{ paddingTop: '1rem', color: 'var(--text-body)', fontSize: '0.95rem', lineHeight: 1.6 }}>
                  {faq.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
