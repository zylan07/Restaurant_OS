import { Router } from 'express';
import uploadController from '../controllers/uploadController.js';
import { authenticate } from '../middleware/authMiddleware.js';
import { authorize } from '../middleware/roleMiddleware.js';
import { uploadSingleImage } from '../middleware/uploadMiddleware.js';
import { ROLES } from '../config/constants.js';

const router = Router();

// Protect all upload endpoints with JWT authentication
router.use(authenticate);

router.post(
  '/restaurant-logo',
  authorize(ROLES.SUPER_ADMIN, ROLES.RESTAURANT_ADMIN),
  uploadSingleImage,
  uploadController.uploadRestaurantLogo
);

router.post(
  '/restaurant-cover',
  authorize(ROLES.SUPER_ADMIN, ROLES.RESTAURANT_ADMIN),
  uploadSingleImage,
  uploadController.uploadRestaurantCover
);

router.post(
  '/menu-item',
  authorize(ROLES.SUPER_ADMIN, ROLES.RESTAURANT_ADMIN, ROLES.KITCHEN),
  uploadSingleImage,
  uploadController.uploadMenuItem
);

router.post(
  '/profile',
  uploadSingleImage,
  uploadController.uploadProfile
);

router.delete(
  '/:publicId(*)',
  authorize(ROLES.SUPER_ADMIN, ROLES.RESTAURANT_ADMIN),
  uploadController.deleteMedia
);

export default router;
