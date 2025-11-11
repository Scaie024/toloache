import React, { useState } from 'react';
import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';
import LegalesModal from '../components/LegalesModal.jsx';
import { useSEO } from '../components/SEO.jsx';
import { BrandRowWithColors } from '../components/BrandIconsWithColors.jsx';
import { SparkIcon } from '../components/Icons.jsx';
import { URLS } from '../utils/constants.js';

export function CasosUso() {
  useSEO('casosUso');
  const [legalesOpen, setLegalesOpen] = useState(false);
  return (
    <>
      <Header onLegalesClick={() => setLegalesOpen(true)} />
      <main className="container-center" role="main">
        <div className="page-wrapper" role="region" aria-labelledby="casosuso-titulo">
          
          {/* SECCIÓN 1: HERO */}
          <section style={{marginBottom:'3rem', paddingBottom:'2rem', borderBottom:'2px solid var(--color-border)'}}>
            <h1 id="casosuso-titulo" style={{fontSize:'2rem', marginBottom:'1rem'}}>Casos de Uso: Historias Reales de Transformación</h1>
            <p style={{display:'flex',gap:8,alignItems:'flex-start', marginBottom:0}}><SparkIcon size={18}/> <span>Cómo ayudamos a empresas como la tuya a ganar eficiencia con ROI {'>'}250%. De caos a resultados medibles.</span></p>
          </section>

          {/* SECCIÓN 2: STACK */}
          <section aria-label="Tecnologías de implementación" style={{marginBottom:'3rem', paddingBottom:'2rem', borderBottom:'2px solid var(--color-border)'}}>
            <h2 style={{fontSize:'1.2rem', marginBottom:'1.5rem', textAlign:'center'}}>Stack que usamos</h2>
            <BrandRowWithColors size={18} items={[{name:'chatwoot',label:'Chatwoot'},{name:'n8n',label:'n8n'},{name:'postgresql',label:'PostgreSQL'},{name:'supabase',label:'Supabase'},{name:'qdrant',label:'Qdrant'},{name:'cloudflare',label:'Cloudflare'}]} />
          </section>

          {/* SECCIÓN 3: CASOS */}
          <section aria-labelledby="caso-escalados" style={{marginBottom:'2rem', paddingBottom:'1.5rem', borderBottom:'1px solid var(--color-border)'}}>
            <h2 id="caso-escalados">Caso Escalados(2)</h2>
            <p>Telco mediana (100 empleados): Delays soporte {'>'}48h y churn 15% a TTR -50%, churn 8%, ahorros $150k anuales.</p>
            <blockquote style={{fontSize:'0.75rem', borderLeft:'4px solid #000', paddingLeft:'0.5rem'}}>"Transformó nuestro equipo —ahora alerts nos mantienen ahead y el equipo se siente empoderado" —Cliente Telco.</blockquote>
          </section>

          <section aria-labelledby="caso-agente" style={{marginBottom:'2rem', paddingBottom:'1.5rem', borderBottom:'1px solid var(--color-border)'}}>
            <h2 id="caso-agente">Caso Agente+</h2>
            <p>Retail PyME (50 empleados): 200 chats manuales sobrecargados a +29% conversión, -62% tiempo staff. Ventas +30%.</p>
            <blockquote style={{fontSize:'0.75rem', borderLeft:'4px solid #000', paddingLeft:'0.5rem'}}>"Chats 24/7 sin costos extra —ventas subieron 30%, y el equipo se enfoca en lo que ama" —Retail.</blockquote>
          </section>

          <section aria-labelledby="caso-workshop" style={{marginBottom:'2rem', paddingBottom:'1.5rem', borderBottom:'1px solid var(--color-border)'}}>
            <h2 id="caso-workshop">Caso Workshop</h2>
            <p>B2B startup (30 empleados): Flujos manuales a +26% leads cualificados post-sesión. Quick wins inmediatos.</p>
            <blockquote style={{fontSize:'0.75rem', borderLeft:'4px solid #000', paddingLeft:'0.5rem'}}>"Eficiencia inmediata sin complicaciones —el kit nos dio quick wins que duran" —Startup.</blockquote>
          </section>

          <section aria-labelledby="comparativa" style={{marginBottom:'2rem'}}>
            <h3 id="comparativa">Comparativa ROI</h3>
            <ul style={{fontSize:'0.75rem'}}>
              <li>Escalados(2): ROI 250% (12 meses, procesos grandes).</li>
              <li>Agente+: ROI 280% (4 meses, alto volumen de chats).</li>
              <li>Workshop: ROI 200% (4 semanas, equipos pequeños).</li>
            </ul>
          </section>

          <div style={{display:'flex', gap:'0.75rem', flexWrap:'wrap', marginTop:'1rem'}}>
            <a className="btn" href={`${URLS.whatsapp}?text=${encodeURIComponent('Hola, quiero ver si alguno de los casos aplica a mi empresa')}`} target="_blank" rel="noopener noreferrer">Agendar 15 min en WhatsApp</a>
            <a className="btn" href="/" onClick={(e)=>{e.preventDefault(); window.history.back();}} style={{background:'#000'}}>Volver</a>
          </div>
        </div>
      </main>
      <Footer />
      <LegalesModal isOpen={legalesOpen} onClose={() => setLegalesOpen(false)} />
    </>
  );
}

export default CasosUso;
