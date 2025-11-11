#!/bin/bash

###############################################################################
# Test Suite para Producción: inicio.scaie.com.mx
# Ejecuta pruebas end-to-end contra Cloudflare Tunnel
###############################################################################

set -e

# Configuración
PROD_URL="https://inicio.scaie.com.mx"
API_URL="$PROD_URL/api"
FRONTEND_URL="$PROD_URL"

# Colores para output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Contadores
TESTS_PASSED=0
TESTS_FAILED=0

echo -e "${BLUE}════════════════════════════════════════════════════════════════${NC}"
echo -e "${BLUE}  Test Suite: Cloudflare Production (inicio.scaie.com.mx)${NC}"
echo -e "${BLUE}════════════════════════════════════════════════════════════════${NC}"
echo ""

# Función para imprimir test result
test_result() {
  local test_name=$1
  local http_code=$2
  local expected_code=$3
  
  if [ "$http_code" == "$expected_code" ]; then
    echo -e "${GREEN}✅ $test_name${NC}"
    TESTS_PASSED=$((TESTS_PASSED + 1))
  else
    echo -e "${RED}❌ $test_name (HTTP $http_code, esperado $expected_code)${NC}"
    TESTS_FAILED=$((TESTS_FAILED + 1))
  fi
}

# TEST 1: Verificar que el frontend está disponible
echo -e "${YELLOW}[TEST 1] Verificar Frontend Disponible${NC}"
echo "GET $FRONTEND_URL"
HTTP_CODE=$(curl -s -o /dev/null -w "%{http_code}" "$FRONTEND_URL")
test_result "Frontend Disponible" "$HTTP_CODE" "200"
echo ""

# TEST 2: Verificar que el backend está disponible
echo -e "${YELLOW}[TEST 2] Verificar Backend Disponible${NC}"
echo "GET $API_URL/health"
HTTP_CODE=$(curl -s -o /dev/null -w "%{http_code}" "$API_URL/health" 2>/dev/null || echo "000")
if [ "$HTTP_CODE" == "200" ] || [ "$HTTP_CODE" == "404" ]; then
  echo -e "${GREEN}✅ Backend Disponible (HTTP $HTTP_CODE)${NC}"
  TESTS_PASSED=$((TESTS_PASSED + 1))
else
  echo -e "${RED}❌ Backend No Disponible (HTTP $HTTP_CODE)${NC}"
  TESTS_FAILED=$((TESTS_FAILED + 1))
fi
echo ""

# TEST 3: POST /api/chatwoot/contacts (Crear Contacto)
echo -e "${YELLOW}[TEST 3] POST /api/chatwoot/contacts${NC}"
CONTACT_RESPONSE=$(curl -s -X POST "$API_URL/chatwoot/contacts" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User Production",
    "email": "testprod@scaie.com.mx",
    "custom_attributes": {
      "source": "cloudflare-tunnel",
      "environment": "production"
    }
  }')

echo "Response: $CONTACT_RESPONSE"
CONTACT_ID=$(echo "$CONTACT_RESPONSE" | grep -o '"id":[0-9]*' | head -1 | cut -d':' -f2 || echo "")

if [ ! -z "$CONTACT_ID" ]; then
  echo -e "${GREEN}✅ Contacto Creado - ID: $CONTACT_ID${NC}"
  TESTS_PASSED=$((TESTS_PASSED + 1))
else
  echo -e "${RED}❌ Error al crear Contacto${NC}"
  TESTS_FAILED=$((TESTS_FAILED + 1))
  CONTACT_ID="57" # Fallback
fi
echo ""

# TEST 4: POST /api/chatwoot/conversations (Crear Conversación)
echo -e "${YELLOW}[TEST 4] POST /api/chatwoot/conversations${NC}"
CONVERSATION_RESPONSE=$(curl -s -X POST "$API_URL/chatwoot/conversations" \
  -H "Content-Type: application/json" \
  -d "{
    \"contact_id\": $CONTACT_ID
  }")

echo "Response: $CONVERSATION_RESPONSE"
CONVERSATION_ID=$(echo "$CONVERSATION_RESPONSE" | grep -o '"id":[0-9]*' | head -1 | cut -d':' -f2 || echo "")

if [ ! -z "$CONVERSATION_ID" ]; then
  echo -e "${GREEN}✅ Conversación Creada - ID: $CONVERSATION_ID${NC}"
  TESTS_PASSED=$((TESTS_PASSED + 1))
