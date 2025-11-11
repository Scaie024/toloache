import { useState, useCallback, useEffect, useRef } from 'react';
import { generateUUID } from '../utils/helpers.js';
import chatbotAPI from '../services/chatwootAPI.js';

export function useChatState(contactId) {
  const [messages, setMessages] = useState([]);
  const [conversationId, setConversationId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const pollRef = useRef(null);
  const prevMessageIdsRef = useRef([]);

  // Cargar mensajes desde Chatwoot
  const loadMessagesFromChatwoot = useCallback(
    async (convId) => {
      if (!convId) return null;

      try {
        console.log('[LOAD_MESSAGES] Loading from conversation:', convId);
        const result = await chatbotAPI.getMessages(convId);
        console.log('[LOAD_MESSAGES] Got:', result.messages?.length || 0, 'messages');
        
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

          console.log('[LOAD_MESSAGES] Converted to:', chatwootMessages.length, 'local messages');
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
    console.log('[POLLING_INIT] conversationId changed:', conversationId);
    
    if (!conversationId) {
      console.log('[POLLING_INIT] No conversationId, clearing polling');
      if (pollRef.current) {
        clearInterval(pollRef.current);
        pollRef.current = null;
      }
      return undefined;
    }

    console.log('[POLLING_INIT] Starting polling for:', conversationId);

    const poll = async () => {
      try {
        const result = await chatbotAPI.getMessages(conversationId);
        console.log('[POLLING] Response:', {
          success: result.success,
          count: result.messages?.length || 0,
          messages: result.messages?.map(m => ({ id: m.id, type: m.message_type, content: m.content.substring(0, 30) }))
        });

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

          console.log('[POLLING] After filter:', {
            filtered: chatwootMessages.length,
            ids: chatwootMessages.map(m => m.chatwootId)
          });

          // Comparar con el estado anterior usando ref para evitar loop infinito
          const newChatwootIds = chatwootMessages.map(m => m.chatwootId);
          const prevIds = prevMessageIdsRef.current;
          const hasChange = JSON.stringify(prevIds) !== JSON.stringify(newChatwootIds);

          console.log('[POLLING] Comparison:', {
            prevIds,
            newIds: newChatwootIds,
            hasChange
          });

          if (hasChange) {
            console.log('[POLLING] ✅ Change detected! Updating messages...');
            prevMessageIdsRef.current = newChatwootIds;
            setMessages(chatwootMessages);
            saveMessagesToStorage(chatwootMessages, conversationId);
          } else {
            console.log('[POLLING] ⏳ No changes detected');
          }
        }
      } catch (e) {
        console.error('[POLLING] Error:', e?.message || e);
      }
    };

    // Primer fetch inmediato y luego cada 2s (esperar continuamente a Chatwoot)
    console.log('[POLLING] First poll - immediate');
    poll();
    pollRef.current = setInterval(poll, 2000);

    return () => {
      console.log('[POLLING] Cleanup - clearing interval');
      if (pollRef.current) clearInterval(pollRef.current);
      pollRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [conversationId]);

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
          console.log('[SEND] Creating new conversation...');
          const createResult = await chatbotAPI.createConversationAndMessage(
            contactId,
            messageText
          );

          if (createResult.success) {
            newConversationId = createResult.conversationId;
            console.log('[SEND] ✓ Conversation created:', newConversationId);
            console.log('[SEND] Calling setConversationId...');
            setConversationId(newConversationId);
            console.log('[SEND] After setConversationId - local var is:', newConversationId);

            // Esperar más tiempo a que Chatwoot procese la conversación y la respuesta
            await new Promise((resolve) => setTimeout(resolve, 1500)); // Esperar 1.5s
            console.log('[SEND] Loading messages from Chatwoot after delay...');
            const chatwootMessages = await loadMessagesFromChatwoot(newConversationId);
            
            if (chatwootMessages && chatwootMessages.length > 0) {
              console.log('[SEND] ✓ Got', chatwootMessages.length, 'messages from Chatwoot, calling setMessages');
              setMessages(chatwootMessages);
              saveMessagesToStorage(chatwootMessages, newConversationId);
              prevMessageIdsRef.current = chatwootMessages.map(m => m.chatwootId);
            } else {
              console.log('[SEND] No Chatwoot messages yet, syncing user message');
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
              prevMessageIdsRef.current = syncedMessages.map(m => m.chatwootId || m.id);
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
            // Esperar más tiempo a que Chatwoot procese la respuesta
            await new Promise((resolve) => setTimeout(resolve, 1500)); // Esperar 1.5s
            const chatwootMessages = await loadMessagesFromChatwoot(conversationId);
            
            if (chatwootMessages && chatwootMessages.length > 0) {
              setMessages(chatwootMessages);
              saveMessagesToStorage(chatwootMessages, conversationId);
              prevMessageIdsRef.current = chatwootMessages.map(m => m.chatwootId);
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
              prevMessageIdsRef.current = syncedMessages.map(m => m.chatwootId || m.id);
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
