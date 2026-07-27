import tableService from '../services/tableService.js';
import { ApiResponse } from '../utils/ApiResponse.js';

class TableController {
  async getAll(req, res, next) {
    try {
      const tables = await tableService.getTables(req.user, req.query);
      return ApiResponse.success(res, 200, 'Tables fetched successfully', { tables });
    } catch (error) {
      next(error);
    }
  }

  async getOne(req, res, next) {
    try {
      const table = await tableService.getTableById(req.params.id);
      return ApiResponse.success(res, 200, 'Table details fetched', { table });
    } catch (error) {
      next(error);
    }
  }

  async create(req, res, next) {
    try {
      const table = await tableService.createTable(req.body);
      return ApiResponse.success(res, 201, 'Table created successfully', { table });
    } catch (error) {
      next(error);
    }
  }

  async update(req, res, next) {
    try {
      const table = await tableService.updateTable(req.params.id, req.body);
      return ApiResponse.success(res, 200, 'Table updated successfully', { table });
    } catch (error) {
      next(error);
    }
  }

  async delete(req, res, next) {
    try {
      await tableService.deleteTable(req.params.id);
      return ApiResponse.success(res, 200, 'Table deleted successfully', null);
    } catch (error) {
      next(error);
    }
  }
}

export default new TableController();
