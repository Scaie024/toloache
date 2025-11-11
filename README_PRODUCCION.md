# scAIe - Landing Page + Chat
Consultoría Open-Source + IA

## 🚀 RÁPIDO START

### Requerimientos
- Node.js 18+
- cloudflared CLI
- Acceso a Chatwoot en https://chatwoot.scaie.com.mx

### Instalación

```bash
# 1. Instalar dependencias
npm install

# 2. Compilar frontend
npm run build

# 3. Levantar servidor Express (terminal 1)
npm start

# 4. Levantar Cloudflare tunnel (terminal 2)
cloudflared tunnel run --token [YOUR_TOKEN]

# ✅ Acceder en: https://inicio.scaie.com.mx
```

---

## 📁 Estructura del Proyecto

```
gordofobico/
├── src/
│   ├── components/         # React components
│   │   ├── ChatContainer.jsx
│   │   ├── Header.jsx
│   │   ├── Footer.jsx
│   │   ├── Icons.jsx       # SVG icons
│   │   ├── GateModal.jsx
│   │   └── LegalesModal.jsx
│   ├── pages/
│   │   └── Home.jsx        # Main page
│   ├── hooks/
│   │   ├── useGateState.js
│   │   └── useChatState.js
│   ├── services/
│   │   └── chatwootAPI.js  # API client
│   ├── styles/
│   │   ├── globals.css
│   │   ├── ChatContainer.css
│   │   └── ...
│   └── utils/
│       ├── constants.js
│       └── helpers.js
├── backend/
│   └── server-simple.js    # Express server
├── dist/                    # Compilado (generado)
├── package.json
├── vite.config.js
└── README.md
```

---

## 🎯 Endpoints API

### Health Check
```
GET /api/health
→ Verificar que servidor está vivo
```

### Crear Contacto
```
POST /api/chatwoot/contacts
{
  "name": "John Doe",
  "email": "john@example.com"
}
→ Returns: { success: true, contactId: 123 }
```

### Crear Conversación
```
POST /api/chatwoot/conversations
{
  "contact_id": 123
}
→ Returns: { success: true, conversationId: 456 }
```

### Enviar Mensaje
```
POST /api/chatwoot/messages
{
  "conversation_id": 456,
  "content": "Hola, ¿cómo estás?"
}
→ Returns: { success: true, messageId: 789 }
```

---

## 🎨 Paleta de Colores

Únicamente 2 colores:
- **Beige**: `#e4e2dd`
- **Negro**: `#000000`

## 📝 Tipografía

- **Archivo** (peso 400, 900)
- Descargada en `/fonts/`

## 🖼️ Icons

Todos SVG, sin emojis:
- SendIcon (flecha)
- ChatBubbleIcon (burbuja)
- LoadingDotsIcon (puntos animados)
- CheckMarkIcon (checkmark)
- ArrowDownIcon (flecha abajo)

---

## 🧪 Testing

Ver: `GUIA_PRODUCCION.md`

---

## 📊 Variables de Entorno

En `backend/.env`:
```
CHATWOOT_URL=https://chatwoot.scaie.com.mx
CHATWOOT_TOKEN=eLDcdQegUGSQnHDX3cbBKGEp
ACCOUNT_ID=1
INBOX_ID=1
PORT=3001
```

---

## ✅ Status

- ✅ Frontend compilado (180KB JS)
- ✅ Backend simplificado (timeouts 5s)
- ✅ Cloudflare tunnel activo
- ✅ Chatwoot integrado
- ✅ Responsive (mobile, tablet, desktop)
- ✅ HTTPS en producción

---

## 📞 URLs

- **Frontend**: https://inicio.scaie.com.mx
- **Chatwoot**: https://chatwoot.scaie.com.mx
- **Backend API**: https://inicio.scaie.com.mx/api
- **Local Dev**: http://localhost:3001

---

Generated: 2025-11-10
Version: 1.0.0-prod
