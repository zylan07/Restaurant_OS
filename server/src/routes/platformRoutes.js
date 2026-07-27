import { Router } from 'express';
import platformController from '../controllers/platformController.js';
import { authenticate } from '../middleware/authMiddleware.js';
import { authorize } from '../middleware/roleMiddleware.js';
import { ROLES } from '../config/constants.js';

const router = Router();

// Protect all Platform Super Admin routes
router.use(authenticate);
router.use(authorize(ROLES.SUPER_ADMIN));

router.get('/stats', platformController.getStats);
router.get('/restaurants', platformController.getRestaurants);
router.get('/owners', platformController.getOwners);
router.put('/restaurants/:id/status', platformController.toggleStatus);

export default router;
