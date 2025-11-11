#!/bin/bash

# Cloudflare Tunnel launcher for scAIe
#
# Two modes:
# 1) Quick Tunnel (no auth required): exposes http://localhost:3003 under a temporary *.trycloudflare.com URL.
# 2) Named Tunnel (requires cloudflared login + tunnel config): use your existing tunnel name.

set -e

MODE=${1:-quick}
PORT=${PORT:-3003}

echo "Iniciando Cloudflare Tunnel (${MODE})..."
echo "Servicio a exponer: http://localhost:${PORT}"
echo ""

if [ "$MODE" = "quick" ]; then
  echo "Usando Quick Tunnel (temporal *.trycloudflare.com)"
  echo "Mostrando URL cuando esté lista..."
  cloudflared tunnel --url http://localhost:${PORT}
else
  TUNNEL_NAME=${TUNNEL_NAME:-scaie-tunnel}
  echo "Usando Named Tunnel: ${TUNNEL_NAME} (requiere cloudflared login y credenciales)"
  cloudflared tunnel run ${TUNNEL_NAME}
fi