else
  echo -e "${RED}❌ Error al crear Conversación${NC}"
  TESTS_FAILED=$((TESTS_FAILED + 1))
  CONVERSATION_ID="27" # Fallback
fi
echo ""

# TEST 5: POST /api/chatwoot/messages (Enviar Mensaje)
echo -e "${YELLOW}[TEST 5] POST /api/chatwoot/messages${NC}"
MESSAGE_RESPONSE=$(curl -s -X POST "$API_URL/chatwoot/messages" \
  -H "Content-Type: application/json" \
  -d "{
    \"conversation_id\": $CONVERSATION_ID,
    \"message\": \"Test message from production tunnel\",
    \"message_type\": \"incoming\"
  }")

echo "Response: $MESSAGE_RESPONSE"
MESSAGE_ID=$(echo "$MESSAGE_RESPONSE" | grep -o '"id":[0-9]*' | head -1 | cut -d':' -f2 || echo "")

if [ ! -z "$MESSAGE_ID" ]; then
  echo -e "${GREEN}✅ Mensaje Enviado - ID: $MESSAGE_ID${NC}"
  TESTS_PASSED=$((TESTS_PASSED + 1))
else
  echo -e "${RED}❌ Error al enviar Mensaje${NC}"
  TESTS_FAILED=$((TESTS_FAILED + 1))
fi
echo ""

# TEST 6: GET /api/chatwoot/messages (Obtener Mensajes)
echo -e "${YELLOW}[TEST 6] GET /api/chatwoot/conversations/{id}/messages${NC}"
MESSAGES_RESPONSE=$(curl -s -X GET "$API_URL/chatwoot/conversations/$CONVERSATION_ID/messages")

echo "Response: $MESSAGES_RESPONSE"
MESSAGE_COUNT=$(echo "$MESSAGES_RESPONSE" | grep -o '"id"' | wc -l || echo "0")

if [ "$MESSAGE_COUNT" -gt "0" ]; then
  echo -e "${GREEN}✅ Mensajes Obtenidos - Count: $MESSAGE_COUNT${NC}"
  TESTS_PASSED=$((TESTS_PASSED + 1))
else
  echo -e "${RED}❌ Error al obtener Mensajes${NC}"
  TESTS_FAILED=$((TESTS_FAILED + 1))
fi
echo ""

# TEST 7: GET /api/chatwoot/contacts/{id}/conversations (Obtener Conversaciones)
echo -e "${YELLOW}[TEST 7] GET /api/chatwoot/contacts/{id}/conversations${NC}"
CONVERSATIONS_RESPONSE=$(curl -s -X GET "$API_URL/chatwoot/contacts/$CONTACT_ID/conversations")

echo "Response: $CONVERSATIONS_RESPONSE"
CONVERSATION_COUNT=$(echo "$CONVERSATIONS_RESPONSE" | grep -o '"id"' | wc -l || echo "0")

if [ "$CONVERSATION_COUNT" -gt "0" ]; then
  echo -e "${GREEN}✅ Conversaciones Obtenidas - Count: $CONVERSATION_COUNT${NC}"
  TESTS_PASSED=$((TESTS_PASSED + 1))
else
  echo -e "${RED}❌ Error al obtener Conversaciones${NC}"
  TESTS_FAILED=$((TESTS_FAILED + 1))
fi
echo ""

# RESUMEN
echo -e "${BLUE}════════════════════════════════════════════════════════════════${NC}"
echo -e "${BLUE}  RESUMEN DE PRUEBAS${NC}"
echo -e "${BLUE}════════════════════════════════════════════════════════════════${NC}"
echo -e "  ${GREEN}✅ Pasadas: $TESTS_PASSED${NC}"
echo -e "  ${RED}❌ Fallidas: $TESTS_FAILED${NC}"

TOTAL=$((TESTS_PASSED + TESTS_FAILED))
PERCENTAGE=$((TESTS_PASSED * 100 / TOTAL))

if [ $TESTS_FAILED -eq 0 ]; then
  echo -e "  ${GREEN}🎉 RESULTADO: 100% EXITOSO${NC}"
  exit 0
else
  echo -e "  ${YELLOW}⚠️  RESULTADO: $PERCENTAGE% ($TESTS_PASSED/$TOTAL)${NC}"
  exit 1
fi
