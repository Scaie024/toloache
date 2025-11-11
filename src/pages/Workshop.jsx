import React, { useState } from 'react';
import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';
import LegalesModal from '../components/LegalesModal.jsx';

export function Workshop() {
  const [legalesOpen, setLegalesOpen] = useState(false);
  return (
    <>
      <Header onLegalesClick={() => setLegalesOpen(true)} />
      <main className="container-center">
        <div className="page-wrapper" role="region" aria-labelledby="workshop-titulo">
          <h1 id="workshop-titulo">Workshop: Eficiencia IA en 2-4 Horas.</h1>
          <p>Activa herramientas prácticas con guía y kit para resultados inmediatos.</p>
          {/* Contenido detallado del producto */}
        </div>
      </main>
      <Footer />
      <LegalesModal isOpen={legalesOpen} onClose={() => setLegalesOpen(false)} />
    </>
  );
}

export default Workshop;
