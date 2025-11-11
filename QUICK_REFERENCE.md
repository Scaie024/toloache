# 🚀 QUICK REFERENCE - Comandos y Procedimientos

**Última Actualización**: 10 de Noviembre de 2025

---

## 📍 UBICACIÓN DEL PROYECTO

```
/Users/arturopinzon/Desktop/gordofobico/
```

---

## 🔧 COMANDOS BÁSICOS

### Iniciar Todo

```bash
cd /Users/arturopinzon/Desktop/gordofobico

# Terminal 1: Backend
npm start

# Terminal 2: Cloudflare Tunnel (si no está corriendo)
nohup cloudflared tunnel run --token eyJhIjoiYTFmNmQxMTdiMDJjZmU0YmU3Zjg0M2FiZTI0MDc1NmUiLCJ0IjoiOWNjMDg0ZDgtNjY2ZS00ZDY3LTk4OTEtYzJjYmY4OTcxNWI2IiwicyI6IlpUazFaVFJoWVdZdE5ERXhNaTAwTkdFeUxXRTJaVE10TnprMU56TTBabVUwWVRRMiJ9 > /tmp/cloudflared.log 2>&1 &

# Verificar todo funciona
./verify.sh
```

---

### Compilar Frontend

```bash
npm run build

# Output:
# ✅ 56 modules transformed
# ✅ dist/index.html (0.47 KB)
# ✅ dist/assets/index-*.js (182 KB)
# ✅ dist/assets/index-*.css (17 KB)
```

---

### Matar Procesos

```bash
# Matar todo
killall -9 node npm cloudflared 2>/dev/null

# O específico
kill -9 <PID>
```

---

### Ver Logs

```bash
# Backend
tail -f /tmp/server.log

# Cloudflare
tail -f /tmp/cloudflared.log

# Últimas 50 líneas
tail -50 /tmp/server.log
```

---

### Verificar Estado

```bash
# Todos los tests
./verify.sh

# Individual
curl http://localhost:3001/api/health
```

---

## 🌐 URLs IMPORTANTES

| Servicio | URL | Notas |
|----------|-----|-------|
| App Pública | https://inicio.scaie.com.mx | A través de Cloudflare |
| Backend Local | http://localhost:3001 | Solo en máquina |
| Chatwoot | https://chatwoot.scaie.com.mx | Dashboard de agentes |
| Health Check | http://localhost:3001/api/health | Verificar servidor |

---

## 📝 CONFIGURACIÓN ESENCIAL

### Archivo: `/backend/.env`

```ini
CHATWOOT_URL=https://chatwoot.scaie.com.mx
CHATWOOT_TOKEN=eLDcdQegUGSQnHDX3cbBKGEp
ACCOUNT_ID=1
INBOX_IDENTIFIER=aPXzxB7QAj6XYKCJngrtgebb
USER_IDENTITY_KEY=oXEnYKUVEqAGskpPD2W8wkWT
PORT=3001
NODE_ENV=development
```

### Colores

```
#e4e2dd (Beige - Fondo)
#000000 (Negro - Texto/Botones)
```

---

## 🔌 ENDPOINTS API

### Health Check
```bash
GET /api/health
```

### Crear Contacto
```bash
POST /api/chatwoot/contacts
{
  "name": "Juan",
  "email": "juan@example.com"
}
# Response: {success, contactId}
```

### Crear Conversación
```bash
POST /api/chatwoot/conversations
{
  "contact_id": 40
}
# Response: {success, conversationId, sourceId}
```

### Enviar Mensaje
```bash
POST /api/chatwoot/messages
{
  "conversation_id": 12,
  "content": "¿Cuáles son sus servicios?"
}
# Response: {success, messageId}
```

### Obtener Mensajes
```bash
GET /api/chatwoot/conversations/12/messages
# Response: {success, messages[], count}
```

---

## 🧪 PRUEBAS RÁPIDAS

### Verificar Servidor Arrancó

```bash
curl http://localhost:3001/api/health

# Debe responder:
# {"status":"OK","timestamp":"2025-11-10T..."}
```

---

### Probar Flujo Completo

```bash
# 1. Crear contacto
CONTACT=$(curl -s -X POST http://localhost:3001/api/chatwoot/contacts \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","email":"test@test.com"}' | grep -o '"contactId":[0-9]*' | grep -o '[0-9]*')

echo "Contact ID: $CONTACT"

# 2. Crear conversación
CONV=$(curl -s -X POST http://localhost:3001/api/chatwoot/conversations \
  -H "Content-Type: application/json" \
  -d "{\"contact_id\":$CONTACT}" | grep -o '"conversationId":[0-9]*' | grep -o '[0-9]*')

echo "Conversation ID: $CONV"

# 3. Enviar mensaje
MSG=$(curl -s -X POST http://localhost:3001/api/chatwoot/messages \
  -H "Content-Type: application/json" \
  -d "{\"conversation_id\":$CONV,\"content\":\"Test message\"}" | grep -o '"messageId":[0-9]*' | grep -o '[0-9]*')

echo "Message ID: $MSG"

# 4. Obtener mensajes
curl -s http://localhost:3001/api/chatwoot/conversations/$CONV/messages | jq
```

