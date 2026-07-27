import inventoryService from '../services/inventoryService.js';
import { ApiResponse } from '../utils/ApiResponse.js';

class InventoryController {
  async getAll(req, res, next) {
    try {
      const items = await inventoryService.getItems(req.user, req.query);
      return ApiResponse.success(res, 200, 'Inventory items fetched successfully', { items });
    } catch (error) {
      next(error);
    }
  }

  async getOne(req, res, next) {
    try {
      const item = await inventoryService.getItemById(req.params.id);
      return ApiResponse.success(res, 200, 'Inventory item details fetched', { item });
    } catch (error) {
      next(error);
    }
  }

  async create(req, res, next) {
    try {
      const item = await inventoryService.createItem(req.body);
      return ApiResponse.success(res, 201, 'Inventory item created successfully', { item });
    } catch (error) {
      next(error);
    }
  }

  async update(req, res, next) {
    try {
      const item = await inventoryService.updateItem(req.params.id, req.body);
      return ApiResponse.success(res, 200, 'Inventory item updated successfully', { item });
    } catch (error) {
      next(error);
    }
  }

  async delete(req, res, next) {
    try {
      await inventoryService.deleteItem(req.params.id);
      return ApiResponse.success(res, 200, 'Inventory item deleted successfully', null);
    } catch (error) {
      next(error);
    }
  }
}

export default new InventoryController();
