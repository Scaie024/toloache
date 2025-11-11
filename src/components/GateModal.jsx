import React from 'react';
import { COLORS, TEXTS } from '../utils/constants.js';
import '../styles/GateModal.css';

export default function GateModal({
  isOpen,
  name,
  setName,
  email,
  setEmail,
  acceptPrivacy,
  setAcceptPrivacy,
  loading,
  error,
  onActivate,
}) {
  if (!isOpen) return null;

  const isValid = name.trim() && acceptPrivacy;

  return (
    <div className="gate-overlay">
      <div className="gate-modal">
        <div className="gate-header">
          <h2 className="gate-title">{TEXTS.home.gate.title}</h2>
          <p className="gate-description">{TEXTS.home.gate.description}</p>
        </div>

        <form className="gate-form" onSubmit={(e) => { e.preventDefault(); onActivate(); }}>
          <div className="form-group">
            <label htmlFor="name" className="form-label">Nombre o alias</label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={TEXTS.home.gate.placeholder}
              className="form-input"
              disabled={loading}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="email" className="form-label">Email (opcional)</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="tu@email.com"
              className="form-input"
              disabled={loading}
            />
          </div>

          <div className="form-group checkbox-group">
            <input
              id="privacy"
              type="checkbox"
              checked={acceptPrivacy}
              onChange={(e) => setAcceptPrivacy(e.target.checked)}
              className="form-checkbox"
              disabled={loading}
              required
            />
            <label htmlFor="privacy" className="checkbox-label">
              {TEXTS.home.gate.checkbox}
            </label>
          </div>

          {error && (
            <div className="error-message">
              <span className="error-icon">⚠</span>
              <p>{error}</p>
            </div>
          )}

          <button
            type="submit"
            disabled={!isValid || loading}
            className="gate-button"
          >
            {loading ? 'Activando...' : TEXTS.home.gate.button}
          </button>
        </form>

        <p className="gate-footer">
          Tus datos están protegidos bajo LFPDPPP
        </p>
      </div>
    </div>
  );
}
