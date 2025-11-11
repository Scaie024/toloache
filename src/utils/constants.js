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
    title: 'Conversa con scAI.',
    subtitle: 'Explora productos, costos y casos reales en una charla simple y directa. Tus datos se procesan localmente y con LFPDPPP —para que preguntes con confianza. Cuéntanos tu contexto y te guiamos a la mejor solución open‑source para tu escala, paso a paso y sin jerga técnica.',
    gate: {
      title: 'Activa tu chat',
      description: 'Ingresa tu nombre o alias para activar el chat y empezar la conversación personalizada (requerido para registrar contacto y respuestas fluidas, como en WhatsApp). Esto nos ayuda a hacer la experiencia más útil y personalizada, con todo protegido desde el primer momento.',
      checkbox: 'Acepto privacidad —datos protegidos, accede o borra con ARCO cuando quieras (solicitud > verificación 24h > respuesta 20 días, todo simple, sin costos y con soporte dedicado para entender tus derechos).',
      button: 'Activar chat',
      placeholder: 'Tu nombre o alias',
    },
    welcome: (name) => `¡Hola ${name}! Soy scAI, tu asistente para optimizar operaciones. Puedo explicar productos como Escalados(2) con fases paso a paso y ejemplos reales de PyMEs, validar si Agente+ aplica a tus chats con diagnóstico rápido y score personalizado, o agendar Workshop personalizado para quick wins que se adaptan a tu equipo. ¿Qué duda tienes hoy sobre open-source, costos o IA? Elige un chip o escribe libremente —estoy aquí para hacerte la vida más fácil, con datos locales y cumplimiento total.`,
    chips: [
      { label: 'Agendar 15 min', action: 'agendar' },
      { label: 'Ver costos', action: 'costos' },
      { label: '¿Me aplica?', action: 'diagnostico' },
      { label: 'Explorar casos', action: 'casos' },
    ],
  },
  footer: {
    about: 'Somos scAIe, consultora de tecnología open-source enfocada en costo-beneficio máximo y IA aplicada para PyMEs y medianas. Nuestra metodología OPT transforma caos operacional en eficiencia medible y sostenible.',
    products: [
      {
        title: 'Escalados(2)',
        description: 'Rediseño 12 meses OPT para proceso clave',
        benefit: '-40% retrabajos, +30% eficiencia',
        cta: 'Explora',
      },
      {
        title: 'Agente+',
        description: 'IA local en mini PC con conversaciones 24/7',
        benefit: 'Conversión >20%, costo operativo cero',
        cta: 'Descubre',
      },
      {
        title: 'Workshop',
        description: 'Taller 2-4h con herramientas IA prácticas',
        benefit: '+25% eficiencia inmediata',
        cta: 'Reserva',
      },
    ],
  },
  legales: {
    privacidad: 'Tus datos solo para ayudarte, bajo LFPDPPP con finalidades transparentes como agendar citas.',
    arco: 'Accede, corrige o borra en pasos simples: Solicita aquí > Verificamos en 24h > Respondemos en 20 días.',
    cookies: 'Elige qué usamos (necesarias para chat, analíticas para mejorar el sitio, marketing opcional —configura o revoca anytime).',
    transferencias: 'Datos seguros; te notificamos si viajan, siempre con protección extra.',
    retencion: 'Guardamos lo esencial (12 meses leads, luego anonimizamos automáticamente).',
    seguridad: 'Todo encriptado TLS, con logs auditados para tu paz mental.',
  },
};
