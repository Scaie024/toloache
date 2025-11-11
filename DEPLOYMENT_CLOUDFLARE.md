# 🚀 GUÍA: Desplegar a Cloudflare Pages

## Requisitos Previos

✅ Tienes repositorio en GitHub  
✅ Tienes cuenta en Cloudflare  
✅ Backend está configurado para Chatwoot  
✅ Dominio `scaie.com.mx` está en Cloudflare  

---

## Opción 1: Si tu repo NO está en GitHub aún

### 1.1 Crear repositorio en GitHub

```bash
cd /Users/arturopinzon/Desktop/gordofobico

# Inicializar git si no existe
git init
git add .
git commit -m "Initial commit: Landing page con chat Chatwoot"

# Crear repo en GitHub (desde GitHub.com)
# Click en "+" → New repository
# Nombre: scaie-landing
# Público o Privado (recomendado Privado)

# Conectar repo local a GitHub
git remote add origin https://github.com/TU_USERNAME/scaie-landing.git
git branch -M main
git push -u origin main
```

---

## Opción 2: Si tu repo YA está en GitHub

### 2.1 Solo asegúrate de tener todo commiteado

```bash
cd /Users/arturopinzon/Desktop/gordofobico
git status
git add .
git commit -m "Production build: Ready for Cloudflare deployment"
git push
```

---

## Conectar a Cloudflare Pages

### 3.1 En Cloudflare Dashboard

1. Ve a: **https://dash.cloudflare.com/**
2. Selecciona tu dominio: **scaie.com.mx**
3. En la barra izquierda, ve a: **Workers & Pages**
4. Click en: **Pages**
5. Click en: **Connect to Git**

### 3.2 Autorizar GitHub

1. Click en **GitHub**
2. Se abrirá ventana de GitHub
3. Click en **Authorize Cloudflare**
4. Busca el repositorio: **scaie-landing**
5. Click en **Connect**

### 3.3 Configurar el Build

Cloudflare te pedirá:

**Project Name:** `scaie-landing`

**Framework preset:** Selecciona **Vite**

**Build command:** 
```
npm run build
```

**Build output directory:**
```
dist
```

**Environment variables:**
```
VITE_CHATWOOT_URL=https://chatwoot.scaie.com.mx
VITE_CHATWOOT_API_TOKEN=eLDcdQegUGSQnHDX3cbBKGEp
VITE_CHATWOOT_ACCOUNT_ID=1
VITE_WEBHOOK_URL=https://inicio.scaie.com.mx/chatwoot/webhook
```

Click en **Save and deploy**

Cloudflare empezará a compilar. Verás un URL temporal como `scaie-landing.pages.dev`

---

## Conectar dominio personalizado

### 4.1 Después del primer deployment

Una vez que Cloudflare termine de construir:

1. Ve a: **Workers & Pages → Pages → scaie-landing**
2. Click en la pestaña: **Custom domains**
3. Click en: **Add custom domain**
4. Ingresa: `inicio.scaie.com.mx`
5. Click en **Continue**
6. Cloudflare confirmará automáticamente si ya está en tu zona DNS

---

## Verificar DNS

### 5.1 En Cloudflare DNS Records

Ve a: **DNS → Records** y verifica:

```
Type    Name      Content              Proxy Status
CNAME   inicio    scaie-landing.pages.dev   Proxied
```

Si no está, créalo manualmente:
- **Type:** CNAME
- **Name:** inicio
- **Content:** scaie-landing.pages.dev
- **Proxy Status:** Proxied
- Click **Save**

---

## Problema: Backend no funciona en Cloudflare Pages

⚠️ **Importante:** Cloudflare Pages solo aloja el **frontend estático**.  
El backend Express que maneja Chatwoot necesita estar en otro lugar.

### Soluciones:

#### A. Usar Cloudflare Workers para el Backend (RECOMENDADO)

```bash
# 1. Instalar Wrangler
npm install -g wrangler

# 2. Crear Worker
wrangler init cloudflare-backend

# 3. Copiar lógica de backend/server-simple.js a worker
# (modificando para Cloudflare Workers API)

# 4. Deployar
wrangler deploy
```

#### B. Usar servicio externo para Backend

- Railway.app
- Render.com
- Heroku
- Tu propio servidor VPS

**Recomendación:** Si tienes acceso a servidor, mantén backend en tu infraestructura actual (mejor control).

---

## Si usas Cloudflare Tunnel (Opción Más Simple)

Si quieres mantener todo local y exponer mediante Cloudflare Tunnel:

### 5.1 Instalar Cloudflare Tunnel

```bash
# macOS
brew install cloudflare/cloudflare/cloudflared
```

