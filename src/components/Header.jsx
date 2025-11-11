import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { TEXTS } from '../utils/constants.js';
import '../styles/Header.css';

export default function Header({ onLegalesClick, onLogoClick }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const navMap = {
    'Inicio': '/',
    'Escalados(2)': '/escalados',
    'Agente+': '/agente-plus',
    'Workshop': '/workshop',
    'Casos de Uso': '/casos-uso',
  };

  return (
    <header className="header">
      <div className="header-container">
        <div className="logo">
          <h1 className="logo-text">
            <Link
              to="/"
              className="logo-link"
              onClick={(e) => {
                if (onLogoClick) onLogoClick();
              }}
            >
              scAIe
            </Link>
          </h1>
        </div>

        <nav className={`nav ${mobileMenuOpen ? 'nav-open' : ''}`} role="navigation" aria-label="Principal">
          <ul className="nav-list">
            {TEXTS.header.nav.map((label, i) => {
              const to = navMap[label] || '#';
              const isActive = location.pathname === to;
              return (
                <li key={i} className="nav-item">
                  <Link
                    to={to}
                    className={`nav-link ${isActive ? 'active' : ''}`}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <button
          className="legales-button"
          onClick={onLegalesClick}
          title="Abrir políticas y legales"
        >
          {TEXTS.header.legales}
        </button>

        <button
          className={`mobile-menu-button ${mobileMenuOpen ? 'active' : ''}`}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </header>
  );
}