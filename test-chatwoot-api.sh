#!/bin/bash

# Script para testear que Chatwoot API funciona correctamente

CHATWOOT_URL="https://chatwoot.scaie.com.mx"
API_TOKEN="eLDcdQegUGSQnHDX3cbBKGEp"
ACCOUNT_ID="1"

echo "Probando conexion a Chatwoot API..."
echo "URL: $CHATWOOT_URL"
echo "Account ID: $ACCOUNT_ID"
echo ""

# Test 1: Crear contacto
echo "Test 1: Crear contacto"
echo "=========================="

RESPONSE=$(curl -s -X POST \
  "$CHATWOOT_URL/api/v1/accounts/$ACCOUNT_ID/contacts" \
  -H "Content-Type: application/json" \
  -H "api_access_token: $API_TOKEN" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "custom_attributes": {
      "acceptedPrivacy": true,
      "createdAt": "'$(date -u +'%Y-%m-%dT%H:%M:%SZ')'",
      "source": "inicio.scaie.com.mx"
    }
  }')

echo "Response:"
echo "$RESPONSE" | jq '.' 2>/dev/null || echo "$RESPONSE"

# Extraer contact ID si funciona
CONTACT_ID=$(echo "$RESPONSE" | jq '.contact.id' 2>/dev/null)

if [ "$CONTACT_ID" != "null" ] && [ ! -z "$CONTACT_ID" ]; then
  echo ""
  echo "Contacto creado exitosamente con ID: $CONTACT_ID"
  echo ""
  
  # Test 2: Crear conversacion
  echo "Test 2: Crear conversacion"
  echo "==========================="
  
  CONV_RESPONSE=$(curl -s -X POST \
    "$CHATWOOT_URL/api/v1/accounts/$ACCOUNT_ID/conversations" \
    -H "Content-Type: application/json" \
    -H "api_access_token: $API_TOKEN" \
    -d '{
      "contact_id": '$CONTACT_ID',
      "inbox_id": 1
    }')
  
  echo "Response:"
  echo "$CONV_RESPONSE" | jq '.' 2>/dev/null || echo "$CONV_RESPONSE"
  
  CONVERSATION_ID=$(echo "$CONV_RESPONSE" | jq '.conversation.id' 2>/dev/null)
  
  if [ "$CONVERSATION_ID" != "null" ] && [ ! -z "$CONVERSATION_ID" ]; then
    echo ""
    echo "Conversacion creada exitosamente con ID: $CONVERSATION_ID"
    echo ""
    
    # Test 3: Enviar mensaje
    echo "Test 3: Enviar mensaje"
    echo "======================"
    
    MSG_RESPONSE=$(curl -s -X POST \
      "$CHATWOOT_URL/api/v1/accounts/$ACCOUNT_ID/conversations/$CONVERSATION_ID/messages" \
      -H "Content-Type: application/json" \
      -H "api_access_token: $API_TOKEN" \
      -d '{
        "content": "Hola, este es un mensaje de prueba",
        "message_type": 0
      }')
    
    echo "Response:"
    echo "$MSG_RESPONSE" | jq '.' 2>/dev/null || echo "$MSG_RESPONSE"
    
    MESSAGE_ID=$(echo "$MSG_RESPONSE" | jq '.message.id' 2>/dev/null)
    
    if [ "$MESSAGE_ID" != "null" ] && [ ! -z "$MESSAGE_ID" ]; then
      echo ""
      echo "Mensaje enviado exitosamente con ID: $MESSAGE_ID"
      echo ""
      echo "TODOS LOS TESTS PASARON - API FUNCIONA CORRECTAMENTE"
    else
      echo ""
      echo "ERROR: Fallo al enviar mensaje"
    fi
  else
    echo ""
    echo "ERROR: Fallo al crear conversacion"
  fi
else
  echo ""
  echo "ERROR: Fallo al crear contacto"
fi
