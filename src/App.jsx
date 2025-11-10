import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useNavigate } from 'react-router-dom';
import Home from './pages/Home.jsx';
import Escalados from './pages/Escalados.jsx';
import AgentePlus from './pages/AgentePlus.jsx';
import Workshop from './pages/Workshop.jsx';
import CasosUso from './pages/CasosUso.jsx';
import './styles/globals.css';
import './styles/layout.css';
import './styles/components.css';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/escalados" element={<Escalados />} />
        <Route path="/agente-plus" element={<AgentePlus />} />
        <Route path="/workshop" element={<Workshop />} />
        <Route path="/casos-uso" element={<CasosUso />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
