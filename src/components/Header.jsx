import React, { useState } from 'react';
import { TEXTS } from '../utils/constants.js';

export function Header({ onLogoClick, onNavClick, onLegalesClick }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const handleNavClick = (link) => {
    onNavClick(link);
    setMobileMenuOpen(false);
  };

  return (
    <header className="header">
      <div className="header-logo" onClick={onLogoClick}>
        {TEXTS.header.logo}
      </div>

      <nav className={`header-nav ${mobileMenuOpen ? 'mobile-active' : ''}`}>
        {TEXTS.header.nav.map((item) => (
          <li key={item}>
            <a href="#" onClick={(e) => {
              e.preventDefault();
              handleNavClick(item);
            }}>
              {item}
            </a>
          </li>
        ))}
      </nav>

      <div className="header-right">
        <button className="legales-btn" onClick={onLegalesClick}>
          {TEXTS.header.legales}
        </button>
        <button className="hamburger" onClick={toggleMobileMenu} aria-label="Menú">
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </header>
  );
}

export default Header;
