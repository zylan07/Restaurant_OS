import request from 'supertest';
import app from '../src/app.js';

describe('Media Upload Security & Validation APIs', () => {
  it('POST /api/v1/upload/profile - should reject unauthenticated upload requests with 401', async () => {
    const res = await request(app).post('/api/v1/upload/profile');
    expect(res.status).toBe(401);
  });
});
