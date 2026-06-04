import { useState, useEffect } from 'react';
import './NavBar.css';

export default function NavBar() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > lastScrollY && currentScrollY > 80) {
        setHidden(true);
      } else {
        setHidden(false);
      }
      lastScrollY = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`bv-nav ${hidden ? 'bv-nav-hidden' : ''}`}>
      <div className="bv-container bv-nav-inner">
        <div className="bv-logo">
          <span className="bv-logo-bracket">[</span>GEO_DEV<span className="bv-logo-bracket">]</span>
        </div>
        <div className="bv-nav-links">
          <a href="#about">Обо мне</a>
          <a href="#skills">Навыки</a>
          <a href="#work">Проекты</a>
          <a href="#contact">Контакты</a>
        </div>
        <div className="bv-nav-right">
          <a className="bv-soc" href="https://github.com/georgiy-codes" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
            <i className="ti ti-brand-github"></i>
          </a>
          <a className="bv-soc" href="https://www.linkedin.com/in/georgiy-dev" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
            <i className="ti ti-brand-linkedin"></i>
          </a>
        </div>
      </div>
    </nav>
  );
}