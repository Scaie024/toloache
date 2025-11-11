/**
 * Debug Console Interceptor
 * Este script intercepta todos los logs y los muestra en una lista
 * Insértalo en index.html para debugging
 */

(function() {
  const logs = [];
  const originalLog = console.log;
  const originalError = console.error;
  const originalWarn = console.warn;

  // Crear elemento para mostrar logs
  const debugContainer = document.createElement('div');
  debugContainer.id = 'debug-console';
  debugContainer.style.cssText = `
    position: fixed;
    bottom: 0;
    right: 0;
    width: 400px;
    height: 300px;
    background: #1a1a1a;
    border: 2px solid #00ff00;
    color: #00ff00;
    font-family: monospace;
    font-size: 11px;
    overflow-y: auto;
    z-index: 10000;
    padding: 10px;
    box-sizing: border-box;
  `;
  document.body.appendChild(debugContainer);

  function addLog(type, args) {
    const message = args.map(arg => 
      typeof arg === 'object' ? JSON.stringify(arg) : String(arg)
    ).join(' ');
    
    const entry = document.createElement('div');
    entry.style.color = type === 'error' ? '#ff6b6b' : 
                       type === 'warn' ? '#ffd700' : '#00ff00';
    entry.textContent = `[${type.toUpperCase()}] ${message}`;
    
    debugContainer.appendChild(entry);
    debugContainer.scrollTop = debugContainer.scrollHeight;
    
    logs.push({ type, message, time: new Date().toISOString() });
  }

  console.log = function(...args) {
    originalLog.apply(console, args);
    addLog('log', args);
  };

  console.error = function(...args) {
    originalError.apply(console, args);
    addLog('error', args);
  };

  console.warn = function(...args) {
    originalWarn.apply(console, args);
    addLog('warn', args);
  };

  // Exposer logs globalmente
  window.DEBUG_LOGS = logs;
  window.DEBUG_EXPORT = () => JSON.stringify(logs, null, 2);
})();
