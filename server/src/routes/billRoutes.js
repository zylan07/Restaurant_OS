import { Router } from 'express';
import billController from '../controllers/billController.js';
import { authenticate } from '../middleware/authMiddleware.js';
import { authorize } from '../middleware/roleMiddleware.js';
import { ROLES } from '../config/constants.js';
import {
  generateBillValidator,
  updateBillStatusValidator,
  billQueryValidator,
  billIdParamValidator,
} from '../validators/billValidator.js';

const router = Router();

// Protect all billing routes
router.use(authenticate);

router.get(
  '/',
  authorize(ROLES.SUPER_ADMIN, ROLES.RESTAURANT_ADMIN, ROLES.CASHIER),
  billQueryValidator,
  billController.getAll
);

router.get(
  '/:id',
  billIdParamValidator,
  billController.getOne
);

router.post(
  '/generate',
  authorize(
    ROLES.SUPER_ADMIN,
    ROLES.RESTAURANT_ADMIN,
    ROLES.CASHIER,
    ROLES.WAITER
  ),
  generateBillValidator,
  billController.generate
);

router.put(
  '/:id/payment-status',
  authorize(ROLES.SUPER_ADMIN, ROLES.RESTAURANT_ADMIN, ROLES.CASHIER),
  updateBillStatusValidator,
  billController.updatePaymentStatus
);

export default router;