---

## 🛠️ TROUBLESHOOTING RÁPIDO

### "Puerto 3001 ocupado"
```bash
lsof -i :3001
kill -9 <PID>
```

### "No conecta a Chatwoot"
```bash
# Verificar token
curl -H "Authorization: Bearer eLDcdQegUGSQnHDX3cbBKGEp" \
  https://chatwoot.scaie.com.mx/api/v1/inboxes

# Verificar URL
curl https://chatwoot.scaie.com.mx
```

### "Tunnel no conecta"
```bash
# Ver logs
tail -f /tmp/cloudflared.log

# Recrear tunnel
cloudflared tunnel login
```

### "Chat no muestra mensajes"
```bash
# Limpiar localStorage en navegador
# DevTools → Application → Local Storage → Clear
# Recargar página

# O verificar endpoint
curl http://localhost:3001/api/chatwoot/conversations/12/messages
```

---

## 📱 COMPONENTES CLAVE

### ChatContainer.jsx
- Ubicación: `src/components/ChatContainer.jsx`
- Responsabilidad: Mostrar chat y botones
- Props: `title`, `subtitle`, `messages`, `conversationId`, `onSendMessage`

### GateModal.jsx
- Ubicación: `src/components/GateModal.jsx`
- Responsabilidad: Gate de registro (nombre + email)
- Props: `isOpen`, `name`, `setName`, `email`, `setEmail`, `onActivate`

### useChatState.js
- Ubicación: `src/hooks/useChatState.js`
- Responsabilidad: Gestión de estado del chat
- Métodos: `sendMessage()`, `loadMessagesFromChatwoot()`

### chatwootAPI.js
- Ubicación: `src/services/chatwootAPI.js`
- Responsabilidad: Calls a backend
- Métodos: `createContact()`, `createConversation()`, `sendMessage()`, `getMessages()`

### server-simple.js
- Ubicación: `backend/server-simple.js`
- Responsabilidad: Express + APIs
- Endpoints: 5 (health, contacts, conversations, messages, get messages)

---

## 💾 ARCHIVOS IMPORTANTES

```
backend/server-simple.js        ← Express (CRÍTICO)
backend/.env                     ← Configuración (CRÍTICO)
src/components/ChatContainer.jsx ← UI Chat
src/hooks/useChatState.js        ← Estado
src/services/chatwootAPI.js      ← APIs
dist/                            ← Frontend compilado
verify.sh                        ← Verificación
```

---

## 🚨 CAMBIOS CRÍTICOS (POR SI NECESITAS REVERTIR)

### Si rompe el backend
```bash
# Archivo original: backend/server-simple.js
# Línea 150 (extracción conversationId):
const conversationId = data.id || data.payload?.conversation?.id;

# Línea 207 (extracción messageId):
const messageId = data.id || data.payload?.message?.id;
```

### Si rompe el chat
```bash
# Archivo: src/hooks/useChatState.js
# Agregado: Función loadMessagesFromChatwoot()
# Agregado: Llamada en sendMessage() después de delay de 500ms
```

### Si rompe endpoints
```bash
# Rutas correctas:
POST /api/chatwoot/contacts
POST /api/chatwoot/conversations
POST /api/chatwoot/messages
GET /api/chatwoot/conversations/{id}/messages
GET /api/health
```

---

## 📊 ESTADO ACTUAL

### Servidores
- ✅ Express: Corriendo en localhost:3001
- ✅ Cloudflare Tunnel: Activo (4 conexiones)
- ✅ Frontend: Compilado (182KB + 17KB)

### Últimas Pruebas (10 de Nov 2025)
- ✅ Contact creado: ID 41
- ✅ Conversation: ID 12
- ✅ Message enviado: ID 850
- ✅ Messages obtenidos: 2

### Acceso
- 🌐 https://inicio.scaie.com.mx ← Acceso público
- 🖥️ http://localhost:3001 ← Local
- 💬 https://chatwoot.scaie.com.mx ← Dashboard

---

## 🎯 PROCEDIMIENTO DE DEPLOY

### 1. Preparar
```bash
cd /Users/arturopinzon/Desktop/gordofobico
npm install
npm run build
```

### 2. Levantar Backend
```bash
npm start
# O en background: nohup npm start > /tmp/server.log 2>&1 &
```

### 3. Levantar Tunnel (si no corre)
```bash
nohup cloudflared tunnel run --token [TOKEN] > /tmp/cloudflared.log 2>&1 &
```

### 4. Verificar
```bash
./verify.sh
```

### 5. Probar URL
```bash
curl https://inicio.scaie.com.mx
```

---

## 📚 DOCUMENTACIÓN COMPLETA

Para más detalles, ver: `/Users/arturopinzon/Desktop/gordofobico/COMPLETE_DOCUMENTATION.md`

---

**Última actualización**: 10 de Noviembre de 2025  
**Versión**: 1.0.0  
**Estado**: ✅ Production Ready
