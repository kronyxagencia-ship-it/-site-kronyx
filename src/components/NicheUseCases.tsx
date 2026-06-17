import { useState } from 'react';
import { Stethoscope, ShoppingBag, Building2, Utensils, Home, Dumbbell, ChevronRight } from 'lucide-react';

const niches = [
  {
    id: 'clinicas',
    icon: <Stethoscope size={22} />,
    label: 'Clínicas',
    color: '#0072C6',
    glow: 'rgba(0, 114, 198, 0.2)',
    headline: 'A Kronyx agenda, confirma e elimina faltas automaticamente.',
    description:
      'Sua recepcionista virtual responde 24h, agenda consultas, envia lembretes de confirmação e avisa de encaixes disponíveis — sem precisar de nenhum funcionário extra.',
    bullets: [
      'Agendamento pelo WhatsApp sem intervenção humana',
      'Lembretes automáticos que reduzem faltas em até 80%',
      'Histórico do paciente integrado ao CRM',
      'Triagem inicial por sintomas com IA',
    ],
    tags: ['Médicas', 'Odontológicas', 'Psicológicas', 'Estética'],
  },
  {
    id: 'lojas',
    icon: <ShoppingBag size={22} />,
    label: 'Lojas & E-commerce',
    color: '#7C3AED',
    glow: 'rgba(124, 58, 237, 0.2)',
    headline: 'A IA mostra os produtos, envia fotos e fecha a venda no WhatsApp.',
    description:
      'Com o Catálogo Inteligente, o agente entende o que o cliente quer, envia as imagens do produto, informa o preço e encaminha para o pagamento — tudo numa única conversa.',
    bullets: [
      'Catálogo de produtos com envio automático de imagens',
      'Qualificação do lead antes de transferir para vendedor',
      'Acompanhamento de pedido em tempo real',
      'Recuperação de carrinho abandonado automática',
    ],
    tags: ['Moda', 'Eletrônicos', 'Suplementos', 'Presentes'],
  },
  {
    id: 'imobiliarias',
    icon: <Building2 size={22} />,
    label: 'Imobiliárias',
    color: '#F59E0B',
    glow: 'rgba(245, 158, 11, 0.2)',
    headline: 'Envio automático de fotos, preços e visitas agendadas pelo WhatsApp.',
    description:
      'O agente entende o perfil do cliente (localização, metragem, faixa de preço) e envia automaticamente os imóveis que se encaixam — como um corretor disponível 24 horas.',
    bullets: [
      'Apresentação de imóveis com fotos e vídeos automaticamente',
      'Qualificação de interesse e capacidade financeira',
      'Agendamento de visitas sem contato humano',
      'Follow-up automático com leads frios',
    ],
    tags: ['Vendas', 'Locação', 'Lançamentos', 'Terrenos'],
  },
  {
    id: 'restaurantes',
    icon: <Utensils size={22} />,
    label: 'Restaurantes',
    color: '#EF4444',
    glow: 'rgba(239, 68, 68, 0.2)',
    headline: 'Pedidos, reservas e promoções gerenciados por IA.',
    description:
      'O agente recebe pedidos via WhatsApp, envia o cardápio digital com fotos, processa reservas de mesa e ainda dispara promoções do dia para a sua base de clientes.',
    bullets: [
      'Cardápio digital enviado automaticamente com fotos',
      'Pedidos e reservas sem precisar de atendente',
      'Disparo de promoções diárias para a base de clientes',
      'Pesquisa de satisfação automática pós-pedido',
    ],
    tags: ['Delivery', 'Presencial', 'Marmitaria', 'Dark Kitchen'],
  },
  {
    id: 'imoveis',
    icon: <Home size={22} />,
    label: 'Serviços Locais',
    color: '#10B981',
    glow: 'rgba(16, 185, 129, 0.2)',
    headline: 'Capte clientes na sua cidade com prospecção e atendimento automáticos.',
    description:
      'Extraia contatos de leads na sua cidade, dispare campanhas segmentadas e deixe a IA fazer o primeiro atendimento — só transferindo para você os leads que já têm interesse real.',
    bullets: [
      'Extração de leads locais por nicho e cidade',
      'Campanhas de prospecção automáticas no WhatsApp',
      'Primeiro atendimento e qualificação por IA',
      'Pipeline de vendas organizado no CRM integrado',
    ],
    tags: ['Hidráulica', 'Elétrica', 'Limpeza', 'Manutenção'],
  },
  {
    id: 'academias',
    icon: <Dumbbell size={22} />,
    label: 'Academias & Personal',
    color: '#EC4899',
    glow: 'rgba(236, 72, 153, 0.2)',
    headline: 'Matrículas, renovações e retenção de alunos no piloto automático.',
    description:
      'O agente aborda leads interessados, apresenta os planos, processa a matrícula e dispara mensagens de retenção para alunos que estão sumindo — sem você precisar fazer nada.',
    bullets: [
      'Captação de interessados e apresentação de planos',
      'Renovação automática antes do vencimento',
      'Campanhas de reengajamento para alunos inativos',
      'Suporte a dúvidas sobre treinos e horários 24h',
    ],
    tags: ['Academias', 'Personal', 'Crossfit', 'Pilates'],
  },
];

