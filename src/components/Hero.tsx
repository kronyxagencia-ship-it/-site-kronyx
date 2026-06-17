import { ArrowRight, Zap, Shield, TrendingUp } from 'lucide-react';

const trustBadges = [
  { icon: <Zap size={14} />, text: 'Responde em segundos' },
  { icon: <Shield size={14} />, text: 'Sem risco de banimento' },
  { icon: <TrendingUp size={14} />, text: 'Escala sem limites' },
];

const Hero = () => {
  return (
    <section className="hero tech-grid-bg">
      {/* Glow Orbs */}
      <div className="glow-orb" style={{ width: '600px', height: '600px', background: 'rgba(0, 114, 198, 0.1)', top: '-200px', left: '50%', transform: 'translateX(-50%)' }} />
      <div className="glow-orb" style={{ width: '350px', height: '350px', background: 'rgba(0, 194, 168, 0.07)', bottom: '5%', right: '0%', animationDelay: '3s' }} />
      <div className="glow-orb" style={{ width: '250px', height: '250px', background: 'rgba(139, 92, 246, 0.06)', top: '30%', left: '2%', animationDelay: '6s' }} />

      <div className="container">

        <div className="hero__live-badge animate-in animate-delay-1">
          <span className="hero__live-dot" />
          <span>+1.500 agentes ativos agora</span>
          <span className="hero__live-sep hero__hide-mobile">·</span>
          <span className="hero__hide-mobile">IA para todo tipo de negócio</span>
        </div>

        {/* Headline */}
        <h1 className="hero__headline animate-in animate-delay-2">
          A <span className="hero__highlight">IA que Trabalha</span> pelo seu{' '}
          <span className="hero__highlight-alt">Negócio 24h por Dia</span>
        </h1>

        {/* Subtitle */}
        <p className="hero__subtitle animate-in animate-delay-3">
          Atendimento automático, captura de leads e fechamento de vendas — sem código, sem equipe extra. Funciona para clínicas, lojas físicas/online, concessionárias, restaurantes e qualquer outro negócio.
        </p>

        {/* Trust badges */}
        <div className="hero__trust animate-in animate-delay-3">
          {trustBadges.map((b, i) => (
            <div key={i} className="hero__trust-item">
              <span className="hero__trust-icon">{b.icon}</span>
              {b.text}
            </div>
          ))}
        </div>

        {/* CTA Buttons */}
        <div className="hero__actions animate-in animate-delay-3">
          <a href="#planos" className="btn btn--primary btn--lg hero__cta-primary">
            Solicitar análise gratuita <ArrowRight size={20} />
          </a>
          <a href="#funcionalidades" className="btn btn--outline btn--lg">
            Ver como funciona
          </a>
        </div>

      </div>
    </section>
  );
};

export default Hero;