### 5.2 Autenticar

```bash
cloudflared tunnel login
# Se abrirá navegador para autorizar
```

### 5.3 Crear el Tunnel

```bash
# Crear tunnel llamado "scaie-tunnel"
cloudflared tunnel create scaie-tunnel

# Verás un UUID que se guarda en ~/.cloudflared/
```

### 5.4 Configurar rutas

Editar: `~/.cloudflared/config.yml`

```yaml
tunnel: scaie-tunnel
credentials-file: /Users/arturopinzon/.cloudflared/UUID.json

ingress:
  # API Backend - PRIMERO (orden importa)
  - hostname: inicio.scaie.com.mx
    path: /api/*
    service: http://localhost:3003
  
  # Frontend - SEGUNDO (catch-all)
  - hostname: inicio.scaie.com.mx
    service: http://localhost:3003
  
  # Default catchall
  - service: http_status:404
```

### 5.5 Iniciar Tunnel

```bash
cloudflared tunnel run scaie-tunnel
```

### 5.6 En Cloudflare Dashboard (Tunnel)

1. Ve a: **Networks → Tunnels**
2. Click en: **scaie-tunnel**
3. Ve a: **Public Hostnames**
4. Verifica que ambas rutas estén configuradas

---

## Ejecutar Pruebas en Producción

Una vez deployado:

```bash
# Desde tu máquina local
chmod +x test-production.sh
./test-production.sh
```

O desde la terminal:

```bash
bash /Users/arturopinzon/Desktop/gordofobico/test-production.sh
```

Esto probará:
- ✅ Frontend disponible en `inicio.scaie.com.mx`
- ✅ Backend disponible en `inicio.scaie.com.mx/api`
- ✅ POST /api/chatwoot/contacts
- ✅ POST /api/chatwoot/conversations
- ✅ POST /api/chatwoot/messages
- ✅ GET /api/chatwoot/conversations/{id}/messages
- ✅ GET /api/chatwoot/contacts/{id}/conversations

---

## Estructura Final en Producción

```
inicio.scaie.com.mx (Cloudflare Pages)
├── / (frontend estático - React compilado)
└── /api/* (si usas Tunnel, redirige a localhost:3003)

Tu Máquina Local (si usas Tunnel)
├── Backend Express en localhost:3003
│   ├── POST /api/chatwoot/contacts
│   ├── POST /api/chatwoot/conversations
│   ├── POST /api/chatwoot/messages
│   ├── GET /api/chatwoot/conversations/{id}/messages
│   └── GET /api/chatwoot/contacts/{id}/conversations
├── Chatwoot en https://chatwoot.scaie.com.mx
│   └── Maneja todos los contactos y conversaciones
└── Cloudflare Tunnel ejecutándose
    └── Redirige tráfico desde Cloudflare a localhost:3003
```

---

## Checklist de Deployment

- [ ] Código en GitHub (public o private)
- [ ] Cloudflare Pages conectado a GitHub
- [ ] Build completado exitosamente
- [ ] Dominio `inicio.scaie.com.mx` apuntando a Pages
- [ ] Backend running localmente (puerto 3003)
- [ ] Cloudflare Tunnel ejecutándose (si lo usas)
- [ ] DNS configurado correctamente
- [ ] Pruebas pasadas: `./test-production.sh`
- [ ] Chat funciona desde `inicio.scaie.com.mx`
- [ ] Mensajes se sincronizan con Chatwoot

---

## Troubleshooting

### "No puedo acceder a inicio.scaie.com.mx"
- Espera 5-10 minutos para DNS propagación
- Limpia caché del navegador (Cmd+Shift+R en macOS)
- Verifica DNS en Cloudflare Dashboard

### "/api no funciona"
- Verifica que backend esté corriendo: `curl http://localhost:3003/api/health`
- Verifica Tunnel esté corriendo: `cloudflared tunnel run scaie-tunnel`
- Revisa logs del tunnel para errores

### "Chat no muestra"
- Abre DevTools (F12)
- Revisa Network tab para ver llamadas a `/api/chatwoot/contacts`
- Revisa Console para errores de JavaScript

### "Contacto no se crea"
- Verifica que Chatwoot está accesible: `curl https://chatwoot.scaie.com.mx`
- Verifica API token en `.env` es correcto
- Revisa logs del backend

---

## Siguiente Paso

Una vez deployado y funcionando, puedes:

1. **Remover Tunnel Local** (si pasas a solución cloud)
2. **Configurar Webhooks** de Chatwoot para más features
3. **Monitorear** tráfico y performance en Cloudflare Dashboard
4. **Escalar** a más usuarios agregando CDN caching

¡Éxito con el deployment! 🚀
