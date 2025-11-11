import { useState, useCallback } from 'react';
import chatbotAPI from '../services/chatwootAPI.js';
import { sanitizeInput } from '../utils/helpers.js';

export function useGateState() {
  const [isOpen, setIsOpen] = useState(true);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [acceptPrivacy, setAcceptPrivacy] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [contactId, setContactId] = useState(null);

  // Validar nombre (requerido)
  const validateForm = useCallback(() => {
    if (!name.trim()) {
      setError('El nombre es requerido para continuar.');
      return false;
    }

    if (!acceptPrivacy) {
      setError('Debes aceptar la privacidad para continuar.');
      return false;
    }

    return true;
  }, [name, acceptPrivacy]);

  // Activar chat y crear contacto en Chatwoot
  const activateChat = useCallback(async () => {
    if (!validateForm()) return;

    setLoading(true);
    setError(null);

    try {
      const cleanName = sanitizeInput(name);
      const cleanEmail = sanitizeInput(email);

      // Crear contacto en Chatwoot
      const result = await chatbotAPI.createOrUpdateContact(cleanName, cleanEmail, {
        acceptedPrivacy: true,
        activatedAt: new Date().toISOString(),
      });

      if (result.success) {
        setContactId(result.contactId);
        setIsOpen(false);

        // Guardar en localStorage
        localStorage.setItem(
          'chatwoot_contact',
          JSON.stringify({
            contactId: result.contactId,
            name: cleanName,
            email: cleanEmail,
            activatedAt: new Date().toISOString(),
          })
        );

        // Actualizar widget Chatwoot si está embebido
        if (typeof window !== 'undefined' && window.$chatwoot) {
          try {
            window.$chatwoot.setUser({
              identifier: `scaie-${result.contactId}`,
              name: cleanName,
              email: cleanEmail || undefined,
            });
            window.$chatwoot.setCustomAttributes({
              acceptedPrivacy: true,
              activatedAt: new Date().toISOString(),
              source: 'inicio.scaie.com.mx',
            });
          } catch (e) {
            console.warn('No se pudo sincronizar usuario con widget Chatwoot:', e.message);
          }
        }
      } else {
        setError(result.error || 'Error al activar el chat');
      }
    } catch (err) {
      console.error('Error activating chat:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [name, email, validateForm]);

  // Cargar contacto de localStorage si existe
  const loadExistingContact = useCallback(() => {
    const stored = localStorage.getItem('chatwoot_contact');
    if (stored) {
      try {
        const data = JSON.parse(stored);
        setContactId(data.contactId);
        setName(data.name);
        setEmail(data.email || '');
        setIsOpen(false);

        // Re-hidratar datos en widget si existe
        if (typeof window !== 'undefined' && window.$chatwoot) {
          try {
            window.$chatwoot.setUser({
              identifier: `scaie-${data.contactId}`,
              name: data.name,
              email: data.email || undefined,
            });
            window.$chatwoot.setCustomAttributes({
              restoredSession: true,
              source: 'inicio.scaie.com.mx',
            });
          } catch (e) {
            console.warn('No se pudo rehidratar usuario en widget Chatwoot:', e.message);
          }
        }
      } catch (err) {
        console.error('Error loading contact:', err);
      }
    }
  }, []);

  // Resetear el gate (para nueva sesión)
  const resetGate = useCallback(() => {
    setIsOpen(true);
    setName('');
    setEmail('');
    setAcceptPrivacy(false);
    setError(null);
    setContactId(null);
    localStorage.removeItem('chatwoot_contact');
  }, []);

  return {
    isOpen,
    name,
    setName,
    email,
    setEmail,
    acceptPrivacy,
    setAcceptPrivacy,
    loading,
    error,
    contactId,
    activateChat,
    loadExistingContact,
    resetGate,
    setIsOpen,
  };
}
