import { useState, useCallback, useEffect, useRef } from 'react';
import { generateUUID } from '../utils/helpers.js';
import chatbotAPI from '../services/chatwootAPI.js';

export function useChatState(contactId) {
  const [messages, setMessages] = useState([]);
  const [conversationId, setConversationId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const pollRef = useRef(null);

  // Cargar mensajes desde Chatwoot
  const loadMessagesFromChatwoot = useCallback(
    async (convId) => {
      if (!convId) return null;

      try {
        const result = await chatbotAPI.getMessages(convId);
        if (result.success && result.messages && result.messages.length > 0) {
          // Convertir mensajes de Chatwoot al formato local
          const chatwootMessages = result.messages.map((msg) => ({
            id: msg.id || generateUUID(),
            content: msg.content,
            sender: msg.message_type === 0 ? 'user' : 'bot', // 0 = incoming (user), 1 = outgoing (bot)
            timestamp: new Date(msg.created_at * 1000),
            synced: true,
            chatwootId: msg.id,
          }));

          // Mensajes cargados desde Chatwoot (debug opcional)
          return chatwootMessages;
        }
      } catch (err) {
        console.error('Error loading messages from Chatwoot:', err);
        setError('No se pudieron cargar mensajes');
      }
      return null;
    },
    []
  );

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

  // Polling de mensajes cuando hay conversación activa
  useEffect(() => {
    if (!conversationId) {
      if (pollRef.current) {
        clearInterval(pollRef.current);
        pollRef.current = null;
      }
      return undefined;
    }

    const poll = async () => {
      try {
        const result = await chatbotAPI.getMessages(conversationId);
        if (result.success && Array.isArray(result.messages)) {
          // Normalizar/convertir formato - FILTRAR: solo user (0) y agent (1), NO sistema (2)
          const chatwootMessages = result.messages
            .filter(msg => msg.message_type === 0 || msg.message_type === 1) // Solo user e agente
            .map((msg) => ({
              id: msg.id || generateUUID(),
              content: msg.content,
              sender: msg.message_type === 0 ? 'user' : 'bot', // Mantener 'bot' para agente
              timestamp: new Date(msg.created_at * 1000),
              synced: true,
              chatwootId: msg.id,
            }));

          // Comparar por lista de IDs de Chatwoot para detectar cambios reales
          const currentChatwootIds = messages.map(m => m.chatwootId).filter(Boolean);
          const newChatwootIds = chatwootMessages.map(m => m.chatwootId);
          
          const hasChange = JSON.stringify(currentChatwootIds) !== JSON.stringify(newChatwootIds);

          if (hasChange) {
            setMessages(chatwootMessages);
            saveMessagesToStorage(chatwootMessages, conversationId);
          }
        }
      } catch (e) {
        // No cortar la experiencia; sólo dejar constancia
        console.warn('Polling messages failed:', e?.message || e);
      }
    };

    // Primer fetch inmediato y luego cada 3s (más rápido para mejor UX)
    poll();
    pollRef.current = setInterval(poll, 3000);

    return () => {
      if (pollRef.current) clearInterval(pollRef.current);
      pollRef.current = null;
    };
  }, [conversationId, messages, saveMessagesToStorage]);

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

            // Cargar mensajes reales de Chatwoot después de crear la conversación
            await new Promise((resolve) => setTimeout(resolve, 500)); // Esperar a que Chatwoot procese
            const chatwootMessages = await loadMessagesFromChatwoot(newConversationId);
            
            if (chatwootMessages && chatwootMessages.length > 0) {
              setMessages(chatwootMessages);
              saveMessagesToStorage(chatwootMessages, newConversationId);
            } else {
              // Si no hay mensajes aún, al menos marcar el nuestro como sincronizado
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
            }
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
            // Cargar mensajes reales de Chatwoot después de enviar
            await new Promise((resolve) => setTimeout(resolve, 500)); // Esperar a que Chatwoot procese
            const chatwootMessages = await loadMessagesFromChatwoot(conversationId);
            
            if (chatwootMessages && chatwootMessages.length > 0) {
              setMessages(chatwootMessages);
              saveMessagesToStorage(chatwootMessages, conversationId);
            } else {
              // Si no hay cambios, mantener los mensajes locales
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
            }
          } else {
            setError('Error enviando mensaje');
            console.error('Chatwoot send error:', sendResult.error);
          }
        }
      } catch (err) {
        console.error('Error sending message:', err);
        setError('Error de red, intenta nuevamente');
      } finally {
        setLoading(false);
      }
    },
    [messages, conversationId, contactId, saveMessagesToStorage, loadMessagesFromChatwoot]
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
    loadMessagesFromChatwoot,
  };
}
