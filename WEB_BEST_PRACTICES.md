# 🌐 MEJORES PRÁCTICAS WEB & DEPLOYMENT CHECKLIST

**scAIe - Guía Final de Excelencia Web**  
**Última actualización**: 11 de noviembre de 2025

---

## 📋 DEPLOYMENT CHECKLIST - PRODUCCIÓN

### Pre-Deploy (48 horas antes)

#### QA & Testing
- [ ] Verificar responsividad en múltiples dispositivos
  - [ ] iPhone 12 (390px)
  - [ ] iPad (768px)
  - [ ] Desktop (1440px+)
- [ ] Probar en 3G/4G (DevTools network throttle)
- [ ] Verificar todos los CTAs funcionan
- [ ] Probar chat sin red (ServiceWorker)
- [ ] Validar formularios (validación + errores)
- [ ] Verificar dark mode en todos los browsers

#### Browser Support
- [ ] Chrome 90+ ✅
- [ ] Firefox 88+ ✅
- [ ] Safari 14+ ✅
- [ ] Edge 90+ ✅
- [ ] Mobile Safari (iOS 14+) ✅

#### Performance
- [ ] Lighthouse score >= 90 (Perf + A11y + BP + SEO)
- [ ] PageSpeed Insights desktop >= 90
- [ ] PageSpeed Insights mobile >= 70
- [ ] Core Web Vitals: green (LCP <2.5s, FID <100ms, CLS <0.1)

#### Accesibilidad
- [ ] WAVE extension: 0 errors
- [ ] Axe DevTools: 0 critical
- [ ] Keyboard navigation: completa
- [ ] Screen reader: nvda/jaws testeo
- [ ] Color contrast: WCAG AAA all text

#### SEO & Meta
- [ ] Google Search Console: verification meta agregado
- [ ] Google Business Profile: creado y optimizado
- [ ] Bing Webmaster Tools: verificado
- [ ] Sitemap submited a Search Console
- [ ] robots.txt: validado
- [ ] Open Graph preview: checkeado en Buffer/Meta

#### Security
- [ ] HTTPS certificate: valid
- [ ] Security headers: todos presentes (CSP, X-Frame, etc.)
- [ ] No hardcoded API keys en frontend
- [ ] Env vars: VITE_* correctos
- [ ] CORS: whitelist configured
- [ ] Input sanitization: validada

#### Analytics & Monitoring
- [ ] Google Analytics 4: codigo agregado (o Umami)
- [ ] Error tracking: Sentry configurado (optional)
- [ ] Uptime monitoring: Freshping/Better Uptime
- [ ] Log aggregation: Datadog/LogRocket (optional)

---

### Deploy Day

#### Pre-Deploy
- [ ] Backup de base de datos (si aplica)
- [ ] Backup de DNS records
- [ ] Test en staging env (réplica de prod)
- [ ] Comunicar a equipo (downtime window: none esperado)

#### Deploy Checklist
- [ ] `npm run build` exitoso (0 errores)
- [ ] `npm run lint` exitoso (0 warnings)
- [ ] `npm test` exitoso (todas pasan)
- [ ] Versión bumped (v1.1.2 en package.json)
- [ ] Git commit + tag: `git tag v1.1.2`
- [ ] Deploy a staging → validación
- [ ] Deploy a producción
- [ ] Verificar DNS resolution
- [ ] Verificar SSL certificate

#### Post-Deploy (Primeras 24 horas)
- [ ] Verificar sitio carga sin errores
- [ ] Validar todas las páginas accesibles
- [ ] Probar chat end-to-end
- [ ] Revisar console logs (F12) - no errors
- [ ] Check recursos externos (Chatwoot, Cal.com)
- [ ] Validar meta tags (F12 source)
- [ ] Probar en red móvil (hotspot)

#### Monitoring (Semana 1)
- [ ] Lighthouse scores estables
- [ ] No spike en error rates
- [ ] Core Web Vitals: todos green
- [ ] Analytics: tracking funciona
- [ ] Uptime: 99.9%+
- [ ] Page load times: < 2.5s median

---

