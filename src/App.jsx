import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home.jsx';
import Escalados from './pages/Escalados.jsx';
import AgentePlus from './pages/AgentePlus.jsx';
import Workshop from './pages/Workshop.jsx';
import CasosUso from './pages/CasosUso.jsx';
import ErrorBoundary from './components/ErrorBoundary.jsx';
import './styles/globals.css';
import './styles/layout.css';
import './styles/components.css';
import './styles/responsive-fixes.css';
import './styles/breakpoints-advanced.css';
import './styles/dark-theme.css';
import './styles/theme-toggle.css';

function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/escalados" element={<Escalados />} />
          <Route path="/agente-plus" element={<AgentePlus />} />
          <Route path="/workshop" element={<Workshop />} />
          <Route path="/casos-uso" element={<CasosUso />} />
        </Routes>
      </BrowserRouter>
    </ErrorBoundary>
  );
}

export default App;
