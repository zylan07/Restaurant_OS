import axiosInstance from '../api/axiosInstance';
import { API_ENDPOINTS } from '../constants/index.js';

class MenuItemService {
  async getMenuItems(params = {}) {
    const response = await axiosInstance.get(API_ENDPOINTS.MENU_ITEMS, { params });
    return response.data;
  }

  async getMenuItemById(id) {
    const response = await axiosInstance.get(`${API_ENDPOINTS.MENU_ITEMS}/${id}`);
    return response.data;
  }

  async createMenuItem(data) {
    const response = await axiosInstance.post(API_ENDPOINTS.MENU_ITEMS, data);
    return response.data;
  }

  async updateMenuItem(id, data) {
    const response = await axiosInstance.put(`${API_ENDPOINTS.MENU_ITEMS}/${id}`, data);
    return response.data;
  }

  async deleteMenuItem(id) {
    const response = await axiosInstance.delete(`${API_ENDPOINTS.MENU_ITEMS}/${id}`);
    return response.data;
  }
}

export default new MenuItemService();
