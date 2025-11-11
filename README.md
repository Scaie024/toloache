# scAIe Landing - Chat AI + Chatwoot Integration

Landing page minimalista con chat IA conectado a Chatwoot para consultora de soluciones open-source.

## Arquitectura

```
inicio.scaie.com.mx (tu proyecto React)
       ↓ (Chatwoot API)
chatwoot.scaie.com.mx (instancia Chatwoot)
       ↓ (webhook)
inicio.scaie.com.mx/chatwoot/webhook
       ↓ (n8n automations)
n8n workflows
```

## Setup Local

### 1. Instalar dependencias
```bash
npm install
```

### 2. Configurar variables de entorno
Backend:
```bash
cp backend/.env.example backend/.env
```
Editar `backend/.env` y completar:
```
CHATWOOT_URL=https://chatwoot.scaie.com.mx
CHATWOOT_TOKEN=TU_TOKEN
ACCOUNT_ID=1
INBOX_ID=1   # Ajusta al inbox real
PORT=3001
```
Diagnóstico rápido (token válido / conexión):
```bash
curl http://localhost:3001/api/chatwoot/diagnostics
```
Esperado: `{ "ok": true, "inboxCount": N }`

### 3. Ejecutar servidores (frontend + backend)
Opción 1 (separado):
```bash
npm run server   # backend en 3001
npm run dev      # frontend en 3000
```
Opción 2 (concurrente):
```bash
npm run dev:all
```
- Frontend (Vite): http://localhost:3000
- Backend API local: http://localhost:3001/api
- Dominio (tunnel activo): https://inicio.scaie.com.mx

### 4. Exponer con Cloudflare Tunnel (en terminal separada)
```bash
cloudflared tunnel run --token eyJhIjoiYTFmNmQxMTdiMDJjZmU0YmU3Zjg0M2FiZTI0MDc1NmUiLCJ0IjoiOWNjMDg0ZDgtNjY2ZS00ZDY3LTk4OTEtYzJjYmY4OTcxNWI2IiwicyI6IlpqUmtZak0wT0RZdFlqQmlNaTAwWWpFekxUZ3lOVFV0TWpsbE1EaGxOR1UxWkdZNSJ9
```

Esto expone automáticamente el servidor en **inicio.scaie.com.mx**

## Características

✅ **Gate Modal**: Campo obligatorio de nombre para activar chat
✅ **Chat Interface**: Burbujas, historial, scroll automático
✅ **Integración Chatwoot (solo POST/GET)**: 
       - POST contacto al activar gate
       - POST conversación + primer mensaje (cuando inicia chat)
       - POST mensajes subsecuentes
       - GET mensajes (polling cada 10s para respuestas de agente)
       - Webhook (POST desde Chatwoot) registrado para eventos entrantes
✅ **Chips Interactivos**: Agendar, Costos, Diagnóstico, Casos
✅ **Respuestas Templated**: Lógica chatbot con respuestas preprogramadas
✅ **LocalStorage**: Persistencia de contacto y chat
✅ **Design Minimalista**: 2 colores (#e4e2dd, #000000), Archivo font

## Flujo de Datos

1. **Usuario llega**: Ve title + subtitle + gate modal
2. **Ingresa nombre**: Gate valida privacidad → POST a Chatwoot (crear contacto)
3. **Activa chat**: Mensaje de bienvenida automático
4. **Envía mensaje**: 
   - POST a Chatwoot (crear conversación/mensaje)
   - Respuesta bot preprogramada o espera webhook
5. **Usa chips**: Generan respuestas templated automáticas

## Estructura de Carpetas
## Productos (navegación rápida)

- Escalados(2): metodología OPT en 12 meses para estandarizar, automatizar y medir un proceso clave. Incluye AS‑IS/TO‑BE, RACI, SLA/SLO, arquitectura, SOPs, dashboards y capacitación. CTAs: Formulario de Descubrimiento, Agenda 15.
- Agente+: agente conversacional con suite open‑source (Chatwoot + Twenty + n8n) auto‑hospedada en mini PC, expuesta con Cloudflare Tunnel. Precio único $15,000 MXN + IVA. CTA: Solicitar instalación.
- Workshop: adopción operativa de IA (2–4h) con assessment previo, sesión personalizada y kit de implementación. CTA: Agendar.


```
src/
├── components/        (Header, Footer, GateModal, ChatContainer, etc)
├── pages/            (Home, Escalados, AgentePlus, Workshop, CasosUso)
├── services/         (chatbotAPI, chatbotResponses)
├── hooks/            (useChatState, useGateState)
├── styles/           (globals, layout, components CSS)
├── utils/            (constants, helpers)
├── App.jsx           (router)
└── index.jsx         (entry point)
```

## API Chatwoot (proxy backend)

Variables desde `backend/.env` (nunca en frontend): `CHATWOOT_URL`, `CHATWOOT_TOKEN`, `ACCOUNT_ID`, `INBOX_ID`.

Proxy endpoints locales:
```
POST /api/chatwoot/contacts               # crea/upsert contacto
POST /api/chatwoot/conversations          # crea conversación (usa INBOX_ID)
POST /api/chatwoot/messages               # envía mensaje
GET  /api/chatwoot/conversations?contact_id=XX   # lista conversaciones
GET  /api/chatwoot/conversations/:id/messages    # lista mensajes
POST /api/chatwoot/webhook                # recibe eventos message.created
GET  /api/chatwoot/diagnostics            # prueba token/inboxes
```

## Webhook

**URL sugerida**: `/api/chatwoot/webhook`

El endpoint de webhook está implementado en `backend/server-simple.js` como `POST /api/chatwoot/webhook`.

## Próximos Pasos

- [ ] Dashboard interno (autenticado) para ver conversaciones y métricas básicas.
- [ ] Integración n8n (lead enrichment → CRM → alertas).
- [ ] Testing unitario y E2E (contacto + conversación + polling).
- [ ] SEO (meta tags, sitemap, structured data básico).
- [ ] Instrumentación analítica (privacidad primero).

## Build para Producción

```bash
npm run build
```

Genera carpeta `dist/` lista para deploy. El backend (`backend/server-simple.js`) sirve `dist/` y `/api/*` en el puerto `3001`. Cloudflare Tunnel debe apuntar a ese puerto para exponer `https://inicio.scaie.com.mx`.

### Verificación rápida
Local:
```bash
bash verify.sh
```
Dominio (usando tunnel):
```bash
BASE_URL=https://inicio.scaie.com.mx bash verify.sh
```
Requiere `jq` instalado.

### Referencia Operativa
Consulta `RUNBOOK.md` para runbook completo (inicio, diagnóstico, despliegue).

## Tecnologías

- **React 18 / Vite** - Frontend rápido
- **React Router v6** - Navegación SPA
- **Express** - Proxy seguro Chatwoot
- **Chatwoot** - Conversaciones multicanal
- **LocalStorage** - Persistencia ligera
- **Polling 10s** - Actualización mensajes entrantes

---

Hecho con ❤️ para scAIe
