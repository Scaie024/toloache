# 🔌 CONFIGURACIÓN DE WEBHOOK - Chatwoot a scAIe

**Última Actualización**: 10 de Noviembre de 2025

---

## 🎯 ¿QUÉ ES EL WEBHOOK?

El webhook es el mecanismo que permite que **Chatwoot notifique a nuestra aplicación** cuando un agente responde un mensaje.

**Flujo actual:**
```
Usuario escribe en chat → 
Se guarda en Chatwoot → 
Agente ve en Chatwoot → 
Agente responde →
AQUÍ es donde FALTA el webhook ❌ →
Usuario debe ver respuesta en chat
```

**Con el webhook configurado:**
```
Usuario escribe en chat ✓ →
Se guarda en Chatwoot ✓ →
Agente ve en Chatwoot ✓ →
Agente responde ✓ →
Chatwoot envía POST a nuestro webhook ✓ →
El webhook actualiza el chat del usuario ✓ →
Usuario ve respuesta automáticamente ✓
```

---

## ⚙️ ENDPOINT DEL WEBHOOK (YA CONFIGURADO)

El backend AHORA tiene el endpoint:

```
POST /api/chatwoot/webhook
```

**URL Pública**:
```
https://inicio.scaie.com.mx/api/chatwoot/webhook
```

**Qué recibe**:
```json
{
  "event": "message_created",
  "event_type": "message.created",
  "data": {
    "id": 851,
    "conversation_id": 12,
    "account_id": 1,
    "inbox_id": 1,
    "message_type": 1,
    "content": "Ofrecemos consultoría en IA",
    "created_at": 1763456789,
    "sender": {
      "id": 1,
      "name": "Agent Name",
      "type": "user"
    }
  }
}
```

---

## 🔧 CÓMO CONFIGURAR EN CHATWOOT

### Paso 1: Ir al Dashboard de Chatwoot

```
https://chatwoot.scaie.com.mx
```

### Paso 2: Acceder a Configuración

1. Haz click en tu **Avatar** (esquina superior derecha)
2. Selecciona **Settings** / **Configuración**
3. Busca **Webhooks** o **Integrations**

### Paso 3: Crear Nuevo Webhook

1. Click en **+ Add Webhook** o **Crear Webhook**
2. Verás un formulario como este:

```
┌─────────────────────────────────────────┐
│ CREAR WEBHOOK                           │
├─────────────────────────────────────────┤
│ URL del Webhook                         │
│ https://inicio.scaie.com.mx/api/chatwoot/webhook
│                                         │
│ Eventos a disparar:                     │
│ ☑ message.created                       │
│ ☐ message.updated                       │
│ ☑ conversation.status_changed           │
│ ☐ conversation.created                  │
│ ☐ conversation.updated                  │
│                                         │
│ [ Guardar Webhook ]                     │
└─────────────────────────────────────────┘
```

### Paso 4: Configurar Eventos

**MÍNIMO requerido:**
- ✅ **message.created** - Para recibir nuevos mensajes de agentes

**RECOMENDADO activar también:**
- ✅ **conversation.status_changed** - Para saber cuando se resuelve
- ✅ **message.updated** - Por si editan mensajes

### Paso 5: Guardar

Click en **Save** / **Guardar**

### Paso 6: Verificar

Chatwoot te mostrará:
```
✓ Webhook creado correctamente
  URL: https://inicio.scaie.com.mx/api/chatwoot/webhook
  Última actividad: -
```

---

## 🧪 PROBAR QUE FUNCIONA

### Test Manual desde Terminal

```bash
# Enviar webhook de prueba
curl -X POST https://inicio.scaie.com.mx/api/chatwoot/webhook \
  -H "Content-Type: application/json" \
  -d '{
    "event_type": "message.created",
    "data": {
      "id": 851,
      "conversation_id": 12,
      "message_type": 1,
      "content": "Mensaje de prueba desde webhook",
      "sender": {
        "name": "Test Agent"
      }
    }
  }'

# Debe responder:
# {"success":true}
```

### Test Desde Chatwoot

1. Ir a Conversación abierta
2. Como agente, responder un mensaje
3. Ver logs del servidor:

```bash
tail -f /tmp/server.log

# Buscar:
# [WEBHOOK] Received webhook event: message.created
# [WEBHOOK] New message: {id: 851, ...}
```

---

## 🎯 FLUJO COMPLETO DE PRUEBA

### 1. Usuario envía mensaje
```bash
curl -X POST https://inicio.scaie.com.mx/api/chatwoot/messages \
  -H "Content-Type: application/json" \
  -d '{
    "conversation_id": 12,
    "content": "¿Cuál es el precio?"
  }'

# Response: {"success": true, "messageId": 852}
```

### 2. Agente entra a Chatwoot
```
https://chatwoot.scaie.com.mx
Dashboard → Conversations → Conversation #12
```

### 3. Agente ve el mensaje
```
Usuario escribió: "¿Cuál es el precio?"
```

### 4. Agente responde en Chatwoot
```
Agente escribe: "Puedo coordinarte una llamada"
Click "Send"
```

