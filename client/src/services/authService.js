import axiosInstance from '../api/axiosInstance';
import { API_ENDPOINTS } from '../constants/index.js';

class AuthService {
  /**
   * User login authentication
   * @param {Object} credentials { email, password }
   */
  async loginUser(credentials) {
    const response = await axiosInstance.post(API_ENDPOINTS.AUTH.LOGIN, credentials);
    return response.data;
  }

  /**
   * Restaurant Owner registration
   * @param {Object} userData { name, email, password, phone }
   */
  async registerUser(userData) {
    const response = await axiosInstance.post(API_ENDPOINTS.AUTH.REGISTER, userData);
    return response.data;
  }

  /**
   * Google OAuth sign-in / registration
   * @param {Object} googleData { email, name, avatar, googleId }
   */
  async googleAuth(googleData) {
    const response = await axiosInstance.post(API_ENDPOINTS.AUTH.GOOGLE, googleData);
    return response.data;
  }

  /**
   * Fetch current authenticated user profile
   */
  async getCurrentUser() {
    const response = await axiosInstance.get(API_ENDPOINTS.AUTH.ME);
    return response.data;
  }

  /**
   * Update authenticated user profile
   * @param {Object} profileData { name, phone, avatar }
   */
  async updateProfile(profileData) {
    const response = await axiosInstance.put(API_ENDPOINTS.AUTH.PROFILE, profileData);
    return response.data;
  }

  /**
   * User logout
   */
  async logoutUser() {
    try {
      const response = await axiosInstance.post(API_ENDPOINTS.AUTH.LOGOUT);
      return response.data;
    } catch {
      // Ignore network errors on logout
      return null;
    }
  }
}

export default new AuthService();
