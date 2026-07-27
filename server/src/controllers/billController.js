import billService from '../services/billService.js';
import { ApiResponse } from '../utils/ApiResponse.js';

class BillController {
  async getAll(req, res, next) {
    try {
      const result = await billService.getBills(req.user, req.query);
      return ApiResponse.success(res, 200, 'Bills fetched successfully', result);
    } catch (error) {
      next(error);
    }
  }

  async getOne(req, res, next) {
    try {
      const bill = await billService.getBillById(req.params.id);
      return ApiResponse.success(res, 200, 'Bill details fetched', { bill });
    } catch (error) {
      next(error);
    }
  }

  async generate(req, res, next) {
    try {
      const bill = await billService.generateBill(req.body, req.user);
      return ApiResponse.success(res, 201, 'Bill generated successfully', { bill });
    } catch (error) {
      next(error);
    }
  }

  async updatePaymentStatus(req, res, next) {
    try {
      const bill = await billService.updatePaymentStatus(req.params.id, req.body);
      return ApiResponse.success(res, 200, 'Payment status updated successfully', { bill });
    } catch (error) {
      next(error);
    }
  }
}

export default new BillController();
