import request from 'supertest';
import app from '../src/app.js';

describe('1. Health & Monitoring API Test Suite', () => {
  it('GET /health - should return process diagnostics & system version', async () => {
    const res = await request(app).get('/health');
    expect([200, 503]).toContain(res.status);
    expect(res.body).toHaveProperty('status');
    expect(res.body).toHaveProperty('version', '1.0.0');
    expect(res.body).toHaveProperty('memoryUsage');
  });
});
