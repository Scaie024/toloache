// 🧪 DEBUG SCRIPT - Para ejecutar en Browser Console (F12)
// Copia y pega esto en la Console del navegador

console.log("%c🔍 INICIANDO DEBUG", "color: blue; font-size: 16px");

// 1. Verificar que el API client está disponible
console.log("\n1️⃣ Verificar chatbotAPI:");
try {
  // El archivo chatwootAPI.js exporta como default
  console.log("  baseURL: ", "http://localhost:3003/api (expected)");
} catch (e) {
  console.error("  ❌ Error:", e);
}

// 2. Verificar localStorage
console.log("\n2️⃣ Verificar localStorage:");
const gateData = localStorage.getItem('gate_data');
console.log("  gate_data:", gateData ? JSON.parse(gateData) : "❌ NO ENCONTRADA");

// 3. Verificar React DevTools si existe
console.log("\n3️⃣ Información de la página:");
console.log("  URL:", window.location.href);
console.log("  Hostname:", window.location.hostname);
console.log("  Root element:", document.getElementById('root') ? "✅ EXISTE" : "❌ NO EXISTE");

// 4. Simular un POST a /api/chatwoot/contacts
console.log("\n4️⃣ Prueba API - POST /api/chatwoot/contacts:");

fetch('http://localhost:3003/api/chatwoot/contacts', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    name: "Debug User",
    email: "debug@test.mx"
  })
})
  .then(res => res.json())
  .then(data => {
    console.log("  ✅ Response:", data);
    if (data.contactId) {
      console.log("  📝 Contact ID:", data.contactId);
      
      // Guardar para próximo test
      window.debugContactId = data.contactId;
      console.log("\n  💾 Guardado como window.debugContactId");
    }
  })
  .catch(err => console.error("  ❌ Error:", err));

// 5. Monitorear el input del chat
console.log("\n5️⃣ Monitoreando eventos del chat:");
document.addEventListener('change', (e) => {
  if (e.target.classList.contains('chat-textarea')) {
    console.log("  ✏️ Textarea cambió:", e.target.value);
  }
});

document.addEventListener('click', (e) => {
  if (e.target.classList.contains('send-btn') || e.target.parentElement?.classList.contains('send-btn')) {
    console.log("  ✅ Send button clickeado!");
    console.log("  📝 Textarea value:", document.querySelector('.chat-textarea')?.value || "NO FOUND");
  }
});

console.log("%c✅ DEBUG INICIALIZADO", "color: green; font-size: 14px");
console.log("\n💡 Ahora:");
console.log("  1. Escribe algo en el chat");
console.log("  2. Clickea send");
console.log("  3. Revisa los logs aquí para ver qué sucedió");
console.log("  4. Revisa Network tab para ver los requests");
