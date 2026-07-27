import axiosInstance from '../api/axiosInstance';
import { API_ENDPOINTS } from '../constants/index.js';

class DashboardService {
  /**
   * Fetch Orders list with filter options
   */
  async getOrders(params = {}) {
    const response = await axiosInstance.get(API_ENDPOINTS.ORDERS, { params });
    return response.data;
  }

  /**
   * Fetch Table Reservations list
   */
  async getReservations(params = {}) {
    const response = await axiosInstance.get(API_ENDPOINTS.RESERVATIONS, { params });
    return response.data;
  }

  /**
   * Fetch Billing transactions
   */
  async getBills(params = {}) {
    const response = await axiosInstance.get(API_ENDPOINTS.BILLS, { params });
    return response.data;
  }

  /**
   * Fetch Inventory stock items
   */
  async getInventory(params = {}) {
    const response = await axiosInstance.get(API_ENDPOINTS.INVENTORY, { params });
    return response.data;
  }

  /**
   * Fetch Dining Tables
   */
  async getTables(params = {}) {
    const response = await axiosInstance.get(API_ENDPOINTS.TABLES, { params });
    return response.data;
  }

  /**
   * Fetch User In-App Notifications
   */
  async getNotifications(params = {}) {
    const response = await axiosInstance.get(API_ENDPOINTS.NOTIFICATIONS, { params });
    return response.data;
  }

  /**
   * Fetch Restaurants (Super Admin)
   */
  async getRestaurants(params = {}) {
    const response = await axiosInstance.get(API_ENDPOINTS.RESTAURANTS, { params });
    return response.data;
  }

  /**
   * Fetch Google Gemini AI Executive Health Report (Admin)
   */
  async getAIHealthReport() {
    try {
      const response = await axiosInstance.get(API_ENDPOINTS.AI.HEALTH);
      return response.data;
    } catch {
      // AI fallback if key unconfigured
      return { status: 'fail', data: null };
    }
  }
}

export default new DashboardService();
