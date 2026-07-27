import { Router } from 'express';
import notificationController from '../controllers/notificationController.js';
import { authenticate } from '../middleware/authMiddleware.js';
import {
  notificationQueryValidator,
  notificationIdParamValidator,
} from '../validators/notificationValidator.js';

const router = Router();

// Protect all notification routes
router.use(authenticate);

router.get('/', notificationQueryValidator, notificationController.getMyNotifications);
router.put('/read-all', notificationController.markAllAsRead);
router.put('/:id/read', notificationIdParamValidator, notificationController.markAsRead);
router.delete('/:id', notificationIdParamValidator, notificationController.delete);

export default router;
