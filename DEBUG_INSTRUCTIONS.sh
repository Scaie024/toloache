#!/bin/bash
# Test script to clear localStorage and reload app

echo "🧪 Testing Chat Flow"
echo ""
echo "1. Abre el navegador en: http://localhost:3003"
echo "2. Abre DevTools (F12)"
echo "3. En Console, copia y pega esto:"
echo ""
cat << 'EOF'
// Limpiar localStorage
localStorage.clear();
sessionStorage.clear();
console.log('✓ Storage cleared');

// Recargar la página
setTimeout(() => {
  location.reload();
}, 500);
EOF

echo ""
echo "4. Después de recargar, deberías ver el GateModal"
echo "5. Rellena: Nombre='Test', Email=vacío, ✓ Privacidad"
echo "6. Clic en 'Activar Chat'"
echo "7. Escribe un mensaje en el chat"
echo "8. Copia todo lo que veas en Console y pégalo aquí"
