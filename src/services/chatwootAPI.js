// Config constants reserved for future use; none needed at runtime client-side

class ChatwootAPI {
  constructor() {
    // Detectar entorno respetando ejecuciones sin window (tests/SSR)
    const hasWindow = typeof window !== 'undefined' && window.location && window.location.hostname;
    const isDevelopment = hasWindow ? window.location.hostname === 'localhost' : true;

    // Todo apunta a la misma URL
    // En desarrollo: localhost:3003 (backend directo)
    // En producción: dominio actual + /api
    // En tests/SSR (sin window): asumir backend local
    if (!hasWindow || isDevelopment) {
      this.baseURL = 'http://localhost:3003/api';
    } else {
      this.baseURL = `${window.location.protocol}//${window.location.host}/api`;
    }
    
    // console.debug('Chatwoot API initialized:', { 
    //   baseURL: this.baseURL,
    //   hostname: hasWindow ? window.location.hostname : 'no-window',
    //   isDevelopment
    // });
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
      const conversationResponse = await fetch(conversationUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contact_id: contactId,
        }),
      });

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
      const messageResponse = await fetch(messageUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          conversation_id: conversationId,
          content: message,
        }),
      });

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
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          conversation_id: conversationId,
          content: message,
        }),
      });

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

      const response = await fetch(url, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });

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
