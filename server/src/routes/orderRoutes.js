import { Router } from 'express';
import orderController from '../controllers/orderController.js';
import { authenticate } from '../middleware/authMiddleware.js';
import { authorize } from '../middleware/roleMiddleware.js';
import { ROLES } from '../config/constants.js';
import {
  createOrderValidator,
  updateOrderValidator,
  orderQueryValidator,
  orderIdParamValidator,
} from '../validators/orderValidator.js';

const router = Router();

// Protect all order routes
router.use(authenticate);

router.get('/', orderQueryValidator, orderController.getAll);
router.get('/:id', orderIdParamValidator, orderController.getOne);

router.post(
  '/',
  authorize(
    ROLES.CUSTOMER,
    ROLES.WAITER,
    ROLES.CASHIER,
    ROLES.RESTAURANT_ADMIN,
    ROLES.SUPER_ADMIN
  ),
  createOrderValidator,
  orderController.create
);

router.put(
  '/:id',
  authorize(
    ROLES.SUPER_ADMIN,
    ROLES.RESTAURANT_ADMIN,
    ROLES.KITCHEN,
    ROLES.WAITER,
    ROLES.CASHIER
  ),
  updateOrderValidator,
  orderController.update
);

router.delete(
  '/:id',
  authorize(ROLES.SUPER_ADMIN, ROLES.RESTAURANT_ADMIN),
  orderIdParamValidator,
  orderController.delete
);

export default router;
