# 🧪 PRUEBA MANUAL DEL CHAT - Guía Rápida

**Objetivo:** Identificar exactamente dónde está el problema

---

## PASOS DE LA PRUEBA

### 1. Abrir la página
```
http://localhost:3003
```

### 2. Hacer clic en el chat
Verás un modal de entrada (GateModal) pidiendo:
- ✏️ Nombre (obligatorio)
- ✏️ Email (opcional)
- ☑️ Aceptar privacidad (obligatorio)

### 3. Llenar el formulario
```
Nombre: Test User
Email: test@landing.mx (o dejar vacío)
Privacidad: Marcar ☑️
```

### 4. Clickear "Activar Chat"
Esperar 1-2 segundos...

**¿Qué sucede?**
- ✅ ¿Se cierra el modal y se abre el chat?
- ✅ ¿Ves tu nombre en el header del chat ("Hola, Test User")?
- ❌ ¿O se queda en blanco / muestra error?

### 5. Escribir un mensaje
En el input que dice "Escribe tu pregunta aquí..."

Escribe:
```
¿Cuál es tu desafío operativo?
```

**¿Qué sucede?**
- ✅ ¿Se escribe el texto en el input?
- ✅ ¿El botón "Send" se activa (ya no está gris)?
- ❌ ¿O el input está deshabilitado / no responde?

### 6. Clickear el botón Send
```
[icono avión] (botón gris en la esquina derecha)
```

**¿Qué sucede?**
- ✅ ¿Desaparece el texto del input?
- ✅ ¿Aparece tu mensaje en el chat (burbuja blanca a la derecha)?
- ❌ ¿O nada sucede?

### 7. Esperar respuesta del agente
Espera 3-5 segundos...

**¿Qué sucede?**
- ✅ ¿Aparece un mensaje de respuesta del agente?
- ❌ ¿O solo ves tu mensaje y nada más?

---

## VERIFICAR EN BROWSER DEVTOOLS (F12)

### Console Tab
Ejecuta esto en la consola:

```javascript
// Verificar que el contactId se guardó
JSON.parse(localStorage.getItem('gate_data'))
// Debería mostrar algo como: { contactId: 59, ... }

// Verificar que hay mensajes
JSON.parse(localStorage.getItem('chat_59'))
// Debería mostrar array de mensajes
```

### Network Tab
1. Abre Network tab **ANTES** de comenzar la prueba
2. Filtra por "api" (text box que dice "Filter")
3. Llena el GateModal y envía un mensaje
4. **Verifica que ves:**
   - ✅ `POST .../api/chatwoot/contacts` (response: 200)
   - ✅ `POST .../api/chatwoot/conversations` (response: 200)
   - ✅ `POST .../api/chatwoot/messages` (response: 200)
   - ✅ `GET .../api/chatwoot/conversations/XX/messages` (response: 200)
     - Debería repetirse cada 3 segundos

### Application Tab (LocalStorage)
Haz clic en `http://localhost:3003` bajo "Local Storage"

**Debería haber:**
- `gate_data` → contacto guardado
- `chat_59` (o número del contactId) → mensajes guardados

---

## RESUMIR RESULTADOS

Después de hacer estos pasos, reporta:

```
PASOS COMPLETADOS:
[ ] 1. Modal se abre
[ ] 2. Modal se cierra y chat se abre
[ ] 3. Puedo escribir en el input
[ ] 4. El botón Send se activa
[ ] 5. Mi mensaje aparece en el chat
[ ] 6. La respuesta del agente aparece (después de 3-5 seg)

NETWORK REQUESTS QUE VISTE:
[ ] POST contacts
[ ] POST conversations
[ ] POST messages
[ ] GET messages (repitiendo cada 3 seg)

ERRORES EN CONSOLE:
(Copia aquí cualquier error rojo que veas)
```

---

## SI ALGO NO FUNCIONA

**Si el GateModal no se abre:**
```
Problema: Error al inicializar el chat
Revisar: Network tab → ¿Hay error en POST /api/chatwoot/contacts?
```

**Si no puedo escribir:**
```
Problema: Input deshabilitado
Revisar: ¿El estado `loading` está en true permanentemente?
Console: Busca errores de JavaScript
```

**Si no aparece mi mensaje:**
```
Problema: No se envía el POST /messages
Revisar: Network tab → ¿Hay POST /api/chatwoot/messages?
Si no: El event handler no está funcionando
```

**Si no llegan respuestas:**
```
Problema: El polling no trae respuestas
Revisar: Network tab → ¿Se repite GET /messages cada 3 segundos?
Si sí pero sin respuestas: El agente no ha respondido en Chatwoot
Si no: El polling no está activo
```

---

## CONTACTO EN CASO DE ERROR

Si ves un error en rojo en Console, **copia todo** y pasa al equipo de desarrollo.

**Información útil a incluir:**
- Screenshot del error
- Browser (Chrome, Firefox, Safari)
- OS (Mac, Windows, Linux)
- Tamaño de ventana (Desktop, Mobile, Tablet)

---

¡Éxito con las pruebas! 🚀
