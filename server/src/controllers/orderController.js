import orderService from '../services/orderService.js';
import { ApiResponse } from '../utils/ApiResponse.js';

class OrderController {
  async getAll(req, res, next) {
    try {
      const result = await orderService.getOrders(req.user, req.query);
      return ApiResponse.success(res, 200, 'Orders fetched successfully', result);
    } catch (error) {
      next(error);
    }
  }

  async getOne(req, res, next) {
    try {
      const order = await orderService.getOrderById(req.params.id, req.user);
      return ApiResponse.success(res, 200, 'Order details fetched', { order });
    } catch (error) {
      next(error);
    }
  }

  async create(req, res, next) {
    try {
      const order = await orderService.createOrder(req.body, req.user);
      return ApiResponse.success(res, 201, 'Order created successfully', { order });
    } catch (error) {
      next(error);
    }
  }

  async update(req, res, next) {
    try {
      const order = await orderService.updateOrder(req.params.id, req.body, req.user);
      return ApiResponse.success(res, 200, 'Order updated successfully', { order });
    } catch (error) {
      next(error);
    }
  }

  async delete(req, res, next) {
    try {
      await orderService.deleteOrder(req.params.id, req.user);
      return ApiResponse.success(res, 200, 'Order deleted successfully', null);
    } catch (error) {
      next(error);
    }
  }
}

export default new OrderController();
