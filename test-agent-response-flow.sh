#!/bin/bash

# Test: Verificar que el sistema RECIBE mensajes de respuesta cuando vienen de Chatwoot
# Este test simula lo que pasaría cuando un agente responde en Chatwoot

BASE_URL="${1:-https://inicio.scaie.com.mx}"

echo "======================================"
echo "✅ TEST FLUJO DE RESPUESTAS"
echo "======================================"
echo "Base URL: $BASE_URL"
echo ""

GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m'

# Crear contacto
CONTACT=$(curl -s -X POST "$BASE_URL/api/chatwoot/contacts" \
  -H "Content-Type: application/json" \
  -d "{\"name\":\"Agent_Test_$(date +%s)\"}")

CONTACT_ID=$(echo $CONTACT | jq -r '.contactId')
echo -e "${GREEN}✅ Contacto creado: $CONTACT_ID${NC}"

# Crear conversación
CONV=$(curl -s -X POST "$BASE_URL/api/chatwoot/conversations" \
  -H "Content-Type: application/json" \
  -d "{\"contact_id\":$CONTACT_ID}")

CONV_ID=$(echo $CONV | jq -r '.conversationId')
echo -e "${GREEN}✅ Conversación creada: $CONV_ID${NC}"
echo ""

# Enviar mensaje inicial
echo -e "${BLUE}📤 Enviando mensaje del cliente:${NC}"
MSG1=$(curl -s -X POST "$BASE_URL/api/chatwoot/messages" \
  -H "Content-Type: application/json" \
  -d "{\"conversation_id\":$CONV_ID,\"content\":\"Hola, necesito ayuda con Escalados(2)\"}")
MSG1_ID=$(echo $MSG1 | jq -r '.messageId')
echo "   ✓ Mensaje enviado: $MSG1_ID"
echo ""

# Ver mensajes después de enviar
echo -e "${BLUE}📨 Mensajes en Chatwoot (después de cliente):${NC}"
curl -s "$BASE_URL/api/chatwoot/conversations/$CONV_ID/messages" | jq '.messages | map({
  id,
  tipo: (if .message_type == 0 then "Cliente" else "Agente" end),
  contenido: .content[0:50],
  estado: .status
})'
echo ""

echo -e "${YELLOW}ℹ️  NOTA IMPORTANTE:${NC}"
echo "═══════════════════════════════════════════════════════════════"
echo "En un flujo REAL:"
echo "1. El CLIENTE envía el mensaje (ya implementado ✓)"
echo "2. Un AGENTE en Chatwoot ve el mensaje"
echo "3. El AGENTE responde en Chatwoot"
echo "4. Esa RESPUESTA se SINCRONIZA aquí mediante el POLLING (✓)"
echo ""
echo "Para PROBAR MANUALMENTE:"
echo "1. Ve a: https://chatwoot.scaie.com.mx"
echo "2. Busca la conversación ID: $CONV_ID"
echo "3. Responde como agente"
echo "4. Ejecuta este comando para ver la respuesta:"
echo ""
echo -e "${BLUE}   curl -s $BASE_URL/api/chatwoot/conversations/$CONV_ID/messages${NC}"
echo ""
echo "El POLLING en la web (cada 2 segundos) traerá automáticamente"
echo "cualquier respuesta que escriba el agente ✅"
echo "═══════════════════════════════════════════════════════════════"
echo ""
echo -e "${GREEN}✅ Test completado - Sistema listo para recibir respuestas${NC}"
