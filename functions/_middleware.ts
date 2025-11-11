/**
 * Cloudflare Pages Function Middleware
 * Redirige /api/* al backend
 */

export const onRequest: PagesFunction = async (context) => {
  const { request } = context;
  const url = new URL(request.url);

  // Si es una solicitud a /api, proxiarlo al backend
  if (url.pathname.startsWith('/api/')) {
    // Construir URL del backend
    // En producción, el backend está accesible vía el tunnel en el mismo dominio
    // Pero como está en localhost:3001, necesitamos una dirección diferente
    
    // Opción 1: Usar el dominio actual pero sin la ruta /api
    // Esto funcionaría si el backend está en un subdominio o puerto diferente
    
    // Opción 2: Usar la URL del tunnel/backend directo
    // Para producción, cambiar esto a tu URL de backend en producción
    
    const backendUrl = `http://localhost:3001${url.pathname}${url.search}`;
    
    // Crear nueva solicitud al backend
    const proxyRequest = new Request(backendUrl, {
      method: request.method,
      headers: request.headers,
      body: request.body,
    });

    // Hacer la solicitud
    const response = await fetch(proxyRequest);
    
    // Retornar respuesta
    return response;
  }

  // Para otras rutas, continuar normalmente
  return context.next();
};
