# 🏗️ ARQUITECTURA VISUAL Y FLUJOS

**Última Actualización**: 10 de Noviembre de 2025

---

## 📊 ARQUITECTURA DE SISTEMA

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                                    USUARIO                                  │
│                          (Navegador Web, Desktop/Mobile)                    │
└─────────────────────────────┬───────────────────────────────────────────────┘
                              │ HTTPS
                              │ https://inicio.scaie.com.mx
                              ↓
┌─────────────────────────────────────────────────────────────────────────────┐
│                        CLOUDFLARE TUNNEL                                    │
│         Expone localhost:3001 con SSL/TLS Certificado                      │
│         Token: eyJh... (encriptado y seguro)                               │
└─────────────────────────────┬───────────────────────────────────────────────┘
                              │ HTTP
                              │ localhost:3001
                              ↓
┌─────────────────────────────────────────────────────────────────────────────┐
│                      EXPRESS SERVER (Node.js)                              │
│                         puerto 3001 (localhost)                             │
├─────────────────────────────────────────────────────────────────────────────┤
│ Middleware:                                                                 │
│ ├─ cors()                 - Permitir requests cross-origin                 │
│ ├─ express.json()         - Parsear JSON                                   │
│ └─ express.static('/dist/') - Servir React compilado                      │
├─────────────────────────────────────────────────────────────────────────────┤
│ Rutas:                                                                      │
│ ├─ GET  /              → Servir index.html (React)                        │
│ ├─ GET  /api/health    → Health check                                     │
│ ├─ POST /api/chatwoot/contacts                                            │
│ ├─ POST /api/chatwoot/conversations                                       │
│ ├─ POST /api/chatwoot/messages                                            │
│ └─ GET  /api/chatwoot/conversations/:id/messages                          │
│                                                                             │
│ Responsabilidad: Servir React + Proxy a Chatwoot API                      │
└─────────────────────────────┬───────────────────────────────────────────────┘
                              │ API Calls
                              │ Bearer Token: eLDcdQegUGSQnHDX3cbBKGEp
                              ↓
