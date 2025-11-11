import express from 'express';
import cors from 'cors';
import fetch from 'node-fetch';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';
import helmet from 'helmet';
import compression from 'compression';
import crypto from 'crypto';

dotenv.config({ path: './backend/.env' });

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.join(__dirname, '..');

const app = express();
const PORT = process.env.PORT || 3003;

// Middleware
app.use(cors({
  origin: '*', // ajustar a dominio permitido en producción
  methods: ['GET','POST','OPTIONS'],
  allowedHeaders: ['Content-Type','api_access_token']
}));
app.use(helmet({
  contentSecurityPolicy: false,
  crossOriginEmbedderPolicy: false
}));
app.use(compression());
app.use(express.json({ limit: '256kb' }));

// Configuración de Chatwoot
const requireEnv = (key, fallback = undefined) => {
  if (process.env[key]) return process.env[key];
  if (fallback !== undefined) return fallback;
  console.warn(`[WARN] Missing ENV ${key}`);
  return '';
};

const CHATWOOT_URL = requireEnv('CHATWOOT_URL','https://chatwoot.scaie.com.mx');
const CHATWOOT_TOKEN = requireEnv('CHATWOOT_TOKEN');
const ACCOUNT_ID = requireEnv('ACCOUNT_ID','1');
// Permitir configurar el inbox numérico por ENV (evitar hardcode 1)
const INBOX_ID = parseInt(requireEnv('INBOX_ID', '1'), 10) || 1;
const INBOX_IDENTIFIER = requireEnv('INBOX_IDENTIFIER','');
const USER_IDENTITY_KEY = requireEnv('USER_IDENTITY_KEY','');

const chatwootHeaders = {
  'Content-Type': 'application/json',
  'api_access_token': CHATWOOT_TOKEN,
};

// Función auxiliar con timeout
const fetchWithTimeout = async (url, options = {}, timeoutMs = 8000) => {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(url, {
      ...options,
      signal: controller.signal,
    });
    clearTimeout(timeoutId);
    return response;
  } catch (error) {
    clearTimeout(timeoutId);
    throw error;
  }
};

/**
 * POST /api/chatwoot/contacts
 * Crear contacto en Chatwoot
 */
app.post('/api/chatwoot/contacts', async (req, res) => {
  try {
    const { name, email } = req.body;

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
        ...((actualPhone) && { phone_number: actualPhone }),
        source: 'SCAIE Web',
        createdAt: new Date().toISOString(),
      },
    };

    console.log('[POST /contacts] Creating contact:', payload.name);

    let response = await fetchWithTimeout(
      `${CHATWOOT_URL}/api/v1/accounts/${ACCOUNT_ID}/contacts`,
      {
        method: 'POST',
        headers: chatwootHeaders,
        body: JSON.stringify(payload),
      }
    );

    // Si da 422 (p. ej., email duplicado), intentar recuperar contacto existente por email
    if (!response.ok) {
      const errorText = await response.text();
      console.error('[POST /contacts] Chatwoot error:', response.status, errorText);
      if (response.status === 422 && email) {
        try {
          console.log('[POST /contacts] Attempting upsert: searching existing contact by email');
          const searchResp = await fetchWithTimeout(
            `${CHATWOOT_URL}/api/v1/accounts/${ACCOUNT_ID}/contacts/search?q=${encodeURIComponent(email.trim())}`,
            { headers: chatwootHeaders }
          );
          if (searchResp.ok) {
            const searchData = await searchResp.json();
            const found = (searchData.payload?.data || searchData.data || []).find(c => (c.email || '').toLowerCase() === email.trim().toLowerCase());
            if (found?.id) {
              console.log('[POST /contacts] Upsert hit: returning existing contact id', found.id);
              return res.json({ success: true, contactId: found.id, data: { contact: found, upsert: true } });
            }
          } else {
            const t = await searchResp.text();
            console.warn('[POST /contacts] Search by email failed:', searchResp.status, t);
          }
        } catch (e) {
          console.warn('[POST /contacts] Upsert search error:', e.message);
        }
      }
      return res.status(response.status).json({
        error: 'Chatwoot API error',
        status: response.status,
        details: errorText,
      });
    }

    const data = await response.json();
    const contactId = data.payload?.contact?.id || data.contact?.id;

    console.log('[POST /contacts] Success:', contactId);

    return res.json({
      success: true,
      contactId: contactId,
      data: data,
    });
  } catch (error) {
    console.error('[POST /contacts] Error:', error.message);
    res.status(500).json({ error: error.message });
  }
});

