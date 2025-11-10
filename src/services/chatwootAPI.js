import { API, URLS } from '../utils/constants.js';

class ChatwootAPI {
  constructor() {
    this.baseURL = URLS.chatwoot;
    this.token = API.token;
    this.accountId = API.accountId;
    this.headers = {
      'Content-Type': 'application/json',
      'api_access_token': this.token,
    };
  }

  /**
   * Crear o actualizar contacto en Chatwoot
   * @param {string} name - Nombre del contacto
   * @param {string} email - Email del contacto (opcional)
   * @param {object} customAttributes - Atributos personalizados
   * @returns {Promise<object>} Respuesta de Chatwoot con ID de contacto
   */
  async createOrUpdateContact(name, email = '', customAttributes = {}) {
    try {
      const payload = {
        name: name.trim(),
        email: email.trim() || undefined,
        custom_attributes: {
          ...customAttributes,
          createdAt: new Date().toISOString(),
        },
      };

      // Filtrar undefined
      Object.keys(payload).forEach(
        (key) => payload[key] === undefined && delete payload[key]
      );

      const response = await fetch(
        `${this.baseURL}/api/v1/accounts/${this.accountId}/contacts`,
        {
          method: 'POST',
          headers: this.headers,
          body: JSON.stringify(payload),
        }
      );

      if (!response.ok) {
        throw new Error(`Chatwoot API Error: ${response.statusText}`);
      }

      const data = await response.json();
      return {
        success: true,
        contactId: data.contact?.id,
        data: data.contact,
      };
    } catch (error) {
      console.error('Error creating/updating contact:', error);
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
      const conversationResponse = await fetch(
        `${this.baseURL}/api/v1/accounts/${this.accountId}/conversations`,
        {
          method: 'POST',
          headers: this.headers,
          body: JSON.stringify({
            contact_id: contactId,
            inbox_id: 1, // Ajusta según tu inbox en Chatwoot
          }),
        }
      );

      if (!conversationResponse.ok) {
        throw new Error(`Failed to create conversation: ${conversationResponse.statusText}`);
      }

      const conversationData = await conversationResponse.json();
      const conversationId = conversationData.conversation?.id;

      if (!conversationId) {
        throw new Error('No conversation ID returned');
      }

      // Enviar mensaje
      const messageResponse = await fetch(
        `${this.baseURL}/api/v1/accounts/${this.accountId}/conversations/${conversationId}/messages`,
        {
          method: 'POST',
          headers: this.headers,
          body: JSON.stringify({
            content: message,
            message_type: 0, // 0 = incoming
          }),
        }
      );

      if (!messageResponse.ok) {
        throw new Error(`Failed to send message: ${messageResponse.statusText}`);
      }

      const messageData = await messageResponse.json();
      return {
        success: true,
        conversationId: conversationId,
        messageId: messageData.message?.id,
        data: messageData.message,
      };
    } catch (error) {
      console.error('Error creating conversation:', error);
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
      const response = await fetch(
        `${this.baseURL}/api/v1/accounts/${this.accountId}/conversations/${conversationId}/messages`,
        {
          method: 'POST',
          headers: this.headers,
          body: JSON.stringify({
            content: message,
            message_type: 0, // 0 = incoming (usuario)
          }),
        }
      );

      if (!response.ok) {
        throw new Error(`Failed to send message: ${response.statusText}`);
      }

      const data = await response.json();
      return {
        success: true,
        messageId: data.message?.id,
        data: data.message,
      };
    } catch (error) {
      console.error('Error sending message:', error);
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
      const response = await fetch(
        `${this.baseURL}/api/v1/accounts/${this.accountId}/contacts/${contactId}/conversations`,
        {
          method: 'GET',
          headers: this.headers,
        }
      );

      if (!response.ok) {
        throw new Error(`Failed to get conversations: ${response.statusText}`);
      }

      const data = await response.json();
      return {
        success: true,
        conversations: data.conversations || [],
      };
    } catch (error) {
      console.error('Error getting conversations:', error);
      return {
        success: false,
        error: error.message,
      };
    }
  }
}

export default new ChatwootAPI();
