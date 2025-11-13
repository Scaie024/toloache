import React, { useState, useEffect } from 'react';
import Sidebar from './Sidebar.jsx';
import '../styles/ChatLayout.css';

export default function ChatLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
      // En desktop, siempre abierto
      if (window.innerWidth >= 768) {
        setSidebarOpen(true);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const closeSidebar = () => {
    setSidebarOpen(false);
  };

  return (
    <div className="chat-layout">
      {/* Sidebar */}
      <Sidebar isOpen={sidebarOpen} onClose={closeSidebar} />

      {/* Contenido Principal */}
      <div className="chat-layout-main">
        {/* Header con botón de toggle para móvil */}
        <header className="chat-layout-header">
          {isMobile && (
            <button
              className="hamburger-btn"
              onClick={toggleSidebar}
              aria-label="Abrir menú"
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
          )}
          <div className="chat-layout-title">scAI - Tu Asistente Empresarial</div>
          <div className="chat-layout-spacer"></div>
        </header>

        {/* Contenido */}
        <main className="chat-layout-content">
          {children}
        </main>
      </div>
    </div>
  );
}
