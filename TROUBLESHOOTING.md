# 🔧 TROUBLESHOOTING Y SOLUCIONES

**Última Actualización**: 10 de Noviembre de 2025

---

## 📋 TABLA DE PROBLEMAS

1. [Server no arranca](#server-no-arranca)
2. [Puerto 3001 ocupado](#puerto-3001-ocupado)
3. [Cloudflare Tunnel no conecta](#cloudflare-tunnel-no-conecta)
4. [Chatwoot API no responde](#chatwoot-api-no-responde)
5. [Frontend no compila](#frontend-no-compila)
6. [Chat no muestra mensajes](#chat-no-muestra-mensajes)
7. [Mensajes no se sincronizan](#mensajes-no-se-sincronizan)
8. [Errores 404 en endpoints](#errores-404-en-endpoints)
9. [CORS bloqueados](#cors-bloqueados)
10. [Variables de entorno no cargadas](#variables-de-entorno-no-cargadas)

---

## 🚨 PROBLEMAS Y SOLUCIONES

### Server no arranca

#### Síntoma
```
Error: Cannot find module 'express'
Error: ENOENT: no such file or directory
npm: command not found
```

#### Causas Posibles
1. Dependencias no instaladas
2. Archivo corrompido
3. Versión Node incorrecta
4. Port bloqueado

#### Solución

**Paso 1: Verificar Node.js**
```bash
node --version  # Debe ser 18+ idealmente 22.x
npm --version   # Debe ser 10+
```

**Paso 2: Instalar dependencias**
```bash
cd /Users/arturopinzon/Desktop/gordofobico
rm -rf node_modules
npm install
```

**Paso 3: Verificar archivo servidor**
```bash
ls -la backend/server-simple.js

# Debe responder algo como:
# -rw-r--r--  1 arturopinzon  staff  5434 Nov 10 23:00 backend/server-simple.js
```

**Paso 4: Probar arranque**
```bash
npm start

# Esperado:
# Server corriendo en http://localhost:3001
# Chatwoot Inbox Identifier: aPXzxB7QAj6XYKCJngrtgebb
```

---

### Puerto 3001 ocupado

#### Síntoma
```
Error: listen EADDRINUSE :::3001
Port 3001 is already in use
```

#### Causa
Otro proceso está usando el puerto

#### Solución

**Opción 1: Encontrar y matar el proceso**
```bash
# Ver qué está en puerto 3001
lsof -i :3001

# Output esperado:
# COMMAND     PID   USER   FD   TYPE   DEVICE SIZE/OFF NODE NAME
# node      97620 arturo   18u  IPv6 0x8f234e32 0t0 TCP *:3001 (LISTEN)

# Matar el proceso
kill -9 97620
```

**Opción 2: Matar todo node/npm**
```bash
killall -9 node npm
```

**Opción 3: Cambiar puerto**
```bash
# Editar backend/.env
PORT=3002

# O pasar como variable
PORT=3002 npm start
```

**Opción 4: Usar diferentes terminal**
```bash
# Terminal 1
cd /Users/arturopinzon/Desktop/gordofobico
npm start

# Terminal 2
./verify.sh
```

---

### Cloudflare Tunnel no conecta

#### Síntoma
```
Error: tunnel session terminated
Failed to establish connection
Connection refused
```

#### Causas Posibles
1. Token expirado
2. Backend no está corriendo
3. Certificado faltante
4. Conflicto de red

#### Solución

**Paso 1: Verificar backend está corriendo**
```bash
curl http://localhost:3001/api/health

# Debe responder:
# {"status":"OK","timestamp":"2025-11-10T..."}
```

**Paso 2: Ver logs de Cloudflare**
```bash
tail -f /tmp/cloudflared.log

# Buscar errores
grep -i error /tmp/cloudflared.log
```

**Paso 3: Recrear Cloudflare Tunnel**
```bash
# Hacer login
cloudflared tunnel login

# Listar tunnels
cloudflared tunnel list

# Crear nuevo si necesario
cloudflared tunnel create inicio

# Obtener token nuevo
cloudflared tunnel token inicio
```

**Paso 4: Levantar nuevo tunnel**
```bash
# Matar anterior
killall -9 cloudflared

# Levantar con token nuevo
nohup cloudflared tunnel run --token [NUEVO_TOKEN] > /tmp/cloudflared.log 2>&1 &
```

**Paso 5: Verificar URL pública**
```bash
curl https://inicio.scaie.com.mx/api/health

# Debe responder igual que localhost
```

---

### Chatwoot API no responde

#### Síntoma
```
Error: Failed to fetch from Chatwoot
Timeout
Invalid token
401 Unauthorized
```

#### Causas Posibles
1. Token inválido o expirado
2. URL incorrecta
3. Account/Inbox ID incorrecto
4. Chatwoot no está corriendo

#### Solución

**Paso 1: Verificar conectividad a Chatwoot**
```bash
curl https://chatwoot.scaie.com.mx

# Debe responder (sin error de conexión)
```

**Paso 2: Verificar token**
```bash
# Ver el token
cat backend/.env | grep CHATWOOT_TOKEN

# Probar token directamente
curl -H "Authorization: Bearer eLDcdQegUGSQnHDX3cbBKGEp" \
  https://chatwoot.scaie.com.mx/api/v1/inboxes

# Si falla, token está inválido
```

**Paso 3: Recrear token**
```bash
# Ir a https://chatwoot.scaie.com.mx
# Settings → Account → API
# Generar nuevo token
# Actualizar backend/.env
# Reiniciar servidor

npm start
```

**Paso 4: Verificar Account/Inbox ID**
```bash
# Ver configuración
cat backend/.env

# Debe estar:
ACCOUNT_ID=1
INBOX_IDENTIFIER=aPXzxB7QAj6XYKCJngrtgebb

# Si no coincide, verificar en https://chatwoot.scaie.com.mx
# Settings → Inboxes
```

**Paso 5: Probar API manualmente**
```bash
curl -X POST https://chatwoot.scaie.com.mx/api/v1/contacts \
  -H "Authorization: Bearer eLDcdQegUGSQnHDX3cbBKGEp" \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","email":"test@test.com"}'

# Si responde, Chatwoot funciona
# Si no, error en configuración
```

---

### Frontend no compila

#### Síntoma
```
Error during build:
SyntaxError: Unexpected token
Module parse failed
Cannot find file
```

#### Causas Posibles
1. Error de sintaxis en código
2. Archivos faltantes
3. Dependencias no instaladas
4. Vite no configurado

#### Solución

**Paso 1: Verificar dependencias**
```bash
npm install
```

**Paso 2: Limpiar caché**
```bash
rm -rf node_modules dist
npm install
npm run build
```

**Paso 3: Ver error completo**
```bash
npm run build 2>&1 | head -50

# Copiar el error completo
```

**Paso 4: Verificar archivos críticos existen**
```bash
ls -la src/pages/Home.jsx
ls -la src/hooks/useChatState.js
ls -la src/services/chatwootAPI.js
ls -la vite.config.js
```

**Paso 5: Si es error de componente específico**
```bash
# Editar archivo
# Buscar: export default ...
# Asegurar que es: export default ComponentName

# Ejemplo en Home.jsx última línea:
# export default Home;
```

**Paso 6: Recompilar**
```bash
npm run build

# Esperado:
# ✓ 56 modules transformed
# dist/index.html (0.47 KB)
# dist/assets/index-*.js (182 KB)
# dist/assets/index-*.css (17 KB)
```

---

### Chat no muestra mensajes

#### Síntoma
```
Chat abre pero:
- Área de mensajes vacía
- Sin mensaje de bienvenida
- Sin historial de mensajes anteriores
```

#### Causas Posibles
1. Endpoint GET no funciona
2. localStorage corrompido
3. Hook no se ejecuta
4. Datos en formato incorrecto

#### Solución

**Paso 1: Limpiar localStorage**
```javascript
// En navegador DevTools console:
localStorage.clear()

// Recargar página
location.reload()
```

**Paso 2: Verificar endpoint GET funciona**
```bash
# Asumir conversationId = 12
curl http://localhost:3001/api/chatwoot/conversations/12/messages

# Debe responder algo como:
# {"success":true,"messages":[...],"count":3}

# Si error, revisar backend
```

**Paso 3: Verificar backend no tiene error**
```bash
tail -f /tmp/server.log

# Buscar errores en las últimas líneas
grep -i error /tmp/server.log
```

**Paso 4: Probar flujo completo desde cero**
```bash
# 1. Limpiar localStorage
# DevTools → Application → Local Storage → Clear

# 2. Recargar página
# https://inicio.scaie.com.mx

# 3. Llenar Gate Modal
# Nombre: "Test User"
# Email: "test@test.com"

# 4. Click "Activar Chat"
# Ver en DevTools Network si se crean contacto y conversación

# 5. Abrir DevTools Console
# Ver si hay errores

# 6. Enviar mensaje test
# Ver en Network si se hace POST y GET
```

**Paso 5: Revisar useChatState.js**
```bash
cat src/hooks/useChatState.js | grep -A 10 "loadMessagesFromChatwoot"

# Debe existir función con fetch a /api/chatwoot/conversations/{id}/messages
```

---

### Mensajes no se sincronizan

#### Síntoma
```
- Envía mensaje desde chat
- Aparece localmente
- Pero agente en Chatwoot no lo ve
- O agente responde pero no aparece en chat
```

#### Causas Posibles
1. POST /messages no envía a Chatwoot
2. GET /messages no recupera respuestas
3. conversationId incorrecto
4. Delay de sincronización insuficiente

#### Solución

**Paso 1: Verificar el conversationId**
```javascript
// DevTools Console:
JSON.parse(localStorage.getItem('chat') || '{}')

// Debe mostrar:
// {
//   contactId: 40,
//   conversationId: 12,
//   ...
// }

// Si conversationId es null/undefined, no se sincronizan
```

**Paso 2: Probar POST mensaje manualmente**
```bash
CONV_ID=12  # Reemplazar con conversationId correcto

curl -X POST http://localhost:3001/api/chatwoot/messages \
  -H "Content-Type: application/json" \
  -d "{\"conversation_id\":$CONV_ID,\"content\":\"Test manual\"}"

# Debe responder con messageId
# Si error, revisar servidor
```

**Paso 3: Probar GET mensajes manualmente**
```bash
CONV_ID=12  # Reemplazar

curl http://localhost:3001/api/chatwoot/conversations/$CONV_ID/messages

# Debe responder con array de mensajes
# Si error, revisar servidor
```

**Paso 4: Verificar flujo POST + GET en código**
```bash
cat src/hooks/useChatState.js | grep -A 30 "sendMessage(content)"

# Debe tener:
# - POST a /api/chatwoot/messages
# - await/sleep de 500ms
# - GET a /api/chatwoot/conversations/{id}/messages
# - setMessages(...) con resultado
```

**Paso 5: Aumentar delay si es necesario**
```bash
# Editar src/hooks/useChatState.js

# Línea con delay (buscar):
# await new Promise(resolve => setTimeout(resolve, 500))

# Cambiar a:
# await new Promise(resolve => setTimeout(resolve, 1000))

# Recompilar
npm run build
```

**Paso 6: Ver en DevTools Network**
```
1. Abrir DevTools → Network
2. Enviar mensaje desde chat
3. Ver requests:
   - POST /api/chatwoot/messages (debe 200)
   - GET /api/chatwoot/conversations/12/messages (debe 200)
4. Si alguno falla, revisar respuesta
```

---

### Errores 404 en endpoints

#### Síntoma
```
GET /api/chatwoot/messages → 404 Not Found
POST /api/chatwoot/contacts → 404 Not Found
```

#### Causa
Rutas no definidas en server-simple.js

#### Solución

**Paso 1: Verificar rutas en servidor**
```bash
grep -n "app.post\|app.get" backend/server-simple.js

# Debe mostrar:
# app.get('/', ...)
# app.get('/api/health', ...)
# app.post('/api/chatwoot/contacts', ...)
# app.post('/api/chatwoot/conversations', ...)
# app.post('/api/chatwoot/messages', ...)
# app.get('/api/chatwoot/conversations/:id/messages', ...)
```

**Paso 2: Si falta ruta, agregarla**
```bash
# Editar backend/server-simple.js
# Agregar antes de app.listen()

# Ejemplo:
app.post('/api/chatwoot/messages', async (req, res) => {
  // código...
});
```

**Paso 3: Reiniciar servidor**
```bash
killall -9 node
npm start
```

**Paso 4: Probar ruta**
```bash
curl -X POST http://localhost:3001/api/chatwoot/contacts \
  -H "Content-Type: application/json" \
  -d '{"name":"Test"}'

# Debe responder, no 404
```

---

### CORS bloqueados

#### Síntoma
```
Cross-Origin Request Blocked
No 'Access-Control-Allow-Origin' header
```

#### Causa
Middleware CORS no configurado o incorrecto

#### Solución

**Paso 1: Verificar CORS en servidor**
```bash
grep -n "cors" backend/server-simple.js

# Debe estar:
const cors = require('cors');
app.use(cors());
```

**Paso 2: Si no está, agregar**
```bash
# En backend/server-simple.js, después de requires:

const cors = require('cors');

// En middleware (después de express.json()):
app.use(cors());
```

**Paso 3: Instalar cors si falta**
```bash
npm install cors
```

**Paso 4: Reiniciar servidor**
```bash
npm start
```

---

### Variables de entorno no cargadas

#### Síntoma
```
CHATWOOT_TOKEN is undefined
TOKEN is null
.env not loaded
```

#### Causa
Archivo .env no existe o ruta incorrecta

#### Solución

**Paso 1: Verificar archivo existe**
```bash
ls -la backend/.env

# Debe existir y mostrar
```

**Paso 2: Si no existe, crear**
```bash
cat > backend/.env << 'EOF'
CHATWOOT_URL=https://chatwoot.scaie.com.mx
CHATWOOT_TOKEN=eLDcdQegUGSQnHDX3cbBKGEp
ACCOUNT_ID=1
INBOX_IDENTIFIER=aPXzxB7QAj6XYKCJngrtgebb
USER_IDENTITY_KEY=oXEnYKUVEqAGskpPD2W8wkWT
PORT=3001
NODE_ENV=development
EOF
```

**Paso 3: Verificar require('dotenv')**
```bash
grep "require.*dotenv" backend/server-simple.js

# Debe estar en primera línea:
require('dotenv').config();
```

**Paso 4: Instalar dotenv si falta**
```bash
npm install dotenv
```

**Paso 5: Reiniciar servidor**
```bash
npm start
```

---

## 🧪 TESTS DE VERIFICACIÓN

### Test 1: Health Check
```bash
curl http://localhost:3001/api/health

# Esperado: {"status":"OK","timestamp":"..."}
# Si falla: Backend no está corriendo
```

### Test 2: Crear Contacto
```bash
curl -X POST http://localhost:3001/api/chatwoot/contacts \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","email":"test@test.com"}'

# Esperado: {"success":true,"contactId":...}
# Si falla: Error en POST o Chatwoot no responde
```

### Test 3: Crear Conversación
```bash
# Reemplazar {CONTACT_ID} con ID del test anterior
curl -X POST http://localhost:3001/api/chatwoot/conversations \
  -H "Content-Type: application/json" \
  -d '{"contact_id":{CONTACT_ID}}'

# Esperado: {"success":true,"conversationId":...}
# Si falla: Error en API o database Chatwoot
```

### Test 4: Enviar Mensaje
```bash
# Reemplazar {CONV_ID} con ID del test anterior
curl -X POST http://localhost:3001/api/chatwoot/messages \
  -H "Content-Type: application/json" \
  -d '{"conversation_id":{CONV_ID},"content":"Test message"}'

# Esperado: {"success":true,"messageId":...}
# Si falla: Error en POST
```

### Test 5: Obtener Mensajes
```bash
# Reemplazar {CONV_ID}
curl http://localhost:3001/api/chatwoot/conversations/{CONV_ID}/messages

# Esperado: {"success":true,"messages":[...],"count":...}
# Si falla: GET endpoint no funciona
```

---

## 📞 LOGS A REVISAR

### Cuando algo no funciona, revisar en este orden:

**1. Logs del servidor**
```bash
tail -50 /tmp/server.log
```

**2. Logs de Cloudflare**
```bash
tail -50 /tmp/cloudflared.log
```

**3. DevTools Browser Console**
```
F12 → Console → Ver errores
```

**4. DevTools Network**
```
F12 → Network → Ver requests/responses
```

**5. localStorage**
```javascript
console.log(JSON.parse(localStorage.getItem('chat')))
console.log(JSON.parse(localStorage.getItem('gate')))
```

---

## ✅ CHECKLIST PARA DEBUG

- [ ] ¿Está Node.js corriendo? `node --version`
- [ ] ¿Está npm instalado? `npm --version`
- [ ] ¿Está Express arrancado? `curl http://localhost:3001/api/health`
- [ ] ¿Está Cloudflare corriendo? Ver en PS o logs
- [ ] ¿Es accesible desde navegador? `https://inicio.scaie.com.mx`
- [ ] ¿Está Chatwoot disponible? `curl https://chatwoot.scaie.com.mx`
- [ ] ¿Es válido el token? Probar en API
- [ ] ¿Está .env en backend/? `ls backend/.env`
- [ ] ¿Está dist/ compilado? `ls dist/index.html`
- [ ] ¿Hay errores en console? DevTools
- [ ] ¿Se ven las IDs en localStorage? DevTools Storage

---

**Última actualización**: 10 de Noviembre de 2025  
**Versión**: 1.0.0

Si encuentras un problema no listado, agregarlo aquí con su solución.
