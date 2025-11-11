/**
 * SEO Metadata Configuration
 * Centraliza títulos, descripciones, keywords y schema.org para cada página
 * Optimizado para Google, búsqueda de voz y redes sociales
 */

export const SEO_CONFIG = {
  site: {
    name: 'scAIe',
    domain: 'scaie.com.mx',
    baseUrl: 'https://scaie.com.mx',
    description: 'Consultoría open-source + IA para PyMEs. Escalados(2), Agente+, Workshop. Transformamos procesos en eficiencia medible y sostenible.',
    locale: 'es_MX',
    twitter: '@scaie_oficial',
    phone: '+52 562 504 1732',
  },
  pages: {
    home: {
      path: '/',
      title: 'scAIe - Consultoría Open-Source + IA para PyMEs',
      description: 'Explora Escalados(2), Agente+ y Workshop. Productos IA local, costo-beneficio máximo. Datos locales, LFPDPPP. Chatea gratis con scAI.',
      keywords: [
        'consultoría IA México',
        'open-source PyME',
        'automatización procesos',
        'Chatwoot n8n PostgreSQL',
        'IA local privada',
        'transformación digital LFPDPPP',
      ],
      ogImage: '/og-home.png', // Crear después
      ogType: 'website',
      canonical: 'https://scaie.com.mx',
    },
    escalados: {
      path: '/escalados',
      title: 'Escalados(2) - Rediseño 12 Meses OPT | scAIe',
      description: 'Servicio 12 meses: Assessment + rediseño + implementación. Reduce retrabajos -70%, mejora SLA 90%+. Metodología OPT probada. Solicita evaluación.',
      keywords: [
        'rediseño procesos PyME',
        'optimización operacional',
        'automatización 12 meses',
        'assessment procesos',
        'eficiencia logística ventas',
        'n8n Chatwoot PostgreSQL',
      ],
      ogImage: '/og-escalados.png',
      ogType: 'website',
      canonical: 'https://scaie.com.mx/escalados',
    },
    agentePlus: {
      path: '/agente-plus',
      title: 'Agente+ - IA Local 24/7 en Mini PC | scAIe',
      description: 'Suite completa: Chatwoot + n8n + LLM local. Datos en tu hardware, costo cero. Ideal para retail, soporte, ventas. Conoce el precio y arquitectura.',
      keywords: [
        'IA local offline',
        'chatbot privado',
        'agente conversacional',
        'LLM local Ollama',
        'cero costo operativo',
        'mini PC edge computing',
      ],
      ogImage: '/og-agente-plus.png',
      ogType: 'website',
      canonical: 'https://scaie.com.mx/agente-plus',
    },
    workshop: {
      path: '/workshop',
      title: 'Workshop IA - Taller 2-4 Horas Práctico | scAIe',
      description: 'Workshop presencial/virtual: adopta IA en 2-4 horas. Herramientas, casos, quick wins. Ideal para equipos en transformación. Agenda ahora.',
      keywords: [
        'taller IA práctica',
        'capacitación IA empresas',
        'AI adoption workshop',
        'herramientas ChatGPT n8n',
        'quick wins IA',
        'transformación digital taller',
      ],
      ogImage: '/og-workshop.png',
      ogType: 'website',
      canonical: 'https://scaie.com.mx/workshop',
    },
    casosUso: {
      path: '/casos-uso',
      title: 'Casos de Uso - ROI >250% | scAIe',
      description: 'Historias reales: Escalados(2) -50% ciclo, Agente+ +29% conversión, Workshop +26% leads. Validación de impacto. Descubre qué podemos hacer por ti.',
      keywords: [
        'casos éxito IA',
        'ROI automatización',
        'historias clientes',
        'resultados medibles',
        'teleco soporte retail',
        'transformación digital resultados',
      ],
      ogImage: '/og-casos.png',
      ogType: 'website',
      canonical: 'https://scaie.com.mx/casos-uso',
    },
  },
};

/**
 * Schema.org JSON-LD Generators
 * Genera structured data para búsqueda enriquecida y rich snippets
 */

export function generateOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'scAIe',
    url: 'https://scaie.com.mx',
    logo: 'https://scaie.com.mx/logo.svg',
    description: 'Consultoría open-source + IA para PyMEs y medianas empresas',
    foundingDate: '2024',
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'Sales',
      telephone: '+52-562-504-1732',
      url: 'https://scaie.com.mx',
    },
    sameAs: [
      'https://www.linkedin.com/company/scaie/',
      'https://twitter.com/scaie_oficial',
      'https://wa.me/525625041732',
    ],
    areaServed: {
      '@type': 'Country',
      name: 'Mexico',
    },
  };
}

export function generateBreadcrumbSchema(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `https://scaie.com.mx${item.path}`,
    })),
  };
}

export function generateProductSchema(product) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description,
    image: product.image,
    price: product.price,
    priceCurrency: 'MXN',
    aggregateRating: product.rating
      ? {
          '@type': 'AggregateRating',
          ratingValue: product.rating,
          bestRating: 5,
          worstRating: 1,
          ratingCount: product.ratingCount || 1,
        }
      : undefined,
    offers: {
      '@type': 'Offer',
      url: 'https://scaie.com.mx',
      priceCurrency: 'MXN',
      price: product.price,
      availability: 'https://schema.org/InStock',
    },
  };
}

export function generateLocalBusinessSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: 'scAIe',
    url: 'https://scaie.com.mx',
    telephone: '+52-562-504-1732',
    email: 'hola@scaie.com.mx',
    priceRange: '$$$',
    areaServed: {
      '@type': 'Country',
      name: 'Mexico',
    },
    serviceType: [
      'Consultoría IA',
      'Automatización de Procesos',
      'Capacitación Digital',
    ],
  };
}

export function generateFAQSchema(faqs) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

export function generateArticleSchema(article) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.description,
    image: article.image,
    author: {
      '@type': 'Organization',
      name: 'scAIe',
    },
    datePublished: article.datePublished,
    dateModified: article.dateModified || article.datePublished,
    mainEntity: {
      '@type': 'WebPage',
      url: article.url,
    },
  };
}

/**
 * Meta Tags Helpers
 */
export function getPageSEO(pageName) {
  return SEO_CONFIG.pages[pageName] || SEO_CONFIG.pages.home;
}

export function getSiteSEO() {
  return SEO_CONFIG.site;
}