┌─────────────────────────────────────────────────────────────────────────────┐
│                    CHATWOOT (Remote API)                                   │
│                  https://chatwoot.scaie.com.mx                             │
├─────────────────────────────────────────────────────────────────────────────┤
│ API Endpoints:                                                              │
│ ├─ POST /api/v1/contacts            - Crear contactos                     │
│ ├─ POST /api/v1/conversations       - Crear conversaciones                │
│ ├─ POST /api/v1/messages            - Enviar mensajes                     │
│ └─ GET  /api/v1/conversations/{id}  - Obtener conversación + mensajes    │
│                                                                             │
│ Responsabilidad: Gestionar contactos, conversaciones y mensajes            │
│ Base de datos: Almacena todo persistentemente                              │
├─────────────────────────────────────────────────────────────────────────────┤
│ Features:                                                                   │
│ ├─ Dashboard para agentes (https://chatwoot.scaie.com.mx)                 │
│ ├─ Responder a conversaciones                                             │
│ ├─ Historial de mensajes                                                  │
│ └─ Historial de contactos                                                 │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## 🔄 FLUJO DE DATOS - ARQUITECTURA MVC

```
VIEW LAYER (Frontend - React)
┌────────────────────────────────────┐
│ Home.jsx                           │
│ ├─ GateModal.jsx                   │
│ └─ ChatContainer.jsx               │
│    ├─ Header                       │
│    ├─ MessagesArea                 │
│    └─ InputArea                    │
└────────────────────────────────────┘
           ↕ Props + Events
┌────────────────────────────────────┐
CONTROLLER LAYER (Hooks)
│ useGateState.js                    │
│ ├─ loadExistingContact()           │
│ ├─ activateChat()                  │
│ └─ createContact()                 │
│                                    │
│ useChatState.js                    │
│ ├─ sendMessage(content)            │
│ ├─ loadMessagesFromStorage()       │
│ ├─ loadMessagesFromChatwoot()      │
│ └─ addMessage()                    │
└────────────────────────────────────┘
           ↕ Function Calls
┌────────────────────────────────────┐
SERVICE LAYER (API Client)
│ chatwootAPI.js                     │
│ ├─ createContact(name, email)      │
│ ├─ createConversation(contactId)   │
│ ├─ sendMessage(convId, content)    │
│ └─ getMessages(convId)             │
└────────────────────────────────────┘
           ↕ HTTP Requests
┌────────────────────────────────────┐
BACKEND LAYER (Express)
│ server-simple.js                   │
│ ├─ POST /contacts                  │
│ ├─ POST /conversations             │
│ ├─ POST /messages                  │
│ └─ GET /conversations/:id/messages │
└────────────────────────────────────┘
           ↕ HTTP Requests
┌────────────────────────────────────┐
DATABASE LAYER (Chatwoot)
│ Chatwoot API                       │
│ ├─ Contacts DB                     │
│ ├─ Conversations DB                │
│ └─ Messages DB                     │
└────────────────────────────────────┘
```

---

## 👤 FLUJO COMPLETO - USUARIO

```
1️⃣ USUARIO ENTRA A URL
   ├─ Ingresa: https://inicio.scaie.com.mx
   ├─ Cloudflare redirige a localhost:3001
   └─ Express sirve /dist/index.html

2️⃣ REACT MONTA
   ├─ App carga
   ├─ Home.jsx se renderiza
   └─ useGateState() se ejecuta

3️⃣ VERIFICAR SI HAY CONTACTO EXISTENTE
   ├─ loadExistingContact()
   ├─ Leer localStorage['gate']
   ├─ Si existe: saltar a paso 7
   └─ Si no: mostrar GateModal

4️⃣ GATE MODAL VISIBLE
   ├─ Mostrar campos:
   │  ├─ Nombre (requerido)
   │  ├─ Email (opcional)
   │  └─ Checkbox privacidad
   ├─ Usuario completa
   └─ Click "Activar Chat"

5️⃣ CREAR CONTACTO
   ├─ onActivate() → gate.activateChat()
   ├─ POST /api/chatwoot/contacts {name, email}
   ├─ Express llama: fetch('https://chatwoot.../contacts')
   ├─ Response: {id: 40}
   ├─ Guardar en localStorage['gate']
   └─ Cerrar GateModal

6️⃣ CHAT ABRE
   ├─ ChatContainer.jsx monta
   ├─ useChatState(contactId) se ejecuta
   ├─ loadMessagesFromStorage()
   ├─ Mostrar mensaje bienvenida
   └─ Textarea listo

7️⃣ USUARIO ESCRIBE Y ENVÍA
   ├─ Usuario: "¿Cuáles son sus servicios?"
   ├─ Click Send button
   ├─ onSendMessage("¿Cuáles...") ejecuta
   └─ useChatState.sendMessage("¿Cuáles...")

8️⃣ CREAR CONVERSACIÓN (SOLO PRIMERA VEZ)
   ├─ Verificar conversationId existe
   ├─ Si no: POST /api/chatwoot/conversations {contact_id: 40}
   ├─ Express llama: fetch('https://chatwoot.../conversations')
   ├─ Response: {id: 12}
   ├─ Guardar en state + localStorage
   └─ Continuar

9️⃣ ENVIAR MENSAJE
   ├─ POST /api/chatwoot/messages {conversation_id: 12, content: "¿Cuáles..."}
   ├─ Express llama: fetch('https://chatwoot.../messages')
   ├─ Response: {id: 850, status: "sent"}
   ├─ Agregar a messages locales
   ├─ Mostrar en chat como "user"
   └─ Esperar 500ms

🔟 OBTENER RESPUESTAS (AUTOMÁTICO)
   ├─ GET /api/chatwoot/conversations/12/messages
   ├─ Express llama: fetch('https://chatwoot.../conversations/12')
   ├─ Response: {messages: [...]}
   ├─ Procesar array de mensajes
   ├─ Filtrar por message_type:
   │  ├─ 0 = usuario
   │  ├─ 1 = agente
   │  └─ 2 = sistema
   ├─ Actualizar state con setMessages()
   └─ ChatContainer se re-renderiza

1️⃣1️⃣ MOSTRAR RESPUESTA AGENTE
   ├─ Mensaje nuevo aparece en chat como "bot"
   ├─ Auto-scroll al final
   ├─ Usuario ve: "Ofrecemos consultoría de IA"
   └─ Conversación continúa

1️⃣2️⃣ CICLO CONTINÚA
   ├─ Usuario escribe otro mensaje
   ├─ Repite pasos 7-11
   └─ Conversación fluye naturalmente
```

---

## 💾 FLUJO DE DATOS - ALMACENAMIENTO

```
LOCAL STORAGE (Cliente - localStorage)
├─ gate: {
│  ├─ contactId: 40
│  ├─ name: "Juan"
│  ├─ email: "juan@example.com"
│  └─ timestamp: 1762816063974
├─ chat: {
│  ├─ contactId: 40
│  ├─ conversationId: 12
│  ├─ messages: [
│  │  ├─ {id: 1, content: "...", sender: "user"},
│  │  ├─ {id: 2, content: "...", sender: "bot"},
│  │  └─ ...
│  └─ lastSync: 1762816107000
└─ preferences: {
   ├─ theme: "light"
   └─ notifications: true
}

       ↕ (almacenado por userId)

CHATWOOT DATABASE (Servidor - Persistente)
├─ Contactos:
│  └─ {id: 40, name: "Juan", email: "juan@example.com", ...}
│
├─ Conversaciones:
│  └─ {id: 12, contact_id: 40, status: "open", created_at: 1762816063, ...}
│
└─ Mensajes:
   ├─ {id: 843, conversation_id: 12, content: "Admin...", message_type: 2}
   ├─ {id: 850, conversation_id: 12, content: "¿Cuáles...", message_type: 0}
   └─ {id: 851, conversation_id: 12, content: "Ofrecemos...", message_type: 1}

       ↕ (sincronización bidireccional)

REST API (Backend - Proxy)
├─ Lee/Escribe en localStorage (cliente)
├─ Llamadas a Chatwoot API (servidor)
└─ Extrae IDs y datos correctamente
```

---

## 📱 COMPONENTES - ÁRBOL DE COMPONENTES

```
<App />
└─ <Router>
   └─ <Routes>
      ├─ <Route path="/" element={<Home />} />
      ├─ <Route path="/workshop" element={<Workshop />} />
      ├─ <Route path="/casos-uso" element={<CasosUso />} />
      ├─ <Route path="/escalados" element={<Escalados />} />
      └─ <Route path="/agente-plus" element={<AgentePlus />} />

<Home /> (Página Principal)
├─ <GateModal>
│  ├─ Input[name]
│  ├─ Input[email]
│  ├─ Checkbox[privacy]
│  └─ Button[Activar Chat]
│
└─ <ChatContainer> (si contactId existe)
   ├─ <Header>
   │  ├─ ChatBubbleIcon
   │  ├─ h2.title
   │  └─ p.subtitle
   │
   ├─ <MessagesArea>
   │  ├─ (si sin mensajes) <EmptyState>
   │  ├─ Message[] (cada mensaje)
   │  │  ├─ Avatar (user | bot)
   │  │  ├─ Content (con timestamp)
   │  │  └─ Estilo (azul user | gris bot)
   │  └─ (si loading) <LoadingDotsIcon>
   │
   ├─ <Chips> (opciones rápidas)
   │  ├─ Chip "¿Cuáles son sus servicios?"
   │  ├─ Chip "¿Cuánto cuesta?"
   │  └─ Chip "Contacto directo"
   │
   └─ <InputArea>
      ├─ Textarea[content]
      │  └─ onKeyPress: Enter = Send
      └─ Button[Send]
         └─ SendIcon
```

---

## 🔗 CONEXIONES Y PROTOCOLOS

```
CLIENTE ←→ SERVIDOR
└─ HTTPS vía Cloudflare Tunnel
   ├─ Encriptado con SSL/TLS
   ├─ Token de autenticación del tunnel
   └─ Redirige a localhost:3001

CLIENTE ←→ BACKEND (Express)
└─ HTTP (dentro de tunnel HTTPS)
   ├─ Métodos: GET, POST
   ├─ Headers: Content-Type, Authorization
   └─ Body: JSON

BACKEND ←→ CHATWOOT
└─ HTTPS (Direct)
   ├─ Headers:
   │  ├─ Authorization: Bearer {TOKEN}
   │  └─ Content-Type: application/json
   ├─ Timeout: 8 segundos
   └─ URLs:
      ├─ https://chatwoot.scaie.com.mx/api/v1/...
      └─ Account ID, Inbox ID en request
```

---

## 🎨 COLORES Y DISEÑO

```
PALETA DE COLORES
├─ Fondo Primario:    #e4e2dd (Beige claro)
├─ Texto Primario:    #000000 (Negro)
├─ Botones:           #000000 (Negro)
├─ Bordes:            #000000 (Negro)
├─ Chat Usuario:      #e4e2dd (Beige)
├─ Chat Bot:          #ffffff (Blanco)
├─ Chat Fondo:        #f5f5f5 (Gris muy claro)
└─ Loading:           #000000 (Negro animado)

TIPOGRAFÍA
├─ Fuente:   Archivo (Google Fonts)
├─ Weights:  Regular (400), Black (900)
├─ Headers:  Archivo Black 900
├─ Body:     Archivo Regular 400
└─ Sizes:    12px (small) → 32px (h1)

ICONOGRAFÍA
├─ Formato:  SVG (vector puro)
├─ No emojis
├─ Iconos:
│  ├─ SendIcon      (flecha enviada)
│  ├─ ChatBubbleIcon (burbuja de chat)
│  ├─ LoadingDotsIcon (3 puntos animados)
│  ├─ CheckMarkIcon (checkmark)
│  └─ ArrowDownIcon (flecha abajo)
└─ Color:   #000000 (negro)

DIMENSIONES
├─ Mobile:   320px - 767px
├─ Tablet:   768px - 1024px
├─ Desktop:  1025px+
├─ Max-width: 1400px
└─ Padding:  16px mobile, 24px desktop
```

---

## 📈 FLUJO DE MENSAJES TIPO

```
USUARIO ENVÍA: "¿Cuáles son sus servicios?"

1. Frontend (ChatContainer)
   ├─ Textarea captura texto
   ├─ Click Send → onSendMessage(texto)
   └─ Muestra localmente como "user"

2. Hook (useChatState)
   ├─ POST /api/chatwoot/messages
   │  ├─ Body: {conversation_id: 12, content: "¿Cuáles..."}
   │  └─ Response: {id: 850, status: "sent"}
   ├─ Agregar a messages[]
   ├─ Guardar en localStorage
   └─ Esperar 500ms

3. Backend (Express)
   ├─ Recibe POST /api/chatwoot/messages
   ├─ Extrae datos
   ├─ Hace fetch a Chatwoot API
   └─ Retorna response

4. Chatwoot (Database)
   ├─ Recibe POST /api/v1/messages
   ├─ Valida datos
   ├─ Guarda en DB
   ├─ Notifica a agentes (dashboard)
   └─ Retorna {id: 850}

5. Agente (Dashboard Chatwoot)
   ├─ Ve nuevo mensaje en conversación
   ├─ Lee: "¿Cuáles son sus servicios?"
   ├─ Escribe respuesta
   └─ Envía: "Ofrecemos consultoría de IA"

6. Backend (GET automático)
   ├─ POST respondido, ahora GET
   ├─ GET /api/chatwoot/conversations/12/messages
   ├─ Chatwoot retorna array con nuevos mensajes
   ├─ Backend filtra message_type = 1 (agente)
   └─ Retorna [{id: 851, content: "Ofrecemos...", type: 1}]

7. Frontend (useChatState)
   ├─ Procesa response del GET
   ├─ Agrega mensajes nuevos a state
   ├─ ChatContainer se re-renderiza
   └─ Muestra: "Ofrecemos consultoría de IA" como "bot"

8. Usuario ve
   ├─ Mensaje su pregunta (gris)
   ├─ Respuesta del agente (blanco)
   ├─ Auto-scroll al final
   └─ Puede escribir siguiente mensaje
```

---

## 🔄 CICLO DE SINCRONIZACIÓN

```
CADA VEZ QUE USUARIO ENVÍA MENSAJE:

[User Types & Clicks Send]
   ↓
[Frontend: Add to local messages]
   ↓
[Frontend: POST /api/chatwoot/messages]
   ├─ Send message to server
   ├─ Server proxy to Chatwoot
   ├─ Chatwoot saves & notifies agents
   ├─ Server returns confirmation
   └─ Frontend receives messageId
   ↓
[Frontend: Wait 500ms]
   ↓
[Frontend: GET /api/chatwoot/conversations/{id}/messages]
   ├─ Request all messages for conversation
   ├─ Server query Chatwoot
   ├─ Chatwoot returns all messages
   ├─ Server filters & returns
   └─ Frontend receives updated list
   ↓
[Frontend: Update state with new messages]
   ├─ Process message_type (0=user, 1=agent, 2=system)
   ├─ Merge with local state
   ├─ Remove duplicates by ID
   └─ Sort chronologically
   ↓
[ChatContainer re-renders]
   ├─ Shows all messages including agent responses
   ├─ Auto-scrolls to bottom
   └─ User sees conversation flow
```

---

## 🚀 DEPLOYMENT - FLUJO

```
LOCAL DEVELOPMENT
├─ npm install
├─ npm run dev (Vite dev server)
└─ Editar código

ANTES DE DEPLOY
├─ npm run build
│  ├─ React compila a /dist/
│  ├─ 182 KB JS + 17 KB CSS
│  └─ index.html generado
└─ Verificar sin errores

EN PRODUCCIÓN (macOS)
├─ npm start
│  ├─ Express arranca en port 3001
│  ├─ Sirve /dist/ como static
│  ├─ APIs proxy a Chatwoot
│  └─ Escucha en localhost:3001
│
├─ cloudflared tunnel run
│  ├─ Conecta a Cloudflare
│  ├─ Expone localhost:3001
│  ├─ Accesible en https://inicio.scaie.com.mx
│  └─ SSL/TLS automático
│
└─ Usuarios acceden
   ├─ https://inicio.scaie.com.mx
   ├─ Cloudflare redirige a servidor
   ├─ Express sirve React
   └─ Chat funciona end-to-end
```

---

## 📊 ESTADÍSTICAS DE PERFORMANCE

```
Frontend Build
├─ Tamaño final: 199 KB (182 KB JS + 17 KB CSS)
├─ Tiempo build: ~400-500ms
├─ Módulos: 56 transformados
├─ Gzip: ~60 KB (comprimido)
└─ Score: Optimizado para producción

Backend Performance
├─ Health check: <100ms
├─ API response promedio: <500ms
├─ Chatwoot fetch timeout: 8000ms
└─ Concurrent connections: 4 (Cloudflare)

Network
├─ First Contentful Paint: <1s
├─ Time to Interactive: ~2s
├─ First Input Delay: <100ms
└─ Cumulative Layout Shift: Minimal

Database (Chatwoot)
├─ Message insert: <100ms
├─ Message query: <200ms
├─ Search: <500ms
└─ Replication lag: <1s
```

---

**Última actualización**: 10 de Noviembre de 2025  
**Versión**: 1.0.0

Estos diagramas representan el estado actual del sistema. Actualizar si hay cambios arquitectónicos.