/**
 * POST /api/chatwoot/conversations
 * Crear conversación en Chatwoot
 */
app.post('/api/chatwoot/conversations', async (req, res) => {
  try {
    const { contact_id, source_id } = req.body;

    if (!contact_id) {
      return res.status(400).json({ error: 'contact_id is required' });
    }

    // Generar un source_id numérico único (requerido para WhatsApp inbox)
    // Formato: timestamp sin puntos (15 dígitos máximo)
    const uniqueSourceId = source_id || `${Date.now()}`.substring(0, 15);

    console.log('[POST /conversations] Creating for contact:', contact_id, '| source_id:', uniqueSourceId);

    const response = await fetchWithTimeout(
      `${CHATWOOT_URL}/api/v1/accounts/${ACCOUNT_ID}/conversations`,
      {
        method: 'POST',
        headers: chatwootHeaders,
        body: JSON.stringify({
          source_id: uniqueSourceId,
          inbox_id: INBOX_ID,
          contact_id: parseInt(contact_id, 10),
        }),
      }
    );

    if (!response.ok) {
      const errorText = await response.text();
      console.error('[POST /conversations] Chatwoot error:', response.status, errorText);
      return res.status(response.status).json({
        error: 'Chatwoot API error',
        status: response.status,
        details: errorText,
      });
    }

    const data = await response.json();
    const conversationId = data.id || data.payload?.conversation?.id || data.conversation?.id;

    console.log('[POST /conversations] Success:', conversationId);

    return res.json({
      success: true,
      conversationId: conversationId,
      sourceId: uniqueSourceId,
      data: data,
    });
  } catch (error) {
    console.error('[POST /conversations] Error:', error.message);
    res.status(500).json({ error: error.message });
  }
});

/**
 * POST /api/chatwoot/messages
 * Enviar mensaje a conversación en Chatwoot
 */
app.post('/api/chatwoot/messages', async (req, res) => {
  try {
    const { conversation_id, content } = req.body;

    if (!conversation_id || !content) {
      return res.status(400).json({ error: 'conversation_id and content are required' });
    }

    console.log('[POST /messages] Sending to conversation:', conversation_id, '| Content:', content.substring(0, 50));

    const response = await fetchWithTimeout(
      `${CHATWOOT_URL}/api/v1/accounts/${ACCOUNT_ID}/conversations/${conversation_id}/messages`,
      {
        method: 'POST',
        headers: chatwootHeaders,
        body: JSON.stringify({
          content: content,
          message_type: 0, // incoming
        }),
      }
    );

    if (!response.ok) {
      const errorText = await response.text();
      console.error('[POST /messages] Chatwoot error:', response.status, errorText);
      return res.status(response.status).json({
        error: 'Chatwoot API error',
        status: response.status,
      });
    }

    const data = await response.json();
    const messageId = data.id || data.payload?.message?.id || data.message?.id;

    console.log('[POST /messages] Success:', messageId);

    return res.json({
      success: true,
      messageId: messageId,
      data: data,
    });
  } catch (error) {
    console.error('[POST /messages] Error:', error.message);
    res.status(500).json({ error: error.message });
  }
});

/**
 * GET /api/chatwoot/conversations/:conversation_id/messages
 * Obtener mensajes de una conversación de Chatwoot
 */
