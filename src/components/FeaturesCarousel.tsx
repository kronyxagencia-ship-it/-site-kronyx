import { useState, useRef, useEffect, useCallback } from 'react';
import { Bot, Search, BarChart3, MessageCircle, Calendar, Megaphone, ChevronLeft, ChevronRight, ShoppingBag } from 'lucide-react';

const features = [
  {
    badge: 'Agentes de IA',
    icon: <Bot size={20} />,
    title: 'Crie Agentes Inteligentes Apenas com Prompts',
    accentWord: 'Prompts',
    image: '/gerador-agente.png',
    imageAlt: 'Gerador de Agente com IA',
    description:
      'Esqueça fluxos intermináveis do n8n. Descreva em texto o comportamento do agente e a IA do Kronyx monta toda a lógica de atendimento — pronto para vender no WhatsApp em minutos.',
    bullets: [
      'Sem código, sem fluxos — apenas prompts em português',
      'Personalidade, tom de voz e regras de negócio configuráveis',
      'Agente pronto para atender em menos de 5 minutos',
    ],
    color: '#0072C6',
    glow: 'rgba(0, 114, 198, 0.35)',
  },
  {
    badge: 'Prospecção Inteligente',
    icon: <Search size={20} />,
    title: 'Extraia Leads Reais de Qualquer Cidade do Brasil',
    accentWord: 'Brasil',
    image: '/cap-leads.png',
    imageAlt: 'Extração de Leads Kronyx',
    description:
      'Chega de listas compradas e desatualizadas. Digite o segmento e a cidade — clínicas, restaurantes, concessionárias — e extraia milhares de contatos verificados direto da plataforma.',
    bullets: [
      'Busca segmentada por nicho e localização exata',
      'Extração de contatos reais e atualizados em segundos',
      'Integração imediata com o sistema de disparos em massa',
    ],
    color: '#0072C6',
    glow: 'rgba(0, 114, 198, 0.35)',
  },
  {
    badge: 'CRM Integrado',
    icon: <BarChart3 size={20} />,
    title: 'Controle Total dos Seus Leads em um Painel Único',
    accentWord: 'Único',
    image: '/crm.png',
    imageAlt: 'CRM Automatizado Kronyx',
    description:
      'Organize leads por etapas do funil com visão completa de cada negociação. O CRM do Kronyx é automatizado pela IA — menos trabalho manual, mais conversões.',
    bullets: [
      'Funil visual com etapas personalizáveis',
      'Histórico completo de conversas por lead',
      'Tags, filtros e busca inteligente',
    ],
    color: '#0072C6',
    glow: 'rgba(0, 114, 198, 0.35)',
  },
  {
    badge: 'Atendimento 24/7',
    icon: <MessageCircle size={20} />,
    title: 'Conversas Naturais que Convertem em Vendas',
    accentWord: 'Vendas',
    image: '/conversa.png',
    imageAlt: 'Conversas Naturais Kronyx',
    description:
      'Seu agente virtual atende como um humano real — tira dúvidas, conduz o lead até a conversão e fecha vendas mesmo de madrugada. Sem pausas, sem faltas, sem perder oportunidades.',
    bullets: [
      'Respostas inteligentes e contextuais em tempo real',
      'Transferência para humano quando necessário',
      'Funciona 24 horas, inclusive fins de semana e feriados',
    ],
    color: '#0072C6',
    glow: 'rgba(0, 114, 198, 0.35)',
  },
  {
    badge: 'Agendamento Automático',
    icon: <Calendar size={20} />,
    title: 'Agenda Lotada no Piloto Automático',
    accentWord: 'Automático',
    image: '/agendamento.png',
    imageAlt: 'Agendamento Automático Kronyx',
    description:
      'O agente consulta horários disponíveis, agenda automaticamente e envia lembretes de confirmação — eliminando faltas e otimizando a agenda dos seus clientes.',
    bullets: [
      'Agendamento direto pelo WhatsApp, sem atrito',
      'Lembretes automáticos que reduzem faltas em até 80%',
      'Reagendamentos e cancelamentos inteligentes',
    ],
    color: '#0072C6',
    glow: 'rgba(0, 114, 198, 0.35)',
  },
  {
    badge: 'Campanhas Inteligentes',
    icon: <Megaphone size={20} />,
    title: 'Segmente, Dispare e Acompanhe os Resultados',
    accentWord: 'Resultados',
    image: '/campanha.png',
    imageAlt: 'Campanhas Inteligentes Kronyx',
    description:
      'Crie campanhas para a sua lista do CRM ou para leads extraídos da plataforma. Variações automáticas de mensagens protegem seu número contra banimentos no WhatsApp.',
    bullets: [
      'Segmentação por tags, status e comportamento',
      'Templates pré-prontos para cada nicho de mercado',
      'Métricas de abertura, resposta e conversão em tempo real',
    ],
    color: '#0072C6',
    glow: 'rgba(0, 114, 198, 0.35)',
  },
  {
    badge: 'Catálogo Inteligente',
    icon: <ShoppingBag size={20} />,
    title: 'Catálogo de Produtos com Envio Automático de Imagens',
    accentWord: 'Imagens',
    image: '/catalogo.jpeg',
    imageAlt: 'Catálogo Inteligente Kronyx',
    description:
      'Cadastre seus produtos com valor, descrição e fotos. A IA identifica qual produto o cliente deseja e envia as imagens automaticamente no WhatsApp durante a conversa.',
    bullets: [
      'Cadastro detalhado de produtos com múltiplas fotos',
      'IA envia imagens no momento certo da negociação',
      'Aumento imediato na conversão de produtos físicos',
    ],
    color: '#0072C6',
    glow: 'rgba(0, 114, 198, 0.35)',
  },
];

