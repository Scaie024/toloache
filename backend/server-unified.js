import express from 'express';
import cors from 'cors';
import fetch from 'node-fetch';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';

dotenv.config({ path: './backend/.env' });

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
// Apuntar a la raíz del proyecto (una carpeta arriba)
const projectRoot = path.join(__dirname, '..');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Configuración de Chatwoot (sin token por defecto)
const CHATWOOT_URL = process.env.CHATWOOT_URL || 'https://chatwoot.scaie.com.mx';
const CHATWOOT_TOKEN = process.env.CHATWOOT_TOKEN || '';
const ACCOUNT_ID = process.env.ACCOUNT_ID || '1';

if (!CHATWOOT_TOKEN) {
  console.warn('[WARN] CHATWOOT_TOKEN is not set. Configure backend/.env to enable Chatwoot API calls.');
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

    const payload = {
      name: name.trim(),
      ...(email && { email: email.trim() }),
      custom_attributes: {
        ...custom_attributes,
        createdAt: new Date().toISOString(),
        source: 'SCAIE Web',
      },
    };

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 5000); // 5 second timeout
    
    const response = await fetch(
      `${CHATWOOT_URL}/api/v1/accounts/${ACCOUNT_ID}/contacts`,
      {
        method: 'POST',
        headers: chatwootHeaders,
        body: JSON.stringify(payload),
        signal: controller.signal,
      }
    );
    clearTimeout(timeoutId);

    if (!response.ok) {
      const errorText = await response.text();
      console.error('Chatwoot error:', errorText);
      return res.status(response.status).json({
        error: `Chatwoot API Error: ${response.status}`,
        details: errorText,
      });
    }

    const data = await response.json();
    const contact = data.payload?.contact || data.contact;
    return res.json({
      success: true,
      contactId: contact?.id,
      contact: contact,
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

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 5000); // 5 second timeout
    
    const response = await fetch(
      `${CHATWOOT_URL}/api/v1/accounts/${ACCOUNT_ID}/conversations`,
      {
        method: 'POST',
        headers: chatwootHeaders,
        body: JSON.stringify({
          contact_id,
          inbox_id,
        }),
        signal: controller.signal,
      }
    );
    clearTimeout(timeoutId);

    if (!response.ok) {
      const errorText = await response.text();
      console.error('Chatwoot error:', errorText);
      return res.status(response.status).json({
        error: `Chatwoot API Error: ${response.status}`,
        details: errorText,
      });
    }

    const data = await response.json();
    const conversation = data.payload?.conversation || data.conversation;
    return res.json({
      success: true,
      conversationId: conversation?.id,
      conversation: conversation,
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
    const message = data.payload?.message || data.message;
    return res.json({
      success: true,
      messageId: message?.id,
      message: message,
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
    const conversations = data.payload?.conversations || data.conversations || [];
    return res.json({
      success: true,
      conversations: conversations,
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

// En desarrollo, servir desde el servidor Vite
// En producción, servir archivos compilados
const distPath = path.join(projectRoot, 'dist');
const isDist = fs.existsSync(distPath);

console.log(`\n📁 Checking for dist: ${distPath}`);
console.log(`✓ Dist exists: ${isDist}\n`);

if (isDist) {
  // Producción - servir archivos compilados
  app.use(express.static(distPath));
  
  // Fallback para React Router - servir index.html para todas las rutas no-API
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
  // Desarrollo - redirigir al servidor Vite
  app.get('*', (req, res) => {
    res.status(200).json({
      message: 'Frontend is served by Vite dev server on http://localhost:3000',
      note: 'In production, build with: npm run build',
      instruction: 'Run: npm run dev (in another terminal) to start Vite dev server'
    });
  });
}

// Error handling
app.use((err, req, res, next) => {
  console.error('Server error:', err);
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
  console.log(`  Account ID: ${ACCOUNT_ID}\n`);
});
