import axiosInstance from '../api/axiosInstance';
import { API_ENDPOINTS } from '../constants/index.js';

class UploadService {
  /**
   * Upload single image file to backend API and return clean secure_url string
   */
  async uploadImage(endpoint, file, onUploadProgress) {
    const formData = new FormData();
    formData.append('image', file);

    const response = await axiosInstance.post(endpoint, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
      onUploadProgress: (progressEvent) => {
        if (onUploadProgress && progressEvent.total) {
          const percentCompleted = Math.round((progressEvent.loaded * 100) / progressEvent.total);
          onUploadProgress(percentCompleted);
        }
      },
    });

    // Extract the string secure_url from standard API response wrapper
    const url =
      response.data?.data?.secure_url ||
      response.data?.secure_url ||
      response.data?.data?.url ||
      response.data?.url ||
      '';

    return url;
  }

  async uploadRestaurantLogo(file, onUploadProgress) {
    return this.uploadImage(API_ENDPOINTS.UPLOAD.LOGO, file, onUploadProgress);
  }

  async uploadRestaurantCover(file, onUploadProgress) {
    return this.uploadImage(API_ENDPOINTS.UPLOAD.COVER, file, onUploadProgress);
  }

  async uploadMenuItemImage(file, onUploadProgress) {
    return this.uploadImage(API_ENDPOINTS.UPLOAD.MENU_ITEM, file, onUploadProgress);
  }

  async uploadProfileImage(file, onUploadProgress) {
    return this.uploadImage(API_ENDPOINTS.UPLOAD.PROFILE, file, onUploadProgress);
  }
}

export default new UploadService();
