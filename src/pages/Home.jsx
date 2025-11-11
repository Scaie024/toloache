import React, { useEffect } from 'react';
import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';
import GateModal from '../components/GateModal.jsx';
import ChatContainer from '../components/ChatContainer.jsx';
import LegalesModal from '../components/LegalesModal.jsx';
import { useGateState } from '../hooks/useGateState.js';
import { useChatState } from '../hooks/useChatState.js';
import { TEXTS } from '../utils/constants.js';
import { generateChatbotResponse } from '../services/chatbotResponses.js';

export function Home() {
  const gate = useGateState();
  const chat = useChatState(gate.contactId);
  const [legalesOpen, setLegalesOpen] = React.useState(false);

  // Cargar contacto existente al montar
  useEffect(() => {
    gate.loadExistingContact();
    // Si no hay contacto, desactivar gate y permitir navegación
    if (!gate.contactId) {
      gate.setIsOpen(false);
    }
  }, []);

  // Cargar mensajes cuando se activa el chat
  useEffect(() => {
    if (gate.contactId) {
      chat.loadMessagesFromStorage();
      
      // Si hay una conversación guardada, cargar los mensajes actuales de Chatwoot
      if (chat.conversationId) {
        chat.loadMessagesFromChatwoot(chat.conversationId);
      }
      // Si no hay mensajes aún, mostrar mensaje de bienvenida
      else if (chat.messages.length === 0) {
        setTimeout(() => {
          chat.addBotMessage(TEXTS.home.welcome(gate.name));
        }, 500);
      }
    }
  }, [gate.contactId, chat.conversationId]);

  const handleChipClick = (action) => {
    const response = generateChatbotResponse(action);
    chat.addBotMessage(response.message, response.metadata);
  };

  const handleSendMessage = (messageText) => {
    // Si no tiene nombre, pedir que lo ingrese primero
    if (!gate.contactId) {
      gate.setIsOpen(true);
      return;
    }
    chat.sendMessage(messageText);
  };

  const handleNavClick = (link) => {
    console.log('Navegando a:', link);
    // TODO: Implementar navegación a páginas secundarias
  };

  const handleLogoClick = () => {
    // Reiniciar conversación
    gate.resetGate();
    chat.clearChat();
  };

  return (
    <>
      <Header
        onLogoClick={handleLogoClick}
        onLegalesClick={() => setLegalesOpen(true)}
      />

      <GateModal
        isOpen={gate.isOpen}
        name={gate.name}
        setName={gate.setName}
        email={gate.email}
        setEmail={gate.setEmail}
        acceptPrivacy={gate.acceptPrivacy}
        setAcceptPrivacy={gate.setAcceptPrivacy}
        loading={gate.loading}
        error={gate.error}
        onActivate={gate.activateChat}
      />

      <>
        <div style={{width:'100%', maxWidth:'1400px', margin:'0 auto', padding:'0 1rem'}}>
        <ChatContainer
          title={TEXTS.home.title}
          subtitle={TEXTS.home.subtitle}
          messages={chat.messages}
          conversationId={chat.conversationId}
          loading={chat.loading}
          onSendMessage={handleSendMessage}
          onChipClick={handleChipClick}
          userName={gate.name}
        />
        </div>

        <Footer />
      </>

      <LegalesModal isOpen={legalesOpen} onClose={() => setLegalesOpen(false)} />
    </>
  );
}

export default Home;
