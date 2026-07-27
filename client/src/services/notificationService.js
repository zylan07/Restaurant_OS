import axiosInstance from '../api/axiosInstance';
import { API_ENDPOINTS } from '../constants/index.js';

class NotificationService {
  async getNotifications(params = {}) {
    const response = await axiosInstance.get(API_ENDPOINTS.NOTIFICATIONS, { params });
    return response.data;
  }

  async markAsRead(id) {
    const response = await axiosInstance.put(`${API_ENDPOINTS.NOTIFICATIONS}/${id}/read`);
    return response.data;
  }

  async markAllAsRead() {
    const response = await axiosInstance.put(`${API_ENDPOINTS.NOTIFICATIONS}/read-all`);
    return response.data;
  }

  async deleteNotification(id) {
    const response = await axiosInstance.delete(`${API_ENDPOINTS.NOTIFICATIONS}/${id}`);
    return response.data;
  }
}

export default new NotificationService();
