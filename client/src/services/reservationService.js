import axiosInstance from '../api/axiosInstance';
import { API_ENDPOINTS } from '../constants/index.js';

class ReservationService {
  async getReservations(params = {}) {
    const response = await axiosInstance.get(API_ENDPOINTS.RESERVATIONS, { params });
    return response.data;
  }

  async getReservationById(id) {
    const response = await axiosInstance.get(`${API_ENDPOINTS.RESERVATIONS}/${id}`);
    return response.data;
  }

  async createReservation(data) {
    const response = await axiosInstance.post(API_ENDPOINTS.RESERVATIONS, data);
    return response.data;
  }

  async updateReservation(id, data) {
    const response = await axiosInstance.put(`${API_ENDPOINTS.RESERVATIONS}/${id}`, data);
    return response.data;
  }

  async updateReservationStatus(id, status) {
    const response = await axiosInstance.patch(`${API_ENDPOINTS.RESERVATIONS}/${id}/status`, { status });
    return response.data;
  }

  async deleteReservation(id) {
    const response = await axiosInstance.delete(`${API_ENDPOINTS.RESERVATIONS}/${id}`);
    return response.data;
  }
}

export default new ReservationService();
