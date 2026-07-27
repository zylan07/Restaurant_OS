import request from 'supertest';
import app from '../src/app.js';

describe('9. Billing & Cashier APIs Test Suite', () => {
  it('GET /api/v1/bills - should reject unauthenticated request', async () => {
    const res = await request(app).get('/api/v1/bills');
    expect(res.status).toBe(401);
  });

  it('POST /api/v1/bills/generate - should reject unauthenticated request', async () => {
    const res = await request(app).post('/api/v1/bills/generate').send({ orderId: 'dummy' });
    expect(res.status).toBe(401);
  });
});
