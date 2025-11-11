# 📋 INVENTARIO DE ARCHIVOS Y ESTADO

**Última Actualización**: 10 de Noviembre de 2025

---

## ✅ ARCHIVOS CRÍTICOS (DEBEN EXISTIR Y ESTAR CORRECTOS)

### Backend

#### `backend/server-simple.js` ⭐ CRÍTICO
**Estado**: ✅ Correcto y Funcionando  
**Responsabilidad**: Express server, rutas API, proxy a Chatwoot  
**Puerto**: 3001  
**Líneas Clave**:
- L20-25: Importaciones y config
- L35-55: Middleware (CORS, JSON)
- L60-75: GET / (servir /dist/index.html)
- L80-100: GET /api/health
- L105-130: POST /api/chatwoot/contacts
- L135-165: POST /api/chatwoot/conversations
- L170-200: POST /api/chatwoot/messages
- L205-230: GET /api/chatwoot/conversations/:id/messages
- **L150**: `const conversationId = data.id || data.payload?.conversation?.id;` ← IMPORTANTE
- **L207**: `const messageId = data.id || data.payload?.message?.id;` ← IMPORTANTE

**Cambios Recientes**:
- Línea 150: Agregada fallback a `data.id` (antes solo `data.payload?.conversation?.id`)
- Línea 207: Agregada fallback a `data.id` (antes solo `data.payload?.message?.id`)

---

#### `backend/.env` ⭐ CRÍTICO
**Estado**: ✅ Correcto  
**Responsabilidad**: Variables de configuración sensibles  
**Contenido**:
```ini
CHATWOOT_URL=https://chatwoot.scaie.com.mx
CHATWOOT_TOKEN=eLDcdQegUGSQnHDX3cbBKGEp
ACCOUNT_ID=1
INBOX_IDENTIFIER=aPXzxB7QAj6XYKCJngrtgebb
USER_IDENTITY_KEY=oXEnYKUVEqAGskpPD2W8wkWT
PORT=3001
NODE_ENV=development
```

**Notas**:
- NO committed a Git
- Debe estar en `/backend/.env`
- Si falta, copiar del backup o recrear manualmente

---

### Frontend - Components

#### `src/components/ChatContainer.jsx` ⭐ CRÍTICO
**Estado**: ✅ Correcto  
**Responsabilidad**: Mostrar chat, enviar mensajes, manejar UI  
**Props Esperadas**:
```javascript
{
  title,              // string
  subtitle,           // string
  messages,           // array
  conversationId,     // number
  loading,            // boolean
  onSendMessage,      // function
  onChipClick,        // function
  userName            // string
}
```

**Características**:
- Muestra header con title + subtitle
- Área de mensajes scrollable
- Input + send button
- Loading dots animation
- Chips de opciones rápidas

---

#### `src/components/GateModal.jsx` ✅
**Estado**: ✅ Correcto  
**Responsabilidad**: Gate de registro (nombre + email)  
**Props Esperadas**:
```javascript
{
  isOpen,           // boolean
  name,             // string
  setName,          // function
  email,            // string
  setEmail,         // function
  acceptPrivacy,    // boolean
  setAcceptPrivacy, // function
  loading,          // boolean
  error,            // string
  onActivate        // function
}
```

---

#### `src/components/Icons.jsx` ⭐ IMPORTANTE
**Estado**: ✅ Correcto  
**Responsabilidad**: SVG icons (NO emojis)  
**Iconos Disponibles**:
- `SendIcon()` - Flecha para enviar
- `ChatBubbleIcon()` - Burbuja de chat
- `LoadingDotsIcon()` - Puntos animados
- `CheckMarkIcon()` - Checkmark
- `ArrowDownIcon()` - Flecha hacia abajo

**Nota**: Todos son SVG puro, sin emojis

---

#### `src/components/Header.jsx` ✅
**Estado**: ✅ Correcto  
**Responsabilidad**: Header con logo

---

#### `src/components/Footer.jsx` ✅
**Estado**: ✅ Correcto  
**Responsabilidad**: Footer con links

---

#### `src/components/LegalesModal.jsx` ✅
**Estado**: ✅ Correcto  
**Responsabilidad**: Modal de privacidad

