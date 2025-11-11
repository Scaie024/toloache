import { useState, useCallback } from 'react';
import chatbotAPI from '../services/chatwootAPI.js';
import { sanitizeInput } from '../utils/helpers.js';

export function useGateState() {
  const [isOpen, setIsOpen] = useState(false); // Iniciar cerrado, se abre solo cuando se intenta enviar mensaje
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [acceptPrivacy, setAcceptPrivacy] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [contactId, setContactId] = useState(null);

  console.log('[GATESTATE] Current state:', { isOpen, contactId, loading, error });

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
      const cleanPhone = sanitizeInput(phone);

      // Crear contacto en Chatwoot con nombre y teléfono
      const result = await chatbotAPI.createOrUpdateContact(cleanName, cleanPhone, {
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
            phone: cleanPhone,
            activatedAt: new Date().toISOString(),
          })
        );

        // Actualizar widget Chatwoot si está embebido
        if (typeof window !== 'undefined' && window.$chatwoot) {
          try {
            window.$chatwoot.setUser({
              identifier: `scaie-${result.contactId}`,
              name: cleanName,
              phoneNumber: cleanPhone || undefined,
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
  }, [name, phone, validateForm]);

  // Cargar contacto de localStorage si existe
  const loadExistingContact = useCallback(() => {
    const stored = localStorage.getItem('chatwoot_contact');
    if (stored) {
      try {
        const data = JSON.parse(stored);
        setContactId(data.contactId);
        setName(data.name);
        setPhone(data.phone || '');
        setIsOpen(false);

        // Re-hidratar datos en widget si existe
        if (typeof window !== 'undefined' && window.$chatwoot) {
          try {
            window.$chatwoot.setUser({
              identifier: `scaie-${data.contactId}`,
              name: data.name,
              phoneNumber: data.phone || undefined,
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
    setPhone('');
    setAcceptPrivacy(false);
    setError(null);
    setContactId(null);
    localStorage.removeItem('chatwoot_contact');
  }, []);

  return {
    isOpen,
    name,
    setName,
    phone,
    setPhone,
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
