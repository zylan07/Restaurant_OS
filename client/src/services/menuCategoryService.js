import axiosInstance from '../api/axiosInstance';
import { API_ENDPOINTS } from '../constants/index.js';

class MenuCategoryService {
  async getCategories(params = {}) {
    const response = await axiosInstance.get(API_ENDPOINTS.MENU_CATEGORIES, { params });
    return response.data;
  }

  async getCategoryById(id) {
    const response = await axiosInstance.get(`${API_ENDPOINTS.MENU_CATEGORIES}/${id}`);
    return response.data;
  }

  async createCategory(data) {
    const response = await axiosInstance.post(API_ENDPOINTS.MENU_CATEGORIES, data);
    return response.data;
  }

  async updateCategory(id, data) {
    const response = await axiosInstance.put(`${API_ENDPOINTS.MENU_CATEGORIES}/${id}`, data);
    return response.data;
  }

  async deleteCategory(id) {
    const response = await axiosInstance.delete(`${API_ENDPOINTS.MENU_CATEGORIES}/${id}`);
    return response.data;
  }
}

export default new MenuCategoryService();
