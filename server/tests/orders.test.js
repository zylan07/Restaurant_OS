import request from 'supertest';
import app from '../src/app.js';

describe('7. Order Operations APIs Test Suite', () => {
  it('GET /api/v1/orders - should reject unauthenticated request', async () => {
    const res = await request(app).get('/api/v1/orders');
    expect(res.status).toBe(401);
  });

  it('POST /api/v1/orders - should reject unauthenticated request', async () => {
    const res = await request(app).post('/api/v1/orders').send({ items: [] });
    expect(res.status).toBe(401);
  });
});
