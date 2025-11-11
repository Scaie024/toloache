#!/bin/bash

set -e

BASE_URL="https://inicio.scaie.com.mx/api"

echo "========== E2E FULL FLOW =========="

# 1. Create contact
echo "1. Creating contact..."
CONTACT_RESP=$(curl -s -X POST "$BASE_URL/chatwoot/contacts" \
  -H "Content-Type: application/json" \
  -d '{"name":"E2E User","email":"+525551111111"}')

CONTACT_ID=$(echo "$CONTACT_RESP" | jq -r '.contactId')
echo "✓ Contact ID: $CONTACT_ID"

# 2. Create conversation
echo ""
echo "2. Creating conversation..."
CONV_RESP=$(curl -s -X POST "$BASE_URL/chatwoot/conversations" \
  -H "Content-Type: application/json" \
  -d "{\"contact_id\": $CONTACT_ID}")

CONVERSATION_ID=$(echo "$CONV_RESP" | jq -r '.conversationId')
echo "✓ Conversation ID: $CONVERSATION_ID"

# 3. Send message
echo ""
echo "3. Sending message..."
MSG_RESP=$(curl -s -X POST "$BASE_URL/chatwoot/messages" \
  -H "Content-Type: application/json" \
  -d "{\"conversation_id\": $CONVERSATION_ID, \"content\": \"Hola, soy un test E2E. ¿Cómo puedo optimizar mi negocio?\"}")

MESSAGE_ID=$(echo "$MSG_RESP" | jq -r '.messageId')
echo "✓ Message ID: $MESSAGE_ID"

# 4. Poll messages
echo ""
echo "4. Polling messages (GET)..."
sleep 3
GET_RESP=$(curl -s -X GET "$BASE_URL/chatwoot/conversations/$CONVERSATION_ID/messages" \
  -H "Content-Type: application/json")

MSG_COUNT=$(echo "$GET_RESP" | jq -r '.count')
echo "✓ Messages retrieved: $MSG_COUNT"

echo ""
echo "========== TEST COMPLETE =========="
echo "Contact ID: $CONTACT_ID"
echo "Conversation ID: $CONVERSATION_ID"
echo "Message ID: $MESSAGE_ID"
echo ""
echo "Full response:"
echo "$GET_RESP" | jq .
