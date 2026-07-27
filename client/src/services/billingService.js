import axiosInstance from '../api/axiosInstance';
import { API_ENDPOINTS } from '../constants/index.js';

class BillingService {
  async getBills(params = {}) {
    const response = await axiosInstance.get(API_ENDPOINTS.BILLS, { params });
    return response.data;
  }

  async getBillById(id) {
    const response = await axiosInstance.get(`${API_ENDPOINTS.BILLS}/${id}`);
    return response.data;
  }

  async createBill(data) {
    const response = await axiosInstance.post(`${API_ENDPOINTS.BILLS}/generate`, data);
    return response.data;
  }

  async updateBill(id, data) {
    const response = await axiosInstance.put(`${API_ENDPOINTS.BILLS}/${id}`, data);
    return response.data;
  }

  async payBill(id, paymentData) {
    const response = await axiosInstance.put(`${API_ENDPOINTS.BILLS}/${id}/payment-status`, paymentData);
    return response.data;
  }

  async markAsPaid(id, paymentData) {
    return this.payBill(id, { paymentStatus: 'Paid', ...paymentData });
  }

  async deleteBill(id) {
    const response = await axiosInstance.delete(`${API_ENDPOINTS.BILLS}/${id}`);
    return response.data;
  }
}

export default new BillingService();
