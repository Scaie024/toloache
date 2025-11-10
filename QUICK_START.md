# 🚀 GUÍA DE INSTALACIÓN Y DEPLOY RÁPIDO

## 1️⃣ Primer Inicio (One-time Setup)

```bash
# Clonar/navegar al proyecto
cd /Users/arturopinzon/Desktop/gordofobico

# Instalar dependencias
npm install

# Crear archivo .env con credenciales
cp .env.example .env

# Abrir .env y verificar que tiene:
# VITE_CHATWOOT_URL=https://chatwoot.scaie.com.mx
# VITE_CHATWOOT_API_TOKEN=eLDcdQegUGSQnHDX3cbBKGEp
# VITE_CHATWOOT_ACCOUNT_ID=1
# VITE_WEBHOOK_URL=https://inicio.scaie.com.mx/chatwoot/webhook
```

---

## 2️⃣ Ejecutar en Local (Cada Vez)

### Terminal 1: Vite Dev Server
```bash
cd /Users/arturopinzon/Desktop/gordofobico
npm run dev

# Output esperado:
# ➜ Local:   http://localhost:3000/
# ➜ Network: http://192.168.100.8:3000/
```

### Terminal 2: Cloudflare Tunnel (Simultáneo)
```bash
cloudflared tunnel run --token eyJhIjoiYTFmNmQxMTdiMDJjZmU0YmU3Zjg0M2FiZTI0MDc1NmUiLCJ0IjoiOWNjMDg0ZDgtNjY2ZS00ZDY3LTk4OTEtYzJjYmY4OTcxNWI2IiwicyI6IlpqUmtZak0wT0RZdFlqQmlNaTAwWWpFekxUZ3lOVFV0TWpsbE1EaGxOR1UxWkdZNSJ9

# Output esperado:
# Updated to new configuration config=... service: http://localhost:3000
# Registered tunnel connection connIndex=0
```

### Terminal 3: Abrir en Browser
```bash
# Opción 1: Local
open http://localhost:3000

# Opción 2: Producción (via Cloudflare)
open https://inicio.scaie.com.mx

# Opción 3: Network (desde otro dispositivo)
open http://192.168.100.8:3000
```

---

## 3️⃣ Workflow de Desarrollo

### Editar Código
```bash
# Los archivos se actualizan en tiempo real
# Vite hot-reload automático

# Cambios útiles para testear:
1. Editar src/utils/constants.js → Cambiar textos
2. Editar src/styles/globals.css → Cambiar colores
3. Editar src/components/Header.jsx → Cambiar diseño
4. Editar src/services/chatbotResponses.js → Cambiar respuestas
```

### Commits
```bash
# Cuando termines cambios
git add -A
git commit -m "feat: descripción de cambios"

# Ver historial
git log --oneline

# Deshacer último commit (si es necesario)
git reset --soft HEAD~1
```

---

## 4️⃣ Build para Producción

```bash
# Generar carpeta dist/ optimizada
npm run build

# Output esperado:
# ✓ 45 modules transformed
# dist/index.html           5.30 kB
# dist/assets/index.xxx.js  120.45 kB
```

### Deploy (Opciones)

#### Opción A: Vercel
```bash
npm i -g vercel
vercel
# Seguir prompts → Deploy automático
```

#### Opción B: Netlify
```bash
npm i -g netlify-cli
netlify deploy --prod --dir=dist
```

#### Opción C: Railway / Render
```bash
# Conectar repositorio GitHub
# Railway/Render auto-detectan Vite
# Deploy automático en cada push
```

---

## 5️⃣ Testing Rápido

### Checklist Mínimo
- [ ] Página carga sin errores
- [ ] Gate modal aparece
- [ ] Puedo ingresar nombre + privacidad
- [ ] Chat se activa
- [ ] Puedo enviar mensaje
- [ ] Mensaje aparece en Chatwoot
- [ ] Chips funcionan
- [ ] Header responsive en mobile
- [ ] Legales modal funciona

### Test via Curl (API)

```bash
# Crear contacto
curl -X POST https://chatwoot.scaie.com.mx/api/v1/accounts/1/contacts \
  -H "api_access_token: eLDcdQegUGSQnHDX3cbBKGEp" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "custom_attributes": {"acceptedPrivacy": true}
  }'

# Resultado esperado:
# {
#   "contact": {
#     "id": 123,
#     "name": "Test User",
#     "email": "test@example.com",
#     ...
#   }
# }
```

---

## 6️⃣ Troubleshooting

### Problema: Puerto 3000 en uso
```bash
lsof -i :3000
kill -9 <PID>
npm run dev
```

