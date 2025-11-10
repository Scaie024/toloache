import React from 'react';
import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';

export function AgentePlus() {
  return (
    <>
      <Header />
      <main>
        <div style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
          <h1>Agente+: IA Local para Conversaciones Eficientes.</h1>
          <p>Convierte chats en clientes con respuestas 24/7, costo operativo cero y datos locales.</p>
          {/* Contenido detallado del producto */}
        </div>
      </main>
      <Footer />
    </>
  );
}

export default AgentePlus;
