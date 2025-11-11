## RUNBOOK Operativo - scAIe Landing

Guía rápida para operar, desplegar y diagnosticar la landing + backend proxy Chatwoot.

### Componentes
- Frontend React (Vite) servido en build dentro de `dist/`.
- Backend Express (`backend/server-simple.js`) expone `/api/*` y sirve estáticos.
- Chatwoot externo: `CHATWOOT_URL`.
- Cloudflare Tunnel: expone `https://inicio.scaie.com.mx` hacia puerto 3001 local.

### Variables (backend/.env)
```
PORT=3001
CHATWOOT_URL=https://chatwoot.scaie.com.mx
CHATWOOT_TOKEN=<token>
ACCOUNT_ID=1
INBOX_IDENTIFIER=
USER_IDENTITY_KEY=
```

### Flujo de Inicio Local
1. Instalar dependencias: `npm install`
2. Construir frontend: `npm run build`
3. Arrancar backend (sirve dist y API): `npm run start`
4. (Opcional desarrollo interactivo) `npm run dev:all` para Vite (3000) + API (3001)
5. Verificar salud:
   - Local: `curl http://localhost:3001/api/health`
   - Dominio: `curl https://inicio.scaie.com.mx/api/health`

### Prueba End-to-End
```
# Local
bash verify.sh

# Dominio (a través del tunnel)
BASE_URL=https://inicio.scaie.com.mx bash verify.sh
```
Requiere `jq` instalado (`brew install jq`).

### Despliegue / Actualización
1. Pull últimos cambios `git pull`.
2. `npm install` (si cambia package.json).
3. `npm run build`.
4. `npm run start` (mantener proceso con pm2/systemd si es servidor permanente).
5. Cloudflare Tunnel corre (manual o servicio) apuntando a 3001.

### Diagnóstico Rápido
| Problema | Comando | Interpretación |
|----------|---------|----------------|
| 502 desde dominio | `curl -i https://inicio.scaie.com.mx/api/health` | Si local responde y dominio no, revisar tunnel activo |
| Puerto no escucha | `lsof -iTCP:3001 -sTCP:LISTEN` | Si vacío, backend caído |
| Token inválido Chatwoot | Revisar logs backend | Errores 401/403 en endpoints proxy |
| Lento o timeout | Buscar `[WARN]` o `AbortError` en logs | Ajustar timeouts o revisar Chatwoot |

### Logs
Ejecutar backend en primer plano: `node backend/server-simple.js` para ver logs.

### Mantenimiento
- Limpiar warnings lint cuando se modifique código: `npm run lint`.
- Actualizar dependencias con cuidado (Vite/React regularmente).
- Rotar `CHATWOOT_TOKEN` y no comitear backend/.env.

### Seguridad
- Nunca exponer el token en README u otros archivos.
- Revisar headers de seguridad (helmet configurado).

### Próximas Mejoras Sugeridas
- Agregar GitHub Action: build + lint.
- Añadir monitoreo simple (cron curl health + alerta).
- Cache estáticos detrás de Cloudflare (agregar headers de cache selectivos).

---
Última actualización: $(date +%Y-%m-%d)
