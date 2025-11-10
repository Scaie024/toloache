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
  }, []);

  // Cargar mensajes cuando se activa el chat
  useEffect(() => {
    if (gate.contactId && !chat.conversationId) {
      chat.loadMessagesFromStorage();
      // Mostrar mensaje de bienvenida
      if (chat.messages.length === 0) {
        setTimeout(() => {
          chat.addBotMessage(TEXTS.home.welcome(gate.name));
        }, 500);
      }
    }
  }, [gate.contactId]);

  const handleChipClick = (action) => {
    const response = generateChatbotResponse(action);
    chat.addBotMessage(response.message, response.metadata);
  };

  const handleSendMessage = (messageText) => {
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
        onNavClick={handleNavClick}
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

      {!gate.isOpen && gate.contactId && (
        <>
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

          <Footer />
        </>
      )}

      <LegalesModal isOpen={legalesOpen} onClose={() => setLegalesOpen(false)} />
    </>
  );
}

export default Home;
