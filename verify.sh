#!/bin/bash

echo "🔍 === VERIFICACIÓN RÁPIDA DEL SISTEMA ==="
echo ""

# Colores
GREEN='\033[0;32m'
RED='\033[0;31m'
NC='\033[0m'

# Test 1: Health Check
echo "1️⃣ Health Check..."
HEALTH=$(curl -s http://localhost:3001/api/health)
if echo $HEALTH | grep -q "OK"; then
  echo -e "${GREEN}✅ Servidor Express corriendo${NC}"
else
  echo -e "${RED}❌ Servidor Express no responde${NC}"
  exit 1
fi

# Test 2: Crear Contacto
echo "2️⃣ Crear contacto..."
CONTACT=$(curl -s -X POST http://localhost:3001/api/chatwoot/contacts \
  -H "Content-Type: application/json" \
  -d '{"name":"Verify_'$(date +%s)'"}')
CONTACT_ID=$(echo $CONTACT | jq -r '.contactId')
if [ ! -z "$CONTACT_ID" ] && [ "$CONTACT_ID" != "null" ]; then
  echo -e "${GREEN}✅ Contacto creado: ID $CONTACT_ID${NC}"
else
  echo -e "${RED}❌ Error creando contacto${NC}"
  exit 1
fi

# Test 3: Crear Conversación
echo "3️⃣ Crear conversación..."
CONV=$(curl -s -X POST http://localhost:3001/api/chatwoot/conversations \
  -H "Content-Type: application/json" \
  -d '{"contact_id":'$CONTACT_ID'}')
CONV_ID=$(echo $CONV | jq -r '.conversationId')
if [ ! -z "$CONV_ID" ] && [ "$CONV_ID" != "null" ]; then
  echo -e "${GREEN}✅ Conversación creada: ID $CONV_ID${NC}"
else
  echo -e "${RED}❌ Error creando conversación${NC}"
  exit 1
fi

# Test 4: Enviar Mensaje
echo "4️⃣ Enviar mensaje..."
MSG=$(curl -s -X POST http://localhost:3001/api/chatwoot/messages \
  -H "Content-Type: application/json" \
  -d '{"conversation_id":'$CONV_ID',"content":"Test verification"}')
MSG_ID=$(echo $MSG | jq -r '.messageId')
if [ ! -z "$MSG_ID" ] && [ "$MSG_ID" != "null" ]; then
  echo -e "${GREEN}✅ Mensaje enviado: ID $MSG_ID${NC}"
else
  echo -e "${RED}❌ Error enviando mensaje${NC}"
  exit 1
fi

# Test 5: Obtener Mensajes
echo "5️⃣ Obtener mensajes..."
sleep 1
GET_MSGS=$(curl -s http://localhost:3001/api/chatwoot/conversations/$CONV_ID/messages)
MSG_COUNT=$(echo $GET_MSGS | jq -r '.count')
if [ "$MSG_COUNT" -gt 0 ]; then
  echo -e "${GREEN}✅ Mensajes obtenidos: $MSG_COUNT${NC}"
else
  echo -e "${RED}❌ Error obteniendo mensajes${NC}"
  exit 1
fi

echo ""
echo -e "${GREEN}🎉 ===== SISTEMA 100% OPERATIVO =====${NC}"
echo ""
echo "Acceso:"
echo "  - Frontend: https://inicio.scaie.com.mx"
echo "  - Backend: http://localhost:3001"
echo "  - Chatwoot: https://chatwoot.scaie.com.mx"
echo ""
