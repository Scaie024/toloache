import React, { useEffect, useState } from 'react';
import '../styles/theme-toggle.css';

export default function ThemeToggle({ className = '' }) {
  const [isDark, setIsDark] = useState(false);
  const [mounted, setMounted] = useState(false);

  // Inicializar tema desde localStorage o preferencia del sistema
  useEffect(() => {
    const saved = localStorage.getItem('theme-mode');
    let isDarkMode = false;

    if (saved) {
      isDarkMode = saved === 'dark';
    } else if (typeof window !== 'undefined') {
      // Preferencia del sistema si no hay guardada
      isDarkMode = window.matchMedia('(prefers-color-scheme: dark)').matches;
    }

    setIsDark(isDarkMode);
    applyTheme(isDarkMode);
    setMounted(true);
  }, []);

  const applyTheme = (dark) => {
    const html = document.documentElement;
    
    if (dark) {
      html.classList.add('theme-dark');
      html.setAttribute('data-theme', 'dark');
      document.body.style.backgroundColor = '#0a0a0a';
      document.body.style.color = '#f5f5f5';
    } else {
      html.classList.remove('theme-dark');
      html.removeAttribute('data-theme');
      document.body.style.backgroundColor = '#e4e2dd';
      document.body.style.color = '#000000';
    }
  };

  const toggle = () => {
    const newDark = !isDark;
    setIsDark(newDark);
    localStorage.setItem('theme-mode', newDark ? 'dark' : 'light');
    applyTheme(newDark);
  };

  if (!mounted) return null;

  return (
    <button
      type="button"
      onClick={toggle}
      className={`theme-toggle ${isDark ? 'dark' : 'light'} ${className}`}
      aria-pressed={isDark}
      aria-label={isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
      title={isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
    >
      {/* Icono de sol/luna */}
      {isDark ? (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="5"></circle>
          <line x1="12" y1="1" x2="12" y2="3"></line>
          <line x1="12" y1="21" x2="12" y2="23"></line>
          <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
          <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
          <line x1="1" y1="12" x2="3" y2="12"></line>
          <line x1="21" y1="12" x2="23" y2="12"></line>
          <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
          <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
        </svg>
      ) : (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
        </svg>
      )}
      <span className="theme-label">{isDark ? 'Luz' : 'Oscuro'}</span>
    </button>
  );
}
