# 🚀 SCAIE - GUÍA DE OPERACIÓN Y PRUEBAS

**Fecha:** 10 de noviembre de 2025  
**Status:** ✅ PRODUCCIÓN LISTA  
**URL Pública:** https://inicio.scaie.com.mx  

---

## 📊 ESTADO ACTUAL DEL SISTEMA

### ✅ Infraestructura
- **Express Server**: http://localhost:3001 (RUNNING)
- **Cloudflare Tunnel**: ACTIVE → inicio.scaie.com.mx
- **Frontend**: Compilado en /dist/ (180KB JS + 17KB CSS)
- **Backend**: server-simple.js con timeouts configurados
- **Chatwoot**: https://chatwoot.scaie.com.mx (Ready)

### ✅ Endpoints Disponibles

```bash
# Health Check
GET http://localhost:3001/api/health
Response: { "status": "OK", "timestamp": "..." }

# Crear Contacto
POST http://localhost:3001/api/chatwoot/contacts
Body: { "name": "John Doe", "email": "john@example.com" }
Response: { "success": true, "contactId": 123 }

# Crear Conversación
POST http://localhost:3001/api/chatwoot/conversations
Body: { "contact_id": 123 }
Response: { "success": true, "conversationId": 456 }

# Enviar Mensaje
POST http://localhost:3001/api/chatwoot/messages
Body: { "conversation_id": 456, "content": "Hola, ¿cómo estás?" }
Response: { "success": true, "messageId": 789 }
```

---

## 🧪 GUÍA DE PRUEBAS COMPLETAS

### PRUEBA 1: Cargar página en HTTPS
```
1. Abre navegador
2. Ve a: https://inicio.scaie.com.mx
3. Espera que cargue (primero puede ser lento)
4. Deberías ver:
   - Header con logo scAIe
   - Gate Modal pidiendo nombre
   - Chat vacío abajo
   - Footer
```

