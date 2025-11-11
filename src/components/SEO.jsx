import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import {
  generateOrganizationSchema,
  generateBreadcrumbSchema,
  generateLocalBusinessSchema,
  getPageSEO,
  getSiteSEO,
} from '../utils/seoData.js';

/**
 * SEO Component
 * Inyecta meta tags dinámicos, Open Graph, Twitter Card y JSON-LD
 * Ejecutar en el `<head>` de cada página vía React Helmet o manual
 */

export function useSEO(pageKey, customMeta = {}) {
  const location = useLocation();
  const pageSEO = getPageSEO(pageKey);
  const siteSEO = getSiteSEO();

  useEffect(() => {
    // Título
    document.title = customMeta.title || pageSEO.title;

    // Meta description
    updateMetaTag('description', customMeta.description || pageSEO.description);

    // Keywords
    const keywords = customMeta.keywords
      ? customMeta.keywords.join(', ')
      : pageSEO.keywords.join(', ');
    updateMetaTag('keywords', keywords);

    // Canonical
    updateMetaTag(
      'canonical',
      customMeta.canonical || pageSEO.canonical,
      'link'
    );

    // Viewport & Charset (global)
    updateMetaTag('viewport', 'width=device-width, initial-scale=1.0');

    // Open Graph
    updateMetaTag('og:title', customMeta.ogTitle || pageSEO.title, 'property');
    updateMetaTag(
      'og:description',
      customMeta.ogDescription || pageSEO.description,
      'property'
    );
    updateMetaTag(
      'og:image',
      customMeta.ogImage || pageSEO.ogImage,
      'property'
    );
    updateMetaTag('og:url', customMeta.ogUrl || pageSEO.canonical, 'property');
    updateMetaTag('og:type', pageSEO.ogType || 'website', 'property');
    updateMetaTag('og:locale', siteSEO.locale, 'property');

    // Twitter Card
    updateMetaTag('twitter:card', 'summary_large_image');
    updateMetaTag('twitter:title', customMeta.ogTitle || pageSEO.title);
    updateMetaTag(
      'twitter:description',
      customMeta.ogDescription || pageSEO.description
    );
    updateMetaTag(
      'twitter:image',
      customMeta.ogImage || pageSEO.ogImage,
      'property'
    );
    updateMetaTag('twitter:site', siteSEO.twitter);

    // Author & Copyright
    updateMetaTag('author', 'scAIe - Consultoría Open-Source + IA');
    updateMetaTag('copyright', `© 2024-${new Date().getFullYear()} scAIe`);

    // Viewport & Mobile Optimization
    updateMetaTag('theme-color', '#22c55e');
    updateMetaTag('apple-mobile-web-app-capable', 'yes');
    updateMetaTag('apple-mobile-web-app-status-bar-style', 'black-translucent');

    // JSON-LD Structured Data (global)
    injectJSONLD('organization-schema', generateOrganizationSchema());
    injectJSONLD(
      'local-business-schema',
      generateLocalBusinessSchema()
    );

    // Breadcrumb
    const breadcrumbs =
      pageKey !== 'home'
        ? [
            { name: 'Inicio', path: '/' },
            { name: pageSEO.title.split(' - ')[0], path: pageSEO.path },
          ]
        : [{ name: 'Inicio', path: '/' }];
    injectJSONLD('breadcrumb-schema', generateBreadcrumbSchema(breadcrumbs));

    // Scroll al top
    window.scrollTo(0, 0);

    return () => {
      // Cleanup si es necesario
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location, pageKey]);
}

/**
 * Helpers para actualizar meta tags
 */
function updateMetaTag(name, content, type = 'name') {
  if (!content) return;

  let element =
    type === 'link'
      ? document.querySelector(`link[rel="${name}"]`)
      : document.querySelector(`meta[${type}="${name}"]`);

  if (!element) {
    element = document.createElement(type === 'link' ? 'link' : 'meta');
    if (type === 'link') {
      element.rel = name;
      element.href = content;
    } else {
      element.setAttribute(type, name);
      element.content = content;
    }
    document.head.appendChild(element);
  } else {
    if (type === 'link') {
      element.href = content;
    } else {
      element.content = content;
    }
  }
}

/**
 * Inyectar JSON-LD Schema
 */
function injectJSONLD(id, schema) {
  let script = document.getElementById(id);
  if (!script) {
    script = document.createElement('script');
    script.id = id;
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(schema);
}

/**
 * Componente SEO para React (alternativa)
 * Uso: <SEO page="home" customMeta={{title: "..."}} />
 */
export function SEO({ page, customMeta = {}, schema = null }) {
  useSEO(page, customMeta);

  useEffect(() => {
    if (schema) {
      injectJSONLD(page + '-schema', schema);
    }
  }, [page, schema]);

  return null; // No renderiza nada, solo inyecta en el head
}

export default SEO;
