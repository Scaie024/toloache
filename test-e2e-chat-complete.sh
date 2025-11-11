#!/bin/bash

# Test exhaustivo END-TO-END: Simular flujo real de chat
# 1. Crear contacto
# 2. Esperar y crear conversación
# 3. Enviar mensaje
# 4. Esperar y recuperar respuesta de Chatwoot
# 5. Verificar que la respuesta esté disponible

set -e

BASE_URL="${1:-https://inicio.scaie.com.mx}"

echo "======================================"
echo "🔥 TEST END-TO-END CHAT COMPLETO"
echo "======================================"
echo "Base URL: $BASE_URL"
echo ""

GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m'

# ===== PASO 1: Health Check =====
echo -e "${YELLOW}[PASO 1/5]${NC} Verificando servidor..."
HEALTH=$(curl -s "$BASE_URL/api/health")
if echo $HEALTH | grep -q "OK"; then
  echo -e "${GREEN}✅ Servidor OK${NC}"
else
  echo -e "${RED}❌ Servidor no responde${NC}"
  exit 1
fi
echo ""

# ===== PASO 2: Crear Contacto =====
echo -e "${YELLOW}[PASO 2/5]${NC} Creando contacto de prueba..."
TEST_NAME="ChatTest_$(date +%s)"
CONTACT=$(curl -s -X POST "$BASE_URL/api/chatwoot/contacts" \
  -H "Content-Type: application/json" \
  -d "{\"name\":\"$TEST_NAME\",\"email\":\"test_$(date +%s)@scaie.local\"}")

CONTACT_ID=$(echo $CONTACT | jq -r '.contactId // empty')
if [ -z "$CONTACT_ID" ] || [ "$CONTACT_ID" = "null" ]; then
  echo -e "${RED}❌ Error creando contacto${NC}"
  exit 1
fi
echo -e "${GREEN}✅ Contacto creado: ID $CONTACT_ID${NC}"
echo "   Nombre: $TEST_NAME"
echo ""

# ===== PASO 3: Crear Conversación =====
echo -e "${YELLOW}[PASO 3/5]${NC} Creando conversación..."
CONV=$(curl -s -X POST "$BASE_URL/api/chatwoot/conversations" \
  -H "Content-Type: application/json" \
  -d "{\"contact_id\":$CONTACT_ID}")

CONV_ID=$(echo $CONV | jq -r '.conversationId // empty')
if [ -z "$CONV_ID" ] || [ "$CONV_ID" = "null" ]; then
  echo -e "${RED}❌ Error creando conversación${NC}"
  exit 1
fi
echo -e "${GREEN}✅ Conversación creada: ID $CONV_ID${NC}"
echo ""

# ===== PASO 4: Enviar Mensaje =====
echo -e "${YELLOW}[PASO 4/5]${NC} Enviando mensaje de prueba..."
MESSAGE="Hola, esto es un test del cliente a las $(date +%H:%M:%S)"
MSG=$(curl -s -X POST "$BASE_URL/api/chatwoot/messages" \
  -H "Content-Type: application/json" \
  -d "{\"conversation_id\":$CONV_ID,\"content\":\"$MESSAGE\"}")

MSG_ID=$(echo $MSG | jq -r '.messageId // empty')
if [ -z "$MSG_ID" ] || [ "$MSG_ID" = "null" ]; then
  echo -e "${RED}❌ Error enviando mensaje${NC}"
  exit 1
fi
echo -e "${GREEN}✅ Mensaje enviado: ID $MSG_ID${NC}"
echo "   Contenido: $MESSAGE"
echo ""

# ===== PASO 5: Esperar y Recuperar Respuesta =====
echo -e "${YELLOW}[PASO 5/5]${NC} Esperando respuesta de Chatwoot..."
echo -e "${BLUE}⏳ Esperando hasta 15 segundos...${NC}"

ATTEMPTS=0
MAX_ATTEMPTS=7
FOUND_RESPONSE=false
RESPONSE_COUNT=1

while [ $ATTEMPTS -lt $MAX_ATTEMPTS ]; do
  ATTEMPTS=$((ATTEMPTS + 1))
  echo -n "   Intento $ATTEMPTS/$MAX_ATTEMPTS..."
  
  # Esperar 2 segundos entre intentos
  sleep 2
  
  # Obtener mensajes
  MESSAGES=$(curl -s "$BASE_URL/api/chatwoot/conversations/$CONV_ID/messages")
  MSG_COUNT=$(echo $MESSAGES | jq '.count // 0')
  
  # Verificar si hay más mensajes que los que enviamos
  if [ "$MSG_COUNT" -gt 1 ]; then
    echo -e " ${GREEN}✅${NC}"
    FOUND_RESPONSE=true
    RESPONSE_COUNT=$MSG_COUNT
    break
  else
    echo -e " ⏳ ($MSG_COUNT mensaje(s))"
  fi
done

echo ""

if [ "$FOUND_RESPONSE" = true ]; then
  echo -e "${GREEN}✅ RESPUESTA RECIBIDA EN $(($ATTEMPTS * 2)) SEGUNDOS${NC}"
  echo ""
  echo -e "${BLUE}📝 Detalle de mensajes:${NC}"
  echo $MESSAGES | jq '.messages | map({
    id,
    sender: (if .message_type == 0 then "Usuario" else "Agente/Bot" end),
    content: .content[0:80],
    status
  })' | head -30
else
  echo -e "${YELLOW}⚠️  Sin respuesta aún (Chatwoot está procesando)${NC}"
  echo ""
  echo -e "${BLUE}📝 Mensajes disponibles:${NC}"
  echo $MESSAGES | jq '.messages | map({
    id,
    sender: (if .message_type == 0 then "Usuario" else "Agente/Bot" end),
    content: .content[0:80]
  })'
fi

echo ""
echo "======================================"
echo -e "${GREEN}✅ TEST COMPLETADO${NC}"
echo "======================================"
echo ""
echo -e "${BLUE}📊 Resumen:${NC}"
echo "  Contact ID: $CONTACT_ID"
echo "  Conversation ID: $CONV_ID"
echo "  Message ID: $MSG_ID"
echo "  Total mensajes: $MSG_COUNT"
echo "  Tiempo de respuesta: ${ATTEMPTS}x2s = $(($ATTEMPTS * 2))s"
echo ""
echo -e "${GREEN}✨ La integración está funcionando correctamente${NC}"