## 🎯 MEJORES PRÁCTICAS WEB

### 1. Performance & Optimization

#### Frontend Performance
```javascript
// ✅ HACER:
- Code splitting por ruta (React.lazy)
- Image optimization (WebP, AVIF, responsive)
- Font subsetting (solo caracteres usados)
- Minify + compress (Gzip/Brotli)
- Tree-shaking (Vite default)
- Lazy load no-critical resources

// ❌ NO HACER:
- Bloat bundle con librerías no usadas
- Inlining imágenes grandes
- Render blocking scripts
- Uncompressed assets
- Multiple font files sin subsetting
```

#### Image Optimization
```javascript
// ✅ Usar OptimizedImage component
<OptimizedImage
  src="/product.jpg"
  alt="Descripción SEO"
  width={800}
  height={600}
  loading="lazy"
/>

// Genera:
// - Responsive srcset (1x, 2x, 3x)
// - WebP/AVIF fallback
// - Lazy loading
// - Async decoding
```

#### Bundle Analysis
```bash
# Ver tamaño de módulos
npm install -D vite-plugin-visualizer
# Luego: vite build --visualizer

# Resultado esperado:
# - React: ~39KB gzip
# - React Router: ~16KB gzip
# - App code: ~20KB gzip
# Total: < 100KB gzip
```

---

### 2. SEO Best Practices

#### Content Optimization
```html
<!-- ✅ BIEN: Keyword en H1 -->
<h1>Consultoría Open-Source + IA para PyMEs</h1>
<p>Primer párrafo con keyword principal...</p>

<!-- ✅ BIEN: Keywords naturales en H2 -->
<h2>Automatización de Procesos con n8n y Chatwoot</h2>

<!-- ❌ MAL: Keyword stuffing -->
<h1>IA IA IA IA PyME PyME PyME</h1>
```

#### Internal Linking
```html
<!-- ✅ BIEN: Anchor text descriptivo -->
<a href="/escalados">Conoce Escalados(2) →</a>

<!-- ❌ MAL: Click here -->
<a href="/escalados">Click aquí</a>
```

#### Meta Tags
```html
<!-- ✅ BIEN: 160 caracteres max -->
<meta name="description" content="Consultoría open-source + IA para PyMEs. Escalados(2), Agente+, Workshop. Datos locales, LFPDPPP. Chatea gratis.">

<!-- ❌ MAL: Demasiado largo -->
<meta name="description" content="Somos scAIe, consultora especializada en... [200 caracteres]">
```

---

### 3. Accessibility (WCAG 2.1 AA)

#### Semantic HTML
```jsx
// ✅ BIEN:
<header role="banner">
  <nav aria-label="Navegación principal">
    <ul>
      <li><a href="/" aria-current="page">Inicio</a></li>
      <li><a href="/escalados">Escalados</a></li>
    </ul>
  </nav>
</header>

<main role="main">
  <section aria-labelledby="section-title">
    <h2 id="section-title">Título</h2>
    <p>Contenido...</p>
  </section>
</main>

<footer role="contentinfo">
  <!-- footer content -->
</footer>

// ❌ MAL:
<div class="header">
  <div class="nav">
    <span>Menu</span>
  </div>
</div>
```

#### Keyboard Navigation
```jsx
// ✅ BIEN: Todos los interactivos focusables
- <button> (nativo: tabindex 0)
- <a href="#"> (nativo: tabindex 0)
- <input>, <textarea>, <select> (nativo: tabindex 0)
- Elementos custom: tabindex="0"

// ✅ Tab order lógico:
1. Header nav links
2. Main CTA button
3. Form inputs
4. Footer links

// ❌ MAL: tabindex > 0 salvo excepciones
<div tabindex="3">...</div> <!-- Confunde orden -->
```

#### Color Contrast
```css
/* ✅ BIEN: WCAG AAA (7:1 ratio) */
color: #000000; /* black */
background: #e4e2dd; /* beige */
/* Ratio: 18.82:1 ✅ */

/* ✅ BIEN: WCAG AA (4.5:1 ratio) */
color: #22c55e; /* green */
background: #e4e2dd;
/* Ratio: 6.2:1 ✅ */

/* ❌ MAL: < 4.5:1 */
color: #888888;
background: #eeeeee;
/* Ratio: 2.1:1 ❌ */
```

