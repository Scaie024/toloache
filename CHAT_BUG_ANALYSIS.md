# Análisis: Chat Freezing en POST/GET Requests

## 🔴 PROBLEMAS IDENTIFICADOS

### 1. **Race Condition: POST vs GET (Polling)**
**Causa**: El polling (GET cada 2 segundos) puede ejecutarse mientras se procesa un `sendMessage` (POST).

**Escenario**:
```
Tiempo 0:    POST [sendMessage] iniciado → setLoading(true)
Tiempo 0.5s: GET [polling] se ejecuta → modifica state
Tiempo 1s:   POST [sendMessage] completa → PERO polling cambió los mensajes
Tiempo 2s:   GET [polling] se ejecuta de nuevo → race condition
```

**Impacto**: 
- Los mensajes se actualizan/reemplazan mientras se procesa el POST
- El estado se vuelve inconsistente
- UI se congela esperando updates contradictorias

---

### 2. **Multiples setMessages() Simultáneos**
**Causa**: Hay múltiples sources que llaman `setMessages()`:
1. `useChatState.sendMessage()` → llama `setMessages()` 2-3 veces
2. `useChatState.poll()` → llama `setMessages()` cada 2 segundos
3. `setConversationId()` trigger → inicia polling automáticamente

**Código problemático** (useChatState.js líneas ~170-180):
```javascript
if (conversationId) {
  // Primera vez, crear conversación
  const createResult = await chatbotAPI.createConversationAndMessage(...);
  
  if (createResult.success) {
    newConversationId = createResult.conversationId;
    setConversationId(newConversationId);  // ← Esto DISPARA polling automáticamente
    
    await new Promise(resolve => setTimeout(resolve, 1500)); // Esperar 1.5s
    
    // AQUÍ: Polling YA ESTÁ CORRIENDO en paralelo
    const chatwootMessages = await loadMessagesFromChatwoot(newConversationId);
    setMessages(chatwootMessages);  // ← Intenta actualizar MIENTRAS polling también hace setMessages
  }
}
```

**Impacto**: 
- Race condition en setState
- React no puede reconciliar los cambios
- UI se queda esperando

---

### 3. **Falta de Abort para Requests Previos**
**Causa**: No hay forma de cancelar un fetch que está en progreso.

**Escenario**:
```
Tiempo 0:  POST [sendMessage] inicia
Tiempo 1:  GET [polling] inicia (ignora que POST está corriendo)
Tiempo 2:  POST responde, actualiza state
Tiempo 2.5: GET responde, SOBREESCRIBE los datos del POST
```

**Código**: `chatwootAPI.js` usa `fetch()` sin `AbortController`

**Impacto**: 
- Requests antiguas pueden completarse después que las nuevas
- Los datos se sobreescriben en orden incorrecto
- Chat se congela

---

### 4. **Sin Flag para Prevenir Envíos Duplicados**
**Causa**: Mientras se procesa `sendMessage()`, el usuario puede clickear ENVIAR de nuevo.

**Código** (ChatContainer.jsx línea ~25):
```javascript
const handleSend = () => {
  if (input.trim()) {
    onSendMessage(input);  // ← Sin validación si ya se está enviando
    setInput('');
  }
};
```

**El estado `loading` está en `useChatState`, pero ChatContainer no puede hacer enforce**

**Impacto**: 
- Se envían múltiples mensajes idénticos
- Backend recibe duplicados
- Polling se sincroniza mal
- UI se congela

---

### 5. **setLoading() no Bloquea UI Correctamente**
**Causa**: El botón está deshabilitado con `disabled={loading}`, pero el textarea no tiene validación en tiempo real.

**Código** (ChatContainer.jsx línea ~71):
```javascript
<textarea
  disabled={loading}  // ← Esto previene TIPEO pero no ENVÍOS
  ...
/>
```

Si el usuario presiona Enter mientras se procesa, puede haber race condition

**Impacto**: 
- UI no es responsive durante envíos
- Usuario confundido
- Chat aparenta congelado

---

### 6. **Polling no se Pausa Durante Envío**
**Causa**: El polling sigue ejecutándose cada 2 segundos, aunque haya un POST en progreso.

**Flujo actual**:
```
sendMessage() inicia (setLoading true)
  ↓
  Mientras se procesa, poll() se ejecuta a los 2s
  ↓
  Poll completa y hace setMessages()
  ↓
  SendMessage completa después y hace setMessages() again
  ↓
  React confundido con 2 updates simultáneos
```

**Impacto**: 
- Race condition GET/POST
- Estado inconsistente
- Chat congela

---

### 7. **Sin Manejo de Timeouts**
**Causa**: Si Chatwoot no responde o es lento, no hay timeout.

**Código**: `fetch()` sin timeout configurable

**Impacto**: 
- Los requests se quedan "colgados" indefinidamente
- Chat congelado esperando respuesta
- No hay fallback

---