const NicheUseCases = () => {
  const [activeNiche, setActiveNiche] = useState(0);
  const niche = niches[activeNiche];

  return (
    <section
      id="casos-de-uso"
      style={{
        background: 'var(--bg-white)',
        padding: '6rem 0',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background glow */}
      <div
        style={{
          position: 'absolute',
          top: '10%',
          right: '-10%',
          width: '500px',
          height: '500px',
          background: `radial-gradient(circle, ${niche.glow} 0%, transparent 70%)`,
          transition: 'background 0.5s ease',
          pointerEvents: 'none',
        }}
      />

      <div className="container">
        {/* Header */}
        <div className="reveal" style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <div className="section-badge">🎯 Casos de Uso</div>
          <h2 style={{ fontSize: 'clamp(2rem, 4vw, 2.5rem)', color: 'var(--text-dark)', marginBottom: '1rem' }}>
            A Kronyx Funciona para{' '}
            <span style={{ color: 'var(--primary)' }}>o Seu Segmento</span>
          </h2>
          <p style={{ color: '#94a3b8', maxWidth: '580px', margin: '0 auto', fontSize: '1.1rem' }}>
            Escolha o seu nicho e veja como a IA se adapta à realidade do seu negócio.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr',
            gap: '2rem',
            alignItems: 'start',
          }}
          className="niche-grid"
        >
          {/* Tabs de nichos */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '0.75rem',
              justifyContent: 'center',
            }}
            className="niche-tabs"
          >
            {niches.map((n, i) => (
              <button
                key={n.id}
                onClick={() => setActiveNiche(i)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  padding: '0.625rem 1.25rem',
                  borderRadius: '999px',
                  border: `2px solid ${activeNiche === i ? n.color : 'rgba(255,255,255,0.07)'}`,
                  background: activeNiche === i ? `${n.color}18` : 'rgba(255,255,255,0.03)',
                  color: activeNiche === i ? n.color : '#94a3b8',
                  fontWeight: 600,
                  fontSize: '0.9rem',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  boxShadow: activeNiche === i ? `0 0 16px ${n.glow}` : 'none',
                }}
              >
                <span style={{ color: activeNiche === i ? n.color : '#64748b' }}>{n.icon}</span>
                {n.label}
              </button>
            ))}
          </div>

          {/* Card de conteúdo */}
          <div
            key={niche.id}
            className="niche-card-content"
            style={{
              background: 'var(--bg-light)',
              borderRadius: '20px',
              border: `1px solid ${niche.color}30`,
              boxShadow: `0 0 40px ${niche.glow}`,
              animation: 'nicheIn 0.4s ease',
              maxWidth: '900px',
              margin: '0 auto',
              width: '100%',
            }}
          >
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '2rem', alignItems: 'flex-start' }}>
              {/* Conteúdo esquerdo */}
              <div style={{ flex: '1', minWidth: 'min(100%, 260px)' }}>
                {/* Tags de sub-nicho */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '1.5rem' }}>
                  {niche.tags.map((tag) => (
                    <span
                      key={tag}
                      style={{
                        padding: '0.2rem 0.75rem',
                        borderRadius: '999px',
                        background: `${niche.color}15`,
                        color: niche.color,
                        fontSize: '0.775rem',
                        fontWeight: 600,
                        border: `1px solid ${niche.color}30`,
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <h3
                  style={{
                    fontSize: 'clamp(1.2rem, 2.5vw, 1.5rem)',
                    fontWeight: 800,
                    color: 'var(--text-dark)',
                    lineHeight: 1.3,
                    marginBottom: '1rem',
                  }}
                >
                  {niche.headline}
                </h3>

                <p style={{ color: '#94a3b8', lineHeight: 1.7, marginBottom: '1.75rem', fontSize: '0.975rem' }}>
                  {niche.description}
                </p>

                <a
                  href="#planos"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    padding: '0.75rem 1.5rem',
                    background: niche.color,
                    color: 'white',
                    borderRadius: '10px',
                    fontWeight: 700,
                    fontSize: '0.95rem',
                    textDecoration: 'none',
                    transition: 'all 0.3s ease',
                    boxShadow: `0 4px 14px ${niche.glow}`,
                  }}
                >
                  Solicitar análise gratuita <ChevronRight size={18} />
                </a>
              </div>

              {/* Lista de bullets */}
              <div style={{ flex: '1', minWidth: 'min(100%, 220px)' }}>
                <p style={{ fontSize: '0.8rem', color: '#64748b', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '1rem' }}>
                  O que a IA faz por você:
                </p>
                <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
                  {niche.bullets.map((b, i) => (
                    <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                      <span
                        style={{
                          width: '22px',
                          height: '22px',
                          borderRadius: '50%',
                          background: `${niche.color}20`,
                          border: `2px solid ${niche.color}`,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0,
                          marginTop: '1px',
                        }}
                      >
                        <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                          <path d="M1.5 5L3.8 7.5L8.5 2.5" stroke={niche.color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </span>
                      <span style={{ color: '#cbd5e1', fontSize: '0.95rem', lineHeight: 1.5 }}>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes nicheIn {
          from { opacity: 0; transform: translateY(12px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .niche-card-content {
          padding: 1.5rem;
        }
        @media (min-width: 768px) {
          .niche-card-content {
            padding: 2.5rem;
          }
        }
        @media (min-width: 1024px) {
          .niche-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
};

export default NicheUseCases;
