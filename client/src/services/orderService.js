import axiosInstance from '../api/axiosInstance';
import { API_ENDPOINTS } from '../constants/index.js';

class OrderService {
  async getOrders(params = {}) {
    const response = await axiosInstance.get(API_ENDPOINTS.ORDERS, { params });
    return response.data;
  }

  async getOrderById(id) {
    const response = await axiosInstance.get(`${API_ENDPOINTS.ORDERS}/${id}`);
    return response.data;
  }

  async createOrder(data) {
    const response = await axiosInstance.post(API_ENDPOINTS.ORDERS, data);
    return response.data;
  }

  async updateOrder(id, data) {
    const response = await axiosInstance.put(`${API_ENDPOINTS.ORDERS}/${id}`, data);
    return response.data;
  }

  async updateOrderStatus(id, status) {
    const response = await axiosInstance.put(`${API_ENDPOINTS.ORDERS}/${id}`, { status });
    return response.data;
  }

  async deleteOrder(id) {
    const response = await axiosInstance.delete(`${API_ENDPOINTS.ORDERS}/${id}`);
    return response.data;
  }
}

export default new OrderService();
