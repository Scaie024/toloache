import React, { useEffect } from 'react';
import Header from '../components/Header.jsx';
import GateModal from '../components/GateModal.jsx';
import ChatContainer from '../components/ChatContainer.jsx';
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
    <>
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
        <h1 style={{ position: 'absolute', width: '1px', height: '1px', overflow: 'hidden' }}>scAIe - Consultoría Open-Source + IA para PyMEs</h1>

        {/* SECCIÓN TÍTULO */}
        <section style={{ background: '#e4e2dd', padding: isMobile ? '1.5rem 1rem 1.2rem' : '4rem 2rem 3rem', textAlign: 'center', borderBottom: '1px solid #000000' }}>
          <h2 style={{ fontSize: isMobile ? '1.6rem' : '2.8rem', fontWeight: '900', margin: '0 0 0.8rem', color: '#000000', lineHeight: '1.2', letterSpacing: '-0.5px' }}>Soluciones de IA empresarial para tu operación</h2>
          <p style={{ fontSize: isMobile ? '0.85rem' : '1.1rem', color: '#000000', maxWidth: '900px', margin: '0 auto', lineHeight: '1.6' }}>
            Optimización de procesos, automatización inteligente y consultoría especializada para PyMEs y medianas empresas.
          </p>
        </section>

        {/* SECCIÓN PRINCIPAL: 20/80 LAYOUT */}
        <section style={{ display: isMobile ? 'flex' : 'grid', gridTemplateColumns: isMobile ? undefined : '300px 1fr', flexDirection: isMobile ? 'column' : undefined, gap: isMobile ? '0.8rem' : '2rem', padding: isMobile ? '0.8rem' : '2rem', background: '#e4e2dd', minHeight: isMobile ? 'auto' : 'calc(100vh - 400px)' }}>
          {!isMobile ? (
            <aside style={{ background: '#e4e2dd', border: '1px solid #000000', borderRadius: '36px', padding: '2.5rem 1.5rem', height: 'fit-content', position: 'sticky', top: 'calc(var(--header-h, 70px) + 2rem)' }}>
              <h3 style={{ fontSize: '1.75rem', fontWeight: '900', margin: '0 0 2rem', color: '#000000', textAlign: 'center' }}>CÓMO FUNCIONA</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                {[
                  { num: 1, title: 'Te pediremos tu nombre para identificarte', desc: 'Nos interesa saber quién eres para personalizar nuestro servicio a tu realidad empresarial.' },
                  { num: 2, title: 'Manda un mensaje con tu duda', desc: 'Escribe cualquier pregunta que tengas de nosotros, de nuestro sitio o de alguno de nuestros productos. Responderemos en tiempo real.' },
                  { num: 3, title: 'Conversa, aprende y decide', desc: 'Interactúa con nuestro asistente IA. Entiende cómo funcionan nuestras soluciones y descubre cuál es la mejor para ti.' }
                ].map(({num, title, desc}) => (
                  <div key={num} style={{ display: 'flex', gap: '1rem' }}>
                    <div style={{ width: '50px', height: '50px', borderRadius: '50%', background: '#000000', color: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '900', fontSize: '1.5rem', flexShrink: 0 }}>{num}</div>
                    <div>
                      <p style={{ fontSize: '0.95rem', fontWeight: '900', margin: '0 0 0.5rem', color: '#000000' }}>{title}</p>
                      <p style={{ fontSize: '0.85rem', margin: 0, color: '#333333', lineHeight: '1.4' }}>{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </aside>
          ) : (
            <button onClick={() => setInstructionsOpen(!instructionsOpen)} style={{ padding: '0.65rem 1.25rem', background: '#000000', color: '#ffffff', border: 'none', borderRadius: '20px', fontWeight: '900', fontSize: '0.8rem', cursor: 'pointer', order: 1, alignSelf: 'flex-start', marginBottom: '0.5rem' }}>
              {instructionsOpen ? '✕ Cerrar' : '☰ ¿Cómo funciona?'}
            </button>
          )}

          <div style={{ display: 'flex', flexDirection: 'column', background: '#e4e2dd', border: '1px solid #000000', borderRadius: '36px', padding: isMobile ? '1.2rem' : '2rem', minHeight: isMobile ? '480px' : 'auto', order: isMobile ? 2 : 0 }}>
            <div style={{ marginBottom: isMobile ? '0.8rem' : '1.5rem', display: 'flex', alignItems: 'flex-start', gap: isMobile ? '0.75rem' : '1rem' }}>
              <div style={{ width: isMobile ? '40px' : '50px', height: isMobile ? '40px' : '50px', borderRadius: '50%', background: '#000000', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#e4e2dd', fontWeight: '900', fontSize: '0.7rem', flexShrink: 0 }}>scAI</div>
              <p style={{ fontSize: isMobile ? '0.8rem' : '0.95rem', color: '#000000', margin: 0, lineHeight: '1.4' }}>
                Buenos días. Soy scAI, tu asistente de optimización empresarial.<br />¿Cuál es tu desafío operativo hoy?
              </p>
            </div>
            <ChatContainer title="scAIe" subtitle="Consultoría IA & Open-Source" messages={chat.messages} conversationId={chat.conversationId} loading={chat.loading} error={chat.error} onSendMessage={handleSendMessage} onChipClick={handleChipClick} userName={gate.name} showPersistentChips={true} />
          </div>
        </section>

        {isMobile && instructionsOpen && (
          <section style={{ background: '#e4e2dd', padding: '1.5rem', borderTop: '1px solid #000000' }}>
            <aside style={{ background: '#e4e2dd', border: '1px solid #000000', borderRadius: '36px', padding: '2rem 1.5rem' }}>
              <h3 style={{ fontSize: '1.5rem', fontWeight: '900', margin: '0 0 1.5rem', color: '#000000', textAlign: 'center' }}>CÓMO FUNCIONA</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                {[
                  { num: 1, title: 'Te pediremos tu nombre para identificarte', desc: 'Nos interesa saber quién eres para personalizar nuestro servicio a tu realidad empresarial.' },
                  { num: 2, title: 'Manda un mensaje con tu duda', desc: 'Escribe cualquier pregunta que tengas de nosotros, de nuestro sitio o de alguno de nuestros productos. Responderemos en tiempo real.' },
                  { num: 3, title: 'Conversa, aprende y decide', desc: 'Interactúa con nuestro asistente IA. Entiende cómo funcionan nuestras soluciones y descubre cuál es la mejor para ti.' }
                ].map(({num, title, desc}) => (
                  <div key={num} style={{ display: 'flex', gap: '1rem' }}>
                    <div style={{ width: '45px', height: '45px', borderRadius: '50%', background: '#000000', color: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '900', fontSize: '1.2rem', flexShrink: 0 }}>{num}</div>
                    <div>
                      <p style={{ fontSize: '0.9rem', fontWeight: '900', margin: '0 0 0.3rem', color: '#000000' }}>{title}</p>
                      <p style={{ fontSize: '0.8rem', margin: 0, color: '#333333', lineHeight: '1.3' }}>{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </aside>
          </section>
        )}

        {/* SECCIÓN: SOBRE scAIe + 3 TARJETAS */}
        <section style={{ background: '#e4e2dd', padding: isMobile ? '2rem 1rem' : '10rem 2rem', textAlign: 'center', overflow: 'hidden' }}>
          <h2 style={{ fontSize: isMobile ? '1.6rem' : '3rem', fontWeight: '900', marginBottom: '0.4rem', color: '#000000', fontFamily: "'Archivo Black', 'Archivo', sans-serif", lineHeight: '1.1' }}>SOBRE scAIe</h2>
          <p style={{ maxWidth: '900px', margin: '0 auto 1.5rem', fontSize: isMobile ? '0.8rem' : '1rem', lineHeight: '1.6', color: '#000000', padding: isMobile ? '0 0.5rem' : '0' }}>
            Desarrollamos la metodología <strong>OPT</strong> (Optimización, Procesos, Transformación), que convierte operaciones manuales complejas en sistemas automatizados escalables usando tecnología open-source especializada.
          </p>
          <p style={{ maxWidth: '900px', margin: '0 auto 1.2rem', fontSize: isMobile ? '0.75rem' : '1.1rem', lineHeight: '1.6', color: '#000000', padding: isMobile ? '0 0.5rem' : '0' }}>
            Transformamos tecnología open-source en soluciones empresariales robustas, eliminando complejidad técnica para generar valor operacional inmediato. Empresas medianas que enfrentaban pérdidas por ineficiencia operativa ahora cuentan con procesos automatizados, IA especializada y dashboards de control real que optimizan productividad y reducen costos.
          </p>
          <p style={{ maxWidth: '900px', margin: '0 auto 2rem', fontSize: isMobile ? '0.8rem' : '1.1rem', fontWeight: '900', color: '#000000', lineHeight: '1.4' }}>
            -40% tiempos muertos · +30% productividad operacional · ROI promedio 280% en 12 meses
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(3, 1fr)', gap: isMobile ? '1.25rem' : '2rem', maxWidth: isMobile ? '100%' : '1400px', margin: '0 auto', padding: isMobile ? '0 0.5rem' : '0' }}>
            <div style={{ background: '#ffffff', border: '2px solid #000000', borderRadius: '44px', padding: isMobile ? '1.25rem 1rem' : '2.5rem 2rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', textAlign: 'left', overflow: 'hidden' }}>
              <div>
                <h3 style={{ fontSize: isMobile ? '1.05rem' : '1.4rem', fontWeight: '900', margin: '0 0 0.6rem', color: '#000000', fontFamily: "'Archivo Black', 'Archivo', sans-serif" }}>Escalados(2)</h3>
                <p style={{ fontSize: isMobile ? '0.75rem' : '0.95rem', margin: '0 0 0.5rem', color: '#000000', lineHeight: '1.5', fontWeight: '700' }}>Rediseño integral de procesos críticos en 12 meses</p>
                <p style={{ fontSize: isMobile ? '0.7rem' : '0.9rem', margin: '0 0 0.6rem', color: '#333333', lineHeight: '1.4' }}>Identificamos ineficiencias, automatizamos workflows y escalamos operaciones con tecnología open-source robusta. Procesos complejos se vuelven simples, medibles y rentables.</p>
                <p style={{ fontSize: isMobile ? '0.65rem' : '0.85rem', fontWeight: '700', margin: '0 0 0.3rem', color: '#666666' }}>IDEAL PARA: Empresas medianas con operaciones confusas</p>
                <p style={{ fontSize: isMobile ? '0.75rem' : '0.95rem', fontWeight: '900', margin: 0, color: '#000000' }}>-40% retrabajos · +30% eficiencia · ROI &gt;250%</p>
              </div>
              <a href={`https://wa.me/525625041732?text=${encodeURIComponent('Requiero información sobre Escalados(2) para optimizar mi proceso de ___')}`} target="_blank" rel="noopener noreferrer" style={{ padding: isMobile ? '0.8rem 1.25rem' : '0.9rem 1.5rem', background: '#000000', color: '#e4e2dd', border: 'none', borderRadius: '20px', fontWeight: '900', fontSize: isMobile ? '0.8rem' : '0.9rem', cursor: 'pointer', textDecoration: 'none', textAlign: 'center', transition: 'all 0.3s ease', marginTop: isMobile ? '0.75rem' : '1rem' }} onMouseEnter={(e) => { e.target.style.background = '#25D366'; e.target.style.color = '#000000'; }} onMouseLeave={(e) => { e.target.style.background = '#000000'; e.target.style.color = '#e4e2dd'; }}>Solicitar información sobre Escalados(2)</a>
            </div>
            <div style={{ background: '#ffffff', border: '2px solid #000000', borderRadius: '44px', padding: isMobile ? '1.5rem 1.25rem' : '2.5rem 2rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', textAlign: 'left' }}>
              <div>
                <h3 style={{ fontSize: isMobile ? '1.15rem' : '1.4rem', fontWeight: '900', margin: '0 0 0.75rem', color: '#000000', fontFamily: "'Archivo Black', 'Archivo', sans-serif" }}>Agente+</h3>
                <p style={{ fontSize: isMobile ? '0.85rem' : '0.95rem', margin: '0 0 0.6rem', color: '#000000', lineHeight: '1.5', fontWeight: '700' }}>Asistencia inteligente disponible 24/7 en infraestructura local</p>
                <p style={{ fontSize: isMobile ? '0.8rem' : '0.9rem', margin: '0 0 0.8rem', color: '#333333', lineHeight: '1.4' }}>Responde consultas operativas, procesa información y libera a tu equipo de tareas repetitivas. IA que trabaja como un empleado más, sin costos de suscripción recurrentes.</p>
                <p style={{ fontSize: isMobile ? '0.75rem' : '0.85rem', fontWeight: '700', margin: '0 0 0.4rem', color: '#666666' }}>IDEAL PARA: Mejorar atención y automatizar consultas</p>
                <p style={{ fontSize: isMobile ? '0.85rem' : '0.95rem', fontWeight: '900', margin: 0, color: '#000000' }}>+29% conversión · -62% tiempo administrativo</p>
              </div>
              <a href={`https://wa.me/525625041732?text=${encodeURIComponent('Necesito conocer cómo Agente+ puede reducir nuestra carga de atención al cliente')}`} target="_blank" rel="noopener noreferrer" style={{ padding: isMobile ? '0.8rem 1.25rem' : '0.9rem 1.5rem', background: '#000000', color: '#e4e2dd', border: 'none', borderRadius: '20px', fontWeight: '900', fontSize: isMobile ? '0.8rem' : '0.9rem', cursor: 'pointer', textDecoration: 'none', textAlign: 'center', transition: 'all 0.3s ease', marginTop: isMobile ? '0.75rem' : '1rem' }} onMouseEnter={(e) => { e.target.style.background = '#25D366'; e.target.style.color = '#000000'; }} onMouseLeave={(e) => { e.target.style.background = '#000000'; e.target.style.color = '#e4e2dd'; }}>Solicitar información sobre Agente+</a>
            </div>

            <div style={{ background: '#ffffff', border: '2px solid #000000', borderRadius: '44px', padding: isMobile ? '1.5rem 1.25rem' : '2.5rem 2rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', textAlign: 'left' }}>
              <div>
                <h3 style={{ fontSize: isMobile ? '1.15rem' : '1.4rem', fontWeight: '900', margin: '0 0 0.75rem', color: '#000000', fontFamily: "'Archivo Black', 'Archivo', sans-serif" }}>Workshop</h3>
                <p style={{ fontSize: isMobile ? '0.85rem' : '0.95rem', margin: '0 0 0.6rem', color: '#000000', lineHeight: '1.5', fontWeight: '700' }}>Capacitación práctica de 2-4 horas + herramientas permanentes</p>
                <p style={{ fontSize: isMobile ? '0.8rem' : '0.9rem', margin: '0 0 0.8rem', color: '#333333', lineHeight: '1.4' }}>Tu equipo aprende a usar tecnología open-source especializada y gana autonomía operativa inmediata. Metodología OPT aplicada por el personal, resultados desde el primer día.</p>
                <p style={{ fontSize: isMobile ? '0.75rem' : '0.85rem', fontWeight: '700', margin: '0 0 0.4rem', color: '#666666' }}>IDEAL PARA: Empoderar tu equipo técnico</p>
                <p style={{ fontSize: isMobile ? '0.85rem' : '0.95rem', fontWeight: '900', margin: 0, color: '#000000' }}>+25% eficiencia inmediata</p>
              </div>
              <a href={`https://wa.me/525625041732?text=${encodeURIComponent('Quiero agendar un Workshop de capacitación para mi equipo de ___')}`} target="_blank" rel="noopener noreferrer" style={{ padding: isMobile ? '0.8rem 1.25rem' : '0.9rem 1.5rem', background: '#000000', color: '#e4e2dd', border: 'none', borderRadius: '20px', fontWeight: '900', fontSize: isMobile ? '0.8rem' : '0.9rem', cursor: 'pointer', textDecoration: 'none', textAlign: 'center', transition: 'all 0.3s ease', marginTop: isMobile ? '0.75rem' : '1rem' }} onMouseEnter={(e) => { e.target.style.background = '#25D366'; e.target.style.color = '#000000'; }} onMouseLeave={(e) => { e.target.style.background = '#000000'; e.target.style.color = '#e4e2dd'; }}>Agendar Workshop</a>
            </div>
          </div>
        </section>
      </main>

      <WhatsAppButton />
      <LegalesModal isOpen={legalesOpen} onClose={() => setLegalesOpen(false)} />
    </>
  );
}

export default Home;
