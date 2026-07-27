import menuCategoryService from '../services/menuCategoryService.js';
import { ApiResponse } from '../utils/ApiResponse.js';

class MenuCategoryController {
  async getAll(req, res, next) {
    try {
      const categories = await menuCategoryService.getCategories(req.query);
      return ApiResponse.success(res, 200, 'Menu categories fetched successfully', { categories });
    } catch (error) {
      next(error);
    }
  }

  async getOne(req, res, next) {
    try {
      const category = await menuCategoryService.getCategoryById(req.params.id);
      return ApiResponse.success(res, 200, 'Menu category details fetched', { category });
    } catch (error) {
      next(error);
    }
  }

  async create(req, res, next) {
    try {
      const category = await menuCategoryService.createCategory(req.body);
      return ApiResponse.success(res, 201, 'Menu category created successfully', { category });
    } catch (error) {
      next(error);
    }
  }

  async update(req, res, next) {
    try {
      const category = await menuCategoryService.updateCategory(req.params.id, req.body);
      return ApiResponse.success(res, 200, 'Menu category updated successfully', { category });
    } catch (error) {
      next(error);
    }
  }

  async delete(req, res, next) {
    try {
      await menuCategoryService.deleteCategory(req.params.id);
      return ApiResponse.success(res, 200, 'Menu category deleted successfully', null);
    } catch (error) {
      next(error);
    }
  }
}

export default new MenuCategoryController();
