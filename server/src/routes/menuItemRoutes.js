import { Router } from 'express';
import menuItemController from '../controllers/menuItemController.js';
import { authenticate } from '../middleware/authMiddleware.js';
import { authorize } from '../middleware/roleMiddleware.js';
import { ROLES } from '../config/constants.js';
import {
  createMenuItemValidator,
  updateMenuItemValidator,
  menuItemQueryValidator,
  menuItemIdParamValidator,
} from '../validators/menuItemValidator.js';

const router = Router();

// Public Read Operations
router.get(
  '/',
  menuItemQueryValidator,
  menuItemController.getAll
);

router.get(
  '/:id',
  menuItemIdParamValidator,
  menuItemController.getOne
);

// Protected Write Operations
router.use(authenticate);

router.post(
  '/',
  authorize(ROLES.SUPER_ADMIN, ROLES.RESTAURANT_ADMIN),
  createMenuItemValidator,
  menuItemController.create
);

router.put(
  '/:id',
  authorize(ROLES.SUPER_ADMIN, ROLES.RESTAURANT_ADMIN, ROLES.KITCHEN),
  updateMenuItemValidator,
  menuItemController.update
);

router.delete(
  '/:id',
  authorize(ROLES.SUPER_ADMIN, ROLES.RESTAURANT_ADMIN),
  menuItemIdParamValidator,
  menuItemController.delete
);

export default router;
