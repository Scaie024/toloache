import React from 'react';
import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';

export function CasosUso() {
  return (
    <>
      <Header />
      <main>
        <div style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
          <h1>Casos de Uso: Historias Reales de Transformación.</h1>
          <p>Cómo ayudamos a empresas como la tuya a ganar eficiencia con ROI {'>'}250%.</p>
          {/* Casos detallados */}
        </div>
      </main>
      <Footer />
    </>
  );
}

export default CasosUso;
