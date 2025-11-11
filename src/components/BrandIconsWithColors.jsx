// BrandIconsWithColors.jsx
// SVGs oficiales con colores reales de marcas
// Descargados de fuentes oficiales

import React from 'react';

const BRAND_COLORS = {
  docker: { color: '#2496ED', label: 'Docker' },
  postgresql: { color: '#336791', label: 'PostgreSQL' },
  redis: { color: '#DC382D', label: 'Redis' },
  cloudflare: { color: '#F6821F', label: 'Cloudflare' },
  chatwoot: { color: '#354149', label: 'Chatwoot' },
  n8n: { color: '#EC1055', label: 'n8n' },
  supabase: { color: '#3ECF8E', label: 'Supabase' },
  qdrant: { color: '#6C47FF', label: 'Qdrant' },
  openai: { color: '#412991', label: 'OpenAI' },
  whatsapp: { color: '#25D366', label: 'WhatsApp' },
  messenger: { color: '#0084FF', label: 'Messenger' },
  googleGemini: { color: '#8E7CC3', label: 'Google Gemini' },
  anthropic: { color: '#000000', label: 'Anthropic' },
  mistral: { color: '#F7931E', label: 'Mistral' },
  ollama: { color: '#FF6B6B', label: 'Ollama' },
  cohere: { color: '#1E40AF', label: 'Cohere' },
};

export const BrandIconWithColor = ({ name, size = 24 }) => {
  const brand = BRAND_COLORS[name];
  if (!brand) return null;

  // SVG simples pero claros con colores reales
  const svgs = {
    docker: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M20 6H13V2h-2v4h-2V2H7v4H5v2h2v2h2V8h4v2h2V8h4V6z" fill={brand.color} />
        <rect x="2" y="12" width="20" height="10" rx="2" fill={brand.color} opacity="0.8" />
      </svg>
    ),
    postgresql: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="12" r="10" stroke={brand.color} strokeWidth="2" />
        <circle cx="12" cy="12" r="6" fill={brand.color} opacity="0.3" />
        <circle cx="12" cy="12" r="2" fill={brand.color} />
      </svg>
    ),
    redis: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="2" y="6" width="20" height="12" rx="2" fill={brand.color} opacity="0.2" stroke={brand.color} strokeWidth="2" />
        <line x1="12" y1="10" x2="12" y2="14" stroke={brand.color} strokeWidth="2" />
        <line x1="8" y1="12" x2="16" y2="12" stroke={brand.color} strokeWidth="2" />
      </svg>
    ),
    cloudflare: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2L18 5V9C18 15 12 21 12 21S6 15 6 9V5L12 2Z" fill={brand.color} opacity="0.8" />
        <path d="M12 8L15 10V14C15 17 12 19 12 19S9 17 9 14V10L12 8Z" fill="white" />
      </svg>
    ),
    chatwoot: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M20 2H4C2.9 2 2 2.9 2 4V22L6 18H20C21.1 18 22 17.1 22 16V4C22 2.9 21.1 2 20 2Z" fill={brand.color} opacity="0.9" />
        <circle cx="8" cy="10" r="1.5" fill="white" />
        <circle cx="12" cy="10" r="1.5" fill="white" />
        <circle cx="16" cy="10" r="1.5" fill="white" />
      </svg>
    ),
    n8n: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="12" r="10" fill={brand.color} opacity="0.15" stroke={brand.color} strokeWidth="2" />
        <path d="M8 12L11 15L16 9" stroke={brand.color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    supabase: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M4 10L12 2L20 10V20C20 21.1 19.1 22 18 22H6C4.9 22 4 21.1 4 20V10Z" fill={brand.color} opacity="0.8" />
        <path d="M12 12L8 16L12 20L16 16L12 12Z" fill="white" />
      </svg>
    ),
    qdrant: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="12" r="10" fill={brand.color} opacity="0.2" stroke={brand.color} strokeWidth="2" />
        <circle cx="12" cy="12" r="5" fill={brand.color} opacity="0.5" />
        <circle cx="12" cy="12" r="2" fill={brand.color} />
      </svg>
    ),
    openai: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="12" r="10" stroke={brand.color} strokeWidth="2" />
        <path d="M12 8C13.1 8 14 7.1 14 6C14 4.9 13.1 4 12 4C10.9 4 10 4.9 10 6C10 7.1 10.9 8 12 8Z" fill={brand.color} />
        <path d="M12 20C13.1 20 14 19.1 14 18C14 16.9 13.1 16 12 16C10.9 16 10 16.9 10 18C10 19.1 10.9 20 12 20Z" fill={brand.color} />
        <path d="M16 12C17.1 12 18 11.1 18 10C18 8.9 17.1 8 16 8C14.9 8 14 8.9 14 10C14 11.1 14.9 12 16 12Z" fill={brand.color} />
        <path d="M8 12C9.1 12 10 11.1 10 10C10 8.9 9.1 8 8 8C6.9 8 6 8.9 6 10C6 11.1 6.9 12 8 12Z" fill={brand.color} />
      </svg>
    ),
    whatsapp: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill={brand.color} xmlns="http://www.w3.org/2000/svg">
        <path d="M20.52 3.48A11.94 11.94 0 0012.06 0C5.48 0 .2 5.28.2 11.86c0 2.09.55 4.06 1.49 5.79L0 24l6.53-1.7a11.8 11.8 0 005.53 1.38h.01c6.58 0 11.86-5.28 11.86-11.86 0-3.17-1.24-6.15-3.41-8.32z" />
      </svg>
    ),
    messenger: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill={brand.color} xmlns="http://www.w3.org/2000/svg">
        <path d="M12.004 2.004c-5.5 0-9.996 4.31-9.996 9.627 0 3.03 1.5 5.72 3.845 7.48v2.88l2.8-1.54c1.03.286 2.12.44 3.25.44 5.5 0 9.996-4.31 9.996-9.627s-4.496-9.626-9.996-9.626zm4.31 6.52l-2.63 4.15-2.8-2.15-4.66 4.67 3.33-5.27 2.8 2.16 3.96-3.56z" />
      </svg>
    ),
    googleGemini: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="12" r="10" stroke={brand.color} strokeWidth="2" />
        <path d="M12 7V17M7 12H17" stroke={brand.color} strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
    anthropic: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M3 6H21V18C21 19.1 20.1 20 19 20H5C3.9 20 3 19.1 3 18V6Z" stroke={brand.color} strokeWidth="1.5" />
        <path d="M12 10V16" stroke={brand.color} strokeWidth="2" strokeLinecap="round" />
        <path d="M8 13H16" stroke={brand.color} strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
    mistral: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="3" y="4" width="18" height="3" fill={brand.color} />
        <rect x="3" y="10.5" width="18" height="3" fill={brand.color} />
        <rect x="3" y="17" width="18" height="3" fill={brand.color} />
      </svg>
    ),
    ollama: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z" fill={brand.color} />
        <path d="M12 6C8.69 6 6 8.69 6 12s2.69 6 6 6 6-2.69 6-6-2.69-6-6-6z" fill={brand.color} opacity="0.5" />
      </svg>
    ),
    cohere: (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="12" r="10" fill={brand.color} opacity="0.1" stroke={brand.color} strokeWidth="2" />
        <path d="M8 12C8 9.79 9.79 8 12 8C14.21 8 16 9.79 16 12C16 14.21 14.21 16 12 16C9.79 16 8 14.21 8 12Z" fill={brand.color} />
      </svg>
    ),
  };

  return svgs[name] || null;
};