app.get('/api/chatwoot/conversations/:conversation_id/messages', async (req, res) => {
  try {
    const { conversation_id } = req.params;

    if (!conversation_id) {
      return res.status(400).json({ error: 'conversation_id is required' });
    }

    console.log('[GET /conversations/:id/messages] Fetching messages for conversation:', conversation_id);

    const response = await fetchWithTimeout(
      `${CHATWOOT_URL}/api/v1/accounts/${ACCOUNT_ID}/conversations/${conversation_id}/messages`,
      {
        method: 'GET',
        headers: chatwootHeaders,
      }
    );

    if (!response.ok) {
      const errorText = await response.text();
      console.error('[GET /messages] Chatwoot error:', response.status, errorText);
      return res.status(response.status).json({
        error: 'Chatwoot API error',
        status: response.status,
        details: errorText,
      });
    }

    const data = await response.json();
    const messages = data.payload || [];

    console.log('[GET /messages] Success: retrieved', messages.length, 'messages');

    return res.json({
      success: true,
      messages: messages,
      count: messages.length,
      data: data,
    });
  } catch (error) {
    console.error('[GET /messages] Error:', error.message);
    res.status(500).json({ error: error.message });
  }
});

/**
 * GET /api/chatwoot/conversations
 * Listar conversaciones por contact_id (proxy a Chatwoot)
 */
app.get('/api/chatwoot/conversations', async (req, res) => {
  try {
    const { contact_id } = req.query;
    if (!contact_id) {
      return res.status(400).json({ error: 'contact_id is required' });
    }

    console.log('[GET /conversations] Listing for contact:', contact_id);

    const url = `${CHATWOOT_URL}/api/v1/accounts/${ACCOUNT_ID}/contacts/${contact_id}/conversations`;
    const response = await fetchWithTimeout(url, { headers: chatwootHeaders });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('[GET /conversations] Chatwoot error:', response.status, errorText);
      return res.status(response.status).json({
        error: 'Chatwoot API error',
        status: response.status,
        details: errorText,
      });
    }

    const data = await response.json();
    const conversations = data.payload?.conversations || data.conversations || data || [];
    return res.json({ success: true, conversations, count: conversations.length });
  } catch (error) {
    console.error('[GET /conversations] Error:', error.message);
    res.status(500).json({ error: error.message });
  }
});

/**
 * GET /api/chatwoot/contacts/:contact_id/conversations
 * Alternative route with path parameters (matching the API pattern)
 */
app.get('/api/chatwoot/contacts/:contact_id/conversations', async (req, res) => {
  try {
    const { contact_id } = req.params;
    if (!contact_id) {
      return res.status(400).json({ error: 'contact_id is required' });
    }

    console.log('[GET /contacts/:contact_id/conversations] Listing for contact:', contact_id);

    const url = `${CHATWOOT_URL}/api/v1/accounts/${ACCOUNT_ID}/contacts/${contact_id}/conversations`;
    const response = await fetchWithTimeout(url, { headers: chatwootHeaders });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('[GET /contacts/:contact_id/conversations] Chatwoot error:', response.status, errorText);
      return res.status(response.status).json({
        error: 'Chatwoot API error',
        status: response.status,
        details: errorText,
      });
    }

    const data = await response.json();
    const conversations = data.payload?.conversations || data.conversations || data || [];
    return res.json({ success: true, conversations, count: conversations.length });
  } catch (error) {
    console.error('[GET /contacts/:contact_id/conversations] Error:', error.message);
    res.status(500).json({ error: error.message });
  }
});

/**
 * POST /api/chatwoot/webhook
 * Webhook para recibir mensajes de Chatwoot (respuestas de agentes)
 * Chatwoot enviará un POST aquí cuando un agente responda un mensaje
 */
