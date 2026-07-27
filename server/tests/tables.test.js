import request from 'supertest';
import app from '../src/app.js';

describe('5. Table Seating APIs Test Suite', () => {
  it('GET /api/v1/tables - should reject unauthenticated request', async () => {
    const res = await request(app).get('/api/v1/tables');
    expect(res.status).toBe(401);
  });

  it('POST /api/v1/tables - should reject unauthenticated request', async () => {
    const res = await request(app).post('/api/v1/tables').send({ tableNumber: 'T-1', capacity: 4 });
    expect(res.status).toBe(401);
  });
});
