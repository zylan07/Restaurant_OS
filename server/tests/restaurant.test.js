import { jest, describe, it, expect } from '@jest/globals';
import request from 'supertest';
import app from '../src/app.js';
import Restaurant from '../src/models/Restaurant.js';

describe('3. Restaurant Management APIs Test Suite', () => {
  it('GET /api/v1/restaurants - should return restaurant list', async () => {
    const mockQuery = {
      sort: jest.fn().mockReturnThis(),
      skip: jest.fn().mockReturnThis(),
      limit: jest.fn().mockImplementation(() =>
        Promise.resolve([{ _id: '6793c12a8b9f1d0012345679', name: 'Bistro Central', slug: 'bistro-central' }])
      ),
    };

    jest.spyOn(Restaurant, 'find').mockReturnValue(mockQuery);
    jest.spyOn(Restaurant, 'countDocuments').mockImplementation(() => Promise.resolve(1));

    const res = await request(app).get('/api/v1/restaurants');
    expect(res.status).toBe(200);
    expect(res.body.status).toBe('success');
    expect(Array.isArray(res.body.data.restaurants)).toBe(true);
  });

  it('GET /api/v1/restaurants/:id - should fetch restaurant by ID or slug', async () => {
    jest.spyOn(Restaurant, 'findOne').mockImplementation(() =>
      Promise.resolve({
        _id: '6793c12a8b9f1d0012345679',
        name: 'Bistro Central',
        slug: 'bistro-central',
      })
    );

    const res = await request(app).get('/api/v1/restaurants/bistro-central');
    expect(res.status).toBe(200);
    expect(res.body.data.restaurant).toHaveProperty('name', 'Bistro Central');
  });

  it('POST /api/v1/restaurants - should require Super Admin authentication', async () => {
    const res = await request(app).post('/api/v1/restaurants').send({
      name: 'New Bistro',
      slug: 'new-bistro',
    });
    expect(res.status).toBe(401);
  });
});
