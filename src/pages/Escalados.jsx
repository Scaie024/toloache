import React from 'react';
import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';

export function Escalados() {
  return (
    <>
      <Header />
      <main>
        <div style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
          <h1>Escalados(2): Estandariza y Automatiza en 12 Meses.</h1>
          <p>OPT para tu proceso clave —de caos manual a operaciones medibles, con beneficios -40% retrabajos y +30% productividad.</p>
          {/* Contenido detallado del producto */}
        </div>
      </main>
      <Footer />
    </>
  );
}

export default Escalados;
