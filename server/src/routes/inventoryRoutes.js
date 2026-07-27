import { Router } from 'express';
import inventoryController from '../controllers/inventoryController.js';
import { authenticate } from '../middleware/authMiddleware.js';
import { authorize } from '../middleware/roleMiddleware.js';
import { ROLES } from '../config/constants.js';
import {
  createInventoryItemValidator,
  updateInventoryItemValidator,
  inventoryQueryValidator,
  inventoryIdParamValidator,
} from '../validators/inventoryValidator.js';

const router = Router();

// Protect all inventory endpoints
router.use(authenticate);

router.get(
  '/',
  authorize(ROLES.SUPER_ADMIN, ROLES.RESTAURANT_ADMIN, ROLES.KITCHEN),
  inventoryQueryValidator,
  inventoryController.getAll
);

router.get(
  '/:id',
  authorize(ROLES.SUPER_ADMIN, ROLES.RESTAURANT_ADMIN, ROLES.KITCHEN),
  inventoryIdParamValidator,
  inventoryController.getOne
);

router.post(
  '/',
  authorize(ROLES.SUPER_ADMIN, ROLES.RESTAURANT_ADMIN, ROLES.KITCHEN),
  createInventoryItemValidator,
  inventoryController.create
);

router.put(
  '/:id',
  authorize(ROLES.SUPER_ADMIN, ROLES.RESTAURANT_ADMIN, ROLES.KITCHEN),
  updateInventoryItemValidator,
  inventoryController.update
);

router.delete(
  '/:id',
  authorize(ROLES.SUPER_ADMIN, ROLES.RESTAURANT_ADMIN),
  inventoryIdParamValidator,
  inventoryController.delete
);

export default router;
