/**
 * Respuestas templated del chatbot
 * Interpreta acciones de chips y genera respuestas
 */

export const chatbotResponses = {
  agendar: {
    message: 'Perfecto, vamos a agendar una cita con nuestro experto. Te ofrecemos disponibilidad en los próximos 7 días. ¿Cuál es tu email para confirmarte la cita?',
    metadata: { action: 'agendar', type: 'request_email' },
  },

  costos: {
    message: `Aquí están nuestros rangos iniciales:

**Escalados(2)**: $12k/mes + IVA
- 60% consultoría experta y personalizada
- 40% tools y training
- Ideal para procesos grandes de ventas, logística o soporte
- ROI >250% en 12 meses

**Agente+**: $15k única (no recurrente)
- 45% hardware y setup
- 55% tools y training
- IA local 24/7 sin costos operativos
- ROI en 4 meses

**Workshop**: $5k por sesión
- 50% facilitador y sesión
- 50% kit y tools
- Duración flexible (2-4 horas)
- ROI 200% en 4 semanas

Descuentos disponibles: 10% anual, 15% grupos >15 personas, bundles con Agente+.

¿Cuál te interesa más? Agendemos para cotización exacta a tu escala.`,
    metadata: { action: 'costos', type: 'info' },
  },

  diagnostico: {
    message: 'Vamos a hacer un diagnóstico rápido de tu fit en 3 preguntas simples. Te daré un score 1-10 con recomendación personalizada.\n\n**Pregunta 1**: ¿Cuál es tu proceso clave que genera más ineficiencia? (e.g., soporte, ventas, logística, facturación)',
    metadata: { action: 'diagnostico', type: 'diagnostic_start', step: 1 },
  },

  diagnostico_step_2: {
    message: '**Pregunta 2**: ¿Cuál es tu principal dolor hoy? (e.g., delays, errores manuales, churn alto, costos elevados)',
    metadata: { action: 'diagnostico', type: 'diagnostic', step: 2 },
  },

  diagnostico_step_3: {
    message: '**Pregunta 3**: ¿Cuál es tu objetivo en 6 meses? (e.g., -50% delays, +30% productividad, -40% costos)',
    metadata: { action: 'diagnostico', type: 'diagnostic', step: 3 },
  },

  casos: {
    message: `Aquí están nuestros casos reales con ROI probado:

**Telco mediana (100 empleados) - Escalados(2)**
- Antes: Delays soporte >48h, churn 15%, costos +40% retrabajos
- Después: TTR -50% (4h), churn 8%, ahorros $150k anuales
- ROI: 250% en 12 meses

**Retail PyME (50 empleados) - Agente+**
- Antes: 200 chats manuales, equipo sobrecargado
- Después: +29% conversión, -62% tiempo staff, ventas +30%
- ROI: 280% en 4 meses

**B2B Startup (30 empleados) - Workshop**
- Antes: Flujos manuales, leads no cualificados
- Después: +26% leads cualificados, eficiencia inmediata
- ROI: 200% en 4 semanas

¿Cuál de estos escenarios se parece más a tu realidad? Agendemos para personalizar tu plan.`,
    metadata: { action: 'casos', type: 'info' },
  },

  default: {
    message: 'Entiendo tu pregunta. Déjame conectarte con un experto que pueda brindarte una respuesta más detallada y personalizada. ¿Cuál es tu email para que nos comuniquemos contigo?',
    metadata: { action: 'default', type: 'request_email' },
  },
};

/**
 * Generar respuesta basada en acción
 * @param {string} action - Acción del chip o user message
 * @param {string} userMessage - Mensaje del usuario (para contexto)
 * @returns {object} Objeto con mensaje y metadata
 */
export function generateChatbotResponse(action, userMessage = '') {
  // Si es una acción de chip, retornar respuesta directa
  if (chatbotResponses[action]) {
    return chatbotResponses[action];
  }

  // Si es diagnóstico paso 2 o 3, retornar paso siguiente
  if (action === 'diagnostico_next') {
    return chatbotResponses.diagnostico_step_2;
  }

  // Default para mensajes no reconocidos
  return chatbotResponses.default;
}

/**
 * Procesar respuesta de diagnóstico
 * @param {number} step - Paso del diagnóstico (1, 2, 3)
 * @param {string} answer - Respuesta del usuario
 * @returns {object} Score y recomendación
 */
export function processDiagnosticAnswer(step, answer) {
  // Lógica simplificada - en producción usar IA real
  const keywords = {
    alto: 3,
    urgente: 3,
    crítico: 3,
    grave: 3,
    dolor: 2,
    problema: 2,
    desafío: 1,
  };

  let score = 0;
  const lowerAnswer = answer.toLowerCase();

  Object.keys(keywords).forEach((keyword) => {
    if (lowerAnswer.includes(keyword)) {
      score += keywords[keyword];
    }
  });

  // Normalizar a 1-10
  score = Math.min(Math.max(Math.floor(score / 2) + 5, 1), 10);

  const recommendations = {
    escalados: {
      min: 7,
      message: 'Alto fit para Escalados(2): Tu proceso necesita estandarización completa y medible.',
    },
    agentePlus: {
      min: 6,
      message: 'Agente+ sería ideal: Automatizar parte significativa del proceso ahora mismo.',
    },
    workshop: {
      min: 1,
      message: 'Workshop es un buen primer paso: Rápido, práctico, resultados inmediatos.',
    },
  };

  let recommendation = recommendations.workshop.message;
  if (score >= recommendations.agentePlus.min) {
    recommendation = recommendations.agentePlus.message;
  }
  if (score >= recommendations.escalados.min) {
    recommendation = recommendations.escalados.message;
  }

  return {
    score,
    recommendation,
    nextStep: 'agendar',
  };
}
