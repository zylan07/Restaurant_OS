import aiService from '../services/aiService.js';
import { ApiResponse } from '../utils/ApiResponse.js';

class AIController {
  async chatAssistant(req, res, next) {
    try {
      const { prompt, restaurantId } = req.body;
      const result = await aiService.chatAssistant({
        prompt,
        restaurantId,
        user: req.user,
      });
      return ApiResponse.success(res, 200, 'AI response generated successfully', result);
    } catch (error) {
      next(error);
    }
  }

  async recommendMenu(req, res, next) {
    try {
      const { preferences, dietaryRestrictions, budget, cuisinePreference, restaurantId } = req.body;
      const result = await aiService.recommendMenu({
        preferences,
        dietaryRestrictions,
        budget,
        cuisinePreference,
        restaurantId,
        user: req.user,
      });
      return ApiResponse.success(res, 200, 'Menu recommendations generated successfully', result);
    } catch (error) {
      next(error);
    }
  }

  async analyzeInventory(req, res, next) {
    try {
      const { restaurantId } = req.body;
      const result = await aiService.analyzeInventory({
        restaurantId,
        user: req.user,
      });
      return ApiResponse.success(res, 200, 'Inventory AI analysis generated successfully', result);
    } catch (error) {
      next(error);
    }
  }

  async analyzeSales(req, res, next) {
    try {
      const { restaurantId } = req.body;
      const result = await aiService.analyzeSales({
        restaurantId,
        user: req.user,
      });
      return ApiResponse.success(res, 200, 'Sales AI insights generated successfully', result);
    } catch (error) {
      next(error);
    }
  }

  async getRestaurantHealthReport(req, res, next) {
    try {
      const restaurantId = req.query.restaurantId || req.body.restaurantId;
      const result = await aiService.generateRestaurantHealthReport({
        restaurantId,
        user: req.user,
      });
      return ApiResponse.success(res, 200, 'Executive AI health report generated successfully', result);
    } catch (error) {
      next(error);
    }
  }
}

export default new AIController();
