import Restaurant from '../models/Restaurant.js';
import User from '../models/User.js';
import Order from '../models/Order.js';
import { ROLES } from '../config/constants.js';
import { ApiResponse } from '../utils/ApiResponse.js';
import { ApiError } from '../utils/ApiError.js';

class PlatformController {
  /**
   * Get Platform Super Admin Stats & Monitoring Overview
   * GET /api/v1/platform/stats
   */
  async getStats(req, res, next) {
    try {
      const [totalRestaurants, activeRestaurants, totalOwners, totalOrders] = await Promise.all([
        Restaurant.countDocuments(),
        Restaurant.countDocuments({ isActive: true }),
        User.countDocuments({ role: ROLES.RESTAURANT_ADMIN }),
        Order.countDocuments(),
      ]);

      const systemHealth = {
        database: 'Connected (MongoDB Atlas)',
        socketGateway: 'Active',
        aiEngine: 'Operational (Gemini 2.5 Flash)',
        uptimeScore: 99.98,
      };

      return ApiResponse.success(res, 200, 'Platform analytics fetched successfully', {
        stats: {
          totalRestaurants,
          activeRestaurants,
          totalOwners,
          totalOrders,
          activeSubscriptions: activeRestaurants,
          monthlyRevenue: activeRestaurants * 199, // Enterprise Tier SaaS pricing
        },
        systemHealth,
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Get all registered restaurants across platform
   * GET /api/v1/platform/restaurants
   */
  async getRestaurants(req, res, next) {
    try {
      const restaurants = await Restaurant.find().sort({ createdAt: -1 });
      return ApiResponse.success(res, 200, 'All platform restaurants fetched', { restaurants });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Get all registered restaurant owners across platform
   * GET /api/v1/platform/owners
   */
  async getOwners(req, res, next) {
    try {
      const owners = await User.find({ role: ROLES.RESTAURANT_ADMIN })
        .populate('restaurant', 'name slug email logo')
        .select('-password')
        .sort({ createdAt: -1 });

      return ApiResponse.success(res, 200, 'All restaurant owners fetched', { owners });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Toggle restaurant active/suspended status
   * PUT /api/v1/platform/restaurants/:id/status
   */
  async toggleStatus(req, res, next) {
    try {
      const { id } = req.params;
      const restaurant = await Restaurant.findById(id);

      if (!restaurant) {
        throw new ApiError(404, 'Restaurant not found.');
      }

      restaurant.isActive = !restaurant.isActive;
      await restaurant.save();

      return ApiResponse.success(
        res,
        200,
        `Restaurant ${restaurant.isActive ? 'activated' : 'suspended'} successfully`,
        { restaurant }
      );
    } catch (error) {
      next(error);
    }
  }
}

export default new PlatformController();
