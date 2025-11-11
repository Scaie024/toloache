import React from 'react';
import { ShieldIcon, SparkIcon } from './Icons.jsx';

export default function FeatureHighlights() {
  const items = [
    {
      title: 'Datos locales y privados',
      desc: 'Cumplimiento LFPDPPP desde el día 1. Controlas tu información y puedes ejercer ARCO en minutos.',
      icon: <ShieldIcon size={28} />,
    },
    {
      title: 'Open‑source práctico',
      desc: 'Elegimos herramientas con ROI real (Docker, Chatwoot, n8n, Qdrant) sin bloqueos de proveedor.',
      icon: <SparkIcon size={24} />,
    },
    {
      title: 'Implementación a tu escala',
      desc: 'Mini PC en sitio o nube económica. Empieza pequeño y crece cuando tu operación lo pida.',
      icon: <SparkIcon size={24} />,
    },
  ];

  return (
    <section aria-label="Diferenciales de valor" style={{
      maxWidth:'1600px',
      margin:'0 auto'
    }}>
      <div style={{padding:'2.5rem 1rem'}}>
        <h2 style={{
          fontSize:'1.6rem',
          marginBottom:'0.75rem',
          fontWeight:'900',
          letterSpacing:'-0.5px'
        }}>¿Por qué scAIe?</h2>
        <p style={{
          color:'#666',
          fontSize:'0.95rem',
          marginBottom:'2rem',
          maxWidth:'600px',
          lineHeight:'1.6'
        }}>Diseño, ingeniería y operación en un solo equipo —menos fricción, más impacto medible.</p>
        <div style={{
          display:'grid',
          gridTemplateColumns:'repeat(auto-fit, minmax(280px, 1fr))',
          gap:'1.5rem',
          marginTop:'1.5rem'
        }}>
          {items.map((it, i) => (
            <div key={i} style={{
              display:'flex',
              gap:'1rem',
              alignItems:'flex-start',
              padding:'1.5rem',
              background:'#f9f7f5',
              borderRadius:'16px',
              border:'1px solid #e5e0db'
            }}>
              <div aria-hidden style={{flexShrink:0, color:'#000'}}>{it.icon}</div>
              <div>
                <strong style={{
                  display:'block',
                  fontSize:'1rem',
                  marginBottom:'0.5rem',
                  fontWeight:'700'
                }}>{it.title}</strong>
                <p style={{
                  margin:0,
                  fontSize:'0.85rem',
                  color:'#666',
                  lineHeight:'1.5'
                }}>{it.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
