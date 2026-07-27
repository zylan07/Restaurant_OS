import request from 'supertest';
import app from '../src/app.js';

describe('6. Inventory Management APIs Test Suite', () => {
  it('GET /api/v1/inventory - should reject unauthenticated request with 401', async () => {
    const res = await request(app).get('/api/v1/inventory');
    expect(res.status).toBe(401);
  });

  it('POST /api/v1/inventory - should reject unauthenticated request with 401', async () => {
    const res = await request(app).post('/api/v1/inventory').send({ ingredientName: 'Cheese', quantity: 10 });
    expect(res.status).toBe(401);
  });
});
