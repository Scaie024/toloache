import React, { useEffect, useRef } from 'react';
import { formatDate } from '../utils/helpers.js';
import ChatMessage from './ChatMessage.jsx';
import InteractiveChips from './InteractiveChips.jsx';

export function ChatContainer({
  title,
  subtitle,
  messages,
  conversationId,
  loading,
  onSendMessage,
  onChipClick,
  userName,
}) {
  const messagesEndRef = useRef(null);
  const [inputValue, setInputValue] = React.useState('');

  // Auto-scroll al final de mensajes
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (inputValue.trim()) {
      onSendMessage(inputValue);
      setInputValue('');
    }
  };

  return (
    <div className="chat-container">
      <div className="chat-header">
        <h2>{title}</h2>
        <p>{subtitle}</p>
      </div>

      <div className="chat-messages">
        {messages.length === 0 && conversationId && (
          <div style={{ textAlign: 'center', opacity: 0.6, padding: '2rem' }}>
            <p>Iniciando conversación...</p>
          </div>
        )}

        {messages.map((message) => (
          <ChatMessage key={message.id} message={message} />
        ))}

        <div ref={messagesEndRef} />
      </div>

      <InteractiveChips onChipClick={onChipClick} />

      <div className="chat-input-area">
        <form className="chat-input-wrapper" onSubmit={handleSendMessage}>
          <input
            type="text"
            placeholder="Escribe tu mensaje aquí..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            disabled={loading}
          />
          <button type="submit" disabled={loading}>
            {loading ? 'Enviando...' : 'Enviar'}
          </button>
        </form>
      </div>
    </div>
  );
}

export default ChatContainer;