### 5. Webhook se dispara automáticamente
```
Chatwoot POST a: https://inicio.scaie.com.mx/api/chatwoot/webhook

Ver logs:
tail -f /tmp/server.log
[WEBHOOK] Received webhook event: message.created
[WEBHOOK] New message: {id: 853, ...}
```

### 6. Frontend actualiza chat
```
El mensaje del agente aparece automáticamente en:
https://inicio.scaie.com.mx/
```

---

## 📍 UBICACIÓN EN CHATWOOT

### Ruta completa en Chatwoot UI

```
Settings (Avatar superior derecha)
  → Integrations
    → Webhooks
      → + Add Webhook
        → Ingresar URL
        → Seleccionar eventos
        → Guardar
```

### Alternativa: Acceso directo (si existe)

```
https://chatwoot.scaie.com.mx/dashboard/settings/webhooks
```

---

## ✅ CHECKLIST DE CONFIGURACIÓN

- [ ] Accedí a https://chatwoot.scaie.com.mx
- [ ] Fui a Settings → Webhooks
- [ ] Creé nuevo webhook
- [ ] URL: `https://inicio.scaie.com.mx/api/chatwoot/webhook`
- [ ] Evento: `message.created` activado ✓
- [ ] Guardé el webhook
- [ ] Recibí confirmación "Webhook creado"
- [ ] Testé con curl desde terminal
- [ ] Recibí respuesta `{"success":true}`
- [ ] Verifiqué logs: `tail -f /tmp/server.log`
- [ ] Vi `[WEBHOOK] Received webhook event`

---

## 🔐 SEGURIDAD (IMPORTANTE)

El webhook es **POST públicamente accesible**, pero:

✅ **Protecciones implementadas:**
- Solo acepta JSON válido
- Valida que sea POST
- Ignora payloads inválidas
- Logs todo para debugging

⚠️ **Consideraciones futuras:**
- Agregar validación de firma (webhook secret)
- Agregar IP whitelist de Chatwoot
- Rate limiting

**Por ahora está bien para desarrollo.**

---

## 🚨 TROUBLESHOOTING

### "El webhook no se dispara"

**Soluciones:**
1. Verifica que está guardado en Chatwoot
   ```
   https://chatwoot.scaie.com.mx → Settings → Webhooks
   ```

2. Verifica que la URL es correcta
   ```
   https://inicio.scaie.com.mx/api/chatwoot/webhook
   (no localhost:3001, usar URL pública)
   ```

3. Verifica que el evento está activado
   ```
   ✓ message.created
   ```

4. Verifica logs del servidor
   ```
   tail -f /tmp/server.log
   ```

5. Prueba manualmente
   ```bash
   curl -X POST https://inicio.scaie.com.mx/api/chatwoot/webhook \
     -H "Content-Type: application/json" \
     -d '{"event_type":"message.created"}'
   ```

### "Chatwoot dice URL inválida"

**Causa:** Probablemente está usando `http://` en lugar de `https://`

**Solución:** 
- Usar: `https://inicio.scaie.com.mx/api/chatwoot/webhook`
- NO usar: `http://` (Chatwoot requiere HTTPS)

### "El webhook se dispara pero nada cambia en el chat"

**Causa:** El frontend no está procesando el webhook

**Próximos pasos:**
- Frontend necesita escuchar websockets o polling desde el webhook
- Esto se configurará en `src/hooks/useChatState.js`

---

## 📊 ENDPOINT DETALLES

### URL Pública
```
https://inicio.scaie.com.mx/api/chatwoot/webhook
```

### Método
```
POST
```

### Headers
```
Content-Type: application/json
```

### Body Esperado
```json
{
  "event": "message_created",
  "event_type": "message.created",
  "data": {
    "id": 851,
    "conversation_id": 12,
    "message_type": 1,
    "content": "Mensaje del agente",
    "created_at": 1763456789,
    "sender": {
      "id": 1,
      "name": "Agent Name",
      "type": "user"
    }
  }
}
```

### Response
```json
{
  "success": true
}
```

---

## 📝 NOTAS IMPORTANTES

1. **El webhook recibe pero no actualiza el chat en tiempo real aún**
   - El endpoint recibe los mensajes ✓
   - Los guarda en logs ✓
   - El frontend todavía necesita polling o websockets

2. **Próximo paso será:**
   - Crear sistema de polling o WebSocket
   - Que el chat se actualice automáticamente sin recargar

3. **Por ahora:**
   - El usuario verá los mensajes si recarga la página
   - O si hace click en otra conversación y vuelve

---

## 🎯 RESUMEN RÁPIDO

**Qué necesitas hacer:**

1. Acceder a: https://chatwoot.scaie.com.mx
2. Settings → Webhooks
3. Crear webhook con URL: `https://inicio.scaie.com.mx/api/chatwoot/webhook`
4. Activar evento: `message.created`
5. Guardar
6. Probar

**Eso es todo.**

El backend ya tiene el endpoint configurado y funcionando.

---

**Última actualización**: 10 de Noviembre de 2025  
**Versión**: 1.0.0
