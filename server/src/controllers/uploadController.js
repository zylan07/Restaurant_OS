import uploadService from '../services/uploadService.js';
import { ApiResponse } from '../utils/ApiResponse.js';

class UploadController {
  async uploadRestaurantLogo(req, res, next) {
    try {
      const result = await uploadService.uploadRestaurantLogo(
        req.file,
        req.body.restaurantId
      );
      return ApiResponse.success(res, 200, 'Restaurant logo uploaded successfully', result);
    } catch (error) {
      next(error);
    }
  }

  async uploadRestaurantCover(req, res, next) {
    try {
      const result = await uploadService.uploadRestaurantCover(
        req.file,
        req.body.restaurantId
      );
      return ApiResponse.success(res, 200, 'Restaurant cover image uploaded successfully', result);
    } catch (error) {
      next(error);
    }
  }

  async uploadMenuItem(req, res, next) {
    try {
      const result = await uploadService.uploadMenuItemImage(
        req.file,
        req.body.menuItemId
      );
      return ApiResponse.success(res, 200, 'Menu item image uploaded successfully', result);
    } catch (error) {
      next(error);
    }
  }

  async uploadProfile(req, res, next) {
    try {
      const result = await uploadService.uploadProfileImage(
        req.file,
        req.user._id
      );
      return ApiResponse.success(res, 200, 'User profile image uploaded successfully', result);
    } catch (error) {
      next(error);
    }
  }

  async deleteMedia(req, res, next) {
    try {
      const { publicId } = req.params;
      const result = await uploadService.deleteMedia(publicId);
      return ApiResponse.success(res, 200, 'Media asset deleted successfully', result);
    } catch (error) {
      next(error);
    }
  }
}

export default new UploadController();
