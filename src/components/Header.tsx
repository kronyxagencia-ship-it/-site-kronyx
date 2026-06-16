import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
  }, [mobileOpen]);

  return (
    <>
      <header className={`header ${isScrolled ? 'header--scrolled' : ''}`}>
        <div className="container">
          <div className="header__inner">

            {/* Logo */}
            <a href="#" className="header__logo">
              <img src="/KRONYX SEM FUNDO.png" alt="Kronyx" style={{ height: '120px', objectFit: 'contain', maxHeight: '120px' }} />
            </a>

            {/* Nav Desktop */}
            <nav className="header__nav">
              <ul>
                <li><a href="#funcionalidades">Funcionalidades</a></li>
                <li><a href="#agentes">Agentes de IA</a></li>
                <li><a href="#disparos">Disparos</a></li>
                <li><a href="#crm">CRM</a></li>
                <li><a href="#planos">Planos</a></li>
              </ul>
            </nav>

            {/* CTA Desktop */}
            <div className="header__actions">
              <a href="#" className="btn btn--ghost">Entrar</a>
              <a href="#planos" className="btn btn--primary">Solicitar análise</a>
            </div>

            {/* Mobile hamburger */}
            <button className="header__mobile-btn" onClick={() => setMobileOpen(true)}>
              <Menu size={28} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="mobile-menu">
          <button className="mobile-menu__close" onClick={() => setMobileOpen(false)}>
            <X size={28} />
          </button>
          <a href="#funcionalidades" onClick={() => setMobileOpen(false)}>Funcionalidades</a>
          <a href="#agentes" onClick={() => setMobileOpen(false)}>Agentes de IA</a>
          <a href="#disparos" onClick={() => setMobileOpen(false)}>Disparos</a>
          <a href="#crm" onClick={() => setMobileOpen(false)}>CRM</a>
          <a href="#planos" onClick={() => setMobileOpen(false)}>Planos</a>
          <div style={{ marginTop: '2rem' }}>
            <a href="#planos" className="btn btn--primary btn--lg" style={{ width: '100%' }} onClick={() => setMobileOpen(false)}>Solicitar análise gratuita</a>
          </div>
        </div>
      )}
    </>
  );
};

export default Header;
