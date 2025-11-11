/**
 * Puppeteer Script para debugging automático
 * 
 * Prueba el flujo completo en el navegador y captura logs
 * Uso: npm install -D puppeteer && node test-browser-debug.js
 */

import puppeteer from 'puppeteer';
import fs from 'fs';

const DEBUG_LOG_FILE = './debug-logs.json';

async function runBrowserTest() {
  let browser;
  const logs = [];

  try {
    // Lanzar navegador
    console.log('[BROWSER TEST] Lanzando navegador...');
    browser = await puppeteer.launch({ headless: false }); // visible para debugging manual
    const page = await browser.newPage();

    // Capturar TODOS los logs
    page.on('console', (msg) => {
      const logEntry = {
        type: msg.type(),
        text: msg.text(),
        timestamp: new Date().toISOString(),
      };
      logs.push(logEntry);
      console.log(`[CONSOLE.${msg.type().toUpperCase()}] ${msg.text()}`);
    });

    page.on('error', (err) => {
      console.error('[PAGE ERROR]', err);
      logs.push({ type: 'error', text: err.message, timestamp: new Date().toISOString() });
    });

    // Navegar a la app
    console.log('[BROWSER TEST] Navegando a http://localhost:3003...');
    await page.goto('http://localhost:3003', { waitUntil: 'networkidle2' });
    await page.waitForTimeout(2000);

    // Rellenar el GateModal
    console.log('[BROWSER TEST] Rellenando GateModal...');
    await page.type('input[placeholder*="Nombre"]', 'Test User', { delay: 50 });
    await page.click('input[type="checkbox"]'); // Aceptar privacidad
    await page.click('button:has-text("Activar Chat")');
    await page.waitForTimeout(2000);

    // Enviar mensaje
    console.log('[BROWSER TEST] Enviando mensaje...');
    const chatInput = await page.$('input[placeholder*="Escribe"]');
    if (chatInput) {
      await page.type('input[placeholder*="Escribe"]', 'Hola, prueba de debugging', { delay: 50 });
      await page.keyboard.press('Enter');
    }

    // Esperar a que el polling haga varias rondas
    console.log('[BROWSER TEST] Esperando polling (15 segundos)...');
    await page.waitForTimeout(15000);

    // Guardar logs
    fs.writeFileSync(DEBUG_LOG_FILE, JSON.stringify(logs, null, 2));
    console.log(`[BROWSER TEST] ✓ Logs guardados en ${DEBUG_LOG_FILE}`);

    // Mostrar resumen
    const pollLogs = logs.filter(l => l.text.includes('[POLLING'));
    const loadLogs = logs.filter(l => l.text.includes('[LOAD_MESSAGES'));
    const homeLogs = logs.filter(l => l.text.includes('[HOME'));

    console.log('\n=== RESUMEN DE LOGS ===');
    console.log(`Total: ${logs.length} logs`);
    console.log(`[POLLING]: ${pollLogs.length}`);
    console.log(`[LOAD_MESSAGES]: ${loadLogs.length}`);
    console.log(`[HOME]: ${homeLogs.length}`);

    console.log('\n=== PRIMEROS POLLING LOGS ===');
    pollLogs.slice(0, 5).forEach(l => console.log(l.text));

    await page.waitForTimeout(5000);
    await browser.close();
    console.log('[BROWSER TEST] ✓ Test completado');

  } catch (error) {
    console.error('[ERROR]', error);
    if (browser) await browser.close();
    process.exit(1);
  }
}

runBrowserTest();
