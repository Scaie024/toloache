# Release Checklist

Fecha: 2025-11-10

## 1) Build
- [x] Vite build sin errores
- [x] Assets generados en `dist/`

## 2) Backend
- [x] Servidor Express sirve `dist` con fallback a React Router
- [x] Seguridad básica: CORS controlado, Helmet, Compression
- [x] Manejo de errores y 404
- [x] Variables de entorno validadas

## 3) Integración Chatwoot
- [x] Crear contacto (POST /api/chatwoot/contacts)
- [x] Crear conversación y primer mensaje
- [x] Enviar mensajes a conversación
- [x] Obtener mensajes
- [x] Webhook de `message.created` recibidos (logs)

## 4) Frontend
- [x] Navegación con estado activo y focus visible
- [x] Legales modal accesible en todas las páginas
- [x] Chat centrado, bordes negros, verde para estados, paleta beige/negro
- [x] Accesibilidad: `aria-live` en mensajes, `aria-current` en links
- [x] ErrorBoundary envolviendo App

## 5) QA visual rápida
- [x] Header fijo y limpio, logo scAIe correcto
- [x] Título "Conversa con scAI." centrado
- [x] Inputs y botones con radio grande, foco visible
- [x] Páginas de producto con `page-wrapper` consistente

## 6) Pruebas
- [x] `verify.sh` OK (mensajes, id de contacto, conversación)
- [x] `test-chatwoot.sh` OK (si aplica)

## 7) Publicación
- [x] Commit de cambios y push a branch principal
- [ ] Desplegar en hosting (Cloudflare Tunnel para demo, origen final según infraestructura)
- [ ] Configurar dominio/certificados si aplica

## 8) Post-release
- [ ] Monitoreo de logs (server.log)
- [ ] Revisión UX en dispositivos reales
- [ ] Roadmap de mejoras (footer tokens, ancho chat ajustable, real-time desde webhook)