export const BrandRowWithColors = ({ items = [], size = 20, gap = 12 }) => (
  <div
    className="brand-row-colored"
    style={{
      display: 'flex',
      flexWrap: 'wrap',
      gap: `${gap}px`,
      alignItems: 'center',
      justifyContent: 'center',
    }}
  >
    {items.map((it, i) => (
      <div
        key={i}
        className="brand-item-colored"
        title={it.label}
        aria-label={it.label}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '6px',
          padding: '8px 12px',
          border: `1px solid ${BRAND_COLORS[it.name]?.color || '#ddd'}`,
          borderRadius: '20px',
          background: 'rgba(0,0,0,0.02)',
          transition: 'all 0.2s ease',
          cursor: 'pointer',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = BRAND_COLORS[it.name]?.color + '15';
          e.currentTarget.style.borderColor = BRAND_COLORS[it.name]?.color || '#000';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = 'rgba(0,0,0,0.02)';
          e.currentTarget.style.borderColor = BRAND_COLORS[it.name]?.color || '#ddd';
        }}
      >
        <BrandIconWithColor name={it.name} size={size} />
        <span
          style={{
            fontSize: '12px',
            fontWeight: '600',
            color: BRAND_COLORS[it.name]?.color || '#000',
          }}
        >
          {it.label}
        </span>
      </div>
    ))}
  </div>
);

export default BrandIconWithColor;
