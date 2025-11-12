/**
 * PROXY INTELIGENTE - Sirve frontend y redirige API al backend
 * Puerto 3000 - Cloudflare tunnel apunta aquí
 * 
 * Rutas:
 * GET  /  -> Sirve index.html de Vite (puerto 3004)
 * GET  /assets/* -> Sirve assets de Vite (puerto 3004)
 * POST /api/* -> Redirige a backend (puerto 3003)
 * GET  /api/* -> Redirige a backend (puerto 3003)
 */

import express from 'express';
import { createProxyMiddleware } from 'express-http-proxy';
import fetch from 'node-fetch';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = process.env.PROXY_PORT || 3000;

const VITE_URL = 'http://localhost:3004';
const BACKEND_URL = 'http://localhost:3003';

console.log(`🔄 Smart Proxy starting on port ${PORT}`);
console.log(`   → Frontend: ${VITE_URL}`);
console.log(`   → Backend: ${BACKEND_URL}`);

// Middleware
app.use(express.json());
app.use(express.static('dist'));

/**
 * API Routes -> Backend (puerto 3003)
 */
app.use('/api', createProxyMiddleware({
  target: BACKEND_URL,
  changeOrigin: true,
  pathRewrite: {
    '^/api': '/api',
  },
  onError: (err, req, res) => {
    console.error('❌ Proxy error:', err.message);
    res.status(503).json({ error: 'Backend unavailable' });
  },
}));

/**
 * Frontend -> Vite (puerto 3004)
 */
app.use('/assets', createProxyMiddleware({
  target: VITE_URL,
  changeOrigin: true,
  onError: (err, req, res) => {
    console.error('❌ Vite error:', err.message);
    res.status(503).send('Frontend unavailable');
  },
}));

/**
 * Root & SPA fallback
 */
app.get('*', async (req, res) => {
  try {
    // Intentar servir desde Vite dev
    const response = await fetch(`${VITE_URL}${req.path}`);
    if (response.ok) {
      const text = await response.text();
      res.set('Content-Type', response.headers.get('content-type') || 'text/html');
      res.send(text);
    } else {
      // Fallback a index.html (SPA)
      res.sendFile(path.join(__dirname, '../dist/index.html'));
    }
  } catch (err) {
    // Si Vite no responde, servir desde dist
    try {
      res.sendFile(path.join(__dirname, '../dist/index.html'));
    } catch (distErr) {
      res.status(503).send('Application unavailable');
    }
  }
});

app.listen(PORT, () => {
  console.log(`✅ Smart Proxy ready on http://localhost:${PORT}`);
  console.log(`   All requests will be proxied intelligently`);
});
