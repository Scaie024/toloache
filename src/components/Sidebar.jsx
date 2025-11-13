import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import '../styles/Sidebar.css';

export default function Sidebar({ isOpen, onClose }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [expandedMenus, setExpandedMenus] = useState({});

  const menuItems = [
    { id: 'home', label: 'Inicio', path: '/', icon: '🏠' },
    { id: 'escalados', label: 'Escalados(2)', path: '/escalados', icon: '📈' },
    { id: 'agente', label: 'Agente+', path: '/agente-plus', icon: '🤖' },
    { id: 'workshop', label: 'Workshop', path: '/workshop', icon: '📚' },
    { id: 'casos', label: 'Casos de Uso', path: '/casos-uso', icon: '📊' },
  ];

  const handleNavigation = (path) => {
    navigate(path);
    // Cerrar sidebar en móvil después de navegar
    if (window.innerWidth < 768 && onClose) {
      onClose();
    }
  };

  const isActive = (path) => location.pathname === path;

  return (
    <>
      {/* Overlay para móvil */}
      {isOpen && (
        <div className="sidebar-overlay" onClick={onClose} />
      )}

      <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
        {/* Header del Sidebar */}
        <div className="sidebar-header">
          <h1 className="sidebar-logo">scAI</h1>
          <button className="sidebar-close-btn" onClick={onClose} aria-label="Cerrar sidebar">
            ✕
          </button>
        </div>

        {/* Nueva Conversación */}
        <button className="new-chat-btn">
          <span className="new-chat-icon">+</span>
          Nueva Conversación
        </button>

        {/* Separador */}
        <div className="sidebar-divider"></div>

        {/* Menú de Navegación */}
        <nav className="sidebar-nav">
          <p className="sidebar-section-title">Navegación</p>
          
          {menuItems.map((item) => (
            <button
              key={item.id}
              className={`nav-item ${isActive(item.path) ? 'active' : ''}`}
              onClick={() => handleNavigation(item.path)}
              title={item.label}
            >
              <span className="nav-icon">{item.icon}</span>
              <span className="nav-label">{item.label}</span>
            </button>
          ))}
        </nav>

        {/* Footer del Sidebar */}
        <div className="sidebar-footer">
          <button className="sidebar-footer-btn">
            <span>⚙️</span>
            Configuración
          </button>
          <button className="sidebar-footer-btn">
            <span>❓</span>
            Ayuda
          </button>
        </div>
      </aside>
    </>
  );
}
