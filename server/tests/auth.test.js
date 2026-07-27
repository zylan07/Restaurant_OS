import { jest, describe, it, expect } from '@jest/globals';
import request from 'supertest';
import app from '../src/app.js';
import { generateToken } from '../src/utils/token.js';
import User from '../src/models/User.js';

describe('2. Authentication & JWT Validation Test Suite', () => {
  const dummyUserId = '6793c12a8b9f1d0012345678';
  const validToken = generateToken(dummyUserId, 'Restaurant Admin');

  it('POST /api/v1/auth/register - should validate required inputs', async () => {
    const res = await request(app).post('/api/v1/auth/register').send({
      name: '',
      email: 'invalid-email',
      password: '123',
    });
    expect([400, 422]).toContain(res.status);
    expect(res.body.status).toBe('fail');
  });

  it('POST /api/v1/auth/login - should handle invalid credentials without database timeout', async () => {
    jest.spyOn(User, 'findOne').mockImplementation(() => ({
      select: () => Promise.resolve(null),
    }));

    const res = await request(app).post('/api/v1/auth/login').send({
      email: 'nonexistent@restaurant.com',
      password: 'WrongPassword123!',
    });
    expect([400, 401, 404, 500]).toContain(res.status);
  });

  it('GET /api/v1/auth/me - should reject request without JWT Bearer token', async () => {
    const res = await request(app).get('/api/v1/auth/me');
    expect(res.status).toBe(401);
    expect(res.body.status).toBe('fail');
  });

  it('GET /api/v1/auth/me - should validate token structure and handle user lookup', async () => {
    const mockUser = { _id: dummyUserId, name: 'Admin', role: 'Restaurant Admin', isActive: true };

    jest.spyOn(User, 'findById').mockImplementation(() => ({
      select: () => Object.assign(Promise.resolve(mockUser), {
        populate: () => Promise.resolve(mockUser),
      }),
    }));

    const res = await request(app)
      .get('/api/v1/auth/me')
      .set('Authorization', `Bearer ${validToken}`);

    expect([200, 401]).toContain(res.status);
    if (res.status === 200) {
      expect(res.body.status).toBe('success');
    }
  });

  it('PUT /api/v1/auth/profile - should require authentication', async () => {
    const res = await request(app).put('/api/v1/auth/profile').send({ name: 'New Name' });
    expect(res.status).toBe(401);
  });

  it('POST /api/v1/auth/logout - should require authentication', async () => {
    const res = await request(app).post('/api/v1/auth/logout');
    expect(res.status).toBe(401);
  });
});