app.post('/api/chatwoot/webhook', (req, res) => {
  try {
    const data = req.body;
    
    console.log('[WEBHOOK] Received webhook event:', data.event_type);
    console.log('[WEBHOOK] Payload:', JSON.stringify(data, null, 2));
    
    // Tipos de eventos que pueden llegar:
    // - message.created (nuevo mensaje)
    // - conversation.status_changed
    // - conversation.updated
    
    if (data.event_type === 'message.created') {
      const message = data.data;
      console.log('[WEBHOOK] New message:', {
        id: message.id,
        conversation_id: message.conversation_id,
        message_type: message.message_type,
        sender: message.sender?.name || 'Unknown',
        content: message.content?.substring(0, 50),
      });
    }
    
    // Responder rápido para que Chatwoot no reintente
    res.status(200).json({ success: true });
  } catch (error) {
    console.error('[WEBHOOK] Error:', error.message);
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

/**
 * GET /api/chatwoot/diagnostics
 * Verifica conectividad y credenciales contra Chatwoot (solo GET)
 */
app.get('/api/chatwoot/diagnostics', async (req, res) => {
  try {
    // Endpoint ligero: listar inboxes del account
    const url = `${CHATWOOT_URL}/api/v1/accounts/${ACCOUNT_ID}/inboxes`;
    const response = await fetchWithTimeout(url, { headers: chatwootHeaders }, 6000);
    const text = await response.text();
    let info = null;
    try { info = JSON.parse(text); } catch (_) {}

    if (!response.ok) {
      return res.status(response.status).json({
        ok: false,
        status: response.status,
        reason: 'Chatwoot responded with error',
        body: text?.slice(0, 400),
      });
    }

    const count = Array.isArray(info) ? info.length : (info?.payload?.length || 0);
    return res.json({ ok: true, status: response.status, inboxCount: count });
  } catch (error) {
    return res.status(500).json({ ok: false, error: error.message });
  }
});

/**
 * POST /api/chatwoot/identity
 * Genera identifier_hash para Secure Mode del widget
 * body: { identifier: string }
 */
app.post('/api/chatwoot/identity', (req, res) => {
  try {
    const { identifier } = req.body || {};
    if (!identifier) {
      return res.status(400).json({ error: 'identifier is required' });
    }
    if (!USER_IDENTITY_KEY) {
      return res.status(500).json({ error: 'USER_IDENTITY_KEY not configured on server' });
    }
    const hmac = crypto
      .createHmac('sha256', USER_IDENTITY_KEY)
      .update(identifier)
      .digest('hex');
    return res.json({ identifier, identifier_hash: hmac });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// Servir frontend compilado
const distPath = path.join(projectRoot, 'dist');
const isDist = fs.existsSync(distPath);

console.log(`\n📁 Checking for dist: ${distPath}`);
console.log(`✓ Dist exists: ${isDist}\n`);

// Ordenar middleware y rutas correctamente:
// 1. Middleware (CORS, JSON)
// 2. API routes (específicas)
// 3. Static files (serve dist)
// 4. Fallback para React Router

// Ya hemos definido todas las rutas API arriba ✓

if (isDist) {
  // Producción - servir archivos compilados
  app.use(express.static(distPath));

  // Fallback para React Router (después de static)
  app.get('*', (req, res) => {
    const indexPath = path.join(distPath, 'index.html');
    res.sendFile(indexPath, (err) => {
      if (err) {
        console.error('Error serving index.html:', err);
        res.status(404).json({ error: 'Not found' });
      }
    });
  });
} else {
  // Desarrollo - redirigir a Vite
  app.get('*', (req, res) => {
    res.status(200).json({
      message: 'Frontend is served by Vite dev server',
      instruction: 'Run: npm run dev (in another terminal)',
    });
  });
}

// Error handling
app.use((req, res, next) => {
  res.status(404).json({ error: 'Not Found', path: req.originalUrl });
});

app.use((err, req, res, next) => {
  console.error('Server error:', err);
  if (err.name === 'AbortError') {
    return res.status(504).json({ error: 'Upstream timeout' });
  }
  res.status(500).json({
    error: 'Internal Server Error',
    message: err.message,
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`\n✓ SCAIE Server running on http://localhost:${PORT}`);
  console.log(`  Frontend: http://localhost:${PORT}`);
  console.log(`  Backend API: http://localhost:${PORT}/api`);
  console.log(`  Chatwoot URL: ${CHATWOOT_URL}`);
  console.log(`  Account ID: ${ACCOUNT_ID}`);
  console.log(`  Inbox ID: ${INBOX_ID}`);
  console.log(`  Inbox Identifier: ${INBOX_IDENTIFIER}\n`);
});
