import React from 'react';
import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';

export function Workshop() {
  return (
    <>
      <Header />
      <main>
        <div style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
          <h1>Workshop: Eficiencia IA en 2-4 Horas.</h1>
          <p>Activa herramientas prácticas con guía y kit para resultados inmediatos.</p>
          {/* Contenido detallado del producto */}
        </div>
      </main>
      <Footer />
    </>
  );
}

export default Workshop;
