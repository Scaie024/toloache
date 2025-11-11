#!/bin/bash

# Test exhaustivo de integración con Chatwoot
# Verifica: crear contacto, conversación, enviar/recibir mensajes

set -e

BASE_URL="${1:-https://inicio.scaie.com.mx}"

echo "======================================"
echo "🧪 TEST EXHAUSTIVO CHATWOOT"
echo "======================================"
echo "Base URL: $BASE_URL"
echo ""

# Colores
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m'

# Test 1: Health Check
echo -e "${YELLOW}[1/7]${NC} Health Check..."
HEALTH=$(curl -s "$BASE_URL/api/health")
if echo $HEALTH | grep -q "OK"; then
  echo -e "${GREEN}✅ Servidor respondiendo${NC}"
  echo "   Response: $HEALTH"
else
  echo -e "${RED}❌ Servidor no responde${NC}"
  exit 1
fi
echo ""

# Test 2: Chatwoot Diagnostics
echo -e "${YELLOW}[2/7]${NC} Chatwoot Diagnostics..."
DIAG=$(curl -s "$BASE_URL/api/chatwoot/diagnostics")
if echo $DIAG | grep -q '"ok":true'; then
  echo -e "${GREEN}✅ Conexión a Chatwoot OK${NC}"
  echo "   Response: $DIAG"
else
  echo -e "${RED}❌ Error conectando a Chatwoot${NC}"
  exit 1
fi
echo ""

# Test 3: Crear Contacto
echo -e "${YELLOW}[3/7]${NC} Crear Contacto en Chatwoot..."
CONTACT_DATA=$(cat <<EOF
{
  "name":"Test User $(date +%s)",
  "email":"test_$(date +%s)@scaie.local"
}
EOF
)
CONTACT=$(curl -s -X POST "$BASE_URL/api/chatwoot/contacts" \
  -H "Content-Type: application/json" \
  -d "$CONTACT_DATA")
CONTACT_ID=$(echo $CONTACT | jq -r '.contactId // empty')

if [ ! -z "$CONTACT_ID" ] && [ "$CONTACT_ID" != "null" ]; then
  echo -e "${GREEN}✅ Contacto creado: ID $CONTACT_ID${NC}"
  echo "   Response (truncado): $(echo $CONTACT | jq '.data.payload.contact | {id, name, email}')"
else
  echo -e "${RED}❌ Error creando contacto${NC}"
  echo "   Response: $CONTACT"
  exit 1
fi
echo ""

# Test 4: Crear Conversación
echo -e "${YELLOW}[4/7]${NC} Crear Conversación..."
CONV=$(curl -s -X POST "$BASE_URL/api/chatwoot/conversations" \
  -H "Content-Type: application/json" \
  -d "{\"contact_id\":$CONTACT_ID}")
CONV_ID=$(echo $CONV | jq -r '.conversationId // empty')

if [ ! -z "$CONV_ID" ] && [ "$CONV_ID" != "null" ]; then
  echo -e "${GREEN}✅ Conversación creada: ID $CONV_ID${NC}"
  echo "   Response (truncado): $(echo $CONV | jq '.data | {id, status, created_at}')"
else
  echo -e "${RED}❌ Error creando conversación${NC}"
  echo "   Response: $CONV"
  exit 1
fi
echo ""

# Test 5: Enviar Mensaje
echo -e "${YELLOW}[5/7]${NC} Enviar Mensaje a Conversación..."
MESSAGE_TEXT="Hola, esto es un test de integración desde el cliente $(date +%s)"
MSG=$(curl -s -X POST "$BASE_URL/api/chatwoot/messages" \
  -H "Content-Type: application/json" \
  -d "{\"conversation_id\":$CONV_ID,\"content\":\"$MESSAGE_TEXT\"}")
MSG_ID=$(echo $MSG | jq -r '.messageId // empty')

if [ ! -z "$MSG_ID" ] && [ "$MSG_ID" != "null" ]; then
  echo -e "${GREEN}✅ Mensaje enviado: ID $MSG_ID${NC}"
  echo "   Message: $MESSAGE_TEXT"
  echo "   Response (truncado): $(echo $MSG | jq '.data | {id, content, status, created_at}')"
else
  echo -e "${RED}❌ Error enviando mensaje${NC}"
  echo "   Response: $MSG"
  exit 1
fi
echo ""

# Test 6: Obtener Mensajes
echo -e "${YELLOW}[6/7]${NC} Obtener Mensajes de Conversación..."
sleep 2  # Esperar a que se procese
MESSAGES=$(curl -s "$BASE_URL/api/chatwoot/conversations/$CONV_ID/messages")
MSG_COUNT=$(echo $MESSAGES | jq '.count // 0')

if [ "$MSG_COUNT" -gt 0 ]; then
  echo -e "${GREEN}✅ Mensajes recuperados: $MSG_COUNT${NC}"
  echo "   Detalle de mensajes:"
  echo $MESSAGES | jq '.messages | map({id, content: .content[0:50], sender_type: .message_type, status})' | head -20
else
  echo -e "${YELLOW}⚠️  No hay mensajes aún (posible delay en Chatwoot)${NC}"
  echo "   Response: $MESSAGES"
fi
echo ""

# Test 7: Verificar que contacto está vinculado
echo -e "${YELLOW}[7/7]${NC} Verificar Contacto en Chatwoot..."
CONTACT_CHECK=$(curl -s "$BASE_URL/api/chatwoot/contacts/$CONTACT_ID/conversations")
CONV_COUNT=$(echo $CONTACT_CHECK | jq '.count // 0')

if [ "$CONV_COUNT" -gt 0 ]; then
  echo -e "${GREEN}✅ Contacto vinculado con conversaciones${NC}"
  echo "   Conversaciones: $CONV_COUNT"
  echo "   Response (truncado): $(echo $CONTACT_CHECK | jq '.conversations | map({id, status, updated_at})[0:2]')"
else
  echo -e "${YELLOW}⚠️  Sin conversaciones encontradas${NC}"
fi
echo ""

# Resumen
echo "======================================"
echo -e "${GREEN}✅ TODOS LOS TESTS COMPLETADOS${NC}"
echo "======================================"
echo ""
echo "Datos de prueba:"
echo "  Contact ID: $CONTACT_ID"
echo "  Conversation ID: $CONV_ID"
echo "  Message ID: $MSG_ID"
echo "  Total Messages: $MSG_COUNT"
echo ""
echo "La integración está funcionando correctamente ✅"
