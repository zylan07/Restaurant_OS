import axiosInstance from '../api/axiosInstance';
import { API_ENDPOINTS } from '../constants/index.js';

class InventoryService {
  async getInventory(params = {}) {
    const response = await axiosInstance.get(API_ENDPOINTS.INVENTORY, { params });
    return response.data;
  }

  async getInventoryItemById(id) {
    const response = await axiosInstance.get(`${API_ENDPOINTS.INVENTORY}/${id}`);
    return response.data;
  }

  async createInventoryItem(data) {
    const response = await axiosInstance.post(API_ENDPOINTS.INVENTORY, data);
    return response.data;
  }

  async updateInventoryItem(id, data) {
    const response = await axiosInstance.put(`${API_ENDPOINTS.INVENTORY}/${id}`, data);
    return response.data;
  }

  async deleteInventoryItem(id) {
    const response = await axiosInstance.delete(`${API_ENDPOINTS.INVENTORY}/${id}`);
    return response.data;
  }

  // Compatibility wrappers for React UI Components (e.g. Inventory.jsx)
  // Canonical API service naming targets:
  // - getInventory
  // - getInventoryItemById
  // - createInventoryItem
  // - updateInventoryItem
  // - deleteInventoryItem
  async createItem(data) {
    return this.createInventoryItem(data);
  }

  async updateItem(id, data) {
    return this.updateInventoryItem(id, data);
  }

  async deleteItem(id) {
    return this.deleteInventoryItem(id);
  }
}

export default new InventoryService();
