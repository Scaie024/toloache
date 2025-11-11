import React, { useState } from 'react';
import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';
import LegalesModal from '../components/LegalesModal.jsx';

export function CasosUso() {
  const [legalesOpen, setLegalesOpen] = useState(false);
  return (
    <>
      <Header onLegalesClick={() => setLegalesOpen(true)} />
      <main className="container-center">
        <div className="page-wrapper" role="region" aria-labelledby="casosuso-titulo">
          <h1 id="casosuso-titulo">Casos de Uso: Historias Reales de Transformación.</h1>
          <p>Cómo ayudamos a empresas como la tuya a ganar eficiencia con ROI {'>'}250%.</p>
          {/* Casos detallados */}
        </div>
      </main>
      <Footer />
      <LegalesModal isOpen={legalesOpen} onClose={() => setLegalesOpen(false)} />
    </>
  );
}

export default CasosUso;
