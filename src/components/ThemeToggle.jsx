import React, { useEffect, useState } from 'react';

export default function ThemeToggle({ className = '' }) {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('theme-dark') === '1';
    setDark(saved);
    document.documentElement.classList.toggle('theme-dark', saved);
  }, []);

  const toggle = () => {
    const next = !dark;
    setDark(next);
    localStorage.setItem('theme-dark', next ? '1' : '0');
    document.documentElement.classList.toggle('theme-dark', next);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      className={`btn btn-outline ${className}`}
      aria-pressed={dark}
      title={dark ? 'Cambiar a claro' : 'Cambiar a oscuro'}
      style={{ padding: '0.4rem 0.8rem', fontSize: 12 }}
    >
      {dark ? 'Modo claro' : 'Modo oscuro'}
    </button>
  );
}