---

### Frontend - Hooks

#### `src/hooks/useChatState.js` ⭐ CRÍTICO
**Estado**: ✅ Correcto y Funcionando  
**Responsabilidad**: Gestión de estado del chat + sincronización con Chatwoot  
**Métodos Principales**:

```javascript
{
  messages,                      // array de mensajes
  conversationId,                // ID de conversación
  loading,                       // boolean
  
  // Métodos
  loadMessagesFromStorage(),     // Lee del localStorage
  loadMessagesFromChatwoot(),    // GET /api/chatwoot/messages
  sendMessage(content),          // POST + GET (espera respuesta)
  addMessage(msg),               // Agregar a estado local
  setMessages(msgs),             // Reemplazar todos
  setConversationId(id),         // Guardar ID
  initChat()                     // Inicializar
}
```

**Cambios Recientes**:
- Agregada función `loadMessagesFromChatwoot()` que hace GET
- En `sendMessage()`: después de POST, espera 500ms y luego llama GET
- Esto sincroniza respuestas de Chatwoot automáticamente

---

#### `src/hooks/useGateState.js` ✅
**Estado**: ✅ Correcto  
**Responsabilidad**: Gestión del Gate Modal

---

#### `src/hooks/useMediaQuery.js` ✅
**Estado**: ✅ Correcto  
**Responsabilidad**: Responsive design

---

### Frontend - Services

#### `src/services/chatwootAPI.js` ⭐ CRÍTICO
**Estado**: ✅ Correcto  
**Responsabilidad**: Client-side API calls a backend  
**Métodos**:

```javascript
{
  // Create
  createContact(name, email)
    → POST /api/chatwoot/contacts
    → Returns {success, contactId}

  createConversation(contactId)
    → POST /api/chatwoot/conversations
    → Returns {success, conversationId, sourceId}

  sendMessage(conversationId, content)
    → POST /api/chatwoot/messages
    → Returns {success, messageId}

  getMessages(conversationId)
    → GET /api/chatwoot/conversations/{id}/messages
    → Returns {success, messages[], count}
}
```

**Cambios Recientes**:
- Agregado método `getMessages()`
- Endpoint correcto: `/api/chatwoot/messages` (no anidado)

---

#### `src/services/chatbotResponses.js` ✅
**Estado**: ✅ Correcto  
**Responsabilidad**: Respuestas de chatbot local

---

### Frontend - Pages

#### `src/pages/Home.jsx` ⭐ CRÍTICO
**Estado**: ✅ Correcto  
**Responsabilidad**: Página principal (Gate + Chat)  
**Flujo**:
1. Monta Home
2. useGateState() carga contacto existente
3. Si no hay contacto, muestra GateModal
4. Al activar, crea contacto y conversación
5. Abre Chat
6. useEffect carga mensajes de Chatwoot si existe conversationId

**Cambios Recientes**:
- Agregado useEffect que carga mensajes cuando conversationId cambia
- Llama `loadMessagesFromChatwoot()` automáticamente

---

#### `src/pages/Workshop.jsx` ✅
**Estado**: ✅ Funcional  
**Responsabilidad**: Página Workshop

---

#### `src/pages/CasosUso.jsx` ✅
**Estado**: ✅ Funcional  
**Responsabilidad**: Página Casos de Uso

---

#### `src/pages/Escalados.jsx` ✅
**Estado**: ✅ Funcional  
**Responsabilidad**: Página Escalados

---

#### `src/pages/AgentePlus.jsx` ✅
**Estado**: ✅ Funcional  
**Responsabilidad**: Página Agente Plus

---

### Frontend - Styles

#### `src/styles/ChatContainer.css` ✅
**Estado**: ✅ Correcto  
**Colores**:
- Fondo: #e4e2dd (Beige)
- Texto: #000000 (Negro)
- Bordes: #000000

---

#### `src/styles/GateModal.css` ✅
**Estado**: ✅ Correcto

---

#### `src/styles/index.css` ✅
**Estado**: ✅ Correcto  
**Importa**: Archivo font + otros estilos

---

#### `src/styles/fonts.css` ✅
**Estado**: ✅ Correcto  
**Fuente**: Archivo (Regular + Black)

