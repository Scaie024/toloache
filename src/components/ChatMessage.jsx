import React from 'react';
import { formatDate } from '../utils/helpers.js';

export function ChatMessage({ message }) {
  return (
    <div className={`chat-message ${message.sender}`}>
      <div className="message-bubble">
        <p>{message.content}</p>
        <div className="message-time">{formatDate(message.timestamp)}</div>
      </div>
    </div>
  );
}

export default ChatMessage;
