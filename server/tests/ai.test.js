import request from 'supertest';
import app from '../src/app.js';

describe('Google Gemini AI Intelligence APIs', () => {
  it('POST /api/v1/ai/chat - should reject unauthenticated requests with 401', async () => {
    const res = await request(app).post('/api/v1/ai/chat').send({ prompt: 'What dishes are spicy?' });
    expect(res.status).toBe(401);
  });
});
