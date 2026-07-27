import { Router } from 'express';
import menuCategoryController from '../controllers/menuCategoryController.js';
import { authenticate } from '../middleware/authMiddleware.js';
import { authorize } from '../middleware/roleMiddleware.js';
import { ROLES } from '../config/constants.js';
import {
  createMenuCategoryValidator,
  updateMenuCategoryValidator,
  menuCategoryQueryValidator,
  menuCategoryIdParamValidator,
} from '../validators/menuCategoryValidator.js';

const router = Router();

// Public Read Operations
router.get(
  '/',
  menuCategoryQueryValidator,
  menuCategoryController.getAll
);

router.get(
  '/:id',
  menuCategoryIdParamValidator,
  menuCategoryController.getOne
);

// Protected Write Operations (Restaurant Admin & Super Admin)
router.use(authenticate);

router.post(
  '/',
  authorize(ROLES.SUPER_ADMIN, ROLES.RESTAURANT_ADMIN),
  createMenuCategoryValidator,
  menuCategoryController.create
);

router.put(
  '/:id',
  authorize(ROLES.SUPER_ADMIN, ROLES.RESTAURANT_ADMIN),
  updateMenuCategoryValidator,
  menuCategoryController.update
);

router.delete(
  '/:id',
  authorize(ROLES.SUPER_ADMIN, ROLES.RESTAURANT_ADMIN),
  menuCategoryIdParamValidator,
  menuCategoryController.delete
);

export default router;
