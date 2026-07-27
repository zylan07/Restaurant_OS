import { Router } from 'express';
import restaurantController from '../controllers/restaurantController.js';
import { authenticate } from '../middleware/authMiddleware.js';
import { authorize } from '../middleware/roleMiddleware.js';
import { ROLES } from '../config/constants.js';
import {
  createRestaurantValidator,
  updateRestaurantValidator,
  restaurantIdParamValidator,
} from '../validators/restaurantValidator.js';

const router = Router();

// Public / Authenticated Read Operations
router.get('/', restaurantController.getAll);
router.get('/:id', restaurantIdParamValidator, restaurantController.getOne);

// Protected Write Operations
router.use(authenticate);

router.post(
  '/',
  authorize(ROLES.SUPER_ADMIN, ROLES.RESTAURANT_ADMIN),
  createRestaurantValidator,
  restaurantController.create
);

router.put(
  '/:id',
  authorize(ROLES.SUPER_ADMIN, ROLES.RESTAURANT_ADMIN),
  updateRestaurantValidator,
  restaurantController.update
);

router.delete(
  '/:id',
  authorize(ROLES.SUPER_ADMIN),
  restaurantIdParamValidator,
  restaurantController.delete
);

export default router;
