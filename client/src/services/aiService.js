import axiosInstance from '../api/axiosInstance';
import { API_ENDPOINTS } from '../constants/index.js';

class AIService {
  /**
   * Send prompt message to Google Gemini AI Restaurant Assistant
   */
  async chatAssistant(payload) {
    const response = await axiosInstance.post(API_ENDPOINTS.AI.CHAT, payload);
    return response.data;
  }

  /**
   * Get personalized AI menu recommendations
   */
  async recommendMenu(payload) {
    const response = await axiosInstance.post(API_ENDPOINTS.AI.RECOMMEND, payload);
    return response.data;
  }

  /**
   * Perform AI inventory analysis & waste detection
   */
  async analyzeInventory(payload = {}) {
    const response = await axiosInstance.post(API_ENDPOINTS.AI.INVENTORY_ANALYSIS, payload);
    return response.data;
  }

  /**
   * Perform AI sales & revenue analytics
   */
  async analyzeSales(payload = {}) {
    const response = await axiosInstance.post(API_ENDPOINTS.AI.SALES_ANALYSIS, payload);
    return response.data;
  }

  /**
   * Get AI executive restaurant health report & score
   */
  async getRestaurantHealthReport() {
    const response = await axiosInstance.get(API_ENDPOINTS.AI.HEALTH);
    return response.data;
  }
}

export default new AIService();
