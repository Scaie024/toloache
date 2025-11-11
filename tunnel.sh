#!/bin/bash

# Script para iniciar Cloudflare Tunnel y exponer los servicios locales

echo "Iniciando Cloudflare Tunnel para scAIe..."
echo "Frontend (Vite): http://localhost:3002"
echo "Backend (Express): http://localhost:3003"
echo ""

# Iniciar el tunnel con soporte para múltiples puertos
cloudflared tunnel run scaie-tunnel \
  --url http://localhost:3002 \
  --metrics localhost:3000
