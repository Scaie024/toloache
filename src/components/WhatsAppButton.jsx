import React from 'react';
import { URLS } from '../utils/constants.js';

export default function WhatsAppButton({ message = 'Hola, quiero saber más de scAIe', className = '' }) {
  const href = `${URLS.whatsapp}?text=${encodeURIComponent(message)}`;
  return (
    <a
      className={`wa-fab ${className}`}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Abrir WhatsApp"
      title="Escríbenos por WhatsApp"
    >
      {/* Simple WA glyph */}
      <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
        <path d="M20.52 3.48A11.93 11.93 0 0012 0C5.37 0 0 5.37 0 12c0 2.11.55 4.13 1.6 5.93L0 24l6.2-1.6A11.94 11.94 0 0012 24c6.63 0 12-5.37 12-12 0-3.2-1.25-6.2-3.48-8.52zM12 22a9.9 9.9 0 01-5.06-1.4l-.36-.2-3.68.95.99-3.59-.23-.37A9.94 9.94 0 1122 12c0 5.51-4.49 10-10 10zm5.65-7.35c-.31-.16-1.83-.9-2.11-1-.28-.1-.49-.16-.7.16-.21.31-.8 1-.98 1.2-.18.21-.36.24-.67.08-.31-.16-1.31-.48-2.5-1.53-.92-.82-1.54-1.83-1.72-2.14-.18-.31-.02-.48.14-.64.14-.14.31-.36.47-.54.16-.18.21-.31.31-.52.1-.21.05-.39-.03-.55-.08-.16-.7-1.68-.96-2.3-.25-.6-.51-.52-.7-.53h-.6c-.2 0-.52.08-.79.39s-1.04 1-1.04 2.43 1.07 2.82 1.22 3.02c.16.21 2.11 3.22 5.1 4.52.71.31 1.26.49 1.69.63.71.22 1.36.19 1.88.12.57-.08 1.83-.75 2.09-1.48.26-.74.26-1.37.18-1.5-.08-.13-.28-.21-.59-.37z"/>
      </svg>
    </a>
  );
}
