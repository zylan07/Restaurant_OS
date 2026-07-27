import { Router } from 'express';
import authController from '../controllers/authController.js';
import { authenticate } from '../middleware/authMiddleware.js';
import { authorize } from '../middleware/roleMiddleware.js';
import { ROLES } from '../config/constants.js';
import {
  registerValidator,
  loginValidator,
  updateProfileValidator,
} from '../validators/authValidator.js';

const router = Router();

// Public SaaS Authentication Routes
router.post('/register', registerValidator, authController.register);
router.post('/login', loginValidator, authController.login);
router.post('/google', authController.googleAuth);

// Protected Routes
router.use(authenticate);
router.get('/me', authController.getCurrentUser);
router.put('/profile', updateProfileValidator, authController.updateProfile);
router.post(
  '/create-staff',
  authorize(ROLES.SUPER_ADMIN, ROLES.RESTAURANT_ADMIN),
  authController.createStaff
);
router.post('/logout', authController.logout);

export default router;
