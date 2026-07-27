import axiosInstance from '../api/axiosInstance';
import { API_ENDPOINTS } from '../constants/index.js';

class RestaurantService {
  async getRestaurants(params = {}) {
    const response = await axiosInstance.get(API_ENDPOINTS.RESTAURANTS, { params });
    return response.data;
  }

  async getRestaurantById(idOrSlug) {
    const response = await axiosInstance.get(`${API_ENDPOINTS.RESTAURANTS}/${idOrSlug}`);
    return response.data;
  }

  async createRestaurant(data) {
    const response = await axiosInstance.post(API_ENDPOINTS.RESTAURANTS, data);
    return response.data;
  }

  async updateRestaurant(id, data) {
    const response = await axiosInstance.put(`${API_ENDPOINTS.RESTAURANTS}/${id}`, data);
    return response.data;
  }

  async deleteRestaurant(id) {
    const response = await axiosInstance.delete(`${API_ENDPOINTS.RESTAURANTS}/${id}`);
    return response.data;
  }
}

export default new RestaurantService();
