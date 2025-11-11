import React from 'react';
import { useState } from 'react';
import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';
import LegalesModal from '../components/LegalesModal.jsx';

export function Escalados() {
  const [legalesOpen, setLegalesOpen] = useState(false);
  return (
    <>
      <Header onLegalesClick={() => setLegalesOpen(true)} />
      <main className="container-center">
        <div className="page-wrapper" role="region" aria-labelledby="escalados-titulo">
          <h1 id="escalados-titulo">Escalados(2): Estandariza y Automatiza en 12 Meses.</h1>
          <p>OPT para tu proceso clave — de caos manual a operaciones medibles, con beneficios -40% retrabajos y +30% productividad.</p>
          {/* Contenido detallado del producto */}
        </div>
      </main>
      <Footer />
      <LegalesModal isOpen={legalesOpen} onClose={() => setLegalesOpen(false)} />
    </>
  );
}

export default Escalados;
