#!/bin/bash

###############################################################################
# INSTRUCCIONES RÁPIDAS: Desplegar a Cloudflare y Probar
###############################################################################

cat << 'EOF'

════════════════════════════════════════════════════════════════════════════════
  🚀 CLOUDFLARE DEPLOYMENT - GUÍA RÁPIDA
════════════════════════════════════════════════════════════════════════════════

OPCIÓN 1: CLOUDFLARE PAGES (Frontend) + CLOUDFLARE TUNNEL (Backend)
────────────────────────────────────────────────────────────────────

1️⃣ STEP 1: Subir a GitHub
   cd /Users/arturopinzon/Desktop/gordofobico
   git status
   git add .
   git commit -m "Ready for Cloudflare Pages deployment"
   git push

2️⃣ STEP 2: Conectar en Cloudflare Dashboard
   a) Ve a: https://dash.cloudflare.com/
   b) Selecciona dominio: scaie.com.mx
   c) Workers & Pages → Pages → Connect to Git
   d) Selecciona: scaie-landing
   e) Build settings:
      - Framework: Vite
      - Build command: npm run build
      - Output: dist
   f) Add env vars (copiar de .env)
   g) Deploy

3️⃣ STEP 3: Conectar Cloudflare Tunnel (Backend)
   # En tu máquina local:
   
   # Si no tienes cloudflared instalado:
   brew install cloudflare/cloudflare/cloudflared
   
   # Iniciar tunnel (si no existe):
   cloudflared tunnel create scaie-tunnel
   
   # Ejecutar tunnel:
   cloudflared tunnel run scaie-tunnel

4️⃣ STEP 4: Ejecutar Pruebas
   chmod +x test-production.sh
   ./test-production.sh

────────────────────────────────────────────────────────────────────

✅ ESTADO ACTUAL:
   ├─ Frontend: Construido en dist/
   ├─ Backend: Corriendo en localhost:3003
   ├─ Test script: test-production.sh
   └─ Guía completa: DEPLOYMENT_CLOUDFLARE.md

────────────────────────────────────────────────────────────────────

📋 COMANDOS QUICK REFERENCE:

# Build local
npm run build

# Prueba local (con backend corriendo)
bash test-chatwoot.sh

# Prueba en producción (desde inicio.scaie.com.mx)
./test-production.sh

# Ver estado de Tunnel
cloudflared tunnel info scaie-tunnel

# Logs de Tunnel
cloudflared tunnel run scaie-tunnel --loglevel debug

════════════════════════════════════════════════════════════════════════════════

EOF
