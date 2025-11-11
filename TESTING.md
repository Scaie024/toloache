# Testing Guide - scAIe Landing

## Estado Actual

El proyecto está corriendo en:
- Local: http://localhost:3001/
- Producción: https://inicio.scaie.com.mx (via Cloudflare Tunnel)

## Flujo de Testing

### 1. Gate Modal (Entrada)
- El modal aparece discreto con:
  - Campo "Tu nombre" (obligatorio)
  - Campo "Tu email" (opcional)
  - Checkbox privacidad (obligatorio)
  - Botón "Empezar conversación"
  
- Prueba:
  - Ingresa "Arturo" en nombre
  - Email opcional (deja vacío)
  - Marca privacidad
  - Click en "Empezar conversación"

### 2. Chat Activado
- Después de activar, deberías ver:
  - Header con logo scAIe
  - Título "Conversa con scAI."
  - Subtítulo explicativo
  - Sección de chat vacía
  - Input de mensaje abajo
  - Chips interactivos: "Agendar 15 min", "Ver costos", "Me aplica?", "Explorar casos"

### 3. Mensaje de Bienvenida
- El bot enviará automáticamente:
  "Hola [Nombre]! Soy scAI, tu asistente..."
  (después de ~500ms)

### 4. Probar Chips
Haz click en cada chip:

**Agendar 15 min:**
- Respuesta: "Perfecto, vamos a agendar una cita..."
- Pide email para continuidad

**Ver costos:**
- Respuesta: Breakdown de precios Escalados(2), Agente+, Workshop

**¿Me aplica?:**
- Respuesta: Diagnóstico rápido con 3 preguntas
- Score 1-10 personalizado

**Explorar casos:**
- Respuesta: Casos reales Telco, Retail, B2B
- ROI y beneficios detallados

### 5. Enviar Mensajes Manuales
- Escribe cualquier mensaje en el input
- Haz click en "Enviar" o presiona Enter
- El mensaje aparece como burbuja negra (user)
- Bot responde con templated message (burbuja blanca)

### 6. LocalStorage Persistencia
- Recarga la página (F5)
- El chat y nombre deberían persistir
- Los mensajes siguen ahí

### 7. Limpiar Session
- Click en logo scAIe
- Reinicia todo: gate modal, chat limpio

## Mock API

En desarrollo usa **MockChatwootAPI** (no requiere conexión real a Chatwoot).

Para producción, cambia en `.env`:
```
VITE_CHATWOOT_URL=https://chatwoot.scaie.com.mx
VITE_CHATWOOT_API_TOKEN=eLDcdQegUGSQnHDX3cbBKGEp
```

## Errores Comunes

| Error | Causa | Solución |
|-------|-------|----------|
| "Failed to fetch" | API Chatwoot caída/no disponible | Usa mock (DEV mode) |
| Gate no funciona | Privacidad no marcada | Marca checkbox obligatorio |
| Chat vacío | contactId no generado | Refresh, intenta de nuevo |
| Mensajes no se guardan | LocalStorage deshabilitado | Habilita en navegador |

## Validar Conexión a Chatwoot (Producción)

Para probar que Chatwoot está conectado:

```bash
curl -X POST https://chatwoot.scaie.com.mx/api/v1/accounts/1/contacts \
  -H "Content-Type: application/json" \
  -H "api_access_token: eLDcdQegUGSQnHDX3cbBKGEp" \
  -d '{"name":"Test User","email":"test@example.com"}'
```

Si funciona, verás respuesta con `contact.id`.

## Console Logs Útiles

Abre DevTools (F12) y filtra por console:
- "Mock:" - operaciones API mock
- "Error" - errores capturados
- "Chatwoot" - operaciones real API

## Próximas Mejoras

- [ ] Implementar webhook real para respuestas bot en tiempo real
- [ ] Agregar avatar bot/user en burbujas
- [ ] Typing indicator mientras bot responde
- [ ] Audio notifications para nuevos mensajes
- [ ] Export chat como PDF
- [ ] Integración directa con n8n workflows
