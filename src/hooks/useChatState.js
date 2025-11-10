import { useState, useCallback } from 'react';
import { generateUUID } from '../utils/helpers.js';
import chatbotAPI from '../services/chatwootAPI.js';

export function useChatState(contactId) {
  const [messages, setMessages] = useState([]);
  const [conversationId, setConversationId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Cargar mensajes del localStorage al iniciar
  const loadMessagesFromStorage = useCallback(() => {
    const stored = localStorage.getItem(`chat_${contactId}`);
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        setMessages(parsed.messages || []);
        setConversationId(parsed.conversationId);
      } catch (err) {
        console.error('Error loading messages from storage:', err);
      }
    }
  }, [contactId]);

  // Guardar mensajes en localStorage
  const saveMessagesToStorage = useCallback(
    (newMessages, newConversationId) => {
      try {
        localStorage.setItem(
          `chat_${contactId}`,
          JSON.stringify({
            messages: newMessages,
            conversationId: newConversationId,
            lastUpdated: new Date().toISOString(),
          })
        );
      } catch (err) {
        console.error('Error saving messages to storage:', err);
      }
    },
    [contactId]
  );

  // Enviar mensaje del usuario
  const sendMessage = useCallback(
    async (messageText) => {
      if (!messageText.trim()) return;

      setLoading(true);
      setError(null);

      try {
        // Agregar mensaje del usuario localmente
        const userMessage = {
          id: generateUUID(),
          content: messageText,
          sender: 'user',
          timestamp: new Date(),
          synced: false,
        };

        const updatedMessages = [...messages, userMessage];
        setMessages(updatedMessages);

        // Enviar a Chatwoot
        let newConversationId = conversationId;

        if (!conversationId) {
          // Primera vez, crear conversación
          const createResult = await chatbotAPI.createConversationAndMessage(
            contactId,
            messageText
          );

          if (createResult.success) {
            newConversationId = createResult.conversationId;
            setConversationId(newConversationId);

            const syncedMessage = {
              ...userMessage,
              synced: true,
              chatwootId: createResult.messageId,
            };

            const syncedMessages = updatedMessages.map((m) =>
              m.id === userMessage.id ? syncedMessage : m
            );

            setMessages(syncedMessages);
            saveMessagesToStorage(syncedMessages, newConversationId);
          } else {
            setError('Error sincronizando con Chatwoot');
            console.error('Chatwoot create error:', createResult.error);
          }
        } else {
          // Conversación existente
          const sendResult = await chatbotAPI.sendMessage(
            conversationId,
            messageText
          );

          if (sendResult.success) {
            const syncedMessage = {
              ...userMessage,
              synced: true,
              chatwootId: sendResult.messageId,
            };

            const syncedMessages = updatedMessages.map((m) =>
              m.id === userMessage.id ? syncedMessage : m
            );

            setMessages(syncedMessages);
            saveMessagesToStorage(syncedMessages, conversationId);
          } else {
            setError('Error enviando mensaje');
            console.error('Chatwoot send error:', sendResult.error);
          }
        }

        // TODO: Esperar respuesta del bot via webhook
        // Por ahora, simular respuesta del bot
        await new Promise((resolve) => setTimeout(resolve, 1000));

        const botMessage = {
          id: generateUUID(),
          content: 'Entiendo tu mensaje. Un experto te responderá pronto.',
          sender: 'bot',
          timestamp: new Date(),
          synced: true,
        };

        const finalMessages = [...updatedMessages, botMessage];
        setMessages(finalMessages);
        saveMessagesToStorage(finalMessages, newConversationId || conversationId);
      } catch (err) {
        console.error('Error sending message:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    },
    [messages, conversationId, contactId, saveMessagesToStorage]
  );

  // Agregar mensaje del bot (para respuestas preprogramadas de chips)
  const addBotMessage = useCallback(
    (content, metadata = {}) => {
      const botMessage = {
        id: generateUUID(),
        content,
        sender: 'bot',
        timestamp: new Date(),
        synced: true,
        metadata,
      };

      const updatedMessages = [...messages, botMessage];
      setMessages(updatedMessages);
      saveMessagesToStorage(updatedMessages, conversationId);

      return botMessage;
    },
    [messages, conversationId, saveMessagesToStorage]
  );

  // Limpiar chat
  const clearChat = useCallback(() => {
    setMessages([]);
    setConversationId(null);
    localStorage.removeItem(`chat_${contactId}`);
  }, [contactId]);

  return {
    messages,
    conversationId,
    loading,
    error,
    sendMessage,
    addBotMessage,
    clearChat,
    loadMessagesFromStorage,
  };
}
