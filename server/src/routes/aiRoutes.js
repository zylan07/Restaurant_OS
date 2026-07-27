import { Router } from 'express';
import aiController from '../controllers/aiController.js';
import { authenticate } from '../middleware/authMiddleware.js';
import { authorize } from '../middleware/roleMiddleware.js';
import { ROLES } from '../config/constants.js';

const router = Router();

// Protect all AI endpoints with JWT authentication
router.use(authenticate);

router.post(
  '/chat',
  aiController.chatAssistant
);

router.post(
  '/recommend-menu',
  aiController.recommendMenu
);

router.post(
  '/inventory-analysis',
  authorize(ROLES.SUPER_ADMIN, ROLES.RESTAURANT_ADMIN, ROLES.KITCHEN),
  aiController.analyzeInventory
);

router.post(
  '/sales-analysis',
  authorize(ROLES.SUPER_ADMIN, ROLES.RESTAURANT_ADMIN),
  aiController.analyzeSales
);

router.get(
  '/restaurant-health',
  authorize(ROLES.SUPER_ADMIN, ROLES.RESTAURANT_ADMIN),
  aiController.getRestaurantHealthReport
);

export default router;
