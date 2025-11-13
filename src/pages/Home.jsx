import React, { useEffect } from 'react';
import Header from '../components/Header.jsx';
import GateModal from '../components/GateModal.jsx';
import ChatContainer from '../components/ChatContainer.jsx';
import ChatLayout from '../components/ChatLayout.jsx';
import LegalesModal from '../components/LegalesModal.jsx';
import WhatsAppButton from '../components/WhatsAppButton.jsx';
import { useSEO } from '../components/SEO.jsx';
import { useGateState } from '../hooks/useGateState.js';
import { useChatState } from '../hooks/useChatState.js';
import { generateChatbotResponse } from '../services/chatbotResponses.js';

export function Home() {
  useSEO('home');
  const gate = useGateState();
  const chat = useChatState(gate.contactId);
  const [legalesOpen, setLegalesOpen] = React.useState(false);
  const [instructionsOpen, setInstructionsOpen] = React.useState(false);

  console.log('[HOME_INIT] Gate state:', { isOpen: gate.isOpen, contactId: gate.contactId });

  useEffect(() => {
    console.log('[HOME_EFFECT1_START] Beginning load existing contact');
    gate.loadExistingContact();
    console.log('[HOME_EFFECT1_END] After load - contactId:', gate.contactId, 'isOpen:', gate.isOpen);
    // NO cerrar el modal aquí - déjalo que maneje su propio estado
  }, [gate]);

  useEffect(() => {
    if (!gate.contactId) {
      console.log('[HOME] No contactId yet');
      return;
    }
    console.log('[HOME] ContactId:', gate.contactId, 'ConversationId:', chat.conversationId);
    chat.loadMessagesFromStorage();
    if (chat.conversationId) {
      console.log('[HOME] Loading messages from Chatwoot for conversation:', chat.conversationId);
      // loadMessagesFromChatwoot retorna los mensajes pero no los actualiza en state
      // Simplemente accionamos el polling al actualizar el conversationId
      // El polling se iniciará automáticamente en useChatState.js
    } else if (chat.messages.length === 0) {
      console.log('[HOME] No conversation yet, showing welcome message');
      setTimeout(() => {
        chat.addBotMessage('Buenos días. Soy scAI, tu asistente de optimización empresarial.\n¿Cuál es tu desafío operativo?');
      }, 500);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [gate.contactId]);

  const handleChipClick = (action) => {
    const response = generateChatbotResponse(action);
    chat.addBotMessage(response.message, response.metadata);
  };

  const handleSendMessage = async (text) => {
    // Si no hay contacto, mostrar el gate modal antes de enviar
    if (!gate.contactId) {
      console.log('[HOME] No contactId yet, opening gate modal');
      gate.setIsOpen(true);
      return;
    }
    
    console.log('[HOME] handleSendMessage called with:', text);
    await chat.sendMessage(text);
    console.log('[HOME] After sendMessage - conversationId:', chat.conversationId, 'messages:', chat.messages.length);
  };

  console.log('[HOME_RENDER] Rendering with:', {
    contactId: gate.contactId,
    conversationId: chat.conversationId,
    messagesCount: chat.messages.length,
    messages: chat.messages.map(m => ({ id: m.id, content: m.content.substring(0, 50), sender: m.sender }))
  });

  const handleLogoClick = () => {
    gate.resetGate();
    chat.clearChat();
  };

  const isMobile = window.innerWidth < 768;

  return (
    <ChatLayout>
      <Header onLogoClick={handleLogoClick} onLegalesClick={() => setLegalesOpen(true)} />

      <GateModal
        isOpen={gate.isOpen && !gate.contactId}
        name={gate.name}
        setName={gate.setName}
        phone={gate.phone}
        setPhone={gate.setPhone}
        acceptPrivacy={gate.acceptPrivacy}
        setAcceptPrivacy={gate.setAcceptPrivacy}
        loading={gate.loading}
        error={gate.error}
        onActivate={gate.activateChat}
      />

      <main role="main" style={{ width: '100%', maxWidth: '100%', margin: '0 auto', background: '#e4e2dd', overflow: 'hidden' }}>
        <h1 style={{ position: 'absolute', width: '1px', height: '1px', overflow: 'hidden' }}>scAIe - Soluciones IA y Open-Source para Empresas</h1>

        {/* SECCIÓN INTRO: CONVERSA CON scAI */}
        <section style={{ background: '#e4e2dd', padding: isMobile ? '2rem 1rem 1.5rem' : '3rem 2rem 2rem', borderBottom: '2px solid #000000', textAlign: 'center', position: 'relative' }}>
          <h2 style={{ fontSize: isMobile ? '1.4rem' : '2.4rem', fontWeight: '900', margin: '0 0 0.5rem', color: '#000000', letterSpacing: '-0.5px' }}>Conversa con scAI</h2>
          <p style={{ fontSize: isMobile ? '0.9rem' : '1.05rem', color: '#000000', maxWidth: '700px', margin: '0 auto', lineHeight: '1.6', fontWeight: '500' }}>
            Nuestro agente inteligente está aquí para explicarte cualquier cosa de nuestro sitio, de nosotros y de cómo podemos ayudarte a escalar tu empresa.
          </p>
        </section>

        {/* SECCIÓN INSTRUCCIONES: CÓMO FUNCIONA */}
        <section style={{ background: '#e4e2dd', padding: isMobile ? '1.5rem 1rem' : '2rem', borderBottom: '1px solid #000000' }}>
          {!isMobile && (
            <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2rem' }}>
              {[
                { num: 1, title: 'Comparte tu nombre', desc: 'Te pediremos tu información para personalizar la conversación a tu contexto.' },
                { num: 2, title: 'Haz tus preguntas', desc: 'Pregunta sobre nuestros servicios, metodología o cómo podemos ayudarte a crecer.' },
                { num: 3, title: 'Obtén respuestas', desc: 'scAI responderá en tiempo real con soluciones adaptadas a tu empresa.' }
              ].map(({num, title, desc}) => (
                <div key={num} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
                  <div style={{ width: '50px', height: '50px', borderRadius: '50%', background: '#000000', color: '#e4e2dd', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '900', fontSize: '1.5rem', marginBottom: '1rem' }}>{num}</div>
                  <h4 style={{ fontSize: '1rem', fontWeight: '900', margin: '0 0 0.5rem', color: '#000000' }}>{title}</h4>
                  <p style={{ fontSize: '0.9rem', color: '#000000', margin: 0, lineHeight: '1.5' }}>{desc}</p>
                </div>
              ))}
            </div>
          )}
          {isMobile && (
            <>
              <button onClick={() => setInstructionsOpen(!instructionsOpen)} style={{ padding: '0.7rem 1.25rem', background: '#000000', color: '#e4e2dd', border: 'none', borderRadius: '20px', fontWeight: '900', fontSize: '0.8rem', cursor: 'pointer', marginBottom: '1rem', width: '100%' }}>
                {instructionsOpen ? '✕ Cerrar instrucciones' : '☰ Cómo funciona'}
              </button>
              {instructionsOpen && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {[
                    { num: 1, title: 'Comparte tu nombre', desc: 'Te pediremos tu información para personalizar la conversación a tu contexto.' },
                    { num: 2, title: 'Haz tus preguntas', desc: 'Pregunta sobre nuestros servicios, metodología o cómo podemos ayudarte a crecer.' },
                    { num: 3, title: 'Obtén respuestas', desc: 'scAI responderá en tiempo real con soluciones adaptadas a tu empresa.' }
                  ].map(({num, title, desc}) => (
                    <div key={num} style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                      <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: '#000000', color: '#e4e2dd', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '900', fontSize: '1.2rem', flexShrink: 0 }}>{num}</div>
                      <div>
                        <p style={{ fontSize: '0.9rem', fontWeight: '900', margin: '0 0 0.3rem', color: '#000000' }}>{title}</p>
                        <p style={{ fontSize: '0.8rem', color: '#000000', margin: 0, lineHeight: '1.4' }}>{desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
        </section>

        {/* SECCIÓN CHAT - FULL SCREEN */}
        <section style={{ background: '#e4e2dd', padding: isMobile ? '1rem' : '2rem', minHeight: isMobile ? '500px' : 'calc(100vh - 400px)', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <div style={{ display: 'flex', flexDirection: 'column', background: '#e4e2dd', border: '2px solid #000000', borderRadius: '20px', padding: isMobile ? '1.5rem' : '2.5rem', height: '100%', minHeight: isMobile ? '450px' : '600px', boxShadow: '0 8px 24px rgba(0,0,0,0.1)' }}>
            <ChatContainer 
              title="scAIe" 
              subtitle="Soluciones IA & Open-Source" 
              messages={chat.messages} 
              conversationId={chat.conversationId} 
              loading={chat.loading} 
              error={chat.error} 
              onSendMessage={handleSendMessage} 
              onChipClick={handleChipClick} 
              userName={gate.name} 
              showPersistentChips={true} 
            />
          </div>
        </section>

        {/* SECCIÓN: SOBRE scAIe */}
        <section style={{ background: '#e4e2dd', padding: isMobile ? '3rem 1rem' : '5rem 2rem', textAlign: 'center', borderTop: '2px solid #000000', borderBottom: '2px solid #000000' }}>
          <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
            <h2 style={{ fontSize: isMobile ? '1.8rem' : '3rem', fontWeight: '900', marginBottom: '1.5rem', color: '#000000', letterSpacing: '-1px' }}>SOBRE scAIe</h2>
            
            <div style={{ marginBottom: '2rem', textAlign: 'center' }}>
              <p style={{ fontSize: isMobile ? '0.95rem' : '1.1rem', lineHeight: '1.8', color: '#000000', marginBottom: '1.5rem', fontWeight: '500' }}>
                Somos una empresa especializada en <strong style={{ fontWeight: '900' }}>soluciones IA y Open-Source</strong> diseñadas para que las empresas escalen de forma inteligente y accesible.
              </p>
              <p style={{ fontSize: isMobile ? '0.9rem' : '1.05rem', lineHeight: '1.8', color: '#000000', marginBottom: '1.5rem' }}>
                Nos comprometemos con la <strong style={{ fontWeight: '900' }}>democratización de la tecnología</strong>. Creemos que toda empresa, sin importar su tamaño, merece acceso a soluciones de clase mundial sin depender de proveedores multinacionales.
              </p>
              <p style={{ fontSize: isMobile ? '0.9rem' : '1.05rem', lineHeight: '1.8', color: '#000000' }}>
                Trabajamos bajo la metodología <strong style={{ fontWeight: '900' }}>OPT</strong>: <strong style={{ fontWeight: '900' }}>Organización</strong> clara de procesos, <strong style={{ fontWeight: '900' }}>Procesos</strong> mejorados y documentados, y <strong style={{ fontWeight: '900' }}>Tecnología</strong> adaptada a tu contexto.
              </p>
            </div>

            {/* PILARES OPT */}
            <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(3, 1fr)', gap: isMobile ? '1.5rem' : '2rem', marginBottom: '0', padding: isMobile ? '0 0.5rem' : '0' }}>
              {[
                { letter: 'O', title: 'Organización', desc: 'Claridad en roles, responsabilidades y flujos de información. Equipos que saben exactamente qué hacen y por qué.' },
                { letter: 'P', title: 'Procesos', desc: 'Workflows diseñados, documentados y optimizados. Reducimos retrabajos, aumentamos eficiencia y escalabilidad.' },
                { letter: 'T', title: 'Tecnología', desc: 'Herramientas open-source, locales y controlables. Sin dependencias comerciales, con independencia tecnológica real.' }
              ].map(({letter, title, desc}, idx) => (
                <div key={idx} style={{ background: '#e4e2dd', border: '2px solid #000000', borderRadius: '16px', padding: isMobile ? '1.5rem 1.25rem' : '2rem 1.75rem', position: 'relative', overflow: 'hidden' }}>
                  <svg style={{ position: 'absolute', top: '-20px', right: '-20px', width: '100px', height: '100px', opacity: '0.08', pointerEvents: 'none' }} viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="40" fill="none" stroke="#000000" strokeWidth="2" />
                    <text x="50" y="60" fontSize="40" fontWeight="bold" textAnchor="middle" fill="#000000" opacity="0.3">{letter}</text>
                  </svg>
                  <div style={{ position: 'relative', zIndex: 1 }}>
                    <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: '#000000', color: '#e4e2dd', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '900', fontSize: '2rem', margin: '0 auto 1rem' }}>
                      {letter}
                    </div>
                    <h3 style={{ fontSize: isMobile ? '1.05rem' : '1.2rem', fontWeight: '900', margin: '0 0 0.75rem', color: '#000000' }}>{title}</h3>
                    <p style={{ fontSize: isMobile ? '0.8rem' : '0.9rem', color: '#000000', margin: 0, lineHeight: '1.6' }}>{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECCIÓN: FICHAS DE PRODUCTOS */}
        <section style={{ background: '#e4e2dd', padding: isMobile ? '3rem 1rem' : '4rem 2rem', textAlign: 'center' }}>
          <h2 style={{ fontSize: isMobile ? '1.8rem' : '2.8rem', fontWeight: '900', marginBottom: '0.5rem', color: '#000000', letterSpacing: '-0.5px' }}>NUESTROS PRODUCTOS</h2>
          <p style={{ fontSize: isMobile ? '0.9rem' : '1rem', color: '#000000', maxWidth: '700px', margin: '0 auto 3rem', lineHeight: '1.6' }}>
            Soluciones específicas para cada etapa de crecimiento de tu empresa
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(3, 1fr)', gap: isMobile ? '1.5rem' : '2rem', maxWidth: '1400px', margin: '0 auto', padding: isMobile ? '0 0.5rem' : '0' }}>
            {/* TARJETA 1: ESCALADOS */}
            <div style={{ background: '#e4e2dd', border: '3px solid #000000', borderRadius: '20px', padding: isMobile ? '1.5rem' : '2.5rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', textAlign: 'left', overflow: 'hidden', position: 'relative', transition: 'all 0.3s ease' }} onMouseEnter={(e) => { e.currentTarget.style.boxShadow = '0 12px 32px rgba(0,0,0,0.15)'; e.currentTarget.style.transform = 'translateY(-4px)'; }} onMouseLeave={(e) => { e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.transform = 'translateY(0)'; }}>
              <svg style={{ position: 'absolute', top: '-30px', right: '-30px', width: '140px', height: '140px', opacity: '0.1', pointerEvents: 'none' }} viewBox="0 0 100 100">
                <line x1="0" y1="0" x2="100" y2="100" stroke="#000000" strokeWidth="2" />
                <line x1="100" y1="0" x2="0" y2="100" stroke="#000000" strokeWidth="2" />
                <line x1="50" y1="0" x2="50" y2="100" stroke="#000000" strokeWidth="1.5" />
                <line x1="0" y1="50" x2="100" y2="50" stroke="#000000" strokeWidth="1.5" />
              </svg>
              <div style={{ position: 'relative', zIndex: 1 }}>
                <h3 style={{ fontSize: isMobile ? '1.1rem' : '1.3rem', fontWeight: '900', margin: '0 0 0.5rem', color: '#000000' }}>Escalados(2)</h3>
                <p style={{ fontSize: isMobile ? '0.8rem' : '0.9rem', margin: '0 0 0.5rem', color: '#000000', fontWeight: '700', lineHeight: '1.5' }}>Rediseño integral de procesos críticos</p>
                <p style={{ fontSize: isMobile ? '0.75rem' : '0.85rem', margin: '0 0 1rem', color: '#000000', lineHeight: '1.5' }}>Diagnosticamos ineficiencias, diseñamos workflows optimizados y automatizamos con tecnología open-source. Procesos que funcionen, equipos más productivos, resultados medibles.</p>
                <div style={{ fontSize: isMobile ? '0.7rem' : '0.8rem', fontWeight: '700', color: '#000000', marginBottom: '0.5rem' }}>-40% retrabajos</div>
                <div style={{ fontSize: isMobile ? '0.7rem' : '0.8rem', fontWeight: '700', color: '#000000', marginBottom: '0.5rem' }}>+30% eficiencia</div>
                <div style={{ fontSize: isMobile ? '0.7rem' : '0.8rem', fontWeight: '700', color: '#000000' }}>ROI &gt;250% en 12 meses</div>
              </div>
              <a href={`https://wa.me/525625041732?text=${encodeURIComponent('Requiero información sobre Escalados(2) para optimizar mi proceso de ___')}`} target="_blank" rel="noopener noreferrer" style={{ padding: isMobile ? '0.7rem 1.2rem' : '0.8rem 1.4rem', background: '#000000', color: '#e4e2dd', border: 'none', borderRadius: '14px', fontWeight: '900', fontSize: isMobile ? '0.75rem' : '0.8rem', cursor: 'pointer', textDecoration: 'none', textAlign: 'center', transition: 'all 0.3s ease', marginTop: isMobile ? '1rem' : '1.5rem', position: 'relative', zIndex: 1 }} onMouseEnter={(e) => { e.target.style.boxShadow = '0 4px 12px rgba(0,0,0,0.2)'; }} onMouseLeave={(e) => { e.target.style.boxShadow = 'none'; }}>Conocer más</a>
            </div>

            {/* TARJETA 2: AGENTE+ */}
            <div style={{ background: '#e4e2dd', border: '3px solid #000000', borderRadius: '20px', padding: isMobile ? '1.5rem' : '2.5rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', textAlign: 'left', overflow: 'hidden', position: 'relative', transition: 'all 0.3s ease' }} onMouseEnter={(e) => { e.currentTarget.style.boxShadow = '0 12px 32px rgba(0,0,0,0.15)'; e.currentTarget.style.transform = 'translateY(-4px)'; }} onMouseLeave={(e) => { e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.transform = 'translateY(0)'; }}>
              <svg style={{ position: 'absolute', top: '-40px', right: '-40px', width: '160px', height: '160px', opacity: '0.1', pointerEvents: 'none' }} viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="40" fill="none" stroke="#000000" strokeWidth="2" />
                <circle cx="50" cy="50" r="25" fill="none" stroke="#000000" strokeWidth="1.5" />
                <circle cx="50" cy="50" r="10" fill="none" stroke="#000000" strokeWidth="1" />
              </svg>
              <div style={{ position: 'relative', zIndex: 1 }}>
                <h3 style={{ fontSize: isMobile ? '1.1rem' : '1.3rem', fontWeight: '900', margin: '0 0 0.5rem', color: '#000000' }}>Agente+</h3>
                <p style={{ fontSize: isMobile ? '0.8rem' : '0.9rem', margin: '0 0 0.5rem', color: '#000000', fontWeight: '700', lineHeight: '1.5' }}>IA conversacional 24/7 en tu infraestructura</p>
                <p style={{ fontSize: isMobile ? '0.75rem' : '0.85rem', margin: '0 0 1rem', color: '#000000', lineHeight: '1.5' }}>Responde consultas, automatiza tareas repetitivas, libera tu equipo. IA que funciona como empleado más, controlado completamente por ti, sin suscripciones externas.</p>
                <div style={{ fontSize: isMobile ? '0.7rem' : '0.8rem', fontWeight: '700', color: '#000000', marginBottom: '0.5rem' }}>+29% conversión</div>
                <div style={{ fontSize: isMobile ? '0.7rem' : '0.8rem', fontWeight: '700', color: '#000000', marginBottom: '0.5rem' }}>-62% tiempo administrativo</div>
                <div style={{ fontSize: isMobile ? '0.7rem' : '0.8rem', fontWeight: '700', color: '#000000' }}>ROI 280%</div>
              </div>
              <a href={`https://wa.me/525625041732?text=${encodeURIComponent('Necesito conocer cómo Agente+ puede ayudarme con ___')}`} target="_blank" rel="noopener noreferrer" style={{ padding: isMobile ? '0.7rem 1.2rem' : '0.8rem 1.4rem', background: '#000000', color: '#e4e2dd', border: 'none', borderRadius: '14px', fontWeight: '900', fontSize: isMobile ? '0.75rem' : '0.8rem', cursor: 'pointer', textDecoration: 'none', textAlign: 'center', transition: 'all 0.3s ease', marginTop: isMobile ? '1rem' : '1.5rem', position: 'relative', zIndex: 1 }} onMouseEnter={(e) => { e.target.style.boxShadow = '0 4px 12px rgba(0,0,0,0.2)'; }} onMouseLeave={(e) => { e.target.style.boxShadow = 'none'; }}>Solicitar instalación</a>
            </div>

            {/* TARJETA 3: WORKSHOP */}
            <div style={{ background: '#e4e2dd', border: '3px solid #000000', borderRadius: '20px', padding: isMobile ? '1.5rem' : '2.5rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', textAlign: 'left', overflow: 'hidden', position: 'relative', transition: 'all 0.3s ease' }} onMouseEnter={(e) => { e.currentTarget.style.boxShadow = '0 12px 32px rgba(0,0,0,0.15)'; e.currentTarget.style.transform = 'translateY(-4px)'; }} onMouseLeave={(e) => { e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.transform = 'translateY(0)'; }}>
              <svg style={{ position: 'absolute', bottom: '-40px', left: '-40px', width: '160px', height: '160px', opacity: '0.1', pointerEvents: 'none' }} viewBox="0 0 100 100">
                <path d="M10,50 Q30,20 50,10 Q70,20 90,50 Q70,80 50,90 Q30,80 10,50" fill="none" stroke="#000000" strokeWidth="2" />
                <path d="M30,50 Q45,35 50,30 Q55,35 70,50" fill="none" stroke="#000000" strokeWidth="1.5" />
              </svg>
              <div style={{ position: 'relative', zIndex: 1 }}>
                <h3 style={{ fontSize: isMobile ? '1.1rem' : '1.3rem', fontWeight: '900', margin: '0 0 0.5rem', color: '#000000' }}>Workshop</h3>
                <p style={{ fontSize: isMobile ? '0.8rem' : '0.9rem', margin: '0 0 0.5rem', color: '#000000', fontWeight: '700', lineHeight: '1.5' }}>Capacitación práctica 2-4 horas</p>
                <p style={{ fontSize: isMobile ? '0.75rem' : '0.85rem', margin: '0 0 1rem', color: '#000000', lineHeight: '1.5' }}>Tu equipo aprende, gana autonomía operativa inmediata, implementa desde el primer día. Metodología OPT aplicada en vivo, herramientas que toman control real.</p>
                <div style={{ fontSize: isMobile ? '0.7rem' : '0.8rem', fontWeight: '700', color: '#000000', marginBottom: '0.5rem' }}>+25% eficiencia inmediata</div>
                <div style={{ fontSize: isMobile ? '0.7rem' : '0.8rem', fontWeight: '700', color: '#000000', marginBottom: '0.5rem' }}>Implementación el mismo día</div>
                <div style={{ fontSize: isMobile ? '0.7rem' : '0.8rem', fontWeight: '700', color: '#000000' }}>ROI 200%</div>
              </div>
              <a href={`https://wa.me/525625041732?text=${encodeURIComponent('Quiero agendar un Workshop para mi equipo de ___')}`} target="_blank" rel="noopener noreferrer" style={{ padding: isMobile ? '0.7rem 1.2rem' : '0.8rem 1.4rem', background: '#000000', color: '#e4e2dd', border: 'none', borderRadius: '14px', fontWeight: '900', fontSize: isMobile ? '0.75rem' : '0.8rem', cursor: 'pointer', textDecoration: 'none', textAlign: 'center', transition: 'all 0.3s ease', marginTop: isMobile ? '1rem' : '1.5rem', position: 'relative', zIndex: 1 }} onMouseEnter={(e) => { e.target.style.boxShadow = '0 4px 12px rgba(0,0,0,0.2)'; }} onMouseLeave={(e) => { e.target.style.boxShadow = 'none'; }}>Agendar sesión</a>
            </div>
          </div>
        </section>
      </main>

      <WhatsAppButton />
      <LegalesModal isOpen={legalesOpen} onClose={() => setLegalesOpen(false)} />
    </ChatLayout>
  );
}

export default Home;
