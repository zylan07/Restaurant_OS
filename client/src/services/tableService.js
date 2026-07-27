import axiosInstance from '../api/axiosInstance';
import { API_ENDPOINTS } from '../constants/index.js';

class TableService {
  async getTables(params = {}) {
    const response = await axiosInstance.get(API_ENDPOINTS.TABLES, { params });
    return response.data;
  }

  async getTableById(id) {
    const response = await axiosInstance.get(`${API_ENDPOINTS.TABLES}/${id}`);
    return response.data;
  }

  async createTable(data) {
    const response = await axiosInstance.post(API_ENDPOINTS.TABLES, data);
    return response.data;
  }

  async updateTable(id, data) {
    const response = await axiosInstance.put(`${API_ENDPOINTS.TABLES}/${id}`, data);
    return response.data;
  }

  async deleteTable(id) {
    const response = await axiosInstance.delete(`${API_ENDPOINTS.TABLES}/${id}`);
    return response.data;
  }
}

export default new TableService();
