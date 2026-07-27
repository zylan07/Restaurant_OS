import { Router } from 'express';
import reservationController from '../controllers/reservationController.js';
import { authenticate } from '../middleware/authMiddleware.js';
import { authorize } from '../middleware/roleMiddleware.js';
import { ROLES } from '../config/constants.js';
import {
  createReservationValidator,
  updateReservationValidator,
  reservationQueryValidator,
  reservationIdParamValidator,
} from '../validators/reservationValidator.js';

const router = Router();

// Protect all reservation endpoints
router.use(authenticate);

router.get('/', reservationQueryValidator, reservationController.getAll);
router.get('/:id', reservationIdParamValidator, reservationController.getOne);

router.post(
  '/',
  authorize(
    ROLES.CUSTOMER,
    ROLES.WAITER,
    ROLES.RESTAURANT_ADMIN,
    ROLES.SUPER_ADMIN
  ),
  createReservationValidator,
  reservationController.create
);

router.put(
  '/:id',
  authorize(
    ROLES.SUPER_ADMIN,
    ROLES.RESTAURANT_ADMIN,
    ROLES.WAITER,
    ROLES.CUSTOMER
  ),
  updateReservationValidator,
  reservationController.update
);

router.delete(
  '/:id',
  authorize(
    ROLES.SUPER_ADMIN,
    ROLES.RESTAURANT_ADMIN,
    ROLES.CUSTOMER
  ),
  reservationIdParamValidator,
  reservationController.delete
);

export default router;
