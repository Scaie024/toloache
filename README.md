# scAIe - Landing Page + Chat IA

Plataforma minimalista de consultoría con chat IA integrado a Chatwoot. Soluciones open-source para optimización de procesos en PyMEs.

## 🚀 Inicio Rápido

### Requisitos
- Node.js 18+
- npm o yarn

### Setup Local

```bash
# Clonar
git clone https://github.com/Scaie024/toloache.git
cd toloache

# Instalar dependencias
npm install

# Backend (puerto 3003)
npm run start

# En otra terminal: Dev server (puerto 3004, proxy a 3003)
npm run dev

# Acceder
http://localhost:3003  # Producción
http://localhost:3004  # Desarrollo
```

## 📁 Estructura

```
toloache/
├── backend/
│   ├── server-simple.js      # Express server (puerto 3003)
│   └── .env.example          # Variables de entorno
├── src/
│   ├── pages/                # Páginas (Home, Escalados, etc)
│   ├── components/           # Componentes React
│   ├── hooks/                # Custom hooks (chat, gate)
│   ├── services/             # API clients (Chatwoot)
│   ├── styles/               # CSS
│   └── utils/                # Helpers, constants
├── public/                   # Assets estáticos
├── index.html                # Entry point
├── vite.config.js            # Configuración build
└── package.json
```

## 🔧 Configuración

### Backend (.env)
```env
PORT=3003
NODE_ENV=production

# Chatwoot
VITE_CHATWOOT_URL=https://chatwoot.scaie.com.mx
VITE_CHATWOOT_ACCOUNT_ID=1
VITE_CHATWOOT_API_TOKEN=your_token_here

# Webhook
VITE_WEBHOOK_URL=https://inicio.scaie.com.mx/chatwoot/webhook
```

## 🏗️ Arquitectura

### Frontend
- **React 18** + Vite
- Chat en tiempo real con polling
- Integración Chatwoot (HTTP)
- LocalStorage para persistencia

### Backend
- **Express** (Node.js)
- Proxy API a Chatwoot
- Serving frontend estático
- CORS + Helmet headers

### Base de Datos
- **Chatwoot** (externa)
- LocalStorage en cliente

## 💬 Chat

### Características
- Gate modal (recolecta contacto)
- Mensajes en tiempo real
- Respuestas templated
- Historial persistente
- Chips interactivos

### Flujo
1. Usuario ingresa nombre (Gate Modal)
2. Se crea contacto en Chatwoot
3. Usuario envía mensaje
4. Backend proxya a Chatwoot API
5. Polling cada 2s busca respuestas
6. UI actualiza automáticamente

## 🚀 Deploy

### Vercel (Frontend solo)
```bash
npm run build
# Subir /dist a Vercel
```

### Backend (Railway/Render)
- Subir código a repositorio
- Conectar Railway/Render
- Configurar variables de entorno
- Deploy automático

### Cloudflare Tunnel (Local)
```bash
cloudflared tunnel run --token YOUR_TOKEN
```

## 📊 Build

```bash
# Desarrollo
npm run dev

# Producción
npm run build

# Preview build
npm run preview
```

## 🧪 Testing

```bash
# Verificar health
curl http://localhost:3003/

# Ver frontend
curl http://localhost:3003/index.html
```

## 📝 API Endpoints

### Backend (`/api/`)

| Endpoint | Método | Descripción |
|----------|--------|-------------|
| `/contacts` | POST | Crear contacto |
| `/conversations/:id` | GET | Obtener conversación |
| `/conversations/:id/messages` | GET/POST | Mensajes |
| `/chatwoot/webhook` | POST | Webhook Chatwoot |

## 🎯 Próximos Pasos

- [ ] Integrar más canales (WhatsApp, Telegram)
- [ ] Dashboard admin
- [ ] Analytics
- [ ] Personalización de temas

## 📄 Licencia

MIT

## 👥 Contacto

- Email: hola@scaie.com.mx
- WhatsApp: +52 562 504 1732
- Website: https://scaie.com.mx
