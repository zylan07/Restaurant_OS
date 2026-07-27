import restaurantService from '../services/restaurantService.js';
import { ApiResponse } from '../utils/ApiResponse.js';

class RestaurantController {
  async getAll(req, res, next) {
    try {
      const result = await restaurantService.getAllRestaurants(req.query);
      return ApiResponse.success(res, 200, 'Restaurants fetched successfully', result);
    } catch (error) {
      next(error);
    }
  }

  async getOne(req, res, next) {
    try {
      const restaurant = await restaurantService.getRestaurantByIdOrSlug(req.params.id);
      return ApiResponse.success(res, 200, 'Restaurant details fetched', { restaurant });
    } catch (error) {
      next(error);
    }
  }

  async create(req, res, next) {
    try {
      const restaurant = await restaurantService.createRestaurant(req.body, req.user);
      return ApiResponse.success(res, 201, 'Restaurant created successfully', { restaurant });
    } catch (error) {
      next(error);
    }
  }

  async update(req, res, next) {
    try {
      const restaurant = await restaurantService.updateRestaurant(req.params.id, req.body);
      return ApiResponse.success(res, 200, 'Restaurant updated successfully', { restaurant });
    } catch (error) {
      next(error);
    }
  }

  async delete(req, res, next) {
    try {
      await restaurantService.deleteRestaurant(req.params.id);
      return ApiResponse.success(res, 200, 'Restaurant deactivated successfully', null);
    } catch (error) {
      next(error);
    }
  }
}

export default new RestaurantController();
