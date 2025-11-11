import React, { useState } from 'react';
import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';
import LegalesModal from '../components/LegalesModal.jsx';
import { useSEO } from '../components/SEO.jsx';
import { BrandRowWithColors } from '../components/BrandIconsWithColors.jsx';
import { SparkIcon } from '../components/Icons.jsx';
import { URLS } from '../utils/constants.js';

export function Workshop() {
  useSEO('workshop');
  const [legalesOpen, setLegalesOpen] = useState(false);
  return (
    <>
      <Header onLegalesClick={() => setLegalesOpen(true)} />
      <main className="container-center" role="main">
        <div className="page-wrapper" role="region" aria-labelledby="workshop-titulo">
          
          {/* SECCIÓN 1: HERO */}
          <section style={{marginBottom:'3rem', paddingBottom:'2rem', borderBottom:'2px solid var(--color-border)'}}>
            <h1 id="workshop-titulo" style={{fontSize:'2rem', marginBottom:'1rem'}}>Workshop: Sé más eficiente con IA</h1>
            <p style={{display:'flex',gap:8,alignItems:'flex-start', marginBottom:0}}><SparkIcon size={20}/> <span>Adopción operativa de IA sin fricción: herramientas accesibles, casos reales y kit de implementación. Ideal para cerrar brecha entre teoría y práctica con quick wins medibles.</span></p>
          </section>

          {/* SECCIÓN 2: STACK */}
          <section aria-label="Herramientas de IA" style={{marginBottom:'3rem', paddingBottom:'2rem', borderBottom:'2px solid var(--color-border)'}}>
            <h2 style={{fontSize:'1.2rem', marginBottom:'1.5rem', textAlign:'center'}}>Herramientas que usamos</h2>
            <BrandRowWithColors size={18} items={[{name:'openai',label:'OpenAI'},{name:'googleGemini',label:'Gemini'},{name:'anthropic',label:'Claude'},{name:'mistral',label:'Mistral'},{name:'ollama',label:'Ollama'},{name:'n8n',label:'n8n'}]} />
          </section>

          {/* SECCIÓN 3: CONTENIDO */}

          <section aria-labelledby="descripcion" className="content-section">
            <h2 id="descripcion">Descripción general</h2>
            <p>Workshop práctico y formal orientado a adoptar IA en la operación diaria. No requiere conocimientos técnicos previos. Adaptamos la sesión a tu contexto y priorizamos herramientas open‑source o tiers gratuitos.</p>
          </section>

          <section aria-labelledby="objetivos" className="content-section">
            <h2 id="objetivos">Objetivos</h2>
            <ul className="feature-list">
              <li>Integrar herramientas de IA en actividades cotidianas.</li>
              <li>Incrementar eficiencia sin inversiones costosas ni reestructuras.</li>
              <li>Reducir brecha entre perfiles junior y senior con apoyo asistido.</li>
              <li>Fomentar cultura ágil, ordenada y escalable.</li>
            </ul>
          </section>

          <section aria-labelledby="metodologia" className="content-section">
            <h2 id="metodologia">Metodología</h2>
            <ol>
              <li><strong>Assessment previo:</strong> análisis sector, procesos clave, actividades repetitivas y quick wins.</li>
              <li><strong>Workshop personalizado (2–4h):</strong> aplicaciones reales por rol, ejercicios guiados con herramientas y recomendaciones inmediatas.</li>
              <li><strong>Kit de implementación:</strong> repositorio de herramientas, flujos modelo, plantillas y grabación.</li>
            </ol>
          </section>

          <section aria-labelledby="aprendizajes" className="content-section">
            <h2 id="aprendizajes">Aprendizajes clave</h2>
            <table style={{width:'100%', borderCollapse:'collapse'}}>
              <thead>
                <tr>
                  <th style={{textAlign:'left'}}>Competencia</th>
                  <th style={{textAlign:'left'}}>Enfoque</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Aplicación práctica de IA</td>
                  <td>Uso de asistentes para tareas administrativas y operativas.</td>
                </tr>
                <tr>
                  <td>Organización con IA</td>
                  <td>Resumen, clasificación y búsqueda eficiente de información.</td>
                </tr>
                <tr>
                  <td>Automatización simple</td>
                  <td>Disparadores y tareas repetitivas con plataformas low/no‑code.</td>
                </tr>
                <tr>
                  <td>Operación asistida</td>
                  <td>Transición de trabajo manual a procesos optimizados.</td>
                </tr>
              </tbody>
            </table>
          </section>

          <section aria-labelledby="publico" className="content-section">
            <h2 id="publico">Público objetivo</h2>
            <ul className="feature-list">
              <li>Empresas en transformación digital.</li>
              <li>Equipos con alta carga operativa o procesos manuales.</li>
              <li>Líderes que buscan mejorar toma de decisiones con IA.</li>
              <li>Organizaciones que trabajan principalmente con Excel y correo.</li>
            </ul>
          </section>

          <section aria-labelledby="aplicaciones" className="content-section">
            <h2 id="aplicaciones">Aplicaciones por área (ejemplos)</h2>
            <ul className="feature-list">
              <li><strong>Administración:</strong> reportes automatizados, seguimiento de tareas, minutas.</li>
              <li><strong>Finanzas:</strong> presupuestos asistidos, conciliaciones básicas, explicaciones ejecutivas.</li>
              <li><strong>Ventas y CRM:</strong> segmentación, análisis de oportunidades, generación de propuestas y correos.</li>
              <li><strong>Soporte:</strong> respuestas iniciales asistidas, clasificación de tickets, documentación rápida.</li>
              <li><strong>Dirección:</strong> informes automatizados, análisis comparativos, priorización de iniciativas.</li>
            </ul>
          </section>

          <section aria-labelledby="incluye" className="content-section">
            <h2 id="incluye">Incluye</h2>
            <ul className="feature-list">
              <li>Assessment previo personalizado.</li>
              <li>Workshop práctico (2–4h) con casos y ejercicios aplicados.</li>
              <li>Grabación y materiales descargables.</li>
              <li>Repositorio de herramientas recomendadas (gratuitas y/o de pago).</li>
              <li>Plantillas por rol (prompts, formatos y mini‑SOPs).</li>
            </ul>
          </section>

          <section aria-labelledby="formato" className="content-section">
            <h2 id="formato">Formato y logística</h2>
            <ul className="feature-list">
              <li>Modalidad: presencial u online en vivo.</li>
              <li>Duración: 2 a 4 horas (según profundidad y casos).</li>
              <li>Idioma: español.</li>
              <li>Cupo ideal: hasta 20 personas.</li>
              <li>Requisitos online: computadora con internet y acceso a herramientas gratuitas.</li>
            </ul>
          </section>

          <section aria-labelledby="resultados" className="content-section">
            <h2 id="resultados">Resultado esperado</h2>
            <ul className="feature-list">
              <li>Al menos tres herramientas activadas y en uso real.</li>
              <li>Un flujo operativo mejorado con ahorro de tiempo identificado.</li>
              <li>Criterios y plantillas para sostener el cambio 4 semanas.</li>
            </ul>
          </section>

          <section aria-labelledby="alcance-limites" className="content-section">
            <h2 id="alcance-limites">Alcance y límites</h2>
            <p>Enfoque en adopción operativa y hábitos; no es capacitación técnica profunda. Las automatizaciones avanzadas o integraciones complejas se cotizan aparte.</p>
          </section>

          <section aria-labelledby="datos" className="content-section">
            <h2 id="datos">Política de datos</h2>
            <ul className="feature-list">
              <li>Trabajamos con cuentas del cliente y contenidos no sensibles.</li>
              <li>Se promueve revisión humana de cualquier salida antes de uso externo.</li>
              <li>Si existe información sensible, sugerimos alternativas open‑source/local‑first y controles adicionales.</li>
            </ul>
          </section>

          <section aria-labelledby="precio-ws" className="content-section callout">
            <h2 id="precio-ws">Precio</h2>
            <p>$5,000 MXN (descuentos 15% grupales o bundles con Agente+). Incluye assessment, sesión y kit completo.</p>
          </section>

          <div style={{display:'flex', gap:'0.75rem', flexWrap:'wrap', marginTop:'1rem'}}>
            <a className="btn" href={URLS.schedule15} target="_blank" rel="noopener noreferrer">Agendar Workshop</a>
            <a className="btn btn-outline" href={`${URLS.whatsapp}?text=${encodeURIComponent('Hola, quiero reservar Workshop')}`} target="_blank" rel="noopener noreferrer">Reservar por WhatsApp</a>
          </div>
        </div>
      </main>
      <Footer />
      <LegalesModal isOpen={legalesOpen} onClose={() => setLegalesOpen(false)} />
    </>
  );
}

export default Workshop;
