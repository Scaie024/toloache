import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import chatwootAPI from '../chatwootAPI.js';

const originalFetch = global.fetch;

describe('chatwootAPI', () => {
  beforeEach(() => {
    global.fetch = vi.fn();
  });
  afterEach(() => {
    global.fetch = originalFetch;
  });

  it('getMessages returns formatted messages on success', async () => {
    const conversationId = 123;
    global.fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        messages: [
          { id: 1, content: 'Hola', message_type: 0, created_at: Math.floor(Date.now()/1000) },
          { id: 2, content: '¡Hola! ¿En qué puedo ayudar?', message_type: 1, created_at: Math.floor(Date.now()/1000) },
        ],
        count: 2,
      }),
    });

    const res = await chatwootAPI.getMessages(conversationId);
    expect(res.success).toBe(true);
    expect(Array.isArray(res.messages)).toBe(true);
    expect(res.count).toBe(2);
  });

  it('createConversationAndMessage fails gracefully on network error', async () => {
    global.fetch.mockRejectedValueOnce(new Error('Network down'));
    const res = await chatwootAPI.createConversationAndMessage(1, 'Hola');
    expect(res.success).toBe(false);
    expect(res.error).toBeDefined();
  });
});
