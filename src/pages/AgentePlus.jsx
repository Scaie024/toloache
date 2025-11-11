import React, { useState } from 'react';
import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';
import LegalesModal from '../components/LegalesModal.jsx';
import { useSEO } from '../components/SEO.jsx';
import { BrandRowWithColors } from '../components/BrandIconsWithColors.jsx';
import { ShieldIcon } from '../components/Icons.jsx';
import { URLS } from '../utils/constants.js';

export function AgentePlus() {
  useSEO('agentePlus');
  const [legalesOpen, setLegalesOpen] = useState(false);
  return (
    <>
      <Header onLegalesClick={() => setLegalesOpen(true)} />
      <main className="container-center" role="main">
        <div className="page-wrapper" role="region" aria-labelledby="agenteplus-titulo">
          
          {/* SECCIÓN 1: HERO */}
          <section style={{marginBottom:'3rem', paddingBottom:'2rem', borderBottom:'2px solid var(--color-border)'}}>
            <h1 id="agenteplus-titulo" style={{fontSize:'2rem', marginBottom:'1rem'}}>Agente+: Agente + Suite auto‑hospedada</h1>
            <p style={{display:'flex',gap:8,alignItems:'flex-start', marginBottom:0}}><ShieldIcon size={24}/> <span>Convierte conversaciones en clientes con costo operativo casi cero. Instalamos un agente conversacional con suite incluida (Chatwoot + Twenty CRM + n8n + Docker) en una mini PC en tu negocio y lo exponemos con Cloudflare Tunnel como si fuera SaaS.</span></p>
          </section>

          {/* SECCIÓN 2: STACK */}
          <section aria-label="Stack de integración" style={{marginBottom:'3rem', paddingBottom:'2rem', borderBottom:'2px solid var(--color-border)'}}>
            <h2 style={{fontSize:'1.2rem', marginBottom:'1.5rem', textAlign:'center'}}>Tecnologías incluidas</h2>
            <BrandRowWithColors size={18} items={[{name:'chatwoot',label:'Chatwoot'},{name:'n8n',label:'n8n'},{name:'postgresql',label:'PostgreSQL'},{name:'redis',label:'Redis'},{name:'cloudflare',label:'Cloudflare'},{name:'docker',label:'Docker'}]} />
          </section>

          {/* SECCIÓN 3: CONTENIDO */}

          <section aria-labelledby="precio-ap" className="content-section callout">
            <h2 id="precio-ap">Precio único</h2>
            <p><strong>$15,000 MXN + IVA</strong></p>
            <p>Incluye: mini PC · Docker · Chatwoot (WhatsApp + Messenger) · Twenty CRM · n8n · PostgreSQL · Redis · Cloudflare DNS + Tunnel · Agente con RAG · 10 tickets de atención · puesta en marcha + capacitación.</p>
          </section>

          <section aria-labelledby="alcance-producto" className="content-section">
            <h2 id="alcance-producto">Alcance del producto (cerrado y claro)</h2>
            <ul className="feature-list">
              <li>Canales operativos en Chatwoot: WhatsApp y Messenger.</li>
              <li>Agente con RAG que responde FAQs usando tu KB (10–20 docs).</li>
              <li>Calificación mínima del lead (nombre, email, motivo).</li>
              <li>Un (1) CTA soportado por el agente (elige uno): Agenda (Cal.com/Calendly) · Formulario · Checkout/Pago · Cotización/Descarga.</li>
              <li>Registro automático del lead en Twenty CRM + notificación por email.</li>
              <li>Todo corriendo en local (mini PC) y publicado por Cloudflare Tunnel (HTTPS, IP no expuesta).</li>
            </ul>
            <p><em>Nota:</em> WhatsApp no es CTA; es canal. El agente guía hacia el CTA que definas.</p>
          </section>

          <section aria-labelledby="arquitectura" className="content-section">
            <h2 id="arquitectura">Arquitectura técnica (resumen)</h2>
            <h3>Exposición (Edge)</h3>
            <p>Cloudflare DNS + Tunnel → subdominio HTTPS, acceso tipo SaaS sin abrir puertos ni exponer IP.</p>
            <h3>Aplicación</h3>
            <ul>
              <li>Chatwoot (inbox + canales WhatsApp/Messenger)</li>
              <li>Agente (RAG) para FAQs y conducción al CTA</li>
              <li>n8n (automatización: calificación → CRM → email → CTA)</li>
              <li>Twenty CRM (pipeline base)</li>
            </ul>
            <h3>Datos</h3>
            <ul>
              <li>PostgreSQL (memoria persistente del agente y datos operativos)</li>
              <li>Redis (cola de eventos/tareas para suavizar picos)</li>
            </ul>
            <h3>IA/LLM (agnóstico)</h3>
            <p>Compatible con cualquier LLM (Gemini, OpenAI, Claude, Mistral, Cohere, etc.) o modelos locales (Llama/Mistral vía Ollama/vLLM). Recomendación práctica: Gemini por créditos gratuitos; si eliges LLM local: $0 MXN/mes por LLM (sujeto a potencia de la mini PC).</p>
            <div style={{marginTop:'1.5rem', paddingTop:'1.5rem', borderTop:'2px solid var(--color-border)'}}>
              <h4 style={{fontSize:'0.9rem', marginBottom:'1rem'}}>LLMs soportados</h4>
              <BrandRowWithColors size={18} items={[{name:'googleGemini',label:'Gemini'},{name:'openai',label:'OpenAI'},{name:'anthropic',label:'Claude'},{name:'mistral',label:'Mistral'},{name:'ollama',label:'Ollama'},{name:'cohere',label:'Cohere'}]} />
            </div>
          </section>

          <section aria-labelledby="flujo" className="content-section">
            <h2 id="flujo">Flujo end‑to‑end</h2>
            <ol>
              <li>Usuario escribe por WhatsApp/Messenger → Chatwoot.</li>
              <li>Agente (RAG) responde con tu KB y pide datos mínimos.</li>
              <li>n8n normaliza/deduplica, crea lead en Twenty y envía email al responsable.</li>
              <li>El agente lleva al CTA (agenda/form/checkout/cotización/descarga).</li>
              <li>Tu equipo da seguimiento en el pipeline de Twenty.</li>
            </ol>
          </section>

          <section aria-labelledby="suite" className="content-section">
            <h2 id="suite">Suite incluida (lista para usar)</h2>
            <ul className="feature-list">
              <li>Chatwoot: alta de WhatsApp y Messenger, inbox con macros básicas.</li>
              <li>Twenty CRM: pipeline base (etapas, vistas y campos mínimos).</li>
              <li>n8n: flujo prearmado (canal → calificación → CRM → email → CTA).</li>
              <li>PostgreSQL / Redis: persistencia y cola.</li>
              <li>Cloudflare DNS + Tunnel: dominio seguro y accesible.</li>
              <li>Agente con RAG: enlazado a tu KB (10–20 docs).</li>
              <li>10 tickets de atención, SOPs y capacitación (60–90 min).</li>
            </ul>
          </section>

          <section aria-labelledby="operacion-costos" className="content-section">
            <h2 id="operacion-costos">Operación y costos (lo mensual)</h2>
            <ul>
              <li>Costo típico: solo el LLM (si usas uno en la nube).</li>
              <li>Con LLM local (Ollama/vLLM): $0 MXN/mes por LLM.</li>
              <li>Cloudflare (DNS/Tunnel) en plan gratuito.</li>
              <li>Google (SMTP/APIs) en plan base o créditos.</li>
              <li>WhatsApp Cloud API (si la usas): costo por conversación del proveedor.</li>
            </ul>
          </section>

          <section aria-labelledby="incluye-noincluye" className="content-section callout">
            <h2 id="incluye-noincluye">Lo que sí incluye / no incluye</h2>
            <p><strong>Sí incluye:</strong> mini PC, Chatwoot con WhatsApp + Messenger, Twenty base, n8n, RAG conectado a tu KB, Cloudflare DNS + Tunnel, 10 tickets, SOPs y capacitación.</p>
            <p><strong>No incluye:</strong> múltiples CTAs, reglas complejas, multi‑marca/idioma avanzado, integraciones ERP/contabilidad/BI a medida, automatizaciones extra, operación 24/7 (se cotiza aparte).</p>
          </section>

          <section aria-labelledby="requisitos" className="content-section">
            <h2 id="requisitos">Requisitos del cliente</h2>
            <ul className="feature-list">
              <li>Dominio/subdominio (delegado a Cloudflare).</li>
              <li>Cuenta de Google (SMTP/APIs).</li>
              <li>Responsable interno (1–2 h/semana).</li>
              <li>KB inicial (10–20 documentos) para el RAG.</li>
            </ul>
          </section>

          <section aria-labelledby="proceso" className="content-section">
            <h2 id="proceso">Proceso de instalación</h2>
            <ol>
              <li>Solicitud y elección de 1 CTA (agenda/form/checkout/cotización/descarga).</li>
              <li>Entrega de KB (10–20 docs).</li>
              <li>Configuración Cloudflare (DNS + Tunnel).</li>
              <li>Despliegue en mini PC + pruebas end‑to‑end.</li>
              <li>Acceso a Chatwoot, Twenty y n8n por tu subdominio.</li>
              <li>Capacitación y entrega de SOPs.</li>
            </ol>
          </section>

          <section aria-labelledby="faq" className="content-section">
            <h2 id="faq">FAQ rápido</h2>
            <ul className="faq-list">
              <li>¿Puedo cambiar de LLM cuando quiera? Sí; el stack es agnóstico.</li>
              <li>¿Puedo operar sin costo mensual? Sí, con LLM local.</li>
              <li>¿WhatsApp es CTA? No; es canal. El CTA es agenda/form/checkout/cotización/descarga.</li>
              <li>¿Qué cubren los 10 tickets? Dudas/incidencias de configuración/operación básica de Chatwoot, Twenty, n8n y el agente.</li>
            </ul>
          </section>

          <div style={{display:'flex', gap:'0.75rem', flexWrap:'wrap', marginTop:'1rem'}}>
            <a className="btn" href={URLS.whatsapp+`?text=${encodeURIComponent('Hola, quiero instalación de Agente+')}`} target="_blank" rel="noopener noreferrer">Solicitar instalación de Agente+</a>
            <a className="btn btn-secondary" href={URLS.schedule15} target="_blank" rel="noopener noreferrer">Agenda 15 min</a>
          </div>
        </div>
      </main>
      <Footer />
      <LegalesModal isOpen={legalesOpen} onClose={() => setLegalesOpen(false)} />
    </>
  );
}

export default AgentePlus;
