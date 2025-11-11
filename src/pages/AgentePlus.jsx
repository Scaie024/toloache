import React, { useState } from 'react';
import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';
import LegalesModal from '../components/LegalesModal.jsx';

export function AgentePlus() {
  const [legalesOpen, setLegalesOpen] = useState(false);
  return (
    <>
      <Header onLegalesClick={() => setLegalesOpen(true)} />
      <main className="container-center">
        <div className="page-wrapper" role="region" aria-labelledby="agenteplus-titulo">
          <h1 id="agenteplus-titulo">Agente+: IA Local para Conversaciones Eficientes.</h1>
          <p>Convierte chats en clientes con respuestas 24/7, costo operativo cero y datos locales.</p>
          {/* Contenido detallado del producto */}
        </div>
      </main>
      <Footer />
      <LegalesModal isOpen={legalesOpen} onClose={() => setLegalesOpen(false)} />
    </>
  );
}

export default AgentePlus;
