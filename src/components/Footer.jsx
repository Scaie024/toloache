import React from 'react';
import { TEXTS } from '../utils/constants.js';
import { BrandRowWithColors } from './BrandIconsWithColors.jsx';
import { SparkIcon } from './Icons.jsx';

export function Footer() {
  return (
    <footer className="footer">
      <div className="brand-strip container-center">
        <p className="brand-strip-title"><strong>Stack que integramos</strong> · open‑source + nubes accesibles</p>
        <BrandRowWithColors
          size={18}
          items={[
            { name: 'docker', label: 'Docker' },
            { name: 'postgresql', label: 'PostgreSQL' },
            { name: 'redis', label: 'Redis' },
            { name: 'cloudflare', label: 'Cloudflare' },
            { name: 'chatwoot', label: 'Chatwoot' },
            { name: 'n8n', label: 'n8n' },
            { name: 'supabase', label: 'Supabase' },
            { name: 'qdrant', label: 'Qdrant' },
            { name: 'whatsapp', label: 'WhatsApp' },
            { name: 'messenger', label: 'Messenger' },
            { name: 'openai', label: 'OpenAI' },
            { name: 'googleGemini', label: 'Gemini' },
            { name: 'anthropic', label: 'Claude' },
            { name: 'mistral', label: 'Mistral' },
            { name: 'ollama', label: 'Ollama' },
            { name: 'cohere', label: 'Cohere' },
          ]}
        />
      </div>

      <div className="footer-about">
        <h3>Sobre scAIe</h3>
        <p>{TEXTS.footer.about}</p>
      </div>

      <div className="footer-products">
        {TEXTS.footer.products.map((product, index) => (
          <div key={index} className="product-card" aria-label={`Producto ${product.title}`}>
            <div style={{display:'flex', justifyContent:'center', gap:8, marginBottom:'0.5rem'}}>
              {index === 0 && <span title="Optimización">🔁</span>}
              {index === 1 && (
                <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M20 2H4C2.9 2 2 2.9 2 4V22L6 18H20C21.1 18 22 17.1 22 16V4C22 2.9 21.1 2 20 2Z"/></svg>
              )}
              {index === 2 && <SparkIcon size={22} />}
            </div>
            <h4>{product.title}</h4>
            <p>{product.description}</p>
            <div className="product-card-benefit">{product.benefit}</div>
            <button aria-label={`CTA ${product.title}`}>{product.cta}</button>
          </div>
        ))}
      </div>
    </footer>
  );
}

export default Footer;
