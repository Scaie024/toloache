import React from 'react';
import { useState } from 'react';
import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';
import LegalesModal from '../components/LegalesModal.jsx';
import { useSEO } from '../components/SEO.jsx';
import { BrandRowWithColors } from '../components/BrandIconsWithColors.jsx';
import { SparkIcon, ShieldIcon } from '../components/Icons.jsx';
import { URLS } from '../utils/constants.js';

export function Escalados() {
  useSEO('escalados');
  const [legalesOpen, setLegalesOpen] = useState(false);
  return (
    <>
      <Header onLegalesClick={() => setLegalesOpen(true)} />
      <main className="container-center" role="main">
        <div className="page-wrapper" role="region" aria-labelledby="escalados-titulo">
          
          {/* SECCIÓN 1: HERO */}
          <section style={{marginBottom:'3rem', paddingBottom:'2rem', borderBottom:'2px solid var(--color-border)'}}>
            <h1 id="escalados-titulo" style={{fontSize:'2rem', marginBottom:'1rem'}}>Escalados(2): Automatiza tu operación</h1>
            <p style={{display:'flex', gap:8, alignItems:'flex-start', marginBottom:0}}><ShieldIcon size={24}/> <span>Rediseñamos y ponemos en producción procesos con tecnología open‑source y métricas reales durante 12 meses. Tus datos bajo control. Empieza con un Assessment y una ruta a medida.</span></p>
          </section>

          {/* SECCIÓN 2: STACK */}
          <section aria-label="Stack de integración" style={{marginBottom:'3rem', paddingBottom:'2rem', borderBottom:'2px solid var(--color-border)'}}>
            <h2 style={{fontSize:'1.2rem', marginBottom:'1.5rem', textAlign:'center'}}>Tecnologías que usamos</h2>
            <BrandRowWithColors size={18} items={[{name:'n8n',label:'n8n'},{name:'chatwoot',label:'Chatwoot'},{name:'supabase',label:'Supabase'},{name:'qdrant',label:'Qdrant'},{name:'postgresql',label:'PostgreSQL'},{name:'redis',label:'Redis'},{name:'cloudflare',label:'Cloudflare'}]} />
          </section>

          {/* SECCIÓN 3: CONTENIDO */}
          <section aria-labelledby="que-es" className="content-section">
            <h2 id="que-es">¿Qué es Escalados(2)?</h2>
            <p>
              Consultoría integral basada en la metodología OPT (Organización · Procesos · Tecnologías). Durante 12 meses trabajamos contigo para estandarizar, automatizar y medir un proceso clave (ventas, atención, compras, logística, finanzas, producción…). No es un paquete; es a la medida y comienza con un Assessment que define ruta, alcance e inversión.
            </p>
          </section>

          <section aria-labelledby="para-quien" className="content-section">
            <h2 id="para-quien">¿Para quién?</h2>
            <ul className="feature-list">
              <li>Quieren empezar con tecnología sin complicarse ni atarse a licencias.</li>
              <li>Quitar retrabajos y tiempos muertos con automatización real.</li>
              <li>Operar con SLA/SLO, tableros y alertas (decisión por datos).</li>
              <li>Mantener sus datos en casa y controlar la seguridad end‑to‑end.</li>
            </ul>
          </section>

          <section aria-labelledby="obtienes" className="content-section">
            <h2 id="obtienes">Lo que vas a obtener</h2>
            <ul className="feature-list">
              <li>Roles y responsabilidades claros y realistas.</li>
              <li>Mapa AS‑IS (cómo operas hoy) y diseño TO‑BE (cómo debe operar).</li>
              <li>SLA/SLO atados a tus metas.</li>
              <li>Arquitectura técnica y SOPs (instalación, operación, seguridad, backup/restore, continuidad).</li>
              <li>Dashboards y alertas listos para decidir (tiempos de ciclo, backlog, productividad, cumplimiento).</li>
              <li>Capacitación al responsable interno para dejar el sistema en tu cancha.</li>
            </ul>
            <div style={{marginTop:'0.75rem', fontSize:'0.7rem', display:'flex', gap:'0.75rem', flexWrap:'wrap'}}>
              <span style={{display:'inline-flex',alignItems:'center',gap:4}}><SparkIcon size={16}/> Quick wins mes 1–2</span>
              <span style={{display:'inline-flex',alignItems:'center',gap:4}}><SparkIcon size={16}/> Dashboards accionables</span>
              <span style={{display:'inline-flex',alignItems:'center',gap:4}}><SparkIcon size={16}/> SOPs operativos</span>
            </div>
          </section>

          <section aria-labelledby="como-trabajamos" className="content-section">
            <h2 id="como-trabajamos">Cómo trabajamos (OPT + Assessment)</h2>
            <ol>
              <li>
                <strong>Assessment (1–2 semanas):</strong> Entrevistas, extracción de datos, mapeo AS‑IS, metas, riesgos y quick wins.
              </li>
              <li>
                <strong>Propuesta 12 meses a la medida:</strong> Diseño TO‑BE, definición de SLA/SLO, arquitectura, integraciones, cronograma e inversión.
              </li>
              <li>
                <strong>Implementación & Embebido:</strong> Automatizaciones (n8n), integraciones, tableros (Metabase/Grafana), comités quincenales, hardening y SOPs.
              </li>
              <li>
                <strong>Escalado & Mejora continua:</strong> Ajustes por métricas, entrenamiento avanzado, handoff controlado y roadmap trimestral.
              </li>
            </ol>
          </section>

          <section aria-labelledby="seguridad" className="content-section">
            <h2 id="seguridad">Seguridad y control de datos (local‑first)</h2>
            <ul className="feature-list">
              <li>LLMs on‑prem (Llama/Mistral con Ollama o vLLM): prompts y documentos no salen de tu red.</li>
              <li>RAG on‑prem con Qdrant y almacenamiento en PostgreSQL/MinIO.</li>
              <li>SSO/MFA/RBAC con Keycloak; logs con Loki; métricas con Prometheus/Grafana.</li>
              <li>TLS en tránsito y cifrado en reposo; Traefik/Caddy como reverse proxy; mTLS interno opcional.</li>
              <li>Secretos gestionados con Vault/Passbolt (rotación y auditoría).</li>
              <li>Gobierno de datos alineado a LFPDPPP e ISO‑style: clasificación PII/sensible, minimización, masking.</li>
              <li>Híbrido o cloud self‑managed cuando aplique; la arquitectura crece contigo.</li>
            </ul>
          </section>

          <section aria-labelledby="stack" className="content-section">
            <h2 id="stack">Stack open‑source recomendado (modular)</h2>
            <ul className="feature-list">
              <li>Automatización: n8n · Node‑RED (edge)</li>
              <li>Relación con clientes: Chatwoot · Cal.com</li>
              <li>CRM: Twenty · EspoCRM · SuiteCRM · Odoo (según complejidad)</li>
              <li>Formularios: Formbricks · Typebot · LimeSurvey</li>
              <li>Datos/Backend: PostgreSQL · Supabase · NocoDB/Baserow</li>
              <li>BI/Observabilidad: Metabase · Grafana+Prometheus+Loki · Sentry · PostHog/Umami</li>
              <li>IA aplicada: Ollama/vLLM · Qdrant · Langfuse · Flowise/OpenWebUI</li>
              <li>Archivos/Conocimiento: Nextcloud · Wiki.js · MinIO</li>
              <li>Identidad/Seguridad: Keycloak · Vault/Passbolt · Traefik/Caddy/Nginx</li>
            </ul>
          </section>

          <section aria-labelledby="casos" className="content-section">
            <h2 id="casos">Casos de uso (ejemplos)</h2>
            <h3>Ventas (inbound/outbound)</h3>
            <p>Chatwoot → n8n → Twenty (CRM) → Cal.com → Metabase → Wiki.js</p>
            <p>Resultados: ↓ tiempo de respuesta/ciclo, ↑ conversión y win‑rate, pipeline visible.</p>
            <h3>Atención/Soporte con SLA</h3>
            <p>Chatwoot → n8n (priorización/escalados) → Baserow/NocoDB → Metabase → Grafana</p>
            <p>Resultados: tiempos en objetivo, FCR alto, alertas por excepción.</p>
            <h3>Operaciones/Logística</h3>
            <p>Formbricks/Typebot → n8n → Odoo/WMS → Metabase (OTIF) → Nextcloud/MinIO</p>
            <p>Resultados: ↓ mermas, ↑ trazabilidad, cumplimiento OTIF.</p>
            <h3>Compras/Finanzas</h3>
            <p>n8n (aprobaciones) + OCR + conciliaciones + tableros semanales</p>
            <p>Resultados: ↓ tiempos de autorización, menos errores, visibilidad de cashflow.</p>
          </section>

          <section aria-labelledby="antes-despues" className="content-section callout">
            <h2 id="antes-despues">Antes / Después</h2>
            <p><strong>Antes:</strong> tareas manuales, herramientas sueltas, poca trazabilidad, dependencia externa y decisiones a ciegas.</p>
            <p><strong>Después:</strong> flujos automatizados, stack integrado, SLA/SLO vivos, dashboards útiles, SOPs y equipo capaz de operar y evolucionar.</p>
          </section>

          <section aria-labelledby="metricas" className="content-section">
            <h2 id="metricas">Métricas de éxito (referenciales)</h2>
            <ul className="feature-list">
              <li>20–50% ↓ en tiempo de ciclo por caso/orden.</li>
              <li>30–70% ↓ en retrabajos o errores.</li>
              <li>90%+ de cumplimiento de SLA en procesos críticos.</li>
              <li>15–40% ↑ en throughput con la misma plantilla.</li>
            </ul>
            <p>(El objetivo se define por proceso en el Assessment.)</p>
            <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(140px,1fr))',gap:'0.75rem',marginTop:'0.5rem'}}>
              {[
                {label:'↓ Ciclo',val:'-50%'},
                {label:'↓ Retrabajos',val:'-70%'},
                {label:'↑ SLA',val:'90%+'},
                {label:'↑ Throughput',val:'+40%'},
              ].map((m,i)=>(
                <div key={i} style={{border:'2px solid #000',borderRadius:14,padding:'0.6rem 0.75rem',background:'var(--color-bg-alt)',textAlign:'center'}}>
                  <div style={{fontSize:'0.65rem',letterSpacing:'0.5px'}}>{m.label}</div>
                  <div style={{fontSize:'1rem',fontWeight:900}}>{m.val}</div>
                </div>
              ))}
            </div>
          </section>

          <section aria-labelledby="requisitos" className="content-section">
            <h2 id="requisitos">Requisitos del cliente</h2>
            <ul className="feature-list">
              <li>Responsable interno del proceso (2–4 h/semana).</li>
              <li>VPS/servidor con Docker (desde 2 vCPU / 4–8 GB RAM), dominio/DNS y SSL.</li>
              <li>SMTP para notificaciones; WhatsApp Business/Cloud API si aplica.</li>
            </ul>
          </section>

          <section aria-labelledby="precio" className="content-section callout">
            <h2 id="precio">Precio y formalización</h2>
            <p>Desde $12,000 MXN + IVA / mes como referencia. La inversión final se define después del Assessment (alcance, complejidad, integraciones).</p>
            <p>Contrato de 12 meses con ruta, arquitectura, SLA/SLO y entregables.</p>
          </section>

          <section aria-labelledby="faq" className="content-section">
            <h2 id="faq">FAQ</h2>
            <ul className="faq-list">
              <li><strong>¿Puedo correr todo en mi servidor?</strong> Sí, recomendado; incluso air‑gapped.</li>
              <li><strong>¿Y si ya tengo CRM/ERP?</strong> Integramos y automatizamos alrededor; solo reemplazamos si aporta valor.</li>
              <li><strong>¿Necesito alguien técnico?</strong> No; nombras un responsable del proceso. Desplegamos y capacitamos.</li>
              <li><strong>¿Qué medimos?</strong> SLA/SLO, tiempos de ciclo, colas, rechazos, productividad por etapa.</li>
              <li><strong>¿WhatsApp y correo?</strong> Se integran con proveedores compatibles; todo auditado.</li>
              <li><strong>¿Open‑source = gratis?</strong> Muchas piezas sí. La inversión está en consultoría, operación y propiedad del sistema.</li>
              <li><strong>¿Cuándo veo resultados?</strong> Quick wins desde el mes 1–2; rediseño completo a lo largo de 12 meses.</li>
              <li><strong>¿Qué no hacemos?</strong> Proyectos sin ownership interno ni “instalar y correr” sin operación real.</li>
            </ul>
          </section>

          <div style={{display:'flex', gap:'0.75rem', flexWrap:'wrap', marginTop:'1rem'}}>
            <a className="btn" href={URLS.discoveryForm} target="_blank" rel="noopener noreferrer">Completa el Formulario de Descubrimiento</a>
            <a className="btn btn-secondary" href={URLS.schedule15} target="_blank" rel="noopener noreferrer">Agenda 15 min</a>
            <a className="btn btn-outline" href={`${URLS.whatsapp}?text=${encodeURIComponent('Hola, quiero diagnóstico de Escalados(2)')}`} target="_blank" rel="noopener noreferrer">Hablar por WhatsApp</a>
          </div>
        </div>
      </main>
      <Footer />
      <LegalesModal isOpen={legalesOpen} onClose={() => setLegalesOpen(false)} />
    </>
  );
}

export default Escalados;
