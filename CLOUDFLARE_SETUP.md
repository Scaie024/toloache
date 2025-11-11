# Configuración Cloudflare Tunnel - scAIe

## Arquitectura

```
Internet
   ↓
https://inicio.scaie.com.mx (Cloudflare Tunnel)
   ↙                    ↘
/api/*              /  (raíz)
   ↓                    ↓
localhost:3003       localhost:3001
(Backend Express)    (Frontend Vite)
   ↓                    ↓
Chatwoot API      React App + API calls
```

## Configuración Requerida en Cloudflare

### 1. Accede al Tunnel en Cloudflare Dashboard

- Ve a: https://dash.cloudflare.com/
- Selecciona tu dominio: `scaie.com.mx`
- Ve a: **Networks** → **Tunnels**
- Selecciona: `scaie-tunnel`

### 2. Configura Public Hostnames

Necesitas **DOS rutas** para el mismo hostname `inicio.scaie.com.mx`:

#### Ruta 1: API Backend (PRIMERO - orden importa)

```
Subdomain: inicio
Domain: scaie.com.mx
Path: /api/*
Type: HTTP
URL: http://localhost:3003
```

#### Ruta 2: Frontend (SEGUNDO - catch-all)

```
Subdomain: inicio
Domain: scaie.com.mx
Path: (vacío - deja en blanco para raíz)
Type: HTTP
URL: http://localhost:3001
```

### 3. Orden Importante

Cloudflare procesa rutas en orden:
1. `/api/*` → backend (3003) ← PRIMERO
2. `/` → frontend (3001) ← SEGUNDO

Si el orden es invertido, el frontend capturará todo y `/api` no funcionará.

## Verificar que Funciona

### En desarrollo local (localhost):
```bash
# Frontend
http://localhost:3001

# Backend
http://localhost:3003/api/health
```

### A través del tunnel (production):
```bash
# Frontend
https://inicio.scaie.com.mx

# Backend
https://inicio.scaie.com.mx/api/health
```

## Servicios a Mantener Corriendo

```bash
# Terminal 1: Frontend (Vite)
npm run dev

# Terminal 2: Backend (Express)
npm run backend

# Terminal 3: Cloudflare Tunnel
cloudflared tunnel run scaie-tunnel
```

## Flujo de una Petición

1. Usuario abre: `https://inicio.scaie.com.mx`
2. Cloudflare redirige a: `http://localhost:3001`
3. Se carga React app
4. Usuario escribe mensaje → abre Gate Modal
5. Usuario envía nombre
6. Frontend hace POST a: `https://inicio.scaie.com.mx/api/chatwoot/contacts`
7. Cloudflare redirige a: `http://localhost:3003/api/chatwoot/contacts`
8. Backend recibe → conecta a Chatwoot → responde
9. Frontend actualiza chat

## Troubleshooting

### ¿No funciona /api?
- Verifica que la ruta `/api/*` esté PRIMERO en Cloudflare
- Revisa que Backend esté corriendo: `curl http://localhost:3003/api/health`

### ¿Frontend no carga?
- Verifica Vite está en puerto 3001: `curl http://localhost:3001`
- Revisa que la ruta raíz esté configurada

### ¿Error CORS?
- No debería haber CORS porque todo va por el mismo origin: `inicio.scaie.com.mx`
- Backend en Express ya tiene CORS habilitado de todos modos

## Tokens y Credenciales

- **Chatwoot API Token**: `eLDcdQegUGSQnHDX3cbBKGEp`
- **Chatwoot Account ID**: `1`
- **Chatwoot URL**: `https://chatwoot.scaie.com.mx`
- **Cloudflare Tunnel**: `scaie-tunnel`