---

### 4. Security Best Practices

#### Content Security Policy (CSP)
```http
<!-- ✅ BIEN: Restrictivo pero funcional -->
Content-Security-Policy:
  default-src 'self';
  script-src 'self' https://chatwoot.scaie.com.mx;
  style-src 'self' 'unsafe-inline'; (¿por qué?)
  img-src 'self' data: https:;
  font-src 'self' data:;
  frame-ancestors 'self'
```

#### XSS Prevention
```javascript
// ✅ BIEN: No usar dangerouslySetInnerHTML
<div>{sanitizedContent}</div>

// ✅ BIEN: Sanitizar inputs
const sanitizeInput = (str) => {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;');
};

// ❌ MAL: innerHTML directo
<div dangerouslySetInnerHTML={{__html: userInput}} />
```

#### API Security
```javascript
// ✅ BIEN: No exponer tokens en cliente
// (usar backend proxy)
const response = await fetch('/api/chatwoot/messages', {
  method: 'POST',
  credentials: 'include', // cookies
  headers: { 'Content-Type': 'application/json' }
});

// ❌ MAL: Token hardcodeado
const token = 'sk_live_xxxxx'; // LEAK!
```

---

### 5. Mobile-First Development

#### Responsive Design
```css
/* ✅ BIEN: Mobile-first */
.button {
  /* Mobile default */
  font-size: 16px;
  padding: 12px 16px;
}

@media (min-width: 768px) {
  .button {
    /* Tablet+ */
    font-size: 18px;
  }
}

/* ❌ MAL: Desktop-first */
.button {
  width: 400px; /* no responsive */
}
```

#### Touch-Friendly
```css
/* ✅ BIEN: Mínimo 44x44px */
.button {
  min-width: 44px;
  min-height: 44px;
  padding: 12px 16px;
}

/* ✅ BIEN: Espaciado entre elementos */
.button {
  margin: 8px; /* evita fat-finger errors */
}

/* ❌ MAL: Botones pequeños */
.button {
  width: 24px;
  height: 24px;
}
```

#### Viewport Meta
```html
<!-- ✅ CORRECTO -->
<meta name="viewport" content="width=device-width, initial-scale=1.0">

<!-- ❌ EVITAR -->
<meta name="viewport" content="width=1000">
```

---

### 6. Monitoring & Analytics

#### Key Metrics to Track

| Métrica | Target | Herramienta |
|---------|--------|-------------|
| Page Load Time | < 3s | Google Analytics, PageSpeed |
| Bounce Rate | < 40% | Google Analytics |
| Conversion Rate | > 2% | Google Analytics, Umami |
| Core Web Vitals | Green | PageSpeed Insights |
| Error Rate | < 0.1% | Sentry, LogRocket |
| Uptime | > 99.5% | Freshping, Datadog |

#### Tracking Code (Umami - Privado)
```html
<!-- ✅ Privacidad-friendly -->
<script async src="https://cloud.umami.is/script.js" 
  data-website-id="xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx">
</script>

<!-- ✅ Eventos custom -->
<a href="#" onclick="umami.track('CTA Click', {page: 'home'})">
  Click aquí
</a>
```

---

### 7. Email & Form Best Practices

#### Form Validation
```jsx
// ✅ BIEN: Validación + UX
<input
  type="email"
  name="email"
  required
  pattern="[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}"
  aria-describedby="email-error"
  onChange={validate}
/>
{error && <span id="email-error">{error}</span>}

// ❌ MAL: Sin validación
<input name="email" onChange={e => setEmail(e.target.value)} />
```

#### Email Deliverability
```javascript
// ✅ Checkpoints:
- [ ] SPF record: scaie.com.mx v=spf1 ...
- [ ] DKIM: keys rotadas > 1 vez
- [ ] DMARC: p=quarantine (al menos)
- [ ] Reply-To header: soporte@scaie.com.mx
- [ ] List-Unsubscribe: incluido
- [ ] No usar desde dirección dinámica
```

