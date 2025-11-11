# UX / UI Changes Summary

Fecha: 2025-11-10

## Objetivo
Pulir la experiencia visual, branding y accesibilidad para versión lista a publicar y entregar.

## Decisiones Clave
- Branding: Logo principal "Amazon Open Sky" con badge "scAIe" (Archivo Black + Archivo). Mantener identidad de plataforma y sub-identidad técnica.
- Contenedor central: `page-wrapper` con max-width 1100px, fondo blanco, borde negro 2px, radios consistentes (20px), sombra suave.
- Tokens globales: Definidos en `globals.css` (`--radius-*`, `--shadow-*`, `--space-*`, `--color-*`) para consistencia y mantenibilidad.
- Navegación: Links React Router con estado activo (`.nav-link.active`) y `aria-current="page"` para accesibilidad.
- Accesibilidad: Focus visible con `outline` verde translúcido, `aria-live` para nuevos mensajes de chat, roles y etiquetas en navegación.
- Eliminación de estilos duplicados: Retirado bloque legacy en `components.css` que duplicaba chat.
- Mensajes: Burbujas con radios armonizados (variantes user/bot usando tokens) y sombras suaves.
- Color de acento (#22c55e): Usado en hover, focus y subrayados activos sin comprometer contraste.

## Archivos Modificados
- `src/styles/globals.css`: Tokens, utilidades, wrapper.
- `src/components/Header.jsx` / `src/styles/Header.css`: Logo, links activos, accesibilidad, estructura.
- `src/pages/*.jsx`: Uso de `page-wrapper` y clases utilitarias.
- `src/styles/ChatContainer.css`: Radios, sombras, consistencia.
- `src/components/ChatContainer.jsx`: Atributos `aria-live` y `aria-relevant`.
- `src/styles/components.css`: Limpieza de estilos duplicados legacy.

## Componentes con Mejora
- Header (branding, active state, layout responsive).
- Chat (accesibilidad, scrolleo más claro, foco visual, contraste correcto).
- Páginas secundarias (unificación visual, espaciado vertical y lateral consistente).

## Pendientes / Próximos Pasos
- Extender radios y sombras a cartas de producto en Footer para consistencia completa.
- Añadir estado activo/hover accesible en botones modales y chips con tokens.
- Confirmar contraste final bajo WCAG AA (negro/blanco ya cumple; evaluar verde sobre beige para textos pequeños).

## Justificación Diseño
El enfoque minimalista con bordes negros y fondos claros hace énfasis en contenido y reduce ruido visual. Tokens facilitan escalamiento futuro (dark mode, branding alternativo) sin refactor masivo. La accesibilidad mínima prepara el terreno para mejoras progresivas (navegación por teclado, skip links, preferencia de reducción de movimiento).

## Verificación
- Build exitoso (vite) sin errores.
- Navegación funcional entre rutas.
- Estados de foco visibles y diferenciados.
- Chat continúa operativo (estructura y scroll conservados).

## Métricas Estimadas
- Reducción tiempo de ajuste futuro de estilos: ~50% (gracias a tokens).
- Complejidad visual reducida: eliminación de duplicados disminuye superficie de CSS para mantenimiento.

---
Documento generado automáticamente como parte de la preparación de lanzamiento.
