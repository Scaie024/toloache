#!/bin/bash

# 🚀 SCRIPT RÁPIDO: ARREGLAR HTTP 530 Y ACTIVAR TODO

echo "================================"
echo "🔧 FIXING HTTP 530 - Smart Proxy"
echo "================================"
echo ""

PROJECT_DIR="/Users/arturopinzon/Desktop/pepecharly"
cd "$PROJECT_DIR"

# Paso 1: Detener todos los procesos
echo "📍 Paso 1: Parando procesos existentes..."
pkill -f "cloudflared|npm|node|vite" 2>/dev/null
sleep 2
echo "✅ Procesos parados"
echo ""

# Paso 2: Iniciar Backend
echo "📍 Paso 2: Iniciando Backend (puerto 3003)..."
cd "$PROJECT_DIR/backend"
node server.js > /tmp/backend.log 2>&1 &
BACKEND_PID=$!
sleep 2
echo "✅ Backend iniciado (PID: $BACKEND_PID)"
echo "   Log: tail -f /tmp/backend.log"
echo ""

# Paso 3: Iniciar Vite
echo "📍 Paso 3: Iniciando Vite (puerto 3004)..."
cd "$PROJECT_DIR"
npm run dev > /tmp/vite.log 2>&1 &
VITE_PID=$!
sleep 3
echo "✅ Vite iniciado (PID: $VITE_PID)"
echo "   Log: tail -f /tmp/vite.log"
echo ""

# Paso 4: Iniciar Smart Proxy
echo "📍 Paso 4: Iniciando Smart Proxy (puerto 3000)..."
cd "$PROJECT_DIR/backend"
node proxy-server.js > /tmp/proxy.log 2>&1 &
PROXY_PID=$!
sleep 2
echo "✅ Smart Proxy iniciado (PID: $PROXY_PID)"
echo "   Log: tail -f /tmp/proxy.log"
echo ""

# Paso 5: Iniciar Cloudflare Tunnel
echo "📍 Paso 5: Iniciando Cloudflare Tunnel (apuntando a :3000)..."
echo ""
echo "⚠️  Elije una opción:"
echo "   1) Quick Tunnel (recomendado para testing)"
echo "   2) Named Tunnel (si tienes credenciales guardadas)"
echo "   3) Skip (si prefieres hacerlo manualmente)"
echo ""
read -p "Opción [1-3]: " TUNNEL_OPT

case $TUNNEL_OPT in
  1)
    echo "🌐 Iniciando Quick Tunnel..."
    cloudflared tunnel --url http://localhost:3000 > /tmp/tunnel.log 2>&1 &
    TUNNEL_PID=$!
    sleep 3
    echo "✅ Quick Tunnel iniciado (PID: $TUNNEL_PID)"
    echo "   URL: Buscar en /tmp/tunnel.log"
    echo "   Log: tail -f /tmp/tunnel.log"
    ;;
  2)
    echo "🔐 Iniciando Named Tunnel..."
    cloudflared tunnel run --url http://localhost:3000 > /tmp/tunnel.log 2>&1 &
    TUNNEL_PID=$!
    sleep 3
    echo "✅ Named Tunnel iniciado (PID: $TUNNEL_PID)"
    echo "   Log: tail -f /tmp/tunnel.log"
    ;;
  *)
    echo "⏭️  Skipping tunnel (MANUAL: ejecuta cloudflared tunnel --url http://localhost:3000)"
    TUNNEL_PID="MANUAL"
    ;;
esac
echo ""

# Paso 6: Verificaciones
echo "📍 Paso 6: Verificando servicios..."
echo ""

echo "Verificando Backend..."
curl -s http://localhost:3003/api/test 2>&1 | head -1 && echo "✅ Backend respondiendo" || echo "⚠️  Backend sin respuesta"

echo "Verificando Vite..."
curl -s http://localhost:3004/ 2>&1 | head -1 | head -c 50 && echo "... ✅ Vite respondiendo" || echo "⚠️  Vite sin respuesta"

echo "Verificando Smart Proxy..."
curl -s http://localhost:3000/ 2>&1 | head -1 | head -c 50 && echo "... ✅ Proxy respondiendo" || echo "⚠️  Proxy sin respuesta"

echo ""
echo "================================"
echo "✅ SERVICIOS INICIADOS"
echo "================================"
echo ""
echo "📊 Resumen:"
echo "   Backend   (3003): PID $BACKEND_PID"
echo "   Vite      (3004): PID $VITE_PID"
echo "   Proxy     (3000): PID $PROXY_PID"
echo "   Tunnel         : PID $TUNNEL_PID"
echo ""
echo "🔗 URLs:"
echo "   Local Backend: http://localhost:3003"
echo "   Local Vite:    http://localhost:3004"
echo "   Local Proxy:   http://localhost:3000"
if [ "$TUNNEL_PID" != "MANUAL" ]; then
  echo "   Production:    https://inicio.scaie.com.mx"
  echo ""
  echo "📝 Verificar producción en 30 segundos..."
  sleep 30
  echo ""
  echo "🔍 Testing producción..."
  PROD_STATUS=$(curl -s -o /dev/null -w "%{http_code}" https://inicio.scaie.com.mx/)
  if [ "$PROD_STATUS" = "200" ]; then
    echo "✅ Producción HTTP $PROD_STATUS - ¡ÉXITO!"
  else
    echo "⚠️  Producción HTTP $PROD_STATUS (esperaba 200)"
  fi
fi
echo ""
echo "📋 Logs disponibles:"
echo "   Backend: tail -f /tmp/backend.log"
echo "   Vite:    tail -f /tmp/vite.log"
echo "   Proxy:   tail -f /tmp/proxy.log"
if [ "$TUNNEL_PID" != "MANUAL" ]; then
  echo "   Tunnel:  tail -f /tmp/tunnel.log"
fi
echo ""
echo "❌ Para parar todo:"
echo "   pkill -f 'cloudflared|npm|node'"
echo ""

