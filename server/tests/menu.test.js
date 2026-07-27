import { jest, describe, it, expect } from '@jest/globals';
import request from 'supertest';
import app from '../src/app.js';
import MenuCategory from '../src/models/MenuCategory.js';
import MenuItem from '../src/models/MenuItem.js';

describe('4. Menu Management APIs Test Suite', () => {
  it('GET /api/v1/menu-categories - should return list of categories', async () => {
    jest.spyOn(MenuCategory, 'find').mockImplementation(() => ({
      populate: () => ({
        sort: () => Promise.resolve([
          { _id: '6793c12a8b9f1d0012345681', name: 'Appetizers', displayOrder: 1 }
        ]),
      }),
    }));

    const res = await request(app).get('/api/v1/menu-categories');
    expect(res.status).toBe(200);
    expect(res.body.status).toBe('success');
    expect(Array.isArray(res.body.data.categories)).toBe(true);
  });

  it('POST /api/v1/menu-categories - should require authentication', async () => {
    const res = await request(app).post('/api/v1/menu-categories').send({ name: 'Desserts' });
    expect(res.status).toBe(401);
  });

  it('GET /api/v1/menu-items - should return list of menu items', async () => {
    const mockItemQuery = {
      populate: jest.fn().mockReturnThis(),
      sort: jest.fn().mockReturnThis(),
      skip: jest.fn().mockReturnThis(),
      limit: jest.fn().mockImplementation(() =>
        Promise.resolve([{ _id: '6793c12a8b9f1d0012345682', name: 'Truffle Fries', price: 12.99 }])
      ),
    };

    jest.spyOn(MenuItem, 'find').mockReturnValue(mockItemQuery);
    jest.spyOn(MenuItem, 'countDocuments').mockImplementation(() => Promise.resolve(1));

    const res = await request(app).get('/api/v1/menu-items');
    expect(res.status).toBe(200);
    expect(res.body.status).toBe('success');
  });

  it('POST /api/v1/menu-items - should require authentication', async () => {
    const res = await request(app).post('/api/v1/menu-items').send({ name: 'Burger', price: 15 });
    expect(res.status).toBe(401);
  });
});
