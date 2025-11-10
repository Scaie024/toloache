import React from 'react';
import { TEXTS } from '../utils/constants.js';

export function GateModal({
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

  const handleSubmit = (e) => {
    e.preventDefault();
    onActivate();
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <h2>{TEXTS.home.gate.title}</h2>
        </div>

        <div className="modal-body">
          <p>{TEXTS.home.gate.description}</p>

          <form onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder={TEXTS.home.gate.placeholder}
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              disabled={loading}
              style={{
                width: '100%',
                padding: '0.75rem 1rem',
                marginBottom: '1rem',
                border: '1px solid #000000',
                borderRadius: '4px',
                fontFamily: "'Archivo', sans-serif",
              }}
            />

            <input
              type="email"
              placeholder="Tu email (opcional)"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={loading}
              style={{
                width: '100%',
                padding: '0.75rem 1rem',
                marginBottom: '1rem',
                border: '1px solid #000000',
                borderRadius: '4px',
                fontFamily: "'Archivo', sans-serif",
              }}
            />

            <div className="checkbox-wrapper">
              <input
                type="checkbox"
                id="privacy"
                checked={acceptPrivacy}
                onChange={(e) => setAcceptPrivacy(e.target.checked)}
                disabled={loading}
              />
              <label htmlFor="privacy">{TEXTS.home.gate.checkbox}</label>
            </div>

            {error && (
              <div
                style={{
                  color: '#dc2626',
                  fontSize: '0.875rem',
                  marginBottom: '1rem',
                  padding: '0.75rem',
                  backgroundColor: '#fee2e2',
                  borderRadius: '4px',
                }}
              >
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              style={{
                width: '100%',
                padding: '0.75rem 1rem',
                backgroundColor: '#000000',
                color: '#e4e2dd',
                border: 'none',
                borderRadius: '4px',
                fontWeight: 900,
                cursor: loading ? 'not-allowed' : 'pointer',
                opacity: loading ? 0.6 : 1,
              }}
            >
              {loading ? 'Activando...' : TEXTS.home.gate.button}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default GateModal;
