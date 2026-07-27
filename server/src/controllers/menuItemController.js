import menuItemService from '../services/menuItemService.js';
import { ApiResponse } from '../utils/ApiResponse.js';

class MenuItemController {
  async getAll(req, res, next) {
    try {
      const result = await menuItemService.getMenuItems(req.query);
      return ApiResponse.success(res, 200, 'Menu items fetched successfully', result);
    } catch (error) {
      next(error);
    }
  }

  async getOne(req, res, next) {
    try {
      const item = await menuItemService.getMenuItemById(req.params.id);
      return ApiResponse.success(res, 200, 'Menu item details fetched', { item });
    } catch (error) {
      next(error);
    }
  }

  async create(req, res, next) {
    try {
      const item = await menuItemService.createMenuItem(req.body);
      return ApiResponse.success(res, 201, 'Menu item created successfully', { item });
    } catch (error) {
      next(error);
    }
  }

  async update(req, res, next) {
    try {
      const item = await menuItemService.updateMenuItem(req.params.id, req.body);
      return ApiResponse.success(res, 200, 'Menu item updated successfully', { item });
    } catch (error) {
      next(error);
    }
  }

  async delete(req, res, next) {
    try {
      await menuItemService.deleteMenuItem(req.params.id);
      return ApiResponse.success(res, 200, 'Menu item deleted successfully', null);
    } catch (error) {
      next(error);
    }
  }
}

export default new MenuItemController();
