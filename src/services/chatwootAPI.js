// Config constants reserved for future use; none needed at runtime client-side

class ChatwootAPI {
  constructor() {
    // Detectar entorno respetando ejecuciones sin window (tests/SSR)
    const hasWindow = typeof window !== 'undefined' && window.location && window.location.hostname;
    const isDevelopment = hasWindow ? window.location.hostname === 'localhost' : true;

    // TODO: Tanto en desarrollo como producción, todo apunta a /api
    // En desarrollo (localhost): localhost:3004 hace proxy a localhost:3003/api
    // En producción: túnel Cloudflare a localhost:3003 que sirve /api
    // En tests/SSR (sin window): asumir backend local
    if (!hasWindow || isDevelopment) {
      // En desarrollo: Vite hace proxy
      this.baseURL = '/api';
    } else {
      // En producción: ya está en el dominio correcto
      this.baseURL = '/api';
    }
    
    // Mapa de AbortControllers para cancelar requests previos
    this.abortControllers = new Map();
    
    // console.debug('Chatwoot API initialized:', { 
    //   baseURL: this.baseURL,
    //   hostname: hasWindow ? window.location.hostname : 'no-window',
    //   isDevelopment
    // });
  }

  /**
   * Cancelar requests previos y crear nuevo controller
   * @param {string} key - Identificador único para el request (ej: "getMessages-123")
   * @returns {AbortController} Nuevo controller para este request
   */
  _getAbortController(key) {
    // Cancelar request previo si existe
    if (this.abortControllers.has(key)) {
      const prevController = this.abortControllers.get(key);
      console.log(`[ABORT] Cancelling previous request for: ${key}`);
      prevController.abort();
    }

    // Crear nuevo controller
    const controller = new AbortController();
    this.abortControllers.set(key, controller);
    return controller;
  }

  /**
   * Hacer fetch con timeout automático y retry logic
   * @param {string} url - URL del request
   * @param {object} options - Opciones de fetch
   * @param {number} timeout - Timeout en ms (default: 10000ms)
   * @param {number} maxRetries - Número máximo de reintentos (default: 3)
   * @returns {Promise<Response>}
   */
  async _fetchWithTimeout(url, options = {}, timeout = 10000, maxRetries = 3) {
    let lastError;

    for (let attempt = 1; attempt <= maxRetries; attempt++) {
      try {
        const controller = options.signal ? undefined : new AbortController();
        const timeoutId = setTimeout(
          () => {
            if (controller) {
              // eslint-disable-next-line no-console
              console.warn(`[TIMEOUT] Attempt ${attempt}/${maxRetries}: Request to ${url} exceeded ${timeout}ms`);
              controller.abort();
            }
          },
          timeout
        );

        const response = await fetch(url, {
          ...options,
          signal: options.signal || (controller?.signal),
        });
        
        clearTimeout(timeoutId);

        // Si la respuesta es OK, devolver
        if (response.ok || response.status === 404) {
          return response;
        }

        // Si es error de servidor (5xx), reintentar
        if (response.status >= 500 && attempt < maxRetries) {
          lastError = new Error(`Server error ${response.status}, retrying...`);
          // Exponential backoff: 1s, 2s, 4s
          const delayMs = Math.pow(2, attempt - 1) * 1000;
          // eslint-disable-next-line no-console
          console.warn(`[RETRY] Attempt ${attempt}/${maxRetries} failed with status ${response.status}. Retrying in ${delayMs}ms...`);
          await new Promise(resolve => setTimeout(resolve, delayMs));
          continue;
        }

        return response;
      } catch (error) {
        lastError = error;

        // Si fue abortado (timeout), reintentar
        if (error.name === 'AbortError' && attempt < maxRetries) {
          // eslint-disable-next-line no-console
          console.warn(`[RETRY] Attempt ${attempt}/${maxRetries} timeout. Retrying...`);
          const delayMs = Math.pow(2, attempt - 1) * 1000;
          await new Promise(resolve => setTimeout(resolve, delayMs));
          continue;
        }

        // Otros errores de red, reintentar
        if (attempt < maxRetries && !error.message.includes('syntax')) {
          // eslint-disable-next-line no-console
          console.warn(`[RETRY] Attempt ${attempt}/${maxRetries} failed: ${error.message}. Retrying...`);
          const delayMs = Math.pow(2, attempt - 1) * 1000;
          await new Promise(resolve => setTimeout(resolve, delayMs));
          continue;
        }

        throw error;
      }
    }

    throw lastError || new Error('Max retries exceeded');
  }

  /**
   * Crear o actualizar contacto en Chatwoot
   * @param {string} name - Nombre del contacto
   * @param {string} contact - Email o teléfono del contacto (opcional)
   * @param {object} customAttributes - Atributos personalizados
   * @returns {Promise<object>} Respuesta de Chatwoot con ID de contacto
   */
  async createOrUpdateContact(name, contact = '', customAttributes = {}) {
    try {
      const payload = {
        name: name.trim(),
        ...(contact && { email: contact.trim() }),
        custom_attributes: {
          ...customAttributes,
          source: 'SCAIE Web',
          consent: true,
          consent_ts: Date.now(),
        },
      };

      const url = `${this.baseURL}/chatwoot/contacts`;
  // console.debug('Creating contact:', { url, payload });

      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

  // console.debug('Response status:', response.status, response.statusText);

      if (!response.ok) {
        const errorText = await response.text();
  // console.error('API Error response:', errorText);
        throw new Error(`Backend Error: ${response.status} ${response.statusText} - ${errorText}`);
      }

      const data = await response.json();
  // console.debug('Contact created:', data);
      
      return {
        success: true,
        contactId: data.contactId,
        data: data.contact,
      };
    } catch (error) {
  // console.error('Error creating/updating contact:', error.message);
      return {
        success: false,
        error: error.message,
      };
    }
  }