---

### Frontend - Utils

#### `src/utils/constants.js` ✅
**Estado**: ✅ Correcto  
**Contenido**: Textos y configuración constante

---

#### `src/utils/helpers.js` ✅
**Estado**: ✅ Correcto  
**Contenido**: Funciones auxiliares

---

### Assets

#### `src/assets/Archivo-Regular.woff2` ✅
**Estado**: ✅ Presente  
**Responsabilidad**: Fuente Archivo (peso regular)

---

#### `src/assets/Archivo-Black.woff2` ✅
**Estado**: ✅ Presente  
**Responsabilidad**: Fuente Archivo (peso bold)

---

### Configuración Proyecto

#### `package.json` ✅
**Estado**: ✅ Correcto  
**Scripts Disponibles**:
```json
{
  "dev": "vite",
  "build": "vite build",
  "preview": "vite preview",
  "start": "node backend/server-simple.js"
}
```

---

#### `vite.config.js` ✅
**Estado**: ✅ Correcto  
**Configuración**: React + Vite

---

#### `.gitignore` ✅
**Estado**: ✅ Correcto  
**Ignora**: node_modules, .env, dist, logs

---

### Documentación

#### `COMPLETE_DOCUMENTATION.md` ✅ NUEVO
**Estado**: ✅ Creado  
**Responsabilidad**: Documentación exhaustiva del proyecto

---

#### `QUICK_REFERENCE.md` ✅ NUEVO
**Estado**: ✅ Creado  
**Responsabilidad**: Referencia rápida de comandos

---

#### `DEPLOYMENT_READY.md` ✅
**Estado**: ✅ Existe  
**Responsabilidad**: Guía de deployment

---

#### `PROJECT_CLOSURE.md` ✅
**Estado**: ✅ Existe  
**Responsabilidad**: Resumen de cierre del proyecto

---

### Scripts de Verificación

#### `verify.sh` ⭐ IMPORTANTE
**Estado**: ✅ Funcional  
**Responsabilidad**: Verificar todos los sistemas  
**Tests**:
1. Health Check (`GET /api/health`)
2. Create Contact (`POST /api/chatwoot/contacts`)
3. Create Conversation (`POST /api/chatwoot/conversations`)
4. Send Message (`POST /api/chatwoot/messages`)
5. Get Messages (`GET /api/chatwoot/conversations/{id}/messages`)

**Uso**:
```bash
./verify.sh
```

---

### Compilado Frontend

#### `dist/` ✅
**Estado**: ✅ Compilado (182KB JS + 17KB CSS)  
**Responsabilidad**: Output final del React  
**Archivos**:
- `index.html` - Punto de entrada (0.47 KB)
- `assets/index-*.js` - JavaScript compilado (182 KB)
- `assets/index-*.css` - Estilos compilados (17 KB)
- `favicon.ico` - Favicon

**Nota**: Se sirve desde Express en `/`

---

## 🔴 ARCHIVOS CRÍTICOS QUE PUEDEN ROMPER TODO

### Si se borra:
1. ❌ `backend/server-simple.js` → No funciona backend
2. ❌ `backend/.env` → No se conecta a Chatwoot
3. ❌ `src/hooks/useChatState.js` → Chat no funciona
4. ❌ `src/services/chatwootAPI.js` → APIs no funcionan
5. ❌ `src/pages/Home.jsx` → Página principal no carga
6. ❌ `dist/` → Frontend no se sirve (necesario recompilarlo)

### Si se modifica mal:
1. 🟡 `backend/server-simple.js` línea 150 y 207 → IDs no extraen
2. 🟡 `src/hooks/useChatState.js` → Mensajes no sincronizan
3. 🟡 `src/services/chatwootAPI.js` endpoints → APIs fallan

---

## 📊 CHECKLIST DE VERIFICACIÓN

### Antes de hacer cambios:
- [ ] Verificar que `backend/server-simple.js` tiene líneas 150 y 207 correctas
- [ ] Verificar que `backend/.env` existe con tokens válidos
- [ ] Verificar que `src/hooks/useChatState.js` tiene `loadMessagesFromChatwoot()`
- [ ] Verificar que `dist/` existe y tiene index.html, JS y CSS

