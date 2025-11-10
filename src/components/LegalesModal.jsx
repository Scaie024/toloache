import React, { useState } from 'react';
import { TEXTS } from '../utils/constants.js';

export function LegalesModal({ isOpen, onClose }) {
  const [activeTab, setActiveTab] = useState('privacidad');

  if (!isOpen) return null;

  const tabs = [
    { id: 'privacidad', label: 'Privacidad', content: TEXTS.legales.privacidad },
    { id: 'arco', label: 'ARCO', content: TEXTS.legales.arco },
    { id: 'cookies', label: 'Cookies', content: TEXTS.legales.cookies },
    { id: 'transferencias', label: 'Transferencias', content: TEXTS.legales.transferencias },
    { id: 'retencion', label: 'Retención', content: TEXTS.legales.retencion },
    { id: 'seguridad', label: 'Seguridad', content: TEXTS.legales.seguridad },
  ];

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Legales</h2>
        </div>

        <div className="modal-body">
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '0.5rem',
              marginBottom: '1.5rem',
            }}
          >
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  padding: '0.5rem 1rem',
                  border: activeTab === tab.id ? '2px solid #000000' : '1px solid #000000',
                  backgroundColor:
                    activeTab === tab.id ? '#000000' : 'transparent',
                  color: activeTab === tab.id ? '#e4e2dd' : '#000000',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  fontSize: '0.85rem',
                  fontWeight: '400',
                  transition: 'all 0.3s ease',
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {tabs.map((tab) => (
            activeTab === tab.id && (
              <div key={tab.id}>
                <h4 style={{ marginBottom: '0.5rem' }}>{tab.label}</h4>
                <p>{tab.content}</p>
              </div>
            )
          ))}
        </div>

        <div className="modal-footer">
          <button className="primary" onClick={onClose}>
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
}

export default LegalesModal;
