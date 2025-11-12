// Colores
export const COLORS = {
  primary: '#e4e2dd',
  dark: '#000000',
  hover: '#22c55e', // verde para hover
};

// URLs
export const URLS = {
  chatwoot: import.meta.env.VITE_CHATWOOT_URL || 'https://chatwoot.scaie.com.mx',
  webhook: import.meta.env.VITE_WEBHOOK_URL || 'https://inicio.scaie.com.mx/chatwoot/webhook',
  whatsapp: 'https://wa.me/525625041732',
  discoveryForm: import.meta.env.VITE_DISCOVERY_FORM_URL || 'https://inicio.scaie.com.mx/form/descubrimiento',
  schedule15: import.meta.env.VITE_SCHEDULE_15_URL || 'https://cal.com/tu-usuario/intro-15'
};

// API
export const API = {
  // No exponer tokens en el cliente. Usa el backend proxy para firmar peticiones.
  token: import.meta.env.VITE_CHATWOOT_API_TOKEN || '',
  accountId: import.meta.env.VITE_CHATWOOT_ACCOUNT_ID || '1',
};

// Textos estáticos
export const TEXTS = {
  header: {
    logo: 'scAIe',
    nav: ['Inicio', 'Escalados(2)', 'Agente+', 'Workshop', 'Casos de Uso'],
    legales: 'Legales',
  },
  home: {
    title: 'Optimiza tu operación',
    subtitle: 'Conversa con scAI sobre cómo simplificar tus procesos, reducir retrabajos y automatizar lo que consume tiempo. Datos locales, privacidad garantizada, y soluciones diseñadas para PyMEs que buscan crecer sin complejidad.',
    gate: {
      title: 'Comencemos juntos',
      description: 'Cuéntanos tu nombre para personalizar la conversación. Usamos esto para guardar tu progreso y contactarte solo si lo autorizas.',
      checkbox: 'Acepto que mis datos se procesen localmente, protegidos bajo LFPDPPP. Puedo solicitar acceso, modificación o eliminación en cualquier momento.',
      button: 'Activar chat',
      placeholder: 'Tu nombre o alias',
    },
    welcome: (name) => `Hola ${name}, soy scAI. Te ayudaré a explorar cómo optimizar tus procesos, desde diagnósticos rápidos hasta propuestas de implementación. Puedo explicar nuestros servicios, evaluar si tienes oportunidades de mejora, o agendar una conversación más profunda con el equipo. ¿Por dónde empezamos?`,
    chips: [
      { label: 'Agendar conversación', action: 'agendar' },
      { label: 'Evaluar oportunidades', action: 'diagnostico' },
      { label: 'Conocer servicios', action: 'casos' },
      { label: 'Descargar guía', action: 'costos' },
    ],
  },
  footer: {
    about: 'scAIe ayuda a PyMEs y medianas a optimizar sus operaciones mediante diagnósticos claros, procesos mejorados y tecnología accesible. Nos enfocamos en entregar valor real, manteniendo tus datos seguros y tu privacidad protegida.',
    products: [
      {
        title: 'Escalados',
        description: 'Diagnóstico y rediseño de procesos críticos',
        benefit: 'Procesos clarificados, equipos alineados',
        cta: 'Conocer',
      },
      {
        title: 'Agente IA',
        description: 'Automatización de conversaciones con privacidad',
        benefit: 'Disponible 24/7, bajo tu control',
        cta: 'Descubrir',
      },
      {
        title: 'Workshop',
        description: 'Sesiones prácticas de optimización e IA',
        benefit: 'Aplicable desde el primer día',
        cta: 'Agendar',
      },
    ],
  },
  legales: {
    privacidad: 'Tu información se usa solo para mejorar tu experiencia y contactarte sobre servicios que solicitaste. Cumplimos LFPDPPP y regulaciones de protección de datos.',
    arco: 'Tienes derecho a acceder, corregir o eliminar tu información en cualquier momento. Contáctanos directamente y procesaremos tu solicitud dentro de los plazos establecidos.',
    cookies: 'Usamos cookies esenciales para que el chat funcione. Las analíticas nos ayudan a mejorar. Puedes desactivar cookies opcionales en cualquier momento.',
    transferencias: 'Tus datos se procesan localmente primero. Cualquier transferencia adicional se hace con tu consentimiento y protección extra.',
    retencion: 'Guardamos datos de contacto mientras sea relevante para nuestros servicios, luego eliminamos automáticamente. Puedes pedir eliminación inmediata.',
    seguridad: 'Toda comunicación está encriptada. Acceso restringido, auditorías periódicas y cumplimiento de estándares de seguridad.',
  },
};