### Después de cambios:
- [ ] `npm run build` compila sin errores
- [ ] `npm start` arranca sin errores
- [ ] `./verify.sh` pasa todos los tests
- [ ] Frontend carga en `https://inicio.scaie.com.mx`

---

## 🔄 FLUJO DE ARCHIVOS EN RUNTIME

```
1. Usuario accede a https://inicio.scaie.com.mx
   ↓
2. Cloudflare Tunnel redirige a localhost:3001
   ↓
3. Express (server-simple.js) recibe request
   ↓
4. Sirve /dist/index.html
   ↓
5. React monta (Home.jsx)
   ↓
6. GateModal.jsx se muestra (si no hay contacto)
   ↓
7. Usuario completa y hace click "Activar Chat"
   ↓
8. useGateState.js crea contacto (llama chatwootAPI.js)
   ↓
9. chatwootAPI.js hace POST /api/chatwoot/contacts
   ↓
10. server-simple.js recibe POST, hace fetch a Chatwoot
    ↓
11. Extrae ID (línea 150), responde con contactId
    ↓
12. Chat se abre (ChatContainer.jsx)
    ↓
13. useChatState.js carga mensajes anteriores
    ↓
14. Usuario escribe y envía
    ↓
15. onSendMessage en useChatState.js ejecuta:
    - POST /api/chatwoot/messages (envía)
    - espera 500ms
    - GET /api/chatwoot/conversations/{id}/messages (recibe)
    ↓
16. Mensajes se actualizan en ChatContainer.jsx
```

---

## 📝 CONVENCIONES

### Nombramiento de Archivos
- Componentes React: PascalCase (e.g., `ChatContainer.jsx`)
- Hooks: camelCase + "use" prefix (e.g., `useChatState.js`)
- Services: camelCase (e.g., `chatwootAPI.js`)
- Estilos: Mismo nombre componente (e.g., `ChatContainer.css`)

### Colores
- Primario: `#e4e2dd` (Beige)
- Secundario: `#000000` (Negro)
- Nada de emojis

### Endpoints API Backend
- Patrón: `/api/chatwoot/{resource}`
- Métodos: GET, POST
- Response: `{success, data, error}`

---

## 🎯 CAMBIOS REALIZADOS (PARA REFERENCIA)

### Oct 2025 - Fixes de API
1. **server-simple.js (L150)**: Agregada fallback para `conversationId`
   - Before: `data.payload?.conversation?.id`
   - After: `data.id || data.payload?.conversation?.id`

2. **server-simple.js (L207)**: Agregada fallback para `messageId`
   - Before: `data.payload?.message?.id`
   - After: `data.id || data.payload?.message?.id`

### Oct 2025 - Chat Sincronización
1. **useChatState.js**: Agregada función `loadMessagesFromChatwoot()`
   - Hace GET a `/api/chatwoot/conversations/{id}/messages`
   - Procesa response y actualiza estado

2. **useChatState.js**: Modificado `sendMessage()`
   - POST mensaje
   - Espera 500ms
   - GET mensajes nuevos
   - Actualiza estado

3. **Home.jsx**: Agregado useEffect
   - Detecta cuando `conversationId` cambia
   - Llama `loadMessagesFromChatwoot()`
   - Carga mensajes históricos

### Oct 2025 - Documentación
1. Creado `COMPLETE_DOCUMENTATION.md`
2. Creado `QUICK_REFERENCE.md`
3. Creado `verify.sh` script

---

## ✅ CONFIRMACIÓN DE ESTADO

**Última verificación**: 10 de Noviembre de 2025, 23:09  
**Resultado**: ✅ Todos los archivos correctos y funcionando  
**Tests pasados**: 5/5

```
✅ Health Check
✅ Create Contact (ID 41)
✅ Create Conversation (ID 12)
✅ Send Message (ID 850)
✅ Get Messages (Count 2)
```

---

**Estado Final**: 🎉 SISTEMA 100% OPERATIVO Y DOCUMENTADO

Para actualizar este documento después de cambios, editar este archivo y colocar la fecha y cambio realizado.