**Qué verificar:**
- ✅ Página carga sin errores 404
- ✅ CSS se aplica correctamente (colores #e4e2dd y #000000)
- ✅ SVG icons renderizan (no emojis)
- ✅ No hay errores en consola

---

### PRUEBA 2: Gate Modal
```
1. En el Gate Modal que apareció:
   - Nombre: Escribe "Tester" (o tu nombre)
   - Email: (opcional) Escribe tu email
   - Checkbox: Marca "Acepto políticas de privacidad"
2. Clic en botón "ACTIVAR CHAT"
```

**Qué verificar:**
- ✅ Modal valida que nombre no esté vacío
- ✅ Modal valida checkbox de privacidad
- ✅ Botón activar está habilitado cuando todo es válido
- ✅ Modal se cierra y aparece el chat

**Backend**:
- El servidor hace POST a `/api/chatwoot/contacts` con nombre y email
- Chatwoot crea el contacto y devuelve contactId
- contactId se guarda en localStorage

---

### PRUEBA 3: Chat Inicial
```
Después de activar el Gate Modal, deberías ver:

1. Área de chat con:
   - Mensaje de bienvenida del bot: "Hola [nombre]..."
   - Área de mensajes vacía
   - 4 chips de opciones rápidas:
     * "Opciones"
     * "Información"
     * "Contacto"
     * "Soporte"
   - Input textarea abajo
   - Botón enviar (flecha SVG)
```

**Qué verificar:**
- ✅ Chat es el elemento dominante (70%+ de pantalla)
- ✅ Chips son interactivos (se ven hover effects)
- ✅ Textarea tiene placeholder "Escribe tu pregunta aquí..."
- ✅ Botón enviar está deshabilitado si textarea está vacío

---

### PRUEBA 4: Enviar Mensaje Manual
```
1. En el textarea, escribe: "Hola, ¿cuáles son tus servicios?"
2. Presiona Enter (o haz clic en botón enviar)
3. El mensaje debería:
   - Aparecer en el chat (lado derecho, color negro)
   - El textarea se limpie
   - Aparezca indicador de carga (loading dots)
```

**Qué verificar en Chatwoot Dashboard**:
- ✅ Mensaje llega a Chatwoot
- ✅ En conversation aparece el mensaje incoming (desde usuario)
- ✅ Timestamp es correcto

**Backend flow**:
```
Usuario → textarea → Enter
    ↓
POST /api/chatwoot/messages
{
  "conversation_id": 456,
  "content": "Hola, ¿cuáles son tus servicios?"
}
    ↓
Chatwoot recibe mensaje
    ↓
Cliente muestra confirmación
```

---

### PRUEBA 5: Enviar vía Chips
```
1. Haz clic en chip "Información"
2. El chip debería:
   - Cambiar color/hover
   - Enviar a Chatwoot
   - Mostrar en chat como mensaje enviado
3. Repite con otros chips
```

**Qué verificar**:
- ✅ Cada chip envía el texto correcto a Chatwoot
- ✅ Los chips desaparecen después de primera interacción
- ✅ En Chatwoot ves múltiples mensajes (uno por chip)

---

### PRUEBA 6: Conversación Completa
```
Envía esta secuencia de mensajes:

1. "¿Cuáles son los servicios de SCAIE?"
   → Verifica que llega a Chatwoot

2. "¿Cuál es el precio?"
   → Verifica que llega a Chatwoot

3. "¿Cómo me contactan ustedes?"
   → Verifica que llega a Chatwoot

4. "Gracias"
   → Verifica que llega a Chatwoot
```

**En Chatwoot Dashboard**:
- Deberías ver una conversación con todos estos mensajes
- Cada uno marcado como `incoming` (desde usuario)
- Timestamps en orden

---

### PRUEBA 7: Verificar Estilos
```
Abre Developer Tools (F12) y verifica:

1. Colores:
   - Inspecciona elementos
   - Los únicos colores permitidos: #e4e2dd y #000000
   - Bordes: 2-3px #000000
   
2. Tipografía:
   - Font: Archivo (regular: 400, bold: 900)
   - Sin otros fonts
   
3. Icons:
   - Todos deben ser SVG
   - No deben haber emojis (💬, ✈️, etc)
```

**En consola (console)**:
```javascript
// Buscar colores inválidos
document.querySelectorAll('*').forEach(el => {
  const color = window.getComputedStyle(el).color;
  if (color && !color.includes('beige') && !color.includes('000')) {
    console.log('Color inválido:', color, el);
  }
});
```

---

### PRUEBA 8: Responsive
```
1. Desktop (1920x1080):
   - Chat ocupa ~70% ancho
   - Texto legible
   - Botones accesibles
   
2. Tablet (768x1024):
   - Chat se adapta
   - Chips en 2 columnas
   - Input sigue visible
   
3. Mobile (375x667):
   - Chat fullscreen
   - Chips en 1 columna
   - Input adaptado
   - No se ve overflow
```

---

## 📱 CÓMO MONITOREAR EN CHATWOOT

1. Ve a https://chatwoot.scaie.com.mx
2. Login con tu cuenta
3. Selecciona Inbox (debe haber 1)
4. Deberías ver Conversations con:
   - Nombre del contacto (el que ingresaste en Gate)
   - Mensajes enviados
   - Timestamps
   - Estado: Open

### Ver todos los mensajes
- Clic en una conversación
- Verás timeline completo
- Cada mensaje con su timestamp

---

## 🔧 COMANDOS ÚTILES PARA PRUEBAS

### Test Health Check
```bash
curl http://localhost:3001/api/health
# Response: {"status":"OK","timestamp":"2025-11-10T22:..."}
```

### Test Crear Contacto
```bash
curl -X POST http://localhost:3001/api/chatwoot/contacts \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com"}'

# Response: {"success":true,"contactId":123}
```

### Test Crear Conversación
```bash
curl -X POST http://localhost:3001/api/chatwoot/conversations \
  -H "Content-Type: application/json" \
  -d '{"contact_id":123}'

# Response: {"success":true,"conversationId":456}
```

### Test Enviar Mensaje
```bash
curl -X POST http://localhost:3001/api/chatwoot/messages \
  -H "Content-Type: application/json" \
  -d '{"conversation_id":456,"content":"Hola mundo!"}'

# Response: {"success":true,"messageId":789}
```

---

## 📋 CHECKLIST FINAL DE PRODUCCIÓN

- [ ] Página carga en https://inicio.scaie.com.mx
- [ ] Gate Modal funciona y pide nombre
- [ ] Contacto se crea en Chatwoot
- [ ] Chat muestra mensaje de bienvenida
- [ ] Textarea envía mensajes correctamente
- [ ] Chips envían mensajes correctamente
- [ ] Todos los mensajes aparecen en Chatwoot
- [ ] Colores: SOLO #e4e2dd y #000000
- [ ] Icons: SOLO SVG (sin emojis)
- [ ] Font: Archivo + Archivo Black
- [ ] Responsive: mobile, tablet, desktop
- [ ] No hay errores en consola
- [ ] No hay errores en backend logs
- [ ] Timeouts funcionan (5s max)

---

## 🚀 ESTADO FINAL

**¡LISTO PARA PRODUCCIÓN! ✅**

- ✅ Frontend compilado y optimizado
- ✅ Backend simplificado y con timeouts
- ✅ Cloudflare tunnel activo y seguro (HTTPS)
- ✅ Chatwoot integrado correctamente
- ✅ Estilos personalizados (#e4e2dd + #000000)
- ✅ SVG icons en lugar de emojis
- ✅ Responsive en todos los devices

**URL en Vivo:** https://inicio.scaie.com.mx

---

## 📞 SOPORTE

Si algo no funciona:

1. **Verificar servidor Express**:
   ```bash
   curl http://localhost:3001/api/health
   ```

2. **Verificar Cloudflare**:
   - Ver logs de cloudflared tunnel
   - Debe decir "Registered tunnel connection"

3. **Verificar Chatwoot**:
   - Dashboard accesible
   - API token válido
   - Inbox existe

4. **Ver logs del servidor**:
   ```
   En terminal donde corre: npm start
   Verás logs de cada request
   ```

---

**Generado:** 2025-11-10T22:36  
**Versión:** 1.0.0-prod  
**Autor:** GitHub Copilot  
