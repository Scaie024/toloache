#!/bin/bash

# Test end-to-end chat flow
# POST contacto, GET conversaciones, POST mensaje, GET mensajes

set -e

BASE_URL="https://inicio.scaie.com.mx/api"
TIMESTAMP=$(date +%s)
USER_NAME="Test User $TIMESTAMP"
USER_PHONE="+5255000${TIMESTAMP:(-5)}"

echo "=================================================="
echo "Test End-to-End Chat Flow"
echo "=================================================="
echo "URL: $BASE_URL"
echo "User: $USER_NAME"
echo "Phone: $USER_PHONE"
echo ""

# Step 1: Create Contact (POST)
echo "[1/4] Creating contact..."
CONTACT_RESPONSE=$(curl -s -X POST "$BASE_URL/chatwoot/contacts" \
  -H "Content-Type: application/json" \
  -d "{
    \"name\": \"$USER_NAME\",
    \"email\": \"$USER_PHONE\",
    \"custom_attributes\": {
      \"source\": \"E2E Test\",
      \"consent\": true
    }
  }")

echo "Response: $CONTACT_RESPONSE"

CONTACT_ID=$(echo "$CONTACT_RESPONSE" | grep -o '"contactId":[0-9]*' | grep -o '[0-9]*')
echo "✓ Contact created: ID=$CONTACT_ID"
echo ""

# Step 2: Get Conversations (GET)
echo "[2/4] Getting conversations for contact..."
CONV_RESPONSE=$(curl -s -X GET "$BASE_URL/chatwoot/contacts/$CONTACT_ID/conversations" \
  -H "Content-Type: application/json")

echo "Response: $CONV_RESPONSE"

CONVERSATION_ID=$(echo "$CONV_RESPONSE" | grep -o '"conversationId":[0-9]*' | head -1 | grep -o '[0-9]*')

if [ -z "$CONVERSATION_ID" ]; then
  echo "⚠ No existing conversation. Creating new one..."
  CONV_CREATE=$(curl -s -X POST "$BASE_URL/chatwoot/conversations" \
    -H "Content-Type: application/json" \
    -d "{\"contact_id\": $CONTACT_ID}")
  
  echo "Response: $CONV_CREATE"
  CONVERSATION_ID=$(echo "$CONV_CREATE" | grep -o '"conversationId":[0-9]*' | grep -o '[0-9]*')
fi

echo "✓ Conversation ID: $CONVERSATION_ID"
echo ""

# Step 3: Send Message (POST)
echo "[3/4] Sending test message..."
MESSAGE_RESPONSE=$(curl -s -X POST "$BASE_URL/chatwoot/messages" \
  -H "Content-Type: application/json" \
  -d "{
    \"conversation_id\": $CONVERSATION_ID,
    \"content\": \"Hola, soy un test automatizado. ¿Cómo puedo optimizar mi negocio?\"
  }")

echo "Response: $MESSAGE_RESPONSE"

MESSAGE_ID=$(echo "$MESSAGE_RESPONSE" | grep -o '"messageId":[0-9]*' | grep -o '[0-9]*')
echo "✓ Message sent: ID=$MESSAGE_ID"
echo ""

# Step 4: Get Messages from Conversation (GET - simulating polling)
echo "[4/4] Polling for messages in conversation..."
sleep 2
MESSAGES_RESPONSE=$(curl -s -X GET "$BASE_URL/chatwoot/conversations/$CONVERSATION_ID/messages" \
  -H "Content-Type: application/json")

echo "Response: $MESSAGES_RESPONSE"

MESSAGE_COUNT=$(echo "$MESSAGES_RESPONSE" | grep -o '"count":[0-9]*' | grep -o '[0-9]*')
echo "✓ Total messages in conversation: $MESSAGE_COUNT"
echo ""

echo "=================================================="
echo "✓ END-TO-END TEST COMPLETE"
echo "=================================================="
echo "Contact ID: $CONTACT_ID"
echo "Conversation ID: $CONVERSATION_ID"
echo "Message ID: $MESSAGE_ID"
echo ""
echo "Now check Chatwoot dashboard to see if:"
echo "  1. Contact '$USER_NAME' was created"
echo "  2. Conversation has the test message"
echo "  3. You can respond to it"
echo ""