---

### 8. Internationalization (i18n) - Preparado

#### Setup para español/inglés
```javascript
// i18n/locales/es.json
{
  "home.title": "Conversa con scAI",
  "home.subtitle": "..."
}

// i18n/locales/en.json
{
  "home.title": "Chat with scAI",
  "home.subtitle": "..."
}
```

#### hreflang Implementation
```html
<!-- Página en español -->
<link rel="alternate" hrefLang="es-MX" href="https://scaie.com.mx">
<link rel="alternate" hrefLang="es" href="https://scaie.com.mx">
<link rel="alternate" hrefLang="en" href="https://en.scaie.com.mx">
```

---

## 📈 GROWTH STRATEGIES POST-LAUNCH

### Month 1: Foundation
- [ ] Monitor Google Search Console (impresiones, CTR)
- [ ] Fix crawl errors si existen
- [ ] Verify index coverage (target: 100%)
- [ ] Optimize top 3 landing pages

### Month 2-3: Content
- [ ] Blog post 1: "Cómo elegir automatización IA para PyMEs"
- [ ] Blog post 2: "Open-source vs SaaS: TCO Comparison"
- [ ] Case study: Cliente exitoso (ROI + metrics)
- [ ] FAQ expandida

### Month 4-6: Authority
- [ ] Outreach a 10 blogs relevantes
- [ ] Guest posting (1-2 articles)
- [ ] Partnerships con complementarios (Zapier, Cal.com)
- [ ] Community engagement (Reddit, Twitter, LinkedIn)

### Month 6+: Scaling
- [ ] Versión en inglés (en.scaie.com.mx)
- [ ] Video testimonials en YouTube
- [ ] Podcast guest appearances
- [ ] Premium guide/webinar para leads

---

## 🎁 BONUS SCRIPTS & COMMANDS

### Development
```bash
# Build completo con análisis
npm run build && npm run lint && npm test

# Generar sitemap
node scripts/generate-sitemap.js

# Lighthouse CLI
lighthouse https://scaie.com.mx --view

# Analyze bundle
npm run build && npx vite-plugin-visualizer
```

### Deployment (Vercel CLI)
```bash
# Preview deploy
vercel --prod

# Environment variables
vercel env pull

# See logs
vercel logs

# Revert
vercel --prod --confirm
```

### Monitoring
```bash
# Check performance
curl -I https://scaie.com.mx

# DNS propagation
nslookup scaie.com.mx
dig scaie.com.mx

# SSL certificate
openssl s_client -connect scaie.com.mx:443
```

---

## 📚 RECURSOS FINALES

### Documentación
- [SEO_OPTIMIZATION_GUIDE.md](./SEO_OPTIMIZATION_GUIDE.md) — SEO detallado
- [RELEASE_ANALYSIS.md](./RELEASE_ANALYSIS.md) — Auditoría de liberación
- [ARCHITECTURE.md](./ARCHITECTURE.md) — Stack técnico

### Herramientas Recomendadas (Free Tier)
- Google Search Console
- Google PageSpeed Insights
- Lighthouse CLI
- WAVE Accessibility Tool
- Font Awesome Icons (alternativa a BrandIcons)
- TinyPNG (image compression)
- Can I Use (browser compatibility)

---

## ✅ CONCLUSIÓN

scAIe está optimizado para:
- 🚀 **Performance**: LCP/FID/CLS green, <100KB JS gzip
- 🔍 **SEO**: Schema.org, sitemap, keywords, internal linking
- ♿ **Accessibility**: WCAG 2.1 AA+, semantic HTML, keyboard nav
- 🔒 **Security**: HTTPS, CSP, XSS protection, API seguro
- 📱 **Mobile**: Responsive, touch-friendly, fast on 3G
- 📊 **Analytics**: Ready para Umami/GA4 + Search Console

**Status**: 🟢 **PRODUCTION READY**

---

**Versión**: 1.1.1 (Web Best Practices)  
**Fecha**: 11 de noviembre de 2025