  /**
   * Crear conversación y enviar mensaje inicial
   * @param {number} contactId - ID del contacto
   * @param {string} message - Mensaje a enviar
   * @returns {Promise<object>} Respuesta de Chatwoot
   */
  async createConversationAndMessage(contactId, message) {
    try {
      // Primero crear la conversación
      const conversationUrl = `${this.baseURL}/chatwoot/conversations`;
      const conversationResponse = await this._fetchWithTimeout(
        conversationUrl,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            contact_id: contactId,
          }),
        },
        10000
      );

      if (!conversationResponse.ok) {
        const errorText = await conversationResponse.text();
        throw new Error(`Failed to create conversation: ${conversationResponse.status} - ${errorText}`);
      }

      const conversationData = await conversationResponse.json();
      const conversationId = conversationData.conversationId;

      if (!conversationId) {
        throw new Error('No conversation ID returned');
      }

      // Enviar mensaje usando endpoint correcto
      const messageUrl = `${this.baseURL}/chatwoot/messages`;
      const messageResponse = await this._fetchWithTimeout(
        messageUrl,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            conversation_id: conversationId,
            content: message,
          }),
        },
        10000
      );

      if (!messageResponse.ok) {
        const errorText = await messageResponse.text();
        throw new Error(`Failed to send message: ${messageResponse.status} - ${errorText}`);
      }

      const messageData = await messageResponse.json();
      return {
        success: true,
        conversationId: conversationId,
        messageId: messageData.messageId,
        data: messageData.data,
      };
    } catch (error) {
      if (error.name === 'AbortError') {
        return {
          success: false,
          error: 'Request timeout',
        };
      }
  // console.error('Error creating conversation:', error);
      return {
        success: false,
        error: error.message,
      };
    }
  }

  /**
   * Enviar mensaje a conversación existente
   * @param {number} conversationId - ID de la conversación
   * @param {string} message - Mensaje a enviar
   * @returns {Promise<object>} Respuesta de Chatwoot
   */
  async sendMessage(conversationId, message) {
    try {
      const url = `${this.baseURL}/chatwoot/messages`;
      const response = await this._fetchWithTimeout(
        url,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            conversation_id: conversationId,
            content: message,
          }),
        },
        10000 // 10 segundo timeout
      );

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Failed to send message: ${response.status} - ${errorText}`);
      }

      const data = await response.json();
      return {
        success: true,
        messageId: data.messageId,
        data: data.data,
      };
    } catch (error) {
      if (error.name === 'AbortError') {
        return {
          success: false,
          error: 'Request timeout',
        };
      }
  // console.error('Error sending message:', error);
      return {
        success: false,
        error: error.message,
      };
    }
  }

  /**
   * Obtener conversaciones de un contacto
   * @param {number} contactId - ID del contacto
   * @returns {Promise<object>} Lista de conversaciones
   */
  async getConversations(contactId) {
    try {
      const url = `${this.baseURL}/chatwoot/contacts/${contactId}/conversations`;
      const response = await fetch(url, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Failed to get conversations: ${response.status} - ${errorText}`);
      }

      const data = await response.json();
      return {
        success: true,
        conversations: data.conversations || [],
      };
    } catch (error) {
  // console.error('Error getting conversations:', error);
      return {
        success: false,
        error: error.message,
      };
    }
  }

  /**
   * Obtener mensajes de una conversación
   * @param {number} conversationId - ID de la conversación
   * @returns {Promise<object>} Lista de mensajes
   */
  async getMessages(conversationId) {
    try {
      const url = `${this.baseURL}/chatwoot/conversations/${conversationId}/messages`;
  // console.debug('Fetching messages from:', url);

      // Crear/obtener controller para cancelar requests previos
      const controller = this._getAbortController(`getMessages-${conversationId}`);

      const response = await this._fetchWithTimeout(
        url,
        {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
          },
          signal: controller.signal,
        },
        10000 // 10 segundo timeout
      );

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Failed to get messages: ${response.status} - ${errorText}`);
      }

      const data = await response.json();
  // console.debug('Messages retrieved:', data.count, 'messages');

      return {
        success: true,
        messages: data.messages || [],
        count: data.count || 0,
        data: data.data,
      };
    } catch (error) {
      // Ignorar errores de abort (cuando se cancela el request)
      if (error.name === 'AbortError') {
  // console.warn('getMessages request was cancelled');
        return {
          success: false,
          error: 'Request cancelled',
          messages: [],
        };
      }
  // console.error('Error getting messages:', error);
      return {
        success: false,
        error: error.message,
        messages: [],
      };
    }
  }
}

export default new ChatwootAPI();
