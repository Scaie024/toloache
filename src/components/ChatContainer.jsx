import React, { useState, useEffect, useRef } from 'react';
import { TEXTS } from '../utils/constants.js';
import { SendIcon, LoadingDotsIcon, SparkIcon } from './Icons.jsx';
import '../styles/ChatContainer.css';

export default function ChatContainer({
  title,
  subtitle,
  messages,
  conversationId,
  loading,
  error,
  onSendMessage,
  onChipClick,
  userName,
  showPersistentChips = true,
}) {
  const [input, setInput] = useState('');
  const messagesEndRef = useRef(null);
  const messagesContainerRef = useRef(null);

  useEffect(() => {
    setTimeout(() => {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  }, [messages]);

  const handleSend = () => {
    if (input.trim()) {
      onSendMessage(input);
      setInput('');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="chat-container" role="region" aria-label="Chat principal">
      {/* Header del Chat */}
      <div className="chat-header">
        <div className="header-inner">
          <h1 className="header-title">{title}</h1>
          <p className="header-subtitle">{subtitle}</p>
          {userName && (
            <p className="header-user" aria-live="polite">Hola, {userName}.</p>
          )}
        </div>
      </div>

      {/* Estado de error */}
      {error && (
        <div className="chat-error" role="alert" aria-live="assertive">
          <p>Hubo un problema al conectar con el chat. Puedes intentar de nuevo o escribirnos por WhatsApp.</p>
        </div>
      )}

      {/* Area de mensajes */}
      <div
        className="chat-messages-wrapper"
        ref={messagesContainerRef}
        aria-live="polite"
        aria-relevant="additions"
      >
        {messages.length === 0 && !conversationId ? (
          <div className="empty-state">
            <div className="empty-icon">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M20 2H4C2.9 2 2 2.9 2 4V22L6 18H20C21.1 18 22 17.1 22 16V4C22 2.9 21.1 2 20 2Z" fill="#000000" opacity="0.2"/>
              </svg>
            </div>
            <h3 className="empty-title">Comienza una conversación</h3>
            <p className="empty-text">Pregúntanos lo que necesites saber sobre nuestros servicios</p>
          </div>
        ) : (
          <div className="messages-list">
            {messages.map((msg, i) => (
              <div key={i} className={`message-group message-${msg.sender}`}>
                <div className="message-bubble">
                  <p className="message-content">{msg.content}</p>
                </div>
              </div>
            ))}
            
            {loading && (
              <div className="message-group message-bot">
                <div className="message-bubble loading-bubble">
                  <LoadingDotsIcon />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        )}
      </div>

      {/* Chips persistentes */}
      {showPersistentChips && (
        <div className="chips-container chips-sticky">
          <div className="chips-inner">
            <p className="chips-label">OPCIONES RÁPIDAS</p>
            <div className="chips-grid">
              {TEXTS.home.chips.map((chip, i) => (
                <button
                  key={i}
                  className="chip-button"
                  onClick={() => onChipClick(chip.action)}
                  type="button"
                  aria-label={chip.label}
                >
                  <span className="chip-text" style={{display:'inline-flex', alignItems:'center', gap:6}}>
                    <SparkIcon size={14} /> {chip.label}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Input Area */}
      <div className="chat-input-container" aria-label="Enviar mensaje">
        <div className="input-inner">
          <textarea
            className="chat-textarea"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Escribe tu pregunta aquí..."
            disabled={loading}
            rows="1"
          />
          <button 
            className="send-btn"
            onClick={handleSend}
            disabled={loading || !input.trim()}
            type="button"
            aria-label="Enviar mensaje"
          >
            <SendIcon />
          </button>
          <a
            href={`https://wa.me/525625041732?text=${encodeURIComponent(input.trim() || 'Hola, quiero más información de scAIe')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="send-btn wa-btn"
            aria-label="Enviar por WhatsApp"
            title="Enviar esta consulta por WhatsApp"
          >WA</a>
        </div>
        <p className="input-hint">Presiona Enter para enviar</p>
      </div>
    </div>
  );
}
