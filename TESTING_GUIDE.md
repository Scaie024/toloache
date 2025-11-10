# Testing Guide - scAIe Landing + Chatwoot

## ✅ Flujo de Testing Completo

### 1. Verificar que está corriendo
```bash
# Terminal 1 - Vite Dev Server
cd /Users/arturopinzon/Desktop/gordofobico
npm run dev
# Debe decir: ➜ Local: http://localhost:3001/

# Terminal 2 - Cloudflare Tunnel (en otro terminal)
cloudflared tunnel run --token eyJhIjoiYTFmNmQxMTdiMDJjZmU0YmU3Zjg0M2FiZTI0MDc1NmUiLCJ0IjoiOWNjMDg0ZDgtNjY2ZS00ZDY3LTk4OTEtYzJjYmY4OTcxNWI2IiwicyI6IlpqUmtZak0wT0RZdFlqQmlNaTAwWWpFekxUZ3lOVFV0TWpsbE1EaGxOR1UxWkdZNSJ9
# Debe decir: Updated to new configuration... service: http://localhost:3001
```

### 2. Abrir la página
- **Local**: http://localhost:3001
- **Producción**: https://inicio.scaie.com.mx (via Cloudflare Tunnel)

### 3. Test del Gate Modal

**Paso 1: Verificar que aparece el modal**
- [ ] Recargo la página (sin localStorage)
- [ ] Ver modal: "Activa tu chat"
- [ ] Ver campo nombre con placeholder "Tu nombre o alias"
- [ ] Ver campo email opcional
- [ ] Ver checkbox privacidad
- [ ] Ver botón "Activar chat" deshabilitado

**Paso 2: Validaciones**
- [ ] Click "Activar chat" sin nombre → Error: "El nombre es requerido"
- [ ] Click "Activar chat" sin checkbox → Error: "Debes aceptar la privacidad"
- [ ] Llenar nombre pero no checkbox → Error
- [ ] Llenar nombre + checkbox → Funciona

**Paso 3: Crear Contacto en Chatwoot**
- [ ] Ingresar nombre: "Test User"
- [ ] Ingresar email: "test@example.com"
- [ ] Aceptar privacidad
- [ ] Click "Activar chat"
- [ ] Loading: "Activando..."
- [ ] Modal desaparece
- [ ] Chat aparece
- [ ] **Verificar en Chatwoot**: 
  - [ ] Ir a https://chatwoot.scaie.com.mx
  - [ ] Admin → Conversations
  - [ ] Buscar "Test User"
  - [ ] Ver que existe el contacto
  - [ ] custom_attributes con acceptedPrivacy: true

### 4. Test del Chat

**Paso 1: Interfaz Visual**
- [ ] Ver titulo "Conversa con scAI."
- [ ] Ver subtítulo explicativo
- [ ] Ver burbujas vacías (sin mensajes)
- [ ] Ver input "Escribe tu mensaje aquí..."
- [ ] Ver botón "Enviar"
- [ ] Ver chips: "Agendar 15 min", "Ver costos", "¿Me aplica?", "Explorar casos"

**Paso 2: Mensaje de Bienvenida**
- [ ] Esperar 1 segundo
- [ ] Aparece burbuja bot: "¡Hola Test User! Soy scAI..."
- [ ] Texto aparece en burbuja blanca con borde negro

**Paso 3: Enviar Mensaje**
- [ ] Escribir: "Hola, tengo una pregunta"
- [ ] Click "Enviar" (o Enter)
- [ ] Mensaje aparece en burbuja negra (user)
- [ ] Loading: "Enviando..."
- [ ] Después de 1s, aparece respuesta bot
- [ ] Input se limpia
- [ ] Scroll automático al final
- [ ] **Verificar en Chatwoot**:
  - [ ] Ir a conversación "Test User"
  - [ ] Ver mensaje enviado: "Hola, tengo una pregunta"
  - [ ] Ver respuesta bot: "Entiendo tu mensaje..."

**Paso 4: LocalStorage**
- [ ] Abrir Dev Tools (F12) → Application → Local Storage
- [ ] Ver `chatwoot_contact`: {contactId, name, email, activatedAt}
- [ ] Ver `chat_{contactId}`: {messages, conversationId, lastUpdated}
- [ ] Refrescar página (F5)
- [ ] Modal NO aparece (contacto ya registrado)
- [ ] Chat sigue ahí con historial
- [ ] Escribir nuevo mensaje
- [ ] Se agrega al historial anterior

### 5. Test de Chips

**Chip: "Agendar 15 min"**
- [ ] Click en chip
- [ ] Aparece mensaje bot: "Perfecto, vamos a agendar..."
- [ ] Pide email
- [ ] Response metadata: {action: 'agendar', type: 'request_email'}

**Chip: "Ver costos"**
- [ ] Click en chip
- [ ] Aparece mensaje bot con tabla de precios:
  - Escalados(2): $12k/mes
  - Agente+: $15k único
  - Workshop: $5k
- [ ] Menciona descuentos
- [ ] Response metadata: {action: 'costos', type: 'info'}

