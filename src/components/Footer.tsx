
const Footer = () => {
  return (
    <footer style={{ background: 'var(--color-bg-surface-elevated)', paddingTop: '4rem', paddingBottom: '2rem', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
      <div className="container">
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '3rem', marginBottom: '4rem' }}>
          
          <div style={{ gridColumn: 'span 2' }} className="footer-brand">
            <div style={{ marginBottom: '1rem' }}>
              <img src="/KRONYX SEM FUNDO.png" alt="Kronyx" style={{ height: '140px', objectFit: 'contain' }} />
            </div>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem', maxWidth: '300px' }}>
              A plataforma definitiva para quem quer dominar os Agentes de IA e lucrar na internet vendendo soluções sem digitar uma linha de código.
            </p>
          </div>

          <div>
            <h4 style={{ fontSize: '1.1rem', marginBottom: '1.5rem', color: 'white' }}>Plataforma</h4>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <li><a href="#funcionalidades" className="footer-link">Recursos</a></li>
              <li><a href="#planos" className="footer-link">Preços</a></li>
              <li><a href="#" className="footer-link">Login Cliente</a></li>
            </ul>
          </div>

          <div>
            <h4 style={{ fontSize: '1.1rem', marginBottom: '1.5rem', color: 'white' }}>Suporte Institucional</h4>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <li><a href="#" className="footer-link">Termos de Uso</a></li>
              <li><a href="#" className="footer-link">Política de Privacidade</a></li>
              <li><a href="#" className="footer-link">Contato e Suporte</a></li>
            </ul>
          </div>

        </div>

        <div style={{ borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '2rem', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem' }}>
            &copy; {new Date().getFullYear()} Kronyx. Todos os direitos reservados.
          </p>
        </div>

      </div>
      <style>{`
        .footer-link {
          color: var(--color-text-muted);
          transition: color 0.2s;
          font-size: 0.95rem;
        }
        .footer-link:hover {
          color: var(--color-accent);
        }
        @media (min-width: 1024px) {
          .footer-brand { max-width: 400px; }
        }
      `}</style>
    </footer>
  );
};

export default Footer;