## 📋 SOLUCIONES RECOMENDADAS

### Solución 1: Implementar AbortController
**Prioridad**: 🔴 ALTA

```javascript
// En chatwootAPI.js
class ChatwootAPI {
  constructor() {
    this.abortControllers = new Map();
  }

  async getMessages(conversationId) {
    // Cancelar request previo si existe
    if (this.abortControllers.has(`getMessages-${conversationId}`)) {
      this.abortControllers.get(`getMessages-${conversationId}`).abort();
    }

    const controller = new AbortController();
    this.abortControllers.set(`getMessages-${conversationId}`, controller);

    try {
      const response = await fetch(url, {
        signal: controller.signal,
        ...
      });
      // ...
    } catch (error) {
      if (error.name !== 'AbortError') {
        // Manejar error real
      }
    }
  }
}
```

---

### Solución 2: Pausar Polling Durante Envío
**Prioridad**: 🔴 ALTA

```javascript
// En useChatState.js
const [isSending, setIsSending] = useState(false);

useEffect(() => {
  if (!conversationId || isSending) {  // ← Pausar si está enviando
    if (pollRef.current) {
      clearInterval(pollRef.current);
      pollRef.current = null;
    }
    return undefined;
  }

  const poll = async () => { /* ... */ };
  
  poll();
  pollRef.current = setInterval(poll, 2000);

  return () => {
    if (pollRef.current) clearInterval(pollRef.current);
  };
}, [conversationId, isSending]);  // ← Agregar isSending a dependencies

const sendMessage = async (messageText) => {
  setIsSending(true);
  try {
    // ... enviar mensaje ...
  } finally {
    setIsSending(false);
  }
};
```

---

### Solución 3: Flag para Prevenir Envíos Duplicados
**Prioridad**: 🟡 MEDIA

```javascript
// En useChatState.js
const sendMessageRef = useRef(false);

const sendMessage = useCallback(
  async (messageText) => {
    if (sendMessageRef.current) {
      console.log('[SEND] Already sending, ignoring...');
      return;  // ← Prevenir envíos duplicados
    }

    sendMessageRef.current = true;
    setLoading(true);

    try {
      // ... lógica de envío ...
    } finally {
      setLoading(false);
      sendMessageRef.current = false;
    }
  },
  [...]
);
```

---

### Solución 4: Agregar Timeouts
**Prioridad**: 🟡 MEDIA

```javascript
// En chatwootAPI.js
async getMessages(conversationId, timeout = 5000) {
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), timeout);

    const response = await fetch(url, {
      signal: controller.signal,
      ...
    });

    clearTimeout(timeoutId);
    // ...
  } catch (error) {
    if (error.name === 'AbortError') {
      return {
        success: false,
        error: 'Request timeout',
        messages: [],
      };
    }
    // ...
  }
}
```

---

### Solución 5: Mejorar Manejo de Errores
**Prioridad**: 🟡 MEDIA

- Implementar retry logic con exponential backoff
- Mostrar UI feedback cuando hay errores
- Limpiar state después de errores

---

## 🛠️ IMPLEMENTACIÓN RECOMENDADA (Orden)

1. **Paso 1**: Implementar AbortController en chatwootAPI.js
2. **Paso 2**: Agregar `isSending` flag y pausar polling
3. **Paso 3**: Agregar `sendMessageRef` para prevenir duplicados
4. **Paso 4**: Agregar timeouts a fetch calls
5. **Paso 5**: Mejorar manejo de errores y retry logic
6. **Paso 6**: Pruebas completas (múltiples envíos, polling, race conditions)

---

## 🧪 TESTING RECOMENDADO

```javascript
// Prueba 1: Envío rápido de múltiples mensajes
- Enviar mensaje 1
- Inmediatamente enviar mensaje 2 (antes de respuesta 1)
- Validar que no se congele y que ambos se procesen correctamente

// Prueba 2: Envío mientras polling está activo
- Esperar que empiece el polling
- Enviar mensaje DURANTE el polling
- Validar que no haya race condition

// Prueba 3: Timeout scenario
- Desactivar backend (para simular timeout)
- Intentar enviar mensaje
- Validar que no se congele y que muestre error

// Prueba 4: Rápidos clics en botón envío
- Clickear el botón 5 veces rápidamente
- Validar que solo se procese 1 mensaje
```

---

## 📊 RESUMEN

| Problema | Causa | Impacto | Solución |
|----------|-------|--------|----------|
| Race condition GET/POST | Polling simultáneo con sendMessage | Chat congelado | Pausar polling durante envío |
| Requests duplicados | Sin abort previo | Datos inconsistentes | AbortController |
| Envíos duplicados | Sin validación | UI freeze | sendMessageRef flag |
| Sin timeout | fetch() sin timeout | Requests colgados | Agregar timeout |
| Error handling pobre | Sin retry/fallback | Chat roto | Mejorar error handling |

