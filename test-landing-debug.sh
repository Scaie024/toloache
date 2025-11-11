#!/bin/bash

###############################################################################
# ANÁLISIS PROFUNDO: Diagnosticar problemas del chat
###############################################################################

echo "════════════════════════════════════════════════════════════════"
echo "  DIAGNÓSTICO: Chat Landing Page"
echo "════════════════════════════════════════════════════════════════"
echo ""

# 1. VERIFICAR QUE EL BACKEND FUNCIONA
echo "1️⃣ Verificar Backend..."
HEALTH=$(curl -s http://localhost:3003/api/health)
echo "   Backend: $HEALTH"
echo ""

# 2. CREAR CONTACTO
echo "2️⃣ Crear Contacto..."
CONTACT=$(curl -s -X POST http://localhost:3003/api/chatwoot/contacts \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test Landing Page",
    "email": "test@landing.mx",
    "custom_attributes": {"source": "landing_debug"}
  }')

echo "   Response: $CONTACT"
CONTACT_ID=$(echo "$CONTACT" | grep -o '"id":[0-9]*' | cut -d':' -f2 | head -1)
echo "   Contact ID: $CONTACT_ID"
echo ""

# 3. CREAR CONVERSACIÓN
echo "3️⃣ Crear Conversación..."
CONV=$(curl -s -X POST http://localhost:3003/api/chatwoot/conversations \
  -H "Content-Type: application/json" \
  -d "{\"contact_id\": $CONTACT_ID}")

echo "   Response: $CONV"
CONV_ID=$(echo "$CONV" | grep -o '"id":[0-9]*' | cut -d':' -f2 | head -1)
echo "   Conversation ID: $CONV_ID"
echo ""

# 4. ENVIAR MENSAJE DEL USUARIO
echo "4️⃣ Enviar Mensaje (User)..."
MSG=$(curl -s -X POST http://localhost:3003/api/chatwoot/messages \
  -H "Content-Type: application/json" \
  -d "{
    \"conversation_id\": $CONV_ID,
    \"message\": \"¿Cuál es tu desafío operativo?\",
    \"message_type\": \"incoming\"
  }")

echo "   Response: $MSG"
MSG_ID=$(echo "$MSG" | grep -o '"id":[0-9]*' | cut -d':' -f2 | head -1)
echo "   Message ID: $MSG_ID"
echo ""

# 5. ESPERAR Y VERIFICAR RESPUESTA
echo "5️⃣ Esperando respuesta del agente (5 segundos)..."
sleep 5

echo "6️⃣ Obtener Mensajes..."
MESSAGES=$(curl -s http://localhost:3003/api/chatwoot/conversations/$CONV_ID/messages)
echo "   Response:"
echo "$MESSAGES" | jq . 2>/dev/null || echo "$MESSAGES"
echo ""

# 7. ANÁLISIS
echo "════════════════════════════════════════════════════════════════"
echo "  ANÁLISIS"
echo "════════════════════════════════════════════════════════════════"

if [ -z "$CONTACT_ID" ]; then
  echo "❌ PROBLEMA 1: No se pudo crear contacto"
else
  echo "✅ Contacto creado: $CONTACT_ID"
fi

if [ -z "$CONV_ID" ]; then
  echo "❌ PROBLEMA 2: No se pudo crear conversación"
else
  echo "✅ Conversación creada: $CONV_ID"
fi

# Contar mensajes
MSG_COUNT=$(echo "$MESSAGES" | grep -o '"id"' | wc -l)
echo "   Mensajes encontrados: $MSG_COUNT"

if [ "$MSG_COUNT" -lt 2 ]; then
  echo "❌ PROBLEMA 3: El polling NO está obteniendo respuestas del agente"
  echo "   → Verifica que haya respuestas en Chatwoot"
  echo "   → Verifica que el endpoint GET esté correcto"
else
  echo "✅ Mensajes obteniéndose correctamente"
fi

echo ""
echo "════════════════════════════════════════════════════════════════"
echo "  PRÓXIMOS PASOS"
echo "════════════════════════════════════════════════════════════════"
echo ""
echo "1. En Chatwoot: Ve a inicio.scaie.com.mx/chatwoot"
echo "   - Busca el contacto: $CONTACT_ID"
echo "   - Abre la conversación"
echo "   - Responde al mensaje"
echo ""
echo "2. Vuelve a ejecutar este script:"
echo "   bash test-landing-debug.sh"
echo ""
echo "3. Si siguen sin llegar respuestas:"
echo "   - Revisa DevTools Console (F12)"
echo "   - Revisa Network tab para ver llamadas a /api"
echo "   - Verifica que el polling está corriendo cada 3 segundos"
echo ""
