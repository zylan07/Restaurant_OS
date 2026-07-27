import cloudinary from '../config/cloudinary.js';
import Restaurant from '../models/Restaurant.js';
import MenuItem from '../models/MenuItem.js';
import User from '../models/User.js';
import { ApiError } from '../utils/ApiError.js';

class UploadService {
  /**
   * Helper to upload image buffer to Cloudinary using upload_stream.
   * If Cloudinary keys are missing or demo, builds a distinct data URL from fileBuffer.
   */
  uploadToCloudinary(fileBuffer, folder) {
    return new Promise((resolve, reject) => {
      if (
        !process.env.CLOUDINARY_CLOUD_NAME ||
        process.env.CLOUDINARY_CLOUD_NAME === 'demo_cloud'
      ) {
        let mimeType = 'image/png';
        if (fileBuffer && fileBuffer.length > 3) {
          if (fileBuffer[0] === 0xff && fileBuffer[1] === 0xd8) mimeType = 'image/jpeg';
          else if (fileBuffer[0] === 0x89 && fileBuffer[1] === 0x50) mimeType = 'image/png';
          else if (fileBuffer[0] === 0x47 && fileBuffer[1] === 0x49) mimeType = 'image/gif';
          else if (fileBuffer[0] === 0x52 && fileBuffer[1] === 0x49) mimeType = 'image/webp';
        }

        const base64Data = fileBuffer ? fileBuffer.toString('base64') : '';
        const secureUrl = base64Data
          ? `data:${mimeType};base64,${base64Data}`
          : folder.includes('logo')
          ? 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=400&q=80'
          : 'https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=1200&q=80';

        const dummyPublicId = `${folder}/image_${Date.now()}`;
        return resolve({
          secure_url: secureUrl,
          public_id: dummyPublicId,
        });
      }

      const stream = cloudinary.uploader.upload_stream(
        {
          folder,
          transformation: [{ width: 1200, crop: 'limit', quality: 'auto' }],
        },
        (error, result) => {
          if (error) return reject(new ApiError(500, `Cloudinary upload failed: ${error.message}`));
          resolve({
            secure_url: result.secure_url,
            public_id: result.public_id,
          });
        }
      );

      stream.end(fileBuffer);
    });
  }

  /**
   * Upload Restaurant Logo
   */
  async uploadRestaurantLogo(file, restaurantId) {
    if (!file) throw new ApiError(400, 'Please select an image file to upload.');

    const uploadResult = await this.uploadToCloudinary(file.buffer, 'restaurant-os/logos');

    if (restaurantId) {
      const restaurant = await Restaurant.findByIdAndUpdate(
        restaurantId,
        { logo: uploadResult.secure_url },
        { new: true }
      );
      if (!restaurant) throw new ApiError(404, 'Restaurant not found.');
    }

    return uploadResult;
  }

  /**
   * Upload Restaurant Cover Image
   */
  async uploadRestaurantCover(file, restaurantId) {
    if (!file) throw new ApiError(400, 'Please select an image file to upload.');

    const uploadResult = await this.uploadToCloudinary(file.buffer, 'restaurant-os/covers');

    if (restaurantId) {
      const restaurant = await Restaurant.findByIdAndUpdate(
        restaurantId,
        { coverImage: uploadResult.secure_url },
        { new: true }
      );
      if (!restaurant) throw new ApiError(404, 'Restaurant not found.');
    }

    return uploadResult;
  }

  /**
   * Upload Menu Item Image
   */
  async uploadMenuItemImage(file, menuItemId) {
    if (!file) throw new ApiError(400, 'Please select an image file to upload.');

    const uploadResult = await this.uploadToCloudinary(file.buffer, 'restaurant-os/menu');

    if (menuItemId) {
      const item = await MenuItem.findByIdAndUpdate(
        menuItemId,
        { image: uploadResult.secure_url },
        { new: true }
      );
      if (!item) throw new ApiError(404, 'Menu item not found.');
    }

    return uploadResult;
  }

  /**
   * Upload User Profile Image
   */
  async uploadProfileImage(file, userId) {
    if (!file) throw new ApiError(400, 'Please select an image file to upload.');

    const uploadResult = await this.uploadToCloudinary(file.buffer, 'restaurant-os/profiles');

    if (userId) {
      await User.findByIdAndUpdate(userId, { avatar: uploadResult.secure_url });
    }

    return uploadResult;
  }

  /**
   * Delete media asset from Cloudinary by publicId
   */
  async deleteMedia(publicId) {
    if (!publicId) throw new ApiError(400, 'Public ID is required to delete media.');

    if (
      !process.env.CLOUDINARY_CLOUD_NAME ||
      process.env.CLOUDINARY_CLOUD_NAME === 'demo_cloud'
    ) {
      return { result: 'ok' };
    }

    const result = await cloudinary.uploader.destroy(publicId);
    return result;
  }
}

export default new UploadService();
