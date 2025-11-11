import React from 'react';

export default function Testimonials() {
  const items = [
    {
      quote: 'Redujimos tiempos de seguimiento de leads en 55% en 10 semanas —sin aumentar headcount.',
      author: 'COO PyME Retail',
    },
    {
      quote: 'El agente conversacional convirtió chats nocturnos que antes ignorábamos —hoy 22% son oportunidades reales.',
      author: 'Directora de Ventas B2B',
    },
    {
      quote: 'Workshop de 3 horas bastó para automatizar reportes que antes tardaban 2 días cada mes.',
      author: 'Gerente Operaciones Servicios',
    },
  ];

  return (
    <section aria-label="Testimonios y casos" style={{
      maxWidth:'1600px',
      margin:'0 auto'
    }}>
      <div style={{padding:'2.5rem 1rem'}}>
        <h2 style={{
          fontSize:'1.6rem',
          marginBottom:'2rem',
          fontWeight:'900',
          letterSpacing:'-0.5px'
        }}>Resultados reales</h2>
        <div style={{
          display:'grid',
          gridTemplateColumns:'repeat(auto-fit, minmax(280px, 1fr))',
          gap:'1.5rem'
        }}>
          {items.map((t,i) => (
            <figure key={i} style={{
              display:'flex',
              flexDirection:'column',
              gap:'1rem',
              padding:'1.5rem',
              background:'#ffffff',
              border:'1px solid #e5e0db',
              borderRadius:'16px',
              margin:0
            }}>
              <blockquote style={{
                margin:0,
                fontSize:'0.9rem',
                lineHeight:'1.6',
                color:'#333',
                fontWeight:'500'
              }}>
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <figcaption style={{
                fontSize:'0.8rem',
                fontWeight:'600',
                color:'#666',
                borderTop:'1px solid #e5e0db',
                paddingTop:'1rem'
              }}>
                {t.author}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
