import express from 'express';
import cors from 'cors';
import fetch from 'node-fetch';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3003;

// Middleware
app.use(cors());
app.use(express.json());

// Servir archivos estáticos desde dist (frontend construido)
app.use(express.static(path.join(__dirname, '../dist')));

// Configuración de Chatwoot (sin valores sensibles por defecto)
const CHATWOOT_URL = process.env.CHATWOOT_URL || 'https://chatwoot.scaie.com.mx';
const CHATWOOT_TOKEN = process.env.CHATWOOT_TOKEN || '';
const ACCOUNT_ID = process.env.ACCOUNT_ID || '1';

if (!CHATWOOT_TOKEN) {
  console.warn('[WARN] CHATWOOT_TOKEN is not set. API requests will likely fail. Configure backend/.env');
}

const chatwootHeaders = {
  'Content-Type': 'application/json',
  'api_access_token': CHATWOOT_TOKEN,
};

/**
 * POST /api/chatwoot/contacts
 * Crear o actualizar contacto en Chatwoot
 */
app.post('/api/chatwoot/contacts', async (req, res) => {
  try {
    const { name, email, custom_attributes } = req.body;

    if (!name) {
      return res.status(400).json({ error: 'Name is required' });
    }

    // Si email viene vacío o con formato de teléfono, generar email sintético
    let finalEmail = email?.trim();
    let actualPhone = null;

    if (!finalEmail) {
      // Generar email sintético basado en el nombre
      const namePart = name.toLowerCase().replace(/\s+/g, '_').substring(0, 15);
      const timestamp = Date.now();
      finalEmail = `user_${namePart}_${timestamp}@scaie.local`;
    } else if (finalEmail.match(/^\+?[\d\s\-()]+$/) && !finalEmail.includes('@')) {
      // Es un teléfono, no un email
      actualPhone = finalEmail;
      const namePart = name.toLowerCase().replace(/\s+/g, '_').substring(0, 15);
      const timestamp = Date.now();
      finalEmail = `phone_${namePart}_${timestamp}@scaie.local`;
    }

    const payload = {
      name: name.trim(),
      email: finalEmail,
      custom_attributes: {
        ...custom_attributes,
        ...(actualPhone && { phone_number: actualPhone }),
        createdAt: new Date().toISOString(),
        source: 'SCAIE Web',
      },
    };

    const response = await fetch(
      `${CHATWOOT_URL}/api/v1/accounts/${ACCOUNT_ID}/contacts`,
      {
        method: 'POST',
        headers: chatwootHeaders,
        body: JSON.stringify(payload),
      }
    );

    if (!response.ok) {
      const errorText = await response.text();
      console.error('Chatwoot error:', errorText);
      return res.status(response.status).json({
        error: `Chatwoot API Error: ${response.status}`,
        details: errorText,
      });
    }

    const data = await response.json();
    return res.json({
      success: true,
      contactId: data.contact?.id,
      contact: data.contact,
    });
  } catch (error) {
    console.error('Error creating contact:', error);
    res.status(500).json({ error: error.message });
  }
});

/**
 * POST /api/chatwoot/conversations
 * Crear conversación
 */
app.post('/api/chatwoot/conversations', async (req, res) => {
  try {
    const { contact_id, inbox_id = 1 } = req.body;

    if (!contact_id) {
      return res.status(400).json({ error: 'contact_id is required' });
    }

    const response = await fetch(
      `${CHATWOOT_URL}/api/v1/accounts/${ACCOUNT_ID}/conversations`,
      {
        method: 'POST',
        headers: chatwootHeaders,
        body: JSON.stringify({
          contact_id,
          inbox_id,
        }),
      }
    );

    if (!response.ok) {
      const errorText = await response.text();
      console.error('Chatwoot error:', errorText);
      return res.status(response.status).json({
        error: `Chatwoot API Error: ${response.status}`,
        details: errorText,
      });
    }

    const data = await response.json();
    return res.json({
      success: true,
      conversationId: data.conversation?.id,
      conversation: data.conversation,
    });
  } catch (error) {
    console.error('Error creating conversation:', error);
    res.status(500).json({ error: error.message });
  }
});

/**
 * POST /api/chatwoot/conversations/:conversationId/messages
 * Enviar mensaje
 */
app.post('/api/chatwoot/conversations/:conversationId/messages', async (req, res) => {
  try {
    const { conversationId } = req.params;
    const { content, message_type = 0 } = req.body;

    if (!content) {
      return res.status(400).json({ error: 'content is required' });
    }

    const response = await fetch(
      `${CHATWOOT_URL}/api/v1/accounts/${ACCOUNT_ID}/conversations/${conversationId}/messages`,
      {
        method: 'POST',
        headers: chatwootHeaders,
        body: JSON.stringify({
          content,
          message_type,
        }),
      }
    );

    if (!response.ok) {
      const errorText = await response.text();
      console.error('Chatwoot error:', errorText);
      return res.status(response.status).json({
        error: `Chatwoot API Error: ${response.status}`,
        details: errorText,
      });
    }

    const data = await response.json();
    return res.json({
      success: true,
      messageId: data.message?.id,
      message: data.message,
    });
  } catch (error) {
    console.error('Error sending message:', error);
    res.status(500).json({ error: error.message });
  }
});

/**
 * GET /api/chatwoot/contacts/:contactId/conversations
 * Obtener conversaciones de un contacto
 */
app.get('/api/chatwoot/contacts/:contactId/conversations', async (req, res) => {
  try {
    const { contactId } = req.params;

    const response = await fetch(
      `${CHATWOOT_URL}/api/v1/accounts/${ACCOUNT_ID}/contacts/${contactId}/conversations`,
      {
        method: 'GET',
        headers: chatwootHeaders,
      }
    );

    if (!response.ok) {
      const errorText = await response.text();
      console.error('Chatwoot error:', errorText);
      return res.status(response.status).json({
        error: `Chatwoot API Error: ${response.status}`,
        details: errorText,
      });
    }

    const data = await response.json();
    return res.json({
      success: true,
      conversations: data.conversations || [],
    });
  } catch (error) {
    console.error('Error getting conversations:', error);
    res.status(500).json({ error: error.message });
  }
});

/**
 * GET /api/health
 * Health check
 */
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Servir index.html para rutas que no son API (SPA routing)
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../dist/index.html'));
});

// Error handling
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, _next) => {
  // eslint-disable-next-line no-console
  console.error('Server error:', err);
  res.status(500).json({
    error: 'Internal Server Error',
    message: err.message,
  });
});

// Start server
// eslint-disable-next-line no-console
app.listen(PORT, () => {
  // eslint-disable-next-line no-console
  console.log(`SCAIE Backend proxy running on http://localhost:${PORT}`);
  // eslint-disable-next-line no-console
  console.log(`Chatwoot URL: ${CHATWOOT_URL}`);
  // eslint-disable-next-line no-console
  console.log(`Account ID: ${ACCOUNT_ID}`);
});