**Chip: "¿Me aplica?"**
- [ ] Click en chip
- [ ] Aparece: "Vamos a hacer un diagnóstico rápido..."
- [ ] Pregunta 1: "¿Cuál es tu proceso clave?"
- [ ] Response metadata: {action: 'diagnostico', type: 'diagnostic_start', step: 1}

**Chip: "Explorar casos"**
- [ ] Click en chip
- [ ] Aparece mensaje bot con 3 casos:
  - Telco: ROI 250%
  - Retail: ROI 280%
  - B2B: ROI 200%
- [ ] Response metadata: {action: 'casos', type: 'info'}

### 6. Test del Header

**Desktop:**
- [ ] Logo "scAIe" a la izquierda
- [ ] Nav: Inicio, Escalados(2), Agente+, Workshop, Casos de Uso
- [ ] "Legales" a la derecha
- [ ] Hover links: underline verde suave
- [ ] Click logo: modal reaparece, chat se resetea ❌ (TODO)

**Mobile (en Dev Tools - iPhone):**
- [ ] Logo "scAIe" a la izquierda
- [ ] Hamburguesa a la derecha
- [ ] Nav links desaparecen
- [ ] Click hamburguesa: aparece panel lateral
- [ ] Links en panel, vertical, grandes
- [ ] Click link: panel cierra

### 7. Test de Legales Modal

- [ ] Click "Legales" en header
- [ ] Modal aparece con overlay
- [ ] Ver 6 tabs: Privacidad, ARCO, Cookies, Transferencias, Retención, Seguridad
- [ ] Click cada tab: contenido cambia
- [ ] "Privacidad": Muestra texto sobre LFPDPPP
- [ ] "ARCO": Proceso solicitud > verificación > respuesta
- [ ] "Cookies": Necesarias, analíticas, marketing
- [ ] Click "Cerrar": modal desaparece

### 8. Test del Footer

- [ ] Scroll down en chat
- [ ] Aparece "Sobre scAIe" con descripción metodología OPT
- [ ] Ver 3 tarjetas productos:
  - Escalados(2): -40% retrabajos, +30% eficiencia
  - Agente+: Conversión >20%, costo operativo cero
  - Workshop: +25% eficiencia, quick wins
- [ ] Hover tarjetas: bg negro, texto crema
- [ ] Botones CTA: Explora, Descubre, Reserva

### 9. Test Responsivo

**Tablet (768px):**
- [ ] Chat ocupa pantalla completa
- [ ] Input flex column en mobile
- [ ] Chips wrap correctamente
- [ ] Modal 90% ancho

**Móvil (375px):**
- [ ] Chat 100% viewport
- [ ] Burbujas max-width 85%
- [ ] Header hamburguesa
- [ ] Input stacked vertical
- [ ] Scroll horizontal en chips
- [ ] Footer 1 columna

### 10. Test de Integración Chatwoot

**Verificar API Calls:**
1. Abrir Dev Tools → Network
2. Filter: XHR
3. Actuar en la página:
   - **POST /contacts** → Crear contacto (status 201)
   - **POST /conversations** → Crear conversación (status 201)
   - **POST /conversations/.../messages** → Enviar mensaje (status 201)

**Headers correctos:**
- [ ] `api_access_token: eLDcdQegUGSQnHDX3cbBKGEp` presente
- [ ] `Content-Type: application/json` presente

**Response bodies:**
- [ ] Contact: `{contact: {id, name, email, ...}}`
- [ ] Conversation: `{conversation: {id, ...}}`
- [ ] Message: `{message: {id, content, ...}}`

### 11. Test de Errores

**Simular error Chatwoot (Dev Tools - Network tab):**
- [ ] Offline: Mensajes se guardan localmente
- [ ] Throttle a 3G lento: Timeout graceful
- [ ] API token inválido: Error claro en console

**User Errors:**
- [ ] Nombres muy largos: Sanitización OK
- [ ] Caracteres especiales <script>: Sanitizados
- [ ] Múltiples espacios: Trimmed
- [ ] Email inválido: Acepta igual (es opcional)

---

## 🎯 Checklist Final

- [ ] Vite dev server running en puerto 3001
- [ ] Cloudflare tunnel activo (4 conexiones)
- [ ] https://inicio.scaie.com.mx accesible
- [ ] https://chatwoot.scaie.com.mx accesible
- [ ] Gate modal funciona
- [ ] Chat funciona
- [ ] Todos los chips funcionan
- [ ] Chatwoot recibe contactos y mensajes
- [ ] LocalStorage persiste
- [ ] Header responsive
- [ ] Footer visible
- [ ] Legales modal funciona
- [ ] Diseño minimalista (2 colores)
- [ ] Tipografía Archivo correcta
- [ ] Mobile responsive OK

---

## 🔄 Workflow de Testing Rápido

```bash
# Terminal 1
npm run dev

# Terminal 2
cloudflared tunnel run --token [token]

# Browser
open http://localhost:3001
# o
open https://inicio.scaie.com.mx

# Test
1. Recargar sin localStorage → Modal
2. Llenar nombre + email + privacidad → Crear contacto
3. Enviar mensaje → POST a Chatwoot
4. Click chips → Respuestas templated
5. Refrescar → Historial persiste
6. Verificar en https://chatwoot.scaie.com.mx
```

---

✅ **Si todos los checks pasan, el proyecto está 100% funcional**
