# Changelog

All notable changes to this project will be documented in this file.

## 1.1.0 — 2025-11-11

Improvements
- Chat: Added 10s polling of messages (GET) to surface agent replies without reload.
- Error UX: Visible error banner in chat when backend/API fails.
- Config: `INBOX_ID` is now configurable via backend/.env (no more hardcoded 1).
- Diagnostics: New `GET /api/chatwoot/diagnostics` to validate token/connectivity safely.
- Pages: Content and structure improved for Escalados(2), Agente+ and Workshop.
- SVGs: Inline icons added (no extra assets), lightweight and accessible.
- Docs: README updated with env setup and diagnostics flow.
- Tests: Added Vitest and a basic unit test for Chatwoot service.

Fixes
- Hook deps cleaned in Home and Chat state.
- Removed noisy console logs and unused imports.

Notes
- Make sure `backend/.env` has CHATWOOT_URL, CHATWOOT_TOKEN, ACCOUNT_ID, INBOX_ID.
- Default CHATWOOT_URL points to https://chatwoot.scaie.com.mx if not set.
