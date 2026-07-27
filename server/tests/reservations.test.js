import request from 'supertest';
import app from '../src/app.js';

describe('8. Table Reservations APIs Test Suite', () => {
  it('GET /api/v1/reservations - should reject unauthenticated request', async () => {
    const res = await request(app).get('/api/v1/reservations');
    expect(res.status).toBe(401);
  });

  it('POST /api/v1/reservations - should reject unauthenticated request', async () => {
    const res = await request(app).post('/api/v1/reservations').send({ guests: 4 });
    expect(res.status).toBe(401);
  });
});
