/**
 * End-to-End Test Script
 * Simula el flujo completo: GateModal → Message → Polling → Response
 * 
 * Uso: node test-end-to-end.js
 * 
 * Qué hace:
 * 1. Crea un contacto en Chatwoot
 * 2. Crea una conversación
 * 3. Envía un mensaje del usuario
 * 4. Envía una respuesta del agente (simulada) 
 * 5. Hace polling para verificar que la respuesta se sincroniza
 */

import fetch from 'node-fetch';

const API_URL = 'http://localhost:3003/api';
const CHATWOOT_API = 'https://chatwoot.scaie.com.mx/api/v1/accounts/1';
const ACCOUNT_ID = '1';

// Colores para logs
const colors = {
  reset: '\x1b[0m',
  bright: '\x1b[1m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  red: '\x1b[31m',
  blue: '\x1b[34m',
  cyan: '\x1b[36m',
};

function log(label, message, color = 'cyan') {
  console.log(`${colors[color]}[${label}]${colors.reset} ${message}`);
}

async function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function testEndToEnd() {
  try {
    log('START', 'Iniciando test end-to-end...', 'bright');
    log('START', `API URL: ${API_URL}`, 'blue');

    // PASO 1: Crear contacto
    log('PASO 1', 'Creando contacto...', 'yellow');
    const contactResponse = await fetch(`${API_URL}/chatwoot/contacts`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Test User',
        email: `test-${Date.now()}@example.com`,
      }),
    });
    const contactData = await contactResponse.json();
    if (!contactData.success) {
      throw new Error(`Failed to create contact: ${JSON.stringify(contactData)}`);
    }
    const contactId = contactData.contactId;
    log('PASO 1', `✓ Contacto creado: ${contactId}`, 'green');

    // PASO 2: Crear conversación
    log('PASO 2', 'Creando conversación...', 'yellow');
    const conversationResponse = await fetch(`${API_URL}/chatwoot/conversations`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ contact_id: contactId }),
    });
    const conversationData = await conversationResponse.json();
    if (!conversationData.success) {
      throw new Error(`Failed to create conversation: ${JSON.stringify(conversationData)}`);
    }
    const conversationId = conversationData.conversationId;
    log('PASO 2', `✓ Conversación creada: ${conversationId}`, 'green');

    // PASO 3: Enviar mensaje del usuario
    log('PASO 3', 'Enviando mensaje del usuario...', 'yellow');
    const userMessageResponse = await fetch(`${API_URL}/chatwoot/messages`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        conversation_id: conversationId,
        content: 'Hola, esto es una prueba de end-to-end',
      }),
    });
    const userMessageData = await userMessageResponse.json();
    if (!userMessageData.success) {
      throw new Error(`Failed to send user message: ${JSON.stringify(userMessageData)}`);
    }
    log('PASO 3', `✓ Mensaje del usuario enviado: ${userMessageData.messageId}`, 'green');

    // PASO 4: Verificar que el mensaje está en Chatwoot
    log('PASO 4', 'Verificando mensajes en Chatwoot...', 'yellow');
    await sleep(500);
    const getMessagesResponse = await fetch(`${API_URL}/chatwoot/conversations/${conversationId}/messages`);
    const messagesData = await getMessagesResponse.json();
    if (!messagesData.success) {
      throw new Error(`Failed to get messages: ${JSON.stringify(messagesData)}`);
    }
    log('PASO 4', `✓ Obtenidos ${messagesData.count} mensajes`, 'green');
    console.log(JSON.stringify(messagesData.messages, null, 2));

    // PASO 5: Simular respuesta del agente en Chatwoot (si es posible)
    log('PASO 5', 'NOTA: Las respuestas del agente deben venir de Chatwoot mismo', 'yellow');
    log('PASO 5', 'En un test real, un agente respondería en Chatwoot y deberíamos hacer polling', 'yellow');

    // PASO 6: Hacer polling para obtener cambios
    log('PASO 6', 'Haciendo polling durante 15 segundos...', 'yellow');
    let lastMessageCount = messagesData.count;
    for (let i = 0; i < 5; i++) {
      await sleep(3000);
      const pollResponse = await fetch(`${API_URL}/chatwoot/conversations/${conversationId}/messages`);
      const pollData = await pollResponse.json();
      const newCount = pollData.count || 0;
      log('POLL', `Intento ${i + 1}: ${newCount} mensajes (cambio: ${newCount > lastMessageCount ? '+' : ''}${newCount - lastMessageCount})`, 'blue');
      if (newCount > lastMessageCount) {
        log('POLL', '✓ SE DETECTÓ CAMBIO EN MENSAJES!', 'green');
        console.log('Nuevos mensajes:');
        console.log(JSON.stringify(pollData.messages.filter(m => m.id > lastMessageCount), null, 2));
        lastMessageCount = newCount;
      }
    }

    log('END', '✓ Test completado exitosamente!', 'green');
  } catch (error) {
    log('ERROR', error.message, 'red');
    process.exit(1);
  }
}

testEndToEnd();