const FeaturesCarousel = () => {
  const [current, setCurrent] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [dragStartX, setDragStartX] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const trackRef = useRef<HTMLDivElement>(null);
  const autoplayRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const goTo = useCallback(
    (index: number) => {
      if (isAnimating) return;
      setIsAnimating(true);
      setCurrent((index + features.length) % features.length);
      setTimeout(() => setIsAnimating(false), 600);
    },
    [isAnimating]
  );

  const prev = () => goTo(current - 1);
  const next = () => goTo(current + 1);

  const startAutoplay = useCallback(() => {
    if (autoplayRef.current) clearInterval(autoplayRef.current);
    autoplayRef.current = setInterval(() => {
      setCurrent((c) => (c + 1) % features.length);
    }, 6000);
  }, []);

  const stopAutoplay = () => {
    if (autoplayRef.current) clearInterval(autoplayRef.current);
  };

  useEffect(() => {
    startAutoplay();
    return () => stopAutoplay();
  }, [startAutoplay]);

  // Touch / drag handlers
  const handleDragStart = (clientX: number) => {
    stopAutoplay();
    setDragging(true);
    setDragStartX(clientX);
    setDragOffset(0);
  };

  const handleDragMove = (clientX: number) => {
    if (!dragging) return;
    setDragOffset(clientX - dragStartX);
  };

  const handleDragEnd = () => {
    if (!dragging) return;
    setDragging(false);
    if (dragOffset < -60) next();
    else if (dragOffset > 60) prev();
    setDragOffset(0);
    startAutoplay();
  };

  const feature = features[current];

  const highlightTitle = (title: string, accent: string) => {
    const idx = title.lastIndexOf(accent);
    if (idx === -1) return <>{title}</>;
    return (
      <>
        {title.slice(0, idx)}
        <span className="fc-accent">{accent}</span>
        {title.slice(idx + accent.length)}
      </>
    );
  };

  return (
    <section id="funcionalidades" className="fc-section">
      {/* Background grid */}
      <div className="fc-bg-grid" />

      <div className="container">
        {/* Header */}
        <div className="fc-header reveal">
          <div className="fc-header__badge">
            <span className="fc-header__badge-dot" />
            Plataforma Completa
          </div>
          <h2 className="fc-header__title">
            Tudo que Você Precisa para{' '}
            <span className="text-gradient">Escalar</span>
          </h2>
          <p className="fc-header__subtitle">
            Do agente inteligente ao CRM automatizado — cada funcionalidade foi
            pensada para gerar mais vendas com menos esforço.
          </p>
        </div>

        {/* Carousel */}
        <div
          className="fc-carousel"
          onMouseEnter={stopAutoplay}
          onMouseLeave={() => {
            handleDragEnd();
            startAutoplay();
          }}
          onMouseDown={(e) => handleDragStart(e.clientX)}
          onMouseMove={(e) => handleDragMove(e.clientX)}
          onMouseUp={handleDragEnd}
          onTouchStart={(e) => handleDragStart(e.touches[0].clientX)}
          onTouchMove={(e) => handleDragMove(e.touches[0].clientX)}
          onTouchEnd={handleDragEnd}
          ref={trackRef}
          style={{ userSelect: 'none' }}
        >
          {/* Slide */}
          <div
            className="fc-slide"
            key={current}
            style={
              {
                '--fc-color': feature.color,
                '--fc-glow': feature.glow,
                transform: dragging ? `translateX(${dragOffset * 0.1}px)` : undefined,
              } as React.CSSProperties
            }
          >
            {/* Left: Content */}
            <div className="fc-slide__content">
              <div className="fc-slide__badge">
                <span className="fc-slide__badge-icon" style={{ color: feature.color }}>
                  {feature.icon}
                </span>
                {feature.badge}
              </div>

              <h3 className="fc-slide__title">
                {highlightTitle(feature.title, feature.accentWord)}
              </h3>

              <p className="fc-slide__desc">{feature.description}</p>

              <ul className="fc-slide__bullets">
                {feature.bullets.map((b, i) => (
                  <li key={i} className="fc-slide__bullet">
                    <span
                      className="fc-slide__bullet-dot"
                      style={{ background: feature.color, boxShadow: `0 0 8px ${feature.glow}` }}
                    />
                    {b}
                  </li>
                ))}
              </ul>
            </div>

            {/* Right: Image */}
            <div className="fc-slide__image-wrap">
              <div
                className="fc-slide__image-glow"
                style={{ background: `radial-gradient(ellipse at center, ${feature.glow} 0%, transparent 70%)` }}
              />
              <div className="fc-slide__image-frame" style={{ background: `linear-gradient(135deg, rgba(12,21,33,0.9) 0%, rgba(22,32,50,0.8) 100%)` }}>
                <img
                  src={feature.image}
                  alt={feature.imageAlt}
                  className="fc-slide__image"
                  draggable={false}
                  onError={(e) => {
                    const target = e.currentTarget;
                    target.style.display = 'none';
                    const parent = target.parentElement;
                    if (parent && !parent.querySelector('.fc-img-fallback')) {
                      const fallback = document.createElement('div');
                      fallback.className = 'fc-img-fallback';
                      fallback.innerHTML = `<div style="display:flex;flex-direction:column;align-items:center;justify-content:center;height:100%;gap:1rem;padding:2rem;text-align:center;"><div style="width:64px;height:64px;border-radius:50%;background:${feature.glow};display:flex;align-items:center;justify-content:center;font-size:2rem;">🖼️</div><p style="color:#64748b;font-size:0.875rem;">Preview em breve</p></div>`;
                      parent.appendChild(fallback);
                    }
                  }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="fc-controls">
          <button className="fc-btn fc-btn--arrow" onClick={prev} aria-label="Anterior">
            <ChevronLeft size={20} />
          </button>

          {/* Dots */}
          <div className="fc-dots">
            {features.map((f, i) => (
              <button
                key={i}
                className={`fc-dot${i === current ? ' fc-dot--active' : ''}`}
                style={i === current ? { background: f.color, boxShadow: `0 0 10px ${f.glow}` } : {}}
                onClick={() => goTo(i)}
                aria-label={`Ir para ${f.badge}`}
              />
            ))}
          </div>

          <button className="fc-btn fc-btn--arrow" onClick={next} aria-label="Próximo">
            <ChevronRight size={20} />
          </button>
        </div>

        {/* Progress bar */}
        <div className="fc-progress-bar">
          <div
            className="fc-progress-fill"
            style={{ background: feature.color, width: `${((current + 1) / features.length) * 100}%` }}
          />
        </div>

        {/* Feature index label */}
        <p className="fc-counter">
          <span style={{ color: feature.color }}>{String(current + 1).padStart(2, '0')}</span>
          {' / '}
          {String(features.length).padStart(2, '0')}
        </p>
      </div>
    </section>
  );
};

export default FeaturesCarousel;