### Problema: Chatwoot API retorna 401
```bash
# Verificar token en .env
cat .env | grep TOKEN

# Ir a https://chatwoot.scaie.com.mx
# Settings → API → Copiar nuevo token
# Actualizar .env
```

### Problema: Cloudflare falla
```bash
# Reinstalar cloudflared
brew install cloudflare/cloudflare/cloudflared

# Verificar token
cloudflared tunnel list

# Reintentar
cloudflared tunnel run --token [token]
```

### Problema: Hot-reload no funciona
```bash
# Revisar que Vite está corriendo (Terminal 1)
# Esperar 2-3 segundos
# Refrescar browser manualmente (F5)
```

---

## 7️⃣ Estructura Importante

```
gordofobico/
├── .env ← Credenciales (NO PUSHEAR a git)
├── .gitignore ← Archivos ignorados
├── package.json ← Dependencias
├── vite.config.js ← Configuración Vite
├── index.html ← HTML entry point
├── src/
│   ├── App.jsx ← Router
│   ├── index.jsx ← Entry point
│   ├── components/ ← Componentes reutilizables
│   ├── pages/ ← Páginas (Home, Escalados, etc)
│   ├── services/ ← API + lógica
│   ├── hooks/ ← Custom hooks
│   ├── styles/ ← CSS
│   └── utils/ ← Helpers
├── README.md ← Documentación
├── TESTING_GUIDE.md ← Cómo testear
├── IMPLEMENTATION_STATUS.md ← Qué se hizo
└── RESUMEN_EJECUTIVO.md ← Resumen
```

---

## 8️⃣ Comandos Útiles

```bash
# Desarrollo
npm run dev          # Inicia servidor Vite

# Build
npm run build        # Genera dist/

# Limpieza
rm -rf node_modules/ && npm install  # Clean reinstall

# Git
git status           # Ver cambios
git add -A           # Agregar todos
git commit -m "msg"  # Commit
git push             # Push a GitHub
git log --oneline    # Ver historial

# Utilidades
npm audit            # Verificar vulnerabilidades
npm outdated         # Ver packages desactualizados
npm update           # Actualizar packages
```

---

## 9️⃣ Variables de Entorno

### Requeridas (en .env)
```env
VITE_CHATWOOT_URL=https://chatwoot.scaie.com.mx
VITE_CHATWOOT_API_TOKEN=eLDcdQegUGSQnHDX3cbBKGEp
VITE_CHATWOOT_ACCOUNT_ID=1
VITE_WEBHOOK_URL=https://inicio.scaie.com.mx/chatwoot/webhook
```

### Cómo Acceder en Código
```javascript
// En cualquier archivo JavaScript
console.log(import.meta.env.VITE_CHATWOOT_URL)
// Output: https://chatwoot.scaie.com.mx
```

---

## 🔟 Próximas Fases

### Ya Implementado ✅
- Frontend completo (React + Vite)
- Integración Chatwoot (contactos + mensajes)
- Design responsive
- Gate modal + privacidad
- Chat con localStorage
- Chips interactivos

### Por Implementar 🔄
1. **Backend webhook** para respuestas en tiempo real
2. **IA real** (OpenAI/LLama) vs respuestas templated
3. **Páginas detalladas** (Escalados, Agente+, Workshop)
4. **Dashboard admin** para ver conversaciones
5. **Analytics** (Google Analytics, Mixpanel)

---

## 📞 Contacto Rápido

| Recurso | Link |
|---------|------|
| Código | `/Users/arturopinzon/Desktop/gordofobico` |
| Dev Local | http://localhost:3000 |
| Producción | https://inicio.scaie.com.mx |
| Chatwoot | https://chatwoot.scaie.com.mx |
| Git | `git log --oneline` |

---

## ✨ Checklist Pre-Deploy

- [ ] npm install (dependencias OK)
- [ ] npm run dev (sin errores)
- [ ] CloudFlare tunnel activo
- [ ] https://inicio.scaie.com.mx accesible
- [ ] Gate modal funciona
- [ ] Chat funciona
- [ ] Chatwoot recibe mensajes
- [ ] No hay errores en console (F12)
- [ ] Respuesta time < 1s
- [ ] Mobile responsive OK
- [ ] npm run build (dist/ OK)

---

**¡Listo para producción!** 🚀

Si tienes dudas, ver:
- README.md → Setup general
- TESTING_GUIDE.md → Testing detallado
- IMPLEMENTATION_STATUS.md → Qué está implementado
- RESUMEN_EJECUTIVO.md → Overview
