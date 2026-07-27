import request from 'supertest';
import app from '../src/app.js';

describe('10. In-App Notifications APIs Test Suite', () => {
  it('GET /api/v1/notifications - should reject unauthenticated request', async () => {
    const res = await request(app).get('/api/v1/notifications');
    expect(res.status).toBe(401);
  });

  it('PUT /api/v1/notifications/read-all - should reject unauthenticated request', async () => {
    const res = await request(app).put('/api/v1/notifications/read-all');
    expect(res.status).toBe(401);
  });
});
