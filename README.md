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
```bash
cp .env.example .env
# Editar .env con valores reales
```

### 3. Ejecutar servidor de desarrollo
```bash
npm run dev
```
- Local: http://localhost:3001/
- Network: http://192.168.100.8:3001/

### 4. Exponer con Cloudflare Tunnel (en terminal separada)
```bash
cloudflared tunnel run --token eyJhIjoiYTFmNmQxMTdiMDJjZmU0YmU3Zjg0M2FiZTI0MDc1NmUiLCJ0IjoiOWNjMDg0ZDgtNjY2ZS00ZDY3LTk4OTEtYzJjYmY4OTcxNWI2IiwicyI6IlpqUmtZak0wT0RZdFlqQmlNaTAwWWpFekxUZ3lOVFV0TWpsbE1EaGxOR1UxWkdZNSJ9
```

Esto expone automáticamente el servidor en **inicio.scaie.com.mx**

## Características

✅ **Gate Modal**: Campo obligatorio de nombre para activar chat
✅ **Chat Interface**: Burbujas, historial, scroll automático
✅ **Integración Chatwoot**: 
  - POST contacto al activar gate
  - POST mensajes en cada envío
  - Webhook para respuestas bot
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

## API Chatwoot

**Token**: `eLDcdQegUGSQnHDX3cbBKGEp`
**Base URL**: `https://chatwoot.scaie.com.mx`
**Account ID**: `1`

Endpoints principales:
- `POST /api/v1/accounts/{accountId}/contacts` - Crear/actualizar contacto
- `POST /api/v1/accounts/{accountId}/conversations` - Crear conversación
- `POST /api/v1/accounts/{accountId}/conversations/{conversationId}/messages` - Enviar mensaje
- `GET /api/v1/accounts/{accountId}/contacts/{contactId}/conversations` - Obtener conversaciones

## Webhook

**URL**: `https://inicio.scaie.com.mx/chatwoot/webhook`

TODO: Implementar endpoint backend para recibir respuestas de Chatwoot

## Próximos Pasos

- [ ] Implementar webhook backend para respuestas Chatwoot en tiempo real
- [ ] Agradecer contenido detallado de páginas secundarias (Escalados, Agente+, etc)
- [ ] Implementar autenticación dashboard para ver conversaciones
- [ ] Integrar con n8n workflows
- [ ] Testing end-to-end
- [ ] Optimización SEO
- [ ] Analytics tracking

## Build para Producción

```bash
npm run build
```

Genera carpeta `dist/` lista para deploy.

## Tecnologías

- **React 18** - UI library
- **Vite** - Build tool
- **React Router v6** - Navegación
- **CSS puro** - Estilos minimalistas
- **Chatwoot API** - Gestión de contactos y conversaciones

---

Hecho con ❤️ para scAIe
